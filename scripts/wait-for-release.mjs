import {readFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
export function matchesRelease(h,m){return !!(h&&m&&m.environment==='staging'&&m.commercialEnrollmentEnabled===false&&typeof m.releaseId==='string'&&m.releaseId.length>0&&h.environment==='staging'&&h.enrollmentEnabled===false&&h.version===m.version&&h.releaseId===m.releaseId);}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const m=JSON.parse(await readFile(new URL('../release.json',import.meta.url),'utf8'));
 const deadline=Date.now()+180000;
 let ready=false,consecutive=0;
 while(Date.now()<deadline){
  try{
   const r=await fetch('https://hqse-freedom-300-recruit.crabbyeco.workers.dev/health',{cache:'no-store',signal:AbortSignal.timeout(8000)});
   consecutive=r.ok&&matchesRelease(await r.json(),m)?consecutive+1:0;
   // A rollout can briefly return both versions from different edge locations.
   if(consecutive>=3){ready=true;break}
  }catch{consecutive=0}
  await delay(4000);
 }
 if(!ready)throw Error('Approved release not consistently observed; deployment connector still required. Retry only live-smoke after verified deployment.');
 console.log('Exact release marker observed three consecutive times:',m.releaseId);
}
