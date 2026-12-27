// Public incident counts are a read-time overlay. Never feed uncorroborated
// entries back into publication, verification, community evidence or forecasts.
import {isTracked} from './bank-targets.mjs'
import {chinaPayments,chinaPaymentPosts} from './china-payments.mjs'
import {validPlaces} from './report-places.mjs'
import {copied} from './report-evidence.mjs'
import {handleOf} from './source-identity.mjs'
import {sourceId} from './reports.mjs'
import {reportTopic} from './report-topic.mjs'

const day=86400000
const numeric=id=>typeof id==='string'&&/^[1-9]\d{0,21}$/.test(id)
const clean=(s,n)=>typeof s==='string'?s.replace(/\s+/g,' ').trim().slice(0,n):''
const key=s=>s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\d]/gu,'')
const overlap=(a,b)=>!a.length||!b.length||a.some(cc=>b.includes(cc))
const compatible=(a,b)=>a===b||a==='Intrusion'||b==='Intrusion'

// These source posts were reviewed against the live incident list. They
// bundle unrelated events into a single headline. Ignore the original
// revision only, leaving edits and other sources in that group intact.
const roundups=new Set([
 '2137082485548913087','2137080389705531802','2137044335585857981', // Indian banks
 '2137079651969429803', // Bangladesh and India
 '2137072768550113324','2136979991065661535' // multi-country banking and agency lists
])
const followups=new Map([
 ['2137082640666927453','B_indian_bank'], // Indian Bank bot attacks
 ['2137077890063987037','L27'] // service restrictions following the Bangladesh attack
])
// A parent announcing its subsidiary's vendor incident does not make
// the parent a separate victim. Do not alias the companies generally.
function normalizeTarget(r){
 if(!/^jio (?:financial services|payments? bank)$/i.test(r.org)||
    !/\bjio payments? bank\b/i.test(r.title)||!/\b(?:software|vendor|third.party)\b/i.test(r.title)||
    !/\b(?:loss|lost|theft|fraud|stol\w+|transfers?|transactions?|funds?)\b/i.test(r.title))return r
 return {...r,org:'Jio Payments Bank',sector:'Bank',cat:'Theft'}
}
// Restore the shared ID for the two originally separate vendor reports.
// Never rewrite source history or alias later incidents on name alone.
function caseId(id,row){
 if(id==='R_2137074211193802829'&&row.org==='Jio Payments Bank'&&row.cat==='Theft')
  return 'R_2137043169510564096'
 return id
}

export function initReported(sql){
 sql.exec(`CREATE TABLE IF NOT EXISTS site_sources(
  root TEXT PRIMARY KEY,post TEXT NOT NULL,gid TEXT,incident TEXT,stamp INTEGER,body TEXT);
  CREATE INDEX IF NOT EXISTS site_time ON site_sources(stamp);
  CREATE TABLE IF NOT EXISTS site_revision(id INTEGER PRIMARY KEY,stamp INTEGER)`)
}

function sanitize(r,now){
 if(!r||!Number.isSafeInteger(r.published)||r.published>now+60000||r.published<now-day||
  !Array.isArray(r.sig)||!r.sig.length||r.sig.length>100||!r.sig.every(Number.isSafeInteger))return
 const title=clean(r.title,320),org=clean(r.org,120),sector=clean(r.sector,64),cat=clean(r.cat,60)
 if(!title||!cat||(!org&&!sector)||/[<>]|https?:\/\//i.test(title+org+sector+cat))return
 return normalizeTarget({title,org,sector,cat,c:validPlaces(r.c),sig:r.sig,scope:clean(r.scope,80),
  citation:sourceId(clean(r.citation,1000)),byline:handleOf(r.byline)})
}

// Only combine anonymous attacks on distinctive facts or closely copied
// wording. A sector, market or a similar score cannot identify a campaign.
function same(a,b,grouped){
 if(!overlap(a.c,b.c))return false
 if(a.org&&b.org&&key(a.org)!==key(b.org))return false
 if(a.scope&&b.scope&&a.scope!==b.scope)return false
 if(a.citation&&a.citation===b.citation)return true
 if(!compatible(a.cat,b.cat))return false
 if(a.sig.length>=4&&b.sig.length>=4&&copied(a.sig,b.sig))return true
 if(a.org&&b.org){
  if(a.cat===b.cat||grouped&&a.scope&&a.scope===b.scope)return true
  // "Bank hit by cyberattack" and "Bank restricted services after attack"
  // can be the same report even when the bank isn't in the alias catalog.
  return [a.cat,b.cat].includes('Disruption')&&[a,b].every(x=>/\bcyber[ -]?attacks?\b/i.test(x.title))
 }
 return !!a.scope&&a.scope===b.scope&&a.sector===b.sector
}
function findCase(sql,root,gid,stamp,r){
 const matches=new Set()
 for(const x of sql.exec('SELECT gid,incident,body FROM site_sources WHERE stamp BETWEEN ? AND ? AND root<>? AND body IS NOT NULL',stamp-2*day,stamp+2*day,root).toArray()){
  const other=normalizeTarget(JSON.parse(x.body))
  if(same(r,other,gid===x.gid))matches.add(caseId(x.incident,other))
 }
 if(matches.size===1)return [...matches][0]
}

// Retain a tombstone for edits so retries cannot bring a withdrawn story back.
export function recordReported(sql,sites,now=Date.now(),outcomes=[]){
 let changed=false
 for(const item of sites){
  const {root,post,gid,report}=item||{}
  const result={root,post,status:'invalid'}
  outcomes.push(result)
  if(!numeric(root)||!numeric(post)||!numeric(gid)||BigInt(post)<BigInt(root))continue
  const old=sql.exec('SELECT post,incident,stamp FROM site_sources WHERE root=?',root).toArray()[0]
  if(old&&BigInt(old.post)>=BigInt(post)){result.status='unchanged';continue}
  const r=sanitize(report,now)
  if(!r&&report!==null)continue
  const stamp=Math.min(old?.stamp??now,r?report.published:now)
  const incident=old?.incident||r&&findCase(sql,root,gid,stamp,r)||'R_'+root
  sql.exec('INSERT OR REPLACE INTO site_sources VALUES(?,?,?,?,?,?)',root,post,gid,incident,stamp,r?JSON.stringify(r):null)
  result.status=r?'accepted':'withdrawn'
  changed=true
 }
 if(changed)sql.exec('INSERT INTO site_revision VALUES(1,?) ON CONFLICT(id) DO UPDATE SET stamp=max(stamp+1,excluded.stamp)',now)
 return changed
}


// A reviewed or corroborated case takes precedence on the very same read
// that exposes it. Social URLs may use a handle, /i/ or /i/web/.
function coverage(base){
 const tracked=base.events.filter(isTracked),ids=new Set(tracked.map(x=>x.id))
 const links=new Set(base.articles.filter(a=>ids.has(a.id)).map(a=>sourceId(a.link)))
 for(const [post,id] of followups)if(ids.has(id))links.add('x:'+post)
 const targets=tracked.map(r=>{
  for(const link of [...(r.links||[]),...(r.relatedX||[])])links.add(sourceId(link))
  return {r,date:Date.parse(r.date),names:[r.org,...(r.aliases||[])].filter(Boolean).map(key),
   topic:reportTopic(r.title||'',{bank:r.org})}
 })
 if(ids.has(chinaPayments.id))for(const id of chinaPaymentPosts)links.add('x:'+id)
 return x=>{
  if(links.has('x:'+x.post)||links.has('x:'+x.root)||x.citation&&links.has(x.citation))return true
  const name=x.org&&key(x.org),topic=name&&reportTopic(x.title,{bank:x.org})
  return targets.some(({r,date,names,topic:known})=>{
   // The baseline stores a date, not a midnight publication timestamp.
   if(!Number.isFinite(date)||Math.abs(date-Math.floor(x.stamp/day)*day)>3*day||!overlap(x.c,r.c))return false
   if(r.id===chinaPayments.id&&!name&&/^50 (?:firms|fintechs)$/.test(x.scope)&&
    (/payment/i.test(x.sector)&&(x.c.includes('CN')||/\b(?:settlement|AI)\b/i.test(x.title))||
     x.sector==='Fintech'&&x.c.includes('CN')&&/\b(?:settlement|AI)\b/i.test(x.title)))return true
   if(!compatible(x.cat,r.cat))return false
   return name&&names.includes(name)||topic&&topic===known
  })
 }
}
function publicCase(id,rows){
 const primary=rows.find(x=>x.org)||rows[0]
 const {org,sector,cat,title}=primary
 const c=[...new Set(rows.flatMap(x=>x.c))]
 const articles=rows.map(x=>({id,link:'https://x.com/'+(x.byline||'i')+'/status/'+x.post,
  title:x.title,date:new Date(x.stamp).toISOString(),source:x.byline?'X · @'+x.byline:'X',social:true}))
 const event={id,org:org||'Unnamed financial institution',unnamed:!org,c,sector,cat,title,impact:title,
  actor:'Unknown',motive:'Unknown',date:articles.at(-1).date.slice(0,10),basis:'First report',coverage:'Feed',
  confidence:'Reported',reportedOnly:true,websiteOnly:true,verified:false,
  evidence:'Publicly reported. Independent confirmation is pending.',links:[]}
 return {event,articles}
}
export function reportedSnapshot(sql,base){
 if(!base)return base
 const revision=sql.exec('SELECT stamp FROM site_revision WHERE id=1').toArray()[0]
 if(!revision)return base
 const covered=coverage(base),groups=new Map()
 for(const {root,post,incident,stamp,body} of sql.exec('SELECT root,post,incident,stamp,body FROM site_sources WHERE body IS NOT NULL ORDER BY stamp DESC,post DESC').toArray()){
  if(roundups.has(post))continue
  const row=normalizeTarget(JSON.parse(body))
  const id=caseId(incident,row)
  if(!groups.has(id))groups.set(id,[])
  groups.get(id).push({...row,root,post,stamp})
 }
 const events=[],articles=[]
 for(const [id,rows] of groups){
  if(rows.some(covered))continue
  const entry=publicCase(id,rows)
  events.push(entry.event)
  articles.push(...entry.articles)
 }
 const created=new Date(Math.max(Date.parse(base.created),revision.stamp)).toISOString()
 const dates=new Map()
 for(const p of [...base.articles,...articles])if(!dates.has(p.id)||dates.get(p.id)>p.date)dates.set(p.id,p.date)
 const latest=[...(base.latest||[]),...events.map(r=>r.id)]
  .sort((a,b)=>(dates.get(b)||'').localeCompare(dates.get(a)||'')).slice(0,3)
 return {...base,created,latest,events:[...events,...base.events],
  articles:[...articles,...base.articles].sort((a,b)=>b.date.localeCompare(a.date))}
}
