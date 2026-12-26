import {priorCase} from './coverage.mjs'
import {eventKey} from './news-editor.mjs'
import {canonical} from './incident.mjs'
import {attack,signature,copied,domainKey,attribution} from './report-evidence.mjs'
import countries from './public/countries.json' with {type:'json'}

const day=86400000
const categories=new Set(['Intrusion','Data breach','Ransomware','Disruption'])
const status=id=>typeof id==='string'&&/^[1-9]\d{17,19}$/.test(id)
const time=id=>Number(BigInt(id)>>22n)+1288834974657
const idFor=name=>eventKey(name,name)
export function initSources(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS v_sources(ref TEXT PRIMARY KEY, stamp INTEGER, body TEXT)')
}
// The binding is private. Resolve institution and country here and construct
// the original link from the status ID. Never accept public copy from a lead.
export function receiveSources(sql,batch,directory,now=Date.now()){
 if(!Array.isArray(batch)||batch.length>25)return false
 for(const {post,root,report:r} of batch){
  if(!status(post)||!status(root)||BigInt(post)<BigInt(root)||time(root)<=now-day||time(post)>now+30000)continue
  const ref='x:'+root
  if(!r){sql.exec('DELETE FROM v_sources WHERE ref=?',ref);continue}
  const found=directory.find(([org])=>org===r.bank)
  if(!found||!categories.has(r.cat)||!/^[1-9]\d{0,19}$/.test(r.author)||
    !Array.isArray(r.signature)||!r.signature.length||r.signature.length>100||!r.signature.every(Number.isSafeInteger)||
    r.origin&&!/^[a-z0-9.:\-_]{1,255}$/i.test(r.origin))continue
  const [org,country]=found
  const article={title:org+' · '+r.cat,source:'X',link:'https://x.com/i/status/'+post,date:new Date(time(root)).toISOString()}
  const source={org,country,cat:r.cat,publisher:'x:'+r.author,stage:'incident',article,
   origin:r.origin,signature:r.signature,amount:r.amount,scope:r.scope}
  sql.exec('INSERT OR REPLACE INTO v_sources VALUES(?,?,?)',ref,time(root),JSON.stringify(source))
 }
 return true
}
// Only the named-bank, explicit attack subset of editorially screened items.
// Generic alerts, service issues and raw feed headlines never enter this pool.
export function saveArticle(sql,item,brief,publisher){
 if(!publisher||!brief||!categories.has(brief.cat)||attack(item.title+' '+(item.summary||''))!==brief.cat)return
 const {title,link,date,source}=item
 const row={...brief,stage:'incident',publisher,article:{title,link,date,source},
  signature:signature(title),origin:attribution(title+' '+(item.summary||''))}
 sql.exec('INSERT OR IGNORE INTO v_sources VALUES(?,?,?)',canonical(link),Date.parse(date),JSON.stringify(row))
}
const sameEvent=(s,t)=>['attackDate','amount','scope'].every(k=>!s[k]||!t[k]||s[k]===t[k])
const sources=s=>[s.publisher.startsWith('x:')?s.publisher:domainKey(s.publisher),s.origin].filter(Boolean)
function independent(group,s){
 return !group.some(t=>sources(s).some(k=>sources(t).includes(k))||canonical(t.article.link)===canonical(s.article.link)||
  copied(t.signature,s.signature))
}
export function corroborate(sql,index,now,minimum){
 sql.exec('DELETE FROM v_sources WHERE stamp<=?',now-day)
 if(!Number.isSafeInteger(minimum)||minimum<2)return false
 const groups=new Map()
 const add=s=>{
  if(!s.org||!Object.hasOwn(countries,s.country)||s.aggregate||s.stage!=='incident'||!categories.has(s.cat)||!s.publisher||s.article.dateOnly)return
  const key=[idFor(s.org),s.country,s.cat].join('|')
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(s)
 }
 for(const {body} of sql.exec('SELECT body FROM v_signals WHERE matched IS NULL AND stamp>? AND stamp<=? ORDER BY stamp',now-day,now).toArray()){
  const s=JSON.parse(body)
  if(s.screened&&!s.sector)add({...s,signature:signature(s.article.title)})
 }
 for(const {body} of sql.exec('SELECT body FROM v_sources WHERE stamp<=? ORDER BY stamp,ref',now).toArray())add(JSON.parse(body))
 let changed=false
 for(const pool of groups.values()){
  const group=[]
  for(const s of pool)if(independent(group,s))group.push(s)
  if(group.length<minimum||pool.some(s=>pool.some(t=>!sameEvent(s,t))))continue
  const first=group[0],identity=idFor(first.org)
  const recent=sql.exec('SELECT id,body FROM v_cases WHERE identity=? AND created>? ORDER BY created DESC',identity,now-14*day).toArray()
   .find(row=>JSON.parse(row.body)[0].country===first.country)
  const existing=recent&&JSON.parse(recent.body)
  if(existing){
   if(!existing[0].matchedReports||existing[0].cat!==first.cat)continue
  }else if(group.some(s=>priorCase(index,s)))continue
  const id=recent?.id||'V'+crypto.randomUUID().replaceAll('-','')
  const records=existing||[]
  const before=records.length
  for(const s of group){
   if(records.length>=32||records.some(t=>t.article.link===s.article.link||s.publisher===t.publisher||!sameEvent(s,t)))continue
   const {org,country,cat,stage,publisher,article,attackDate}=s
   records.push({org,country,cat,stage,publisher,article,attackDate,matchedReports:true})
   sql.exec('UPDATE v_signals SET matched=? WHERE link=? AND matched IS NULL',id,article.link)
  }
  if(records.length===before)continue
  if(existing)sql.exec('UPDATE v_cases SET body=? WHERE id=?',JSON.stringify(records),id)
  else sql.exec('INSERT INTO v_cases VALUES(?,?,?,?,NULL)',id,identity,now,JSON.stringify(records))
  changed=true
 }
 return changed
}
