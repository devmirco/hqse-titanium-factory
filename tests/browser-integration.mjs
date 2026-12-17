import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createHash,createCipheriv,randomBytes} from 'node:crypto';
import {readerDemoIndex,readerDemoPdf} from '../src/worker.mjs';
import {join} from 'node:path';
import {createTestDatabase,createClient,completeOrientation,candidateInput,issueGrant,serveWorker} from './helpers/sqlite-d1.mjs';

const {chromium}=await import(process.env.HQSE_PLAYWRIGHT_MODULE||'playwright');
const sourcePath=new URL('../src/worker.mjs',import.meta.url),testedSourceSha=createHash('sha256').update(readFileSync(sourcePath)).digest('hex');
const db=createTestDatabase(),server=await serveWorker(db.env);
const options={headless:true,args:['--no-sandbox','--disable-dev-shm-usage']};
if(process.env.HQSE_CHROMIUM_PATH)options.executablePath=process.env.HQSE_CHROMIUM_PATH;
const browser=await chromium.launch(options),errors=[],checks=[];
const reportDir=process.env.HQSE_QA_DIR;if(reportDir)mkdirSync(reportDir,{recursive:true});
const record=(name,detail={})=>checks.push({name,passed:true,...detail});
const routes=['/','/orientamento','/candidatura','/masterclass','/masterclass/materiali','/masterclass/guida','/piano-rateale','/candidatura-test','/relazione-test','/lettore-dossier','/onboarding-test','/admin','/admin/candidature','/admin/fascicoli'];
const views=[{width:320,height:640},{width:390,height:844},{width:1440,height:900}];
function watch(page){page.on('pageerror',error=>errors.push(String(error)));}
async function visible(page,selector){await page.locator(selector).waitFor({state:'visible',timeout:10000});}
async function auditPage(page,path,view){
  const issues=await page.evaluate(()=>{
    const bad=[],visible=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden';};
    if(document.documentElement.lang!=='it')bad.push('document language');
    if(document.documentElement.scrollWidth>innerWidth+1)bad.push('horizontal overflow');
    if(document.querySelectorAll('main').length!==1)bad.push('main landmark');
    if(document.querySelectorAll('h1').length!==1)bad.push('single page heading');
    for(const input of document.querySelectorAll('input:not([type=hidden]),select,textarea')){
      if(!visible(input))continue;
      const named=input.getAttribute('aria-label')||input.getAttribute('aria-labelledby')||input.labels?.length||input.getAttribute('title');
      if(!named)bad.push('unnamed '+input.tagName.toLowerCase()+'#'+input.id);
    }
    for(const button of document.querySelectorAll('button')){
      if(!visible(button))continue;
      if(!(button.innerText.trim()||button.getAttribute('aria-label')||button.getAttribute('aria-labelledby')))bad.push('unnamed button');
      const r=button.getBoundingClientRect();if(r.width<24||r.height<24)bad.push('button target below 24px');
    }
    for(const image of document.images)if(!image.hasAttribute('alt'))bad.push('image without alt');
    return bad;
  });
  assert.deepEqual(issues,[],`${path} at ${view.width}px`);
  record('responsive and accessible structure',{path,width:view.width});
}
try {
  for(const view of views){
    const context=await browser.newContext({viewport:view,reducedMotion:'reduce'}),page=await context.newPage();watch(page);
    for(const path of routes){await page.goto(server.origin+path,{waitUntil:'domcontentloaded'});await auditPage(page,path,view);}
    await page.goto(server.origin);await page.locator('#start').focus();await page.keyboard.press('Tab');await page.locator('#start').focus();await page.keyboard.press('Enter');
    await page.locator('button.option').first().waitFor();
    for(let i=0;i<10;i++){
      assert.equal(await page.locator('h2').filter({hasText:/\?/}).count(),1,'One current orientation question');
      const current=await page.locator('#app h2').innerText();
      await page.locator('button.option').first().click();
      if(i<9)await page.waitForFunction(previous=>document.querySelector('#app h2')?.textContent!==previous,current);
      else await page.getByRole('button',{name:'Scarica il profilo',exact:true}).waitFor();
      if(i===4){await page.reload();await page.locator('#start').click();await page.locator('button.option').first().waitFor();assert.ok((await page.locator('#app .eyebrow').innerText()).includes('6/10'));}
    }
    await page.getByRole('button',{name:'Scarica il profilo',exact:true}).waitFor();
    const download=page.waitForEvent('download');await page.getByRole('button',{name:'Scarica il profilo',exact:true}).click();const downloaded=await download;assert.ok(downloaded.suggestedFilename().endsWith('.txt'));
    record('keyboard start, ten questions, abandon/reload/resume, complete profile and download',{width:view.width});
    if(reportDir)await page.screenshot({path:join(reportDir,`orientation-${view.width}.png`),fullPage:true});
    await context.close();
  }

  const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage();watch(page);
  await page.goto(server.origin+'/lettore-dossier');await page.locator('#start').click();await visible(page,'#reader');
  assert.equal(await page.locator('#index button').count(),79);
  const fontSize=()=>page.locator('#text').evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
  const size=await fontSize();
  for(const [term,n] of [['79',1],['Pagina 28 di 79',1],['NESSUNA   iscrizione',79],['Pagina 89',0]]){
    await page.locator('#search').fill(term);
    assert.equal(await page.locator('#index button').count(),n);
  }
  await page.locator('#search').fill('Competenze');assert.equal(await page.locator('#index button').count(),10);
  await page.locator('#index button').first().click();await page.waitForFunction(()=>document.querySelector('#position').textContent.includes('Pagina 31 / 79'));
  await page.locator('#zoom').selectOption('150');await page.locator('#save').click();await page.waitForFunction(()=>document.querySelector('#position').textContent.includes('zoom 150%'));
  await page.reload();await page.locator('#start').click();await visible(page,'#reader');
  assert.ok((await page.locator('#position').innerText()).includes('Pagina 31 / 79'));assert.equal(await page.locator('#zoom').inputValue(),'150');
  assert.ok(Math.abs((await fontSize())/size-1.5)<0.01);
  assert.match(await page.locator('#text').innerText(),/Pagina 31 di 79/);
  assert.match(await page.locator('#index button[aria-current="page"]').innerText(),/^31 /);
  const iframe=await page.locator('#pdf').getAttribute('src');assert.ok(iframe.startsWith('blob:')&&iframe.endsWith('#page=31&zoom=150'));
  if(reportDir)await page.screenshot({path:join(reportDir,'reader-390.png'),fullPage:true});
  await page.locator('#original').click();await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('non autorizzato'));
  assert.equal(await page.locator('#reader').isVisible(),false);
  record('reader UI: 79-page index, title search, page selection, zoom request, persisted bookmark, original denial',{nativePdfSearchAndZoom:'not certified: operating-system PDF viewer remains platform-dependent'});
  // These client-only routes model an encrypted, authorized fixture after the real
  // denial assertion above. They never touch an original or a production service.
  const bytes=readerDemoPdf(),documentSha=createHash('sha256').update(bytes).digest('hex');
  const raw=createHash('sha256').update('HQSE-INDEX-1:').update(bytes).digest(),iv=randomBytes(12);
  const cipher=createCipheriv('aes-256-gcm',raw,iv);cipher.setAAD(Buffer.from(documentSha));
  const clear=JSON.stringify(readerDemoIndex().map(row=>row.text));
  const sealedIndex=Buffer.concat([iv,cipher.update(clear),cipher.final(),cipher.getAuthTag()]).toString('base64');
  const fixture={kind:'original',documentSha,pages:79,page:1,zoom:100,source:'/api/reader/demo.pdf',index:Array.from({length:79},(_,i)=>({page:i+1,title:'Pagina '+(i+1)}))};
  await page.route(url=>url.origin===server.origin&&url.pathname==='/api/reader/state'&&url.searchParams.get('kind')==='original',route=>route.fulfill({json:{...fixture,sealedIndex}}));
  await page.route(server.origin+'/api/reader/bookmark',route=>{
    const params=route.request().postDataJSON();
    if(params.kind!=='original')return route.continue();
    fixture.page=params.page;fixture.zoom=params.zoom;
    return route.fulfill({json:{...fixture,updatedAt:123}});
  });
  const openFixture=async()=>{
    await page.locator('#original').click();await visible(page,'#reader');
    await page.waitForFunction(()=>document.querySelector('#text').textContent.includes('DOCUMENTO SINTETICO'));
  };
  await openFixture();
  for(const [term,n] of [['inesistente',0],['organizzazione',10],['pagina  79 di 79',1]]){
    await page.locator('#search').fill(term);assert.equal(await page.locator('#index button').count(),n);
  }
  await page.locator('#index button').first().click();
  await page.waitForFunction(()=>document.querySelector('#text').textContent.includes('Pagina 79 di 79'));
  for(const zoom of [75,100,125,150,200]){
    await page.locator('#zoom').selectOption(String(zoom));await page.locator('#save').click();
    await page.waitForFunction(z=>document.querySelector('#position').textContent.includes('zoom '+z+'%'),zoom);
    assert.ok(Math.abs((await fontSize())/size-zoom/100)<0.01);
    assert.ok((await page.locator('#pdf').getAttribute('src')).endsWith('#page=79&zoom='+zoom));
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  }
  await page.locator('#hide').click();assert.equal(await page.locator('#text').textContent(),'');
  await openFixture();assert.match(await page.locator('#text').textContent(),/Pagina 79 di 79/);
  assert.ok(Math.abs((await fontSize())/size-2)<0.01);
  record('Encrypted synthetic index in Chromium: decrypt, search, five text scales, PDF targets and resume',{fixtureOnly:true});
  await context.close();

  const candidate=createClient(db.env);await completeOrientation(candidate);const application=(await candidate.json('/api/lab/application/submit',{body:candidateInput})).value.application;
  for(const role of ['viewer','reviewer','case_auditor']){
    const grant=issueGrant(db.sqlite,role),adminContext=await browser.newContext({viewport:{width:390,height:844}}),admin=await adminContext.newPage();watch(admin);
    const path={viewer:'/admin',reviewer:'/admin/candidature',case_auditor:'/admin/fascicoli'}[role];
    const surface={viewer:'#dashboard',reviewer:'#queue',case_auditor:'#archive'}[role];
    await admin.goto(server.origin+path,{waitUntil:'domcontentloaded'});await admin.locator('#key').fill(grant.token);await admin.locator('form button').click();await visible(admin,surface);
    assert.equal(await admin.locator('#key').inputValue(),'');assert.equal(await admin.evaluate(()=>Object.keys(localStorage).length+Object.keys(sessionStorage).length),0);
    assert.equal(await admin.evaluate(()=>document.cookie.includes('__Host-hqse_admin')),false);
    const cookies=await adminContext.cookies(),session=cookies.find(c=>c.name==='__Host-hqse_admin');assert.ok(session?.httpOnly&&session.secure&&session.sameSite==='Strict');
    if(role==='reviewer'){
      const card=admin.locator('article').filter({hasText:application.reference});await card.getByRole('button',{name:'Esaminata',exact:true}).click();
      await admin.waitForFunction(()=>document.querySelector('#rows').textContent.includes('Revisione 1'));
      assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_review_events').get().n,1);
    }
    await admin.reload({waitUntil:'domcontentloaded'});await visible(admin,surface);
    if(role==='viewer'){
      await admin.locator('#logout').click();await visible(admin,'#login');
      await admin.waitForFunction(async()=>{const r=await fetch('/api/admin/auth/status',{cache:'no-store'});return r.status===401;});
      await admin.locator('#key').fill(grant.token);await admin.locator('form button').click();await visible(admin,surface);
    }
    if(reportDir)await admin.screenshot({path:join(reportDir,`admin-${role}-390.png`),fullPage:true});
    grant.revoke();await admin.locator('#refresh').click();await visible(admin,'#login');assert.equal(await admin.locator(surface).isVisible(),false);
    await adminContext.close();record('positive browser admin, reload, secure cookie and immediate grant revocation',{role});
  }
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
  assert.deepEqual(errors,[]);assert.deepEqual(server.errors,[]);
  assert.equal(createHash('sha256').update(readFileSync(sourcePath)).digest('hex'),testedSourceSha,'Worker changed while browser verification was running');
  const report={browser:browser.version(),sourceSha:testedSourceSha,scope:'Actual Chromium through local HTTP to the canonical Worker with SQLite adapter; synthetic data only',checks,checksPassed:checks.length,pageErrors:errors,commercialEnrollmentEnabled:false,limitations:['No physical Android/iPhone installation was exercised.','Native PDF reader search/zoom varies by platform and is not certified by index controls.','Structural accessibility and keyboard checks are not a full WCAG certification.']};
  if(reportDir)writeFileSync(join(reportDir,'browser-report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify({browser:report.browser,checksPassed:checks.length,viewports:views.map(v=>v.width),roles:3,pageErrors:0,scope:report.scope,limitations:report.limitations}));
} finally {await browser.close();await server.close();db.close();}
