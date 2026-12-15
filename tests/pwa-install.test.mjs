import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import {inflateSync} from 'node:zlib';
import worker from '../src/worker.mjs';
const origin='https://hqse.example.invalid';
const get=p=>worker.fetch(new Request(origin+p),{});
test('manifest supplies correctly sized public PNGs and a safe installation scope',async()=>{
 const manifest=await(await get('/manifest.json')).json();assert.equal(manifest.id,'/');assert.equal(manifest.scope,'/');assert.equal(manifest.display,'standalone');assert.deepEqual(manifest.icons.map(x=>x.sizes),['192x192','512x512']);
 for(const icon of manifest.icons){const r=await get(icon.src);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'image/png');assert.match(r.headers.get('cache-control'),/^public/);const b=Buffer.from(await r.arrayBuffer());assert.deepEqual([...b.subarray(0,8)],[137,80,78,71,13,10,26,10]);const size=Number(icon.sizes.split('x')[0]);assert.equal(b.readUInt32BE(16),size);assert.equal(b.readUInt32BE(20),size);let parts=[],p=8;while(p<b.length){let n=b.readUInt32BE(p),tag=b.toString('ascii',p+4,p+8);if(tag==='IDAT')parts.push(b.subarray(p+8,p+8+n));p+=n+12;}const pixels=inflateSync(Buffer.concat(parts));assert.equal(pixels.length,(size+1)*size);}
});
test('service worker only intercepts safe public navigations and never opens a cache',async()=>{
 const res=await get('/sw.js');assert.equal(res.headers.get('cache-control'),'no-store');const js=await res.text();assert.doesNotMatch(js,/\bcaches\b|indexedDB|BackgroundSync|localStorage/);
 const handlers={},self={location:{origin},addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
 let requests=0,online=false;
 runInNewContext(js,{self,URL,Response,fetch:async(r,opts)=>{requests++;assert.equal(opts.cache,'no-store');if(!online)throw Error('offline');return new Response('fresh online page');}});
 for(const path of ['/api/profile','/api/document/dossier','/admin','/admin/candidature','/setup-documents','/laboratorio','/candidatura-test','/app.js'])handlers.fetch({request:{url:origin+path,method:'GET',mode:'navigate'},respondWith(){throw Error('Private route intercepted: '+path)}});
 handlers.fetch({request:{url:origin+'/',method:'POST',mode:'navigate'},respondWith(){throw Error('Mutation intercepted')}});
 handlers.fetch({request:{url:'https://other.invalid/',method:'GET',mode:'navigate'},respondWith(){throw Error('Cross origin intercepted')}});
 handlers.fetch({request:{url:origin+'/',method:'GET',mode:'cors'},respondWith(){throw Error('Non-navigation intercepted')}});
 assert.equal(requests,0);
 let result;handlers.fetch({request:{url:origin+'/?v=19',method:'GET',mode:'navigate'},respondWith(p){result=p}});const offline=await result;assert.equal(offline.status,503);assert.equal(offline.headers.get('cache-control'),'no-store');assert.match(await offline.text(),/Connessione non disponibile/);
 online=true;handlers.fetch({request:{url:origin+'/orientamento',method:'GET',mode:'navigate'},respondWith(p){result=p}});assert.equal(await (await result).text(),'fresh online page');assert.equal(requests,2);
});
