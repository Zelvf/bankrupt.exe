import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {provision} from './x-monitor.mjs'
import {rules} from './x-rules.mjs'
import {classify,ingest,initLeads} from './x-leads.mjs'
import {worthy,screen,initScreen} from './screen.mjs'
import {candidate,compose} from './editor.mjs'
import {flush,initRelay} from './relay.mjs'
import {queueAlerts,initAlerts} from '../research-alerts.mjs'
import {xSignal} from '../verification.mjs'
const expected=rules('pilot')
let active=expected.slice(0,18),writes=0
globalThis.fetch=async(url,opts)=>{
 assert.ok(url.endsWith('/rules'))
 if(opts.method){
  const body=JSON.parse(opts.body)
  assert.ok(!body.delete)
  assert.deepEqual(body.add,expected.slice(18))
  active=active.concat(body.add);writes++
 }
 return Response.json({data:active,meta:{result_count:active.length}})
}
const d={env:{X_STREAM_BEARER:'fake'}}
await provision(d,'pilot');await provision(d,'pilot')
assert.equal(writes,1)
assert.ok(expected.every(r=>r.value.length<=1024&&r.value.endsWith(' -is:retweet -is:reply')))
assert.equal(d.verifiedFilters,expected.length)
const now=Date.now(),db=new DatabaseSync(':memory:')
const sql={exec(q,...v){
 if(q.includes(';'))return db.exec(q)
 const a=db.prepare(q).all(...v)
 return {toArray:()=>a}
}}
initLeads(sql);initRelay(sql);initScreen(sql);initAlerts(sql)
let verdict='FINANCE',reviewed=0,submissions=[],firm='Praemium'
const desk={sql,env:{AI:{run:async(_,req)=>{
 if(req.max_tokens===512){
  reviewed++
  assert.match(req.messages[0].content,/FINANCE_UPDATE/)
  return {response:verdict}
 }
 return {response:JSON.stringify({label:'alert',reason:'summary',company:firm,text:firm+' reportedly experienced a cyber incident involving its investment services.'})}
}},ALERTS:{async accept(items){
 for(const item of items){
  assert.equal(item.bank,'')
  assert.ok(!item.disclosure)
  assert.equal(xSignal(sql,item),false)
  assert.ok(!JSON.stringify(item).includes('PRIVATE'))
  submissions.push(item)
 }
 return {ack:queueAlerts(sql,items,now),privateReady:true,groupReady:true}
}}}}
async function input(id,ref,code='FINANCE'){
 const p={data:{id:String(id),created_at:new Date(now).toISOString(),text:'Australian wealth management firm '+firm+' hit by cyberattack. PRIVATE',referenced_tweets:ref?[{type:ref}]:[]},matching_rules:[{tag:'k2t.press'},{tag:'k2t.firms'}]}
 verdict=code
 const result=await screen(desk,p,now)
 if(!result)return
 const copy=worthy(result)?(await compose(desk.env.AI,p,result,now)).draft:null
 ingest(sql,p,now,result,copy)
 await flush(desk)
}
assert.equal(classify({data:{text:'Australian wealth management firm Praemium hit by cyberattack'}}).sector,'Wealth management')
await input(100,'quoted')
await input(100)
await input(101,'replied_to')
await input(102,'retweeted')
firm='Powerwrap'
await input(103)
assert.equal(reviewed,2)
assert.equal(submissions.length,1)
assert.equal(submissions[0].sector,'Wealth management')
assert.equal(submissions[0].copy.reason,'attribution')
assert.match(submissions[0].copy.text,/Praemium/)
await input(104,null,'FINANCE_UPDATE')
assert.equal(submissions.length,2)
assert.equal(submissions[1].copy.label,'update')
await input(105,null,'UNCLEAR')
await input(106,null,'OTHER')
await input(107,null,'UNAVAILABLE')
assert.equal(submissions.length,2)
assert.equal(sql.exec('SELECT count(*) n FROM research_alerts').toArray()[0].n,2)
assert.equal(candidate(JSON.stringify({label:'alert',reason:'evidence',text:'Unrelated reportedly experienced a breach.',company:'Unrelated'}),'A fintech experienced an incident','FINANCE','',now,now),undefined)
console.log('18 -> current additive rules, mocked AI finance screening & drafting, alias dedup, updates, reply exclusion and private-only relay passed.')
