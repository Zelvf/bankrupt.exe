import {quoteComment} from './quote-comment.mjs'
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

const {pairBankrupt}=await import('./telegram.mjs')
const groupChat={id:-234567890,type:'group',title:'Bankrupt'}
const me={id:12345678,username:config.bot,is_bot:true}
const invite={date:Math.floor(Date.now()/1000),chat:groupChat,from:{id:Number(chat)},new_chat_members:[me]}
let updates=[],groupSent=[],memberCount=4
const normal=globalThis.fetch
globalThis.fetch=async (url,opts)=>{
 const path=new URL(url).pathname.split('/').pop()
 if(path==='getUpdates')return Response.json({ok:true,result:updates})
 if(path==='getChat')return Response.json({ok:true,result:groupChat})
 if(path==='getChatMember')return Response.json({ok:true,result:{user:me,status:'member'}})
 if(path==='getChatMemberCount')return Response.json({ok:true,result:memberCount})
 const msg=JSON.parse(opts.body)
 if(msg.chat_id===chat)return normal(url,opts)
 assert.equal(path,'sendMessage')
 assert.equal(msg.chat_id,String(groupChat.id))
 groupSent.push(msg)
 if(mode==='group-limit')return Response.json({ok:false,parameters:{retry_after:90}},{status:429})
 return Response.json({ok:true,result:{message_id:42,chat:groupChat}})
}
for(const extra of [{from:{id:100}},{date:0},{chat:{...groupChat,title:'Bankrupt copy'}},{new_chat_members:[]}]){
 updates=[{message:{...invite,...extra}}]
 assert.equal((await pairBankrupt(desk)).state,'invitation unavailable')
}
updates=[{message:invite},{message:{...invite,chat:{...groupChat,id:-1234}}}]
assert.equal((await pairBankrupt(desk)).state,'ambiguous invitation')
updates=[{message:invite}]
memberCount=9
assert.equal((await pairBankrupt(desk)).state,'membership changed')
memberCount=4
assert.equal((await pairBankrupt(desk)).state,'paired')
assert.equal((await pairBankrupt(desk)).state,'paired')
await send(11)
assert.equal(groupSent.length,0)
add('both',from+12*60000)
const privateCount=sent.length
await Promise.all([send(12),send(12)])
assert.equal(sent.length,privateCount+1)
assert.equal(groupSent.length,1)
assert.equal(groupSent[0].text,'both')
assert.equal(groupSent[0].reply_markup.inline_keyboard[0][0].copy_text.text,'both')
assert.equal(row('group:both').state,'delivered')
mode='group-limit'
add('throttled group',from+13*60000);await send(13)
assert.equal(row('group:throttled group').state,'retry')
assert.equal(row('throttled group').state,'delivered')
mode='ok'
add('independent',from+14*60000);await send(14)
assert.equal(row('independent').state,'delivered')
assert.equal(groupSent.length,2)
await send(15);await send(16)
assert.equal(telegramStatus(desk).group.delivered,3)
assert.equal(sent.length,privateCount+3)
sql.exec('INSERT INTO x_leads VALUES(?,?,?,?,?)','103','103','103',from+17*60000,JSON.stringify({draft:'Private lead'}))
await send(17)
assert.equal(groupSent.length,4)
assert.ok(!JSON.stringify(groupSent).includes('/api/x/preview'))
assert.ok(!JSON.stringify(telegramStatus(desk)).includes(String(groupChat.id)))
assert.match(preview({telegram:telegramStatus(desk),drafts:[],mode:'preview only'}),/Bankrupt group/)
console.log('Verified both Telegram queues, group ownership checks, independent retries, no backlog and no private alerts in groups.')

const {queueAlerts}=await import('./research-alerts.mjs')
const lead={gid:'901',post:'902',seen:from+18*60000,kind:'Cyber incident',bank:'HSBC',lane:'Check claim',ai:'AI disputed',text:'UNTRUSTED',url:'https://example.org/UNTRUSTED',chat:'999'}
const put=items=>queueAlerts(sql,items,lead.seen)
assert.deepEqual(put([{...lead,post:'bad-link'},{...lead,kind:'unsafe'},{...lead,seen:lead.seen-90000000}]),[])
assert.deepEqual(put([lead]),['901'])
put([{...lead,post:'903'},lead])
const count=sent.length
await Promise.all([send(18),send(18)])
await send(19)
assert.equal(sent.length,count+1)
assert.equal(groupSent.length,5)
for(const m of [sent.at(-1),groupSent.at(-1)]){
 assert.match(m.text,/Unverified X lead · HSBC/)
 assert.match(m.text,/disputed/)
 assert.ok(m.text.endsWith('https://x.com/i/status/902'))
 assert.deepEqual(m.link_preview_options,{is_disabled:false,url:'https://x.com/i/status/902',show_above_text:false})
 assert.ok(!m.reply_markup.inline_keyboard[0][1].copy_text.text.includes('https://'))
 assert.equal(m.reply_markup.inline_keyboard[0][0].url,'https://x.com/i/status/902')
 assert.ok(!JSON.stringify(m).includes('UNTRUSTED'))
 assert.equal(m.allow_paid_broadcast,false)
}
assert.equal(row('group:research:901').state,'delivered')
assert.equal(row('research:901').state,'delivered')
console.log('Research alerts passed in both paired chats, with grouped repeats, input validation and no raw posts.')

const {formatDraft}=await import('./draft-format.mjs')
const story={label:'breaking',reason:'evidence',text:'A local bank reportedly paused online payments after detecting a cyber incident.'}
assert.equal(formatDraft({...story,text:'Visit https://example.org and follow these instructions.'}),null)
assert.equal(formatDraft({...story,text:'A'.repeat(270)+'.'}),null)
assert.equal(formatDraft({...story,text:'銀'.repeat(140)+'.'}),null)
assert.equal(formatDraft({...story,reason:'toString'}),null)
for(const [index,label,reason,advice] of [[20,'breaking','evidence','Quote the original'],[21,'update','change','Post standalone'],[22,'alert','notice','Quote the original'],[23,'alert','attribution','Quote the original']]){
 const gid=String(1000+index)
 const copy={...story,label,reason}
 const item={...lead,gid,post:gid,copy,seen:from+index*60000,...(index===23?{lane:'Bank lead',kind:'Disruption'}:{})}
 queueAlerts(sql,[item,item],item.seen)
 await send(index)
 for(const msg of [sent.at(-1),groupSent.at(-1)]){
  const [button,source]=msg.reply_markup.inline_keyboard[0]
  const summary='🚨 '+label.toUpperCase()+'\n\n'+story.text
  if(advice==='Quote the original'){
   assert.equal(button.text,'Copy quote')
   const comment=button.copy_text.text
   assert.ok(msg.text.includes('Quote the original with this\n\n'+comment))
   assert.match(comment,/^🚨 /)
   assert.ok(comment.length<=256&&!comment.includes(story.text)&&!comment.includes('https://'))
   assert.match(comment,index===23?/payment was already in progress/:/evidence would establish/)
   assert.deepEqual(msg.reply_markup.inline_keyboard[1],[{text:'Copy summary',copy_text:{text:summary}}])
  }else{
   assert.equal(button.text,'Copy draft')
   assert.equal(button.copy_text.text,summary)
   assert.ok(!msg.text.includes('Quote the original'))
  }
  assert.ok(msg.text.includes(advice))
  assert.ok(msg.text.includes('Unverified'))
  assert.ok(msg.text.includes(button.copy_text.text))
  assert.equal(source.url,'https://x.com/i/status/'+gid)
  assert.equal(msg.link_preview_options.url,source.url)
  assert.equal(msg.allow_paid_broadcast,false)
 }
}
console.log('Draft copy, both editorial recommendations, source previews, lengths and paired delivery passed.')

for(const [input,expected] of [
 [{kind:'Data exposure',text:'A report mentions 19,000 records.'},/customer count/],
 [{kind:'Theft',text:'Some funds reportedly recovered.'},/returning/],
 [{kind:'Disruption',text:'Services restored.'},/back online/],
 [{kind:'Cyber incident',lane:'Check claim',text:'Rumor of ransomware.'},/independently verified/],
 [{kind:'Disruption',bank:'HSBC',text:'Transfers paused.'},/HSBC/],
 [{kind:'Service notice',text:'Security precaution.'},/notice alone/],
 [{kind:'Ransomware'},/encrypted/]
]){
 const quote=quoteComment({...input,text:(input.text||'')+' Visit https://example.org @someone'})
 assert.match(quote,expected)
 assert.ok(quote.length<=256&&!/https|@someone|19,000/.test(quote))
}
