import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker,{readerDemoPdf,readerDemoIndex,readerInput,readerOriginalGrant} from '../src/worker.mjs';
const origin='https://hqse.example.invalid',sid='11111111-1111-4111-8111-111111111111';
test('synthetic PDF has 79 page objects and valid object offsets',()=>{const str=new TextDecoder().decode(readerDemoPdf());assert.equal(readerDemoIndex().length,79);assert.equal([...str.matchAll(/\/Type \/Page \/Parent/g)].length,79);assert.match(str,/\/Count 79/);assert.match(str,/Pagina 79 di 79/);const n=Number(str.match(/startxref\n(\d+)/)[1]);assert.equal(str.slice(n,n+4),'xref');const offsets=str.slice(n).split('\n').slice(3,164);for(let i=0;i<offsets.length;i++){const o=Number(offsets[i].slice(0,10));assert.equal(str.slice(o,o+String(i+1).length+6),(i+1)+' 0 obj')}assert.doesNotMatch(str,/\/JavaScript|\/EmbeddedFile|\/OpenAction/)});
test('bookmark input validates bounds, modes and rejects extraneous data',()=>{for(const kind of ['demo','original'])for(const page of [1,79])for(const zoom of [75,100,125,150,200])assert.deepEqual(readerInput({kind,page,zoom}),{kind,page,zoom});for(const input of [{kind:'demo',page:0,zoom:100},{kind:'demo',page:80,zoom:100},{kind:'demo',page:1,zoom:101},{kind:'other',page:1,zoom:100},{kind:'demo',page:1,zoom:100,session:sid}])assert.equal(readerInput(input),null)});
test('reader shell and client parse; anonymous PDF and original denied',async()=>{const env={DB:{prepare(){throw Error('Unexpected database access')}}};let p=await worker.fetch(new Request(origin+'/lettore-dossier'),env);assert.equal(p.status,200);assert.match(await p.text(),/specifica autorizzazione/);p=await worker.fetch(new Request(origin+'/lettore-dossier.js'),env);new Script(await p.text());for(const path of ['/api/reader/state?kind=demo','/api/reader/demo.pdf','/api/reader/state?kind=original'])assert.equal((await worker.fetch(new Request(origin+path),env)).status,401);assert.equal((await worker.fetch(new Request(origin+'/api/document/dossier'),env)).status,403);assert.equal((await worker.fetch(new Request(origin+'/api/reader/bookmark',{method:'POST',headers:{Origin:'https://other.invalid'}}),env)).status,403)});
test('reader API issues only its synthetic PDF and prevents original without a completed orientation',async()=>{const env={DB:{prepare(sql){return {bind(){return this},async first(){if(sql.includes('FROM sessions'))return {id:sid,test:1,answers:'{}'};if(sql.includes('FROM hqse_reader_bookmarks'))return null;throw Error('Unexpected query')}}}}};const req=p=>new Request(origin+p,{headers:{Cookie:'hqse='+sid}});const pdf=await worker.fetch(req('/api/reader/demo.pdf'),env);assert.equal(pdf.status,200);assert.equal(pdf.headers.get('Cache-Control'),'no-store');assert.equal(pdf.headers.get('Content-Type'),'application/pdf');assert.deepEqual(new Uint8Array(await pdf.arrayBuffer()),readerDemoPdf());const state=await(await worker.fetch(req('/api/reader/state?kind=demo'),env)).json();assert.equal(state.pages,79);assert.equal(state.page,1);assert.equal(state.index.length,79);assert.equal((await worker.fetch(req('/api/reader/state?kind=original'),env)).status,403);assert.equal(await readerOriginalGrant(env.DB,{id:sid,test:1,answers:'{}'}),false)});

test('searchable text exactly matches every line of all 79 synthetic PDF pages',()=>{
 const streams=[...new TextDecoder().decode(readerDemoPdf()).matchAll(/stream\nBT (.*?)ET\nendstream/gs)];
 assert.equal(streams.length,79);
 for(const x of readerDemoIndex()){
  const lines=Array.from(streams[x.page-1][1].matchAll(/\(([^()]*)\) Tj/g),m=>m[1]);
  assert.equal(lines.join('\n'),x.text);
 }
});

test('reader client with Worker and SQLite checks document bytes, searches, rescales and restores after close',async t=>{
 const {createTestDatabase,createClient}=await import('./helpers/sqlite-d1.mjs');
 const db=createTestDatabase();t.after(()=>db.close());
 const c=createClient(db.env);
 const nodes=new Map();
 function element(){return {style:{},value:'',children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}}}
 const get=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
 let corrupt=false;
 const fetch=async(path,opts)=>corrupt&&path.endsWith('.pdf')?new Response('wrong',{headers:{'Content-Type':'application/pdf'}}):c.request(path,opts.body?{body:JSON.parse(opts.body)}:{});
 const js=await(await c.request('/lettore-dossier.js')).text();
 new Script(js).runInNewContext({window:{addEventListener(){}},document:{getElementById:get,createElement:element},fetch,crypto,URL});
 async function click(n){n.onclick();const deadline=Date.now()+3000;while(get('start').disabled&&Date.now()<deadline)await new Promise(r=>setTimeout(r,5));assert.equal(get('start').disabled,false)}
 await click(get('start'));assert.equal(get('index').children.length,79,get('status').textContent);
 for(const [q,count] of [['79',1],['nessuna   ISCRIZIONE',79],['ignoto',0],['Pagina 79 di 79',1]]){
  get('search').value=q;get('search').oninput();assert.equal(get('index').children.length,count);
 }
 await click(get('index').children[0]);assert.match(get('text').textContent,/Pagina 79 di 79/);
 get('zoom').value='200';await click(get('save'));await click(get('hide'));await click(get('demo'));
 assert.equal(get('text').style.fontSize,'200%');assert.match(get('pdf').src,/#page=79&zoom=200$/);
 corrupt=true;await click(get('demo'));assert.equal(get('reader').hidden,true);assert.equal(get('open').href,undefined);assert.match(get('status').textContent,/Integrità/);
});

test('private index authenticates PDF bytes, digest, text and exact page count',async()=>{
 const {createHash,createCipheriv,randomBytes}=await import('node:crypto');
 const {openReaderIndex}=await import('../src/worker.mjs');
 const bytes=readerDemoPdf(),pdf=new Blob([bytes]),sha=createHash('sha256').update(bytes).digest('hex');
 const key=createHash('sha256').update('HQSE-INDEX-1:').update(bytes).digest();
 function seal(pages){
  const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv);
  cipher.setAAD(Buffer.from(sha));
  return Buffer.concat([iv,cipher.update(JSON.stringify(pages)),cipher.final(),cipher.getAuthTag()]).toString('base64');
 }
 const expected=readerDemoIndex().map(row=>row.text);
 const sidecar=seal(expected),decoded=await openReaderIndex(sidecar,pdf,sha);
 assert.deepEqual(decoded.map(p=>p.text),expected);
 assert.equal(decoded.find(p=>p.text.includes('Pagina 37 di 79')).page,37);
 const corrupt=Buffer.from(sidecar,'base64');corrupt[25]^=1;
 await assert.rejects(openReaderIndex(corrupt.toString('base64'),pdf,sha));
 await assert.rejects(openReaderIndex(sidecar,new Blob([bytes,'!']),sha));
 await assert.rejects(openReaderIndex(sidecar,pdf,'0'.repeat(64)));
 await assert.rejects(openReaderIndex(seal(expected.slice(1)),pdf,sha));
});
