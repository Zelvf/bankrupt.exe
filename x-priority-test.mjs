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
sql.exec('INSERT INTO discussion_start VALUES(1,?)',now-1)
for(const slot of [now,now+10800000]){
 const options=await discussionCandidates(desk,now-1,slot)
 assert(options.length>0&&options.every(i=>/\bbanks?\b/i.test(i.plain)))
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
assert.match(bulletin.text,/^🚨 BREAKING: REPORTS OF A DATA BREACH AND A SERVICE DISRUPTION ACROSS 2 COUNTRIES\n\n🇨🇦 Canada\nA bank/u)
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
assert.equal(bulletin.text.match(/BREAKING/g).length,1)
const stories=[
 {item:{cc:'CA',kind:'verified'},text:'Maple Bank disclosed a cyberattack.'},
 {item:{cc:'IN',kind:'verified'},text:'River Bank disclosed a ransomware attack.'},
 {item:{cc:'BR'},text:'Sol Bank paused mobile banking.'},
 {item:{cc:'BR'},text:'Forest Bank has an outage.'}
]
const header=items=>roundup(items,now).text.split('\n')[0]
assert.equal(header(stories),'🚨 BREAKING: BANKS ACROSS 3 COUNTRIES HIT BY CYBERATTACKS AND SERVICE DISRUPTIONS')
assert.doesNotMatch(header(stories.slice(2)),/cyber|countries/i)
assert.doesNotMatch(header([{item:{cc:'IN'},text:'A bank denies a cyberattack.'},stories[2]]),/cyberattack|hit by/i)
assert.doesNotMatch(header([{item:{cc:'IN'},text:'A bank may have suffered a cyberattack.'},stories[2]]),/hit by/i)

const prompt={phase:'discussion',topic:'Transfer delays',heading:'Who pays when a bank transfer stalls?',text:'Imagine a bank pauses transfers. Should it cover late fees?'}
assert.equal(headline(prompt,now),prompt.heading+'\n\n'+prompt.text)
assert.equal(headline({...prompt,heading:undefined},now),prompt.topic+'\n\n'+prompt.text)
assert.equal(headline({...prompt,text:'x'.repeat(255)},now),'x'.repeat(255))

assert.match(bulletin.text,/\?$/)
assert.match(single({item:prompt}),/^🚨 DISCUSSION: WHO PAYS WHEN A BANK TRANSFER STALLS\?\n\nImagine a bank pauses transfers\.\n\nShould it cover late fees\?$/)
assert.match(single({item:{...prompt,poll:{}}}),/^🚨 POLL: /)
const outage={item:{source:article},text:'🚨 BREAKING 🇮🇳 India\n\nA bank has reportedly paused transfers.'}
assert.match(single(outage,0),/^🚨 BREAKING: BANKING ACCESS\n\n🇮🇳 India[\s\S]*reportedly paused transfers\.\n\nYour pay[\s\S]*\?\n\nhttps:/)
assert.notEqual(single(outage,0),single(outage,1))
assert.doesNotMatch(single({item:{source:'https://x.com/a/status/123'},text:'A bank denies a breach.'},0),/BREAKING|x\.com|password/i)
import {closingPair} from './x-impact.mjs'
const pair={live:'Who covers the late fee when your transfer stalls?',daily:'What backup do you have when rent is due and your bank is offline?'}
const writer=(answer,approved)=>({run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).avoid?answer:{approved})})})
assert.deepEqual(await closingPair(writer(pair,true),'Transfer delays',[]),pair)
assert.equal(await closingPair(writer(pair,false),'Transfer delays',[]),undefined)
assert.equal(await closingPair(writer(pair,true),'Transfer delays',[pair.live]),undefined)
assert.equal(await closingPair(writer({...pair,live:'My money is stuck in this bank. Where is my rent?'},true),'Transfer delays',[]),undefined)
assert.match(single(outage,1,pair.live),/Who covers the late fee/)
assert.match(roundup(stories,now,0,pair.live).text,/Who covers the late fee when your transfer stalls\?$/)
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
 assert.equal(storyArt({phase:'discussion',heading:'Who pays for failed transfers?',plain:'Should banks cover missed rent payments during a banking outage?',stamp:now},'').headline,'Who pays for failed transfers?')
 assert.equal(art.stories.length,3)
 assert.equal(art.more,1)
 assert.deepEqual(art.stories[0],{codes:['KE'],bank:'Bank of India',summary:'Some transfers reportedly suspended'})
 assert.equal(art.stories[1].summary,'Data breach reported')
 assert.equal(art.stories[2].summary,'Claim disputed')
 assert.doesNotMatch(JSON.stringify(art),/30[ -]?min|roundup|Germany|\?/i)
 assert.doesNotMatch(text,/30[ -]?min|roundup/i)
 assert.match(text,/Test Bank restored card payments/)
 const pair={...group[1],item:{...group[1].item,customers:12456}}
 const caption=single(pair,0,'How will people in Spain get notified?')
 const graphic=storyArt(pair.item,caption)
 assert.deepEqual(graphic.codes,['GB'])
 assert.match(graphic.headline,/Spring Bank .*Data breach reported .*12,456 customers affected/)
 assert.ok(graphic.headline.length<caption.length)
 assert.doesNotMatch(graphic.headline,/30[ -]?min|roundup|Spain|\?|https:/i)
 console.log('Short single and grouped image copy, qualifiers, figures and all reported countries passed.')
}
