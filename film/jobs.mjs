import {alertFilm,reportTime,screenText} from './alerts.mjs'
import {expectedFrames} from './timing.mjs'
import {selective,filmRoom} from '../x-priority.mjs'
import {initDaily} from './daily.mjs'
import {sequence} from './sequence.mjs'
import {direct} from './direct.mjs'
import {frontPage,selectFilm} from './plan.mjs'
import {HOUR} from '../fresh.mjs'
import {updatesForNews} from '../live-news.mjs'
import {accessForPosting} from '../x-oauth.mjs'
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const live="state IN ('queued','planning','rendering','uploading')"
// Outstanding films can span a deployment. Remove only the old standalone
// question paragraph, retaining the summary and any source footer verbatim.
function movieBrief(job){
 const brief=JSON.parse(job.brief),{art}=brief
 const parts=brief.caption.split('\n\n')
 const tail=parts.length-(/^(?:https:\/\/|Sources · )/.test(parts.at(-1))?2:1)
 if(tail>=2&&parts[tail].trim().endsWith('?'))parts.splice(tail,1)
 brief.caption=parts.join('\n\n')
 if(job.state==='queued'&&art.scenes?.[1]?.[0]==='Key question'){
  art.scenes[1]=['Report context',art.place,brief.category,art.dateLabel,'']
  if(job.post)art.scenes[2]=reportTime(new Date(job.published))
  art.scenes=art.scenes.map(scene=>scene.map(screenText))
 }
 return brief
}
export function initFilm(sql){
 initDaily(sql)
 sql.exec('CREATE TABLE IF NOT EXISTS movie_alerts(incident TEXT PRIMARY KEY,post TEXT,gid TEXT,published INTEGER,tries INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS film_scenes(incident TEXT PRIMARY KEY,created INTEGER,shots TEXT)')
 sql.exec('CREATE TABLE IF NOT EXISTS hourly_movies(incident TEXT PRIMARY KEY,created INTEGER,gate INTEGER,state TEXT,progress INTEGER,brief TEXT,reason TEXT,usage TEXT)')
}
export function movieStatus(sql,env={}){
 return {urgent:one(sql,"SELECT created,state,progress,reason,tries FROM hourly_movies JOIN movie_alerts USING(incident) ORDER BY created DESC LIMIT 1")||null,enabled:!!(env.STUDIO&&env.VIDEO_ASTRA&&one(sql,'SELECT enabled FROM news_x_setting WHERE id=1')?.enabled),last:one(sql,'SELECT created,state,progress,reason,usage FROM hourly_movies ORDER BY created DESC LIMIT 1')||null}
}
export function urgentPending(sql){
 return !!one(sql,'SELECT 1 FROM hourly_movies JOIN movie_alerts USING(incident) WHERE '+live+' LIMIT 1')
}
export function videoMenu(desk,now){
 if(!desk.env.STUDIO||!desk.env.VIDEO_ASTRA||one(desk.sql,"SELECT 1 FROM hourly_movies WHERE (created>? AND incident NOT LIKE 'recap:%' AND incident NOT IN (SELECT incident FROM movie_alerts)) OR "+live,now-HOUR))return
 const intel=desk.snapshotData()
 if(!intel?.articles)return
 return frontPage(intel,updatesForNews(desk.sql,now),now)
}
export function reserveFilm(desk,item,menu,now,gate){
 const urgent=item.urgentVideo===true&&item.kind==='social'&&item.trustedOriginal===true
 if(!urgent&&(!menu||selective(desk.env)&&!filmRoom(desk.sql,now)))return false
 const plan=urgent?alertFilm(item):selectFilm(item,menu,now)
 if(!plan)return false
 if(item.caption)plan.caption=item.caption
 const recent=desk.sql.exec("SELECT shots FROM film_scenes JOIN hourly_movies USING(incident) WHERE state='sent' ORDER BY film_scenes.created DESC LIMIT 2").toArray()
 plan.art.shots=sequence(plan.category,item.incident,...recent.map(r=>JSON.parse(r.shots)))
 const row=one(desk.sql,"INSERT OR IGNORE INTO hourly_movies SELECT ?,?,?,'queued',0,?,NULL,NULL WHERE ?=1 OR NOT EXISTS(SELECT 1 FROM hourly_movies WHERE (created>? AND incident NOT LIKE 'recap:%' AND incident NOT IN (SELECT incident FROM movie_alerts)) OR "+live+") RETURNING incident",item.incident,now,gate,JSON.stringify(plan),Number(urgent),now-HOUR)
 if(!row)return false
 if(urgent)desk.sql.exec('INSERT INTO movie_alerts VALUES(?,?,?,?,0)',item.incident,item.source.slice(5),item.kratosGroup,item.stamp)
 desk.sql.exec('INSERT INTO film_scenes VALUES(?,?,?)',item.incident,now,JSON.stringify(plan.art.shots))
 desk.sql.exec('DELETE FROM film_scenes WHERE created<?',now-168*HOUR)
 desk.sql.exec("UPDATE news_x SET state='rendering' WHERE incident=?",item.incident)
 return true
}
export async function uploadMovie(token,buf){
 if(buf.byteLength<500000||buf.byteLength>20000000||new TextDecoder().decode(buf.slice(4,8))!=='ftyp')throw Error('invalid MP4')
 async function api(path,data){
  const form=data instanceof FormData
  const r=await fetch('https://api.x.com/2/media/upload'+path,{method:data?'POST':'GET',redirect:'manual',
   headers:{Authorization:'Bearer '+token,...(data&&!form?{'Content-Type':'application/json'}:{})},
   body:form?data:JSON.stringify(data),signal:AbortSignal.timeout(40000)})
  if(!r.ok)throw Error('upload '+r.status)
  const body=await r.text()
  if(!body)return
  const result=JSON.parse(body)
  if(result.errors?.length)throw Error('media error')
  return result.data
 }
 const {id}=await api('/initialize',{media_type:'video/mp4',media_category:'tweet_video',total_bytes:buf.byteLength})
 if(typeof id!=='string'||!/^\d{1,22}$/.test(id))throw Error('invalid media id')
 const size=4*1024*1024
 for(let i=0;i*size<buf.byteLength;i++){
  const form=new FormData()
  form.append('segment_index',String(i))
  form.append('media',new Blob([buf.slice(i*size,(i+1)*size)],{type:'video/mp4'}),'chunk.mp4')
  await api('/'+id+'/append',form)
 }
 let info=await api('/'+id+'/finalize',{})
 if(info?.id!==id)throw Error('missing media id')
 for(let i=0;i<15&&info?.processing_info;i++){
  const x=info.processing_info
  if(x.state==='succeeded')return id
  if(!['pending','in_progress'].includes(x.state))throw Error('processing failure')
  await wait(Math.max(1,Math.min(10,Number(x.check_after_secs)||3))*1000)
  info=await api('?command=STATUS&media_id='+id)
  if(info?.id!==id||!info.processing_info)throw Error('no media status')
 }
 if(info?.processing_info)throw Error('media timeout')
 return id
}
// Each transition is durable. A network interruption after submission is never retried.
export async function advanceFilm(desk,now=Date.now(),plan=direct){
 const {sql,env}=desk
 if(!env.STUDIO||desk.filming)return
 // Never replace the studio's active render. At the next free slot,
 // select the oldest urgent job ahead of any unstarted ordinary job.
 const job=one(sql,"SELECT m.*,a.post,a.gid,a.published,a.tries FROM hourly_movies m LEFT JOIN movie_alerts a USING(incident) WHERE "+live+" ORDER BY m.state='queued',a.post IS NULL,m.created,m.incident LIMIT 1")
 if(!job)return
 desk.filming=true
 const id=job.incident,brief=movieBrief(job)
 const daily=brief.art?.daily===true||brief.art?.recap===true
 const run=(action,body)=>env.STUDIO.run(id,action,body)
 const stop=()=>run('stop').then(r=>r.text()).catch(()=>{})
 const config=()=>{
  if(job.post&&(!one(sql,'SELECT 1 FROM kratos_mentions WHERE post=? AND gid=? AND published=?',job.post,job.gid,job.published)||Math.max(now,Date.now())-job.published>=HOUR))return
  return one(sql,'SELECT * FROM news_x_setting WHERE id=1 AND enabled=1 AND since=?',job.gate)
 }
 const set=(state,reason=null)=>sql.exec('UPDATE hourly_movies SET state=?,reason=?,brief=CASE WHEN ? THEN NULL ELSE brief END WHERE incident=?',state,reason,+!['queued','planning','rendering','uploading'].includes(state),id)
 const finish=(state,reason=null)=>{
  sql.exec('UPDATE news_x SET state=? WHERE incident=?',state,id)
  set(state,reason)
 }
 async function submit(token,media,reason=null){
  // The claim is committed before touching X. Never fall back after this point.
  if(!config()){finish('canceled');return}
  if((job.post||brief.videoOnly)&&!media)throw Error('missing media')
  const claim=one(sql,"UPDATE news_x SET state='uncertain',attempted=? WHERE incident=? AND state='rendering' RETURNING digest",Date.now(),id)
  if(!claim){set('canceled');return}
  set('uncertain',reason)
  const payload={text:brief.caption}
  if(media)payload.media={media_ids:[media]}
  try{
   const res=await fetch('https://api.x.com/2/tweets',{method:'POST',redirect:'manual',headers:{Authorization:'Bearer '+token,
    'Content-Type':'application/json','Idempotency-Key':claim.digest},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)})
   if(!res.ok){
    if(res.status>=400&&res.status<500&&res.status!==408){
     finish('rejected '+res.status,reason)
     if([401,402,403,429].includes(res.status)&&!(daily&&res.status===403))sql.exec("UPDATE news_x_setting SET enabled=0,reason=? WHERE since=?",'Check X permissions or credits',job.gate)
    }
    return
   }
   const remote=(await res.json())?.data?.id
   if(typeof remote!=='string'||!/^\d{1,22}$/.test(remote))return
   sql.exec("UPDATE news_x SET state='sent',remote=? WHERE incident=?",remote,id)
   if(media&&!daily)sql.exec("UPDATE wire_log SET kind='video' WHERE incident=?",id)
   set(media?'sent':'text only',reason)
  }catch{ /* Unknown submission result. The durable claim stays closed. */ }
 }
 try{
  const gate=config()
  if(!gate){finish('canceled');await stop();return}
  if(now-job.created>(job.post?55:daily?24:17)*60000)throw Error('render timeout')
  if(job.state==='queued'){
   if(job.post)sql.exec('UPDATE movie_alerts SET tries=tries+1 WHERE incident=?',id)
   set('planning')
   const {motion,usage}=daily?{usage:[0,0],motion:brief.art.motion}:await plan(env.VIDEO_ASTRA,{iso:brief.art.iso,category:brief.category,early:brief.art.early,shots:brief.art.shots,...(job.post?{landscape:true}:{})})
   sql.exec('UPDATE hourly_movies SET usage=? WHERE incident=?',JSON.stringify(usage),id)
   if(!config()){finish('canceled');return}
   const result=await (await run('start',{...brief.art,motion})).json()
   if(!['startup','rendering','complete'].includes(result.state))throw Error('startup failure')
   set('rendering')
   return
  }
  if(job.state!=='rendering'){
   if(now-job.created<5*60000)return
   throw Error('interrupted')
  }
  const result=await (await run('status')).json()
  sql.exec('UPDATE hourly_movies SET progress=? WHERE incident=?',result.progress||0,id)
  if(result.state==='startup'||result.state==='rendering')return
  if(result.state!=='complete'||result.progress!==expectedFrames(brief.art))throw Error('renderer unavailable')
  const file=await run('movie')
  if(!file.ok||file.headers.get('content-type')!=='video/mp4')throw Error('render response')
  const buf=await file.arrayBuffer()
  await stop()
  set('uploading')
  const token=await accessForPosting(desk,gate.owner)
  const media=await uploadMovie(token,buf)
  await submit(token,media)
 }catch(err){
  if(one(sql,'SELECT state FROM news_x WHERE incident=?',id)?.state!=='rendering')return
  await stop()
  const phase=one(sql,'SELECT state FROM hourly_movies WHERE incident=?',id)?.state
  const reason=/^(?:upload \d+|planner \d+|render timeout|incomplete plan|invalid plan|processing failure|media timeout|renderer unavailable|startup failure|interrupted)$/.test(err.message)?err.message:String(phase)+' '+(err.name==='TypeError'?'transport':'error')
  if(job.post){
   if(!config()){finish('canceled');return}
   // No tweet submission has begun. Retry only media preparation, keeping
   // the original claim and never falling back to a card or plain text.
   const attempts=one(sql,'SELECT tries FROM movie_alerts WHERE incident=?',id).tries
   if(attempts<3&&reason!=='render timeout'){
    sql.exec('UPDATE hourly_movies SET progress=0 WHERE incident=?',id)
    set('queued',reason)
    return
   }
   finish('preparation failed',reason)
   return
  }
  if(brief.videoOnly){finish('preparation failed',reason);return}
  // Only failures before X submission can fall back to the source-based post.
  const gate=config()
  if(!gate){finish('canceled');return}
  const token=await accessForPosting(desk,gate.owner).catch(()=>null)
  if(!token){finish('auth failed',reason);return}
  await submit(token,null,reason)
 }finally{desk.filming=false}
}
