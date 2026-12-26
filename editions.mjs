import {dayBrief,reportPrompt,isoDay} from './desk-data.mjs'
import {feedRows} from './services.mjs'

export async function summarize(key,records,edition=false){
 if(!key||!records.length)return ''
 try{
  const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
    body:JSON.stringify(reportPrompt(records,edition)),signal:AbortSignal.timeout(edition?45000:30000)})
  if(!response.ok)return ''
  const d=await response.json()
  if(d.status!=='completed')return ''
  const answer=d.output?.flatMap(o=>o.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('\n').trim()||''
  const citations=[...answer.matchAll(/\[(\d+)\]/g)]
  if(!citations.length||citations.some(m=>+m[1]<1||+m[1]>Math.min(8,records.length)))return ''
  return answer
 }catch{return ''}
}

export async function publishEdition(desk,t=Date.now()){
 const date=isoDay(t-86400000)
 if(desk.edition?.date===date)return
 const intel=desk.snapshotData()
 if(!intel?.created||Date.parse(intel.created)<Date.parse(isoDay(t))-3600000)return
 const old=desk.sql.exec('SELECT body FROM morning WHERE day=?',date).toArray()[0]
 if(old){desk.edition=JSON.parse(old.body);return}
 const edition=dayBrief(feedRows(intel),t)
 // Claim this date synchronously before the network call to prevent a second charge.
 desk.sql.exec('INSERT INTO morning(day,body) VALUES (?,?)',date,JSON.stringify(edition))
 desk.edition=edition
 if(desk.env.BRIEFING_AI==='on'){
  const summary=await summarize(desk.env.VIDEO_ASTRA,edition.list,true)
  if(summary){
   edition.summary=summary;edition.method="OpenAI"
   desk.sql.exec('UPDATE morning SET body=? WHERE day=?',JSON.stringify(edition),date)
  }
 }
}
