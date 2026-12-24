import {isBank} from './bank-targets.mjs'
import {first,byDate} from './research.mjs'

export const dayMs=86400000
export const utc=t=>new Date(t).toISOString().slice(0,10)
export function safeSource(link){
 try{
  const u=new URL(link)
  if(u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=1024)return u.href
 }catch{}
 return ''
}
// A row in the public feed may be an older single-source report. Only
// promote reviewed disclosures, corroborated reviews and verified cases.
export function supportedCases(rows,now){
 const unique=new Map()
 for(const r of rows){
  if(r.coverage!=='Feed'||!isBank(r)||unique.has(r.id)||
     !(r.verified===true||r.backfill===true)||!Array.isArray(r.reports)||
     !(Date.parse(first(r))<=now))continue
  const sources=new Set(r.reports.filter(p=>Date.parse(p.date)<=now&&safeSource(p.link)).map(p=>p.source))
  if((['Disclosed','Bank disclosure'].includes(r.confidence)&&sources.size)||
     (r.confidence==='Corroborated'&&sources.size>=2))unique.set(r.id,r)
 }
 return [...unique.values()].sort(byDate)
}
function rank(values){
 const counts=new Map()
 for(const key of values)counts.set(key,(counts.get(key)||0)+1)
 return [...counts].sort(([a,n],[b,m])=>m-n||a.localeCompare(b))
}
// Calendar weeks in UTC. Follow-up reports are attached to the original case.
export function weeklySummary(rows,now=Date.now()){
 const until=Date.parse(utc(now))-((new Date(now).getUTCDay()+6)%7)*dayMs
 const from=until-7*dayMs
 const cases=supportedCases(rows,now).filter(r=>Date.parse(first(r))<until)
 const current=cases.filter(r=>Date.parse(first(r))>=from)
 const previous=cases.filter(r=>Date.parse(first(r))<from&&Date.parse(first(r))>=from-7*dayMs)
 const places=rank(current.flatMap(r=>[...new Set(r.c)]))
 const days=Array(7).fill(0)
 for(const r of current)days[Math.floor((Date.parse(first(r))-from)/dayMs)]++
 return {
  start:utc(from),end:utc(until-1),total:current.length,previous:previous.length,
  countries:places.length,targets:new Set(current.map(r=>r.org)).size,
  categories:rank(current.map(r=>r.cat)),places,ids:current.map(r=>r.id),days,
  sources:new Set(current.flatMap(r=>r.reports.filter(p=>safeSource(p.link)&&Date.parse(p.date)<until).map(p=>p.source))).size
 }
}
