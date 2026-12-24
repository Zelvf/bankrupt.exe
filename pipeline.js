import {assemble} from './stories.js'
import seed from './public/seed.json'
import C from './public/countries.json'
import {isBank,bankAlerts} from './bank-targets.mjs'
import {trends,warnings} from './signals.mjs'
export function snapshot(rows,withdrawn=[],verified=[],previous=null){
 let {all,news}=assemble([],seed,rows,withdrawn,C)
 // Keep the non-bank reporting stream live. A headline match alone cannot
 // create a new public bank case or change a previously published bank.
 if(previous){
  const detected=new Set(all.filter(r=>r.coverage==='Feed'&&isBank(r)).map(r=>r.id))
  const prior=new Map(previous.events.filter(isBank).map(r=>[r.id,{...r,reports:[]}]))
  const preserved=new Map()
  for(const p of previous.articles){
   const item=prior.get(p.id)
   if(!item||withdrawn.includes(p.link))continue
   item.reports.push(p)
   preserved.set(p.link,{...p,item})
  }
  all=all.filter(r=>!detected.has(r.id)&&!prior.has(r.id))
  news=news.filter(p=>!detected.has(p.id)&&!prior.has(p.id)&&!preserved.has(p.link))
  all.push(...[...prior.values()].filter(r=>r.reports.length))
  news.push(...preserved.values())
 }
 for(const event of verified){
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
 if(previous||verified.length)news.sort((a,b)=>b.date.localeCompare(a.date))
 const banks=all.filter(isBank)
 return {version:2,created:new Date().toISOString(),warnings:warnings(banks,C),trends:trends(banks),latest:bankAlerts(banks).map(r=>r.id),
 history:all.filter(r=>r.coverage==='Archive'),events:all.filter(r=>r.coverage==='Feed').map(({reports,...r})=>r),
 articles:news.map(({item,...p})=>p)}
}
