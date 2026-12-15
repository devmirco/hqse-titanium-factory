import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
import {verifyPublicCopy} from '../scripts/verify-public-copy.mjs';
import {readFile} from 'node:fs/promises';
const origin='https://hqse-freedom-300-recruit.crabbyeco.workers.dev';
let cookie='';
async function get(path){let r=await fetch(origin+path,{cache:'no-store',signal:AbortSignal.timeout(15000),headers:cookie?{Cookie:cookie}:{}});assert.equal(r.status,200,path);return r;}
async function post(path,data,expected=200,sendOrigin=true){let r=await fetch(origin+path,{method:'POST',headers:{'Content-Type':'application/json',...(sendOrigin?{Origin:origin}:{}),...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});assert.equal(r.status,expected,path);return r;}
let health=await (await get('/health')).json();assert.equal(health.environment,'staging');assert.equal(health.enrollmentEnabled,false);assert.equal(health.capacity,30);
assert.equal(health.offerMode,'web-only');
for(let n=1;n<=24;n++){let p=await (await get('/api/turbo/pricing?n='+n)).json();assert.equal(p.installments,n);assert.equal(p.initialCents+p.regularCount*p.regularCents+p.lastCents,499700);assert.equal(p.commercialEnrollmentEnabled,false);}
assert.equal((await fetch(origin+'/api/document/offer',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,404);
console.log('Live TURBO pricing 24/24 and web-only offer guard verified; version '+health.version);
assert.equal(health.faqCount,100);assert.equal(health.catalogHours,300);assert.equal(health.syntheticPaymentLab,true);assert.equal(health.version,JSON.parse(await readFile(new URL('../release.json',import.meta.url),'utf8')).version);assert.equal(health.publicCopyVersion,'2');assert.equal(health.adminSummary,'read-only');assert.equal(health.customerEntryPoints,3);assert.equal(health.syntheticApplicationLab,true);assert.equal(health.dossierInstaller,'single-use-verified');assert.equal(health.syntheticReviewQueue,true);assert.equal(health.installmentCalendar.dueDay,5);assert.equal(health.installmentCalendar.max,24);assert.equal(health.installmentCalendar.testOnly,true);
const availability=await(await get('/api/availability')).json();assert.equal(availability.configuredCapacity,30);assert.equal(availability.status,'closed');assert.equal(availability.availableSeats,null);assert.equal(availability.commercialDeadline,null);assert.equal(availability.commercialEnrollmentEnabled,false);
const schedules=await Promise.all([1,7,24].map(async n=>{const j=await(await get('/api/turbo/schedule?n='+n+'&firstMonth=2027-12')).json();assert.equal(j.installments.length,n);assert.equal(j.initialCents+j.installments.reduce((s,x)=>s+x.amountCents,0),499700);for(let i=0;i<n;i++)assert.equal(j.installments[i].dueDate,new Date(Date.UTC(2027,11+i,5)).toISOString().slice(0,10));return j;}));
assert.equal((await fetch(origin+'/api/turbo/schedule?n=25&firstMonth=2027-12',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,400);
const schedulePage=await(await get('/piano-rateale')).text();assert.match(schedulePage,/SOLO SIMULAZIONE/);verifyPublicCopy(schedulePage,'live installment calendar');const scheduleJs=await(await get('/piano-rateale.js')).text();new Script(scheduleJs);verifyPublicCopy(scheduleJs,'live installment calendar client');
console.log('Live integrated calendar, exact totals, fifth-day dates, year rollover and closed availability verified');
assert.equal(health.masterclass.mode,'autoguided');assert.equal(health.masterclass.minutes,60);assert.equal(health.masterclass.registrationEnabled,false);
const masterclass=await(await get('/masterclass')).text();assert.equal((masterclass.match(/id="lezione-[1-6]"/g)||[]).length,6);assert.equal((masterclass.match(/10 minuti suggeriti/g)||[]).length,6);assert.equal((masterclass.match(/<textarea /g)||[]).length,7);assert.equal((masterclass.match(/<fieldset>/g)||[]).length,6);assert.match(masterclass,/Non è un corso abilitante/);assert.match(masterclass,/4\.980/);verifyPublicCopy(masterclass,'live masterclass');
const masterclassJs=await(await get('/masterclass.js')).text();new Script(masterclassJs);assert.doesNotMatch(masterclassJs,/\bfetch\s*\(|sendBeacon|XMLHttpRequest|localStorage|sessionStorage|indexedDB/);assert.match(masterclassJs,/createObjectURL/);verifyPublicCopy(masterclassJs,'live masterclass client');
for(const route of ['/','/orientamento'])assert.match(await(await get(route)).text(),/href="\/masterclass"/);
console.log('Live self-guided masterclass, six chapters, local-only worksheet, quiz and navigation verified');
assert.deepEqual(health.pwaIconSizes,[192,512]);assert.equal(health.pwaOfflineMode,'public-navigation-only-no-storage');
const pwaManifest=await(await get('/manifest.json')).json();assert.equal(pwaManifest.id,'/');assert.equal(pwaManifest.scope,'/');assert.equal(pwaManifest.display,'standalone');
assert.deepEqual(pwaManifest.icons.map(i=>i.sizes),['192x192','512x512']);
for(const icon of pwaManifest.icons){const r=await get(icon.src);assert.equal(r.headers.get('content-type'),'image/png');const png=Buffer.from(await r.arrayBuffer()),size=Number(icon.sizes.split('x')[0]);assert.deepEqual([...png.subarray(0,8)],[137,80,78,71,13,10,26,10]);assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);}
const serviceWorker=await(await get('/sw.js')).text();new Script(serviceWorker);assert.doesNotMatch(serviceWorker,/\bcaches\b|indexedDB|BackgroundSync|localStorage/);assert.match(serviceWorker,/public|PUBLIC_NAV/);assert.match(serviceWorker,/Connessione non disponibile/);
console.log('Live installable PNG icons, manifest and privacy-preserving service worker verified');
const reviewPage=await(await get('/admin/candidature')).text();assert.match(reviewPage,/Ambiente di collaudo/);assert.match(reviewPage,/type="password"/);verifyPublicCopy(reviewPage,'live review panel');const reviewJs=await(await get('/admin-review.js')).text();new Script(reviewJs);verifyPublicCopy(reviewJs,'live review script');
for(const headers of [{},{Authorization:'Bearer '+'0'.repeat(64)}]){const r=await fetch(origin+'/api/admin/review/queue',{headers,cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(r.status,401);assert.equal(r.headers.get('cache-control'),'no-store');}
const deniedReview=await fetch(origin+'/api/admin/review/transition',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({reference:'HQSE-TEST-'+'A'.repeat(24),revision:0,state:'reviewed'}),signal:AbortSignal.timeout(15000)});assert.equal(deniedReview.status,401);
const wrongOriginReview=await fetch(origin+'/api/admin/review/transition',{method:'POST',headers:{Origin:'https://example.invalid','Content-Type':'application/json'},body:'{}',signal:AbortSignal.timeout(15000)});assert.equal(wrongOriginReview.status,403);
console.log('Live synthetic review UI and unauthorized read/write and cross-origin denial verified');
const installer=await(await get('/setup-documents')).text();assert.match(installer,/Chiave monouso/);assert.equal((installer.match(/type="file"/g)||[]).length,1);assert.match(installer,/id="approve"/);verifyPublicCopy(installer,'live installer');const installerScript=await(await get('/setup.js')).text();new Script(installerScript);verifyPublicCopy(installerScript,'live installer script');
const unauthorizedInstall=async(headers={})=>fetch(origin+'/api/document-upload/dossier',{method:'POST',headers:{Origin:origin,'Content-Type':'application/pdf','X-HQSE-Review-Approval':'1',...headers},body:new Uint8Array([37,80,68,70]),signal:AbortSignal.timeout(15000)});
assert.equal((await unauthorizedInstall()).status,403);assert.equal((await unauthorizedInstall({Authorization:'Bearer '+'0'.repeat(64)})).status,403);assert.equal((await unauthorizedInstall({Authorization:'Bearer '+'0'.repeat(64),'X-HQSE-Review-Approval':'0'})).status,400);
assert.equal((await fetch(origin+'/api/document/dossier',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,403);
console.log('Live dossier installation UI, missing and invalid grant denial, review confirmation gate and anonymous document denial verified');
const candidatePage=await (await get('/candidatura-test')).text();assert.match(candidatePage,/SOLO COLLAUDO/);assert.equal((candidatePage.match(/<select /g)||[]).length,4);verifyPublicCopy(candidatePage,'live candidate page');const candidateScript=await (await get('/candidate-lab.js')).text();new Script(candidateScript);verifyPublicCopy(candidateScript,'live candidate script');
const anonymousCandidate=await fetch(origin+'/api/lab/application/status',{cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(anonymousCandidate.status,401);
const admin=await (await get('/admin')).text();assert.match(admin,/type="password"/);assert.match(admin,/sola lettura/);new Script(await (await get('/admin-view.js')).text());
const denied=await fetch(origin+'/api/admin/summary',{cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(denied.status,401);assert.equal(denied.headers.get('cache-control'),'no-store');const unauth=await denied.json();assert.equal(Object.keys(unauth).length,1);const invalid=await fetch(origin+'/api/admin/summary',{headers:{Authorization:'Bearer '+'0'.repeat(64)},cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(invalid.status,401);
const applyPage=await (await get('/candidatura')).text();assert.match(applyPage,/Candidature commerciali non ancora aperte/);assert.doesNotMatch(applyPage,/<form/);verifyPublicCopy(applyPage,'live admission');
console.log('Live admin shell, unauthorized access denial and transparent admission page verified');
assert.equal(health.conversionMetrics,'private-d1-current-state');
const catalog=await (await get('/api/turbo/catalog')).json();assert.equal(catalog.catalog.length,7);assert.equal(catalog.catalog.reduce((n,x)=>n+x.hours,0),300);assert.equal(catalog.commercialEnrollmentEnabled,false);
const closer=await (await get('/api/turbo/faq')).json();assert.equal(closer.items.length,100);assert.equal(new Set(closer.items.map(x=>x.q)).size,100);assert.equal(closer.commercialEnrollmentEnabled,false);
const orient=await (await get('/orientamento')).text();assert.equal((orient.match(/class="faq"/g)||[]).length,100);new Script(await (await get('/faq.js')).text());
console.log('Live P2 catalog: 7/7 courses, 300 hours, 100/100 FAQ, version '+health.version);
let factory=await (await get('/factory-health')).json();assert.equal(factory.commercialEnrollmentEnabled,false);assert.equal(factory.tasks.reduce((s,x)=>s+x.n,0),130);
const home=await (await get('/')).text();verifyPublicCopy(home,'live home');assert.match(home,/Scegli il tuo prossimo passo/);assert.match(home,/href="\/candidatura"/);assert.match(home,/tappe tecniche raggiunte/);assert.match(home,/Non sono usati per marketing/);await get('/laboratorio');assert.equal((await (await get('/manifest.json')).json()).display,'standalone');
const app=await (await get('/app.js')).text();verifyPublicCopy(app,'live customer script');verifyPublicCopy(orient,'live catalogue');verifyPublicCopy(JSON.stringify(closer),'live question bank');new Script(app);new Script(await (await get('/lab.js')).text());new Script(await (await get('/sw.js')).text());
const questions=JSON.parse(app.match(/^\s*const Q=(\[.*?\]);/s)[1]);assert.equal(questions.length,10);
await post('/api/start',{},403,false);
try{
  const start=await post('/api/start',{});cookie=start.headers.get('set-cookie').split(';')[0];assert.match(cookie,/^hqse=[a-f0-9-]{36}$/);
  await post('/api/answer',{key:'unknown_field',value:'synthetic'},400);
  const candidateInput={requestKind:'future_application',availability:'5to10',requirements:'to_verify',contactPreference:'written',ack:true};
  await post('/api/lab/application/submit',candidateInput,403,false);
  await post('/api/lab/application/submit',candidateInput,409);
  await post('/api/lab/application/submit',{...candidateInput,email:'fixture@example.invalid'},400);
  await post('/api/answer',{key:questions[0][0],value:'not an allowed option'},400);
  const empty=await (await post('/api/start',{})).json();assert.equal(Object.keys(empty.answers).length,0);
  for(const [key,,opts] of questions){const a=await (await post('/api/answer',{key,value:opts[0]})).json();assert.equal(a.answers[key],opts[0]);}
  const resume=await (await post('/api/start',{})).json();assert.equal(Object.keys(resume.answers).length,10);
  const profile=await (await get('/api/profile')).json();assert.ok(profile);
  const expected=Object.fromEntries(questions.map(x=>[x[0],x[2][0]]));
  assert.equal(profile.result,expected.goal);assert.equal(profile.emotion,expected.emotion_after);assert.equal(profile.starting,expected.words_before);assert.equal(profile.obstacle,expected.thought_before);assert.ok(profile.plan.length>0);for(const field of ['resources','hours','people_after'])assert.ok(profile.resources.includes(expected[field]));assert.equal(profile.action,expected.action_after);
  const changed=questions.find(x=>x[2].length>1);const modified=await (await post('/api/answer',{key:changed[0],value:changed[2][1]})).json();assert.equal(modified.answers[changed[0]],changed[2][1]);const resumed=await (await post('/api/start',{})).json();assert.equal(resumed.answers[changed[0]],changed[2][1]);assert.equal(Object.keys(resumed.answers).length,10);await post('/api/answer',{key:changed[0],value:changed[2][0]});
  console.log('Live validated answer allowlist, persistence, resumed edits and all professional profile dimensions');
verifyPublicCopy(JSON.stringify(profile),'live profile');
  const preview=await (await get('/api/turbo/offer-preview')).json();verifyPublicCopy(JSON.stringify(preview),'live personalized proposal');console.log('Public language verified on current live pages, scripts and API output');assert.equal(preview.preview,true);assert.equal(preview.documentMode,'web');assert.equal(preview.bonuses.length,7);assert.equal(preview.includedServices.reduce((s,x)=>s+x.estimatedCents,0),1034300);assert.equal(preview.bonusDetails.reduce((s,x)=>s+x.estimatedCents,0),263000);assert.equal(preview.bonusDetails.length,7);assert.equal(preview.mentoring.hours,12);assert.equal(preview.mentoring.months,3);assert.equal(preview.professionalRoadmapMonths,36);assert.equal(preview.faqCount,100);assert.equal(preview.commercialEnrollmentEnabled,false);
  const beforeCandidate=await(await get('/api/lab/application/status')).json();assert.equal(beforeCandidate.orientationComplete,true);assert.equal(beforeCandidate.application,null);
  const candidate=await(await post('/api/lab/application/submit',candidateInput)).json();assert.equal(candidate.test,true);assert.equal(candidate.realApplication,false);assert.equal(candidate.commercialEnrollmentEnabled,false);assert.equal(candidate.application.status,'submitted_test');assert.match(candidate.application.reference,/^HQSE-TEST-[A-F0-9]{24}$/);
  const same=await(await post('/api/lab/application/submit',candidateInput)).json();assert.deepEqual(same.application,candidate.application);await post('/api/lab/application/submit',{...candidateInput,availability:'over10'},409);
  const ownCookie=cookie;cookie='';try{const other=await post('/api/start',{});cookie=other.headers.get('set-cookie').split(';')[0];const isolated=await(await get('/api/lab/application/status')).json();assert.equal(isolated.application,null);assert.equal(isolated.orientationComplete,false);await post('/api/lab/application/withdraw',{ack:true},404);}finally{if(cookie)await post('/api/delete',{});cookie=ownCookie;}
  const withdrawn=await(await post('/api/lab/application/withdraw',{ack:true})).json();assert.equal(withdrawn.application.status,'withdrawn_test');assert.equal(withdrawn.application.reference,candidate.application.reference);const withdrawnAgain=await(await post('/api/lab/application/withdraw',{ack:true})).json();assert.equal(withdrawnAgain.application.withdrawn,withdrawn.application.withdrawn);await post('/api/lab/application/submit',candidateInput,409);
  console.log('Live candidate lab: complete orientation, explicit test request, stable reference, immutable choices, session isolation and withdrawal verified');
  await post('/api/complete',{},409);
  for(const n of [1,24]){const d=await (await post('/api/lab/draft',{n})).json();assert.equal(d.sha,createHash('sha256').update(d.text).digest('hex'));const a=await (await post('/api/lab/accept',{sha:d.sha,ack:true,specific:true})).json();assert.equal(a.test,true);assert.equal(a.identityVerified,false);if(n===24){
    const sha=d.sha, endpoint='/api/lab/payment/';
    const c=await (await post(endpoint+'create',{sha})).json();assert.equal(c.test,true);assert.equal(c.status,'created');assert.equal(c.realPayment,false);assert.equal(c.realEnrollment,false);assert.equal(c.schedule.length,24);assert.equal(c.schedule.reduce((s,x)=>s+x.amountCents,0),450000);
    const repeat=await (await post(endpoint+'create',{sha})).json();assert.equal(repeat.reference,c.reference);
    await post(endpoint+'simulate',{sha,confirm:true},409);
    const fixture=await get(endpoint+'fixture?sha='+sha);assert.equal(fixture.headers.get('content-type'),'application/pdf');const bytes=new Uint8Array(await fixture.arrayBuffer());assert.match(new TextDecoder().decode(bytes),/SYNTHETIC FILE - NOT A PAYMENT RECEIPT/);
    const raw=async(payload,status)=>{const r=await fetch(origin+endpoint+'receipt?sha='+sha,{method:'POST',headers:{Origin:origin,Cookie:cookie,'Content-Type':'application/pdf'},body:payload,signal:AbortSignal.timeout(15000)});assert.equal(r.status,status);return r.json();};
    await raw(new TextEncoder().encode('not the canonical test PDF'),422);
    const received=await raw(bytes,200);assert.equal(received.status,'receipt_received');assert.equal(received.receiptSha,createHash('sha256').update(bytes).digest('hex'));
    const repeated=await raw(bytes,200);assert.equal(repeated.receiptSha,received.receiptSha);
    const confirmed=await (await post(endpoint+'simulate',{sha,confirm:true})).json();assert.equal(confirmed.status,'simulated_confirmed');assert.equal(confirmed.realPayment,false);assert.equal(confirmed.realEnrollment,false);assert.equal(confirmed.commercialEnrollmentEnabled,false);
    const again=await (await post(endpoint+'simulate',{sha,confirm:true})).json();assert.equal(again.simulatedAt,confirmed.simulatedAt);
    const firstCookie=cookie;cookie='';try{const other=await post('/api/start',{});cookie=other.headers.get('set-cookie').split(';')[0];assert.notEqual(cookie,firstCookie);const denied=await fetch(origin+endpoint+'fixture?sha='+sha,{headers:{Cookie:cookie},cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(denied.status,404);}finally{if(cookie)await post('/api/delete',{});cookie=firstCookie;}
    console.log('Live P3 accepted synthetic contract, canonical PDF, rejection, receipt, simulated confirmation, idempotence and session isolation verified');
  }}
  console.log('Live synthetic funnel, persistence and contract lab checked');
}finally{if(cookie)await post('/api/delete',{});}
console.log('Live staging smoke verified; commercial gate remains closed.');
