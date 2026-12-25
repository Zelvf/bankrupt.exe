import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initLeads,ingest,privateGroups,purge,classify} from './x-leads.mjs'
import {settings,rules,credentialReady} from './x-rules.mjs'
import {tick,monitorStatus} from './x-monitor.mjs'

import {preview} from './x-preview.mjs'
const now=Date.now()
const iso=t=>new Date(t).toISOString()
const env={X_STREAM_BEARER:'test'.repeat(16),X_OWNER_KEY:'fake',X_WATCH_APPROVAL:'approved',X_WATCH_PROFILE:'pilot',X_WATCH_MAX_POSTS:'3',X_WATCH_FROM:iso(now-60000),X_WATCH_UNTIL:iso(now+60000)}
function fresh(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
 initLeads(sql)
 return {sql,env:{...env}}
}
const packet=(id,text,tag='incident',root=id)=>({data:{id:String(id),text,edit_history_tweet_ids:[String(root),String(id)]},matching_rules:[{tag:'k2t.'+tag}]})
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
for(const type of ['replied_to','retweeted','quoted']){
 const p=packet(90,'HSBC bank cyberattack')
 p.data.referenced_tweets=[{type,id:'89'}]
 assert.equal(!!classify(p),type==='quoted')
}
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
assert.ok(monitorStatus(desk).locked)
assert.ok(credentialReady(env))

assert.equal(settings(env),null)
let requests=0
globalThis.fetch=async()=>{requests++;throw Error('No network permitted')}
await tick(desk)
assert.equal(requests,0)
const all=rules('extended')
assert.ok(all.every(r=>r.value.length<=1024&&r.value.endsWith('-is:retweet -is:reply')))
assert.equal(new Set(all.map(r=>r.tag)).size,all.length)
// The deployed logic is exercised directly. Only the provider is mocked.
const permit={app:'33775359',decision:'verified-filtered-stream-pilot',profile:'pilot',cap:200,issued:now-1000}
function allowed(diff={}){
 const d=fresh()
 d.env.X_PILOT_APPROVAL=JSON.stringify({...permit,...diff})
 return d
}
for(const diff of [{app:'33774859'},{app:'wrong'},{cap:201},{decision:'pending'},{issued:now+300000},{issued:now-900001},{profile:'extended'}]){
 const d=allowed(diff)
 await tick(d)
 assert.equal(monitorStatus(d).claimed,false)
}
const absent=allowed()
delete absent.env.X_STREAM_BEARER
await tick(absent)
assert.equal(monitorStatus(absent).claimed,false)
assert.equal(requests,0)
let active=[],streams=0,writes=0,rate=false
globalThis.fetch=async(url,opts)=>{
 requests++
 assert.equal(opts.headers.Authorization,'Bearer '+env.X_STREAM_BEARER)
 assert.equal(opts.redirect,'manual')
 if(url==='https://api.x.com/2/tweets/search/stream/rules'){
  if(opts.method==='POST'){writes++;active=JSON.parse(opts.body).add}
  return Response.json({data:active,meta:{result_count:active.length}})
 }
 assert.ok(url.startsWith('https://api.x.com/2/tweets/search/stream?'))
 assert.ok(!opts.method)
 streams++
 if(rate)return new Response(null,{status:429})
 const bytes=new TextEncoder().encode('\r\n'+[...Array(199).fill(cases[0]),cases[6],cases[2]].map(x=>JSON.stringify(x)+'\r\n').join(''))
 const split=bytes.indexOf(195)+1
 return new Response(new ReadableStream({start(c){c.enqueue(bytes.slice(0,split));c.enqueue(bytes.slice(split));c.close()}}))
}
const sim=allowed()
await Promise.all([tick(sim),tick(sim)])
await tick(sim)
assert.equal(streams,1)
assert.equal(writes,1)
assert.equal(monitorStatus(sim).received,200)
assert.equal(monitorStatus(sim).groups.length,2)
assert.equal(monitorStatus(sim).state,'Read limit reached')
assert.equal(monitorStatus({...sim,streamJob:null}).active,false)
const started=monitorStatus(sim).from
assert.equal(monitorStatus(sim).until-started,86400000)
assert.ok(monitorStatus(sim).locked)
sim.env.X_PILOT_APPROVAL=JSON.stringify({...permit,issued:now})
await tick({env:sim.env,sql:sim.sql})
assert.equal(streams,1)
assert.equal(monitorStatus(sim).from,started)
const expired=allowed()
expired.sql.exec('INSERT INTO x_once VALUES(1,?,?)',now-1000,now-86400000)
await tick(expired)
assert.equal(monitorStatus(expired).state,'Trial ended')
assert.equal(streams,1)
const raised=allowed()
raised.env.KRATOS_LIMIT='33775359:USD5:1000'
assert.equal(monitorStatus(raised).cap,1000)
raised.sql.exec('INSERT INTO x_once VALUES(1,?,?)',now-1000,now-500)
raised.sql.exec('INSERT INTO x_meter VALUES(?,?)',now-500,998)
await tick(raised)
assert.equal(monitorStatus(raised).received,1000)
assert.equal(monitorStatus(raised).until,now-500+86400000)
await tick(raised)
assert.equal(streams,2)
assert.ok(monitorStatus(raised).locked)
// Resume the same database well past expiry. A new grant, a different
// claim, missing credentials or a stale unclaimed grant may not start reads.
const from=now-400*86400000
const live=allowed({issued:from-3000})
live.env.KRATOS_LIMIT='33775359:USD5:1000'
live.env.KRATOS_CONTINUOUS_FROM=String(from)
await tick(live)
assert.equal(monitorStatus(live).claimed,false)
live.sql.exec('INSERT INTO x_once VALUES(1,?,?)',from-3000,from)
live.sql.exec('INSERT INTO x_meter VALUES(?,?)',from,47)
const stopped={sql:live.sql,env:{...live.env,KRATOS_CONTINUOUS_FROM:String(from-1)}}
assert.equal(monitorStatus(stopped).locked,true)
await tick(stopped)
await tick({sql:live.sql,env:{...live.env,X_STREAM_BEARER:''}})
assert.equal(streams,2)
const long=monitorStatus(live,now+365*86400000)
assert.ok(long.continuous&&!long.locked)
assert.equal(long.until,null)
assert.match(preview({mode:'Read only',monitor:long}),/No time limit/)
await tick(live)
assert.equal(monitorStatus(live).received,248)
assert.equal(streams,3)
purge(live.sql,now+500*86400000)
assert.equal(monitorStatus(live).received,248)
for(let i=0;i<6;i++)await tick({env:live.env,sql:live.sql})
assert.equal(streams,7)
assert.equal(monitorStatus(live).received,1000)
assert.equal(monitorStatus(live).state,'Read limit reached')
purge(live.sql,now+750*86400000)
assert.equal(monitorStatus(live).received,1000)
console.log('Continuous monitor: old claim, credential removal, restart, no deadline, durable meter and hard stop passed.')
live.env.KRATOS_EXTENSION='33775359:USD25:5000:'+(from+1)
assert.equal(monitorStatus(live).cap,1000)
live.env.KRATOS_EXTENSION='33775359:USD25:5000:'+from
assert.equal(monitorStatus(live).cap,6000)
assert.equal(monitorStatus(live).received,1000)
await tick({env:live.env,sql:live.sql})
assert.equal(monitorStatus(live).received,1201)
live.sql.exec('UPDATE x_meter SET n=5998 WHERE start=?',from)
await tick({env:live.env,sql:live.sql})
await tick({env:{...live.env},sql:live.sql})
assert.equal(monitorStatus(live).received,6000)
assert.equal(monitorStatus(live).from,from)
assert.equal(monitorStatus(live).locked,true)
assert.equal(streams,9)
console.log('Scoped extension preserves usage and stops at 6000 across restarts.')
live.env.KRATOS_ONGOING='33775359:ongoing:'+(from-1)
assert.equal(monitorStatus(live).locked,true)
live.env.KRATOS_ONGOING='33775359:ongoing:'+from
await tick({env:live.env,sql:live.sql})
const ongoing=monitorStatus(live)
assert.equal(ongoing.received,6201)
assert.equal(ongoing.locked,false)
assert.equal(ongoing.unlimited,true)
assert.equal(ongoing.cap,null)
assert.match(preview({mode:'Read only',monitor:ongoing}),/No app read limit/)
assert.equal(monitorStatus({...live,env:{...live.env,X_STREAM_BEARER:''}}).locked,true)
delete live.env.KRATOS_ONGOING
assert.equal(monitorStatus(live).locked,true)
console.log('Ongoing monitoring passes 6000, preserves the meter and still requires the original authorization.')
streams=1
rate=true
const limited=allowed()
await tick(limited)
await tick(limited)
assert.equal(streams,2)
assert.ok(limited.nextStream>=now+900000)
active.push({tag:'other',value:'bitcoin'})
const unexpected=allowed()
await tick(unexpected)
assert.equal(streams,2)
assert.equal(writes,1)
assert.ok(unexpected.streamState.startsWith('Paused'))
console.log('Private X monitor passed · simulated stream, lock, grouping, edit handling, read stops, rule mismatch and backoff. No external calls.')
