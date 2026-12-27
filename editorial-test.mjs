import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {activate} from './verification.mjs'
import {runEditorial,editorialStatus} from './editorial.mjs'
import {weeklySummary,supportedCases,dayMs} from './weekly.mjs'
import {reviewed as allReviews} from './reviewed.mjs'
// Keep the pre-release fixtures separate from the opt-in Cambodia alert.
const reviewed=allReviews.filter(r=>!r.reviewedAlert)
const now=Date.parse('2026-12-24T10:50:00Z')
const c={from:1,chat:'123456789',token:'12345678:'+'t'.repeat(36),bot:'BankruptExeDraftsBot'}
function create(rows=reviewed,t=now){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(q.includes(';'))return db.exec(q)
  const records=db.prepare(q).all(...args)
  return {toArray:()=>records}
 }}
 initX(sql);initLeads(sql);initTelegram(sql);activate(sql,t)
 sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
 sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
 const intel={created:new Date(t).toISOString(),events:rows.map(({reports,...r})=>r),
  articles:rows.flatMap(r=>r.reports.map(p=>({...p,id:r.id}))).sort((a,b)=>b.date.localeCompare(a.date))}
 return {sql,env:{TELEGRAM_DRAFTS:JSON.stringify(c),VIDEO_ASTRA:'fake',OPENAI_API_KEY:'idle'},snapshotData:()=>intel}
}
const sent=[],requests=[]
let mode='ok'
const valid={headline:'Indian Bank restores online access',paragraphs:[
 {text:'Indian Bank reported a disruption on December 23.',cases:[1]},
 {text:'The report identifies malicious bot traffic.',cases:[1]},
 {text:'How did service availability differ across channels?',cases:[1]}
]}
globalThis.fetch=async(url,opts)=>{
 const body=JSON.parse(opts.body)
 if(url==='https://api.openai.com/v1/responses'){
  assert.equal(opts.headers.Authorization,'Bearer fake')
  assert.equal(body.model,'gpt-5.4-mini')
  assert.equal(body.reasoning.effort,'none')
  assert.equal(body.service_tier,'default')
  assert.ok(body.max_output_tokens>=1536&&body.max_output_tokens<=4096)
  assert.equal(opts.redirect,'manual')
  assert.equal(body.store,false)
  assert.ok(!body.input.includes('https://'))
  assert.ok(!body.input.includes('SENSITIVE_SOCIAL_TEXT'))
  assert.equal(body.text.format.strict,true)
  requests.push(body)
  if(mode==='billing')return Response.json({},{status:403})
  if(mode==='invalid')return Response.json({ok:false},{status:503})
  const draft=structuredClone(valid)
  if(JSON.parse(body.input).records.length>1){
   draft.paragraphs[1]={text:'In Japan, Lawson Bank suspended some ATM rewards features.',cases:[2]}
  }
  if(mode==='citations')draft.paragraphs[0].cases=[22]
  if(mode==='link')draft.paragraphs[0].text='visit https://example.org'
  const result=body.text.format.name==='bank_article'?draft:{grounded:mode!=='reject',issue:''}
  return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(result)}]}]})
 }
 assert.equal(url,'https://api.telegram.org/bot'+c.token+'/sendMessage')
 assert.equal(body.allow_paid_broadcast,false)
 assert.ok(body.text.length<=4096)
 sent.push(body)
 const group=body.chat_id.startsWith('-')
 if(group&&mode==='rate')return Response.json({ok:false,parameters:{retry_after:60}},{status:429})
 if(mode==='timeout')throw Error('timeout')
 return Response.json({ok:true,result:{message_id:1,chat:{id:Number(body.chat_id),type:group?'group':'private'}}})
}
const w=weeklySummary([...reviewed,reviewed[1]],now)
assert.deepEqual([w.start,w.end,w.total,w.previous,w.countries,w.targets,w.sources],['2026-12-14','2026-12-20',6,4,2,6,10])
assert.equal(weeklySummary(reviewed.filter(r=>r.id!=='B_khyber_20261207'),now).previous,3)
assert.deepEqual(w.days,[0,0,1,4,1,0,0])
assert.equal(supportedCases([{...reviewed[0],backfill:false},{...reviewed[1],confidence:'Claim'},{...reviewed[0],reports:[reviewed[0].reports[0]]}],now).length,0)
assert.equal(supportedCases([{...reviewed[4],reports:[{link:'javascript:alert(1)',date:reviewed[4].date}]}],now).length,0)
const desk=create(reviewed.filter(r=>r.id==='B_indian_bank'))
await Promise.all([runEditorial(desk,now),runEditorial(desk,now)])
assert.equal(requests.length,2)
assert.equal(JSON.parse(requests[0].input).records[0].bank,'Indian Bank')
assert.equal(JSON.parse(requests[0].input).records.length,1)
assert.equal(editorialStatus(desk.sql).jobs[0].state,'ready')
mode='rate'
await deliverTelegram(desk,now)
assert.equal(sent.length,2)
assert.equal(sent[0].text,sent[1].text)
assert.match(sent[0].text,/Article draft/)
assert.match(sent[0].text,/\[1\] Indian Bank · 2026-12-23/)
assert.match(sent[0].text,/#incident=B_indian_bank/)
assert.equal(sent[0].reply_markup.inline_keyboard[0][0].url,reviewed[0].reports[0].link)
mode='ok'
initTelegram(desk.sql)
await Promise.all([deliverTelegram(desk,now+61000),deliverTelegram(desk,now+61000)])
await runEditorial(desk,now+120000)
await deliverTelegram(desk,now+120000)
assert.equal(sent.length,3)
assert.equal(sent[2].chat_id,'-23456789')
assert.equal(requests.length,2)
const status=editorialStatus(desk.sql)
assert.equal(status.model,'gpt-5.4-mini')
assert.equal(status.jobs[0].personal,'delivered')
assert.equal(status.jobs[0].paired,'delivered')
assert.equal(desk.sql.exec('SELECT * FROM x_drafts').toArray().length,0)
assert.ok(!JSON.stringify(status).includes('Indian Bank'))
const monday=Date.parse('2026-12-21T08:01:00Z')
const week=create(reviewed,monday)
delete week.env.VIDEO_ASTRA
await runEditorial(week,monday)
await runEditorial(week,monday+1000)
await deliverTelegram(week,monday+2000)
assert.equal(sent.length,5)
assert.match(sent.at(-1).text,/6 qualifying incidents across 2 countries/)
assert.match(sent.at(-1).text,/Data breach 4/)
assert.equal(editorialStatus(week.sql).jobs.length,1)
assert.equal(requests.length,2)
const cluster=reviewed.slice(0,3).map((r,i)=>({...r,c:['IN'],cat:'Disruption',backfill:false,verified:true,
 reports:r.reports.map(p=>({...p,date:new Date(now-(i+1)*3600000).toISOString()}))}))
const alerts=create(cluster)
delete alerts.env.VIDEO_ASTRA
await runEditorial(alerts,now)
await runEditorial(alerts,now+60000)
await deliverTelegram(alerts,now+60000)
assert.equal(sent.length,7)
assert.match(sent.at(-1).text,/3 banking incidents first reported/)
assert.equal(editorialStatus(alerts.sql).jobs.length,1)
const historical=create(cluster.map(r=>({...r,backfill:true})))
delete historical.env.VIDEO_ASTRA
await runEditorial(historical,now)
assert.deepEqual(editorialStatus(historical.sql).jobs,[])
const sparse=create([reviewed[0]])
await runEditorial(sparse,now)
sparse.snapshotData().created=new Date(now+dayMs).toISOString()
await runEditorial(sparse,now+dayMs)
assert.equal(editorialStatus(sparse.sql).jobs.length,1)
assert.equal(requests.length,4)
const social=create([{...reviewed[0],confidence:'Bank disclosure',reports:[{title:'SENSITIVE_SOCIAL_TEXT',source:'X',link:'https://x.com/i/status/111',date:reviewed[0].reports[0].date}]}])
await runEditorial(social,now)
assert.equal(JSON.parse(requests.at(-1).input).records[0].reports.length,0)
mode='timeout'
await deliverTelegram(social,now)
await deliverTelegram(social,now+90000)
assert.equal(sent.length,9)
assert.equal(editorialStatus(social.sql).jobs[0].personal,'check manually')
for(mode of ['invalid','citations','reject','link','billing']){
 const failed=create()
 await runEditorial(failed,now)
 await runEditorial(failed,now+16*60000)
 await runEditorial(failed,now+32*60000)
 await deliverTelegram(failed,now+33*60000)
 const state=editorialStatus(failed.sql).jobs[0]
 assert.match(state.state,/^held/)
 assert.equal(state.attempts,mode==='billing'?1:2)
 assert.equal(sent.length,9)
}
mode='ok'
const interrupted=create()
interrupted.sql.exec(`INSERT INTO editorial_jobs(id,kind,created,subject,state,resume)
 VALUES('article:2026-12-24','article',?,'[]','writing',?)`,now,now+60000)
await runEditorial(interrupted,now)
assert.equal(editorialStatus(interrupted.sql).jobs[0].state,'writing')
await runEditorial(interrupted,now+61000)
assert.equal(editorialStatus(interrupted.sql).jobs[0].state,'ready')
assert.equal(editorialStatus(interrupted.sql).jobs[0].attempts,2)
console.log('Private editorial scheduling, evidence gates, Monday totals, concentration alerts, retries and two Telegram destinations passed with simulated providers.')

const releaseTime=Date.parse('2026-12-24T11:30:00Z')
const release=create(reviewed,releaseTime)
const beforeRelease=requests.length
mode='ok'
await runEditorial(release,releaseTime)
assert.equal(requests.length,beforeRelease)
console.log('Older stories and manual preview excluded from automatic articles.')
const at=Date.parse('2026-12-24T21:15:00Z')
const kh=create(allReviews,at)
const startCount=sent.length
await deliverTelegram(kh,at)
await deliverTelegram(kh,at+65000)
assert.equal(sent.length,startCount+2)
assert.ok(sent.slice(-2).every(s=>s.text.includes('Cambodia')&&s.text.includes('Verified')))
assert.equal(new Set(sent.slice(-2).map(s=>s.chat_id)).size,2)
