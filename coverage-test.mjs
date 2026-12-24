import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {activate,newsSignal,reconcile,publicCases,nextVerified} from './verification.mjs'
import {stageNews,startNews,editNews} from './news.mjs'
import {coverageReview,coverageStatus,monitorFeeds,nextCoverage} from './coverage.mjs'
import {readPDF,directFeed,routes} from './direct.mjs'
import {recoveryPlan} from './gnews.mjs'
import {reviewed} from './reviewed.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
const day=86400000,now=Date.parse('2026-12-24T18:30:00Z')
initX(sql);initLeads(sql);initTelegram(sql);activate(sql,now)
const counts={}
for(let i=0;i<960;i++){
 const p=recoveryPlan(i,now-now%day+Math.floor(i*1.5)*60000)
 if(!p)continue
 counts[p.route]=(counts[p.route]||0)+1
 assert.ok(p.from<p.until&&p.q.length<=200)
}
assert.deepEqual(counts,{'24h':96,'7d':68,'30d':68})
let next=0
function signal(org,country,title,ago=60000,other={}){
 const url='https://outlet'+(++next)+'.example/article'
 const item={title,summary:'',date:new Date(now-ago).toISOString(),source:'News '+next,link:url,
  screened:true,newDisclosure:true,lang:'en',...other}
 const answer={facts:{bank:org,name:org,country,evidence:title,category:'Intrusion',stage:'incident',
  attackDate:'2026-12-10',...other.facts},text:'🚨 '+org+' has disclosed a cyberattack against its banking service.'}
 assert.ok(newsSignal(sql,item,answer,'English'))
}
const config={chat:'123456789',token:'12345678:'+'t'.repeat(36),from:1,bot:'BankruptExeDraftsBot'}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config)}}
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const sent=[]
globalThis.fetch=async(url,opts)=>{
 assert.ok(url.endsWith('/sendMessage'))
 const body=JSON.parse(opts.body);sent.push(body)
 return Response.json({ok:true,result:{message_id:sent.length,chat:{id:Number(body.chat_id),type:body.chat_id.startsWith('-')?'supergroup':'private'}}})
}
signal('HSBC','GB','HSBC reports a cyberattack on 2026-12-10')
assert.equal(reconcile(sql,null,now),false)
coverageReview(sql,null,now)
assert.equal(publicCases(sql).length,0)
await deliverTelegram(desk,now)
assert.equal(sent.length,2)
assert.ok(sent.every(s=>s.text.includes('UNVERIFIED')&&!s.reply_markup.inline_keyboard.flat().some(b=>b.copy_text)))
signal('HSBC','GB','HSBC says attackers accessed its systems on 2026-12-10')
assert.equal(reconcile(sql,null,now),true)
coverageReview(sql,null,now)
await deliverTelegram(desk,now+60000);await deliverTelegram(desk,now+120000)
assert.equal(sent.length,4)
assert.ok(sent.slice(2).every(s=>s.text.includes('VERIFIED')&&s.reply_markup.inline_keyboard[0][0].copy_text))
assert.equal(nextCoverage(sql,'',0,now),undefined)
assert.equal(publicCases(sql).length,1)
assert.equal(publicCases(sql)[0].attackDate,'2026-12-10')
signal('Resona Bank','JP','Resona Bank reports confirmed intrusion',8*day,{bank:'Resona Bank',direct:true,firsthand:true,link:'https://www.resona-gr.co.jp/holdings/article.pdf'})
reconcile(sql,null,now)
assert.equal(publicCases(sql).length,2)
assert.equal(nextVerified(sql,'',0,now),undefined)
signal('Bank of Montreal','CA','Bank of Montreal discloses an intrusion',2000,{bank:'Bank of Montreal',firsthand:true,direct:true,link:'https://another.example/news'})
reconcile(sql,null,now)
assert.equal(publicCases(sql).length,2)
const group={facts:{aggregate:true,regulator:'National Bank of Cambodia',name:'Cambodian banks',place:'Cambodia'}}
signal('Banks in Cambodia','KH','National Bank of Cambodia confirms hackers accessed several Cambodian banks',10000,group)
reconcile(sql,null,now)
assert.equal(publicCases(sql).length,2)
signal('Banks in Cambodia','KH','Cambodian banks attacked, National Bank of Cambodia confirms',5000,group)
const legacy={events:reviewed,articles:reviewed.flatMap(r=>r.reports.map(p=>({...p,id:r.id})))}
reconcile(sql,legacy,now)
assert.equal(publicCases(sql).length,2)
assert.equal(sql.exec("SELECT count(*) n FROM v_signals WHERE matched='B_kh_20261224'").toArray()[0].n,2)
coverageReview(sql,legacy,now+day)
assert.equal(coverageStatus(sql).audit.date,'2026-12-25')
const failure={source:'Test',lang:'en',ok:false,seen:0}
for(let i=0;i<3;i++)stageNews(sql,{...startNews(sql,now),checks:[failure]},now+i)
assert.ok(nextCoverage(sql,'',0,now+3).text.includes('Feed watch'))
monitorFeeds(sql,[{...failure,ok:true}],now+4)
assert.equal(nextCoverage(sql,'',0,now+4),undefined)
globalThis.fetch=async()=>new Response('<a href="/holdings/news/newsrelease_c/2026/files/20261216_1t.pdf"><span>不正アクセスのお知らせ</span></a>')
const {items}=await directFeed(routes[1],now)
assert.equal(items.length,1)
globalThis.fetch=async()=>new Response('%PDF-1.4 fixture')
const pdf=await readPDF(items[0],{toMarkdown:async()=>[{data:'不正アクセスを確認'}]})
assert.ok(pdf.pdf&&pdf.summary.includes('不正アクセス'))
const old={...items[0],title:'Japan Resona Bank confirmed cyberattack',investigate:true}
stageNews(sql,{...startNews(sql,now),items:[old]},now)
let calls=0
await editNews(sql,{toMarkdown:async()=>[{data:'Resona Bank confirmed cyberattack'}],run:async()=>({response:JSON.stringify(++calls===1?
 {bank:'Resona Bank',name:'Resona Bank',stage:'incident',category:'Intrusion',country:'JP',text:'Resona Bank has confirmed a cyberattack on its payment platform.',evidence:'Resona Bank confirmed cyberattack'}:
 {supported:true,newDisclosure:true,firsthand:true})})},now)
assert.equal(calls,2)
assert.equal(coverageStatus(sql).reviews[0].outcome,'PDF · evidence')
console.log('Recovery schedule, early/verified delivery, two chats, old attacks, stale silence, matching, watchdog, PDF and AI verification passed.')
globalThis.fetch=async()=>new Response('<div id="kaiji-date-1">2026年12月24日</div><tr><td class="odd kjTime" noWrap>10:10</td><td class="odd kjName" noWrap>テスト銀行</td><td class="kjTitle" align="left"><a href="140120261224000000.pdf">不正アクセスを確認</a></td></tr>')
const filings=await directFeed(routes.find(r=>r[3]==='tdnet'),now)
assert.equal(filings.items[0].date,'2026-12-24T01:10:00.000Z')
assert.equal(filings.items[0].link,'https://www.release.tdnet.info/inbs/140120261224000000.pdf')
