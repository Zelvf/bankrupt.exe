// One owner-requested follow-up, limited to the original confirmed publication.
// No text fallback or repost. A permanent source claim survives deployments.
import {fingerprint} from '../x-oauth.mjs'
import {postIdentity} from '../x-flags.mjs'
const story='2136289240883339396'
const caption='🇮🇳 An estimated ₹100 crore in rural road payments was delayed across 34 district councils after the Bank of Maharashtra cyberattack. The figure covers bills on hold.\n\nFrom RisingIndiaHQ on X and ABP Majha'
const brief={videoOnly:true,caption,category:'Payment update',art:{
 source:'ABP Majha',early:true,chip:'BoM',iso:'IN',numeric:'356',place:'India',location:[75.5,19.7],dateLabel:'25 DEC 2026',
 fields:['Maharashtra','Road works','100 crore','34 councils'],
 scenes:[
  ['India  /  Rural roads','Bank of Maharashtra','Payment delays','After the cyberattack,','road contractors faced delays.'],
  ['Reported estimate  /  ABP Majha','100 crore rupees','in bills on hold','The payment delays spanned','34 district councils.'],
  ['What the figure means','Delayed payments','for road work','The amount stolen is a','separate figure.']
 ]}}
export async function requestRoadFilm(desk,now=Date.now()){
 if(now>Date.parse('2026-12-25T03:00:00Z')||!desk.env.VIDEO_ASTRA||!desk.env.STUDIO)return
 const {sql}=desk,id='video:'+story
 // Recover only the known, pre-I/O runtime rejection. Never retry an X submission.
 desk.ctx.storage.transactionSync(()=>{
  const reset=sql.exec("UPDATE hourly_movies SET state='queued',brief=?,reason=NULL,created=? WHERE incident=? AND created=1798166257068 AND state='preparation failed' AND usage IS NULL AND EXISTS(SELECT 1 FROM news_x n JOIN news_x_setting s ON s.id=1 WHERE n.incident=? AND n.state='preparation failed' AND n.remote IS NULL AND s.enabled=1 AND s.since=hourly_movies.gate) RETURNING incident",JSON.stringify(brief),now,id,id).toArray()[0]
  if(reset)sql.exec("UPDATE news_x SET state='rendering',attempted=? WHERE incident=?",now,id)
 })
 const prior=sql.exec("SELECT w.subject,s.since FROM wire_log w JOIN news_x n USING(incident) JOIN news_x_setting s ON s.id=1 WHERE n.remote=? AND n.state='sent' AND n.incident='social:2136289015171015154' AND s.enabled=1 AND n.attempted>=s.since AND NOT EXISTS(SELECT 1 FROM news_x WHERE incident=?)",story,id).toArray()[0]
 if(!prior)return
 const digest=await fingerprint(postIdentity(caption))
 desk.ctx.storage.transactionSync(()=>{
  if(sql.exec("SELECT 1 FROM hourly_movies WHERE state IN ('rendering','planning','uploading','queued')").toArray().length)return
  const row=sql.exec("INSERT OR IGNORE INTO news_x VALUES(?,?,?,?,?,?,'rendering',NULL) RETURNING incident",id,'video-followup:'+story,digest,digest,digest,now).toArray()[0]
  if(!row)return
  sql.exec("INSERT INTO hourly_movies VALUES(?,?,?,'queued',0,?,NULL,NULL)",id,now,prior.since,JSON.stringify(brief))
  sql.exec("INSERT INTO wire_log VALUES(?,?,'road-payments','video',?,'[]')",id,prior.subject,now)
 })
}
