import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {rules} from './x-rules.mjs'
const oldRules=()=>rules('pilot').slice(0,23)
import {provision} from './x-monitor.mjs'
import {screen,initScreen,worthy} from './screen.mjs'
import {ingest,initLeads,classify} from './x-leads.mjs'
import {flush,initRelay} from './relay.mjs'
const after=rules('pilot')
let active=oldRules('pilot')
assert.equal(active.length,23)
assert.deepEqual(after.slice(0,23),active)
assert.equal(after.length,31)
assert.ok(after.every(r=>r.value.length<=1024&&r.value.endsWith(' -is:retweet -is:reply')))
assert.equal(new Set(after.map(r=>r.tag)).size,after.length)
const networks=after.find(r=>r.tag==='k2t.networks')
assert.match(networks.value,/from:MarioNawfal.*interbank payment.*cyberattack/)
const greek=classify({data:{text:"Greece's DIAS interbank payment network reported a cyberattack and stolen IBANs."},matching_rules:[networks]})
assert.equal(greek.sector,'Payment processor')
assert.equal(greek.bank,'')
assert.equal(greek.firm,'dias')
let adds=0
globalThis.fetch=async(url,opts)=>{
 assert.ok(url.endsWith('/rules'))
 if(opts.method){
  assert.deepEqual(JSON.parse(opts.body),{add:after.slice(23)})
  active.push(...JSON.parse(opts.body).add);adds++
 }
 return Response.json({data:active,meta:{result_count:active.length}})
}
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initScreen(sql);initLeads(sql);initRelay(sql)
let verdict='INCIDENT',calls=0,sent=[]
const desk={sql,env:{X_STREAM_BEARER:'fake',AI:{run:async(_,req)=>{
 calls++
 assert.equal(JSON.parse(req.messages[1].content).source,'News account')
 return {response:verdict}
}},ALERTS:{async accept(items){
 sent.push(...items)
 return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}
}}}}
await provision(desk,'pilot');await provision(desk,'pilot')
assert.equal(adds,1)
assert.equal(desk.verifiedFilters,31)
async function test(id,text,ref){
 const packet={data:{id:String(id),text,referenced_tweets:ref?[{type:ref}]:[]},matching_rules:after.slice(23,26)}
 const code=await screen(desk,packet,Date.now())
 if(code)ingest(sql,packet,Date.now(),code)
 if(worthy(code))await flush(desk)
}
const text='Attempted cyberattack reported. Bank of India suspended online money transfers.'
await test(1,text)
await test(1,text)
await test(2,text,'replied_to')
await test(3,text,'retweeted')
assert.equal(calls,1)
assert.equal(sent.length,1)
assert.equal(sent[0].bank,'Bank of India')
await test(4,'Bank of India suspended fund transfers after a cyberattack.')
assert.equal(sent.length,1)
await test(5,'Cyberattacks reported at Bank of India and CSB Bank. The report mentions suspected unauthorised transactions and suspended fund transfers.','quoted')
assert.equal(sent.length,2)
await test(6,'CSB Bank investigating suspected unauthorised transactions')
assert.equal(sent.at(-1).bank,'CSB Bank')
assert.equal(sent.length,3)
verdict='UPDATE'
await test(7,text)
assert.equal(sent.length,4)
verdict='UNCLEAR'
await test(8,'Bank temporarily suspended transfers for maintenance.')
assert.equal(sent.length,4)
console.log('23 -> 31 append-only upgrade, mocked AI review, multi-rule, cross-source, quote and transfer grouping tests passed.')
