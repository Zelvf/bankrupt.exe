import {bankAccounts} from './x-rules.mjs'
import {canonicalBank} from './community-directory.mjs'

export const reportKinds=['Login failure','Transfer issue','Card payment','ATM outage','Data breach','Suspicious activity','Other']
const day=86400000
const rows=(sql,q,...args)=>sql.exec(q,...args).toArray()
const one=(sql,q,...args)=>rows(sql,q,...args)[0]
const err=(error,status=400)=>({error,status})
export function initReports(sql){
 sql.exec(`
  CREATE TABLE IF NOT EXISTS cm_reports(id TEXT PRIMARY KEY,uid TEXT,bank TEXT,country TEXT,kind TEXT,at INTEGER,status TEXT,checked INTEGER DEFAULT 0,sources TEXT DEFAULT '[]');
  CREATE INDEX IF NOT EXISTS cm_recent ON cm_reports(at);
  CREATE INDEX IF NOT EXISTS cm_contributor ON cm_reports(uid,status);
  CREATE INDEX IF NOT EXISTS cm_place ON cm_reports(bank,country,kind,at);
  CREATE TABLE IF NOT EXISTS cm_support(id TEXT,uid TEXT,at INTEGER,text TEXT,link TEXT,PRIMARY KEY(id,uid));
  CREATE INDEX IF NOT EXISTS cm_submitter ON cm_support(uid,at);`)
}
export const reportExists=(sql,id)=>!!one(sql,"SELECT id FROM cm_reports WHERE id=? AND status!='rejected'",id)
export const verifiedCount=(sql,uid)=>one(sql,"SELECT count(*) n FROM cm_reports WHERE uid=? AND status='verified'",uid).n
const get=(sql,id)=>one(sql,'SELECT * FROM cm_reports WHERE id=?',id)
const count=(sql,id)=>one(sql,'SELECT count(*) n FROM cm_support WHERE id=?',id).n
const support=(sql,id,uid)=>one(sql,'SELECT * FROM cm_support WHERE id=? AND uid=?',id,uid)
function source(url){
 if(typeof url!=='string'||url.length>800||/[\s\\<>]/.test(url))return ''
 try{
  const u=new URL(url)
  if(u.protocol!=='https:'||u.username||u.password||u.port||!/[.][a-z]{2,}$/i.test(u.hostname)||/\.(?:internal|local|localhost|invalid|test)$/.test(u.hostname))return ''
  const privateKey=/(token|password|email|phone|access_key|signature|code|otp|session|auth|pin)/i
  const decoded=decodeURIComponent(u.pathname+u.search)
  if(/@|%40|[\u0000-\u001f]/i.test(decoded)||/(?:token|password|session|otp|email|phone|auth|pin)[=/]/i.test(decoded))return ''
  for(const key of u.searchParams.keys())if(privateKey.test(key))return ''
  u.hash=''
  for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid|gclid|s$|t$)/i.test(k))u.searchParams.delete(k)
  return u.href
 }catch{return ''}
}
const matchers={
 'Login failure':/\b(login|log in|logging in|sign in|sign-in|online banking access)\b/i,
 'Transfer issue':/\b(transfers?|remittance|wire payment)\b/i,
 'ATM outage':/\b(atms?|cash machines?)\b/i,
 'Card payment':/\b(cards?|debit|credit card|point.of.sale)\b/i,
 'Data breach':/\b(data (?:leak|expos|breach)|personal (?:data|information)|unauthori.ed access|breach|leaked)\w*/i,
 'Suspicious activity':/\b(fraud|scam|suspicious|unauthori.ed transaction|phishing)\w*/i
}
const denial=/\b(?:denies|refutes|unfounded|not affected|no evidence|false claim|hoax|no breach|false alarm)\b/i
const words=t=>' '+String(t).normalize('NFKD').toLowerCase().replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()+' '
// Only compare with the sanitized, existing public feed. We never request a
// user-supplied URL. X posts cannot automatically verify a case.
// Automatic verification is intentionally narrow: the same cited publication,
// institution, country and incident type must be an already verified case.
function reviewSource(ctx,r,link){
 // A moderator may only cite a matching reviewed story or an authenticated
 // first-party statement found by the monitor. Entering a URL is insufficient.
 const recent=t=>Date.parse(t)>=r.at-day&&Date.parse(t)<=Math.min(ctx.now,r.at+day)
 const article=ctx.intel?.articles?.find(a=>source(a.link)===link&&recent(a.date))
 const event=article&&ctx.intel.events.find(e=>e.id===article.id&&e.verified&&canonicalBank(e.org,e.id)===r.bank&&e.c?.includes(r.country)&&recent(e.date))
 if(event&&!denial.test(event.title+' '+article.title)&&!/(^|\.)(x|twitter)\.com$/.test(new URL(link).hostname)){
  const direct=['Disclosed','Bank disclosure'].includes(event.confidence)
  const corroborated=event.confidence==='Corroborated'&&new Set(ctx.intel.articles.filter(a=>a.id===event.id&&recent(a.date)&&source(a.link)).map(a=>a.source).filter(Boolean)).size>=2
  const matches=r.kind==='Data breach'?event.cat==='Data breach':matchers[r.kind]?.test(event.title+' '+article.title)
  if(matches&&(direct||corroborated))return {link,title:article.title||event.title}
 }
 const official=ctx.updates?.find(u=>u.verifiedSource&&source(u.link)===link&&recent(u.date)&&u.cc===r.country&&
  bankAccounts.get(u.verifiedSource)===r.bank&&u.link.startsWith('https://x.com/'+u.verifiedSource+'/status/'))
 if(official){
  const text=official.title+' '+(official.headline||'')
  if(!denial.test(text)&&matchers[r.kind]?.test(text))return {link,title:official.headline||official.title}
 }
}
function check(sql,ctx,r){
 if(!['pending','multiple'].includes(r.status)||ctx.now-r.at>day||!ctx.intel?.created)return
 const links=new Set(rows(sql,"SELECT link FROM cm_support WHERE id=? AND link<>''",r.id).map(x=>x.link))
 const recent=t=>Date.parse(t)>=r.at-day&&Date.parse(t)<=Math.min(ctx.now,r.at+day)
 const candidates=new Map()
 let verified=false
 for(const event of ctx.intel.events||[]){
  if(!event.c?.includes(r.country)||canonicalBank(event.org,event.id)!==r.bank||!recent(event.date))continue
  const related=(ctx.intel.articles||[]).filter(p=>p.id===event.id&&recent(p.date)&&source(p.link))
  for(const p of related){
   const link=source(p.link)
   if(!(matchers[r.kind]?.test(event.title+' '+p.title)||r.kind==='Data breach'&&event.cat==='Data breach'))continue
   const exact=links.has(link)&&r.kind==='Data breach'&&reviewSource(ctx,r,link)
   const ref={title:p.title||event.title,link}
   if(exact){verified=true;candidates.clear();candidates.set(link,ref);break}
   candidates.set(link,ref)
  }
  if(verified)break
 }
 if(!verified)for(const update of ctx.updates||[]){
  if(!recent(update.date)||update.cc&&update.cc!==r.country)continue
  const title=update.headline||update.title||'',text=update.title+' '+title
  if(!words(text).includes(words(r.bank))||!matchers[r.kind]?.test(text))continue
  const link=source(update.link)
  if(link)candidates.set(link,{title,link})
  if(candidates.size>=3)break
 }
 const sources=JSON.stringify([...candidates.values()].slice(0,3))
 sql.exec('UPDATE cm_reports SET status=?,checked=?,sources=? WHERE id=?',verified?'verified':r.status,ctx.now,sources,r.id)
 if(verified)announce(ctx,r,'Verified against a published disclosure')
 else if(r.checked&&sources!=='[]'&&r.sources!==sources)ctx.notify('report:'+r.id,'Related coverage found · Still unverified','')
}
function announce(ctx,r,text,actor=''){
 const message=r.bank+' · '+r.kind+' · '+text
 ctx.notify('report:'+r.id,message,actor)
 ctx.notify('bank:'+r.bank,message,actor)
}
export function recheckReports(sql,ctx){
 const {now}=ctx
 for(const r of rows(sql,"SELECT * FROM cm_reports WHERE status IN ('pending','multiple') AND at>? AND checked<? ORDER BY checked ASC LIMIT 48",now-day,now-120000))check(sql,ctx,r)
 // Discard private report details after the review period, even when the
 // aggregate and verified contribution remain on a profile.
 sql.exec("UPDATE cm_support SET text='',link='' WHERE at<? AND (text<>'' OR link<>'')",now-7*day)
 sql.exec("DELETE FROM cm_support WHERE id IN (SELECT id FROM cm_reports WHERE at<? AND status<>'verified')",now-30*day)
 sql.exec("DELETE FROM cm_reports WHERE at<? AND status<>'verified'",now-30*day)
}
function regroup(sql,ctx,r){
 if(r.status==='verified'||r.status==='rejected')return
 const n=count(sql,r.id),status=n>=2?'multiple':'pending'
 if(status!==r.status){
  sql.exec('UPDATE cm_reports SET status=? WHERE id=?',status,r.id)
  r.status=status
  announce(ctx,r,n+' reporting',ctx.uid)
 }
}
function detach(sql,ctx,r){
 // Only remove this browser's evidence. Other contributors and their
 // discussion keep their original report, even when its creator leaves.
 sql.exec('DELETE FROM cm_support WHERE id=? AND uid=?',r.id,ctx.uid)
 if(!count(sql,r.id)){
  sql.exec('DELETE FROM cm_reports WHERE id=?',r.id)
  announce(ctx,r,'Withdrawn')
  ctx.closed?.('report:'+r.id)
  return
 }
 if(r.uid===ctx.uid){
  const next=one(sql,"SELECT uid FROM cm_support WHERE id=? AND text<>'' ORDER BY at LIMIT 1",r.id)
  sql.exec('UPDATE cm_reports SET uid=? WHERE id=?',next?.uid||'',r.id)
 }
 regroup(sql,ctx,r)
}
export function reportAction(sql,ctx,input){
 const {uid,now}=ctx
 const {action,id,bank,country,kind}=input
 if(action==='report'||action==='edit'){
  const old=action==='edit'&&typeof id==='string'?get(sql,id):null
  if(action==='edit'&&(!old||!support(sql,id,uid)?.text))return err('Only the original contributor can edit their submission.',403)
  if(!ctx.banks.get(bank)?.includes(country)||!reportKinds.includes(kind))return err('Choose a listed institution, country and issue.')
  const text=ctx.clean(input.text,500),link=input.link?source(input.link):''
  if(text.length<10)return err('Use 10–500 characters, without links or personal details.')
  if(input.link!==undefined&&input.link!==''&&!link)return err('Use a public HTTPS source link without sign-in details.')
  if(!old&&one(sql,'SELECT count(*) n FROM cm_support WHERE uid=? AND at>? AND text<>?',uid,now-day,'').n>=12)return err('Daily report limit reached.',429)
  const same=old&&old.bank===bank&&old.country===country&&old.kind===kind
  const previous=same?old:one(sql,"SELECT * FROM cm_reports WHERE bank=? AND country=? AND kind=? AND at>? AND status<>'rejected' ORDER BY at DESC LIMIT 1",bank,country,kind,now-day)
  const r=previous||{id:crypto.randomUUID(),uid,bank,country,kind,at:old?.at||now,status:'pending',checked:0}
  const prior=support(sql,r.id,uid)
  if(!same&&prior?.text)return err('You already reported this issue. Open the discussion for updates.',409)
  if(old&&!same)detach(sql,ctx,old)
  if(!previous)sql.exec("INSERT INTO cm_reports(id,uid,bank,country,kind,at,status) VALUES(?,?,?,?,?,?,'pending')",r.id,uid,bank,country,kind,r.at)
  if(!r.uid)sql.exec('UPDATE cm_reports SET uid=? WHERE id=?',uid,r.id)
  sql.exec('INSERT OR REPLACE INTO cm_support VALUES(?,?,?,?,?)',r.id,uid,prior?.at||now,text,link)
  if(same){
   // Never let an edit inherit verification. When a group already has its own
   // verified public source, that independent decision still stands.
   if(r.status==='rejected'){
    // Editing a rejected report cannot put it back on the map by itself.
    const approved=link&&reviewSource(ctx,r,link)
    if(!approved)return {id}
   }
   if(count(sql,id)===1||r.status==='rejected'){
    r.status='pending'
    sql.exec("UPDATE cm_reports SET status='pending',checked=0,sources='[]' WHERE id=?",id)
   }
   announce(ctx,r,'Contribution updated',uid)
  }
  if(!previous)announce(ctx,r,'New community report',uid)
  regroup(sql,ctx,r)
  check(sql,ctx,r)
  return {id:r.id}
 }
 if(typeof id!=='string')return err('Select a report.')
 const r=get(sql,id)
 if(!r||r.status==='rejected'&&!['withdraw','review'].includes(action))return err('Report is no longer available.',404)
 if(action==='review'){
  if(!ctx.admin)return err('Moderator access required.',403)
  if(!['verified','rejected'].includes(input.status))return err('Choose a review decision.')
  const link=source(input.link)
  if(input.status==='verified'&&!link)return err('A public source is required for verification.')
  const reference=link&&reviewSource(ctx,r,link)
  if(input.status==='verified'&&!reference)return err('Verification needs a matching disclosure, corroborated coverage or official bank statement in the trusted feed.',422)
  const refs=input.status==='verified'?[reference]:[]
  sql.exec('UPDATE cm_reports SET status=?,checked=?,sources=? WHERE id=?',input.status,now,JSON.stringify(refs),id)
  announce(ctx,r,input.status==='verified'?'Verified by review':'Closed after review')
  if(input.status==='rejected')ctx.closed?.('report:'+id)
 }else if(action==='affected'){
  if(typeof input.on!=='boolean'||uid===r.uid||support(sql,id,uid)?.text)return err('Your own report is already counted.')
  if(now-r.at>=day)return err('This reporting window has ended.',409)
  if(input.on)sql.exec("INSERT OR IGNORE INTO cm_support VALUES(?,?,?,'','')",id,uid,now)
  else{detach(sql,ctx,r);return {id}}
  regroup(sql,ctx,r)
 }else if(action==='withdraw'){
  if(!support(sql,id,uid)?.text)return err('Only the reporter can delete this contribution.',403)
  detach(sql,ctx,r)
 }else return err('Invalid report action.')
 return {id}
}
export function reportPins(sql,now){
 return rows(sql,`SELECT r.id,r.bank,r.country,r.kind,r.status,r.at,
 (SELECT count(*) FROM cm_support s WHERE s.id=r.id) AS count
 FROM cm_reports r WHERE status<>'rejected' AND at>? ORDER BY at DESC LIMIT 100`,now-day)
}
export function listReports(sql,ctx,bank='',id=''){
 let cond=[],args=[]
 if(id){cond.push('id=?');args.push(id)}
 else if(!ctx.admin){cond.push("(at>? OR id IN (SELECT id FROM cm_support WHERE uid=? AND text<>'' AND at>?))");args.push(ctx.now-day,ctx.uid,ctx.now-7*day)}
 if(!ctx.admin){cond.push("(status<>'rejected' OR id IN (SELECT id FROM cm_support WHERE uid=? AND text<>''))");args.push(ctx.uid)}
 if(bank){cond.push('bank=?');args.push(bank)}
 const list=rows(sql,'SELECT * FROM cm_reports'+(cond.length?' WHERE '+cond.join(' AND '):'')+
  (ctx.admin?" ORDER BY status IN ('pending','multiple') DESC,at DESC LIMIT 200":' ORDER BY at DESC LIMIT 100'),...args)
 return list.map(r=>{
  const mine=r.uid===ctx.uid,own=support(sql,r.id,ctx.uid)
  const notes=ctx.admin?rows(sql,"SELECT text,link,at FROM cm_support WHERE id=? AND text<>'' ORDER BY at LIMIT 20",r.id):null
  return {id:r.id,bank:r.bank,country:r.country,kind:r.kind,at:r.at,checkedAt:r.checked,status:r.status,
   mine,contributed:!!own?.text,affected:!!own,count:count(sql,r.id),sources:JSON.parse(r.sources),
   text:own?.text||'',link:own?.link||'',...(notes?{notes}:{})}
 })
}
