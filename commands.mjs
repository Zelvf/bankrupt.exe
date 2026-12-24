import {nextLayout} from './art/layout.mjs'
import {requestTweet,confirmTweet,purgePublishing,groupMember} from './telegram-publish.mjs'
import {composePost,recordPick} from './post-drafts.mjs'
import {botCall,direct,recipients,rememberMedia} from './telegram.mjs'
import {onDemand} from './bulletins.mjs'
import {DAY} from './fresh.mjs'

const commands=[
 ['post','Get a short 🚨 tweet and two longer takes on fresh bank news'],
 ['article','Get an article based on verified reporting from the last 24 hours'],
 ['image','Get one 5:2 image. Reply to a bot image for another design'],
 ['tweet','Preview text or a photo for X · Any member can approve group previews'],
 ['help','See how verification and images work']
].map(([command,description])=>({command,description}))
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const value=(sql,k)=>one(sql,'SELECT v FROM tg_cursor WHERE k=?',k)?.v||0
const put=(sql,k,v)=>sql.exec('INSERT OR REPLACE INTO tg_cursor VALUES(?,?)',k,v)
const help={text:'Bankrupt.exe · Telegram drafts\n\n/post   A short 🚨 tweet and two longer takes.\n/post short   Only the short tweet, with a copy button.\n/article   A fresh, verified article when available\n/image   Reply to a draft for one 5:2 image. Reply to the image with /image to change the design for that same story.\n\nIf no current story qualifies, /post offers a discussion idea. The group receives a draft every two hours. News must be less than 24 hours old. Figures describe our coverage. Check the linked sources before sharing. \n\n/tweet   Anyone in the Bankrupt group can submit a tweet. Reply to a bot draft or your own message with /tweet, type /tweet followed by your text, or use it as a photo caption. Any member can tap Post to X on a group preview, including their own. This publishes to @Bankruptexe and uses X credits. Private previews stay owner-only. Previews expire within 10 minutes.'}
export function commandFor(m,list,now){
 if(!m||!Number.isSafeInteger(m.message_id)||!Number.isSafeInteger(m.from?.id)||m.from.is_bot!==false||
    m.sender_chat||m.forward_origin||m.forward_date||m.via_bot||!Number.isSafeInteger(m.date)||Math.abs(now-m.date*1000)>300000)return
 const c=list.find(x=>x.chat===String(m.chat?.id)&&m.date*1000>=x.from)
 if(!c)return
 if(c.group?(!['group','supergroup'].includes(m.chat.type)||m.chat.title!=='Bankrupt'):
    (m.chat.type!=='private'||String(m.from.id)!==c.chat))return
 const tweet=/^\/tweet(?:@(\w+))?(?:\s|$)/i.exec(m.text||m.caption||'')
 if(tweet){
  if(tweet[1]&&tweet[1].toLowerCase()!==c.bot.toLowerCase())return
  return {c,op:'tweet'}
 }
 const match=/^\/(post|article|images?|help|start)(?:@([\w]+))?(?:[ \t]+(short))?\s*$/i.exec(m.text||'')
 if(!match||match[2]&&match[2].toLowerCase()!==c.bot.toLowerCase())return
 if(match[3]&&match[1].toLowerCase()!=='post')return
 return {c,op:match[3]?'short':match[1].toLowerCase().replace(/^images$/,'image')}
}
async function answer(desk,now,update,c,op){
 const {sql}=desk,m=update.message
 const prefix=c.group?'group:':'',id=prefix+'cmd:'+update.update_id
 if(op==='tweet')return requestTweet(desk,c,recipients(desk)[0],m,now)
 if(op==='image'){
  const prior=m.reply_to_message
  const room=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
  // Telegram photo IDs differ from the draft and command they reply to.
  const photo=prior?.photo&&one(sql,'SELECT parent FROM tg_photos WHERE chat=? AND message=?',c.chat,prior.message_id)
  const recent=prior?.photo?
   photo&&one(sql,`SELECT id,art,state FROM tg_media WHERE ${room} AND created>? AND id=?`,now-DAY,photo.parent):
   one(sql,`SELECT id,art,state FROM tg_media WHERE ${room} AND created>? AND (?=0 OR reply=?) ORDER BY created DESC,rowid DESC LIMIT 1`,now-DAY,prior?.message_id||0,prior?.message_id||0)
  const entry=recent&&JSON.parse(recent.art)
  if(prior&&(!entry?.design||!(entry.expires>now)||prior.from?.is_bot!==true||String(prior.from.id)!==c.token.split(':')[0]||
   String(prior.chat?.id)!==c.chat||prior.forward_origin||prior.forward_date||prior.sender_chat)){
   return (await direct(c,{text:'Reply to a fresh draft or image from this bot in this chat. Expired or forwarded items cannot be used.'},m.message_id)).state
  }
  let item
  if(entry?.design&&entry.expires>now){
   const origin=entry.origin||recent.id
   const last=one(sql,`SELECT art FROM tg_media WHERE ${room} AND json_extract(art,'$.origin')=? AND state IN ('pending','rendering','retry','delivered','check manually') ORDER BY created DESC,rowid DESC LIMIT 1`,origin)
   const latest=last&&JSON.parse(last.art).design
   const design={...entry.design}
   if(latest||photo||recent.state!=='available'){
    design.layout=nextLayout(design,latest,photo&&prior.caption)
   }
   item={art:design,origin,expires:entry.expires,tweet:entry.tweet}
  }else item=onDemand(desk,op,now)
  rememberMedia(sql,id,now,m.message_id,item)
  return 'queued'
 }
 const room=c.group?'group':'private'
 const isPost=op==='post'||op==='short'
 const item=isPost?await composePost(desk,now,room,false,op==='short')||{text:'No fresh draft passed checks. Please try again shortly.'}:
  op==='help'||op==='start'?help:onDemand(desk,op,now)
 const outcome=await direct(c,item,m.message_id)
 if(outcome.message&&isPost&&item.topic)recordPick(sql,room,item,now)
 if(outcome.message&&item.art)rememberMedia(sql,id,now,outcome.message,item,op==='article'?'pending':'available')
 return outcome.state
}
export async function pollCommands(desk,now=Date.now()){
 const {sql}=desk,list=recipients(desk),started=Date.now()
 if(!list.length||value(sql,'nextPoll')>now)return
 put(sql,'nextPoll',now+25000)
 purgePublishing(sql,now)
 for(const c of list){
  const key='menu10'+(c.group?'group':'private')
  if(value(sql,key))continue
  try{
   const res=await botCall(c,'setMyCommands',{commands,scope:{type:'chat',chat_id:c.chat}})
   if(res.ok){
    put(sql,key,1)
    // Probe read access once per menu rollout. Never reuse it for approval.
    if(c.group)put(sql,'memberLookup10',await groupMember(c,Number(list[0].chat))?1:-1)
   }
  }catch{}
 }
 const offset=value(sql,'offset')
 const res=await botCall(list[0],'getUpdates',{offset,timeout:0,limit:50,allowed_updates:['message','my_chat_member','callback_query']})
 if(!res.ok||!Array.isArray(res.result)){put(sql,'apiError',Number(res.error_code)||1);return}
 put(sql,'apiError',0)
 put(sql,'checked',now)
 sql.exec('DELETE FROM tg_commands WHERE at<?',now-2*DAY)
 let processed=0
 for(const update of res.result){
  const n=update.update_id
  if(!Number.isSafeInteger(n)||n<offset||n<value(sql,'offset'))continue
  const request=update.callback_query?{op:'confirm'}:commandFor(update.message,list,now)
  if(request&&processed>=5)break
  put(sql,'offset',n+1)
  if(!request||!one(sql,"INSERT OR IGNORE INTO tg_commands VALUES(?,?,'check manually') RETURNING id",n,now))continue
  processed++
  try{
   const at=now+(Date.now()-started)
   const state=request.op==='confirm'?await confirmTweet(desk,list[0],update.callback_query,at):await answer(desk,at,update,request.c,request.op)
   sql.exec('UPDATE tg_commands SET state=? WHERE id=?',state,n)
  }catch{}
 }
}
export function commandStatus(sql){
 return {membershipProbe:value(sql,'memberLookup10'),checked:value(sql,'checked'),error:value(sql,'apiError'),privateMenu:!!value(sql,'menu10private'),groupMenu:!!value(sql,'menu10group'),
  postStyles:sql.exec("SELECT style,count(*) n FROM post_picks GROUP BY style").toArray(),
  requests:sql.exec('SELECT state,count(*) n FROM tg_commands GROUP BY state').toArray(),
  albums:sql.exec('SELECT state,count(*) n FROM tg_media GROUP BY state').toArray()}
}
