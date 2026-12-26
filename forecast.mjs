import {gptModel} from './gpt-client.mjs'
import {isBank} from './bank-targets.mjs'

const DAY=86400000
const iso=t=>new Date(t).toISOString().slice(0,10)
export const forecastQuestion=q=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(q)

// Each test date uses only earlier publication days in today's snapshot.
// Compare all candidates on identical dates and keep the baseline on ties.
function estimateWindow(days){
 const week=days.slice(-7)
 const mean=rows=>rows.reduce((n,d)=>n+d.count,0)/rows.length
 const eligible=rows=>rows.filter(d=>d.active).length>=5
 if(week.length<7||!eligible(week)||mean(week)*7<3)return null
 const baseline=mean(week)
 const daily={average:baseline},weekly={average:baseline*7}
 if(days.length>=14&&eligible(days.slice(-14,-7))){
  // Exponential weights halve every three days.
  const x=days.slice(-14),weights=x.map((_,i)=>2**((i-13)/3))
  const weighted=x.reduce((sum,d,i)=>sum+d.count*weights[i],0)/weights.reduce((a,b)=>a+b)
  daily.recent=weighted
  weekly.recent=weighted*7
  weekly.fortnight=mean(x)*7
 }
 if(days.length>=28&&[7,14,21,28].every(offset=>days.at(-offset).active)){
  const same=[7,14,21,28].map(offset=>days.at(-offset))
  daily.weekday=(baseline+mean(same))/2
 }
 return {daily,weekly}
}
function selectForecast(series,horizon){
 const candidates=estimateWindow(series)[horizon]
 const isDay=horizon==='daily',step=isDay?1:7,minimum=isDay?14:4
 const tests=[]
 for(let i=series.length-step;i>=7&&tests.length<(isDay?35:8);i-=step){
  const target=series.slice(i,i+step)
  if(target.filter(d=>d.active).length<(isDay?1:5))continue
  const prior=estimateWindow(series.slice(0,i))?.[horizon]
  if(prior)tests.push({prior,actual:target.reduce((n,d)=>n+d.count,0)})
 }
 const keys=Object.keys(candidates).filter(k=>k==='average'||tests.filter(t=>k in t.prior).length>=minimum)
 const paired=tests.filter(t=>keys.every(k=>k in t.prior))
 const errors=Object.fromEntries(keys.map(k=>[k,paired.length?
 paired.reduce((n,t)=>n+Math.abs(t.prior[k]-t.actual),0)/paired.length:null]))
 let method='average'
 if(paired.length>=minimum)for(const k of keys){
  if(errors[k]<errors[method]&&errors[k]<=errors.average*.9)method=k
 }
 return {value:candidates[method],method,comparisons:paired.length,
  error:paired.length>=minimum?Number(errors[method].toFixed(2)):null,
  baselineError:paired.length>=minimum?Number(errors.average.toFixed(2)):null}
}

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
 const weeks=Array.from({length:12},(_,w)=>{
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
 const series=weeks.reverse().flatMap(w=>w.days)
 const dayModel=selectForecast(series,'daily'),weekModel=selectForecast(series,'weekly')
 const modelDays=dayModel.method==='weekday'?28:dayModel.method!=='average'||weekModel.method!=='average'?14:7
 const incidentIds=[...earliest].filter(([,t])=>t>=start-modelDays*DAY).map(([id])=>id)
 return {...observation,incidentIds,daily:Number(dayModel.value.toFixed(1)),estimate:Math.round(weekModel.value),dayModel,weekModel,omitBusiest:Math.min(...adjusted),omitQuietest:Math.max(...adjusted),
  comparisons:weekModel.comparisons,meanAbsoluteError:weekModel.error}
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
 return {model:gptModel,service_tier:'default',store:false,reasoning:{effort:'none'},max_output_tokens:2048,
  instructions:'Explain this provisional worldwide forecast of distinct bank incidents first reported in the feed. Use only the supplied aggregate figures. In 75 words or fewer, explain today’s daily rate and the independently estimated seven-day total from today through the end date. Use only the supplied daily and estimate numbers. The default is a seven-day average. Recent uses exponential weighting, weekday blends matching weekdays with the last week, and fortnight uses two weeks. Describe daily concentration and how gaps or delays can change it. The dates are UTC. Active means a feed article appeared that day. Omission scenarios rescale six days to seven and are sensitivity checks only. Do not present them as bounds. Avoid probabilities, named targets, attack predictions, threat advice, or accuracy claims. Do not infer causes.',
  input:JSON.stringify(projection)}
}
