
const Q=[["emotion_before","Quale sensazione descrive meglio la tua situazione professionale attuale?",["Soddisfazione","Desiderio di crescita","Incertezza sul futuro","Necessità di cambiamento","Preferisco non rispondere"]],["emotion_after","Come vorresti sentirti professionalmente tra tre anni?",["Autonomo","Competente","Realizzato","Più stabile","Altro"]],["thought_before","Qual è il principale ostacolo che oggi limita la tua crescita?",["Competenze insufficienti","Tempo disponibile","Mancanza di orientamento","Risorse economiche","Nessun ostacolo particolare","Preferisco non rispondere"]],["goal","Quale risultato renderebbe davvero utile un nuovo percorso professionale?",["Carriera dipendente","Seconda professione","Consulenza","Docenza","Specializzazione"]],["words_before","Quale frase descrive meglio il tuo momento professionale?",["Voglio ampliare le mie competenze","Non so da dove iniziare","Cerco nuove opportunità","Voglio valorizzare la mia esperienza","Sono soddisfatto del mio percorso"]],["words_after","Come vorresti poterti presentare professionalmente?",["Consulente","Formatore","Specialista HQSE","Responsabile aziendale","Professionista multidisciplinare"]],["resources","Quale supporto ti sarebbe più utile oggi?",["Orientamento","Mentoring","Confronto con professionisti","Strumenti operativi","Studio autonomo"]],["people_after","Con chi vorresti collaborare professionalmente?",["Imprese","Enti formativi","Studi professionali","Professionisti indipendenti","La mia azienda"]],["hours","Quanto tempo puoi concretamente dedicare alla formazione ogni settimana?",["Meno di 5 ore","5–10 ore","10–15 ore","15–20 ore","Oltre 20 ore"]],["action_after","Quale traguardo concreto vorresti raggiungere nei prossimi 12 mesi?",["Completare un percorso formativo","Ampliare i servizi professionali","Prepararmi alla docenza","Avviare una seconda attività","Valutare le opportunità"]]];
const H={"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY"};
const json=(x,s=200,h={})=>new Response(JSON.stringify(x),{status:s,headers:{...H,"Content-Type":"application/json",...h}});
const cookie=r=>{const values=(r.headers.get("Cookie")||"").split(";").map(x=>x.trim()).filter(x=>x.startsWith("hqse="));return values.length===1&&/^hqse=[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(values[0])?values[0].slice(5):undefined;};
const html=(x)=>new Response(typeof x==="string"&&!x.includes("<title>HQSE FREEDOM 300 | Orientamento<")&&!x.includes("--rain:")&&x.includes("</style>")?x.replace("</style>","body{border-top:5px solid;border-image:linear-gradient(95deg,#ff426e,#ff9027,#ffe34a,#3aeda4,#24caff,#8364ff,#f250da) 1}h1:after{content:\x27\x27;display:block;width:88px;height:5px;background:linear-gradient(95deg,#ff426e,#ff9027,#ffe34a,#3aeda4,#24caff,#8364ff,#f250da);margin-top:12px}/*--rain:*/</style>"):x,{headers:{...H,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; connect-src 'self'; frame-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'","X-Robots-Tag":"noindex, nofollow"}});
const page=`<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE FREEDOM 300 | Recruit staging</title><link rel="manifest" href="/manifest.json"><style>*{box-sizing:border-box}body{margin:0;background:#f5f7fc;color:#12213a;font:17px/1.6 system-ui,sans-serif}main{max-width:780px;margin:auto;padding:28px 20px}header{font-weight:900;letter-spacing:2px;color:#5143bd}.rain{height:7px;background:linear-gradient(90deg,#e82c62,#ff772b,#ecc431,#1cae86,#00a6cf,#5852de,#b73eda);border-radius:8px}article{background:white;border:1px solid #e4e7ef;border-radius:26px;padding:clamp(20px,5vw,48px);margin:24px 0;box-shadow:0 12px 50px #4940ba12}h1{font-size:clamp(32px,6vw,58px);line-height:1.04;letter-spacing:-.04em}h2{font-size:29px;line-height:1.2}.accent{color:#5143bd}.pill{display:inline-block;background:#eeedff;color:#4940a9;border-radius:20px;padding:4px 12px;font-size:13px;font-weight:700}button{font:inherit;font-weight:750;border:0;border-radius:13px;padding:14px 18px;cursor:pointer;background:#5143bd;color:white;margin:5px 0}button.option{display:block;width:100%;text-align:left;background:#f1f3f9;color:#12213a;border:1px solid #dfe4ed}button.option.selected{background:#e8e4ff;border:2px solid #5143bd}button:disabled{opacity:.5;cursor:default}button:focus-visible,a:focus-visible{outline:3px solid #de6d28;outline-offset:3px}.small{font-size:14px;color:#4e5870}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.stats div{padding:10px;background:#f2f5fc;border-radius:12px}.stats b{display:block;font-size:28px;color:#5143bd}progress{width:100%;accent-color:#5143bd}a{color:#5143bd}footer{font-size:13px;color:#4e5870}#status{min-height:26px}.nav{display:flex;gap:12px;flex-wrap:wrap}</style><main><header>HQSE · FREEDOM 300</header><div class="rain"></div><article id="app"><p class="pill">AMBIENTE DI COLLAUDO · NON RACCOGLIE DATI IDENTIFICATIVI</p><h1>Non cercare soltanto lavoro.<br><span class="accent">Costruisci la tua professione.</span></h1><p>Scopri quali competenze HQSE potrebbero ampliare le tue opportunità professionali, anche accanto al lavoro attuale.</p><div class="stats"><div><b>300h</b>Formazione prevista</div><div><b>7</b>Percorsi</div><div><b>3</b>Mesi mentoring</div></div><p><strong>Proposta economica: €4.997.</strong> €587 iniziali + 9 rate da €490. Collaborazione 50/50 sugli incarichi comuni da concordare. Nessuna iscrizione o pagamento in questo ambiente.</p><p class="small">Test con risposte professionali sintetiche. Non inserire dati personali. Le risposte selezionate sono conservate in una sessione tecnica di prova sul database europeo. Puoi cancellarla in ogni momento.</p><button id="start">Inizia la scoperta professionale</button></article><p id="status" role="status" aria-live="polite"></p><footer><button id="erase">Cancella sessione di prova</button><p>HQSE FREEDOM 300 · 81+ · SICURISSIMO · SAFE · Staging. Condizioni formative e requisiti da verificare.</p></footer></main><script src="/app.js" defer></script></html>`;
const client=`const Q=${JSON.stringify(Q)};let state={},pos=0;const app=document.querySelector("#app"),status=document.querySelector("#status");function el(t,s){let x=document.createElement(t);x.textContent=s;return x}async function api(path,body){let r=await fetch(path,{method:body===undefined?"GET":"POST",headers:body===undefined?{}:{"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body)});if(!r.ok)throw Error("Operazione non riuscita ("+r.status+")");return r.json()}function btn(s,f){let b=el("button",s);b.onclick=f;return b}function draw(){app.replaceChildren();if(pos>=Q.length){app.append(el("h2","Il tuo progetto professionale"),el("p","Le tue risposte sono state salvate. Questo riepilogo orientativo non certifica l'idoneità professionale."));for(const q of Q)if(state.answers[q[0]])app.append(el("strong",q[1]),el("p",state.answers[q[0]]));app.append(el("h2","HQSE FREEDOM 300 · €4.997"),el("p","€587 + 9 rate da €490. Tre mesi di mentoring e accordo separato 50/50 sugli incarichi comuni. I PDF non sono ancora pubblicati in questo ambiente."),btn("Modifica risposte",()=>{pos=0;draw()}),btn("Completa candidatura sintetica",async()=>{try{let r=await api("/api/complete",{});app.replaceChildren(el("h2","Test di candidatura completato"),el("p","Riferimento: "+r.reference),el("p","Nessuna iscrizione e nessuna email inviata."));status.textContent="Candidatura di prova salvata."}catch(e){status.textContent=e.message}}));return}let q=Q[pos],p=el("progress","");p.max=Q.length;p.value=Object.keys(state.answers).length;app.append(el("p","PASSO "+(pos+1)+" / "+Q.length),p,el("h2",q[1]));for(let a of q[2]){let b=btn(a,async()=>{let buttons=app.querySelectorAll("button");buttons.forEach(x=>x.disabled=true);status.textContent="Salvataggio in corso…";try{state=await api("/api/answer",{key:q[0],value:a});status.textContent="Risposta salvata.";pos++;draw()}catch(e){status.textContent=e.message;buttons.forEach(x=>x.disabled=false)}});b.className="option"+(state.answers[q[0]]===a?" selected":"");app.append(b)}if(pos)app.append(btn("Indietro",()=>{pos--;draw()}));}async function start(){try{state=await api("/api/start",{});pos=Q.findIndex(q=>!state.answers[q[0]]);if(pos===-1)pos=Q.length;draw()}catch(e){status.textContent=e.message}}document.querySelector("#start").onclick=start;document.querySelector("#erase").onclick=async()=>{try{await api("/api/delete",{});location.reload()}catch(e){status.textContent=e.message}};if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});`;
const oldWorker = {async fetch(r,e){try{let u=new URL(r.url),p=u.pathname,db=e.DB,id=cookie(r);if(r.method==="GET"&&p==="/")return html(page);if(r.method==="GET"&&p==="/app.js")return new Response(client,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});if(r.method==="GET"&&p==="/manifest.json")return json({name:"HQSE FREEDOM 300",short_name:"HQSE",start_url:"/",display:"standalone",background_color:"#f5f7fc",theme_color:"#5143bd",icons:[{src:"/icon.svg",sizes:"any",type:"image/svg+xml",purpose:"any"}]});if(r.method==="GET"&&p==="/icon.svg")return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="38" fill="#5143bd"/><text x="96" y="106" font-size="46" font-family="sans-serif" font-weight="bold" fill="white" text-anchor="middle">HQSE</text><path d="M25 133H167" stroke="#f8c936" stroke-width="9"/></svg>',{headers:{"Content-Type":"image/svg+xml"}});if(r.method==="GET"&&p==="/sw.js")return new Response("self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));self.addEventListener('fetch',()=>{});",{headers:{...H,"Content-Type":"application/javascript"}});if(r.method==="GET"&&p==="/health"){let x=await db.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();return json({status:"ok",environment:"staging",database:!!x,capacity:x.capacity,enrollmentEnabled:!!x.active,version:"0.1.0"})}if(r.method!=="POST")return json({error:"Not found"},404);if(r.headers.get("Origin")!==u.origin)return json({error:"Origin rejected"},403);if(!(r.headers.get("Content-Type")||"").startsWith("application/json"))return json({error:"JSON required"},415);let raw=await r.text();if(raw.length>2048)return json({error:"Too large"},413);let b=JSON.parse(raw);let s=id?await db.prepare("SELECT * FROM sessions WHERE id=? AND test=1 AND updated >= datetime('now','-7 days')").bind(id).first():null;if(p==="/api/start"){if(!s){id=crypto.randomUUID();await db.prepare("INSERT INTO sessions(id,source,test) VALUES(?,'staging',1)").bind(id).run();await db.prepare("INSERT INTO events(session_id,kind) VALUES(?,'discovery_started')").bind(id).run();s={answers:"{}",stage:"discovery"}}return json({answers:JSON.parse(s.answers),stage:s.stage},200,{"Set-Cookie":"hqse="+id+"; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=604800"})}if(!s)return json({error:"Session required"},401);if(p==="/api/answer"){let q=Q.find(x=>x[0]===b.key);if(!q||!q[2].includes(b.value))return json({error:"Invalid answer"},400);await db.batch([db.prepare("UPDATE sessions SET answers=json_set(answers,?,?),updated=CURRENT_TIMESTAMP WHERE id=?").bind("$."+q[0],b.value,id),db.prepare("INSERT INTO events(session_id,kind) VALUES(?,'question_answered')").bind(id)]);let a=await db.prepare("SELECT answers,stage FROM sessions WHERE id=?").bind(id).first();return json({answers:JSON.parse(a.answers),stage:a.stage})}if(p==="/api/complete"){let a=JSON.parse(s.answers);if(!Q.every(q=>q[2].includes(a[q[0]])))return json({error:"Questionnaire incomplete"},409);await db.batch([db.prepare("INSERT OR IGNORE INTO applications(session_id,status) VALUES(?,'test')").bind(id),db.prepare("UPDATE sessions SET stage='completed',updated=CURRENT_TIMESTAMP WHERE id=?").bind(id),db.prepare("INSERT INTO events(session_id,kind) VALUES(?,'application_submitted')").bind(id)]);return json({reference:id.slice(0,8),status:"test"})}if(p==="/api/delete"){await db.batch([db.prepare("DELETE FROM applications WHERE session_id=? AND status='test'").bind(id),db.prepare("DELETE FROM events WHERE session_id=?").bind(id),db.prepare("DELETE FROM sessions WHERE id=? AND test=1").bind(id)]);return json({deleted:true},200,{"Set-Cookie":"hqse=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0"})}return json({error:"Not found"},404)}catch(err){return json({error:"Request failed"},500)}}};

const newPage=page.replace("script-src 'self'", "script-src 'self'").replace('<p><strong>Proposta economica:', '<details><summary>Condizioni economiche consultabili</summary><p><strong>Proposta economica:').replace('Nessuna iscrizione o pagamento in questo ambiente.</p>','Nessuna iscrizione o pagamento in questo ambiente.</p></details>');
const newClient='const Q='+JSON.stringify(Q)+';'+ "\nlet state={},pos=0,docReady=false,objectUrl=null;\nconst app=document.querySelector(\"#app\"),status=document.querySelector(\"#status\");\nfunction el(t,s){let x=document.createElement(t);if(s!==undefined)x.textContent=s;return x}\nasync function api(path,body){let r=await fetch(path,{method:body===undefined?\"GET\":\"POST\",headers:body===undefined?{}:{\"Content-Type\":\"application/json\"},body:body===undefined?undefined:JSON.stringify(body),cache:\"no-store\"});let j=await r.json();if(!r.ok)throw Error(j.error||\"Operazione non riuscita\");return j}\nfunction btn(s,f){let b=el(\"button\",s);b.onclick=f;return b}\nfunction note(s){status.textContent=s}\nfunction link(s,url){let a=el(\"a\",s);a.href=url;a.target=\"_blank\";a.rel=\"noopener noreferrer\";return a}\nfunction clear(){app.replaceChildren()}\nfunction pill(s){let p=el(\"p\",s);p.className=\"pill\";return p}\nasync function draw(){clear();if(pos>=Q.length){await dossier();return}let q=Q[pos],p=el(\"progress\");p.max=Q.length;p.value=Object.keys(state.answers).length;app.append(pill(\"IL TUO PERCORSO\"),el(\"p\",\"PASSO \"+(pos+1)+\" / \"+Q.length),p,el(\"h2\",q[1]));for(let a of q[2]){let b=btn(a,async()=>{let buttons=app.querySelectorAll(\"button\");buttons.forEach(x=>x.disabled=true);note(\"Salvataggio in corso…\");try{state=await api(\"/api/answer\",{key:q[0],value:a});note(\"Risposta salvata.\");pos++;await draw()}catch(e){note(e.message);buttons.forEach(x=>x.disabled=false)}});b.className=\"option\"+(state.answers[q[0]]===a?\" selected\":\"\");app.append(b)}if(pos)app.append(btn(\"Indietro\",()=>{pos--;draw()}));}\nasync function dossier(){clear();docReady=false;app.append(pill(\"IL DOSSIER\"),el(\"h2\",\"Il futuro professionale che puoi costruire\"),el(\"p\",\"Hai completato la scoperta iniziale. Ora esplora il dossier HQSE FREEDOM 300: sette percorsi, opportunità, esempi e una roadmap per il tuo progetto professionale.\"));let goal=el(\"p\",\"La tua direzione: \"+state.answers.goal+\" · \"+state.answers.interest);goal.className=\"small\";app.append(goal);try{const ds=await api(\"/api/document-status\");if(!ds.dossier){app.append(el(\"p\",\"Il dossier originale è in fase di caricamento protetto. L’offerta rimane bloccata fino alla disponibilità del documento.\"),btn(\"Riprova\",dossier),btn(\"Rivedi le risposte\",()=>{pos=0;draw()}));return}const r=await fetch(\"/api/document/dossier\",{cache:\"no-store\"});if(!r.ok)throw Error(\"Il documento non è ancora accessibile.\");if(objectUrl)URL.revokeObjectURL(objectUrl);objectUrl=URL.createObjectURL(await r.blob());let reader=el(\"iframe\");reader.title=\"Lettore PDF del dossier HQSE\";reader.src=objectUrl;reader.style.cssText=\"width:100%;height:72vh;border:1px solid #dfe4ed;border-radius:12px;background:#f5f7fc\";app.append(reader,el(\"p\",\"Se il lettore del dispositivo non visualizza tutte le pagine, apri il PDF a schermo intero.\"),link(\"Apri il dossier originale a schermo intero\", \"/api/document/dossier\"));docReady=true;let bottom=el(\"div\");bottom.style.marginTop=\"24px\";bottom.append(el(\"h3\",\"Hai terminato la consultazione?\"),el(\"p\",\"Quando hai finito di sfogliare il dossier, continua per scoprire la proposta collegata al tuo profilo.\"),btn(\"Ho consultato il dossier · continua\",privacy));app.append(bottom,btn(\"Rivedi le risposte\",()=>{pos=0;draw()}));note(\"Dossier originale disponibile.\")}catch(e){note(e.message);app.append(btn(\"Riprova\",dossier))}}\nfunction privacy(){if(!docReady)return;clear();app.append(pill(\"STEP 03 · PRIVACY\"),el(\"h2\",\"Il tuo prossimo passo, in piena libertà\"),el(\"p\",\"In questo ambiente di collaudo vengono conservate esclusivamente le risposte sintetiche e gli eventi tecnici della sessione nel database europeo. Non inserire dati personali. Nessuna iscrizione, pagamento o autorizzazione marketing viene attivata.\"),el(\"p\",\"Puoi cancellare la sessione tramite il pulsante nel footer. L’informativa completa per candidature reali sarà disponibile prima della produzione.\"));let lab=el(\"label\"),ck=el(\"input\");ck.type=\"checkbox\";ck.style.marginRight=\"10px\";lab.append(ck,document.createTextNode(\"Dichiaro di aver consultato il dossier e preso visione delle informazioni sul trattamento della sessione di prova.\"));app.append(lab,el(\"p\",\"La conferma non costituisce acquisto né consenso a comunicazioni promozionali.\"));let b=btn(\"Scopri la proposta per te\",async()=>{b.disabled=true;try{let data=await api(\"/api/review\",{ack:true,reviewed:true});await offer(data)}catch(e){note(e.message);b.disabled=false}});b.disabled=true;ck.onchange=()=>b.disabled=!ck.checked;app.append(b,btn(\"Torna al dossier\",dossier))}\nasync function offer(data){clear();app.append(pill(\"STEP 04 · LA PROPOSTA PER TE\"),el(\"h2\",\"HQSE FREEDOM 300 · \"+data.title),el(\"p\",data.intro),el(\"h3\",\"Il tuo risultato desiderato\"),el(\"p\",data.result),el(\"h3\",\"Il percorso che risponde alle tue esigenze\"),el(\"p\",data.solution),el(\"h3\",\"Organizzazione e supporto\"),el(\"p\",data.support),el(\"h3\",\"I tuoi strumenti prioritari\"));for(let item of data.bonuses){app.append(el(\"strong\",item[0]),el(\"p\",item[1]))}app.append(el(\"h3\",\"Stack del valore\"));for(let item of data.stack){app.append(el(\"p\",item[0]+\" · \"+item[1]))}app.append(el(\"strong\",\"Prestazioni previste da confermare\"),el(\"p\",\"Valori comparativi e servizi proposti, da validare; non un prezzo storico.\"));let price=el(\"div\");price.className=\"stats\";for(let x of [[\"€4.997\",\"Investimento proposto\"],[\"€587\",\"Quota iniziale\"],[\"9 × €490\",\"Rate successive\"]]){let d=el(\"div\");d.append(el(\"b\",x[0]),el(\"span\",x[1]));price.append(d)}app.append(price,el(\"p\",data.risk),el(\"p\",\"Mentoring trimestrale: 12 ore proposte. L’accordo 50/50 riguarda solo incarichi comuni concordati e compensi effettivamente incassati, secondo condizioni scritte separate.\"),el(\"p\",data.capacity));if(data.offerReady){app.append(link(\"Apri e scarica il PDF proposta originale\",\"/api/document/offer\"));let frame=el(\"iframe\");frame.title=\"proposta originale\";frame.src=\"/api/document/offer\";frame.style.cssText=\"width:100%;height:64vh;border:1px solid #dfe4ed;border-radius:12px\";app.append(frame)}else app.append(el(\"p\",\"Il PDF ufficiale dell’offerta deve ancora essere caricato; la candidatura finale resta sospesa.\"));let b=btn(\"Richiedi verifica della candidatura di prova\",async()=>{b.disabled=true;try{let r=await api(\"/api/complete\",{});clear();app.append(pill(\"STEP 05 · CONFERMA\"),el(\"h2\",\"Hai completato il percorso di scoperta\"),el(\"p\",\"Riferimento candidatura sintetica: \"+r.reference),el(\"p\",\"Obiettivo: \"+state.answers.goal+\" · Interesse: \"+state.answers.interest),el(\"p\",\"Non hai acquistato nulla. Nessuna email è stata inviata in questo ambiente di collaudo.\"),link(\"Dossier originale\",\"/api/document/dossier\"),el(\"p\"),link(\"Offerta originale\",\"/api/document/offer\"));note(\"Candidatura di prova salvata.\")}catch(e){note(e.message);b.disabled=false}});b.disabled=!data.offerReady;app.append(b,btn(\"Torna al dossier\",dossier))}\nasync function start(){try{state=await api(\"/api/start\",{});pos=Q.findIndex(q=>!state.answers[q[0]]);if(pos===-1)pos=Q.length;await draw()}catch(e){note(e.message)}}\ndocument.querySelector(\"#start\").onclick=start;document.querySelector(\"#erase\").onclick=async()=>{try{await api(\"/api/delete\",{});location.reload()}catch(e){note(e.message)}};if(\"serviceWorker\"in navigator)navigator.serviceWorker.register(\"/sw.js\").catch(()=>{});\n";
const adminClient="\nconst form=document.querySelector(\"form\"),out=document.querySelector(\"#result\");\nform.onsubmit=async ev=>{ev.preventDefault();const token=document.querySelector(\"#token\").value;const files=[...document.querySelector(\"#files\").files];const button=document.querySelector(\"button\");button.disabled=true;out.textContent=\"Verifica e caricamento in corso…\";try{for(const file of files){let hash=[...new Uint8Array(await crypto.subtle.digest(\"SHA-256\",await file.arrayBuffer()))].map(x=>x.toString(16).padStart(2,\"0\")).join(\"\");let kind=hash===\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\"?\"dossier\":hash===\"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\"?\"offer\":null;if(!kind)throw Error(\"File non canonico: \"+file.name);let r=await fetch(\"/api/document-upload/\"+kind,{method:\"POST\",headers:{\"Authorization\":\"Bearer \"+token,\"Content-Type\":\"application/pdf\"},body:file});let j=await r.json();if(!r.ok)throw Error(j.error);out.textContent=kind+\" caricato · SHA-256 verificato.\"}out.textContent=\"Caricamento completato. Verifica ora il percorso candidato.\"}catch(e){out.textContent=e.message}finally{button.disabled=false;document.querySelector(\"#token\").value=\"\"}};\n";

const EXPECTED={dossier:{sha:"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",size:4095299,name:"HQSE_TEST_DOSSIER.pdf"},offer:{sha:"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",size:3711822,name:"HQSE_TEST_OFFER.pdf"}};
const completeQ=a=>Q.every(q=>q[2].includes(a[q[0]]));
async function getSession(r,db){let id=cookie(r);return id?await db.prepare("SELECT * FROM sessions WHERE id=? AND test=1 AND updated >= datetime('now','-7 days')").bind(id).first():null}
async function reviewed(db,id){return await db.prepare("SELECT dossier_served,privacy_ack FROM document_review WHERE session_id=?").bind(id).first()}
async function documentStatus(db){let r=await db.prepare("SELECT d.kind,d.sha,d.size,i.sha AS verified_sha,i.size AS verified_size,i.parts AS verified_parts FROM documents d LEFT JOIN hqse_dossier_integrity i ON i.kind=d.kind").all();let out={dossier:false,offer:false};for(let row of r.results)if(row.kind==="dossier"&&row.sha===EXPECTED.dossier.sha&&row.size===EXPECTED.dossier.size&&row.verified_sha===row.sha&&row.verified_size===row.size&&row.verified_parts===Math.ceil(row.size/262144))out.dossier=true;return out}
function offerFor(a,available,capacity){
const goals={"Seconda professione":["Una seconda professione da costruire","Sviluppare gradualmente servizi complementari compatibili con il lavoro attuale e i requisiti professionali."],"Carriera dipendente":["Competenze per crescere in azienda","Integrare competenze tecniche e organizzative utili in ruoli aziendali di prevenzione e gestione."],"Consulenza":["Una direzione verso la consulenza","Progettare servizi delimitati, preventivi, processi e relazioni professionali nel rispetto dei requisiti."],"Docenza":["La tua direzione formativa","Valutare i requisiti dei formatori e progettare lezioni, quiz ed esercitazioni."],"Specializzazione":["La tua specializzazione professionale","Consolidare le competenze e individuare gli incarichi coerenti con il tuo profilo."]};
const bonuses=P2_DATA.bonuses.map(x=>[x.name,x.description]);
const questions={"Docenza":"docenza","Consulenza":"consulenza","Seconda professione":"seconda","Carriera dipendente":"azienda","Specializzazione":"requisiti"};
const obstacles={"Tempo disponibile":"Confronta le ore disponibili con le date delle lezioni prima di scegliere.","Risorse economiche":"Confronta il saldo e la rata finale con il tuo budget.","Competenze insufficienti":"Confronta i tuoi titoli con i prerequisiti dei singoli moduli.","Mancanza di orientamento":"Confronta i sette percorsi e indica quali attività vorresti svolgere."};
let order=a.goal==="Docenza"||a.interest==="SSL"||a.interest==="HACCP"?[3,0,4,5,6,1,2]:a.goal==="Consulenza"||a.goal==="Seconda professione"?[1,2,0,6,4,5,3]:[0,4,5,6,3,1,2];
let g=goals[a.goal]||goals.Specializzazione;
return {title:g[0],intro:"Dal tuo profilo dichiarato ("+a.words_before+", "+a.words_after+") nasce questa proposta orientativa. Le condizioni sono comuni a tutti i candidati.",result:g[1],faqTopic:questions[a.goal]||"requisiti",nextStep:obstacles[a.thought_before]||"Verifica i requisiti prima di scegliere.",solution:"Sette percorsi con verifica individuale.",support:"Disponibilità dichiarata: "+a.hours+". Supporto di interesse: "+a.resources+". Calendario, erogazione e compatibilità vanno confermati.",bonuses:order.map(i=>bonuses[i]),stack:P2_DATA.stack.map(x=>[x.name,x.detail]),risk:"Prima di qualsiasi pagamento: verifica scritta dei requisiti, calendario, inclusioni, recuperi, rimedi per mancata erogazione e recesso. Nessuna garanzia di incarichi, reddito o abilitazione automatica.",capacity:capacity.active?"Capacità della prima edizione: "+capacity.capacity+"; posti non occupati da iscrizioni confermate: "+Math.max(0,capacity.capacity-capacity.confirmed)+".":"Prima edizione: massimo previsto "+capacity.capacity+" partecipanti. Iscrizioni non ancora aperte; nessuna scadenza commerciale attiva.",offerReady:available.offer};
}
async function hashHex(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes))).map(x=>x.toString(16).padStart(2,"0")).join("")}
const uploaderPage='<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE · Caricamento documenti canonici</title><style>body{font:17px/1.6 system-ui;max-width:680px;margin:40px auto;padding:20px;color:#192342}input,button{display:block;width:100%;margin:12px 0;padding:12px;box-sizing:border-box;font:inherit}button{background:#5143bd;color:white;border:0;border-radius:12px}label{font-weight:bold}</style><h1>HQSE · Installazione documenti</h1><p>Carica i due PDF originali. Il server accetta solo i file corrispondenti alle impronte SHA-256 canoniche. Non vengono modificate le autorizzazioni Drive. Non inserire altri file.</p><form><label for="token">Codice installazione</label><input id="token" type="password" required autocomplete="off"><label for="files">Seleziona dossier e offerta</label><input id="files" type="file" accept="application/pdf,.pdf" multiple required><button>Verifica e carica</button></form><p id="result" role="status"></p><a href="/">Torna alla candidatura</a><script src="/setup.js" defer></script></html>';
const v4Worker = {async fetch(r,e){try{let u=new URL(r.url),p=u.pathname,db=e.DB;
if(r.method==="GET"&&p==="/")return html(newPage);
if(r.method==="GET"&&p==="/app.js")return new Response(newClient,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
if(r.method==="GET"&&p==="/setup-documents")return html(uploaderPage);
if(r.method==="GET"&&p==="/setup.js")return new Response(adminClient,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
if(r.method==="GET"&&p==="/health"){let c=await db.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();return json({status:"ok",environment:"staging",database:!!c,capacity:c.capacity,enrollmentEnabled:!!c.active,documents:await documentStatus(db),version:"0.2.0"})}
if(p.startsWith("/api/document-upload/")&&r.method==="POST"){let kind=p.split("/").pop(),ex=EXPECTED[kind];if(r.headers.get("Origin")!==u.origin)return json({error:"Origin rejected"},403);if(!e.DOCUMENT_SETUP_TOKEN||r.headers.get("Authorization")!=="Bearer "+e.DOCUMENT_SETUP_TOKEN)return json({error:"Codice installazione non valido"},403);if(!ex)return json({error:"Documento non previsto"},404);let installed=await documentStatus(db);if(installed[kind])return json({error:"Documento già installato; caricamento chiuso"},409);if(!(r.headers.get("Content-Type")||"").startsWith("application/pdf"))return json({error:"PDF richiesto"},415);let claimed=Number(r.headers.get("Content-Length")||0);if(claimed&&claimed!==ex.size)return json({error:"Dimensione non canonica"},400);let reader=r.body?.getReader();if(!reader)return json({error:"PDF mancante"},400);let bytes=new Uint8Array(ex.size),offset=0;while(true){let q=await reader.read();if(q.done)break;if(offset+q.value.byteLength>ex.size){await reader.cancel();return json({error:"Dimensione non canonica"},413)}bytes.set(q.value,offset);offset+=q.value.byteLength}if(offset!==ex.size||await hashHex(bytes)!==ex.sha)return json({error:"SHA-256 o dimensione non corrispondente all’originale"},400);let statements=[db.prepare("INSERT INTO documents(kind,sha,size) VALUES(?,?,?)").bind(kind,ex.sha,ex.size)];for(let i=0,n=0;i<bytes.length;i+=262144,n++){let chunk=bytes.slice(i,i+262144);statements.push(db.prepare("INSERT INTO document_chunks(kind,part,bytes) VALUES(?,?,?)").bind(kind,n,chunk.buffer))}await db.batch(statements);return json({ok:true,kind,sha:ex.sha,size:ex.size})}
if(p==="/api/document-status"&&r.method==="GET"){let s=await getSession(r,db);if(!s||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);return json(await documentStatus(db))}
if(p.startsWith("/api/document/")&&r.method==="GET"){let kind=p.split("/").pop(),ex=EXPECTED[kind];if(!ex)return json({error:"Documento non trovato"},404);let s=await getSession(r,db);if(!s||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);if(kind==="offer"){let rev=await reviewed(db,s.id);if(!rev?.dossier_served||!rev?.privacy_ack)return json({error:"Completa la consultazione e la presa visione"},403)}let installed=await documentStatus(db);if(!installed[kind])return json({error:"Documento in attesa di installazione"},503);let result=await db.prepare("SELECT bytes FROM document_chunks WHERE kind=? ORDER BY part").bind(kind).all();let bytes=new Uint8Array(ex.size),off=0;for(let row of result.results){let part=new Uint8Array(row.bytes);if(off+part.length>bytes.length)return json({error:"Integrità documento"},500);bytes.set(part,off);off+=part.length}if(off!==ex.size||await hashHex(bytes)!==ex.sha)return json({error:"Integrità documento"},500);if(kind==="dossier")await db.prepare("INSERT INTO document_review(session_id,dossier_served) VALUES(?,1) ON CONFLICT(session_id) DO UPDATE SET dossier_served=1").bind(s.id).run();await db.prepare("INSERT INTO events(session_id,kind) VALUES(?,?)").bind(s.id,kind+"_opened").run();return new Response(bytes,{headers:{...H,"X-Frame-Options":"SAMEORIGIN","Content-Type":"application/pdf","Content-Disposition":'inline; filename="'+ex.name+'"',"Content-Length":String(ex.size)}})}
if(p==="/api/review"&&r.method==="POST"){if(r.headers.get("Origin")!==u.origin)return json({error:"Origin rejected"},403);let s=await getSession(r,db);if(!s||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);let body=await r.text();if(body.length>512)return json({error:"Richiesta troppo grande"},413);let b=JSON.parse(body),rev=await reviewed(db,s.id);if(!rev?.dossier_served||b.ack!==true||b.reviewed!==true)return json({error:"Consultazione e presa visione richieste"},409);await db.batch([db.prepare("UPDATE document_review SET privacy_ack=CURRENT_TIMESTAMP,privacy_version='staging-v1' WHERE session_id=?").bind(s.id),db.prepare("UPDATE sessions SET stage='offer',updated=CURRENT_TIMESTAMP WHERE id=?").bind(s.id),db.prepare("INSERT INTO events(session_id,kind) VALUES(?,'offer_viewed')").bind(s.id)]);let cap=await db.prepare("SELECT capacity,active,(SELECT COUNT(*) FROM enrollments) confirmed FROM cohorts WHERE id=1").first();return json(offerFor(JSON.parse(s.answers),await documentStatus(db),cap))}
if(p==="/api/complete"&&r.method==="POST"){let s=await getSession(r,db);if(!s)return json({error:"Session required"},401);let rev=await reviewed(db,s.id),d=await documentStatus(db);if(!rev?.privacy_ack||!rev?.dossier_served||!d.offer)return json({error:"Completa dossier, privacy e offerta"},409)}
return oldWorker.fetch(r,e);
}catch(err){return json({error:"Operazione non riuscita"},500)}}};


const v5client = 'const Q='+JSON.stringify(Q)+';'+
'const institution='+JSON.stringify({name:"HQSE Test Provider",representative:"HQSE Test Representative",email:"provider@example.invalid",address:"Provider address pending configuration",vat:"00000000000",accreditation:"TEST/00"})+';'+
newClient.slice(newClient.indexOf("let state=")).replace('await dossier();return','await contactStep();return').replace('if(data.offerReady){app.append(link("Apri e scarica il PDF proposta originale","/api/document/offer"));','if(false){app.append(link("Apri e scarica il PDF proposta originale","/api/document/offer"));').replace('else app.append(el("p","Il PDF ufficiale dell’offerta deve ancora essere caricato; la candidatura finale resta sospesa."));','else { app.append(el("h3","Garanzia PATTO FREEDOM"),el("p","Verifica preventiva dei requisiti, recupero delle sessioni di mentoring non erogate per cause imputabili all’organizzatore e rimedi di legge in caso di mancata erogazione. Condizioni da validare.")); return planStep(); }').replace('["€587","Quota iniziale"],["9 × €490","Rate successive"]','["€497","Quota iniziale"],["1–24 mesi","Rate successive"]')+
'\n'+
contactStepSource();
function contactStepSource(){return [
'async function contactStep(){clear();app.append(pill("STEP 02 · IDENTIFICAZIONE"),el("h2","Il tuo dossier professionale"),el("p","In questa versione di collaudo non inserire dati personali reali. Il dossier si apre dopo il completamento delle risposte."),btn("Apri il dossier",dossier),btn("Rivedi le risposte",()=>{pos=0;draw()}));}',
'function planStep(){app.append(el("h3","Scegli il tuo ritmo"));let r=el("input");r.type="range";r.min=1;r.max=24;r.step=1;r.value=24;r.style.width="100%";r.setAttribute("aria-label","Numero di rate mensili");let output=el("p");const calc=()=>{let n=Number(r.value),m=Math.floor(450000/n),last=450000-m*(n-1);output.textContent=n+" mesi · "+(m/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"})+" al mese · ultima rata "+(last/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});};r.oninput=calc;calc();app.append(r,output,el("p","€497 di iscrizione + €4.500 di saldo. Totale €4.997. Condizioni fiscali e dilazione soggette a verifica."),btn("Genera bozza contrattuale di prova",async()=>{try{let x=await api("/api/contract-preview",{installments:Number(r.value)});clear();app.append(pill("STEP 05 · CONTRACT ENGINE"),el("h2","La tua bozza individuale"),el("p","Documento dimostrativo non sottoscrivibile. Nessun pagamento richiesto."));let pre=el("div",x.contract);pre.style.whiteSpace="pre-wrap";app.append(pre,el("p","Impronta SHA-256: "+x.sha),btn("Torna al dossier",dossier));note("Bozza registrata nel database.")}catch(e){note(e.message)}}));}'
].join("\n")}
const v5Page=newPage.replaceAll("€587 iniziali + 9 rate da €490","€497 iniziali + saldo in 1–24 mesi").replaceAll("€587","€497").replaceAll("9 rate da €490","saldo in 1–24 mesi").replace("HQSE · FREEDOM 300</header>","HQSE · FREEDOM 300 · ELITE 30</header>");
const contractVersion="HQSE-ELITE30-V5-DRAFT";
function draftContract(n){let m=Math.floor(450000/n),last=450000-m*(n-1);let fmt=c=>(c/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});return [
"BOZZA NON SOTTOSCRIVIBILE — "+contractVersion,
"MASTER HQSE — TOP SAFETY & QUALITY LEAD MANAGER · ELITE 30",
"Erogatore: HQSE Test Provider, rappresentato dal presidente HQSE Test Representative, Provider address pending configuration, P.IVA 00000000000. Email: provider@example.invalid. Accreditamento dichiarato TEST/00, da verificare. Nessuna PEC indicata.",
"Partecipante: dati anagrafici da acquisire esclusivamente nell’ambiente autorizzato.",
"Oggetto: 300 ore formative nominali, sette percorsi, laboratori, bonus e mentoring trimestrale, subordinatamente ai requisiti, calendario e allegati definitivi. Nessun titolo o reddito garantito.",
"Corrispettivo complessivo: €4.997. Quota iniziale: €497. Saldo €4.500. Piano selezionato: "+n+" rate successive, rata ordinaria "+fmt(m)+", ultima rata "+fmt(last)+". Scadenza il giorno 5 di ogni mese; decorrenza da definire prima della sottoscrizione.",
"Regime fiscale dichiarato: esenzione IVA ex art. 10, c. 1, n. 20, DPR 633/1972, soggetta a verifica delle prestazioni e dei requisiti. Dilazione soggetta a verifica della normativa applicabile.",
"Pagamento: bonifico istantaneo iniziale e bonifici mensili; coordinate disponibili solo dopo apertura autorizzata. La ricevuta non prova l'accredito.",
"Insoluti: sollecito scritto e termine di regolarizzazione; eventuale sospensione proporzionata ai sensi dell'art. 1460 c.c.; riattivazione dopo regolarizzazione.",
"Recesso del consumatore: 14 giorni dalla conclusione del contratto a distanza ai sensi degli artt. 52 ss. D.Lgs. 206/2005, salve le condizioni ed eccezioni di legge. Nessuna trattenuta automatica durante il recesso legale.",
"Recesso anticipato successivo: rendiconto delle prestazioni e trattenuta amministrativa massima di €497 solo ove legittima, proporzionata e non duplicata. Non si applica per inadempimento dell’erogatore né limita i rimedi inderogabili.",
"PATTO FREEDOM: verifica requisiti, recupero del mentoring non erogato per cause imputabili all’organizzatore, rimedi e rimborsi dovuti. Eventuali incarichi comuni 50/50 disciplinati separatamente.",
"Privacy: trattamento contrattuale separato dal marketing; informativa completa da approvare prima della raccolta di dati reali.",
"Legge italiana. Foro di Rovigo per rapporti non consumeristici ove validamente pattuito, salvo foro inderogabile del consumatore.",
"Firma del presidente: HQSE Test Representative — firma digitale NON APPOSTA. Firma del partecipante: NON APPOSTA.",
"Il presente documento è una bozza tecnica, non un contratto concluso. Non autorizza pagamenti."
].join("\n\n")}
const v5Worker = {async fetch(r,e){try{let u=new URL(r.url),p=u.pathname,db=e.DB;if(r.method==="GET"&&p==="/")return html(v5Page);if(r.method==="GET"&&p==="/app.js")return new Response(v5client,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});if(r.method==="GET"&&p==="/health"){let c=await db.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();return json({status:"ok",environment:"staging",database:!!c,capacity:c.capacity,enrollmentEnabled:!!c.active,documents:await documentStatus(db),version:"0.5.0",maxInstallments:24,deposit:497,contract:"draft-only"})}
if(p==="/api/contract-preview"&&r.method==="POST"){if(r.headers.get("Origin")!==u.origin)return json({error:"Origin rejected"},403);let s=await getSession(r,db);if(!s||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);let rev=await reviewed(db,s.id);if(!rev?.privacy_ack||!rev?.dossier_served)return json({error:"Consulta il dossier e conferma la presa visione"},403);let raw=await r.text();if(raw.length>256)return json({error:"Richiesta non valida"},400);let b=JSON.parse(raw),n=b.installments;if(!Number.isInteger(n)||n<1||n>24)return json({error:"Scegli da 1 a 24 mesi"},400);let contract=draftContract(n),sha=await hashHex(new TextEncoder().encode(contract));let m=Math.floor(450000/n),last=450000-m*(n-1);await db.prepare("INSERT INTO contract_drafts(session_id,version,personal_data,schedule,content_hash,status) VALUES(?,?,?,?,?,'draft') ON CONFLICT(session_id) DO UPDATE SET version=excluded.version,schedule=excluded.schedule,content_hash=excluded.content_hash WHERE status='draft'").bind(s.id,contractVersion,"{}",JSON.stringify({installments:n,deposit:49700,total:499700,ordinary:m,last,dueDay:5}),sha).run();return json({contract,sha})}
if(p==="/api/complete"&&r.method==="POST")return json({error:"Iscrizioni non ancora aperte"},409);
return v4Worker.fetch(r,e)}catch(err){return json({error:"Operazione non riuscita"},500)}}};


const STEPS=["Scegli il target","Generi traffico","Crei il magnete","Catturi i dettagli","Educhi i potenziali","Aiuti gli interessati","Presenti l'offerta","Chiudi la vendita","Superi le aspettative","Stupisci il cliente","Offri di più","Attivi il passaparola"];
const v8Page=v5Page.replace('<button id="start">','<h2>La tua visione professionale</h2><p>Dieci domande, cinque dimensioni: emozioni, pensieri, parole, persone e azioni. Esplora il tuo presente e il futuro che desideri costruire.</p><details><summary>Come funziona il percorso</summary><ol>'+STEPS.map(s=>'<li>'+s.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</li>').join('')+'</ol></details><button id="start">');
function profile8(a){return {result:a.goal,emotion:a.emotion_after,starting:a.words_before,obstacle:a.thought_before,plan:"Verifica dei requisiti, formazione, esercitazioni e sviluppo professionale",resources:a.resources+" · "+a.hours+" alla settimana · "+a.people_after,action:a.action_after}}
const v8client=v5client.replace('Object.keys(state.answers).length','Q.filter(q=>q[2].includes(state.answers[q[0]])).length').replace('!state.answers[q[0]]','!q[2].includes(state.answers[q[0]])').replace('state.answers.goal+" · "+state.answers.interest','state.answers.goal+" · "+state.answers.words_after').replace('app.append(goal);try{','app.append(goal,el("h3","La tua visione professionale"));for(const [k,v] of [["Risultato desiderato",state.answers.goal],["Emozioni collegate",state.answers.emotion_after],["Punto di partenza",state.answers.words_before],["Piano strategico","Verifica requisiti, formazione e applicazione"],["Persone e risorse",state.answers.resources+" · "+state.answers.hours+" alla settimana"],["Azioni necessarie",state.answers.action_after]])app.append(el("strong",k),el("p",v));try{').replace('In questa versione di collaudo non inserire dati personali reali. Il dossier si apre dopo il completamento delle risposte.','Hai completato le dieci domande. In collaudo non inserire dati personali reali. Il dossier si apre dopo il completamento delle risposte.');
const v8Worker = {async fetch(r,e){const u=new URL(r.url);if(r.method==="GET"&&u.pathname==="/")return html(v8Page);if(r.method==="GET"&&u.pathname==="/app.js")return new Response(v8client,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});if(r.method==="GET"&&u.pathname==="/health"){let c=await e.DB.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();return json({status:"ok",environment:"staging",database:!!c,capacity:c.capacity,enrollmentEnabled:!!c.active,documents:await documentStatus(e.DB),version:"0.8.0",questions:Q.length,commercialSteps:STEPS.length,maxInstallments:24,deposit:497})}if(r.method==="GET"&&u.pathname==="/api/profile"){let s=await getSession(r,e.DB);if(!s||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);return json(profile8(JSON.parse(s.answers)))}return v5Worker.fetch(r,e)}};

const labPage="<!doctype html><html lang=\"it\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>HQSE V9 | Laboratorio</title><style>body{font:17px/1.6 system-ui;max-width:760px;margin:auto;padding:24px;color:#18233b}h1{color:#6534af}button,input{font:inherit;margin:8px 0;padding:12px}button{background:#6534af;color:white;border:0;border-radius:8px;cursor:pointer}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f5f5fb;padding:16px}label{display:block}.rain{height:7px;background:linear-gradient(90deg,red,orange,gold,green,cyan,blue,purple)}</style><div class=\"rain\"></div><h1>HQSE · Contract Lab V9</h1><p>Collaudo isolato, nessun dato personale reale, nessun obbligo e nessun pagamento. Identità sintetica: Candidato Test.</p><label>Durata<input id=\"rate\" type=\"range\" min=\"1\" max=\"24\" value=\"24\"></label><p id=\"price\"></p><button id=\"generate\">Genera contratto di prova</button><pre id=\"doc\"></pre><label><input id=\"ack\" type=\"checkbox\"> Accetto esclusivamente la simulazione di sottoscrizione.</label><label><input id=\"specific\" type=\"checkbox\"> Ho esaminato separatamente sospensione, recesso e foro nella bozza.</label><button id=\"accept\" disabled>Registra accettazione di prova</button><button id=\"download\" disabled>Scarica evidenza</button><p id=\"status\" role=\"status\"></p><a href=\"/\">Torna alla app</a><script src=\"/lab.js\" defer></script></html>";
const labJS="(function labClient(){const $=id=>document.getElementById(id);let draft=null,evidence=null;function calc(){let n=+$(\"rate\").value,m=Math.floor(450000/n);$(\"price\").textContent=n+\" mesi: €\"+(m/100).toFixed(2)+\"; ultima rata €\"+((450000-m*(n-1))/100).toFixed(2)+\"; iscrizione €497; totale €4997\";}async function post(p,b){let r=await fetch(p,{method:\"POST\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify(b)}),j=await r.json();if(!r.ok)throw Error(j.error);return j}async function run(f){try{await f()}catch(e){$(\"status\").textContent=e.message}}$(\"rate\").oninput=()=>{draft=null;$(\"accept\").disabled=true;$(\"doc\").textContent=\"\";calc()};calc();$(\"generate\").onclick=()=>run(async()=>{await post(\"/api/start\",{});draft=await post(\"/api/lab/draft\",{n:+$(\"rate\").value});$(\"doc\").textContent=draft.text+\"\\nSHA-256: \"+draft.sha;$(\"ack\").checked=false;$(\"specific\").checked=false;$(\"accept\").disabled=false;$(\"download\").disabled=true});$(\"accept\").onclick=()=>run(async()=>{if(!$(\"ack\").checked||!$(\"specific\").checked)throw Error(\"Conferma entrambe le dichiarazioni di prova\");evidence=await post(\"/api/lab/accept\",{sha:draft.sha,ack:true,specific:true});$(\"status\").textContent=\"Accettazione TEST registrata: \"+evidence.timestamp;$(\"accept\").disabled=true;$(\"download\").disabled=false});$(\"download\").onclick=()=>{let a=document.createElement(\"a\"),u=URL.createObjectURL(new Blob([JSON.stringify(evidence,null,2)],{type:\"application/json\"}));a.href=u;a.download=\"HQSE-test-evidence.json\";a.click();URL.revokeObjectURL(u)}})();";

const v9Page=v8Page.replace('</main>','<section><h2>Orientamento HQSE</h2><details><summary>Quali qualifiche ottengo?</summary><p>Ogni percorso richiede verifica dei requisiti, frequenza ed eventuali esami.</p></details><details><summary>Quanto costa?</summary><p>€4997 complessivi, €497 iniziali e saldo in 1–24 mesi. Nessun pagamento in collaudo.</p></details><details><summary>Quale garanzia?</summary><p>PATTO FREEDOM: verifica requisiti, recupero mentoring non erogato per cause imputabili all’erogatore e rimedi di legge.</p></details><p><a href="mailto:provider@example.invalid">Contatta l’erogatore</a></p><p><a href="/laboratorio">Laboratorio contrattuale V9 (solo dati sintetici)</a></p></section></main>');
const hqseV9FactoryBase = {async fetch(r,e){let u=new URL(r.url),p=u.pathname,db=e.DB;try{if(r.method==="GET"&&p==="/")return html(v9Page);if(r.method==="GET"&&p==="/laboratorio")return html(labPage);if(r.method==="GET"&&p==="/lab.js")return new Response(labJS,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});if(r.method==="GET"&&p==="/health"){let c=await db.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();return json({status:"ok",version:"0.9.0",environment:"staging",capacity:c.capacity,enrollmentEnabled:false,documents:await documentStatus(db),questions:Q.length,commercialSteps:STEPS.length,maxInstallments:24,contractLab:true})}if(p.startsWith("/api/lab/")){if(r.method!=="POST"||r.headers.get("Origin")!==u.origin)return json({error:"Not allowed"},403);let s=await getSession(r,db);if(!s)return json({error:"Session required"},401);let raw=await r.text();if(raw.length>512)return json({error:"Too large"},413);let b=JSON.parse(raw);if(p==="/api/lab/draft"){if(!Number.isInteger(b.n)||b.n<1||b.n>24)return json({error:"Rate non valide"},400);let text=draftContract(b.n)+"\n\nIdentità sintetica: Candidato Test. Nessuna sottoscrizione reale.",sha=await hashHex(new TextEncoder().encode(text));await db.prepare("INSERT INTO lab_contracts(session_id,sha,body,installments) VALUES(?,?,?,?) ON CONFLICT(session_id,sha) DO NOTHING").bind(s.id,sha,text,b.n).run();return json({text,sha})}if(p==="/api/lab/accept"){if(b.ack!==true||b.specific!==true||typeof b.sha!=="string")return json({error:"Accettazione non valida"},400);let d=await db.prepare("SELECT * FROM lab_contracts WHERE session_id=? AND sha=?").bind(s.id,b.sha).first();if(!d)return json({error:"Bozza non trovata"},404);await db.prepare("INSERT OR IGNORE INTO lab_acceptances(session_id,sha,accepted_at,identity,kind) VALUES(?,?,?,'Candidato Test','TEST_ONLY')").bind(s.id,b.sha,new Date().toISOString()).run();let a=await db.prepare("SELECT accepted_at FROM lab_acceptances WHERE session_id=? AND sha=?").bind(s.id,b.sha).first();return json({test:true,identity:"Candidato Test",identityVerified:false,sha:b.sha,timestamp:a.accepted_at,contract:d.body,ack:true,specific:true})}return json({error:"Not found"},404)}return v8Worker.fetch(r,e)}catch(err){return json({error:"Operazione non riuscita"},500)}}};

const HQSE_FACTORY_SQL="INSERT OR IGNORE INTO hqse_factory_cron(scheduled_ms,cron,source,task_total,verified,blocked,failed,pending,claimed,missing_evidence,invalid_deps,stale_lock,capacity,enrollments,cohort_active,pending_email)\nSELECT ?,?,?,\n(SELECT COUNT(*) FROM hqse_swarm_tasks),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='verified'),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='blocked'),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='failed'),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='pending'),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='claimed'),\n(SELECT COUNT(*) FROM hqse_swarm_tasks WHERE status='verified' AND (evidence IS NULL OR trim(evidence)='')),\n(SELECT COUNT(*) FROM hqse_swarm_tasks t WHERE NOT json_valid(t.deps) OR EXISTS(SELECT 1 FROM json_each(CASE WHEN json_valid(t.deps) THEN t.deps ELSE '[]' END) j WHERE j.type!='integer' OR NOT EXISTS(SELECT 1 FROM hqse_swarm_tasks d WHERE d.id=j.value))),\n(SELECT COUNT(*) FROM hqse_swarm_mutex WHERE holder IS NOT NULL AND acquired < datetime('now','-90 minutes')),\nCOALESCE((SELECT capacity FROM cohorts WHERE id=1),0),\n(SELECT COUNT(*) FROM enrollments),\nCOALESCE((SELECT active FROM cohorts WHERE id=1),0),\n(SELECT COUNT(*) FROM email_outbox WHERE status='pending')";
async function hqseFactoryScheduled(controller,env){const allowed=["*/15 * * * *","5 2 * * *"];if(!allowed.includes(controller.cron))throw Error("Unexpected cron");await env.DB.prepare(HQSE_FACTORY_SQL).bind(controller.scheduledTime,controller.cron,"cron").run()}
async function hqseFactoryFetch(request,env,ctx){const u=new URL(request.url);if(request.method==="GET"&&u.pathname==="/factory-health"){try{let [tasks,cron,cohort]=await Promise.all([env.DB.prepare("SELECT status,COUNT(*) AS n FROM hqse_swarm_tasks GROUP BY status").all(),env.DB.prepare("SELECT scheduled_ms,cron,created,missing_evidence,invalid_deps,stale_lock FROM hqse_factory_cron WHERE source='cron' ORDER BY scheduled_ms DESC LIMIT 1").first(),env.DB.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first()]);return json({factory:"HQSE-TITANIUM",environment:"staging",tasks:tasks.results,cronLast:cron||null,capacity:cohort?.capacity||0,commercialEnrollmentEnabled:false})}catch(err){return json({error:"Factory status unavailable"},503)}}return hqseV9FactoryBase.fetch(request,env,ctx)}
const TURBO_PAGE="<!doctype html><html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#ffffff\"><title>HQSE FREEDOM 300 | Orientamento</title><link rel=\"manifest\" href=\"/manifest.json\"><style>\n*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}header{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:20px 0}.brand{font-weight:900;letter-spacing:1px;color:#422693}.eyebrow{font-size:13px;font-weight:800;letter-spacing:1.6px;color:#6650a8}.card{background:white;border:1px solid #e0e3ef;border-radius:22px;padding:clamp(16px,4vw,32px);margin:18px 0;box-shadow:0 12px 35px #2927560b}h1{font-size:clamp(32px,6.6vw,57px);line-height:1.08;letter-spacing:-.04em;margin:12px 0 18px}h2{font-size:clamp(24px,4.2vw,34px);line-height:1.2;margin:8px 0 14px}h3{margin:20px 0 8px}p{margin:10px 0}.muted{color:#4b5a72}.notice{background:#fff8e6;border:1px solid #e7d6a1;border-radius:12px;padding:14px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}.tile{border:1px solid #e0e3ef;border-radius:14px;padding:12px}.tile strong{display:block;color:#422693;font-size:21px}button,.linkbutton{font:inherit;font-weight:700;min-height:48px;border:1px solid #5b3bb0;border-radius:12px;padding:12px 16px;cursor:pointer;background:#5934ac;color:white;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;max-width:100%;margin:5px 5px 5px 0}button.alt,.linkbutton.alt{background:white;color:#422693}button.option{display:block;width:100%;text-align:left;background:white;color:#14243a;justify-content:flex-start;border:1px solid #d5d8e6;margin:9px 0}button.selected{background:#f1ebff;border:2px solid #5934ac}button:disabled{opacity:.55;cursor:wait}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #087ab9;outline-offset:3px}progress{width:100%;height:13px;accent-color:#5934ac}input[type=range]{width:100%;accent-color:#5934ac;min-height:45px}input[type=checkbox]{width:20px;height:20px;vertical-align:middle}iframe{width:100%;height:min(75vh,760px);min-height:420px;border:1px solid #e0e3ef;border-radius:12px}a{color:#4931a4}small{font-size:14px}footer{margin-top:30px;font-size:14px;color:#4b5a72}@media(max-width:520px){header{align-items:flex-start;flex-direction:column}.card{border-radius:16px}button:not(.option),.linkbutton{width:100%;margin-right:0}iframe{min-height:360px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}\n</style></head><body><main><div class=\"rain\"></div><header><span class=\"brand\">HQSE · FREEDOM 300</span><span class=\"eyebrow\">ELITE 30</span></header><section class=\"card\"><span class=\"eyebrow\">Costruisci la tua professione</span><h1>Non cercare soltanto lavoro.<br>Costruisci la tua professione.</h1><p>Un percorso orientativo nella sicurezza, qualità e ambiente: competenze, strumenti operativi e sviluppo professionale, nel rispetto dei requisiti previsti per ogni ruolo.</p><div class=\"grid\"><div class=\"tile\"><strong>300 ore</strong>Monte ore nominale</div><div class=\"tile\"><strong>7 percorsi</strong>Formazione e requisiti</div><div class=\"tile\"><strong>30 posti</strong>Capienza prevista, iscrizioni chiuse</div></div><p class=\"notice\"><strong>Ambiente di collaudo.</strong> Non inserire dati personali reali. Nessuna iscrizione, firma o riscossione. Le condizioni e i titoli sono soggetti alle verifiche previste.</p><button id=\"start\">Inizia o riprendi il percorso</button></section><section id=\"app\" class=\"card\" aria-live=\"polite\"><p>Dieci domande professionali, poi il tuo profilo di orientamento.</p><details><summary>Privacy in collaudo</summary><p>Le risposte sono associate a una sessione di test con cookie tecnico. Non sono richiesti nome, email o informazioni sanitarie. Puoi cancellare la sessione con il pulsante nel percorso. La versione commerciale richiede una propria informativa approvata.</p></details></section><p id=\"status\" role=\"status\" aria-live=\"polite\"></p><footer><div class=\"rain\"></div><p>HQSE FREEDOM 300 · Collaudo tecnico. <a href=\"/laboratorio\">Laboratorio contrattuale sintetico</a> · <a href=\"/factory-health\">Stato Factory</a></p></footer></main><script src=\"/app.js\" defer></script></body></html>";
const TURBO_JS='const Q='+JSON.stringify(Q)+';\n('+ "function turboClient(){\n const app=document.getElementById(\"app\"), status=document.getElementById(\"status\"), start=document.getElementById(\"start\");\n let answers={},pos=0,busy=false,pdfUrl=null;\n const el=(tag,text,cls)=>{let a=document.createElement(tag);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a};\n const button=(text,fn,cls)=>{let a=el(\"button\",text,cls);a.type=\"button\";a.onclick=fn;return a};\n const link=(text,path)=>{let a=el(\"a\",text,\"linkbutton alt\");a.href=path;a.target=\"_blank\";a.rel=\"noopener noreferrer\";return a};\n const note=t=>status.textContent=t;\n const valid=q=>q[2].includes(answers[q[0]]);\n const fmt=c=>(c/100).toLocaleString(\"it-IT\",{style:\"currency\",currency:\"EUR\"});\n const clear=()=>{if(pdfUrl){URL.revokeObjectURL(pdfUrl);pdfUrl=null}app.replaceChildren()};\n async function api(path,body){let r=await fetch(path,{method:body===undefined?\"GET\":\"POST\",headers:body===undefined?{}:{\"Content-Type\":\"application/json\"},body:body===undefined?undefined:JSON.stringify(body),cache:\"no-store\"});let j=await r.json();if(!r.ok)throw Error(j.error||\"Operazione non riuscita\");return j}\n async function launch(){if(busy)return;busy=true;start.disabled=true;note(\"\");try{let s=await api(\"/api/start\",{});answers=s.answers||{};pos=Q.findIndex(q=>!valid(q));if(pos===-1)await result();else draw();app.scrollIntoView({block:\"start\"});}catch(e){note(e.message)}finally{busy=false;start.disabled=false}}\n function resetButton(){return button(\"Cancella la sessione di test\",async()=>{if(busy||!confirm(\"Cancellare le risposte e la sessione di collaudo?\"))return;busy=true;try{await api(\"/api/delete\",{});answers={};pos=0;clear();app.append(el(\"p\",\"Sessione cancellata.\"),button(\"Inizia di nuovo\",launch));note(\"\")}catch(e){note(e.message)}finally{busy=false}},\"alt\")}\n function draw(){clear();let q=Q[pos];if(!q){void result().catch(e=>note(e.message));return}const progress=el(\"progress\");progress.max=Q.length;progress.value=Q.filter(valid).length;progress.setAttribute(\"aria-label\",\"Risposte completate\");app.append(el(\"p\",\"IL TUO PERCORSO · \"+(pos+1)+\"/\"+Q.length,\"eyebrow\"),progress,el(\"h2\",q[1]));for(const choice of q[2]){let b=button(choice,async()=>{if(busy)return;busy=true;const bs=[...app.querySelectorAll(\"button\")];bs.forEach(x=>x.disabled=true);try{const s=await api(\"/api/answer\",{key:q[0],value:choice});answers=s.answers||{};note(\"\");if(pos<Q.length-1){pos++;draw()}else{let missing=Q.findIndex(z=>!valid(z));if(missing>=0){pos=missing;draw()}else await result()}}catch(e){note(e.message);bs.forEach(x=>x.disabled=false)}finally{busy=false}},\"option\"+(answers[q[0]]===choice?\" selected\":\"\"));b.setAttribute(\"aria-pressed\",String(answers[q[0]]===choice));app.append(b)}if(pos>0)app.append(button(\"Indietro\",()=>{if(!busy){pos--;draw()}},\"alt\"));app.append(resetButton())}\n const names={result:\"Risultato desiderato\",emotion:\"Emozioni collegate\",starting:\"Punto di partenza\",plan:\"Piano strategico\",resources:\"Persone e risorse\",action:\"Azioni necessarie\"};\n function exportProfile(p){const content=\"HQSE FREEDOM 300 — Profilo orientativo\\n\\n\"+Object.entries(names).map(([k,label])=>label+\": \"+(p[k]||\"\")+(k===\"starting\"?\"\\nOstacolo dichiarato: \"+(p.obstacle||\"\"):\"\")).join(\"\\n\\n\")+\"\\n\\nDocumento orientativo di collaudo, non certificazione professionale.\";const a=el(\"a\");const url=URL.createObjectURL(new Blob([content],{type:\"text/plain;charset=utf-8\"}));a.href=url;a.download=\"HQSE-profilo-orientativo.txt\";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}\n async function result(){const p=await api(\"/api/profile\");clear();app.append(el(\"p\",\"IL TUO ORIENTAMENTO\",\"eyebrow\"),el(\"h2\",\"La tua visione professionale\"));let grid=el(\"div\",undefined,\"grid\");for(const [k,label] of Object.entries(names)){let tile=el(\"div\",undefined,\"tile\");tile.append(el(\"strong\",label),el(\"p\",p[k]||\"\"));if(k===\"starting\"&&p.obstacle)tile.append(el(\"p\",\"Ostacolo: \"+p.obstacle,\"muted\"));grid.append(tile)}app.append(grid,button(\"Scarica il profilo\",()=>exportProfile(p),\"alt\"),button(\"Rivedi le risposte\",()=>{if(!busy){pos=0;draw()}},\"alt\"));let box=el(\"section\",undefined,\"tile\");box.append(el(\"h3\",\"Dossier originale · 79 pagine\"));app.append(box);try{const d=await api(\"/api/document-status\");if(d.dossier){box.append(el(\"p\",\"Consulta il dossier originale con il lettore PDF del dispositivo.\"),button(\"Apri il dossier\",()=>openDossier(box)),link(\"Apri in una nuova scheda\",\"/api/document/dossier\"))}else box.append(el(\"p\",\"Il dossier originale non è ancora installato nello storage protetto. L'anteprima orientativa è disponibile; la presa visione e il contratto restano bloccati.\",\"notice\"))}catch(e){box.append(el(\"p\",\"Disponibilità del dossier non verificabile: \"+e.message,\"notice\"))}app.append(button(\"Consulta l'anteprima dell'offerta\",async()=>{try{showOffer(await api(\"/api/turbo/offer-preview\"),false)}catch(e){note(e.message)}}),resetButton())}\n async function openDossier(box){if(busy)return;busy=true;try{const r=await fetch(\"/api/document/dossier\",{cache:\"no-store\"});if(!r.ok||!(r.headers.get(\"Content-Type\")||\"\").includes(\"application/pdf\"))throw Error(\"Il dossier non è disponibile\");if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(await r.blob());let reader=el(\"iframe\");reader.title=\"Lettore del dossier originale HQSE\";reader.src=pdfUrl;let check=el(\"input\");check.type=\"checkbox\";check.id=\"reviewed\";let label=el(\"label\",\"Ho consultato il dossier e confermo la presa visione in ambiente di collaudo.\");label.htmlFor=check.id;let next=button(\"Continua all'offerta\",async()=>{if(!check.checked){note(\"Conferma la presa visione soltanto dopo la consultazione.\");return}next.disabled=true;try{const d=await api(\"/api/review\",{ack:true,reviewed:true});showOffer(d,true)}catch(e){note(e.message);next.disabled=false}});box.replaceChildren(el(\"h3\",\"Dossier originale\"),reader,link(\"Apri separatamente\",\"/api/document/dossier\"),check,label,next)}catch(e){note(e.message)}finally{busy=false}}\n function showOffer(d,reviewed){clear();app.append(el(\"p\",reviewed?\"LA PROPOSTA PER TE · DOSSIER CONSULTATO\":\"LA PROPOSTA PER TE · ANTEPRIMA\",\"eyebrow\"),el(\"h2\",d.title||\"HQSE FREEDOM 300\"),el(\"p\",d.intro||\"\"),el(\"p\",d.result||\"\"),el(\"p\",d.solution||\"\"),el(\"p\",d.support||\"\"),el(\"p\",d.capacity||\"Capienza prevista: 30 partecipanti.\"));let grid=el(\"div\",undefined,\"grid\");for(const [name,desc] of (d.bonuses||[])){const t=el(\"div\",undefined,\"tile\");t.append(el(\"strong\",name),el(\"p\",desc));grid.append(t)}app.append(el(\"h3\",\"Sette strumenti operativi\"),grid,el(\"h3\",\"PATTO FREEDOM\"),el(\"p\",\"Verifica dei requisiti, recupero delle sessioni concordate non erogate per cause imputabili all'organizzatore e rimedi di legge. Condizioni soggette a validazione.\"),el(\"p\",d.risk||\"\"),el(\"h3\",\"Scegli il tuo ritmo\"));let card=el(\"div\",undefined,\"tile\"),slider=el(\"input\"),label=el(\"label\",\"Numero di rate successive: 24\"),price=el(\"p\"),last=el(\"p\"),verify=el(\"p\",\"Piano indicativo; nessun pagamento autorizzato.\",\"muted\");slider.type=\"range\";slider.id=\"installments\";slider.min=1;slider.max=24;slider.step=1;slider.value=24;label.htmlFor=slider.id;function render(){const n=Number(slider.value),m=Math.floor(450000/n),r=450000-m*(n-1);label.textContent=\"Numero di rate successive: \"+n;price.textContent=fmt(49700)+\" iniziali + \"+(n-1)+\" × \"+fmt(m)+\" + ultima \"+fmt(r);last.textContent=\"Totale \"+fmt(499700)+\" · saldo \"+fmt(450000);verify.textContent=\"Piano indicativo; verifica disponibile.\"}slider.oninput=render;card.append(el(\"strong\",\"€4.997 complessivi\"),label,slider,price,last,button(\"Verifica il piano\",async()=>{const n=Number(slider.value);try{let j=await api(\"/api/turbo/pricing?n=\"+n);if(n!==Number(slider.value))return;verify.textContent=\"Piano verificato dal server: totale \"+fmt(j.totalCents)+\", \"+j.installments+\" rate successive. Nessun obbligo.\"}catch(e){verify.textContent=e.message}},\"alt\"),verify);render();app.append(card,el(\"p\",reviewed?\"Contratto commerciale non attivo. Il laboratorio usa soltanto dati sintetici.\":\"Il dossier originale e la presa visione sono necessari prima del percorso contrattuale reale.\",\"notice\"),link(\"Laboratorio contrattuale di test\",\"/laboratorio\"),button(\"Torna al profilo e al dossier\",()=>{void result().catch(e=>note(e.message))},\"alt\"),resetButton())}\n start.onclick=launch;\n if(\"serviceWorker\" in navigator)navigator.serviceWorker.register(\"/sw.js\").catch(()=>{});\n}" +')();';
function turboPlan(n){if(!Number.isInteger(n)||n<1||n>24)return null;const regularCents=Math.floor(450000/n),lastCents=450000-regularCents*(n-1);return {totalCents:499700,initialCents:49700,balanceCents:450000,installments:n,regularCount:n-1,regularCents,lastCents,commercialEnrollmentEnabled:false,currency:"EUR"}}
async function turboFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 try{
  if(r.method==="GET"&&p==="/")return html(TURBO_PAGE);
  if(r.method==="GET"&&p==="/app.js")return new Response(TURBO_JS,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
  if(r.method==="GET"&&p==="/api/turbo/pricing"){let raw=u.searchParams.get("n");let plan=raw&&/^(?:[1-9]|1[0-9]|2[0-4])$/.test(raw)?turboPlan(Number(raw)):null;return plan?json(plan):json({error:"Scegli da 1 a 24 rate intere"},400)}
  if(r.method==="GET"&&p==="/api/turbo/offer-preview"){const s=await getSession(r,e.DB);if(!s)return json({error:"Sessione richiesta"},401);const a=JSON.parse(s.answers);if(!completeQ(a))return json({error:"Completa le dieci domande"},409);const c=await e.DB.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first();if(!c)return json({error:"Configurazione non disponibile"},503);return json({...offerFor(a,{offer:false},{capacity:c.capacity,active:0,confirmed:0}),documentMode:"web",preview:true,commercialEnrollmentEnabled:false})}
  if(p==="/api/document/offer"||p==="/api/document-upload/offer")return json({error:"L'offerta è disponibile esclusivamente come applicazione web"},404);
  if(r.method==="GET"&&p==="/setup-documents")return html(uploaderPage.replace("Carica i due PDF originali.","Carica esclusivamente il dossier PDF originale.").replace("Seleziona dossier e offerta","Seleziona il dossier originale").replace(" multiple required"," required"));
  if(r.method==="GET"&&p==="/health"){const res=await hqseFactoryFetch(r,e,ctx);if(!res.ok)return res;return json({...await res.json(),version:"0.10.0-turbo",offerMode:"web-only"})}
  return await hqseFactoryFetch(r,e,ctx);
 }catch(err){return json({error:"Operazione non riuscita"},500)}
}


const P2_DATA={"catalog":[{"name":"RSPP · Modulo A","hours":28,"limit":"Base del percorso RSPP; prerequisiti ed eventuali esoneri da verificare."},{"name":"RSPP · Modulo B comune","hours":48,"limit":"Specializzazioni B-SP eventualmente necessarie separate."},{"name":"RSPP · Modulo C","hours":24,"limit":"Requisiti complessivi per il ruolo da verificare."},{"name":"HSE Management","hours":40,"limit":"Non attribuisce automaticamente certificazioni professionali UNI."},{"name":"CSP / CSE","hours":120,"limit":"Accesso subordinato a titoli ed esperienza previsti."},{"name":"Formatori SSL","hours":24,"limit":"Criteri di qualificazione del formatore da verificare."},{"name":"Formatori HACCP","hours":16,"limit":"Validità e requisiti in relazione alle regole pertinenti."}],"faq":[{"id":1,"category":"Percorso e obiettivi","q":"Che cos'è HQSE FREEDOM 300?","a":"Un percorso integrato di orientamento, formazione e sviluppo professionale nei settori sicurezza, qualità e ambiente. L'ammissione e ogni qualifica dipendono dai requisiti applicabili.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":2,"category":"Percorso e obiettivi","q":"È un master universitario?","a":"No. La denominazione MASTER HQSE identifica il percorso commerciale e formativo; non indica un titolo accademico o un master universitario.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":3,"category":"Percorso e obiettivi","q":"Qual è il monte ore?","a":"300 ore formative nominali distribuite nei sette percorsi indicati nel catalogo. Laboratori, accompagnamento e mentoring hanno un perimetro distinto.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":4,"category":"Percorso e obiettivi","q":"Perché sette percorsi?","a":"Per collegare prevenzione aziendale, gestione HSE, cantieri e formazione. L'integrazione non sostituisce le verifiche di accesso previste per ciascun ruolo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":5,"category":"Percorso e obiettivi","q":"Posso frequentarlo se lavoro già?","a":"È possibile valutare la compatibilità con l'attività attuale, ma orari, modalità e calendario devono essere confermati prima dell'iscrizione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":6,"category":"Percorso e obiettivi","q":"Serve già esperienza nel settore?","a":"Alcuni percorsi richiedono titoli, esperienza o altri prerequisiti. L'orientamento iniziale serve proprio a individuare quali siano applicabili al tuo caso.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":7,"category":"Percorso e obiettivi","q":"Posso costruire una seconda professione?","a":"Puoi pianificare un percorso graduale, verificando compatibilità con il tuo rapporto di lavoro, requisiti, fiscalità e servizi che sei autorizzato a erogare.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":8,"category":"Percorso e obiettivi","q":"Posso scegliere solo alcuni rami?","a":"La proposta riguarda il percorso integrato. Eventuali esoneri, riconoscimenti o percorsi diversi devono essere valutati e messi per iscritto.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":9,"category":"Percorso e obiettivi","q":"Qual è il primo passo?","a":"Completa le dieci domande professionali, controlla il profilo professionale e consulta il dossier originale quando disponibile.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":10,"category":"Percorso e obiettivi","q":"Qual è la durata effettiva del percorso?","a":"Il monte ore nominale non determina da solo una data finale. Durata di calendario, frequenza, verifiche e recuperi devono risultare dal programma concordato.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":11,"category":"Qualifiche, corsi e requisiti","q":"Quante ore ha il modulo RSPP A?","a":"Il catalogo riporta 28 ore nominali per il modulo A. Verifica requisiti, eventuali esoneri e modalità con l'erogatore.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":12,"category":"Qualifiche, corsi e requisiti","q":"Quante ore ha il modulo RSPP B?","a":"Il catalogo riporta 48 ore nominali per il modulo B comune; eventuali specializzazioni settoriali non sono comprese nel conteggio base.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":13,"category":"Qualifiche, corsi e requisiti","q":"Quante ore ha il modulo RSPP C?","a":"Il catalogo prevede 24 ore nominali. Il possesso di un attestato non sostituisce le altre condizioni richieste per assumere il ruolo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":14,"category":"Qualifiche, corsi e requisiti","q":"Il modulo B include tutte le specializzazioni?","a":"No. Le specializzazioni B-SP, ove necessarie, vanno valutate separatamente in relazione al settore e al percorso individuale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":15,"category":"Qualifiche, corsi e requisiti","q":"Che cosa comprende il percorso HSE?","a":"40 ore nominali orientate a organizzazione, prevenzione e gestione HSE. Non equivalgono automaticamente a una certificazione professionale secondo una norma UNI.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":16,"category":"Qualifiche, corsi e requisiti","q":"Quante ore prevede CSP/CSE?","a":"120 ore nominali. Occorre verificare titoli di studio ed esperienza richiesti prima di programmare l'accesso e l'eventuale incarico.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":17,"category":"Qualifiche, corsi e requisiti","q":"Quante ore prevede il ramo formatori SSL?","a":"24 ore nominali di percorso didattico. Il rispetto dei criteri per operare come formatore deve essere verificato individualmente.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":18,"category":"Qualifiche, corsi e requisiti","q":"Quante ore prevede il ramo HACCP?","a":"16 ore nominali dedicate alla formazione in materia di igiene alimentare. Requisiti e validità devono essere verificati in base al contesto pertinente.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":19,"category":"Qualifiche, corsi e requisiti","q":"Divento automaticamente Lead Auditor?","a":"No. Il nome del percorso non conferisce automaticamente qualifiche di auditor, Lead Auditor o certificazioni di terza parte.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":20,"category":"Qualifiche, corsi e requisiti","q":"Chi verifica il valore degli attestati?","a":"Prima dell'iscrizione devono essere indicati per iscritto soggetto erogatore, programmi, requisiti, attestati previsti e condizioni di riconoscimento.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":21,"category":"Organizzazione e tempo","q":"Quanto tempo dedicare ogni settimana?","a":"Le 300 ore nominali possono essere rapportate alle ore disponibili: a 10 ore settimanali sono circa 30 settimane di sola formazione; il calendario reale può differire.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":22,"category":"Organizzazione e tempo","q":"Posso studiare la sera?","a":"Le fasce orarie dipendono dalle modalità ammesse e dal calendario effettivo dei corsi. Non è promessa la disponibilità serale per ogni modulo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":23,"category":"Organizzazione e tempo","q":"È tutto in videoconferenza?","a":"Non è garantita una modalità unica: per ogni corso occorre confermare modalità consentite, frequenza, esercitazioni e verifiche.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":24,"category":"Organizzazione e tempo","q":"Posso usare il telefono?","a":"Il percorso orientativo è progettato per browser mobile. Le piattaforme didattiche e le modalità di verifica dei corsi richiedono una verifica specifica.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":25,"category":"Organizzazione e tempo","q":"E se salto una lezione?","a":"Recuperi e assenze devono rispettare le regole del corso. Chiedi il calendario e le condizioni di recupero prima di impegnarti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":26,"category":"Organizzazione e tempo","q":"Sono previsti esami?","a":"Per i percorsi che prevedono verifiche di apprendimento, la partecipazione e il superamento devono essere documentati secondo le regole applicabili.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":27,"category":"Organizzazione e tempo","q":"Posso recuperare un modulo già frequentato?","a":"Eventuali crediti, esoneri o riconoscimenti richiedono documentazione e verifica da parte del soggetto competente.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":28,"category":"Organizzazione e tempo","q":"Posso avere una pianificazione personalizzata?","a":"Il profilo e la Rotta 36 aiutano a pianificare priorità e disponibilità. Il calendario formativo effettivo richiede conferma.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":29,"category":"Organizzazione e tempo","q":"Come funziona il mentoring rispetto alle lezioni?","a":"Il mentoring trimestrale è distinto dalle ore formative nominali. Serve a lavorare su obiettivi professionali concordati, non a sostituire lezioni obbligatorie.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":30,"category":"Organizzazione e tempo","q":"Quando riceverò il calendario definitivo?","a":"Il calendario va concordato e consegnato prima della sottoscrizione reale. In questo ambiente non vengono promesse date non ancora definite.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":31,"category":"Orientamento professionale","q":"Perché dieci domande?","a":"Per offrirti indicazioni pertinenti ai tuoi obiettivi, alle risorse disponibili e al tempo che puoi dedicare alla formazione. Non è un test di idoneità.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":32,"category":"Orientamento professionale","q":"Sono domande psicologiche o cliniche?","a":"No. Sono domande di autovalutazione professionale, senza diagnosi o punteggi clinici.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":33,"category":"Orientamento professionale","q":"Posso non rispondere a una domanda personale?","a":"Le domande più delicate includono l'opzione di non rispondere; puoi anche interrompere il percorso o cancellare la sessione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":34,"category":"Orientamento professionale","q":"Che cosa contiene il mio profilo professionale?","a":"Una sintesi delle tue priorità, risorse e obiettivi dichiarati, con indicazioni per scegliere i prossimi passi. Non è una valutazione certificata delle competenze.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":35,"category":"Orientamento professionale","q":"Come viene personalizzato il profilo?","a":"Usando le risposte che hai scelto: obiettivo, ostacolo, tempo, risorse e preferenze professionali. Non vengono inferite condizioni personali non dichiarate.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":36,"category":"Orientamento professionale","q":"Il profilo cambia il prezzo?","a":"No. Le condizioni economiche previste sono comuni ai candidati. Le risposte servono a orientare contenuti e priorità.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":37,"category":"Orientamento professionale","q":"Posso correggere le risposte?","a":"Sì, il percorso permette di tornare alle domande e rivedere il profilo prima della consultazione del dossier.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":38,"category":"Orientamento professionale","q":"Posso scaricare il profilo?","a":"Sì, è disponibile un'esportazione testuale orientativa; puoi conservarla e rivederla.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":39,"category":"Orientamento professionale","q":"Devo fornire subito nome e email?","a":"Nel collaudo non inserire dati personali reali. L'identificazione reale richiede informativa approvata, verifiche e attivazione del relativo servizio.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":40,"category":"Orientamento professionale","q":"Come cancello la sessione?","a":"Usa il pulsante di cancellazione nel percorso di collaudo. Il sistema elimina la sessione di test secondo i vincoli del database.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":41,"category":"Dossier e trasparenza","q":"Che cos'è il dossier?","a":"È il documento originale di presentazione del percorso, composto da 79 pagine. La sua installazione nello storage deve preservare i byte originali.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":42,"category":"Dossier e trasparenza","q":"Posso consultarlo prima di decidere?","a":"Sì, dopo le domande quando il documento risulta installato e accessibile. L'anteprima web non sostituisce la consultazione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":43,"category":"Dossier e trasparenza","q":"Perché il dossier può risultare non disponibile?","a":"Il documento originale deve essere trasferito in modo autorizzato e verificato; se manca, la presa visione e il contratto restano bloccati.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":44,"category":"Dossier e trasparenza","q":"Il PDF viene modificato?","a":"No, l'obiettivo è conservare l'originale e verificarne l'integrità prima e dopo l'installazione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":45,"category":"Dossier e trasparenza","q":"Posso usare un lettore PDF esterno?","a":"Quando il documento è disponibile, puoi aprirlo nel lettore del dispositivo o in una nuova scheda autorizzata.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":46,"category":"Dossier e trasparenza","q":"Devo scaricare anche un PDF dell'offerta?","a":"No. L'offerta attuale è consultabile come applicazione web, separatamente dal dossier originale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":47,"category":"Dossier e trasparenza","q":"La presa visione è una firma?","a":"No. La conferma di consultazione non equivale a sottoscrivere un contratto o autorizzare un pagamento.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":48,"category":"Dossier e trasparenza","q":"Le condizioni economiche storiche sono ancora valide?","a":"Fa riferimento la proposta web attuale: €4.997 complessivi, con €497 iniziali e saldo di €4.500. Le condizioni definitive richiedono validazione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":49,"category":"Dossier e trasparenza","q":"Dove verifico i requisiti professionali?","a":"Nel dossier e nella documentazione del singolo corso, da verificare con il soggetto erogatore e le fonti ufficiali pertinenti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":50,"category":"Dossier e trasparenza","q":"Cosa succede se dossier e condizioni web non coincidono?","a":"Le divergenze devono essere chiarite e riportate nel contratto definitivo prima di qualunque pagamento. Non presumere automaticamente che una versione prevalga legalmente.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":51,"category":"Offerta, prezzo e rate","q":"Quanto costa la proposta attuale?","a":"€4.997 complessivi. Si tratta della configurazione commerciale prevista, non di una richiesta di pagamento attiva.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":52,"category":"Offerta, prezzo e rate","q":"A quanto ammonta la quota iniziale?","a":"€497 una tantum. Non sono autorizzati versamenti nell'ambiente di collaudo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":53,"category":"Offerta, prezzo e rate","q":"Come si paga il saldo?","a":"Il saldo previsto è €4.500, selezionabile in un numero intero di rate mensili da 1 a 24, previa validazione della dilazione.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":54,"category":"Offerta, prezzo e rate","q":"Quanto pago scegliendo 24 rate?","a":"€497 iniziali più 24 rate da €187,50. La somma complessiva è €4.997.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":55,"category":"Offerta, prezzo e rate","q":"E scegliendo 12 rate?","a":"€497 iniziali più 12 rate da €375,00: totale €4.997.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":56,"category":"Offerta, prezzo e rate","q":"E scegliendo una sola rata?","a":"€497 iniziali più una rata di saldo di €4.500: totale €4.997.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":57,"category":"Offerta, prezzo e rate","q":"Cosa succede se le rate non si dividono esattamente?","a":"Il sistema calcola le rate ordinarie in centesimi e assegna il residuo all'ultima rata, per evitare differenze sul totale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":58,"category":"Offerta, prezzo e rate","q":"Sono previsti interessi o spese aggiuntive?","a":"Il modello economico illustrato mantiene il totale a €4.997 per tutti i piani. La disciplina, le condizioni e gli eventuali oneri devono essere validati prima della vendita.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":59,"category":"Offerta, prezzo e rate","q":"Quando scadono le rate?","a":"La proposta prevede il giorno 5 del mese. La decorrenza e il calendario effettivo saranno indicati nel contratto definitivo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":60,"category":"Offerta, prezzo e rate","q":"Perché parlate di 30 posti?","a":"È la capienza massima prevista per la prima edizione. Le iscrizioni non sono aperte: non c'è un conto alla rovescia o una disponibilità commerciale da acquistare ora.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":61,"category":"Servizi inclusi, bonus e mentoring","q":"Come viene stimato il valore dei servizi inclusi?","a":"Valuta ore, attività e strumenti rispetto al tuo obiettivo. Non attribuiamo prezzi separati ai bonus né garantiamo risparmi.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":62,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è HQSE Toolbox?","a":"Un insieme previsto di checklist, matrici e modelli per esercitazioni e lavoro professionale, da adattare al caso reale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":63,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è Radar Clienti?","a":"Strumenti per mappare imprese, settori e servizi potenzialmente utili, senza promessa di clienti acquisiti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":64,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è Ricavi Ricorrenti?","a":"Modelli per progettare preventivi, rinnovi e servizi continuativi, sempre compatibili con requisiti e incarichi effettivi.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":65,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è La tua prima aula?","a":"Modelli di lezione, esercizi e quiz per preparare interventi formativi, senza sostituire i requisiti del formatore.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":66,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è Identità Professionale?","a":"Materiali per presentazione, CV e descrizione responsabile delle competenze realmente possedute.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":67,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è Mappa delle Opportunità?","a":"Una mappa per esplorare settori e bisogni professionali. Le opportunità vanno verificate caso per caso.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":68,"category":"Servizi inclusi, bonus e mentoring","q":"Che cos'è Rotta 36?","a":"Una roadmap personale di sviluppo su 36 mesi; non equivale a 36 mesi di mentoring individuale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":69,"category":"Servizi inclusi, bonus e mentoring","q":"Quante ore di mentoring sono previste?","a":"12 ore complessive in tre mesi, con previsione di quattro ore mensili a partire dalla data concordata.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":70,"category":"Servizi inclusi, bonus e mentoring","q":"Come funziona la collaborazione 50/50?","a":"Riguarda soltanto eventuali incarichi acquisiti e accettati congiuntamente, disciplinati da un accordo separato su compensi incassati e costi approvati.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":71,"category":"Contratto, garanzie e recesso","q":"Che cos'è il PATTO FREEDOM?","a":"Una proposta di tutela basata su verifica preventiva, continuità del supporto concordato e rimedi in caso di mancata erogazione; condizioni da validare.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":72,"category":"Contratto, garanzie e recesso","q":"Che cosa viene verificato prima dell'ammissione?","a":"Requisiti personali e professionali, programma, disponibilità, calendario, condizioni economiche e documentazione del soggetto erogatore.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":73,"category":"Contratto, garanzie e recesso","q":"Cosa succede se l'erogatore non può fornire un corso?","a":"I rimedi, inclusi eventuali rimborsi dovuti, devono essere definiti per iscritto nel contratto, senza ridurre i diritti inderogabili.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":74,"category":"Contratto, garanzie e recesso","q":"Cosa succede se viene annullata una sessione di mentoring?","a":"La proposta prevede recupero delle sessioni concordate non erogate per cause imputabili all'organizzatore, secondo termini definitivi.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":75,"category":"Contratto, garanzie e recesso","q":"Il contratto di laboratorio è valido?","a":"No. Il laboratorio genera una bozza non sottoscrivibile con identità sintetica e registra soltanto evidenze di test.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":76,"category":"Contratto, garanzie e recesso","q":"L'accettazione di test è una firma digitale qualificata?","a":"No. È una registrazione tecnica di collaudo, non una firma qualificata né una verifica dell'identità reale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":77,"category":"Contratto, garanzie e recesso","q":"È previsto un diritto di recesso?","a":"La disciplina applicabile, inclusi gli eventuali diritti del consumatore nei contratti a distanza, deve risultare dall'informativa e dal contratto validato.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":78,"category":"Contratto, garanzie e recesso","q":"La quota iniziale viene sempre trattenuta?","a":"No. Non si presume alcuna trattenuta automatica; eventuali importi devono essere legittimi, proporzionati e coerenti con il diritto di recesso.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":79,"category":"Contratto, garanzie e recesso","q":"Il contratto è identico per aziende e consumatori?","a":"No. L'identificazione della controparte e le tutele applicabili devono essere gestite esplicitamente.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":80,"category":"Contratto, garanzie e recesso","q":"Posso ricevere il contratto prima di decidere?","a":"Sì, l'obiettivo è consegnare condizioni, allegati e copia durevole prima della conclusione reale. In collaudo è disponibile solo la bozza.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":81,"category":"Pagamenti, conferme e amministrazione","q":"Posso pagare adesso?","a":"No. L'ambiente è in collaudo e non autorizza alcun versamento.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":82,"category":"Pagamenti, conferme e amministrazione","q":"Quale metodo di pagamento è previsto?","a":"La proposta prevede bonifici, con modalità e coordinate confermate soltanto dopo le necessarie verifiche e l'apertura autorizzata.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":83,"category":"Pagamenti, conferme e amministrazione","q":"Una ricevuta dimostra l'accredito?","a":"No. Una ricevuta deve essere verificata e riconciliata con l'effettivo accredito.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":84,"category":"Pagamenti, conferme e amministrazione","q":"Perché non vedo coordinate bancarie?","a":"Per evitare pagamenti prematuri: titolarità, condizioni e apertura commerciale non sono ancora convalidate.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":85,"category":"Pagamenti, conferme e amministrazione","q":"Come viene confermato il posto?","a":"Dopo verifica delle condizioni e dell'accredito reale, con registrazione amministrativa e rispetto della capienza. Il laboratorio non riserva posti reali.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":86,"category":"Pagamenti, conferme e amministrazione","q":"Se scelgo una rata nell'anteprima, sono vincolato?","a":"No. Il calcolo è orientativo e non costituisce un ordine, una prenotazione o un contratto.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":87,"category":"Pagamenti, conferme e amministrazione","q":"Come si gestirà una rata scaduta?","a":"Sono previsti uno scadenziario e una procedura documentata di sollecito, eventuale sospensione proporzionata e riattivazione; clausole da validare.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":88,"category":"Pagamenti, conferme e amministrazione","q":"Riceverò una conferma email?","a":"Il flusso definitivo prevede comunicazioni transazionali dopo le verifiche. La consegna reale richiede un provider autenticato e collaudato.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":89,"category":"Pagamenti, conferme e amministrazione","q":"Come vengono conservate le ricevute?","a":"Lo storage e gli accessi dovranno essere riservati, con limiti, integrità e tracciabilità. Non caricare ricevute reali in un laboratorio.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":90,"category":"Pagamenti, conferme e amministrazione","q":"Il numero dei posti è un dato reale?","a":"La capienza di 30 è configurata; in staging non ci sono iscrizioni commerciali aperte. Il contatore reale dovrà dipendere dalle conferme registrate.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":91,"category":"Sviluppo professionale, privacy e limiti","q":"Mi garantite un fatturato?","a":"No. Esempi economici o roadmap sono ipotesi di pianificazione, non promesse di fatturato, utile o reddito.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":92,"category":"Sviluppo professionale, privacy e limiti","q":"Mi garantite nuovi clienti?","a":"No. Gli strumenti servono a progettare e sperimentare servizi; acquisizione e rinnovi dipendono dal mercato e dalla tua attività.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":93,"category":"Sviluppo professionale, privacy e limiti","q":"Posso iniziare subito a fare consulenza?","a":"Occorre distinguere attività non riservate, incarichi con requisiti e responsabilità professionali. Non assumere incarichi per cui non sei qualificato.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":94,"category":"Sviluppo professionale, privacy e limiti","q":"Posso dedicarmi alla docenza senza esperienza?","a":"I criteri applicabili al formatore devono essere verificati. La formazione metodologica non li sostituisce.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":95,"category":"Sviluppo professionale, privacy e limiti","q":"Come faccio a valutare se l'investimento è sostenibile?","a":"Confronta disponibilità economica, ore effettive, alternative, costi e obiettivi; non basare la decisione su ricavi futuri non garantiti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":96,"category":"Sviluppo professionale, privacy e limiti","q":"I dati del profilo vengono venduti?","a":"Il collaudo non richiede contatti reali; la versione commerciale dovrà dichiarare finalità, basi giuridiche, destinatari e tempi di conservazione prima della raccolta.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":97,"category":"Sviluppo professionale, privacy e limiti","q":"Riceverò pubblicità automaticamente?","a":"Il marketing richiede una gestione separata delle preferenze e del consenso ove necessario. Non è una condizione del percorso orientativo.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":98,"category":"Sviluppo professionale, privacy e limiti","q":"I dati finiranno nel repository pubblico?","a":"No. Il repository usa configurazioni sintetiche; documenti riservati, ricevute, credenziali e dati dei candidati devono restare negli ambienti protetti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":99,"category":"Sviluppo professionale, privacy e limiti","q":"Posso verificare lo stato tecnico della piattaforma?","a":"Sì, lo stato aggregato della Factory è consultabile separatamente. Non mostra dati personali né certifica l'idoneità professionale.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."},{"id":100,"category":"Sviluppo professionale, privacy e limiti","q":"Qual è il prossimo passo senza impegno?","a":"Consulta il catalogo, completa l'orientamento e verifica il dossier originale. Prima di firmare o pagare attendi condizioni definitive e verifica dei requisiti.","basis":"Configurazione del percorso e informazioni di collaudo; requisiti e condizioni definitive da verificare."}],"stack":[{"name":"Formazione","detail":"7 percorsi, 300 ore nominali con prerequisiti individuali"},{"name":"Strumenti","detail":"7 bonus previsti, elencati con le rispettive attività"},{"name":"Mentoring","detail":"12 ore in 3 mesi, 4 ore al mese"},{"name":"Sviluppo professionale","detail":"36 mesi di pianificazione, distinti dalle ore di mentoring"}],"bonuses":[{"name":"HQSE TOOLBOX","description":"Checklist, matrici e modelli da adattare al contesto."},{"name":"RADAR CLIENTI","description":"Mappatura e presentazione responsabile di servizi."},{"name":"RICAVI RICORRENTI","description":"Modelli di preventivo, rinnovo e servizio."},{"name":"LA TUA PRIMA AULA","description":"Schemi di lezione, esercizi e quiz."},{"name":"IDENTITÀ PROFESSIONALE","description":"CV e presentazione delle competenze effettive."},{"name":"MAPPA DELLE OPPORTUNITÀ","description":"Mappa di settori e bisogni da verificare."},{"name":"ROTTA 36","description":"Roadmap professionale su 36 mesi."}],"notice":"Gli importi indicano il prezzo del percorso, non prezzi storici o risparmi garantiti. La disponibilità dei bonus va confermata prima dell’adesione.","mentoring":{"hours":12,"months":3,"hoursPerMonth":4},"professionalRoadmapMonths":36,"jointAssignments":"50/50 solo su incarichi congiuntamente accettati, compensi effettivamente incassati e costi approvati, con accordo separato.","capacity":30};
function escP2(v){return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}
function p2CatalogPage(){
 const money=c=>(c/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});
 const courses=P2_DATA.catalog.map(c=>"<article><h3>"+escP2(c.name)+"</h3><strong>"+c.hours+" ore nominali</strong><p>"+escP2(c.limit)+"</p></article>").join("");
 const values=P2_DATA.stack.map(x=>"<li>"+escP2(x.name)+" — "+escP2(x.detail)+"</li>").join("");
 const bonus=P2_DATA.bonuses.map(x=>"<article><h3>"+escP2(x.name)+"</h3><p>"+escP2(x.description)+"</p></article>").join("");
 const groups=[...new Set(P2_DATA.faq.map(x=>x.category))].map(cat=>"<section class=\"faqgroup\"><h2>"+escP2(cat)+"</h2>"+P2_DATA.faq.filter(x=>x.category===cat).map(x=>"<details class=\"faq\"><summary>"+escP2(x.q)+"</summary><p>"+escP2(x.a)+"</p></details>").join("")+"</section>").join("");
 return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE · Catalogo e orientamento</title><link rel="manifest" href="/manifest.json"><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui,sans-serif}main{max-width:980px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}h1{font-size:clamp(2rem,6vw,3rem);line-height:1.15}h2{margin-top:30px}h3{margin:0 0 8px}article,details,.notice{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:9px 0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}.eyebrow{font-weight:800;letter-spacing:1.4px;color:#6045a8}a{color:#4530a0}input{width:100%;padding:14px;font:inherit;border:2px solid #aeb8ca;border-radius:12px}summary{cursor:pointer;min-height:44px;font-weight:650}summary:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #5946cd;outline-offset:3px}section[hidden],details[hidden]{display:none!important}.muted{color:#4d5a70}</style></head><body><main><div class="rain"></div><p class="eyebrow">HQSE FREEDOM 300</p><h1>Costruisci la tua professione</h1><p><a href="/">Torna al percorso di orientamento</a></p><p class="notice"><strong>Ambiente di collaudo.</strong> Nessuna iscrizione o riscossione. Le qualifiche, i requisiti, il calendario e le condizioni sono soggetti a verifica.</p><h2>7 percorsi · 300 ore nominali</h2><div class="grid">'+courses+'</div><p>Le eventuali specializzazioni B-SP e altri percorsi richiesti sono valutati a parte.</p><h2>Offerta prevista</h2><article><h3>€4.997 complessivi</h3><p>€497 iniziali + €4.500 in 1–24 rate successive. <a href="/">Calcola il piano nel percorso orientativo</a>.</p><ul>'+values+'</ul><p><strong>Condizioni economiche.</strong> '+escP2(P2_DATA.notice)+'</p></article><h2>Sette bonus previsti</h2><div class="grid">'+bonus+'</div><h2>Mentoring e PATTO FREEDOM</h2><article><p>12 ore in 3 mesi (4 ore mensili). Rotta 36 è una roadmap distinta, non una durata di mentoring. '+escP2(P2_DATA.jointAssignments)+'</p><p>Verifica preventiva dei requisiti, recupero delle sessioni concordate non erogate per cause imputabili all’organizzatore e rimedi di legge: condizioni da validare.</p></article><h2 id="faq">Le risposte alle tue domande</h2><p>Risposte informative, senza promesse di reddito, qualifiche automatiche o pressioni commerciali.</p><label for="faqSearch">Cerca per domanda o argomento</label><input id="faqSearch" type="search" placeholder="Es. RSPP, rate, mentoring" autocomplete="off"><p id="faqCount" role="status" aria-live="polite">100 risposte disponibili</p>'+groups+'<p class="muted">Le informazioni sono orientative. Verifica il dossier originale, i requisiti e le condizioni definitive con il soggetto erogatore prima di sottoscrivere o pagare.</p><p><a href="/">Torna al percorso</a> · <a href="/laboratorio">Laboratorio contrattuale sintetico</a></p></main><script src="/faq.js" defer></script></body></html>';
}
function p2FaqClient(){
 const input=document.getElementById("faqSearch"),count=document.getElementById("faqCount"),groups=[...document.querySelectorAll(".faqgroup")];
 if(!input||!count)return;
 const norm=s=>s.toLocaleLowerCase("it-IT").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 input.addEventListener("input",()=>{const terms=norm(input.value.trim()).split(/\s+/).filter(Boolean);let n=0;for(const group of groups){let g=0;for(const item of group.querySelectorAll(".faq")){const hay=norm(group.querySelector("h2").textContent+" "+item.textContent),visible=terms.every(t=>hay.includes(t));item.hidden=!visible;if(visible){n++;g++;}}group.hidden=!g}count.textContent=n===1?"1 risposta trovata":n+" risposte trovate";});
 const topic=new URLSearchParams(location.search).get("tema");
 if(["docenza","consulenza","seconda","azienda","requisiti"].includes(topic)){
   input.value=topic;input.dispatchEvent(new Event("input"));
   if(!groups.some(group=>!group.hidden)){input.value="";input.dispatchEvent(new Event("input"))}
 }
}
function p2Enrich(o){
 return {...o,solution:"Sette percorsi integrati per 300 ore nominali. Ogni accesso, eventuale esonero e qualifica richiede verifica individuale.",support:o.support+" Mentoring previsto: 12 ore in tre mesi, 4 ore al mese. Calendario, erogazione e compatibilità vanno confermati. Roadmap di sviluppo: 36 mesi, distinta dal mentoring.",catalog:P2_DATA.catalog,includedServices:P2_DATA.stack,priceCents:499700,valueNotice:P2_DATA.notice,bonusDetails:P2_DATA.bonuses,mentoring:P2_DATA.mentoring,professionalRoadmapMonths:P2_DATA.professionalRoadmapMonths,jointAssignments:P2_DATA.jointAssignments,faqCount:100,faqUrl:"/orientamento#faq",commercialEnrollmentEnabled:false,documentMode:"web"};
}
async function p2Fetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(r.method==="GET"&&p==="/orientamento")return html(p2CatalogPage());
 if(r.method==="GET"&&p==="/faq.js")return new Response("("+p2FaqClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 if(r.method==="GET"&&p==="/api/turbo/catalog")return json({catalog:P2_DATA.catalog,totalHours:300,commercialEnrollmentEnabled:false,qualificationAutomatic:false,notice:P2_DATA.notice});
 if(r.method==="GET"&&p==="/api/turbo/faq")return json({items:P2_DATA.faq,total:100,commercialEnrollmentEnabled:false});
 if(r.method==="GET"&&p==="/"){
  const link='<p><a class="linkbutton alt" href="/orientamento">Esplora i sette percorsi e le 100 risposte</a></p>';
  return html(TURBO_PAGE.replace('<button id="start">',link+'<button id="start">'));
 }
 if(r.method==="GET"&&p==="/app.js"){
  const marker='app.append(el("h3","Sette strumenti operativi"),grid';
  const insert='if(d.includedServices){const v=el("section",undefined,"tile");v.append(el("h3","Tutto ciò che ricevi · prestazioni previste"));for(const line of d.includedServices)v.append(el("p",line.name+" · "+line.detail));v.append(el("strong","Prezzo complessivo: "+fmt(d.priceCents)),el("p",d.valueNotice,"muted"),el("p",d.jointAssignments||""));app.append(v)}app.append(el("p",d.nextStep),link("Risposte per il tuo obiettivo","/orientamento?tema="+encodeURIComponent(d.faqTopic)+"#faq"),link("Catalogo e 100 domande frequenti","/orientamento#faq"));';
  const content=TURBO_JS.includes(marker)?TURBO_JS.replace(marker,insert+marker):TURBO_JS;
  return new Response(content,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 }
 const res=await turboFetch(r,e,ctx);
 if(res.ok&&((r.method==="GET"&&p==="/api/turbo/offer-preview")||(r.method==="POST"&&p==="/api/review")))return json(p2Enrich(await res.json()));
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.11.0-turbo",faqCount:100,catalogHours:300});
 return res;
}


const P3_LAB_PAGE="<!doctype html><html lang=\"it\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>HQSE · Laboratorio contratto e pagamento</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.6 system-ui,sans-serif}main{max-width:860px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section,pre{background:#fff;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:420px;overflow:auto}button,a.action{display:inline-block;background:#6042b3;color:white;border:0;border-radius:12px;padding:12px 16px;font:inherit;min-height:44px;cursor:pointer;margin:8px 0;text-decoration:none}button:disabled{opacity:.55;cursor:not-allowed}input[type=range]{width:100%}input[type=file]{font:inherit;max-width:100%;margin:12px 0}label{display:block;margin:10px 0}.notice{border-left:4px solid #b66b09;background:#fff8e8;padding:14px}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class=\"rain\"></div><p><a href=\"/\">Torna alla Super App</a> · <a href=\"/orientamento\">Catalogo e FAQ</a></p><h1>Laboratorio HQSE</h1><p class=\"notice\"><strong>SOLO TEST.</strong> Identità sintetica, nessuna sottoscrizione reale, nessun bonifico, nessun posto assegnato. Non inserire dati personali e non caricare ricevute reali.</p><section><h2>1. Bozza e piano</h2><label for=\"rate\">Rate successive da 1 a 24</label><input id=\"rate\" type=\"range\" min=\"1\" max=\"24\" step=\"1\" value=\"24\"><p id=\"price\"></p><button id=\"generate\">Genera bozza non sottoscrivibile</button><pre id=\"doc\" role=\"region\" aria-label=\"Bozza contrattuale\"></pre><h2>2. Accettazione sintetica</h2><label><input id=\"ack\" type=\"checkbox\"> Confermo esclusivamente la simulazione di sottoscrizione.</label><label><input id=\"specific\" type=\"checkbox\"> Ho esaminato separatamente sospensione, recesso e foro nella bozza.</label><button id=\"accept\" disabled>Registra accettazione e crea caso di test</button></section><section id=\"payment\" hidden><h2>3. Ricevuta sintetica</h2><p id=\"summary\"></p><a class=\"action\" id=\"fixtureDownload\" href=\"#\">Scarica PDF TEST ONLY</a><label for=\"fixtureFile\">Carica lo stesso PDF sintetico (massimo 8 KB)</label><input id=\"fixtureFile\" type=\"file\" accept=\"application/pdf\"><button id=\"upload\">Verifica e registra il PDF</button><h2>4. Conferma simulata</h2><button id=\"simulate\" disabled>Simula verifica positiva</button><details><summary>Scadenziario di esempio (non reale)</summary><ol id=\"schedule\"></ol></details></section><p id=\"status\" role=\"status\" aria-live=\"polite\"></p></main><script src=\"/lab.js\" defer></script></body></html>";
function labPaymentPdf(ref){
 const safe=String(ref).replace(/[^A-Z0-9-]/g,"");
 const lines=["HQSE - TEST ONLY", "SYNTHETIC FILE - NOT A PAYMENT RECEIPT", "Reference: "+safe, "Initial amount: EUR 497.00 - SIMULATION", "No actual bank transfer. Do not use for payment."];
 const stream="BT /F1 14 Tf 50 780 Td "+lines.map((l,i)=>(i?"0 -24 Td ":"")+"("+l+") Tj").join("\n")+"\nET\n";
 const objects=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Length "+stream.length+" >>\nstream\n"+stream+"endstream"];
 let pdf="%PDF-1.4\n",offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+objects[i]+"\nendobj\n"}const xref=pdf.length;pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";return new TextEncoder().encode(pdf)
}
async function labPaymentRead(r,limit){
 const declared=r.headers.get("Content-Length");
 if(declared!==null&&(!/^\d+$/.test(declared)||Number(declared)>limit))return null;
 if(!r.body)return new Uint8Array();
 const reader=r.body.getReader(),out=new Uint8Array(limit);let off=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;if(off+value.length>limit){await reader.cancel();return null}out.set(value,off);off+=value.length}return out.slice(0,off)}finally{reader.releaseLock()}
}
async function labPaymentCase(db,id,sha){
 return await db.prepare("SELECT c.reference,c.installments,c.status,c.created,c.simulated,(SELECT m.first_month FROM hqse_lab_individual_cases m WHERE m.session_id=c.session_id AND m.sha=c.contract_sha) AS first_month,(SELECT z.sha FROM hqse_lab_payment_receipts z WHERE z.session_id=c.session_id AND z.contract_sha=c.contract_sha) AS receipt_hash FROM hqse_lab_payment_cases c WHERE c.session_id=? AND c.contract_sha=?").bind(id,sha).first()
}
function labPaymentView(c,sha){
 const p=turboPlan(c.installments);
 if(!p)throw Error("Invalid stored plan");
 const schedule=c.first_month?schedulePlan(c.installments,c.first_month).installments:Array.from({length:p.installments},(_,i)=>({number:i+1,dueDate:new Date(Date.UTC(2027,i,5)).toISOString().slice(0,10),amountCents:i===p.installments-1?p.lastCents:p.regularCents}));
 return {test:true,identityVerified:false,commercialEnrollmentEnabled:false,realPayment:false,realEnrollment:false,contractSha:sha,reference:c.reference,status:c.status,created:c.created,simulatedAt:c.simulated||null,receiptSha:c.receipt_hash||null,plan:p,schedule,scheduleNotice:"Date di esempio per collaudo; nessuna scadenza reale.",fixtureOnly:true}
}
// Read-only scenario: server derives all amounts from the session-bound case.
export function settlementPreview(view,asOf,paid,refundLast){
 if(view?.status!=="simulated_confirmed"||!view.test||!view.receiptSha||typeof asOf!=="string"||!/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/.test(asOf)||!Number.isFinite(Date.parse(asOf))||new Date(asOf).toISOString().slice(0,10)!==asOf||!Number.isInteger(paid)||paid<0||paid>view.schedule.length||typeof refundLast!=="boolean"||(refundLast&&paid===0))return null;
 const rows=view.schedule.map(row=>{
  const refunded=refundLast&&row.number===paid;
  const settled=row.number<=paid&&!refunded;
  return {...row,refunded,settled,overdue:!settled&&row.dueDate<asOf};
 });
 const sum=fn=>rows.reduce((n,r)=>n+(fn(r)?r.amountCents:0),0);
 const netCents=49700+sum(r=>r.settled);
 return {test:true,realPayment:false,persisted:false,asOf,rows,netCents,refundCents:sum(r=>r.refunded),remainingCents:499700-netCents,overdueCents:sum(r=>r.overdue),nextDue:rows.find(r=>!r.settled)?.dueDate??null};
}
async function labPaymentApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["create","status","fixture","receipt","simulate","preview"].includes(action))return json({error:"Percorso non trovato"},404);
 const get=action==="status"||action==="fixture";
 if(r.method!==(get?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(!get&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 let sha,b={};
 if(get||action==="receipt")sha=u.searchParams.get("sha");
 else{
  if(!(r.headers.get("Content-Type")||"").toLowerCase().startsWith("application/json"))return json({error:"JSON richiesto"},415);
  const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
  try{b=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:"JSON non valido"},400)}
  if(!b||typeof b!=="object"||Array.isArray(b))return json({error:"Dati non validi"},400);sha=b.sha;
 }
 if(typeof sha!=="string"||!/^[a-f0-9]{64}$/.test(sha))return json({error:"Riferimento contrattuale non valido"},400);
 if(action==="create"){
  const accepted=await db.prepare("SELECT c.installments FROM lab_contracts c JOIN lab_acceptances a ON a.session_id=c.session_id AND a.sha=c.sha WHERE c.session_id=? AND c.sha=? AND a.kind='TEST_ONLY'").bind(s.id,sha).first();
  if(!accepted||!turboPlan(accepted.installments))return json({error:"Accettazione contrattuale sintetica richiesta"},409);
  const reference="HQSE-TEST-"+(await hashHex(new TextEncoder().encode(s.id+":"+sha))).slice(0,24).toUpperCase();
  await db.batch([db.prepare("INSERT OR IGNORE INTO hqse_lab_payment_cases(session_id,contract_sha,reference,installments) VALUES(?,?,?,?)").bind(s.id,sha,reference,accepted.installments),db.prepare("INSERT OR IGNORE INTO hqse_lab_payment_events(session_id,contract_sha,kind) SELECT session_id,contract_sha,'created' FROM hqse_lab_payment_cases WHERE session_id=? AND contract_sha=?").bind(s.id,sha)]);
  const c=await labPaymentCase(db,s.id,sha);if(!c||c.reference!==reference)return json({error:"Impossibile creare il caso di test"},409);return json(labPaymentView(c,sha));
 }
 const c=await labPaymentCase(db,s.id,sha);if(!c)return json({error:"Caso sintetico non trovato"},404);
 if(action==="preview"){
  if(c.status!=="simulated_confirmed"||!c.receipt_hash)return json({error:"Conferma prima la ricevuta di prova"},409);
  const preview=Object.keys(b).length===4&&settlementPreview(labPaymentView(c,sha),b.asOf,b.paid,b.refundLast);
  return preview?json(preview):json({error:"Verifica data, rate e storno di prova"},400);
 }
 if(action==="status")return json(labPaymentView(c,sha));
 if(action==="fixture")return new Response(labPaymentPdf(c.reference),{headers:{...H,"Content-Type":"application/pdf","Content-Disposition":"attachment; filename=\"HQSE-TEST-ONLY.pdf\"","X-Content-Type-Options":"nosniff"}});
 if(action==="receipt"){
  if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/pdf")return json({error:"Solo PDF sintetico del laboratorio"},415);
  const bytes=await labPaymentRead(r,8192);if(!bytes)return json({error:"File troppo grande per il laboratorio"},413);
  const expected=labPaymentPdf(c.reference),digest=await hashHex(bytes),wanted=await hashHex(expected);
  if(bytes.length!==expected.length||digest!==wanted)return json({error:"File rifiutato: usare esclusivamente il PDF sintetico generato per questo caso. Nessun documento reale viene memorizzato."},422);
  await db.batch([db.prepare("INSERT OR IGNORE INTO hqse_lab_payment_receipts(session_id,contract_sha,sha,bytes) VALUES(?,?,?,?)").bind(s.id,sha,digest,bytes.buffer),db.prepare("UPDATE hqse_lab_payment_cases SET status='receipt_received' WHERE session_id=? AND contract_sha=? AND status='created' AND EXISTS(SELECT 1 FROM hqse_lab_payment_receipts z WHERE z.session_id=? AND z.contract_sha=? AND z.sha=?)").bind(s.id,sha,s.id,sha,digest),db.prepare("INSERT OR IGNORE INTO hqse_lab_payment_events(session_id,contract_sha,kind) SELECT session_id,contract_sha,'receipt_received' FROM hqse_lab_payment_cases WHERE session_id=? AND contract_sha=? AND status IN ('receipt_received','simulated_confirmed')").bind(s.id,sha)]);
  return json(labPaymentView(await labPaymentCase(db,s.id,sha),sha));
 }
 if(action==="simulate"){
  if(b.confirm!==true||!c.receipt_hash||!["receipt_received","simulated_confirmed"].includes(c.status))return json({error:"Ricevuta sintetica e conferma esplicita richieste"},409);
  await db.batch([db.prepare("UPDATE hqse_lab_payment_cases SET status='simulated_confirmed',simulated=CURRENT_TIMESTAMP WHERE session_id=? AND contract_sha=? AND status='receipt_received' AND EXISTS(SELECT 1 FROM hqse_lab_payment_receipts z WHERE z.session_id=? AND z.contract_sha=?)").bind(s.id,sha,s.id,sha),db.prepare("INSERT OR IGNORE INTO hqse_lab_payment_events(session_id,contract_sha,kind) SELECT session_id,contract_sha,'simulated_confirmed' FROM hqse_lab_payment_cases WHERE session_id=? AND contract_sha=? AND status='simulated_confirmed'").bind(s.id,sha)]);
  return json(labPaymentView(await labPaymentCase(db,s.id,sha),sha));
 }
 return json({error:"Operazione sconosciuta"},404)
}
function labPaymentClient(){
 const $=id=>document.getElementById(id),price=$("price"),rate=$("rate"),doc=$("doc"),status=$("status"),file=$("fixtureFile"),ack=$("ack"),specific=$("specific"),accept=$("accept"),generate=$("generate"),payment=$("payment"),download=$("fixtureDownload"),upload=$("upload"),simulate=$("simulate"),summary=$("summary"),schedule=$("schedule");let sha=null,busy=false;
 const fmt=c=>(c/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});
 const note=t=>status.textContent=t;
 async function api(path,body,raw){const options={cache:"no-store"};if(body!==undefined){options.method="POST";options.headers={"Content-Type":raw?"application/pdf":"application/json"};options.body=raw?body:JSON.stringify(body)}const r=await fetch(path,options);let j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non riuscita");return j}
 const endpoint=(action)=>"/api/lab/payment/"+action;
 function updatePrice(){const n=Number(rate.value),m=Math.floor(450000/n),last=450000-m*(n-1);price.textContent=fmt(49700)+" iniziali + "+(n-1)+" × "+fmt(m)+" + ultima "+fmt(last)+" · totale "+fmt(499700)+" · solo test";sha=null;doc.textContent="";ack.checked=false;specific.checked=false;accept.disabled=true;payment.hidden=true;note("");}
 function render(v){summary.textContent="Riferimento "+v.reference+" · Stato: "+({created:"Caso creato",receipt_received:"Ricevuta sintetica registrata",simulated_confirmed:"Conferma SIMULATA"}[v.status]||v.status)+(v.receiptSha?" · SHA-256 "+v.receiptSha:"");schedule.replaceChildren();for(const p of v.schedule){let li=document.createElement("li");li.textContent=p.number+" · "+p.dueDate+" · "+fmt(p.amountCents);schedule.append(li)}download.href=endpoint("fixture")+"?sha="+encodeURIComponent(sha);simulate.disabled=!v.receiptSha||v.status==="simulated_confirmed";payment.hidden=false}
 async function action(fn){if(busy)return;busy=true;generate.disabled=true;rate.disabled=true;note("");try{await fn()}catch(err){note(err.message)}finally{busy=false;generate.disabled=false;rate.disabled=false}}
 rate.oninput=updatePrice;generate.onclick=()=>action(async()=>{updatePrice();await api("/api/start",{});const d=await api("/api/lab/draft",{n:Number(rate.value)});sha=d.sha;doc.textContent=d.text;accept.disabled=false;note("Bozza non sottoscrivibile generata.")});
 accept.onclick=()=>action(async()=>{if(!sha||!ack.checked||!specific.checked)throw Error("Conferma entrambe le dichiarazioni di test.");await api("/api/lab/accept",{sha,ack:true,specific:true});const v=await api(endpoint("create"),{sha});render(v);note("Accettazione sintetica registrata. Scarica il PDF di prova, poi carica lo stesso file.")});
 upload.onclick=()=>action(async()=>{if(!sha||!file.files.length)throw Error("Seleziona il PDF sintetico scaricato da questo caso.");const f=file.files[0];if(f.size>8192)throw Error("Il file supera il limite del laboratorio.");const v=await api(endpoint("receipt")+"?sha="+encodeURIComponent(sha),f,true);render(v);file.value="";note("Integrità del PDF sintetico verificata e registrata.")});
 simulate.onclick=()=>action(async()=>{if(!sha||!confirm("Confermare esclusivamente la simulazione? Nessun bonifico e nessuna iscrizione reale."))return;const v=await api(endpoint("simulate"),{sha,confirm:true});render(v);note("Collaudo completato: nessuna riscossione, nessuna iscrizione, nessuna email reale.")});
 updatePrice();
}
async function p3Fetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 try{
  if(r.method==="GET"&&p==="/laboratorio")return html(P3_LAB_PAGE);
  if(r.method==="GET"&&p==="/lab.js")return new Response("("+labPaymentClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
  if(p.startsWith("/api/lab/payment/"))return await labPaymentApi(r,e);
  const res=await p2Fetch(r,e,ctx);
  if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.12.0-turbo",syntheticPaymentLab:true,commercialEnrollmentEnabled:false});
  return res;
 }catch(err){return json({error:"Operazione di collaudo non riuscita"},500)}
}


async function p4Fetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(r.method==="GET"&&p==="/"){
  const res=await p3Fetch(r,e,ctx);
  if(!res.ok)return res;
  const page=await res.text();
  return html(page.replace("Le risposte sono associate a una sessione di test con cookie tecnico.","Le risposte sono associate a una sessione di test con cookie tecnico. Il collaudo registra anche le tappe tecniche raggiunte (generazione del profilo e dell’anteprima); questi dati vengono eliminati con la sessione. Non sono usati per marketing."));
 }
 const res=await p3Fetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&(p==="/api/profile"||p==="/api/turbo/offer-preview")){
  const id=cookie(r);
  if(id){
   try{
    await e.DB.prepare("INSERT OR IGNORE INTO hqse_funnel_touchpoints(session_id,kind) SELECT id,? FROM sessions WHERE id=? AND test=1 AND updated >= datetime('now','-7 days')").bind(p==="/api/profile"?"profile_generated":"offer_preview_generated",id).run();
   }catch(err){console.warn("HQSE staging milestone write unavailable")}
  }
 }
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.13.0-turbo",conversionMetrics:"private-d1-current-state"});
 return res;
}
async function clientReleaseFetch(r,e,ctx){const res=await p4Fetch(r,e,ctx);if(res.ok&&r.method==="GET"&&new URL(r.url).pathname==="/health")return json({...await res.json(),version:"0.14.0-turbo",publicCopyVersion:"2"});return res;}


const ADMIN_METRIC_FIELDS=["sessions","answered_any","answered_all","profile_generated","dossier_served","dossier_acknowledged","offer_preview_generated","contact_recorded","application_recorded","payment_verification_recorded","enrollment_recorded","lab_draft","lab_accepted","lab_payment_case","lab_receipt","lab_simulated_confirmed"];
function adminSummaryPage(){
return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Pannello amministrativo</title><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.5 system-ui,sans-serif}main{max-width:1100px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section,article{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}h1{font-size:clamp(28px,5vw,42px);line-height:1.15}h2{font-size:24px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}.metric strong{display:block;color:#422693;font-size:30px}button{background:#5940aa;color:#fff;border:0;border-radius:10px;font:inherit;font-weight:650;min-height:44px;padding:10px 16px;cursor:pointer;margin:8px 8px 0 0}button.alt{background:white;color:#422693;border:1px solid #5940aa}input{width:100%;max-width:650px;font:inherit;border:1px solid #8994ac;border-radius:10px;padding:14px}label{display:block;font-weight:650;margin-bottom:8px}.muted{color:#4d5a70}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}table{width:100%;border-collapse:collapse;font-size:15px}th,td{text-align:left;padding:9px 5px;border-bottom:1px solid #dfe4ef}th:not(:first-child),td:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Pannello amministrativo</h1><p class="notice">Accesso riservato. Versione di collaudo, sola lettura. Nessuna operazione di iscrizione, riscossione o modifica dei candidati.</p><section id="login"><h2>Accedi al riepilogo</h2><form id="loginForm"><label for="key">Chiave di accesso temporanea</label><input id="key" name="key" type="password" maxlength="64" autocomplete="off" spellcheck="false" required><p class="muted">La chiave rimane in memoria per la sola scheda. Non viene salvata nel browser né inserita nell'indirizzo della pagina.</p><button type="submit">Accedi</button></form></section><p id="status" role="status" aria-live="polite"></p><section id="dashboard" hidden><section><h2>Richieste per il Master</h2><p>Apri Gmail con la casella dell’erogatore. Le richieste restano nella posta e non entrano nei dati di prova.</p><p><a href="https://mail.google.com/mail/u/0/#search/in%3Ainbox%20is%3Aunread%20subject%3A%22HQSE%20300%20-%20Richiesta%20di%20orientamento%22" target="_blank" rel="noreferrer">Nuove richieste</a> · <a href="https://mail.google.com/mail/u/0/#search/is%3Astarred%20subject%3A%22HQSE%20300%20-%20Richiesta%20di%20orientamento%22" target="_blank" rel="noreferrer">Da ricontattare ★</a> · <a href="https://mail.google.com/mail/u/0/#search/subject%3A%22HQSE%20300%20-%20Richiesta%20di%20orientamento%22" target="_blank" rel="noreferrer">Tutte</a></p><p>Aggiungi una stella in Gmail alle conversazioni da riprendere. Toglila quando hai concluso.</p></section><div><button id="refresh">Aggiorna dati</button><button id="logout" class="alt">Blocca pannello</button></div><p id="updated" class="muted"></p><div id="kpis" class="grid"></div><h2>Stato dei percorsi registrati</h2><p class="muted">Conteggi delle sessioni ancora conservate. I test possono iniziare da tappe diverse; non sono visite storiche né tassi di conversione.</p><table><thead><tr><th scope="col">Indicatore</th><th scope="col">Collaudo</th><th scope="col">Commerciale</th></tr></thead><tbody id="metrics"></tbody></table><h2>Storico per giorno di ingresso</h2><p>Sessioni conservate per data di avvio UTC e tappe raggiunte fino ad oggi. Ultimi 90 giorni. Apri una data per confrontare i due flussi.</p><div id="history"></div>
<h2>Incassi, costi e margine</h2><p>Gli incassi effettivi e i costi contabilizzati non sono disponibili. Le ricevute caricate non dimostrano un accredito. Il margine reale resta indeterminato.</p><h3>Simulazione economica</h3><p>Modifica lo scenario senza salvare dati. Il margine indica il totale dei contratti meno i costi ipotizzati, prima delle imposte.</p>
<form id="scenario" autocomplete="off"><label for="seats">Partecipanti ipotizzati (0–30)</label><input id="seats" type="number" min="0" max="30" step="1" value="0" required><label for="fixed">Costi fissi totali in euro</label><input id="fixed" type="number" min="0" max="10000000" step="0.01" value="0" required><label for="unit">Costo per partecipante in euro</label><input id="unit" type="number" min="0" max="10000000" step="0.01" value="0" required></form><p id="estimate" aria-live="polite"></p><h2>Verifiche di apertura</h2><ul id="gates"></ul></section><p><a href="/">Torna alla pagina pubblica</a></p></main><script src="/admin-view.js" defer></script></body></html>`;
}
function adminSummaryClient(){
const $=id=>document.getElementById(id);
let authenticated=false,busy=false,generation=0;
const note=t=>$("status").textContent=t;
const labels={sessions:"Sessioni conservate",answered_any:"Almeno una risposta",answered_all:"Questionario completo",profile_generated:"Profilo generato",dossier_served:"Dossier aperto",dossier_acknowledged:"Presa visione",offer_preview_generated:"Anteprima proposta",contact_recorded:"Contatto registrato (non verificato)",application_recorded:"Candidatura registrata",payment_verification_recorded:"Registrazione di verifica pagamento",enrollment_recorded:"Iscrizione registrata",lab_draft:"Bozza sintetica",lab_accepted:"Accettazione di prova",lab_payment_case:"Caso pagamento di prova",lab_receipt:"Ricevuta sintetica",lab_simulated_confirmed:"Conferma simulata"};
const el=(tag,text,cls)=>{let x=document.createElement(tag);if(text!==undefined)x.textContent=String(text);if(cls)x.className=cls;return x;};
function lock(message="Pannello bloccato."){
 generation++;authenticated=false;$("key").value="";$("dashboard").hidden=true;$("history").replaceChildren();$("scenario").reset();$("estimate").textContent="";$("login").hidden=false;$("kpis").replaceChildren();$("metrics").replaceChildren();$("gates").replaceChildren();$("updated").textContent="";note(message);
}
function economics(n,fixed,unit){
 const total=n*499700,costs=fixed+n*unit;
 return [total,n*49700,n*450000,costs,total-costs];
}
function estimate(){
 const form=$("scenario");
 if(!form.checkValidity()){$("estimate").textContent="Controlla i partecipanti e i costi. Usa al massimo due decimali per gli importi.";return;}
 const euro=new Intl.NumberFormat("it-IT",{style:"currency",currency:"EUR"});
 const values=economics($("seats").valueAsNumber,Math.round($("fixed").valueAsNumber*100),Math.round($("unit").valueAsNumber*100));
 $("estimate").textContent=["Contratti","Anticipi ipotizzati","Saldi previsti","Costi","Margine stimato"].map((k,i)=>k+" "+euro.format(values[i]/100)).join(" · ");
}
$("scenario").oninput=estimate;
$("scenario").onsubmit=e=>e.preventDefault();
function render(j){
 $("history").replaceChildren();
 for(const day of [...new Set(j.history.map(x=>x.day))]){
  const panel=el("details"),table=el("table"),head=el("tr");
  panel.append(el("summary",day));table.append(el("caption","Tappe per sessione del "+day));
  for(const name of ["Tappa","Test","Reale"]){const th=el("th",name);th.scope="col";head.append(th);}
  table.append(head);
  const rows=j.history.filter(x=>x.day===day);
  for(const [key,label] of Object.entries(labels)){
   const tr=el("tr");
   tr.append(el("td",label),el("td",rows.find(x=>x.mode==="test")?.[key]??0),el("td",key.startsWith("lab_")?"—":rows.find(x=>x.mode==="commercial")?.[key]??0));table.append(tr);
  }
  panel.append(table);$("history").append(panel);
 }
 if(!j.history.length)$("history").textContent="Nessuna sessione nel periodo.";
 $("seats").max=Math.min(30,j.capacity);estimate();
 $("kpis").replaceChildren();for(const [name,v] of [["Posti previsti",j.capacity],["Iscrizioni commerciali",j.metrics.commercial.enrollment_recorded],["Contatti registrati",j.metrics.commercial.contact_recorded],["Sessioni di collaudo",j.metrics.test.sessions]]){
  const card=el("article",undefined,"metric");card.append(el("p",name),el("strong",v));$("kpis").append(card);
 }
 $("metrics").replaceChildren();for(const [field,label] of Object.entries(labels)){const tr=el("tr");tr.append(el("td",label),el("td",j.metrics.test[field]??0),el("td",field.startsWith("lab_")?"—":j.metrics.commercial[field]??0));$("metrics").append(tr);}
 $("gates").replaceChildren();for(const [label,ok] of [["Dossier originale disponibile",j.dossierAvailable],["Iscrizioni commerciali abilitate",j.commercialEnrollmentEnabled],["Accesso attuale di sola lettura",j.readOnly]])$("gates").append(el("li",(ok?"✓ ":"○ ")+label));
 $("updated").textContent="Rilevazione: "+new Date(j.generatedAt).toLocaleString("it-IT")+" · chiave valida fino al "+new Date(j.accessExpiresAt).toLocaleString("it-IT");
 $("dashboard").hidden=false;$("login").hidden=true;note("Dati aggiornati.");
}
async function load(){
 if(busy||!authenticated)return;busy=true;const current=generation;
 try{
  const r=await fetch("/api/admin/summary",{cache:"no-store",credentials:"same-origin",redirect:"error"});
  if(current!==generation)return;
  if(r.status===401||r.status===403){lock("Accesso non autorizzato o scaduto.");return;}
  if(!r.ok)throw Error("Riepilogo non disponibile.");
  const j=await r.json();if(current===generation)render(j);
 }catch(e){if(current===generation){lock("Impossibile aprire il riepilogo. Verifica la connessione e la chiave.");}}finally{busy=false;}
}
async function enter(token){if(busy)return;busy=true;const current=generation;try{const session=token?await window.HQSEAdminAuth.login("viewer",token):await window.HQSEAdminAuth.resume("viewer");if(current===generation)authenticated=!!session;}catch(err){if(current===generation)lock(err.message)}finally{busy=false}if(authenticated)await load();}
$("loginForm").onsubmit=e=>{e.preventDefault();if(busy)return;const token=$("key").value.trim();$("key").value="";if(!/^[a-f0-9]{64}$/.test(token)){lock("Formato della chiave non valido.");return;}void enter(token);};
$("refresh").onclick=()=>void load();$("logout").onclick=()=>{lock();void window.HQSEAdminAuth.logout().catch(err=>note(err.message))};
window.addEventListener("pagehide",()=>{lock("Pannello bloccato.");});
window.addEventListener("hqse-admin-expired",()=>lock("Sessione scaduta. Accedi nuovamente."));window.addEventListener("pageshow",ev=>{if(ev.persisted)void enter()});void enter();
}
async function adminSummaryApi(r,e){
 if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
 try{
  const grant=await adminAccess(r,e.DB,"viewer");
  if(!grant||grant.role!=="viewer"||!Number.isSafeInteger(grant.expires_at)||grant.expires_at<=Math.floor(Date.now()/1000))return json({error:"Accesso non autorizzato"},401,{"WWW-Authenticate":"Bearer"});
  const [rows,cohort,doc]=await Promise.all([e.DB.prepare("SELECT * FROM hqse_funnel_current_metrics ORDER BY mode").all(),e.DB.prepare("SELECT capacity,active FROM cohorts WHERE id=1").first(),documentStatus(e.DB)]);
  if(!cohort||!Number.isSafeInteger(cohort.capacity)||cohort.capacity<0||!Array.isArray(rows.results)||rows.results.length!==2)throw Error("Invalid aggregate");
  const metrics={};
  for(const row of rows.results){
   if(!["test","commercial"].includes(row.mode)||metrics[row.mode])throw Error("Unexpected aggregate mode");
   const safe={};for(const field of ADMIN_METRIC_FIELDS){const n=row[field];if(!Number.isSafeInteger(n)||n<0)throw Error("Invalid metric");safe[field]=n;}metrics[row.mode]=safe;
  }
  if(!metrics.test||!metrics.commercial)throw Error("Missing aggregates");
  const stageSums=ADMIN_METRIC_FIELDS.slice(1).map(k=>"SUM("+(k.startsWith("lab_")?"CASE WHEN f.test=1 THEN f."+k+" ELSE 0 END":"f."+k)+") AS "+k);
  const daily=await e.DB.prepare("SELECT date(s.created) AS day, f.test AS synthetic, COUNT(*) AS sessions, "+stageSums.join(",")+" FROM hqse_funnel_session_flags f JOIN sessions s ON s.id=f.session_id WHERE f.test IN (0,1) AND date(s.created) BETWEEN date('now','-89 days') AND date('now') GROUP BY date(s.created),f.test ORDER BY day DESC,f.test").all();
  const history=daily.results.map(row=>{
   if(!/^\d{4}-\d{2}-\d{2}$/.test(row.day)||![0,1].includes(row.synthetic))throw Error("Invalid day");
   const result={day:row.day,mode:row.synthetic?"test":"commercial"};
   for(const k of ADMIN_METRIC_FIELDS){
    if(!Number.isSafeInteger(row[k])||row[k]<0||row[k]>row.sessions)throw Error("Invalid daily count");
    result[k]=row[k];
   }
   return result;
  });
  const accessAudit=await e.DB.prepare("INSERT INTO hqse_admin_view_audit(grant_id,kind) SELECT id,'summary_viewed' FROM hqse_admin_view_grants WHERE id=? AND role='viewer' AND revoked_at IS NULL AND expires_at>unixepoch()").bind(grant.id).run();if(accessAudit.success!==true||accessAudit.meta?.changes!==1)return json({error:"Accesso non autorizzato"},401);
  if(!await adminAccessCurrent(e.DB,grant))return json({error:"Accesso non autorizzato"},401);
  return json({readOnly:true,environment:"staging",generatedAt:new Date().toISOString(),accessExpiresAt:new Date(grant.expires_at*1000).toISOString(),capacity:cohort.capacity,commercialEnrollmentEnabled:false,dossierAvailable:doc.dossier===true,metrics,history,notice:"Current retained sessions, not historical visitors, not conversion rates. Test branch separate. No personal data."});
 }catch(e){return json({error:"Riepilogo non disponibile"},503);}
}
function admissionInfoPage(){
return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE | Preparati alla candidatura</title><style>body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.6 system-ui,sans-serif}main{max-width:800px;margin:auto;padding:22px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}article{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:15px 0}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}a{color:#4530a0}a.cta{display:inline-block;background:#5940aa;color:white;text-decoration:none;padding:12px 16px;border-radius:10px}li{margin:8px 0}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300 · ELITE 30</p><h1>Preparati alla candidatura</h1><p>Verifica i requisiti e valuta se il percorso è coerente con i tuoi obiettivi professionali.</p><p class="notice"><strong>Candidature commerciali non ancora aperte.</strong> Puoi informarti e preparare il tuo orientamento senza inviare dati personali, firmare o pagare.</p><article><h2>Cosa verificare prima di candidarti</h2><ol><li>Obiettivi, esperienza e disponibilità di tempo.</li><li>Requisiti di accesso dei singoli percorsi e documentazione prevista.</li><li>Calendario, modalità formative, eventuali esoneri e verifiche.</li><li>Condizioni economiche: €4.997 complessivi, con €497 iniziali e saldo di €4.500 in 1–24 rate successive, previa validazione.</li><li>Condizioni contrattuali, tutela e gestione del recesso.</li></ol><p>Il percorso non attribuisce automaticamente qualifiche o incarichi. L'ammissione richiede una verifica individuale.</p></article><p><a class="cta" href="/">Inizia o riprendi l'orientamento</a></p><p><a href="/orientamento">Consulta i sette percorsi e le domande frequenti</a></p></main></body></html>`;
}
async function adminReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(r.method==="GET"&&p==="/admin")return html(adminSummaryPage());
 if(r.method==="GET"&&p==="/admin-view.js")return new Response("("+adminSummaryClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 if(p==="/api/admin/summary")return await adminSummaryApi(r,e);
 if(p.startsWith("/api/admin/"))return json({error:"Percorso non disponibile"},404);
 if(r.method==="GET"&&p==="/candidatura")return html(admissionInfoPage());
 const res=await clientReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&p==="/"){
  const old='<p><a class="linkbutton alt" href="/orientamento">Esplora i sette percorsi e le 100 risposte</a></p><button id="start">Inizia o riprendi il percorso</button>';
  const updated='<div class="grid" aria-label="Scegli il tuo prossimo passo"><div class="tile"><strong>Esplora</strong><p>Scopri contenuti, requisiti, costi e risposte, senza compilare il questionario.</p><a class="linkbutton alt" href="/orientamento">Consulta il programma</a></div><div class="tile"><strong>Valuta</strong><p>Costruisci la tua visione professionale con dieci domande e indicazioni personalizzate.</p><button id="start">Inizia o riprendi il percorso</button></div><div class="tile"><strong>Preparati</strong><p>Verifica i requisiti per la futura candidatura. Le iscrizioni non sono aperte.</p><a class="linkbutton alt" href="/candidatura">Requisiti e candidatura</a></div></div>';
  const page=await res.text();return html(page.replace(old,updated));
 }
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.15.0-turbo",adminSummary:"read-only",customerEntryPoints:3});
 return res;
}


const CANDIDATE_LAB_OPTIONS={"requestKind":[["orientation","Richiedere orientamento"],["future_application","Preparare una futura candidatura"]],"availability":[["under5","Meno di 5 ore/settimana"],["5to10","Da 5 a 10 ore/settimana"],["over10","Più di 10 ore/settimana"],["undecided","Da definire"]],"requirements":[["to_verify","Requisiti da verificare"],["documents_available","Documentazione da esaminare"],["needs_guidance","Ho bisogno di orientamento sui requisiti"]],"contactPreference":[["written","Preferirei un confronto scritto"],["call","Preferirei un colloquio"],["undecided","Da definire"]]};
function candidateLabPage(){
 const labels={requestKind:"Obiettivo della richiesta",availability:"Tempo che intendi dedicare",requirements:"Stato dei requisiti",contactPreference:"Modalità di orientamento preferita"};
 const fields=Object.entries(CANDIDATE_LAB_OPTIONS).map(([k,opts])=>'<label for="'+k+'">'+labels[k]+'</label><select id="'+k+'" name="'+k+'" required><option value="">Seleziona un’opzione</option>'+opts.map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join("")+'</select>').join("");
 return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Candidatura di prova</title><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui,sans-serif}main{max-width:800px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section{background:white;border:1px solid #dfe4ef;border-radius:18px;padding:18px;margin:12px 0}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}label{display:block;font-weight:650;margin:15px 0 6px}select{font:inherit;width:100%;padding:12px;border:1px solid #8994ac;border-radius:10px;background:white}input[type=checkbox]{width:20px;height:20px;vertical-align:middle}button,a.cta{display:inline-block;font:inherit;font-weight:650;background:#5940aa;color:#fff;border:0;border-radius:10px;padding:12px 16px;min-height:44px;text-decoration:none;cursor:pointer;margin:8px 8px 0 0}button:disabled{opacity:.55;cursor:not-allowed}button.alt{background:white;color:#422693;border:1px solid #5940aa}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}dd{margin:0 0 10px}dt{font-weight:650}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Prepara la tua candidatura</h1><p class="notice"><strong>SOLO COLLAUDO.</strong> Questa richiesta è una simulazione. Non inviare dati personali reali. Non sarà inviata alcuna email, non verrà fissato un appuntamento e non verrà assegnato un posto. La verifica dei requisiti e l’ammissione effettiva restano separate.</p><section id="need" hidden><h2>Completa il tuo orientamento</h2><p>Rispondi prima alle dieci domande. Torna poi a questa pagina nella stessa scheda o nello stesso browser.</p><a class="cta" href="/">Inizia o riprendi il percorso</a></section><section id="prepare" hidden><h2>Le tue preferenze</h2><form id="candidateForm" method="post" action="/candidatura-test">'+fields+'<label><input id="ack" type="checkbox" required> Confermo che sto simulando una richiesta, senza inviare dati reali, sottoscrivere o pagare.</label><button id="submit" type="submit">Registra la candidatura di prova</button></form></section><section id="receipt" hidden><h2 id="receiptTitle">Riepilogo della richiesta</h2><p id="reference"></p><dl id="details"></dl><p id="next"></p><button id="withdraw" class="alt" type="button">Ritira la richiesta di prova</button><button id="download" class="alt" type="button">Scarica il riepilogo di prova</button></section><p id="status" role="status" aria-live="polite">Verifica della sessione…</p><p><a href="/candidatura">Requisiti per candidarsi</a> · <a href="/orientamento">Programma e condizioni</a></p></main><script src="/candidate-lab.js" defer></script></body></html>';
}
function candidateLabClient(){
 const el=(tag,text)=>{const a=document.createElement(tag);a.textContent=text;return a};
 const $=id=>document.getElementById(id);
 let current=null,busy=false;
 const labels={requestKind:"Obiettivo della richiesta",availability:"Tempo disponibile",requirements:"Stato dei requisiti",contactPreference:"Modalità preferita"};
 const status=t=>$("status").textContent=t;
 const hide=()=>{for(const id of ["need","prepare","receipt"])$(id).hidden=true};
 async function api(action,body){const r=await fetch("/api/lab/application/"+action,{method:body===undefined?"GET":"POST",headers:body===undefined?{}:{"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",credentials:"same-origin",redirect:"error"});if(r.status===401){hide();$("need").hidden=false;status("È necessario completare l’orientamento di prova.");return null}const j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non riuscita");return j}
 const name=(key,v)=>CANDIDATE_LAB_OPTIONS[key]?.find(x=>x[0]===v)?.[1]||"Non definito";
 function render(j){if(!j)return;hide();current=j.application||null;if(current){$("receipt").hidden=false;$("receiptTitle").textContent=current.status==="withdrawn_test"?"Richiesta di prova ritirata":"Richiesta di prova registrata";$("reference").textContent="Riferimento: "+current.reference;$("details").replaceChildren();for(const [k,l] of Object.entries(labels)){const dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=l;dd.textContent=name(k,current[k]);$("details").append(dt,dd)}$("next").textContent=current.status==="withdrawn_test"?"La richiesta è chiusa. Puoi cancellare la sessione dal percorso principale.":"La futura candidatura richiede verifica individuale dei requisiti, dossier, condizioni definitive e apertura autorizzata. Questa simulazione non produce un’ammissione.";const guide=current.guidance;
 $("details").append(el("dt","Prossimo passo di prova"),el("dd",guide.action),el("dt","Responsabile"),el("dd",guide.owner));
 if(guide.channel)$("details").append(el("dt","Preferenza senza prenotazione"),el("dd",guide.channel));
 $("withdraw").hidden=current.status==="withdrawn_test";status("Riepilogo disponibile.");}else if(j.orientationComplete){$("prepare").hidden=false;status("Scegli esclusivamente preferenze di prova.");}else{$("need").hidden=false;status("Completa prima l’orientamento.");}}
 async function run(fn){if(busy)return;busy=true;$("submit").disabled=true;$("withdraw").disabled=true;try{await fn()}catch(err){status(err.message)}finally{busy=false;$("submit").disabled=false;$("withdraw").disabled=false}}
 $("candidateForm").onsubmit=e=>{e.preventDefault();void run(async()=>{if(!$("ack").checked)throw Error("Conferma la simulazione.");const data=Object.fromEntries(Object.keys(labels).map(k=>[k,$(k).value]));render(await api("submit",{...data,ack:true}));})};
 $("withdraw").onclick=()=>{if(confirm("Ritirare definitivamente la candidatura di prova?"))void run(async()=>render(await api("withdraw",{ack:true})))};
 $("download").onclick=()=>{if(!current)return;const data=["HQSE FREEDOM 300 - RIEPILOGO DI PROVA","Nessuna candidatura reale, ammissione o pagamento.","Riferimento: "+current.reference,"Stato: "+(current.status==="withdrawn_test"?"Ritirata":"Registrata"),...Object.entries(labels).map(([k,l])=>l+": "+name(k,current[k]))].join("\n");const a=document.createElement("a"),url=URL.createObjectURL(new Blob([data],{type:"text/plain;charset=utf-8"}));a.href=url;a.download="HQSE-riepilogo-di-prova.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 void run(async()=>render(await api("status")));
}
function reviewGuidance(row){
 const state=row.status==="withdrawn_test"?"withdrawn":row.state||"pending";
 const channel=row.contact_preference==="written"?"risposta scritta":row.contact_preference==="call"?"colloquio facoltativo":"modalità da concordare";
 const steps={
  pending:["Orientamento","Esaminare i prerequisiti e la disponibilità."],
  needs_information:["Candidato","Preparare i chiarimenti sui requisiti per il confronto con il referente."],
  reviewed:["Orientamento","Valutare il percorso o un’alternativa compatibile con i requisiti."],
  closed:["Nessuno","Pratica conclusa senza ammissione."],
  withdrawn:["Nessuno","Pratica ritirata. Nessun contatto."]
 };
 const [owner,action]=steps[state];
 return {state,owner,action,channel:["withdrawn","closed"].includes(state)?null:channel,admitted:false,booked:false};
}
function candidateLabView(row){
 return row?{guidance:reviewGuidance(row),reference:row.reference,requestKind:row.request_kind,availability:row.availability,requirements:row.requirements,contactPreference:row.contact_preference,status:row.status,created:row.created,withdrawn:row.withdrawn||null}:null;
}
async function candidateLabRow(db,id){
 return await db.prepare("SELECT reference,request_kind,availability,requirements,contact_preference,status,created,withdrawn,(SELECT state FROM hqse_lab_candidate_reviews WHERE session_id=hqse_lab_applications.session_id) AS state FROM hqse_lab_applications WHERE session_id=?").bind(id).first();
}
async function candidateLabApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["status","submit","withdraw"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="status"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if(action!=="status"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 const complete=completeQ(JSON.parse(s.answers));
 const view=async()=>json({test:true,realApplication:false,commercialEnrollmentEnabled:false,orientationComplete:complete,application:candidateLabView(await candidateLabRow(db,s.id))});
 if(action==="status")return await view();
 if(!(r.headers.get("Content-Type")||"").toLowerCase().startsWith("application/json"))return json({error:"JSON richiesto"},415);
 const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
 let b;try{b=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:"Dati non validi"},400)}
 if(!b||typeof b!=="object"||Array.isArray(b)||b.ack!==true)return json({error:"Conferma esplicita di prova richiesta"},400);
 const fields=Object.keys(CANDIDATE_LAB_OPTIONS);
 if(action==="withdraw"){
  if(Object.keys(b).length!==1)return json({error:"Campi non consentiti"},400);
  const old=await candidateLabRow(db,s.id);if(!old)return json({error:"Richiesta di prova non trovata"},404);
  if(old.status==="submitted_test")await db.prepare("UPDATE hqse_lab_applications SET status='withdrawn_test',withdrawn=CURRENT_TIMESTAMP WHERE session_id=? AND status='submitted_test'").bind(s.id).run();
  return await view();
 }
 if(Object.keys(b).length!==fields.length+1||!fields.every(k=>typeof b[k]==="string"&&CANDIDATE_LAB_OPTIONS[k].some(x=>x[0]===b[k])))return json({error:"Usa solo le opzioni di prova proposte"},400);
 if(!complete)return json({error:"Completa prima le dieci domande"},409);
 const reference="HQSE-TEST-"+(await hashHex(new TextEncoder().encode("candidate-lab:"+s.id))).slice(0,24).toUpperCase();
 await db.prepare("INSERT OR IGNORE INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) SELECT id,?,?,?,?,? FROM sessions WHERE id=? AND test=1 AND updated >= datetime('now','-7 days') AND answers=?").bind(reference,b.requestKind,b.availability,b.requirements,b.contactPreference,s.id,s.answers).run();
 const row=await candidateLabRow(db,s.id);
 if(!row)return json({error:"Sessione modificata: riprendi il percorso"},409);
 if(row.status!=="submitted_test"||row.reference!==reference||row.request_kind!==b.requestKind||row.availability!==b.availability||row.requirements!==b.requirements||row.contact_preference!==b.contactPreference)return json({error:"La richiesta di prova esistente non può essere modificata o riaperta"},409);
 return await view();
}
async function candidateLabAdminSummary(r,e){
 const res=await adminSummaryApi(r,e);if(!res.ok)return res;
 try{const j=await res.json();const count=await e.DB.prepare("SELECT COUNT(*) AS total,COALESCE(SUM(a.status='submitted_test'),0) AS submitted,COALESCE(SUM(a.status='withdrawn_test'),0) AS withdrawn FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE s.test=1").first();if(!count||!["total","submitted","withdrawn"].every(k=>Number.isSafeInteger(count[k])&&count[k]>=0)||count.total!==count.submitted+count.withdrawn)throw Error("Invalid counts");return json({...j,applicationTests:{total:count.total,submitted:count.submitted,withdrawn:count.withdrawn}})}catch(err){return json({error:"Riepilogo non disponibile"},503)}
}
async function candidateReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 try{
  if(r.method==="GET"&&p==="/candidatura-test")return html(candidateLabPage());
  if(r.method==="GET"&&p==="/candidate-lab.js")return new Response("const CANDIDATE_LAB_OPTIONS="+JSON.stringify(CANDIDATE_LAB_OPTIONS)+";\n("+candidateLabClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
  if(p.startsWith("/api/lab/application/"))return await candidateLabApi(r,e);
  if(p==="/api/admin/summary")return await candidateLabAdminSummary(r,e);
  if(r.method==="GET"&&p==="/admin-view.js"){
   const js=adminSummaryClient.toString().replace('["Sessioni di collaudo",j.metrics.test.sessions]','["Sessioni di collaudo",j.metrics.test.sessions],["Richieste di prova attive",j.applicationTests.submitted],["Richieste di prova ritirate",j.applicationTests.withdrawn]');
   return new Response("("+js+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
  }
  const res=await adminReleaseFetch(r,e,ctx);
  if(res.ok&&r.method==="GET"&&p==="/candidatura")return html((await res.text()).replace("</main>",'<article><h2>Prova il percorso di candidatura</h2><p>Se hai completato le dieci domande, puoi verificare il flusso di prova senza dati reali, senza inviare comunicazioni e senza assumere impegni.</p><a class="cta" href="/candidatura-test">Apri la candidatura di prova</a></article></main>'));
  if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.16.0-turbo",syntheticApplicationLab:true});
  return res;
 }catch(err){return json({error:"Operazione di collaudo temporaneamente non disponibile"},503)}
}


function dossierSetupPage(){
 return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Installazione riservata</title><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section{background:white;border:1px solid #dfe4ef;border-radius:18px;padding:20px;margin:12px 0}label{display:block;font-weight:650;margin:15px 0 6px}input[type=password],input[type=file]{font:inherit;width:100%;padding:12px;border:1px solid #8994ac;border-radius:10px}button{background:#5940aa;color:#fff;border:0;border-radius:10px;font:inherit;font-weight:650;min-height:44px;padding:12px 16px;cursor:pointer;margin:12px 0}button:disabled{opacity:.55;cursor:not-allowed}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}a{color:#4530a0}progress{width:100%}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Installazione riservata del dossier</h1><p class="notice">Accesso tecnico autorizzato. Il file originale viene accettato soltanto se dimensione e impronta SHA-256 coincidono. Nessun altro documento viene caricato. Nessuna iscrizione o riscossione viene attivata.</p><section><form id="setupForm"><label for="token">Chiave monouso di installazione</label><input id="token" type="password" maxlength="64" autocomplete="off" spellcheck="false" required><label for="dossier">PDF originale (79 pagine)</label><input id="dossier" type="file" accept="application/pdf,.pdf" required><label><input type="checkbox" id="approve" required> Autorizzo la consultazione del dossier originale nell'ambiente di collaudo dopo la verifica di integrità.</label><button id="submit" type="submit">Verifica e installa</button><progress id="progress" hidden aria-label="Installazione in corso"></progress></form><p id="status" role="status" aria-live="polite"></p></section><p><a href="/admin">Torna al pannello amministrativo</a></p></main><script src="/setup.js" defer></script></body></html>`;
}
function dossierSetupClient(){
 const $=id=>document.getElementById(id);
 const status=t=>$("status").textContent=t;
 let busy=false;
 $("setupForm").onsubmit=async ev=>{
  ev.preventDefault();if(busy)return;
  const token=$("token").value.trim(),file=$("dossier").files[0];
  if(!/^[a-f0-9]{64}$/.test(token)||!file||!$("approve").checked){status("Completa la chiave, il file e la conferma.");return;}
  if(file.size!==4095299){status("La dimensione non corrisponde al PDF originale.");return;}
  busy=true;$("submit").disabled=true;$("progress").hidden=false;$("token").value="";
  try{
   status("Verifica locale dell’impronta digitale…");
   const sha=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await file.arrayBuffer()))).map(n=>n.toString(16).padStart(2,"0")).join("");
   if(sha!==DOSSIER_EXPECTED_SHA)throw Error("Il file selezionato non è l’originale autorizzato.");
   status("Trasferimento riservato e verifica del database…");
   const r=await fetch("/api/document-upload/dossier",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/pdf","X-HQSE-Review-Approval":"1"},body:file,cache:"no-store",credentials:"same-origin",redirect:"error"});
   const j=await r.json();if(!r.ok||!j.verified||j.size!==file.size||j.sha!==sha)throw Error(j.error||"Verifica finale non riuscita.");
   $("dossier").value="";$("approve").checked=false;
   status("Installazione riuscita. Originale verificato nel database. Consulta il dossier dopo l’orientamento.");
  }catch(err){status(err.message||"Installazione non riuscita.");}finally{busy=false;$("submit").disabled=false;$("progress").hidden=true;}
 };
}
async function dossierReadStored(db,expected){
 const rows=await db.prepare("SELECT part,bytes FROM document_chunks WHERE kind='dossier' ORDER BY part").all();
 const parts=rows.results||[],count=Math.ceil(expected.size/262144);
 if(parts.length!==count)throw Error("Incomplete stored document");
 const bytes=new Uint8Array(expected.size);let offset=0;
 for(let i=0;i<parts.length;i++){
  const row=parts[i],part=new Uint8Array(row.bytes),len=Math.min(262144,expected.size-offset);
  if(row.part!==i||part.length!==len)throw Error("Invalid stored chunk");
  bytes.set(part,offset);offset+=len;
 }
 if(offset!==expected.size||await hashHex(bytes)!==expected.sha)throw Error("Stored integrity mismatch");
 return count;
}
async function storeCanonicalDossier(db,bytes,expected,grantId){
 if(bytes.length!==expected.size||await hashHex(bytes)!==expected.sha)throw Error("Original integrity mismatch");
 const statements=[db.prepare("INSERT INTO documents(kind,sha,size) SELECT 'dossier',?,? WHERE EXISTS(SELECT 1 FROM hqse_dossier_install_grants WHERE id=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>unixepoch())").bind(expected.sha,expected.size,grantId)];
 for(let i=0,n=0;i<bytes.length;i+=262144,n++){
  const part=bytes.slice(i,i+262144);
  statements.push(db.prepare("INSERT INTO document_chunks(kind,part,bytes) VALUES('dossier',?,?)").bind(n,part.buffer));
 }
 statements.push(db.prepare("UPDATE hqse_dossier_install_grants SET used_at=unixepoch() WHERE id=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>unixepoch()").bind(grantId));
 const batch=await db.batch(statements);
 if(batch.length!==statements.length||batch.some(x=>x.success!==true)||batch[0].meta?.changes!==1||batch[batch.length-1].meta?.changes!==1)throw Error("Install transaction incomplete");
 const count=await dossierReadStored(db,expected);
 const verified=await db.prepare("INSERT INTO hqse_dossier_integrity(kind,sha,size,parts,grant_id) SELECT 'dossier',?,?,?,? WHERE EXISTS(SELECT 1 FROM documents WHERE kind='dossier' AND sha=? AND size=?) AND EXISTS(SELECT 1 FROM hqse_dossier_install_grants WHERE id=? AND used_at IS NOT NULL AND revoked_at IS NULL)").bind(expected.sha,expected.size,count,grantId,expected.sha,expected.size,grantId).run();
 if(!verified.success||verified.meta?.changes!==1)throw Error("Stored verification not recorded");
 return {ok:true,verified:true,kind:"dossier",sha:expected.sha,size:expected.size,parts:count,commercialEnrollmentEnabled:false};
}
async function dossierInstallApi(r,e){
 const u=new URL(r.url),db=e.DB;
 if(r.method!=="POST")return json({error:"Metodo non consentito"},405);
 if(r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 const token=(r.headers.get("Authorization")||"").match(/^Bearer ([a-f0-9]{64})$/)?.[1];
 if(!token)return json({error:"Chiave di installazione non valida"},403);
 if(r.headers.get("X-HQSE-Review-Approval")!=="1")return json({error:"Conferma di consultazione in collaudo richiesta"},400);
 try{
  const digest=await hashHex(new TextEncoder().encode(token));
  const grant=await db.prepare("SELECT id,expires_at FROM hqse_dossier_install_grants WHERE token_hash=? AND used_at IS NULL AND revoked_at IS NULL AND expires_at>unixepoch()").bind(digest).first();
  if(!grant||!Number.isSafeInteger(grant.expires_at)||grant.expires_at<=Math.floor(Date.now()/1000))return json({error:"Chiave di installazione scaduta, utilizzata o non valida"},403);
  const existing=await db.prepare("SELECT kind FROM documents WHERE kind='dossier'").first();
  if(existing)return json({error:"Il dossier è già presente. Per verifiche o ripristino rivolgersi all'amministrazione."},409);
  if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/pdf")return json({error:"PDF richiesto"},415);
  const ex=EXPECTED.dossier,bytes=await labPaymentRead(r,ex.size);
  if(!bytes)return json({error:"Dimensione non canonica"},413);
  if(bytes.length!==ex.size||await hashHex(bytes)!==ex.sha)return json({error:"Dimensione o SHA-256 non corrispondenti all'originale"},422);
  return json(await storeCanonicalDossier(db,bytes,ex,grant.id));
 }catch(err){return json({error:"Installazione non confermata. Il documento resta indisponibile finché l'integrità non è registrata."},503)}
}
async function dossierReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(r.method==="GET"&&p==="/setup-documents")return html(dossierSetupPage());
 if(r.method==="GET"&&p==="/setup.js")return new Response("const DOSSIER_EXPECTED_SHA="+JSON.stringify(EXPECTED.dossier.sha)+";\n("+dossierSetupClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 if(p==="/api/document-upload/dossier")return await dossierInstallApi(r,e);
 if(p.startsWith("/api/document-upload/"))return json({error:"Documento non previsto"},404);
 const res=await candidateReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.17.0-turbo",dossierInstaller:"single-use-verified"});
 return res;
}
export {storeCanonicalDossier};


function reviewLabPage(){
return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Revisione richieste di prova</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.5 system-ui,sans-serif}main{max-width:1000px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section,article{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}button{background:#5940aa;color:#fff;border:0;border-radius:10px;font:inherit;font-weight:650;min-height:44px;padding:10px 16px;cursor:pointer;margin:8px 8px 0 0}button.alt{background:white;color:#422693;border:1px solid #5940aa}button:disabled{opacity:.55;cursor:not-allowed}input,select{width:100%;max-width:650px;font:inherit;border:1px solid #8994ac;border-radius:10px;padding:12px}label{display:block;font-weight:650;margin-bottom:8px}.muted{color:#4d5a70}.ref{font-family:monospace;overflow-wrap:anywhere}dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}dt{font-weight:650}dd{margin:0}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Revisione richieste di prova</h1><p class="notice"><strong>Ambiente di collaudo.</strong> Le decisioni sono esclusivamente sintetiche. Non vengono concessi posti, inviate comunicazioni o verificate identità reali. La chiave di revisione è distinta dall'accesso al riepilogo.</p><section id="login"><h2>Accesso riservato</h2><form id="reviewLogin"><label for="key">Chiave temporanea di revisione</label><input id="key" type="password" maxlength="64" autocomplete="off" spellcheck="false" required><button>Accedi</button></form></section><p id="status" role="status" aria-live="polite"></p><section id="queue" hidden><div><button id="refresh">Aggiorna</button><button class="alt" id="logout">Blocca</button></div><p id="updated" class="muted"></p><label for="filter">Stato della richiesta</label><select id="filter"><option value="all">Tutte</option><option value="pending">Da esaminare</option><option value="needs_information">Da approfondire</option><option value="reviewed">Esaminata</option><option value="closed">Chiusa</option><option value="withdrawn">Ritirata</option></select><div id="rows"></div><button class="alt" id="prev" disabled>Indietro</button><button class="alt" id="next" disabled>Avanti</button></section><p><a href="/admin">Torna al riepilogo amministrativo</a></p></main><script src="/admin-review.js" defer></script></body></html>`;
}
function reviewLabClient(){
 const $=id=>document.getElementById(id),el=(tag,txt,cls)=>{let n=document.createElement(tag);if(txt!==undefined)n.textContent=String(txt);if(cls)n.className=cls;return n};
 let authenticated=false,generation=0,busy=false,page=0;
 const status=t=>$("status").textContent=t;
 const names={pending:"Da esaminare",needs_information:"Da approfondire",reviewed:"Esaminata",closed:"Chiusa",withdrawn:"Ritirata"};
 const nextAction={pending:"Esamina le preferenze e individua i requisiti da verificare.",needs_information:"Prepara le domande di approfondimento; nessun invio automatico.",reviewed:"Documenta il prossimo orientamento, senza ammissione.",closed:"Nessuna ulteriore azione di prova.",withdrawn:"Rispetta il ritiro. Nessun contatto."};
 const labels={requestKind:"Obiettivo",availability:"Tempo",requirements:"Requisiti dichiarati",contactPreference:"Modalità"};
 const opts={requestKind:{orientation:"Orientamento",future_application:"Futura candidatura"},availability:{under5:"Meno di 5 ore/settimana","5to10":"5–10 ore/settimana",over10:"Più di 10 ore/settimana",undecided:"Da definire"},requirements:{to_verify:"Da verificare",documents_available:"Documentazione da esaminare",needs_guidance:"Orientamento necessario"},contactPreference:{written:"Scritto",call:"Colloquio",undecided:"Da definire"}};
 function lock(t="Pannello bloccato."){generation++;authenticated=false;page=0;$("key").value="";$("rows").replaceChildren();$("queue").hidden=true;$("login").hidden=false;$("updated").textContent="";status(t);}
 async function api(path,body){const r=await fetch("/api/admin/review/"+path,{method:body===undefined?"GET":"POST",headers:body===undefined?{}:{"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",credentials:"same-origin",redirect:"error"});if(r.status===401||r.status===403){lock("Accesso scaduto o non autorizzato.");return null}const j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non riuscita.");return j;}
 function render(j){$("rows").replaceChildren();$("updated").textContent="Pagina "+(j.page+1)+" · chiave valida fino al "+new Date(j.accessExpiresAt).toLocaleString("it-IT");if(!j.rows.length)$("rows").append(el("p","Nessuna richiesta di prova per questo filtro."));for(const row of j.rows){const card=el("article"),dl=el("dl");card.append(el("h3",names[row.state]),el("p",row.reference,"ref"));for(const [k,l] of Object.entries(labels)){let box=el("div");box.append(el("dt",l),el("dd",opts[k][row[k]]||"Da verificare"));dl.append(box)}card.append(dl,el("p","Responsabile · "+row.guidance.owner),el("p","Prossima azione: "+nextAction[row.state]),el("p","Revisione "+row.revision+" · "+row.created,"muted"));const history=el("details"),sum=el("summary","Ultime 10 revisioni"),historyList=el("ol");history.append(sum,historyList);for(const h of row.history)historyList.append(el("li",names[h.state]+" · revisione "+h.revision+" · "+h.created));if(!row.history.length)historyList.append(el("li","Nessuna revisione registrata."));card.append(history);if(row.state!=="closed"&&row.state!=="withdrawn"){for(const state of ["needs_information","reviewed","closed"]){if(state===row.state)continue;const b=el("button",names[state],state==="closed"?"alt":"");b.type="button";b.onclick=()=>{if(state==="closed"&&!confirm("Chiudere definitivamente questa richiesta di prova?"))return;void run(async()=>{const result=await api("transition",{reference:row.reference,revision:row.revision,state});if(result){await load();status("Revisione di prova registrata.");}})};card.append(b)}}$("rows").append(card)}$("prev").disabled=j.page===0;$("next").disabled=!j.hasNext;$("queue").hidden=false;$("login").hidden=true;status("Dati di collaudo aggiornati.");}
 async function load(){const current=generation;const j=await api("queue?page="+page+"&state="+encodeURIComponent($("filter").value));if(j&&generation===current)render(j)}
 async function run(fn){if(busy||!authenticated)return;busy=true;const current=generation;try{await fn()}catch(err){if(current===generation){status(err.message);if($("queue").hidden)lock(err.message)}}finally{busy=false}}
 async function enter(token){if(busy)return;busy=true;const current=generation;try{const session=token?await window.HQSEAdminAuth.login("reviewer",token):await window.HQSEAdminAuth.resume("reviewer");if(current===generation)authenticated=!!session;}catch(err){if(current===generation)lock(err.message)}finally{busy=false}if(authenticated)await run(load);}
 $("reviewLogin").onsubmit=e=>{e.preventDefault();if(busy)return;const token=$("key").value.trim();$("key").value="";if(!/^[a-f0-9]{64}$/.test(token)){lock("Formato chiave non valido.");return;}page=0;void enter(token)};
 $("refresh").onclick=()=>void run(load);$("logout").onclick=()=>{lock();void window.HQSEAdminAuth.logout().catch(err=>status(err.message))};$("filter").onchange=()=>{if(!busy){page=0;void run(load)}};$("prev").onclick=()=>{if(!busy&&page>0){page--;void run(load)}};$("next").onclick=()=>{if(!busy){page++;void run(load)}};window.addEventListener("pagehide",()=>lock());window.addEventListener("hqse-admin-expired",()=>lock("Sessione scaduta. Accedi nuovamente."));window.addEventListener("pageshow",ev=>{if(ev.persisted)void enter()});void enter();
}
async function reviewLabGrant(r,db){
 return adminAccess(r,db,"reviewer");
}
async function reviewLabApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["queue","transition"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="queue"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(action==="transition"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
  const g=await reviewLabGrant(r,db);if(!g)return json({error:"Accesso non autorizzato"},401,{"WWW-Authenticate":"Bearer"});
  if(action==="queue"){
   const pageText=u.searchParams.get("page")??"0",state=u.searchParams.get("state")??"all";
   if(!/^(?:0|[1-9]\d{0,2})$/.test(pageText)||!["all","pending","needs_information","reviewed","closed","withdrawn"].includes(state)||[...u.searchParams.keys()].some(k=>!["page","state"].includes(k)))return json({error:"Filtro non valido"},400);
   const page=Number(pageText);
   const result=await db.prepare("WITH q AS (SELECT a.session_id,a.reference,a.request_kind,a.availability,a.requirements,a.contact_preference,a.created,CASE WHEN a.status='withdrawn_test' THEN 'withdrawn' ELSE COALESCE(v.state,'pending') END state,COALESCE(v.revision,0) revision FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id LEFT JOIN hqse_lab_candidate_reviews v ON v.session_id=a.session_id WHERE s.test=1) SELECT reference,request_kind,availability,requirements,contact_preference,created,state,revision,COALESCE((SELECT json_group_array(json_object('state',h.state,'revision',h.revision,'created',h.created)) FROM (SELECT state,revision,created FROM hqse_lab_review_events WHERE session_id=q.session_id ORDER BY revision DESC LIMIT 10) h),'[]') history FROM q WHERE (?='all' OR state=?) ORDER BY CASE state WHEN 'pending' THEN 0 WHEN 'needs_information' THEN 1 WHEN 'reviewed' THEN 2 WHEN 'closed' THEN 3 ELSE 4 END,created DESC,reference LIMIT 51 OFFSET ?").bind(state,state,page*50).all();
   const audit=await db.prepare("INSERT INTO hqse_lab_review_reads(grant_id) SELECT id FROM hqse_lab_review_grants WHERE id=? AND revoked_at IS NULL AND expires_at>unixepoch()").bind(g.id).run();
   if(!audit.success||audit.meta?.changes!==1||!await adminAccessCurrent(db,g))return json({error:"Accesso non autorizzato"},401);
   const rows=result.results.slice(0,50).map(a=>({guidance:reviewGuidance(a),reference:a.reference,requestKind:a.request_kind,availability:a.availability,requirements:a.requirements,contactPreference:a.contact_preference,created:a.created,state:a.state,revision:a.revision,history:JSON.parse(a.history)}));
   return json({test:true,commercialEnrollmentEnabled:false,page,hasNext:result.results.length>50,accessExpiresAt:new Date(g.expires_at*1000).toISOString(),rows});
  }
  if(u.search)return json({error:"Parametri non consentiti"},400);
  if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
  const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
  let b;try{b=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:"Dati non validi"},400)}
  if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).length!==3||typeof b.reference!=="string"||!/^HQSE-TEST-[A-F0-9]{24}$/.test(b.reference)||!Number.isSafeInteger(b.revision)||b.revision<0||b.revision>100000||!["needs_information","reviewed","closed"].includes(b.state))return json({error:"Decisione di prova non valida"},400);
  let update;
  const sessionClause=g.session_hash?" AND EXISTS(SELECT 1 FROM hqse_admin_sessions WHERE token_hash=? AND role='reviewer' AND grant_id=? AND revoked_at IS NULL AND expires_at>unixepoch())":"",sessionArgs=g.session_hash?[g.session_hash,g.id]:[];
  if(b.revision===0)update=await db.prepare("INSERT INTO hqse_lab_candidate_reviews(session_id,state,revision,grant_id) SELECT a.session_id,?,1,? FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.reference=? AND a.status='submitted_test' AND s.test=1 AND EXISTS(SELECT 1 FROM hqse_lab_review_grants WHERE id=? AND revoked_at IS NULL AND expires_at>unixepoch())"+sessionClause+" ON CONFLICT(session_id) DO NOTHING RETURNING state,revision").bind(b.state,g.id,b.reference,g.id,...sessionArgs).all();
  else update=await db.prepare("UPDATE hqse_lab_candidate_reviews SET state=?,revision=revision+1,grant_id=?,updated=CURRENT_TIMESTAMP WHERE revision=? AND state<>'closed' AND state<>? AND session_id IN (SELECT a.session_id FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.reference=? AND a.status='submitted_test' AND s.test=1) AND EXISTS(SELECT 1 FROM hqse_lab_review_grants WHERE id=? AND revoked_at IS NULL AND expires_at>unixepoch())"+sessionClause+" RETURNING state,revision").bind(b.state,g.id,b.revision,b.state,b.reference,g.id,...sessionArgs).all();
  if(!update.success||update.results?.length!==1||update.results[0].state!==b.state||update.results[0].revision!==b.revision+1)return json({error:"Richiesta già modificata, chiusa, ritirata o non disponibile. Aggiorna la coda."},409);
  return json({test:true,commercialEnrollmentEnabled:false,reference:b.reference,revision:b.revision+1,state:b.state});
 }catch(err){return json({error:"Revisione di prova non disponibile"},503)}
}
async function crmReviewReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(r.method==="GET"&&p==="/admin/candidature")return html(reviewLabPage());
 if(r.method==="GET"&&p==="/admin-review.js")return new Response("("+reviewLabClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 if(p.startsWith("/api/admin/review/"))return await reviewLabApi(r,e);
 const res=await dossierReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&p==="/admin")return html((await res.text()).replace('<p><a href="/">Torna alla pagina pubblica</a></p>','<p><a href="/admin/candidature">Revisione richieste di prova (chiave dedicata)</a></p><p><a href="/">Torna alla pagina pubblica</a></p>'));
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.18.1-turbo",syntheticReviewQueue:true});
 return res;
}


const PWA_PALETTE=[[252,252,255],[20,36,58],[89,64,170],[255,75,87],[255,155,50],[255,215,64],[34,199,124],[48,184,235],[102,89,245],[190,74,233]];
const PWA_GLYPHS={"H":["10001","10001","10001","11111","10001","10001","10001"],"Q":["01110","10001","10001","10001","10101","10010","01101"],"S":["01111","10000","10000","01110","00001","00001","11110"],"E":["11111","10000","10000","11110","10000","10000","11111"]};
const PWA_SERVICE_WORKER="const OFFLINE=\"<!doctype html><html lang=\\\"it\\\"><head><meta charset=\\\"utf-8\\\"><meta name=\\\"viewport\\\" content=\\\"width=device-width,initial-scale=1\\\"><title>HQSE | Connessione assente</title><style>body{margin:0;background:#f8f9fd;color:#14243a;font:18px/1.6 system-ui,sans-serif}main{max-width:620px;margin:12vh auto;padding:24px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}a{display:inline-block;background:#5940aa;color:#fff;border-radius:10px;padding:12px 20px;text-decoration:none;font-weight:650}</style></head><body><main><div class=\\\"rain\\\"></div><p>HQSE FREEDOM 300</p><h1>Connessione non disponibile</h1><p>Ricollegati a Internet per riprendere il percorso. Per proteggere i tuoi dati, questionari, documenti, candidature e operazioni riservate non sono disponibili offline. Nessun invio viene accodato automaticamente.</p><a href=\\\"/\\\">Riprova</a></main></body></html>\";\nconst PUBLIC_NAV=new Set([\"/\",\"/orientamento\",\"/candidatura\"]);\nself.addEventListener(\"install\",event=>event.waitUntil(self.skipWaiting()));\nself.addEventListener(\"activate\",event=>event.waitUntil(self.clients.claim()));\nself.addEventListener(\"fetch\",event=>{\n const r=event.request,u=new URL(r.url);\n if(r.method!==\"GET\"||r.mode!==\"navigate\"||u.origin!==self.location.origin||!PUBLIC_NAV.has(u.pathname))return;\n event.respondWith(fetch(r,{cache:\"no-store\"}).catch(()=>new Response(OFFLINE,{status:503,headers:{\"Content-Type\":\"text/html; charset=utf-8\",\"Cache-Control\":\"no-store\",\"X-Content-Type-Options\":\"nosniff\",\"Content-Security-Policy\":\"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'\",\"Referrer-Policy\":\"no-referrer\"}})));\n});\n";
function pwaCrc(bytes){let crc=0xffffffff;for(const n of bytes){crc^=n;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}return (crc^0xffffffff)>>>0}
function pwaPngChunk(name,data){const label=new TextEncoder().encode(name),out=new Uint8Array(12+data.length),v=new DataView(out.buffer);v.setUint32(0,data.length);out.set(label,4);out.set(data,8);v.setUint32(8+data.length,pwaCrc(out.subarray(4,8+data.length)));return out}
async function pwaIcon(size){
 const grid=new Uint8Array(64*64),scale=size/64;
 for(let y=10;y<54;y++)for(let x=10;x<54;x++){if(x===10||x===53||y===10||y===53)grid[y*64+x]=2;}
 for(const [index,ch] of Array.from("HQSE").entries())for(let y=0;y<7;y++)for(let x=0;x<5;x++)if(PWA_GLYPHS[ch][y][x]==="1"){const gx=10+index*11+x*2,gy=23+y*2;for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++)grid[(gy+dy)*64+gx+dx]=1;}
 const rainbow=[3,4,5,6,7,8,9];for(let y=42;y<45;y++)for(let x=11;x<53;x++)grid[y*64+x]=rainbow[Math.floor((x-11)/6)];
 const raw=new Uint8Array((size+1)*size);for(let y=0;y<size;y++){const base=y*(size+1)+1;for(let x=0;x<64;x++)raw.fill(grid[Math.floor(y/scale)*64+x],base+x*scale,base+(x+1)*scale);}
 const compressed=new Uint8Array(await new Response(new Response(raw).body.pipeThrough(new CompressionStream("deflate"))).arrayBuffer());
 const ihdr=new Uint8Array(13),view=new DataView(ihdr.buffer);view.setUint32(0,size);view.setUint32(4,size);ihdr[8]=8;ihdr[9]=3;
 const chunks=[new Uint8Array([137,80,78,71,13,10,26,10]),pwaPngChunk("IHDR",ihdr),pwaPngChunk("PLTE",new Uint8Array(PWA_PALETTE.flat())),pwaPngChunk("IDAT",compressed),pwaPngChunk("IEND",new Uint8Array())];
 const out=new Uint8Array(chunks.reduce((n,x)=>n+x.length,0));let off=0;for(const chunk of chunks){out.set(chunk,off);off+=chunk.length;}return out;
}
async function pwaReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(r.method==="GET"&&p==="/manifest.json")return new Response(JSON.stringify({id:"/",name:"HQSE FREEDOM 300",short_name:"HQSE",lang:"it",start_url:"/",scope:"/",display:"standalone",background_color:"#f8f9fd",theme_color:"#ffffff",icons:[{src:"/icons/hqse-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/hqse-512.png",sizes:"512x512",type:"image/png",purpose:"any maskable"}]}),{headers:{...H,"Content-Type":"application/manifest+json; charset=utf-8"}});
 if(r.method==="GET"&&(p==="/icons/hqse-192.png"||p==="/icons/hqse-512.png")){
  const image=await pwaIcon(p.includes("192")?192:512);return new Response(image,{headers:{...H,"Cache-Control":"public, max-age=86400","Content-Type":"image/png"}});
 }
 if(r.method==="GET"&&p==="/sw.js")return new Response(PWA_SERVICE_WORKER,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8","Service-Worker-Allowed":"/"}});
 const res=await crmReviewReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.19.0-turbo",pwaIconSizes:[192,512],pwaOfflineMode:"public-navigation-only-no-storage"});
 return res;
}


const HQSE_MASTERCLASS={"title":"Come costruire una professione nel settore HQSE","minutes":60,"format":"autoguided","lessons":[{"title":"Il lavoro HQSE: distinguere ambiti e responsabilità","minutes":10,"goal":"Riconoscere quattro aree di attività e i limiti di un percorso formativo.","reading":["Salute e sicurezza, qualità e ambiente si incontrano nei processi aziendali. Chi lavora in questi ambiti può occuparsi di organizzazione, raccolta delle evidenze, comunicazione, procedure e formazione, nei limiti del ruolo e dei requisiti posseduti.","Distinguere il compito dalla responsabilità: preparare un inventario documentale non è assumere un incarico riservato. Ogni attività deve essere assegnata a una persona competente e autorizzata.","Una formazione può aumentare la preparazione, ma non attribuisce da sola tutti i ruoli, le autorizzazioni o le qualifiche professionali."],"example":"Caso illustrativo: un'impresa vuole riordinare il proprio processo di aggiornamento formativo. Si possono rilevare le informazioni mancanti, definire il responsabile della verifica e concordare una consegna; non si deve attestare autonomamente la conformità senza titolo e incarico.","exercise":"Dedica 5 minuti a scrivere due attività che ti interessano, un limite da rispettare e una competenza da approfondire."},{"title":"Leggere le opportunità del mercato","minutes":10,"goal":"Interpretare una fonte occupazionale senza trasformarla in una promessa.","reading":["Il Sistema Informativo Excelsior riporta per i tecnici della sicurezza sul lavoro 4.980 entrate programmate nel 2025, con difficoltà di reperimento del 58%. Si tratta di dati riferiti a una professione e a un periodo specifici, non di posti oggi aperti o riservati ai partecipanti.","Una difficoltà di reperimento può dipendere da competenze richieste, esperienza, luogo, condizioni del lavoro e disponibilità. Non è il tasso di successo di un corso.","Per verificare le tue possibilità, seleziona un settore, osserva richieste professionali pubbliche, annota i requisiti ricorrenti e confrontali con le tue competenze effettive."],"example":"Caso illustrativo: tre annunci per un ruolo tecnico richiedono esperienze differenti. Non basta leggere il titolo della posizione: si confrontano responsabilità, titoli ed esperienza richiesti.","exercise":"Dedica 5 minuti a individuare un settore di interesse e tre requisiti che vorresti verificare tramite fonti aggiornate."},{"title":"Il punto di partenza e i sette percorsi","minutes":10,"goal":"Collegare le tue priorità al programma, senza confondere ore e qualifiche.","reading":["Il programma HQSE FREEDOM 300 comprende RSPP A (28 ore), B comune (48), C (24), HSE Management (40), CSP/CSE (120), Formatori SSL (24) e Formatori HACCP (16): 300 ore nominali totali.","Specializzazioni, esoneri, condizioni di accesso, modalità di erogazione e validità devono essere verificati individualmente. Il modulo B comune non include automaticamente le specializzazioni eventualmente richieste.","Scegli quali attività desideri approfondire, poi individua la documentazione che possiedi e le informazioni mancanti. Non assumere impegni finché i requisiti e il calendario non sono chiari."],"example":"Caso illustrativo: un tecnico desidera approfondire il coordinamento della sicurezza. Prima di scegliere il corso, verifica i titoli, l'esperienza e le condizioni applicabili con il soggetto competente.","exercise":"Dedica 5 minuti a costruire tre colonne: competenze possedute, competenze da sviluppare, requisiti da verificare."},{"title":"Laboratorio: progettare un servizio circoscritto","minutes":10,"goal":"Descrivere una consegna professionale senza superare i limiti del ruolo.","reading":["Ogni servizio dovrebbe avere un destinatario, un risultato, un perimetro, un responsabile e un criterio di accettazione.","Parti da un'esigenza concreta, non da una promessa generica. Definisci cosa raccogliere, cosa consegnare e quali decisioni restano al cliente o al professionista incaricato.","Per valutare la sostenibilità, stima tempo, costi, collaborazione necessaria e condizioni di consegna. L'incarico effettivo richiede verifica dei requisiti e accordi appropriati."],"example":"Caso illustrativo: preparare una scheda di raccolta delle scadenze formative, indicando le informazioni mancanti e chi dovrà verificarle. Non sostituisce una verifica di conformità o una consulenza riservata.","exercise":"Dedica 7 minuti alla scheda servizio: bisogno, risultato, inclusioni, esclusioni, evidenze, responsabile, tempo, criterio di accettazione."},{"title":"La roadmap personale e la sostenibilità","minutes":10,"goal":"Individuare il prossimo passo, il tempo disponibile e il costo sostenibile.","reading":["Una roadmap professionale è un piano da aggiornare, non una scadenza garantita di successo. Inizia con i requisiti, prosegui con la preparazione e verifica periodicamente le evidenze di ciò che sai fare.","Valuta il tempo che puoi dedicare senza trascurare lavoro, riposo e impegni. Distingui formazione, esercitazioni e attività di accompagnamento.","La proposta HQSE prevede una roadmap a 36 mesi e 12 ore di mentoring in tre mesi, soggetti a condizioni e disponibilità da verificare. Non garantisce incarichi, occupazione o reddito."],"example":"Caso illustrativo: nei primi 30 giorni si verificano requisiti e calendario; nei 60 successivi si definiscono obiettivi e materiali. Le date effettive dipendono dal percorso concordato.","exercise":"Dedica 5 minuti a scrivere un obiettivo a 30 giorni, una risorsa, due finestre di studio settimanali e una data di revisione."},{"title":"Decidere con informazioni complete","minutes":10,"goal":"Verificare costi, limiti, condizioni e prossima azione.","reading":["La proposta indicativa prevede un prezzo complessivo di 4.997 euro: 497 euro iniziali e 4.500 euro di saldo, con simulazione da 1 a 24 rate. Le condizioni definitive e la possibilità di iscrizione devono essere validate prima dell'acquisto.","Confronta il programma con alternative pertinenti, verifica requisiti, calendario, servizi inclusi e condizioni applicabili. Non interpretare le stime del valore come un risparmio garantito.","L'orientamento è facoltativo e non è una candidatura, un contratto o una prenotazione. Puoi scegliere di approfondire, rimandare o non proseguire."],"example":"Caso illustrativo: una persona non dispone ancora della documentazione necessaria. Il passo utile è chiarire i requisiti, non versare una quota.","exercise":"Dedica 5 minuti a compilare la checklist finale e rispondere alle domande di autoverifica. Consulta il programma soltanto se desideri approfondire."}],"questions":[{"q":"Un attestato di partecipazione attribuisce automaticamente tutti i ruoli professionali?","a":["Sì, se il percorso è lungo","No, occorre verificare i requisiti specifici","Sì, se è presente mentoring"],"correct":1,"why":"Ruolo, qualificazione, formazione ed esperienza devono essere verificati separatamente."},{"q":"Il 58% di difficoltà di reperimento Excelsior indica la probabilità individuale di trovare lavoro?","a":["No, è un indicatore aggregato riferito al 2025","Sì, è la probabilità per ogni partecipante","Sì, ma soltanto per chi è iscritto"],"correct":0,"why":"Il dato non misura la probabilità individuale né la qualità di un corso."},{"q":"Il totale di 300 ore nominali include automaticamente ogni specializzazione?","a":["Sì","Dipende soltanto dal prezzo","No, le condizioni dei singoli moduli vanno verificate"],"correct":2,"why":"Il B comune non include automaticamente le specializzazioni eventualmente necessarie."},{"q":"Quale elemento rende un servizio più verificabile?","a":["Una promessa di risultato generica","Una consegna con perimetro, responsabile e criterio di accettazione","Un titolo commerciale accattivante"],"correct":1,"why":"Una consegna definita consente di concordare e controllare il lavoro."},{"q":"La roadmap di 36 mesi equivale a 36 mesi di mentoring?","a":["No: il mentoring previsto è di 12 ore in tre mesi","Sì, sempre","Sì, quando il prezzo è rateizzato"],"correct":0,"why":"Roadmap e mentoring sono due elementi distinti."},{"q":"Quando è appropriato assumere un impegno economico?","a":["Prima di leggere le condizioni","Quando si teme di perdere il posto","Dopo verifica di requisiti, condizioni e sostenibilità"],"correct":2,"why":"Una decisione informata richiede condizioni chiare e libertà di scelta."}],"worksheet":[["Punto di partenza","Attività svolte, competenze dimostrabili, documenti disponibili."],["Obiettivo professionale","Un'attività circoscritta che desideri approfondire."],["Mercato","Settore, fonte pubblica, tre requisiti ricorrenti, data della verifica."],["Requisiti","Titolo, esperienza, condizioni da verificare e soggetto competente."],["Scheda servizio","Bisogno, risultato, inclusioni, esclusioni, evidenze, responsabilità, criterio di accettazione."],["Piano di studio","Finestre settimanali realistiche, obiettivo a 30 giorni, risorse, data di revisione."],["Decisione","Domande ancora aperte, costo sostenibile, prossimo passo oppure scelta di non procedere."]],"source":{"name":"Unioncamere, Excelsiorienta — professioni, dati 2025","url":"https://excelsior.unioncamere.net/sites/default/files/pubblicazioni/2025/Laureati_e_lavoro.pdf#page=266"},"commercialEnrollmentEnabled":false};
function masterclassPage(){
 const d=HQSE_MASTERCLASS,esc=escP2;
 const lessons=d.lessons.map((l,i)=>'<section id="lezione-'+(i+1)+'"><p class="eyebrow">'+String(i+1).padStart(2,"0")+' · '+l.minutes+' minuti suggeriti</p><h2>'+esc(l.title)+'</h2><p><strong>Obiettivo:</strong> '+esc(l.goal)+'</p>'+l.reading.map(p=>'<p>'+esc(p)+'</p>').join("")+'<div class="example">'+esc(l.example)+'</div><p><strong>Esercizio:</strong> '+esc(l.exercise)+'</p><label class="complete"><input type="checkbox" class="lesson-check"> Ho terminato questa tappa</label></section>').join("");
 const quiz=d.questions.map((q,i)=>'<fieldset><legend>'+String(i+1)+'. '+esc(q.q)+'</legend>'+q.a.map((a,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join("")+'<p class="feedback" id="feedback-'+i+'" aria-live="polite"></p></fieldset>').join("");
 const sheet=d.worksheet.map(([name,guide],i)=>'<label for="work-'+i+'">'+esc(name)+'</label><p class="hint">'+esc(guide)+'</p><textarea id="work-'+i+'" rows="3" maxlength="800" placeholder="Appunti di lavoro non personali"></textarea>').join("");
 return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Masterclass orientativa</title><link rel="manifest" href="/manifest.json"><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.65 system-ui,sans-serif}main{max-width:900px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}h1{font-size:clamp(2rem,6vw,3rem);line-height:1.15}h2{font-size:1.45rem;line-height:1.3}section,fieldset{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0;min-width:0}.example{padding:14px;border-left:4px solid #5940aa;background:#f5f2ff}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}.eyebrow{font-weight:750;color:#5143bd}.hint{font-size:15px;color:#4d5a70;margin:4px 0 8px}label{display:block;margin:10px 0 4px;font-weight:600}textarea{width:100%;font:inherit;border:1px solid #8994ac;border-radius:10px;padding:10px;resize:vertical}button,a.cta{display:inline-block;background:#5940aa;color:#fff;border:0;border-radius:10px;min-height:44px;padding:12px 16px;font:inherit;font-weight:650;cursor:pointer;text-decoration:none;margin:8px 8px 0 0}a{color:#4530a0}input[type=checkbox],input[type=radio]{width:20px;height:20px;vertical-align:middle}progress{width:100%}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}nav a{margin-right:12px}legend{font-weight:700}fieldset label{font-weight:400}.feedback{color:#344256}@media print{body{background:white;font-size:12pt}button,nav,.complete,progress,.cta{display:none!important}section,fieldset{break-inside:avoid;border:1px solid #ccc}}</style></head><body><main><div class="rain"></div><p class="eyebrow">HQSE FREEDOM 300 · 60 MINUTI</p><h1>'+esc(d.title)+'</h1><p>Un percorso orientativo autoguidato in sei tappe, con esercitazione, scheda operativa e autoverifica. Il tempo è indicativo; puoi leggere e svolgere gli esercizi al tuo ritmo.</p><p class="notice"><strong>Ambiente di collaudo.</strong> Non è un corso abilitante, non rilascia attestati e non comporta iscrizione. Non inserire dati personali reali o informazioni riservate. Le tue annotazioni restano nella pagina: non vengono trasmesse o conservate dall’app.</p><nav aria-label="Indice masterclass">'+d.lessons.map((_,i)=>'<a href="#lezione-'+(i+1)+'">Tappa '+(i+1)+'</a>').join("")+'<a href="#scheda">Scheda operativa</a><a href="#quiz">Autoverifica</a></nav><p id="progressLabel" role="status" aria-live="polite">0 di 6 tappe completate</p><progress id="progress" value="0" max="6" aria-label="Tappe completate"></progress>'+lessons+'<p>Fonte del dato 2025: <a href="'+esc(d.source.url)+'" target="_blank" rel="noopener noreferrer">'+esc(d.source.name)+'</a>. Il dato non è un indicatore di assunzione individuale.</p><section id="scheda"><h2>La tua scheda operativa</h2><p>Usa questi spazi per annotare esempi non personali; scarica una copia locale prima di chiudere la pagina.</p>'+sheet+'<button type="button" id="export-work">Scarica scheda di lavoro</button><button type="button" id="clear-work">Svuota scheda</button></section><section id="quiz"><h2>Autoverifica</h2><p>Sei domande orientative. Non è un esame o una certificazione.</p><form id="quizForm">'+quiz+'<button type="submit">Verifica le risposte</button></form><p id="score" role="status" aria-live="polite"></p></section><section><h2>Scegli il prossimo passo</h2><p>Puoi consultare programma, requisiti e condizioni senza impegno oppure interrompere qui il percorso.</p><a class="cta" href="/orientamento">Consulta il programma</a><a class="cta" href="/candidatura">Verifica i requisiti</a><p><a href="/">Torna all’orientamento</a></p></section></main><script src="/masterclass.js" defer></script></body></html>';
}
function masterclassClient(){
 const $=id=>document.getElementById(id);
 const checks=[...document.querySelectorAll(".lesson-check")];
 const progress=()=>{const n=checks.filter(x=>x.checked).length;$("progress").value=n;$("progressLabel").textContent=n+" di 6 tappe completate";};
 checks.forEach(x=>x.addEventListener("change",progress));
 $("quizForm").addEventListener("submit",e=>{e.preventDefault();const answers=new FormData(e.target);let score=0,done=0;MC_QUESTIONS.forEach((q,i)=>{const a=answers.get("q"+i),selected=a===null?null:Number(a);if(selected!==null)done++;const correct=selected===q.correct;if(correct)score++;$("feedback-"+i).textContent=(selected===null?"Non risposta. ":correct?"Corretta. ":"Da rivedere. ")+q.why;});$("score").textContent="Risposte corrette: "+score+"/6; risposte date: "+done+"/6. Nessun attestato o esito di idoneità.";});
 $("export-work").onclick=()=>{const lines=["HQSE FREEDOM 300 — SCHEDA ORIENTATIVA","Materiale non abilitante. Verifica sempre requisiti e condizioni.",...MC_WORKSHEET.flatMap(([label,guide],i)=>["",label,guide,$("work-"+i).value||"[Da completare]"])];const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="HQSE-scheda-orientativa.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 $("clear-work").onclick=()=>{if(confirm("Svuotare gli appunti di questa pagina?"))MC_WORKSHEET.forEach((_,i)=>{$("work-"+i).value="";});};
 progress();
}
async function masterclassReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(r.method==="GET"&&p==="/masterclass")return html(masterclassPage());
 if(r.method==="GET"&&p==="/masterclass.js")return new Response("const MC_QUESTIONS="+JSON.stringify(HQSE_MASTERCLASS.questions.map(({correct,why})=>({correct,why})))+";\nconst MC_WORKSHEET="+JSON.stringify(HQSE_MASTERCLASS.worksheet)+";\n("+masterclassClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await pwaReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&(p==="/"||p==="/orientamento"))return html((await res.text()).replace("</main>",'<section style="margin:22px 0;padding:18px;border:1px solid #dfe4ef;border-radius:16px;background:white"><h2>Masterclass orientativa</h2><p>Sei tappe, 60 minuti suggeriti, esercizi e scheda di lavoro. Nessuna iscrizione o raccolta di dati richiesta.</p><p><a href="/masterclass">Inizia la masterclass</a></p></section></main>'));
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.20.0-turbo",masterclass:{mode:"autoguided",minutes:60,lessons:6,questions:6,registrationEnabled:false}});
 return res;
}


function schedulePlan(n,firstMonth){
 const plan=turboPlan(n);
 if(!plan||typeof firstMonth!=="string"||!/^20\d{2}-(?:0[1-9]|1[0-2])$/.test(firstMonth))return null;
 const [year,month]=firstMonth.split("-").map(Number);
 const installments=Array.from({length:n},(_,i)=>{const index=year*12+month-1+i;return {number:i+1,dueDate:String(Math.floor(index/12))+"-"+String(index%12+1).padStart(2,"0")+"-05",amountCents:i===n-1?plan.lastCents:plan.regularCents};});
 return {test:true,firstMonth,dueDay:5,currency:"EUR",totalCents:plan.totalCents,initialCents:plan.initialCents,balanceCents:plan.balanceCents,installments,commercialEnrollmentEnabled:false,notice:"Simulazione con decorrenza scelta dall'utente, non un piano sottoscritto o una richiesta di pagamento."};
}
async function publicAvailability(db){
 const c=await db.prepare("SELECT capacity,active,closes FROM cohorts WHERE id=1").first();
 if(!c||!Number.isSafeInteger(c.capacity)||c.capacity<1||c.capacity>30||![0,1].includes(c.active))throw Error("Invalid cohort");
 return {configuredCapacity:c.capacity,commercialEnrollmentEnabled:false,status:"closed",availableSeats:null,commercialDeadline:null,notice:"Capienza massima configurata: "+c.capacity+". Iscrizioni non aperte. Nessun posto prenotabile, nessuna scadenza commerciale attiva."};
}
function schedulePage(){
 return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Simulatore del piano</title><link rel="manifest" href="/manifest.json"><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.6 system-ui,sans-serif}main{max-width:780px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}label{display:block;font-weight:650;margin:14px 0 6px}input{font:inherit;width:100%;padding:10px;border:1px solid #8994ac;border-radius:8px}input[type=range]{padding:4px;accent-color:#5940aa}button{background:#5940aa;color:#fff;border:0;border-radius:10px;font:inherit;font-weight:650;min-height:44px;padding:12px 16px;cursor:pointer;margin:8px 8px 0 0}button:disabled{opacity:.55;cursor:not-allowed}.total{font-size:2rem;font-weight:800;line-height:1.2}.tablewrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:left;padding:9px;border-bottom:1px solid #e1e4ee}th:last-child,td:last-child{text-align:right}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Il tuo piano di pagamento</h1><p class="notice"><strong>SOLO SIMULAZIONE.</strong> Le condizioni definitive e la decorrenza devono essere concordate e approvate. Questo strumento non costituisce un contratto, non riserva un posto e non autorizza pagamenti.</p><section><p id="availability" role="status">Verifica disponibilità…</p><p class="total">€4.997 complessivi</p><p>€497 iniziali + €4.500 di saldo.</p><form id="scheduleForm"><label for="n">Rate successive: <output id="count" for="n">24</output></label><input id="n" type="range" min="1" max="24" step="1" value="24"><label for="firstMonth">Mese della prima rata da simulare (AAAA-MM)</label><input id="firstMonth" type="month" min="2000-01" max="2099-12" required><p>Le rate successive cadono il giorno 5 di ogni mese. Il mese iniziale va scelto esplicitamente.</p><button id="submit" type="submit">Calcola il calendario</button></form></section><section id="result" hidden><h2>Calendario indicativo</h2><p id="summary"></p><div class="tablewrap"><table><caption>Rate successive alla quota iniziale</caption><thead><tr><th scope="col">Rata</th><th scope="col">Scadenza</th><th scope="col">Importo</th></tr></thead><tbody id="rows"></tbody></table></div><p id="total"></p><button id="download" type="button" disabled>Scarica calendario di prova</button></section><p id="status" role="status" aria-live="polite"></p><p><a href="/orientamento">Programma e condizioni</a> · <a href="/laboratorio">Laboratorio contrattuale</a> · <a href="/">Torna al percorso</a></p></main><script src="/piano-rateale.js" defer></script></body></html>`;
}
function scheduleClient(){
 const $=id=>document.getElementById(id);
 const money=c=>(c/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});
 const date=d=>d.split("-").reverse().join("/");
 let current=null,serial=0;
 function invalidate(){serial++;current=null;$("result").hidden=true;$("download").disabled=true;$("status").textContent="";}
 $("n").oninput=()=>{$("count").value=$("n").value;invalidate();};$("firstMonth").oninput=invalidate;
 fetch("/api/availability",{cache:"no-store"}).then(async r=>{if(!r.ok)throw Error();const j=await r.json();$("availability").textContent=j.notice;}).catch(()=>$("availability").textContent="Disponibilità non verificabile. Nessuna iscrizione aperta.");
 $("scheduleForm").onsubmit=async ev=>{ev.preventDefault();invalidate();const generation=serial,n=$("n").value,month=$("firstMonth").value;if(!month)return;$("status").textContent="Calcolo in corso…";try{const r=await fetch("/api/turbo/schedule?n="+encodeURIComponent(n)+"&firstMonth="+encodeURIComponent(month),{cache:"no-store"});const j=await r.json();if(generation!==serial)return;if(!r.ok||!j.test||j.commercialEnrollmentEnabled!==false)throw Error(j.error||"Calcolo non disponibile");const total=j.installments.reduce((a,b)=>a+b.amountCents,j.initialCents);if(total!==j.totalCents||j.totalCents!==499700||j.installments.length!==Number(n))throw Error("Piano non coerente");current=j;$("rows").replaceChildren();for(const x of j.installments){const tr=document.createElement("tr");for(const v of [x.number,date(x.dueDate),money(x.amountCents)]){const td=document.createElement("td");td.textContent=v;tr.append(td)}$("rows").append(tr)}$("summary").textContent=money(j.initialCents)+" iniziali + "+money(j.balanceCents)+" in "+j.installments.length+" rate successive.";$("total").textContent="Totale verificato: "+money(total);$("result").hidden=false;$("download").disabled=false;$("status").textContent="Calendario di prova disponibile.";}catch(err){if(generation===serial)$("status").textContent=err.message;}};
 $("download").onclick=()=>{if(!current)return;const j=current;const body=["HQSE - PIANO DI PROVA","Nessun obbligo o pagamento autorizzato.","Quota iniziale: "+money(j.initialCents),"Prima rata simulata: "+j.firstMonth,...j.installments.map(x=>x.number+"; "+date(x.dueDate)+"; "+money(x.amountCents)),"Totale: "+money(j.totalCents)].join("\n");const url=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="HQSE-calendario-di-prova.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}
async function packetReleaseFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(p==="/api/turbo/schedule"){
  if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
  const keys=[...u.searchParams.keys()],ns=u.searchParams.get("n"),month=u.searchParams.get("firstMonth");
  if(keys.length!==2||u.searchParams.getAll("n").length!==1||u.searchParams.getAll("firstMonth").length!==1||!/^(?:[1-9]|1[0-9]|2[0-4])$/.test(ns||""))return json({error:"Scegli da 1 a 24 rate e il mese di decorrenza"},400);
  const plan=schedulePlan(Number(ns),month);return plan?json(plan):json({error:"Mese non valido: usa AAAA-MM"},400);
 }
 if(p==="/api/availability"){
  if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
  if(u.search)return json({error:"Parametri non ammessi"},400);
  try{return json(await publicAvailability(e.DB))}catch{return json({error:"Disponibilità non verificabile",commercialEnrollmentEnabled:false},503)}
 }
 if(r.method==="GET"&&p==="/piano-rateale")return html(schedulePage());
 if(r.method==="GET"&&p==="/piano-rateale.js")return new Response("("+scheduleClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await masterclassReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&["/","/orientamento"].includes(p))return html((await res.text()).replace("</main>",'<section style="margin:22px 0;padding:18px;border:1px solid #dfe4ef;border-radius:16px;background:white"><h2>Simula le scadenze</h2><p>Da 1 a 24 rate, giorno 5, decorrenza a scelta. Nessun pagamento o impegno.</p><p><a href="/piano-rateale">Apri il calendario rateale</a></p></section></main>'));
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.21.0-turbo",installmentCalendar:{enabled:true,dueDay:5,max:24,testOnly:true},availabilityEndpoint:true});
 return res;
}


async function conversionRead(db,id){
 const row=await db.prepare("SELECT a.status AS application_status,h.reference,h.expires_at,CASE WHEN h.state='held' AND h.expires_at<=unixepoch() THEN 'expired' ELSE h.state END AS hold_state,COALESCE((SELECT json_group_array(json_object('kind',kind,'status',status)) FROM (SELECT kind,status FROM hqse_lab_message_intents WHERE session_id=s.id ORDER BY kind)),'[]') AS messages FROM sessions s LEFT JOIN hqse_lab_applications a ON a.session_id=s.id LEFT JOIN hqse_lab_reservations h ON h.session_id=s.id WHERE s.id=? AND s.test=1 AND s.updated>=datetime('now','-7 days')").bind(id).first();
 if(!row)return null;
 return {test:true,realReservation:false,commercialEnrollmentEnabled:false,deliveryEnabled:false,labCapacity:30,applicationStatus:row.application_status||null,reservation:row.reference?{reference:row.reference,state:row.hold_state,expiresAt:new Date(row.expires_at*1000).toISOString()}:null,communications:JSON.parse(row.messages)};
}
async function conversionReservationApi(r,e){
 const u=new URL(r.url),db=e.DB,action=u.pathname.split("/").pop();
 if(!["status","hold","release"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="status"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if(action!=="status"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 const read=()=>conversionRead(db,s.id);
 if(action==="status"){const v=await read();return v?json(v):json({error:"Sessione scaduta"},401)}
 if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
 const bytes=await labPaymentRead(r,128);if(!bytes)return json({error:"Richiesta troppo grande"},413);
 let b;try{b=JSON.parse(new TextDecoder().decode(bytes))}catch{return json({error:"Dati non validi"},400)}
 if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).length!==1||b.ack!==true)return json({error:"Conferma esplicita di prova richiesta"},400);
 const before=await read();if(!before)return json({error:"Sessione scaduta"},401);
 if(action==="release"){
 if(!before.reservation)return json({error:"Nessuna prenotazione di prova"},404);
 await db.prepare("UPDATE hqse_lab_reservations SET state='released',released_at=unixepoch() WHERE session_id=? AND state='held' AND expires_at>unixepoch()").bind(s.id).run();
 const v=await read();return v?json(v):json({error:"Sessione scaduta"},401);
 }
 if(before.applicationStatus!=="submitted_test"||!completeQ(JSON.parse(s.answers)))return json({error:"Completa l'orientamento e la richiesta di prova"},409);
 if(before.reservation)return before.reservation.state==="held"?json(before):json({error:"Simulazione conclusa. Non riapribile.",...before},409);
 const ref="HQSE-HOLD-"+(await hashHex(new TextEncoder().encode("lab-hold:"+s.id))).slice(0,24).toUpperCase();
 try{await db.prepare("INSERT INTO hqse_lab_reservations(session_id,reference,created_at,expires_at) SELECT a.session_id,?,unixepoch(),unixepoch()+900 FROM hqse_lab_applications a JOIN sessions s ON s.id=a.session_id WHERE a.session_id=? AND a.status='submitted_test' AND s.test=1 AND s.updated>=datetime('now','-7 days') AND s.answers=? AND (SELECT COUNT(*) FROM hqse_lab_reservations WHERE state='held' AND expires_at>unixepoch())<30 ON CONFLICT(session_id) DO NOTHING").bind(ref,s.id,s.answers).run()}catch(err){
 const v=await read();if(v?.reservation?.state==="held"&&v.reservation.reference===ref)return json(v);
 const n=await db.prepare("SELECT COUNT(*) n FROM hqse_lab_reservations WHERE state='held' AND expires_at>unixepoch()").first();
 if(n?.n>=30)return json({error:"Capienza del laboratorio raggiunta. Nessun posto reale coinvolto."},409);
 return json({error:"Operazione di prova non confermata"},503);
 }
 const v=await read();if(v?.reservation?.state==="held"&&v.reservation.reference===ref)return json(v);
 return json({error:"Capienza di prova raggiunta o richiesta non più attiva.",...v},409);
 }catch{return json({error:"Laboratorio non disponibile"},503)}
}
function conversionReservationPage(){
 return `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Prenotazione di prova</title><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:20px 16px 70px}.rain{height:6px;border-radius:20px;background:linear-gradient(90deg,#ff4b57,#ff9b32,#ffd740,#22c77c,#30b8eb,#6659f5,#be4ae9)}section{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}.notice{background:#fff8e6;border-left:4px solid #b66b09;padding:14px}button{background:#5940aa;color:white;border:0;border-radius:10px;font:inherit;font-weight:650;min-height:44px;padding:12px 16px;margin:8px 8px 0 0;cursor:pointer}button:disabled{opacity:.55;cursor:not-allowed}input{width:20px;height:20px;vertical-align:middle}label{display:block}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5946cd;outline-offset:3px}</style></head><body><main><div class="rain"></div><p>HQSE FREEDOM 300</p><h1>Laboratorio di prenotazione</h1><p class="notice"><strong>SOLO COLLAUDO.</strong> Massimo 30 prenotazioni sintetiche contemporanee, durata tecnica 15 minuti. Nessun posto reale è prenotato. Nessuna comunicazione viene inviata. Non è una scadenza commerciale.</p><section><h2>Stato della richiesta di prova</h2><p id="detail" role="status">Verifica della sessione…</p><div id="actions" hidden><label><input id="ack" type="checkbox"> Confermo la simulazione, senza prenotare posti reali.</label><button id="hold" disabled>Simula prenotazione</button></div><button id="release" hidden>Rilascia prenotazione di prova</button><button id="refresh">Aggiorna</button><p><a href="/candidatura-test">Torna alla candidatura di prova</a></p></section><section><h2>Eventi di comunicazione di prova</h2><p>Registrazione tecnica, senza destinatari o invii.</p><ul id="messages"></ul></section><p id="status" role="status" aria-live="polite"></p><p><a href="/">Torna al percorso</a></p></main><script src="/reservation-lab.js" defer></script></body></html>`;
}
function conversionReservationClient(){
 const $=id=>document.getElementById(id);
 let busy=false;
 const labels={held:"Attiva",released:"Rilasciata",expired:"Scaduta"},names={application_received:"Ricezione richiesta registrata",withdrawal_received:"Ritiro richiesta registrato"};
 function render(j){$("detail").textContent=j.reservation?(labels[j.reservation.state]||"Da verificare")+" · "+j.reservation.reference+" · termine tecnico "+new Date(j.reservation.expiresAt).toLocaleString("it-IT"):j.applicationStatus==="submitted_test"?"Richiesta di prova attiva, nessuna prenotazione.":j.applicationStatus==="withdrawn_test"?"Richiesta ritirata.":"Completa la candidatura di prova."; $("actions").hidden=!(j.applicationStatus==="submitted_test"&&!j.reservation);$("release").hidden=j.reservation?.state!=="held";$("messages").replaceChildren();for(const x of j.communications){const li=document.createElement("li");li.textContent=(names[x.kind]||"Evento di prova")+" — nessun invio";$("messages").append(li)}}
 function buttons(){ $("hold").disabled=busy||!$("ack").checked||$("actions").hidden;$("release").disabled=busy;$("refresh").disabled=busy; }
 async function run(action){if(busy)return;busy=true;buttons();try{const write=action!=="status",r=await fetch("/api/lab/reservation/"+action,{method:write?"POST":"GET",headers:write?{"Content-Type":"application/json"}:{},body:write?JSON.stringify({ack:true}):undefined,cache:"no-store",credentials:"same-origin",redirect:"error"}),j=await r.json();if(j.test&&Array.isArray(j.communications))render(j);if(!r.ok)throw Error(j.error||"Operazione non riuscita");$("status").textContent="Stato aggiornato. Nessun posto reale occupato."}catch(err){$("status").textContent=err.message}finally{busy=false;buttons()}}
 $("ack").onchange=buttons;$("hold").onclick=()=>{if($("ack").checked)void run("hold")};$("release").onclick=()=>{if(confirm("Rilasciare la prenotazione di prova?"))void run("release")};$("refresh").onclick=()=>void run("status");void run("status");
}
async function conversionPacketFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(p.startsWith("/api/lab/reservation/"))return conversionReservationApi(r,e);
 if(r.method==="GET"&&p==="/prenotazione-test")return html(conversionReservationPage());
 if(r.method==="GET"&&p==="/reservation-lab.js")return new Response("("+conversionReservationClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await packetReleaseFetch(r,e,ctx);
 if(res.ok&&r.method==="GET"&&p==="/candidatura-test")return html((await res.text()).replace('<button id="download" class="alt" type="button">Scarica il riepilogo di prova</button>','<button id="download" class="alt" type="button">Scarica il riepilogo di prova</button><p><a class="cta" href="/prenotazione-test">Laboratorio di prenotazione e comunicazioni</a></p>'));
 if(res.ok&&r.method==="GET"&&p==="/health")return json({...await res.json(),version:"0.22.0-turbo",releaseId:"hqse-022-conversion-20261215-a",syntheticReservation:{capacity:30,ttlSeconds:900,enabled:true,realReservation:false},syntheticCommunicationIntents:true});
 return res;
}

const REQUEST_BUDGET_SQL="INSERT INTO hqse_request_budget(scope,bucket,hits) VALUES(?,?,1) ON CONFLICT(scope,bucket) DO UPDATE SET hits=hits+1 WHERE hits<? RETURNING hits";
async function requestBudget(db,scope,limit,now=Date.now()){
 const bucket=Math.floor(now/60000);
 const row=await db.prepare(REQUEST_BUDGET_SQL).bind(scope,bucket,limit).first();
 return row!==null&&Number.isInteger(row?.hits)&&row.hits>=1&&row.hits<=limit;
}
function studyEstimate(hours){
 const estimates={"Meno di 5 ore":[null,null,"Più di 60 settimane se mantieni meno di 5 ore settimanali."],"5–10 ore":[30,60,"Circa 30–60 settimane."],"10–15 ore":[20,30,"Circa 20–30 settimane."],"15–20 ore":[15,20,"Circa 15–20 settimane."],"Oltre 20 ore":[null,15,"Meno di 15 settimane al ritmo dichiarato."]};
 const x=estimates[hours];if(!x)return null;
 return {nominalHours:300,weeklyAvailability:hours,minWeeks:x[0],maxWeeks:x[1],label:x[2]+" Stima aritmetica sulle 300 ore nominali; calendario, prerequisiti, frequenza, recuperi ed esami da confermare."};
}
const ONBOARDING_TEMPLATES=Object.freeze({
 application_received:{subject:"La richiesta di prova è stata registrata",body:"Grazie per aver completato il percorso orientativo. La tua richiesta di collaudo è disponibile nella sessione. Non costituisce ammissione, iscrizione o prenotazione reale."},
 withdrawal_received:{subject:"Il ritiro della richiesta di prova è stato registrato",body:"La richiesta sintetica è stata ritirata. Nessun posto reale è stato occupato e non è dovuto alcun pagamento."}
});
function mentoringPlan(){
 const phases=[
  ["Requisiti e obiettivi","Mappa i prerequisiti da verificare","Prepara un caso sintetico con il tutor","Rivedi il caso e annota i punti da migliorare"],
  ["Procedure","Disegna un processo","Individua i controlli mancanti","Prova la procedura su un esempio"],
  ["Controllo documentale","Prepara un elenco di documenti","Simula una revisione","Registra gli esiti e le correzioni"],
  ["Bilancio annuale","Raccogli gli elaborati","Confronta obiettivi e risultati","Scegli una competenza da approfondire"],
  ["Analisi dei rischi","Descrivi uno scenario di prova","Distingui pericoli e rischi","Motiva le priorità di intervento"],
  ["Comunicazione","Prepara una breve lezione","Simula le domande dei partecipanti","Rivedi la chiarezza delle risposte"],
  ["Verifiche interne","Definisci il perimetro di una verifica","Conduci una verifica simulata","Documenta una difformità e il suo seguito"],
  ["Qualità","Scegli un indicatore misurabile","Confronta due serie di dati simulati","Proponi una misura correttiva"],
  ["Integrazione","Collega due procedure","Rimuovi una duplicazione","Verifica la tracciabilità delle decisioni"],
  ["Gestione di progetto","Stima il carico di lavoro","Assegna ruoli e scadenze di prova","Valuta gli scostamenti dal piano"],
  ["Portfolio","Seleziona un caso senza dati personali","Spiega il metodo utilizzato","Documenta i limiti della soluzione"],
  ["Sviluppo professionale","Rivedi le competenze documentate","Verifica i requisiti ancora aperti","Aggiorna il piano personale"]
 ];
 return phases.flatMap(([phase,...goals],q)=>goals.map((goal,i)=>({month:q*3+i+1,phase,goal,mentoringHours:q===0?4:0})));
}
function onboardingView(row,estimate){
 const active=row.application_status==="submitted_test",withdrawn=row.application_status==="withdrawn_test";
 const steps=[{label:"Orientamento completato",done:row.orientation_complete===1},{label:"Richiesta di prova attiva",done:active},{label:"Revisione umana di prova",done:active&&row.review_state==="reviewed"},{label:"Contratto e ricevuta sintetici verificati",done:active&&row.payment_confirmed===1}];
 const ready=steps.every(x=>x.done)&&!withdrawn;
 const messages=JSON.parse(row.intents||"[]").filter(x=>Object.hasOwn(ONBOARDING_TEMPLATES,x.kind)&&x.status==="simulation_only").map(x=>({kind:x.kind,status:"simulation_only",...ONBOARDING_TEMPLATES[x.kind]}));
 return {test:true,commercialEnrollmentEnabled:false,realEnrollment:false,deliveryEnabled:false,withdrawn,ready,steps,plan:ready?mentoringPlan():[],studyEstimate:estimate,messages,nextAction:withdrawn?"Richiesta ritirata: nessuna azione commerciale.":ready?"Collaudo completato. Verifica umana e autorizzazioni commerciali ancora necessarie.":steps.find(x=>!x.done)?.label||"Verifica amministrativa"};
}
async function onboardingApi(r,e){
 const u=new URL(r.url);if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 try{
 const s=await getSession(r,e.DB);if(!s)return json({error:"Sessione sintetica richiesta"},401);
 const a=JSON.parse(s.answers),row=await e.DB.prepare("SELECT a.status application_status,v.state review_state,EXISTS(SELECT 1 FROM hqse_lab_payment_cases p WHERE p.session_id=s.id AND p.status='simulated_confirmed') payment_confirmed,COALESCE((SELECT json_group_array(json_object('kind',kind,'status',status)) FROM (SELECT kind,status FROM hqse_lab_message_intents WHERE session_id=s.id ORDER BY created_at,kind)),'[]') intents FROM sessions s LEFT JOIN hqse_lab_applications a ON a.session_id=s.id LEFT JOIN hqse_lab_candidate_reviews v ON v.session_id=s.id WHERE s.id=? AND s.test=1 AND s.updated>=datetime('now','-7 days')").bind(s.id).first();
 if(!row)return json({error:"Sessione non disponibile"},401);
 return json(onboardingView({...row,orientation_complete:completeQ(a)?1:0},studyEstimate(a.hours)));
 }catch{return json({error:"Onboarding di prova non disponibile"},503)}
}
function onboardingPage(){return '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE | Avvio percorso di prova</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.6 system-ui}main{max-width:760px;margin:auto;padding:20px}section{border:1px solid #dfe4ef;border-radius:20px;background:#fff;padding:22px;margin:18px 0}a,button{display:inline-block;padding:12px;margin:4px;color:#40319e;font:inherit}button{border:1px solid #40319e;border-radius:12px;background:white}li{margin:12px 0}article{border-top:1px solid #ddd;padding:12px 0}h1{font-size:clamp(28px,6vw,46px)}:focus-visible{outline:3px solid #5143bd;outline-offset:3px}</style><main><p>HQSE FREEDOM 300 · COLLAUDO</p><h1>Il tuo avvio professionale</h1><p>Nessun dato reale, iscrizione, invio o pagamento. Consulta solo lo stato della tua sessione sintetica.</p><section><h2>Checklist di avvio</h2><p id="status" role="status">Verifica in corso.</p><ol id="steps"></ol><p id="next"></p><p id="estimate"></p><button id="refresh" type="button">Aggiorna</button></section><section id="plan" hidden><h2>Piano personale di prova</h2><p>12 ore di mentoring in tre mesi. La distribuzione di quattro ore per mese è indicativa. Le tappe successive sono proposte di studio autonomo fino al mese 36. Nessuna prenotazione o qualifica automatica.</p><p>Spunta gli obiettivi che hai esercitato. Le scelte restano solo nella pagina e si azzerano quando aggiorni o esci.</p><p id="planSummary" role="status"></p><div id="quarters"></div><button id="resetPlan" type="button">Azzera progressi</button></section><section><h2>Anteprima comunicazioni</h2><p>Nessun destinatario e nessun invio. Questi testi sono esempi legati a eventi di prova registrati.</p><div id="messages"></div></section><p><a href="/orientamento">Orientamento</a><a href="/candidatura-test">Candidatura di prova</a><a href="/laboratorio">Laboratorio contrattuale</a></p></main><script src="/onboarding-test.js" defer></script></html>'}
function onboardingClient(){
 const $=id=>document.getElementById(id),el=(tag,value)=>{const a=document.createElement(tag);a.textContent=value;return a};
 function drawPlan(plan){
  const root=$("quarters"),fields=[];
  root.replaceChildren();$("plan").hidden=!plan.length;$("planSummary").textContent="";$("resetPlan").onclick=null;
  if(!plan.length)return;
  function refresh(){
   const count=fields.filter(x=>x.checked).length;
   const next=plan[fields.findIndex(x=>!x.checked)];
   $("planSummary").textContent=count+" / "+plan.length+" obiettivi · "+(next?"Prossimo obiettivo al mese "+next.month+" · "+next.goal:"Autovalutazione completata");
  }
  for(const item of plan){
   if(item.month%3===1){
    const block=el("details","");block.open=item.month===1;
    block.append(el("summary","Mesi "+item.month+"–"+(item.month+2)+" · "+item.phase));root.append(block);
   }
   const label=el("label",""),box=document.createElement("input");box.type="checkbox";box.onchange=refresh;
   fields.push(box);
   label.append(box,el("span"," Mese "+item.month+" · "+item.goal+(item.mentoringHours?" · "+item.mentoringHours+" ore di mentoring":"")));
   const p=el("p","");p.append(label);root.lastElementChild.append(p);
  }
  $("resetPlan").onclick=()=>{for(const box of fields)box.checked=false;refresh()};
  refresh();
 }
 window.addEventListener("pagehide",()=>drawPlan([]));
 async function load(){
  drawPlan([]);$("refresh").disabled=true;
  $("steps").replaceChildren();$("messages").replaceChildren();$("next").textContent="";$("estimate").textContent="";
  try{const r=await fetch("/api/lab/onboarding",{cache:"no-store",credentials:"same-origin",redirect:"error"}),j=await r.json();if(!r.ok||!j.test)throw Error(j.error||"Stato non disponibile");
   if(j.ready&&!j.withdrawn)drawPlan(j.plan);
   for(const step of j.steps)$("steps").append(el("li",(step.done?"Completato: ":"Da completare: ")+step.label));
   $("next").textContent="Prossimo passo: "+j.nextAction;
   $("estimate").textContent=j.studyEstimate?.label||"Completa la disponibilità settimanale nell'orientamento.";
   for(const m of j.messages){const a=el("article","");a.append(el("strong",m.subject),el("p",m.body),el("p","Solo anteprima; nessun invio."));$("messages").append(a)}
   if(!j.messages.length)$("messages").append(el("p","Nessun evento di comunicazione registrato."));
   $("status").textContent=j.ready?"Checklist tecnica completata; nessuna iscrizione reale.":"Stato di prova aggiornato.";
  }catch(err){$("status").textContent=err.message}finally{$("refresh").disabled=false}
 }
 $("refresh").onclick=()=>void load();void load();
}
async function integratedSafetyFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 try{
 if(r.method==="POST"&&p.startsWith("/api/")&&r.headers.get("Origin")===u.origin&&(r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()==="application/json"){
   const bytes=await labPaymentRead(r,8192);if(!bytes)return json({error:"Richiesta troppo grande"},413);
   let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return json({error:"JSON non valido"},400)}
   if(!b||typeof b!=="object"||Array.isArray(b))return json({error:"Oggetto JSON richiesto"},400);
   if(p==="/api/start"){
    if(Object.keys(b).length!==0||u.search)return json({error:"Richiesta di avvio non valida"},400);
    if(!await requestBudget(e.DB,"start",120))return json({error:"Troppe richieste di avvio. Riprova tra un minuto."},429,{"Retry-After":"60"});
   }
   if(p==="/api/answer"){
    if(Object.keys(b).length!==2||!Q.some(q=>q[0]===b.key&&q[2].includes(b.value))||u.search)return json({error:"Risposta non valida"},400);
    const s=await getSession(r,e.DB);if(!s)return json({error:"Sessione richiesta"},401);
    const scope="answer:"+await hashHex(new TextEncoder().encode(s.id+":"+Math.floor(Date.now()/60000)));
    if(!await requestBudget(e.DB,scope,60))return json({error:"Troppe risposte. Riprova tra un minuto."},429,{"Retry-After":"60"});
   }
   const headers=new Headers(r.headers);headers.delete("Content-Length");
   r=new Request(r.url,{method:r.method,headers,body:bytes});
 }
 if(p==="/api/lab/onboarding")return await onboardingApi(r,e);
 if(r.method==="GET"&&p==="/onboarding-test")return html(onboardingPage());
 if(r.method==="GET"&&p==="/onboarding-test.js")return new Response("("+onboardingClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await conversionPacketFetch(r,e,ctx);
 if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.23.0-turbo",releaseId:"hqse-023-integrated-20261215-a",syntheticOnboarding:true,requestBodyLimit:8192,orientationRateLimit:true});
 if(p==="/api/profile"){
  const s=await getSession(r,e.DB);if(!s)return json({error:"Sessione richiesta"},401);
  return json({...await res.json(),studyEstimate:studyEstimate(JSON.parse(s.answers).hours)});
 }
 if(p==="/app.js"){
  const raw=await res.text(),marker='app.append(grid,button("Scarica il profilo"';
  const insert='if(p.studyEstimate){const tile=el("div",undefined,"tile");tile.append(el("strong","Tempo formativo indicativo"),el("p",p.studyEstimate.label));grid.append(tile)}';
  const exportMarker='+ "\\n\\nDocumento orientativo di collaudo, non certificazione professionale."';
  const exactExport=raw.includes(exportMarker)?exportMarker:'+\"\\n\\nDocumento orientativo di collaudo, non certificazione professionale.\"';
  const text=raw.replace(marker,insert+marker).replace(exactExport,'+(p.studyEstimate?"\\n\\nTempo formativo indicativo: "+p.studyEstimate.label:"")'+exactExport);
  return new Response(text,{headers:res.headers});
 }
 if(["/","/orientamento","/candidatura-test","/prenotazione-test","/laboratorio"].includes(p)){
  let page=await res.text();page=page.replace("</main>",'<p><a href="/onboarding-test">Checklist di avvio e comunicazioni di prova</a></p></main>');
  return html(page);
 }
 return res;
 }catch{return json({error:"Operazione temporaneamente non disponibile"},503)}
}
async function integratedSafetyScheduled(controller,env){
 if(controller.cron==="5 2 * * *"){
  try{await env.DB.prepare("DELETE FROM hqse_intake WHERE created<=unixepoch()-2592000").run()}catch{console.warn("Intake cleanup unavailable")}
 }
 if(["*/15 * * * *","5 2 * * *"].includes(controller.cron)){
  try{await env.DB.prepare("DELETE FROM hqse_request_budget WHERE bucket<?").bind(Math.floor(Date.now()/60000)-15).run()}catch{console.warn("Request budget cleanup unavailable")}
 }
 return hqseFactoryScheduled(controller,env);
}
export {studyEstimate,onboardingView,requestBudget};

const CASE_VERSION="LAB-2";
function individualCaseInput(b){
 if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).length!==3||!["consumer","professional"].includes(b.party))return null;
 const plan=schedulePlan(b.n,b.firstMonth);return plan?{party:b.party,plan}:null;
}
function individualCaseText(input,reference){
 const p=input.plan,party=input.party==="consumer"?"Consumatore di prova":"Professionista di prova";
 return draftContract(p.installments.length)+"\n\nALLEGATO INDIVIDUALE DI COLLAUDO "+CASE_VERSION+"\nRiferimento sintetico: "+reference+"\nProfilo fittizio: "+party+"\nDecorrenza esemplificativa: "+p.firstMonth+"\n"+p.installments.map(x=>x.number+" | "+x.dueDate+" | EUR "+(x.amountCents/100).toFixed(2)).join("\n")+"\nNessun dato reale. Nessuna firma o obbligazione. Il profilo scelto non attesta la qualifica giuridica di una persona.";
}
function syntheticPaymentCopy(row){
 if(!row||!/^HQSE-TEST-[A-F0-9]{24}$/.test(row.reference)||!turboPlan(row.installments))return null;
 return {test:true,realPayment:false,commercialEnrollmentEnabled:false,reference:row.reference,initialCents:49700,text:"SOLO TEST — NON EFFETTUARE PAGAMENTI\nRiferimento sintetico: "+row.reference+"\nImporto iniziale simulato: EUR 497,00"};
}
function nextCandidateAction(state){
 const actions={pending:["review","Revisione umana della richiesta","Amministrazione di prova"],needs_information:["clarify","Preparare un chiarimento, senza invii","Amministrazione di prova"],reviewed:["reviewed","Consultare il riepilogo di orientamento","Candidato di prova"],closed:["closed","Nessuna ulteriore azione","Nessuno"],withdrawn:["withdrawn","Richiesta ritirata; nessun contatto","Nessuno"]};
 const a=actions[state]||["orientation","Completare orientamento e richiesta","Candidato di prova"];return {code:a[0],label:a[1],responsible:a[2]};
}
async function individualCaseRow(db,sid,sha){
 return db.prepare("SELECT c.sha,c.body,c.installments,m.version,m.party,m.first_month,m.created_at,a.accepted_at,d.simulation_ack,d.terms_ack,d.privacy_ack,p.reference,p.status payment_status FROM lab_contracts c JOIN hqse_lab_individual_cases m ON m.session_id=c.session_id AND m.sha=c.sha LEFT JOIN lab_acceptances a ON a.session_id=c.session_id AND a.sha=c.sha AND a.kind='TEST_ONLY' LEFT JOIN hqse_lab_case_declarations d ON d.session_id=c.session_id AND d.sha=c.sha LEFT JOIN hqse_lab_payment_cases p ON p.session_id=c.session_id AND p.contract_sha=c.sha WHERE c.session_id=? AND c.sha=?").bind(sid,sha).first();
}
async function individualCaseView(row){
 if(!row||row.version!==CASE_VERSION||await hashHex(new TextEncoder().encode(row.body))!==row.sha)return null;
 const plan=schedulePlan(row.installments,row.first_month);if(!plan)return null;
 return {test:true,realPayment:false,realEnrollment:false,identityVerified:false,commercialEnrollmentEnabled:false,sha:row.sha,text:row.body,version:row.version,party:row.party,createdAt:row.created_at,acceptedAt:row.accepted_at||null,declarations:row.accepted_at?{simulation:row.simulation_ack===1,terms:row.terms_ack===1,privacy:row.privacy_ack===1}:null,plan,payment:row.reference?{reference:row.reference,status:row.payment_status}:null};
}
async function individualCaseApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["list","status","draft","accept","copy"].includes(action))return json({error:"Percorso non disponibile"},404);
 const get=action==="list"||action==="status";
 if(r.method!==(get?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(!get&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 if(action==="list"){
  if(u.search)return json({error:"Parametri non consentiti"},400);
  const x=await db.prepare("SELECT sha,party,first_month,created_at FROM hqse_lab_individual_cases WHERE session_id=? ORDER BY created_at DESC,sha LIMIT 25").bind(s.id).all();
  return json({test:true,commercialEnrollmentEnabled:false,rows:x.results});
 }
 let b;
 if(get){if([...u.searchParams.keys()].length!==1||u.searchParams.getAll("sha").length!==1)return json({error:"Riferimento richiesto"},400);b={sha:u.searchParams.get("sha")}}
 else{
  if(u.search)return json({error:"Parametri non consentiti"},400);
  if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
  const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
  try{b=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return json({error:"JSON non valido"},400)}
  if(!b||typeof b!=="object"||Array.isArray(b))return json({error:"Oggetto richiesto"},400);
  const scope="case:"+await hashHex(new TextEncoder().encode(s.id+":"+Math.floor(Date.now()/60000)));
  if(!await requestBudget(db,scope,30))return json({error:"Troppe richieste"},429,{"Retry-After":"60"});
 }
 if(action==="draft"){
  const input=individualCaseInput(b);if(!input)return json({error:"Scegli esclusivamente profilo sintetico, mese e rate"},400);
  const reference="HQSE-LAB-"+(await hashHex(new TextEncoder().encode("individual:"+s.id))).slice(0,20).toUpperCase(),text=individualCaseText(input,reference),sha=await hashHex(new TextEncoder().encode(text));
  const existing=await individualCaseRow(db,s.id,sha);
  if(existing){const v=await individualCaseView(existing);return v?json(v):json({error:"Snapshot non verificabile"},503)}
  const count=await db.prepare("SELECT COUNT(*) n FROM hqse_lab_individual_cases WHERE session_id=?").bind(s.id).first();
  if(!count||count.n>=24)return json({error:"Limite bozze di prova raggiunto"},409);
  await db.batch([db.prepare("INSERT OR IGNORE INTO lab_contracts(session_id,sha,body,installments) SELECT id,?,?,? FROM sessions WHERE id=? AND test=1").bind(sha,text,input.plan.installments.length,s.id),db.prepare("INSERT OR IGNORE INTO hqse_lab_individual_cases(session_id,sha,version,party,first_month) SELECT session_id,sha,'LAB-2',?,? FROM lab_contracts WHERE session_id=? AND sha=? AND (SELECT COUNT(*) FROM hqse_lab_individual_cases WHERE session_id=?)<24").bind(input.party,input.plan.firstMonth,s.id,sha,s.id)]);
  const v=await individualCaseView(await individualCaseRow(db,s.id,sha));return v?json(v):json({error:"Bozza non confermata"},409);
 }
 if(typeof b.sha!=="string"||!/^[a-f0-9]{64}$/.test(b.sha))return json({error:"Riferimento non valido"},400);
 if(action==="copy"){
  if(Object.keys(b).length!==2||b.ack!==true)return json({error:"Autorizza esplicitamente la copia sintetica"},400);
  const row=await db.prepare("SELECT p.reference,p.installments FROM hqse_lab_payment_cases p JOIN lab_acceptances a ON a.session_id=p.session_id AND a.sha=p.contract_sha AND a.kind='TEST_ONLY' WHERE p.session_id=? AND p.contract_sha=?").bind(s.id,b.sha).first();
  const v=syntheticPaymentCopy(row);return v?json(v):json({error:"Caso accettato di prova richiesto"},404);
 }
 const row=await individualCaseRow(db,s.id,b.sha),v=await individualCaseView(row);if(!v)return json({error:"Bozza individuale non trovata"},404);
 if(get)return json(v);
 if(Object.keys(b).length!==4||b.simulation!==true||b.terms!==true||b.privacy!==true)return json({error:"Conferma separatamente le tre dichiarazioni di prova"},400);
 await db.batch([db.prepare("INSERT OR IGNORE INTO hqse_lab_case_declarations(session_id,sha,simulation_ack,terms_ack,privacy_ack) VALUES(?,?,1,1,1)").bind(s.id,b.sha),db.prepare("INSERT OR IGNORE INTO lab_acceptances(session_id,sha,accepted_at,identity,kind) VALUES(?,?,?,'Candidato Test','TEST_ONLY')").bind(s.id,b.sha,new Date().toISOString())]);
 const accepted=await individualCaseView(await individualCaseRow(db,s.id,b.sha));return accepted?.acceptedAt&&Object.values(accepted.declarations).every(Boolean)?json(accepted):json({error:"Dichiarazioni non confermate"},409);
 }catch{return json({error:"Laboratorio individuale non disponibile"},503)}
}
async function candidateProgressApi(r,e){
 if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
 if(new URL(r.url).search)return json({error:"Parametri non consentiti"},400);
 try{const s=await getSession(r,e.DB);if(!s)return json({error:"Sessione sintetica richiesta"},401);
 const row=await e.DB.prepare("SELECT a.reference,CASE WHEN a.status='withdrawn_test' THEN 'withdrawn' ELSE COALESCE(v.state,'pending') END state,v.updated FROM hqse_lab_applications a LEFT JOIN hqse_lab_candidate_reviews v ON v.session_id=a.session_id WHERE a.session_id=?").bind(s.id).first();
 return json({test:true,commercialEnrollmentEnabled:false,reference:row?.reference||null,state:row?.state||"orientation",nextAction:nextCandidateAction(row?.state),updated:row?.updated||null});
 }catch{return json({error:"Stato non disponibile"},503)}
}
function individualCasePage(){return '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE | Fascicolo individuale di prova</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.5 system-ui}main{max-width:820px;margin:auto;padding:20px;overflow-wrap:anywhere}section{border:1px solid #dfe4ef;background:white;border-radius:20px;margin:16px 0;padding:20px}label{display:block;margin:12px 0}button,select,input{font:inherit;max-width:100%;min-height:44px;padding:8px}button{margin:6px;border:1px solid #4530a0;background:white;color:#4530a0;border-radius:12px}button:disabled{opacity:.5}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:400px;overflow:auto}textarea{width:100%;min-height:95px;font:inherit}a{color:#4530a0}:focus-visible{outline:3px solid #5143bd;outline-offset:3px}[hidden]{display:none!important}</style><main><p>HQSE FREEDOM 300 · SOLO COLLAUDO</p><h1>Il tuo fascicolo individuale</h1><p>Seleziona un profilo fittizio. Non inserire dati personali: nessuna firma, pagamento, qualifica o iscrizione reale.</p><section><button id="start" type="button">Avvia o riprendi sessione di prova</button><label for="saved">Bozze salvate</label><select id="saved"><option value="">Seleziona una bozza</option></select><button id="resume" type="button" disabled>Riprendi</button><label for="party">Profilo sintetico</label><select id="party"><option value="consumer">Consumatore di prova</option><option value="professional">Professionista di prova</option></select><label for="month">Mese esemplificativo</label><input id="month" type="month" value="2027-01" min="2000-01" max="2099-12"><label for="n">Rate successive (1–24)</label><input id="n" type="number" min="1" max="24" value="24"><button id="draft" type="button" disabled>Genera bozza individuale</button></section><section id="case" hidden><h2>Riepilogo e documento</h2><p id="meta"></p><pre id="doc"></pre><button id="download" type="button">Scarica bozza TXT</button><label><input id="simulation" type="checkbox"> Confermo solo la simulazione</label><label><input id="terms" type="checkbox"> Ho esaminato separatamente condizioni, recesso e foro della bozza</label><label><input id="privacy" type="checkbox"> Confermo il trattamento dei soli dati sintetici per il collaudo; nessun consenso marketing</label><button id="accept" type="button" disabled>Registra dichiarazioni di prova</button><p id="accepted"></p><button id="payment" type="button" disabled>Crea o riprendi caso pagamento sintetico</button><div id="pay" hidden><p id="payState"></p><label><input id="copyAck" type="checkbox"> Autorizzo la copia esclusivamente dei parametri di prova</label><button id="copy" type="button" disabled>Copia riferimento e importo sintetici</button><textarea id="copyText" readonly hidden aria-label="Parametri sintetici da copiare"></textarea><p><a id="fixture" href="#">Scarica ricevuta fittizia</a></p><label for="file">Carica lo stesso PDF di prova</label><input id="file" type="file" accept="application/pdf"><button id="upload" type="button">Verifica ricevuta fittizia</button><button id="simulate" type="button" disabled>Conferma simulazione</button><fieldset id="forecast" hidden><legend>Scadenziario di prova</legend><p>Anticipo simulato di 497 €. Ipotizza il pagamento delle prime rate. Nessun movimento viene salvato.</p><label for="asOf">Data di confronto</label><input id="asOf" type="date"><label for="paid">Numero di rate pagate</label><input id="paid" type="number" min="0" value="0"><label><input type="checkbox" id="refundLast"> Storna l’ultima rata pagata</label><button type="button" id="calculate">Calcola residuo</button><p id="totals" role="status"></p><ol id="dues"></ol></fieldset></div></section><p id="status" role="status" aria-live="polite"></p><p><a href="/onboarding-test">Checklist avvio</a> · <a href="/candidatura-test">Candidatura di prova</a> · <a href="/laboratorio">Laboratorio precedente</a></p></main><script src="/fascicolo-test.js" defer></script></html>'}
function individualCaseClient(){
 const $=id=>document.getElementById(id);let current=null,busy=false,started=false,payment=null;
 const note=t=>$("status").textContent=t;
 async function api(path,body,raw){const options={cache:"no-store",credentials:"same-origin",redirect:"error"};if(body!==undefined){options.method="POST";options.headers={"Content-Type":raw?"application/pdf":"application/json"};options.body=raw?body:JSON.stringify(body)}const r=await fetch(path,options),j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non disponibile");return j}
 const endpoint="/api/lab/case/",pay="/api/lab/payment/";
 function buttons(){for(const id of ["start","resume","draft","accept","payment","copy","upload","simulate"])$(id).disabled=busy||({start:false,resume:!started||!$("saved").value,draft:!started,accept:!current||!!current.acceptedAt||!["simulation","terms","privacy"].every(x=>$(x).checked),payment:!current?.acceptedAt,copy:!payment||!$("copyAck").checked,upload:!payment,simulate:!payment?.receiptSha||payment.status==="simulated_confirmed"}[id]);}
 async function run(fn){if(busy)return;busy=true;buttons();try{await fn();note("Stato di prova aggiornato.")}catch(err){note(err.message)}finally{busy=false;buttons()}}
 async function list(){const j=await api(endpoint+"list");$("saved").replaceChildren(new Option("Seleziona una bozza",""));for(const row of j.rows)$("saved").append(new Option((row.party==="consumer"?"Consumatore":"Professionista")+" · "+row.first_month+" · "+row.sha.slice(0,10),row.sha));if(current)$("saved").value=current.sha;}
 function render(v){current=v;payment=null;$("case").hidden=false;$("pay").hidden=true;$("copyAck").checked=false;$("copyText").hidden=true;$("copyText").value="";$("meta").textContent=v.version+" · SHA-256 "+v.sha;$("doc").textContent=v.text;$("accepted").textContent=v.acceptedAt?"Dichiarazioni registrate il "+v.acceptedAt:"Bozza non sottoscrivibile";for(const id of ["simulation","terms","privacy"]){$(id).checked=!!v.declarations?.[id];$(id).disabled=!!v.acceptedAt}buttons();}
 function clearForecast(){$("totals").textContent="";$("dues").replaceChildren()}
 for(const id of ["asOf","paid","refundLast"])$(id).oninput=clearForecast;
 $("calculate").onclick=()=>run(async()=>{
  clearForecast();
  const input={sha:current.sha,asOf:$("asOf").value,paid:$("paid").valueAsNumber,refundLast:$("refundLast").checked};
  const data=await api(pay+"preview",input);
  if(input.asOf!==$("asOf").value||input.paid!==$("paid").valueAsNumber||input.refundLast!==$("refundLast").checked)return;
  const money=n=>(n/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"});
  $("totals").textContent="Versato netto "+money(data.netCents)+" · Storno "+money(data.refundCents)+" · Residuo "+money(data.remainingCents)+" · Di cui scaduto "+money(data.overdueCents);
  for(const row of data.rows){const li=document.createElement("li");li.textContent=row.dueDate.split("-").reverse().join("/")+" · "+money(row.amountCents)+(row.refunded?" · stornata":"")+" · "+(row.settled?"pagata":row.overdue?"scaduta":"da pagare");$("dues").append(li)}
 });
 function renderPay(v){payment=v;clearForecast();$("forecast").hidden=v.status!=="simulated_confirmed";$("paid").max=v.schedule.length;$("paid").value=0;$("refundLast").checked=false;$("asOf").value=new Date().toISOString().slice(0,10);$("pay").hidden=false;$("payState").textContent=v.reference+" · "+v.status+" · SOLO TEST";$("fixture").href=pay+"fixture?sha="+current.sha;buttons();}
 $("start").onclick=()=>run(async()=>{await api("/api/start",{});started=true;await list()});
 $("saved").onchange=buttons;$("resume").onclick=()=>run(async()=>{render(await api(endpoint+"status?sha="+$("saved").value));if(current.payment)renderPay(await api(pay+"status?sha="+current.sha))});
 $("draft").onclick=()=>run(async()=>{render(await api(endpoint+"draft",{party:$("party").value,firstMonth:$("month").value,n:Number($("n").value)}));await list()});
 for(const id of ["simulation","terms","privacy","copyAck"])$(id).onchange=buttons;
 $("accept").onclick=()=>run(async()=>{render(await api(endpoint+"accept",{sha:current.sha,simulation:$("simulation").checked,terms:$("terms").checked,privacy:$("privacy").checked}))});
 $("download").onclick=()=>{if(!current)return;const u=URL.createObjectURL(new Blob([current.text],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=u;a.download="HQSE-bozza-di-prova.txt";a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
 $("payment").onclick=()=>run(async()=>{renderPay(await api(pay+"create",{sha:current.sha}))});
 $("copy").onclick=()=>{if(busy||!payment||!$("copyAck").checked)return;void run(async()=>{const v=await api(endpoint+"copy",{sha:current.sha,ack:true});$("copyText").value=v.text;$("copyText").hidden=false;try{await navigator.clipboard.writeText(v.text)}catch{$("copyText").focus();$("copyText").select()}})};
 $("upload").onclick=()=>run(async()=>{const f=$("file").files[0];if(!f||f.size>8192)throw Error("Seleziona il PDF fittizio entro 8 KB");renderPay(await api(pay+"receipt?sha="+current.sha,f,true));$("file").value=""});
 $("simulate").onclick=()=>{if(!confirm("Confermare esclusivamente il collaudo?"))return;void run(async()=>renderPay(await api(pay+"simulate",{sha:current.sha,confirm:true})))};
 buttons();
}
async function caseReleaseFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(p.startsWith("/api/lab/case/"))return individualCaseApi(r,e);
 if(p==="/api/lab/progress")return candidateProgressApi(r,e);
 if(r.method==="GET"&&p==="/fascicolo-test")return html(individualCasePage());
 if(r.method==="GET"&&p==="/fascicolo-test.js")return new Response("("+individualCaseClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await integratedSafetyFetch(r,e,ctx);if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.24.0-turbo",releaseId:"hqse-024-case-20261215-a",individualCaseLab:true,authorizedSyntheticCopy:true,candidateProgress:true});
 if(p==="/admin-review.js"){const body=await res.text();return new Response(body.replace('el("p","Prossima azione: "+nextAction[row.state])','el("p","Prossima azione: "+(row.nextAction?.label||nextAction[row.state])+" · Responsabile: "+(row.nextAction?.responsible||"Da definire"))'),{headers:res.headers})}
 if(p==="/api/admin/review/queue"){const j=await res.json();return json({...j,rows:j.rows.map(row=>({...row,nextAction:nextCandidateAction(row.state)}))})}
 if(p==="/onboarding-test.js"){const body=await res.text();return new Response(body.replace('$("status").textContent=j.ready?', 'const pr=await fetch("/api/lab/progress",{cache:"no-store"});if(pr.ok){const v=await pr.json();$("next").textContent+=" · "+v.nextAction.label+" · "+v.nextAction.responsible;}$("status").textContent=j.ready?'),{headers:res.headers})}
 if(["/","/orientamento","/laboratorio","/onboarding-test","/candidatura-test"].includes(p))return html((await res.text()).replace("</main>",'<p><a href="/fascicolo-test">Fascicolo individuale, contratto e pagamento di prova</a></p></main>'));
 return res;
}
export {individualCaseInput,individualCaseText,syntheticPaymentCopy,nextCandidateAction};

const RELATION_NOTICE="DEMO-1";
const RELATION_TEMPLATES=Object.freeze({
 contact_verify:["Verifica dimostrativa del contatto","Usa il codice di prova mostrato nella pagina. Non è stato spedito alcun messaggio."],
 orientation_requested:["Richiesta di orientamento di prova","La modalità preferita è registrata nella sessione. Nessuna prenotazione o comunicazione reale."],
 contact_demo_verified:["Benvenuto nel percorso di prova","La simulazione del controllo del contatto è completata. Nessun indirizzo reale è stato verificato."],
 application_received:["Richiesta di prova registrata","Consulta lo stato e la prossima azione. Non costituisce ammissione o iscrizione."],
 withdrawal_received:["Ritiro della richiesta di prova","La richiesta è ritirata; nessun contatto promozionale e nessun posto reale occupato."],
 requirements_followup:["Approfondimento da preparare","La revisione sintetica richiede chiarimenti. Consulta la prossima azione senza inviare dati reali."],
 contract_copy:["Copia delle dichiarazioni di prova","La bozza individuale e le dichiarazioni sintetiche sono consultabili nel fascicolo. Non è un contratto concluso."],
 payment_simulated:["Ricevuta sintetica verificata","Il caso di collaudo è stato confermato. Nessun bonifico è stato ricevuto."],
 onboarding_preview:["Anteprima di benvenuto dopo conferma sintetica","La checklist tecnica è completa in prova. Nessuna ammissione o iscrizione reale."],
 welcome:["Benvenuto: esplora il tuo percorso","Consulta liberamente le informazioni pubbliche. Puoi interrompere queste anteprime in ogni momento."],
 roles:["Opportunità professionali","Esplora i diversi ruoli e verifica i requisiti prima di scegliere."],
 program:["I sette percorsi","Valuta contenuti e prerequisiti; le qualifiche non sono automatiche."],
 time:["Organizza il tuo tempo","Usa la stima orientativa e valuta la compatibilità con i tuoi impegni."],
 questions:["Le tue domande","Consulta le risposte informative e scegli se desideri un approfondimento."],
 choice:["Scegli liberamente il prossimo passo","Valuta eventuali percorsi complementari o continuità formativa solo se ti interessano. Nessun rinnovo automatico e nessun obbligo."]
});
const RELATION_SEQUENCE=Object.freeze([["welcome",0],["roles",2],["program",5],["time",9],["questions",14],["choice",21]]);
function relationshipRowView(row,withdrawn=false){
 if(!row)return null;
 return {channel:row.channel,noticeVersion:row.notice_version,requestedAt:row.requested_at,demoVerified:row.verified_demo_at!==null,identityVerified:false,emailVerified:false,revision:row.revision,marketingOptIn:!withdrawn&&row.cancelled_at===null&&row.marketing_revision>0,cancelled:withdrawn||row.cancelled_at!==null};
}
function previewRowView(row,current,withdrawn,now=Math.floor(Date.now()/1000)){
 const t=RELATION_TEMPLATES[row.kind];if(!t||row.status!=="preview_only")return null;
 const voluntary=row.purpose==="voluntary";
 const suppressed=voluntary&&(!current||withdrawn||current.cancelled_at!==null||current.verified_demo_at===null||current.marketing_revision!==row.consent_revision);
 const status=suppressed?"suppressed":row.available_at>now?"scheduled":"preview_only";
 const options=voluntary&&status==="preview_only"&&["welcome","choice"].includes(row.kind)
   ?Object.entries(RELATION_OPTIONS).map(([option,item])=>({option,label:item.label})):[];
 return {kind:row.kind,purpose:row.purpose,availableAt:row.available_at,status,subject:t[0],body:status==="preview_only"?t[1]:null,send:false,options};
}
async function relationState(db,id){
 return db.prepare("SELECT * FROM hqse_lab_relationship WHERE session_id=?").bind(id).first();
}
async function relationWithdrawn(db,id){
 return !!(await db.prepare("SELECT 1 AS withdrawn FROM hqse_lab_applications WHERE session_id=? AND status='withdrawn_test'").bind(id).first());
}
// This code is intentionally revealed in a simulated inbox. Never use as proof of email ownership.
async function demoInbox(id,c,withdrawn,expiresAt=Math.floor(Date.now()/1000)+600){
 if(!c||withdrawn||c.cancelled_at!==null||c.verified_demo_at!==null)return null;
 const message=JSON.stringify(["demo-preview-v1",c.revision,c.requested_at,c.channel,expiresAt]);
 const encoder=new TextEncoder();
 const key=await crypto.subtle.importKey("raw",encoder.encode(id),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const mac=await crypto.subtle.sign("HMAC",key,encoder.encode(message));
 return {code:String(new DataView(mac).getUint32(0)%100000000).padStart(8,"0"),expiresAt,send:false};
}
async function relationPreviewResponse(db,id){
 const [contacts,withdrawals,rows,events]=await db.batch([db.prepare("SELECT * FROM hqse_lab_relationship WHERE session_id=?").bind(id),db.prepare("SELECT 1 AS withdrawn FROM hqse_lab_applications WHERE session_id=? AND status=\'withdrawn_test\'").bind(id),db.prepare("SELECT o.kind,o.purpose,o.consent_revision,o.available_at,o.status FROM hqse_lab_preview_outbox o LEFT JOIN hqse_lab_relationship c ON c.session_id=o.session_id WHERE o.session_id=? ORDER BY CASE WHEN o.purpose=\'transactional\' THEN 0 WHEN o.consent_revision=c.marketing_revision THEN 1 ELSE 2 END,o.available_at,o.event_key LIMIT 180").bind(id),db.prepare("SELECT revision,event,created_at FROM hqse_lab_relationship_events WHERE session_id=? ORDER BY revision DESC LIMIT 50").bind(id)]);const c=contacts.results[0]||null,withdrawn=withdrawals.results.length>0;
 const previews=rows.results.map(x=>previewRowView(x,c,withdrawn)).filter(Boolean);
 return {test:true,commercialEnrollmentEnabled:false,deliveryEnabled:false,providerVerified:false,realContact:false,identityVerified:false,emailVerified:false,withdrawn,noticeVersion:RELATION_NOTICE,demoInbox:await demoInbox(id,c,withdrawn),contact:relationshipRowView(c,withdrawn),previews,events:events.results};
}
async function reconcileRelationship(db,s){
 const id=s.id;
 const trans=(key,kind,select,params)=>db.prepare("INSERT OR IGNORE INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,available_at) "+select).bind(...params);
 const statements=[
 trans("contact_verify","contact_verify","SELECT session_id,'contact:verify','contact_verify','transactional',requested_at FROM hqse_lab_relationship WHERE session_id=?",[id]),
 trans("orientation_requested","orientation_requested","SELECT session_id,'contact:orientation','orientation_requested','transactional',requested_at FROM hqse_lab_relationship WHERE session_id=?",[id]),
 trans("contact_demo_verified","contact_demo_verified","SELECT session_id,'contact:demo_verified','contact_demo_verified','transactional',verified_demo_at FROM hqse_lab_relationship WHERE session_id=? AND verified_demo_at IS NOT NULL",[id]),
 trans("application_received","application_received","SELECT session_id,'application:'||event_key,kind,'transactional',created_at FROM hqse_lab_message_intents WHERE session_id=?",[id]),
 trans("requirements_followup","requirements_followup","SELECT v.session_id,'review:'||v.revision,'requirements_followup','transactional',COALESCE(unixepoch(v.created),unixepoch()) FROM hqse_lab_review_events v JOIN hqse_lab_applications a ON a.session_id=v.session_id WHERE v.session_id=? AND v.state='needs_information' AND a.status='submitted_test'",[id]),
 trans("contract_copy","contract_copy","SELECT session_id,'contract:'||sha,'contract_copy','transactional',COALESCE(unixepoch(accepted_at),unixepoch()) FROM lab_acceptances WHERE session_id=? AND kind='TEST_ONLY'",[id]),
 trans("payment_simulated","payment_simulated","SELECT session_id,'payment:'||contract_sha,'payment_simulated','transactional',COALESCE(unixepoch(simulated),unixepoch()) FROM hqse_lab_payment_cases WHERE session_id=? AND status='simulated_confirmed'",[id])
 ];
 if(completeQ(JSON.parse(s.answers)))statements.push(trans("onboarding_preview","onboarding_preview","SELECT a.session_id,'onboarding:preview','onboarding_preview','transactional',unixepoch() FROM hqse_lab_applications a JOIN hqse_lab_candidate_reviews v ON v.session_id=a.session_id WHERE a.session_id=? AND a.status='submitted_test' AND v.state='reviewed' AND EXISTS(SELECT 1 FROM hqse_lab_payment_cases p WHERE p.session_id=a.session_id AND p.status='simulated_confirmed')",[id]));
 for(const [kind,days] of RELATION_SEQUENCE)statements.push(db.prepare("INSERT OR IGNORE INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,consent_revision,available_at) SELECT c.session_id,'voluntary:'||c.marketing_revision||':'||?,?,'voluntary',c.marketing_revision,c.marketing_at+? FROM hqse_lab_relationship c WHERE c.session_id=? AND c.marketing_revision>0 AND c.verified_demo_at IS NOT NULL AND c.cancelled_at IS NULL AND NOT EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=c.session_id AND a.status='withdrawn_test')").bind(kind,kind,days*86400,id));
 await db.batch(statements);
}
// Preview only. A marketing preference never authorizes an order or a renewal.
const RELATION_OPTIONS=Object.freeze({
 renewal:{label:"Valuta un rinnovo volontario",title:"Continuità dopo il percorso",detail:"Prima di decidere, confronta obiettivi raggiunti e competenze da aggiornare. Un eventuale rinnovo richiede un nuovo programma, durata e prezzo espliciti e una nuova accettazione. Nessun rinnovo automatico.",alternative:"Concludi il percorso alle condizioni concordate, senza nuovi impegni."},
 support:{label:"Valuta servizi complementari",title:"Supporto aggiuntivo facoltativo",detail:"Se vuoi approfondire un caso pratico, verifica prima se puoi affrontarlo nelle 12 ore di mentoring incluse in tre mesi. Per un eventuale affiancamento extra occorrono disponibilità, preventivo separato e accettazione esplicita.",alternative:"Mantieni i servizi già inclusi. Rifiutare gli extra non modifica il percorso."}
});
function relationBody(action,b){
 if(!b||typeof b!=="object"||Array.isArray(b))return false;
 const keys=Object.keys(b),exact=a=>keys.length===a.length&&a.every(k=>Object.hasOwn(b,k)),revision=()=>Number.isSafeInteger(b.revision)&&b.revision>=1;
 if(action==="request")return exact(["channel","noticeVersion","ack"])&&["written","call"].includes(b.channel)&&b.noticeVersion===RELATION_NOTICE&&b.ack===true;
 if(action==="verify")return exact(["revision","code","expiresAt"])&&revision()&&typeof b.code==="string"&&/^[0-9]{8}$/.test(b.code)&&Number.isSafeInteger(b.expiresAt);
 if(action==="consent")return exact(["revision","optIn"])&&revision()&&typeof b.optIn==="boolean";
 if(action==="cancel")return exact(["revision","ack"])&&revision()&&b.ack===true;
 if(action==="compare")return exact(["revision","option"])&&revision()&&typeof b.option==="string"&&Object.hasOwn(RELATION_OPTIONS,b.option);
 return action==="refresh"&&exact([]);
}
async function relationshipApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["status","request","verify","consent","cancel","refresh","compare"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="status"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if(action!=="status"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 if(action==="status")return json(await relationPreviewResponse(db,s.id));
 if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
 const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
 let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return json({error:"JSON non valido"},400)}
 if(!relationBody(action,b))return json({error:"Usa esclusivamente le opzioni sintetiche previste"},400);
 // Revocation and cancellation remain available even if the request budget is exhausted.
 if(action!=="cancel"&&!(action==="consent"&&b.optIn===false)){
  const key="relation:"+await hashHex(new TextEncoder().encode(s.id+":"+Math.floor(Date.now()/60000)));
  if(!await requestBudget(db,key,30))return json({error:"Troppe richieste; riprova fra un minuto"},429,{"Retry-After":"60"});
 }
 if(action==="compare"){
  const snapshot=await relationPreviewResponse(db,s.id);
  if(!snapshot.contact?.marketingOptIn||!snapshot.contact.demoVerified||snapshot.contact.revision!==b.revision||
     !snapshot.previews.some(p=>p.kind==="welcome"&&p.purpose==="voluntary"&&p.status==="preview_only"))
    return json({error:"Preferenze cambiate o anteprima non disponibile. Aggiorna lo stato."},409);
  return json({...snapshot,comparison:{...RELATION_OPTIONS[b.option],option:b.option,automaticRenewal:false,orderCreated:false,send:false}});
 }
 const c=await relationState(db,s.id),withdrawn=await relationWithdrawn(db,s.id);
 if(action==="request"){
  if(withdrawn||c?.cancelled_at!==null&&c)return json({error:"Richiesta chiusa; nessun contatto"},409);
  if(c&&c.channel!==b.channel)return json({error:"Preferenza già registrata"},409);
  await db.prepare("INSERT OR IGNORE INTO hqse_lab_relationship(session_id,channel,notice_version) SELECT id,?,'DEMO-1' FROM sessions WHERE id=? AND test=1 AND NOT EXISTS(SELECT 1 FROM hqse_lab_applications a WHERE a.session_id=? AND a.status='withdrawn_test')").bind(b.channel,s.id,s.id).run();
 }else if(action!=="refresh"){
  if(!c)return json({error:"Registra prima una richiesta di prova"},409);
  if(c.cancelled_at!==null||withdrawn){if(action==="cancel"||action==="consent"&&b.optIn===false)return json(await relationPreviewResponse(db,s.id));return json({error:"Richiesta chiusa; nessun contatto"},409)}
  if(action==="verify"){
   const now=Math.floor(Date.now()/1000);
   if(b.expiresAt<=now||b.expiresAt>now+600||b.revision!==c.revision||c.verified_demo_at!==null||
      (await demoInbox(s.id,c,withdrawn,b.expiresAt))?.code!==b.code)
    return json({error:"Codice di prova errato, già usato o scaduto. Aggiorna lo stato per riprovare."},409);
  }
  const unchanged=action==="consent"&&b.optIn===true&&Boolean(c.marketing_revision);
  if(!unchanged){
   // A negative choice wins over any stale revision: opt-out must not be obstructed.
   let row;
   if(action==="cancel")row=await db.prepare("UPDATE hqse_lab_relationship SET cancelled_at=unixepoch(),marketing_revision=0,marketing_at=NULL,revision=revision+1 WHERE session_id=? AND cancelled_at IS NULL RETURNING revision").bind(s.id).first();
   else if(action==="consent"&&!b.optIn)row=await db.prepare("UPDATE hqse_lab_relationship SET marketing_revision=0,marketing_at=NULL,revision=revision+1 WHERE session_id=? AND cancelled_at IS NULL AND marketing_revision>0 RETURNING revision").bind(s.id).first();
   else{
    if(b.revision!==c.revision)return json({error:"Stato aggiornato: ricarica prima di continuare"},409);
    if(action==="verify")row=await db.prepare("UPDATE hqse_lab_relationship SET verified_demo_at=unixepoch(),revision=revision+1 WHERE session_id=? AND revision=? AND cancelled_at IS NULL AND verified_demo_at IS NULL RETURNING revision").bind(s.id,c.revision).first();
    else{
     if(c.verified_demo_at===null)return json({error:"Completa prima il controllo dimostrativo"},409);
     row=await db.prepare("UPDATE hqse_lab_relationship SET marketing_revision=revision+1,marketing_at=unixepoch(),revision=revision+1 WHERE session_id=? AND revision=? AND cancelled_at IS NULL AND verified_demo_at IS NOT NULL AND marketing_revision=0 RETURNING revision").bind(s.id,c.revision).first();
    }
   }
   if(!row&&action!=="cancel"&&!(action==="consent"&&!b.optIn))return json({error:"Stato modificato: aggiorna la pagina"},409);
  }
 }
 await reconcileRelationship(db,s);
 return json(await relationPreviewResponse(db,s.id));
 }catch{return json({error:"Servizio di prova non disponibile; nessuna comunicazione inviata"},503)}
}
function relationshipPage(){return '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HQSE | Relazione e preferenze di prova</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.6 system-ui}main{max-width:820px;margin:auto;padding:20px}section{border:1px solid #dfe4ef;border-radius:20px;background:#fff;margin:16px 0;padding:20px}h1{font-size:clamp(28px,6vw,45px)}button,select{min-height:44px;font:inherit;border:1px solid #5940aa;border-radius:12px;padding:10px;background:white;color:#4530a0;margin:6px 0;max-width:100%}button:disabled{opacity:.55}label{display:block;margin:10px 0}article{border-top:1px solid #ddd;padding:12px 0}a{color:#4530a0}:focus-visible{outline:3px solid #5940aa;outline-offset:3px}[hidden]{display:none!important}.notice{border-left:4px solid #b66b09;padding:12px;background:#fff8e6}</style><main><p>HQSE FREEDOM 300 · SOLO COLLAUDO</p><h1>Le tue preferenze</h1><p class="notice">Nessun contatto reale, nessuna email inviata, nessuna identità o iscrizione verificata. Prezzo e informazioni restano consultabili senza contatto o consenso.</p><section><h2>Informativa di prova DEMO-1</h2><p>Registriamo solo una preferenza fittizia, un controllo dimostrativo, la tua scelta separata sulle anteprime e gli eventi tecnici della sessione sintetica. Nessun campo nome o indirizzo email. La sessione scade dopo sette giorni di inattività; puoi eliminare i dati sintetici con il comando sottostante. Nessuna consegna reale. Informativa commerciale definitiva ancora da approvare.</p><button id="start" type="button">Avvia o riprendi sessione di prova</button><div id="requestForm" hidden><label for="channel">Preferenza facoltativa per il futuro orientamento</label><select id="channel"><option value="written">Risposta scritta</option><option value="call">Colloquio</option></select><label><input id="notice" type="checkbox"> Ho letto l’informativa di prova e richiedo volontariamente questa simulazione.</label><button id="request" type="button" disabled>Registra preferenza</button></div><p id="contact"></p><div id="verifyForm" hidden><p>Casella simulata · <strong id="inboxCode"></strong>. Nessun invio email. Codice di prova valido fino alle <span id="inboxExpiry"></span>. Se scade, aggiorna lo stato.</p><label for="enteredCode">Trascrivi le otto cifre della simulazione</label><input id="enteredCode" type="text" inputmode="numeric" autocomplete="off" maxlength="8" size="10"><button id="verify" type="button">Conferma il controllo dimostrativo</button></div></section><section id="preferences" hidden><h2>Scelta facoltativa e separata</h2><p>Le anteprime volontarie non sono necessarie per orientamento, candidatura o accesso alle informazioni. Puoi revocare la scelta in qualsiasi momento.</p><label><input id="opt" type="checkbox"> Acconsento soltanto alla simulazione delle anteprime informative facoltative, incluse le opzioni di rinnovo e i servizi complementari. Nessun acquisto o rinnovo.</label><button id="saveConsent" type="button">Registra scelta</button><button id="revoke" type="button">Revoca anteprime volontarie</button><button id="cancel" type="button">Interrompi richiesta di prova</button></section><section><h2>Coda e anteprime</h2><p>Solo eventi sintetici: nessun destinatario e nessun invio. Le anteprime volontarie sono mostrate solo se dovute e non revocate.</p><button id="refresh" type="button" disabled>Aggiorna anteprime da eventi registrati</button><div id="previews"></div><details><summary>Registro delle preferenze</summary><ol id="events"></ol></details></section><p id="status" role="status" aria-live="polite"></p><button id="erase" type="button" disabled>Elimina la sessione e i dati di prova</button><p><a href="/orientamento">Catalogo e condizioni</a> · <a href="/onboarding-test">Checklist avvio</a> · <a href="/candidatura-test">Candidatura di prova</a></p></main><script src="/relazione-test.js" defer></script></html>'}
function relationshipClient(){
 const $=id=>document.getElementById(id),el=(tag,value)=>{const a=document.createElement(tag);a.textContent=value;return a};let current=null,started=false,busy=false;
 const endpoint="/api/lab/relationship/",note=t=>$("status").textContent=t;
 async function api(path,body){const options={cache:"no-store",credentials:"same-origin",redirect:"error"};if(body!==undefined){options.method="POST";options.headers={"Content-Type":"application/json"};options.body=JSON.stringify(body)}const r=await fetch(path,options),j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non disponibile");return j}
 function buttons(){const c=current?.contact;for(const id of ["start","request","verify","saveConsent","revoke","cancel","refresh","erase"])$(id).disabled=busy||({start:false,request:!started||!!c||current?.withdrawn||!$("notice").checked,verify:!c||c.demoVerified||c.cancelled,saveConsent:!c?.demoVerified||c.cancelled,revoke:!c||c.cancelled||!c.marketingOptIn,cancel:!c||c.cancelled,refresh:!started,erase:!started}[id]);}
 function render(j){current=j;const c=j.contact;
 $("enteredCode").value="";
 $("inboxCode").textContent=j.demoInbox?.code||"";
 $("inboxExpiry").textContent=j.demoInbox?new Date(j.demoInbox.expiresAt*1000).toLocaleTimeString("it-IT"):"";
 $("requestForm").hidden=!started||!!c||j.withdrawn;$("verifyForm").hidden=!c||c.demoVerified||c.cancelled;$("preferences").hidden=!c||c.cancelled;$("contact").textContent=j.withdrawn?"Richiesta ritirata. Nessun contatto.":!c?"Nessuna preferenza registrata.":c.cancelled?"Richiesta interrotta.":(c.demoVerified?"Controllo dimostrativo completato; email reale non verificata.":"Preferenza registrata; verifica dimostrativa da completare.")+" Anteprime facoltative: "+(c.marketingOptIn?"attive":"disattive")+".";
 $("opt").checked=!!c?.marketingOptIn;$("opt").disabled=!c?.demoVerified||c.cancelled;
 $("previews").replaceChildren();for(const p of j.previews){const a=el("article","");a.append(el("h3",p.subject),el("p",(p.purpose==="voluntary"?"Facoltativa":"Di servizio")+" · "+({preview_only:"Solo anteprima",scheduled:"Programmato in prova",suppressed:"Revocata o soppressa"}[p.status])+" · "+new Date(p.availableAt*1000).toLocaleString("it-IT")));if(p.body)a.append(el("p",p.body));
 if(p.options?.length){
  const panel=el("div","");panel.setAttribute("aria-live","polite");
  for(const entry of p.options){
   const btn=el("button",entry.label);btn.type="button";
   btn.onclick=()=>run(async()=>{
    panel.replaceChildren();
    const response=await api(endpoint+"compare",{option:entry.option,revision:c.revision});
    if(current!==j)return;
    const comparison=response.comparison,close=el("button","Chiudi senza scegliere");
    close.onclick=()=>{panel.replaceChildren();btn.focus()};
    panel.replaceChildren(el("h4",comparison.title),el("p",comparison.detail),el("p",comparison.alternative),el("p","Solo simulazione. Nessun ordine, addebito o invio."),close);
   });
   a.append(btn,document.createTextNode(" "));
  }
  a.append(panel);
 }
 $("previews").append(a)}
 if(!j.previews.length)$("previews").append(el("p","Nessun evento di prova disponibile."));
 $("events").replaceChildren();for(const v of j.events)$("events").append(el("li",({requested:"Preferenza registrata",demo_verified:"Controllo dimostrativo",marketing_opt_in:"Scelta facoltativa attivata",marketing_revoked:"Scelta revocata",cancelled:"Richiesta interrotta",withdrawn:"Richiesta ritirata"}[v.event]||"Evento")+" · "+new Date(v.created_at*1000).toLocaleString("it-IT")));buttons();}
 async function run(fn){if(busy)return;busy=true;buttons();try{await fn();note("Stato di prova aggiornato. Nessun invio.")}catch(err){note(err.message)}finally{busy=false;buttons()}}
 $("start").onclick=()=>run(async()=>{await api("/api/start",{});started=true;render(await api(endpoint+"status"))});
 $("notice").onchange=buttons;$("request").onclick=()=>run(async()=>render(await api(endpoint+"request",{channel:$("channel").value,noticeVersion:"DEMO-1",ack:$("notice").checked})));
 $("verify").onclick=()=>run(async()=>render(await api(endpoint+"verify",{revision:current.contact.revision,code:$("enteredCode").value.trim(),expiresAt:current.demoInbox?.expiresAt})));
 $("saveConsent").onclick=()=>run(async()=>render(await api(endpoint+"consent",{revision:current.contact.revision,optIn:$("opt").checked})));
 $("revoke").onclick=()=>run(async()=>render(await api(endpoint+"consent",{revision:current.contact.revision,optIn:false})));
 $("cancel").onclick=()=>{if(confirm("Interrompere il contatto di prova e revocare le anteprime?"))void run(async()=>render(await api(endpoint+"cancel",{revision:current.contact.revision,ack:true})))};
 $("refresh").onclick=()=>run(async()=>render(await api(endpoint+"refresh",{})));
 $("erase").onclick=()=>{if(confirm("Eliminare tutti i dati sintetici di questa sessione?"))void run(async()=>{await api("/api/delete",{});started=false;current=null;$("enteredCode").value="";$("inboxCode").textContent="";$("inboxExpiry").textContent="";$("contact").textContent="Sessione eliminata.";$("requestForm").hidden=true;$("verifyForm").hidden=true;$("preferences").hidden=true;$("notice").checked=false;$("previews").replaceChildren();$("events").replaceChildren()})};
 buttons();
}
async function relationshipReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(p.startsWith("/api/lab/relationship/"))return relationshipApi(r,e);
 if(r.method==="GET"&&p==="/relazione-test")return html(relationshipPage());
 if(r.method==="GET"&&p==="/relazione-test.js")return new Response("("+relationshipClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await caseReleaseFetch(r,e,ctx);if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.25.0-turbo",releaseId:"hqse-025-relationship-20261215-a",relationshipLab:true,syntheticPreviewOutbox:true,realEmailDelivery:false});
 if(["/","/orientamento","/candidatura","/candidatura-test","/onboarding-test","/fascicolo-test"].includes(p))return html((await res.text()).replace("</main>",'<p><a href="/relazione-test">Preferenze, orientamento e comunicazioni di prova</a></p></main>'));
 return res;
}
export {relationBody,previewRowView,relationshipRowView,RELATION_SEQUENCE};

const ARCHIVE_SELECT="SELECT p.reference,p.status,p.created,p.simulated,p.installments,p.contract_sha,c.body,a.accepted_at,m.first_month,m.party,m.version,d.simulation_ack,d.terms_ack,d.privacy_ack,z.sha receipt_sha,length(z.bytes) receipt_size,p.session_id FROM hqse_lab_payment_cases p JOIN sessions s ON s.id=p.session_id AND s.test=1 JOIN lab_contracts c ON c.session_id=p.session_id AND c.sha=p.contract_sha JOIN lab_acceptances a ON a.session_id=p.session_id AND a.sha=p.contract_sha AND a.kind='TEST_ONLY' AND a.identity='Candidato Test' LEFT JOIN hqse_lab_individual_cases m ON m.session_id=p.session_id AND m.sha=p.contract_sha LEFT JOIN hqse_lab_case_declarations d ON d.session_id=p.session_id AND d.sha=p.contract_sha LEFT JOIN hqse_lab_payment_receipts z ON z.session_id=p.session_id AND z.contract_sha=p.contract_sha";
function archiveReference(x){return typeof x==="string"&&/^HQSE-TEST-[A-F0-9]{24}$/.test(x)}
async function archiveGrant(r,db){
 return adminAccess(r,db,"case_auditor");
}
async function archiveAudit(db,g,kind,ref){
 const r=await db.prepare("INSERT INTO hqse_lab_archive_audit(grant_id,kind,reference) SELECT id,?,? FROM hqse_lab_archive_grants WHERE id=? AND role='case_auditor' AND revoked_at IS NULL AND expires_at>unixepoch()").bind(kind,ref,g.id).run();
 return r.success===true&&r.meta?.changes===1&&await adminAccessCurrent(db,g);
}
function archiveRow(row){
 if(!row||!archiveReference(row.reference)||!["created","receipt_received","simulated_confirmed"].includes(row.status)||!Number.isInteger(row.installments)||row.installments<1||row.installments>24||!/^[a-f0-9]{64}$/.test(row.contract_sha)||!row.accepted_at)return null;
 if(row.receipt_sha!==null&&row.receipt_sha!==undefined&&(!/^[a-f0-9]{64}$/.test(row.receipt_sha)||!Number.isInteger(row.receipt_size)||row.receipt_size<1||row.receipt_size>8192))return null;
 const plan=schedulePlan(row.installments,row.first_month||"2027-01");if(!plan)return null;
 return {reference:row.reference,status:row.status,created:row.created,simulatedAt:row.simulated||null,acceptedAt:row.accepted_at,contractSha:row.contract_sha,version:row.version==="LAB-2"?"LAB-2":"LAB-1",party:["consumer","professional"].includes(row.party)?row.party:null,plan,receipt:row.receipt_sha?{sha:row.receipt_sha,size:row.receipt_size}:null};
}
async function archiveValidatedContract(row){
 const v=archiveRow(row);if(!v||typeof row.body!=="string"||await hashHex(new TextEncoder().encode(row.body))!==row.contract_sha)return null;
 if(v.version==="LAB-2"){
  if(!v.party||row.simulation_ack!==1||row.terms_ack!==1||row.privacy_ack!==1||!row.first_month)return null;
  const input=individualCaseInput({party:v.party,n:row.installments,firstMonth:row.first_month});
  const reference="HQSE-LAB-"+(await hashHex(new TextEncoder().encode("individual:"+row.session_id))).slice(0,20).toUpperCase();
  if(!input||row.body!==individualCaseText(input,reference))return null;
 }else if(row.body!==draftContract(row.installments))return null;
 return {...v,contractText:row.body,declarations:v.version==="LAB-2"?{simulation:true,terms:true,privacy:true}:null};
}
async function archiveApi(r,e){
 const u=new URL(r.url),kind=u.pathname.split("/").pop(),db=e.DB;
 if(!["list","case","receipt"].includes(kind))return json({error:"Percorso non disponibile"},404);
 if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
 try{
 const g=await archiveGrant(r,db);if(!g)return json({error:"Accesso non autorizzato"},401,{"WWW-Authenticate":"Bearer"});
 if(kind==="list"){
  const p=u.searchParams.get("page")??"0",state=u.searchParams.get("state")??"all";
  if(!/^(?:0|[1-9]\d{0,2})$/.test(p)||!["all","created","receipt_received","simulated_confirmed"].includes(state)||[...u.searchParams.keys()].some(k=>!["page","state"].includes(k))||u.searchParams.getAll("page").length>1||u.searchParams.getAll("state").length>1)return json({error:"Filtro non valido"},400);
  const page=Number(p),rows=await db.prepare(ARCHIVE_SELECT+" WHERE (?='all' OR p.status=?) ORDER BY p.created DESC,p.reference LIMIT 26 OFFSET ?").bind(state,state,page*25).all();
  const safe=rows.results.slice(0,25).map(archiveRow);if(safe.some(x=>x===null))return json({error:"Fascicoli non verificabili"},503);
  if(!await archiveAudit(db,g,"list",null))return json({error:"Accesso non autorizzato"},401);
  return json({test:true,readOnly:true,commercialEnrollmentEnabled:false,deliveryEnabled:false,page,hasNext:rows.results.length>25,rows:safe,accessExpiresAt:new Date(g.expires_at*1000).toISOString()});
 }
 const ref=u.searchParams.get("reference");
 if([...u.searchParams.keys()].length!==1||u.searchParams.getAll("reference").length!==1||!archiveReference(ref))return json({error:"Riferimento sintetico richiesto"},400);
 const row=await db.prepare(ARCHIVE_SELECT+" WHERE p.reference=?").bind(ref).first();
 if(!row)return json({error:"Fascicolo non disponibile"},404);
 const v=await archiveValidatedContract(row);if(!v)return json({error:"Integrità fascicolo non verificabile"},503);
 if(kind==="case"){
  if(!await archiveAudit(db,g,"case",ref))return json({error:"Accesso non autorizzato"},401);
  return json({test:true,readOnly:true,realPayment:false,commercialEnrollmentEnabled:false,case:v});
 }
 if(!v.receipt)return json({error:"Ricevuta sintetica non disponibile"},404);
 const stored=await db.prepare("SELECT z.bytes,z.sha FROM hqse_lab_payment_receipts z JOIN hqse_lab_payment_cases p ON p.session_id=z.session_id AND p.contract_sha=z.contract_sha JOIN sessions s ON s.id=p.session_id AND s.test=1 WHERE p.reference=? AND z.sha=?").bind(ref,v.receipt.sha).first();
 if(!stored)return json({error:"Ricevuta non disponibile"},404);
 const bytes=new Uint8Array(stored.bytes),fixture=labPaymentPdf(ref);
 if(bytes.length!==v.receipt.size||bytes.length!==fixture.length||await hashHex(bytes)!==v.receipt.sha||await hashHex(fixture)!==v.receipt.sha)return json({error:"Integrità ricevuta non verificabile"},503);
 if(!await archiveAudit(db,g,"receipt",ref))return json({error:"Accesso non autorizzato"},401);
 return new Response(bytes,{headers:{...H,"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="HQSE-ricevuta-di-prova.pdf"'}});
 }catch{return json({error:"Archivio di prova non disponibile"},503)}
}
function archivePage(){return '<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Fascicoli di prova</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.5 system-ui}main{max-width:1000px;margin:auto;padding:20px;overflow-wrap:anywhere}section,article{background:white;border:1px solid #dfe4ef;border-radius:16px;padding:18px;margin:12px 0}label{display:block;margin:10px 0}input,select,button{font:inherit;min-height:44px;max-width:100%;padding:10px}input{width:100%}button{background:white;border:1px solid #4530a0;border-radius:10px;color:#4530a0;margin:6px}button:disabled{opacity:.5}pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:420px;overflow:auto}li{margin:8px 0}a{color:#4530a0}[hidden]{display:none!important}:focus-visible{outline:3px solid #5143bd;outline-offset:3px}</style><main><p>HQSE FREEDOM 300 · SOLO COLLAUDO</p><h1>Archivio fascicoli di prova</h1><p>Accesso riservato di sola lettura con chiave dedicata. Sono visibili soltanto i casi sintetici di pagamento associati a una bozza accettata. Nessun dato personale, incasso, ammissione o firma reale.</p><section id="login"><form id="form"><label for="key">Chiave temporanea di consultazione</label><input id="key" type="password" maxlength="64" required autocomplete="off" spellcheck="false"><button>Accedi</button></form></section><p id="status" role="status" aria-live="polite"></p><section id="archive" hidden><label for="filter">Stato</label><select id="filter"><option value="all">Tutti</option><option value="created">Creati</option><option value="receipt_received">Ricevuta di prova</option><option value="simulated_confirmed">Confermati in simulazione</option></select><button id="refresh" type="button">Aggiorna</button><button id="lock" type="button">Blocca</button><p id="page"></p><div id="rows"></div><button id="prev" type="button">Indietro</button><button id="next" type="button">Avanti</button></section><section id="detail" hidden><h2>Fascicolo e scadenziario di prova</h2><p id="meta"></p><pre id="doc"></pre><ol id="schedule"></ol><button id="receipt" type="button" disabled>Scarica ricevuta fittizia verificata</button><button id="close" type="button">Chiudi fascicolo</button></section><p><a href="/admin">Riepilogo amministrativo</a> · <a href="/admin/candidature">Revisione candidature</a></p></main><script src="/admin-archive.js" defer></script></html>'}
function archiveClient(){
 const $=id=>document.getElementById(id),el=(tag,text)=>{const a=document.createElement(tag);a.textContent=text;return a};
 let authenticated=false,generation=0,busy=false,page=0,selected=null;
 const names={created:"Caso creato",receipt_received:"Ricevuta di prova registrata",simulated_confirmed:"Conferma simulata"};
 const note=t=>$("status").textContent=t;
 function close(){selected=null;$("detail").hidden=true;$("doc").textContent="";$("meta").textContent="";$("schedule").replaceChildren();$("receipt").disabled=true}
 function lock(t="Pannello bloccato."){generation++;authenticated=false;$("key").value="";page=0;close();$("rows").replaceChildren();$("archive").hidden=true;$("login").hidden=false;$("page").textContent="";note(t)}
 async function request(path,binary=false){const r=await fetch("/api/admin/archive/"+path,{cache:"no-store",credentials:"same-origin",redirect:"error"});if(r.status===401||r.status===403){lock("Accesso scaduto o non autorizzato.");return null}if(!r.ok)throw Error("Operazione non disponibile.");return binary?r.blob():r.json()}
 async function load(){const g=generation,j=await request("list?page="+page+"&state="+encodeURIComponent($("filter").value));if(!j||g!==generation)return;$("rows").replaceChildren();close();for(const row of j.rows){const a=el("article",""),b=el("button","Apri fascicolo");b.type="button";b.onclick=()=>void run(()=>detail(row.reference));a.append(el("strong",row.reference),el("p",names[row.status]+" · "+row.plan.installments.length+" rate di prova"),b);$("rows").append(a)}if(!j.rows.length)$("rows").append(el("p","Nessun caso di prova per il filtro."));$("page").textContent="Pagina "+(j.page+1);$("prev").disabled=j.page===0;$("next").disabled=!j.hasNext;$("archive").hidden=false;$("login").hidden=true;note("Archivio aggiornato.")}
 async function detail(ref){const g=generation,j=await request("case?reference="+encodeURIComponent(ref));if(!j||g!==generation)return;selected=j.case;$("meta").textContent=selected.reference+" · "+selected.version+" · SHA-256 "+selected.contractSha;$("doc").textContent=selected.contractText;$("schedule").replaceChildren();for(const x of selected.plan.installments)$("schedule").append(el("li",x.number+" · "+x.dueDate+" · "+(x.amountCents/100).toLocaleString("it-IT",{style:"currency",currency:"EUR"})));$("receipt").disabled=!selected.receipt;$("detail").hidden=false;note("Integrità della bozza verificata.")}
 async function run(fn){if(busy||!authenticated)return;busy=true;const g=generation;try{await fn()}catch(err){if(g===generation){note(err.message);if($("archive").hidden)lock(err.message)}}finally{busy=false}}
 async function enter(token){if(busy)return;busy=true;const current=generation;try{const session=token?await window.HQSEAdminAuth.login("case_auditor",token):await window.HQSEAdminAuth.resume("case_auditor");if(current===generation)authenticated=!!session;}catch(err){if(current===generation)lock(err.message)}finally{busy=false}if(authenticated)await run(load);}
 $("form").onsubmit=e=>{e.preventDefault();if(busy)return;const token=$("key").value.trim();$("key").value="";if(!/^[a-f0-9]{64}$/.test(token)){lock("Formato chiave non valido.");return}page=0;void enter(token)};
 $("refresh").onclick=()=>void run(load);$("lock").onclick=()=>{lock();void window.HQSEAdminAuth.logout().catch(err=>note(err.message))};$("close").onclick=close;$("filter").onchange=()=>{if(!busy){page=0;void run(load)}};$("prev").onclick=()=>{if(!busy&&page>0){page--;void run(load)}};$("next").onclick=()=>{if(!busy&&!$("next").disabled){page++;void run(load)}};
 $("receipt").onclick=()=>{if(!selected?.receipt)return;const ref=selected.reference,g=generation;void run(async()=>{const blob=await request("receipt?reference="+encodeURIComponent(ref),true);if(!blob||g!==generation||selected?.reference!==ref)return;const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="HQSE-ricevuta-di-prova.pdf";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)})};window.addEventListener("pagehide",()=>lock());window.addEventListener("hqse-admin-expired",()=>lock("Sessione scaduta. Accedi nuovamente."));window.addEventListener("pageshow",ev=>{if(ev.persisted)void enter()});void enter();
}
async function archiveReleaseFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 if(p.startsWith("/api/admin/archive/"))return archiveApi(r,e);
 if(r.method==="GET"&&p==="/admin/fascicoli")return html(archivePage());
 if(r.method==="GET"&&p==="/admin-archive.js")return new Response("("+archiveClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const res=await relationshipReleaseFetch(r,e,ctx);if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.26.0-turbo",releaseId:"hqse-026-archive-20261215-a",syntheticArchive:true,archiveRole:"case_auditor"});
 if(p==="/admin")return html((await res.text()).replace("</main>",'<p><a href="/admin/fascicoli">Archivio fascicoli di prova (chiave dedicata)</a></p></main>'));
 return res;
}
export {archiveRow,archiveValidatedContract,archiveAudit};

const READER_SECTIONS=["Orientamento","Percorsi","Organizzazione","Competenze","Prerequisiti","Esercitazioni","Supporto","Prossimi passi"];
const READER_PAGE_COUNT=79,READER_ZOOMS=[75,100,125,150,200];
function readerDemoIndex(){
 return Array.from({length:READER_PAGE_COUNT},(_,i)=>{
  const x={page:i+1,title:READER_SECTIONS[Math.min(7,Math.floor(i/10))]};
  const lines=["HQSE - DOCUMENTO SINTETICO DI COLLAUDO","Pagina "+x.page+" di 79",x.title,"Questo testo serve esclusivamente a provare il lettore.","Nessun contenuto del dossier originale. Nessuna iscrizione."];
  return {...x,text:lines.join("\n")};
 });
}
function readerDemoPdf(){
 const index=readerDemoIndex(),kids=index.map((_,i)=>(4+2*i)+" 0 R").join(" ");
 const obj=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids ["+kids+"] /Count 79 >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"];
 for(const x of index){const contentId=5+2*(x.page-1),lines=x.text.split("\n"),stream="BT /F1 14 Tf 50 780 Td "+lines.map((l,i)=>(i?"0 -27 Td ":"")+"("+l+") Tj").join("\n")+"\nET\n";
 obj.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents "+contentId+" 0 R >>","<< /Length "+stream.length+" >>\nstream\n"+stream+"endstream")}
 let pdf="%PDF-1.4\n",offsets=[0];for(let i=0;i<obj.length;i++){offsets.push(pdf.length);pdf+=(i+1)+" 0 obj\n"+obj[i]+"\nendobj\n"}
 const xref=pdf.length;pdf+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(x=>String(x).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n";
 return new TextEncoder().encode(pdf)
}
function readerInput(b){return b&&typeof b==="object"&&!Array.isArray(b)&&Object.keys(b).length===3&&["demo","original"].includes(b.kind)&&Number.isInteger(b.page)&&b.page>=1&&b.page<=79&&READER_ZOOMS.includes(b.zoom)?{kind:b.kind,page:b.page,zoom:b.zoom}:null}
async function readerOriginalGrant(db,s){
 if(!s||s.test!==1||!completeQ(JSON.parse(s.answers)))return false;
 const g=await db.prepare("SELECT document_sha,expires_at FROM hqse_reader_grants WHERE session_id=? AND document_sha=? AND revoked_at IS NULL AND expires_at>unixepoch()").bind(s.id,EXPECTED.dossier.sha).first();
 return !!g&&g.document_sha===EXPECTED.dossier.sha&&Number.isSafeInteger(g.expires_at)&&g.expires_at>Math.floor(Date.now()/1000);
}
async function readerState(db,s,kind,withIndex=false){
 if(kind==="original"&&(!await readerOriginalGrant(db,s)||!(await documentStatus(db)).dossier))return null;
 const sha=kind==="demo"?await hashHex(readerDemoPdf()):EXPECTED.dossier.sha;
 const bookmark=await db.prepare("SELECT page,zoom,updated_at FROM hqse_reader_bookmarks WHERE session_id=? AND kind=? AND document_sha=?").bind(s.id,kind,sha).first();
 let sealedIndex;
 if(kind==="original"&&withIndex){
  const row=await db.prepare("SELECT value FROM hqse_factory_config WHERE key='reader_index_sealed_v1'").first();
  if(typeof row?.value==="string"&&row.value.length<=180000)sealedIndex=row.value;
  if(!await readerOriginalGrant(db,s))return null;
 }
 return {test:true,kind,sealedIndex,documentSha:sha,pages:79,page:bookmark?.page||1,zoom:bookmark?.zoom||100,updatedAt:bookmark?.updated_at||null,source:kind==="demo"?"/api/reader/demo.pdf":"/api/document/dossier",index:kind==="demo"?readerDemoIndex():Array.from({length:79},(_,i)=>({page:i+1,title:"Pagina "+(i+1)})),searchMode:kind==="demo"?"synthetic-index-and-native":"native-where-supported",commercialEnrollmentEnabled:false};
}
async function readerApi(r,e){
 const u=new URL(r.url),p=u.pathname,db=e.DB;
 const action=p.split("/").pop();
 if(!["state","bookmark","demo.pdf"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="bookmark"?"POST":"GET"))return json({error:"Metodo non consentito"},405);
 if(action==="bookmark"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 if(action==="demo.pdf"){
  if(u.search)return json({error:"Parametri non consentiti"},400);
  const bytes=readerDemoPdf();return new Response(bytes,{headers:{...H,"X-Frame-Options":"SAMEORIGIN","Content-Type":"application/pdf","Content-Disposition":'inline; filename="HQSE-lettore-collaudo.pdf"',"Content-Length":String(bytes.length)}});
 }
 if(action==="state"){
  const kind=u.searchParams.get("kind");if([...u.searchParams.keys()].length!==1||u.searchParams.getAll("kind").length!==1||!["demo","original"].includes(kind))return json({error:"Seleziona il documento"},400);
  const j=await readerState(db,s,kind,true);return j?json(j):json({error:"Dossier originale non autorizzato o non disponibile"},403);
 }
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
 const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
 let b;try{b=readerInput(JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes)))}catch{return json({error:"JSON non valido"},400)}
 if(!b)return json({error:"Pagina o zoom non validi"},400);
 const v=await readerState(db,s,b.kind);if(!v)return json({error:"Dossier originale non autorizzato o non disponibile"},403);
 const scope="reader:"+await hashHex(new TextEncoder().encode(s.id+":"+Math.floor(Date.now()/60000)));
 if(!await requestBudget(db,scope,60))return json({error:"Troppe richieste"},429,{"Retry-After":"60"});
 const stmt="INSERT INTO hqse_reader_bookmarks(session_id,kind,document_sha,page,zoom) SELECT id,?,?,?,? FROM sessions WHERE id=? AND test=1 AND (?='demo' OR EXISTS(SELECT 1 FROM hqse_reader_grants g WHERE g.session_id=sessions.id AND g.document_sha=? AND g.revoked_at IS NULL AND g.expires_at>unixepoch())) ON CONFLICT(session_id,kind) DO UPDATE SET document_sha=excluded.document_sha,page=excluded.page,zoom=excluded.zoom,updated_at=unixepoch()";
 const result=await db.prepare(stmt).bind(b.kind,v.documentSha,b.page,b.zoom,s.id,b.kind,v.documentSha).run();if(result.success!==true||result.meta?.changes!==1)return json({error:"Salvataggio non autorizzato"},403);
 const saved=await readerState(db,s,b.kind);return saved?json(saved):json({error:"Segnalibro non disponibile"},403);
 }catch{return json({error:"Lettore temporaneamente non disponibile"},503)}
}
function readerPage(){return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | Consultazione documenti</title><style>*{box-sizing:border-box}body{margin:0;background:#f8f9fd;color:#14243a;font:17px/1.5 system-ui}main{max-width:1100px;margin:auto;padding:16px}section{border:1px solid #dfe4ef;border-radius:16px;background:white;padding:16px;margin:12px 0}label{display:block;margin:10px 0}button,input,select{font:inherit;min-height:44px;max-width:100%;padding:8px}button{border:1px solid #4530a0;border-radius:10px;color:#4530a0;background:white;margin:4px}button:disabled{opacity:.5}a{color:#4530a0;display:inline-block;padding:10px}iframe{width:100%;height:68vh;border:1px solid #ccd3e0;border-radius:12px}#text{white-space:pre-line;overflow-wrap:anywhere}#index{max-height:210px;overflow:auto}#index button{text-align:left}input[type=search]{width:100%}strong{overflow-wrap:anywhere}[hidden]{display:none!important}:focus-visible{outline:3px solid #5143bd;outline-offset:3px}@media(max-width:520px){main{padding:10px}section{padding:12px}iframe{height:55vh}}</style></head><body><main><p>HQSE FREEDOM 300 · CONSULTAZIONE PROTETTA</p><h1>Il tuo dossier</h1><p>Il documento di collaudo contiene 79 pagine sintetiche, non il dossier originale. Quest’ultimo richiede una specifica autorizzazione, il controllo d’integrità e il completamento dell’orientamento. Nessuna consultazione di prova equivale a firma o presa visione dell’originale.</p><section><button id="start" type="button">Avvia o riprendi sessione</button><button id="demo" type="button" disabled>Documento sintetico</button><button id="original" type="button" disabled>Dossier originale autorizzato</button><p id="status" role="status" aria-live="polite"></p></section><section id="reader" hidden><h2 id="title"></h2><p id="position"></p><label for="page">Pagina (1–79)</label><input id="page" type="number" min="1" max="79" value="1"><label for="zoom">Zoom PDF</label><select id="zoom"><option value="75">75%</option><option value="100" selected>100%</option><option value="125">125%</option><option value="150">150%</option><option value="200">200%</option></select><button id="prev" type="button">Precedente</button><button id="next" type="button">Successiva</button><button id="save" type="button">Salva segnalibro e visualizza</button><p><a id="open" target="_blank" rel="noopener noreferrer">Apri PDF nel lettore del dispositivo</a></p><p id="text" aria-live="polite"></p><iframe id="pdf" title="Documento PDF"></iframe><p>Zoom, ricerca nel testo e indice del PDF dipendono anche dal lettore nativo; se il dispositivo non incorpora il PDF, aprilo in una nuova scheda. Il segnalibro memorizza la pagina selezionata qui, non lo scorrimento interno al lettore nativo.</p><label for="search">Cerca nel testo indicizzato o digita il numero di pagina</label><input id="search" type="search" maxlength="80"><p id="matches" role="status"></p><div id="index" aria-label="Indice pagine"></div><button id="hide" type="button">Chiudi documento</button></section><p><a href="/orientamento">Orientamento</a> · <a href="/">Torna alla Super App</a></p></main><script src="/lettore-dossier.js" defer></script></body></html>'}
// This optional index only opens with the exact bytes obtained through the protected PDF endpoint.
async function openReaderIndex(encoded,blob,digest){
 const packed=Uint8Array.from(atob(encoded),x=>x.charCodeAt(0));
 const material=await new Blob(["HQSE-INDEX-1:",blob]).arrayBuffer();
 const raw=await crypto.subtle.digest("SHA-256",material);
 const key=await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
 const bytes=await crypto.subtle.decrypt({name:"AES-GCM",iv:packed.slice(0,12),additionalData:new TextEncoder().encode(digest)},key,packed.slice(12));
 const pages=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
 if(!Array.isArray(pages)||pages.length!==79||!pages.every(x=>typeof x==="string"&&x.length>0&&x.length<=8000))throw Error("Indice non disponibile");
 return pages.map((text,i)=>({page:i+1,title:"Pagina "+(i+1),text}));
}
export {openReaderIndex};
function readerClient(){
 const $=id=>document.getElementById(id),el=(tag,value)=>{const a=document.createElement(tag);a.textContent=value;return a};
 let state=null,started=false,busy=false,url=null,generation=0;
 const note=t=>$("status").textContent=t;
 function close(){generation++;if(url)URL.revokeObjectURL(url);url=null;state=null;$("pdf").src="about:blank";$("open").removeAttribute("href");$("reader").hidden=true;$("index").replaceChildren();$("text").textContent="";$("search").value="";$("matches").textContent=""}
 function buttons(){for(const id of ["start","demo","original","save","prev","next"])$(id).disabled=busy||({start:false,demo:!started,original:!started,save:!state,prev:!state||state.page===1,next:!state||state.page===79}[id])}
 async function api(path,body){const opts={cache:"no-store",credentials:"same-origin",redirect:"error"};if(body!==undefined){opts.method="POST";opts.headers={"Content-Type":"application/json"};opts.body=JSON.stringify(body)}const r=await fetch(path,opts),j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non disponibile");return j}
 function index(){
  if(!state)return;
  const normalize=v=>v.trim().toLocaleLowerCase("it").replace(/\s+/g," ");
  const q=normalize($("search").value);
  const hits=state.index.filter(x=>/^\d+$/.test(q)?x.page===Number(q):normalize(x.title+" "+(x.text||"")).includes(q));
  $("matches").textContent=hits.length?"Pagine trovate · "+hits.length:"Nessuna pagina trovata";
  $("index").replaceChildren();
  for(const x of hits){
   const b=el("button",x.page+" · "+x.title);
   b.type="button";if(x.page===state.page)b.setAttribute("aria-current","page");
   b.onclick=()=>void run(()=>save(x.page,state.zoom));$("index").append(b);
  }
 }
 function render(){if(!state||!url)return;$("title").textContent=state.kind==="demo"?"Documento sintetico di prova":"Dossier originale autorizzato";$("page").value=state.page;$("zoom").value=String(state.zoom);$("position").textContent="Pagina "+state.page+" / 79 · zoom "+state.zoom+"%"+(state.updatedAt?" · segnalibro salvato":"");const fragment="#page="+state.page+"&zoom="+state.zoom;$("pdf").src=url+fragment;$("open").href=url+fragment;$("text").textContent=state.index[state.page-1].text||"Per la ricerca nel contenuto usa il lettore PDF nativo, se disponibile.";$("text").style.fontSize=state.index[state.page-1].text?state.zoom+"%":"";$("reader").hidden=false;index();buttons()}
 async function load(kind){close();const gen=generation,v=await api("/api/reader/state?kind="+kind);const r=await fetch(v.source,{cache:"no-store",credentials:"same-origin",redirect:"error"});if(!r.ok||!(r.headers.get("Content-Type")||"").includes("application/pdf"))throw Error("Documento non disponibile");const blob=await r.blob();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await blob.arrayBuffer())),b=>b.toString(16).padStart(2,"0")).join("");
 if(gen!==generation)return;
 if(digest!==v.documentSha)throw Error("Integrità del documento non confermata");
 if(v.kind==="original"&&v.sealedIndex){
  try{v.index=await openReaderIndex(v.sealedIndex,blob,digest)}catch{/* Keep native PDF fallback when sidecar is unavailable or stale. */}
  delete v.sealedIndex;
 }
 if(gen!==generation)return;
 url=URL.createObjectURL(blob);state=v;render()}
 async function save(page,zoom){if(!state)return;const g=generation,v=await api("/api/reader/bookmark",{kind:state.kind,page,zoom});if(g!==generation)return;if(v.documentSha!==state.documentSha||v.kind!==state.kind){close();throw Error("Documento cambiato. Riaprilo per continuare.")}v.index=state.index;state=v;render()}
 async function run(fn){if(busy)return;busy=true;buttons();try{await fn();note("Consultazione di prova aggiornata.")}catch(err){if(state?.kind==="original")close();note(err.message)}finally{busy=false;buttons()}}
 $("start").onclick=()=>void run(async()=>{await api("/api/start",{});started=true;await load("demo")});$("demo").onclick=()=>void run(()=>load("demo"));$("original").onclick=()=>void run(()=>load("original"));$("prev").onclick=()=>void run(()=>save(state.page-1,state.zoom));$("next").onclick=()=>void run(()=>save(state.page+1,state.zoom));$("save").onclick=()=>void run(()=>save(Number($("page").value),Number($("zoom").value)));$("search").oninput=index;$("hide").onclick=()=>{close();buttons()};window.addEventListener("pagehide",close);buttons();
}
async function readerReleaseFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(p.startsWith("/api/reader/"))return readerApi(r,e);
 if(r.method==="GET"&&p==="/lettore-dossier")return html(readerPage());
 if(r.method==="GET"&&p==="/lettore-dossier.js")return new Response(openReaderIndex.toString()+"\n("+readerClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 if(p==="/api/document/dossier"&&r.method==="GET"||p==="/api/document-status"&&r.method==="GET"||p==="/api/review"&&r.method==="POST"){
  try{
   if(p==="/api/review"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
   const s=await getSession(r,e.DB);if(!s||s.test!==1||!completeQ(JSON.parse(s.answers)))return json({error:"Completa il questionario"},403);
   if(!await readerOriginalGrant(e.DB,s))return p==="/api/document-status"?json({dossier:false,offer:false,authorizationRequired:true}):json({error:"Autorizzazione individuale al dossier richiesta"},403);
   const response=await archiveReleaseFetch(r,e,ctx);
   if(response.ok&&!await readerOriginalGrant(e.DB,s))return json({error:"Autorizzazione scaduta o revocata"},403);
   return response;
  }catch{return json({error:"Autorizzazione dossier non verificabile"},503)}
 }
 const res=await archiveReleaseFetch(r,e,ctx);if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.27.0-turbo",releaseId:"hqse-027-reader-20261215-a",protectedDossierReader:true,syntheticReaderPages:79,originalSessionGrantRequired:true});
 if(["/","/orientamento","/onboarding-test","/fascicolo-test"].includes(p))return html((await res.text()).replace("</main>",'<p><a href="/lettore-dossier">Lettore dossier e segnalibro di prova</a></p></main>'));
 return res;
}
export {readerDemoIndex,readerDemoPdf,readerInput,readerOriginalGrant};

const WRITE_BUDGET=Object.freeze({"/api/lab/draft":36,"/api/lab/accept":24,"/api/lab/payment/create":12,"/api/lab/payment/receipt":12,"/api/lab/payment/preview":60,"/api/lab/payment/simulate":12,"/api/lab/application/submit":12,"/api/lab/reservation/hold":12,"/api/contract-preview":12,"/api/review":12});
const JSON_GUARDS=Object.freeze({"/api/start":8192,"/api/answer":8192,"/api/delete":8192,"/api/lab/draft":512,"/api/lab/accept":512,"/api/lab/payment/create":512,"/api/lab/payment/preview":512,"/api/lab/payment/simulate":512,"/api/lab/application/submit":512,"/api/lab/reservation/hold":128,"/api/contract-preview":256,"/api/review":512});
function mutationBudgetLimit(p){return WRITE_BUDGET[p]||0}
function writeBodyAllowed(p,b){
 if(!b||typeof b!=="object"||Array.isArray(b))return false;
 const k=Object.keys(b),exact=(...a)=>k.length===a.length&&a.every(x=>Object.hasOwn(b,x));
 switch(p){case "/api/start":case "/api/delete":return exact();case "/api/answer":return exact("key","value");case "/api/lab/draft":return exact("n");case "/api/lab/accept":return exact("sha","ack","specific");case "/api/lab/payment/create":return exact("sha");case "/api/lab/payment/preview":return exact("sha","asOf","paid","refundLast");case "/api/lab/payment/simulate":return exact("sha","confirm");case "/api/contract-preview":return exact("installments");case "/api/review":return exact("ack","reviewed");default:return true}
}
async function boundedMutation(r,e){
 const u=new URL(r.url),p=u.pathname,pdf=p==="/api/lab/payment/receipt",limit=pdf?8192:JSON_GUARDS[p];
 if(r.method!=="POST"||!limit)return {request:r};
 if(r.headers.get("Origin")!==u.origin)return {response:json({error:"Origine non autorizzata"},403)};
 const type=(r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase();
 if(type!==(pdf?"application/pdf":"application/json"))return {response:json({error:pdf?"PDF sintetico richiesto":"JSON richiesto"},415)};
 if(!pdf&&u.search)return {response:json({error:"Parametri non consentiti"},400)};
 if(pdf&&([...u.searchParams.keys()].length!==1||u.searchParams.getAll("sha").length!==1||!/^[a-f0-9]{64}$/.test(u.searchParams.get("sha")||"")))return {response:json({error:"Riferimento sintetico richiesto"},400)};
 const bytes=await labPaymentRead(r,limit);if(!bytes)return {response:json({error:"Richiesta troppo grande"},413)};
 if(!pdf){let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return {response:json({error:"JSON non valido"},400)}}if(!writeBodyAllowed(p,b))return {response:json({error:"Campi non consentiti"},400)}}
 const budget=mutationBudgetLimit(p);
 if(budget){const s=await getSession(r,e.DB);if(!s||s.test!==1)return {response:json({error:"Sessione sintetica richiesta"},p==="/api/review"||p==="/api/contract-preview"?403:401)};
 const scope="write:"+await hashHex(new TextEncoder().encode(s.id+":"+p));if(!await requestBudget(e.DB,scope,budget))return {response:json({error:"Troppe richieste. Riprova tra un minuto."},429,{"Retry-After":"60"})};}
 const headers=new Headers(r.headers);headers.delete("Content-Length");return {request:new Request(r.url,{method:r.method,headers,body:bytes})};
}
const MC_FLOW=[[2,2,5,1],[1,3,5,1],[1,3,5,1],[1,1,7,1],[1,3,5,1],[1,2,5,2]];
function masterclassMaterials(guide=false){
 const d=HQSE_MASTERCLASS,esc=escP2;
 const lessons=d.lessons.map((l,i)=>'<section><p class="eyebrow">'+String(i*10).padStart(2,"0")+'–'+String(i*10+10).padStart(2,"0")+' minuti · Tappa '+(i+1)+'</p><h2>'+esc(l.title)+'</h2><p><strong>Obiettivo:</strong> '+esc(l.goal)+'</p>'+(guide?'<p><strong>Regia:</strong> '+MC_FLOW[i].map((n,j)=>n+' min '+["apertura","spiegazione","esercitazione","verifica"][j]).join(" · ")+'</p>':'')+l.reading.map(x=>'<p>'+esc(x)+'</p>').join("")+'<p class="case">'+esc(l.example)+'</p><p><strong>Attività:</strong> '+esc(l.exercise)+'</p><div class="lines" role="region" aria-label="Spazio per gli appunti"></div>'+(guide?'<p><strong>Risposta attesa:</strong> '+esc(d.questions[i].a[d.questions[i].correct])+' — '+esc(d.questions[i].why)+'</p>':'')+'</section>').join("");
 const sheet=d.worksheet.map(([label,help])=>'<section><h3>'+esc(label)+'</h3><p>'+esc(help)+'</p><div class="lines"></div></section>').join("");
 const quiz=d.questions.map(q=>'<li><strong>'+esc(q.q)+'</strong><ol type="A">'+q.a.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol>'+(guide?'<p>Soluzione: '+String.fromCharCode(65+q.correct)+'. '+esc(q.why)+'</p>':'')+'</li>').join("");
 return '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE | '+(guide?"Guida di conduzione":"Quaderno operativo")+'</title><style>*{box-sizing:border-box}body{margin:0;color:#14243a;background:#f8f9fd;font:17px/1.6 system-ui}main{max-width:880px;margin:auto;padding:20px}section{border:1px solid #dfe4ef;padding:18px;border-radius:12px;background:white;margin:14px 0}.eyebrow{font-weight:750;color:#4530a0}.case{border-left:4px solid #5940aa;padding-left:12px}.lines{height:80px;background:repeating-linear-gradient(to bottom,transparent 0,transparent 25px,#b8c2d0 26px,#b8c2d0 27px)}li{margin:8px 0}a{color:#4530a0}@media print{body{background:white;color:#111;font-size:12pt}main{padding:0}section{break-inside:avoid;border:1px solid #bbb}nav{display:none}}:focus-visible{outline:3px solid #5940aa}</style></head><body><main><p class="eyebrow">HQSE FREEDOM 300 · 60 MINUTI</p><h1>'+esc(d.title)+'</h1><h2>'+(guide?'Guida per il facilitatore':'Quaderno di lavoro e autoverifica')+'</h2><p>Materiale orientativo, non abilitante. Nessuna iscrizione, qualifica, incarico o garanzia di reddito. Dati di mercato riferiti al periodo indicato. Non annotare informazioni riservate o dati di terzi. Usa la funzione Stampa per conservare una copia.</p><nav><a href="/masterclass">Torna alla masterclass</a></nav>'+lessons+'<h2>Scheda operativa</h2>'+sheet+'<h2>Autoverifica</h2><ol>'+quiz+'</ol><h2>Domande e prossimi passi</h2><p>Annota requisiti e condizioni da chiarire. Il confronto umano e l’eventuale evento live devono essere organizzati e autorizzati separatamente. Questo materiale è un ripasso testuale, non una registrazione video.</p><p>Fonte del dato di mercato: <a href="'+esc(d.source.url)+'">'+esc(d.source.name)+'</a>.</p><p><a href="/orientamento">Consulta il programma e le risposte alle domande frequenti</a></p></main></body></html>';
}
function mcRegistrationView(row){
 const active=row?.state==="registered";
 return {test:true,realRegistration:false,deliveryEnabled:false,commercialEnrollmentEnabled:false,state:row?.state||"none",revision:row?.revision||0,registeredAt:row?.registered_at||null,cancelledAt:row?.cancelled_at||null,previews:active?[{kind:"registration_received",status:"simulation_only",text:"Registrazione di prova salvata. Nessun evento o posto reale confermato."},{kind:"reminder",status:"simulation_only",text:"Consulta programma e requisiti prima di un eventuale incontro autorizzato. Nessun promemoria inviato."},{kind:"follow_up",status:"simulation_only",text:"Riprendi il quaderno e l’autoverifica. Nessuna comunicazione inviata."}]:[],materials:"/masterclass/materiali",guide:"/masterclass/guida",replayMode:"text_review_only",recordingAvailable:false};
}
async function mcRegistrationApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["status","register","cancel"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="status"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if(action!=="status"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
 const s=await getSession(r,db);if(!s||s.test!==1)return json({error:"Sessione sintetica richiesta"},401);
 const read=()=>db.prepare("SELECT state,revision,registered_at,cancelled_at FROM hqse_lab_masterclass_registration WHERE session_id=?").bind(s.id).first();
 if(action==="status")return json(mcRegistrationView(await read()));
 if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
 const bytes=await labPaymentRead(r,128);if(!bytes)return json({error:"Richiesta troppo grande"},413);
 let b;try{b=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return json({error:"JSON non valido"},400)}
 if(!b||typeof b!=="object"||Array.isArray(b)||Object.keys(b).length!==1||b.ack!==true)return json({error:"Conferma esplicita di prova richiesta"},400);
 if(action==="register"){
 if(!await requestBudget(db,"masterclass:"+await hashHex(new TextEncoder().encode(s.id)),12))return json({error:"Troppe richieste"},429,{"Retry-After":"60"});
 await db.prepare("INSERT INTO hqse_lab_masterclass_registration(session_id,state) SELECT id,'registered' FROM sessions WHERE id=? AND test=1 ON CONFLICT(session_id) DO NOTHING").bind(s.id).run();
 }else await db.prepare("UPDATE hqse_lab_masterclass_registration SET state='cancelled',cancelled_at=CURRENT_TIMESTAMP,revision=revision+1 WHERE session_id=? AND state='registered'").bind(s.id).run();
 const row=await read();if(!row)return json({error:"Registrazione di prova non trovata"},404);
 if(action==="register"&&row.state==="cancelled")return json({error:"Registrazione ritirata; nessun invio o riattivazione automatica"},409);
 return json(mcRegistrationView(row));
 }catch{return json({error:"Registrazione di prova non disponibile"},503)}
}
function mcRegistrationClient(){
 const $=id=>document.getElementById(id);let busy=false,started=false,state=null;
 async function api(path,body){const opts={cache:"no-store",credentials:"same-origin",redirect:"error"};if(body!==undefined){opts.method="POST";opts.headers={"Content-Type":"application/json"};opts.body=JSON.stringify(body)}const r=await fetch(path,opts),j=await r.json();if(!r.ok)throw Error(j.error||"Operazione non disponibile");return j}
 const endpoint="/api/lab/masterclass/";const note=t=>$("mc-reg-status").textContent=t;
 function buttons(){$("mc-reg-start").disabled=busy;$("mc-reg-register").disabled=busy||!started||state?.state!=="none"||!$("mc-reg-ack").checked;$("mc-reg-cancel").disabled=busy||state?.state!=="registered"}
 function render(j){state=j;$("mc-reg-previews").replaceChildren();for(const x of j.previews){const p=document.createElement("p");p.textContent=x.text;$("mc-reg-previews").append(p)}note(j.state==="registered"?"Registrazione sintetica attiva. Nessun invio reale.":j.state==="cancelled"?"Registrazione ritirata. Nessun invio.":"Nessuna registrazione di prova.");buttons()}
 async function run(fn){if(busy)return;busy=true;buttons();try{await fn()}catch(err){note(err.message)}finally{busy=false;buttons()}}
 $("mc-reg-start").onclick=()=>void run(async()=>{await api("/api/start",{});started=true;render(await api(endpoint+"status"))});$("mc-reg-ack").onchange=buttons;$("mc-reg-register").onclick=()=>void run(async()=>render(await api(endpoint+"register",{ack:true})));$("mc-reg-cancel").onclick=()=>void run(async()=>render(await api(endpoint+"cancel",{ack:true})));buttons();
}
const MC_REG_SECTION='<section id="registrazione-prova"><h2>Prova il percorso di registrazione</h2><p>Solo simulazione: nessun evento live confermato, nessuna email, nessun pagamento e nessun dato personale.</p><button id="mc-reg-start" type="button">Avvia o riprendi sessione di prova</button><label><input id="mc-reg-ack" type="checkbox"> Confermo esclusivamente la registrazione sintetica</label><button id="mc-reg-register" type="button" disabled>Registra prova</button><button id="mc-reg-cancel" type="button" disabled>Ritira registrazione</button><p id="mc-reg-status" role="status" aria-live="polite"></p><div id="mc-reg-previews"></div></section><section><h2>Materiali e ripasso</h2><p><a href="/masterclass/materiali">Quaderno operativo stampabile</a> · <a href="/masterclass/guida">Guida di conduzione, con soluzioni</a></p><p>Il ripasso testuale non è il replay di un evento registrato. Nessun evento reale è stato programmato.</p></section>';
async function hyperdriveFetch(r,e,ctx){
 const p=new URL(r.url).pathname;
 try{
 if(p.startsWith("/api/lab/masterclass/"))return mcRegistrationApi(r,e);
 if(r.method==="GET"&&p==="/masterclass/materiali")return html(masterclassMaterials(false));
 if(r.method==="GET"&&p==="/masterclass/guida")return html(masterclassMaterials(true));
 if(r.method==="GET"&&p==="/masterclass-registration.js")return new Response("("+mcRegistrationClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 const bounded=await boundedMutation(r,e);if(bounded.response)return bounded.response;
 const res=await readerReleaseFetch(bounded.request,e,ctx);if(!res.ok||r.method!=="GET")return res;
 if(p==="/health")return json({...await res.json(),version:"0.37.0-close",releaseId:"hqse-037-close-20261217-a",sessionMutationBudgets:true,masterclassMaterials:true,masterclassRegistration:"synthetic_only"});
 if(p==="/masterclass")return html((await res.text()).replace("</main>",MC_REG_SECTION+'</main><script src="/masterclass-registration.js" defer></script>'));
 return res;
 }catch{return json({error:"Operazione temporaneamente non disponibile"},503)}
}
export {mutationBudgetLimit,writeBodyAllowed,boundedMutation,masterclassMaterials,mcRegistrationView,MC_FLOW};

const ADMIN_SESSION_COOKIE="__Host-hqse_admin",ADMIN_SESSION_TTL=900;
const ADMIN_GRANTS=Object.freeze({
 viewer:{table:"hqse_admin_view_grants",where:" AND role='viewer'",select:"id,role,expires_at",scope:"aggregate_read_only"},
 reviewer:{table:"hqse_lab_review_grants",where:"",select:"id,expires_at",scope:"synthetic_candidate_review"},
 case_auditor:{table:"hqse_lab_archive_grants",where:" AND role='case_auditor'",select:"id,role,expires_at",scope:"synthetic_case_read_only"}
});
const ADMIN_SESSION_SELECT="SELECT s.grant_id AS id,s.role,s.created,s.expires_at,s.token_hash AS session_hash FROM hqse_admin_sessions s WHERE s.token_hash=? AND s.revoked_at IS NULL AND s.expires_at>unixepoch() AND ((s.role='viewer' AND EXISTS(SELECT 1 FROM hqse_admin_view_grants g WHERE g.id=s.grant_id AND g.role='viewer' AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND g.expires_at>=s.expires_at)) OR (s.role='reviewer' AND EXISTS(SELECT 1 FROM hqse_lab_review_grants g WHERE g.id=s.grant_id AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND g.expires_at>=s.expires_at)) OR (s.role='case_auditor' AND EXISTS(SELECT 1 FROM hqse_lab_archive_grants g WHERE g.id=s.grant_id AND g.role='case_auditor' AND g.revoked_at IS NULL AND g.expires_at>unixepoch() AND g.expires_at>=s.expires_at)))";
function adminSessionToken(r){
 const values=(r.headers.get("Cookie")||"").split(";").map(x=>x.trim()).filter(x=>x.startsWith(ADMIN_SESSION_COOKIE+"="));
 if(values.length!==1)return null;
 const token=values[0].slice(ADMIN_SESSION_COOKIE.length+1);
 return /^[a-f0-9]{64}$/.test(token)?token:null;
}
function adminSessionCookie(token,seconds){return ADMIN_SESSION_COOKIE+"="+token+"; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age="+seconds}
async function adminGrantByToken(db,role,token){
 if(!Object.hasOwn(ADMIN_GRANTS,role)||typeof token!=="string"||!/^[a-f0-9]{64}$/.test(token))return null;
 const policy=ADMIN_GRANTS[role],digest=await hashHex(new TextEncoder().encode(token));
 const row=await db.prepare("SELECT "+policy.select+" FROM "+policy.table+" WHERE token_hash=?"+policy.where+" AND revoked_at IS NULL AND expires_at>unixepoch()").bind(digest).first();
 if(!row||row.role&&row.role!==role||!Number.isSafeInteger(row.expires_at)||row.expires_at<=Math.floor(Date.now()/1000))return null;
 return {...row,role};
}
async function adminSession(r,db){
 const token=adminSessionToken(r);if(!token)return null;
 const digest=await hashHex(new TextEncoder().encode(token)),row=await db.prepare(ADMIN_SESSION_SELECT).bind(digest).first();
 if(!row||!Object.hasOwn(ADMIN_GRANTS,row.role)||!Number.isSafeInteger(row.expires_at)||row.expires_at<=Math.floor(Date.now()/1000))return null;
 return row;
}
async function adminAccess(r,db,role){
 if(r.headers.has("Authorization")){
  const token=(r.headers.get("Authorization")||"").match(/^Bearer ([a-f0-9]{64})$/)?.[1];
  return token?adminGrantByToken(db,role,token):null;
 }
 const row=await adminSession(r,db);return row?.role===role?row:null;
}
async function adminAccessCurrent(db,grant){
 if(!grant.session_hash)return true;
 const row=await db.prepare(ADMIN_SESSION_SELECT).bind(grant.session_hash).first();
 return row?.id===grant.id&&row.role===grant.role&&Number.isSafeInteger(row.expires_at)&&row.expires_at>Math.floor(Date.now()/1000);
}
function adminSessionView(row){
 return {authenticated:true,role:row.role,scope:ADMIN_GRANTS[row.role].scope,expiresAt:new Date(row.expires_at*1000).toISOString(),sessionMaxAgeSeconds:Math.max(0,Math.min(ADMIN_SESSION_TTL,row.expires_at-Math.floor(Date.now()/1000))),commercialEnrollmentEnabled:false};
}
async function adminAuthApi(r,e){
 const u=new URL(r.url),action=u.pathname.split("/").pop(),db=e.DB;
 if(!["login","status","logout"].includes(action))return json({error:"Percorso non disponibile"},404);
 if(r.method!==(action==="status"?"GET":"POST"))return json({error:"Metodo non consentito"},405);
 if(u.search)return json({error:"Parametri non consentiti"},400);
 if(r.headers.has("Authorization"))return json({error:"Usa la sessione riservata"},400);
 if(action!=="status"&&r.headers.get("Origin")!==u.origin)return json({error:"Origine non autorizzata"},403);
 try{
  if(action==="status"){
   const active=await adminSession(r,db);
   return active?json(adminSessionView(active)):json({authenticated:false,error:"Accesso non autorizzato o scaduto"},401,{"Set-Cookie":adminSessionCookie("",0)});
  }
  if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return json({error:"JSON richiesto"},415);
  const bytes=await labPaymentRead(r,512);if(!bytes)return json({error:"Richiesta troppo grande"},413);
  let body;try{body=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return json({error:"JSON non valido"},400)}
  if(!body||typeof body!=="object"||Array.isArray(body))return json({error:"Oggetto JSON richiesto"},400);
  if(action==="logout"){
   if(Object.keys(body).length)return json({error:"Campi non consentiti"},400);
   const token=adminSessionToken(r);
   if(token)await db.prepare("UPDATE hqse_admin_sessions SET revoked_at=unixepoch() WHERE token_hash=? AND revoked_at IS NULL").bind(await hashHex(new TextEncoder().encode(token))).run();
   return json({authenticated:false,loggedOut:true,commercialEnrollmentEnabled:false},200,{"Set-Cookie":adminSessionCookie("",0)});
  }
  if(Object.keys(body).length!==2||!Object.hasOwn(ADMIN_GRANTS,body.role)||typeof body.token!=="string"||!/^[a-f0-9]{64}$/.test(body.token))return json({error:"Ruolo e chiave temporanea richiesti"},400);
  if(!await requestBudget(db,"admin-auth:global",120))return json({error:"Troppe richieste di accesso; riprova fra un minuto"},429,{"Retry-After":"60"});
  const connectingIp=r.headers.get("CF-Connecting-IP")||"",source=/^[0-9a-fA-F:.]{3,64}$/.test(connectingIp)?connectingIp:"unavailable";
  const originScope="admin-auth:"+await hashHex(new TextEncoder().encode(source+":"+Math.floor(Date.now()/60000)));
  if(!await requestBudget(db,originScope,10))return json({error:"Troppe richieste di accesso; riprova fra un minuto"},429,{"Retry-After":"60"});
  const grant=await adminGrantByToken(db,body.role,body.token);
  if(!grant)return json({error:"Accesso non autorizzato o scaduto"},401);
  const policy=ADMIN_GRANTS[grant.role],token=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,"0")).join(""),digest=await hashHex(new TextEncoder().encode(token)),oldToken=adminSessionToken(r);
  const statements=[];
  if(oldToken)statements.push(db.prepare("UPDATE hqse_admin_sessions SET revoked_at=unixepoch() WHERE token_hash=? AND revoked_at IS NULL").bind(await hashHex(new TextEncoder().encode(oldToken))));
  statements.push(db.prepare("INSERT INTO hqse_admin_sessions(token_hash,grant_id,role,expires_at) SELECT ?,id,?,min(expires_at,unixepoch()+900) FROM "+policy.table+" WHERE id=? AND token_hash=?"+policy.where+" AND revoked_at IS NULL AND expires_at>unixepoch() RETURNING token_hash,grant_id,role").bind(digest,grant.role,grant.id,await hashHex(new TextEncoder().encode(body.token))));
  const written=await db.batch(statements),last=written[written.length-1];
  if(last?.success!==true||last.results?.length!==1||last.results[0].token_hash!==digest||last.results[0].grant_id!==grant.id||last.results[0].role!==grant.role)return json({error:"Accesso non autorizzato o scaduto"},401,{"Set-Cookie":adminSessionCookie("",0)});
  const active=await db.prepare(ADMIN_SESSION_SELECT).bind(digest).first();
  if(!active||active.id!==grant.id||active.role!==grant.role||active.session_hash!==digest)return json({error:"Accesso non autorizzato o scaduto"},401,{"Set-Cookie":adminSessionCookie("",0)});
  const view=adminSessionView(active);
  return json(view,200,{"Set-Cookie":adminSessionCookie(token,view.sessionMaxAgeSeconds)});
 }catch{return json({error:"Accesso amministrativo temporaneamente non disponibile"},503)}
}
const CASCADE_API_METHODS=Object.freeze(Object.fromEntries([
 ["/api/interesse/status","GET"],["/api/interesse/list","GET"],...["count","pair","send","stage","delete","switch","logout"].map(x=>["/api/interesse/"+x,"POST"]),
 ...["/api/availability","/api/document-status","/api/profile","/api/turbo/catalog","/api/turbo/faq","/api/turbo/pricing","/api/turbo/schedule","/api/turbo/offer-preview","/api/lab/onboarding","/api/lab/progress","/api/admin/summary","/api/admin/auth/status","/api/admin/review/queue","/api/document/dossier","/api/reader/state","/api/reader/demo.pdf"].map(p=>[p,"GET"]),
 ...["/api/start","/api/answer","/api/delete","/api/review","/api/complete","/api/contract-preview","/api/lab/draft","/api/lab/accept","/api/admin/auth/login","/api/admin/auth/logout","/api/admin/review/transition","/api/reader/bookmark","/api/document-upload/dossier"].map(p=>[p,"POST"]),
 ...["status","fixture"].map(p=>["/api/lab/payment/"+p,"GET"]),...["create","receipt","simulate","preview"].map(p=>["/api/lab/payment/"+p,"POST"]),
 ...["application","reservation","relationship","masterclass"].map(p=>["/api/lab/"+p+"/status","GET"]),
 ...["submit","withdraw"].map(p=>["/api/lab/application/"+p,"POST"]),...["hold","release"].map(p=>["/api/lab/reservation/"+p,"POST"]),
 ...["request","verify","consent","cancel","refresh","compare"].map(p=>["/api/lab/relationship/"+p,"POST"]),...["register","cancel"].map(p=>["/api/lab/masterclass/"+p,"POST"]),
 ...["list","status"].map(p=>["/api/lab/case/"+p,"GET"]),...["draft","accept","copy"].map(p=>["/api/lab/case/"+p,"POST"]),...["list","case","receipt"].map(p=>["/api/admin/archive/"+p,"GET"])
]));
async function cascadeBoundary(r){
 const u=new URL(r.url),p=u.pathname;
 if(!p.startsWith("/api/"))return {request:r};
 if(!Object.hasOwn(CASCADE_API_METHODS,p))return {response:json({error:"Percorso non disponibile"},404)};
 if(r.method!==CASCADE_API_METHODS[p])return {response:json({error:"Metodo non consentito"},405,{Allow:CASCADE_API_METHODS[p]})};
 if(u.search.length>2048)return {response:json({error:"Indirizzo troppo lungo"},414)};
 const keys=[...u.searchParams.keys()];
 if(keys.some(k=>/^(?:token|secret|password|authorization|access_token)$/i.test(k)))return {response:json({error:"Credenziali nell'indirizzo non consentite"},401)};
 if(new Set(keys).size!==keys.length)return {response:json({error:"Parametri duplicati non consentiti"},400)};
 const source=r.headers.get("Origin"),site=r.headers.get("Sec-Fetch-Site");
 if(source!==null&&source!==u.origin||site==="cross-site"||site==="same-site"||r.method==="POST"&&source!==u.origin)return {response:json({error:"Origine non autorizzata"},403)};
 if((r.headers.get("Cookie")||"").length>8192)return {response:json({error:"Intestazioni non valide"},431)};
 if(r.method!=="POST"||p==="/api/document-upload/dossier"||p==="/api/lab/payment/receipt")return {request:r};
 if((r.headers.get("Content-Type")||"").split(";")[0].trim().toLowerCase()!=="application/json")return {response:json({error:"JSON richiesto"},415)};
 const bodyLimit=JSON_GUARDS[p]||(p.startsWith("/api/lab/masterclass/")||p.startsWith("/api/lab/reservation/")?128:p.startsWith("/api/lab/")||p.startsWith("/api/admin/")||p==="/api/reader/bookmark"?512:8192);
 const bytes=await labPaymentRead(r,bodyLimit);if(!bytes)return {response:json({error:"Richiesta troppo grande"},413)};
 let body;try{body=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes))}catch{return {response:json({error:"JSON non valido"},400)}}
 if(!body||typeof body!=="object"||Array.isArray(body))return {response:json({error:"Oggetto JSON richiesto"},400)};
 const headers=new Headers(r.headers);headers.delete("Content-Length");
 return {request:new Request(r.url,{method:r.method,headers,body:bytes})};
}
function adminBrowserAuth(){
 let expiryTimer;
 function expires(session){clearTimeout(expiryTimer);if(session?.authenticated){const delay=Math.max(0,Math.min(900000,Date.parse(session.expiresAt)-Date.now()));expiryTimer=setTimeout(()=>window.dispatchEvent(new Event("hqse-admin-expired")),delay)}return session}
 async function request(action,body){
  const options={cache:"no-store",credentials:"same-origin",redirect:"error"};
  if(body!==undefined){options.method="POST";options.headers={"Content-Type":"application/json"};options.body=JSON.stringify(body)}
  const response=await fetch("/api/admin/auth/"+action,options),data=await response.json();
  if(response.status===401)return null;
  if(!response.ok)throw Error(data.error||"Accesso amministrativo non disponibile.");
  return data;
 }
 window.HQSEAdminAuth=Object.freeze({
  async login(role,token){const session=await request("login",{role,token});if(!session?.authenticated||session.role!==role)throw Error("Chiave non valida, scaduta o non autorizzata per questo pannello.");return expires(session);},
  async resume(role){const session=await request("status");return expires(session?.authenticated&&session.role===role?session:null);},
  async logout(){clearTimeout(expiryTimer);const state=await request("logout",{});if(state?.loggedOut!==true)throw Error("Disconnessione non confermata: riprova appena torna la connessione.");return state;}
 });
}
async function cascadeFetch(r,e,ctx){
 try{
  const boundary=await cascadeBoundary(r);if(boundary.response)return boundary.response;
  r=boundary.request;const p=new URL(r.url).pathname;
  if(p.startsWith("/api/interesse/"))return await intakeAPI(r,e.DB);
  if(p.startsWith("/api/admin/auth/"))return await adminAuthApi(r,e);
  if(p==="/admin-auth.js"&&r.method==="GET")return new Response("("+adminBrowserAuth.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
  const response=await hyperdriveFetch(r,e,ctx);
  if(p==="/health"&&response.ok&&r.method==="GET")return json({...await response.json(),adminSession:{httpOnly:true,maxAgeSeconds:ADMIN_SESSION_TTL,roles:["viewer","reviewer","case_auditor"],permanentIdentityConfigured:false},apiBoundary:true});
  if(["/admin","/admin/candidature","/admin/fascicoli"].includes(p)&&response.ok&&r.method==="GET")return html((await response.text()).replace("</h1>",'</h1><p><a href="/gestione">Gestisci le candidature del Master →</a></p>').replace('<script src=','<script src="/admin-auth.js" defer></script><script src=').replace("La chiave rimane in memoria per la sola scheda. Non viene salvata nel browser né inserita nell'indirizzo della pagina.","La chiave apre una sessione riservata di massimo 15 minuti e viene cancellata dal campo. Il pulsante Blocca revoca la sessione."));
  return response;
 }catch{return json({error:"Operazione temporaneamente non disponibile"},503)}
}
export {adminSessionToken,adminSessionCookie,adminAccess,adminSessionView,cascadeBoundary,ADMIN_SESSION_TTL};
// Informational audience variants reuse the existing landing and orientation flow.
const LANDING_AUDIENCES=Object.freeze([["diplomati-tecnici","Diplomati tecnici","Ingresso con verifica del titolo e dell'esperienza","Mappa dei requisiti, scelta graduale, nessuna abilitazione automatica"],["neolaureati-e-laureati","Neolaureati e laureati","Collegare studio e attività applicative","Casi guidati, verifica delle competenze e dei requisiti"],["dipendenti-e-stagionali","Dipendenti e lavoratori stagionali","Compatibilità con orari e vincoli di ruolo","Stima ore/settimana, pianificazione realistica, niente promessa di secondo reddito"],["consulenti-e-professionisti","Consulenti e liberi professionisti","Confini degli incarichi, aggiornamento, strumenti","Perimetro servizio, responsabilità, eventuali accordi separati"],["operatori-hse","Operatori HSE","Integrare competenze e capire requisiti distinti","Mappa di competenze, ruoli e percorsi"],["formatori","Formatori","Progettare lezioni e verifiche","Esercitazioni, didattica, requisiti del formatore"],["imprenditori","Imprenditori","Comprendere i bisogni aziendali","Quadro delle responsabilità e domande da porre ai professionisti"],["persone-in-transizione","Persone in transizione","Ridurre incertezza prima di investire","Orientamento senza obbligo di candidatura, alternative e tempi"]].map(row=>Object.freeze(row)));
function audienceSelector(selected){
 const links=LANDING_AUDIENCES.map(([slug,label])=>'<li><a class="linkbutton alt" href="/per/'+slug+'"'+(selected===slug?' aria-current="page"':'')+'>'+escP2(label)+'</a></li>').join("");
 const label=LANDING_AUDIENCES.find(row=>row[0]===selected)?.[1];
 return '<details class="card" id="punti-di-partenza"><summary style="cursor:pointer;font-weight:700;min-height:44px">Il tuo punto di partenza'+(label?': '+escP2(label):'')+'</summary><nav aria-label="Punti di partenza per l’orientamento"><ul class="grid" style="list-style:none;padding:0;margin:12px 0">'+links+'</ul><p><a href="/"'+(!selected?' aria-current="page"':'')+'>Vista generale</a></p></nav></details>';
}
function audienceLandingPage(page,audience){
 if(audience){
  const [,label,need,approach]=audience;
  page=page.replace(/<title>[^<]*<\/title>/,'<title>HQSE FREEDOM 300 | '+escP2(label)+'</title>')
   .replace(/<h1>[\s\S]*?<\/h1><p>[\s\S]*?<\/p>/,'<h1>'+escP2(label)+'</h1><p>'+escP2(need)+'</p><p class="muted">'+escP2(approach)+'</p>');
 }
 return page.replace('</header>','</header><p id="master-link"><a class="linkbutton" href="/master">Master HQSE · Programma, rate e contatto diretto</a></p>'+audienceSelector(audience?.[0]));
}
const INTAKE_NOTICE="HQSE-INFO-20261217-1";
const INTAKE_STAGES=["Nuova","Da ricontattare","Colloquio","In valutazione","Lista di attesa","Archiviata"];
const STUDY=["Da valutare","Fino a 5 ore","5–10 ore","Oltre 10 ore"];
const SCHOOL=["Da valutare","Diploma","Laurea","Altro"];
const OWNER_WHERE="fingerprint=? AND (expires=0 OR expires>unixepoch()) AND revoked IS NULL";
const INTAKE_OPEN="EXISTS(SELECT 1 FROM hqse_intake_devices WHERE (expires=0 OR expires>unixepoch()) AND revoked IS NULL AND enabled=1 AND notice=?)";
const ownerCookie=(value,ttl)=>"__Host-hqse_intake="+value+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age="+ttl;
async function intakeAPI(r,db){
 const u=new URL(r.url),op=u.pathname.slice("/api/interesse/".length);
 if(u.search)return json({error:"Parametri non ammessi"},400);
 const b=r.method==="POST"?await r.json():{};
 const exact=(...keys)=>Object.keys(b).length===keys.length&&keys.every(k=>Object.hasOwn(b,k));
 const bad=()=>json({error:"Controlla i campi e la presa visione dell’informativa."},400);
 const busy=()=>json({error:"Troppi tentativi. Riprova tra un minuto."},429);
 const pause=()=>json({error:"Modulo non attivo. Scrivi direttamente a Mirco."},409);
 const digest=s=>hashHex(new TextEncoder().encode(s));
 if(op==="status")return json({enabled:!!(await db.prepare("SELECT "+INTAKE_OPEN+" AS active").bind(INTAKE_NOTICE).first()).active,notice:INTAKE_NOTICE});
 if(op==="count"){
  if(!exact("kind")||!["view","case","offer","start"].includes(b.kind))return bad();
  if(!await requestBudget(db,"intake:aggregates",180))return busy();
  await db.prepare("INSERT INTO hqse_intake_counts(day,kind) SELECT date('now'),? WHERE "+INTAKE_OPEN+" ON CONFLICT(day,kind) DO UPDATE SET n=n+1").bind(b.kind,INTAKE_NOTICE).run();
  return json({ok:true});
 }
 if(op==="send"){
  if(!exact("id","name","email","phone","goal","terms","channel","education","availability","notice","read")||b.notice!==INTAKE_NOTICE||b.read!==true||
   typeof b.id!=="string"||!/^([a-f0-9]{32})$/.test(b.id)||typeof b.name!=="string"||!/^([\p{L}\p{M} .’'-]{2,70})$/u.test(b.name.trim())||!/[\p{L}]/u.test(b.name)||
   typeof b.email!=="string"||b.email.length>180||!/^[-a-z0-9_+.]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(b.email)||b.email.includes("..")||
   !Number.isInteger(b.goal)||!QUICK_GOALS[b.goal]||(b.terms!==null&&!turboPlan(b.terms))||!STUDY.includes(b.availability)||!SCHOOL.includes(b.education)||
   !["email","telefono","WhatsApp"].includes(b.channel)||typeof b.phone!=="string"||(b.channel==="email"?b.phone!=="":!/^\+[1-9]\d{7,14}$/.test(b.phone)))return bad();
  const scope=await digest("hqse-intake:"+Math.floor(Date.now()/60000)+":"+(r.headers.get("CF-Connecting-IP")||"local"));
  if(!await requestBudget(db,"leads:"+scope,8)||!await requestBudget(db,"leads:total",90))return busy();
  const email=b.email.toLowerCase(),name=b.name.trim();
  const ref="HQ-"+(await digest(JSON.stringify([b.id,email,name,b.goal,b.terms,b.phone,b.channel,b.education,b.availability]))).slice(0,20).toUpperCase();
  const result=await db.prepare("INSERT INTO hqse_intake(reference,email,name,goal,terms,plan_supplied,availability,education,channel,phone,notice) SELECT ?,?,?,?,?,?,?,?,?,?,? WHERE "+INTAKE_OPEN+" ON CONFLICT(reference) DO UPDATE SET reference=excluded.reference RETURNING reference").bind(ref,email,name,b.goal,b.terms??1,Number(b.terms!==null),b.availability,b.education,b.channel,b.phone,b.notice,INTAKE_NOTICE).first();
  return result?json({reference:result.reference,enrolled:false,emailVerified:false},201):pause();
 }
 const token=(r.headers.get("Cookie")||"").split(";").map(x=>x.trim()).find(x=>/^__Host-hqse_intake=[0-9a-f]{64}$/.test(x))?.split("=")[1];
 if(op==="pair"&&exact()){
  const raw=token||Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,"0")).join("");
  return json({fingerprint:await digest(raw)},200,token?{}:{"Set-Cookie":ownerCookie(raw,34560000)});
 }
 const id=token?await digest(token):null;
 const deny=()=>json({error:"Dispositivo non associato o accesso scaduto."},401);
 if(!id)return deny();
 const auth=await db.prepare("SELECT enabled,notice,expires FROM hqse_intake_devices WHERE "+OWNER_WHERE).bind(id).first();
 if(!auth)return deny();
 if(op==="list"){
  const list=await db.prepare("SELECT reference,name,email,goal,CASE WHEN plan_supplied=1 THEN terms END AS terms,education,availability,channel,phone,created,stage,revision,history FROM hqse_intake WHERE created>unixepoch()-2592000 AND EXISTS(SELECT 1 FROM hqse_intake_devices WHERE "+OWNER_WHERE+") ORDER BY created DESC,reference").bind(id).all();
  let counts=null;
  try{const sums=await db.prepare("SELECT kind,sum(n) n FROM hqse_intake_counts WHERE day>=date('now','-28 days') AND day<date('now') GROUP BY kind").all();
   const period=await db.prepare("SELECT count(*) n FROM hqse_intake WHERE created>=unixepoch('now','start of day','-28 days') AND created<unixepoch('now','start of day')").first();
   const today=await db.prepare("SELECT kind,n FROM hqse_intake_counts WHERE day=date('now')").all();
   counts={period:Object.fromEntries(sums.results.map(x=>[x.kind,x.n])),today:Object.fromEntries(today.results.map(x=>[x.kind,x.n])),requests:period.n};
  }catch{}
  return json({counts,enabled:auth.enabled===1&&auth.notice===INTAKE_NOTICE,expires:auth.expires,rows:list.results.map(x=>({...x,goal:QUICK_GOALS[x.goal][0]}))},200,auth.expires===0?{"Set-Cookie":ownerCookie(token,34560000)}:{});
 }
 if(op==="logout"&&exact()){
  await db.prepare("UPDATE hqse_intake_devices SET revoked=unixepoch(),enabled=0 WHERE "+OWNER_WHERE).bind(id).run();
  return json({ok:true},200,{"Set-Cookie":ownerCookie("",0)});
 }
 if(op==="switch"&&exact("enabled","notice")&&typeof b.enabled==="boolean"&&b.notice===INTAKE_NOTICE){
  const res=await db.prepare("UPDATE hqse_intake_devices SET enabled=?,notice=?,approved=unixepoch() WHERE "+OWNER_WHERE+" RETURNING enabled").bind(Number(b.enabled),b.notice,id).first();
  return res?json({enabled:!!res.enabled}):deny();
 }
 if(typeof b.ref!=="string"||!/^HQ-[A-F0-9]{20}$/.test(b.ref)||!Number.isSafeInteger(b.revision))return bad();
 const where=" WHERE reference=? AND revision=? AND created>unixepoch()-2592000 AND EXISTS(SELECT 1 FROM hqse_intake_devices WHERE "+OWNER_WHERE+") RETURNING reference";
 const args=[b.ref,b.revision,id];let result;
 if(op==="stage"&&(exact("ref","revision","stage")||exact("ref","revision","stage","due")||exact("ref","revision","stage","due","result"))&&Number.isInteger(b.stage)&&INTAKE_STAGES[b.stage]){
  const due=b.due??0;
  if(Object.hasOwn(b,"result")&&(!Number.isInteger(b.result)||b.result<0||b.result>4||(b.result>=3&&(b.stage!==5||due))))return bad();
  if((Object.hasOwn(b,"due")&&!Number.isSafeInteger(b.due))||due<0||(due&&(due<=Math.floor(Date.now()/1000)||due>Math.floor(Date.now()/1000)+2592000||b.stage===5)))return json({error:"Scegli un orario futuro entro la scadenza della scheda."},400);
  result=await db.prepare("UPDATE hqse_intake SET stage=?,updated=unixepoch(),revision=revision+1,history=json_insert(history,'$[#]',json_array(unixepoch(),?,?,coalesce(?,json_extract(history,'$[#-1][3]'),0)))"+where.replace(" WHERE reference"," WHERE (?=0 OR (? > unixepoch() AND ? < created+2592000)) AND reference")).bind(b.stage,b.stage,due,b.result??null,due,due,due,...args).first();
 }else if(op==="delete"&&exact("ref","revision","confirm")&&b.confirm===true){
  result=await db.prepare("DELETE FROM hqse_intake"+where).bind(...args).first();
 }else return bad();
 return result?json({ok:true}):json({error:"Scheda cambiata. Aggiorna prima di riprovare."},409);
}
function intakeNotice(address){
 return `<details id="privacy"><summary>Come trattiamo la tua richiesta</summary><p>LABO TECNIC STUDIO — RO/03, di Mirco Pregnolato, P. IVA 01504180298, è il titolare. Per informazioni e diritti scrivi a <a href="mailto:${address}">${address}</a>.</p>
 <p>Su tua richiesta valutiamo i requisiti e ti ricontattiamo per il percorso scelto (misure precontrattuali, art. 6.1.b GDPR). Servono nome, email e obiettivo. Il numero serve solo per il contatto telefonico o WhatsApp che scegli. Titolo e disponibilità possono restare da valutare. Senza i dati richiesti non possiamo registrare la candidatura. Puoi usare l’email diretta.</p>
 <p>Il titolare e gli incaricati autorizzati trattano i dati con Cloudflare per hosting, sicurezza e database. Per rispondere usiamo il servizio di posta Google, telefonia o, se richiesto, WhatsApp. Per i trasferimenti fuori SEE si applicano, secondo il fornitore e la destinazione, decisioni di adeguatezza o clausole contrattuali standard. Puoi richiedere copia delle garanzie.</p>
 <p>La pratica resta consultabile per 30 giorni. La cancellazione dal database operativo avviene nel ciclo giornaliero successivo. I backup tecnici seguono i tempi di ripristino del fornitore. Eventuali messaggi sono trattati separatamente per il tempo necessario al riscontro e agli obblighi applicabili. Per limitare gli abusi usiamo un’impronta temporanea dell’indirizzo IP. Nessuna iscrizione automatica, decisione automatizzata o campagna promozionale.</p>
 <p>Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opposizione ove applicabili, ritirare la richiesta e presentare reclamo al Garante per la protezione dei dati personali. Non inviare documenti o dati sensibili. Versione ${INTAKE_NOTICE}.</p></details>`;
}
const SPECTRUM=`
:root{--rain:linear-gradient(105deg,#ff426e,#ff9027,#ffe34a,#3aeda4,#24caff,#8364ff,#f250da);--deep:linear-gradient(106deg,#9e174b,#9b3b09,#006454,#1251ad,#5929b7,#961272)}
body{border-top:6px solid;border-image:var(--rain) 1}
@media screen{body:has(#offerta),body:has(#board){background:radial-gradient(ellipse at 2% 5%,#ffe4ef,transparent 35%),radial-gradient(ellipse at 95% 35%,#d1fff3,transparent 44%),linear-gradient(135deg,#fff8dc,#e1f3ff 58%,#f7ddff);color:#141d3d}
#offerta,.grid .box,.intake section,.intake article{background:linear-gradient(white,white) padding-box,var(--rain) border-box;border:2px solid transparent;box-shadow:0 12px 30px #130a510d}
#offerta{margin:18px auto;max-width:740px}
main .hero{background:radial-gradient(ellipse at 95% 85%,#283395,transparent 52%),linear-gradient(120deg,#140f36,#2e114e 65%,#081840)}
main .hero .btn,#take{background:linear-gradient(110deg,#ffabbe,#ffe374,#79ffcf,#83e6ff,#e1b5ff);color:#101637}
main .hero .tag,main .hero .facts{color:#fff3af}
main .hero .facts{border-image:var(--rain) 1}
main .hero svg{pointer-events:none}
main .hero h1{line-height:1.09}
main #candidatura{margin:18px auto;max-width:740px;background:white;border:2px solid #7560e7}
#candidatura #send,#offerta #followLink{display:block;color:white;background:#442187;padding:16px;border-radius:12px;text-align:center}
#candidatura #send:not(.btn){color:#371985;background:#f0edff}
#outcome{scroll-margin:20px}#followDraft{white-space:pre-line}
main #offerta #followLink{color:white}
main #dubbi{margin:18px auto;padding:clamp(18px,4vw,36px);background:#fff;border-radius:20px;border-top:5px solid #7346dd}
#dubbi summary{color:#32196c;min-height:48px}#dubbi details[open]{background:#f4f2ff;padding:0 16px 8px;border-radius:12px}
#gift,#artifact,#ask{white-space:pre-line;background:#e6fff6;padding:14px;border-radius:12px}
main .step{color:#5b2294;font-size:13px;font-weight:850;letter-spacing:.08em;text-transform:uppercase}
main .step:before,.intake h1:before{content:"";display:block;width:94px;height:6px;border-radius:6px;background:var(--rain);margin-bottom:14px}
main .challenge,main .support,main #amount{padding:16px;border-radius:16px;margin:12px 0 24px;background:linear-gradient(120deg,#ffecf6,#f0ebff,#dcfaff)}
main .challenge h3{margin-top:0}
main #programma li{border-left:5px solid var(--hue)}
main #programma li:nth-child(1){--hue:#ff426e}main #programma li:nth-child(2){--hue:#ff9027}main #programma li:nth-child(3){--hue:#f2c40a}main #programma li:nth-child(4){--hue:#06bd80}main #programma li:nth-child(5){--hue:#24baff}main #programma li:nth-child(6){--hue:#7255ff}main #programma li:nth-child(7){--hue:#ef32ce}
main #offerta #send,.intake button:not(.danger):not(.secondary){background:var(--deep);color:white;padding:15px;border-radius:12px;text-align:center;font-weight:750}
main #offerta #send:not(.btn){color:#372074;background:#eeeaff}
#offerta .price{color:#5929b7}
main #offerta a,main #programma a,main #contatto a,main.intake a{color:#42208b}
main #offerta :focus-visible,main.intake :focus-visible{outline:3px solid #6d23b6;outline-offset:3px}
@media(max-width:720px){main .hero svg{opacity:.18}main .grid{grid-template-columns:1fr}}
@media(min-width:721px){main .hero svg{opacity:.94;right:-6%}}
}`;
const INTAKE_STYLE=`[hidden]{display:none!important}.intake input:not([type=checkbox]),.intake select{box-sizing:border-box;font:inherit;width:100%;padding:12px;border:1px solid #597675;border-radius:10px;background:white;color:#112e38;margin:5px 0 14px}.intake input[type=checkbox]{width:21px;height:21px;vertical-align:middle}.intake label{display:block;margin:8px 0}.intake button{min-height:48px;display:block;width:100%;background:#09534c;color:white;border:0;border-radius:12px;margin:12px 0;padding:13px;font:inherit;font-weight:bold}.intake button:disabled{opacity:.6}.intake details{font-size:15px}.intake summary{cursor:pointer;padding:12px 0;font-weight:bold}.intake :focus-visible{outline:3px solid #b75100;outline-offset:3px}#outcome{font-weight:bold;overflow-wrap:anywhere}`;
function intakeForm(){
 return `<div id="intake" class="intake" hidden><form id="apply" method="post" action="/api/interesse/send">
 <p class="fine">Mirco valuterà con te i requisiti. Non prenoti un posto e non paghi nulla.</p>
 <label>Nome e cognome<input id="fullname" autocomplete="name" minlength="2" maxlength="70" required></label>
 <label>Email<input id="mail" type="email" autocomplete="email" maxlength="180" required></label>
 <label>Come preferisci essere ricontattato?<select id="channel"><option value="email">Email</option><option>telefono</option><option>WhatsApp</option></select></label>
 <label id="numberBox" hidden>Numero con prefisso internazionale<input type="tel" title="Inserisci il prefisso internazionale, per esempio +39" autocomplete="tel" id="number" placeholder="+39 …" maxlength="22"></label>
 <details><summary>Aggiungi titolo e tempo disponibile (facoltativo)</summary>
 <label>Titolo di studio<select id="education">${SCHOOL.map(v=>"<option>"+v+"</option>").join("")}</select></label>
 <label>Disponibilità settimanale<select id="availability">${STUDY.map(v=>"<option>"+v+"</option>").join("")}</select></label></details>
 <label><input id="readNotice" type="checkbox" required> Ho letto l’<a href="#privacy" id="readLink">informativa sulla richiesta</a>.</label>
 <button id="submitRequest">Invia la candidatura</button></form><p id="outcome" role="status" tabindex="-1"></p><div id="gift" hidden><h3>La tua scheda per il colloquio</h3><p id="brief"></p><a id="download" download="HQSE-orientamento.txt">Salva la scheda sul dispositivo</a></div><p id="alternative">Oppure scrivi direttamente</p></div>`;
}
async function intakeRequest(op,body){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
 try{
 const res=await fetch("/api/interesse/"+op,{signal:controller.signal,cache:"no-store",credentials:"same-origin",redirect:"error",...(body===undefined?{}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})});
 const data=await res.json();if(!res.ok)throw Error(data.error||"Servizio non disponibile.");return data;
 }catch(e){if(controller.signal.aborted||e instanceof TypeError)throw Error(op==="send"?"Conferma non ricevuta. Riprova senza cambiare i dati per recuperare la stessa richiesta.":"Connessione interrotta. Riprova.");throw e}finally{clearTimeout(timeout)}
}
async function intakeClient(){
 const $=id=>document.getElementById(id);
 let state;try{state=await intakeRequest("status")}catch{return}
 if(!state.enabled||state.notice!==INTAKE_NOTICE)return;
 const id=crypto.randomUUID().replaceAll("-","");
 $("intake").hidden=false;
 if(navigator.doNotTrack!=="1"&&!navigator.globalPrivacyControl){
  const seen=new Set(),hit=kind=>{if(seen.has(kind))return;seen.add(kind);intakeRequest("count",{kind}).catch(()=>{})};
  hit("view");
  $("reveal").addEventListener("toggle",()=>{if($("reveal").open)hit("case")});
  $("apply").addEventListener("input",()=>hit("start"),{once:true});
  if("IntersectionObserver" in window){
   const watch=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){hit("offer");watch.disconnect()}});
   watch.observe(document.querySelector("#offerta .price"));
  }
 }
 $("finalTitle").textContent="Candidati senza impegno";
 $("send").classList.remove("btn");
 $("readLink").onclick=()=>{$("privacy").open=true};
 $("channel").onchange=()=>{
  const phone=$("channel").value!=="email";$("numberBox").hidden=!phone;$("number").required=phone;
  if(!phone)$("number").value="";
 };
 $("apply").onsubmit=async ev=>{
  ev.preventDefault();if($("submitRequest").disabled)return;
  if($("channel").value!=="email"&&!/^\+[1-9]\d{7,14}$/.test($("number").value.replace(/[ ()-]/g,"").replace(/^00/,"+"))){$("outcome").textContent="Inserisci il numero con il prefisso internazionale, per esempio +39.";$("number").focus();return}
  const controls=document.querySelectorAll("#goal,#experience,#barrier,#decision,#apply input,#apply select");
  controls.forEach(c=>c.disabled=true);
  $("submitRequest").disabled=true;$("outcome").textContent="Invio in corso…";
  try{
   const data=await intakeRequest("send",{id,name:$("fullname").value,email:$("mail").value.trim(),goal:$("goal").selectedIndex,terms:null,education:$("education").value,availability:$("availability").value,channel:$("channel").value,phone:$("number").value.replace(/[ ()-]/g,"").replace(/^00/,"+"),notice:INTAKE_NOTICE,read:$("readNotice").checked});
   if(!data.reference)throw Error("Invio non confermato.");
   try{const brief=[data.reference,$("map").textContent,$("plan").textContent,$("artifact").textContent,$("ask").textContent,"Prepara titolo, eventuali attestati e due fasce orarie per il confronto. Non inviare dati sensibili."].join("\n");
   $("brief").textContent=brief;$("download").href=URL.createObjectURL(new Blob([brief],{type:"text/plain;charset=utf-8"}));$("gift").hidden=false}catch{}
   $("send").hidden=true;$("send").nextElementSibling.hidden=true;$("send").nextElementSibling.nextElementSibling.hidden=true;
   $("apply").reset();$("apply").hidden=true;$("alternative").hidden=true;
   $("outcome").textContent="Candidatura ricevuta · "+data.reference+". Conserva il riferimento. Mirco esaminerà la richiesta e ti ricontatterà tramite il canale scelto. Nessuna iscrizione o prenotazione effettuata.";
   $("offerta").hidden=false;
   $("finalTitle").textContent="La tua richiesta è registrata";
   $("receipt").textContent=data.reference;
   $("terms").dispatchEvent(new Event("change"));
  }catch(err){controls.forEach(c=>c.disabled=false);$("outcome").textContent=err.message+" Se necessario, usa l’email diretta.";$("submitRequest").disabled=false}
  $("outcome").focus();$("outcome").scrollIntoView({block:"start"});
 };
}
function intakeDesk(){
 const address=v9Page.match(/href="mailto:([a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+)"/)?.[1];
 return html(`<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>HQSE · Candidature</title><style>${INTAKE_STYLE}body{font:17px/1.5 system-ui;color:#092b36;background:#f3f6ef;margin:0}main{max-width:760px;padding:18px;margin:auto;overflow-wrap:anywhere}article,section{background:white;border-radius:18px;padding:18px;margin:12px 0}a{color:#07514b;font-weight:bold}h1{line-height:1.1}h2{font-size:22px}button{cursor:pointer}.intake .secondary{color:#123740;background:#e6eeed}.intake .danger{color:#8e1621;background:#fff0ee}nav{display:flex;flex-wrap:wrap;gap:14px}code{user-select:all}${SPECTRUM}</style>
 <main class="intake"><nav><a href="/master">Master</a><a href="/admin">Business Center</a></nav><h1>Candidature HQSE</h1><p id="msg" role="status"></p>
 <section id="pairing" hidden><h2>Associa questo dispositivo</h2><p>Invia al responsabile della configurazione solo l’identificativo qui sotto. Non è una password. Dopo l’associazione torna in questo stesso browser.</p><code id="fingerprint"></code><button id="copyId" class="secondary">Copia identificativo</button><p id="copyStatus" role="status"></p><button id="retry">Verifica accesso</button></section>
 <div id="board" hidden><section><p id="mode"></p><p id="expiry" role="status"></p><details><summary>Gestisci apertura e informativa</summary>${intakeNotice(address)}<label><input id="approve" type="checkbox"> Ho verificato informativa, conservazione, fornitori e recapito per i diritti. Autorizzo la raccolta delle candidature non vincolanti.</label><button id="toggle"></button></details>
 <details><summary>Dal primo accesso alla candidatura</summary><div id="metrics"></div><small>Conteggi aggregati per pagina caricata, non persone uniche. Ricaricamenti, test e blocchi di rete possono alterare i dati. Giorni UTC. Le candidature eliminate non sono conteggiate. Gli esiti sono dichiarati dal gestore. Non certificano incassi e non includono schede eliminate o scadute.</small></details>
 <button id="reload" class="secondary">Aggiorna elenco</button><label>Cerca per nome, email o riferimento<input type="search" id="search"></label><label>Stato<select id="filter"><option value="">Tutti</option>${INTAKE_STAGES.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join("")}</select></label><label>Richiami<select id="agenda"><option value="">Tutte le schede</option><option value="today">Oggi e in ritardo</option><option value="late">Solo in ritardo</option><option value="next">Tutti i richiami programmati</option></select></label><p id="count" role="status"></p></section><div id="cards"></div>
 <button id="logout" class="danger">Revoca dispositivo e chiudi accesso</button></div></main><script src="/gestione.js" defer></script></html>`);
}
function deskClient(){
 const $=id=>document.getElementById(id),el=(tag,s)=>{const x=document.createElement(tag);x.textContent=s;return x};
 let state=null,epoch=0,timer;
 const dueOf=x=>JSON.parse(x.history).at(-1)?.[2]||0;
 const outcomes=["Da verificare","Colloquio svolto","Proposta presentata","Non interessato","Vendita dichiarata manualmente"];
 const outcomeOf=x=>JSON.parse(x.history).at(-1)?.[3]||0;
 const local=t=>{const d=new Date(t*1000);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
 $("copyId").onclick=async()=>{try{await navigator.clipboard.writeText($("fingerprint").textContent);$("copyStatus").textContent="Identificativo copiato."}catch{$("copyStatus").textContent="Tieni premuto il codice per copiarlo."}};
 const clear=()=>{clearTimeout(timer);state=null;$("count").textContent="";$("approve").checked=false;$("board").hidden=true;$("cards").replaceChildren();$("search").value="";$("msg").textContent="";epoch++};
 function render(){
  if(!state)return;
  const filter=$("filter").value,q=$("search").value.toLowerCase().trim();
  const now=Date.now()/1000,end=new Date();end.setHours(24,0,0,0);
  const agenda=$("agenda").value,late=x=>dueOf(x)>0&&dueOf(x)<=now;
  const repeats=new Map();for(const r of state.rows)repeats.set(r.email,(repeats.get(r.email)||0)+1);
  const matches=state.rows.filter(x=>!agenda||(agenda==="late"?late(x):dueOf(x)>0&&(agenda==="next"||dueOf(x)<end.getTime()/1000))).filter(x=>(!filter||String(x.stage)===filter)&&[x.name,x.email,x.reference].some(v=>v.toLowerCase().includes(q)));
  if(agenda)matches.sort((a,b)=>dueOf(a)-dueOf(b));
  $("count").textContent=matches.length+" su "+state.rows.length+" · Nuove "+state.rows.filter(x=>x.stage===0).length+" · In ritardo "+state.rows.filter(late).length;
  $("cards").replaceChildren();
  for(const x of matches){
   const item=el("article",""),key={ref:x.reference,revision:x.revision};
   item.append(el("h2",x.name),el("small",new Date(x.created*1000).toLocaleString("it-IT")+" · "+x.reference),el("p",x.goal+" · "+(x.terms===null?"Nessun piano scelto":x.terms+(x.terms===1?" rata":" rate"))),el("p","Titolo: "+x.education+" · Ore: "+x.availability),el("p","Recapito non verificato · Preferenza: "+x.channel));
   if(repeats.get(x.email)>1)item.append(el("strong","Stesso indirizzo in "+repeats.get(x.email)+" richieste. Controlla lo storico prima di ricontattare."));
   const reply="Buongiorno "+x.name+", sono Mirco. Ho ricevuto la tua richiesta sul Master HQSE (“"+x.goal+"”). Qual è la prima attività che vorresti affrontare? Indicami due orari comodi per confrontarci sui requisiti.";
   const links=el("nav",""),mail=el("a",x.email);mail.href="mailto:"+x.email+"?subject="+encodeURIComponent("Master HQSE · "+x.reference)+"&body="+encodeURIComponent(reply);links.append(mail);
   if(x.phone){const link=el("a",x.channel+" "+x.phone);link.href=x.channel==="WhatsApp"?"https://wa.me/"+x.phone.slice(1)+"?text="+encodeURIComponent(reply):"tel:"+x.phone;link.rel="noreferrer";links.append(link)}
   item.append(links);
   const label=el("label","Stato della pratica"),select=el("select","");
   INTAKE_STAGES.forEach((v,i)=>select.append(new Option(v,String(i))));select.value=String(x.stage);label.append(select);item.append(label);
   const resultLabel=el("label","Esito verificato da te"),result=el("select","");
   outcomes.forEach((v,i)=>result.append(new Option(v,String(i))));result.value=String(outcomeOf(x));resultLabel.append(result);item.append(resultLabel);
   const due=dueOf(x),field=el("label","Prossimo richiamo (ora locale)"),input=el("input","");
   input.type="datetime-local";input.max=local(x.created+2592000-1);input.min=local(now+60);if(due)input.value=local(due);
   if(due)item.append(el("strong",(late(x)?"In ritardo · ":"Richiamo · ")+new Date(due*1000).toLocaleString("it-IT")));
   field.append(input);item.append(field,el("small","Promemoria interno. Nessun invio automatico. Scheda disponibile fino al "+new Date((x.created+2592000)*1000).toLocaleString("it-IT")));
   const sync=()=>{input.disabled=select.value==="5"};select.onchange=sync;sync();
   result.onchange=()=>{if(Number(result.value)>=3)select.value="5";sync()};
   const save=el("button","Salva stato e richiamo");save.onclick=()=>{
    if(!input.disabled&&!input.reportValidity())return;
    const when=input.disabled||!input.value?0:new Date(input.value).getTime()/1000;
    if(when&&(when<=Date.now()/1000||local(when)!==input.value))return alert("Scegli un orario futuro valido oppure svuota il campo.");
    if(Number(result.value)>=3&&select.value!=="5")return alert("Archivia la scheda per chiudere la trattativa.");
    if(result.value==="4"&&outcomeOf(x)!==4&&!confirm("Confermi una vendita già conclusa e documentata per questa richiesta? La registrazione è manuale e non attiva contratti o incassi."))return;
    load("stage",{...key,stage:Number(select.value),due:when,result:Number(result.value)});
   };item.append(save);
   const details=el("details","");details.append(el("summary","Storico e cancellazione"));
   for(const [t,i,d,o] of JSON.parse(x.history))details.append(el("p",new Date(t*1000).toLocaleString("it-IT")+" · "+INTAKE_STAGES[i]+(o?" · "+outcomes[o]:"")+(d?" · Richiamo "+new Date(d*1000).toLocaleString("it-IT"):"")));
   const del=el("button","Elimina richiesta");del.className="danger";del.onclick=()=>{if(confirm("Eliminare definitivamente questa richiesta?"))load("delete",{...key,confirm:true})};details.append(del);item.append(details);$("cards").append(item);
  }
 }
 async function load(op,body){
  const turn=++epoch;
  try{
   if(op)await intakeRequest(op,body);
   const v=await intakeRequest("list");if(turn!==epoch)return;
   state=v;$("pairing").hidden=true;$("board").hidden=false;$("msg").textContent="";
   clearTimeout(timer);
   const box=$("metrics");box.replaceChildren();
   box.append(el("h3","Esiti attuali delle schede disponibili"));
   outcomes.forEach((label,i)=>box.append(el("p",label+" · "+v.rows.filter(r=>outcomeOf(r)===i).length)));
   if(v.counts){
    const show=(label,d)=>box.append(el("h3",label),el("p","Aperture "+(d.view||0)+" · Casi esplorati "+(d.case||0)+" · Prezzo visto "+(d.offer||0)+" · Moduli iniziati "+(d.start||0)));
    show("Oggi",v.counts.today);
    box.append(el("p","Candidature di oggi "+v.rows.filter(x=>new Date(x.created*1000).toISOString().slice(0,10)===new Date().toISOString().slice(0,10)).length));
    show("Ultimi 28 giorni conclusi",v.counts.period);
    box.append(el("p","Candidature "+v.counts.requests+" · Rapporto candidature / aperture "+(v.counts.period.view?(100*v.counts.requests/v.counts.period.view).toFixed(1)+"%":"non calcolabile")));
   }else box.append(el("p","Statistiche temporaneamente non disponibili."));
   const expiresIn=v.expires?v.expires*1000-Date.now():Infinity;
   $("expiry").textContent=expiresIn<86400000?"Accesso in scadenza. Senza altri dispositivi attivi la raccolta si sospenderà. Resterà disponibile il contatto via email.":"";
   if(v.expires)timer=setTimeout(()=>{clear();load()},Math.min(2147483647,Math.max(1000,expiresIn+1000)));
   $("mode").textContent=(v.enabled?"Raccolta attiva":"Raccolta sospesa")+(v.expires?" · Accesso fino al "+new Date(v.expires*1000).toLocaleString("it-IT"):" · Dispositivo autorizzato fino a revoca");
   $("toggle").textContent=v.enabled?"Sospendi raccolta":"Apri candidature";$("approve").checked=false;render();
  }catch(err){
   if(turn!==epoch)return;clear();$("msg").textContent=err.message;
   if(err.message.startsWith("Dispositivo")){try{const p=await intakeRequest("pair",{});$("fingerprint").textContent=p.fingerprint;$("pairing").hidden=false}catch{$("msg").textContent="Associazione non disponibile."}}
   else $("pairing").hidden=false;
  }
 }
 $("toggle").onclick=()=>{if(!state.enabled&&!$("approve").checked)return alert("Verifica prima l’informativa.");load("switch",{enabled:!state.enabled,notice:INTAKE_NOTICE})};
 $("logout").onclick=()=>{if(confirm("Revocare questo dispositivo? Per rientrare dovrai associarlo di nuovo."))load("logout",{})};
 document.addEventListener("visibilitychange",()=>{if(!document.hidden&&state&&state.expires&&Date.now()>=state.expires*1000){clear();load()}});
 $("retry").onclick=$("reload").onclick=()=>load();$("agenda").onchange=$("filter").onchange=$("search").oninput=render;
 window.addEventListener("pagehide",clear);window.addEventListener("pageshow",e=>{if(e.persisted)load()});load();
}
const QUICK_SUBJECT="HQSE 300 - Richiesta di orientamento";
const QUICK_GOALS=[
 ["Capire da dove iniziare","Vorrei capire quali percorsi sono accessibili con il mio titolo e la mia esperienza.","Partiamo dai requisiti. Mirco ti aiuta a individuare quali percorsi puoi valutare."],
 ["Lavorare nella sicurezza","Mi interessano i moduli RSPP e i requisiti per lavorare nella sicurezza.","I moduli RSPP A, B comune e C prevedono 100 ore nominali. Vanno verificati titolo, esoneri e specializzazioni."],
 ["Coordinare i cantieri","Vorrei verificare i requisiti di accesso al percorso CSP e CSE.","Il percorso CSP e CSE prevede 120 ore nominali. Prima di scegliere, verifica titolo di studio ed esperienza."],
 ["Diventare formatore","Vorrei confrontare i percorsi per formatori SSL e HACCP.","Confronta le 24 ore per formatori SSL e le 16 ore per formatori HACCP. I requisiti sono distinti."],
 ["Crescere come consulente","Mi interessa approfondire HSE Management e il mentoring.","Valuta le 40 ore di HSE Management e le 12 ore di mentoring in tre mesi in funzione dei tuoi incarichi."]
];
function quickClient(){
 const $=id=>document.getElementById(id);
 function update(){
  const choice=$("goal").selectedOptions[0],option=$("terms").selectedOptions[0];
  $("fit").textContent=choice.dataset.fit;
  const cases=[
   ["Due corsi, un solo obiettivo","Un collega ti consiglia il corso che ha seguito lui. Come capisci se serve anche a te?","Chiedigli quale attività svolge oggi. Confronta il suo punto di partenza con il tuo titolo e la tua esperienza prima di scegliere.","Individua il primo requisito","Scrivi il ruolo che desideri, il titolo che possiedi e un’attività che hai già svolto. Chiedi a Mirco quale requisito manca."],
   ["Il passaggio in magazzino","Un carrello e una persona a piedi si incrociano dietro uno scaffale. Quale dettaglio vorresti osservare prima di proporre una soluzione?","Ricostruisci i due tragitti e il punto in cui si perde la visibilità. Distingui quello che hai visto da ciò che devi ancora verificare.","Dall’osservazione alla proposta","Disegna i due percorsi, evidenzia l’incrocio e prepara una domanda da rivolgere a chi lavora lì. Porta lo schema al confronto sui moduli RSPP."],
   ["Due squadre, un solo accesso","Domani arrivano i ponteggiatori. Nello stesso orario è prevista una consegna. Come fai emergere l’interferenza?","Sovrapponi orari e spazi delle due attività. Se guardi solo le lavorazioni una alla volta, rischi di perdere il punto in cui si incontrano.","Dal cronoprogramma al confronto","Traccia due righe con orario, area e squadra. Cerchia le sovrapposizioni e annota cosa verificare con i responsabili. Chiedi poi a Mirco di esaminare i requisiti CSP e CSE."],
   ["La classe dice di aver capito","Hai spiegato una procedura. Tutti annuiscono. Come scopri se saprebbero applicarla?","Presenta una variante del caso e chiedi a una persona di spiegare il primo gesto e il perché. Ascolta dove esita.","Progetta una microlezione","Scegli un gesto osservabile, scrivi una domanda e definisci un criterio di verifica. Confronta poi i percorsi SSL e HACCP."],
   ["La prima riunione con un cliente","Il cliente ti mostra dieci problemi e chiede da dove cominciare. Come rendi chiara la tua proposta?","Separa le urgenze dai punti ancora da verificare. Per ogni azione esplicita responsabile, scadenza e prova del completamento.","Prepara una proposta leggibile","Crea una scheda con problema, evidenza, azione e verifica. Scegli un caso anonimo da discutere nel mentoring."]
  ];
  const [scene,question,answer,move,plan]=cases[$("goal").selectedIndex];
  if($("scene").textContent!==scene){$("reveal").open=false;$("taken").textContent=""}
  Object.entries({scene,question,answer,move,plan,recap:choice.textContent+" · "+choice.dataset.fit}).forEach(([k,v])=>$(k).textContent=v);
  $("take").hidden=false;
  const i=$("goal").selectedIndex;
  const routes=["Confronta due ruoli","Prevenzione in azienda","Coordinamento in cantiere","Formazione SSL o HACCP","Consulenza e HSE Management"];
  const proof=["Una tabella con ruolo, attività e requisiti","Uno schema dei punti di interferenza","Una matrice con squadre, tempi e aree","Una lezione breve con prova di comprensione","Un piano con priorità, responsabili e scadenze"];
  const options=[["Scelgo il corso più breve","Confronto i requisiti del ruolo"],["Traccio i percorsi di persone e mezzi","Scelgo subito un cartello"],["Leggo i due piani separatamente","Confronto gli orari e gli spazi"],["Chiedo una dimostrazione","Chiedo se è tutto chiaro"],["Propongo tutti i servizi","Ordino le azioni in base alle evidenze"]];
  if($("decision").dataset.goal!==String(i)){
   $("decision").dataset.goal=String(i);$("decision").replaceChildren(new Option("Scegli una risposta…",""),...options[i].map((t,j)=>new Option(t,String(j))));
   $("reveal").open=false;
  }
  const picked=$("decision").value;
  $("response").textContent=!picked?"":Number(picked)===[1,0,1,0,1][i]?"Buona scelta. Hai individuato un elemento verificabile.":"Prova a cambiare prospettiva. Quale informazione ti manca per decidere?";
  const level=["Annota cosa vuoi imparare e porta il tuo titolo di studio.","Porta un esercizio già svolto e individua un passaggio da migliorare.","Scegli un incarico già affrontato e un punto su cui chiedere un secondo parere."][$("experience").selectedIndex];
  const doubt=["Quali documenti dimostrano i miei requisiti?","Quali attività richiedono presenza e quali orari sono previsti?","Che cosa posso riutilizzare nel mio lavoro già dal primo esercizio?","Quali condizioni devo verificare prima di prendere un impegno?"][$("barrier").selectedIndex];
  $("map").textContent=routes[i]+" · "+level;
  $("artifact").textContent=proof[i]+".";
  $("ask").textContent=doubt;
  $("recap").textContent=routes[i]+" · "+choice.dataset.fit+" Inizia da questa domanda: "+doubt;
  $("take").onclick=async()=>{const t=[$("map").textContent,scene,question,answer,plan,proof[i],doubt].join("\n");try{await navigator.clipboard.writeText(t);$("taken").textContent="Traccia copiata."}catch{$("taken").textContent=t}};
  $("amount").textContent=option.dataset.label;
  const text=["Buongiorno Mirco,","mi interessa il Master HQSE FREEDOM 300.",choice.dataset.message,doubt,"Puoi indicarmi i requisiti e il prossimo passo via email?","Grazie."].join("\n");
  if(!$("offerta").hidden){
   const follow=["Buongiorno Mirco,",choice.dataset.message,"Riferimento "+$("receipt").textContent+".","Vorrei capire come funziona il piano con "+option.textContent.toLowerCase()+".","Possiamo confrontarci prima di decidere?"].join("\n");
   $("followDraft").textContent=follow;
   $("followLink").href=$("send").getAttribute("href").split("&body=")[0]+"&body="+encodeURIComponent(follow);
  }
  $("draft").textContent=text;
  const href=$("send").getAttribute("href").split("&body=")[0];
  $("send").setAttribute("href",href+"&body="+encodeURIComponent(text));
  $("feedback").textContent="";
 }
 $("goal").onchange=$("terms").onchange=$("experience").onchange=$("barrier").onchange=update;
 $("decision").onchange=()=>{$("reveal").open=true;update()};
 $("copy").hidden=false;
 $("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText($("draft").textContent);$("feedback").textContent="Testo copiato. Incollalo nella tua email."}
  catch{const range=document.createRange();range.selectNodeContents($("draft"));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$("feedback").textContent="Testo selezionato. Usa Copia sul tuo dispositivo."}
 };
 update();
}
function quickPage(){
 // Reuse the public institutional contact already hydrated in the original page.
 const address=v9Page.match(/href="mailto:([a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+)"/)?.[1];
 if(!address)return new Response("Recapito non disponibile",{status:503,headers:H});
 const euro=c=>(c/100).toFixed(2).replace(".",",")+" €";
 const choices=Array.from({length:24},(_,i)=>{
  const p=turboPlan(i+1),n=i+1,label=n===1?"1 rata da "+euro(p.lastCents):p.lastCents===p.regularCents?n+" rate da "+euro(p.regularCents):i+" × "+euro(p.regularCents)+" e ultima rata da "+euro(p.lastCents);
  return '<option value="'+n+'" data-label="'+label+'"'+(n===24?' selected':'')+'>'+n+(n===1?' rata':' rate')+'</option>';
 }).join("");
 return html(`<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Master HQSE FREEDOM 300 · Parla con Mirco</title><meta name="description" content="Sette percorsi per sicurezza, cantieri e formazione. Confronta requisiti, programma e rate e chiedi un orientamento a Mirco Pregnolato."><style>
*{box-sizing:border-box}body{margin:0;background:#f4f5ef;color:#122d35;font:17px/1.48 system-ui,sans-serif;overflow-wrap:anywhere}main,footer{max-width:1060px;margin:auto;padding:20px}header,.row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}header{font-weight:850;font-size:15px;letter-spacing:.04em;margin-bottom:18px}a{color:#115a55;text-underline-offset:4px}header a{font-size:14px;padding:12px 0}.hero{background:#092b36;color:white;border-radius:26px;position:relative;overflow:hidden;padding:clamp(22px,5vw,56px)}.hero svg{position:absolute;right:-4%;top:0;width:44%;height:100%;opacity:.85}.hero>div{position:relative;max-width:61%}h1,h2,p{margin:0 0 15px}h1{font-size:clamp(36px,5vw,65px);line-height:1.04;letter-spacing:-.05em}h2{font-size:24px;line-height:1.18;letter-spacing:-.03em}.tag{font-size:13px;font-weight:800;letter-spacing:.1em;color:#9cf4c5}.btn,button{display:inline-block;background:#a4f3be;color:#092b36;padding:15px 20px;font:bold 17px/1.35 system-ui;text-decoration:none;border-radius:12px;border:0;cursor:pointer;text-align:center}.hero .btn{margin-top:5px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}.box{min-width:0;background:white;border-radius:20px;padding:clamp(19px,3vw,32px);border:1px solid #dce5df}summary,label{font-weight:750;cursor:pointer}summary{padding:14px 0}details{border-top:1px solid #d5e0dc;margin-top:14px}small,.fine{font-size:15px;color:#405964}select{font:inherit;width:100%;max-width:100%;border:1px solid #799991;border-radius:10px;padding:12px 6px;background:white;color:#112e38;margin:7px 0 13px}#amount{font-weight:800;background:#eef8ee;border-radius:12px;padding:13px}#send{display:block;color:white;background:#07514b;margin-bottom:10px}#draft{white-space:pre-line;font-size:16px}#contatto{scroll-margin:12px}a:focus-visible,button:focus-visible,summary:focus-visible,select:focus-visible{outline:3px solid #bb5800;outline-offset:3px}footer{padding-top:0;font-size:14px}button[hidden]{display:none}ul{padding:0;list-style:none}li{margin-bottom:13px}li small{display:block}strong.price{font-size:30px;letter-spacing:-.04em}
@media(max-width:720px){main,footer{padding:12px}.grid{grid-template-columns:1fr}.hero svg{opacity:.13;width:85%}.hero>div{max-width:none}.hero .btn{width:100%}header{margin-bottom:8px;font-size:13px}header a{font-size:13px}select{font-size:16px}.grid{gap:12px;margin-top:12px}}
.hero h1{text-wrap:balance}.hero .facts{color:#bcf9d1;font-weight:700;border-left:3px solid #9cedb9;padding-left:13px}.hero small{display:block;color:#dbedea;margin-top:12px;font-size:14px}.hero a:focus-visible{outline-color:white}#programma{scroll-margin:12px}#programma summary{color:#07514b}#programma li{border-left:3px solid #a1debe;padding:2px 0 2px 14px;margin-bottom:20px}#programma li span{display:block;margin:4px 0;font-size:16px}#programma .row{margin-top:20px;gap:4px 12px}.support{margin-top:10px;padding:18px;border-radius:16px;background:#edf6f1;font-size:16px}.support h3{margin:0 0 10px;font-size:18px}.support p:last-child{margin:0}#programma>a{display:inline-block;padding:12px 0;font-weight:700}@media(max-width:720px){.hero{font-size:16px}.hero h1{font-size:clamp(34px,9vw,48px)}.hero .btn{padding-inline:10px}.hero svg{opacity:.08}.hero .facts{font-size:15px}}
${INTAKE_STYLE}${SPECTRUM}</style></head><body><main>
<header><span>HQSE / FREEDOM 300</span><a href="#programma">Programma ↓</a></header>
<section class="hero"><svg aria-hidden="true" viewBox="0 0 400 400" fill="none">${Array.from({length:17},(_,i)=>'<path d="M 0 '+(335-i*6)+' L 118 '+(218-i*8)+' L 204 '+(285-i*7)+' L 400 '+(90-i*5)+'" stroke="'+(['#ff527f','#ff963c','#ffe353','#52ffaf','#49ddff','#9385ff','#ef73ff'][i%7])+'" stroke-width="'+(i%4?1:3)+'"/>').join("")}</svg>
<div><p class="tag">MASTER HQSE · ELITE 30</p><h1>Quale incarico vorresti saper affrontare?</h1><p>Un sopralluogo in cantiere. La prima lezione davanti a una squadra. Una decisione da spiegare a un cliente. Scegli la tua situazione e mettiti alla prova.</p><p class="facts">300 ore nominali · 7 percorsi · massimo 30 partecipanti</p><a class="btn" href="#contatto">Prova un caso pratico →</a><small>Inizia senza lasciare i tuoi dati.</small></div></section>
<div class="grid"><section class="box" id="contatto"><p class="step">01 / La tua direzione</p><h2>Parti dal tuo obiettivo</h2><label for="goal">Cosa vuoi fare?</label><select id="goal">${QUICK_GOALS.map(([goal,message,fit])=>'<option data-message="'+escP2(message)+'" data-fit="'+escP2(fit)+'">'+escP2(goal)+'</option>').join("")}</select><p id="fit">${QUICK_GOALS[0][2]}</p>
<label for="experience">Da dove parti?</label><select id="experience"><option>Sto esplorando il settore</option><option>Ho già fatto formazione</option><option>Lavoro già sul campo</option></select>
<label for="barrier">Che cosa vuoi chiarire prima di scegliere?</label><select id="barrier"><option>Requisiti di accesso</option><option>Compatibilità con il lavoro</option><option>Utilità pratica</option><option>Condizioni di partecipazione</option></select>
<p class="fine">Queste due risposte servono solo a personalizzare la pagina. Puoi cambiarle quando vuoi.</p>
<div class="challenge"><h3 id="scene">Hai due corsi davanti. Come scegli?</h3><p id="question">Quale incarico vorresti affrontare e quale requisito devi ancora verificare?</p><label for="decision">Tu come procederesti?</label><select id="decision"><option>Scegli una risposta…</option></select><p id="response" role="status"></p><details id="reveal"><summary>Confronta la tua risposta</summary><p id="answer">Parti dal ruolo e risali ai requisiti.</p></details></div>
<p class="step">02 / Il tuo prossimo passo</p><h3 id="move">Prepara il confronto</h3><p id="map"></p><p id="plan"></p><b>La tua prima prova di competenza</b><p id="artifact"></p><b>Da chiedere a Mirco</b><p id="ask"></p><button id="take" type="button" hidden>Copia la mia traccia</button><p id="taken" role="status"></p><a href="#programma">Esplora il programma ↓</a></section>
<section class="box" id="programma"><p class="step">03 / Dal caso alla pratica</p><h2>Cosa comprende il Master</h2><p>Le 300 ore nominali sono distribuite tra sette percorsi. Per capire quali puoi frequentare, verifica i requisiti di ciascuno.</p>
<details><summary>Programma e requisiti · 300 ore</summary><ul>${P2_DATA.catalog.map(c=>'<li><b>'+escP2(c.name)+' · '+c.hours+' ore</b><span>'+escP2(({
 "RSPP · Modulo A":"Orientarsi tra ruoli e responsabilità nella prevenzione aziendale.",
 "RSPP · Modulo B comune":"Individuare i rischi sul lavoro e le misure di prevenzione.",
 "RSPP · Modulo C":"Organizzare le attività di prevenzione e comunicare i rischi.",
 "HSE Management":"Integrare salute, sicurezza e ambiente nella gestione aziendale.",
 "CSP / CSE":"Distinguere i compiti di coordinamento in fase di progettazione e di esecuzione.",
 "Formatori SSL":"Progettare una lezione sulla sicurezza sul lavoro.",
 "Formatori HACCP":"Spiegare le procedure di autocontrollo per la sicurezza alimentare."
})[c.name]||"")+'</span><small>'+escP2(c.limit)+'</small></li>').join("")}</ul></details>
<div class="support"><h3>Oltre le ore di formazione</h3><p><b>12 ore di mentoring in tre mesi</b> per confrontarti sui tuoi obiettivi professionali.</p><p>Il programma prevede sette bonus, tra cui modelli di lezione, checklist e un <b>piano di sviluppo professionale di 36 mesi</b>. Il piano serve a organizzare le prossime tappe e non prolunga il mentoring.</p></div>
<details><summary>Sette bonus, sette esempi di utilizzo</summary><ul>
<li><b>HQSE Toolbox</b> · Prepara una checklist per il sopralluogo.</li><li><b>Radar Clienti</b> · Individua i settori da esplorare nel tuo territorio.</li><li><b>Ricavi Ricorrenti</b> · Imposta un preventivo con attività periodiche e condizioni di rinnovo.</li><li><b>La tua prima aula</b> · Prepara una lezione con esercizio e quiz.</li><li><b>Identità Professionale</b> · Descrivi nel CV una competenza che puoi dimostrare.</li><li><b>Mappa delle Opportunità</b> · Collega un bisogno aziendale a un possibile servizio.</li><li><b>Rotta 36</b> · Organizza le tappe di sviluppo sui tre anni.</li></ul></details>
<div class="support"><h3>Con chi ti confronterai</h3><p>Mirco Pregnolato · LABO TECNIC STUDIO — RO/03</p><p>Il mio lavoro comprende formazione sulla sicurezza, valutazione dei rischi e coordinamento tecnico in cantiere. Portami un caso senza nomi o dati riservati. Partiamo dalla decisione che ti ha messo in difficoltà e da quali prove ti servono per sostenerla.</p></div>
<details><summary>Quali qualifiche posso ottenere?</summary><p>Il Master HQSE non è un master universitario. La partecipazione non garantisce un’abilitazione. Titolo di studio, esperienza, frequenza ed eventuali verifiche vanno valutati per ciascun ruolo.</p></details>
<details><summary>Posso parlare con Mirco prima di decidere?</summary><p>Sì. Indica il tuo obiettivo nella richiesta e chiedi un confronto sui requisiti e sugli orari.</p></details>
<details><summary>Come posso provare prima di scegliere?</summary><p>Segui la <a href="/masterclass">masterclass gratuita di 60 minuti</a>. Porta poi al confronto con Mirco una domanda nata durante la prova.</p></details>
<a href="#dubbi">Chiarisci gli ultimi dubbi ↓</a></section></div>
<section class="box" id="dubbi"><h2>Prima di decidere</h2><p>Scegli la domanda che ti sta frenando.</p><a href="#candidatura">Ho le informazioni che mi servono. Vai alla candidatura ↓</a>
<details><summary>Perché dovrei scegliere Mirco?</summary><p>Valuta come ragiona su un problema che conosci. Prova il caso qui sopra, poi chiedigli come cambierebbe la risposta nella tua situazione. Se cerchi un confronto su casi pratici, le 12 ore di mentoring sono la parte da valutare con più attenzione.</p></details>
<details><summary>Quando conviene il Master invece di un corso singolo?</summary><p>Se ti manca un solo aggiornamento specifico, confronta prima un corso mirato. Il percorso integrato ha senso se vuoi collegare più ambiti, come prevenzione, coordinamento e capacità di formare una squadra.</p></details>
<details><summary>Che cosa saprò fare concretamente?</summary><p>Un obiettivo pratico è passare da un problema a un elaborato che puoi spiegare. Per esempio, confrontare gli orari di due squadre e segnalare dove verificare una sovrapposizione. Prova a descrivere il tuo elaborato senza guardare la soluzione.</p></details>
<details><summary>Quali opportunità di lavoro potrò valutare?</summary><p>Puoi esplorare prevenzione aziendale, gestione HSE, coordinamento e docenza. Prendi un annuncio reale, evidenzia i requisiti obbligatori e confrontali con il programma. Nessuna assunzione, incarico o reddito è garantito.</p></details>
<details><summary>Come valorizzo le competenze che possiedo già?</summary><p>Per ciascuna attività scrivi che cosa hai fatto, con quale autonomia e come puoi dimostrarlo. Porta attestati e date al confronto. Eventuali crediti o esoneri richiedono verifica individuale.</p></details>
<details><summary>Come scopro quali requisiti mi mancano?</summary><p>Apri “Programma e requisiti” e scegli il modulo. Chiedi una verifica di titolo, esperienza e formazione precedente prima di impegnarti. Le 300 ore nominali non equivalgono a sette abilitazioni automatiche.</p></details>
<details><summary>Come concilio il percorso con il lavoro?</summary><p>Se dovessi svolgere tutte le 300 ore, a 10 ore settimanali sarebbero 30 settimane di impegno equivalente. È un esempio di carico. Chiedi calendario, modalità e presenze obbligatorie prima di decidere.</p></details>
<details><summary>Che cosa succede se devo interrompere?</summary><p>La candidatura non comporta pagamenti. Prima di firmare, chiedi per iscritto come vengono gestite assenze, recuperi, interruzione, obblighi residui e rimborsi. Non dare per scontati recuperi gratuiti o sospensioni.</p></details>
<details><summary>Chi mi aiuta quando mi blocco?</summary><p>Per orientarti puoi indicare come preferisci essere ricontattato. Il percorso comprende 12 ore di mentoring in tre mesi. Il piano di 36 mesi è una guida per lo sviluppo professionale, senza assistenza continuativa inclusa per tre anni.</p></details>
<details><summary>Perché candidarmi oggi?</summary><p>Per chiarire subito se il percorso è compatibile con il tuo profilo. Ricevi un riferimento e una scheda da salvare con le domande per il confronto. Non blocchi un posto e puoi decidere in seguito.</p></details></section>
<section class="box" id="candidatura"><p class="step">04 / La candidatura</p><p>Invia la richiesta per ricevere la scheda personalizzata e vedere la proposta completa. Puoi anche chiedere informazioni direttamente via email.</p><h2 id="finalTitle">Parla con Mirco</h2>${intakeForm()}<a id="send" href="mailto:${address}?subject=${encodeURIComponent(QUICK_SUBJECT)}&amp;body=Buongiorno%20Mirco%2C%20vorrei%20informazioni%20sul%20Master%20HQSE." class="btn">Apri l’email per Mirco →</a>
<p class="fine">Controlla il messaggio e premi Invia nella tua app di posta. Puoi chiedere informazioni senza impegno. La candidatura non equivale a un’iscrizione.</p>
<details><summary>Leggi e copia il messaggio</summary><p id="draft">Buongiorno Mirco, vorrei informazioni sul Master HQSE.</p><button id="copy" type="button" hidden>Copia il testo</button><p id="feedback" role="status"></p><p>Invialo a <b>${address}</b></p></details>
${intakeNotice(address)}
</section><section class="box" id="offerta" hidden><p class="step">05 / La tua offerta</p><h2>HQSE Freedom 300 · Elite 30</h2><p id="recap"></p><p>Sette percorsi, 300 ore nominali con prerequisiti, sette bonus e 12 ore di mentoring in tre mesi. Il gruppo è limitato a 30 partecipanti. Verifica con Mirco quali moduli puoi frequentare prima di decidere.</p><p class="row"><strong class="price">4.997 €</strong><span>Importo complessivo</span></p><p>Anticipo di 497 € e saldo di 4.500 € in 1–24 rate. Nessun pagamento su questa pagina.</p>
<label for="terms">Come divideresti il saldo di 4.500 €?</label><select id="terms">${choices}</select><p id="amount" aria-live="polite">24 rate da 187,50 €</p>
<p class="fine">Simulazione privata. Cambiare il piano non modifica la candidatura e non comporta alcun addebito.</p>
<a class="btn" id="followLink" href="mailto:${address}">Chiedi a Mirco di questo piano →</a><details><summary>Leggi il messaggio prima di inviarlo</summary><p id="followDraft"></p></details><p>Riferimento <b id="receipt"></b></p></section></main>
<footer>LABO TECNIC STUDIO — RO/03 · P. IVA 01504180298<p>La pagina conta in forma aggregata le aperture, le consultazioni del caso e del prezzo e gli inizi di compilazione, senza identificativi nei contatori. </p></footer><script src="/master.js" defer></script><script src="/interesse.js" defer></script></body></html>`);
}

async function audienceLandingFetch(r,e,ctx){
 const u=new URL(r.url),p=u.pathname;
 if(["/gestione","/gestione.js","/interesse.js"].includes(p)){
  if(r.method!=="GET")return json({error:"Metodo non consentito"},405);
  if(p==="/gestione")return intakeDesk();
  const js="const INTAKE_STAGES="+JSON.stringify(INTAKE_STAGES)+",INTAKE_NOTICE="+JSON.stringify(INTAKE_NOTICE)+";"+intakeRequest.toString()+"\n("+(p==="/gestione.js"?deskClient:intakeClient).toString()+")();";
  return new Response(js,{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 }
 if(p==='/master'||p==='/master.js'){
  if(r.method!=='GET')return json({error:"Metodo non consentito"},405,{Allow:"GET"});
  return p==='/master'?quickPage():new Response("("+quickClient.toString()+")();",{headers:{...H,"Content-Type":"application/javascript; charset=utf-8"}});
 }
 if(p==='/per'||p.startsWith('/per/')){
  if(r.method!=='GET')return json({error:'Metodo non consentito'},405,{Allow:'GET'});
  const audience=LANDING_AUDIENCES.find(row=>p==='/per/'+row[0]);
  if(!audience)return json({error:'Pagina non disponibile'},404);
  if(u.search.length>2048)return json({error:'Indirizzo troppo lungo'},414);
  const keys=[...u.searchParams.keys()],utm=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  if(new Set(keys).size!==keys.length||keys.some(key=>!utm.includes(key))||[...u.searchParams.values()].some(value=>!/^[\p{L}\p{N}_.~ -]{0,160}$/u.test(value)))return json({error:'Parametri non consentiti'},400);
  // Campaign tags are accepted but never reflected, persisted or used as identity.
  u.pathname='/';u.search='';
  const response=await cascadeFetch(new Request(u,r),e,ctx);
  return response.ok?html(audienceLandingPage(await response.text(),audience)):response;
 }
 const response=await cascadeFetch(r,e,ctx);
 if(r.method==='GET'&&p==='/'&&response.ok)return html(audienceLandingPage(await response.text()));
 return response;
}
export default {fetch:audienceLandingFetch,scheduled:integratedSafetyScheduled};

