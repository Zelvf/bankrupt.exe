import {initEditorial,nextEditorial} from './editorial.mjs'
import {enabled,nextVerified,initVerification} from './verification.mjs'
import {initNews,nextNews} from './news.mjs'
import {initAlerts,nextAlert} from './research-alerts.mjs'
export function telegramMessage(chatId,draft,group=false){
 const text=draft?.text?.trim()
 if(!(group?/^-[1-9]\d{0,15}$/:/^[1-9]\d{0,15}$/).test(chatId)||!text||text.length>4096||draft.state!=='preview')return null
 const buttons=[]
 if(text.length<=256)buttons.push([{text:'Copy draft',copy_text:{text}}])
 const refs=[]
 try{
  const u=new URL(draft.source)
  if(u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=1024)
   refs.push({text:'Check source',url:u.href})
 }catch{}
 refs.push({text:draft.incident?'View incident':'Bankrupt.exe',url:'https://bankruptdotexe.xyz/'+(draft.incident?'#incident='+encodeURIComponent(draft.incident):'')})
 buttons.push(refs)
 return {chat_id:chatId,text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,reply_markup:{inline_keyboard:buttons}}
}

const DAY=86400000
const previewUrl='https://bankruptdotexe.xyz/api/x/preview'
const bot='BankruptExeDraftsBot'

function credentials(env){
 try{
  const c=JSON.parse(env.TELEGRAM_DRAFTS)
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
 sql.exec('CREATE TABLE IF NOT EXISTS tg_group(singleton INTEGER PRIMARY KEY CHECK(singleton=1),chat TEXT,owner TEXT,botId TEXT,paired INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS tg_delivery(id TEXT PRIMARY KEY,attempt INTEGER,state TEXT,retry INTEGER,tries INTEGER);CREATE INDEX IF NOT EXISTS tg_attempt ON tg_delivery(attempt)')
}
const isGroup=chat=>['group','supergroup'].includes(chat?.type)&&chat.title==='Bankrupt'&&Number.isSafeInteger(chat.id)&&chat.id<0
function pairedGroup(sql,c){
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
 const c=credentials(desk.env)
 if(!c)return {state:'unconfigured'}
 const {sql}=desk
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
  sql.exec('INSERT OR IGNORE INTO tg_group VALUES(1,?,?,?,?)',String(id),c.chat,botId,Date.now())
  return {state:pairedGroup(sql,c)?.chat===String(id)?'paired':'already bound'}
 }catch{return {state:'verification unavailable'}}
}
function stats(sql,c){
 const filter=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
 const last=sql.exec('SELECT attempt,state FROM tg_delivery WHERE '+filter+' AND attempt>=? ORDER BY attempt DESC LIMIT 1',c.from).toArray()[0]
 const counts=sql.exec("SELECT count(*) n FROM tg_delivery WHERE "+filter+" AND attempt>=? AND state='delivered' AND id NOT LIKE 'hello:%'",c.from).toArray()[0]
 return {from:c.from,delivered:counts.n,last:last?.attempt,state:last?.state||'waiting for first draft'}
}
export function telegramStatus(desk){
 const c=credentials(desk.env)
 if(!c)return {configured:false}
 const group=pairedGroup(desk.sql,c)
 return {configured:true,bot,...stats(desk.sql,c),group:group?stats(desk.sql,group):null}
}
function notification(chat,text){
 return {chat_id:chat,text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,
  reply_markup:{inline_keyboard:[[{text:'Open private inbox',url:previewUrl}]]}}
}
function nextMessage(sql,c,now){
 // One connection test per pairing. Never replay the archive.
 const key='hello:'+c.from
 const welcome=sql.exec('SELECT state FROM tg_delivery WHERE id=?',key).toArray()[0]
 if(!c.group&&(!welcome||welcome.state==='retry'))return {id:key,body:notification(c.chat,
  'Bankrupt.exe · Private drafts connected\n\nNew drafts will arrive here with source links when available. Tap Copy draft or copy the message, then review and post it yourself.\n\nAutomatic X posting is off.')}
 const since=Math.max(c.from,now-DAY)
 const prefix=c.group?'group:':''
 const verified=enabled(sql)
 const news=verified?nextVerified(sql,prefix,since,now):nextNews(sql,prefix,since,now)
 if(news){
  const body=telegramMessage(c.chat,news.draft,c.group)
  if(body&&news.draft.related)body.reply_markup.inline_keyboard.push([{text:'Related X lead · Unverified',url:news.draft.related}])
  if(body)body.text+='\n\n'+news.context
  return {id:news.id,body}
 }
 const article=nextEditorial(sql,prefix,since,now)
 if(article){
  const body={chat_id:c.chat,text:article.text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false}
  if(article.buttons.length)body.reply_markup={inline_keyboard:article.buttons}
  return {id:article.id,body}
 }
 const draft=sql.exec(`SELECT d.id,d.body,d.state FROM x_drafts d LEFT JOIN tg_delivery t ON t.id=(? || d.id)
 WHERE d.created>=? AND d.created<=? AND d.state='preview' AND (t.id IS NULL OR t.state='retry')
 AND (d.id NOT LIKE 'case:%' OR (?=0 AND NOT EXISTS
 (SELECT 1 FROM news_queue n WHERE n.link=json_extract(d.body,'$.source'))))
 ORDER BY d.created,d.id LIMIT 1`,prefix,since,now,Number(verified)).toArray()[0]
 if(draft)return {id:prefix+draft.id,body:telegramMessage(c.chat,{...JSON.parse(draft.body),state:draft.state},c.group)}
 if(verified)return
 const alert=nextAlert(sql,c.chat,prefix,since,now)
 if(alert)return alert
 if(c.group)return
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
   String(value.result.chat.id)===c.chat&&value.result.message_id>0)return {state:'delivered'}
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
 const c=credentials(desk.env)
 if(!c||now<c.from)return
 const group=pairedGroup(desk.sql,c)
 const destinations=group?[c,group]:[c]
 const results=await Promise.allSettled(destinations.map(dest=>deliverTo(desk.sql,dest,now)))
 if(results.some(r=>r.status==='rejected'))throw Error('Telegram queue unavailable')
}
async function deliverTo(sql,c,now){
 if(now<c.from)return
 const filter=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
 // Claim before I/O. Never retry timeouts, crashes, or ambiguous acknowledgements.
 if(sql.exec('SELECT 1 FROM tg_delivery WHERE '+filter+' AND (attempt>? OR retry>?) LIMIT 1',now-15000,now).toArray().length)return
 const task=nextMessage(sql,c,now)
 if(!task)return
 const claim=sql.exec(`INSERT INTO tg_delivery VALUES(?,?,'check manually',0,1)
 ON CONFLICT(id) DO UPDATE SET attempt=excluded.attempt,state='check manually',retry=0,tries=tries+1
 WHERE state='retry' AND retry<=? RETURNING tries`,task.id,now,now).toArray()[0]
 if(!claim)return
 let result
 try{result=await send(c,task.body)}catch{return}
 const state=result.state==='retry'&&claim.tries>=4?'rate limited':result.state
 sql.exec('UPDATE tg_delivery SET state=?,retry=? WHERE id=?',state,result.delay?now+result.delay*1000:0,task.id)
}
