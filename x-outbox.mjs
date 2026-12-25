import {feedRows} from './services.mjs'
import {timeline,isoDay} from './desk-data.mjs'
import {accessForPosting,fingerprint,configured} from './x-oauth.mjs'
import pkg from './package.json' with {type:'json'}
import countries from './public/countries.json' with {type:'json'}

// Generic drafts stay locked. Verified cases and confirmed Telegram posts have separate paths.
export const releaseAllowsPosts=false
const DAY=86400000
const clean=v=>String(v??'').normalize('NFKC').replace(/[\p{C}]+/gu,' ').replace(/\S*(?:https?:|www\.|@|\.[\p{L}]{2,}\b)\S*/giu,'').replace(/[#＃$](?=\p{L})/gu,'').replace(/\s+/g,' ').trim()
const clip=(s,n)=>[...s].length>n?[...s].slice(0,n-1).join('').trimEnd()+'…':s
const weight=s=>Array.from(s).reduce((n,c)=>n+(c.codePointAt(0)<=0x10ff?1:2),0)
const shorten=s=>{if(weight(s)<=275)return s;let out='';for(const c of s){if(weight(out+c)>272)break;out+=c}return out.trimEnd()+'…'}
const norm=s=>clean(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const unique=items=>[...new Set(items)]
const place=c=>c.map(k=>countries[k]?.[0]).filter(Boolean).join(', ')
const latest=r=>r.reports?.[0]
const validLink=p=>/^https:\/\//i.test(p?.link||'')
const version=pkg.version
export function initX(sql){
 sql.exec("CREATE TABLE IF NOT EXISTS x_drafts (id TEXT PRIMARY KEY,created INTEGER NOT NULL,kind TEXT NOT NULL,body TEXT NOT NULL,state TEXT NOT NULL DEFAULT 'preview',remote TEXT,attempt INTEGER);CREATE INDEX IF NOT EXISTS x_time ON x_drafts(created);CREATE TABLE IF NOT EXISTS x_state (k TEXT PRIMARY KEY,v TEXT NOT NULL)")
}
function candidate(id,kind,text,source='',incident=''){
 return {id,kind,text:shorten(text),source,incident}
}
function reportDraft(r,p,isNew,stage,amount){
 const when=p.date.slice(0,10),where=clip(clean(place(r.c)),42)
 const bank=clip(clean(r.org),62)||'Unnamed bank'
 const fact=stage==='Service recovery'?'Coverage reports that services resumed.':
  stage==='Investigation'?'New reporting describes an investigation.':
  stage==='Disclosure'?'A bank disclosure has been reported.':
  stage==='Claim'?'An allegation has been reported and remains unverified.':
  stage==='Record count'?'New information on affected records.':
  stage==='Revised coverage'?'The reported classification or impact has changed.':
  stage==='Financial update'?'New reporting on the financial impact.':''
 const msg=[isNew?'First report':'Update',bank,where,when].filter(Boolean).join(' · ')
 const detail=[fact,clean(r.cat),clean(r.confidence),amount].filter(Boolean).join(' · ')
 const source=clip(clean(p.source),40)||'Public reporting'
 return candidate('case:'+r.id+':'+(isNew?'first':stage+':'+norm(amount||r.confidence)),isNew?'First report':stage,
  msg+'\n'+detail+'\nSource — '+source,p.link,r.id)
}
export function compareFeed(old,intel,now){
 if(!old||!intel||old.created===intel.created)return []
 const before=new Map(feedRows(old).map(r=>[r.id,r])),drafts=[]
 const knownURLs=new Set(old.articles.map(p=>p.link))
 const knownTitles=new Set(old.articles.map(p=>norm(p.title)))
 for(const r of feedRows(intel)){
  const prior=before.get(r.id),p=latest(r)
  if(r.websiteOnly||!prior&&r.backfill)continue
  if(!validLink(p)||!(Date.parse(p.date)<=now+300000&&Date.parse(p.date)>now-2*DAY))continue
  const hasNew=!knownURLs.has(p.link)&&!knownTitles.has(norm(p.title))
  if(!prior&&(!hasNew||Date.parse(r.reports.at(-1).date)<now-2*DAY))continue
  const amount=Array.isArray(r.money)&&Number.isFinite(r.money[1])?'Reported amount '+clean(r.money[0])+' '+r.money[1].toLocaleString('en-US'):''
  const updatedMoney=amount&&JSON.stringify(prior?.money)!==JSON.stringify(r.money)
  const updatedRecords=r.recordCount>0&&prior?.recordCount!==r.recordCount
  const scope=[amount,updatedRecords?r.recordCount.toLocaleString('en-US')+' records':''].filter(Boolean).join(' · ')
  const priorStages=new Set(prior?timeline(prior).flatMap(x=>x.label.split(' · ')):[])
  const newStage=timeline(r).at(-1)?.label.split(' · ').slice(1).find(s=>!priorStages.has(s))
  const stage=updatedMoney?'Financial update':updatedRecords?'Record count':
   prior&&(prior.confidence!==r.confidence||prior.cat!==r.cat)?'Revised coverage':
   hasNew&&(newStage||(/\b(loss(?:es)?|theft|stolen|funds? (?:returned|recovered)|no financial loss)\b/i.test(p.title)?'Financial update':''))
  if(prior&&!stage)continue
  drafts.push(reportDraft(r,p,!prior,stage,scope))
 }
 return drafts
}
export function summaries(intel,edition,f,now){
 const date=isoDay(now),drafts=[]
 if(edition?.date===isoDay(now-DAY)&&edition.list?.length){
  const affected=unique(edition.list.flatMap(p=>p.countries)).length
  const lead=edition.list.find(x=>validLink(x))
  drafts.push(candidate('brief:'+edition.date,'Daily briefing',
   'Banking cyber brief · '+edition.date+' UTC\n'+edition.fresh+' first report'+(edition.fresh===1?'':'s')+' and '+edition.updates+' follow-up'+(edition.updates===1?'':'s')+' covering '+affected+' countr'+(affected===1?'y':'ies')+'.\nBankrupt.exe grouped '+edition.publications+' publications from '+edition.sources+' sources by incident.',lead?.link))
 }
 if(f?.from===date&&!f.reason&&Number.isFinite(f.daily)&&Number.isFinite(f.estimate)){
  drafts.push(candidate('outlook:'+date,'Forecast','Reporting outlook · '+date+' UTC\nOur model estimates about '+f.daily+' new bank incident reports today and '+f.estimate+' over seven days. The previous week had '+f.total+'.\nThis estimate measures reporting volume.'))
 }
 for(const w of intel?.warnings||[]){
  drafts.push(candidate('warning:'+date+':'+w.region,'Activity alert',clean(w.region)+' · '+date+' UTC\n'+w.recent+' banking incidents were first reported in 48 hours. The prior 28 days averaged '+Number(w.baseline).toFixed(1)+' per 48 hours. Leading category — '+clean(w.top)+'.\nCoverage can change.'))
 }
 return drafts
}
export function enqueue(desk,prior,current,now=Date.now()){
 const {sql}=desk
 if(!current?.created)return
 const stored=sql.exec("SELECT v FROM x_state WHERE k='sync'").toArray()[0]
 const mark=stored?JSON.parse(stored.v):null
 const d=desk.edition,f=desk.outlook
 const sync={version,stamp:current.created,day:isoDay(now),edition:d?.date||'',forecast:f?.reason?'':f?.from||''}
 if(stored?.v===JSON.stringify(sync))return
 const drafts=summaries(current,d,f,now)
 if(mark&&prior)drafts.push(...compareFeed(prior,current,now))
 if(mark&&mark.version!==version)drafts.push(candidate('release:'+version,'Platform update',
  'Bankrupt.exe '+version+' is live. See the latest changes in our GitHub project.','https://github.com/Zelvf/bankrupt.exe'))
 desk.ctx.storage.transactionSync(()=>{
  for(const draft of drafts)sql.exec('INSERT OR IGNORE INTO x_drafts(id,created,kind,body) VALUES(?,?,?,?)',draft.id,now,draft.kind,JSON.stringify(draft))
  sql.exec("INSERT OR REPLACE INTO x_state(k,v) VALUES('sync',?)",JSON.stringify(sync))
  sql.exec("DELETE FROM x_drafts WHERE state='preview' AND created<?",now-30*DAY)
 })
}
const stamp=d=>fingerprint(d.id+'\n'+d.created+'\n'+d.body)
export async function inspect(desk){
 const grant=await desk.ctx.storage.get('x:grant')
 const rows=desk.sql.exec('SELECT * FROM x_drafts ORDER BY created DESC,id LIMIT 60').toArray()
 return {diagnostic:await desk.ctx.storage.get('x:diagnostic'),telegramPublishing:!!grant?.owner,mode:releaseAllowsPosts&&desk.env.X_MODE==='approved'?'approved only':'preview only',configured:configured(desk.env),connected:!!grant,connectedAt:grant?.connectedAt,
  drafts:await Promise.all(rows.map(async d=>({...JSON.parse(d.body),created:d.created,state:d.state,remote:d.remote,approval:await stamp(d)})))}
}
// Only the cron handler can reach this path. An approved digest binds the exact
// text, source and creation time. Claim before I/O and never retry unknown outcomes.
export async function dispatch(desk){
 if(!releaseAllowsPosts||desk.env.X_MODE!=='approved'||!configured(desk.env))return
 const now=Date.now(),from=Date.parse(desk.env.X_ALLOW_FROM),until=Date.parse(desk.env.X_ALLOW_UNTIL)
 if(!(from<=now&&now<until&&until-from<=DAY))return
 const allowed=new Set((desk.env.X_APPROVED_DRAFTS||'').split(',').filter(x=>/^[a-zA-Z0-9_-]{43}$/.test(x)))
 if(!allowed.size||allowed.size>10)return
 const {sql}=desk
 const pending=sql.exec("SELECT * FROM x_drafts WHERE state='preview' AND created>? ORDER BY created DESC LIMIT 60",now-DAY).toArray()
 for(const d of pending){
  if(!allowed.has(await stamp(d)))continue
  const {text}=JSON.parse(d.body)
  if(!text||weight(text)>280||/@|https?:|www\./i.test(text))continue
  const claim=sql.exec("UPDATE x_drafts SET state='sending',attempt=? WHERE id=? AND state='preview' AND NOT EXISTS (SELECT 1 FROM x_drafts WHERE attempt>?) RETURNING id",now,d.id,now-300000).toArray()
  if(!claim.length)return
  let state='auth failed',remote=null
  try{
   const token=await accessForPosting(desk)
   state='check manually'
   const result=await sendApproved(token,text)
   if(result){state='sent';remote=result}
  }catch{/* The platform may have received this request. No blind retries. */}
  sql.exec('UPDATE x_drafts SET state=?,remote=? WHERE id=?',state,remote,d.id)
  return
 }
}
export async function sendApproved(token,text){
 const res=await fetch('https://api.x.com/2/tweets',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({text}),signal:AbortSignal.timeout(15000),redirect:'manual'})
 if(!res.ok)return null
 const id=(await res.json())?.data?.id
 return /^\d+$/.test(id||'')?id:null
}
