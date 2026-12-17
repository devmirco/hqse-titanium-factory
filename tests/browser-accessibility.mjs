import {createRequire} from 'node:module';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createTestDatabase,serveWorker} from './helpers/sqlite-d1.mjs';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const db=createTestDatabase(),server=await serveWorker(db.env);
const source=await readFile(new URL('../src/worker.mjs',import.meta.url));
const sourceSha=createHash('sha256').update(source).digest('hex');
const browser=await chromium.launch({...(process.env.HQSE_CHROMIUM_PATH?{executablePath:process.env.HQSE_CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const findings=[];
const axe=await readFile(process.env.HQSE_AXE_PATH||require.resolve('axe-core/axe.min.js'),'utf8');
try{
for(const width of [320,360,375,390,412,430,768,1024,1280,1440,1920]){
 const context=await browser.newContext({viewport:{width,height:900},locale:'it-IT',serviceWorkers:'block'}),page=await context.newPage();
 page.setDefaultTimeout(10000);page.setDefaultNavigationTimeout(10000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const path of ['/','/master','/gestione','/orientamento','/candidatura','/candidatura-test','/laboratorio','/piano-rateale','/fascicolo-test','/relazione-test','/prenotazione-test','/onboarding-test','/lettore-dossier','/masterclass','/masterclass/materiali','/masterclass/guida','/admin','/admin/candidature','/admin/fascicoli','/per/diplomati-tecnici','/per/neolaureati-e-laureati','/per/dipendenti-e-stagionali','/per/consulenti-e-professionisti','/per/operatori-hse','/per/formatori','/per/imprenditori','/per/persone-in-transizione']){
  const response=await page.goto(server.origin+path,{waitUntil:'domcontentloaded'});
  await page.evaluate(axe);
  const accessibility=await page.evaluate(async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));});
  findings.push({path,width,status:response.status(),...await page.evaluate(()=>({title:document.title,overflow:document.documentElement.scrollWidth>innerWidth+1,missingMain:!document.querySelector('main'),h1:document.querySelectorAll('h1').length,unlabelled:[...document.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>e.id)})),accessibility,errors:errors.splice(0)});
 }
 await context.close();
}
const issues=findings.filter(x=>x.status!==200||x.overflow||x.missingMain||x.h1!==1||x.unlabelled.length||x.errors.length||x.accessibility.length);
assert.deepEqual(issues,[]);
assert.equal(createHash('sha256').update(await readFile(new URL('../src/worker.mjs',import.meta.url))).digest('hex'),sourceSha,'Source changed during audit');
console.log(JSON.stringify({browser:browser.version(),sourceSha,checks:findings.length,viewports:[320,360,375,390,412,430,768,1024,1280,1440,1920],axeVersion:'4.10.3',automatedAccessibilityViolations:0,scope:'Automated WCAG2A/AA/2.1AA checks plus responsive structural checks; no full accessibility certification'}));
}finally{await browser.close();await server.close();db.close();}
