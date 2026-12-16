import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker from '../src/worker.mjs';
const request=p=>new Request('https://hqse.example.invalid'+p);
test('catalog has exactly seven paths and 300 hours without automatic qualification',async()=>{const r=await worker.fetch(request('/api/turbo/catalog'),{});assert.equal(r.status,200);const j=await r.json();assert.equal(j.catalog.length,7);assert.equal(j.catalog.reduce((n,x)=>n+x.hours,0),300);assert.equal(j.qualificationAutomatic,false);assert.equal(j.commercialEnrollmentEnabled,false);});
test('frequently asked questions has 100 unique substantive questions and answers',async()=>{const j=await (await worker.fetch(request('/api/turbo/faq'),{})).json();assert.equal(j.items.length,100);assert.equal(new Set(j.items.map(x=>x.q)).size,100);assert.equal(new Set(j.items.map(x=>x.category)).size,10);for(const x of j.items){assert.ok(x.a.length>35);assert.ok(x.basis);}assert.equal(j.commercialEnrollmentEnabled,false);});
test('catalog and frequently asked questions are integrated in root and browser assets',async()=>{const home=await (await worker.fetch(request('/'),{})).text();assert.match(home,/href="\/orientamento"/);const page=await (await worker.fetch(request('/orientamento'),{})).text();assert.equal((page.match(/class="faq"/g)||[]).length,100);assert.doesNotMatch(page,/10\.343|Stima interna/);assert.match(page,/€4\.997 complessivi/);new Script(await (await worker.fetch(request('/faq.js'),{})).text());const js=await (await worker.fetch(request('/app.js'),{})).text();new Script(js);assert.match(js,/Tutto ciò che ricevi/);assert.match(js,/100 domande frequenti/);});
test('enriched offer has honest stack, bonus values and mentoring distinction',async()=>{const js=await (await worker.fetch(request('/app.js'),{})).text(),Q=JSON.parse(js.match(/^\s*const Q=(\[.*?\]);/s)[1]),answers=Object.fromEntries(Q.map(x=>[x[0],x[2][0]]));const DB={prepare(sql){return {bind(){return this},async first(){if(sql.includes('FROM sessions'))return {id:'11111111-1111-4111-8111-111111111111',test:1,answers:JSON.stringify(answers)};if(sql.includes('FROM cohorts'))return {capacity:30,active:0};throw Error(sql);}}}};let res=await worker.fetch(new Request('https://hqse.example.invalid/api/turbo/offer-preview',{headers:{Cookie:'hqse=11111111-1111-4111-8111-111111111111'}}),{DB});assert.equal(res.status,200);let j=await res.json();assert.equal(j.priceCents,499700);assert.equal(j.includedServices.length,4);assert.ok(j.includedServices.every(x=>x.detail&&!Object.hasOwn(x,"estimatedCents")));assert.ok(j.bonusDetails.every(x=>x.description&&!Object.hasOwn(x,"estimatedCents")));assert.equal(j.bonusDetails.length,7);assert.equal(j.mentoring.hours,12);assert.equal(j.mentoring.months,3);assert.equal(j.professionalRoadmapMonths,36);assert.equal(j.faqCount,100);assert.match(j.valueNotice,/non prezzi storici/);assert.equal(j.commercialEnrollmentEnabled,false);});
test('Personalized proposals link each goal to matching FAQ, at a constant price',async()=>{
 const js=await(await worker.fetch(request('/app.js'),{})).text();
 assert.match(js,/Risposte per il tuo obiettivo/);
 const Q=JSON.parse(js.match(/^\s*const Q=(\[.*?\]);/s)[1]), a=Object.fromEntries(Q.map(x=>[x[0],x[2][0]]));
 const faq=(await(await worker.fetch(request('/api/turbo/faq'),{})).json()).items;
 const id='11111111-1111-4111-8111-111111111111';
 const DB={prepare(sql){return {bind(){return this},async first(){if(sql.includes('FROM sessions'))return {id,test:1,answers:JSON.stringify(a)};if(sql.includes('FROM cohorts'))return {capacity:30,active:0};throw Error(sql)},async run(){return {success:true}}}}};
 const topics=new Set();
 for(const goal of Q.find(x=>x[0]==='goal')[2]){
  a.goal=goal;a.thought_before='Risorse economiche';
  const r=await worker.fetch(new Request('https://hqse.example.invalid/api/turbo/offer-preview',{headers:{Cookie:'hqse='+id}}),{DB});
  const v=await r.json();assert.equal(v.priceCents,499700);assert.match(v.nextStep,/budget/);
  assert.equal(new Set(v.bonuses.map(x=>x[0])).size,7);
  assert.ok(faq.some(x=>(x.q+x.a+x.category).toLowerCase().includes(v.faqTopic)),v.faqTopic);topics.add(v.faqTopic);
  assert.doesNotMatch(JSON.stringify(v),/10\.343|estimatedCents/);
 }
 assert.equal(topics.size,5);
});
