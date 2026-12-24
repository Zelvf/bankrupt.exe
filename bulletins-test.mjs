import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram,deliverAlbums,recipients} from './telegram.mjs'
import {activate,nextVerified} from './verification.mjs'
import {commandFor,pollCommands,commandStatus} from './commands.mjs'
import {queueScheduled,composePost} from './post-drafts.mjs'
import {onDemand,enrich} from './bulletins.mjs'
import {renderAlbum} from './art/render.mjs'
import {reviewed} from './reviewed.mjs'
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
assert.match(post.buttons[0][0].copy_text.text,/^🚨 .*Indian Bank/)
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
let updates=[],attempt=0,mode='ok',photos
globalThis.fetch=async(url,options)=>{
 assert.equal(options.redirect,'manual')
 const method=url.split('/').pop()
 if(method==='sendMediaGroup'){
  const data=options.body
  photos=data
  attempt++
  if(mode==='timeout')throw Error('timeout')
  const result=JSON.parse(data.get('media')).map((p,i)=>({message_id:200+i,chat:{id:Number(data.get('chat_id'))}}))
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
assert.match(calls[0].body.text,/Discussion idea/)
const render=d=>renderAlbum(wasm,d)
await deliverAlbums(desk,render,now)
await deliverAlbums(desk,render,now+5000)
assert.equal(attempt,1)
assert.equal(photos.get('chat_id'),group)
assert.equal(photos.get('allow_paid_broadcast'),'false')
assert.equal(JSON.parse(photos.get('reply_parameters')).message_id,301)
assert.equal(JSON.parse(photos.get('media')).length,3)
for(const i of [0,1,2]){
 const bytes=Buffer.from(await photos.get('image'+i).arrayBuffer())
 assert.equal(bytes.readUInt32BE(16),1600);assert.equal(bytes.readUInt32BE(20),640)
}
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
mode='timeout'
await deliverAlbums(desk,render,now+61000)
await deliverAlbums(desk,render,now+150000)
assert.equal(attempt,3)
assert.equal(photos.get('chat_id'),group)
assert.equal(sql.exec("SELECT state FROM tg_media WHERE id='group:cmd:7'").toArray()[0].state,'check manually')
await queueScheduled(desk,now+HOUR)
assert.equal(sql.exec('SELECT * FROM editorial_jobs').toArray().length,1)
await queueScheduled(desk,now+2*HOUR)
assert.equal(sql.exec('SELECT * FROM editorial_jobs').toArray().length,2)
assert.equal(sql.exec('SELECT * FROM x_drafts').toArray().length,0)
console.log('Freshness, group-only two-hour scheduling, chat allowlists, command receipts, three 5:2 PNGs, uncertain sends and replay checks passed.')
