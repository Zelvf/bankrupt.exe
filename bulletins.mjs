import {currentCase,currentReports,deadline,DAY,HOUR} from './fresh.mjs'
import {feedRows} from './services.mjs'
import {safeSource,supportedCases} from './weekly.mjs'
import {serviceWatch} from './service-sources.mjs'
import {first} from './research.mjs'
import countries from './public/countries.json' with {type:'json'}

const root='https://bankruptdotexe.xyz/'
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const stamp=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')
const place=k=>countries[k]?.[0]||k
const button=(text,url)=>[{text:text.slice(0,50),url}]
const unique=xs=>[...new Set(xs)]
const short=v=>v.length<=256?[[{text:'Copy post',copy_text:{text:v}}]]:[]
const rowsFor=(desk,now)=>supportedCases(feedRows(desk.snapshotData()),now)
 .filter(r=>currentCase(r,now)&&r.reports.every(p=>safeSource(p.link)))
const links=r=>[...new Map(r.reports.map(p=>[p.source,p.link]))].slice(0,3)
 .map(([source,url])=>button(source+' ↗',url)).concat([button('Read case',root+'#incident='+encodeURIComponent(r.id))])

export function caseArt(rows,headline,created){
 const r=rows[0],codes=unique(rows.flatMap(x=>x.c)),n=unique(rows.flatMap(x=>x.reports.map(p=>p.source))).length
 return {headline:headline||r.org+' · '+r.cat,label:rows.length>1?'Banking analysis':r.cat,
  stamp:stamp(created),meta:codes.map(place).join(' / ')+'   ·   '+r.confidence,codes,
  factLabel:rows.length>1?'Reports compared':'Report details',
  facts:rows.length>1?[['Distinct cases',String(rows.length)],['Publishers',String(n)],['Countries',codes.map(place).join(' / ')]]:
  [['Institution',r.org],['First report (UTC)',stamp(first(r))],['Assessment',r.confidence]]}
}
function single(r,now,article=false){
 const placeName=r.c.map(place).join(' / '),date=stamp(first(r))+' UTC'
 const basis=r.confidence==='Bank disclosure'||r.confidence==='Disclosed'?'Bank disclosure':'Corroborated reporting'
 const detail=r.backfill?r.impact.split(/(?<=\.)\s+/).slice(0,2).join(' '):''
 const headline=r.org+' · '+r.cat
 const lead=basis+' · '+placeName+'\n'+headline+'\nFirst reported '+date
 const sources=unique(r.reports.map(p=>p.source)).slice(0,2).join(' and ')
 const post=detail&&lead.length+detail.length<247?lead+'\n\n'+detail:lead.length+sources.length<250?lead+'\n\n'+sources:lead
 const brief='Article draft · '+headline+'\n\n'+placeName+' · First reported '+date+'.\n\n'+r.impact+
  '\n\nReporting sources\n'+unique(r.reports.map(p=>p.source)).slice(0,4).join(' · ')+'\n\nThe date above records publication. The timing and full impact of the incident may differ.'
 return {text:article?brief:post,buttons:[...(article?[]:short(post)),...links(r)],art:caseArt([r],headline,now),expires:deadline([r]),topic:r.id}
}
function pulse(sql,now){
 const start=now-HOUR
 const feeds=one(sql,"SELECT count(*) n FROM news_feeds WHERE source NOT LIKE 'GNews%' AND success BETWEEN ? AND ?",start,now).n
 const reports=one(sql,'SELECT count(DISTINCT titlekey) n FROM news_queue WHERE published BETWEEN ? AND ? AND added BETWEEN ? AND ?',now-DAY,now,start,now).n
 const checked=one(sql,"SELECT 1 FROM sqlite_master WHERE type='table' AND name='gnews_log'")?
  one(sql,'SELECT count(*) n FROM gnews_log WHERE at BETWEEN ? AND ? AND status=200',start,now).n:0
 const cases=sql.exec('SELECT body FROM v_cases WHERE created BETWEEN ? AND ?',start,now).toArray()
  .filter(row=>currentReports(JSON.parse(row.body).map(s=>({...s.article,attackDate:s.attackDate})),now)).length
 const when=stamp(now)
 const text='Bankrupt.exe · '+when+' UTC\n\nOver the past hour, '+feeds+' feeds responded and '+checked+' news searches succeeded. We received '+reports+' distinct headlines and verified '+cases+' new bank incident'+(cases===1?'':'s')+'. These figures describe our coverage.'
 const art={headline:cases?cases+' new bank incident'+(cases===1?'':'s')+' verified in the past hour':'Our bank monitoring report for the past hour',
  label:'Hourly coverage',meta:feeds+' feeds   /   '+checked+' news searches',codes:[],stamp:when,
  factLabel:'Past 60 minutes',facts:[['Feeds responding',String(feeds)],['Distinct headlines',String(reports)],['New cases verified',String(cases)]]}
 return {text:text+'\n\n'+(cases?'Monitoring summary':'No new verified story · Monitoring only'),buttons:[...short(text),button('Live dashboard',root)],art,expires:now+HOUR,topic:'pulse'}
}
function service(sql,now,used){
 const s=serviceWatch(sql,now,DAY-1).find(s=>!used.has(s.country+'|'+s.topic))
 if(!s)return
 const topic=s.country+'|'+s.topic,where=place(s.country)
 const oldest=Math.min(...s.links.map(p=>one(sql,'SELECT stamp FROM service_refs WHERE link=?',p.link).stamp))
 const text='Service watch · '+where+'\n'+s.topic+' appeared in reports from '+s.links.map(p=>p.source).join(' and ')+'. These reports do not establish a cyberattack.\n\n'+stamp(oldest)+' UTC'
 return {text,buttons:[...short(text),...s.links.map(p=>button(p.source,p.link))],expires:oldest+DAY,topic,
  art:{label:'Service watch',stamp:stamp(oldest),codes:[s.country],headline:s.topic+' in '+where,meta:'Cause unconfirmed',factLabel:'Reporting context',facts:[['Country',where],['Publishers','2'],['Cause','Unconfirmed']]}}
}
function history(sql,now){
 const seen=new Set(['B_indian_bank','B_lawson'])
 for(const row of sql.exec("SELECT subject,kind FROM editorial_jobs WHERE created>? AND kind IN ('article','hourly')",now-DAY).toArray()){
  if(row.kind==='article')for(const id of JSON.parse(row.subject))seen.add(id)
  else seen.add(row.subject)
 }
 for(const r of sql.exec("SELECT id FROM v_cases WHERE notice IS NOT NULL AND created>?",now-DAY).toArray())seen.add(r.id)
 return seen
}
export function queueHourly(desk,now=Date.now()){
 const {sql}=desk
 if(!desk.env.TELEGRAM_DRAFTS||!one(sql,'SELECT 1 FROM tg_group WHERE singleton=1'))return
 const slot=Math.floor(now/HOUR)
 if(one(sql,"SELECT 1 FROM editorial_jobs WHERE kind='hourly' AND created>? LIMIT 1",now-HOUR+15000))return
 const used=history(sql,now),r=rowsFor(desk,now).find(r=>!used.has(r.id))
 const item=(r&&single(r,now))||service(sql,now,used)||pulse(sql,now)
 sql.exec("INSERT OR IGNORE INTO editorial_jobs(id,kind,created,subject,state,body) VALUES(?, 'hourly',?,?,'ready',?)",
  'hourly:'+slot,now,item.topic,JSON.stringify(item))
 sql.exec("DELETE FROM editorial_jobs WHERE kind='hourly' AND created<?",now-7*DAY)
}
export function enrich(desk,item,now){
 if(!item||!(item.expires>now))return
 if(!item.id?.includes('editorial:article:'))return item
 const cases=rowsFor(desk,now)
 const ids=unique([...item.text.matchAll(/#incident=([^\s]+)/g)].map(m=>decodeURIComponent(m[1])))
 const rows=ids.map(id=>cases.find(r=>r.id===id))
 if(!rows.length||rows.some(r=>!r)||item.buttons.some(([b])=>!rows.some(r=>r.reports.some(p=>safeSource(p.link)===b.url))))return
 return {...item,art:caseArt(rows,item.headline,item.created||now)}
}
export function alertArt(desk,id,now){
 if(!desk.snapshotData)return
 const r=rowsFor(desk,now).find(x=>x.id===id)
 if(r)return {art:caseArt([r],null,now),expires:deadline([r])}
}
export function onDemand(desk,op,now){
 const {sql}=desk
 const job=one(sql,"SELECT id,created,body FROM editorial_jobs WHERE kind='article' AND state='ready' AND created>? ORDER BY created DESC LIMIT 1",now-DAY)
 const latest=job&&enrich(desk,{...JSON.parse(job.body),id:'editorial:'+job.id,created:job.created},now)
 if(op==='article'&&latest)return latest
 const r=rowsFor(desk,now)[0]
 if(r)return single(r,now,op==='article')
 if(op==='article')return {text:'No verified bank story with original reporting in the past 24 hours. No article drafted.',buttons:[]}
 return service(sql,now,new Set())||pulse(sql,now)
}
