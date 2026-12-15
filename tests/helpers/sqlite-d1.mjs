import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {randomBytes, createHash} from 'node:crypto';
import {createServer} from 'node:http';
import worker from '../../src/worker.mjs';

// Test adapter: actual canonical SQL and transactions, no production D1 connection.
export function createTestDatabase(filename = ':memory:', {seed = true} = {}) {
  const sqlite = new DatabaseSync(filename);
  sqlite.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000;');
  if (seed) {
    sqlite.exec(readFileSync(new URL('../../docs/schema-snapshot.sql', import.meta.url), 'utf8'));
    sqlite.prepare("INSERT INTO cohorts(id,capacity,active,closes) VALUES(1,30,0,'2099-12-31')").run();
    const insert = sqlite.prepare("INSERT INTO hqse_swarm_tasks(id,phase,preferred_worker,task,deps) VALUES(?,'FIXTURE','ALL','Synthetic test registry','[]')");
    for (let id=1; id<=130; id++) insert.run(id);
  }
  let fault = null;
  const normalize = value => value instanceof ArrayBuffer ? new Uint8Array(value) : typeof value === 'boolean' ? Number(value) : value;
  const guard = sql => {
    if (fault?.pattern.test(sql)) {
      const current=fault; if (current.once) fault=null;
      throw new Error('Injected temporary database failure');
    }
  };
  const statement = (sql, params = []) => ({
    sql, params,
    bind(...args) {return statement(sql, args.map(normalize));},
    async first(column) {guard(sql);const row=sqlite.prepare(sql).get(...params) ?? null;return column === undefined || row === null ? row : row[column];},
    async all() {guard(sql);const results=sqlite.prepare(sql).all(...params);return {success:true,results,meta:{changes:Number(sqlite.prepare('SELECT changes() n').get().n)}};},
    async run() {guard(sql);const result=sqlite.prepare(sql).run(...params);return {success:true,results:[],meta:{changes:Number(result.changes),last_row_id:Number(result.lastInsertRowid)}};},
    async raw() {const r=await this.all();return r.results.map(row=>Object.values(row));}
  });
  const DB = {
    prepare: sql => statement(sql),
    async batch(statements) {
      sqlite.exec('BEGIN IMMEDIATE');
      try {
        const out=[];
        for (const q of statements) {
          guard(q.sql);
          const results=sqlite.prepare(q.sql).all(...q.params);
          out.push({success:true,results,meta:{changes:Number(sqlite.prepare('SELECT changes() n').get().n)}});
        }
        sqlite.exec('COMMIT');return out;
      } catch (error) {sqlite.exec('ROLLBACK');throw error;}
    },
    async exec(sql) {guard(sql);sqlite.exec(sql);return {count:1,duration:0};}
  };
  return {DB,sqlite,env:{DB},failNext(pattern, once=true){fault={pattern,once};},clearFault(){fault=null;},close(){sqlite.close();}};
}

export function createClient(env, {origin='https://hqse.example.invalid', transport} = {}) {
  let cookie='';
  const send=transport || ((request)=>worker.fetch(request,env,{waitUntil(){}}));
  return {
    get cookie(){return cookie;}, set cookie(value){cookie=value;},
    async request(path, {body, method=body === undefined?'GET':'POST', headers={}, raw, originHeader=true, token}={}) {
      const h=new Headers({...cookie?{Cookie:cookie}:{},...method==='POST'&&originHeader?{Origin:origin}:{},...body!==undefined?{'Content-Type':'application/json'}:{},...token?{Authorization:'Bearer '+token}:{},...headers});
      const r=await send(new Request(origin+path,{method,headers:h,...method==='GET'||method==='HEAD'?{}:{body:raw ?? (body===undefined?undefined:JSON.stringify(body))}}));
      const sets=typeof r.headers.getSetCookie==='function'?r.headers.getSetCookie():[r.headers.get('set-cookie')].filter(Boolean);
      for (const set of sets) {
        const part=set.split(';')[0],name=part.slice(0,part.indexOf('='));
        const parts=cookie.split('; ').filter(value=>value&&!value.startsWith(name+'='));
        if(!/Max-Age=0(?:;|$)/i.test(set))parts.push(part);
        cookie=parts.join('; ');
      }
      return r;
    },
    async json(path,options) {const r=await this.request(path,options);return {status:r.status,headers:r.headers,value:await r.json()};}
  };
}

export function issueGrant(sqlite, role) {
  const table={viewer:'hqse_admin_view_grants',reviewer:'hqse_lab_review_grants',case_auditor:'hqse_lab_archive_grants'}[role];
  if (!table) throw new Error('Unknown fixture role');
  const token=randomBytes(32).toString('hex'), id='local-test-'+randomBytes(8).toString('hex');
  const digest=createHash('sha256').update(token).digest('hex');
  sqlite.prepare(`INSERT INTO ${table}(id,token_hash,expires_at) VALUES(?,?,unixepoch()+900)`).run(id,digest);
  return {token,id,role,table,revoke(){sqlite.prepare(`UPDATE ${table} SET revoked_at=unixepoch() WHERE id=?`).run(id);}};
}

// Models browser cookie persistence without exposing credentials to the test log.
// The existing candidate-only client remains unchanged for session-ID assertions.
export function createCookieClient(env, {origin='https://hqse.example.invalid'} = {}) {
  const jar=new Map();
  return {
    get cookie(){return [...jar].map(([key,value])=>key+'='+value).join('; ');},
    set cookie(value){jar.clear();for(const part of value.split(';')){const i=part.indexOf('=');if(i>0)jar.set(part.slice(0,i).trim(),part.slice(i+1).trim());}},
    async request(path, {body, method=body===undefined?'GET':'POST', headers={},raw,originHeader=true}={}) {
      const requestHeaders=new Headers({...jar.size?{Cookie:this.cookie}:{},...method==='POST'&&originHeader?{Origin:origin}:{},...body!==undefined?{'Content-Type':'application/json'}:{},...headers});
      const response=await worker.fetch(new Request(origin+path,{method,headers:requestHeaders,...['GET','HEAD'].includes(method)?{}:{body:raw??(body===undefined?undefined:JSON.stringify(body))}}),env,{waitUntil(){}});
      for(const setCookie of response.headers.getSetCookie()){
        const [pair,...attributes]=setCookie.split(';'),i=pair.indexOf('='),name=pair.slice(0,i),value=pair.slice(i+1);
        if(attributes.some(x=>/^\s*Max-Age=0\s*$/i.test(x)))jar.delete(name);else jar.set(name,value);
      }
      return response;
    },
    async json(path,options){const response=await this.request(path,options);return {status:response.status,headers:response.headers,value:await response.json()};}
  };
}

export async function completeOrientation(client) {
  const source=await(await client.request('/app.js')).text();
  const questions=JSON.parse(source.match(/^\s*const Q=(\[.*?\]);/s)[1]);
  const start=await client.json('/api/start',{body:{}});
  if (start.status!==200) throw new Error('Synthetic orientation start failed');
  for (const [key,,options] of questions) {
    const answer=await client.json('/api/answer',{body:{key,value:options[0]}});
    if (answer.status!==200) throw new Error('Synthetic orientation persistence failed');
  }
  return questions;
}

export const candidateInput=Object.freeze({requestKind:'future_application',availability:'5to10',requirements:'to_verify',contactPreference:'written',ack:true});

export async function serveWorker(env) {
  const errors=[];
  const server=createServer(async(req,res)=>{
    try {
      const parts=[];for await (const part of req) parts.push(part);
      const body=Buffer.concat(parts),url='http://'+req.headers.host+req.url;
      const request=new Request(url,{method:req.method,headers:req.headers,...['GET','HEAD'].includes(req.method)?{}:{body}});
      const response=await worker.fetch(request,env,{waitUntil(){}});
      res.statusCode=response.status;
      for (const [key,value] of response.headers) res.setHeader(key,value);
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch (error) {errors.push(String(error));res.statusCode=500;res.end('Local test runtime failed');}
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  return {origin:'http://127.0.0.1:'+server.address().port,errors,close:()=>new Promise(resolve=>server.close(resolve))};
}
