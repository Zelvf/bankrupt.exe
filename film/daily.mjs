// WAT has no daylight saving. Retain only edited summaries for the day,
// never raw social posts, unreviewed headlines, or Telegram conversations.
import {DAY,HOUR} from '../fresh.mjs'
import {fingerprint} from '../x-oauth.mjs'
import {countryCodes} from '../x-flags.mjs'
import {flag} from '../cyber-briefs.mjs'
import {earlyCandidate,postReference} from '../early-x.mjs'
import {storyTopic} from '../story-topic.mjs'
import countries from '../public/countries.json' with {type:'json'}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const midnight=t=>Math.floor((t+HOUR)/DAY)*DAY-HOUR
const iso=t=>new Date(t+HOUR).toISOString()
const clock=t=>iso(t).slice(11,16)+' WAT'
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
 const topic=storyTopic(text,{bank:item.subject,phase:item.phase,allowNames:true})
 const key=/\b(?:BOB|Bank of Baroda)\b/.test(text)&&/leak|breach|expos/i.test(text)?'bankofbaroda:exposure':topic||item.subject+':'+item.phase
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
 return {text:r.text,time:clock(r.attempted),label:label(r),early:r.early,place:geo?.[0]||'Financial security',
  location:geo?[geo[4],geo[3]]:null}
}
export function dailyBrief(sql,end){
 const rows=sql.exec(`SELECT n.attempted,n.source,c.body,w.kind FROM daily_copy c
  JOIN news_x n USING(incident) JOIN wire_log w USING(incident)
  WHERE n.state='sent' AND n.remote IS NOT NULL AND n.attempted>=? AND n.attempted<?
  ORDER BY n.attempted DESC`,end-DAY,end).toArray()
 const byKey=new Map(),seen=new Set()
 for(const row of rows){
  const link=sourceFor(row),r=JSON.parse(row.body)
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
 const sourced=items.filter(r=>!r.source.startsWith('post:'))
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
 text.push('Timeline  /  Lagos time (WAT)\nTimes reflect publication. Early reports may change as more evidence emerges.')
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
  ['How to read this recap','An early report can change as new information comes in. The original sources are linked in the post.'],
  ['Service notices','A temporary pause in transfers alone does not establish that a bank was hacked.'],
  ['Customer safety','Check service notices through your bank’s official app or website.'],
  ['Account safety','Never share a one-time code with someone who calls to offer help.'],
  ['Follow-up','Check the bank’s latest notice before relying on an earlier report about service availability.']
 ]
 for(const [title,body] of context)if(cards.length<6)cards.push({text:body,label:'Context',place:title})
 const sources=[...new Set([...sourced,...highlights].map(r=>r.link))].slice(0,6)
 const footer='Selected sources\n'+sources.map((link,i)=>'['+(i+1)+'] '+link).join('\n')+'\n\nbankruptdotexe.xyz'
 let used=text.join('\n\n').length+footer.length+100
 for(const r of items.sort(order)){
  const i=sources.indexOf(r.link)
  const line=[flag(r.cc),clock(r.attempted).slice(0,5),'·',label(r)].filter(Boolean).join(' ')+'\n'+r.text+(i<0?'':' ['+(i+1)+']')
  if(used+line.length>22000){text.push('More reports are on our timeline.');break}
  text.push(line);used+=line.length+2
 }
 text.push(footer)
 return {caption:text.join('\n\n'),videoOnly:true,art:{daily:true,iso:'ZZ',dateLabel,stories:items.length,places,cards}}
}
export async function queueDaily(desk,now){
 const {sql,env}=desk
 if(!allowed(env))return
 const gate=one(sql,'SELECT owner,since FROM news_x_setting WHERE enabled=1')
 if(!gate)return
 bootstrap(sql,now)
 const end=midnight(now),id='recap:'+iso(end-DAY).slice(0,10)
 if(now<end+120000||now>=end+2*HOUR||gate.since>=end||one(sql,'SELECT stamp FROM daily_start WHERE id=1').stamp>=end)return
 if(one(sql,'SELECT 1 FROM news_x WHERE incident=?',id))return
 const brief=dailyBrief(sql,end)
 if(!brief)return
 const digest=await fingerprint(id+' '+brief.caption)
 // Serialize with hourly films and recheck the owner after the hash await.
 desk.ctx.storage.transactionSync(()=>{
  if(!one(sql,`INSERT OR IGNORE INTO news_x(incident,source,digest,attempted,state)
    SELECT ?,?,?,?,'rendering' WHERE EXISTS(SELECT 1 FROM news_x_setting WHERE enabled=1 AND since=? AND owner=?)
    AND NOT EXISTS(SELECT 1 FROM hourly_movies WHERE state IN ('queued','planning','rendering','uploading'))
    RETURNING incident`,id,id,digest,now,gate.since,gate.owner))return
  sql.exec("INSERT INTO wire_log VALUES(?,?,'recap','recap',?,'[]')",id,id,now)
  sql.exec("INSERT INTO hourly_movies VALUES(?,?,?,'queued',0,?,NULL,NULL)",id,now,gate.since,JSON.stringify(brief))
  sql.exec('DELETE FROM daily_copy WHERE stamp<?',end-DAY)
 })
}
