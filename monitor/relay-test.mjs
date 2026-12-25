import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {initRelay,flush} from './relay.mjs'
import {initLeads,ingest} from './x-leads.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initLeads(sql);initRelay(sql)
let called=0
const d={sql,env:{ALERTS:{async accept(items){called++;assert(!JSON.stringify(items).includes('untrusted'));return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}}}}}
await flush(d)
ingest(sql,{data:{id:'101',text:'HSBC ransomware untrusted'}},Date.now(),'INCIDENT')
await Promise.all([flush(d),flush(d)])
ingest(sql,{data:{id:'102',text:'HSBC ransomware untrusted'}},Date.now(),'INCIDENT')
await flush(d)
assert.equal(called,2)
assert.equal(d.relayState,'Both paired')
console.log('Private binding handshake, grouping, restricted payload and replay check passed.')
const now=Date.now()
const copy={label:'alert',reason:'notice',text:'Maybank says it has temporarily suspended transfers as a precaution.'}
const packet={data:{id:'111',text:'untrusted Maybank suspended transfers, a precaution.',created_at:new Date(now-3000).toISOString()},matching_rules:[{tag:'k2t.notice.MyMaybank'}]}
const relayed=[]
d.env.ALERTS.accept=async items=>{relayed.push(...items);return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}}
ingest(sql,packet,now,'NOTICE',copy)
await flush(d)
assert.equal(relayed.find(i=>i.post==='111').reporter,'MyMaybank')
assert.ok(!JSON.stringify(relayed).includes('untrusted'))
