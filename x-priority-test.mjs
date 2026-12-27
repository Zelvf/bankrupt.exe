import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {available,rankNews,headline,filmRoom,dayStart,gap} from './x-priority.mjs'
import {storyArt,places} from './art/story.mjs'
import {recapArt} from './film/daily.mjs'
import {compose} from './film/score.mjs'
import {initPublication} from './x-publication.mjs'
import {discussionCandidates} from './discussions.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initPublication(sql)
const now=Date.parse('2026-12-26T12:00:00Z')
let calls=0
const env={X_EDITORIAL:'selective',X_DISCUSSIONS:'three-hour',AI:{run:async()=>{
 calls++
 return {response:'[0,85,95,95]'}
}}}
const desk={sql,env}
const news=['A single customer reports a delay.','A bank reports a data breach.','A bank discloses a nationwide outage.','Reports suggest a nationwide outage.'].map((plain,k)=>({plain,text:plain,incident:String(k),stamp:now,phase:'incident',kind:k===2?'verified':'breaking'}))
const ranked=await rankNews(desk,news,now)
assert.deepEqual(ranked.map(i=>i.incident),['2','3','1'])
assert.deepEqual(ranked.map(i=>i.urgent),[true,false,false])
await rankNews(desk,news,now+60000)
assert.equal(calls,1)
assert.equal(headline(news[3],now),'🚨 BREAKING\n\nReports suggest a nationwide outage.')
assert(!headline(news[3],now+3600001).includes('BREAKING'))
assert.equal(storyArt(news[1],news[1].text).symbol,'files')
assert.equal(storyArt(news[2],news[2].text).symbol,'pulse')
assert.equal(storyArt({...news[1],poll:{}},''),undefined)
assert.deepEqual(places({},'🇮🇳 India and Canada https://example.test/brazil'),['IN','CA'])
assert.deepEqual(places({},'A bank asks us to check a payment.'),[])
assert.deepEqual(places({},'🇸🇬 Singapore · Bank of China reports an outage.'),['SG'])
assert.deepEqual(places({},'🇫🇷 🇩🇪'),['FR','DE'])
{
 const {bankPost,publicationPlaces}=await import('./x-flags.mjs')
 const {resurfaced}=await import('./fresh.mjs')
 const {earlyCandidate}=await import('./early-x.mjs')
 const {alertFilm}=await import('./film/alerts.mjs')
 const {queueAlerts,initAlerts}=await import('./research-alerts.mjs')
 const {updatesForNews}=await import('./live-news.mjs')
 const {initNews}=await import('./news.mjs')
 const {initVerification}=await import('./verification.mjs')
 db.exec('SAVEPOINT geography')
 initAlerts(sql);initNews(sql);initVerification(sql)
 const text='BDD News says Grameen Bank branches were attacked and Bangladesh’s central bank kept digital banking limits after a cyberattack.'
 const lead={post:'4131',gid:'4131',kind:'Cyber incident',lane:'Unverified lead',published:now-1000,seen:now,
  byline:'NBCNews',original:true,edited:true,reportCountries:['JP','CN','BD','US','IN'],copy:{text,label:'alert',reason:'attribution'}}
 queueAlerts(sql,[lead],now)
 const [story]=updatesForNews(sql,now)
 assert.equal(story.cc,'BD')
 assert.equal(story.reportCountries,undefined)
 const item=earlyCandidate(sql.exec("SELECT gid,body,'4131' AS post FROM alert_copy WHERE gid='4131'").toArray()[0],now)
 assert.deepEqual(item.art.codes,['BD'])
 const caption=bankPost(text,{cc:item.art.codes[0]})
 assert.match(caption,/🇧🇩 Bangladesh/)
 assert.deepEqual(places(item,caption),['BD'])
 assert.equal(alertFilm(item).art.iso,'BD')
 assert.deepEqual(publicationPlaces('Japanese newspaper reports that a Chinese hacker hit South Korean banks.',['JP','CN','KR']),['KR'])
 assert.deepEqual(publicationPlaces('French media report banking outages.',['FR']),[])
 assert.deepEqual(publicationPlaces('Transfers suspended at banks across Kenya and Uganda.',['HK','KE','UG']),['KE','UG'])
 assert.equal(resurfaced('AU Small Finance Bank disclosed a possible data leak in November through a third-party platform.',now),true)
 assert.equal(resurfaced('Nine suspects faced charges in November over a cyberattack.',now),true)
 assert.equal(resurfaced('Police arrested five more suspects over the October heist at Central Bank of India.',now),false)
 assert.equal(resurfaced('A bank says customer data may have been exposed.',now),false)
 db.exec('ROLLBACK TO geography; RELEASE geography')
}
sql.exec('INSERT INTO discussion_start VALUES(1,?)',now-1)
assert.deepEqual(await discussionCandidates(desk,now-1,Date.parse('2026-12-26T20:15:00Z')),[])
for(const slot of [Date.parse('2026-12-27T08:15:00Z'),Date.parse('2026-12-28T08:15:00Z')]){
 const options=await discussionCandidates(desk,now-1,slot)
 assert(options.length>0&&options.every(i=>i.poll?.duration_minutes===7200&&i.plain.endsWith('?')&&/\bbanks?\b/i.test(i.plain)))
}
for(const id of ['a','b']){
 assert(filmRoom(sql,now))
 sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES(?,?,'sent')",id,now)
 sql.exec("INSERT INTO hourly_movies(incident,created,state) VALUES(?,?,'sent')",id,now)
}
assert(!filmRoom(sql,now))
assert(filmRoom(sql,dayStart(now)+86400000))
assert(!available(sql,now+gap-1))
assert(available(sql,now+gap))
assert(available(sql,now+60000,true))
assert(!available(sql,now+59999,true))
assert.equal(recapArt([{text:'Unknown location'}],'26 DEC 2026',0).cards[0].location,null)
const art=recapArt([{cc:'US',name:'Sample Bank',text:'Sample Bank — Services restored.'}],'26 DEC 2026',1)
assert.equal(compose(art).duration,19)
assert.equal(art.cards.length,1)
import {editionClock,expectedFrames} from './film/timing.mjs'
for(const [count,duration] of [[1,19],[2,26],[3,33],[10,82],[20,120],[55,120]]){
 const clock=editionClock(count)
 assert.equal(clock.duration,duration)
 assert.equal(clock.markers.length,count+3)
 assert.equal(expectedFrames({adaptive:true,cards:Array(count)}),duration*24)
}
assert.equal(art.cards[0].place,"United States")
console.log('Selective ranking, timing, image selection, discussion keywords, daily limits and 19-second recap passed.')

import {entry,single,roundup,inWindow} from './x-roundup.mjs'
assert(inWindow(now-gap,now))
assert(!inWindow(now-gap-1,now))
assert(!inWindow(now,now))
const bulletin=roundup([{item:{cc:'CA'},text:'🚨 BREAKING 🇨🇦 Canada\n\nA bank reports a breach.'},{item:{cc:'IN'},text:'🇮🇳 India · A bank reports an outage.'}],now)
assert.deepEqual(bulletin.art.codes,['CA','IN'])
assert.equal(bulletin.art.cover.middle,bulletin.text.split('\n\n')[1].replace('🇨🇦 ',''))
assert.match(bulletin.text,/^🚨 BREAKING: A BANK REPORTS A BREACH 🚨\n\n🇨🇦 [^\n]+\n\nA bank reports a breach\.\n\n🚨 BREAKING: A BANK REPORTS AN OUTAGE 🚨\n\n🇮🇳 /u)
assert.doesNotMatch(bulletin.text,/UTC|roundup|🏦/i)
for(const host of ['x.com','mobile.twitter.com','t.co','www.x.com','x.com.']){
 const url='https://'+host+'/account/status/123'
 assert.equal(entry('Example Bank disclosed a breach.\n\n'+url,{source:url}),'Example Bank disclosed a breach.')
}
const article='https://example.org/news'
assert.equal(entry('A report.\n'+article,{source:article}),'A report.\n'+article)
assert.match(entry('A report.',{kind:'verified',customers:12345}),/12,345/)
const reviewed='Example Bank says a disruption affected mobile transfers while branches continued processing payments.'
assert.equal(entry('Example Bank disclosed a disruption.',{org:'Example Bank',reviewed}),reviewed)
assert.equal(bulletin.text.match(/BREAKING/g).length,2)
const stories=[
 {item:{cc:'CA',kind:'verified'},text:'Maple Bank disclosed a cyberattack.'},
 {item:{cc:'IN',kind:'verified'},text:'River Bank disclosed a ransomware attack.'},
 {item:{cc:'BR'},text:'Sol Bank paused mobile banking.'},
 {item:{cc:'BR'},text:'Forest Bank has an outage.'}
]
const header=items=>roundup(items,now).text.split('\n')[0]
assert.equal(header(stories),'🚨 BREAKING: MAPLE BANK DISCLOSED A CYBERATTACK 🚨')
assert.equal(roundup(stories,now).text.match(/^🚨 BREAKING:/gmu).length,stories.length)
assert.doesNotMatch(header(stories.slice(2)),/cyber|countries/i)
assert.match(header([{item:{cc:'IN'},text:'A bank denies a cyberattack.'},stories[2]]),/denies a cyberattack/i)
assert.doesNotMatch(header([{item:{cc:'IN'},text:'A bank may have suffered a cyberattack.'},stories[2]]),/hit by/i)

const prompt={phase:'discussion',topic:'Transfer delays',heading:'Who pays when a bank transfer stalls?',text:'Imagine a bank pauses transfers. Should it cover late fees?'}
assert.equal(headline(prompt,now),prompt.text)
assert.equal(headline({...prompt,heading:undefined},now),prompt.text)
assert.equal(headline({...prompt,text:'x'.repeat(255)},now),'x'.repeat(255))

assert.deepEqual(bulletin.text.split('\n\n').filter((_,i)=>i%3===2),['A bank reports a breach.','A bank reports an outage.'])
assert.equal(single({item:prompt}),prompt.text)
const assessment='A bank should measure how long account recovery actually takes.'
assert.equal(single({item:{...prompt,plain:assessment}}),assessment)
assert.match(single({item:{...prompt,poll:{}}}),/^🚨 POLL: /)
const outage={item:{source:article},text:'🚨 BREAKING 🇮🇳 India\n\nA bank has reportedly paused transfers.'}
const plainOutage='🚨 BREAKING: A BANK HAS REPORTEDLY PAUSED TRANSFERS 🚨\n\n🇮🇳 INDIA · TRANSFER PAUSE REPORTED.\n\nA bank has reportedly paused transfers.\n\n'+article
assert.equal(single(outage),plainOutage)
assert.doesNotMatch(single({item:{source:'https://x.com/a/status/123'},text:'A bank denies a breach.'}),/BREAKING|x\.com|password|\?/i)
const stale='Who covers the late fee when your transfer stalls?'
assert.equal(single(outage,1,stale),plainOutage)
assert.equal(roundup(stories,now,0,stale).text,roundup(stories,now).text)
assert.doesNotMatch(roundup(stories,now).text,/\?/)
assert.match(single({item:{...prompt,poll:{}}}),/Should it cover late fees\?$/)
const lower=[69,55,0,70,85,10].map((score,i)=>({incident:'tier'+i,phase:i===1?'restored':'incident',stamp:now,plain:'Sample Bank paused transfers.',text:'Sample Bank paused transfers.',kind:'article'}))
const tiers=await rankNews({sql,env:{AI:{run:async()=>({response:'[69,55,0,70,85,10]'})}}},lower,now)
assert.deepEqual(tiers.map(i=>i.score),[85,70,55,69,10])
assert(headline(lower[0],now).includes('BREAKING'))
assert(headline(lower[3],now).includes('BREAKING'))
assert(!tiers.some(i=>i.urgent))

for(const phase of ['scope','restored','national','correction']){
 const item={phase,stamp:now,plain:'Example Bank restored service.',text:'🚨 UPDATE Example Bank restored service.'}
 const text=headline(item,now)
 assert.match(single({item,text}),/^🚨 BREAKING: /)
 assert.doesNotMatch(text,/UPDATE/)
 assert(!headline(item,now+3600001).includes('BREAKING'))
}

// Only web articles enter the scoring model. Rank repeated, screened Kratos
// coverage within its original half hour without changing severity or urgency.
import {receiveMentions,kratosStatus} from './kratos-rank.mjs'
const mention=(n,gid='501',published=now-1000)=>({root:String(n),post:String(n),gid,published})
const fromX=(name,gid,phase='incident',stamp=now-1000)=>({
 incident:'social:'+gid,kind:'social',source:'post:'+gid,kratosGroup:gid,phase,stamp,subject:name,
 plain:name+' reportedly disclosed a data breach affecting customers.'
})
const waves=()=>[fromX('North Bank','502'),fromX('Maple Bank','501')]
const rate=async()=>rankNews(desk,waves(),now)
const beforeCalls=calls
receiveMentions(sql,[mention(501),mention(502,'502')],now)
assert.equal((await rate())[0].rating,70)
receiveMentions(sql,[mention(503),mention(503),mention(504,'501',now-gap-1),mention(505,'501',now)],now)
assert.equal((await rate())[0].rating,73)
receiveMentions(sql,[mention(506),{...mention(503),post:'507'}],now)
assert.deepEqual((await rate()).map(i=>[i.kratosGroup,i.score,i.rating]),[['501',70,76],['502',70,70]])
assert.equal(kratosStatus(sql,now).topRating,76)
receiveMentions(sql,[{...mention(503),post:'507',published:0},mention(503),{...mention(503),post:'507'}],now)
assert.equal((await rate())[0].rating,73)
receiveMentions(sql,[{...mention(503),post:'508'},...Array.from({length:7},(_,i)=>mention(520+i))],now)
const hot=(await rate())[0]
assert.equal(hot.rating,97)
assert.equal(hot.score,70)
assert.equal(hot.urgent,false)
assert.equal(calls,beforeCalls)
const mixed=await rankNews({sql,env:{AI:{run:async(_,r)=>{
 const input=JSON.parse(r.messages[1].content)
 assert.deepEqual(input.map(i=>i[0]),['article'])
 return {response:'[70]'}
}}}},[...waves(),{...fromX('Maple Bank','610'),kind:'article',incident:'article:maple',source:'https://example.org/maple'},
 fromX('Maple Bank','611','restored'),fromX('Maple Bank','612','incident',now)],now)
assert.equal(mixed[0].kind,'article')
assert.equal(mixed[0].rating,97)
assert.equal(mixed.find(i=>i.kratosGroup==='611').rating,70)
assert.equal(mixed.find(i=>i.kratosGroup==='612').rating,70)
console.log('Kratos volume ranking passed for multiple posts, edits, removals, independent windows, recovery and matching news.')

// The graphic explains the news, with geography from the report only.
{
 const group=[
  ['KE','Kenya','Bank of India','has reportedly suspended some transfers.'],
  ['GB','United Kingdom','Spring Bank','was affected by a data breach, according to multiple reports.'],
  ['CA','Canada','North Bank','denies a claim that an attack exposed customer data across all of its retail banking services.'],
  ['BR','Brazil','Test Bank','restored card payments.']
 ].map(([cc,country,org,detail])=>{
  const flag=[...cc].map(k=>String.fromCodePoint(127397+k.charCodeAt(0))).join('')
  const plain=org+' '+detail
  return {item:{cc,org,plain,stamp:now,kind:'verified',phase:'incident'},text:'🚨 BREAKING '+flag+' '+country+'\n\n'+plain}
 })
 const {art,text}=roundup(group,now,0,'What should customers in Germany ask next?')
 assert.deepEqual(art.codes,['KE','GB','CA','BR'])
 assert.equal(storyArt({phase:'discussion',heading:'Who pays for failed transfers?',plain:'Should banks cover missed rent payments during a banking outage?',stamp:now},''),undefined)
 assert.equal(art.cover.institution,'Bank of India')
 assert.equal(art.cover.event,'SOME TRANSFERS PAUSED')
 assert.equal(art.cover.amount,'')
 assert.doesNotMatch(JSON.stringify(art),/Spring Bank|North Bank|Test Bank/)
 for(const org of ['Spring Bank','North Bank','Test Bank'])assert.ok(text.includes(org))
 assert.doesNotMatch(JSON.stringify(art),/30[ -]?min|roundup|Germany|\?/i)
 assert.doesNotMatch(text,/30[ -]?min|roundup|Germany|\?/i)
 assert.match(text,/Test Bank restored card payments/)
 const pair={...group[1],item:{...group[1].item,customers:12456}}
 const caption=single(pair,0,'How will people in Spain get notified?')
 const graphic=storyArt(pair.item,caption)
 assert.deepEqual(graphic.codes,['GB'])
 assert.doesNotMatch(caption,/Spain|\?/i)
 assert.match(graphic.headline,/AFFECTED CUSTOMERS AT 12,456/)
 assert.ok(graphic.headline.length<caption.length)
 assert.doesNotMatch(graphic.headline,/30[ -]?min|roundup|Spain|\?|https:/i)
 console.log('Short single and grouped image copy, qualifiers, figures and all reported countries passed.')
}

// Original, edited BSC News reporting gets an impact score. A byline is
// neither an official bank notice nor independent verification of the event.
{
 const {earlyCandidate}=await import('./early-x.mjs')
 const gid='2136680907277009266'
 const cimb='Malaysian bank CIMB has cut its default online transfer limit by 80% as cyberattacks spread.'
 const make=(text=cimb,overrides={})=>earlyCandidate({gid,post:gid,body:JSON.stringify({
  text,byline:'BSCNews',original:true,bank:'CIMB',edited:true,reason:'attribution',label:'alert',
  kind:'Service notice',lane:'Service notice',published:now-1000,...overrides
 })},now)
 const rate=async(text,extra)=> (await rankNews(desk,[{...make(text,extra),kratosGroup:gid}],now))[0]
 const before=calls
 const item=await rate(cimb,{byline:'bscnews',reason:'notice'})
 assert.equal(item.verifiedSource,'BSCNews')
 assert.equal(item.official,false)
 assert.equal(item.phase,'service')
 assert.match(headline(item,now),/^🚨 BREAKING\n\nBSC News reports that Malaysian bank CIMB has cut its default online transfer limit by 80%/)
 assert.deepEqual([item.score,item.rating,item.urgent],[85,85,true])
 const attributed='CIMB reportedly cut the default online transfer limit by 80%.'
 for(const extra of [{byline:'BSCNewsUpdate'},{original:false},{original:undefined},{published:now-3600001}]){
  assert.equal((await rate(attributed,extra)).score,70)
 }
 for(const byline of ['NBCNews','MarioNawfal']){
  const trusted=await rate(attributed,{byline})
  assert.equal(trusted.verifiedSource,byline)
  assert.equal(trusted.urgentVideo,true)
 }
 const watcher=await rate(attributed,{byline:'watcherguru',reason:'notice'})
 assert.deepEqual([watcher.verifiedSource,watcher.score,watcher.official],['WatcherGuru',85,false])
 for(const authorType of ['business','government']){
  const org=await rate(attributed,{byline:'SampleOrg',authorType})
  assert.deepEqual([org.verifiedSource,org.score,org.official],['SampleOrg',85,false])
  assert.equal((await rate(attributed,{byline:'SampleOrg',authorType,original:false})).score,70)
 }
 assert.equal((await rate(attributed,{byline:'SampleOrg',authorType:'blue'})).score,70)
 assert.equal(make(attributed,{byline:'invalid handle',authorType:'business'}),undefined)
 const notice='Maybank says it has suspended online transfers as a precaution.'
 const bank={byline:'MyMaybank',bank:'Maybank',reporter:'MyMaybank',reason:'notice'}
 const direct=await rate(notice,bank)
 assert.deepEqual([direct.verifiedSource,direct.score,direct.official],['MyMaybank',85,true])
 for(const extra of [{original:undefined},{reporter:'HSBC_UK'},{bank:'CIMB'}]){
  const other=await rate(notice,{...bank,...extra})
  assert.deepEqual([other.verifiedSource,other.score,other.official],[undefined,70,true])
 }
 assert.equal(make(attributed,{lane:'Check claim'}),undefined)
 assert.equal(make(attributed,{edited:false}),undefined)
 assert.equal(make(attributed,{published:now-6*3600000}),undefined)
 for(const [text,expected,urgent=true] of [
  ['CIMB reportedly alerted customers about ATM security.',80],
  ['CIMB denies reports of a nationwide banking outage.',80],
  ['CIMB reportedly planned a nationwide service disruption.',80,false],
  ['CIMB reports on its 2016 nationwide banking outage.',80,false],
  ['CIMB reportedly restored online banking after a nationwide outage.',80],
  ['CIMB reportedly disclosed a customer data breach.',90],
  ['CIMB reports a widespread online banking outage.',90],
  ['CIMB reports a nationwide online banking outage.',95]
 ]){
  const story=await rate(text)
  assert.deepEqual([story.score,story.urgent],[expected,urgent],text)
 }
 receiveMentions(sql,[mention(gid,gid),mention(901,gid),mention(901,gid),mention(902,gid)],now)
 const popular=await rate(attributed)
 assert.deepEqual([popular.score,popular.reportCount,popular.rating,popular.urgent],[85,3,91,true])
 const disputed=await rate('CIMB reportedly disputes a claim of a nationwide banking outage.')
 assert.deepEqual([disputed.score,disputed.rating,disputed.urgent],[80,86,false])
 receiveMentions(sql,[{...mention(gid,gid),post:'2136680907277009267'}],now)
 const superseded=await rate(attributed)
 assert.deepEqual([superseded.score,superseded.rating,superseded.urgent],[70,76,false])
 assert.equal(calls,before)
 console.log('BSC News original source, impact, freshness, nonofficial attribution and unique post ratings passed.')
}

// A failed daily video leaves the rest of its half-hour available for one
// ordinary story. A weekly video never claims the ordinary half-hour.
{
 const {dailyBrief,queueDaily,recapPending,remember}=await import('./film/daily.mjs')
 const {advanceFilm}=await import('./film/jobs.mjs')
 const hour=3600000,midnight=Date.parse('2027-01-03T23:00:00Z'),since=midnight-8*24*hour
 const morning=midnight+8*hour,stamp=midnight-2*hour
 const desk={sql,env:{X_PUBLICATION_ONGOING:'Bankruptexe:ongoing',X_EDITORIAL:'selective',
  STUDIO:{run:async()=>Response.json({state:'failed'})}},ctx:{storage:{transactionSync:fn=>fn()}}}
 db.exec('SAVEPOINT recap; CREATE TABLE IF NOT EXISTS alert_copy(gid TEXT PRIMARY KEY,body TEXT); CREATE TABLE IF NOT EXISTS v_signals(link TEXT PRIMARY KEY,body TEXT)')
 sql.exec('INSERT INTO daily_start VALUES(1,?)',since)
 sql.exec("INSERT INTO news_x_setting VALUES(1,'owner',?,1,NULL)",since)
 sql.exec("INSERT INTO news_x(incident,source,attempted,state,remote) VALUES('social:121','post:121',?,'sent','123')",stamp)
 sql.exec("INSERT INTO wire_log VALUES('social:121','centralbankofindia','scope','social',?,'[]')",stamp)
 const plain='Police in India reportedly made five more arrests in the ₹13.96 crore cyber heist at Central Bank of India.'
 const item={incident:'social:121',kind:'social',phase:'scope',subject:'Central Bank of India',plain,score:85}
 const followup={item,text:'🚨 BREAKING\n\n'+plain}
 assert.equal(single(followup),'🚨 BREAKING: ARRESTS REPORTED IN INDIA 🚨\n\n🇮🇳 FIVE MORE ARRESTS REPORTED.\n\n'+plain)
 assert.match(roundup([followup,outage],stamp).text.split('\n')[0],/ARRESTS/)
 remember(sql,item,stamp)
 sql.exec("UPDATE daily_copy SET body=json_set(body,'$.live',?,'$.daily',?)",stale,stale)
 for(const weekly of [true,false]){
  const result=dailyBrief(sql,midnight,null,weekly)
  assert.match(result.caption,/ARRESTS REPORTED/)
  assert.doesNotMatch(result.caption,/\?/)
  assert.match(result.art.cards[0].text,/INR 13\.96 crore/)
  assert.equal(result.art.weekly,weekly)
 }
 assert.equal(recapPending(desk,midnight,since),true)
 assert.ok((await queueDaily(desk,midnight+120000)).queued)
 assert.equal(available(sql,midnight+180000),false)
 await advanceFilm(desk,midnight+180000)
 assert.equal(sql.exec("SELECT state FROM news_x WHERE incident LIKE 'recap:%'").toArray()[0].state,'preparation failed')
 assert.equal(recapPending(desk,midnight+240000,since),false)
 assert.equal(available(sql,midnight+240000),true)
 assert.equal(await queueDaily(desk,midnight+240000),undefined)
 for(const t of [midnight+240000,morning]){
  sql.exec("INSERT INTO news_x(incident,source,attempted,state,remote) VALUES(?,?,?,'sent','111')",'regular:'+t,'site:'+t,t)
  assert.equal(available(sql,t+60000),false)
 }
 assert.equal(recapPending(desk,morning,since),false)
 assert.match((await queueDaily(desk,morning)).queued,/^recap:week:/)
 db.exec('ROLLBACK TO recap; RELEASE recap')
 console.log('Daily fallback, weekly independence, INR rendering and legacy caption suppression passed.')
}
