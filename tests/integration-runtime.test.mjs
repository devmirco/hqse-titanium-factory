import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {backup} from 'node:sqlite';
import worker from '../src/worker.mjs';
import {createTestDatabase,createClient,completeOrientation,candidateInput,issueGrant,serveWorker} from './helpers/sqlite-d1.mjs';

const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
async function checked(client,path,body,status=200,extra={}) {
  const result=await client.json(path,{...body===undefined?{}:{body},...extra});
  assert.equal(result.status,status,`${path}: ${JSON.stringify(result.value)}`);
  return result.value;
}
async function paidFixture(client,n=24,party='consumer') {
  await checked(client,'/api/start',{});
  const draft=await checked(client,'/api/lab/case/draft',{n,party,firstMonth:'2027-12'});
  assert.equal(draft.sha,digest(draft.text));
  await checked(client,'/api/lab/case/accept',{sha:draft.sha,simulation:true,terms:true,privacy:true});
  const payment=await checked(client,'/api/lab/payment/create',{sha:draft.sha});
  const response=await client.request('/api/lab/payment/fixture?sha='+draft.sha);
  assert.equal(response.status,200);const bytes=Buffer.from(await response.arrayBuffer());
  await checked(client,'/api/lab/payment/receipt?sha='+draft.sha,undefined,200,{method:'POST',headers:{'Content-Type':'application/pdf'},raw:bytes});
  const confirmed=await checked(client,'/api/lab/payment/simulate',{sha:draft.sha,confirm:true});
  return {draft,payment,confirmed,bytes};
}

test('real Worker and canonical SQLite: all 24 individual plans, declarations, receipts, hashes, dates and retry idempotency',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());
  for(let n=1;n<=24;n++) {
    const c=createClient(db.env),party=n%2?'consumer':'professional',f=await paidFixture(c,n,party);
    assert.equal(f.draft.party,party);
    assert.equal(f.confirmed.status,'simulated_confirmed');
    assert.equal(f.confirmed.realPayment,false);assert.equal(f.confirmed.realEnrollment,false);
    assert.equal(f.confirmed.plan.initialCents+f.confirmed.schedule.reduce((sum,row)=>sum+row.amountCents,0),499700);
    assert.equal(f.confirmed.schedule.length,n);
    f.confirmed.schedule.forEach((row,i)=>assert.equal(row.dueDate,new Date(Date.UTC(2027,11+i,5)).toISOString().slice(0,10)));
    const repeat=await checked(c,'/api/lab/payment/simulate',{sha:f.draft.sha,confirm:true});
    assert.equal(repeat.simulatedAt,f.confirmed.simulatedAt);assert.equal(repeat.reference,f.payment.reference);
    const copy=await checked(c,'/api/lab/case/copy',{sha:f.draft.sha,ack:true});
    assert.equal(copy.initialCents,49700);assert.equal(copy.realPayment,false);
    const status=await checked(c,'/api/lab/case/status?sha='+f.draft.sha);
    assert.equal(status.sha,digest(status.text));assert.deepEqual(status.declarations,{simulation:true,terms:true,privacy:true});
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_events WHERE contract_sha=?').get(f.draft.sha).n,3);
  }
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM payment_requests').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
});

test('real Worker and canonical SQLite: authenticated roles, positive CRM review and audit, stale revision, grant expiry and revocation',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env);
  await completeOrientation(c);const application=(await checked(c,'/api/lab/application/submit',candidateInput)).application;
  const grants=['viewer','reviewer','case_auditor'].map(role=>issueGrant(db.sqlite,role));
  const endpoints=['/api/admin/summary','/api/admin/review/queue','/api/admin/archive/list'];
  for(let role=0;role<grants.length;role++) for(let endpoint=0;endpoint<endpoints.length;endpoint++) {
    const result=await c.json(endpoints[endpoint],{token:grants[role].token});
    assert.equal(result.status,role===endpoint?200:401);
    assert.equal(JSON.stringify(result.value).includes(grants[role].token),false);
    assert.equal(result.headers.get('Cache-Control'),'no-store');
  }
  const reviewer=grants[1],transition={reference:application.reference,revision:0,state:'reviewed'};
  await checked(c,'/api/admin/review/transition',transition,403,{token:reviewer.token,headers:{Origin:'https://unrelated.invalid'}});
  const reviewed=await checked(c,'/api/admin/review/transition',transition,200,{token:reviewer.token});assert.equal(reviewed.revision,1);
  await checked(c,'/api/admin/review/transition',transition,409,{token:reviewer.token});
  const queue=await checked(c,'/api/admin/review/queue',undefined,200,{token:reviewer.token});
  assert.equal(queue.rows[0].state,'reviewed');assert.equal(queue.rows[0].history.length,1);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_review_events').get().n,1);
  await checked(c,'/api/lab/application/withdraw',{ack:true});
  await checked(c,'/api/admin/review/transition',{...transition,revision:1,state:'closed'},409,{token:reviewer.token});
  for(let i=0;i<grants.length;i++){grants[i].revoke();await checked(c,endpoints[i],undefined,401,{token:grants[i].token});}
  const expired=issueGrant(db.sqlite,'viewer');
  db.sqlite.prepare('UPDATE hqse_admin_view_grants SET created=unixepoch()-100,expires_at=unixepoch()-1 WHERE id=?').run(expired.id);
  await checked(c,endpoints[0],undefined,401,{token:expired.token});expired.revoke();
});

test('real Worker and canonical SQLite: separate test/commercial dashboard, complete onboarding and irreversible withdrawal',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env);await completeOrientation(c);
  const app=(await checked(c,'/api/lab/application/submit',candidateInput)).application;
  await paidFixture(c);const reviewer=issueGrant(db.sqlite,'reviewer'),viewer=issueGrant(db.sqlite,'viewer');
  await checked(c,'/api/admin/review/transition',{reference:app.reference,revision:0,state:'reviewed'},200,{token:reviewer.token});
  const onboard=await checked(c,'/api/lab/onboarding');assert.equal(onboard.ready,true);assert.ok(onboard.steps.every(s=>s.done));assert.equal(onboard.realEnrollment,false);assert.equal(onboard.deliveryEnabled,false);
  const stats=await checked(c,'/api/admin/summary',undefined,200,{token:viewer.token});
  assert.equal(stats.metrics.test.sessions,1);assert.equal(stats.metrics.test.answered_all,1);assert.equal(stats.metrics.test.lab_simulated_confirmed,1);
  assert.equal(stats.metrics.commercial.sessions,0);assert.equal(stats.metrics.commercial.enrollment_recorded,0);assert.equal(stats.commercialEnrollmentEnabled,false);
  await checked(c,'/api/lab/application/withdraw',{ack:true});const stopped=await checked(c,'/api/lab/onboarding');assert.equal(stopped.ready,false);assert.equal(stopped.withdrawn,true);
  await checked(c,'/api/lab/application/submit',candidateInput,409);reviewer.revoke();viewer.revoke();
});

test('real Worker and canonical SQLite: protected archive, canonical receipts, session isolation and immutable snapshots',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const owner=createClient(db.env),other=createClient(db.env);
  const f=await paidFixture(owner),g=issueGrant(db.sqlite,'case_auditor');await checked(other,'/api/start',{});
  await checked(other,'/api/lab/case/status?sha='+f.draft.sha,undefined,404);
  await checked(other,'/api/lab/payment/status?sha='+f.draft.sha,undefined,404);
  await checked(other,'/api/lab/payment/fixture?sha='+f.draft.sha,undefined,404);
  await checked(owner,'/api/lab/payment/receipt?sha='+f.draft.sha,undefined,422,{method:'POST',headers:{'Content-Type':'application/pdf'},raw:Buffer.from('%PDF-1.4 invalid private upload')});
  const result=await checked(owner,'/api/admin/archive/case?reference='+f.payment.reference,undefined,200,{token:g.token});
  assert.equal(digest(result.case.contractText),f.draft.sha);assert.equal(result.case.plan.installments.length,24);
  const receipt=await owner.request('/api/admin/archive/receipt?reference='+f.payment.reference,{token:g.token});assert.equal(receipt.status,200);assert.equal(digest(Buffer.from(await receipt.arrayBuffer())),digest(f.bytes));
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_archive_audit').get().n,2);
  assert.throws(()=>db.sqlite.prepare("UPDATE lab_contracts SET body='tampered' WHERE sha=?").run(f.draft.sha));
  g.revoke();await checked(owner,'/api/admin/archive/case?reference='+f.payment.reference,undefined,401,{token:g.token});
});

test('real Worker and canonical SQLite: voluntary consent, deduplication, scheduled previews, stale opt-out and no email dispatch',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env);await checked(c,'/api/start',{});
  const endpoint='/api/lab/relationship/';
  let state=await checked(c,endpoint+'request',{channel:'written',noticeVersion:'DEMO-1',ack:true});
  assert.equal(state.contact.marketingOptIn,false);assert.equal(state.contact.emailVerified,false);
  await checked(c,endpoint+'consent',{revision:1,optIn:true},409);
  state=await checked(c,endpoint+'verify',{revision:1,code:state.demoInbox.code,expiresAt:state.demoInbox.expiresAt});assert.equal(state.identityVerified,false);assert.equal(state.contact.emailVerified,false);
  state=await checked(c,endpoint+'consent',{revision:2,optIn:true});
  assert.equal(state.previews.filter(row=>row.purpose==='voluntary').length,6);
  assert.equal(state.previews.filter(row=>row.status==='scheduled').length,5);
  const count=db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_preview_outbox').get().n;
  await checked(c,endpoint+'refresh',{});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_preview_outbox').get().n,count);
  // Exhaust the positive-action budget. Opt-out and deletion must remain reachable.
  for(let i=0;i<32;i++) await c.json(endpoint+'refresh',{body:{}});
  state=await checked(c,endpoint+'consent',{revision:1,optIn:false});assert.equal(state.contact.marketingOptIn,false);
  assert.equal(state.previews.filter(row=>row.purpose==='voluntary'&&row.status==='suppressed'&&row.body===null).length,6);
  state=await checked(c,endpoint+'cancel',{revision:state.contact.revision,ack:true});assert.equal(state.contact.cancelled,true);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
  await checked(c,'/api/delete',{});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_preview_outbox').get().n,0);
});

test('real Worker and canonical SQLite: protected 79-page reader, bookmark persistence, original denial and deletion cascade',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env),other=createClient(db.env);
  await checked(c,'/api/start',{});await checked(other,'/api/start',{});
  const first=await checked(c,'/api/reader/state?kind=demo');assert.equal(first.page,1);
  const saved=await checked(c,'/api/reader/bookmark',{kind:'demo',page:37,zoom:150});assert.equal(saved.page,37);assert.equal(saved.zoom,150);
  assert.equal((await checked(c,'/api/reader/state?kind=demo')).page,37);assert.equal((await checked(other,'/api/reader/state?kind=demo')).page,1);
  await checked(c,'/api/reader/state?kind=original',undefined,403);await checked(c,'/api/document/dossier',undefined,403);
  await checked(c,'/api/reader/bookmark',{kind:'demo',page:80,zoom:150},400);
  await checked(c,'/api/reader/bookmark',{kind:'demo',page:37,zoom:150},403,{headers:{Origin:'https://unrelated.invalid'}});
  const response=await c.request('/api/reader/demo.pdf'),pdf=Buffer.from(await response.arrayBuffer());
  assert.equal(response.status,200);assert.equal(response.headers.get('X-Frame-Options'),'SAMEORIGIN');assert.equal(digest(pdf),first.documentSha);assert.equal((pdf.toString().match(/\/Type \/Page\b/g)||[]).length,79);
  await checked(c,'/api/delete',{});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_reader_bookmarks').get().n,0);
});

test('real HTTP Worker and SQLite: concurrent reservation requests cap at 30 and release recovers a place without enrollment',async t=>{
  const db=createTestDatabase();const server=await serveWorker(db.env);t.after(async()=>{await server.close();db.close();});
  const clientOptions={origin:server.origin,transport:r=>fetch(r)};
  const c=createClient(db.env,clientOptions),questions=await completeOrientation(c);
  const answers=JSON.stringify(Object.fromEntries(questions.map(q=>[q[0],q[2][0]]))),clients=[c];
  for(let i=1;i<31;i++){const next=createClient(db.env,clientOptions);await checked(next,'/api/start',{});db.sqlite.prepare('UPDATE sessions SET answers=? WHERE id=?').run(answers,next.cookie.slice(5));clients.push(next);}
  await Promise.all(clients.map(client=>checked(client,'/api/lab/application/submit',candidateInput)));
  const results=await Promise.all(clients.map(client=>client.json('/api/lab/reservation/hold',{body:{ack:true}})));
  assert.equal(results.filter(x=>x.status===200).length,30);assert.equal(results.filter(x=>x.status===409).length,1);
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_lab_reservations WHERE state='held'").get().n,30);
  const released=results.findIndex(x=>x.status===200),denied=results.findIndex(x=>x.status===409);
  await checked(clients[released],'/api/lab/reservation/release',{ack:true});
  await checked(clients[denied],'/api/lab/reservation/hold',{ack:true});
  assert.equal(db.sqlite.prepare("SELECT COUNT(*) n FROM hqse_lab_reservations WHERE state='held'").get().n,30);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);assert.deepEqual(server.errors,[]);
});

test('real Worker and SQLite: mutation limits, malformed streamed bodies, security denial and cleanup after budget exhaustion',async t=>{
  const minute=Date.now();t.mock.method(Date,'now',()=>minute);
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env);await checked(c,'/api/start',{});
  const sha='a'.repeat(64),path='/api/lab/payment/create';
  const burst=await Promise.all(Array.from({length:15},()=>c.json(path,{body:{sha}})));
  assert.equal(burst.filter(x=>x.status===409).length,12);assert.equal(burst.filter(x=>x.status===429).length,3);assert.ok(burst.filter(x=>x.status===429).every(x=>x.headers.get('Retry-After')==='60'));
  for(const [raw,headers,status] of [[' '.repeat(513),{},413],['{"sha":"'+sha+'","extra":1}',{},400],['{}',{'Content-Type':'application/jsonx'},415],['{}',{Origin:'https://evil.invalid'},403]]) {
    const r=await c.request(path,{method:'POST',raw,headers:{'Content-Type':'application/json',...headers}});assert.equal(r.status,status);
  }
  await checked(c,'/api/answer',{key:"x' OR 1=1 --",value:'<script>alert(1)</script>'},400);
  assert.equal(db.sqlite.prepare('SELECT answers FROM sessions').get().answers,'{}');
  await checked(c,'/api/delete',{});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM sessions').get().n,0);
});

test('real Worker and SQLite: failed transaction rollback, safe retry, temporary database errors and immutable commercial gates',async t=>{
  const db=createTestDatabase();t.after(()=>db.close());const c=createClient(db.env);await checked(c,'/api/start',{});
  const draft=await checked(c,'/api/lab/draft',{n:1});await checked(c,'/api/lab/accept',{sha:draft.sha,ack:true,specific:true});
  db.failNext(/INSERT OR IGNORE INTO hqse_lab_payment_events/);
  await checked(c,'/api/lab/payment/create',{sha:draft.sha},500);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_cases').get().n,0);
  const retry=await checked(c,'/api/lab/payment/create',{sha:draft.sha});assert.equal(retry.status,'created');
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_cases').get().n,1);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_events').get().n,1);
  db.failNext(/FROM sessions/);await checked(c,'/api/lab/application/status',undefined,503);
  await checked(c,'/api/lab/application/status');await checked(c,'/api/complete',{},409);
  assert.equal(db.sqlite.prepare('SELECT active FROM cohorts WHERE id=1').get().active,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);
});

test('isolated backup and restore: actual SQLite backup, restored Worker session/contracts/receipts, hashes and foreign keys',async t=>{
  const folder=mkdtempSync(join(tmpdir(),'hqse-restore-')),db=createTestDatabase();let restored;
  t.after(()=>{restored?.close();db.close();rmSync(folder,{recursive:true,force:true});});
  const c=createClient(db.env);await completeOrientation(c);const f=await paidFixture(c,24);
  const file=join(folder,'restore.sqlite');await backup(db.sqlite,file);
  restored=createTestDatabase(file,{seed:false});const recovered=createClient(restored.env);recovered.cookie=c.cookie;
  assert.equal(restored.sqlite.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.equal(restored.sqlite.prepare('PRAGMA foreign_key_check').all().length,0);
  const contract=await checked(recovered,'/api/lab/case/status?sha='+f.draft.sha);assert.equal(contract.sha,digest(contract.text));
  const payment=await checked(recovered,'/api/lab/payment/status?sha='+f.draft.sha);assert.equal(payment.status,'simulated_confirmed');assert.equal(payment.receiptSha,digest(f.bytes));
  assert.equal((await checked(recovered,'/api/start',{})).answers.goal,(await checked(c,'/api/start',{})).answers.goal);
  await checked(recovered,'/api/delete',{});assert.equal(restored.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_receipts').get().n,0);
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_payment_receipts').get().n,1);
});

test('real HTTP public CTA destinations, FAQ anchors, static assets and no commercial collection',async t=>{
  const db=createTestDatabase(),server=await serveWorker(db.env);t.after(async()=>{await server.close();db.close();});
  for(const path of ['/','/orientamento','/candidatura','/masterclass','/masterclass/materiali','/masterclass/guida']) {
    const response=await fetch(server.origin+path),body=await response.text();assert.equal(response.status,200,path);
    for(const [,link] of body.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)) {const r=await fetch(server.origin+link);assert.equal(r.status,200,`${path} -> ${link}`);}
    if(path==='/candidatura'){assert.match(body,/non ancora aperte/);assert.doesNotMatch(body,/<form/);}
    if(path==='/orientamento'){
      assert.equal((body.match(/class="faq"/g)||[]).length,100);
      for(const [,anchor] of body.matchAll(/href="#([^"]+)"/g))assert.ok(body.includes('id="'+anchor+'"'),anchor);
    }
  }
  const manifest=await(await fetch(server.origin+'/manifest.json')).json();assert.equal(manifest.display,'standalone');
  for(const icon of manifest.icons){const r=await fetch(server.origin+icon.src);assert.equal(r.status,200);assert.equal(r.headers.get('Content-Type'),'image/png');}
  assert.deepEqual(server.errors,[]);
});

test('simulated inbox binds codes to session, revision and expiry with no delivery or identity upgrade',async t=>{
 const db=createTestDatabase();t.after(()=>db.close());
 const path='/api/lab/relationship/',a=createClient(db.env),b=createClient(db.env);
 for(const c of [a,b]){
  await checked(c,'/api/start',{});
  await checked(c,path+'request',{channel:'call',noticeVersion:'DEMO-1',ack:true});
 }
 const {code,expiresAt,send}=(await checked(a,path+'status')).demoInbox;
 assert.match(code,/^\d{8}$/);assert.equal(send,false);
 const answer={revision:1,code,expiresAt};
 await checked(a,path+'verify',{revision:1,code:'HQSE-DEMO'},400);
 await checked(b,path+'verify',answer,409);
 await checked(a,path+'verify',{...answer,revision:2},409);
 await checked(a,path+'verify',{...answer,expiresAt:expiresAt-601},409);
 await checked(a,path+'verify',{...answer,code:(code[0]==='0'?'1':'0')+code.slice(1)},409);
 const done=await checked(a,path+'verify',answer);
 assert.equal(done.demoInbox,null);assert.equal(done.contact.demoVerified,true);
 assert.equal(done.contact.marketingOptIn,false);assert.equal(done.emailVerified,false);assert.equal(done.identityVerified,false);
 await checked(a,path+'verify',answer,409);
 await checked(b,path+'cancel',{revision:1,ack:true});
 assert.equal((await checked(b,path+'status')).demoInbox,null);
 assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
 await checked(a,'/api/delete',{});
 assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_relationship WHERE verified_demo_at IS NOT NULL').get().n,0);
});

test('same candidate and reviewer next action, withdrawal suppresses channel and assignments',async t=>{
 const db=createTestDatabase();const c=createClient(db.env);
 await completeOrientation(c);const app='/api/lab/application/',review='/api/admin/review/';
 const {application}=await checked(c,app+'submit',candidateInput);
 assert.equal(application.guidance.owner,'Orientamento');
 const reviewer=issueGrant(db.sqlite,'reviewer');t.after(()=>{reviewer.revoke();db.close()});
 const auth={token:reviewer.token};
 await checked(c,review+'transition',{reference:application.reference,revision:0,state:'needs_information'},200,auth);
 const {guidance}=(await checked(c,app+'status')).application;
 assert.equal(guidance.owner,'Candidato');assert.equal(guidance.channel,'risposta scritta');
 assert.equal(guidance.admitted,false);assert.equal(guidance.booked,false);
 assert.deepEqual((await checked(c,review+'queue',undefined,200,auth)).rows[0].guidance,guidance);
 const closed=(await checked(c,app+'withdraw',{ack:true})).application.guidance;
 assert.equal(closed.state,'withdrawn');assert.equal(closed.owner,'Nessuno');assert.equal(closed.channel,null);
 assert.deepEqual((await checked(c,review+'queue',undefined,200,auth)).rows[0].guidance,closed);
});
