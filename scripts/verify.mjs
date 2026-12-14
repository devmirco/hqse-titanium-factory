import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const r=JSON.parse(await readFile('release.json','utf8'));
const src=await readFile('src/worker.mjs','utf8');
if(r.environment!=='staging'||r.commercialEnrollmentEnabled!==false)throw Error('Commercial release prohibited');
const sha=createHash('sha256').update(src).digest('hex');
if(sha!==r.publicSourceSha||!/^[a-f0-9]{64}$/.test(r.expectedDeployedSha))throw Error('Source/manifest mismatch');
if(/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk_live_|ghp_|github_pat_)[A-Za-z0-9_]{12,}|\b(?:LT|IT)[0-9]{2}[A-Z0-9]{14,30}\b|\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.(?:com|it|net|org)\b/i.test(src))throw Error('Potential private value in public source');
console.log('Public staging source verified:',sha);
