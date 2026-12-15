import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash,randomBytes} from 'node:crypto';
import worker,{storeCanonicalDossier,readerDemoPdf} from '../src/worker.mjs';
import {createTestDatabase,createClient,completeOrientation} from './helpers/sqlite-d1.mjs';

const digest=value=>createHash('sha256').update(value).digest('hex');
async function checked(client,path,body,status=200,options={}){
  const result=await client.json(path,{...body===undefined?{}:{body},...options});
  assert.equal(result.status,status,`${path}: expected HTTP ${status}, received ${result.status}`);return result.value;
}
function dossierGrant(db){
  const token=randomBytes(32).toString('hex'),id='synthetic-dossier-'+randomBytes(8).toString('hex');
  db.sqlite.prepare('INSERT INTO hqse_dossier_install_grants(id,token_hash,expires_at) VALUES(?,?,unixepoch()+900)').run(id,digest(token));return id;
}

test('real candidate sessions: safe cookie, reload persistence, expiry, new identity and no session fixation',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const candidate=createClient(db.env);
  const start=await candidate.json('/api/start',{body:{}});assert.equal(start.status,200);
  assert.match(start.headers.get('Set-Cookie'),/^hqse=[a-f0-9-]{36}; Path=\/; Secure; HttpOnly; SameSite=Strict; Max-Age=604800$/);
  await completeOrientation(candidate);const originalCookie=candidate.cookie;
  const reload=createClient(db.env);reload.cookie=originalCookie;const profile=await checked(reload,'/api/profile');assert.ok(profile.result);
  const before=await checked(reload,'/api/start',{});assert.equal(reload.cookie,originalCookie);assert.equal(Object.keys(before.answers).length,10);
  const ambiguous=createClient(db.env);ambiguous.cookie=originalCookie+'; '+originalCookie;
  await checked(ambiguous,'/api/profile',undefined,403);await checked(ambiguous,'/api/start',{});assert.notEqual(ambiguous.cookie,originalCookie);
  const malformed=createClient({DB:{prepare(){throw Error('Malformed cookie must be rejected before database access');}}});malformed.cookie='hqse='+'a'.repeat(36);
  await checked(malformed,'/api/profile',undefined,403);
  db.sqlite.prepare("UPDATE sessions SET updated=datetime('now','-8 days') WHERE id=?").run(originalCookie.slice(5));
  await checked(candidate,'/api/profile',undefined,403);await checked(candidate,'/api/reader/state?kind=demo',undefined,401);
  await checked(candidate,'/api/lab/application/status',undefined,401);
  const restarted=await checked(candidate,'/api/start',{});assert.notEqual(candidate.cookie,originalCookie);assert.deepEqual(restarted.answers,{});
  const attackerChosen='11111111-1111-4111-8111-111111111111',fixed=createClient(db.env);fixed.cookie='hqse='+attackerChosen;
  await checked(fixed,'/api/start',{});assert.notEqual(fixed.cookie,'hqse='+attackerChosen);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM sessions WHERE id=?').get(attackerChosen).n,0);
  const currentCookie=candidate.cookie;await checked(candidate,'/api/delete',{});assert.equal(candidate.cookie,'');
  const replay=createClient(db.env);replay.cookie=currentCookie;await checked(replay,'/api/lab/application/status',undefined,401);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM candidate_contacts').get().n,0);
});

test('real masterclass registration: idempotent previews, isolation, cancellation after throttle and final withdrawal',async t=>{
  const minute=Date.now();t.mock.method(Date,'now',()=>minute);
  const db=createTestDatabase();t.after(()=>db.close());const candidate=createClient(db.env),other=createClient(db.env);
  for(const client of [candidate,other])await checked(client,'/api/start',{});
  const prefix='/api/lab/masterclass/';const empty=await checked(candidate,prefix+'status');assert.equal(empty.state,'none');
  const first=await checked(candidate,prefix+'register',{ack:true});assert.equal(first.state,'registered');assert.equal(first.previews.length,3);assert.equal(first.deliveryEnabled,false);assert.equal(first.realRegistration,false);
  const again=await checked(candidate,prefix+'register',{ack:true});assert.equal(again.registeredAt,first.registeredAt);assert.equal(again.revision,1);
  assert.equal((await checked(other,prefix+'status')).state,'none');
  for(let i=0;i<10;i++)await checked(candidate,prefix+'register',{ack:true});
  await checked(candidate,prefix+'register',{ack:true},429);
  const stopped=await checked(candidate,prefix+'cancel',{ack:true});assert.equal(stopped.state,'cancelled');assert.equal(stopped.previews.length,0);assert.equal(stopped.revision,2);
  const stoppedAgain=await checked(candidate,prefix+'cancel',{ack:true});assert.equal(stoppedAgain.revision,2);assert.equal(stoppedAgain.cancelledAt,stopped.cancelledAt);
  db.sqlite.prepare("DELETE FROM hqse_request_budget WHERE scope LIKE 'masterclass:%'").run();
  await checked(candidate,prefix+'register',{ack:true},409);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_masterclass_registration').get().n,1);
  await checked(candidate,'/api/delete',{});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_masterclass_registration').get().n,0);
});

test('real dossier storage: multi-chunk exact SHA, transaction rollback, one-time grant and corruption fails integrity',async t=>{
  const bytes=new Uint8Array(Buffer.concat([readerDemoPdf(),Buffer.from(('\n% SYNTHETIC TEST PADDING ONLY').repeat(12000))]));
  const expected={sha:digest(bytes),size:bytes.length};assert.ok(bytes.length>262144);
  for(const failure of ['none','transaction','corruption']){
    const db=createTestDatabase();t.after(()=>db.close());const id=dossierGrant(db);
    if(failure==='transaction'){
      db.failNext(/INSERT INTO document_chunks/);await assert.rejects(storeCanonicalDossier(db.DB,bytes,expected,id));
      assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM documents').get().n,0);
      assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM document_chunks').get().n,0);
      assert.equal(db.sqlite.prepare('SELECT used_at FROM hqse_dossier_install_grants WHERE id=?').get(id).used_at,null);
    }
    if(failure==='corruption'){
      const batch=db.DB.batch;db.DB.batch=async statements=>{const result=await batch(statements);db.sqlite.prepare("UPDATE document_chunks SET bytes=? WHERE kind='dossier' AND part=0").run(new Uint8Array([0]));return result;};
      await assert.rejects(storeCanonicalDossier(db.DB,bytes,expected,id));
      assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_dossier_integrity').get().n,0);continue;
    }
    const stored=await storeCanonicalDossier(db.DB,bytes,expected,id);assert.equal(stored.verified,true);assert.equal(stored.sha,expected.sha);assert.equal(stored.parts,Math.ceil(bytes.length/262144));
    const chunks=db.sqlite.prepare("SELECT bytes FROM document_chunks WHERE kind='dossier' ORDER BY part").all();assert.equal(digest(Buffer.concat(chunks.map(row=>Buffer.from(row.bytes)))),expected.sha);
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_dossier_integrity WHERE sha=?').get(expected.sha).n,1);
    assert.notEqual(db.sqlite.prepare('SELECT used_at FROM hqse_dossier_install_grants WHERE id=?').get(id).used_at,null);
    await assert.rejects(storeCanonicalDossier(db.DB,bytes,expected,id));
  }
});

test('real receipt reconciliation: failed writes roll back, retry is exact, confirmations stay synthetic and immutable',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const candidate=createClient(db.env);await checked(candidate,'/api/start',{});
  const draft=await checked(candidate,'/api/lab/case/draft',{n:7,party:'consumer',firstMonth:'2027-12'});
  await checked(candidate,'/api/lab/case/accept',{sha:draft.sha,simulation:true,terms:true,privacy:true});
  await checked(candidate,'/api/lab/payment/create',{sha:draft.sha});
  const fixture=await candidate.request('/api/lab/payment/fixture?sha='+draft.sha);assert.equal(fixture.status,200);const bytes=Buffer.from(await fixture.arrayBuffer());
  const upload=()=>candidate.request('/api/lab/payment/receipt?sha='+draft.sha,{method:'POST',headers:{'Content-Type':'application/pdf'},raw:bytes});
  db.failNext(/UPDATE hqse_lab_payment_cases SET status='receipt_received'/);
  assert.ok([500,503].includes((await upload()).status));
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_receipts').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT status FROM hqse_lab_payment_cases').get().status,'created');
  assert.equal((await upload()).status,200);assert.equal((await upload()).status,200);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_receipts').get().n,1);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_events').get().n,2);
  db.failNext(/INSERT OR IGNORE INTO hqse_lab_payment_events/);
  const failed=await candidate.json('/api/lab/payment/simulate',{body:{sha:draft.sha,confirm:true}});assert.ok([500,503].includes(failed.status));
  assert.equal(db.sqlite.prepare('SELECT status FROM hqse_lab_payment_cases').get().status,'receipt_received');
  const confirmed=await checked(candidate,'/api/lab/payment/simulate',{sha:draft.sha,confirm:true});
  assert.equal(confirmed.receiptSha,digest(bytes));assert.equal(confirmed.status,'simulated_confirmed');assert.equal(confirmed.realPayment,false);
  assert.equal(confirmed.schedule.reduce((sum,row)=>sum+row.amountCents,0),450000);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_events').get().n,3);
  assert.throws(()=>db.sqlite.prepare("UPDATE hqse_lab_payment_receipts SET bytes=?").run(new Uint8Array([0])));
  assert.throws(()=>db.sqlite.exec("UPDATE lab_acceptances SET identity='Changed'"));
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM payment_requests').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);
});

test('API perimeter: methods, credential query strings, duplicate parameters and cross-site reads are denied before data access',async()=>{
  const env={DB:{prepare(){throw Error('Security rejection should precede database access');}}},origin='https://hqse.example.invalid';
  const routes=[
    ['/api/profile','GET'],['/api/document/dossier','GET'],['/api/document-status','GET'],['/api/reader/state','GET'],
    ['/api/admin/summary','GET'],['/api/admin/review/queue','GET'],['/api/admin/archive/list','GET'],['/api/admin/auth/status','GET'],
    ['/api/lab/payment/status','GET'],['/api/lab/application/status','GET'],['/api/lab/onboarding','GET'],['/api/lab/relationship/status','GET'],
    ['/api/start','POST'],['/api/answer','POST'],['/api/delete','POST'],['/api/review','POST'],['/api/complete','POST'],
    ['/api/lab/case/accept','POST'],['/api/lab/payment/receipt','POST'],['/api/lab/payment/simulate','POST'],
    ['/api/admin/review/transition','POST'],['/api/admin/auth/login','POST'],['/api/admin/auth/logout','POST']
  ];
  for(const [path,method] of routes){
    for(const wrong of ['PUT','DELETE','PATCH','OPTIONS']){const response=await worker.fetch(new Request(origin+path,{method:wrong}),env);assert.equal(response.status,405,path);assert.equal(response.headers.get('Allow'),method);}
    const request=(query,headers={})=>new Request(origin+path+query,{method,headers:{...method==='POST'?{Origin:origin,'Content-Type':'application/json'}:{},...headers},...method==='POST'?{body:'{}'}:{}});
    for(const key of ['token','SECRET','password','access_token'])assert.equal((await worker.fetch(request('?'+key+'=forbidden'),env)).status,401,path);
    assert.equal((await worker.fetch(request('?page=1&page=2'),env)).status,400,path);
    assert.equal((await worker.fetch(request('',{Origin:'https://unrelated.invalid'}),env)).status,403,path);
    assert.equal((await worker.fetch(request('',{'Sec-Fetch-Site':'cross-site'}),env)).status,403,path);
    assert.equal((await worker.fetch(request('',{Cookie:'x'.repeat(8193)}),env)).status,431,path);
  }
  assert.equal((await worker.fetch(new Request(origin+'/api/admin/delete'),env)).status,404);
});
