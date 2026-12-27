import {assemble} from './stories.js'
import {reviewArkea} from './arkea-review.mjs'
import seed from './public/seed.json'
import C from './public/countries.json'
import {isTracked,bankAlerts} from './bank-targets.mjs'
import {trends,warnings} from './signals.mjs'
import {reviewed,reviewVersion,followups,archiveReviews,estimateCorrections} from './reviewed.mjs'
import {eventKey} from './news-editor.mjs'
import {canonical} from './incident.mjs'
export {reviewVersion}

// Compare the review against already published and concurrently verified
// incidents. Separate incidents within the reviewed batch have distinct IDs.
const reviewedIds=new Set(reviewed.map(r=>r.id))
const identities=r=>[r.org,...(r.aliases||[])].map(name=>eventKey(name,name)).filter(Boolean)
function additions(all,verified){
 const banks=[...all.filter(isTracked),...verified]
 const ids=new Set(banks.map(r=>r.id))
 const links=new Set(banks.flatMap(r=>r.reports.map(p=>canonical(p.link))))
 const other=banks.filter(r=>!reviewedIds.has(r.id))
 return reviewed.filter(event=>{
  if(ids.has(event.id)||event.reports.some(p=>links.has(canonical(p.link))))return false
  const keys=new Set(identities(event))
  return !other.some(r=>r.c.includes(event.c[0])&&identities(r).some(k=>keys.has(k))&&
   Math.abs(Date.parse(event.date)-Date.parse(r.date))<14*86400000)
 })
}
export function snapshot(rows,withdrawn=[],verified=[],previous=null){
 let {all,news}=assemble([],seed,rows,withdrawn,C)
 // Keep the non-bank reporting stream live. A headline match alone cannot
 // create a new public bank case or change a previously published bank.
 if(previous){
  const detected=new Set(all.filter(r=>r.coverage==='Feed'&&isTracked(r)).map(r=>r.id))
  const prior=new Map(previous.events.filter(isTracked).map(r=>[r.id,{...r,reports:[]}]))
  const preserved=new Map()
  for(const p of previous.articles){
   const item=prior.get(p.id)
   if(!item||withdrawn.includes(p.link))continue
   item.reports.push({...p})
   preserved.set(p.link,{...p,item})
  }
  all=all.filter(r=>!detected.has(r.id)&&!prior.has(r.id))
  news=news.filter(p=>!detected.has(p.id)&&!prior.has(p.id)&&!preserved.has(p.link))
  all.push(...[...prior.values()].filter(r=>r.reports.length))
  news.push(...preserved.values())
 }
 const links=new Set([...news,...verified.flatMap(r=>r.reports)].map(p=>canonical(p.link)))
 const updates=followups.flatMap(update=>{
  if(!all.some(r=>r.id===update.id))return []
  const reports=update.reports.filter(p=>!withdrawn.includes(p.link)&&!links.has(canonical(p.link)))
  return reports.length?[{...update,reports}]:[]
 })
 for(const event of [...additions(all,verified),...verified,...updates]){
  const existing=all.find(r=>r.id===event.id)
  const reports=existing?.reports||[]
  const extra=event.reports.filter(p=>!withdrawn.includes(p.link)&&!reports.some(r=>r.link===p.link))
  if(!extra.length&&!existing)continue
  const row=existing||{}
  Object.assign(row,event,{date:existing?.date||event.date,reports:[...reports,...extra].sort((a,b)=>b.date.localeCompare(a.date))})
  if(!existing)all.push(row)
  for(const report of extra){
   const prior=news.find(p=>p.link===report.link)
   if(prior)Object.assign(prior,{item:row,id:row.id})
   else news.push({...report,id:row.id,item:row})
  }
 }
 // Preserved cases are deliberately stable. Change only reviewed amounts
 // that match the superseded value and have the original source attached.
 for(const [id,[currency,old]] of estimateCorrections){
  const row=all.find(r=>r.id===id),edit=reviewed.find(r=>r.id===id)
  if(!row||!edit||!row.websiteOnly||row.org!==edit.org||row.amount?.stolen||
    row.money?.[0]!==currency||row.money[1]!==old||!edit.money||
    !edit.reports.some(p=>row.reports.some(q=>q.link===p.link)))continue
  const reports=edit.reports.filter(p=>!withdrawn.includes(p.link))
  for(const p of reports){
   const found=row.reports.find(q=>q.link===p.link)
   const article=news.find(q=>canonical(q.link)===canonical(p.link))
   if(article&&article.id!==id)continue
   if(found)Object.assign(found,p)
   else row.reports.push({...p})
   if(article)Object.assign(article,p)
   else news.push({...p,id,item:row})
  }
  row.reports.sort((a,b)=>b.date.localeCompare(a.date))
  Object.assign(row,{money:edit.money,loss:edit.loss,impact:edit.impact,evidence:edit.evidence,
   publishers:new Set(row.reports.map(p=>p.source)).size})
 }
 // Retroactive reviews can attach sources but cannot create a second event.
 const assigned=new Set(news.map(p=>canonical(p.link)))
 for(const review of archiveReviews){
  const row=all.find(r=>r.id===review.id)
  if(!row||review.org&&row.org!==review.org)continue
  for(const p of review.reports){
   if(withdrawn.includes(p.link)||assigned.has(canonical(p.link)))continue
   assigned.add(canonical(p.link))
   row.reports.push(p)
   news.push({...p,id:row.id,item:row})
  }
  row.reports.sort((a,b)=>b.date.localeCompare(a.date))
  row.publishers=new Set(row.reports.map(p=>p.source)).size
  if(review.sector&&review.reports.some(p=>row.reports.some(q=>q.link===p.link))){
   const first=row.reports.at(-1)
   Object.assign(row,{sector:review.sector,aliases:review.aliases||[],impact:review.impact,
    date:first.date.slice(0,10),title:first.title,verified:true,confidence:'Disclosed',
    evidence:review.evidence,websiteOnly:true})
  }else if(!review.sector&&['Reported','Corroborated'].includes(row.confidence))
   Object.assign(row,{verified:true,confidence:'Verified',evidence:review.evidence,websiteOnly:true})
 }
 reviewArkea(all,news,withdrawn)
 news.sort((a,b)=>b.date.localeCompare(a.date))
 const banks=all.filter(isTracked)
 return {version:2,reviewVersion,created:new Date().toISOString(),warnings:warnings(banks,C),trends:trends(banks),latest:bankAlerts(banks).map(r=>r.id),
 history:all.filter(r=>r.coverage==='Archive'),events:all.filter(r=>r.coverage==='Feed').map(({reports,...r})=>r),
 articles:news.map(({item,...p})=>p)}
}
