import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initX} from './x-outbox.mjs'
import {initNews,stageNews,editNews,startNews} from './news.mjs'
import {initVerification,xSignal,publicCases,reconcile,activate} from './verification.mjs'
import {ingestGNews,gnewsStatus,serviceWatch} from './gnews.mjs'

function database(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(q.includes(';'))return db.exec(q)
  const rows=db.prepare(q).all(...args)
  return {toArray:()=>rows}
 }}
 initX(sql);initVerification(sql);initNews(sql)
 db.exec('CREATE TABLE tg_delivery(id TEXT,state TEXT)')
 return sql
}
const now=Date.parse('2026-11-03T12:00Z'),min=60000
const sql=database(),env={GNEWS_API_KEY:'test-value-not-a-real-key'}
const world=startNews(sql,now)
const one={title:'HSBC bank confirms cyberattack',description:'HSBC has reported a cyberattack on its bank systems.',
 publishedAt:new Date(now-min).toISOString(),url:'https://publisher.example/story?id=7&utm_source=social#skip',
 source:{name:'Publisher',url:'https://publisher.example/'},lang:'en',content:'never use this article text',image:'never display or transmit'}
const alt={...one,title:'HSBC bank suffers a cyberattack',url:'https://m.publisher.example/mobile'}
const two={...one,title:'HSBC sufre un ciberataque',description:'HSBC sufre un ciberataque',lang:'es',
 source:{name:'Segundo',url:'https://other.example'},url:'https://other.example/update'}
const original={title:'ABC Bank breach',link:'https://feed.example/on-air',summary:'',source:'Other',lang:'en',date:one.publishedAt}
const unsafe=['http://publisher.example/wrong','https://publisher.example.bad/wrong',
 'https://user@publisher.example/login','https://x.com/i/status/123','https://publisher.example/'].map((url,i)=>({...one,title:'HSBC bank cyberattack '+i,url}))
let payload=[one,alt,{...one,url:'https://publisher.example/copy'},
 {...one,url:'https://publisher.example/different',title:original.title},
 {...one,title:'HSBC bank advertises mortgage rates',description:''},...unsafe,
 {...one,title:'Bank hack last year',publishedAt:new Date(now-172800000).toISOString()},
 {...one,title:'Bank hack tomorrow',publishedAt:new Date(now+172800000).toISOString()},
 {...one,title:'Bank breach at https://x.com',url:'https://x.com/i/status/123',source:{name:'X',url:'https://x.com'}}]
let status=200,count=0
const topics=new Set()
globalThis.fetch=async(url,options)=>{
 const u=new URL(url)
 assert.equal(u.origin+u.pathname,'https://gnews.io/api/v4/search')
 assert.equal(options.redirect,'manual')
 assert.ok(!url.includes(env.GNEWS_API_KEY))
 assert.equal(options.headers['X-Api-Key'],env.GNEWS_API_KEY)
 assert.equal(u.searchParams.get('max'),'25')
 const q=u.searchParams.get('q')
 assert.ok(q.length<=200&&q.includes(' AND '),q)
 topics.add(q)
 count++
 if(status===0)throw Error(env.GNEWS_API_KEY)
 return Response.json({articles:payload},{status,headers:status===429?{'Retry-After':'600'}:{}})
}
await ingestGNews(sql,{},world,now)
assert.equal(count,0)
assert.deepEqual(gnewsStatus(sql,{}),{configured:false})
world.items.push(original)
activate(sql,now)
await Promise.all([ingestGNews(sql,env,world,now),ingestGNews(sql,env,world,now)])
assert.equal(count,1)
assert.equal(world.items.length,3)
assert.equal(world.items[1].link,'https://publisher.example/story?id=7')
assert.ok(!JSON.stringify(world).includes('never'))
assert.deepEqual({...gnewsStatus(sql,env,now).today},{requests:1,success:1,results:payload.length,candidates:2,overlapping:2})
const ai={async run(_,req){
 const item=JSON.parse(req.messages[1].content)
 if(!item.title.includes('HSBC'))return {response:'HOLD'}
 return {response:JSON.stringify({name:'HSBC',bank:'HSBC',country:'GB',category:'Intrusion',
  stage:'incident',evidence:item.title,text:'HSBC has confirmed a cyberattack on the bank’s systems.'})}
}}
const post=t=>String((BigInt(t)-1288834974657n)<<22n)
const lead={lane:'Bank lead',bank:'HSBC',kind:'Cyber incident',seen:now,post:post(now),copy:{text:'Private copy must not leak'}}
stageNews(sql,world,now)
await editNews(sql,ai,now)
xSignal(sql,lead,now)
assert.equal(reconcile(sql,null,now),false)
assert.equal(publicCases(sql).length,0)
payload=[one,two]
const next=startNews(sql,now+min)
await ingestGNews(sql,env,next,now+min)
assert.equal(next.items.length,1)
stageNews(sql,next,now+min)
await editNews(sql,ai,now+min)
assert.equal(reconcile(sql,null,now+min),true)
const cases=publicCases(sql)
assert.equal(cases.length,1)
assert.equal(cases[0].publishers,2)
assert.deepEqual(cases[0].relatedX,['https://x.com/i/status/'+post(now)])
assert.equal(gnewsStatus(sql,env,now).last10Days.casesWithEvidence,1)
assert.ok(!JSON.stringify(cases).includes('Private copy'))
for(const input of [{post:post(now-9*3600000)},{bank:'Another bank',post:post(now+1)},{kind:'Ransomware',post:post(now+2)}]){
 xSignal(sql,{...lead,...input},now+min)
}
assert.equal(reconcile(sql,null,now+min),false)
xSignal(sql,{...lead,seen:now+min,post:post(now+min)},now+min)
assert.equal(reconcile(sql,null,now+min),true)
assert.equal(reconcile(sql,null,now+min),false)
assert.equal(publicCases(sql)[0].relatedX.length,2)
assert.equal(publicCases(sql)[0].reports.length,2)
payload=[{...one,title:'בנק ישראל תחת מתקפת סייבר',description:'',lang:'he',url:'https://publisher.example/israel'},
 {...one,title:'ബാങ്ക് സൈബർ ആക്രമണം',description:'',lang:'ml',url:'https://publisher.example/other'}]
const local=startNews(sql,now+3*min)
await ingestGNews(sql,env,local,now+3*min)
assert.deepEqual(local.items.map(i=>i.lang),['he','ml'])
status=429
await ingestGNews(sql,env,world,now+4*min)
await ingestGNews(sql,env,world,now+10*min)
assert.equal(count,4)
status=403
await ingestGNews(sql,env,world,now+15*min)
await ingestGNews(sql,env,world,now+600*min)
assert.equal(count,5)
status=0
await ingestGNews(sql,env,world,now+720*min)
assert.equal(count,6)
assert.ok(!JSON.stringify(gnewsStatus(sql,env,now)).includes(env.GNEWS_API_KEY))
const fresh=database(),midnight=now-720*min
count=0;payload=[];status=200
for(let i=0;i<1440;i++)await ingestGNews(fresh,env,startNews(fresh,midnight+i*min),midnight+i*min)
assert.equal(count,960)
assert.ok(topics.size>=29)
const markets=fresh.exec("SELECT topic,count(*) n FROM gnews_log WHERE topic LIKE 'News search %' OR topic='Bank search' GROUP BY topic").toArray()
assert.equal(markets.length,19)
assert.ok(markets.every(m=>m.n>=12))
assert.equal(fresh.exec("SELECT count(*) n FROM gnews_log WHERE topic='en'").toArray()[0].n,240)
assert.equal(gnewsStatus(fresh,env,now).today.success,960)
console.log('GNews mock checks passed: 960 slots, no-key lock, error backoff, regional scripts, publisher overlap, X links and evidence attribution.')
// Service Watch has no route into world.items, news_queue or v_cases.
assert.equal(fresh.exec("SELECT count(*) n FROM gnews_log WHERE topic LIKE 'service-%'").toArray()[0].n,48)
const at=now+28*min
const service=(domain,title,description='',stamp=at)=>({
 title,description,publishedAt:new Date(stamp-1000).toISOString(),lang:'en',
 url:'https://'+domain+'/news/story-'+encodeURIComponent(title.slice(0,12)),
 source:{name:'Arbitrary publisher name',url:'https://'+domain}
})
async function serviceBatch(articles,stamp=at,db=database()){
 const channel=startNews(db,stamp)
 payload=articles
 await ingestGNews(db,env,channel,stamp)
 assert.deepEqual(channel.items,[])
 assert.equal(publicCases(db).length,0)
 assert.equal(db.exec("SELECT count(*) n FROM news_queue").toArray()[0].n,0)
 return db
}
const a=service('cbc.ca','Canadian banks face cash shortages')
const b=service('globalnews.ca','Some bank branches in Canada ran out of cash')
const db=await serviceBatch([a,b,a,b])
const [group]=serviceWatch(db,at)
assert.equal(serviceWatch(db,at).length,1)
assert.equal(group.country,'CA')
assert.equal(group.topic,'Cash access reports')
assert.deepEqual(group.links.map(x=>x.source).sort(),['CBC','Global News'])
assert.ok(!JSON.stringify(group).includes('Arbitrary publisher'))
assert.deepEqual(serviceWatch(db,at+49*60*min),[])
assert.deepEqual(serviceWatch(database(),at),[])
for(const items of [
 [a], [a,service('radio-canada.ca',b.title)], [a,service('fake.example.org',b.title)], [a,service('ctvnews.ca',a.title)],
 [a,service('ctvnews.ca','Banks in Canada deny rumors of cash shortages')],
 [a,service('ctvnews.ca','Customers warn banks in Canada could see cash shortages')],
 [a,service('ctvnews.ca','Australian banks hit by cash shortages')],
 [a,service('ctvnews.ca','ATM outage in Canada')],
 [a,service('ctvnews.ca','Banks face local cash shortages')],
 [a,service('ctvnews.ca','Cash shortage in Canada and the UK hits banks')],
 [{...a,description:'Reuters'},{...b,description:'Reuters'}],
 [service('cbc.ca','HSBC banking outage in Britain'),service('bbc.com','Barclays customers face online banking outage in Britain')],
 [service('cbc.ca','Canadian banks face shortage of cash'),service('ctvnews.ca','Canada central bank denies cash shortage')]
])assert.deepEqual(serviceWatch(await serviceBatch(items),at),[])
const special=Date.parse('2026-12-23T12:28Z')
const duplicate=await serviceBatch([service('cbc.ca',a.title,'',special),service('globalnews.ca',b.title,'',special)],special)
assert.deepEqual(serviceWatch(duplicate,special),[])
const distant=await serviceBatch([a])
await serviceBatch([service('ctvnews.ca',b.title,'',at+13*60*min)],at+13*60*min,distant)
assert.deepEqual(serviceWatch(distant,at+13*60*min),[])
const combined=await serviceBatch([
 service('bbc.com','Bank branches temporarily closed across Britain'),service('theguardian.com','Temporary bank closures leave branches shut in the UK'),
 service('ndtv.com','Banking outage hits India'),service('thehindu.com','Customers report disruption as online banking goes down in India'),
 service('bbc.com','Australian banks face delays in cash deliveries'),service('abc.net.au','Cash deliveries to banks delayed across Australia'),
 service('elpais.com','Bancos en España registran falta de efectivo'),service('rtve.es','Falta de efectivo en bancos de España'),
 service('reuters.com','Central bank advises households to keep cash in Germany'),service('bloomberg.com','German central bank urges families to keep cash')
])
assert.deepEqual(serviceWatch(combined,at).map(r=>r.country).sort(),['AU','DE','ES','GB','IN'])
console.log('Service Watch passed. Distinct sources, same-country matches, topic isolation, expiry, speculation, Canadian duplicates and 48 reserved searches.')

const {recoverMarkets,marketSearches}=await import('./gnews.mjs')
const recovery=database(),liveTime=Date.now()
const missing=startNews(recovery,liveTime)
gnewsStatus(recovery,env,liveTime)
const [source,lang]=marketSearches[0]
missing.checks.push({source,lang,ok:false,seen:0})
stageNews(recovery,missing,liveTime)
const restored=startNews(recovery,liveTime)
payload=[];status=200
await recoverMarkets(recovery,env,restored)
await recoverMarkets(recovery,env,restored)
assert.equal(restored.checks.length,1)
assert.equal(restored.checks[0].ok,true)
assert.equal(gnewsStatus(recovery,env).today.requests,1)
assert.equal(gnewsStatus(recovery,env).last.topic,source)
const outage=database(),cold=startNews(outage,now+2*min)
cold.checks.push({source:'Resona Bank',lang:'ja',ok:false,via:'Direct',seen:0})
stageNews(outage,cold,now)
await ingestGNews(outage,env,cold,now+2*min)
assert.equal(gnewsStatus(outage,env,now+2*min).backups[0].source,'Resona Bank')
assert.equal(gnewsStatus(outage,env,now+2*min).today.requests,1)
assert.equal(cold.checks.at(-1).source,'GNews · backup')
assert.equal(outage.exec("SELECT success FROM news_feeds WHERE source='Resona Bank'").toArray()[0].success,null)

// The shared backup spends one regular slot and never fabricates direct successes.
const blockedFeeds=['NSE India','Resona Bank','Nasdaq Company News']
for(let i=0;i<3;i++)stageNews(outage,{checks:blockedFeeds.map(source=>({source,lang:'en',ok:false,via:'Direct',seen:0})),items:[]},now+i*min)
for(const n of [12,24]){
 const t=now+n*min,w=startNews(outage,t)
 payload=[one]
 await ingestGNews(outage,env,w,t)
 assert.equal(w.checks[0].source,'GNews · disclosure watch')
 assert.equal(w.checks[0].ok,true)
 stageNews(outage,w,t)
 const status=gnewsStatus(outage,env,t)
 assert.equal(status.replacements.length,3)
 assert.ok(status.replacements.every(r=>r.status===200&&r.at===t))
 assert.equal(outage.exec("SELECT count(*) n FROM news_feeds JOIN news_routes USING(source) WHERE via='Direct' AND success IS NOT NULL").toArray()[0].n,0)
}
assert.equal(gnewsStatus(outage,env,now+24*min).today.requests,3)
{
 const db=database(),t=now+2*min,world=startNews(db,t)
 const feed={source:'iThome',lang:'zh',via:'RSS',seen:1,ok:true}
 stageNews(db,{items:[],checks:[feed]},now-min)
 for(let i=0;i<2;i++)stageNews(db,{items:[],checks:[{...feed,ok:false,seen:0,detail:'HTTP 502'}]},now+i*min)
 const titles=['第三方支付機構遭駭','支付机构遭网络攻击','銀行資料外洩','银行数据泄露','支付平台推出新功能','電影院遭駭客入侵']
 payload=titles.map((title,i)=>({...one,lang:'zh',title,description:'',url:'https://publisher.example/'+i}))
 await ingestGNews(db,env,world,t)
 assert.ok([...topics].some(q=>['銀行','银行','支付機構','支付机构','駭客','黑客'].every(word=>q.includes(word))))
 assert.deepEqual(world.items.map(i=>i.title),titles.slice(0,4))
 assert.equal(world.checks[0].source,'GNews · backup')
 stageNews(db,world,t)
 assert.equal(gnewsStatus(db,env,t).backups[0].source,'iThome')
 assert.equal(db.exec("SELECT success FROM news_feeds WHERE source='iThome'").toArray()[0].success,now-min)
 assert.equal(db.exec("SELECT fails FROM coverage_routes WHERE source='iThome'").toArray()[0].fails,2)
 await ingestGNews(db,env,startNews(db,t+3*min),t+3*min)
 assert.equal(gnewsStatus(db,env,t+3*min).today.requests,1)
 console.log('iThome backup covers both scripts, filters irrelevant stories and preserves RSS health and quota.')
}

// Find missing institutions, use a scheduled search, and require a second
// independent direct article. No legacy alert or payment service escalation.
{
 const {findGaps,gapPlan}=await import('./coverage-gaps.mjs')
 const {isTracked,isBank}=await import('./bank-targets.mjs')
 const {initPublication}=await import('./x-publication.mjs')
 const {newsSignal}=await import('./verification.mjs')
 const gaps=database()
 activate(gaps,now);initPublication(gaps);gnewsStatus(gaps,env,now)
 gaps.exec("INSERT INTO news_x(incident,source,attempted,state) VALUES('x:demo','post:1',?,'sent')",now)
 gaps.exec("INSERT INTO wire_log VALUES('x:demo','test','incident','social',?,'[]')",now)
 gaps.exec("INSERT INTO daily_copy VALUES('x:demo',?,?)",now,JSON.stringify({text:'Example Mutual reportedly suffered a data breach.',early:true,cc:'GB'}))
 findGaps(gaps,{events:[]},now)
 const plan=gapPlan(gaps,now)
 assert.equal(plan.topic,'coverage-gap')
 assert.ok(plan.q.startsWith('"Example Mutual"')&&!plan.q.includes('reportedly'))
 assert.equal(gaps.exec('SELECT * FROM v_cases').toArray().length,0)
 gaps.exec("INSERT INTO gap_names VALUES('other','Other Mutual',?)",now)
 const bundled=gapPlan(gaps,now)
 assert.equal(bundled.identities.length,2)
 assert.ok(bundled.q.includes(' OR "Other Mutual"')&&bundled.q.length<=200)
 payload=[];status=200
 const t=now+10*min
 await ingestGNews(gaps,env,startNews(gaps,t),t)
 assert.equal(gnewsStatus(gaps,env,t).last.topic,'coverage-gap')
 assert.equal(gapPlan(gaps,t),undefined)
 function add(domain,lead,screened=true,sector='Insurance'){
  const title=lead+' Example Mutual confirms a data breach at the British insurer'
  const item={title,summary:title,date:new Date(now).toISOString(),link:'https://'+domain+'/story',lang:'en',domain,source:domain,screened,investigate:true,newDisclosure:true}
  const facts={sector,name:'Example Mutual',bank:'Example Mutual',industry:'insurer',evidence:title,category:'Data breach',stage:'incident',country:'GB',place:'British'}
  return newsSignal(gaps,item,{facts,text:'Example Mutual disclosed a data breach.'},'English')
 }
 assert.equal(add('invalid.example','Headline',false),false)
 assert.equal(add('wrong.example','Headline',true,'Brokerage'),false)
 assert(add('first.example','News'))
 assert(!reconcile(gaps,null,t))
 assert(add('second.example','London'))
 assert(reconcile(gaps,null,t))
 const cases=publicCases(gaps)
 assert.equal(cases.length,1)
 assert(isTracked(cases[0])&&!isBank(cases[0])&&cases[0].websiteOnly)
 assert.equal(gaps.exec('SELECT notice FROM v_cases').toArray()[0].notice,null)
 assert(!reconcile(gaps,{events:cases,articles:[]},t))
 findGaps(gaps,{events:cases},t)
 assert.equal(gaps.exec('SELECT count(*) n FROM gap_names').toArray()[0].n,0)
 console.log('Automatic coverage gap search, financial evidence checks, map eligibility and backfill isolation passed.')
}
