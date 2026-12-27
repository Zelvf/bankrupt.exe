import archive from './archive-facts.json' with {type:'json'}
import {first,actor,ledger,caseAmounts} from './research.mjs'
import {feedRows} from './services.mjs'
import {weeklySummary} from './weekly.mjs'
import {social} from './context.mjs'

const clean=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'')
const isDay=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
// Some website backfills have a documented incident day, distinct from
// the later publication. Preserve month-only archive date handling.
const dateFor=r=>r.coverage==='Feed'&&r.websiteOnly&&r.backfill&&isDay(r.period)?r.period:first(r)
const valid=url=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}}
function record(r,origin){
 const site=origin+'/#',id=encodeURIComponent(r.id)
 const source_urls=[...new Set([...(r.reports||[]).map(p=>p.link),...(r.links||[])].filter(valid))]
 if(!source_urls.length&&r.id.startsWith('E'))source_urls.push('https://zenodo.org/records/14965395')
 return {id:r.id,institution:r.org,countries:r.c,category:r.cat,coverage:r.coverage,date:r.period||first(r)?.slice(0,10)||null,
  date_basis:r.basis||(r.coverage==='Feed'?'First linked report':'Archive start'),confidence:r.confidence||null,
  reported_group:actor(r)||null,amounts:caseAmounts(r),record_count:r.recordCount||null,customer_count:r.customers||null,
  source_urls,related_x:social(r).map(p=>({url:p.url,label:p.label,context_only:p.context})),
  incident_url:site+'incident='+id,profile_url:r.reportedOnly?null:site+'bank='+id,graphic_url:site+'card='+id}
}
function csv(rows){
 const fields=['id','institution','date','date_basis','coverage','countries','category','confidence','reported_group','record_count','customer_count','amounts','source_urls','related_x','incident_url','profile_url','graphic_url']
 const cell=x=>{
  let s=typeof x==='object'&&x?JSON.stringify(x):String(x??'')
  if(/^\s*[=+@-]/.test(s))s="'"+s
  return '"'+s.replaceAll('"','""')+'"'
 }
 return [fields.join(','),...rows.map(r=>fields.map(k=>cell(r[k])).join(','))].join('\r\n')+'\r\n'
}
export function researchResponse(intel,url){
 const headers={'Access-Control-Allow-Origin':'*','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
 const json=(data,status=200)=>Response.json(data,{status,headers})
 if(!intel)return json({error:'No snapshot'},503)
 const feed=feedRows(intel)
 if(url.pathname==='/api/v2/weekly')return json({version:2,created:intel.created,...weeklySummary(feed)})
 const p=url.searchParams
 const allowed=['coverage','since','until','bank','category','group','country','id','format','limit','offset']
 const q=Object.fromEntries(p)
 const {coverage='all',country,since,until,bank,category,group,id,format='json'}=q
 const limit=Number(q.limit??(format==='csv'?500:50)),offset=Number(q.offset??0)
 if([...p].some(([k,v])=>!allowed.includes(k)||!v||v.length>140||p.getAll(k).length!==1)||
 !['all','feed','archive'].includes(coverage)||!['csv','json'].includes(format)||country&&!/^[a-z]{2}$/i.test(country)||
 since&&!isDay(since)||until&&!isDay(until)||since&&until&&until<since||
 !Number.isSafeInteger(offset)||offset<0||!Number.isInteger(limit)||limit<1||limit>500)return json({error:'Invalid filter. Use ISO dates, country codes, a limit of 1–500 and a nonnegative offset.'},400)
 const filtered=[...new Map([...archive,...feed].map(r=>[r.id,r])).values()].filter(r=>{
  const d=dateFor(r)?.slice(0,10)
  return (!id||id===r.id)&&(coverage==='all'||clean(r.coverage)===coverage)&&(!country||r.c.includes(country.toUpperCase()))&&
   (!since||d&&d>=since)&&(!until||d&&d<=until)&&(!category||clean(category)===clean(r.cat))&&
   (!group||clean(actor(r))===clean(group))&&(!bank||[r.org,...(r.aliases||[])].some(s=>clean(s).includes(clean(bank))))
 }).sort((a,b)=>(dateFor(b)||'').localeCompare(dateFor(a)||'')||a.id.localeCompare(b.id))
 const incidents=filtered.slice(offset,offset+limit).map(r=>record(r,url.origin))
 const next=offset+incidents.length<filtered.length?offset+limit:null
 if(format==='csv')return new Response(csv(incidents),{headers:{...headers,'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="Bankrupt.exe-incidents.csv"','X-Total-Count':String(filtered.length)}})
 return json({version:2,created:intel.created,total:filtered.length,next_offset:next,amounts_by_currency:ledger(filtered),incidents})
}
