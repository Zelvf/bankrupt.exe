import {isBank} from './bank-targets.mjs'

const DAY=86400000
const iso=t=>new Date(t).toISOString().slice(0,10)
export const forecastQuestion=q=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(q)

// The forecast period starts at midnight UTC. Never train on partial days.
export function project(intel,now=Date.now()){
 const start=Date.parse(iso(now)),stamp=Date.parse(intel?.created)
 const period={from:iso(start),through:iso(start+6*DAY)}
 if(!Number.isFinite(stamp)||stamp<start-3*3600000||stamp>now+60000)
  return {...period,reason:'Waiting for a current feed snapshot.'}
 const ids=new Set(intel.events.filter(isBank).map(r=>r.id))
 const earliest=new Map(),active=new Set()
 for(const p of intel.articles){
  const t=Date.parse(p.date)
  if(!Number.isFinite(t)||t>=start)continue
  if(!p.seeded)active.add(iso(t))
  if(ids.has(p.id)&&(!earliest.has(p.id)||t<earliest.get(p.id)))earliest.set(p.id,t)
 }
 const counts=new Map()
 for(const t of earliest.values())counts.set(iso(t),(counts.get(iso(t))||0)+1)
 const weeks=Array.from({length:9},(_,w)=>{
  const days=Array.from({length:7},(_,i)=>{
   const date=iso(start-(7*w+7-i)*DAY)
   return {date,count:counts.get(date)||0,active:active.has(date)}
  })
  const total=days.reduce((sum,d)=>sum+d.count,0)
  const coverage=days.filter(d=>d.active).length
  return {days,total,coverage}
 })
 const {days,total,coverage}=weeks[0]
 const observation={...period,days,coverage,total}
 if(coverage<5||total<3)return {...observation,reason:'Too little recent coverage. A projection needs feed articles on at least five days and three distinct banking incidents in the past week.'}
 // Recompute the weekly pace after dropping one observation. These are
 // sensitivity checks, not probabilities or statistical prediction bounds.
 const adjusted=days.map(d=>Math.round((total-d.count)*7/6))
 const errors=[]
 for(let i=1;i<weeks.length;i++){
  const training=weeks[i],target=weeks[i-1]
  if(training.coverage>=5&&training.total>=3&&target.coverage>=5)
   errors.push(Math.abs(training.total-target.total))
 }
 const incidentIds=[...earliest].filter(([,t])=>t>=start-7*DAY).map(([id])=>id)
 return {...observation,incidentIds,daily:Number((total/7).toFixed(1)),estimate:total,omitBusiest:Math.min(...adjusted),omitQuietest:Math.max(...adjusted),
  comparisons:errors.length,meanAbsoluteError:errors.length>=4?Number((errors.reduce((a,b)=>a+b,0)/errors.length).toFixed(1)):null}
}

// Keep the first estimate of the UTC day immutable across delayed reports and restarts.
// Prior-day observations may be revised, so show them from the latest snapshot.
export function dailyForecast(sql,intel,now=Date.now()){
 const current=project(intel,now)
 const rows=sql.exec('SELECT day, body FROM daily_outlook WHERE day >= ? AND day <= ? ORDER BY day DESC',iso(now-7*DAY),current.from).toArray()
 const stored=rows[0]?.day===current.from
 const daily=stored?JSON.parse(rows[0].body):{...current,issued:new Date(now).toISOString()}
 if(!stored&&!daily.reason)sql.exec('INSERT OR IGNORE INTO daily_outlook(day,body) VALUES (?,?)',daily.from,JSON.stringify(daily))
 const history=rows.filter(r=>r.day<current.from).map(r=>{
  const observed=current.days?.find(d=>d.date===r.day)
  return {date:r.day,estimate:JSON.parse(r.body).daily,observed:observed?.active?observed.count:null}
 })
 return {...daily,history}
}

export function explanationRequest({incidentIds,history,...projection}){
 return {model:'gpt-5.4-mini',store:false,reasoning:{effort:'none'},max_output_tokens:240,
  instructions:'Explain this provisional worldwide forecast of distinct bank incidents first reported in the feed. Use only the supplied aggregate figures. In 75 words or fewer, explain today’s daily rate (seven-day mean) and the seven-day total estimate from today through the end date. Describe daily concentration and how gaps or delays can change it. The dates are UTC. Active means a feed article appeared that day. Omission scenarios rescale six days to seven and are sensitivity checks only. Do not present them as bounds. Avoid probabilities, named targets, attack predictions, threat advice, or accuracy claims. Do not infer causes.',
  input:JSON.stringify(projection)}
}
