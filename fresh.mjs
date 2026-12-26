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

// A repost of the November applicant notice surfaced on December 26.
// Apply a bounded hold to this story, leaving different Barclays events open.
export function resurfaced(text,at){
 return at>=Date.UTC(2026,11,24)&&at<Date.UTC(2027,0,9)&&
  /\bBarclays\b/i.test(text)&&/\bcard (?:applicants?|applications?)\b/i.test(text)&&
  /\b(?:breach|expos\w*|leak\w*|unauthori[sz]ed)\b/i.test(text)&&
  !/\b(?:revised|additional|amended|lawsuit|arrested|settlement|second breach)\b/i.test(text)
}
