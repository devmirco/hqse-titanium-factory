import test from 'node:test';
import assert from 'node:assert/strict';
import {Script} from 'node:vm';
import worker,{relationBody,previewRowView,relationshipRowView,RELATION_SEQUENCE} from '../src/worker.mjs';
const origin='https://hqse.example.invalid',sid='11111111-1111-4111-8111-111111111111';
test('relationship accepts only explicit synthetic choices, never real identifying fields',()=>{
 assert.equal(relationBody('request',{channel:'written',noticeVersion:'DEMO-1',ack:true}),true);
 for(const b of [{channel:'written',noticeVersion:'DEMO-1',ack:false},{channel:'written',noticeVersion:'DEMO-1',ack:true,email:'fixture@example.invalid'},{channel:'written',noticeVersion:'other',ack:true}])assert.equal(relationBody('request',b),false);
 assert.equal(relationBody('verify',{revision:1,code:'HQSE-DEMO'}),true);assert.equal(relationBody('verify',{revision:1,code:'123456'}),false);
 assert.equal(relationBody('consent',{revision:2,optIn:false}),true);assert.equal(relationBody('consent',{revision:2,optIn:'true'}),false);
});
test('voluntary previews require current consent revision, due date and unsuppressed state',()=>{
 const row={kind:'welcome',purpose:'voluntary',status:'preview_only',consent_revision:3,available_at:100};
 const c={marketing_revision:3,verified_demo_at:90,cancelled_at:null};
 assert.equal(previewRowView(row,c,false,99).status,'scheduled');assert.equal(previewRowView(row,c,false,99).body,null);
 assert.equal(previewRowView(row,c,false,100).status,'preview_only');assert.equal(previewRowView(row,c,false,100).send,false);
 for(const [state,withdrawn] of [[null,false],[{...c,marketing_revision:0},false],[{...c,marketing_revision:5},false],[{...c,cancelled_at:100},false],[{...c,verified_demo_at:null},false],[c,true]]){const p=previewRowView(row,state,withdrawn,100);assert.equal(p.status,'suppressed');assert.equal(p.body,null);}
 assert.equal(previewRowView({...row,status:'sent'},c,false,100),null);
 assert.deepEqual(RELATION_SEQUENCE.map(x=>x[1]),[0,2,5,9,14,21]);
});
test('contact demonstration is not identity or email verification',()=>{let row={channel:'written',notice_version:'DEMO-1',requested_at:1,verified_demo_at:2,cancelled_at:null,revision:3,marketing_revision:3};let v=relationshipRowView(row);assert.equal(v.demoVerified,true);assert.equal(v.emailVerified,false);assert.equal(v.identityVerified,false);assert.equal(v.marketingOptIn,true);assert.equal(relationshipRowView(row,true).marketingOptIn,false);});
test('relationship page and client are available; anonymous state and cross-origin write denied',async()=>{
 const env={DB:{prepare(){throw Error('Unexpected database access')}}};
 const p=await worker.fetch(new Request(origin+'/relazione-test'),env);assert.equal(p.status,200);assert.match(await p.text(),/Nessun contatto reale/);
 const j=await worker.fetch(new Request(origin+'/relazione-test.js'),env);new Script(await j.text());
 assert.equal((await worker.fetch(new Request(origin+'/api/lab/relationship/status'),env)).status,401);
 const r=await worker.fetch(new Request(origin+'/api/lab/relationship/consent',{method:'POST',headers:{Origin:'https://other.invalid','Content-Type':'application/json'},body:'{}'}),env);assert.equal(r.status,403);
});
test('new API rejects arbitrary identifying fields and oversized requests before writes',async()=>{
 let calls=[];const env={DB:{prepare(sql){calls.push(sql);return {bind(){return this},async first(){if(sql.includes('FROM sessions'))return {id:sid,test:1,answers:'{}'};throw Error('unexpected write')}}}}};
 const req=body=>new Request(origin+'/api/lab/relationship/request',{method:'POST',headers:{Origin:origin,Cookie:'hqse='+sid,'Content-Type':'application/json'},body});
 assert.equal((await worker.fetch(req(JSON.stringify({channel:'written',noticeVersion:'DEMO-1',ack:true,email:'fixture@example.invalid'})),env)).status,400);
 assert.equal((await worker.fetch(req(' '.repeat(513)),env)).status,413);
 assert.equal(calls.every(x=>x.includes('FROM sessions')),true);
});
