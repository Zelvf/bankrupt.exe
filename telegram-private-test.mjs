import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {initTelegram,privateTelegram,pairBankrupt,recipients,telegramStatus,deliverTelegram} from './telegram.mjs'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {commandFor} from './commands.mjs'
import {confirmTweet} from './telegram-publish.mjs'

const db=new DatabaseSync(':memory:')
const sql={exec(query,...args){
 if(query.includes(';'))return db.exec(query)
 const rows=db.prepare(query).all(...args)
 return {toArray:()=>rows}
}}
initX(sql);initLeads(sql);initTelegram(sql)
const personal={id:123456,type:'private',username:'ExamplePerson'}
const group={id:-980765,type:'supergroup',title:'Bankrupt'}
const me={id:11223344,is_bot:true,username:'BankruptExeDraftsBot'}
const conf={token:me.id+':'+'x'.repeat(36),chat:String(personal.id),bot:me.username,from:1}
const desk={sql,ctx:{storage:{transactionSync:f=>f()}},env:{TELEGRAM_DRAFTS:JSON.stringify(conf)}}
sql.exec('INSERT INTO tg_group VALUES(1,?,?,?,1)',String(group.id),conf.chat,String(me.id))
const slot='00000000-0000-0000-0000-000000000000'
sql.exec("INSERT INTO tg_publish(id,owner,preview,state,expires) VALUES(?,? ,1,'pending',?)",slot,String(group.id),Date.now()+60000)
let leaveOK=false,attempts=0,target='Bankrupt',sends=0
globalThis.fetch=async (url,init)=>{
 const path=new URL(url)
 const method=path.pathname.split('/').at(-1)
 const chat=Number(path.searchParams.get('chat_id'))
 const ok=result=>Response.json({ok:true,result})
 if(method==='getMe')return ok(me)
 if(method==='getChat')return ok(chat===personal.id?personal:{...group,title:target})
 if(method==='getChatMember')return ok({user:me,status:'member'})
 if(method==='leaveChat'){
  assert.equal(JSON.parse(init.body).chat_id,String(group.id))
  assert.equal(recipients(desk).length,1)
  attempts++
  return leaveOK?ok(true):Response.json({ok:false})
 }
 if(method==='sendMessage'){
  assert.equal(JSON.parse(init.body).chat_id,conf.chat)
  sends++
  return ok({chat:personal,message_id:77})
 }
 throw Error('Unexpected network request')
}
const mode=commit=>privateTelegram(desk,'exampleperson',commit?'leave-bankrupt':'check')
assert.equal((await privateTelegram(desk,'notowner','leave-bankrupt')).state,'recipient mismatch')
target='Other'
assert.equal((await mode(true)).state,'group mismatch')
target='Bankrupt'
assert.equal((await mode(false)).state,'ready')
assert.equal(recipients(desk).length,2)
assert.equal(attempts,0)
assert.equal((await mode(true)).state,'exit pending')
assert.equal(attempts,1)
assert.equal(telegramStatus(desk).group,null)
assert.equal(telegramStatus(desk).privateOnly,true)
assert.equal(telegramStatus(desk).groupLeft,false)
assert.equal((await pairBankrupt(desk)).state,'private only')
assert.equal(sql.exec('SELECT state FROM tg_publish').toArray()[0].state,'expired')
leaveOK=true
assert.equal((await mode(true)).left,true)
assert.equal((await mode(true)).left,true)
assert.equal(attempts,2)
assert.equal(telegramStatus(desk).groupLeft,true)
const now=Date.now()
const msg={message_id:2,from:{id:personal.id,is_bot:false},date:Math.floor(now/1000),text:'/post',chat:group}
assert.equal(commandFor(msg,recipients(desk),now),undefined)
assert.equal(commandFor({...msg,chat:personal},recipients(desk),now).op,'post')
assert.equal(await confirmTweet(desk,recipients(desk)[0],{from:msg.from,data:'publish:'+slot,message:{message_id:1,from:me,chat:group}},now),'ignored')
assert.equal(sends,0)
await deliverTelegram(desk,now)
assert.equal(sends,1)
desk.env.TELEGRAM_DRAFTS=JSON.stringify({...conf,chat:'123457'})
assert.deepEqual(recipients(desk),[])
console.log('Verified private-only routing, no group approvals, retry safety and recipient pinning with a mock bot.')
// Simulate migration from a former private recipient and a paired group.
desk.env.TELEGRAM_DRAFTS=JSON.stringify(conf)
sql.exec('DELETE FROM tg_private_route')
sql.exec('INSERT INTO tg_group VALUES(1,?,?,?,1)',String(group.id),conf.chat,String(me.id))
const next={id:554433,username:'NextRecipient',type:'private'}
let updates=[],got=0
const mock=globalThis.fetch
globalThis.fetch=async(url,init)=>{
 const u=new URL(url),method=u.pathname.split('/').at(-1)
 const ok=result=>Response.json({ok:true,result})
 if(method==='getUpdates')return ok(updates)
 if(method==='getChat'&&Number(u.searchParams.get('chat_id'))===next.id)return ok(next)
 if(method==='leaveChat'){
  assert.deepEqual(recipients(desk),[])
  assert.equal(JSON.parse(init.body).chat_id,String(group.id))
  return ok(true)
 }
 if(method==='sendMessage'){
  assert.equal(JSON.parse(init.body).chat_id,String(next.id))
  got++
  return ok({chat:next,message_id:1})
 }
 return mock(url,init)
}
const change=mode=>privateTelegram(desk,'NextRecipient',mode)
assert.equal((await change('await-start')).state,'awaiting start')
assert.deepEqual(recipients(desk),[])
assert.equal(telegramStatus(desk).groupLeft,true)
const start={chat:next,from:{id:next.id,is_bot:false},date:Math.floor(Date.now()/1000),text:'/start'}
updates=[{message:{...start,forward_origin:{}}},{message:{...start,date:0}},{message:{...start,from:{is_bot:false,id:personal.id}}}]
assert.equal((await change('confirm-start')).state,'awaiting start')
updates.push({message:start})
assert.equal((await change('check')).state,'start verified')
assert.deepEqual(recipients(desk),[])
assert.equal((await change('confirm-start')).state,'private only')
assert.deepEqual(recipients(desk).map(c=>c.chat),[String(next.id)])
assert.equal(recipients(desk)[0].receiveOnly,true)
assert.equal(commandFor({...msg,chat:next,text:'/tweet foo',from:start.from},recipients(desk),Date.now()),undefined)
assert.equal((await change('check')).verified,true)
await deliverTelegram(desk,Date.now()+20000)
assert.equal(got,1)
console.log('Fresh private Start required, wrong identities ignored, only verified recipient gets alerts and no publishing rights move.')
