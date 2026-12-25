import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initScreen,screen,stats} from './screen.mjs'
import {rules} from './x-rules.mjs'
import {ingest,initLeads} from './x-leads.mjs'
import {flush,initRelay} from './relay.mjs'
import {marketSummary,marketFacts} from '../market-brief.mjs'
import {queueAlerts} from '../research-alerts.mjs'
import {initTelegram} from '../telegram.mjs'
import {xSignal} from '../verification.mjs'
import {updatesForNews} from '../live-news.mjs'
import {earlyCandidate} from '../early-x.mjs'
import {moreCandidates} from '../x-wire.mjs'
import {enablePublishedLinks} from '../published-links.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const v=db.prepare(q).all(...args)
 return {toArray:()=>v}
}}
initScreen(sql);initLeads(sql);initRelay(sql);initTelegram(sql)
const now=Date.now(),year=new Date(now).getUTCFullYear()+1
enablePublishedLinks(sql,now-10000)
const rule=rules('pilot').find(r=>r.tag==='k2t.bankwire')
assert.ok(rule.value.includes('from:BSCNews')&&rule.value.includes('cyberattacks'))
const text='A Deutsche Bank survey ranks cyberattacks as the #1 market risk for '+year+'.'
const packet=(id,body=text)=>({data:{id:String(id),text:body,created_at:new Date(now-3000).toISOString()},matching_rules:[rule]})
let verdict='OPINION',forwarded=[]
const desk={sql,env:{AI:{run:async(_,req)=>{
 if(JSON.parse(req.messages[1].content).post===text)assert.match(req.messages[0].content,/MARKET/)
 return {response:verdict}
}},ALERTS:{async accept(items){
 forwarded.push(...items)
 return {ack:queueAlerts(sql,items,now),groupReady:true,privateReady:true}
}}}}
async function test(item){
 const code=await screen(desk,item,now)
 if(code)ingest(sql,item,now,code)
 await flush(desk)
 return code
}
const one=packet(111)
assert.equal(await test(one),'MARKET')
assert.equal(await test(one),undefined)
verdict='MARKET'
assert.equal(await test(packet(112,text.replace('#1','biggest'))),'MARKET')
assert.equal(forwarded.length,1)
assert.equal(stats(sql).selected,2)
assert.equal(xSignal(sql,forwarded[0],now),false)
assert.equal(sql.exec('SELECT count(*) n FROM v_signals').toArray()[0].n,0)
const feed=updatesForNews(sql,now)
assert.equal(feed[0].label,'Market Watch')
assert.ok(!feed[0].bank&&!feed[0].cc)
assert.ok(!JSON.stringify(feed).includes(forwarded[0].copy.text))
const row=sql.exec('SELECT gid,post,body FROM research_alerts JOIN alert_copy USING(gid)').toArray()[0]
assert.equal(earlyCandidate(row,now),undefined)
sql.exec("UPDATE alert_copy SET body=json_set(body,'$.byline','BSCNews')")
const choice=moreCandidates(sql,now-10000,now)[0]
assert.equal(choice.incident,'survey:deutsche-markets-'+year)
assert.match(choice.text,/^🚨 MARKET WATCH\n\nCyberattacks ranked first.*\n\nFrom BSCNews on X$/)
assert.equal(choice.art.meta,'From BSCNews on X')
assert.equal(choice.phase,'outlook')
const share=marketFacts(packet(113,'Deutsche Bank survey shows 55% of investors cited cyberattacks as a market risk for '+year+'.'),now)
assert.equal(share.share,55)
assert.match(marketSummary(share).text,/55%/)
assert.equal(share.top,false)
for(const body of [text.replace('Deutsche Bank','my'),text.replace('market risk','risk'),text.replace('#1','second'),text.replace('#1','third'),text.replace('the #1','a top'),text.replace('cyberattacks','inflation ahead of cyberattacks'),text.replace('cyberattacks','cyberattacks behind inflation'),text.replace('survey','opinion'),text.replace(String(year),String(year-2)),text.replace('ranks','could rank'),text+' Is that true?',text+' This claim was retracted.']){
 assert.equal(marketFacts(packet(114,body),now),undefined,body)
}
assert.equal(await test(packet(115,'I think cyberattacks will affect markets.')),'UNCLEAR')
verdict='UNCLEAR'
assert.equal(await test(packet(116)),'UNCLEAR')
assert.equal(marketFacts({...one,matching_rules:[{tag:'k2t.incident'}]},now),undefined)
assert.equal(marketFacts(one,now+21600000),undefined)
assert.equal(forwarded.length,1)
console.log('Market Watch ranking, investor share, original OPINION outcome, source footer, grouping, unsupported claims and incident separation passed.')
