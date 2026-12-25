import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initRecovery,connected,recover,summary,queries,exclude,skip,heartbeat} from './recovery.mjs'
import {rules} from './x-rules.mjs'
import {initScreen} from './screen.mjs'
import {initLeads,ingest} from './x-leads.mjs'
import {initRelay,flush} from './relay.mjs'
import {provision} from './x-monitor.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initLeads(sql);initScreen(sql);initRelay(sql);initRecovery(sql)
const filters=rules('pilot'),all=queries(filters),now=Date.now(),opts={from:now-10000000,until:null,cap:1000}
assert.equal(filters.length,31)
assert.ok(filters.every(r=>r.value.includes(exclude)&&r.value.length<=1024))
assert.ok(all.every(x=>x.query.includes(exclude)&&x.query.length<=512&&x.query.endsWith('-is:retweet -is:reply')))
const d={sql,owner:'77',recoveryEnabled:true,env:{X_STREAM_BEARER:'test'}}
let active=filters.map(({tag,value},i)=>({tag,value:value.replace(exclude,''),id:String(200+i)})),writes=0
globalThis.fetch=async(url,params)=>{
 assert.ok(url.endsWith('/stream/rules'))
 if(params.method){
  writes++
  const body=JSON.parse(params.body)
  if(body.add)active.push(...body.add.map((r,i)=>({...r,id:String(300+i)})))
  else{assert.equal(active.length,62);active=active.filter(r=>!body.delete.ids.includes(r.id))}
 }
 return Response.json({data:active,meta:{result_count:active.length}})
}
await provision(d,'pilot');await provision(d,'pilot')
assert.equal(writes,2);assert.equal(active.length,31);assert.ok(active.every(r=>r.value.includes(exclude)))
const calls=[],alerts=[]
const post=(id,text,author_id='9')=>({id:String(id),author_id,created_at:new Date(now-90000).toISOString(),text})
d.env.ALERTS={async accept(items){alerts.push(...items);return {ack:items.map(x=>x.gid),privateReady:true,groupReady:true}}}
d.review=async p=>{
 const id=p.data.id
 sql.exec("INSERT INTO screening VALUES(?,?,'INCIDENT',0,0)",id,now)
 calls.push(id)
 ingest(sql,p,now,'INCIDENT')
}
const boi='Bank of India halted transfers after an attempted cyberattack'
assert.ok(skip(post(11,boi,'77'),d.owner))
assert.ok(skip({...post(11,boi),entities:{urls:[{expanded_url:'https://x.com/BankruptEXE/status/123'}]}},d.owner))
const packets=[post(1,boi,'77'),post(2,boi),post(3,'An attempted cyber attack caused Bank of India to suspend fund transfers.'),post(4,'CSB Bank confirmed unauthorized transactions'),{...post(5,boi),referenced_tweets:[{type:'replied_to'}]}]
connected(d,filters,now-40000)
let requests=0
globalThis.fetch=async url=>{
 const u=new URL(url)
 assert.equal(u.pathname,'/2/tweets/search/recent')
 assert.ok(u.searchParams.get('query').includes(exclude))
 assert.equal(db.prepare('select n from x_meter').get().n,10+5*requests)
 if(requests)assert.equal(u.searchParams.get('next_token'),'abc')
 requests++
 return Response.json({data:requests===1?packets:[packets[1],post(6,'CSB Bank and Bank of India report unauthorized transactions')],meta:{result_count:requests===1?5:2,...(requests===1?{next_token:'abc'}:{})}})
}
await Promise.all([recover(d,opts,filters),recover(d,opts,filters)])
assert.deepEqual(calls,['2','3','4'])
await recover(d,opts,filters);await flush(d)
assert.deepEqual(calls,['2','3','4','6'])
assert.equal(alerts.length,3);assert.equal(summary(sql).used,7)
assert.equal(summary(sql).blocked,2)
ingest(sql,{data:post(7,'CSB Bank and Bank of India report unauthorized transactions')},now,'INCIDENT')
ingest(sql,{data:post(8,'CSB Bank has restored services after unauthorized transactions')},now,'UPDATE')
ingest(sql,{data:post(9,'State Bank of India reported unauthorized transactions')},now,'INCIDENT')
ingest(sql,{data:post(10,'Bank of India ransomware attack')},now,'INCIDENT')
await flush(d);assert.equal(alerts.length,6)
assert.equal(db.prepare("SELECT json_extract(body,'$.event.institutions') AS names FROM x_leads WHERE post='9'").get().names,'["State Bank of India"]')
heartbeat(d,now-25000);connected(d,filters,now)
assert.equal(summary(sql).windows,2)
globalThis.fetch=async()=>new Response(null,{status:429})
await recover(d,opts,filters)
assert.ok(summary(sql).retry>now)
assert.equal(summary(sql).used,7)
db.exec('UPDATE recovery SET retry=0; UPDATE x_meter SET n=967')
globalThis.fetch=async()=>{requests++;throw Error('no reads permitted')}
await recover(d,opts,filters);assert.equal(requests,2)
assert.equal(summary(sql).state,'live allowance protected')
console.log('31 live replacements, recovery, paging, duplicate suppression, own account, updates, rate limits and shared budget passed')

db.exec('UPDATE recovery SET retry=0; UPDATE x_meter SET n=7')
globalThis.fetch=async()=>{throw new DOMException('timeout','TimeoutError')}
await recover(d,opts,filters)
assert.equal(summary(sql).state,'search unavailable TimeoutError')
assert.equal(summary(sql).used,17)
assert.equal(summary(sql).windows,2)
console.log('Timeout leaves recovery cursor in place and holds the maximum possible delivery charge.')

db.exec('UPDATE recovery SET retry=0, used=110; UPDATE x_meter SET n=1300; UPDATE gaps SET initial=0')
await recover(d,{...opts,cap:6000},filters)
assert.equal(summary(sql,6000).limit,600)
assert.equal(summary(sql,6000).used,120)
db.exec('UPDATE recovery SET retry=0; UPDATE x_meter SET n=5961')
await recover(d,{...opts,cap:6000},filters)
assert.equal(summary(sql,6000).state,'live allowance protected')
assert.equal(summary(sql,6000).used,120)
db.exec('UPDATE recovery SET retry=0, used=601; UPDATE x_meter SET n=6300')
await recover(d,{...opts,cap:Infinity},filters)
assert.equal(summary(sql,Infinity).limit,null)
assert.equal(summary(sql,Infinity).used,611)
assert.equal(summary(sql,Infinity).state,'search unavailable TimeoutError')
console.log('Ongoing gap recovery remains metered and honors network backoff.')
