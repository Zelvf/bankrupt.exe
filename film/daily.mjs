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
import {recapText,sourceNames} from './recap-sources.mjs'
const allowed=env=>!!(env.STUDIO&&env.X_PUBLICATION_ONGOING==='Bankruptexe:ongoing')
export function initDaily(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS daily_copy(incident TEXT PRIMARY KEY,stamp INTEGER,body TEXT)')
 sql.exec('CREATE TABLE IF NOT EXISTS daily_start(id INTEGER PRIMARY KEY, stamp INTEGER)')
}
export function remember(sql,item,now){
 if(!item||!['verified','update','article','breaking','social'].includes(item.kind)||item.phase==='outlook')return
 const early=item.kind==='social'||item.plain.includes('EARLY REPORT')
 const text=item.plain.replace(/^🚨 UPDATE [^\n]*\n/,'').replace(/^🚨\s*(?:EARLY REPORT|BREAKING|UPDATE|ALERT)?\s*/,'')
   .replace(/\p{Regional_Indicator}/gu,'').replace(/\s+/g,' ').trim()
 if(!text||text.length>300||postReference.test(text)||/https?:|@|[<>]/i.test(text))return
 const cc=Object.keys(countries).find(k=>flag(k)&&item.plain.includes(flag(k)))||countryCodes(text,item.art?.codes?.[0])[0]
 const key=publicationTopic(text,{bank:item.bank||item.subject,phase:item.phase})||item.subject+':'+item.phase
 sql.exec('INSERT OR IGNORE INTO daily_copy VALUES(?,?,?)',item.incident,now,JSON.stringify({text,cc,early,key}))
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
  LEFT JOIN hourly_movies m USING(incident) WHERE n.incident LIKE 'recap:%' ORDER BY n.attempted DESC LIMIT 1`)
 return {enabled:!!(allowed(env)&&gate?.enabled&&start),started:start?.stamp,zone:'Africa/Lagos',
  nextWindow:midnight(now)+DAY+120000,seconds:72,
  reports:one(sql,"SELECT count(*) n FROM daily_copy c JOIN news_x n USING(incident) WHERE n.state='sent' AND n.attempted>=?",midnight(now)).n,
  last:recent||null}
}
const sourceFor=row=>/^post:[1-9]\d{0,21}$/.test(row.source)?'https://x.com/i/status/'+row.source.slice(5):
 /^https:\/\/[^\s]+$/.test(row.source)?row.source:null
const label=r=>r.early?'Early report':r.kind==='verified'?'Verified report':'Reported update'
function card(r){
 const geo=countries[r.cc]
 return {text:r.text,label:label(r),early:r.early,place:geo?.[0]||'Financial security',
  location:geo?[geo[4],geo[3]]:null}
}
export function dailyBrief(sql,end){
 const rows=sql.exec(`SELECT n.attempted,n.source,c.body,w.kind,w.phase,w.subject,
   json_extract(a.body,'$.byline') AS byline,json_extract(v.body,'$.article.source') AS outlet
   FROM daily_copy c
  JOIN news_x n USING(incident) JOIN wire_log w USING(incident)
  LEFT JOIN alert_copy a ON n.incident LIKE 'social:%' AND a.gid=substr(n.incident,8)
  LEFT JOIN v_signals v ON n.source=v.link
  WHERE n.state='sent' AND n.remote IS NOT NULL AND n.attempted>=? AND n.attempted<?
  ORDER BY n.attempted DESC`,end-DAY,end).toArray()
 const byKey=new Map(),seen=new Set()
 for(const row of rows){
  const link=sourceFor(row),r=JSON.parse(row.body)
  r.text=recapText(r.text)
  r.key=publicationTopic(r.text,{phase:row.phase,bank:row.subject})||r.key
  const normalized=r.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
  if(!link||byKey.has(r.key)||seen.has(normalized))continue
  byKey.set(r.key,{...r,...row,link});seen.add(normalized)
 }
 const items=[...byKey.values()]
 if(!items.length)return
 const day=iso(end-DAY).slice(0,10)
 const dateLabel=new Date(day).toUTCString().slice(5,16).toUpperCase()
 const places=new Set(items.map(r=>r.cc).filter(Boolean)).size
 const early=items.filter(r=>r.early).length
 const number=(n,unit)=>n+' '+unit+(n===1?'':'s')
 const count=pattern=>items.filter(r=>pattern.test(r.text)).length
 const themes=[
  [count(/\b(?:transfers?|payments?|withdrawals?|atm|cards?)\b/i),'payments and transfers'],
  [count(/\b(?:data|leak(?:ed)?|breach|expos(?:ed|ure)|records?)\b/i),'data security'],
  [count(/\b(?:outages?|disrupt\w*|suspend\w*|restor\w*|resum\w*|offline|unavailable)\b/i),'service availability']
 ].filter(([n])=>n).sort(([a],[b])=>b-a)
 const summary=themes.map(([n,name])=>number(n,'report')+' on '+name)
 const text=['Bankrupt.exe  /  Daily recap  ·  '+dateLabel,
  'We tracked '+number(items.length,'report')+(places?' across '+places+(places===1?' country':' countries'):'')+'. '+
  (early===0?'':early===1?'One was an early report.':early+' were early reports.')]
 if(summary.length)text.push('The day in numbers\n'+summary.map(s=>'• '+s).join('\n')+
  '\nThese topics can overlap. Follow-ups count as reports.')
 text.push('Timeline'+(early?'\nEarly reports may change as more evidence emerges.':''))
 const highlights=[],taken=new Set()
 const ranked=[...items].sort((a,b)=>Number(a.early)-Number(b.early)||b.attempted-a.attempted)
 for(const r of ranked){
  if(highlights.length===6)break
  if(highlights.includes(r)||taken.has(r.cc))continue
  highlights.push(r);taken.add(r.cc)
 }
 for(const r of ranked)if(highlights.length<6&&!highlights.includes(r))highlights.push(r)
 const order=(a,b)=>a.attempted-b.attempted
 const cards=highlights.sort(order).map(card)
 const context=[
  ['How to read this recap','An early report can change as new information comes in. Check later updates for changes in scope.'],
  ['Service notices','A temporary pause in transfers alone does not establish that a bank was hacked.'],
  ['Customer safety','Check service notices through your bank’s official app or website.'],
  ['Account safety','Never share a one-time code with someone who calls to offer help.'],
  ['Follow-up','Check the bank’s latest notice before relying on an earlier report about service availability.']
 ]
 for(const [title,body] of context)if(cards.length<6)cards.push({text:body,label:'Context',place:title})
 const names=sourceNames(items)
 const footer=names?'Sources · '+names:''
 let used=text.join('\n\n').length+footer.length+100
 for(const r of items.sort(order)){
  const line=[flag(r.cc),label(r)].filter(Boolean).join(' ')+'\n'+r.text
  if(used+line.length>22000){text.push('More reports are on our timeline.');break}
  text.push(line);used+=line.length+2
 }
 if(footer)text.push(footer)
 return {caption:text.join('\n\n'),videoOnly:true,art:{daily:true,iso:'ZZ',dateLabel,stories:items.length,places,cards}}
}
export async function queueDaily(desk,now,correction){
 const {sql,env}=desk
 if(!allowed(env))return
 const gate=one(sql,'SELECT owner,since FROM news_x_setting WHERE enabled=1')
 if(!gate)return
 bootstrap(sql,now)
 const end=midnight(now),edition='recap:'+iso(end-DAY).slice(0,10)
 if(gate.since>=end||one(sql,'SELECT stamp FROM daily_start WHERE id=1').stamp>=end)return
 if(correction){
  // A single owner-requested replacement for yesterday's exact, previously
  // sent edition. Keep both receipts and never reset the scheduled claim.
  if(!one(sql,"SELECT 1 FROM news_x WHERE incident=? AND remote=? AND state='sent'",edition,correction.remote))return
 }else if(now<end+120000||now>=end+2*HOUR)return
 const id=correction?edition+':replacement':edition
 if(one(sql,'SELECT 1 FROM news_x WHERE incident=?',id))return
 const brief=dailyBrief(sql,end)
 if(!brief)return
 const digest=await fingerprint(id+' '+JSON.stringify(brief))
 if(correction){
  if(!correction.digest)return {caption:brief.caption,art:brief.art,digest}
  if(correction.digest!==digest)return
 }
 // Serialize with hourly films and recheck the owner after the hash await.
 return desk.ctx.storage.transactionSync(()=>{
  if(!one(sql,`INSERT OR IGNORE INTO news_x(incident,source,digest,attempted,state)
    SELECT ?,?,?,?,'rendering' WHERE EXISTS(SELECT 1 FROM news_x_setting WHERE enabled=1 AND since=? AND owner=?)
    AND NOT EXISTS(SELECT 1 FROM hourly_movies WHERE state IN ('queued','planning','rendering','uploading'))
    RETURNING incident`,id,id,digest,now,gate.since,gate.owner))return
  sql.exec("INSERT INTO wire_log VALUES(?,?,'recap','recap',?,'[]')",id,id,now)
  sql.exec("INSERT INTO hourly_movies VALUES(?,?,?,'queued',0,?,NULL,NULL)",id,now,gate.since,JSON.stringify(brief))
  sql.exec('DELETE FROM daily_copy WHERE stamp<?',end-DAY)
  return {queued:id}
 })
}
