import assert from 'node:assert/strict';
import {randomBytes,createHash} from 'node:crypto';
import {writeFileSync,readFileSync,unlinkSync,statSync} from 'node:fs';
import {join} from 'node:path';

// Only hashes leave the runner. A separately authorized coordinator provisions
// these three short-lived, synthetic-scope grants in the existing private D1.
// No creation endpoint, permanent administrator, email, payment or enrollment.
const origin='https://hqse-freedom-300-recruit.crabbyeco.workers.dev';
const runId=process.env.GITHUB_RUN_ID,attempt=process.env.GITHUB_RUN_ATTEMPT||'1',commit=process.env.GITHUB_SHA;
assert.ok(/^\d+$/.test(runId||'')&&/^[a-f0-9]{40}$/.test(commit||''),'GitHub run identity required');
assert.ok(process.env.RUNNER_TEMP,'Private runner temporary directory required');
const file=join(process.env.RUNNER_TEMP,`hqse-admin-grants-${runId}-${attempt}.json`);
const rolePaths={viewer:'/api/admin/summary',reviewer:'/api/admin/review/queue',case_auditor:'/api/admin/archive/list'};
const notice=(title,value)=>console.log(`::notice title=${title}::${JSON.stringify(value)}`);
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
// Actions annotations can be withheld until the job finishes. A separate
// check exposes ONLY hash metadata immediately, never tokens or cookies.
async function publishCoordination(checkId,title,payload,conclusion) {
  assert.equal(process.env.GITHUB_REPOSITORY,'devmirco/hqse-titanium-factory');
  assert.ok(process.env.HQSE_CI_CHECK_TOKEN,'Scoped CI checks permission required');
  const body={output:{title,summary:JSON.stringify(payload)},...(checkId?{}:{name:'HQSE temporary admin coordination',head_sha:commit,external_id:runId+':'+attempt,status:'in_progress'}),...(conclusion?{status:'completed',conclusion}:{})};
  const response=await fetch('https://api.github.com/repos/devmirco/hqse-titanium-factory/check-runs'+(checkId?'/'+checkId:''),{method:checkId?'PATCH':'POST',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+process.env.HQSE_CI_CHECK_TOKEN,'Content-Type':'application/json','X-GitHub-Api-Version':'2022-11-28'},body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(15000)});
  assert.ok(response.ok,'Unable to publish non-secret coordination metadata: HTTP '+response.status);
  const result=await response.json();assert.ok(Number.isSafeInteger(result.id));return result.id;
}

if(process.argv[2]==='prepare') {
  const suffix=randomBytes(5).toString('hex');
  const grants=Object.keys(rolePaths).map(role=>({id:`ci-${runId}-${attempt}-${suffix}-${role}`,role,token:randomBytes(32).toString('hex')}));
  writeFileSync(file,JSON.stringify({runId,attempt,commit,grants}),{mode:0o600,flag:'wx'});
  const publicMetadata={runId,attempt,commit,maxTtlSeconds:900,scope:'synthetic read-only admin verification',grants:grants.map(({id,role,token})=>({id,role,tokenHash:createHash('sha256').update(token).digest('hex')}))};
  const checkId=await publishCoordination(null,'HQSE temporary test grants',publicMetadata);
  writeFileSync(file,JSON.stringify({runId,attempt,commit,grants,checkId}),{mode:0o600});
  notice('HQSE temporary test grants',publicMetadata);
  console.log('Private test material prepared; only grant hashes were emitted.');
} else if(['verify-positive','verify-revoked'].includes(process.argv[2])) {
  assert.equal(statSync(file).mode&0o777,0o600,'Test material must be private');
  const material=JSON.parse(readFileSync(file,'utf8'));assert.equal(material.commit,commit);assert.equal(material.runId,runId);
  const grants=material.grants,cookies=new Map(Object.entries(material.cookies||{}));let preserve=false,checks=material.checks||0;
  const request=(path,{method='GET',body,cookie,token}={})=>fetch(origin+path,{method,headers:{...(cookie?{Cookie:cookie}:{}),...(token?{Authorization:'Bearer '+token}:{}),...(method==='POST'?{Origin:origin,'Content-Type':'application/json'}:{})},...(body===undefined?{}:{body:JSON.stringify(body)}),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(15000)});
  try {
   if(process.argv[2]==='verify-positive') {
    let active=false;const readinessEnd=Date.now()+180000;
    while(Date.now()<readinessEnd) {
      const response=await request(rolePaths.viewer,{token:grants[0].token});
      if(response.status===200){active=true;break;}
      assert.equal(response.status,401,'Unexpected temporary-grant readiness response');
      await sleep(5000);
    }
    assert.ok(active,'Authorized coordinator did not activate temporary grants in time');
    for(const grant of grants) {
      const response=await request('/api/admin/auth/login',{method:'POST',body:{role:grant.role,token:grant.token}});
      assert.equal(response.status,200,'Temporary administrator login failed');
      const value=await response.json(),header=response.headers.get('Set-Cookie');
      assert.equal(value.role,grant.role);assert.equal(value.authenticated,true);assert.equal(value.commercialEnrollmentEnabled,false);
      assert.ok(value.sessionMaxAgeSeconds>0&&value.sessionMaxAgeSeconds<=900);
      assert.ok(header?.startsWith('__Host-hqse_admin='));assert.ok(/; HttpOnly/i.test(header)&&/; Secure/i.test(header)&&/; SameSite=Strict/i.test(header)&&/; Path=\//i.test(header));
      assert.ok(!JSON.stringify(value).includes(grant.token));assert.ok(!header.includes(grant.token));
      const cookie=header.split(';')[0];cookies.set(grant.role,cookie);
      const status=await request('/api/admin/auth/status',{cookie});assert.equal(status.status,200);assert.equal((await status.json()).role,grant.role);
      for(const [role,path] of Object.entries(rolePaths)) {
        const read=await request(path,{cookie});assert.equal(read.status,role===grant.role?200:401,'Role scope mismatch');assert.equal(read.headers.get('Cache-Control'),'no-store');checks++;
      }
      const csrf=await fetch(origin+'/api/admin/auth/logout',{method:'POST',headers:{Origin:'https://example.invalid','Content-Type':'application/json',Cookie:cookie},body:'{}',redirect:'error',signal:AbortSignal.timeout(15000)});assert.equal(csrf.status,403);checks++;
    }
    writeFileSync(file,JSON.stringify({...material,cookies:Object.fromEntries(cookies),checks,positiveCompleted:true}),{mode:0o600});
    const publicResult={runId,attempt,commit,ids:grants.map(g=>g.id),positiveRoles:3,roleChecks:checks};
    await publishCoordination(material.checkId,'HQSE grant revocation ready',publicResult);
    preserve=true;notice('HQSE grant revocation ready',publicResult);
   } else {
    assert.equal(material.positiveCompleted,true,'Positive tests must finish before revocation checks');
    assert.equal(cookies.size,3,'Private sessions missing');
    const revokeEnd=Date.now()+180000;let revoked=false;
    while(Date.now()<revokeEnd) {
      const statuses=await Promise.all(grants.map(g=>request(rolePaths[g.role],{cookie:cookies.get(g.role)}).then(r=>r.status)));
      assert.ok(statuses.every(n=>n===200||n===401),'Unexpected grant revocation response');
      if(statuses.every(n=>n===401)){revoked=true;break;}
      await sleep(5000);
    }
    assert.ok(revoked,'Temporary grants were not all revoked by the coordinator in time');
    for(const grant of grants) {
      assert.equal((await request(rolePaths[grant.role],{token:grant.token})).status,401,'Revoked parent grant remained usable');
      const cookie=cookies.get(grant.role),logout=await request('/api/admin/auth/logout',{method:'POST',body:{},cookie});
      assert.equal(logout.status,200);assert.ok(/Max-Age=0(?:;|$)/i.test(logout.headers.get('Set-Cookie')||''));
      assert.equal((await request('/api/admin/auth/status',{cookie})).status,401);checks+=3;
    }
    const publicResult={runId,attempt,commit,roles:3,checks,positiveAuthenticatedHttp:true,httpOnlySessions:true,revokedParentGrants:3,revokedSessions:3,commercialEnrollmentEnabled:false};
    await publishCoordination(material.checkId,'HQSE admin live verification passed',publicResult,'success');
    notice('HQSE admin live verification passed',publicResult);
   }
  } catch(error) {
    await publishCoordination(material.checkId,'HQSE admin verification incomplete',{runId,attempt,commit,ids:grants.map(g=>g.id),action:'Revoke temporary grants; CI test did not complete'},'failure').catch(()=>{});
    throw error;
  } finally {
    if(!preserve){notice('HQSE test grant cleanup',{runId,attempt,commit,ids:grants.map(g=>g.id)});unlinkSync(file);}
  }
} else {throw new Error('Use prepare, verify-positive or verify-revoked');}
