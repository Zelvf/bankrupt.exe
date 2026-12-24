import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {initTelegram,deliverTelegram,telegramStatus,telegramMessage} from './telegram.mjs'
import {initX,releaseAllowsPosts} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {preview} from './x-preview.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initX(sql);initLeads(sql);initTelegram(sql)
const from=Date.now()-1000, chat='123456789',token='12345678:'+('test'.repeat(9))
const config={chat,token,from,bot:'BankruptExeDraftsBot'}
const desk={sql,env:{}}
let sent=[],mode='ok'
globalThis.fetch=async(url,opts)=>{
 assert.equal(url,'https://api.telegram.org/bot'+token+'/sendMessage')
 assert.equal(opts.method,'POST')
 assert.equal(opts.redirect,'manual')
 const body=JSON.parse(opts.body)
 assert.equal(body.chat_id,chat)
 assert.equal(body.allow_paid_broadcast,false)
 assert.ok(!body.parse_mode)
 sent.push(body)
 if(mode==='timeout')throw Error('simulated disconnect')
 if(mode==='limit')return Response.json({ok:false,parameters:{retry_after:90}},{status:429})
 if(mode==='plain'&&body.reply_markup)return Response.json({ok:false},{status:400})
 return Response.json({ok:true,result:{message_id:sent.length,chat:{id:Number(chat),type:'private'}}})
}
const send=(min=0)=>deliverTelegram(desk,from+min*60000)
const add=(id,created=from,state='preview')=>sql.exec('INSERT INTO x_drafts(id,created,kind,body,state) VALUES(?,?,?,?,?)',id,created,'First report',JSON.stringify({text:id,source:'https://example.org/notice',incident:'Example & One'}),state)
const row=id=>sql.exec('SELECT * FROM tg_delivery WHERE id=?',id).toArray()[0]
for(const env of ['','broken',JSON.stringify({...config,chat:'-100'}),JSON.stringify({...config,from:0})]){
 desk.env.TELEGRAM_DRAFTS=env
 await send()
}
assert.equal(sent.length,0)
desk.env.TELEGRAM_DRAFTS=JSON.stringify(config)
add('old',from-1);add('sent elsewhere',from,'sent');add('incident')
await Promise.all([send(),send()])
assert.equal(sent.length,1)
assert.match(sent[0].text,/connected/)
await send(1);await send(2)
assert.equal(sent.length,2)
assert.equal(sent[1].text,'incident')
assert.equal(sent[1].reply_markup.inline_keyboard[0][0].copy_text.text,'incident')
assert.equal(sent[1].reply_markup.inline_keyboard[1][1].url,'https://bankruptdotexe.xyz/#incident=Example%20%26%20One')
const big=telegramMessage(chat,{state:'preview',text:'b'.repeat(264),source:'javascript:alert(1)'})
assert.equal(big.text.length,264)
assert.equal(big.reply_markup.inline_keyboard.flat().length,1)
assert.equal(telegramMessage('-12',{state:'preview',text:'private'}),null)
add('uncertain');mode='timeout';await send(3);await send(4)
assert.equal(sent.length,3)
assert.equal(row('uncertain').state,'check manually')
add('throttle');mode='limit';await send(5);mode='ok';await send(6)
assert.equal(sent.length,4)
await send(7);assert.equal(row('throttle').state,'delivered')
add('safe fallback');mode='plain';await send(8);assert.equal(row('safe fallback').state,'delivered')
assert.match(sent.at(-1).text,/example.org\/notice/)
mode='ok'
for(const id of ['101','102'])sql.exec('INSERT INTO x_leads VALUES(?,?,?,?,?)',id,id,'101',from,JSON.stringify({draft:'DO NOT EXPORT'}))
await send(9);await send(10)
assert.equal(telegramStatus(desk).delivered,4)
assert.ok(!JSON.stringify(sent).includes('DO NOT EXPORT'))
assert.match(sent.at(-1).text,/new lead/)
const summary=telegramStatus(desk)
const html=preview({telegram:summary,drafts:[],mode:'preview only'})
assert.ok(![token,chat].some(secret=>(JSON.stringify(summary)+html).includes(secret)))
assert.ok(html.includes('Open bot'))
assert.equal(releaseAllowsPosts,false)
assert.ok(!readFileSync('worker.js','utf8').includes('dispatch('))
console.log('Telegram private chat, first-run cutoff, duplicates, timeouts, throttling, protected leads and X disconnect passed. Mock network only.')
