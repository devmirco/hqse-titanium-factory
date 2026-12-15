import test from 'node:test';
import assert from 'node:assert/strict';
import {createTestDatabase,createClient,issueGrant} from './helpers/sqlite-d1.mjs';

const endpoints={viewer:'/api/admin/summary',reviewer:'/api/admin/review/queue',case_auditor:'/api/admin/archive/list'};
async function login(c,g,extra={}) {return c.json('/api/admin/auth/login',{body:{role:g.role,token:g.token},...extra});}

test('three admin roles: actual login, HttpOnly cookie, role isolation, logout audit and no public credentials',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());
  for(const role of Object.keys(endpoints)) {
    const c=createClient(db.env),g=issueGrant(db.sqlite,role),result=await login(c,g);
    assert.equal(result.status,200);assert.equal(result.value.authenticated,true);assert.equal(result.value.role,role);
    assert.equal(result.value.commercialEnrollmentEnabled,false);assert.ok(result.value.sessionMaxAgeSeconds>0&&result.value.sessionMaxAgeSeconds<=900);
    const set=result.headers.get('Set-Cookie');
    assert.ok(set.startsWith('__Host-hqse_admin='));assert.ok(/; HttpOnly/i.test(set));assert.ok(/; Secure/i.test(set));assert.ok(/; SameSite=Strict/i.test(set));assert.ok(/; Path=\//i.test(set));assert.ok(!/Domain=/i.test(set));
    assert.ok(!JSON.stringify(result.value).includes(g.token));assert.ok(!c.cookie.includes(g.token));
    const status=await c.json('/api/admin/auth/status');assert.equal(status.status,200);assert.equal(status.value.role,role);
    for(const [needed,path] of Object.entries(endpoints))assert.equal((await c.json(path)).status,needed===role?200:401);
    const oldCookie=c.cookie;assert.equal((await c.json('/api/admin/auth/logout',{body:{}})).status,200);assert.equal((await c.json('/api/admin/auth/status')).status,401);
    const stale=createClient(db.env);stale.cookie=oldCookie;assert.equal((await stale.json(endpoints[role])).status,401);
    g.revoke();
  }
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_admin_session_events WHERE kind='login'").get().n,3);
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_admin_session_events WHERE kind='logout'").get().n,3);
  assert.throws(()=>db.sqlite.prepare("UPDATE hqse_admin_session_events SET role='viewer'").run());
  assert.throws(()=>db.sqlite.prepare('DELETE FROM hqse_admin_session_events').run());
});

test('admin session reauthentication rotates and revokes prior cookie; parent-grant revocation invalidates it immediately',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const g=issueGrant(db.sqlite,'viewer'),c=createClient(db.env);
  assert.equal((await login(c,g)).status,200);const original=c.cookie;
  assert.equal((await login(c,g)).status,200);assert.ok(c.cookie!==original);
  const old=createClient(db.env);old.cookie=original;assert.equal((await old.json('/api/admin/summary')).status,401);
  assert.equal((await c.json('/api/admin/summary')).status,200);
  g.revoke();assert.equal((await c.json('/api/admin/summary')).status,401);assert.equal((await c.json('/api/admin/auth/status')).status,401);
});

test('admin session cannot outlive shorter grant or be extended, and rejects expired clocks',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const g=issueGrant(db.sqlite,'reviewer'),c=createClient(db.env);
  db.sqlite.prepare('UPDATE hqse_lab_review_grants SET expires_at=unixepoch()+120 WHERE id=?').run(g.id);
  const logged=await login(c,g);assert.equal(logged.status,200);assert.ok(logged.value.sessionMaxAgeSeconds<=120);
  assert.throws(()=>db.sqlite.prepare('UPDATE hqse_admin_sessions SET expires_at=expires_at+1').run());
  const now=Date.now;
  try {Date.now=()=>now()+121000;assert.equal((await c.json('/api/admin/review/queue')).status,401);}
  finally {Date.now=now;g.revoke();}
});

test('admin login brute-force budget, malformed payloads, CSRF, duplicate cookies and URL credentials fail closed',async t=>{
  const minute=Date.now();t.mock.method(Date,'now',()=>minute);
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env),g=issueGrant(db.sqlite,'viewer');
  for(const [body,headers,status] of [
    [{role:'viewer',token:g.token},{Origin:'https://unrelated.invalid'},403],
    [{role:'viewer',token:g.token,extra:true},{},400],
    [{role:'admin',token:g.token},{},400],
    [{role:'viewer',token:g.token},{'Content-Type':'text/plain'},415]
  ])assert.equal((await c.json('/api/admin/auth/login',{body,headers})).status,status);
  assert.equal((await login(c,g)).status,200);const original=c.cookie;
  c.cookie=original+'; '+original;assert.equal((await c.json('/api/admin/auth/status')).status,401);c.cookie=original;
  assert.equal((await c.json('/api/admin/summary?token=forbidden')).status,401);
  assert.equal((await c.json('/api/admin/archive/list?page=0&page=0')).status,400);
  for(let i=0;i<9;i++)assert.equal((await c.json('/api/admin/auth/login',{body:{role:'viewer',token:'f'.repeat(64)}})).status,401);
  const denied=await login(c,g);assert.equal(denied.status,429);assert.equal(denied.headers.get('Retry-After'),'60');
  assert.equal((await c.json('/api/admin/auth/logout',{body:{}})).status,200);g.revoke();
});

test('admin login audit/transaction failure creates no usable session and safe retry succeeds',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env),g=issueGrant(db.sqlite,'case_auditor');
  db.failNext(/INSERT INTO hqse_admin_sessions/);assert.equal((await login(c,g)).status,503);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions').get().n,0);assert.equal(c.cookie,'');
  assert.equal((await login(c,g)).status,200);assert.equal((await c.json('/api/admin/archive/list')).status,200);
  g.revoke();assert.equal((await c.json('/api/admin/archive/list')).status,401);
});
