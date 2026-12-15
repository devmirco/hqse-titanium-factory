import test from 'node:test';
import assert from 'node:assert/strict';
import worker,{studyEstimate,onboardingView,requestBudget} from '../src/worker.mjs';
const origin='https://hqse.example.invalid';
const env={DB:{prepare(){throw Error('Unexpected database access')}}};
const req=(path,body,headers={})=>new Request(origin+path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',...headers},body});
test('study estimate uses only five allowed ranges and never claims eligibility',()=>{
 const ranges=['Meno di 5 ore','5–10 ore','10–15 ore','15–20 ore','Oltre 20 ore'];for(const h of ranges){const x=studyEstimate(h);assert.equal(x.nominalHours,300);assert.match(x.label,/prerequisiti/)}
 assert.deepEqual([studyEstimate(ranges[1]).minWeeks,studyEstimate(ranges[1]).maxWeeks],[30,60]);assert.equal(studyEstimate('arbitrary'),null);
});
test('synthetic onboarding requires all four independent states and withdrawal stops it',()=>{
 const row={application_status:'submitted_test',review_state:'reviewed',payment_confirmed:1,orientation_complete:1,intents:'[{"kind":"application_received","status":"simulation_only"},{"kind":"withdrawal_received","status":"sent"},{"kind":"unknown","status":"simulation_only"}]'};
 const j=onboardingView(row,null);assert.equal(j.ready,true);assert.equal(j.realEnrollment,false);assert.equal(j.deliveryEnabled,false);assert.equal(j.messages.length,1);assert.match(j.messages[0].body,/non costituisce/i);
 for(const delta of [{application_status:'withdrawn_test'},{review_state:'closed'},{payment_confirmed:0},{orientation_complete:0}])assert.equal(onboardingView({...row,...delta},null).ready,false);
});
test('onboarding shell is available but session data fail closed',async()=>{
 const p=await worker.fetch(new Request(origin+'/onboarding-test'),env);assert.equal(p.status,200);assert.match(await p.text(),/Checklist di avvio/);
 const j=await worker.fetch(new Request(origin+'/api/lab/onboarding'),env);assert.equal(j.status,401);
 const x=await worker.fetch(new Request(origin+'/api/lab/onboarding?session=other'),env);assert.equal(x.status,400);
});
test('oversized streams, malformed JSON, arrays and unexpected fields are rejected before DB',async()=>{
 for(const r of [req('/api/start',' '.repeat(8193)),req('/api/start','{}',{'Content-Length':'9000'})])assert.equal((await worker.fetch(r,env)).status,413);
 for(const r of [req('/api/start','{'),req('/api/start','[]'),req('/api/start','{"extra":true}'),req('/api/answer','{"key":"spam","value":"x"}')])assert.equal((await worker.fetch(r,env)).status,400);
});
test('fixed minute budget rejects after limit and renews next minute',async()=>{
 const counts=new Map(),db={prepare(sql){assert.match(sql,/ON CONFLICT.*WHERE hits<\? RETURNING hits/);return {bind(scope,bucket,limit){this.k=scope+':'+bucket;this.limit=limit;return this},async first(){let n=counts.get(this.k)||0;if(n>=this.limit)return null;counts.set(this.k,n+1);return {hits:n+1}}}}};
 assert.equal(await requestBudget(db,'start',2,60000),true);assert.equal(await requestBudget(db,'start',2,60000),true);assert.equal(await requestBudget(db,'start',2,60000),false);assert.equal(await requestBudget(db,'start',2,120000),true);
 const denied={DB:{prepare(){return {bind(){return this},async first(){return null}}}}};
 const r=await worker.fetch(req('/api/start','{}'),denied);assert.equal(r.status,429);assert.equal(r.headers.get('Retry-After'),'60');
});
test('onboarding JS is valid and profile download uses estimate',async()=>{
 const {Script}=await import('node:vm');for(const path of ['/onboarding-test.js','/app.js']){const r=await worker.fetch(new Request(origin+path),env);assert.equal(r.status,200);const js=await r.text();new Script(js);if(path==='/app.js'){assert.match(js,/Tempo formativo indicativo/);assert.match(js,/p\.studyEstimate\.label/)}}
});
