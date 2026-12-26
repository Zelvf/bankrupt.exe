// Manual Telegram submissions still require confirmation of the exact preview.
import {accessForPosting,fingerprint} from './x-oauth.mjs'
import {botCall,direct,recipients} from './telegram.mjs'
import {initPublication} from './x-publication.mjs'
import {storyTopic} from './story-topic.mjs'
import {initStories,covered,recordStory} from './story-ledger.mjs'
import {DAY} from './fresh.mjs'
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const url='https://api.x.com/2/'
const usage='Reply to a recent bot draft or your own text or captioned photo with /tweet. To attach a photo, reply to it with /tweet followed by your text. Anyone in the Bankrupt group can approve group previews.'
export function initPublishing(sql){
 initPublication(sql)
 sql.exec(`CREATE TABLE IF NOT EXISTS tg_publish(
  id TEXT PRIMARY KEY,owner TEXT,account TEXT,preview INTEGER,expires INTEGER,
  state TEXT,body TEXT,digest TEXT,remote TEXT);
 CREATE INDEX IF NOT EXISTS publish_expiry ON tg_publish(expires);
 CREATE TABLE IF NOT EXISTS tg_photos(chat TEXT,message INTEGER,parent TEXT,created INTEGER,PRIMARY KEY(chat,message))`)
 initStories(sql)
}
export function purgePublishing(sql,now){
 sql.exec("UPDATE tg_publish SET state='expired',body=NULL WHERE expires<=? AND state IN ('pending','preparing')",now)
 sql.exec("UPDATE posted_topics SET id='manual:'||id WHERE id IN (SELECT 'tg:'||id FROM tg_publish WHERE expires<? AND state IN ('sent','uncertain'))",now-7*DAY)
 sql.exec('DELETE FROM tg_publish WHERE expires<?',now-7*DAY)
 sql.exec('DELETE FROM posted_topics WHERE stamp<?',now-14*DAY)
 sql.exec('DELETE FROM tg_photos WHERE created<?',now-DAY)
}
import {bankPost,postIdentity} from './x-flags.mjs'
const safeText=s=>typeof s==='string'&&s.trim()&&s.length<=560&&!/[\p{Cc}\p{Cf}]/u.test(s.replaceAll('\n','').replaceAll('\u200d',''))&&
 Array.from(s).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)<=280
const note=(c,text)=>botCall(c,'sendMessage',{chat_id:c.chat,text,allow_paid_broadcast:false,link_preview_options:{is_disabled:true}})
function storedDraft(sql,c,id){
 const from=one(sql,'SELECT parent FROM tg_photos WHERE chat=? AND message=?',c.chat,id)
 if(from)return one(sql,'SELECT art FROM tg_media WHERE id=?',from.parent)
 const room=c.group?"id LIKE 'group:%'":"id NOT LIKE 'group:%'"
 return one(sql,'SELECT art FROM tg_media WHERE '+room+' AND reply=? ORDER BY created DESC LIMIT 1',id)
}
export async function requestTweet(desk,c,owner,m,now){
 const sender=m.from?.id
 if(!Number.isSafeInteger(sender)||sender<=0||m.from.is_bot!==false||m.sender_chat||m.forward_origin||m.forward_date||m.via_bot||String(m.chat?.id)!==c.chat)return 'ignored'
 const member=String(sender)!==owner.chat
 if(c.group){
  const paired=recipients(desk)[1]
  if(paired?.chat!==c.chat||!matchesChat(c,m.chat))return 'ignored'
 }else if(member||c.chat!==owner.chat||m.chat?.type!=='private')return 'ignored'
 const {sql}=desk
 const reply=text=>direct(c,{text},m.message_id)
 const fail=async (text,publicText=text)=>{
  if(c.group)await reply(publicText)
  else await note(owner,text)
  return 'preview declined'
 }
 const caption=m.caption||m.text||''
 const custom=caption.replace(/^\/tweet(?:@\w+)?(?:\s+|$)/i,'').trim()
 const prior=m.photo?m:m.reply_to_message
 const photo=prior?.photo?.at(-1)
 if(prior&&(String(prior.chat?.id)!==c.chat||prior.has_protected_content||prior.document||prior.video||prior.animation||prior.sticker||prior.forward_origin||prior.sender_chat))return fail(usage)
 if(m.caption&&!m.photo||m.media_group_id)return fail('Use one photo at a time. You can also reply to a single photo in an album with /tweet and your text.')
 const bot=prior?.from?.is_bot===true&&String(prior.from.id)===owner.token.split(':')[0]
 if(prior&&!bot&&prior.from?.id!==sender)return fail('Use your own message or a draft from this bot.')
 let text=custom,expires=now+600000
 if(bot){
  const row=storedDraft(sql,c,prior.message_id)
  if(row){
   const saved=JSON.parse(row.art)
   if(!(saved.expires>now))return fail('That draft has expired. Request a new /post.')
   expires=Math.min(expires,saved.expires)
   text||=saved.tweet
  }
  if(!text&&/unverified|quote the original/i.test(prior.text||''))return fail('Check the original X lead first. For a standalone post, use /tweet followed by your own wording.')
  if(!text&&!photo){
   const copy=prior.reply_markup?.inline_keyboard?.flat().find(b=>b.copy_text)?.copy_text?.text
   if(copy&&prior.text?.includes(copy)&&!/(unverified|quote the original)/i.test(prior.text)&&prior.date*1000>now-DAY)text=copy
  }
 }else if(prior&&prior!==m&&!text)text=(prior.caption||prior.text||'').trim()
 if(!text)return fail(usage)
 const original=text
 text=bankPost(text)
 if(!safeText(text))return fail('Use a shorter tweet, up to 280 weighted characters, without hidden control characters.')
 if(photo&&(!/^[\w-]{1,512}$/.test(photo.file_id)||photo.file_size>5000000))return fail('Choose a Telegram photo smaller than 5 MB.')
 const grant=await desk.ctx.storage.get('x:grant')
 if(!grant?.owner)return fail('Reconnect @Bankruptexe with image permission before using /tweet. Nothing posted.','Submissions are unavailable right now. Nothing posted.')
 const digest=await fingerprint(postIdentity(original))
 if(one(sql,"SELECT 1 FROM news_x WHERE state IN ('sent','uncertain') AND attempted>? AND ? IN (digest,plain,original)",now-DAY,digest))return fail('This story was already submitted automatically. Check @Bankruptexe before trying again.')
 const existing=one(sql,"SELECT state FROM tg_publish WHERE digest=? AND ((state IN ('pending','preparing') AND expires>?) OR (state IN ('uncertain','sent') AND expires>?))",digest,now,now-DAY)
 if(existing)return fail(['pending','preparing'].includes(existing.state)?'That tweet already has a preview. Confirm or cancel it in the original chat.':'That tweet was posted or its result was uncertain. Check @Bankruptexe before trying again.','Duplicate submission. No new preview was sent.')
 const topic=storyTopic(original,{allowNames:true})
 if(covered(sql,topic,now))return fail('This story already has a submission or an active preview. Check @Bankruptexe before posting.')
 const id=crypto.randomUUID()
 // The owner column binds the preview to its exact approval chat. Prior rows
 // already contain the owner's private chat ID and remain private.
 const body=JSON.stringify({text,photo:photo?.file_id,submitter:sender})
 sql.exec("INSERT INTO tg_publish VALUES(?,?,?,NULL,?,'preparing',?,?,NULL)",id,c.chat,grant.owner,expires,body,digest)
 recordStory(sql,'tg:'+id,topic,now)
 const source=c.group?'Bankrupt group · Submitted by '+display(m.from)+'\n':''
 const review=c.group?'Any member can approve this public post.':'Review before posting.'
 const label=source+'Public on X · @Bankruptexe'+(photo?' · 1 photo':' · Text only')+'\n\n'+text+'\n\n'+review+' Uses X credits. Expires within 10 minutes.'
 const params={chat_id:c.chat,allow_paid_broadcast:false,protect_content:true,
  ...(c.group?{reply_parameters:{message_id:m.message_id,allow_sending_without_reply:false}}:{}),
  reply_markup:{inline_keyboard:[[{text:'Post to X',callback_data:'publish:'+id},{text:'Cancel',callback_data:'cancel:'+id}]]}}
 try{
  const r=photo?await botCall(c,'sendPhoto',{...params,photo:photo.file_id,caption:label}):
   await botCall(c,'sendMessage',{...params,text:label,link_preview_options:{is_disabled:true}})
  if(!r.ok||!matchesChat(c,r.result?.chat)||!(r.result.message_id>0))throw Error()
  sql.exec("UPDATE tg_publish SET state='pending',preview=? WHERE id=? AND state='preparing'",r.result.message_id,id)
 }catch{
  sql.exec("UPDATE tg_publish SET state='failed',body=NULL WHERE id=?",id)
  return fail('Could not display the preview. Nothing posted.')
 }
 return 'preview delivered'
}
async function upload(c,token,file){
 const r=await botCall(c,'getFile',{file_id:file})
 const path=r.result?.file_path
 if(!r.ok||!/^photos\/[\w-]+\.jpe?g$/i.test(path)||r.result.file_size>5000000)throw Error()
 const response=await fetch('https://api.telegram.org/file/bot'+c.token+'/'+path,{redirect:'manual',signal:AbortSignal.timeout(15000)})
 if(!response.ok||Number(response.headers.get('content-length'))>5000000)throw Error()
 const bytes=new Uint8Array(await response.arrayBuffer())
 if(bytes.length>5000000||bytes[0]!==255||bytes[1]!==216||bytes[2]!==255)throw Error()
 const form=new FormData()
 form.set('media_category','tweet_image')
 form.set('media',new Blob([bytes],{type:'image/jpeg'}),'image.jpg')
 const res=await fetch(url+'media/upload',{method:'POST',redirect:'manual',signal:AbortSignal.timeout(25000),headers:{Authorization:'Bearer '+token},body:form})
 const data=await res.json()
 if(!res.ok||!/^\d+$/.test(data?.data?.id)||data.errors?.length||data.data.processing_info&&data.data.processing_info.state!=='succeeded')throw Error()
 return data.data.id
}
const display=user=>/^[a-zA-Z0-9_]{1,32}$/.test(user.username||'')?'@'+user.username:'a group member'
const matchesChat=(c,chat)=>c&&String(chat?.id)===c.chat&&(c.group?
 ['group','supergroup'].includes(chat.type)&&chat.title==='Bankrupt':chat.type==='private')
export async function groupMember(c,userId){
 if(!c?.group||!Number.isSafeInteger(userId)||userId<=0)return false
 try{
  const r=await botCall(c,'getChatMember',{chat_id:c.chat,user_id:userId})
  const u=r.result
  if(!r.ok||u?.user?.id!==userId||u.user.is_bot!==false)return false
  return ['creator','administrator','member'].includes(u.status)||(u.status==='restricted'&&u.is_member===true)
 }catch{return false}
}
export async function confirmTweet(desk,owner,q,now){
 const match=/^(publish|cancel):([a-f0-9-]{36})$/.exec(q?.data||'')
 const m=q?.message
 if(!match||!owner||q.from?.is_bot!==false||!Number.isSafeInteger(q.from.id)||q.from.id<=0||
  !Number.isSafeInteger(m?.message_id)||m.from?.is_bot!==true||String(m.from.id)!==owner.token.split(':')[0])return 'ignored'
 const c=matchesChat(owner,m.chat)?owner:recipients(desk)[1]
 const isOwner=String(q.from.id)===owner.chat
 if(!matchesChat(c,m.chat)||(!c.group&&!isOwner))return 'ignored'
 const {sql}=desk,id=match[2],cancel=match[1]==='cancel'
 const keys=[id,c.chat,m.message_id]
 const ack=async text=>{try{await botCall(c,'answerCallbackQuery',{callback_query_id:q.id,text})}catch{}}
 const preview=one(sql,"SELECT state,expires,body FROM tg_publish WHERE id=? AND owner=? AND preview=?",...keys)
 if(!preview)return 'ignored'
 if(preview.state!=='pending'||preview.expires<=now){
  await ack('Already handled or expired')
  if(preview.state==='expired'||preview.state==='pending')await note(c,'That preview expired. Request a fresh /tweet to continue.')
  return 'ignored'
 }
 const started=Date.now()
 if(c.group){
  if(cancel&&!isOwner&&JSON.parse(preview.body).submitter!==q.from.id){
   await ack('Only the submitter or owner can cancel.')
   return 'ignored'
  }
  if(!await groupMember(c,q.from.id)){
   await ack('Could not verify group membership.')
   await direct(c,{text:'Could not verify group membership. No action taken. Please try again.'},m.message_id)
   return 'ignored'
  }
 }
 // Claim once after membership verification, even if multiple members tapped.
 const row=one(sql,"UPDATE tg_publish SET state=? WHERE id=? AND owner=? AND preview=? AND expires>? AND state='pending' RETURNING account,body",cancel?'canceled':'uncertain',...keys,now+Math.max(0,Date.now()-started))
 await ack(!row?'Already handled or expired':cancel?'Canceled':'Posting…')
 if(!row)return 'ignored'
 sql.exec('UPDATE tg_publish SET body=NULL WHERE id=?',id)
 try{await botCall(c,'editMessageReplyMarkup',{chat_id:c.chat,message_id:m.message_id,reply_markup:{inline_keyboard:[]}})}catch{}
 let state='canceled',remote=null,message='Canceled. Nothing posted.'
 if(!cancel){
  let attempted=false
  try{
   const {text,photo}=JSON.parse(row.body)
   const token=await accessForPosting(desk,row.account)
   const payload={text}
   if(photo)payload.media={media_ids:[await upload(owner,token,photo)]}
   attempted=true
   const response=await fetch(url+'tweets',{method:'POST',redirect:'manual',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)})
   if(response.status>=400&&response.status<500&&response.status!==408)attempted=false
   if(!response.ok)throw Error()
   const data=await response.json()
   if(!/^\d+$/.test(data?.data?.id))throw Error()
   remote=data.data.id
   state='sent';message='Posted to @Bankruptexe\nhttps://x.com/Bankruptexe/status/'+remote
  }catch{
   state=attempted?'uncertain':'failed'
   message=attempted?'X did not confirm the result. Check @Bankruptexe. I will not retry.':'Could not publish. Check X permissions, credits and the image before trying again. No automatic retry.'
  }
 }
 sql.exec('UPDATE tg_publish SET state=?,remote=? WHERE id=?',state,remote,id)
 if(c.group)await direct(c,{text:(cancel?'Canceled by ':'Approved by ')+display(q.from)+' · '+message},m.message_id)
 else await note(owner,message)
 return state
}
