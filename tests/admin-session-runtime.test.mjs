import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createTestDatabase,createCookieClient,createClient,completeOrientation,candidateInput,issueGrant} from './helpers/sqlite-d1.mjs';

const prefix='/api/admin/auth/';
const digest=value=>createHash('sha256').update(value).digest('hex');
const roles=['viewer','reviewer','case_auditor'];
const endpoints=['/api/admin/summary','/api/admin/review/queue','/api/admin/archive/list'];
async function checked(client,path,body,status=200,options={}){
  const result=await client.json(path,{...body===undefined?{}:{body},...options});
  // Authentication requests intentionally do not echo the body or credentials.
  assert.equal(result.status,status,`${path}: expected HTTP ${status}, received ${result.status}`);
  return result;
}
const login=(client,grant)=>checked(client,prefix+'login',{role:grant.role,token:grant.token});

test('real admin authentication: all three scoped roles, secure cookie, hashed storage and positive protected reads',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());
  const insertChanges=[],batch=db.DB.batch;
  db.DB.batch=async statements=>{
    const result=await batch(statements);
    statements.forEach((statement,index)=>{if(statement.sql.includes('INSERT INTO hqse_admin_sessions'))insertChanges.push(result[index].meta.changes);});
    return result;
  };
  for(let i=0;i<roles.length;i++){
    const grant=issueGrant(db.sqlite,roles[i]),client=createCookieClient(db.env),response=await login(client,grant);
    const setCookie=response.headers.get('Set-Cookie');
    assert.ok(/^__Host-hqse_admin=[a-f0-9]{64}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=\d+$/.test(setCookie),'Session cookie must have all required attributes');
    assert.ok(!/Domain=/i.test(setCookie),'Host session cookie must have no Domain attribute');
    const token=client.cookie.split('=')[1],record=db.sqlite.prepare('SELECT * FROM hqse_admin_sessions WHERE token_hash=?').get(digest(token));
    assert.equal(record.grant_id,grant.id);assert.equal(record.role,grant.role);
    assert.ok(record.expires_at>record.created&&record.expires_at<=record.created+900);
    assert.ok(response.value.sessionMaxAgeSeconds>0&&response.value.sessionMaxAgeSeconds<=900);
    assert.equal(response.value.authenticated,true);assert.equal(response.value.commercialEnrollmentEnabled,false);
    assert.equal(response.headers.get('Cache-Control'),'no-store');
    assert.equal(JSON.stringify(response.value).includes(token),false);assert.equal(JSON.stringify(response.value).includes(grant.token),false);
    assert.equal(JSON.stringify(db.sqlite.prepare('SELECT * FROM hqse_admin_session_events').all()).includes(token),false);
    assert.equal(JSON.stringify(record).includes(grant.token),false);
    const status=await checked(client,prefix+'status');assert.equal(status.value.role,grant.role);
    for(let j=0;j<endpoints.length;j++)await checked(client,endpoints[j],undefined,i===j?200:401);
    grant.revoke();await checked(client,prefix+'status',undefined,401);
  }
  // Production regression: the session insert also appends its audit event.
  // D1 therefore reports two changes; a successful login must not require one.
  assert.deepEqual(insertChanges,[2,2,2]);
  assert.equal((await db.DB.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions').all()).meta.changes,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);
});

test('real admin authentication: rotation revokes the old cookie, logout is idempotent and audit is immutable',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const grant=issueGrant(db.sqlite,'viewer'),client=createCookieClient(db.env);
  await login(client,grant);const oldCookie=client.cookie;await login(client,grant);const activeCookie=client.cookie;
  assert.ok(activeCookie!==oldCookie,'Successful login must rotate the cookie');
  const replay=createCookieClient(db.env);replay.cookie=oldCookie;await checked(replay,prefix+'status',undefined,401);
  assert.deepEqual(db.sqlite.prepare('SELECT kind FROM hqse_admin_session_events ORDER BY id').all().map(row=>row.kind),['login','logout','login']);
  await checked(client,prefix+'logout',{},403,{headers:{Origin:'https://unrelated.invalid'}});
  await checked(client,endpoints[0]);
  const logout=await checked(client,prefix+'logout',{});assert.equal(logout.value.loggedOut,true);assert.equal(client.cookie.length,0);assert.ok(/Max-Age=0$/.test(logout.headers.get('Set-Cookie')));
  await checked(client,prefix+'logout',{});
  replay.cookie=activeCookie;await checked(replay,endpoints[0],undefined,401);
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_admin_session_events WHERE kind='logout'").get().n,2);
  assert.throws(()=>db.sqlite.exec("UPDATE hqse_admin_session_events SET kind='login'"));
  assert.throws(()=>db.sqlite.exec('DELETE FROM hqse_admin_session_events'));
  assert.throws(()=>db.sqlite.exec('UPDATE hqse_admin_sessions SET expires_at=expires_at+30'));
  grant.revoke();
});

test('real admin authentication: lifetime never exceeds parent grant and expiry blocks status and reads',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());
  let seconds=Math.floor(Date.now()/1000);db.sqlite.function('unixepoch',()=>seconds);t.mock.method(Date,'now',()=>seconds*1000);
  const client=createCookieClient(db.env),grant=issueGrant(db.sqlite,'viewer');
  db.sqlite.prepare('UPDATE hqse_admin_view_grants SET expires_at=unixepoch()+45 WHERE id=?').run(grant.id);
  const response=await login(client,grant);assert.equal(response.value.sessionMaxAgeSeconds,45);assert.ok(/Max-Age=45$/.test(response.headers.get('Set-Cookie')));
  const cookie=client.cookie;seconds+=46;await checked(client,endpoints[0],undefined,401);
  client.cookie=cookie;await checked(client,prefix+'status',undefined,401);assert.equal(client.cookie.length,0);
  await checked(client,prefix+'login',{role:grant.role,token:grant.token},401);
});

test('real admin authentication: sessions observe revocation during audit before returning private data',async t=>{
  for(let i=0;i<roles.length;i++){
    const db=createTestDatabase();t.after(()=>db.close());const grant=issueGrant(db.sqlite,roles[i]),client=createCookieClient(db.env);await login(client,grant);
    const audit=['hqse_admin_view_audit','hqse_lab_review_reads','hqse_lab_archive_audit'][i];
    db.sqlite.exec(`CREATE TRIGGER synthetic_revoke_session AFTER INSERT ON ${audit} BEGIN UPDATE hqse_admin_sessions SET revoked_at=unixepoch() WHERE revoked_at IS NULL; END;`);
    const response=await checked(client,endpoints[i],undefined,401);
    assert.equal(response.value.rows,undefined);assert.equal(response.value.metrics,undefined);
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM '+audit).get().n,1);
    assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_admin_session_events WHERE kind='logout'").get().n,1);
    grant.revoke();
  }
});

test('real admin authentication: cookie reviewer performs guarded revision transition; revoked session cannot mutate',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const candidate=createClient(db.env);await completeOrientation(candidate);
  const application=(await checked(candidate,'/api/lab/application/submit',candidateInput)).value.application;
  const grant=issueGrant(db.sqlite,'reviewer'),client=createCookieClient(db.env);await login(client,grant);
  const transition={reference:application.reference,revision:0,state:'reviewed'};
  const result=await checked(client,'/api/admin/review/transition',transition);assert.equal(result.value.revision,1);
  const cookie=client.cookie;await checked(client,prefix+'logout',{});client.cookie=cookie;
  await checked(client,'/api/admin/review/transition',{...transition,revision:1,state:'closed'},401);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_review_events').get().n,1);grant.revoke();
});

test('real admin authentication: rejected input, origin, methods, duplicate cookies and URL credentials never create a session',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const client=createCookieClient(db.env),grant=issueGrant(db.sqlite,'viewer');
  const body={role:grant.role,token:grant.token};
  await checked(client,prefix+'login',body,403,{originHeader:false});
  await checked(client,prefix+'login',body,403,{headers:{Origin:'https://unrelated.invalid'}});
  await checked(client,prefix+'login',body,403,{headers:{'Sec-Fetch-Site':'cross-site'}});
  await checked(client,prefix+'login?token=forbidden',body,401);
  await checked(client,prefix+'login',{...body,extra:'not-allowed'},400);
  await checked(client,prefix+'login',{...body,role:'owner'},400);
  await checked(client,prefix+'login',{...body,token:'invalid'},400);
  await checked(client,prefix+'login',body,400,{headers:{Authorization:'Bearer '+grant.token}});
  await checked(client,prefix+'login',undefined,405);
  await checked(client,prefix+'status',{},405);
  await checked(client,prefix+'status',undefined,401,{headers:{Cookie:'__Host-hqse_admin='+'a'.repeat(64)+'; __Host-hqse_admin='+'b'.repeat(64)}});
  for(const [raw,status] of [['{',400],['[]',400],['null',400],[new Uint8Array([0xc3,0x28]),400],['{"extra":"'+('x'.repeat(9000))+'"}',413]]){
    const response=await client.request(prefix+'login',{method:'POST',headers:{'Content-Type':'application/json'},raw});assert.equal(response.status,status);
  }
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions').get().n,0);grant.revoke();
});

test('real admin authentication: login throttle is bounded, separate by source, and never blocks logout',async t=>{
  const minute=Date.now();t.mock.method(Date,'now',()=>minute);
  const db=createTestDatabase();t.after(()=>db.close());const client=createCookieClient(db.env),grant=issueGrant(db.sqlite,'viewer');
  await login(client,grant);const failed={role:'viewer',token:'a'.repeat(64)};
  for(let i=0;i<9;i++)await checked(client,prefix+'login',failed,401);
  const limited=await checked(client,prefix+'login',failed,429);assert.equal(limited.headers.get('Retry-After'),'60');
  await checked(client,prefix+'status');await checked(client,prefix+'logout',{});
  await checked(client,prefix+'login',failed,401,{headers:{'CF-Connecting-IP':'192.0.2.1'}});
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions WHERE revoked_at IS NULL').get().n,0);grant.revoke();
});

test('real admin authentication: failed rotation transaction preserves current login; retry creates one replacement',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const client=createCookieClient(db.env),grant=issueGrant(db.sqlite,'viewer');await login(client,grant);
  const before=client.cookie;db.failNext(/INSERT INTO hqse_admin_sessions/);
  await checked(client,prefix+'login',{role:grant.role,token:grant.token},503);assert.ok(client.cookie===before,'Failed transaction must preserve the current cookie');
  await checked(client,prefix+'status');assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_session_events').get().n,1);
  await login(client,grant);assert.ok(client.cookie!==before,'Successful retry must rotate the cookie');
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions WHERE revoked_at IS NULL').get().n,1);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_session_events').get().n,3);grant.revoke();
});
