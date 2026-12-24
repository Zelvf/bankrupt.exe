import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {financeRules,financeTarget,companyKey} from './finance-coverage.mjs'
import {initX} from './x-outbox.mjs'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {activate,xSignal,publicCases,reconcile} from './verification.mjs'
import {queueAlerts} from './research-alerts.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...params){
 if(q.includes(';'))return db.exec(q)
 const result=db.prepare(q).all(...params)
 return {toArray:()=>result}
}}
initX(sql);initTelegram(sql)
const now=Date.now()
activate(sql,now)
const config={chat:'123456789',from:1,token:'12345678:'+'t'.repeat(36),bot:'BankruptExeDraftsBot'}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config)}}
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const sent=[]
globalThis.fetch=async(url,opts)=>{
 assert.ok(url.startsWith('https://api.telegram.org/')&&url.endsWith('/sendMessage'))
 const body=JSON.parse(opts.body)
 sent.push(body)
 return Response.json({ok:true,result:{message_id:1,chat:{id:Number(body.chat_id),type:body.chat_id.startsWith('-')?'group':'private'}}})
}
assert.ok(financeRules.some(([,q])=>q.includes('from:WatcherGuru')&&q.includes('cyberattack')))
assert.ok(financeRules.every(([,q])=>q.length+22<=1024))
assert.equal(financeTarget('Powerwrap').key,financeTarget('Praemium').key)
assert.equal(financeTarget('A local supermarket data breach'),undefined)
assert.equal(companyKey('Unknown','Unknown','Unknown'),'')
assert.equal(companyKey('MetalPay','MetalPay investigation','Different firm'),'')
assert.equal(companyKey('Bright Payment','Bright Payment reportedly affected','Bright Payment security incident'),'bright payment')
for(const [name,sector] of [['Praemium','Wealth management'],['a payment processor','Payment processor'],['an investment platform','Investment platform'],['a fintech','Fintech'],['procesador de pagos','Payment processor'],['Vermögensverwalter','Wealth management']]){
 assert.equal(financeTarget(name).sector,sector)
}
const base={bank:'',kind:'Cyber incident',lane:'Financial services',sector:'Wealth management',ai:'No AI mention',post:'999',gid:'999',seen:now,
 copy:{text:'Praemium reportedly experienced a cybersecurity incident.',label:'alert',reason:'attribution'}}
assert.deepEqual(queueAlerts(sql,[{...base,sector:'unknown'},{...base,bank:'HSBC'}],now),[])
assert.deepEqual(queueAlerts(sql,[base],now),['999'])
queueAlerts(sql,[base],now)
assert.equal(xSignal(sql,base,now),false)
assert.equal(xSignal(sql,{...base,bank:'HSBC',disclosure:{handle:'HSBC_UK',cat:'Intrusion',time:now}},now),false)
reconcile(sql,{events:[],articles:[]},now)
assert.equal(publicCases(sql).length,0)
for(const table of ['v_context','v_signals','v_case_social'])assert.equal(sql.exec('SELECT count(*) n FROM '+table).toArray()[0].n,0)
await deliverTelegram(desk,now)
await deliverTelegram(desk,now+60000)
assert.deepEqual(sent.map(b=>b.chat_id).sort(),['-23456789','123456789'])
for(const msg of sent){
 assert.match(msg.text,/Unverified X lead · Wealth management/)
 assert.match(msg.text,/Praemium/)
 assert.ok(!/bank|#incident/i.test(msg.text))
 const [copy,link]=msg.reply_markup.inline_keyboard[0]
 assert.match(copy.copy_text.text,/🚨 Client data/)
 assert.equal(link.url,'https://x.com/i/status/999')
}
console.log('Financial research alerts passed. Both destinations, copy controls, repeat suppression, no bank evidence or incidents.')
