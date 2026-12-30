import {nextLossNotice} from './arkea-notice.mjs'
import {linksSince} from './published-links.mjs'
import {quoteButton,quoteSection} from './quote-comment.mjs'
import {initPublishing} from './telegram-publish.mjs'
import {enrich,alertArt} from './bulletins.mjs'
import {initEditorial,nextEditorial} from './editorial.mjs'
import {nextCoverage} from './coverage.mjs'
import {enabled,nextVerified,initVerification} from './verification.mjs'
import {initNews,nextNews} from './news.mjs'
import {initAlerts,nextAlert} from './research-alerts.mjs'
export function telegramMessage(chatId,draft,group=false,comment=null){
 const text=draft?.text?.trim()
 if(!(group?/^-[1-9]\d{0,15}$/:/^[1-9]\d{0,15}$/).test(chatId)||!text||text.length>4096||draft.state!=='preview')return null
 const buttons=[]
 if(text.length<=256)buttons.push([{text:comment?'Copy summary':'Copy draft',copy_text:{text}}])
 const refs=[]
 try{
  const u=new URL(draft.source)
  if(u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=1024){
   if(comment)buttons.unshift([quoteButton(comment),{text:'View original on X',url:u.href}])
   else refs.push({text:'Check source',url:u.href})
  }
 }catch{}
 refs.push({text:draft.incident?'View incident':'Bankrupt.exe',url:'https://bankruptdotexe.xyz/'+(draft.incident?'#incident='+encodeURIComponent(draft.incident):'')})
 buttons.push(refs)
 return {chat_id:chatId,text:comment?text+'\n\n'+quoteSection(comment):text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,reply_markup:{inline_keyboard:buttons}}
}

const DAY=86400000
const previewUrl='https://bankruptdotexe.xyz/api/x/preview'
const bot='BankruptExeDraftsBot'

const privateRoute=sql=>sql.exec('SELECT * FROM tg_private_route WHERE singleton=1').toArray()[0]
const privateMove=sql=>sql.exec('SELECT * FROM tg_private_move WHERE singleton=1').toArray()[0]
const handleMatches=(chat,user)=>[chat.username,...(chat.active_usernames||[])].some(u=>u?.toLowerCase()===user)
function credentials(env,sql,control=false){
 try{
  const c=JSON.parse(env.TELEGRAM_DRAFTS)
  const pin=privateRoute(sql)
  if(pin&&(pin.owner!==c.chat||pin.botId!==c.token?.split(':')[0]))return null
  if(c.group)return null
  const move=privateMove(sql)
  if(move&&!control){
   if(!pin||!move.target)return null
   if(move.target!==c.chat){
    c.chat=move.target
    c.from=move.since
    c.receiveOnly=true
   }
  }
  if(c.bot===bot&&typeof c.token==='string'&&/^\d{6,14}:[\w-]{30,60}$/.test(c.token)&&
    typeof c.chat==='string'&&/^[1-9]\d{0,15}$/.test(c.chat)&&Number.isSafeInteger(c.from)&&c.from>0)return c
 }catch{}
 return null
}
export function initTelegram(sql){
 initAlerts(sql)
 initNews(sql)
 initVerification(sql)
 initEditorial(sql)
 initPublishing(sql)
 sql.exec("INSERT OR IGNORE INTO tg_cursor VALUES('xLeadStart',?)",Date.now())
 sql.exec('CREATE TABLE IF NOT EXISTS tg_group(singleton INTEGER PRIMARY KEY CHECK(singleton=1),chat TEXT,owner TEXT,botId TEXT,paired INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS tg_private_move(singleton INTEGER PRIMARY KEY CHECK(singleton=1),name TEXT,since INTEGER,target TEXT)')
 sql.exec('CREATE TABLE IF NOT EXISTS tg_private_route(singleton INTEGER PRIMARY KEY CHECK(singleton=1),owner TEXT,botId TEXT,leaving TEXT,changed INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS tg_delivery(id TEXT PRIMARY KEY,attempt INTEGER,state TEXT,retry INTEGER,tries INTEGER);CREATE INDEX IF NOT EXISTS tg_attempt ON tg_delivery(attempt)')
}
const isGroup=chat=>['group','supergroup'].includes(chat?.type)&&chat.title==='Bankrupt'&&Number.isSafeInteger(chat.id)&&chat.id<0
function pairedGroup(sql,c){
 if(privateRoute(sql))return
 const row=sql.exec('SELECT chat,paired FROM tg_group WHERE singleton=1 AND owner=? AND botId=?',c.chat,c.token.split(':')[0]).toArray()[0]
 if(row&&/^-[1-9]\d{0,15}$/.test(row.chat))return {...c,chat:row.chat,from:row.paired,group:true}
}
async function telegramRead(c,method,params){
 const url='https://api.telegram.org/bot'+c.token+'/'+method+'?'+new URLSearchParams(params)
 const res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000)})
 const data=await res.json()
 if(!res.ok||!data.ok)throw Error('Telegram unavailable')
 return data.result
}
// Owner-authenticated, single assignment. No caller-supplied recipient, token or text.
export async function pairBankrupt(desk){
 const c=credentials(desk.env,desk.sql)
 if(!c)return {state:'unconfigured'}
 const {sql}=desk
 if(privateRoute(sql))return {state:'private only'}
 if(pairedGroup(sql,c))return {state:'paired'}
 const botId=c.token.split(':')[0]
 try{
  const updates=await telegramRead(c,'getUpdates',{timeout:0,limit:100,offset:0})
  const ids=new Set()
  const now=Date.now()
  for(const u of updates){
   const e=u.my_chat_member||u.message
   if(!isGroup(e?.chat)||String(e.from?.id)!==c.chat||!(e.date*1000>=now-3600000&&e.date*1000<=now+60000))continue
   const added=user=>user?.is_bot===true&&String(user.id)===botId&&user.username===bot
   if(u.my_chat_member?e.new_chat_member?.status==='member'&&added(e.new_chat_member.user):e.new_chat_members?.some(added))ids.add(e.chat.id)
  }
  if(ids.size!==1)return {state:ids.size?'ambiguous invitation':'invitation unavailable'}
  const [id]=ids
  const chat=await telegramRead(c,'getChat',{chat_id:id})
  if(!isGroup(chat)||chat.id!==id)return {state:'group mismatch'}
  const member=await telegramRead(c,'getChatMember',{chat_id:id,user_id:botId})
  if(member.status!=='member'||String(member.user?.id)!==botId||member.user?.username!==bot||!member.user?.is_bot)return {state:'membership mismatch'}
  if(chat.permissions?.can_send_messages===false)return {state:'posting restricted'}
  const count=await telegramRead(c,'getChatMemberCount',{chat_id:id})
  if(count!==4)return {state:'membership changed'}
  if(privateRoute(sql))return {state:'private only'}
  sql.exec('INSERT OR IGNORE INTO tg_group VALUES(1,?,?,?,?)',String(id),c.chat,botId,Date.now())
  return {state:pairedGroup(sql,c)?.chat===String(id)?'paired':'already bound'}
 }catch{return {state:'verification unavailable'}}
}
// A change of recipient requires a recent direct Start from the requested
// Telegram account plus an owner-authenticated confirmation. No supplied chat IDs.
// Preserve the original administrator identity. A different user only receives alerts.
async function verifyStart(desk,c,expected,mode,move){
 const {sql}=desk
 if(move.name!==expected)return {state:'recipient mismatch'}
 const now=Date.now()
 if(move.target){
  const target=await telegramRead(c,'getChat',{chat_id:move.target})
  if(target.type!=='private'||String(target.id)!==move.target||!handleMatches(target,expected))return {state:'recipient mismatch'}
  return {state:'private only',verified:true,left:true,receiveOnly:move.target!==c.chat}
 }
 if(mode==='await-start'){
  sql.exec('UPDATE tg_private_move SET since=? WHERE singleton=1 AND target IS NULL',now)
  return {state:'awaiting start',left:true}
 }
 if(now-move.since>900000)return {state:'start expired',left:true}
 const offset=sql.exec("SELECT v FROM tg_cursor WHERE k='offset'").toArray()[0]?.v||0
 const updates=await telegramRead(c,'getUpdates',{timeout:0,limit:100,offset})
 const ids=new Set()
 for(const u of updates){
  const m=u.message
  if(m?.chat?.type!=='private'||m.from?.is_bot!==false||m.chat.id!==m.from.id||!Number.isSafeInteger(m.chat.id)||m.chat.id<=0||
     m.forward_origin||m.forward_date||m.sender_chat||m.via_bot||!Number.isSafeInteger(m.date)||m.date*1000<move.since-1000||
     m.date*1000>now+10000||!/^\/start(?:@BankruptExeDraftsBot)?$/i.test(m.text||''))continue
  const chat=await telegramRead(c,'getChat',{chat_id:m.chat.id})
  if(chat.type==='private'&&chat.id===m.chat.id&&handleMatches(chat,expected))ids.add(String(chat.id))
 }
 if(ids.size!==1)return {state:ids.size?'ambiguous start':'awaiting start',left:true}
 const [id]=ids
 if(mode!=='confirm-start')return {state:'start verified',verified:true,left:true,receiveOnly:id!==c.chat}
 const row=sql.exec('UPDATE tg_private_move SET target=? WHERE singleton=1 AND name=? AND since=? AND target IS NULL RETURNING target',id,expected,move.since).toArray()[0]
 if(!row)return {state:'routing changed'}
 return {state:'private only',verified:true,left:true,receiveOnly:id!==c.chat}
}

// Retire the group locally before leaveChat. A failed exit must never reopen it.
export async function privateTelegram(desk,expected,mode='check'){
 const {sql}=desk
 const c=credentials(desk.env,sql,true)
 if(!c||typeof expected!=='string'||!/^[a-zA-Z0-9_]{5,32}$/.test(expected))return {state:'invalid configuration'}
 expected=expected.toLowerCase()
 const botId=c.token.split(':')[0]
 let verified=false
 try{
  const me=await telegramRead(c,'getMe',{})
  if(!me.is_bot||String(me.id)!==botId||me.username!==bot)return {state:'bot mismatch'}
  const prior=privateRoute(sql),move=privateMove(sql)
  if(move&&prior&&!prior.leaving)return await verifyStart(desk,c,expected,mode,move)
  const owner=await telegramRead(c,'getChat',{chat_id:c.chat})
  if(owner.type!=='private'||String(owner.id)!==c.chat)return {state:'recipient mismatch'}
  verified=handleMatches(owner,expected)
  if(!verified&&mode!=='await-start')return {state:'recipient mismatch'}
  if(move&&move.name!==expected)return {state:'recipient mismatch'}
  if(prior&&!prior.leaving)return {state:'private only',verified,left:true}
  const chat=prior?.leaving||pairedGroup(sql,c)?.chat
  if(!chat||!/^-[1-9]\d{0,15}$/.test(chat))return {state:'no paired group',verified}
  const group=await telegramRead(c,'getChat',{chat_id:chat})
  if(!isGroup(group)||String(group.id)!==chat)return {state:'group mismatch',verified}
  const member=await telegramRead(c,'getChatMember',{chat_id:chat,user_id:botId})
  if(String(member.user?.id)!==botId||!member.user.is_bot||member.user.username!==bot)return {state:'membership mismatch',verified}
  const absent=['left','kicked'].includes(member.status)
  if(!['leave-bankrupt','await-start'].includes(mode))return {state:'ready',verified,group:'Bankrupt',member:!absent}
  if(!prior){
   if(privateRoute(sql)||pairedGroup(sql,c)?.chat!==chat)return {state:'routing changed',verified}
   desk.ctx.storage.transactionSync(()=>{
    sql.exec('INSERT INTO tg_private_route VALUES(1,?,?,?,?)',c.chat,botId,chat,Date.now())
    if(!verified)sql.exec('INSERT INTO tg_private_move VALUES(1,?,?,NULL)',expected,Date.now())
    sql.exec('DELETE FROM tg_group WHERE singleton=1')
    sql.exec("UPDATE tg_publish SET state='expired',body=NULL WHERE owner=? AND state IN ('pending','preparing')",chat)
    sql.exec("DELETE FROM tg_cursor WHERE k IN ('menu10group','memberLookup10')")
   })
  }
  if(!absent){
   const result=await botCall(c,'leaveChat',{chat_id:chat})
   if(result.ok!==true||result.result!==true)return {state:'exit pending',verified}
  }
  sql.exec('UPDATE tg_private_route SET leaving=NULL WHERE singleton=1 AND leaving=?',chat)
  if(!verified)return {state:'awaiting start',left:true}
  return {state:'private only',verified,left:true}
 }catch{return {state:privateRoute(sql)?.leaving?'exit pending':'verification unavailable',verified}}
}
function stats(sql,c){
 const filter=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
 const last=sql.exec('SELECT attempt,state FROM tg_delivery WHERE '+filter+' AND attempt>=? ORDER BY attempt DESC LIMIT 1',c.from).toArray()[0]
 const counts=sql.exec("SELECT count(*) n FROM tg_delivery WHERE "+filter+" AND attempt>=? AND state='delivered' AND id NOT LIKE 'hello:%'",c.from).toArray()[0]
 return {from:c.from,delivered:counts.n,last:last?.attempt,state:last?.state||'waiting for first draft'}
}
export function telegramStatus(desk){
 const c=credentials(desk.env,desk.sql)
 const route=privateRoute(desk.sql)
 if(!c)return {configured:false,privateOnly:!!route,groupLeft:!!route&&!route.leaving,awaitingStart:!!privateMove(desk.sql)}
 const group=pairedGroup(desk.sql,c)
 return {configured:true,bot,receiveOnly:!!c.receiveOnly,privateOnly:!!route,groupLeft:!!route&&!route.leaving,leads:desk.sql.exec("SELECT count(*) received,max(seen) latest FROM research_alerts WHERE seen>=(SELECT v FROM tg_cursor WHERE k='xLeadStart')").toArray()[0],...stats(desk.sql,c),group:group?stats(desk.sql,group):null}
}
function notification(chat,text){
 return {chat_id:chat,text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,
  reply_markup:{inline_keyboard:[[{text:'Open private inbox',url:previewUrl}]]}}
}
// Deliberately opted-in fresh editorial confirmations only. Imports stay silent.
function confirmedReview(desk,prefix,since,now){
 const intel=desk.snapshotData?.()
 if(!intel||!(Date.parse(intel.created)>=since))return
 for(const r of intel.events||[]){
  if(!r.reviewedAlert||!r.backfill)continue
  const p=intel.articles.filter(a=>a.id===r.id).sort((a,b)=>b.date.localeCompare(a.date))
  if(!p.length||p.some(a=>!(Date.parse(a.date)>now-DAY&&Date.parse(a.date)<=now)))continue
  const id=prefix+'verified:'+r.id
  if(desk.sql.exec("SELECT 1 FROM tg_delivery WHERE id=? AND state!='retry'",id).toArray().length)continue
  return {id,draft:{text:r.reviewedAlert,state:'preview',incident:r.id,source:p[0].link,related:r.relatedX?.[0]},
   context:'Verified · '+p.slice(0,2).map(a=>a.source).join(' + ')}
 }
}
function nextMessage(desk,c,now){
 const {sql}=desk
 // One connection test per pairing. Never replay the archive.
 const key='hello:'+c.from
 const welcome=sql.exec('SELECT state FROM tg_delivery WHERE id=?',key).toArray()[0]
 if(!c.group&&(!welcome||welcome.state==='retry'))return {id:key,body:notification(c.chat,
  c.receiveOnly?'Bankrupt.exe alerts are now active in this private chat.':
  'Bankrupt.exe · Private drafts connected\n\nNew drafts will arrive here with source links when available. Tap Copy draft or copy the message, then review and post it yourself.\n\nVerified news publishing is controlled separately.')}
 const since=Math.max(c.from,now-DAY)
 const prefix=c.group?'group:':''
 const verified=enabled(sql)
 const cutover=linksSince(sql)
 if(!c.group){
  const notice=nextLossNotice(sql,c.chat,since,now)
  if(notice)return notice
 }
 // Automatic X posts stay on X. Keep the cutover so legacy drafts stay closed.
 const news=cutover?null:verified?nextVerified(sql,prefix,since,now)||confirmedReview(desk,prefix,since,now):nextNews(sql,prefix,since,now)
 if(news){
  const body=telegramMessage(c.chat,news.draft,c.group,news.comment)
  if(body&&news.draft.related)body.reply_markup.inline_keyboard.push([{text:'Related X lead · Unverified',url:news.draft.related}])
  if(body)body.text=(verified?'🚨 VERIFIED · Bankrupt.exe\n\n':'')+body.text+'\n\n'+news.context
  const article=verified?alertArt(desk,news.draft.incident,now):undefined
  if(article)article.tweet=news.draft.text
  return {id:news.id,body,article}
 }
 const signal=verified&&nextCoverage(sql,prefix,since,now,!!cutover)
 if(signal){
  const body={chat_id:c.chat,text:signal.text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false}
  if(signal.link)body.reply_markup={inline_keyboard:[[{text:'Check source',url:signal.link}]]}
  return {id:signal.id,body}
 }
 let article
 for(let n=0;n<4;n++){
  const job=nextEditorial(sql,prefix,since,now,!!cutover)
  article=enrich(desk,job,now)
  if(!job||article)break
  sql.exec("UPDATE editorial_jobs SET state='held · Sources changed' WHERE id=?",job.id.slice(prefix.length+'editorial:'.length))
 }
 if(article){
  const body={chat_id:c.chat,text:article.text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false}
  if(article.buttons.length)body.reply_markup={inline_keyboard:article.buttons}
  return {id:article.id,body,article}
 }
 if(cutover)return
 const draft=sql.exec(`SELECT d.id,d.body,d.state FROM x_drafts d LEFT JOIN tg_delivery t ON t.id=(? || d.id)
 WHERE d.created>=? AND d.created<=? AND d.state='preview' AND (t.id IS NULL OR t.state='retry')
 AND (?=0 OR (d.id NOT LIKE 'brief:%' AND d.id NOT LIKE 'warning:%'))
 AND (d.id NOT LIKE 'case:%' OR (?=0 AND NOT EXISTS
 (SELECT 1 FROM news_queue n WHERE n.link=json_extract(d.body,'$.source'))))
 ORDER BY d.created,d.id LIMIT 1`,prefix,since,now,Number(verified),Number(verified)).toArray()[0]
 if(draft)return {id:prefix+draft.id,body:telegramMessage(c.chat,{...JSON.parse(draft.body),state:draft.state},c.group)}
 // Only deliver incoming AI-selected groups, never replay the stored backlog.
 const cut=sql.exec("SELECT v FROM tg_cursor WHERE k='xLeadStart'").toArray()[0].v
 const alert=nextAlert(sql,c.chat,prefix,Math.max(since,cut),now)
 if(alert)return alert
 if(verified||c.group)return
 // No X text, IDs, source links or event details leave the private inbox.
 const lead=sql.exec(`SELECT l.group_id FROM x_leads l LEFT JOIN tg_delivery t ON t.id='lead:'||l.group_id
 WHERE l.seen>=? AND l.seen<=? AND (t.id IS NULL OR t.state='retry') AND json_extract(l.body,'$.draft')<>''
 ORDER BY l.seen LIMIT 1`,since,now).toArray()[0]
 if(lead)return {id:'lead:'+lead.group_id,body:notification(c.chat,'Bankrupt.exe · A new lead is ready for review in your private inbox. Verify it before sharing.')}
}
async function send(c,body){
 if(!body)return {state:'invalid draft'}
 const res=await fetch('https://api.telegram.org/bot'+c.token+'/sendMessage',{
  method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},
  body:JSON.stringify(body),signal:AbortSignal.timeout(12000)})
 const value=await res.json()
 if(res.ok&&value?.ok===true&&(c.group?['group','supergroup'].includes(value.result?.chat?.type):value.result?.chat?.type==='private')&&
   String(value.result.chat.id)===c.chat&&value.result.message_id>0)return {state:'delivered',message:value.result.message_id}
 if(value?.ok===false&&res.status===429)return {state:'retry',delay:Math.max(60,Number(value.parameters?.retry_after)||60)}
 if(value?.ok===false&&res.status===400&&body.reply_markup){
  // Explicit rejection only. Older clients may lack support for copy buttons.
  const {reply_markup,link_preview_options,...plain}=body
  const urls=reply_markup.inline_keyboard.flat().map(b=>b.url).filter(u=>u&&!body.text.includes(u))
  const text=urls.reduce((s,url)=>s.length+url.length<4096?s+'\n'+url:s,body.text)
  return send(c,{...plain,link_preview_options:{is_disabled:link_preview_options?.is_disabled!==false},text})
 }
 return {state:value?.ok===false?'rejected':'check manually'}
}
export async function deliverTelegram(desk,now=Date.now()){
 const c=credentials(desk.env,desk.sql)
 if(!c||now<c.from)return
 const group=pairedGroup(desk.sql,c)
 const destinations=group?[c,group]:[c]
 const results=await Promise.allSettled(destinations.map(dest=>deliverTo(desk,dest,now)))
 if(results.some(r=>r.status==='rejected'))throw Error('Telegram queue unavailable')
}
// A service-binding callback can beat the next scheduled run. Both paths
// must take the same per-chat SQL claim before doing any network I/O.
export async function deliverResearch(desk,now=Date.now()){
 if(linksSince(desk.sql))return
 const cut=desk.sql.exec("SELECT v FROM tg_cursor WHERE k='xLeadStart'").toArray()[0]?.v
 if(!cut)return
 const pending=await Promise.all(recipients(desk).map(async c=>{
  const prefix=c.group?'group:':''
  const since=Math.max(cut,c.from,now-DAY)
  const next=()=>nextAlert(desk.sql,c.chat,prefix,since,Math.max(now,Date.now()))
  const task=next()
  if(!task)return
  const filter=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
  const last=desk.sql.exec('SELECT max(attempt) AS stamp,max(retry) AS retry FROM tg_delivery WHERE '+filter).toArray()[0]
  const due=Math.max((last?.stamp||0)+4000,last?.retry||0)
  if(due>now)return due
  await sendClaimed(desk,c,task,now)
  if(next())return Math.max(now+4100,Date.now()+200)
 }))
 return Math.min(...pending.filter(Boolean))
}
async function deliverTo(desk,c,now){
 const {sql}=desk
 if(now<c.from)return
 const filter=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
 // Claim before I/O. Never retry timeouts, crashes, or ambiguous acknowledgements.
 if(sql.exec('SELECT 1 FROM tg_delivery WHERE '+filter+' AND (attempt>? OR retry>?) LIMIT 1',now-15000,now).toArray().length)return
 const task=nextMessage(desk,c,now)
 if(!task)return
 return sendClaimed(desk,c,task,now)
}
async function sendClaimed(desk,c,task,now){
 const {sql}=desk
 const claim=sql.exec(`INSERT INTO tg_delivery VALUES(?,?,'check manually',0,1)
 ON CONFLICT(id) DO UPDATE SET attempt=excluded.attempt,state='check manually',retry=0,tries=tries+1
 WHERE state='retry' AND retry<=? RETURNING tries`,task.id,now,now).toArray()[0]
 if(!claim)return
 let result
 try{result=await send(c,task.body)}catch{return}
 const state=result.state==='retry'&&claim.tries>=4?'rate limited':result.state
 sql.exec('UPDATE tg_delivery SET state=?,retry=? WHERE id=?',state,result.delay?now+result.delay*1000:0,task.id)
 if(state==='delivered'&&task.article?.art)rememberMedia(sql,task.id,now,result.message,{...task.article,buttons:task.article.buttons||task.body.reply_markup?.inline_keyboard})
}

// The text and image have separate receipts. Never resend the
// article if the media upload fails or the Telegram response is ambiguous.
export function recipients(desk){
 const c=credentials(desk.env,desk.sql)
 return c?[c,pairedGroup(desk.sql,c)].filter(Boolean):[]
}
export function rememberMedia(sql,id,now,message,item,state='pending'){
 sql.exec('INSERT OR IGNORE INTO tg_media(id,created,state,reply,art) VALUES(?,?,?,?,?)',
  id,now,state,message,JSON.stringify({design:item.art,origin:item.origin,expires:item.expires,tweet:item.tweet||item.buttons?.[0]?.[0]?.copy_text?.text}))
}
export async function botCall(c,method,payload){
 const form=payload instanceof FormData
 const res=await fetch('https://api.telegram.org/bot'+c.token+'/'+method,{
  method:'POST',redirect:'manual',signal:AbortSignal.timeout(form?30000:12000),
  headers:form?{}:{'Content-Type':'application/json'},body:form?payload:JSON.stringify(payload)})
 return res.json()
}
export async function direct(c,item,reply){
 const body={chat_id:c.chat,text:item.text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,
  reply_parameters:{message_id:reply,allow_sending_without_reply:false}}
 if(item.buttons?.length)body.reply_markup={inline_keyboard:item.buttons}
 return send(c,body)
}
async function sendImage(c,bytes,reply){
 if(!bytes?.length||bytes.length>9999999)throw Error('Invalid artwork')
 const form=new FormData()
 form.set('chat_id',c.chat)
 form.set('allow_paid_broadcast','false')
 form.set('disable_notification','true')
 form.set('reply_parameters',JSON.stringify({message_id:reply,allow_sending_without_reply:false}))
 form.set('photo',new Blob([bytes],{type:'image/png'}),'Bankrupt.png')
 const v=await botCall(c,'sendPhoto',form)
 const m=v.result
 if(v.ok===true&&m?.message_id>0&&String(m.chat?.id)===c.chat)return {state:'delivered',message:m.message_id}
 if(v.ok===false&&v.error_code===429)return {state:'retry',delay:Math.max(60,v.parameters?.retry_after||60)}
 return {state:v.ok===false?'rejected':'check manually'}
}
export async function deliverImages(desk,render,now=Date.now()){
 const {sql}=desk
 sql.exec('DELETE FROM tg_media WHERE created<?',now-2*DAY)
 sql.exec("UPDATE tg_media SET state='retry' WHERE state='rendering' AND retry<=? AND tries<3",now)
 let key,image
 for(const c of recipients(desk)){
  const dest=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
  const row=sql.exec(`SELECT * FROM tg_media WHERE ${dest} AND created>=? AND state IN ('pending','retry') AND retry<=?
   AND json_extract(art,'$.expires')>? ORDER BY created LIMIT 1`,Math.max(c.from,now-DAY),now,now).toArray()[0]
  if(!row)continue
  const claim=sql.exec("UPDATE tg_media SET state='rendering',tries=tries+1,retry=? WHERE id=? AND state IN ('pending','retry') RETURNING tries",now+120000,row.id).toArray()[0]
  if(!claim)continue
  try{
   if(key!==row.art){image=await render(JSON.parse(row.art).design);key=row.art}
  }catch{
   sql.exec("UPDATE tg_media SET state=?,retry=? WHERE id=?",claim.tries<3?'retry':'render failed',now+60000,row.id)
   continue
  }
  // Persist before the outbound call. Never retry an uncertain send.
  sql.exec("UPDATE tg_media SET state='check manually' WHERE id=?",row.id)
  try{
   const result=await sendImage(c,image,row.reply)
   if(result.message)sql.exec('INSERT OR REPLACE INTO tg_photos VALUES(?,?,?,?)',c.chat,result.message,row.id,now)
   sql.exec("UPDATE tg_media SET state=?,retry=? WHERE id=?",result.state==='retry'&&claim.tries>=4?'rate limited':result.state,now+(result.delay||0)*1000,row.id)
  }catch{}
 }
}
