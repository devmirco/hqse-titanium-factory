// Deterministic dependency planner. No external actions, no credentials, no task mutation.
// Input rows are an authorized, sanitized task-registry snapshot.
export function planPackets(rows,externalIds=[]){
 if(!Array.isArray(rows)||!Array.isArray(externalIds))throw Error('Invalid registry');
 const allowed=new Set(['pending','claimed','verified','blocked','failed']);
 const byId=new Map();
 for(const row of rows){
  if(!row||!Number.isSafeInteger(row.id)||row.id<1||byId.has(row.id)||!allowed.has(row.status)||!Array.isArray(row.deps)||new Set(row.deps).size!==row.deps.length||row.deps.some(d=>!Number.isSafeInteger(d)))throw Error('Invalid task');
  if(row.status==='verified'&&row.hasEvidence!==true)throw Error('Verified task without evidence');
  byId.set(row.id,row);
 }
 const ext=new Set(externalIds);
 for(const id of ext)if(!byId.has(id))throw Error('Unknown external gate');
 const successors=new Map(rows.map(x=>[x.id,[]]));
 for(const r of rows)for(const d of r.deps){if(!byId.has(d))throw Error('Missing dependency');successors.get(d).push(r.id);}
 const visited=new Set(),active=new Set();
 function cycle(id){if(active.has(id))throw Error('Dependency cycle');if(visited.has(id))return;active.add(id);for(const d of byId.get(id).deps)cycle(d);active.delete(id);visited.add(id);}
 for(const r of rows){cycle(r.id);if(r.status==='verified'&&r.deps.some(d=>byId.get(d).status!=='verified'))throw Error('Verified task has open dependency');}
 function descendants(id){const out=new Set();function add(i){for(const k of successors.get(i))if(!out.has(k)){out.add(k);add(k);}}add(id);return [...out].filter(k=>byId.get(k).status!=='verified').length;}
 const pending=rows.filter(x=>x.status!=='verified');
 const ready=pending.filter(r=>r.status==='pending'&&!r.hasBlocker&&!ext.has(r.id)&&r.deps.every(d=>byId.get(d).status==='verified')).map(r=>({id:r.id,owner:r.owner,impact:descendants(r.id)})).sort((a,b)=>b.impact-a.impact||a.id-b.id);
 const external=pending.filter(r=>ext.has(r.id)||r.hasBlocker===true||r.status==='blocked').map(r=>({id:r.id,owner:r.owner}));
 const unavailable=new Set(external.map(x=>x.id));
 function waitingExternal(id,seen=new Set()){if(seen.has(id))return false;seen.add(id);return unavailable.has(id)||byId.get(id).deps.some(d=>waitingExternal(d,seen));}
 return {total:rows.length,verified:rows.length-pending.length,pending:pending.length,ready,external,dependentOnExternal:pending.filter(r=>!unavailable.has(r.id)&&waitingExternal(r.id)).map(r=>r.id),claimed:pending.filter(r=>r.status==='claimed').map(r=>r.id),failed:pending.filter(r=>r.status==='failed').map(r=>r.id)};
}
