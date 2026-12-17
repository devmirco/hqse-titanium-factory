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

assert.equal(health.sessionMutationBudgets,true);assert.equal(health.masterclassMaterials,true);assert.equal(health.masterclassRegistration,'synthetic_only');
const materials=await(await get('/masterclass/materiali')).text(),guide=await(await get('/masterclass/guida')).text();assert.match(materials,/Scheda operativa/);assert.equal((guide.match(/<strong>Regia:<\/strong>/g)||[]).length,6);assert.equal((guide.match(/Risposta attesa:/g)||[]).length,6);verifyPublicCopy(materials,'masterclass materials');verifyPublicCopy(guide,'masterclass guide');new Script(await(await get('/masterclass-registration.js')).text());
console.log('Live six-section masterclass facilitator and participant materials verified');

assert.equal(health.protectedDossierReader,true);assert.equal(health.syntheticReaderPages,79);assert.equal(health.originalSessionGrantRequired,true);
const readerPage=await(await get('/lettore-dossier')).text();assert.match(readerPage,/79 pagine sintetiche/);verifyPublicCopy(readerPage,'live reader shell');new Script(await(await get('/lettore-dossier.js')).text());
assert.equal((await fetch(origin+'/api/reader/demo.pdf',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,401);
console.log('Live protected reader shell and anonymous denial verified');

assert.equal(health.syntheticArchive,true);assert.equal(health.archiveRole,'case_auditor');
const archivePage=await(await get('/admin/fascicoli')).text();assert.match(archivePage,/sola lettura/);assert.match(archivePage,/chiave dedicata/);verifyPublicCopy(archivePage,'live synthetic archive');const archiveJs=await(await get('/admin-archive.js')).text();new Script(archiveJs);assert.doesNotMatch(archiveJs,/localStorage|sessionStorage/);assert.match(archiveJs,/pagehide/);
for(const route of ['/api/admin/archive/list','/api/admin/archive/case?reference=HQSE-TEST-AAAAAAAAAAAAAAAAAAAAAAAA','/api/admin/archive/receipt?reference=HQSE-TEST-AAAAAAAAAAAAAAAAAAAAAAAA']){
 const rr=await fetch(origin+route,{cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(rr.status,401);assert.equal(rr.headers.get('Cache-Control'),'no-store');
 const denied=await fetch(origin+route,{headers:{Authorization:'Bearer '+'0'.repeat(64)},cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(denied.status,401);
}
await post('/api/admin/archive/list',{},405);
assert.match(await(await get('/admin')).text(),/href="\/admin\/fascicoli"/);
console.log('Live dedicated archive shell, invalid and anonymous grants denied, no-store, read-only and navigation verified');

assert.equal(health.relationshipLab,true);assert.equal(health.syntheticPreviewOutbox,true);assert.equal(health.realEmailDelivery,false);
const relationshipPage=await(await get('/relazione-test')).text();assert.match(relationshipPage,/Nessun contatto reale/);verifyPublicCopy(relationshipPage,'live relationship');new Script(await(await get('/relazione-test.js')).text());
assert.equal((await fetch(origin+'/api/lab/relationship/status',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,401);
assert.equal(health.individualCaseLab,true);assert.equal(health.authorizedSyntheticCopy,true);assert.equal(health.candidateProgress,true);
const individualPage=await(await get('/fascicolo-test')).text();assert.match(individualPage,/Autorizzo la copia esclusivamente/);verifyPublicCopy(individualPage,'live individual case');new Script(await(await get('/fascicolo-test.js')).text());
for(const path of ['/api/lab/case/list','/api/lab/progress'])assert.equal((await fetch(origin+path,{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,401);
console.log('Live individual case shell, explicit copy authorization control and anonymous denial verified');
assert.equal(health.syntheticOnboarding,true);assert.equal(health.requestBodyLimit,8192);assert.equal(health.orientationRateLimit,true);
const onboardingPage=await(await get('/onboarding-test')).text();assert.match(onboardingPage,/Checklist di avvio/);verifyPublicCopy(onboardingPage,'live onboarding shell');new Script(await(await get('/onboarding-test.js')).text());
assert.equal((await fetch(origin+'/api/lab/onboarding',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,401);
await post('/api/start',{extra:true},400);await post('/api/start',[],400);
assert.equal((await fetch(origin+'/api/start',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:' '.repeat(8193),signal:AbortSignal.timeout(15000)})).status,413);
console.log('Live onboarding shell, session gate, JSON allowlist and streamed body limit verified');
assert.equal(health.releaseId,JSON.parse(await readFile(new URL('../release.json',import.meta.url),'utf8')).releaseId);assert.equal(health.syntheticReservation.capacity,30);assert.equal(health.syntheticReservation.ttlSeconds,900);assert.equal(health.syntheticCommunicationIntents,true);const reservationPage=await(await get('/prenotazione-test')).text();assert.match(reservationPage,/SOLO COLLAUDO/);verifyPublicCopy(reservationPage,'reservation lab');new Script(await(await get('/reservation-lab.js')).text());assert.equal((await fetch(origin+'/api/lab/reservation/status',{cache:'no-store',signal:AbortSignal.timeout(15000)})).status,401);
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
const audienceLandingCases=[["diplomati-tecnici","Diplomati tecnici"],["neolaureati-e-laureati","Neolaureati e laureati"],["dipendenti-e-stagionali","Dipendenti e lavoratori stagionali"],["consulenti-e-professionisti","Consulenti e liberi professionisti"],["operatori-hse","Operatori HSE"],["formatori","Formatori"],["imprenditori","Imprenditori"],["persone-in-transizione","Persone in transizione"]];
assert.match(home,/<details class="card" id="punti-di-partenza">/);
for(const [slug,label] of audienceLandingCases){
 const page=await(await get('/per/'+slug+'?utm_source=ci&utm_medium=verification')).text();
 verifyPublicCopy(page,'live audience '+slug);
 assert.ok(page.includes('<h1>'+label+'</h1>'));assert.ok(page.includes('href="/per/'+slug+'" aria-current="page"'));
 assert.match(page,/href="\/orientamento"/);assert.match(page,/Nessuna iscrizione, firma o riscossione/);
 assert.doesNotMatch(page,/<form\b|utm_source=|utm_medium=/);
}
console.log('Live eight informational audience landings, shared orientation CTA, closed commercial gate and non-reflected campaign tags verified');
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
assert.equal(profile.studyEstimate.nominalHours,300);assert.equal(profile.studyEstimate.weeklyAvailability,expected.hours);assert.match(profile.studyEstimate.label,/prerequisiti/);
const initialOnboarding=await(await get('/api/lab/onboarding')).json();assert.equal(initialOnboarding.test,true);assert.equal(initialOnboarding.realEnrollment,false);assert.equal(initialOnboarding.deliveryEnabled,false);assert.equal(initialOnboarding.steps[0].done,true);assert.equal(initialOnboarding.ready,false);
const rel='/api/lab/relationship/';
const relInitial=await(await get(rel+'status')).json();assert.equal(relInitial.contact,null);assert.equal(relInitial.deliveryEnabled,false);
const contactInput={channel:'written',noticeVersion:'DEMO-1',ack:true};
await post(rel+'request',{...contactInput,email:'fixture@example.invalid'},400);await post(rel+'request',contactInput,403,false);
const relRequested=await(await post(rel+'request',contactInput)).json();assert.equal(relRequested.contact.demoVerified,false);assert.equal(relRequested.contact.marketingOptIn,false);assert.equal(relRequested.contact.revision,1);assert.equal(relRequested.previews.length,2);
await post(rel+'consent',{revision:1,optIn:true},409);await post(rel+'verify',{revision:1,code:'wrong'},400);
const relVerified=await(await post(rel+'verify',{revision:1,code:relRequested.demoInbox.code,expiresAt:relRequested.demoInbox.expiresAt})).json();assert.equal(relVerified.contact.demoVerified,true);assert.equal(relVerified.contact.emailVerified,false);assert.equal(relVerified.identityVerified,false);assert.equal(relVerified.contact.revision,2);
assert.equal(relVerified.previews.filter(x=>x.purpose==='voluntary').length,0);
const opted=await(await post(rel+'consent',{revision:2,optIn:true})).json();assert.equal(opted.contact.marketingOptIn,true);assert.equal(opted.contact.revision,3);assert.equal(opted.previews.filter(x=>x.purpose==='voluntary').length,6);assert.equal(opted.previews.filter(x=>x.purpose==='voluntary'&&x.status==='preview_only').length,1);assert.equal(opted.previews.filter(x=>x.status==='scheduled').length,5);
const duplicate=await(await post(rel+'refresh',{})).json();assert.equal(duplicate.previews.length,opted.previews.length);
const revoked=await(await post(rel+'consent',{revision:2,optIn:false})).json();assert.equal(revoked.contact.marketingOptIn,false);assert.equal(revoked.previews.filter(x=>x.purpose==='voluntary'&&x.status==='suppressed'&&x.body===null).length,6);
await post(rel+'consent',{revision:2,optIn:true},409);
const reopt=await(await post(rel+'consent',{revision:4,optIn:true})).json();assert.equal(reopt.contact.revision,5);assert.equal(reopt.previews.filter(x=>x.purpose==='voluntary').length,12);assert.equal(reopt.previews.filter(x=>x.purpose==='voluntary'&&x.status==='preview_only').length,1);assert.equal(reopt.previews.filter(x=>x.status==='suppressed').length,6);
  const preview=await (await get('/api/turbo/offer-preview')).json();verifyPublicCopy(JSON.stringify(preview),'live personalized proposal');console.log('Public language verified on current live pages, scripts and API output');assert.equal(preview.preview,true);assert.equal(preview.documentMode,'web');assert.equal(preview.bonuses.length,7);assert.equal(preview.priceCents,499700);assert.equal(preview.includedServices.length,4);assert.ok(preview.includedServices.every(x=>x.detail&&!Object.hasOwn(x,"estimatedCents")));assert.ok(preview.bonusDetails.every(x=>x.description&&!Object.hasOwn(x,"estimatedCents")));assert.equal(preview.bonusDetails.length,7);assert.equal(preview.mentoring.hours,12);assert.equal(preview.mentoring.months,3);assert.equal(preview.professionalRoadmapMonths,36);assert.equal(preview.faqCount,100);assert.equal(preview.commercialEnrollmentEnabled,false);
  const beforeCandidate=await(await get('/api/lab/application/status')).json();assert.equal(beforeCandidate.orientationComplete,true);assert.equal(beforeCandidate.application,null);
  const candidate=await(await post('/api/lab/application/submit',candidateInput)).json();assert.equal(candidate.test,true);assert.equal(candidate.realApplication,false);assert.equal(candidate.commercialEnrollmentEnabled,false);assert.equal(candidate.application.status,'submitted_test');assert.match(candidate.application.reference,/^HQSE-TEST-[A-F0-9]{24}$/);
  const same=await(await post('/api/lab/application/submit',candidateInput)).json();assert.deepEqual(same.application,candidate.application);await post('/api/lab/application/submit',{...candidateInput,availability:'over10'},409);
  const beforeHold=await(await get('/api/lab/reservation/status')).json();assert.deepEqual(beforeHold.communications,[{kind:'application_received',status:'simulation_only'}]);assert.equal(beforeHold.reservation,null);await post('/api/lab/reservation/hold',{ack:true},403,false);const hold=await(await post('/api/lab/reservation/hold',{ack:true})).json();assert.equal(hold.reservation.state,'held');assert.equal(hold.realReservation,false);assert.equal(hold.deliveryEnabled,false);assert.deepEqual((await(await post('/api/lab/reservation/hold',{ack:true})).json()).reservation,hold.reservation);
  const ownCookie=cookie;cookie='';try{const other=await post('/api/start',{});cookie=other.headers.get('set-cookie').split(';')[0];const isolated=await(await get('/api/lab/application/status')).json();assert.equal(isolated.application,null);assert.equal(isolated.orientationComplete,false);await post('/api/lab/application/withdraw',{ack:true},404);}finally{if(cookie)await post('/api/delete',{});cookie=ownCookie;}
  const withdrawn=await(await post('/api/lab/application/withdraw',{ack:true})).json();assert.equal(withdrawn.application.status,'withdrawn_test');assert.equal(withdrawn.application.reference,candidate.application.reference);const withdrawnAgain=await(await post('/api/lab/application/withdraw',{ack:true})).json();assert.equal(withdrawnAgain.application.withdrawn,withdrawn.application.withdrawn);await post('/api/lab/application/submit',candidateInput,409);
  const afterHold=await(await get('/api/lab/reservation/status')).json();assert.equal(afterHold.reservation.state,'released');assert.deepEqual(afterHold.communications.map(x=>x.kind),['application_received','withdrawal_received']);assert.equal(afterHold.communications.every(x=>x.status==='simulation_only'),true);await post('/api/lab/reservation/hold',{ack:true},409);console.log('Live atomic reservation, repeat hold, withdrawal release and deduplicated communication events verified');
const stoppedOnboarding=await(await get('/api/lab/onboarding')).json();assert.equal(stoppedOnboarding.withdrawn,true);assert.equal(stoppedOnboarding.ready,false);assert.equal(stoppedOnboarding.realEnrollment,false);assert.equal(stoppedOnboarding.deliveryEnabled,false);assert.deepEqual(stoppedOnboarding.messages.map(x=>x.kind),['application_received','withdrawal_received']);assert.ok(stoppedOnboarding.messages.every(x=>x.status==='simulation_only'));console.log('Live study estimate, onboarding status, withdrawal stop and preview-only communications verified');
const progress=await(await get('/api/lab/progress')).json();assert.equal(progress.state,'withdrawn');assert.equal(progress.nextAction.responsible,'Nessuno');assert.equal(progress.commercialEnrollmentEnabled,false);
  console.log('Live candidate lab: complete orientation, explicit test request, stable reference, immutable choices, session isolation and withdrawal verified');
const stoppedRelation=await(await post(rel+'refresh',{})).json();assert.equal(stoppedRelation.contact.cancelled,true);assert.equal(stoppedRelation.contact.marketingOptIn,false);assert.equal(stoppedRelation.contact.revision,6);assert.equal(stoppedRelation.previews.filter(x=>x.purpose==='voluntary'&&x.status==='suppressed'&&x.body===null).length,12);assert.ok(stoppedRelation.previews.some(x=>x.kind==='withdrawal_received'));await post(rel+'consent',{revision:6,optIn:true},409);assert.ok(stoppedRelation.events.some(x=>x.event==='withdrawn'));console.log('Live explicit synthetic contact, separate voluntary consent, deduplication, stale revision, revocation, re-opt-in and withdrawal suppression verified');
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
  const caseApi='/api/lab/case/',payApi='/api/lab/payment/';
  const draftInput={party:'consumer',n:7,firstMonth:'2027-12'};
  await post(caseApi+'draft',{...draftInput,name:'not-allowed'},400);
  const individual=await(await post(caseApi+'draft',draftInput)).json();assert.equal(individual.version,'LAB-2');assert.equal(individual.party,'consumer');assert.equal(individual.identityVerified,false);assert.equal(individual.acceptedAt,null);assert.equal(individual.sha,createHash('sha256').update(individual.text).digest('hex'));assert.equal(individual.plan.installments[0].dueDate,'2027-12-05');assert.equal(individual.plan.installments.at(-1).dueDate,'2028-06-05');assert.equal(individual.plan.installments.reduce((s,x)=>s+x.amountCents,0),450000);
  const second=await(await post(caseApi+'draft',{...draftInput,party:'professional'})).json();assert.notEqual(second.sha,individual.sha);assert.equal(second.party,'professional');
  const sameIndividual=await(await post(caseApi+'draft',draftInput)).json();assert.equal(sameIndividual.sha,individual.sha);assert.equal(sameIndividual.createdAt,individual.createdAt);
  const sha=individual.sha;
  assert.equal((await(await get(caseApi+'list')).json()).rows.length,2);
  assert.equal((await(await get(caseApi+'status?sha='+sha)).json()).text,individual.text);
  await post(caseApi+'copy',{sha,ack:true},404);
  await post(caseApi+'accept',{sha,simulation:true,terms:true,privacy:false},400);
  await post(payApi+'create',{sha},409);
  const acceptedIndividual=await(await post(caseApi+'accept',{sha,simulation:true,terms:true,privacy:true})).json();assert.ok(acceptedIndividual.acceptedAt);assert.deepEqual(acceptedIndividual.declarations,{simulation:true,terms:true,privacy:true});
  assert.equal((await(await post(caseApi+'accept',{sha,simulation:true,terms:true,privacy:true})).json()).acceptedAt,acceptedIndividual.acceptedAt);
  const pc=await(await post(payApi+'create',{sha})).json();assert.equal(pc.schedule[0].dueDate,'2027-12-05');assert.equal(pc.schedule.at(-1).dueDate,'2028-06-05');assert.equal(pc.realPayment,false);
  await post(caseApi+'copy',{sha,ack:false},400);await post(caseApi+'copy',{sha,ack:true},403,false);
  const copy=await(await post(caseApi+'copy',{sha,ack:true})).json();assert.equal(copy.reference,pc.reference);assert.equal(copy.initialCents,49700);assert.equal(copy.realPayment,false);assert.match(copy.text,/NON EFFETTUARE PAGAMENTI/);
  const receipt=await(await get(payApi+'fixture?sha='+sha)).arrayBuffer();const uploaded=await fetch(origin+payApi+'receipt?sha='+sha,{method:'POST',headers:{Origin:origin,Cookie:cookie,'Content-Type':'application/pdf'},body:receipt,signal:AbortSignal.timeout(15000)});assert.equal(uploaded.status,200);assert.equal((await uploaded.json()).status,'receipt_received');
  const paid=await(await post(payApi+'simulate',{sha,confirm:true})).json();assert.equal(paid.status,'simulated_confirmed');assert.equal(paid.realEnrollment,false);
  const restored=await(await get(caseApi+'status?sha='+sha)).json();assert.equal(restored.payment.status,'simulated_confirmed');
  const own=cookie;cookie='';try{const other=await post('/api/start',{});cookie=other.headers.get('set-cookie').split(';')[0];assert.equal((await(await get(caseApi+'list')).json()).rows.length,0);await post(caseApi+'copy',{sha,ack:true},404);const blocked=await fetch(origin+caseApi+'status?sha='+sha,{headers:{Cookie:cookie},cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(blocked.status,404);}finally{if(cookie)await post('/api/delete',{});cookie=own;}
  console.log('Live individual consumer/professional snapshots, exact agreed test schedule, resume, separate declarations, authorized synthetic copy, payment fixture and isolation verified');
const completePreviews=await(await post(rel+'refresh',{})).json();assert.ok(completePreviews.previews.some(x=>x.kind==='contract_copy'));assert.ok(completePreviews.previews.some(x=>x.kind==='payment_simulated'));assert.equal(completePreviews.deliveryEnabled,false);assert.ok(completePreviews.previews.every(x=>x.send===false));
const repeatPreviews=await(await post(rel+'refresh',{})).json();assert.equal(repeatPreviews.previews.length,completePreviews.previews.length);
const ownRelationCookie=cookie;cookie='';try{const fresh=await post('/api/start',{});cookie=fresh.headers.get('set-cookie').split(';')[0];const isolated=await(await get(rel+'status')).json();assert.equal(isolated.contact,null);assert.equal(isolated.previews.length,0);assert.equal(isolated.events.length,0);}finally{if(cookie)await post('/api/delete',{});cookie=ownRelationCookie;}
console.log('Live preview outbox transaction events, deduplication, disabled transport and session isolation verified');

const reader='/api/reader/';
const firstReader=await(await get(reader+'state?kind=demo')).json();assert.equal(firstReader.pages,79);assert.equal(firstReader.kind,'demo');assert.equal(firstReader.index.length,79);assert.equal(firstReader.page,1);
const demoPdf=await get(reader+'demo.pdf');assert.equal(demoPdf.headers.get('Content-Type'),'application/pdf');const demoBytes=Buffer.from(await demoPdf.arrayBuffer());assert.equal(createHash('sha256').update(demoBytes).digest('hex'),firstReader.documentSha);assert.equal([...demoBytes.toString().matchAll(/\/Type \/Page \/Parent/g)].length,79);
await post(reader+'bookmark',{kind:'demo',page:80,zoom:100},400);await post(reader+'bookmark',{kind:'demo',page:79,zoom:150},403,false);
const savedReader=await(await post(reader+'bookmark',{kind:'demo',page:79,zoom:150})).json();assert.equal(savedReader.page,79);assert.equal(savedReader.zoom,150);
const resumedReader=await(await get(reader+'state?kind=demo')).json();assert.equal(resumedReader.page,79);assert.equal(resumedReader.zoom,150);
const originalDenied=await fetch(origin+reader+'state?kind=original',{headers:{Cookie:cookie},cache:'no-store',signal:AbortSignal.timeout(15000)});assert.equal(originalDenied.status,403);
const statusReader=await(await get('/api/document-status')).json();assert.equal(statusReader.dossier,false);assert.equal(statusReader.authorizationRequired,true);
assert.equal((await fetch(origin+'/api/document/dossier',{headers:{Cookie:cookie},cache:'no-store',signal:AbortSignal.timeout(15000)})).status,403);
await post('/api/review',{ack:true,reviewed:true},403);
const ownerReader=cookie;cookie='';try{const fresh=await post('/api/start',{});cookie=fresh.headers.get('set-cookie').split(';')[0];const isolatedReader=await(await get(reader+'state?kind=demo')).json();assert.equal(isolatedReader.page,1);assert.equal(isolatedReader.zoom,100);}finally{if(cookie)await post('/api/delete',{});cookie=ownerReader;}
console.log('Live synthetic PDF 79 pages, hash, saved bookmark, isolation, origin denial and original access gate verified');

const savedCookieHD=cookie;cookie='';try{
 const freshHD=await post('/api/start',{});cookie=freshHD.headers.get('set-cookie').split(';')[0];
 const mcp='/api/lab/masterclass/',firstMC=await(await get(mcp+'status')).json();assert.equal(firstMC.state,'none');
 await post(mcp+'register',{ack:true,email:'not-allowed'},400);await post(mcp+'register',{ack:true},403,false);
 const registered=await(await post(mcp+'register',{ack:true})).json();assert.equal(registered.state,'registered');assert.equal(registered.revision,1);assert.equal(registered.realRegistration,false);assert.equal(registered.deliveryEnabled,false);assert.equal(registered.recordingAvailable,false);assert.equal(registered.previews.length,3);assert.ok(registered.previews.every(x=>x.status==='simulation_only'));
 assert.equal((await(await post(mcp+'register',{ack:true})).json()).registeredAt,registered.registeredAt);
 const cancelled=await(await post(mcp+'cancel',{ack:true})).json();assert.equal(cancelled.state,'cancelled');assert.equal(cancelled.previews.length,0);assert.equal(cancelled.revision,2);assert.equal((await(await post(mcp+'cancel',{ack:true})).json()).revision,2);await post(mcp+'register',{ack:true},409);
 const path='/api/lab/payment/create',body=JSON.stringify({sha:'f'.repeat(64)}),headers={Origin:origin,Cookie:cookie,'Content-Type':'application/json'};
 const rs=await Promise.all(Array.from({length:15},()=>fetch(origin+path,{method:'POST',headers,body,signal:AbortSignal.timeout(15000)})));assert.equal(rs.filter(r=>r.status===409).length,12);assert.equal(rs.filter(r=>r.status===429).length,3);assert.ok(rs.filter(r=>r.status===429).every(r=>r.headers.get('Retry-After')==='60'));
 console.log('Live concurrent write-budget 12 accepted checks / 3 rate-limited, synthetic masterclass registration, idempotency, cancellation and no-delivery verified');
}finally{if(cookie)await post('/api/delete',{});cookie=savedCookieHD;}

}finally{if(cookie)await post('/api/delete',{});}
console.log('Live staging smoke verified; commercial gate remains closed.');
const quick=await(await get('/master')).text();
assert.ok(/href="mailto:[^"]+\?subject=HQSE%20300/.test(quick)&&!quick.includes('example.invalid'),'Institutional mail link required');
assert.equal((quick.match(/data-label=/g)||[]).length,24);
new Script(await(await get('/master.js')).text());
console.log('Live Master contact path and 24 plans verified, no delivery');
const intakeStatus=await(await get('/api/interesse/status')).json();
assert.equal(typeof intakeStatus.enabled,'boolean');assert.equal(intakeStatus.notice,'HQSE-INFO-20261217-1');
assert.equal((await fetch(origin+'/api/interesse/list',{cache:'no-store'})).status,401);
assert.match(await(await get('/gestione')).text(),/Associa questo dispositivo/);
for(const p of ['/gestione.js','/interesse.js'])new Script(await(await get(p)).text());
console.log('Live intake availability and unauthorized access denial verified without sending or collecting data');
