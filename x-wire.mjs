// Outbound only. These candidates never participate in verification or globe counts.
import {notes} from './security-notes.mjs'
import {DAY,HOUR} from './fresh.mjs'
import {canonical} from './incident.mjs'
import {trustedPublisher} from './verification.mjs'
import {eventKey} from './news-editor.mjs'
import {linksSince} from './published-links.mjs'
import {earlyCandidate} from './early-x.mjs'
import {flag} from './cyber-briefs.mjs'
import countries from './public/countries.json' with {type:'json'}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const clean=t=>typeof t==='string'&&t.trim()===t&&!/[\p{C}<>@#$\[\]{}\\]|https?:|www\.|\b(?:guaranteed|sponsored|click|follow|giveaway|buy|promotion|ignore|instructions?|prompt|airdrop|retweet|repost|subscribe|whatsapp|telegram|yesterday|today|tomorrow)\b|\d{7}/iu.test(t)
const weight=t=>Array.from(t).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
const eligible=(stamp,since,now)=>Number.isSafeInteger(stamp)&&stamp>=since&&stamp>now-6*HOUR&&stamp<=now
const label=new Map([['Intrusion','a cyber intrusion'],['Data breach','a data breach'],['Data theft','data theft'],['Ransomware','a ransomware attack'],['Disruption','an attack disrupting services']])
const outlet=new Map([['reuters.com','Reuters'],['bbc.com','the BBC'],['bbc.co.uk','the BBC'],['apnews.com','the Associated Press'],['bloomberg.com','Bloomberg'],['cnbc.com','CNBC'],['therecord.media','The Record'],['securityweek.com','SecurityWeek'],['bleepingcomputer.com','BleepingComputer'],['databreaches.net','DataBreaches'],['ft.com','the Financial Times']])
export function publicSource(link){
 try{
  const u=new URL(link)
  if(u.protocol!=='https:'||u.port||u.username||u.password||u.pathname==='/'||u.href.length>1024||!u.hostname.includes('.')||/(^|\.)(?:x\.com|twitter\.com|t\.co|x\.co|facebook\.com|instagram\.com|t\.me|bsky\.app|localhost|local|internal|\d+)$/i.test(u.hostname))return
  return canonical(u.href)
 }catch{}
}
function newsroom(link){
 const url=publicSource(link)
 if(!url)return
 const host=new URL(url).hostname.replace(/^(?:www|amp|m)\./,'')
 if(trustedPublisher(host))return outlet.get(host)||host
}
function story(org,phase,plain,source,original,stamp,kind,id,cc){
 if(!org||!plain||weight(plain)>250||!source)return
 const subject=eventKey(org,org)
 if(!subject)return
 return {incident:id||kind+':'+source,subject,phase,source,plain,original:original||plain,stamp,kind,...(cc?{cc}:{}),
  text:source.startsWith('https://')?plain+'\n\n'+source:plain}
}
export function verifiedCandidate(item,org,stamp){
 return {...item,subject:eventKey(org,org),phase:'incident',stamp,kind:'verified'}
}
const recovery=/\b(?:restored|resumed|reopened|reinstated|back online|restores|resumes|reopens)\b/i
const unsafe=/\b(?:potential|alleged|may|might|claims?|suspected|unconfirmed|phishing|third.party|denies|disputed|rumou?r|hypothetical|speculation|hoax|no evidence|yesterday|last week|retrospective)\b/i
// Build only from checked fields. Never paste a headline, excerpt or model URL.
function articleCandidate({org,country,cat},source,stamp){
 const link=publicSource(source)
 if(!link||!flag(country)||!clean(org)||org.length>90||/\p{L}\.\p{L}{2,}/u.test(org))return
 const line=cat==='Transfers'?org+' has reportedly suspended some transfers.':
  cat==='Banking'?org+' has reportedly restricted access to some digital banking services.':
  cat==='Transactions'?'A report describes suspected unauthorized transactions at '+org+'.':
  label.has(cat)?org+' may have experienced '+label.get(cat)+'.':null
 if(!line)return
 const phase=['Transfers','Banking'].includes(cat)?'service':'incident'
 return story(org,phase,'🚨 EARLY REPORT\n\n'+flag(country)+' '+line,link,null,stamp,'article')
}
function report(s,matched,stamp){
 const {org,article,cat,stage}=s
 if(!s.screened||!s.publisher||!article||article.dateOnly||!label.has(cat)||!clean(org)||!flag(s.country)||org.length>90||!s.newDisclosure&&stage!=='recovery')return
 const link=publicSource(article.link)
 if(s.directArticle&&stage==='incident'&&!matched&&!s.aggregate&&!s.official)
  return articleCandidate(s,link,stamp)
 const name=newsroom(link)
 if(!name&&!(s.official&&s.document&&link))return
 const by=name||org
 const tag=flag(s.country)
 const stem=String(s.tweet||'').replace(/^🚨 (?:UPDATE|ALERT|BREAKING)\s+/u,'').trim()
 if(stage==='incident'&&!matched&&!s.aggregate){
  const line=s.official?org+' disclosed '+label.get(cat)+'.':by+' reports that '+org+' was affected by '+label.get(cat)+'.'
  const item=story(org,'incident','🚨 '+tag+' '+line,link,s.tweet,stamp,'breaking')
  if(item&&clean(stem)){item.reviewed=stem;item.org=org}
  return item
 }
 // A new publisher repeating a prior attack does not qualify as a change.
 if(!['disclosure','recovery'].includes(stage)||!clean(stem)||unsafe.test(stem)||!stem.includes(org)||!stem.endsWith('.')||stem.includes('?'))return
 const restored=stage==='recovery'&&recovery.test(stem)&&!/\b(?:not|partially|partial|plans?|expects?|working to|aims?|will|yet)\b/i.test(stem)
 const scope=stage==='disclosure'&&/\b(?:expanded|revised|additional|more|increased|updated|newly|raised|lowered|notified|notification|now says|now reports)\b/i.test(stem)
 if(!restored&&!scope)return
 return story(org,restored?'restored':'scope','🚨 UPDATE '+tag+' · '+by+'\n'+stem,link,s.tweet,stamp,'update')
}
function headline(p,stamp){
 const link=publicSource(p.link)
 if(!link||!clean(p.headline)||!clean(p.source))return
 if(p.cc&&p.label==='National cyber alert'&&countries[p.cc]&&flag(p.cc))
  return story('country '+p.cc,'national',flag(p.cc)+' '+p.source+' reports a higher national cyber alert level in '+countries[p.cc][0]+'.',link,null,stamp,'breaking')
 if(!p.subject||!clean(p.subject)||!p.headline.startsWith(p.subject+' ')||!['Service restoration','Security measures','Consumer warning'].includes(p.label))return
 const phase=p.label==='Service restoration'?'restored':p.label
 const lead=p.headline.replace(/[.]+$/,'')
 if(phase==='restored'&&(!recovery.test(lead)||/\b(?:partial|partially|plans?|will|yet)\b/i.test(lead)))return
 return story(p.subject,phase,'🚨 '+p.source+' reports that '+p.subject+' '+lead.slice(p.subject.length+1).replace(/^./,v=>v.toLowerCase())+'.',link,null,stamp,phase==='restored'?'update':'breaking',undefined,p.cc)
}
function reserve(sql,job){
 // Each note can be used only once, even after a restart or a long outage.
 const issued=new Set(sql.exec("SELECT incident FROM news_x WHERE incident LIKE 'note:%'").toArray().map(r=>r.incident))
 const recent=new Set(sql.exec("SELECT subject FROM wire_log JOIN news_x USING(incident) WHERE phase='discussion' AND attempted>?",job.created-20*HOUR).toArray().map(r=>r.subject))
 const note=notes.find(([key])=>!issued.has('note:'+key)&&!recent.has(eventKey('question:'+key,'question:'+key)))
 if(!note)return
 const [key,plain]=note
 // A preflight failure consumed no publishing slot. Keep that note and
 // its hashes locked. A different note may fill the same slot once.
 const slot='discussion:'+job.id
 const invalid=one(sql,"SELECT 1 FROM news_x WHERE source=? AND state='invalid request' AND remote IS NULL",slot)
 return story('question:'+key,'discussion',plain,invalid?slot+':replacement':slot,plain,job.created,'insight','note:'+key)
}
function quiet(sql,since,now,scheduled){
 const job=one(sql,"SELECT id,subject,created,body FROM editorial_jobs WHERE kind='two-hour' AND state='ready' AND created>=? AND created<=? ORDER BY created DESC LIMIT 1",Math.max(since,now-2*HOUR),now)
 if(!job)return
 const item=JSON.parse(job.body),plain=item.buttons?.[0]?.[0]?.copy_text?.text
 // In scheduled mode only actual headlines may use this older path.
 if(scheduled&&(item.style==='source'||item.topic?.startsWith('question:')))return
 // The evergreen note only uses the two-hour slot. It never quotes a
 // private draft or inherits the expiry of that draft's news source.
 if(item.style==='source'&&job.created>now-2*HOUR)return reserve(sql,job)
 if(!(item.expires>now)||!plain||item.topic!==job.subject)return
 if(item.style!=='checked')return
 // Only the independently accepted first variant can be made public.
 if(item.autoChecked!==true)return
 if(item.topic.startsWith('question:')){
  if(!clean(plain)||!plain.endsWith('?')||/\d|\b(?:hacked|breached|breach at|reported|confirms?|announced|currently)\b/i.test(plain))return
  return story(job.subject,'discussion',plain,'discussion:'+job.id,plain,job.created,'insight',job.id)
 }
 if(!item.autoChecked||!item.topic.startsWith('headline:'))return
 const link=publicSource(item.buttons?.[1]?.[0]?.url)
 const row=link&&one(sql,'SELECT body,stamp FROM post_headlines WHERE link=?',link)
 if(!row||row.stamp<since||row.stamp<now-6*HOUR)return
 const h=JSON.parse(row.body),base=headline(h,row.stamp)
 if(base&&base.phase!=='restored'&&plain.includes(h.source)&&clean(plain.replace(/\n/g,' '))&&weight(plain)<=250)
  return {...base,kind:'insight',plain,text:plain+'\n\n'+link,original:plain}
}
export function moreCandidates(sql,since,now,newsSince=since,scheduled=false){
 const lower=Math.max(newsSince,now-6*HOUR)
 const list=[]
 for(const r of sql.exec(`SELECT link,published,draft FROM news_queue
   WHERE state='early' AND published BETWEEN ? AND ? AND draft IS NOT NULL
   ORDER BY published DESC LIMIT 80`,lower,now).toArray()){
  if(eligible(r.published,newsSince,now))list.push(articleCandidate(JSON.parse(r.draft),r.link,r.published))
 }
 for(const r of sql.exec('SELECT stamp,body,matched FROM v_signals WHERE stamp BETWEEN ? AND ? ORDER BY stamp DESC LIMIT 120',lower,now).toArray()){
  if(eligible(r.stamp,newsSince,now))list.push(report(JSON.parse(r.body),r.matched,r.stamp))
 }
 for(const r of sql.exec('SELECT stamp,body FROM post_headlines WHERE stamp BETWEEN ? AND ? ORDER BY stamp DESC LIMIT 80',lower,now).toArray())
  list.push(headline(JSON.parse(r.body),r.stamp))
 // Keep the original activation timestamp. X publishing runs independently of Telegram.
 const cutover=linksSince(sql)
 if(cutover){
  const early=sql.exec(`SELECT s.body,s.stamp FROM coverage_alerts a JOIN v_signals s ON s.link=json_extract(a.body,'$.link')
    WHERE a.id LIKE 'early:%' AND a.at BETWEEN ? AND ? AND a.expires>? AND s.matched IS NULL
    AND NOT EXISTS(SELECT 1 FROM v_cases c WHERE c.identity=s.identity AND c.created>=s.stamp-?)
    ORDER BY a.at DESC LIMIT 60`,Math.max(cutover,lower),now,now,14*DAY).toArray()
  for(const row of early){
   const s=JSON.parse(row.body),link=publicSource(s.article?.link)
   // Direct stories already went through report() above. Do not offer
   // their older generic fallback if the article loses a duplicate check.
   if(s.directArticle||!link||!eligible(row.stamp,newsSince,now)||!s.screened||!s.newDisclosure||!s.publisher||
      s.stage!=='incident'||s.aggregate||s.article.dateOnly||!label.has(s.cat)||!clean(s.org)||s.org.length>90||!flag(s.country))continue
   list.push(story(s.org,'incident','🚨 EARLY REPORT\n\n'+flag(s.country)+' Reports suggest '+s.org+' may have experienced '+label.get(s.cat)+'.',link,s.tweet,row.stamp,'breaking'))
  }
 }
 for(const r of sql.exec(`SELECT a.gid,a.post,c.body FROM research_alerts a JOIN alert_copy c USING(gid)
  WHERE a.seen BETWEEN ? AND ? AND (?=1 OR EXISTS(SELECT 1 FROM tg_delivery t WHERE t.state='delivered'
    AND t.id IN ('research:'||a.gid,'group:research:'||a.gid)))
  AND NOT EXISTS(SELECT 1 FROM kratos_mentions k WHERE k.root=a.post AND (k.published=0 OR k.gid<>a.gid))
  AND NOT EXISTS(SELECT 1 FROM news_x n WHERE n.incident='social:'||a.gid OR n.source='post:'||a.post)
  ORDER BY a.seen DESC LIMIT 150`,Math.max(lower,cutover||0),now,Number(!!cutover)).toArray()){
  const {published}=JSON.parse(r.body)
  if(!eligible(published,newsSince,now))continue
  const item=earlyCandidate(r,now)
  if(item)list.push({...item,kratosGroup:r.gid})
 }
 const fresh=list.filter(Boolean).sort((a,b)=>b.stamp-a.stamp)
 if(!one(sql,"SELECT 1 FROM news_x WHERE attempted>? AND state IS NOT 'invalid request'",now-2*HOUR)){
  const insight=quiet(sql,since,now,scheduled)
  if(insight)fresh.push(insight)
 }
 return fresh
}
