import assert from 'node:assert/strict'
import {project,forecastQuestion,explanationRequest} from './forecast.mjs'
const midnight=Date.UTC(2026,11,24)
const date=n=>new Date(midnight+n*86400000).toISOString()
const intel={created:date(0),events:[],articles:[]}
function add(n,id,org='Belize Bank'){
 intel.events.push({id,org,coverage:'Feed'})
 intel.articles.push({id,date:date(n)})
}
const counts=[0,2,1,0,2,3,1]
for(const [index,count] of counts.entries()){
 const d=index-7
 intel.articles.push({date:date(d)})
 for(let i=0;i<count;i++)add(d,'B_'+index+'_'+i)
}
add(0,'B_partial')
add(3,'B_future')
add(-4,'A1','Food Bank')
add(-9,'B_old')
intel.articles.unshift({date:date(-1),id:'B_old'},{date:date(-1),id:'B_1_0'})
intel.articles.reverse()
const p=project(intel,midnight)
assert.equal(p.estimate,9)
assert.deepEqual(p.days.map(d=>d.count),counts)
assert.equal(p.from,'2026-12-24')
assert.equal(p.through,'2026-12-30')
assert.equal(p.omitBusiest,7)
assert.equal(p.omitQuietest,11)
assert.equal(p.meanAbsoluteError,null)
assert.ok(project(null,midnight).reason)
assert.ok(project({...intel,created:date(-1)},midnight).reason)
assert.ok(project({...intel,events:[]},midnight).reason)
assert.ok(project({...intel,articles:intel.articles.filter(p=>p.date>=date(-4))},midnight).reason)
assert.ok(project({...intel,articles:intel.articles.map(p=>({...p,seeded:true}))},midnight).reason)
assert.equal(project({...intel,created:date(1)},midnight+86400000).estimate,10)
for(let i=8;i<=35;i++)add(-i,'B_prev'+i)
const audit=project(intel,midnight)
assert.equal(audit.comparisons,4)
assert.equal(audit.meanAbsoluteError,0.5)
assert.ok(forecastQuestion('7-day forecast'))
assert.ok(forecastQuestion('How many next week?'))
assert.ok(forecastQuestion('Can you make predictions?'))
assert.equal(forecastQuestion('What happened last week?'),false)
assert.ok(!explanationRequest(p).input.includes('Belize'))
console.log('Forecast grouping, gaps, boundaries, sensitivity and retrospective error checks passed')

import {DatabaseSync} from 'node:sqlite'
import {dailyForecast} from './forecast.mjs'
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE daily_outlook(day TEXT PRIMARY KEY,body TEXT)')
const sql={exec(text,...params){
 const result=db.prepare(text).all(...params)
 return {toArray:()=>result}
}}
const initial=dailyForecast(sql,intel,midnight)
assert.equal(initial.daily,1.3)
assert.equal(initial.history.length,0)
assert.equal(initial.incidentIds.length,9)
assert.ok(!explanationRequest(initial).input.includes('incidentIds'))
add(-1,'B_late')
const frozen=dailyForecast(sql,intel,midnight+3600000)
assert.deepEqual(frozen,initial)
const following=dailyForecast(sql,{...intel,created:date(1)},midnight+86400000)
assert.equal(following.daily,1.6)
assert.deepEqual(following.history,[{date:'2026-12-24',estimate:1.3,observed:1}])
assert.equal(db.prepare('SELECT count(*) n FROM daily_outlook').get().n,2)
const stale=dailyForecast(sql,intel,midnight+2*86400000)
assert.ok(stale.reason)
assert.equal(stale.history[0].observed,null)
assert.equal(db.prepare('SELECT count(*) n FROM daily_outlook').get().n,2)
db.close()
console.log('Daily SQLite persistence, midnight rollover, late reports and missing coverage passed')

// Synthetic patterns verify selection logic. They are not accuracy estimates for the live feed.
function synthetic(level,days=84){
 const sample={created:date(0),articles:[],events:[]}
 for(let n=1;n<=days;n++){
  for(let i=0;i<level(n);i++){
   const id='B_series_'+n+'_'+i
   sample.events.push({id,org:'Belize Bank',coverage:'Feed'})
   sample.articles.push({id,date:date(-n)})
  }
 }
 return project(sample,midnight)
}
assert.equal(synthetic(()=>1).dayModel.method,'average')
assert.equal(synthetic(()=>1).weekModel.method,'average')
const weeklyPattern=synthetic(n=>n%7===0?8:1)
assert.equal(weeklyPattern.dayModel.method,'weekday')
assert.equal(weeklyPattern.daily,5)
assert.equal(weeklyPattern.weekModel.method,'average')
const alternating=synthetic(n=>Math.floor((84-n)/7)%2?2:6)
assert.equal(alternating.weekModel.method,'fortnight')
assert.equal(alternating.dayModel.method,'recent')
for(const model of [weeklyPattern.dayModel,alternating.dayModel,alternating.weekModel]){
 assert.ok(model.error<=model.baselineError*.9)
}
assert.equal(synthetic(n=>n%7===0?8:1,18).dayModel.method,'average')
assert.equal(synthetic(n=>n%2?2:6,34).weekModel.method,'average')
console.log('Forecast model selection passed for sparse, level, weekday and alternating conditions')
