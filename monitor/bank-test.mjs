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
assert.equal(after.length,34)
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
assert.equal(desk.verifiedFilters,34)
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
console.log('23 -> 34 append-only upgrade, mocked AI review, multi-rule, cross-source, quote and transfer grouping tests passed.')
{
 const rule=after.find(r=>r.tag==='k2t.darkweb')
 assert.equal(rule.tag,'k2t.darkweb')
 assert.match(rule.value,/^from:DarkWebInformer .*banking.*-from:Bankruptexe -is:retweet -is:reply$/)
 const packet={data:{id:'2136131102569836571',text:'An alleged data breach at China Merchants Bank involves 230 million records.',created_at:new Date().toISOString()},matching_rules:[rule]}
 assert.equal(classify(packet).bank,'China Merchants Bank')
 assert.equal(classify(packet).kind,'Data exposure')
 assert.equal(classify({...packet,data:{...packet.data,in_reply_to_user_id:'123'}}),null)
 verdict='INCIDENT'
 const now=Date.now()
 const code=await screen(desk,packet,now)
 assert.equal(code,'INCIDENT')
 ingest(sql,packet,now,code,{text:'China Merchants Bank records were reportedly offered for sale.',label:'alert',reason:'attribution'})
 await flush(desk)
 const out=sent.find(s=>s.post===packet.data.id)
 assert.equal(out.byline,'DarkWebInformer')
 assert.equal(out.disclosure,undefined)
 assert.ok(!JSON.stringify(out).includes('230 million'))
 console.log('Bank-specific DarkWebInformer report screened with attribution and no official disclosure.')
}
{
 const exact=after.at(-1),mixed=after.find(r=>r.tag==='k2t.bankwire')
 assert.equal(exact.tag,'k2t.by.BSCNews')
 assert.match(exact.value,/^from:BSCNews \(.+\) -from:Bankruptexe -is:retweet -is:reply$/)
 assert.match(exact.value,/cyberattacks/)
 assert.match(exact.value,/transfer OR transfers/)
 assert.match(exact.value,/limit OR limits/)
 assert.match(exact.value,/exploit OR exploited/)
 assert.doesNotMatch(exact.value,/price|bitcoin|market cap|giveaway/i)
 assert.match(mixed.value,/from:BSCNews OR from:AimInvestments/)
 const {exactByline,verifiedSource}=await import('../source-identity.mjs')
 assert.equal(verifiedSource('bscnews'),'BSCNews')
 assert.equal(verifiedSource('BSCNewsUpdate'),undefined)
 assert.equal(exactByline([mixed.tag]),undefined)
 assert.equal(exactByline([mixed.tag,exact.tag]),'BSCNews')
 assert.equal(exactByline([exact.tag,'k2t.by.NBCNews']),undefined)
 const now=Date.now()
 const data={id:'2136680907277009266',text:'🇲🇾 ALERT: Malaysian bank CIMB has cut its default online transfer limit by 80% as cyberattacks spread.',created_at:new Date(now-5000).toISOString()}
 const packet={data,matching_rules:[mixed,exact]}
 verdict='NOTICE'
 const code=await screen(desk,packet,now)
 assert.equal(code,'NOTICE')
 ingest(sql,packet,now,code,{text:'CIMB reportedly cut the default online transfer limit by 80%.',label:'alert',reason:'attribution'})
 await flush(desk)
 const lead=sent.find(r=>r.post===data.id)
 assert.equal(lead.byline,'BSCNews')
 assert.equal(lead.disclosure,undefined)
 assert.equal(lead.reporter,undefined)
 console.log('Exact BSCNews byline preserved alongside the shared rule, with no bank disclosure inferred.')
}
