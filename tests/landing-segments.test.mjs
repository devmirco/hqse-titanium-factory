import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import worker from '../src/worker.mjs';
import {verifyPublicCopy} from '../scripts/verify-public-copy.mjs';

// Approved public audience copy, independent from the page renderer.
const audiences=[
 ['diplomati-tecnici','Diplomati tecnici',"Ingresso con verifica del titolo e dell'esperienza",'Mappa dei requisiti, scelta graduale, nessuna abilitazione automatica'],
 ['neolaureati-e-laureati','Neolaureati e laureati','Collegare studio e attività applicative','Casi guidati, verifica delle competenze e dei requisiti'],
 ['dipendenti-e-stagionali','Dipendenti e lavoratori stagionali','Compatibilità con orari e vincoli di ruolo','Stima ore/settimana, pianificazione realistica, niente promessa di secondo reddito'],
 ['consulenti-e-professionisti','Consulenti e liberi professionisti','Confini degli incarichi, aggiornamento, strumenti','Perimetro servizio, responsabilità, eventuali accordi separati'],
 ['operatori-hse','Operatori HSE','Integrare competenze e capire requisiti distinti','Mappa di competenze, ruoli e percorsi'],
 ['formatori','Formatori','Progettare lezioni e verifiche','Esercitazioni, didattica, requisiti del formatore'],
 ['imprenditori','Imprenditori','Comprendere i bisogni aziendali','Quadro delle responsabilità e domande da porre ai professionisti'],
 ['persone-in-transizione','Persone in transizione','Ridurre incertezza prima di investire','Orientamento senza obbligo di candidatura, alternative e tempi']
];
const origin='https://hqse.example.invalid';
const noDatabase={get DB(){throw Error('Informational pages must not access private storage');}};
const get=path=>worker.fetch(new Request(origin+path),noDatabase);
const selector=/<details class="card" id="punti-di-partenza">[\s\S]*?<\/details>/;
const bodies=[];

test('default landing preserves its previous content and adds one compact audience selector',async()=>{
 const r=await get('/'),body=await r.text();assert.equal(r.status,200);assert.equal(r.headers.get('Set-Cookie'),null);
 assert.match(body,selector);assert.doesNotMatch(body,/<details[^>]*id="punti-di-partenza"[^>]*\bopen\b/);
 const links=[...body.matchAll(/href="(\/per\/[^" ]+)"/g)].map(m=>m[1]);
 assert.deepEqual(links,audiences.map(a=>'/per/'+a[0]));
 // The default copy and existing CTA/client remain byte-identical after removing the selector and the new master link.
 assert.equal(createHash('sha256').update(body.replace(selector,'').replace(/<p id="master-link"><a class="linkbutton" href="\/master">Master HQSE · Programma, rate e contatto diretto<\/a><\/p>/,'')).digest('hex'),'8a8c5848c6752f6be9f3b6eb0227eaa25d6ce0851aa01ee4410bd1df7c86f3de');
 assert.equal(await(await get('/?utm_source=linkedin&utm_campaign=freedom300')).text(),body);
});

test('all eight audience variants present the approved copy and the same guarded orientation flow',async t=>{
 for(const [slug,label,need,approach] of audiences)await t.test(slug,async()=>{
  const response=await get('/per/'+slug),body=await response.text();bodies.push(body);
  assert.equal(response.status,200);assert.equal(response.headers.get('Set-Cookie'),null);
  assert.equal(response.headers.get('Cache-Control'),'no-store');verifyPublicCopy(body,slug);
  assert.ok(body.includes('<title>HQSE FREEDOM 300 | '+label+'</title>'));
  assert.ok(body.includes('<h1>'+label+'</h1><p>'+need+'</p><p class="muted">'+approach+'</p>'));
  assert.equal((body.match(/<h1>/g)||[]).length,1);
  assert.ok(body.includes('href="/per/'+slug+'" aria-current="page"'));
  for(const id of ['start','app','status'])assert.equal((body.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
  assert.equal((body.match(/src="\/app\.js"/g)||[]).length,1);
  for(const invariant of ['300 ore','7 percorsi','30 posti','Capienza prevista, iscrizioni chiuse','Nessuna iscrizione, firma o riscossione','Non inserire dati personali reali','href="/orientamento"','Consulta il programma','Inizia o riprendi il percorso'])assert.ok(body.includes(invariant),slug+': '+invariant);
  assert.doesNotMatch(body,/<form\b|<input[^>]+type="(?:email|password|tel)"/i);
  const tagged=await get('/per/'+slug+'?utm_source=linkedin&utm_medium=organic&utm_campaign=freedom300&utm_content=post_01&utm_term=orientamento');
  assert.equal(tagged.status,200);assert.equal(await tagged.text(),body,'UTM values must not alter or enter page content');
 });
 assert.equal(new Set(bodies.map(b=>createHash('sha256').update(b).digest('hex'))).size,8);
 const shared=bodies.map(b=>b.replace(selector,'').replace(/<title>[^<]*<\/title>/,'<title>shared</title>').replace(/<h1>[\s\S]*?<\/h1><p>[\s\S]*?<\/p><p class="muted">[\s\S]*?<\/p>/,'<h1>shared audience content</h1>'));
 assert.equal(new Set(shared).size,1,'Variants may differ only in approved audience copy and selector state');
});

test('every variant retains access to the same frozen programme, price and conditions',async()=>{
 const catalogue=await(await get('/orientamento')).text();
 for(const copy of ['€4.997 complessivi','€497 iniziali + €4.500 in 1–24 rate successive','7 percorsi · 300 ore nominali','Sette bonus previsti','12 ore in 3 mesi','36 mesi','50/50 solo su incarichi congiuntamente accettati','con accordo separato'])assert.ok(catalogue.includes(copy),copy);
 const pricing=await(await get('/api/turbo/pricing?n=24')).json();
 assert.equal(pricing.totalCents,499700);assert.equal(pricing.initialCents,49700);assert.equal(pricing.balanceCents,450000);assert.equal(pricing.installments,24);assert.equal(pricing.commercialEnrollmentEnabled,false);
 for(const [slug] of audiences){const page=await(await get('/per/'+slug)).text();assert.ok(page.includes('href="/orientamento"'));assert.ok(page.includes('href="/candidatura"'));}
 const entry=await(await get('/candidatura')).text();assert.match(entry,/non ancora aperte/);assert.doesNotMatch(entry,/<form\b/);
});

test('audience routes reject unknown slugs, injected paths and unauthorized methods without private access',async()=>{
 for(const path of ['/per','/per/','/per/unknown','/per/__proto__','/per/constructor','/per/FORMATORI','/per/formatori/','/per/formatori/admin','/per/%3Cscript%3E','/per/formatori%2Fadmin','/per/%00']){
  const r=await get(path);assert.equal(r.status,404,path);assert.doesNotMatch(await r.text(),/<script>|__proto__|constructor/);
 }
 for(const method of ['POST','PUT','DELETE','HEAD']){
  const r=await worker.fetch(new Request(origin+'/per/formatori',{method}),noDatabase);assert.equal(r.status,405);assert.equal(r.headers.get('Allow'),'GET');
 }
});

test('audience query guards preserve harmless campaign tags and never reflect supplied values',async()=>{
 const base='/per/formatori';
 for(const query of ['?token=fixture','?email=person%40example.invalid','?segment=administrator','?utm_source=a&utm_source=b','?utm_content=%3Cscript%3E','?utm_source=javascript%3Aalert(1)','?utm_campaign=%0D%0Ainjected']){
  const r=await get(base+query);assert.equal(r.status,400);assert.equal((await r.json()).error,'Parametri non consentiti');
 }
 const long=await get(base+'?utm_content='+'x'.repeat(2100));assert.equal(long.status,414);
 const unicode=await get(base+'?utm_term=orientamento%20e%20attivit%C3%A0');assert.equal(unicode.status,200);assert.equal(await unicode.text(),await(await get(base)).text());
});
test('quick page opens without writing or showing unapproved intake, uses the institutional email and ignores campaign input',async()=>{
 const home=await(await get('/')).text();assert.ok(home.includes('href="/master"'));
 const page=await get('/master?utm_content=never-reflect-this');const s=await page.text();
 assert.equal(page.status,200);assert.equal(page.headers.get('set-cookie'),null);
 assert.doesNotMatch(s,/never-reflect-this/);assert.match(s,/<div id="intake" class="intake" hidden>/);assert.doesNotMatch(s.replace(/<div id="intake"[\s\S]*?<\/form>/,''),/<form|<input/);assert.match(s,/mailto:provider@example.invalid/);
 assert.equal((s.match(/data-label=/g)||[]).length,24);assert.equal((s.match(/data-message=/g)||[]).length,5);
 assert.equal((await worker.fetch(new Request('https://example.invalid/master',{method:'POST'}),{})).status,405);
 const js=await(await get('/master.js')).text();assert.doesNotMatch(js,/fetch\(|localStorage|sendBeacon/);
 assert.match(await(await get('/admin')).text(),/Da ricontattare/);
});
