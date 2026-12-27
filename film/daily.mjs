import {expanded} from '../x-figures.mjs'
import {featured,newsLead,middleLine,reportText} from '../x-news-copy.mjs'
import {screenText} from './alerts.mjs'
import {editionClock} from './timing.mjs'
import {topicTitle} from '../x-impact.mjs'
import {selective,available} from '../x-priority.mjs'
// WAT has no daylight saving. Retain only edited summaries for the day,
// never raw social posts, unreviewed headlines, or Telegram conversations.
import {DAY,HOUR} from '../fresh.mjs'
import {fingerprint} from '../x-oauth.mjs'
import {countryCodes} from '../x-flags.mjs'
import {flag} from '../cyber-briefs.mjs'
import {earlyCandidate,postReference} from '../early-x.mjs'
import {publicationTopic} from '../story-topic.mjs'
import countries from '../public/countries.json' with {type:'json'}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const midnight=t=>Math.floor((t+HOUR)/DAY)*DAY-HOUR
const iso=t=>new Date(t+HOUR).toISOString()
const monday=t=>midnight(t)-((new Date(t+HOUR).getUTCDay()+6)%7)*DAY
const weeklySlot=t=>t>=monday(t)+8*HOUR&&t<monday(t)+10*HOUR
const editionId=(end,weekly)=>'recap:'+(weekly?'week:':'')+iso(end-DAY).slice(0,10)
import {recapList} from './recap-list.mjs'
import {recapText,sourceNames} from './recap-sources.mjs'
const allowed=env=>!!(env.STUDIO&&env.X_PUBLICATION_ONGOING==='Bankruptexe:ongoing')
export function initDaily(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS daily_copy(incident TEXT PRIMARY KEY,stamp INTEGER,body TEXT)')
 sql.exec('CREATE TABLE IF NOT EXISTS daily_start(id INTEGER PRIMARY KEY, stamp INTEGER)')
}
export function remember(sql,item,now){
 if(!item||!['verified','update','article','breaking','social'].includes(item.kind)||item.phase==='outlook')return
 const early=item.kind==='social'||item.plain.includes('EARLY REPORT')
 const base=item.plain.replace(/^🚨 UPDATE [^\n]*\n/,'').replace(/^🚨\s*(?:EARLY REPORT|BREAKING|UPDATE|ALERT)?\s*/,'')
   .replace(/\p{Regional_Indicator}/gu,'').replace(/\s+/g,' ').trim()
 const text=expanded(item,base)
 if(!text||text.length>300||postReference.test(text)||/https?:|@|[<>]/i.test(text))return
 const cc=Object.keys(countries).find(k=>flag(k)&&item.plain.includes(flag(k)))||item.cc||countryCodes(text,item.art?.codes?.[0])[0]
 const key=publicationTopic(text,{bank:item.bank||item.subject,phase:item.phase})||item.subject+':'+item.phase
 sql.exec('INSERT OR IGNORE INTO daily_copy VALUES(?,?,?)',item.incident,now,JSON.stringify({text,cc,early,key,score:item.score,confirmation:item.estimateRemote?true:undefined}))
}
function bootstrap(sql,now){
 const start=midnight(now)
 if(one(sql,'SELECT 1 FROM daily_start WHERE id=1'))return
 if(!one(sql,'INSERT OR IGNORE INTO daily_start VALUES(1,?) RETURNING stamp',now))return
 // On initial activation recover already published early reports still held
 // in the short-lived editor queue. Never replay a previous day's edition.
 const rows=sql.exec(`SELECT c.gid,c.body,a.post,n.attempted FROM news_x n
  JOIN alert_copy c ON n.incident='social:'||c.gid JOIN research_alerts a USING(gid)
  WHERE n.state='sent' AND n.attempted>=?`,start).toArray()
 for(const row of rows)remember(sql,earlyCandidate(row,row.attempted),row.attempted)
}
export function dailyStatus(sql,env,now=Date.now()){
 const gate=one(sql,'SELECT enabled FROM news_x_setting WHERE id=1')
 const start=one(sql,'SELECT stamp FROM daily_start WHERE id=1')
 const recent=one(sql,`SELECT n.incident,n.state,n.remote,m.progress,m.reason FROM news_x n
  LEFT JOIN hourly_movies m USING(incident) WHERE n.incident LIKE 'recap:%' AND n.incident NOT LIKE 'recap:week:%' ORDER BY n.attempted DESC LIMIT 1`)
 return {enabled:!!(allowed(env)&&gate?.enabled&&start),started:start?.stamp,zone:'Africa/Lagos',
  format:'daily-wide-v4',reviewMinimum:70,archiveFallback:false,nextWindow:midnight(now)+DAY+120000,dynamicSeconds:[19,120],
  weekly:{nextWindow:monday(now)+8*HOUR+(now>=monday(now)+8*HOUR?7*DAY:0),
   last:one(sql,"SELECT incident,state,remote FROM news_x WHERE incident LIKE 'recap:week:%' ORDER BY attempted DESC LIMIT 1")||null},
  reports:one(sql,"SELECT count(*) n FROM daily_copy c JOIN news_x n USING(incident) WHERE n.state='sent' AND json_extract(c.body,'$.score')>=85 AND n.attempted>=?",midnight(now)).n,
  last:recent||null}
}
const sourceFor=row=>/^post:[1-9]\d{0,21}$/.test(row.source)?'https://x.com/i/status/'+row.source.slice(5):
 /^https:\/\/[^\s]+$/.test(row.source)?row.source:null
export function recapArt(ranked,dateLabel,places,review=false,weekly=false){
 if(!ranked.length)return
 const heading=(weekly?'WEEKLY':'DAILY')+(review?' SECURITY REVIEW':' RECAP')
 const cards=ranked.map(r=>{
  const [place,,,lat,lon]=countries[r.cc]||[]
  return {place:place||'Worldwide',location:place?[lon,lat]:null,
   text:screenText(r.text),label:r.credit||r.label||'Banking news',early:!!(r.early||r.credit)}
 })
 const stories=cards.length
 return {daily:true,adaptive:true,weekly,heading,dateLabel,stories,places,cards,
  iso:ranked.find(r=>countries[r.cc])?.cc||'',seconds:editionClock(stories).duration}
}
// Select only after the daily score cutoff, attribution and duplicate
// checks. Every frame and the caption refer to the same edited disclosure.
function dailyLead(r){
 const line=r.text.replace(' — ',' ')
 const lead=newsLead(r,line,r.cc?[r.cc]:[])
 if(r.credit&&lead.cover.amount&&!lead.cover.qualifier)lead.cover.qualifier='REPORTED'
 if(r.credit&&!/\b(?:reports?|reported|reportedly|says?|said|discloses?|disclosed|claims?)\b/i.test(lead.middle)){
  lead.middle='REPORTS SAY '+lead.middle
  lead.cover.middle='REPORTS SAY '+lead.cover.middle
 }
 return {...lead,entry:r}
}
export function dailyBrief(sql,end,snapshot,weekly=false){
 const days=weekly?7:1
 const rows=sql.exec(`SELECT n.attempted,n.source,c.body,w.kind,w.phase,w.subject,
   json_extract(a.body,'$.byline') AS byline,json_extract(v.body,'$.article.source') AS outlet
   FROM daily_copy c
  JOIN news_x n USING(incident) JOIN wire_log w USING(incident)
  LEFT JOIN alert_copy a ON n.incident LIKE 'social:%' AND a.gid=substr(n.incident,8)
  LEFT JOIN v_signals v ON n.source=v.link
  WHERE n.state='sent' AND n.remote IS NOT NULL AND n.attempted>=? AND n.attempted<?
  ORDER BY n.attempted DESC`,end-days*DAY,end).toArray()
 const candidates=[]
 for(const row of rows){
  const link=sourceFor(row),r=JSON.parse(row.body)
  if(!(r.score>=70))continue
  r.text=reportText(recapText(r.text))
  r.key=publicationTopic(r.text,{phase:row.phase,bank:row.subject})||r.key
  if(link)candidates.push({...r,...row,link})
 }
 // Complete filtering and deduplication separately so a smaller story
 // can never displace an 85+ incident in the main recap.
 const select=minimum=>{
  const seen=new Set()
  return recapList(candidates.filter(r=>{
   if(r.score<minimum)return false
   const key=r.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
   if(seen.has(key))return false
   seen.add(key)
   return true
  }),snapshot,end)
 }
 let items=select(85)
 const review=!items.length
 if(review)items=select(70)
 const date=t=>new Date(t+HOUR).toUTCString().slice(5,16).toUpperCase()
 const dateLabel=(weekly?date(end-7*DAY).slice(0,6)+' – ':'')+date(end-DAY)
 if(!items.length)return
 const places=new Set(items.map(r=>r.cc).filter(Boolean)).size
 const ranked=[...items].sort((a,b)=>b.score-a.score||Number(!!b.record)-Number(!!a.record)||Number(!!a.credit)-Number(!!b.credit)||Number(a.early)-Number(b.early)||b.attempted-a.attempted)
 const topics=[...new Set(ranked.map(r=>topicTitle(r.line)))]
 const headline=topics.length>2?(review?'BANKING UPDATES':'MAJOR BANKING STORIES'):topics.join(' & ')
 const lead=weekly?null:featured(ranked.map(dailyLead))
 if(lead)ranked.unshift(...ranked.splice(ranked.indexOf(lead.entry),1))
 const art=recapArt(ranked,dateLabel,places,review,weekly)
 const text=[(review?'🏦 ':'🚨 ')+art.heading+': '+headline+' · '+dateLabel]
 if(lead){
  art.landscape=true
  art.cover=lead.cover
  const subject=lead.cover.institution
  const title=subject&&!lead.cover.event.includes(subject.toUpperCase())?subject.toUpperCase()+' · '+lead.cover.event:lead.title
  text[0]=(review?'🏦 ':'🚨 ')+art.heading+': '+title+' · '+dateLabel+(review?'':' 🚨')
  text.push(middleLine(lead))
 }
 const ids=new Set(items.map(r=>r.record).filter(Boolean))
 const evidence=(snapshot?.articles||[]).filter(p=>ids.has(p.id)&&Date.parse(p.date)<end&&/^https:\/\//.test(p.link)&&!/(^|\.)x\.com$/.test(new URL(p.link).hostname)).map(p=>({source:p.link,outlet:p.source}))
 const names=sourceNames([...items,...evidence])
 const footer=names?'Sources · '+names:''
 let used=text.join('\n\n').length+(footer?footer.length+2:0)
 let section=''
 for(const {line,credit} of items){
  if(used+line.length+2+(credit!==section?credit.length+2:0)>22000)break
  if(credit!==section){text.push(credit);section=credit;used+=credit.length+2}
  text.push(line);used+=line.length+2
 }
 if(footer)text.push(footer)
 return {caption:text.join('\n\n'),videoOnly:true,art,review}
}
// Read-only owner preview. No reservation, studio request or publication.
export function previewDaily(desk,current=false,now=Date.now(),weekly=false){
 const end=weekly?monday(now)+(current?7*DAY:0):midnight(now)+(current?DAY:0)
 const brief=dailyBrief(desk.sql,end,desk.snapshotData?.(),weekly)
 return {seconds:brief?.art.seconds,heading:brief?.art.heading,cover:brief?.art.cover,landscape:brief?.art.landscape,date:iso(end-DAY).slice(0,10),caption:brief?.caption||'',stories:brief?.art.stories||0}
}
// Only the daily edition reserves a regular slot. A failed preparation has
// a receipt but no publication, so available() can admit a replacement story.
export function recapPending(desk,now,since){
 const {sql,env}=desk,end=midnight(now)
 if(!allowed(env)||since>=end||now>=end+2*HOUR)return false
 const start=one(sql,'SELECT stamp FROM daily_start WHERE id=1')
 if(!start||start.stamp>=end||one(sql,'SELECT 1 FROM news_x WHERE incident=?',editionId(end,false)))return false
 return !!dailyBrief(sql,end,desk.snapshotData?.())
}
export async function queueDaily(desk,now,correction){
 const {sql,env}=desk
 if(!allowed(env))return
 const gate=one(sql,'SELECT owner,since FROM news_x_setting WHERE enabled=1')
 if(!gate)return
 bootstrap(sql,now)
 const end=midnight(now),weekly=!correction&&weeklySlot(now),edition=editionId(end,weekly)
 if(gate.since>=end||one(sql,'SELECT stamp FROM daily_start WHERE id=1').stamp>=end)return
 if(correction){
  // A single owner-requested replacement for yesterday's exact, previously
  // sent edition. Keep both receipts and never reset the scheduled claim.
  if(!one(sql,"SELECT 1 FROM news_x WHERE incident=? AND remote=? AND state='sent'",edition,correction.remote))return
 }else if(!weekly&&(now<end+120000||now>=end+2*HOUR))return
 const id=correction?edition+':replacement':edition
 if(one(sql,'SELECT 1 FROM news_x WHERE incident=?',id))return
 const brief=dailyBrief(sql,end,desk.snapshotData?.(),weekly)
 if(!brief)return
 const digest=await fingerprint(id+' '+JSON.stringify(brief))
 if(correction){
  if(!correction.digest)return {caption:brief.caption,art:brief.art,digest}
  if(correction.digest!==digest)return
 }
 // Serialize with hourly films and recheck the owner after the hash await.
 return desk.ctx.storage.transactionSync(()=>{
  if(selective(env)&&!weekly&&!correction&&!available(sql,now))return
  if(!one(sql,`INSERT OR IGNORE INTO news_x(incident,source,digest,attempted,state)
    SELECT ?,?,?,?,'rendering' WHERE EXISTS(SELECT 1 FROM news_x_setting WHERE enabled=1 AND since=? AND owner=?)
    AND NOT EXISTS(SELECT 1 FROM hourly_movies WHERE state IN ('queued','planning','rendering','uploading'))
    RETURNING incident`,id,id,digest,now,gate.since,gate.owner))return
  sql.exec("INSERT INTO wire_log VALUES(?,?,'recap',?,?,'[]')",id,id,weekly?'weekly':brief.review?'review':'recap',now)
  sql.exec("INSERT INTO hourly_movies VALUES(?,?,?,'queued',0,?,NULL,NULL)",id,now,gate.since,JSON.stringify(brief))
  sql.exec('DELETE FROM daily_copy WHERE stamp<?',end-9*DAY)
  return {queued:id}
 })
}
