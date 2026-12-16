import test from 'node:test';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';
import worker from '../src/worker.mjs';
import {createTestDatabase,createClient,issueGrant} from './helpers/sqlite-d1.mjs';

test('daily dashboard separates current and old cohorts with no user identifiers',async t=>{
 const db=createTestDatabase();t.after(()=>db.close());
 db.sqlite.exec(`INSERT INTO sessions(id,test,created,answers) VALUES
 ('old-secret',1,datetime('now','-90 days'),'{}'),
 ('recent-secret',1,datetime('now','-1 days'),'{"goal":"test"}'),
 ('commercial-secret',0,datetime('now','-1 days'),'{}'),
 ('today-secret',1,datetime('now'),'{}')`);
 const viewer=issueGrant(db.sqlite,'viewer');
 const c=createClient(db.env);
 const get=()=>c.json('/api/admin/summary',{token:viewer.token});
 const {status,value}=await get();
 assert.equal(status,200);
 assert.deepEqual(value.history.map(x=>[x.mode,x.sessions,x.answered_any]),[['test',1,0],['commercial',1,0],['test',1,1]]);
 assert.ok(value.history[0].day>value.history[1].day);
 assert.ok(!JSON.stringify(value).includes('secret'));
 viewer.revoke();assert.equal((await get()).status,401);
});
test('served dashboard calculator distinguishes deposits, balances, cent costs and losses',async()=>{
 const js=await (await worker.fetch(new Request('https://hqse.example.invalid/admin-view.js'),{})).text();
 const nodes={};const getElementById=id=>nodes[id]??={valueAsNumber:0,checkValidity:()=>true};
 runInNewContext(js,{document:{getElementById},window:{addEventListener(){},HQSEAdminAuth:{resume:async()=>null}}});
 getElementById('seats').valueAsNumber=30;getElementById('fixed').valueAsNumber=100;getElementById('unit').valueAsNumber=0.01;
 nodes.scenario.oninput();
 for(const amount of ['149.910,00','14.910,00','135.000,00','100,30','149.809,70'])assert.ok(nodes.estimate.textContent.includes(amount));
 nodes.seats.valueAsNumber=0;nodes.scenario.oninput();assert.match(nodes.estimate.textContent,/-100,00/);
 nodes.scenario.checkValidity=()=>false;nodes.scenario.oninput();assert.match(nodes.estimate.textContent,/Controlla/);
});
