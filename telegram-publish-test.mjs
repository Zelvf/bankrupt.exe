import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initX,releaseAllowsPosts} from './x-outbox.mjs'
import {begin,complete} from './x-oauth.mjs'
import {pollCommands} from './commands.mjs'
import {initTelegram,rememberMedia,recipients} from './telegram.mjs'
import {confirmTweet,requestTweet} from './telegram-publish.mjs'
const db=new DatabaseSync(':memory:'),data=new Map()
const sql={exec(q,...args){
 if(q.includes(';'))return db.exec(q)
 const r=db.prepare(q).all(...args)
 return {toArray:()=>r}
}}
initX(sql);initTelegram(sql)
const c={chat:'7654321',bot:'BankruptExeDraftsBot',from:1,token:'12345678:'+'b'.repeat(36)}
const group={id:-23456789,title:'Bankrupt',type:'supergroup'},chat={id:+c.chat,type:'private'}
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','7654321','12345678',1)")
const desk={sql,env:{X_CLIENT_ID:'test',X_CLIENT_SECRET:'test',TELEGRAM_DRAFTS:JSON.stringify(c)},ctx:{storage:{
 get:async k=>data.get(k),delete:async k=>data.delete(k),put:async(k,v)=>data.set(k,v)
}}}
const [owner,room]=recipients(desk)
const now=Date.now(),from={id:+c.chat,is_bot:false},bot={id:12345678,is_bot:true}
let username='Wrong',count=20,updates=[],uploads=0,mode='ok'
const previews=[],posts=[],notices=[]
const message=(text,opts={})=>({message_id:count++,from,chat,date:Math.floor(now/1000),text,...opts})
const photo=[{file_id:'preview',file_size:1},{file_id:'selected',file_size:100}]
globalThis.fetch=async(url,opts)=>{
 const json=Response.json.bind(Response)
 if(url==='https://api.x.com/2/oauth2/token')return json({access_token:'access',refresh_token:'refresh',expires_in:7200,scope:'media.write tweet.write tweet.read users.read'})
 if(url==='https://api.x.com/2/users/me')return json({data:{id:'123',username}})
 if(url==='https://api.x.com/2/tweets'){
  assert.equal(opts.headers.Authorization,'Bearer access')
  posts.push(JSON.parse(opts.body))
  if(mode==='timeout')throw Error('timeout')
  return json({data:{id:'345'}})
 }
 if(url==='https://api.x.com/2/media/upload'){
  assert.equal(opts.body.get('media_category'),'tweet_image')
  assert.equal(opts.body.get('media').type,'image/jpeg')
  uploads++
  if(mode==='failed')return json({errors:[{}]},{status:400})
  return json({data:{id:'987'}})
 }
 if(url==='https://api.telegram.org/file/bot'+c.token+'/photos/file_1.jpg')return new Response(Uint8Array.of(255,216,255,0))
 assert.ok(url.startsWith('https://api.telegram.org/bot'+c.token+'/'))
 const method=url.split('/').at(-1),payload=JSON.parse(opts.body)
 if(method==='getUpdates'){
  assert.ok(payload.allowed_updates.includes('callback_query'))
  return json({ok:true,result:updates})
 }
 if(method==='getFile'){
  assert.equal(payload.file_id,'selected')
  return json({ok:true,result:{file_path:'photos/file_1.jpg'}})
 }
 if(['sendPhoto','sendMessage'].includes(method)){
  assert.equal(payload.chat_id,owner.chat)
  const m={chat,from:bot,message_id:count++}
  if(payload.reply_markup)previews.push({m,payload})
  else notices.push(payload.text)
  return json({ok:true,result:m})
 }
 assert.ok(['setMyCommands','answerCallbackQuery','editMessageReplyMarkup'].includes(method))
 return json({ok:true,result:true})
}
const connect=async()=>complete(desk,new URL(await begin(desk)).searchParams.get('state'),'fixture')
assert.equal(await connect(),false)
assert.equal(data.has('x:grant'),false)
username='Bankruptexe'
assert.equal(await connect(),true)
assert.equal(releaseAllowsPosts,false)
const callback=(idx=0)=>{const {m,payload}=previews.at(-1);return {from,message:m,id:'45',data:payload.reply_markup.inline_keyboard[0][idx].callback_data}}
const cmd=message('/tweet My own post')
updates=[{message:cmd,update_id:1}]
await pollCommands(desk,now)
assert.equal(posts.length,0)
assert.ok(previews[0].payload.text.includes('My own post'))
const click=callback()
assert.equal(await confirmTweet(desk,owner,{...click,from:{...from,id:999}},now),'ignored')
assert.equal(await confirmTweet(desk,owner,{...click,message:{...click.message,chat:group}},now),'ignored')
assert.equal(await confirmTweet(desk,owner,{...click,message:{...click.message,message_id:1234}},now),'ignored')
updates=[{callback_query:callback(1),update_id:2},{callback_query:click,update_id:3}]
await pollCommands(desk,now+60000)
assert.equal(posts.length,0)
assert.equal(notices.at(-1),'Canceled. Nothing posted.')
const tweet='🚨 Sample headline.'
rememberMedia(sql,'group:cmd:1',now,11,{art:{},expires:now+3600000,buttons:[[{copy_text:{text:tweet}}]]})
sql.exec("INSERT INTO tg_photos VALUES('-23456789',43,'group:cmd:1',?)",now)
const reply=message('/tweet',{chat:group,reply_to_message:{chat:group,message_id:43,from:bot,photo}})
updates=[{message:reply,update_id:4}]
await pollCommands(desk,now+120000)
assert.equal(previews.at(-1).payload.photo,'selected')
assert.ok(previews.at(-1).payload.caption.includes(tweet))
assert.equal(uploads,0)
const approve=callback()
await Promise.all([confirmTweet(desk,owner,approve,now+130000),confirmTweet(desk,owner,approve,now+130000)])
assert.equal(uploads,1)
assert.deepEqual(posts,[{text:tweet,media:{media_ids:['987']}}])
assert.ok(notices.at(-1).endsWith('/345'))
assert.equal(await requestTweet(desk,room,owner,reply,now),'preview declined')
const ask=(m)=>requestTweet(desk,owner,owner,m,now)
assert.equal(await ask(message('/tweet',{reply_to_message:message('My own draft')})),'preview delivered')
assert.equal(await confirmTweet(desk,owner,callback(),now+600001),'ignored')
assert.equal(await ask(message('',{caption:'/tweet An image post',photo})),'preview delivered')
mode='failed'
assert.equal(await confirmTweet(desk,owner,callback(),now),'failed')
assert.equal(posts.length,1)
mode='timeout'
assert.equal(await ask(message('/tweet No duplicate')),'preview delivered')
assert.equal(await confirmTweet(desk,owner,callback(),now),'uncertain')
assert.equal(await confirmTweet(desk,owner,callback(),now),'ignored')
assert.equal(posts.length,2)
assert.equal(await ask(message('/tweet No duplicate')),'preview declined')
assert.equal(await ask(message('/tweet '+ 'x'.repeat(281))),'preview declined')
console.log('Mock X and Telegram passed. Account lock, private preview, cancel, selected photo, duplicate click, expiry and unknown results.')
