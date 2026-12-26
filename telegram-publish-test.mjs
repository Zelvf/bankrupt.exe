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
const previews=[],posts=[],notices=[],replies=[]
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
 if(method==='getChatMember'){
  assert.equal(payload.chat_id,room.chat)
  if(mode==='unavailable')throw Error('unavailable')
  const status=['kicked','left','restricted','administrator'].includes(mode)?mode:'member'
  return json({ok:true,result:{status,user:{id:mode==='mismatch'?987:payload.user_id,is_bot:mode==='robot'}}})
 }
 if(['sendPhoto','sendMessage'].includes(method)){
  const inRoom=payload.chat_id===room.chat
  if(inRoom&&payload.reply_markup){
   assert.equal(payload.protect_content,true)
   assert.ok(payload.reply_parameters.message_id>0)
   if(mode==='group-failed')return json({ok:false})
  }
  if(!inRoom)assert.equal(payload.chat_id,owner.chat)
  const m={chat:inRoom?group:chat,from:bot,message_id:count++}
  if(inRoom&&!payload.reply_markup)replies.push(payload)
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
assert.ok(replies.at(-1).text.endsWith('/345'))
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
mode='ok'
const member={id:1234567,username:'test_member',is_bot:false}
const submit=(text,opts={})=>message(text,{chat:group,from:member,...opts})
const memberPhoto=submit('',{photo,caption:'/tweet@BankruptExeDraftsBot 🚨 Group photo'})
const memberText=submit('/tweet',{reply_to_message:submit('My own group text')})
const memberDraft=submit('/tweet',{reply_to_message:message('Bot draft',{from:bot,chat:group,message_id:12})})
rememberMedia(sql,'group:cmd:2',now,12,{art:{},expires:now+3600000,tweet:'Bot group draft'})
const previous=previews.length
updates=[memberText,memberDraft,memberPhoto].map((message,i)=>({message,update_id:5+i}))
await pollCommands(desk,now+180000)
assert.equal(previews.length,previous+3)
assert.match(previews.at(-3).payload.text,/My own group text/)
assert.match(previews.at(-2).payload.text,/Bot group draft/)
assert.equal(previews.at(-1).payload.photo,'selected')
assert.match(previews.at(-1).payload.caption,/Submitted by @test_member/)
assert.deepEqual(previews.slice(-3).map(r=>r.payload.reply_parameters.message_id),updates.map(u=>u.message.message_id))
assert.ok(previews.slice(-3).every(r=>r.payload.chat_id===room.chat))
assert.equal(uploads,2)
assert.equal(posts.length,2)
const memberClick={...callback(),from:member}
const other={id:9922,username:'approver',is_bot:false}
const otherClick={...memberClick,from:other}
for(const wrong of [chat,{...group,id:-10001},{...group,title:'Wrong'}])
 assert.equal(await confirmTweet(desk,owner,{...memberClick,message:{...memberClick.message,chat:wrong}},now+181000),'ignored')
for(const bad of [{from:bot},{message:{...memberClick.message,from:{...bot,id:88}}},{message:{...memberClick.message,message_id:9999}}])
 assert.equal(await confirmTweet(desk,owner,{...memberClick,...bad},now+181000),'ignored')
for(mode of ['kicked','left','restricted','mismatch','robot','unavailable'])
 assert.equal(await confirmTweet(desk,owner,memberClick,now+181000),'ignored')
assert.equal(posts.length,2)
mode='ok'
assert.equal(await confirmTweet(desk,owner,{...callback(1),from:other},now+181000),'ignored')
const race=await Promise.all([otherClick,memberClick].map(q=>confirmTweet(desk,owner,q,now+181000)))
assert.deepEqual(race.sort(),['ignored','sent'])
assert.equal(posts.length,3)
assert.equal(uploads,3)
assert.deepEqual(posts.at(-1),{text:'🚨 Group photo',media:{media_ids:['987']}})
assert.match(replies.at(-1).text,/Approved by @approver/)
assert.equal(await requestTweet(desk,room,owner,memberPhoto,now+182000),'preview declined')
assert.match(replies.at(-1).text,/Duplicate/)
assert.equal(await requestTweet(desk,room,owner,submit('/tweet',{reply_to_message:message('Someone else',{chat:group})}),now),'preview declined')
assert.equal(await ask(message('/tweet private',{from:member})),'ignored')
assert.equal(await requestTweet(desk,{...room,chat:'-123'},owner,submit('/tweet wrong',{chat:{...group,id:-123}}),now),'ignored')
assert.equal(previews.length,previous+3)
mode='group-failed'
assert.equal(await requestTweet(desk,room,owner,submit('/tweet Another proposal'),now),'preview declined')
mode='ok'
assert.equal(await requestTweet(desk,room,owner,submit('/tweet Another proposal'),now),'preview delivered')
assert.equal(await confirmTweet(desk,owner,{...callback(1),from:member},now),'canceled')
assert.equal(posts.length,3)
assert.equal(await requestTweet(desk,room,owner,submit('/tweet Self approval'),now),'preview delivered')
updates=[{update_id:8,callback_query:{...callback(),from:member}}]
await pollCommands(desk,now+240000)
assert.equal(posts.length,4)
assert.deepEqual(posts.at(-1),{text:'Self approval'})
assert.equal(await ask(message('/tweet Private only')),'preview delivered')
const privateClick=callback()
assert.equal(await confirmTweet(desk,owner,{...privateClick,from:other},now),'ignored')
assert.equal(await confirmTweet(desk,owner,{...privateClick,from:other,message:{...privateClick.message,chat:group}},now),'ignored')
assert.equal(await confirmTweet(desk,owner,callback(1),now),'canceled')
assert.equal(posts.length,4)
console.log('Group confirmation passed. Verified membership, private isolation, concurrent taps, self approval, photos, cancellation, expiry and duplicate protection.')
console.log('Mock X and Telegram passed. Account lock, private preview, cancel, selected photo, duplicate click, expiry and unknown results.')
const first=message('/tweet Bank of India has paused online fund transfers.')
const second=submit('/tweet BOI reportedly blocked digital transactions for customers.')
assert.equal(await ask(first),'preview delivered')
assert.match(previews.at(-1).payload.text,/🇮🇳 India · Bank of India/)
const pendingCount=previews.length
await requestTweet(desk,room,owner,second,now)
assert.equal(previews.length,pendingCount)
assert.equal(await confirmTweet(desk,owner,callback(1),now),'canceled')
assert.equal(await requestTweet(desk,room,owner,second,now),'preview delivered')
assert.equal(await confirmTweet(desk,owner,{...callback(),from:member},now),'sent')
await ask(first)
assert.equal(previews.length,pendingCount+1)
assert.equal(posts.length,5)
console.log('Cross-chat story check passed. Cancel releases the claim and publication keeps it.')
