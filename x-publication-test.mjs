import {compose} from './film/score.mjs'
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
const sent=[],media=[]
let uploaded=0
let withImage=false
let author='WatcherGuru'
import {updatesForNews} from './live-news.mjs'
import {authorFor} from './early-x.mjs'
import {renderImage} from './art/render.mjs'
import {readFileSync} from 'node:fs'
const wasm=await WebAssembly.compile(readFileSync('node_modules/@resvg/resvg-wasm/index_bg.wasm'))
let mode='ok'
globalThis.fetch=async(url,opts)=>{
 if(url.startsWith('https://publish.x.com/oembed?')){
  const id=new URL(url).searchParams.get('url').split('/').pop()
  return Response.json({url:'https://x.com/'+author+'/status/'+id,author_url:'https://x.com/'+(id==='906'?'Other':author),html:'untrusted'})
 }
 if(url.endsWith('/media/upload')){
  uploaded++
  const picture=opts.body.get('media')
  assert.equal(picture.type,'image/png')
  assert.ok(picture.size>10000)
  assert.equal(opts.body.get('media_category'),'tweet_image')
  if(uploaded===2)return new Response(null,{status:503})
  return Response.json({data:{id:'981'}})
 }
 if(url.endsWith('/oauth2/token'))return Response.json({access_token:'access',refresh_token:'refresh',expires_in:7200,scope:'offline.access tweet.read tweet.write media users.read'})
 if(url.endsWith('/users/me'))return Response.json({data:{id:'1234',username:'Bankruptexe'}})
 assert.equal(url,'https://api.x.com/2/tweets')
 assert.equal(opts.redirect,'manual')
 assert.equal(opts.headers.Authorization,'Bearer access')
 const body=JSON.parse(opts.body)
 if(body.media)media.push(body.media)
 assert.deepEqual(Object.keys(body),body.media?['text','media']:['text'])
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
// Run the deployed policy against the same simulated owner and X transport.
{
 db.exec('SAVEPOINT curated')
 storage.transactionSync=fn=>{db.exec('SAVEPOINT batch');try{const group=fn();db.exec('RELEASE batch');return group}catch(e){db.exec('ROLLBACK TO batch; RELEASE batch');throw e}}
 env.X_EDITORIAL='selective'
 env.AI={run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(()=>85))})}
 const slot=Math.ceil((t+30)/1800000)*1800000
 await dispatchNews(desk,t+8)
 assert.equal(sent.length,0)
 await dispatchNews(desk,slot,async d=>{
  assert.deepEqual(d.codes,['GB'])
  const png=await renderImage(wasm,d)
  assert.equal(Buffer.from(png).readUInt32BE(20),800)
  return png
 })
 assert.match(sent[0],/^🚨 BREAKING: BANK DATA BREACH\n\n🇬🇧 United Kingdom · North Bank/)
 assert.equal(media.length,1)
 submit('New Bank',slot+70000)
 submit('River Bank',slot+240000)
 submit('Spring Bank',slot+1500000)
 await dispatchNews(desk,slot+1799999)
 assert.equal(sent.length,1)
 let card
 await dispatchNews(desk,slot+1800000,d=>{card=d;return renderImage(wasm,d)})
 assert.equal(sent.length,2)
 assert.match(sent[1],/^🚨 BREAKING: DATA BREACHES REPORTED\n\n🇬🇧 United Kingdom/u);assert.doesNotMatch(sent[1],/Banking roundup|UTC|Untrusted text/)
 for(const name of ['New Bank','River Bank','Spring Bank'])assert(sent[1].includes(name))
 assert.equal(sent[1].split('https://').length,4)
 assert.doesNotMatch(JSON.stringify(card),/30[ -]?min|roundup/i)
 assert.equal(card.stories.length,3)
 for(const name of ['New Bank','River Bank','Spring Bank'])assert(card.stories.some(s=>s.bank===name&&/data breach/i.test(s.summary)))
 assert.deepEqual(card.codes,['GB'])
 assert.equal(publicationStatus(sql).sent,2)
 assert.equal(db.prepare('SELECT count(*) n FROM x_members').get().n,2)
 assert.equal(db.prepare("SELECT count(*) n FROM news_x WHERE state='sent'").get().n,4)
 // A smaller incident in the open window must wait. The closed one is empty.
 submit('Orchid Bank',slot+3600000+9000)
 env.AI={run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(()=>60))})}
 const uploadsBefore=uploaded
 let promptRenders=0
 await dispatchNews(desk,slot+3610000,()=>{promptRenders++})
 assert.equal(sent.length,3)
 assert.equal(sent[2],'If AI can imitate your voice, should banks still accept voice checks for account recovery?')
 assert.equal(promptRenders,0)
 assert.equal(uploaded,uploadsBefore)
 assert.equal(db.prepare("SELECT count(*) n FROM daily_copy WHERE incident LIKE 'history:%'").get().n,0)
 await dispatchNews(desk,slot+3620000)
 assert.equal(sent.length,3)
 await dispatchNews(desk,slot+5410000)
 assert.equal(sent.length,4)
 assert.match(sent[3],/^🚨 BREAKING: BANK DATA BREACH/)
 assert.match(sent[3],/https:\/\/(one|two).example/)
 assert.equal(db.prepare("SELECT count(*) n FROM daily_copy WHERE json_extract(body,'$.score')=60").get().n,1)
 // A primary report must not pull a lower tier report into its roundup.
 submit('Linden Bank',slot+5500000)
 submit('Cypress Bank',slot+5600000)
 env.AI={run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(r=>r[2].includes('Linden')?85:69))})}
 await dispatchNews(desk,slot+7210000)
 assert.match(sent[4],/Linden Bank/)
 assert.doesNotMatch(sent[4],/Cypress/i)
 submit('Amber Bank',slot+7370000)
 submit('Cherry Bank',slot+7380000)
 submit('Apple Bank',slot+7390000)
 env.AI={run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(r=>r[2].includes('Amber')?32:r[2].includes('Cherry')?29:0))})}
 await dispatchNews(desk,slot+9010000)
 assert.match(sent[5],/^🚨 BREAKING: BANK DATA BREACH/)
 assert.doesNotMatch(sent[5],/Cherry|Apple/i)
 submit('Tulip Bank',slot+9210000)
 submit('Mango Bank',slot+9310000)
 env.AI={run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(r=>r[2].includes('Tulip')?1:0))})}
 await dispatchNews(desk,slot+10810000)
 assert.match(sent[6],/^🚨 BREAKING: BANK DATA BREACH/)
 assert.doesNotMatch(sent[6],/Mango/i)
 assert.deepEqual(publicationStatus(sql,env).policy.quietThresholds,[70,60,50,40,30,20,10,1])
 assert.equal(publicationStatus(sql,env).discussions.last,null)
 assert.equal(db.prepare("SELECT count(*) n FROM daily_copy WHERE incident LIKE 'insight:%'").get().n,0)
 // A reviewed Kratos event and an unrelated web story can share one post.
 const {queueAlerts}=await import('./research-alerts.mjs')
 const {receiveMentions}=await import('./kratos-rank.mjs')
 const {enablePublishedLinks}=await import('./published-links.mjs')
 const issued=slot+11000000
 enablePublishedLinks(sql,issued-1)
 const make=(id,name,edited=true,lane='Bank lead')=>({gid:id,post:id,seen:issued,published:issued,byline:'NBCNews',edited,lane,
  kind:'Data exposure',copy:{text:name+' reportedly disclosed a customer data breach.',label:'alert',reason:'attribution'}})
 queueAlerts(sql,[make('301','Ocean Bank'),make('302','Pine Bank'),make('303','Blocked Bank',false),make('304','Dubious Bank',true,'Check claim')],issued)
 receiveMentions(sql,['302','351','352'].map(root=>({root,post:root,gid:'302',published:issued})),issued)
 submit('Coral Bank',issued+5)
 env.AI={run:async(_,req)=>{
  const rows=JSON.parse(req.messages[1].content)
  if(!Array.isArray(rows))return {}
  assert(!rows.some(r=>r[0]==='social'))
  return {response:JSON.stringify(rows.map(()=>70))}
 }}
 await dispatchNews(desk,slot+12610000)
 assert.equal(sent.length,8)
 assert.match(sent[7],/^🚨 BREAKING:/)
 assert.match(sent[7],/Pine Bank[\s\S]*Coral Bank[\s\S]*Ocean Bank/)
 assert.match(sent[7],/https:\/\/(one|two).example/)
 assert.doesNotMatch(sent[7],/x\.com|Blocked Bank|Dubious Bank/)
 assert.equal(db.prepare("SELECT count(*) n FROM news_x WHERE incident IN ('social:301','social:302') AND state='sent'").get().n,2)
 console.log('Quiet windows passed. Stepped fallback, minor, primary, spacing, and separate discussion fallback.')
 db.exec('ROLLBACK TO curated; RELEASE curated')
 delete storage.transactionSync
 delete env.X_EDITORIAL
 delete env.AI
 sent.length=media.length=uploaded=0
}
await Promise.all([dispatchNews(desk,t+30),dispatchNews(desk,t+30)])
await dispatchNews(desk,t+65000)
assert.equal(sent.length,1)
assert.match(sent[0],/^🇬🇧 United Kingdom · North Bank was affected by a data breach, according to multiple reports\.\n\nhttps:\/\/(one|two)\.example\/report\/NorthBank$/)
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
const dispatch=async()=>{tick+=65000;await Promise.all([dispatchNews(desk,tick,withImage?d=>{assert.equal(d.meta,'');return renderImage(wasm,d)}:null),dispatchNews(desk,tick)])}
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
function lead(id,extra,delivered=true){
 queueAlerts(sql,[{...bank,gid:String(id),post:String(id),seen:tick,published:tick,edited:true,byline:'MyMaybank',...extra}],tick)
 if(delivered)for(const prefix of ['','group:'])sql.exec("INSERT INTO tg_delivery VALUES(?,?,'delivered',0,1)",prefix+'research:'+id,tick)
}
lead(613,{reporter:'Fake',edited:false})
lead(612,{},false)
assert.equal(await authorFor('906'),undefined)
author='Bankruptexe'
assert.equal(await authorFor('907'),undefined)
author='WatcherGuru'
lead(614,{lane:'Check claim'})
lead(615,{published:tick-86400000})
await dispatch()
assert.equal(sent.length,6)
withImage=true
lead(616,{})
await dispatch()
assert.equal(sent.length,7)
assert.ok(sent.at(-1).includes('Maybank says')&&!sent.at(-1).includes('x.com'))
assert.deepEqual(media,[{media_ids:['981']}])
assert.equal(sent.at(-1),'🚨 EARLY REPORT 🇲🇾 Malaysia\n\nMaybank says it has temporarily suspended transfers as a precaution.')
lead(617,{byline:'spectatorindex',spectator:true,reporter:'spectatorindex',kind:'Sector context',cc:'SG',bank:undefined,lane:'Context',
 copy:{text:'The Spectator Index reports a higher national cyber alert level in Singapore.',label:'alert',reason:'attribution'}})
await dispatch()
assert.equal(sent.length,8)
assert.ok(sent.at(-1).includes('🇸🇬'))
assert.match(sent.at(-1),/Spectator Index reports a higher national cyber alert level in Singapore/)
assert.doesNotMatch(sent.at(-1),/spectatorindex|on X/i)
assert.equal(uploaded,2)
assert.equal(media.length,1)
lead(618,{byline:undefined,reporter:undefined,bank:undefined,lane:'Unverified lead',kind:'Data exposure',
 copy:{text:'Customer details at Example Bank were reportedly exposed.',label:'alert',reason:'attribution'}})
lead(619,{byline:'NBCNews',reporter:undefined,bank:undefined,lane:'Unverified lead',kind:'Data exposure',
 copy:{text:'Example Bank reportedly had customer data exposed.',label:'alert',reason:'attribution'}})
await dispatch()
await dispatch()
assert.equal(sent.length,9)
assert.match(sent.at(-1),/^🚨 EARLY REPORT\n\n[^\n]+$/)
assert.equal(sent.at(-1).split('From ').length,1)
assert.doesNotMatch(sent.at(-1),/@|https|quote|unconfirmed/i)
const feed=updatesForNews(sql,tick)
for(const name of ['WatcherGuru','NBCNews']){
 const row=feed.find(x=>x.verifiedSource===name)
 assert.equal(row.unconfirmed,true)
 assert.ok(row.link.startsWith('https://x.com/'+name+'/status/'))
 assert.ok(!JSON.stringify(row).includes('reportedly'))
}
assert.equal(media.length,2)
assert.equal(uploaded,3)
console.log('Attribution, dual delivery, no quote, image, fallback and same-bank deduplication passed.')
const hr=3600000
const quiet=(topic,text,checked=true)=>{
 const item={topic:'question:'+topic,expires:tick+2*hr,style:'checked',autoChecked:checked,buttons:[[{copy_text:{text}}]]}
 sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES(?,'two-hour',?,?,'ready',?)",'two-hour:'+tick,tick,item.topic,JSON.stringify(item))
}
quiet('Card security','Would you trust a card freeze that showed no timestamp?')
await dispatch()
assert.equal(sent.length,9)
tick+=2*hr
quiet('Card controls','Would you freeze a card if the app could not tell you which payments it would block?',false)
await dispatch()
assert.equal(sent.length,9)
const insight='A fraud alert arrives on a locked phone. How much information should the screen reveal?'
quiet('Privacy',insight)
await dispatch()
assert.equal(sent.length,10)
assert.equal(sent.at(-1),insight)
tick+=2*hr
quiet('Other',insight)
await dispatch()
assert.equal(sent.length,10)
const manual='Which details should a bank show when warning you about an unfamiliar device?'
quiet('Device alerts',manual)
sql.exec("INSERT INTO tg_publish(id,digest,state,expires) VALUES('manual',?,'pending',?)",await fingerprint(manual),tick+2*hr)
await dispatch()
assert.equal(sent.length,10)
assert.equal(publicationStatus(sql).check.result,'Already covered or pending')
assert.ok(moreCandidates(sql,t,tick).some(x=>x.kind==='insight'))
tick+=2*hr
quiet('Private fallback','This private draft must never be published, even if the check fails.',false)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.style','source') WHERE created=?",tick)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.expires',?) WHERE created=?",tick-1,tick)
await dispatch()
assert.equal(sent.length,11)
assert.match(sent.at(-1),/useful status page/)
assert.ok(!sent.at(-1).includes('private draft'))
await dispatch()
assert.equal(sent.length,11)
tick+=2*hr
quiet('Other private fallback','Do not publish this either.',false)
sql.exec("UPDATE editorial_jobs SET body=json_set(body,'$.style','source') WHERE created=?",tick)
await dispatch()
assert.equal(sent.length,12)
assert.match(sent.at(-1),/losing your phone abroad/)
for(let i=0;i<88;i++)sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES(?,?,'sent')",'prior:'+i,t)
ingestReport('Off Bank','reuters.com','overbudget')
await dispatch()
assert.equal(sent.length,12)
assert.equal(publicationStatus(sql).enabled,false)
assert.equal(publicationStatus(sql).attempts,100)
console.log('Breaking, social, updates, quiet slots, linked evidence, cross-channel collisions and actual 100-attempt ceiling passed.')

env.X_PUBLICATION_ONGOING='Bankruptexe:ongoing'
assert.equal(publicationStatus(sql,env).limit,null)
assert.equal(publicationStatus(sql,env).enabled,true)
await dispatch()
assert.equal(sent.length,13)
assert.ok(sent.at(-1).endsWith('https://reuters.com/banking/overbudget'))
await dispatch()
assert.equal(sent.length,13)
assert.equal(publicationStatus(sql,env).attempts,101)
await controlPublication(desk,false,tick)
assert.equal(publicationStatus(sql,env).enabled,false)
console.log('Ongoing publishing passes 100 attempts, preserves deduplication and honors owner pause.')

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

// Reproduce a repeated restriction across labels, handles, links and a restart.
{
 const {initStories,covered}=await import('./story-ledger.mjs')
 const {storyTopic}=await import('./story-topic.mjs')
 const {mergeCoverage,liveReports,socialReports}=await import('./reports.mjs')
 tick+=7*hr
 await controlPublication(desk,true,tick)
 withImage=false
 const base=sent.length
 const paused='Reportedly, Bank of India has blocked all digital transactions after repeated failed security checks, halting online banking for customers.'
 const repeated='Bank of India reportedly paused online fund transfers, beneficiary additions and QR payments, leaving only balance viewing in the Omni Neo app.'
 function bankPost(id,text,lane,label,byline,bank='Bank of India'){
  lead(id,{reporter:undefined,bank,byline,lane,kind:'Cyber incident',copy:{text,label,reason:'attribution'}})
 }
 bankPost(851,paused,'Unverified lead','alert','NBCNews')
 await dispatch()
 assert.equal(sent.length,base+1)
 const topic=storyTopic(paused)
 assert.equal(topic,'bankofindia:restriction')
 assert.equal(storyTopic(repeated),topic)
 assert.equal(storyTopic('BOI suspended fund transfers and the addition of new payees.'),topic)
 assert.equal(storyTopic('Bank of India suspends digital services amid cyberattack attempts; SBI Life reports incident'),topic)
 assert.notEqual(storyTopic('State Bank of India suspended fund transfers.'),topic)
 assert.notEqual(storyTopic('Tomato Bank suspended its app after the SBI NeoBanking incident.'),storyTopic('State Bank of India suspended transfers.'))
 assert.notEqual(storyTopic('BOI denies a halt to digital payments.'),topic)
 assert.notEqual(storyTopic('Bank of India restored digital payments.'),topic)
 assert.equal(storyTopic('Bank of India has not yet restored suspended payment services.'),topic)
 sql.exec('DELETE FROM posted_topics')
 initStories(sql,tick)
 assert.ok(covered(sql,topic,tick))
 assert.equal(covered(sql,topic,tick+15*24*hr),false)
 bankPost(852,repeated,'Service notice','alert','WatcherGuru')
 await dispatch()
 bankPost(853,'BOI reportedly halted all fund transfers as a precaution.','Possible update','update','NBCNews',undefined)
 await dispatch()
 assert.equal(sent.length,base+1)
 const feed=updatesForNews(sql,tick)
 const rows=liveReports(feed,[],{}, {},{},false,tick).filter(p=>p.topic===topic)
 assert.equal(rows.length,1)
 assert.equal(rows[0].also.length,2)
 const records=[{title:'Bank of India explains temporary restrictions on digital banking',date:new Date(tick-hr).toISOString(),id:'boi',item:{org:'Bank of India'}}]
 const combined=mergeCoverage(records,rows)
 assert.equal(combined.length,1)
 assert.equal(combined[0].also.length,3)
 assert.equal(combined[0].date,records[0].date)
 assert.equal(socialReports(rows).length,1)
 bankPost(854,'Bank of India reportedly restored transfers after the disruption.','Possible update','update','NBCNews')
 await dispatch()
 assert.equal(sent.length,base+2)
 assert.ok(sent.at(-1).includes('restored'))
 console.log('Bank of India replay passed. Cross-author repeats, restart, extra sources, recovery and related bank names covered.')
}

{
 const {earlyCandidate}=await import('./early-x.mjs')
 const {selectFilm}=await import('./film/plan.mjs')
 const social=text=>earlyCandidate({gid:'793',post:'793',body:JSON.stringify({...bank.copy,byline:'NBCNews',text,published:tick,edited:true})},tick)
 const fact='Maybank reportedly suspended transfers after a security incident.'
 for(const line of [
  fact.slice(0,-1)+', according to a post linking to a tweet.',
  'According to an X post citing another tweet, '+fact,
  fact.slice(0,-1)+' according to a post on X.'
 ]){
  const result=social(line)
  assert.equal(result.plain,'🚨 EARLY REPORT\n\n'+fact)
  assert.equal(result.art.headline,fact)
  const film=selectFilm(result,[{link:'https://x.com/i/status/793',cc:'MY',date:new Date(tick).toISOString()}],tick)
  assert.ok(film)
  assert.doesNotMatch(JSON.stringify(film),/tweet|according to a post/i)
 }
 assert.match(social('Maybank suspended transfers, according to a post linking to a tweet.').plain,/Reportedly, Maybank suspended transfers\./)
 assert.match(social('Maybank suspended transfers, according to the central bank.').plain,/according to the central bank/)
 assert.equal(social('A tweet says another post reported a cyber incident at Maybank.'),undefined)
 console.log('Post-chain wording removed from copy, images, film scenes and captions.')
}

// Exercise the actual importer, editor, persistent claims and mocked X API.
{
 const {stageNews,editNews}=await import('./news.mjs')
 const {earlyArticle}=await import('./verification.mjs')
 const {initStories}=await import('./story-ledger.mjs')
 const {enablePublishedLinks,publicationReceipts}=await import('./published-links.mjs')
 const {selectFilm}=await import('./film/plan.mjs')
 enablePublishedLinks(sql,tick)
 const base=sent.length,start=tick
 const host='hindustantimes.com'
 const fixture=(bank,title,category,path,extra={})=>{
  const item={title,summary:'',link:'https://www.'+host+'/'+path+'?utm_source=feed',domain:host,
   date:new Date(tick).toISOString(),via:'GNews',investigate:true,lang:'en',source:'Newsroom',...extra}
  const result={stage:'early',name:bank,bank,category,evidence:title,country:'IN'}
  return {item,result}
 }
 const reviewItem=async({item,result},second)=>{
  stageNews(sql,{checks:[],items:[item],since:tick-6*hr},tick)
  let calls=0
  await editNews(sql,{run:async()=>({response:JSON.stringify(++calls===1?result:second)})},tick)
  assert.equal(calls,second?2:1)
 }
 const first=fixture('Bank of India','Bank of India investigates a suspected cyberattack','Intrusion','boi')
 for(const change of [{search:true},{link:'https://x.com/a/status/9',domain:'x.com'},{domain:'other.example'},{dateOnly:true}])
  assert.equal(earlyArticle({...first.item,...change},first.result),undefined)
 for(const change of [{evidence:'Invented evidence'},{category:'Ransomware'},{country:'GB'},{bank:'Fake Bank'}])
  assert.equal(earlyArticle(first.item,{...first.result,...change}),undefined)
 await reviewItem(first)
 assert.equal(db.prepare("SELECT state FROM news_queue WHERE link=?").get(first.item.link).state,'early')
 await dispatch()
 assert.equal(sent.length,base,'X already covered this bank restriction')
 const test=fixture('Union Test Bank','Union Test Bank suspends online transfers after a security alert in India','Transfers','wire')
 const count=db.prepare('SELECT count(*) AS n FROM v_signals').get().n
 await reviewItem(test)
 // A newer X lead about the same bank is already queued by dispatch time.
 tick+=500
 lead(862,{bank:'Union Test Bank',byline:'NBCNews',lane:'Bank lead',kind:'Cyber incident',copy:{text:'Union Test Bank reportedly paused transfers for security reasons.',label:'alert',reason:'attribution'}})
 assert.equal(db.prepare('SELECT count(*) AS n FROM v_signals').get().n,count)
 const post=moreCandidates(sql,start,tick).find(c=>c.source.endsWith('/wire'))
 assert.equal(post.kind,'article')
 assert.equal(selectFilm(post,[{link:post.source,cc:'IN',date:test.item.date,title:test.item.title}],tick).caption.endsWith(post.source),true)
 await dispatch()
 assert.equal(sent.length,base+1)
 assert.equal(sent.at(-1),'🚨 EARLY REPORT 🇮🇳 India\n\nUnion Test Bank has reportedly suspended some transfers.\n\nhttps://www.hindustantimes.com/wire')
 assert.ok(publicationReceipts(sql).some(r=>r.remote==='314159'&&r.state==='sent'))
 initStories(sql,tick)
 await reviewItem(fixture('Union Test Bank','Union Test Bank investigates suspected cyberattack in India','Intrusion','second',{domain:'livemint.com',link:'https://livemint.com/a'}))
 lead(863,{bank:'Union Test Bank',byline:'NBCNews',lane:'Bank lead',kind:'Cyber incident',copy:{text:'Union Test Bank has reportedly suffered a cyberattack.',label:'alert',reason:'attribution'}})
 await dispatch()
 await dispatch()
 assert.equal(sent.length,base+1,'No second outlet or X repeat')
 const hindi=fixture('बैंक ऑफ महाराष्ट्र','बैंक ऑफ महाराष्ट्र पर संदिग्ध साइबर हमला','Intrusion','in',{lang:'hi'})
 hindi.result.bank='Bank of Maharashtra'
 await reviewItem(hindi)
 await dispatch()
 assert.equal(sent.length,base+2)
 assert.match(sent.at(-1),/Bank of Maharashtra may have experienced a cyber intrusion/)
 const direct=fixture('Test Valley Bank','Test Valley Bank discloses a data breach in India','Data breach','local')
 Object.assign(direct.result,{stage:'incident',text:'Test Valley Bank has disclosed a data breach in India.'})
 await reviewItem(direct,{supported:true,newDisclosure:true,firsthand:false})
 await dispatch()
 assert.equal(sent.length,base+3)
 assert.match(sent.at(-1),/^🚨 EARLY REPORT.*[\s\S]*https:\/\/www.hindustantimes.com\/local$/)
 await reviewItem(fixture('Other Bank','Other Bank denies a cyberattack in India','Intrusion','denied'))
 await dispatch()
 assert.equal(sent.length,base+3)
 assert.equal(publicationStatus(sql,env).earlyArticles.sent,3)
 assert.ok(!moreCandidates(sql,start,tick+7*hr).some(c=>c.kind==='article'))
 console.log('Linked early articles, multilingual screening, film captions, cross-source suppression and publication history passed.')
}

// Replays of public timeline patterns. These dispatches use the mock X transport.
{
 const {publicationTopic:topic}=await import('./story-topic.mjs')
 const {coreTerms}=await import('./x-publication.mjs')
 const {initStories,covered}=await import('./story-ledger.mjs')
 const key=text=>topic(text,{phase:'incident'})
 assert.equal(key('インド銀行 reportedly halted online services.'),key('BOI reportedly faced an intrusion.'))
 assert.notEqual(key('Indian Bank confirmed a breach.'),key('Bank of India disclosed an attack.'))
 assert.notEqual(key('State Bank of India reports a cyberattack.'),key('BOI reports a cyberattack.'))
 assert.equal(key('Several Indian banks suffered a cyberattack.'),key('Cyberattacks affected four banks in India.'))
 assert.notEqual(key('Several Indian banks suffered a cyberattack.'),key('Indian Bank reports a breach.'))
 assert.equal(key('Fidelity International disclosed data theft.'),key('A Fidelity email warned of a data leak.'))
 assert.notEqual(key('Fidelity Investments reported a breach.'),key('Fidelity International reported a breach.'))
 assert.equal(key('Coinbase reportedly saw a large withdrawal.'),key('A large USDC outflow from Coinbase was reported.'))
 assert.equal(key('Crédit Mutuel Arkéa was hacked.'),key('Arkea suffered a cyberattack.'))
 assert.equal(key('BOB reportedly had customer data leaked.'),'bankofbaroda:incident')
 assert.equal(key('CSG Forte says it is working to restore services.'),'csgforte:incident')
 assert.equal(key('CSB Bank services are being restored.'),'csbbank:incident')
 assert.equal(key('CSB Bank services have been restored.'),'csbbank:restored')
 assert.equal(key('CSB Bank denies a breach.'),'csbbank:response')
 assert.equal(key('CSB Bank reported 300 additional victims.'),'csbbank:scope')
 const words=s=>coreTerms(s.split(' '))
 const first=words('reportedly west suspended online transfers after possible attack')
 assert.ok(first)
 assert.equal(first,words('west has paused online transactions following suspected cyberattack'))
 assert.notEqual(first,words('east has paused online transactions following suspected cyberattack'))
 tick+=7*hr
 await controlPublication(desk,true,tick)
 const base=sent.length
 const offer=(id,text,byline='NBCNews',label='alert')=>lead(id,{byline,bank:undefined,reporter:undefined,lane:'Unverified lead',kind:'Cyber incident',copy:{text,label,reason:'attribution'}})
 offer(9201,'Reportedly, Bank of Baroda suffered a data leak involving loan files.')
 await dispatch()
 assert.equal(sent.length,base+1)
 // A pre-upgrade published video with an expired draft and no usable topic.
 sql.exec("UPDATE wire_log SET kind='video' WHERE incident='social:9201'")
 sql.exec("DELETE FROM alert_copy WHERE gid='9201'")
 sql.exec("DELETE FROM posted_topics WHERE id='event:social:9201'")
 sql.exec("INSERT INTO posted_topics VALUES('auto:social:9201','old:exposure',?)",tick)
 initStories(sql,tick)
 initStories(sql,tick)
 assert.ok(covered(sql,'bankofbaroda:incident',tick))
 offer(9202,'A security researcher says BOB customer details were exposed.','WatcherGuru','update')
 await dispatch()
 offer(9203,'BANK OF BARODA reportedly experienced a cyberattack.','NBCNews')
 await dispatch()
 assert.equal(sent.length,base+1)
 offer(9204,'Bank of Baroda reportedly restored online payments after repairs.','NBCNews','update')
 await dispatch()
 assert.equal(sent.length,base+2)
 offer(9205,'Bank of Baroda says its services have resumed.','WatcherGuru','update')
 await dispatch()
 assert.equal(sent.length,base+2)
 offer(9206,'A separate attack was reportedly disclosed at Eastgate Bank.')
 await dispatch()
 assert.equal(sent.length,base+3)
 assert.ok(!covered(sql,'bankofbaroda:incident',tick+15*24*hr))
 console.log('Repeated social headlines, pre-upgrade videos, multilingual names, real changes and independent institutions passed.')
}

{
 const {sequence,classic,props}=await import('./film/sequence.mjs')
 let last=classic,prior=[]
 const seenScenes=new Set()
 for(let i=0;i<500;i++){
  const next=sequence('Payment update',String(i),last,prior)
  assert.equal(new Set([...last,...next]).size,6)
  assert.ok(next.every(k=>Object.hasOwn(props,k)))
  next.forEach(k=>seenScenes.add(k))
  prior=last;last=next
 }
 assert.equal(seenScenes.size,Object.keys(props).length)
 const {advanceFilm,movieStatus,videoMenu}=await import('./film/jobs.mjs')
 const {bankPost,locationIndex,withFlags,postIdentity}=await import('./x-flags.mjs')
 const source='https://example.com/india/CSB-Bank'
 const bulletin='🚨 EARLY REPORT\n\nChase customers report trouble signing in.\n\n'+source
 const located=bankPost(bulletin)
 assert.equal(located,'🚨 EARLY REPORT 🇺🇸 United States\n\nChase customers report trouble signing in.\n\n'+source)
 assert.equal(bankPost(located),located)
 assert.equal(bankPost('Wells Fargo and CSB Bank'), 'Wells Fargo (🇺🇸 United States) and CSB Bank (🇮🇳 India)')
 assert.equal(bankPost('🇬🇧 Santander reopened.'),'🇬🇧 United Kingdom · Santander reopened.')
 assert.equal(bankPost('HSBC resumed service.',{cc:'IN'}),'🇮🇳 India · HSBC resumed service.')
 assert.equal(bankPost('Unknown Bank restored service.'),'Unknown Bank restored service.')
 assert.equal(bankPost('Contact us. '+source),'Contact us. '+source)
 assert.equal(bankPost('A police chase ended.'),'A police chase ended.')
 const index=locationIndex([{org:'Northwest Bank',c:['CA']}])
 assert.equal(bankPost('Northwest Bank resumed service.',{index}),'🇨🇦 Canada · Northwest Bank resumed service.')
 assert.equal(bankPost('ゆうちょ銀行 reports a disruption.'),'🇯🇵 Japan · ゆうちょ銀行 reports a disruption.')
 assert.ok(bankPost('Chase '+'.'.repeat(261)).startsWith('🇺🇸 US · '))

 const {frontPage,selectFilm,prioritizeFilms}=await import('./film/plan.mjs')
 assert.equal(withFlags('Contact us. https://example.com/India\nFrom Singapore on X'),'Contact us. https://example.com/India\nFrom Singapore on X')
 assert.equal(withFlags('🇬🇧 UK banks'),'🇬🇧 UK banks')
 assert.equal(withFlags('Greece and India'), '🇬🇷🇮🇳 Greece and India')
 assert.equal(withFlags('U.S. transfers'), '🇺🇸 U.S. transfers')
 assert.equal(withFlags('🇮🇳 Indian Bank in India'), '🇮🇳 Indian Bank in India')
 assert.equal(withFlags('Interbank transfers'),'Interbank transfers')
 assert.equal(postIdentity('🚨 EARLY REPORT 🇮🇳\n\nIndia'),postIdentity('🚨 EARLY REPORT\n\nIndia'))
 const item={source:'post:81',stamp:tick,kind:'social',plain:'🚨 EARLY REPORT\n\nMaybank says payments have resumed.',text:'Info\nFrom MyMaybank on X'}
 const top=frontPage({articles:[],events:[]},[1,2,3,4,5,6].map(n=>({topic:'story'+n,social:true,cc:'MY',title:'Maybank · Payment update',link:'https://x.com/MyMaybank/status/'+(80+n),date:new Date(tick-n*10).toISOString()})),tick)
 assert.equal(top.length,5)
 const news={kind:'verified',source:'https://example.org/disclosure',plain:'🇲🇾 Maybank disclosed a data breach.',stamp:tick}
 const page=[{cc:'MY',link:news.source+'?utm_source=x',date:new Date(tick-5).toISOString(),title:'Maybank · Data breach'},...top.slice(0,4)]
 const filmNews=selectFilm(news,page,tick)
 assert.ok(filmNews.caption.endsWith(news.source))
 assert.equal(filmNews.art.early,false)
 assert.equal(filmNews.art.scenes.length,3)
 assert.ok(filmNews.art.scenes[0].join(' ').includes('Maybank disclosed a data breach.'))
 for(const n of [0,3,6,8,11,15,17]){
  const plain='Maybank reportedly had a data breach '+('details '.repeat(n))+'under review.'
  const {art}=selectFilm({...news,plain},page,tick)
  assert.ok(art.scenes.every(r=>r.length===5&&r.every(s=>typeof s==='string')))
  const [head,detail]=art.scenes
  const shown=[...head.slice(3),...(detail[0]==='Key question'?[]:detail.slice(detail[1]==='What the'?3:1))]
  assert.equal(shown.filter(Boolean).join(' '),plain)
 }
 assert.deepEqual(prioritizeFilms([item,news],page),[news,item])
 assert.deepEqual(prioritizeFilms([news,item],top),[item,news])
 assert.equal(selectFilm({...news,stamp:NaN},page,tick),undefined)
 assert.equal(selectFilm(news,[{...page[0],date:new Date(tick+1).toISOString()}],tick),undefined)
 assert.doesNotMatch(JSON.stringify(selectFilm(item,top,tick)),/MyMaybank|Reported by|on X/)
 assert.equal(selectFilm({...item,source:'post:86'},top,tick),undefined)
 assert.equal(selectFilm(item,top,tick+7*hr),undefined)
 assert.ok(selectFilm(item,top,tick).caption.startsWith('🇲🇾 Malaysia · Early report'))
 tick+=2*hr
 const original=globalThis.fetch
 const posted=[],chunks=[],calls=[]
 const film=new Uint8Array(5100000)
 film.set(new TextEncoder().encode('ftyp'),4)
 let uncertain=false
 globalThis.fetch=async(url,options)=>{
  if(url.endsWith('/initialize'))return Response.json({data:{id:'784'}})
  if(url.endsWith('/append')){chunks.push(options.body.get('media').size);return new Response(null,{status:204})}
  if(url.endsWith('/finalize'))return Response.json({data:{id:'784',processing_info:{state:'succeeded'}}})
  if(url.endsWith('/2/tweets')){
   posted.push(JSON.parse(options.body))
   if(uncertain)throw Error('No response')
   return Response.json({data:{id:'8772'}})
  }
  return original(url,options)
 }
 env.VIDEO_ASTRA='video-test'
 env.STUDIO={async run(id,action,body){
  calls.push(action)
  if(action==='start'){
   assert.equal(body.iso,'IN')
   assert.equal(new Set(body.shots).size,3)
   assert.doesNotMatch(JSON.stringify(body),/NBCNews|From .*on X/)
   assert.equal(body.early,true)
   return Response.json({state:'startup'})
  }
  if(action==='movie')return new Response(film,{headers:{'Content-Type':'video/mp4'}})
  return Response.json({state:'complete',progress:570})
 }}
 desk.snapshotData=()=>({events:[],articles:[]})
 const direct=async(key,input)=>{
  assert.equal(key,'video-test')
  assert.deepEqual(Object.keys(input).sort(),['category','early','iso','shots'])
  return {motion:[],usage:[120,650]}
 }
 function filmLead(id,bank){
  lead(id,{byline:'NBCNews',bank,reporter:undefined,lane:'Bank lead',kind:'Data exposure',copy:{text:bank+' reportedly disclosed a data breach affecting customers.',label:'alert',reason:'attribution'}})
 }
 filmLead(881,'CSB Bank')
 await dispatch()
 assert.equal(movieStatus(sql,env).last.state,'queued')
 assert.equal(posted.length,0)
 await Promise.all([advanceFilm(desk,tick,direct),advanceFilm(desk,tick,direct)])
 assert.equal(movieStatus(sql,env).last.state,'rendering')
 assert.equal(videoMenu(desk,tick+hr*2),undefined)
 await Promise.all([advanceFilm(desk,tick+50000,direct),advanceFilm(desk,tick+50000,direct)])
 assert.deepEqual(calls,['start','status','movie','stop'])
 assert.equal(posted.length,1)
 assert.match(posted[0].text,/^🇮🇳 India · Early report.*CSB Bank.*customers\.$/)
 assert.deepEqual(posted[0].media.media_ids,['784'])
 assert.equal(movieStatus(sql,env).last.state,'sent')
 assert.deepEqual(chunks,[4194304,905696])
 assert.equal(videoMenu(desk,tick+hr-1),undefined)
 assert.ok(videoMenu(desk,tick+hr+1))
 filmLead(882,'CSB Bank')
 await dispatch()
 assert.equal(posted.length,1)
 tick+=2*hr
 filmLead(883,'HDFC Bank')
 await dispatch()
 uncertain=true
 await advanceFilm(desk,tick,direct)
 await advanceFilm(desk,tick+60000,direct)
 await advanceFilm(desk,tick+120000,direct)
 assert.equal(movieStatus(sql,env).last.state,'uncertain')
 assert.equal(posted.length,2)
 tick+=2*hr
 filmLead(884,'ICICI Bank')
 await dispatch()
 await controlPublication(desk,false,tick)
 await advanceFilm(desk,tick,direct)
 assert.equal(movieStatus(sql,env).last.state,'canceled')
 assert.equal(posted.length,2)
 // Simulate the Lagos boundary without calling Cloudflare, paid AI or X.
 const {queueDaily,remember,dailyBrief,dailyStatus,previewDaily,recapPending}=await import('./film/daily.mjs')
 const midnight=Date.parse('2027-01-01T23:00:00Z'),day=24*hr
 const run=async at=>{await queueDaily(desk,at);await advanceFilm(desk,at,()=>{throw Error('Unexpected paid plan')})}
 const add=(id,time,copy,state='sent',src='post:'+id)=>{
  const incident='fixture:'+id
  sql.exec('INSERT INTO news_x(incident,source,attempted,state,remote) VALUES(?,?,?,?,?)',incident,src,time,state,id)
  sql.exec("INSERT INTO wire_log VALUES(?,?,'incident','social',?,'[]')",incident,id,time)
  remember(sql,{incident,plain:copy,score:id==='45708'?70:85,subject:id,kind:src.startsWith('post:')?'social':'article',phase:'incident'},time)
 }
 storage.transactionSync=fn=>{db.exec('BEGIN');try{const result=fn();db.exec('COMMIT');return result}catch(e){db.exec('ROLLBACK');throw e}}
 await controlPublication(desk,true,midnight-day-10)
 add('45701',midnight-day-1,'Old Bank says this should never appear.')
 add('45702',midnight-day,'🇮🇳 Bank of India reportedly suspended transfers.')
 add('45703',midnight-3*hr,'🚨 EARLY REPORT 🇮🇳 Bank of India reportedly paused digital transfers.','sent','https://example.org/bank-update')
 add('45704',midnight-12000,'Another bank reportedly closed accounts.','uncertain')
 add('45705',midnight-1000,'🇩🇪 Deutsche Bank has reportedly restored online banking services.')
 add('45706',midnight,'🇨🇦 Next Bank reports a data breach.')
 add('45708',midnight-60000,'🇫🇷 Routine Bank temporarily paused payments.')
 db.exec('SAVEPOINT minor')
 db.exec("UPDATE daily_copy SET body=json_set(body,'$.score',70)")
 const review=dailyBrief(sql,midnight)
 assert.match(review.caption,/^🏦 DAILY SECURITY REVIEW:/)
 assert.match(review.caption,/Restored online banking services/)
 assert.match(review.caption,/\?\n\nSources/)
 assert.equal(review.art.heading,'DAILY SECURITY REVIEW')
 assert.equal(compose(review.art).duration,19+7*(review.art.stories-1))
 db.exec("UPDATE daily_copy SET body=json_set(body,'$.score',69)")
 // Cloudflare rejects missing bindings where node:sqlite silently binds NULL.
 const strictSql={exec(q,...args){
  assert.equal(q.split('?').length-1,args.length)
  return sql.exec(q,...args)
 }}
 assert.equal(dailyBrief(strictSql,midnight),undefined)
 db.exec('ROLLBACK TO minor; RELEASE minor')
 db.exec('SAVEPOINT closing')
 db.exec("UPDATE daily_copy SET body=json_set(body,'$.daily','Who covers the cost of a missed payment?')")
 assert.match(dailyBrief(sql,midnight).caption,/Who covers the cost of a missed payment\?\n\nSources/)
 db.exec('ROLLBACK TO closing; RELEASE closing')
 const expected=dailyBrief(sql,midnight)
 assert.doesNotMatch(JSON.stringify(expected),/Routine Bank/)
 assert.equal(expected.art.stories,2)
 assert.equal(expected.art.cards.length,2)
 assert.equal(expected.art.seconds,26)
 assert.equal(expected.art.places,2)
 assert.match(expected.caption,/🇮🇳 India · Bank of India — Paused digital transfers\./)
 assert.match(expected.caption,/🇩🇪 Germany · Deutsche Bank — Restored online banking services\./)
 assert.doesNotMatch(JSON.stringify(expected),/Early reports?|These topics can overlap|Follow-ups count|reportedly|verified report|Timeline/i)
 assert.equal(previewDaily(desk,false,midnight+60000).caption,expected.caption)
 assert.equal(previewDaily(desk,true,midnight+60000).date,'2027-01-02')
 const {recapList}=await import('./film/recap-list.mjs')
 const social=(text,cc)=>({cc,text,early:true,source:'post:56',phase:'incident',key:'other:incident'})
 const examples=recapList([social('A seller says they have 230 million records from China Merchants Bank. The data has yet to be authenticated.','CN'),
  social('Reportedly, Japan Post Bank said its online transfer service exposed account details.','JP'),
  social('ゆうちょ銀行 reportedly suffered a breach.','JP'),social('Another Bank says it restored online banking.','US')],null,midnight)
 assert.equal(examples.length,3)
 assert.equal(examples.filter(e=>e.name==='Japan Post Bank').length,1)
 assert.ok(examples.some(r=>r.line==='🇨🇳 China · China Merchants Bank — A seller claims to hold 230 million records.'))
 assert.ok(examples.every(r=>!r.line.includes('reportedly')))
 const many=Array.from({length:15},(_,i)=>social('Sample Bank '+i+' reportedly suspended digital transfers.','GB'))
 assert.ok(recapList(many,null,midnight).map(r=>r.line).join('\n').length>280)
 assert.match(expected.caption,/^🚨 DAILY RECAP: [A-Z &]+ · 01 JAN 2027/)
 assert.match(expected.caption,/\?\n\nSources · /)
 assert.match(expected.caption,/Sources · X, Example$/)
 assert.doesNotMatch(JSON.stringify(expected),/https?:|www[.]|example[.]org|bankruptdotexe[.]xyz|\bWAT\b|Lagos time|\d\d:\d\d|\[\d+\]|sources are linked/i)
 const {sourceNames,recapText}=await import('./film/recap-sources.mjs')
 assert.equal(sourceNames([{source:'post:1',byline:'BSCNews'},{source:'post:2',byline:'SomeUser'},{source:'https://www.reuters.com/article'},{source:'https://reuters.com/other'}]),'X, Reuters, BSC News')
 assert.equal(recapText('SecurityWeek.com reports a disruption.'),'SecurityWeek reports a disruption.')
 assert.doesNotMatch(expected.caption,/Old Bank|Another bank|Next Bank|suspended transfers/)
 await queueDaily(desk,midnight-60000)
 assert.equal(recapPending(desk,midnight,midnight-day),true)
 await queueDaily(desk,midnight+119999)
 assert.equal(dailyStatus(sql,env,midnight).last,null)
 sql.exec("INSERT INTO hourly_movies(incident,created,state) VALUES('busy',?,'rendering')",midnight)
 await queueDaily(desk,midnight+120000)
 assert.equal(dailyStatus(sql,env,midnight).last,null)
 sql.exec("DELETE FROM hourly_movies WHERE incident='busy'")
 uncertain=false
 let starts=0,frames=0
 env.STUDIO={async run(id,action,body){
  assert.ok(id.startsWith('recap:'))
  if(action==='start'){
   starts++
   assert.ok(body.adaptive&&body.daily)
   assert.equal(body.cards.length,body.stories)
   frames=body.seconds*24
   assert.doesNotMatch(JSON.stringify(body),/https:|VIDEO_ASTRA|NBCNews/)
   return Response.json({state:'startup'})
  }
  if(action==='movie')return new Response(film,{headers:{'Content-Type':'video/mp4'}})
  return Response.json({state:'complete',progress:frames})
 }}
 const dailyTime=midnight+120000
 await Promise.all([run(dailyTime),run(dailyTime)])
 await run(dailyTime+60000)
 await run(dailyTime+120000)
 assert.equal(posted.length,3)
 assert.equal(posted.at(-1).text,expected.caption)
 assert.deepEqual(posted.at(-1).media.media_ids,['784'])
 assert.equal(starts,1)
 assert.equal(dailyStatus(sql,env,midnight).last.state,'sent')
 assert.equal(publicationStatus(sql,env).byKind.find(x=>x.kind==='recap').n,1)
 assert.ok(videoMenu(desk,dailyTime+120000))
 const remote=dailyStatus(sql,env,midnight).last.remote
 const replace=async (id,digest)=>queueDaily(desk,dailyTime+3*hr,{remote:id,digest})
 assert.equal(await replace('not-the-original'),undefined)
 const preview=await replace(remote)
 assert.equal(preview.caption,expected.caption)
 assert.equal(await replace(remote,'stale'),undefined)
 assert.equal(starts,1)
 const attempts=await Promise.all([replace(remote,preview.digest),replace(remote,preview.digest)])
 assert.equal(attempts.filter(Boolean).length,1)
 await run(dailyTime+3*hr)
 await run(dailyTime+3*hr+60000)
 assert.equal(posted.length,4)
 assert.deepEqual(Object.keys(posted.at(-1)).sort(),['media','text'])
 assert.equal(await replace(remote,preview.digest),undefined)
 assert.equal(starts,2)
 uncertain=true
 await run(dailyTime+day)
 await run(dailyTime+day+60000)
 await run(dailyTime+day+120000)
 assert.equal(posted.length,5)
 assert.equal(dailyStatus(sql,env,midnight).last.state,'uncertain')
 await run(dailyTime+2*day)
 assert.equal(starts,3,'Empty day skips the recap')
 uncertain=false
 assert.equal(posted.length,5)
 assert.equal(dailyBrief(sql,midnight+2*day),undefined)
 // 4 January 2027 is Monday in Lagos.
 const monday=midnight+2*day,weeklyAt=monday+8*hr
 const weekly=previewDaily(desk,false,weeklyAt,true)
 assert.match(weekly.caption,/WEEKLY RECAP/)
 assert.match(weekly.caption,/Bank of India/)
 assert.match(weekly.caption,/Next Bank/)
 assert.doesNotMatch(weekly.caption,/Routine Bank/)
 assert.equal(await queueDaily(desk,weeklyAt-1),undefined)
 await Promise.all([run(weeklyAt),run(weeklyAt)])
 await run(weeklyAt+60000)
 await run(weeklyAt+120000)
 assert.equal(posted.length,6)
 assert.equal(posted.at(-1).text,weekly.caption)
 assert.equal(dailyStatus(sql,env,weeklyAt).weekly.last.state,'sent')
 assert.equal(await queueDaily(desk,weeklyAt+hr),undefined)
 add('45707',midnight+3*day-1,'🇬🇧 Example Bank says it has restored its app.')
 await run(dailyTime+3*day)
 await controlPublication(desk,false,dailyTime+3*day+1000)
 await run(dailyTime+3*day+60000)
 assert.equal(dailyStatus(sql,env,midnight).last.state,'canceled')
 assert.equal(posted.length,6)
 console.log('Daily recap passed. Local dates, source grouping, one long post with video, busy studio, pause, empty day and ambiguous response.')
 globalThis.fetch=original
 console.log('Hourly videos, top five, flags, X media, no repeats, uncertain responses and pause checks passed.')
}
