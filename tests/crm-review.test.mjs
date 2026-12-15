import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import worker from '../src/worker.mjs';
import {verifyPublicCopy} from '../scripts/verify-public-copy.mjs';
const origin='https://hqse.example.invalid',token='d'.repeat(64),digest=createHash('sha256').update(token).digest('hex'),reference='HQSE-TEST-'+'A'.repeat(24);
const req=(action,body,opts={})=>new Request(origin+'/api/admin/review/'+action,{method:body===undefined?'GET':'POST',headers:{...(opts.anonymous?{}:{Authorization:'Bearer '+token}),...(body===undefined?{}:{'Content-Type':'application/json',...(opts.cross?{}:{Origin:origin})})},...(body===undefined?{}:{body:JSON.stringify(body)})});
function mock({grant=true,expired=false,conflict=false}={}){
 let state='pending',revision=0,reads=0,writes=0;
 const DB={prepare(sql){return {
  bind(...v){this.args=v;return this;},
  async first(){assert.match(sql,/FROM hqse_lab_review_grants/);assert.equal(this.args[0],digest);assert.match(sql,/revoked_at IS NULL/);return grant?{id:'fixture',expires_at:Math.floor(Date.now()/1000)+(expired?-1:3600)}:null;},
  async all(){
   assert.match(sql,/s\.test=1/);
   if(sql.startsWith('WITH q AS')){assert.match(sql,/LIMIT 51 OFFSET/);assert.deepEqual(this.args,['all','all',0]);return {success:true,results:[{reference,request_kind:'orientation',availability:'5to10',requirements:'to_verify',contact_preference:'written',created:'fixture',state,revision,history:'[]',email:'forbidden@example.invalid',session_id:'private'}]};}
   assert.match(sql,/a\.status='submitted_test'/);assert.match(sql,/expires_at>unixepoch/);assert.match(sql,/RETURNING state,revision/);writes++;
   const none={success:true,results:[],meta:{changes:0}};
   if(conflict||state==='closed')return none;
   if(sql.startsWith('INSERT INTO hqse_lab_candidate_reviews')){if(revision!==0)return none;state=this.args[0];revision=1;}
   else{if(this.args[2]!==revision||state===this.args[0])return none;state=this.args[0];revision++;}
   return {success:true,results:[{state,revision}],meta:{changes:2}};
  },
  async run(){assert.match(sql,/INSERT INTO hqse_lab_review_reads/);reads++;return {success:true,meta:{changes:1}};}
 };}};
 return {DB,reads:()=>reads,writes:()=>writes};
}
test('review operator authorization is separate and fails closed',async()=>{assert.equal((await worker.fetch(req('queue',undefined,{anonymous:true}),{})).status,401);const a=mock({grant:false});assert.equal((await worker.fetch(req('queue'),a)).status,401);assert.equal(a.reads(),0);const b=mock({expired:true});assert.equal((await worker.fetch(req('queue'),b)).status,401);assert.equal((await worker.fetch(req('transition',{reference,revision:0,state:'reviewed'},{cross:true}),{})).status,403);assert.equal(b.writes(),0);});
test('review queue returns allowlisted fields and audited synthetic data only',async()=>{const e=mock();const r=await worker.fetch(req('queue'),e);assert.equal(r.status,200);const j=await r.json();assert.equal(j.test,true);assert.equal(j.commercialEnrollmentEnabled,false);assert.equal(j.rows[0].state,'pending');assert.equal(j.rows[0].email,undefined);assert.equal(j.rows[0].session_id,undefined);assert.equal(e.reads(),1);assert.equal((await worker.fetch(req('queue?state=bad'),e)).status,400);assert.equal((await worker.fetch(req('queue?page=-1'),e)).status,400);});
test('review transitions are explicit, revision guarded, closed terminal and never admit a person',async()=>{const e=mock();assert.equal((await worker.fetch(req('transition',{reference,revision:0,state:'approved'}),e)).status,400);assert.equal((await worker.fetch(req('transition',{reference,revision:0,state:'reviewed',email:'forbidden'}),e)).status,400);const send=(revision,state)=>worker.fetch(req('transition',{reference,revision,state}),e);let r=await send(0,'needs_information');assert.equal(r.status,200);assert.equal((await r.json()).revision,1);assert.equal((await send(0,'reviewed')).status,409);assert.equal((await send(1,'reviewed')).status,200);assert.equal((await send(2,'closed')).status,200);assert.equal((await send(3,'reviewed')).status,409);assert.equal((await (await worker.fetch(req('queue'),e)).json()).rows[0].state,'closed');});
test('review UI uses password and safe DOM output, no persistent credentials',async()=>{const p=await(await worker.fetch(new Request(origin+'/admin/candidature'),{})).text();assert.match(p,/Ambiente di collaudo/);assert.match(p,/type="password"/);const js=await(await worker.fetch(new Request(origin+'/admin-review.js'),{})).text();new Script(js);assert.doesNotMatch(js,/localStorage|sessionStorage|innerHTML/);verifyPublicCopy(p,'review page');verifyPublicCopy(js,'review script');const admin=await(await worker.fetch(new Request(origin+'/admin'),{})).text();assert.match(admin,/href="\/admin\/candidature"/);});
