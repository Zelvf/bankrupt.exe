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
globalThis.fetch=async(url,opts)=>{
 seen.push(url)
 throw Error('Unexpected Telegram request')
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
assert.ok(choices.some(c=>c.source==='post:901'&&c.text.endsWith('customers.')))
assert.ok(choices.some(c=>c.text.endsWith(link)&&c.text.startsWith('🚨 EARLY REPORT')))
assert.ok(!JSON.stringify(choices).includes('Private note'))
log('social:710',t+500,'sent','8101')
await Promise.all([deliverResearch(desk,t+1000),deliverResearch(desk,t+1000),deliverTelegram(desk,t+1000)])
await deliverResearch(desk,t+31000)
log('article',t+60000,'sent','8102')
// Existing Telegram retries must not send either, even on alarm or restart.
for(const prefix of ['','group:']){
 sql.exec("INSERT INTO tg_delivery VALUES(?,?,'retry',?,0)",prefix+'posted:8102',t+61000,t+90000)
}
enablePublishedLinks(sql,t+120000)
assert.equal(await deliverResearch(desk,t+160000),undefined)
await deliverTelegram(desk,t+200000)
assert.deepEqual(seen,[])
const receipts=publicationReceipts(sql).filter(r=>r.remote?.startsWith('81'))
assert.equal(receipts.length,2)
assert.ok(receipts.every(r=>r.state==='sent'&&r.privateState!=='delivered'&&r.groupState!=='delivered'))
console.log('Automatic X links muted in both chats, including retries. X candidates and history preserved.')
{
 const {verifiedSource}=await import('./source-identity.mjs')
 const byline='DarkWebInformer',bank='China Merchants Bank'
 const copy={...item.copy,text:'China Merchants Bank records were reportedly offered for sale.'}
 queueAlerts(sql,[{...item,gid:'711',post:'902',byline,bank,copy}],t)
 const saved=JSON.parse(sql.exec("SELECT body FROM alert_copy WHERE gid='711'").toArray()[0].body)
 assert.equal(saved.bank,bank)
 assert.equal(saved.byline,byline)
 assert.ok(!verifiedSource(saved.byline)&&!saved.reporter)
 assert.ok(moreCandidates(sql,t,t+300).some(c=>c.source==='post:902'&&c.text.startsWith('🚨 EARLY REPORT')&&c.text.endsWith(copy.text)))
}
