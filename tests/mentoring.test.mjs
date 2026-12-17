import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker,{onboardingView} from '../src/worker.mjs';

const ready={application_status:'submitted_test',orientation_complete:1,review_state:'reviewed',payment_confirmed:1};
test('personal plan requires all onboarding gates, with 12 mentoring hours and 36 distinct monthly goals',()=>{
 const {plan}=onboardingView(ready,null);
 assert.deepEqual(plan.map(x=>x.month),Array.from({length:36},(_,i)=>i+1));
 assert.equal(new Set(plan.map(x=>x.goal)).size,36);
 assert.deepEqual(plan.filter(x=>x.mentoringHours).map(x=>x.month),[1,2,3]);
 assert.equal(plan.reduce((n,x)=>n+x.mentoringHours,0),12);
 for(const delta of [{application_status:'withdrawn_test'},{orientation_complete:0},{review_state:'closed'},{payment_confirmed:0}]){
  assert.deepEqual(onboardingView({...ready,...delta},null).plan,[]);
 }
});
test('onboarding client recalculates next personal milestone, resets progress and clears after withdrawal',async()=>{
 const nodes=new Map();
 function el(){return {children:[],append(...xs){this.children.push(...xs)},get lastElementChild(){return this.children.at(-1)},replaceChildren(){this.children=[]}}}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
 let state=onboardingView(ready,null);
 const fetch=async path=>({ok:true,json:async()=>path==='/api/lab/onboarding'?state:{nextAction:{label:'Prova',responsible:'Tutor'}}});
 const response=await worker.fetch(new Request('https://hqse.example.invalid/onboarding-test.js'),{});
 new Script(await response.text()).runInNewContext({window:{addEventListener(){}},document:{getElementById:get,createElement:el},fetch});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(get('quarters').children.length,12);
 const field=get('quarters').children[0].children[1].children[0].children[0];
 field.checked=true;field.onchange();
 assert.match(get('planSummary').textContent,/^1 \/ 36 .*mese 2 /);
 get('resetPlan').onclick();assert.equal(field.checked,false);
 state=onboardingView({...ready,application_status:'withdrawn_test'},null);
 get('refresh').onclick();await new Promise(resolve=>setImmediate(resolve));
 assert.equal(get('plan').hidden,true);assert.equal(get('quarters').children.length,0);
});
