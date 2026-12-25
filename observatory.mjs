import {actor,first,byDate,caseAmounts,ledger} from './research.mjs'
const day=86400000
const inRange=(rows,days,now)=>rows.filter(r=>{
 const t=Date.parse(first(r))
 return t<=now&&(!days||t>now-days*day)
})
function rank(rows,keys){
 const groups=new Map()
 for(const row of rows)for(const k of new Set(keys(row))){
  if(!k)continue
  if(!groups.has(k))groups.set(k,[])
  groups.get(k).push(row)
 }
 return [...groups].map(([name,items])=>({name,items,n:items.length}))
  .sort((a,b)=>b.n-a.n||byDate(a.items[0],b.items[0])||a.name.localeCompare(b.name))
}
export function countryOutlook(rows,now=Date.now()){
 // A local rate forecast for public reporting, with one week of prior weight.
 const countries=rank(inRange(rows,35,now),r=>r.c)
 return countries.map(({name,items,n})=>{
  const week=inRange(items,7,now).length,base=(n-week)/4
  const expected=(week+base)/2
  const level=week===0?1:week>=4&&week>=2*base?4:week>=2&&week>=1.5*base?3:2
  const confidence=n>=14&&base>=1?'Higher':n>=6&&base>0?'Moderate':'Low'
  return {name,items,week,base,expected,level,confidence,label:['','Quiet','Observed','Elevated','High'][level]}
 }).sort((a,b)=>b.level-a.level||b.expected-a.expected||a.name.localeCompare(b.name))
}
export function disruption(r){
 const notes=[...(r.reports||[]).map(p=>p.title),r.impact,r.title].filter(Boolean)
 const restricted=/\b(?:outage|disrupt\w*|unavailable|offline|interruption|suspend\w*|paused|halted|restrictions?|transfer limits?|limit on|limit of)\b/i
 const restored=/\b(?:restor(?:ed|es|ation)|resum(?:ed|es|ption)|reopened|back online|fully operational)\b/i
 const relevant=notes.some(t=>restricted.test(t)&&/access|banking|transfers?|payments?|online|service|mobile|withdrawal|ATM|app\b/i.test(t))
 if(r.cat!=='Disruption'&&!relevant)return
 // A later explanation can describe an old outage after recovery.
 for(const note of notes){
  if(/\b(?:again offline|offline again|suspended again|new outage|remains? (?:unavailable|offline|suspended))\b/i.test(note))break
  if(restored.test(note)&&!/\b(?:not|yet|partially|being|will|expected|partial|plans?|denies|aims?)\b.{0,40}\b(?:restor|resum|back online)|\bto (?:restore|resume)/i.test(note))return 'Restoration reported'
 }
 if(notes.some(t=>/transfer limits?|restrictions?|temporarily paused|limit of/i.test(t)))return 'Restrictions reported'
 return 'Disruption reported'
}
export function impactSummary(rows){
 const money=ledger(rows),outstanding={}
 let customers=0,records=0,bookings=0
 for(const r of rows){
  const {stolen,reported,returned}=caseAmounts(r)
  const amount=stolen||reported
  if(amount&&returned&&amount[0]===returned[0]&&amount[1]>=returned[1]){
   const code=amount[0]
   outstanding[code]=(outstanding[code]||0)+amount[1]-returned[1]
  }
  const count=r.customers??(/^([\d,]+) customers reported$/i.test(r.records||'')?Number(r.records.split(' ')[0].replaceAll(',','')):0)
  if(Number.isSafeInteger(count)&&count>0)customers+=count
  if(Number.isSafeInteger(r.recordCount)&&r.recordCount>0)records+=r.recordCount
  if(/^[\d,]+ appointment bookings$/i.test(r.records||''))bookings+=Number(r.records.split(' ')[0].replaceAll(',',''))
 }
 return {money,outstanding,customers,records,bookings}
}
export function overview(input,days=30,now=Date.now()){
 const all=[...new Map(input.map(x=>[x.id,x])).values()].sort(byDate)
 const rows=days?inRange(all,days,now):all
 const span=days||30
 const prior=inRange(all,span,now-span*day)
 const recent=inRange(all,span,now)
 const bins=Array.from({length:span===1?24:span},()=>[])
 for(const r of recent)bins[bins.length-1-Math.floor((now-Date.parse(first(r)))/(span*day)*bins.length)].push(r)
 const service=inRange(all,30,now).filter(disruption)
 const ai=rows.filter(r=>r.ai)
 const banks=rank(rows,r=>r.aggregate||!r.org||/^(?:not available|unnamed|unknown|banks? (?:in|across) |several |multiple )|\bbanks\b| and other /i.test(r.org)?[]:[r.org])
 const actors=rank(all,r=>[actor(r)])
 const countries=rank(rows,r=>r.c)
 return {rows,all,span,recent,prior,bins,service,ai,banks,actors,countries,outlook:countryOutlook(all,now),
  impacts:impactSummary(all),financial:all.filter(r=>Object.keys(caseAmounts(r)).length),
  exposed:all.filter(r=>r.customers||r.recordCount||r.records)}
}
