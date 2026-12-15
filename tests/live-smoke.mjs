import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
const origin='https://hqse-freedom-300-recruit.crabbyeco.workers.dev';
let cookie='';
async function get(path){let r=await fetch(origin+path,{cache:'no-store',signal:AbortSignal.timeout(15000),headers:cookie?{Cookie:cookie}:{}});assert.equal(r.status,200,path);return r;}
async function post(path,data,expected=200,sendOrigin=true){let r=await fetch(origin+path,{method:'POST',headers:{'Content-Type':'application/json',...(sendOrigin?{Origin:origin}:{}),...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});assert.equal(r.status,expected,path);return r;}
let health=await (await get('/health')).json();assert.equal(health.environment,'staging');assert.equal(health.enrollmentEnabled,false);assert.equal(health.capacity,30);
assert.equal(health.offerMode,'web-only');
for(let n=1;n<=24;n++){let p=await (await get('/api/turbo/pricing?n='+n)).json();assert.equal(p.installments,n);assert.equal(p.initialCents+p.regularCount*p.regularCents+p.lastCents,499700);assert.equal(p.commercialEnrollmentEnabled,false);}
assert.equal((await fetch(origin+'/api/document/offer',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,404);
console.log('Live TURBO pricing 24/24 and web-only offer guard verified; version '+health.version);
assert.equal(health.faqCount,100);assert.equal(health.catalogHours,300);
const catalog=await (await get('/api/turbo/catalog')).json();assert.equal(catalog.catalog.length,7);assert.equal(catalog.catalog.reduce((n,x)=>n+x.hours,0),300);assert.equal(catalog.commercialEnrollmentEnabled,false);
const closer=await (await get('/api/turbo/faq')).json();assert.equal(closer.items.length,100);assert.equal(new Set(closer.items.map(x=>x.q)).size,100);assert.equal(closer.commercialEnrollmentEnabled,false);
const orient=await (await get('/orientamento')).text();assert.equal((orient.match(/class="faq"/g)||[]).length,100);new Script(await (await get('/faq.js')).text());
console.log('Live P2 catalog: 7/7 courses, 300 hours, 100/100 FAQ, version '+health.version);
let factory=await (await get('/factory-health')).json();assert.equal(factory.commercialEnrollmentEnabled,false);assert.equal(factory.tasks.reduce((s,x)=>s+x.n,0),130);
await get('/');await get('/laboratorio');assert.equal((await (await get('/manifest.json')).json()).display,'standalone');
const app=await (await get('/app.js')).text();new Script(app);new Script(await (await get('/lab.js')).text());new Script(await (await get('/sw.js')).text());
const questions=JSON.parse(app.match(/^\s*const Q=(\[.*?\]);/s)[1]);assert.equal(questions.length,10);
await post('/api/start',{},403,false);
try{
  const start=await post('/api/start',{});cookie=start.headers.get('set-cookie').split(';')[0];assert.match(cookie,/^hqse=[a-f0-9-]{36}$/);
  for(const [key,,opts] of questions){const a=await (await post('/api/answer',{key,value:opts[0]})).json();assert.equal(a.answers[key],opts[0]);}
  const resume=await (await post('/api/start',{})).json();assert.equal(Object.keys(resume.answers).length,10);
  const profile=await (await get('/api/profile')).json();assert.ok(profile);
  const preview=await (await get('/api/turbo/offer-preview')).json();assert.equal(preview.preview,true);assert.equal(preview.documentMode,'web');assert.equal(preview.bonuses.length,7);assert.equal(preview.valueStack.reduce((s,x)=>s+x.estimatedCents,0),1034300);assert.equal(preview.bonusDetails.reduce((s,x)=>s+x.estimatedCents,0),263000);assert.equal(preview.bonusDetails.length,7);assert.equal(preview.mentoring.hours,12);assert.equal(preview.mentoring.months,3);assert.equal(preview.professionalRoadmapMonths,36);assert.equal(preview.faqCount,100);assert.equal(preview.commercialEnrollmentEnabled,false);
  await post('/api/complete',{},409);
  for(const n of [1,24]){const d=await (await post('/api/lab/draft',{n})).json();assert.equal(d.sha,createHash('sha256').update(d.text).digest('hex'));const a=await (await post('/api/lab/accept',{sha:d.sha,ack:true,specific:true})).json();assert.equal(a.test,true);assert.equal(a.identityVerified,false);}
  console.log('Live synthetic funnel, persistence and contract lab checked');
}finally{if(cookie)await post('/api/delete',{});}
console.log('Live staging smoke verified; commercial gate remains closed.');
