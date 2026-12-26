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
const news=['A single customer reports a delay.','A bank reports a data breach.','A bank discloses a nationwide outage.','Reports suggest a nationwide outage.'].map((plain,k)=>({plain,text:plain,incident:String(k),stamp:now,phase:'incident',kind:k===2?'verified':'social'}))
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
assert.equal(recapArt([{text:'Unknown location'}],'26 DEC 2026',0),undefined)
const art=recapArt([{cc:'US',name:'Sample Bank',text:'Sample Bank — Services restored.'}],'26 DEC 2026',1)
assert.equal(compose(art).duration,19)
assert.equal(art.motion.length,3)
assert(art.motion.every(x=>x.length===6))
console.log('Selective ranking, timing, image selection, discussion keywords, daily limits and 19-second recap passed.')

import {entry,roundup,inWindow} from './x-roundup.mjs'
assert(inWindow(now-gap,now))
assert(!inWindow(now-gap-1,now))
assert(!inWindow(now,now))
const bulletin=roundup([{item:{cc:'CA'},text:'🚨 BREAKING 🇨🇦 Canada\n\nA bank reports a breach.'},{item:{cc:'IN'},text:'🇮🇳 India · A bank reports an outage.'}],now)
assert.deepEqual(bulletin.art.codes,['CA','IN'])
assert.match(bulletin.text,/^🚨 BREAKING: Reports of a data breach and a service disruption across 2 countries\.\n\n🇨🇦 Canada\nA bank/u)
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
assert.equal(header(stories),'🚨 BREAKING: Banks across 3 countries hit by cyberattacks and service disruptions.')
assert.doesNotMatch(header(stories.slice(2)),/cyber|countries/)
assert.doesNotMatch(header([{item:{cc:'IN'},text:'A bank denies a cyberattack.'},stories[2]]),/cyberattack|hit by/)
assert.doesNotMatch(header([{item:{cc:'IN'},text:'A bank may have suffered a cyberattack.'},stories[2]]),/hit by/)

const prompt={phase:'discussion',topic:'Transfer delays',heading:'Who pays when a bank transfer stalls?',text:'Imagine a bank pauses transfers. Should it cover late fees?'}
assert.equal(headline(prompt,now),prompt.heading+'\n\n'+prompt.text)
assert.equal(headline({...prompt,heading:undefined},now),prompt.topic+'\n\n'+prompt.text)
assert.equal(headline({...prompt,text:'x'.repeat(255)},now),'x'.repeat(255))
