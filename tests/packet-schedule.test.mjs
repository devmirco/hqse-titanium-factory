import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker from '../src/worker.mjs';
import {verifyPublicCopy} from '../scripts/verify-public-copy.mjs';
const origin='https://hqse.example.invalid',get=(p,e={})=>worker.fetch(new Request(origin+p),e);
test('all 24 plans and all 12 start months have exact cent arithmetic and consecutive fifth-day dates',async()=>{
 for(let month=1;month<=12;month++)for(let n=1;n<=24;n++){const m='2027-'+String(month).padStart(2,'0'),r=await get('/api/turbo/schedule?n='+n+'&firstMonth='+m);assert.equal(r.status,200);const j=await r.json();assert.equal(j.test,true);assert.equal(j.commercialEnrollmentEnabled,false);assert.equal(j.dueDay,5);assert.equal(j.initialCents,49700);assert.equal(j.balanceCents,450000);assert.equal(j.installments.length,n);assert.equal(j.installments.reduce((s,x)=>s+x.amountCents,j.initialCents),499700);for(let i=0;i<n;i++){const x=j.installments[i],expected=new Date(Date.UTC(2027,month-1+i,5)).toISOString().slice(0,10);assert.equal(x.number,i+1);assert.equal(x.dueDate,expected);assert.ok(Number.isSafeInteger(x.amountCents));assert.ok(x.amountCents>0);}}
});
test('schedule rejects invalid months, rates, missing, duplicate and extra fields',async()=>{
 for(const q of ['','n=0&firstMonth=2027-01','n=25&firstMonth=2027-01','n=1.5&firstMonth=2027-01','n=01&firstMonth=2027-01','n=1&firstMonth=2027-13','n=1&firstMonth=2027-00','n=1&firstMonth=2027-1','n=1&firstMonth=2027-01-05','n=1&n=2&firstMonth=2027-01','n=1&firstMonth=2027-01&firstMonth=2027-02','n=1&firstMonth=2027-01&email=fixture'])assert.equal((await get('/api/turbo/schedule?'+q)).status,400,q);
 assert.equal((await worker.fetch(new Request(origin+'/api/turbo/schedule',{method:'POST'}),{})).status,405);
});
test('actual cohort capacity is read, but staging never advertises available seats or deadlines',async()=>{
 for(const [capacity,active] of [[30,0],[12,1]]){const DB={prepare(sql){assert.match(sql,/SELECT capacity,active,closes FROM cohorts/);return {first:async()=>({capacity,active,closes:'2099-12-31'})}}};const j=await(await get('/api/availability',{DB})).json();assert.equal(j.configuredCapacity,capacity);assert.equal(j.availableSeats,null);assert.equal(j.commercialDeadline,null);assert.equal(j.commercialEnrollmentEnabled,false);assert.equal(j.status,'closed');}
 assert.equal((await get('/api/availability',{DB:{prepare:()=>({first:async()=>null})}})).status,503);
 assert.equal((await get('/api/availability?x=1',{})).status,400);
});
test('schedule UI is non-binding, explicit start month, local export and link navigation',async()=>{const p=await(await get('/piano-rateale')).text();assert.match(p,/SOLO SIMULAZIONE/);assert.match(p,/type="month"[^>]+required/);assert.doesNotMatch(p,/type="month"[^>]+value=/);const js=await(await get('/piano-rateale.js')).text();new Script(js);assert.match(js,/createObjectURL/);assert.doesNotMatch(js,/localStorage|sessionStorage|innerHTML/);verifyPublicCopy(p,'schedule page');verifyPublicCopy(js,'schedule client');for(const route of ['/','/orientamento'])assert.match(await(await get(route)).text(),/href="\/piano-rateale"/);});
