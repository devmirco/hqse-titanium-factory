import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {existsSync} from 'node:fs';
import {createTestDatabase,serveWorker,issueGrant} from './helpers/sqlite-d1.mjs';

// Real Chromium journeys against an isolated Worker + SQLite adapter only.
// No production connection, outbound email, trace, screenshot, or credential log.
let playwright;
try{playwright=await import('playwright');}
catch(error){
  if(!process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES)throw error;
  playwright=createRequire(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES+'/package.json')('playwright');
}
const db=createTestDatabase(),server=await serveWorker(db.env),checks=[],errors=[];
let browser,activePage,step='browser startup',lastAction='launch',diagnostics;
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const check=async(name,fn)=>{step=name;await fn();checks.push(name);};
const selectors={viewer:{path:'/admin',form:'#loginForm',panel:'#dashboard',logout:'#logout',endpoint:'/api/admin/summary'},reviewer:{path:'/admin/candidature',form:'#reviewLogin',panel:'#queue',logout:'#logout',endpoint:'/api/admin/review/queue'},case_auditor:{path:'/admin/fascicoli',form:'#form',panel:'#archive',logout:'#lock',endpoint:'/api/admin/archive/list'}};
async function clickApi(page,selector,path,expectedStatus=200){
  lastAction=path;
  const [response]=await Promise.all([page.waitForResponse(r=>new URL(r.url()).pathname===path&&r.request().method()==='POST',{timeout:16000}),page.locator(selector).click().catch(async error=>{
    diagnostics=await page.evaluate(selector=>{const el=document.querySelector(selector),r=el?.getBoundingClientRect(),at=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {target:selector,bounds:r&&{x:r.x,y:r.y,width:r.width,height:r.height},hit:at?.tagName+'#'+at?.id,viewport:{width:innerWidth,height:innerHeight,scale:visualViewport?.scale,offsetTop:visualViewport?.offsetTop,scrollY}};},selector);throw error;
  })]);
  assert.equal(response.status(),expectedStatus,path);return response.json();
}
async function newContext(){
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'it-IT',acceptDownloads:true});
  await context.route('**/*',route=>route.request().url().startsWith(server.origin+'/')?route.continue():route.abort());
  const page=await context.newPage();activePage=page;page.setDefaultTimeout(12000);page.on('pageerror',error=>errors.push(String(error.message)));page.on('dialog',dialog=>dialog.accept());
  return {context,page};
}
async function downloadBytes(page,selector){
  lastAction='download '+selector;
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator(selector).click()]);
  const stream=await download.createReadStream(),parts=[];for await(const part of stream)parts.push(part);return Buffer.concat(parts);
}
async function browserRead(page,path){
  return page.evaluate(async path=>{
    const response=await fetch(path,{cache:'no-store',credentials:'same-origin'}),text=await response.text();
    return {status:response.status,value:(response.headers.get('Content-Type')||'').includes('application/json')?JSON.parse(text):text};
  },path);
}
async function keyboardApi(page,selector,path,status=200){
  lastAction='keyboard '+path;await page.locator(selector).focus();
  const [response]=await Promise.all([page.waitForResponse(r=>new URL(r.url()).pathname===path&&r.request().method()==='POST'),page.locator(selector).press('Enter')]);
  assert.equal(response.status(),status,path);return response.json();
}
try{
  const executablePath=process.env.HQSE_CHROMIUM_PATH||process.env.HQSE_BROWSER_EXECUTABLE||(existsSync('/tmp/chromium')?'/tmp/chromium':undefined);
  browser=await playwright.chromium.launch({headless:true,...executablePath?{executablePath}:{},args:['--no-sandbox','--disable-dev-shm-usage']});
  const {context,page}=await newContext();let receiptBytes;
  await check('mobile master: objective and no premature offer before submission',async()=>{
    await page.goto(server.origin+'/master?utm_source=linkedin');
    await page.locator('#goal').selectOption({index:2});
    assert.match(await page.locator('#fit').innerText(),/120 ore/);
    assert.match(await page.locator('#scene').innerText(),/squadre/);
    await page.locator('#reveal summary').click();
    assert.match(await page.locator('#answer').innerText(),/orari/);
    assert.equal(await page.locator('#offerta').isVisible(),false);
    assert.equal(await page.locator('#dubbi details').count(),10);
    await page.locator('#experience').selectOption({index:2});
    await page.locator('#barrier').selectOption({index:1});
    await page.locator('#decision').selectOption({index:2});
    assert.match(await page.locator('#response').innerText(),/Buona scelta/);
    assert.match(await page.locator('#ask').innerText(),/orari/);
    assert.match(await page.locator('#map').innerText(),/incarico/);
    assert.equal(await page.locator('#terms').isVisible(),false);
    assert.doesNotMatch(await page.locator('body').innerText(),/€|4[.]997/);
    assert.doesNotMatch(await page.locator('#draft').textContent(),/rat[ae]|€/);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  });
  await check('private mobile intake: owner grants, submission, review, contact and removal in isolated SQLite',async()=>{
    const bureau=await newContext(),desk=bureau.page;
    await desk.goto(server.origin+'/gestione');
    await desk.locator('#fingerprint').waitFor({state:'visible'});
    const fp=await desk.locator('#fingerprint').textContent();
    assert.match(fp,/^[a-f0-9]{64}$/);
    db.sqlite.prepare('INSERT INTO hqse_intake_devices(fingerprint,expires) VALUES(?,unixepoch()+900)').run(fp);
    await desk.locator('#retry').click();
    await desk.locator('#board').waitFor({state:'visible'});
    await desk.locator('#board summary').first().click();await desk.locator('#approve').check();
    const enabled=await clickApi(desk,'#toggle','/api/interesse/switch');assert.equal(enabled.enabled,true);
    await page.goto(server.origin+'/master#offerta');await page.locator('#goal').selectOption({index:2});
    assert.equal(await page.locator('#offerta').isVisible(),false);
    await page.locator('#submitRequest').click();
    assert.equal(await page.locator('#terms').isVisible(),false);
    await page.locator('#fullname').fill('Profilo Sintetico');
    await page.locator('#mail').fill('synthetic@example.invalid');await page.locator('#readNotice').check();
    const sent=await clickApi(page,'#submitRequest','/api/interesse/send',201);
    assert.equal(sent.enrolled,false);
    await page.waitForFunction(ref=>document.querySelector('#outcome').textContent.includes(ref),sent.reference);
    await desk.locator('#reload').click();await desk.locator('#cards article').waitFor({state:'visible'});
    assert.match(await desk.locator('#cards').textContent(),/Profilo Sintetico/);
    assert.equal(await page.locator('#send').isVisible(),false);
    assert.equal(await page.locator('#offerta').isVisible(),true);
    assert.match(await desk.locator('#cards').innerText(),/Nessun piano scelto/);
    for(let n=1;n<=24;n++){
      await page.locator('#terms').selectOption(String(n));
      const link=new URL(await page.locator('#followLink').getAttribute('href'));
      assert.equal(link.protocol,'mailto:');assert.ok(link.searchParams.get('body').includes('CSP e CSE'));
      assert.ok(link.searchParams.get('body').includes('con '+n+' rat'));
      assert.equal(link.searchParams.get('body'),await page.locator('#followDraft').textContent());
      const base=Math.floor(450000/n),last=450000-base*(n-1);
      assert.ok((await page.locator('#amount').innerText()).includes((last/100).toFixed(2).replace('.',',')));
    }

    assert.ok((await page.locator('#brief').innerText()).includes(sent.reference));
    assert.match(await page.locator('#download').getAttribute('href'),/^blob:/);
    assert.equal(await desk.locator('#expiry').isVisible(),true);
    await desk.locator('#cards select').first().selectOption('2');
    const due=await desk.evaluate(()=>{const d=new Date(Date.now()+3600000);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)});
    await desk.locator('#cards input[type=datetime-local]').fill(due);
    await clickApi(desk,'#cards article > button','/api/interesse/stage');
    await desk.waitForFunction(()=>document.querySelector('#cards details p'));
    await desk.locator('#agenda').selectOption('late');
    assert.equal(await desk.locator('#cards article').count(),0);
    await desk.locator('#agenda').selectOption('next');
    assert.equal(await desk.locator('#cards input').inputValue(),due);
    await desk.locator('#cards summary').click();await clickApi(desk,'#cards button.danger','/api/interesse/delete');
    await clickApi(desk,'#logout','/api/interesse/logout');await bureau.context.close();activePage=page;
    assert.equal(db.sqlite.prepare('SELECT count(*) n FROM hqse_intake').get().n,0);
  });
  await check('mobile keyboard orientation: back navigation, interrupted resume, error retry and ten persisted answers',async()=>{
    await page.goto(server.origin+'/');await keyboardApi(page,'#start','/api/start');
    let reachable=false;for(let i=0;i<20;i++){await page.keyboard.press('Tab');if(await page.evaluate(()=>document.activeElement?.matches('#app button.option'))){reachable=true;break;}}
    assert.equal(reachable,true,'Question options must be reachable by keyboard without a focus trap');
    for(let i=0;i<3;i++){const state=await keyboardApi(page,'#app button.option:first-of-type','/api/answer');assert.equal(Object.keys(state.answers).length,i+1);}
    await page.reload();const resumed=await keyboardApi(page,'#start','/api/start');assert.equal(Object.keys(resumed.answers).length,3);
    const back=page.getByRole('button',{name:'Indietro',exact:true});await back.focus();await back.press('Enter');
    const edited=await keyboardApi(page,'#app button.option:nth-of-type(2)','/api/answer');assert.equal(Object.keys(edited.answers).length,3);
    const answerPattern='**/api/answer';let injected=true;
    await page.route(answerPattern,route=>{if(injected){injected=false;return route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'Errore sintetico temporaneo. Riprova.'})});}return route.continue();});
    await keyboardApi(page,'#app button.option:first-of-type','/api/answer',503);
    await page.waitForFunction(()=>document.querySelector('#status')?.textContent.includes('Errore sintetico temporaneo'));
    assert.equal(await page.locator('#app button.option:first-of-type').isEnabled(),true);
    await page.unroute(answerPattern);
    for(let i=3;i<10;i++){const state=await keyboardApi(page,'#app button.option:first-of-type','/api/answer');assert.equal(Object.keys(state.answers).length,i+1);}
    await page.waitForFunction(()=>!document.querySelector('#app button.option'));
    const cookie=(await context.cookies()).find(c=>c.name==='hqse');assert.ok(cookie?.httpOnly&&cookie.secure&&cookie.sameSite==='Strict');
    assert.equal(await page.evaluate(()=>document.cookie.includes('hqse=')),false);
    await page.reload();await clickApi(page,'#start','/api/start');await page.waitForFunction(()=>!document.querySelector('#app button.option'));
    const profile=await browserRead(page,'/api/profile');assert.equal(profile.status,200);assert.ok(profile.value.result);
  });
  await check('mobile candidate: explicit synthetic application and stable receipt',async()=>{
    await page.goto(server.origin+'/candidatura-test');await page.locator('#prepare').waitFor({state:'visible'});
    await page.locator('#requestKind').selectOption('future_application');await page.locator('#availability').selectOption('5to10');
    await page.locator('#requirements').selectOption('to_verify');await page.locator('#contactPreference').selectOption('written');await page.locator('#ack').check();
    const result=await clickApi(page,'#submit','/api/lab/application/submit');assert.equal(result.realApplication,false);
    await page.locator('#receipt').waitFor({state:'visible'});assert.match(await page.locator('#receiptTitle').textContent(),/registrata/);
    await page.reload();await page.locator('#receipt').waitFor({state:'visible'});assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_lab_applications').get().n,1);
  });
  await check('mobile candidate: individual 24-installment contract, separate declarations and exact receipt upload',async()=>{
    await page.goto(server.origin+'/fascicolo-test');await clickApi(page,'#start','/api/start');
    await page.locator('#month').fill('2027-12');await page.locator('#n').fill('24');
    const draft=await clickApi(page,'#draft','/api/lab/case/draft');assert.equal(draft.sha,hash(draft.text));
    for(const id of ['simulation','terms','privacy'])await page.locator('#'+id).check();
    await clickApi(page,'#accept','/api/lab/case/accept');await clickApi(page,'#payment','/api/lab/payment/create');
    await page.locator('#pay').waitFor({state:'visible'});receiptBytes=await downloadBytes(page,'#fixture');assert.match(receiptBytes.toString('utf8'),/^%PDF/);
    await page.locator('#file').setInputFiles({name:'HQSE-TEST-ONLY.pdf',mimeType:'application/pdf',buffer:receiptBytes});
    const received=await clickApi(page,'#upload','/api/lab/payment/receipt');assert.equal(received.receiptSha,hash(receiptBytes));
    const confirmed=await clickApi(page,'#simulate','/api/lab/payment/simulate');assert.equal(confirmed.status,'simulated_confirmed');assert.equal(confirmed.realPayment,false);assert.equal(confirmed.realEnrollment,false);
    assert.equal(confirmed.schedule.length,24);assert.equal(confirmed.schedule.reduce((sum,row)=>sum+row.amountCents,0),450000);
    await page.locator('#paid').fill('24');await page.locator('#refundLast').check();
    const forecast=await clickApi(page,'#calculate','/api/lab/payment/preview');
    assert.equal(forecast.remainingCents,18750);assert.equal(forecast.persisted,false);
    await page.locator('#dues li').last().waitFor({state:'visible'});
    assert.equal(await page.locator('#dues li').count(),24);
    await page.locator('#copyAck').check();await clickApi(page,'#copy','/api/lab/case/copy');await page.locator('#copyText').waitFor({state:'visible'});assert.match(await page.locator('#copyText').inputValue(),/497/);
  });
  await check('mobile relationship: voluntary preference, explicit consent, revocation and no email sending',async()=>{
    await page.goto(server.origin+'/relazione-test');await clickApi(page,'#start','/api/start');
    await page.locator('#requestForm').waitFor({state:'visible'});await page.locator('#notice').check();
    await clickApi(page,'#request','/api/lab/relationship/request');
    await page.locator('#enteredCode').waitFor({state:'visible'});
    await page.locator('#enteredCode').fill(await page.locator('#inboxCode').innerText());
    await clickApi(page,'#verify','/api/lab/relationship/verify');
    await page.locator('#opt').check();const accepted=await clickApi(page,'#saveConsent','/api/lab/relationship/consent');
    assert.equal(accepted.contact.marketingOptIn,true);assert.equal(accepted.contact.emailVerified,false);
    const revoked=await clickApi(page,'#revoke','/api/lab/relationship/consent');assert.equal(revoked.contact.marketingOptIn,false);
    assert.ok(revoked.previews.filter(row=>row.purpose==='voluntary').every(row=>row.body===null&&row.status==='suppressed'));
    const cancelled=await clickApi(page,'#cancel','/api/lab/relationship/cancel');assert.equal(cancelled.contact.cancelled,true);
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
  });
  await check('mobile masterclass: six lessons, quiz, materials and reversible synthetic registration',async()=>{
    await page.goto(server.origin+'/masterclass');assert.equal(await page.locator('.lesson-check').count(),6);
    for(const box of await page.locator('.lesson-check').all())await box.check();assert.match(await page.locator('#progressLabel').textContent(),/6 di 6/);
    for(let i=0;i<6;i++)await page.locator('input[name="q'+i+'"]').first().check();await page.locator('#quizForm button[type="submit"]').click();
    assert.match(await page.locator('#score').textContent(),/risposte date: 6\/6/i);
    await clickApi(page,'#mc-reg-start','/api/start');await page.locator('#mc-reg-ack').check();
    const registered=await clickApi(page,'#mc-reg-register','/api/lab/masterclass/register');assert.equal(registered.previews.length,3);assert.equal(registered.deliveryEnabled,false);
    await clickApi(page,'#mc-reg-cancel','/api/lab/masterclass/cancel');assert.match(await page.locator('#mc-reg-status').textContent(),/ritirata/);
    for(const path of ['/masterclass/materiali','/masterclass/guida'])assert.equal((await browserRead(page,path)).status,200);
  });
  for(const [role,config] of Object.entries(selectors)){
    const {context:adminContext,page:admin}=await newContext(),grant=issueGrant(db.sqlite,role);
    await check('mobile admin '+role+': login, scoped data and automatic reload resume',async()=>{
      await admin.goto(server.origin+config.path);await admin.locator('#login').waitFor({state:'visible'});
      await admin.locator('#key').fill(grant.token);await clickApi(admin,config.form+' button','/api/admin/auth/login');
      await admin.locator(config.panel).waitFor({state:'visible'});assert.equal(await admin.locator('#key').inputValue(),'');
      const cookie=(await adminContext.cookies()).find(c=>c.name==='__Host-hqse_admin');assert.ok(cookie?.httpOnly&&cookie.secure&&cookie.sameSite==='Strict');
      assert.equal(await admin.evaluate(()=>document.cookie.includes('__Host-hqse_admin')),false);
      assert.equal(await admin.evaluate(()=>localStorage.length+sessionStorage.length),0);
      for(const [other,route] of Object.entries(selectors))assert.equal((await browserRead(admin,route.endpoint)).status,other===role?200:401);
      await admin.reload();await admin.locator(config.panel).waitFor({state:'visible'});
      if(role==='reviewer'){
        const [response]=await Promise.all([admin.waitForResponse(r=>new URL(r.url()).pathname==='/api/admin/review/transition'),admin.getByRole('button',{name:'Esaminata',exact:true}).click()]);assert.equal(response.status(),200);
        await admin.locator('#rows h3').filter({hasText:'Esaminata'}).waitFor({state:'visible'});
      }
      if(role==='case_auditor'){
        await admin.getByRole('button',{name:'Apri fascicolo',exact:true}).click();await admin.locator('#detail').waitFor({state:'visible'});
        assert.equal(await admin.locator('#schedule li').count(),24);assert.equal(hash(await downloadBytes(admin,'#receipt')),hash(receiptBytes));
      }
    });
    await check('mobile admin '+role+': logout survives reload and parent-grant revocation locks immediately',async()=>{
      await clickApi(admin,config.logout,'/api/admin/auth/logout');await admin.reload();await admin.locator('#login').waitFor({state:'visible'});assert.equal(await admin.locator(config.panel).isVisible(),false);
      await admin.locator('#key').fill(grant.token);await clickApi(admin,config.form+' button','/api/admin/auth/login');await admin.locator(config.panel).waitFor({state:'visible'});
      grant.revoke();await admin.locator('#refresh').click();await admin.locator('#login').waitFor({state:'visible'});assert.equal(await admin.locator(config.panel).isVisible(),false);
      assert.equal((await browserRead(admin,config.endpoint)).status,401);
    });
    await adminContext.close();
  }
  await check('mobile onboarding and final candidate withdrawal preserve closed commercial gates',async()=>{
    await page.goto(server.origin+'/onboarding-test');
    const onboarding=await browserRead(page,'/api/lab/onboarding');assert.equal(onboarding.status,200);assert.equal(onboarding.value.ready,true);assert.equal(onboarding.value.realEnrollment,false);
    await page.goto(server.origin+'/candidatura-test');await page.locator('#withdraw').waitFor({state:'visible'});await clickApi(page,'#withdraw','/api/lab/application/withdraw');
    assert.match(await page.locator('#receiptTitle').textContent(),/ritirata/);
    assert.equal((await browserRead(page,'/api/lab/onboarding')).value.ready,false);
    assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM enrollments').get().n,0);assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM payment_requests').get().n,0);assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM email_outbox').get().n,0);
    assert.equal(db.sqlite.prepare('SELECT active FROM cohorts WHERE id=1').get().active,0);
  });
  await context.close();assert.deepEqual(errors,[]);assert.deepEqual(server.errors,[]);
  console.log(JSON.stringify({ok:true,browser:'Chromium',viewport:{width:390,height:844},checks:checks.length,passed:checks,realEmailSent:0,realPayments:0,realEnrollments:0}));
}catch(error){
  if(activePage&&!activePage.isClosed())diagnostics=await activePage.evaluate(()=>({viewport:{width:innerWidth,height:innerHeight,scale:visualViewport?.scale,offsetTop:visualViewport?.offsetTop,scrollY},targets:['doc','simulation','terms','privacy','accept'].map(id=>{const el=document.getElementById(id),r=el?.getBoundingClientRect(),at=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {id,bounds:r&&{x:r.x,y:r.y,width:r.width,height:r.height},hit:at?.tagName+'#'+at?.id};})}));
  console.error(JSON.stringify({ok:false,step,lastAction,diagnostics,completed:checks.length,error:String(error.message).replace(/[a-f0-9]{64}/gi,'[redacted]')}));process.exitCode=1;
}finally{
  await browser?.close();await server.close();db.close();
}
