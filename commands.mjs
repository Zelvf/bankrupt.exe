import {composePost,recordPick} from './post-drafts.mjs'
import {botCall,direct,recipients,rememberMedia} from './telegram.mjs'
import {onDemand} from './bulletins.mjs'
import {DAY} from './fresh.mjs'

const commands=[
 ['post','Get creative post options on the latest bank headlines'],
 ['article','Get an article based on verified reporting from the last 24 hours'],
 ['image','Get three 5:2 images. Reply to a draft to use that draft'],
 ['help','See how verification and images work']
].map(([command,description])=>({command,description}))
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const value=(sql,k)=>one(sql,'SELECT v FROM tg_cursor WHERE k=?',k)?.v||0
const put=(sql,k,v)=>sql.exec('INSERT OR REPLACE INTO tg_cursor VALUES(?,?)',k,v)
const help={text:'Bankrupt.exe · Telegram drafts\n\n/post   Fresh headline and copy-ready angles. Ask again for a different take.\n/article   A fresh, verified article when available\n/image   Three 5:2 designs. Reply to a draft for its images.\n\nIf no current story qualifies, /post offers a discussion idea. The group receives a draft every two hours. News must be less than 24 hours old. Figures describe our coverage. Check the linked sources before sharing. Nothing is posted to X.'}
export function commandFor(m,list,now){
 if(!m||!Number.isSafeInteger(m.message_id)||!Number.isSafeInteger(m.from?.id)||m.from.is_bot!==false||
    m.sender_chat||m.forward_origin||m.forward_date||m.via_bot||!Number.isSafeInteger(m.date)||Math.abs(now-m.date*1000)>300000)return
 const c=list.find(x=>x.chat===String(m.chat?.id)&&m.date*1000>=x.from)
 if(!c)return
 if(c.group?(!['group','supergroup'].includes(m.chat.type)||m.chat.title!=='Bankrupt'):
    (m.chat.type!=='private'||String(m.from.id)!==c.chat))return
 const match=/^\/(post|article|images?|help|start)(?:@([\w]+))?\s*$/i.exec(m.text||'')
 if(!match||match[2]&&match[2].toLowerCase()!==c.bot.toLowerCase())return
 return {c,op:match[1].toLowerCase().replace(/^images$/,'image')}
}
async function answer(desk,now,update,c,op){
 const {sql}=desk,m=update.message
 const prefix=c.group?'group:':'',id=prefix+'cmd:'+update.update_id
 const prior=m.reply_to_message
 const recent=one(sql,`SELECT art FROM tg_media WHERE ${c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"} AND created>?
 AND (?=0 OR reply=?) ORDER BY created DESC LIMIT 1`,now-DAY,prior?.message_id||0,prior?.message_id||0)
 if(op==='image'){
  const entry=recent&&JSON.parse(recent.art)
  if(prior&&(!entry||entry.expires<=now||String(prior.from?.id)!==c.token.split(':')[0])){
   return (await direct(c,{text:'Reply to a fresh draft from this bot. Older drafts, unrelated messages and expired reports cannot be used.'},m.message_id)).state
  }
  const item=entry?.expires>now?{art:entry.design,expires:entry.expires}:onDemand(desk,op,now)
  rememberMedia(sql,id,now,m.message_id,item)
  return 'queued'
 }
 const room=c.group?'group':'private'
 const item=op==='post'?await composePost(desk,now,room)||{text:'No fresh draft passed checks. Please try again shortly.'}:
  op==='help'||op==='start'?help:onDemand(desk,op,now)
 const outcome=await direct(c,item,m.message_id)
 if(outcome.message&&op==='post'&&item.topic)recordPick(sql,room,item,now)
 if(outcome.message&&item.art)rememberMedia(sql,id,now,outcome.message,item,op==='article'?'pending':'available')
 return outcome.state
}
export async function pollCommands(desk,now=Date.now()){
 const {sql}=desk,list=recipients(desk)
 if(!list.length||value(sql,'nextPoll')>now)return
 put(sql,'nextPoll',now+25000)
 for(const c of list){
  const key='menu4'+(c.group?'group':'private')
  if(value(sql,key))continue
  try{
   const res=await botCall(c,'setMyCommands',{commands,scope:{type:'chat',chat_id:c.chat}})
   if(res.ok)put(sql,key,1)
  }catch{}
 }
 const offset=value(sql,'offset')
 const res=await botCall(list[0],'getUpdates',{offset,timeout:0,limit:50,allowed_updates:['message','my_chat_member']})
 if(!res.ok||!Array.isArray(res.result)){put(sql,'apiError',Number(res.error_code)||1);return}
 put(sql,'apiError',0)
 put(sql,'checked',now)
 sql.exec('DELETE FROM tg_commands WHERE at<?',now-2*DAY)
 let processed=0
 for(const update of res.result){
  const n=update.update_id
  if(!Number.isSafeInteger(n)||n<offset||n<value(sql,'offset'))continue
  const request=commandFor(update.message,list,now)
  if(request&&processed>=5)break
  put(sql,'offset',n+1)
  if(!request||!one(sql,"INSERT OR IGNORE INTO tg_commands VALUES(?,?,'check manually') RETURNING id",n,now))continue
  processed++
  try{
   const state=await answer(desk,now,update,request.c,request.op)
   sql.exec('UPDATE tg_commands SET state=? WHERE id=?',state,n)
  }catch{}
 }
}
export function commandStatus(sql){
 return {checked:value(sql,'checked'),error:value(sql,'apiError'),privateMenu:!!value(sql,'menu4private'),groupMenu:!!value(sql,'menu4group'),
  postStyles:sql.exec("SELECT style,count(*) n FROM post_picks GROUP BY style").toArray(),
  requests:sql.exec('SELECT state,count(*) n FROM tg_commands GROUP BY state').toArray(),
  albums:sql.exec('SELECT state,count(*) n FROM tg_media GROUP BY state').toArray()}
}
