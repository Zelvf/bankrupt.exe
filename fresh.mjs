// The age of the original report governs eligibility. A new matching
// headline, import, retry or second publisher never refreshes that age.
export const DAY=86400000,HOUR=3600000
export const recent=(value,now)=>{const t=Date.parse(value);return t<=now&&t>now-DAY}
export function currentReports(reports,now){
 return !!reports?.length&&reports.every(p=>recent(p.date,now)&&(!p.attackDate||recent(p.attackDate+'T00:00:00Z',now)))
}
export function currentCase(r,now){
 return currentReports(r.reports,now)&&(!r.attackDate||recent(r.attackDate+'T00:00:00Z',now))
}
export const deadline=rows=>Math.min(...rows.flatMap(r=>[...r.reports.map(p=>Date.parse(p.date)),...(r.attackDate?[Date.parse(r.attackDate)]:[])]))+DAY
