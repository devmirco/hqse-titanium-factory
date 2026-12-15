import test from 'node:test';
import assert from 'node:assert/strict';
import {planPackets} from '../scripts/packet-planner.mjs';
const done=(id,deps=[])=>({id,status:'verified',hasEvidence:true,deps,owner:'A'});
const todo=(id,deps=[],owner='A')=>({id,status:'pending',deps,owner});
test('planner ranks unblocked ready work by downstream impact and isolates human gates',()=>{const r=planPackets([done(1),todo(2,[1]),todo(3,[1]),todo(4,[2]),todo(5,[4]),todo(6,[3]),todo(7,[1],'B'),todo(8,[7],'B')],[7]);assert.deepEqual(r.ready.map(x=>[x.id,x.impact]),[[2,2],[3,1]]);assert.deepEqual(r.external,[{id:7,owner:'B'}]);assert.deepEqual(r.dependentOnExternal,[8]);assert.equal(r.verified,1);assert.equal(r.pending,7);});
test('planner rejects missing dependencies, cycles, duplicate tasks and unproven completion',()=>{for(const r of [[todo(1,[2])],[todo(1,[2]),todo(2,[1])],[todo(1),todo(1)],[{...done(1),hasEvidence:false}],[todo(1),done(2,[1])]])assert.throws(()=>planPackets(r));assert.throws(()=>planPackets([done(1)],[999]));});
test('planner never reclaims a claimed or failed task and honors explicit blockers',()=>{const r=planPackets([{...todo(1),status:'claimed'},{...todo(2),status:'failed'},{...todo(3),hasBlocker:true},todo(4,[3]),todo(5)]);assert.deepEqual(r.ready.map(x=>x.id),[5]);assert.deepEqual(r.claimed,[1]);assert.deepEqual(r.failed,[2]);assert.deepEqual(r.dependentOnExternal,[4]);});
