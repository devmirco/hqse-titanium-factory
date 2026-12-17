import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker from '../src/worker.mjs';
const origin='https://hqse.example.invalid',sid='11111111-1111-4111-8111-111111111111',sha='a'.repeat(64),reference='HQSE-TEST-ABCDEF0123456789ABCDEF01';
let writes=0;
const db={prepare(sql){return {bind(){return this},async first(){if(sql.includes('hqse_request_budget'))return {hits:1};if(sql.includes('FROM sessions'))return {id:sid,test:1,answers:'{}'};if(sql.includes('FROM hqse_lab_payment_cases c'))return {reference,installments:24,status:'created',receipt_hash:null};if(sql.includes('JOIN lab_acceptances'))return null;throw Error(sql);}}},async batch(){writes++;throw Error('Unexpected mutation')}};
const req=(path,method='GET',body,originHeader=true,cookie=true,type='application/json')=>new Request(origin+path,{method,headers:{...(originHeader?{Origin:origin}:{}),...(cookie?{Cookie:'hqse='+sid}:{}),...(method==='POST'?{'Content-Type':type}:{})},...(method==='POST'?{body:type==='application/json'?JSON.stringify(body):body}:{})});
test('payment lab is synthetic and rejects missing session or origin',async()=>{let a=await worker.fetch(req('/api/lab/payment/create','POST',{sha},false),{DB:db});assert.equal(a.status,403);let b=await worker.fetch(req('/api/lab/payment/create','POST',{sha},true,false),{DB:db});assert.equal(b.status,401);let c=await worker.fetch(req('/api/lab/payment/create','POST',{sha}),{DB:db});assert.equal(c.status,409);assert.equal(writes,0);});
test('fixture PDF is deterministic, marked as test, and unknown bytes rejected',async()=>{let a=await worker.fetch(req('/api/lab/payment/fixture?sha='+sha),{DB:db});assert.equal(a.status,200);assert.equal(a.headers.get('content-type'),'application/pdf');let pdf=await a.text();assert.match(pdf,/^%PDF-1\.4/);assert.match(pdf,/SYNTHETIC FILE - NOT A PAYMENT RECEIPT/);let b=await worker.fetch(req('/api/lab/payment/fixture?sha='+sha),{DB:db});assert.equal(await b.text(),pdf);let c=await worker.fetch(req('/api/lab/payment/receipt?sha='+sha,'POST','not a test PDF',true,true,'application/pdf'),{DB:db});assert.equal(c.status,422);let d=await worker.fetch(req('/api/lab/payment/receipt?sha='+sha,'POST','x'.repeat(8193),true,true,'application/pdf'),{DB:db});assert.equal(d.status,413);assert.equal(writes,0);});
test('payment simulation cannot confirm before synthetic receipt',async()=>{let a=await worker.fetch(req('/api/lab/payment/simulate','POST',{sha,confirm:true}),{DB:db});assert.equal(a.status,409);let b=await (await worker.fetch(req('/api/lab/payment/status?sha='+sha),{DB:db})).json();assert.equal(b.test,true);assert.equal(b.realPayment,false);assert.equal(b.realEnrollment,false);assert.equal(b.schedule.length,24);assert.equal(b.schedule[0].dueDate,'2027-01-05');assert.equal(b.schedule.reduce((s,x)=>s+x.amountCents,0),450000);assert.equal(writes,0);});
test('integrated lab UI is parseable and explicitly forbids actual receipts',async()=>{const p=await (await worker.fetch(req('/laboratorio'),{})).text();assert.match(p,/Non inserire dati personali/);assert.match(p,/Ricevuta sintetica/);new Script(await (await worker.fetch(req('/lab.js'),{})).text());});
test('read-only settlement across 24 terms, leap day, refund, retry and final cents',async()=>{
 const {settlementPreview}=await import('../src/worker.mjs');
 for(let n=1;n<=24;n++){
  const plan=await (await worker.fetch(req('/api/turbo/schedule?n='+n+'&firstMonth=2028-02'),{})).json();
  const view={test:true,status:'simulated_confirmed',receiptSha:sha,schedule:plan.installments};
  const calc=(date,k=0,r=false)=>settlementPreview(view,date,k,r);
  assert.equal(calc('2028-02-05').overdueCents,0);
  assert.equal(calc('2028-02-29').overdueCents,plan.installments[0].amountCents);
  assert.equal(calc('2027-02-29'),null);
  assert.equal(calc('2028-03-31',n+1),null);
  assert.equal(calc('2028-03-31',0,true),null);
  const a=calc('2031-12-31',n);
  assert.equal(a.netCents,499700);assert.equal(a.remainingCents,0);assert.equal(a.nextDue,null);
  const b=calc('2031-12-31',n,true);
  assert.deepEqual(b,calc('2031-12-31',n,true));
  assert.equal(b.refundCents,plan.installments.at(-1).amountCents);
  assert.equal(b.overdueCents,b.refundCents);assert.equal(b.netCents+b.remainingCents,499700);
 }
});
test('forecast requires authorized confirmed fixture and never accepts client amounts',async()=>{
 const path='/api/lab/payment/preview',payload={sha,paid:23,refundLast:false,asOf:'2029-01-01'};
 const mock={prepare(sql){const stmt=db.prepare(sql);if(sql.includes('FROM hqse_lab_payment_cases c'))stmt.first=async()=>({reference,installments:24,status:'simulated_confirmed',receipt_hash:sha});return stmt}};
 const call=(b,origin=true,cookie=true,DB=mock)=>worker.fetch(req(path,'POST',b,origin,cookie),{DB});
 assert.equal((await call(payload,false)).status,403);assert.equal((await call(payload,true,false)).status,401);
 assert.equal((await call(payload,true,true,db)).status,409);
 assert.equal((await call({...payload,amount:0})).status,400);
 const v=await(await call(payload)).json();assert.equal(v.persisted,false);assert.equal(v.remainingCents,18750);
});
