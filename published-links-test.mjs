import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initTelegram,deliverTelegram,deliverResearch} from './telegram.mjs'
import {enablePublishedLinks,publicationReceipts} from './published-links.mjs'
import {initX} from './x-outbox.mjs'
import {queueAlerts} from './research-alerts.mjs'
import {moreCandidates} from './x-wire.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const v=db.prepare(q).all(...args)
 return {toArray:()=>v}
}}
initX(sql);initTelegram(sql)
const chat='322345678',group='-23456789',token='12345678:'+'b'.repeat(36),t=Date.now()
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify({chat,token,from:1,bot:'BankruptExeDraftsBot'})}}
sql.exec('INSERT INTO tg_group VALUES(1,?,?,?,1)',group,chat,'12345678')
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const seen=[]
let limited=false
globalThis.fetch=async(url,opts)=>{
 assert.ok(url.endsWith('/sendMessage'))
 const payload=JSON.parse(opts.body),id=payload.chat_id
 assert.deepEqual(Object.keys(payload).sort(),['allow_paid_broadcast','chat_id','link_preview_options','text'])
 assert.match(payload.text,/^https:\/\/x\.com\/Bankruptexe\/status\/[1-9]\d+$/)
 assert.equal(payload.link_preview_options.is_disabled,true)
 assert.equal(payload.allow_paid_broadcast,false)
 if(limited&&id===group)return Response.json({ok:false,parameters:{retry_after:90}},{status:429})
 seen.push([id,payload.text])
 return Response.json({ok:true,result:{message_id:42,chat:{id,type:id===chat?'private':'supergroup'}}})
}
function log(id,when,state,remote){
 sql.exec('INSERT INTO news_x(incident,state,attempted,remote) VALUES(?,?,?,?)',id,state,when,remote)
 sql.exec("INSERT INTO wire_log VALUES(?,?,'incident','breaking',?,'[]')",id,id,when)
}
log('old',t-60000,'sent','101')
enablePublishedLinks(sql,t)
enablePublishedLinks(sql,t+360000)
log('failed',t,'rejected 402',null)
log('ambiguous',t,'uncertain','909')
log('invalid',t,'sent','1?extra')
const item={gid:'710',post:'901',seen:t,kind:'Data exposure',lane:'Bank lead',bank:'Maybank',edited:true,byline:'NBCNews',published:t,
 copy:{text:'Maybank reportedly disclosed a data breach affecting customers.',label:'alert',reason:'attribution'}}
queueAlerts(sql,[item],t)
const link='https://example.org/bank/notice'
const signal={cat:'Data breach',country:'DE',org:'Example Bank',publisher:'example.org',newDisclosure:true,screened:true,stage:'incident',article:{link,date:new Date(t).toISOString()}}
sql.exec('INSERT INTO v_signals VALUES(?,?,?,?,NULL)',link,'example',t,JSON.stringify(signal))
sql.exec("INSERT INTO coverage_alerts VALUES('early:DE:example',?,?,?)",t,t+900000,JSON.stringify({link,text:'Private note'}))
await deliverTelegram(desk,t+200);await deliverResearch(desk,t+200)
assert.equal(seen.length,0)
const choices=moreCandidates(sql,t,t+300)
assert.ok(choices.some(c=>c.source==='post:901'&&c.text.endsWith('customers.\n\nFrom NBCNews on X')))
assert.ok(choices.some(c=>c.text.endsWith(link)&&c.text.startsWith('🚨 EARLY REPORT')))
assert.ok(!JSON.stringify(choices).includes('Private note'))
log('social:710',t+500,'sent','8101')
await Promise.all([deliverResearch(desk,t+1000),deliverResearch(desk,t+1000),deliverTelegram(desk,t+1000)])
await deliverResearch(desk,t+31000)
assert.deepEqual(seen.map(r=>r[0]).sort(),[chat,group].sort())
assert.ok(seen.every(r=>r[1].endsWith('/8101')))
log('article',t+60000,'sent','8102')
limited=true
await deliverResearch(desk,t+61000)
assert.equal(seen.length,3)
limited=false
await deliverResearch(desk,t+160000)
await deliverTelegram(desk,t+200000)
assert.equal(seen.length,4)
assert.equal(new Set(seen.map(JSON.stringify)).size,4)
assert.ok(publicationReceipts(sql).filter(r=>r.remote?.startsWith('81')).every(r=>r.privateState==='delivered'&&r.groupState==='delivered'))
console.log('Links only, no backlog, no premature drafts, outages, dual delivery, screened external article and X byline passed.')
{
 const {verifiedSource}=await import('./source-identity.mjs')
 const byline='DarkWebInformer',bank='China Merchants Bank'
 const copy={...item.copy,text:'China Merchants Bank records were reportedly offered for sale.'}
 queueAlerts(sql,[{...item,gid:'711',post:'902',byline,bank,copy}],t)
 const saved=JSON.parse(sql.exec("SELECT body FROM alert_copy WHERE gid='711'").toArray()[0].body)
 assert.equal(saved.bank,bank)
 assert.equal(saved.byline,byline)
 assert.ok(!verifiedSource(saved.byline)&&!saved.reporter)
 assert.ok(moreCandidates(sql,t,t+300).some(c=>c.source==='post:902'&&c.text.startsWith('🚨 EARLY REPORT')&&c.text.endsWith('From DarkWebInformer on X')))
}
