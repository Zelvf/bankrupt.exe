import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {initLeads,ingest,privateGroups,purge,classify} from './x-leads.mjs'
import {settings,rules,releaseAllowsMonitoring} from './x-rules.mjs'
import {tick,monitorStatus} from './x-monitor.mjs'
import {releaseAllowsPosts} from './x-outbox.mjs'
import {preview} from './x-preview.mjs'
const now=Date.now()
const iso=t=>new Date(t).toISOString()
const env={X_STREAM_BEARER:'test',X_OWNER_KEY:'fake',X_WATCH_APPROVAL:'approved',X_WATCH_PROFILE:'pilot',X_WATCH_MAX_POSTS:'3',X_WATCH_FROM:iso(now-60000),X_WATCH_UNTIL:iso(now+60000)}
function fresh(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
 initLeads(sql)
 return {sql,env}
}
const packet=(id,text,tag='incident',root=id)=>({data:{id:String(id),text,edit_history_tweet_ids:[String(root),String(id)]},matching_rules:[{tag:'bxe.'+tag}]})
const cases=[
 packet(1,'precautionary safeguard, cyber incidents, service unavailability','notice.MyMaybank'),
 packet(2,'French bank, $235 million digital heist, third-party IT provider'),
 packet(3,'61 banks in 14 countries disclosed cyberattacks or data leaks','context'),
 packet(4,'banks on heightened alert, cash on hand','context'),
 packet(5,'cybersecurity leaders, encryption standards','watch'),
 packet(6,'AI cyberattαck. Australia banks face disruption','ai'),
 packet(7,'French bank Crédit Mutuel Arkéa, losses $235,000,000, digital heist suspected AI cyberattack'),
 packet(8,'precautionary scheduled maintenance, cyber incidents','notice.MyMaybank')
]
assert.deepEqual(cases.map(x=>classify(x)?.lane),['Service notice','Unverified lead','Context','Context','Context','Unverified lead','Possible update','Service notice'])
assert.equal(classify(cases[5]).ai,'AI mentioned · unverified')
for(const msg of ['HSBC outage scheduled maintenance','food bank data breach','AI disruption at supermarket','river bank ransomware','HSBC bank holiday'])assert.equal(classify(packet(11,msg)),null)
for(const msg of ['Arkéa cyberattaque','BBVA ciberataque','Banco do Brasil vazamento de dados','Deutsche Bank Cyberangriff','Maybank2u insiden siber','銀行 サイバー攻撃'])assert.ok(classify(packet(12,msg)),msg)
assert.equal(classify(packet(13,'HSBC bank denies data breach')).lane,'Check claim')
assert.equal(classify(packet(15,'HSBC uses AI to detect ransomware')).ai,'Possible defensive AI')
const desk=fresh()
for(const x of [...cases,...cases])ingest(desk.sql,x,now)
const groups=privateGroups(desk.sql,now)
assert.equal(groups.length,6)
assert.equal(groups.find(g=>g.bank==='Crédit Mutuel Arkéa').links.length,2)
assert.equal(groups.find(g=>g.bank==='Maybank').links.length,2)
ingest(desk.sql,packet(31,'HSBC bank ransomware <img src=x onerror=bad>'),now)
ingest(desk.sql,packet(32,'HSBC bank ransomware','incident',31),now)
ingest(desk.sql,packet(31,'HSBC bank ransomware'),now)
ingest(desk.sql,packet(33,'HSBC bank data breach'),now)
assert.equal(privateGroups(desk.sql,now).length,8)
assert.ok(privateGroups(desk.sql,now).some(g=>g.links[0].endsWith('/32')))
const html=preview({mode:'preview only',drafts:[],monitor:monitorStatus(desk)})
assert.match(html,/Private alerts/)
assert.ok(!/onerror|http-equiv|<script|<form/.test(html))
assert.match(html,/Live reads locked/)
purge(desk.sql,now+86400000*8)
assert.deepEqual(privateGroups(desk.sql,now+86400000*8),[])
assert.equal(releaseAllowsMonitoring,false)
assert.equal(releaseAllowsPosts,false)
assert.equal(settings(env),null)
let requests=0
globalThis.fetch=async()=>{requests++;throw Error('No network permitted')}
await tick(desk)
assert.equal(requests,0)
const all=rules('extended')
assert.ok(all.every(r=>r.value.length<=1024&&r.value.endsWith('-is:retweet -from:Bankruptexe')))
assert.equal(new Set(all.map(r=>r.tag)).size,all.length)
// Simulate a future enabled build in memory, with no credentials or actual network.
const built=await build({stdin:{contents:"export * from './x-monitor.mjs';export * from './x-rules.mjs'",resolveDir:process.cwd()},plugins:[{name:'test-only',setup(b){
 b.onLoad({filter:/x-rules\.mjs$/},args=>({contents:readFileSync(args.path,'utf8').replace('releaseAllowsMonitoring=false','releaseAllowsMonitoring=true')}))
}}],format:'esm',bundle:true,write:false})
const mock=await import('data:text/javascript;base64,'+Buffer.from(built.outputFiles[0].contents).toString('base64'))
for(const diff of [{X_WATCH_UNTIL:iso(now-1)},{X_WATCH_UNTIL:iso(now+86400000)},{X_WATCH_FROM:iso(now+30000)},{X_WATCH_APPROVAL:''},{X_STREAM_BEARER:''},{X_WATCH_PROFILE:'bad'},{X_WATCH_MAX_POSTS:'0'},{X_WATCH_MAX_POSTS:'201'}])assert.equal(mock.settings({...env,...diff},now),null)
assert.equal(mock.settings({...env,X_WATCH_MAX_POSTS:'200',X_WATCH_UNTIL:iso(now-60000+86400000)},now).cap,200)
let active=[],streams=0,writes=0,rate=false
globalThis.fetch=async(url,opts)=>{
 requests++
 assert.equal(opts.headers.Authorization,'Bearer test')
 assert.equal(opts.redirect,'manual')
 if(url==='https://api.x.com/2/tweets/search/stream/rules'){
  if(opts.method==='POST'){writes++;active=JSON.parse(opts.body).add}
  return Response.json({data:active,meta:{result_count:active.length}})
 }
 assert.ok(url.startsWith('https://api.x.com/2/tweets/search/stream?'))
 assert.ok(!opts.method)
 streams++
 if(rate)return new Response(null,{status:429})
 const bytes=new TextEncoder().encode('\r\n'+[cases[0],cases[0],cases[6],cases[2]].map(x=>JSON.stringify(x)+'\r\n').join(''))
 const split=bytes.indexOf(195)+1
 return new Response(new ReadableStream({start(c){c.enqueue(bytes.slice(0,split));c.enqueue(bytes.slice(split));c.close()}}))
}
const sim=fresh()
await Promise.all([mock.tick(sim),mock.tick(sim)])
await mock.tick(sim)
assert.equal(streams,1)
assert.equal(writes,1)
assert.equal(mock.monitorStatus(sim).received,3)
assert.equal(mock.monitorStatus(sim).groups.length,2)
assert.equal(mock.monitorStatus(sim).state,'Read limit reached')
assert.equal(mock.monitorStatus({...sim,streamJob:null}).active,false)
rate=true
const limited=fresh()
await mock.tick(limited)
await mock.tick(limited)
assert.equal(streams,2)
assert.ok(limited.nextStream>=now+900000)
active.push({tag:'other',value:'bitcoin'})
const unexpected=fresh()
await mock.tick(unexpected)
assert.equal(streams,2)
assert.equal(writes,1)
assert.ok(unexpected.streamState.startsWith('Paused'))
console.log('Private X monitor passed · simulated stream, lock, grouping, edit handling, read stops, rule mismatch and backoff. No external calls.')
