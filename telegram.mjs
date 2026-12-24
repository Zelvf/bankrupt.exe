// Private manual publishing workflow. Only original editorial drafts are eligible.
export function telegramMessage(chatId,draft){
 const text=draft?.text?.trim()
 if(!/^\d{1,16}$/.test(chatId)||!text||text.length>4096||draft.state!=='preview')return null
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
 sql.exec('CREATE TABLE IF NOT EXISTS tg_delivery(id TEXT PRIMARY KEY,attempt INTEGER,state TEXT,retry INTEGER,tries INTEGER);CREATE INDEX IF NOT EXISTS tg_attempt ON tg_delivery(attempt)')
}
export function telegramStatus(desk){
 const c=credentials(desk.env)
 if(!c)return {configured:false}
 const last=desk.sql.exec('SELECT attempt,state FROM tg_delivery WHERE attempt>=? ORDER BY attempt DESC LIMIT 1',c.from).toArray()[0]
 const counts=desk.sql.exec("SELECT count(*) n FROM tg_delivery WHERE attempt>=? AND state='delivered' AND id NOT LIKE 'hello:%'",c.from).toArray()[0]
 return {configured:true,bot,from:c.from,delivered:counts.n,last:last?.attempt,state:last?.state||'waiting for first check'}
}
function notification(chat,text){
 return {chat_id:chat,text,link_preview_options:{is_disabled:true},allow_paid_broadcast:false,
  reply_markup:{inline_keyboard:[[{text:'Open private inbox',url:previewUrl}]]}}
}
function nextMessage(sql,c,now){
 // One connection test per pairing. Never replay the archive.
 const key='hello:'+c.from
 const welcome=sql.exec('SELECT state FROM tg_delivery WHERE id=?',key).toArray()[0]
 if(!welcome||welcome.state==='retry')return {id:key,body:notification(c.chat,
  'Bankrupt.exe · Private drafts connected\n\nNew drafts will arrive here with source links when available. Tap Copy draft or copy the message, then review and post it yourself.\n\nAutomatic X posting is off.')}
 const since=Math.max(c.from,now-DAY)
 const draft=sql.exec(`SELECT d.id,d.body,d.state FROM x_drafts d LEFT JOIN tg_delivery t ON t.id=d.id
 WHERE d.created>=? AND d.created<=? AND d.state='preview' AND (t.id IS NULL OR t.state='retry')
 ORDER BY d.created,d.id LIMIT 1`,since,now).toArray()[0]
 if(draft)return {id:draft.id,body:telegramMessage(c.chat,{...JSON.parse(draft.body),state:draft.state})}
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
 if(res.ok&&value?.ok===true&&value.result?.chat?.type==='private'&&
   String(value.result.chat.id)===c.chat&&value.result.message_id>0)return {state:'delivered'}
 if(value?.ok===false&&res.status===429)return {state:'retry',delay:Math.max(60,Number(value.parameters?.retry_after)||60)}
 if(value?.ok===false&&res.status===400&&body.reply_markup){
  // Explicit rejection only. Older clients may lack support for copy buttons.
  const {reply_markup,...plain}=body
  const urls=reply_markup.inline_keyboard.flat().map(b=>b.url).filter(Boolean)
  return send(c,{...plain,text:[body.text,...urls].join('\n')})
 }
 return {state:value?.ok===false?'rejected':'check manually'}
}
export async function deliverTelegram(desk,now=Date.now()){
 const c=credentials(desk.env)
 if(!c||now<c.from)return
 const {sql}=desk
 // Claim before I/O. Never retry timeouts, crashes, or ambiguous acknowledgements.
 if(sql.exec('SELECT 1 FROM tg_delivery WHERE attempt>? OR retry>? LIMIT 1',now-15000,now).toArray().length)return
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
