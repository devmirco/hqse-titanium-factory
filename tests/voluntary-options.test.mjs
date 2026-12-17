import test from 'node:test';
import assert from 'node:assert/strict';
import {createTestDatabase,createClient} from './helpers/sqlite-d1.mjs';

test('Voluntary comparisons use current separate consent without changing a subscription or queue',async t=>{
 const db=createTestDatabase();t.after(()=>db.close());
 const c=createClient(db.env), other=createClient(db.env);
 async function post(action,body,status=200,client=c){
  const r=await client.json('/api/lab/relationship/'+action,{body});
  assert.equal(r.status,status,action);
  return r.value;
 }
 for(const user of [c,other])await user.json('/api/start',{body:{}});
 const requested=await post('request',{channel:'written',noticeVersion:'DEMO-1',ack:true});
 await post('verify',{revision:1,code:requested.demoInbox.code,expiresAt:requested.demoInbox.expiresAt});
 await post('compare',{revision:2,option:'support'},409);
 const {previews}=await post('consent',{revision:2,optIn:true});
 const options=previews.filter(p=>p.options.length);
 assert.equal(options.length,1);assert.equal(options[0].kind,'welcome');
 assert.deepEqual(options[0].options.map(x=>x.option),['renewal','support']);
 await post('compare',{revision:3,option:'renewal'},409,other);
 for(const option of ['renewal','support','support']){
  const r=await post('compare',{revision:3,option});
  assert.equal(r.contact.revision,3);assert.equal(r.deliveryEnabled,false);
  assert.equal(r.comparison.option,option);assert.equal(r.comparison.send,false);
  assert.equal(r.comparison.orderCreated,false);assert.equal(r.comparison.automaticRenewal,false);
  assert.match(r.comparison.detail,option==='renewal'?/nuova accettazione/:/preventivo separato/);
  assert.ok(r.comparison.alternative);
  assert.deepEqual(r.previews,previews);
 }
 await post('compare',{revision:3,option:'renewal',accept:true},400);
 await post('compare',{revision:3,option:'constructor'},400);
 const revoked=await post('consent',{revision:2,optIn:false});
 assert.ok(revoked.previews.every(p=>!p.options.length));
 await post('compare',{revision:3,option:'renewal'},409);
 await post('consent',{revision:4,optIn:true});
 await post('compare',{revision:3,option:'support'},409);
 await post('compare',{revision:5,option:'support'});
 await post('cancel',{revision:5,ack:true});
 await post('compare',{revision:6,option:'support'},409);
 for(const table of ['email_outbox','enrollments','payment_requests','contract_acceptances'])
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM '+table).get().n,0);
});
