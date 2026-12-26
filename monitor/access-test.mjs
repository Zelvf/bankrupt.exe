import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {rules} from './x-rules.mjs'
import {screen,initScreen} from './screen.mjs'
import {initRelay,flush} from './relay.mjs'
import {skip,queries,connected,initRecovery} from './recovery.mjs'
import {initLeads,ingest} from './x-leads.mjs'
import {initTelegram} from '../telegram.mjs'
import {queueAlerts} from '../research-alerts.mjs'
import {updatesForNews} from '../live-news.mjs'
import {accessBanks} from '../account-access.mjs'
import {liveReports} from '../reports.mjs'
import {moreCandidates} from '../x-wire.mjs'
import {enablePublishedLinks} from '../published-links.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initScreen(sql);initLeads(sql);initRelay(sql);initRecovery(sql);initTelegram(sql)
const now=Date.now(),filters=rules('pilot').slice(0,33),rule=filters.at(-1),old=filters.slice(0,-1)
enablePublishedLinks(sql,now-60000)
assert.equal(rule.tag,'k2t.access')
assert.match(rule.value,/lang:en -from:Bankruptexe -is:retweet -is:reply$/)
assert.deepEqual(queries(filters).slice(0,queries(old).length),queries(old))
sql.exec('UPDATE recovery SET version=?,beat=?',JSON.stringify(old),now-5000)
connected({sql,recoveryEnabled:true},filters,now)
assert.equal(sql.exec('SELECT * FROM gaps').toArray().length,0)
const matches=(query,text)=>Array.from(query.matchAll(/\(([^()]+)\)/g),m=>m[1].split(' OR ').some(x=>text.toLowerCase().includes(x.replaceAll('"','').toLowerCase()))).every(Boolean)
const post='Thousands of customers can not access their bank accounts Chase, Bank of America, Wells Fargo and potentially other US banks. WHAT IS GOING ON?'
const names=['Bank of America','JPMorgan Chase','Wells Fargo']
for(const text of [post,'Chase customers cannot log in','Wells Fargo users unable to access accounts','HSBC customers locked out of mobile banking',"Thousands of Chase customers can't access their money",'Nationwide banking outage for customers of HDFC Bank']){
 assert.ok(matches(rule.value,text)&&queries([rule]).some(x=>matches(x.query,text)),text)
 assert.ok(accessBanks(text),text)
}
assert.deepEqual(accessBanks(post),names)
for(const text of ['I cannot access my Chase account','Chase customers locked out during scheduled maintenance','Customers unable to access accounts after a cyberattack at HSBC','Thousands of users locked out of social media','Chase customers report outage resolved'])assert.equal(accessBanks(text),undefined)
assert.ok(skip({id:'1',author_id:'99'},'99'))
const packet=(id,text,ref)=>({data:{id:String(id),text,created_at:new Date(now-1000).toISOString(),referenced_tweets:ref?[{type:ref}]:[]},matching_rules:[rule]})
let verdict='ACCESS',calls=0
const desk={sql,env:{AI:{run:async(_,req)=>{
 assert.match(req.messages[0].content,/ACCESS —/)
 return {response:verdict}
}},ALERTS:{async accept(items,evidence){
 calls+=items.length
 assert.deepEqual(evidence,[])
 assert.ok(!JSON.stringify(items).includes('Thousands'))
 return {ack:queueAlerts(sql,items,now),groupReady:true,privateReady:true}
}}}}
for(const ref of ['retweeted','replied_to'])assert.equal(await screen(desk,packet(99,post,ref),now),undefined)
async function review(packet){
 const code=await screen(desk,packet,now)
 if(code)ingest(sql,packet,now,code)
 await flush(desk)
 return code
}
assert.equal(await review(packet(1,post)),'ACCESS')
assert.equal(await review(packet(1,post)),undefined)
verdict='INCIDENT'
assert.equal(await review(packet(2,'Wells Fargo, Chase and Bank of America customers cannot log in','quoted')),'ACCESS')
assert.equal(calls,1)
const rows=updatesForNews(sql,now)
assert.equal(rows.length,1)
assert.equal(rows[0].title,names.join(', ')+' · Reported account access problems')
assert.equal(rows[0].link,'https://x.com/i/status/1')
assert.equal(rows[0].cc,'US')
assert.equal(rows[0].unconfirmed,true)
assert.equal(liveReports(rows,[],{},{},{},false,now).filter(r=>r.link===rows[0].link).length,1)
assert.equal(updatesForNews(sql,now+86400000).length,0)
assert.equal(sql.exec('SELECT * FROM research_alerts').toArray().length,0)
assert.deepEqual(moreCandidates(sql,now-60000,now),[])
verdict='UNCLEAR'
assert.equal(await review(packet(3,post)),'UNCLEAR')
assert.equal(calls,1)
console.log('Account access stream and recovery, review, deduplication, source link, expiry and separation from attack evidence and automatic posts passed.')
