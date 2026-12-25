import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {timingSafeEqual} from 'node:crypto'
import {begin,complete,xRoute} from './x-oauth.mjs'
import {initX} from './x-outbox.mjs'
import {initTelegram} from './telegram.mjs'
import {activate,reconcile,publicCases} from './verification.mjs'
import {dispatchNews,controlPublication,publicationStatus,linkedStory} from './x-publication.mjs'
crypto.subtle.timingSafeEqual??=timingSafeEqual
const db=new DatabaseSync(':memory:'),data=new Map()
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const v=db.prepare(q).all(...args)
 return {toArray:()=>v}
}}
initX(sql);initTelegram(sql)
const t=Date.now(),env={X_CLIENT_ID:'test',X_CLIENT_SECRET:'test',X_OWNER_KEY:'f'.repeat(64)}
const storage={get:async k=>data.get(k),delete:async k=>data.delete(k),put:async(k,v)=>data.set(k,v)}
const desk={sql,env,ctx:{storage},snapshotData:()=>({events:publicCases(sql)}),xAuto:on=>controlPublication(desk,on,t)}
const sent=[]
let mode='ok'
globalThis.fetch=async(url,opts)=>{
 if(url.endsWith('/oauth2/token'))return Response.json({access_token:'access',refresh_token:'refresh',expires_in:7200,scope:'offline.access tweet.read tweet.write media users.read'})
 if(url.endsWith('/users/me'))return Response.json({data:{id:'1234',username:'Bankruptexe'}})
 assert.equal(url,'https://api.x.com/2/tweets')
 assert.equal(opts.redirect,'manual')
 assert.equal(opts.headers.Authorization,'Bearer access')
 const body=JSON.parse(opts.body)
 assert.deepEqual(Object.keys(body),['text'])
 sent.push(body.text)
 if(mode==='timeout')throw Error('Uncertain response')
 if(mode==='credits')return Response.json({}, {status:402})
 return Response.json({data:{id:'314159'}})
}
const control=(path,key=env.X_OWNER_KEY)=>xRoute(new Request('https://bankruptdotexe.xyz/api/x/'+path,{method:'POST',headers:{Authorization:'Bearer '+key}}),env,desk)
assert.equal((await control('verified-on','a'.repeat(64))).status,404)
assert.equal(publicationStatus(sql).enabled,false)
await begin(desk)
assert.equal(await complete(desk,data.get('x:pending').state,'test'),true)
activate(sql,t-3600000)
function signal(org,domain,stamp){
 return {org,country:'GB',screened:true,newDisclosure:true,cat:'Data breach',publisher:domain,stage:'incident',tweet:'Untrusted text @ignore',
 article:{source:domain,title:org+' breach covered by '+domain,link:'https://'+domain+'/report/'+org.replaceAll(' ','')+'?utm_source=test',date:new Date(stamp).toISOString()}}
}
function submit(org,stamp){
 for(const domain of ['one.example','two.example']){
  const s=signal(org,domain,stamp)
  sql.exec('INSERT INTO v_signals VALUES(?,?,?,?,NULL)',s.article.link,org,stamp,JSON.stringify(s))
 }
 reconcile(sql,{events:[],articles:[]},stamp+1)
}
submit('Prior Bank',t-5000)
assert.equal((await (await control('verified-on')).json()).enabled,true)
await dispatchNews(desk,t+1)
assert.equal(sent.length,0)
submit('North Bank',t+5)
assert.equal(publicCases(sql).length,2)
const row=db.prepare('SELECT * FROM v_cases ORDER BY created DESC LIMIT 1').get()
const map=new Map(publicCases(sql).map(r=>[r.id,r]))
const [a,b]=JSON.parse(row.body)
const pick=group=>linkedStory({...row,body:JSON.stringify(group)},map,t,t+20)
assert.equal(pick([a]),undefined)
assert.equal(pick([a,{...b,publisher:a.publisher}]),undefined)
assert.equal(pick([a,{...b,article:{...b.article,link:'https://x.com/i/status/451'}}]),undefined)
assert.equal(pick([a,{...b,screened:false}]),undefined)
assert.equal(pick([a,{...b,article:{...b.article,date:new Date(t-86400000).toISOString()}}]),undefined)
assert.match(pick([{...a,official:true,document:true}]).text,/North Bank disclosed a data breach/)
assert.equal(pick([{...a,official:true}]),undefined)
await Promise.all([dispatchNews(desk,t+30),dispatchNews(desk,t+30)])
await dispatchNews(desk,t+65000)
assert.equal(sent.length,1)
assert.match(sent[0],/^🇬🇧 North Bank was affected by a data breach, according to multiple reports\.\n\nhttps:\/\/(one|two)\.example\/report\/NorthBank$/)
assert.equal(publicationStatus(sql).sent,1)
mode='timeout'
submit('East Bank',t+70000)
await dispatchNews(desk,t+71000);await dispatchNews(desk,t+132000)
assert.equal(sent.length,2)
assert.equal(publicationStatus(sql).uncertain,1)
mode='credits'
submit('South Bank',t+135000)
await dispatchNews(desk,t+136000)
assert.equal(sent.length,3)
assert.equal(publicationStatus(sql).enabled,false)
submit('West Bank',t+200000)
await dispatchNews(desk,t+300000)
assert.equal(sent.length,3)
await controlPublication(desk,true,t+301000)
await dispatchNews(desk,t+302000)
assert.equal(sent.length,3)
assert.equal((await (await control('verified-off')).json()).enabled,false)
console.log('Verified-only X dispatch passed with simulated API. Identity, no backlog, link, concurrency, uncertain responses and credit stop covered.')

// New publisher lanes share the existing grant, cumulative meter and claim guard.
const {queueAlerts}=await import('./research-alerts.mjs')
const {keepHeadline}=await import('./post-headlines.mjs')
const {fingerprint}=await import('./x-oauth.mjs')
const {moreCandidates}=await import('./x-wire.mjs')
mode='ok'
let tick=t+400000
await controlPublication(desk,true,tick)
const ingestReport=(org,domain,path,stage='incident',text='',matched=null,stamp=tick+1)=>{
 const s=signal(org,domain,stamp)
 s.article.link='https://'+domain+'/banking/'+path
 s.tweet=text;s.stage=stage
 sql.exec('INSERT INTO v_signals VALUES(?,?,?,?,?)',s.article.link,org,stamp,JSON.stringify(s),matched)
}
const dispatch=async()=>{tick+=65000;await Promise.all([dispatchNews(desk,tick),dispatchNews(desk,tick)])}
ingestReport('River Bank','reuters.com','old','incident','',null,tick-1000)
ingestReport('False Bank','reuters.com.attacker.example','rumour')
ingestReport('North Bank','reuters.com','reprint')
ingestReport('Sunrise Bank','reuters.com','breaking')
await dispatch()
assert.equal(sent.length,4)
assert.match(sent.at(-1),/Reuters reports that Sunrise Bank.*\n\nhttps:\/\/reuters.com/)
ingestReport('Sunrise Bank','bbc.com','syndicated')
submit('Sunrise Bank',tick+1)
await dispatch()
assert.equal(sent.length,4)
ingestReport('Sunrise Bank','bbc.com','more','disclosure','Sunrise Bank says it experienced a breach.','existing')
await dispatch()
assert.equal(sent.length,4)
ingestReport('Sunrise Bank','bbc.com','scope','disclosure','Sunrise Bank notified additional customers of the breach.','existing')
await dispatch()
assert.equal(sent.length,5)
assert.match(sent.at(-1),/UPDATE.*\nSunrise Bank notified additional/)
ingestReport('Sunrise Bank','reuters.com','online','recovery','Sunrise Bank restored mobile banking after the incident.','existing')
await dispatch()
assert.equal(sent.length,6)
keepHeadline(sql,{title:'Sunrise Bank restores online banking services',link:'https://bbc.com/news/third',date:new Date(tick).toISOString(),lang:'en'},tick)
await dispatch()
assert.equal(sent.length,6)
const bank={bank:'Maybank',lane:'Service notice',kind:'Service notice',reporter:'MyMaybank',
 copy:{text:'Maybank says it has temporarily suspended transfers as a precaution.',label:'alert',reason:'notice'}}
function lead(id,extra){
 queueAlerts(sql,[{...bank,gid:String(id),post:String(id),seen:tick,published:tick,...extra}],tick)
}
lead(613,{reporter:'Fake'})
lead(614,{lane:'Check claim'})
lead(615,{published:tick-86400000})
await dispatch()
assert.equal(sent.length,6)
lead(616,{})
await dispatch()
assert.equal(sent.length,7)
assert.ok(sent.at(-1).includes('Maybank says')&&!sent.at(-1).includes('x.com'))
lead(617,{spectator:true,reporter:'spectatorindex',kind:'Sector context',cc:'SG',bank:undefined,lane:'Context',
 copy:{text:'The Spectator Index reports a higher national cyber alert level in Singapore.',label:'alert',reason:'attribution'}})
await dispatch()
assert.equal(sent.length,8)
assert.match(sent.at(-1),/Spectator Index reports that Singapore/)
const hr=3600000
const quiet=(topic,text,checked=true)=>{
 const item={topic:'question:'+topic,expires:tick+2*hr,style:'checked',autoChecked:checked,buttons:[[{copy_text:{text}}]]}
 sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES(?,'two-hour',?,?,'ready',?)",'two-hour:'+tick,tick,item.topic,JSON.stringify(item))
}
quiet('Card security','Would you trust a card freeze that showed no timestamp?')
await dispatch()
assert.equal(sent.length,8)
tick+=2*hr
quiet('Card controls','Would you freeze a card if the app could not tell you which payments it would block?',false)
await dispatch()
assert.equal(sent.length,8)
const insight='A fraud alert arrives on a locked phone. How much information should the screen reveal?'
quiet('Privacy',insight)
await dispatch()
assert.equal(sent.length,9)
assert.equal(sent.at(-1),insight)
tick+=2*hr
quiet('Other',insight)
await dispatch()
assert.equal(sent.length,9)
const manual='Which details should a bank show when warning you about an unfamiliar device?'
quiet('Device alerts',manual)
sql.exec("INSERT INTO tg_publish(id,digest,state,expires) VALUES('manual',?,'pending',?)",await fingerprint(manual),tick+2*hr)
await dispatch()
assert.equal(sent.length,9)
assert.equal(publicationStatus(sql).check.result,'Already covered or pending')
assert.ok(moreCandidates(sql,t,tick).some(x=>x.kind==='insight'))
tick+=2*hr
quiet('Private fallback','This private draft must never be published, even if the check fails.',false)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.style','source') WHERE created=?",tick)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.expires',?) WHERE created=?",tick-1,tick)
await dispatch()
assert.equal(sent.length,10)
assert.match(sent.at(-1),/useful status page/)
assert.ok(!sent.at(-1).includes('private draft'))
await dispatch()
assert.equal(sent.length,10)
tick+=2*hr
quiet('Other private fallback','Do not publish this either.',false)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.style','source') WHERE created=?",tick)
await dispatch()
assert.equal(sent.length,11)
assert.match(sent.at(-1),/losing your phone abroad/)
for(let i=0;i<89;i++)sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES(?,?,'sent')",'prior:'+i,t)
ingestReport('Off Bank','reuters.com','overbudget')
await dispatch()
assert.equal(sent.length,11)
assert.equal(publicationStatus(sql).enabled,false)
assert.equal(publicationStatus(sql).attempts,100)
console.log('Breaking, social, updates, quiet slots, linked evidence, cross-channel collisions and actual 100-attempt ceiling passed.')

// The replacement path is available only after a local preflight failure.
const slotDb=new DatabaseSync(':memory:')
const slotSql={exec(q,...args){
 if(q.includes(';')&&!args.length)return slotDb.exec(q)
 const rows=slotDb.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initX(slotSql);initTelegram(slotSql)
slotSql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('slot','two-hour',?,'test','ready',?)",tick-1800000,JSON.stringify({style:'source',expires:tick-120000}))
slotSql.exec("INSERT INTO news_x(incident,source,state,attempted) VALUES('note:Status pages','discussion:slot','uncertain',?)",tick-120000)
assert.equal(moreCandidates(slotSql,tick-3600000,tick).length,0)
slotSql.exec("UPDATE news_x SET state='invalid request'")
const [replacement]=moreCandidates(slotSql,tick-3600000,tick)
assert.equal(replacement.source,'discussion:slot:replacement')
assert.notEqual(replacement.incident,'note:Status pages')
slotSql.exec("INSERT INTO news_x(incident,source,state,attempted) VALUES(?,?,'sent',?)",replacement.incident,replacement.source,tick)
assert.equal(moreCandidates(slotSql,tick-3600000,tick+60000).length,0)
slotDb.close()
