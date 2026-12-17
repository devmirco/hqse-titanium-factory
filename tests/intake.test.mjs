import {createTestDatabase,createClient} from './helpers/sqlite-d1.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker from '../src/worker.mjs';
const request=(c,p,body,options={})=>c.json('/api/interesse/'+p,{body,...options});
async function fixture(t){
 const db=createTestDatabase();t.after(()=>db.close());
 const owner=createClient(db.env),visitor=createClient(db.env);
 const pair=await request(owner,'pair',{});assert.match(pair.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Strict/);
 assert.equal((await request(owner,'list')).status,401);
 const key=pair.value.fingerprint;assert.match(key,/^[a-f0-9]{64}$/);assert.ok(!owner.cookie.includes(key));
 db.sqlite.prepare('INSERT INTO hqse_intake_devices(fingerprint,expires) VALUES(?,unixepoch()+1200)').run(key);
 const notice=(await request(visitor,'status')).value.notice;
 const body={name:'Profilo Sintetico',email:'synthetic@example.invalid',id:'1'.repeat(32),channel:'email',goal:2,terms:24,education:'Diploma',availability:'Da valutare',notice,read:true,phone:''};
 const toggle=enabled=>request(owner,'switch',{enabled,notice});
 return {owner,visitor,key,body,db,toggle};
}
test('intake is separate, closed by default, explicit activation, one receipt on retry, no enrollment',async t=>{
 const {owner,visitor,key,body,db,toggle}=await fixture(t);
 assert.equal((await request(visitor,'send',body)).status,409);
 visitor.cookie='__Host-hqse_intake='+key;
 assert.equal((await request(visitor,'list')).status,401);
 assert.equal((await request(visitor,'switch',{enabled:true,notice:body.notice})).status,401);
 assert.equal((await toggle(true)).value.enabled,true);
 const results=await Promise.all([request(visitor,'send',body),request(visitor,'send',body)]);
 assert.equal(results[0].status,201);assert.deepEqual(results[0].value,results[1].value);
 assert.deepEqual(Object.keys(results[0].value),['reference','enrolled','emailVerified']);
 const list=(await request(owner,'list')).value;assert.equal(list.rows.length,1);assert.equal(list.rows[0].terms,24);
 const update={ref:results[0].value.reference,revision:1,stage:2};
 assert.equal((await request(visitor,'stage',update)).status,401);
 assert.equal((await request(owner,'stage',update)).status,200);
 assert.equal((await request(owner,'stage',update)).status,409);
 assert.equal((await request(owner,'list')).value.rows[0].stage,2);
 assert.equal((await request(owner,'delete',{ref:update.ref,revision:2,confirm:true})).status,200);
 for(const table of ['hqse_intake','enrollments','email_outbox','payment_requests','candidate_contacts'])assert.equal(db.sqlite.prepare('select count(*) n from '+table).get().n,0);
});
test('unverified fields, cross-origin submissions, inconsistent choices and old notice blocked',async t=>{
 const {visitor,body,toggle}=await fixture(t);await toggle(true);
 for(const field of [{terms:0},{terms:25},{goal:5},{education:'random'},{email:'bad'},{phone:'+391234567890'},{read:false},{notice:'old'},{stage:2},{channel:'WhatsApp'},{name:'<b>X</b>'}])assert.equal((await request(visitor,'send',{...body,...field})).status,400);
 assert.equal((await request(visitor,'send',body,{originHeader:false})).status,403);
 assert.equal((await request(visitor,'send?token=a',body)).status,401);
 assert.equal((await request(visitor,'send',{...body,phone:'+391234567890',channel:'WhatsApp'})).status,201);
 await toggle(false);assert.equal((await request(visitor,'send',body)).status,409);
});
test('retention, throttle and owner revocation',async t=>{
 const {owner,visitor,db,body,toggle}=await fixture(t);await toggle(true);
 for(let i=0;i<8;i++)assert.equal((await request(visitor,'send',body)).status,201);
 assert.equal((await request(visitor,'send',body)).status,429);
 db.sqlite.exec('UPDATE hqse_intake SET created=unixepoch()-2592001');
 assert.equal((await request(owner,'list')).value.rows.length,0);
 await worker.scheduled({cron:'5 2 * * *',scheduledTime:Date.now()},db.env);
 assert.equal(db.sqlite.prepare('SELECT count(*) n FROM hqse_intake').get().n,0);
 const cookie=owner.cookie;await request(owner,'logout',{});owner.cookie=cookie;
 assert.equal((await request(owner,'list')).status,401);assert.equal((await request(visitor,'status')).value.enabled,false);
 for(const path of ['/interesse.js','/gestione.js'])new Script(await (await visitor.request(path)).text());
});
