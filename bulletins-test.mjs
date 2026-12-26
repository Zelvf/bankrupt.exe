import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram,deliverImages,recipients} from './telegram.mjs'
import {activate,nextVerified} from './verification.mjs'
import {commandFor,pollCommands,commandStatus} from './commands.mjs'
import {queueScheduled,composePost} from './post-drafts.mjs'
import {onDemand,enrich} from './bulletins.mjs'
import {renderImage} from './art/render.mjs'
import {reviewed as allReviews} from './reviewed.mjs'
// Keep the pre-release fixtures separate from the opt-in Cambodia alert.
const reviewed=allReviews.filter(r=>!r.reviewedAlert)
import {DAY,HOUR} from './fresh.mjs'
const now=Date.parse('2026-12-24T11:50:00Z')
const config={chat:'123456789',token:'12345678:'+'t'.repeat(36),from:1,bot:'BankruptExeDraftsBot'}
const group='-23456789'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';'))return db.exec(q)
 const records=db.prepare(q).all(...args)
 return {toArray:()=>records}
}}
initX(sql);initLeads(sql);initTelegram(sql);activate(sql,now)
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config)},snapshotData:()=>intel}
const snapshot=rows=>({created:new Date(now).toISOString(),events:rows.map(({reports,...r})=>r),articles:rows.flatMap(r=>r.reports.map(p=>({...p,id:r.id})))})
let intel=snapshot(reviewed)
const post=await composePost(desk,now,'private')
assert.match(post.text,/Indian Bank/)
assert.ok(post.buttons[0][0].copy_text.text.length<=140)
assert.match(post.buttons[0][0].copy_text.text,/^🇮🇳 Indian Bank/)
const fixture=reviewed.find(r=>r.id==='B_indian_bank')
const flash=await composePost({...desk,snapshotData:()=>snapshot([{...fixture,id:'B_test_alert'}])},now,'group',true)
assert.match(flash.buttons[0][0].copy_text.text,/^🇮🇳 Indian Bank .*multiple reports\.$/)
assert.match(onDemand(desk,'article',now).text,/Indian Bank/)
assert.equal(enrich(desk,{id:'editorial:article:y',expires:now+1,text:'#incident=B_sangsangin',buttons:[]},now),undefined)
const row=reviewed[0],latest={...row.reports[0],date:new Date(now-50000).toISOString()}
for(const bad of [
 {...row,attackDate:'2026-12-14'},
 {...row,reports:[latest,{...row.reports[1],date:new Date(now-DAY).toISOString()}]},
 {...row,reports:[latest,{...row.reports[1],date:new Date(now+1000).toISOString()}]},
 {...row,verified:false,backfill:false},reviewed[1]]){
 intel=snapshot([bad])
 assert.match(onDemand(desk,'article',now).text,/No verified/)
}
const old=JSON.stringify([{article:{date:new Date(now-DAY-10).toISOString()}}])
sql.exec("INSERT INTO v_cases VALUES('old','old',?,?,?)",now,old,JSON.stringify({text:'OLD'}))
assert.equal(nextVerified(sql,'group:',0,now),undefined)
sql.exec('DELETE FROM v_cases')
// Exercise scheduled news and its image reply with a fresh, eligible story.
intel=snapshot([{...fixture,id:'B_test_alert'}])
await queueScheduled(desk,now);await queueScheduled(desk,now+15000)
assert.equal(sql.exec('SELECT * FROM editorial_jobs').toArray().length,1)
const calls=[],msg=(text,chat=Number(group))=>({message_id:101,date:Math.floor(now/1000),text,from:{id:Number(config.chat),is_bot:false},chat:{id:chat,type:chat<0?'supergroup':'private',title:'Bankrupt'}})
const list=recipients(desk)
for(const m of [msg('/post',-1234),msg('/image@OtherBot'),{...msg('/article'),date:0},{...msg('/post'),forward_origin:{}},{...msg('/post'),from:{id:6,is_bot:true}},{...msg('/image'),chat:{id:Number(group),type:'group',title:'Other'}}])assert.equal(commandFor(m,list,now),undefined)
assert.equal(commandFor(msg('/post@BankruptExeDraftsBot'),list,now).op,'post')
assert.equal(commandFor(msg('/post@BankruptExeDraftsBot short'),list,now).op,'short')
assert.equal(commandFor(msg('/tweet'),list,now).op,'tweet')
const member={id:12,is_bot:false}
assert.equal(commandFor({...msg('/tweet@BankruptExeDraftsBot Test'),from:member},list,now).op,'tweet')
for(const chat of [-1234,12,Number(config.chat)])assert.equal(commandFor({...msg('/tweet',chat),from:member},list,now),undefined)
for(const extra of [{sender_chat:{}},{forward_origin:{}},{via_bot:{}},{from:{id:12,is_bot:true}}])
 assert.equal(commandFor({...msg('/tweet'),from:member,...extra},list,now),undefined)
assert.equal(commandFor(msg('/tweet@wrong hello'),list,now),undefined)
assert.equal(commandFor(msg('/image short'),list,now),undefined)
const wasm=await WebAssembly.compile(readFileSync('node_modules/@resvg/resvg-wasm/index_bg.wasm'))
let updates=[],attempt=0,mode='ok',photoForm
globalThis.fetch=async(url,options)=>{
 assert.equal(options.redirect,'manual')
 const method=url.split('/').pop()
 if(method==='sendPhoto'){
  const data=options.body
  photoForm=data
  assert.equal(data.getAll('photo').length,1)
  assert.equal(data.get('photo').type,'image/png')
  assert.equal(data.has('media'),false)
  assert.equal(data.has('caption'),false)
  attempt++
  if(mode==='timeout')throw Error('timeout')
  const result={message_id:200+attempt,chat:{id:Number(data.get('chat_id'))}}
  return Response.json({ok:true,result})
 }
 const body=JSON.parse(options.body)
 calls.push({method,body})
 if(method==='getUpdates')return Response.json({ok:true,result:updates})
 if(method==='getChatMember')return Response.json({ok:true,result:{status:'creator',user:{id:body.user_id,is_bot:false}}})
 if(method==='setMyCommands')return Response.json({ok:true,result:true})
 assert.equal(method,'sendMessage')
 return Response.json({ok:true,result:{message_id:300+calls.length,chat:{id:Number(body.chat_id),type:body.chat_id===group?'group':'private'}}})
}
await deliverTelegram(desk,now)
assert.equal(calls.length,1)
assert.equal(calls[0].body.chat_id,group)
assert.match(calls[0].body.text,/Indian Bank/)
assert.doesNotMatch(calls[0].body.text,/Discussion idea/)
const render=d=>renderImage(wasm,d)
await deliverImages(desk,render,now)
await deliverImages(desk,render,now+5000)
assert.equal(attempt,1)
assert.equal(photoForm.get('chat_id'),group)
assert.equal(photoForm.get('allow_paid_broadcast'),'false')
assert.equal(JSON.parse(photoForm.get('reply_parameters')).message_id,301)
const bytes=Buffer.from(await photoForm.get('photo').arrayBuffer())
assert.equal(bytes.readUInt32BE(16),1600)
assert.equal(bytes.readUInt32BE(20),640)
const receipt=sql.exec('SELECT chat,message,parent FROM tg_photos').toArray()
assert.equal(receipt.length,1)
assert.equal(receipt[0].chat,group)
assert.equal(receipt[0].message,201)
assert.ok(JSON.parse(sql.exec('SELECT art FROM tg_media WHERE id=?',receipt[0].parent).toArray()[0].art).tweet)
intel=snapshot(reviewed)
updates=[msg('/post'),msg('/article',Number(config.chat)),msg('/image'),msg('/post@other'),msg('/post',-44)].map((message,i)=>({message,update_id:i+5}))
await pollCommands(desk,now)
await pollCommands(desk,now+60000)
assert.equal(calls.filter(x=>x.method==='setMyCommands').length,2)
assert.equal(calls.filter(x=>x.method==='sendMessage').length,3)
assert.equal(calls.at(-1).body.offset,10)
assert.equal(commandStatus(sql).privateMenu,true)
assert.equal(commandStatus(sql).groupMenu,true)
assert.equal(commandStatus(sql).membershipProbe,1)
assert.equal(sql.exec('SELECT count(*) n FROM tg_commands').toArray()[0].n,3)
await deliverImages(desk,render,now+61000)
await deliverImages(desk,render,now+62000)
assert.equal(attempt,3)
assert.equal(sql.exec('SELECT count(*) n FROM tg_photos WHERE chat=?',group).toArray()[0].n,2)
assert.equal(sql.exec('SELECT count(*) n FROM tg_photos WHERE chat=?',config.chat).toArray()[0].n,1)
assert.equal(sql.exec("SELECT state FROM tg_media WHERE id='group:cmd:7'").toArray()[0].state,'delivered')
updates=[{update_id:10,message:msg('/image')}]
await pollCommands(desk,now+90000)
mode='timeout'
await deliverImages(desk,render,now+91000)
await deliverImages(desk,render,now+150000)
assert.equal(attempt,4)
assert.equal(photoForm.get('chat_id'),group)
assert.equal(sql.exec("SELECT state FROM tg_media WHERE id='group:cmd:10'").toArray()[0].state,'check manually')
// The first picture is older than the newly queued story. Photo replies must
// stay on its content, including when the user keeps replying to the original.
const parent=receipt[0].parent
const saved=id=>JSON.parse(sql.exec('SELECT art FROM tg_media WHERE id=?',id).toArray()[0].art)
const initial=saved(parent)
mode='ok'
const replyPhoto=async (n,photoId,extra={},room=Number(group))=>{
 const at=now+160000+(n-11)*30000
 const command={...msg('/image',room),message_id:400+n,date:Math.floor(at/1000)}
 command.reply_to_message={from:{id:12345678,is_bot:true},chat:command.chat,message_id:photoId,photo:[{file_id:'sample'}],...extra}
 updates=[{update_id:n,message:command}]
 await pollCommands(desk,at)
 await deliverImages(desk,render,at+100)
}
const alternatives=[]
for(const [n,photoId] of [[11,201],[12,201],[13,206]]){
 await replyPhoto(n,photoId)
 const key='group:cmd:'+n
 const item=saved(key)
 assert.equal(item.origin,parent)
 assert.equal(item.expires,initial.expires)
 assert.equal(item.tweet,initial.tweet)
 const {layout,...design}=item.design
 assert.deepEqual(design,initial.design)
 assert.equal(JSON.parse(photoForm.get('reply_parameters')).message_id,400+n)
 assert.equal(sql.exec('SELECT parent FROM tg_photos WHERE chat=? AND message=?',group,200+attempt).toArray()[0].parent,key)
 alternatives.push(Buffer.from(await photoForm.get('photo').arrayBuffer()))
}
assert.equal(attempt,7)
assert.ok(!bytes.equals(alternatives[0])&&!bytes.equals(alternatives[1]))
assert.ok(!alternatives[0].equals(alternatives[1])&&!alternatives[1].equals(alternatives[2]))
await replyPhoto(14,201,{forward_origin:{}})
await replyPhoto(15,201,{from:{id:111,is_bot:true}})
await replyPhoto(16,201,{},Number(config.chat))
await replyPhoto(17,99999)
assert.equal(attempt,7)
sql.exec("UPDATE tg_media SET art=json_set(art,'$.expires',?) WHERE id=?",now,parent)
await replyPhoto(18,201)
assert.equal(attempt,7)
assert.match(calls.at(-1).body.text,/fresh draft or image/)
console.log('Image replies passed. Different PNGs, original text and expiry, repeat requests, chat isolation and stale photos.')
await queueScheduled(desk,now+HOUR)
assert.equal(sql.exec('SELECT * FROM editorial_jobs').toArray().length,1)
await queueScheduled(desk,now+2*HOUR)
assert.equal(sql.exec('SELECT * FROM editorial_jobs').toArray().length,2)
assert.equal(sql.exec('SELECT * FROM x_drafts').toArray().length,0)
console.log('Freshness, group-only two-hour scheduling, chat allowlists, command receipts, one 5:2 PNG per request, uncertain sends and replay checks passed.')
