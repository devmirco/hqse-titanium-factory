import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {spawn,spawnSync} from 'node:child_process';
import {existsSync,mkdtempSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {createTestDatabase,serveWorker,issueGrant} from './helpers/sqlite-d1.mjs';

// Dependency-free browser gate for the existing CI runner. Only a loopback Worker
// and an ephemeral SQLite fixture are used. No production authorization is read.
const sourceFile=new URL('../src/worker.mjs',import.meta.url);
const sourceSha=createHash('sha256').update(readFileSync(sourceFile)).digest('hex');
const browserPaths=[process.env.CHROME_BIN,process.env.CHROME_PATH,'/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/opt/google/chrome/chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/tmp/chromium'].filter(Boolean);
const executable=browserPaths.find(path=>existsSync(path)&&spawnSync(path,['--version'],{timeout:5000,stdio:'ignore'}).status===0);
assert.ok(executable,'An existing Chromium/Chrome executable is required; set CHROME_BIN. This gate never installs dependencies.');
const folder=mkdtempSync(join(tmpdir(),'hqse-browser-'));
const evidenceDirectory=process.env.HQSE_BROWSER_EVIDENCE_DIR?resolve(process.env.HQSE_BROWSER_EVIDENCE_DIR):null;
if(evidenceDirectory)mkdirSync(evidenceDirectory,{recursive:true});
const results=[],browserErrors=[],grants=[],optionalCapabilities={},selectorAudits=[];
let browser,connection,server,db;
function passed(name,details={}){results.push({name,status:'PASS',...details});console.log('PASS browser: '+name);}

async function connectBrowser(){
  browser=spawn(executable,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--disable-background-networking','--disable-component-update','--disable-sync','--no-first-run','--no-default-browser-check','--password-store=basic','--remote-debugging-address=127.0.0.1','--remote-debugging-port=0','--user-data-dir='+join(folder,'profile'),'about:blank'],{stdio:['ignore','ignore','pipe'],env:{...process.env,XDG_DATA_HOME:join(folder,'data'),XDG_CONFIG_HOME:join(folder,'config')}});
  let diagnostics='';
  const endpoint=await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(new Error('Browser did not expose a local debugging endpoint')),15000);
    browser.once('error',()=>{clearTimeout(timer);reject(new Error('Browser launch failed'));});
    browser.once('exit',()=>{clearTimeout(timer);reject(new Error('Browser exited before initialization'));});
    browser.stderr.on('data',chunk=>{diagnostics=(diagnostics+chunk.toString()).slice(-8000);const match=diagnostics.match(/DevTools listening on (ws:\/\/127\.0\.0\.1:[^\s]+)/);if(match){clearTimeout(timer);resolve(match[1]);}});
  });
  const socket=new WebSocket(endpoint),pending=new Map();let sequence=0;
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',()=>reject(new Error('Browser connection failed')),{once:true});});
  socket.addEventListener('message',event=>{
    const message=JSON.parse(event.data);
    if(message.id){const job=pending.get(message.id);if(!job)return;pending.delete(message.id);clearTimeout(job.timer);if(message.error){const error=new Error('Browser command failed: '+job.method);error.code=message.error.code;job.reject(error);}else job.resolve(message.result);}
    else if(message.method==='Runtime.exceptionThrown')browserErrors.push({session:message.sessionId,text:message.params.exceptionDetails.text});
    else if(message.method==='Page.javascriptDialogOpening')void send('Page.handleJavaScriptDialog',{accept:true},message.sessionId).catch(()=>{});
  });
  function send(method,params={},sessionId){
    const id=++sequence;
    return new Promise((resolve,reject)=>{const timer=setTimeout(()=>{pending.delete(id);reject(new Error('Browser command timed out: '+method));},15000);pending.set(id,{resolve,reject,timer,method});socket.send(JSON.stringify({id,method,params,...sessionId?{sessionId}:{}}));});
  }
  return {send,close(){for(const job of pending.values()){clearTimeout(job.timer);job.reject(new Error('Browser connection closed'));}pending.clear();socket.close();}};
}

function visibleForAudit(element){
  if(!element?.getClientRects().length||element.closest('[hidden]'))return false;
  const style=getComputedStyle(element);
  if(style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse')return false;
  // Chromium can retain layout boxes for content inside a closed disclosure.
  // Only descendants of its first direct summary remain exposed; check every ancestor.
  for(let ancestor=element.parentElement;ancestor;ancestor=ancestor.parentElement){
    if(ancestor.tagName==='DETAILS'&&!ancestor.open){
      const summary=[...ancestor.children].find(child=>child.tagName==='SUMMARY');
      if(!summary?.contains(element))return false;
    }
  }
  return true;
}

async function createPage({width=360,height=800,mobile=true}={}){
  const {browserContextId}=await connection.send('Target.createBrowserContext');
  const {targetId}=await connection.send('Target.createTarget',{url:'about:blank',browserContextId});
  const {sessionId}=await connection.send('Target.attachToTarget',{targetId,flatten:true});
  const command=(method,params={})=>connection.send(method,params,sessionId);
  const workerSessions=new Map();
  await Promise.all([command('Page.enable'),command('Runtime.enable'),command('Network.enable')]);
  await command('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
  async function evaluate(expression){
    const result=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});
    if(result.exceptionDetails)throw new Error('Browser evaluation failed: '+result.exceptionDetails.text);
    return result.result?.value;
  }
  async function wait(expression,label,timeout=10000){
    const start=Date.now();
    while(Date.now()-start<timeout){try{if(await evaluate(expression))return;}catch{}await delay(40);}
    throw new Error('Browser state timed out: '+label);
  }
  async function navigate(path){
    const result=await command('Page.navigate',{url:server.origin+path});
    if(result.errorText)throw new Error('Browser navigation failed: '+path);
    await wait('location.pathname==='+JSON.stringify(path.split('?')[0])+' && document.readyState==="complete"','navigation '+path);
  }
  async function reload(){
    const old=await evaluate('performance.timeOrigin');await command('Page.reload',{ignoreCache:true});
    await wait('document.readyState==="complete" && performance.timeOrigin!=='+old,'reload');
  }
  async function click(selector){
    await wait('!!document.querySelector('+JSON.stringify(selector)+') && !document.querySelector('+JSON.stringify(selector)+').disabled','enabled '+selector);
    await evaluate('document.querySelector('+JSON.stringify(selector)+').click()');
  }
  async function fill(selector,value){await evaluate('(()=>{const e=document.querySelector('+JSON.stringify(selector)+');e.value='+JSON.stringify(value)+';e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));})()');}
  async function submit(selector){await evaluate('document.querySelector('+JSON.stringify(selector)+').requestSubmit()');}
  async function checkLayout(name){
    const dimensions=await evaluate('({width:innerWidth,scrollWidth:document.documentElement.scrollWidth})');
    assert.ok(dimensions.scrollWidth<=dimensions.width+1,name+' has horizontal page overflow at '+width+'px');
    return dimensions;
  }
  async function checkAccessibility(name){
    const audit=await evaluate(`(()=>{
      const visible=${visibleForAudit.toString()};
      const name=e=>e.getAttribute('aria-label')||[...(e.getAttribute('aria-labelledby')||'').split(/\\s+/)].map(id=>document.getElementById(id)?.textContent||'').join('').trim()||[...(e.labels||[])].map(label=>label.textContent).join('').trim()||e.innerText?.trim()||e.getAttribute('title')||e.querySelector('img')?.getAttribute('alt')||(['submit','button'].includes(e.type)?e.value:'');
      const controls=[...document.querySelectorAll('button,a[href],summary,input:not([type=hidden]),select,textarea')].filter(visible);
      return {controls:controls.length,unnamed:controls.filter(e=>!name(e)).map(e=>({tag:e.tagName,id:e.id,type:e.type||null})),status:[...document.querySelectorAll('[id=status]')].filter(visible).every(e=>e.getAttribute('role')==='status'||!!e.getAttribute('aria-live'))};
    })()`);
    assert.deepEqual(audit.unnamed,[],name+' has controls without accessible names');
    assert.equal(audit.status,true,name+' dynamic status must be announced');
    await evaluate('document.activeElement?.blur();window.scrollTo(0,0)');
    await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
    await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});
    const focus=await evaluate(`(()=>{const e=document.activeElement,style=getComputedStyle(e);return {interactive:e.matches('a,button,summary,input,select,textarea'),visible:(${visibleForAudit.toString()})(e),keyboard:e.matches(':focus-visible'),outlined:style.outlineStyle!=='none'&&parseFloat(style.outlineWidth)>0};})()`);
    assert.ok(focus.interactive&&focus.visible&&focus.keyboard&&focus.outlined,name+' keyboard focus must be visible');
    return {controls:audit.controls,keyboardFocus:true,namedControls:true,statusAnnouncements:true};
  }
  async function checkAudienceSelector(){
    const disclosure='#punti-di-partenza',summary=disclosure+' > summary';
    assert.equal(await evaluate('document.querySelector('+JSON.stringify(disclosure)+')?.open'),false,'Audience selector starts closed');
    const press=async(key,code,virtual)=>{
      await command('Input.dispatchKeyEvent',{type:key==='Enter'?'keyDown':'rawKeyDown',key,code,windowsVirtualKeyCode:virtual,...key==='Enter'?{text:'\r',unmodifiedText:'\r'}:{}});
      await command('Input.dispatchKeyEvent',{type:'keyUp',key,code,windowsVirtualKeyCode:virtual});
    };
    await evaluate('document.querySelector('+JSON.stringify(summary)+').focus()');await press('Enter','Enter',13);
    await wait('document.querySelector('+JSON.stringify(disclosure)+').open','audience selector opened from keyboard');
    const links=await evaluate(`(()=>{const visible=${visibleForAudit.toString()};return [...document.querySelectorAll('#punti-di-partenza nav a')].map(e=>({href:e.getAttribute('href'),name:e.getAttribute('aria-label')||e.innerText.trim(),visible:visible(e)}));})()`);
    assert.equal(links.length,9,'Eight audience links and the general landing must be present');
    assert.equal(links.filter(link=>link.href.startsWith('/per/')).length,8);
    assert.equal(new Set(links.map(link=>link.href)).size,9);
    assert.ok(links.every(link=>link.visible&&link.name),'Every expanded selector link must be visible and named');
    await evaluate('document.querySelector('+JSON.stringify(summary)+').focus()');
    for(const link of links){
      await press('Tab','Tab',9);
      const focus=await evaluate(`(()=>{const e=document.activeElement,style=getComputedStyle(e);return {href:e.getAttribute('href'),visible:(${visibleForAudit.toString()})(e),keyboard:e.matches(':focus-visible'),outlined:style.outlineStyle!=='none'&&parseFloat(style.outlineWidth)>0};})()`);
      assert.equal(focus.href,link.href,'Each selector link must be reachable in keyboard order');
      assert.ok(focus.visible&&focus.keyboard&&focus.outlined,'Every selector link needs visible keyboard focus');
    }
    await evaluate('document.querySelector('+JSON.stringify(summary)+').focus()');await press('Enter','Enter',13);
    await wait('!document.querySelector('+JSON.stringify(disclosure)+').open','audience selector closed from keyboard');
    const collapsed=await evaluate(`(()=>{const visible=${visibleForAudit.toString()},details=document.querySelector('#punti-di-partenza');return {summaryVisible:visible(details.querySelector('summary')),visibleLinks:[...details.querySelectorAll('nav a')].filter(visible).length};})()`);
    assert.deepEqual(collapsed,{summaryVisible:true,visibleLinks:0},'Closed disclosure hides its links while retaining its summary');
    const result={width,links:9,audiences:8,namedLinks:true,keyboardFocus:true,openedAndClosedByKeyboard:true};
    selectorAudits.push(result);return result;
  }
  async function checkPrimaryContrast(name){
    const audit=await evaluate(`(()=>{
      const rgb=value=>{const m=value.match(/^rgba?\\(([^)]+)\\)$/);if(!m)return null;const p=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return p.length>=3&&p.slice(0,3).every(Number.isFinite)&&(p.length===3||p[3]===1)?p.slice(0,3):null;};
      const luminance=c=>c.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0);
      return ['body','h1','main p','button:not(:disabled)'].map(selector=>{
        const element=document.querySelector(selector);if(!element||!element.getClientRects().length)return {selector,status:'not_visible'};
        const fg=rgb(getComputedStyle(element).color);let node=element,bg=null,composite=false;
        while(node){const style=getComputedStyle(node);if(style.backgroundImage!=='none'||Number(style.opacity)!==1){composite=true;break;}if(!/rgba\\([^)]*,\\s*0\\)/.test(style.backgroundColor)){bg=rgb(style.backgroundColor);if(bg)break;if(style.backgroundColor!=='transparent'){composite=true;break;}}node=node.parentElement;}
        if(composite||!fg)return {selector,status:'composite_unresolved'};bg||=[255,255,255];const a=luminance(fg),b=luminance(bg);return {selector,status:'computed',ratio:Number(((Math.max(a,b)+.05)/(Math.min(a,b)+.05)).toFixed(2))};
      });
    })()`);
    for(const sample of audit.filter(x=>x.status==='computed'))assert.ok(sample.ratio>=4.5,name+' primary text contrast below 4.5: '+sample.selector);
    return audit;
  }
  async function screenshot(name){if(!evidenceDirectory)return;const shot=await command('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(join(evidenceDirectory,name+'.png'),Buffer.from(shot.data,'base64'));}
  async function offline(enabled){
    const conditions={offline:enabled,latency:0,downloadThroughput:enabled?0:-1,uploadThroughput:enabled?0:-1};
    await command('Network.emulateNetworkConditions',conditions);
    const {targetInfos}=await connection.send('Target.getTargets');
    for(const target of targetInfos.filter(target=>target.type==='service_worker'&&target.browserContextId===browserContextId)){
      if(!workerSessions.has(target.targetId)){
        const {sessionId:workerSession}=await connection.send('Target.attachToTarget',{targetId:target.targetId,flatten:true});
        await connection.send('Network.enable',{},workerSession);workerSessions.set(target.targetId,workerSession);
      }
    }
    for(const workerSession of workerSessions.values())await connection.send('Network.emulateNetworkConditions',conditions,workerSession);
  }
  return {command,evaluate,wait,navigate,reload,click,fill,submit,checkLayout,checkAccessibility,checkAudienceSelector,checkPrimaryContrast,screenshot,offline,close:()=>connection.send('Target.disposeBrowserContext',{browserContextId})};
}

async function observeNativePdf(page){
  const enabled=await page.evaluate('navigator.pdfViewerEnabled===true');
  if(!enabled)return {status:'UNSUPPORTED',pdfViewerEnabled:false,rendering:false,nativeZoom:false,nativeSearch:false,reason:'This browser binary has no native PDF viewer'};
  const {frameTree}=await page.command('Page.getFrameTree'),frames=[];
  function collect(tree){frames.push(tree.frame);for(const child of tree.childFrames||[])collect(child);}collect(frameTree);
  let observed={status:'UNVERIFIED',pdfViewerEnabled:true,rendering:false,nativeZoom:false,nativeSearch:false,reason:'Native search requires observed renderer interactions; a PDF URL fragment is insufficient'};
  for(const frame of frames){
    try{
      const {executionContextId}=await page.command('Page.createIsolatedWorld',{frameId:frame.id,worldName:'hqse-pdf-observation'});
      const expression=`(()=>{const roots=[document];function deep(selector){for(let i=0;i<roots.length;i++){const found=roots[i].querySelector(selector);if(found)return found;for(const element of roots[i].querySelectorAll('*'))if(element.shadowRoot&&!roots.includes(element.shadowRoot))roots.push(element.shadowRoot);}return null;}const viewer=deep('pdf-viewer'),input=deep('#zoom-controls input'),plugin=deep('embed[type="application/x-google-chrome-pdf"]');if(!viewer||!plugin)return null;const box=plugin.getBoundingClientRect();return {viewer:true,plugin:box.width>0&&box.height>0,zoomControl:!!input};})()`;
      const result=await page.command('Runtime.evaluate',{expression,contextId:executionContextId,returnByValue:true});
      if(result.result?.value){observed={...observed,nativeDom:result.result.value};const tree=await page.command('Accessibility.getFullAXTree',{frameId:frame.id});observed.rendering=tree.nodes.some(node=>String(node.name?.value||'').includes('HQSE - DOCUMENTO SINTETICO DI COLLAUDO'));break;}
    }catch{ /* Unsupported native or cross-process viewer remains unverified. */ }
  }
  return observed;
}

async function probePwaInstallation(page){
  // Chrome exposes PWA commands on a page target in some builds. The fixture
  // is a disposable local browser profile. Never use a user's installation.
  const call=async(method,params)=>{
    try{return await page.command(method,params)}
    catch(e){if(e.code!==-32601)throw e;return connection.send(method,params)}
  };
  const manifestId=server.origin+'/';let installed=false;
  try{
    await call('PWA.install',{manifestId,installUrlOrBundleUrl:manifestId});installed=true;
    await call('PWA.changeAppUserSettings',{manifestId,displayMode:'standalone'});
    const {targetId}=await call('PWA.launch',{manifestId});assert.ok(targetId);
    const {sessionId}=await connection.send('Target.attachToTarget',{targetId,flatten:true});
    await connection.send('Runtime.enable',{},sessionId);
    let launched=false;
    for(let i=0;i<30;i++){const response=await connection.send('Runtime.evaluate',{expression:'location.origin==='+JSON.stringify(server.origin)+' && !!document.querySelector("#start") && matchMedia("(display-mode: standalone)").matches',returnByValue:true},sessionId);if(response.result?.value){launched=true;break;}await delay(100);}
    if(!launched)return {status:'UNVERIFIED',installed:true,launched:false,reason:'Desktop PWA launch could not be observed as standalone'};
    await call('PWA.getOsAppState',{manifestId});
    return {status:'PASS',installed:true,launched:true,platform:'temporary desktop Chromium profile',mobileDeviceVerified:false};
  }catch(error){return {status:error.code===-32601?'UNSUPPORTED':'UNVERIFIED',installed,launched:false,reason:'PWA installation or standalone launch unavailable in this browser runtime'};}
  finally{if(installed)await call('PWA.uninstall',{manifestId});}
}

try{
  db=createTestDatabase();server=await serveWorker(db.env);connection=await connectBrowser();
  const version=await connection.send('Browser.getVersion');
  const candidate=await createPage();
  await candidate.navigate('/');await candidate.checkLayout('Home');await candidate.checkAccessibility('Home');await candidate.checkAudienceSelector();
  await candidate.click('#start');
  for(let answer=0;answer<10;answer++){
    await candidate.wait('document.querySelectorAll("#app .option").length>0','orientation choice '+(answer+1));
    const heading=await candidate.evaluate('document.querySelector("#app h2").textContent');
    await candidate.click('#app .option');
    await candidate.wait('document.querySelector("#app h2")?.textContent!=='+JSON.stringify(heading),'next orientation step '+(answer+1));
  }
  const stored=db.sqlite.prepare('SELECT answers FROM sessions').get();assert.equal(Object.keys(JSON.parse(stored.answers)).length,10);
  assert.equal(await candidate.evaluate('document.cookie.includes("hqse=")'),false);
  await candidate.reload();await candidate.click('#start');
  await candidate.wait('document.querySelectorAll("#app .option").length===0 && document.querySelectorAll("#app h2").length>0','resumed completed profile');
  await candidate.navigate('/candidatura-test');
  await candidate.wait('document.querySelector("#prepare")?.hidden===false','candidate preference form');
  for(const [field,value] of Object.entries({requestKind:'future_application',availability:'5to10',requirements:'to_verify',contactPreference:'written'}))await candidate.fill('#'+field,value);
  await candidate.click('#ack');await candidate.submit('#candidateForm');
  await candidate.wait('document.querySelector("#receiptTitle")?.textContent==="Richiesta di prova registrata"','submitted synthetic candidate');
  await candidate.checkLayout('Candidate receipt');await candidate.checkAccessibility('Candidate receipt');await candidate.screenshot('candidate-360');
  const reference=await candidate.evaluate('document.querySelector("#reference").textContent');
  await candidate.reload();await candidate.wait('document.querySelector("#receipt")?.hidden===false','candidate receipt after reload');
  assert.equal(await candidate.evaluate('document.querySelector("#reference").textContent'),reference);
  passed('candidate journey through actual forms, 10 answers, HttpOnly cookie and reload persistence',{viewport:360});

  await candidate.navigate('/lettore-dossier');await candidate.click('#start');
  await candidate.wait('document.querySelector("#reader")?.hidden===false && document.querySelectorAll("#index button").length===79','79-page synthetic PDF reader');
  const pdf=await candidate.evaluate('(async()=>{const r=await fetch("/api/reader/demo.pdf");return {type:r.headers.get("Content-Type"),signature:(await r.text()).slice(0,8),embedded:document.querySelector("#pdf").src.startsWith("blob:")};})()');
  assert.equal(pdf.type,'application/pdf');assert.equal(pdf.signature,'%PDF-1.4');
  assert.equal(pdf.embedded,true);
  await candidate.fill('#search','PAGINA   79 di 79');
  assert.equal(await candidate.evaluate('document.querySelectorAll("#index button").length'),1);
  await candidate.click('#index button');
  await candidate.wait('document.querySelector("#text").textContent.includes("Pagina 79 di 79")','search end page');
  await candidate.wait('!document.querySelector("#start").disabled','search committed');
  const baseFont=await candidate.evaluate('parseFloat(getComputedStyle(document.querySelector("#text")).fontSize)');
  await candidate.fill('#search','Prerequisiti');assert.equal(await candidate.evaluate('document.querySelectorAll("#index button").length'),10);
  await candidate.click('#index button');await candidate.wait('document.querySelector("#page").value==="41"','reader index navigation');
  await candidate.fill('#zoom','150');await candidate.fill('#page','37');await candidate.click('#save');
  await candidate.wait('document.querySelector("#position").textContent.includes("Pagina 37 / 79 · zoom 150%")','saved reader position and zoom');
  assert.equal(await candidate.evaluate('document.querySelector("#pdf").src.endsWith("#page=37&zoom=150")'),true);
  const scaledFont=await candidate.evaluate('parseFloat(getComputedStyle(document.querySelector("#text")).fontSize)');
  assert.ok(Math.abs(scaledFont/baseFont-1.5)<.01);
  await candidate.checkLayout('Reader');await candidate.screenshot('reader-360');
  await candidate.evaluate('document.querySelector("#pdf").scrollIntoView()');await candidate.screenshot('reader-embedded-360');
  optionalCapabilities.nativePdf=await observeNativePdf(candidate);
  await candidate.reload();await candidate.click('#start');
  await candidate.wait('document.querySelector("#position").textContent.includes("Pagina 37 / 79 · zoom 150%")','reader bookmark restored');
  await candidate.click('#next');await candidate.wait('document.querySelector("#page").value==="38"','reader next page');
  await candidate.click('#prev');await candidate.wait('document.querySelector("#page").value==="37"','reader previous page');
  await candidate.click('#original');await candidate.wait('document.querySelector("#status").textContent.includes("non autorizzato")','original dossier authorization denied');
  assert.equal(await candidate.evaluate('document.querySelector("#reader").hidden'),true);
  passed('reader loads PDF bytes, searches 79-page index, changes zoom/page and resumes bookmark; original remains protected',{pages:79,searchMatches:10,viewport:360,nativePdfViewer:'Device-dependent; verified PDF delivery and reader controls, not native viewer search'});

  const rolePages=[['viewer','/admin','#loginForm','#dashboard','#logout'],['reviewer','/admin/candidature','#reviewLogin','#queue','#logout'],['case_auditor','/admin/fascicoli','#form','#archive','#lock']];
  for(const [role,path,form,panel,logout] of rolePages){
    const admin=await createPage(),grant=issueGrant(db.sqlite,role);grants.push(grant);
    await admin.navigate(path);await admin.wait('window.HQSEAdminAuth!==undefined','admin authentication asset');
    await admin.fill('#key',grant.token);await admin.submit(form);
    await admin.wait('document.querySelector('+JSON.stringify(panel)+')?.hidden===false','authenticated '+role+' panel');
    assert.ok(await admin.evaluate('document.querySelector("#key").value===""'),role+' key field must be cleared');
    const cookies=(await admin.command('Network.getCookies',{urls:[server.origin]})).cookies;
    const session=cookies.find(cookie=>cookie.name==='__Host-hqse_admin');assert.ok(session);assert.equal(session.httpOnly,true);assert.equal(session.secure,true);assert.equal(session.sameSite,'Strict');
    assert.equal(await admin.evaluate('document.cookie.includes("hqse_admin")'),false);
    assert.equal(await admin.evaluate('localStorage.length+sessionStorage.length'),0);
    await admin.checkLayout('Admin '+role);await admin.checkAccessibility('Admin '+role);await admin.screenshot('admin-'+role+'-360');
    await admin.reload();await admin.wait('document.querySelector('+JSON.stringify(panel)+')?.hidden===false','resumed '+role+' login');
    if(role==='reviewer'){
      await admin.wait('document.querySelectorAll("#rows article").length===1','candidate CRM row');
      await admin.evaluate('[...document.querySelectorAll("#rows button")].find(button=>button.textContent==="Esaminata").click()');
      await admin.wait('document.querySelector("#rows h3")?.textContent==="Esaminata"','actual review transition');
      assert.equal(db.sqlite.prepare('SELECT revision FROM hqse_lab_candidate_reviews').get().revision,1);
    }
    await admin.click(logout);await admin.wait('document.querySelector('+JSON.stringify(panel)+').hidden===true','locked '+role+' panel');
    await admin.wait('(async()=>{const r=await fetch("/api/admin/auth/status");return r.status===401;})()','revoked '+role+' session');
    const headers={'Cookie':'__Host-hqse_admin='+session.value};
    const replay=await fetch(server.origin+'/api/admin/auth/status',{headers});assert.equal(replay.status,401);
    grant.revoke();await admin.close();
  }
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM hqse_admin_sessions WHERE revoked_at IS NULL').get().n,0);
  passed('three admin browser roles: login, scoped panels, CRM review, secure session resume, logout and replay denial',{roles:3,viewport:360});

  await candidate.navigate('/candidatura-test');await candidate.wait('document.querySelector("#receipt")?.hidden===false','candidate request before withdrawal');
  await candidate.click('#withdraw');await candidate.wait('document.querySelector("#receiptTitle").textContent==="Richiesta di prova ritirata"','confirmed withdrawal');
  assert.equal(db.sqlite.prepare('SELECT status FROM hqse_lab_applications').get().status,'withdrawn_test');
  passed('candidate browser withdrawal is terminal and retains a readable receipt');

  const mobilePaths=['/orientamento','/candidatura','/masterclass','/masterclass/materiali','/masterclass/guida','/laboratorio','/fascicolo-test','/relazione-test','/onboarding-test'];
  const accessibility=[];
  for(const path of mobilePaths){await candidate.navigate(path);await candidate.checkLayout(path);accessibility.push({path,...await candidate.checkAccessibility(path)});}
  const additionalViewports=[];
  for(const width of [320,390,1440]){
    const page=await createPage({width,height:900,mobile:width<600}),routes=[];
    for(const path of ['/',...mobilePaths]){await page.navigate(path);await page.checkLayout(path);if(path==='/')await page.checkAudienceSelector();routes.push({path,...await page.checkAccessibility(path),contrast:await page.checkPrimaryContrast(path)});}
    additionalViewports.push({width,routes});await page.close();
  }
  passed('public and laboratory pages fit four viewports, expose named controls, visible keyboard focus and primary text contrast',{viewports:[320,360,390,1440],routes:mobilePaths.length,accessibility,additionalViewports,audienceSelectors:selectorAudits,scope:'Targeted browser checks; composite contrast unresolved where reported; no general WCAG conformance claim'});

  await candidate.navigate('/');
  await candidate.wait('!!navigator.serviceWorker.controller','installed and controlling service worker');
  const manifest=await candidate.evaluate('(async()=>{const m=await(await fetch("/manifest.json")).json();const icons=[];for(const icon of m.icons){const r=await fetch(icon.src);icons.push({status:r.status,type:r.headers.get("Content-Type")});}return {display:m.display,scope:m.scope,icons};})()');
  assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'/');assert.equal(manifest.icons.length,2);assert.ok(manifest.icons.every(icon=>icon.status===200&&icon.type==='image/png'));
  await candidate.offline(true);
  await candidate.navigate('/orientamento');
  await candidate.wait('document.querySelector("h1")?.textContent==="Connessione non disponibile"','offline public fallback');
  assert.equal(await candidate.evaluate('(async()=>{try{await fetch("/api/admin/summary");return false;}catch{return true;}})()'),true);
  assert.deepEqual(await candidate.evaluate('caches.keys()'),[]);await candidate.checkLayout('Offline page');await candidate.screenshot('offline-360');
  await candidate.offline(false);
  await candidate.navigate('/');await candidate.wait('!!document.querySelector("#start")','online recovery');
  passed('PWA manifest/icons, real service worker offline fallback, no document cache and online recovery',{installation:'manifest and service worker verified; no claim of Android/iOS device installation'});
  try{
    const {installabilityErrors}=await candidate.command('Page.getInstallabilityErrors');
    optionalCapabilities.installability={status:installabilityErrors.length?'UNVERIFIED':'PASS',errors:installabilityErrors.map(e=>e.errorId)};
  }catch{optionalCapabilities.installability={status:'UNSUPPORTED'}}
  optionalCapabilities.pwaInstallation=await probePwaInstallation(candidate);

  for(const table of ['enrollments','payment_requests','candidate_contacts','email_outbox'])assert.equal(db.sqlite.prepare('SELECT COUNT(*) n FROM '+table).get().n,0,table+' must remain empty');
  assert.equal(db.sqlite.prepare('SELECT active FROM cohorts WHERE id=1').get().active,0);
  assert.deepEqual(server.errors,[]);assert.deepEqual(browserErrors,[]);
  assert.equal(createHash('sha256').update(readFileSync(sourceFile)).digest('hex'),sourceSha,'Worker changed while browser gate was running; rerun against the final candidate');
  const summary={status:'PASS',sourceSha,browser:version.product,tests:results.length,results,optionalCapabilities,commercialEnrollmentEnabled:false,productionConnections:false,temporaryGrantsRevoked:grants.length,recordedAt:new Date().toISOString()};
  if(evidenceDirectory)writeFileSync(join(evidenceDirectory,'browser-evidence.json'),JSON.stringify(summary,null,2)+'\n');
  console.log(JSON.stringify({status:summary.status,browser:summary.browser,tests:summary.tests,sourceSha:summary.sourceSha,temporaryGrantsRevoked:summary.temporaryGrantsRevoked,optionalCapabilities}));
}finally{
  for(const grant of grants){try{grant.revoke();}catch{}}
  if(connection){await connection.send('Browser.close').catch(()=>{});connection.close();}
  browser?.kill('SIGTERM');if(server)await server.close();db?.close();
  rmSync(folder,{recursive:true,force:true});
}
