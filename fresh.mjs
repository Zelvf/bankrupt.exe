import {financialFollowup} from './financial-followup.mjs'
// The age of the original report governs eligibility. A new matching
// headline, import, retry or second publisher never refreshes that age.
export const DAY=86400000,HOUR=3600000
export const recent=(value,now)=>{const t=Date.parse(value);return t<=now&&t>now-DAY}
export function currentReports(reports,now){
 return !!reports?.length&&reports.every(p=>recent(p.date,now)&&(!p.attackDate||recent(p.attackDate+'T00:00:00Z',now)))
}
export function currentCase(r,now){
 if(r.websiteOnly&&r.backfill)return false
 return currentReports(r.reports,now)&&(!r.attackDate||recent(r.attackDate+'T00:00:00Z',now))
}
export const deadline=rows=>Math.min(...rows.flatMap(r=>[...r.reports.map(p=>Date.parse(p.date)),...(r.attackDate?[Date.parse(r.attackDate)]:[])]))+DAY

const months=['january','february','march','april','may','june','july','august','september','october','november','december']
const monthPattern=new RegExp('\\b(?:'+months.join('|')+')\\b','gi')
const dated=/\b(?:last (?:week|month|year)|(?:days?|weeks?|months?|years?) ago|earlier this (?:month|year)|historical|archive|anniversary|retrospective|previously|(?:19|20)\d{2})\b/gi
function oldReferences(text,at){
 const now=new Date(at)
 const old=[...text.matchAll(dated)].filter(m=>!Number.isFinite(Number(m[0]))||Number(m[0])<now.getUTCFullYear())
 for(const m of text.matchAll(monthPattern)){
  const name=m[0].toLowerCase()
  if(name==='may'&&!/\b(?:in|during|on|last|since|from|of|back in)\s+$/i.test(text.slice(0,m.index))&&!/^ \d/.test(text.slice(m.index+3)))continue
  if(months.indexOf(name)!==now.getUTCMonth())old.push(m)
 }
 return old
}
// A fresh post can repeat an old disclosure. Permit a distinct new action
// about an older attack only when the old date describes the earlier event.
export function resurfaced(text,at){
 text=text.replace(/https?:\/\/\S+/g,'')
 const old=oldReferences(text,at)
 if(old.length){
  const separate=old.every(({index})=>{
   const before=text.slice(0,index)
   return (financialFollowup(before)||/\b(?:restored|resumed|denied|disclosed|announced)\b/i.test(before))&&
    /\b(?:over|following|after|linked to|related to|from|in (?:the|a|an)|in connection with|that (?:began|occurred|happened))\b[^.!?]{0,75}$/i.test(before)
  })
  if(!separate)return true
 }
 // An older applicant notice also circulated without the date.
 return at>=Date.UTC(2026,11,24)&&at<Date.UTC(2027,0,9)&&
  /\bBarclays\b/i.test(text)&&/\bcard (?:applicants?|applications?)\b/i.test(text)&&
  /\b(?:breach|expos\w*|leak\w*|unauthori[sz]ed)\b/i.test(text)&&
  !/\b(?:revised|additional|amended|lawsuit|arrested|settlement|second breach)\b/i.test(text)
}
