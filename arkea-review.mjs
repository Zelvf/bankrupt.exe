import backfill from './backfill.json' with {type:'json'}
import {canonical} from './incident.mjs'

// The December investigation is the November attack. Match the reviewed
// case IDs and sources, never an institution name alone. The verification
// database can return its original ID again on every scheduled refresh.
const original=backfill.find(r=>r.id==='B_arkea')
const duplicate='Vd2a6ad1b28d2434ea834c9ab2065c4c0'
const statement=original.articles.find(p=>p.source===original.org&&p.date.startsWith('2026-11-04'))
const filing=original.articles.find(p=>p.source===original.org&&p.date.startsWith('2026-11-18'))
const prosecutors=original.articles.find(p=>p.source==='Reuters'&&p.date.startsWith('2026-12-20'))
const has=(row,p)=>row.reports.some(q=>canonical(q.link)===canonical(p.link))
export function reviewArkea(all,news,withdrawn){
 const same=r=>r.org===original.org&&r.c?.length===1&&r.c[0]==='FR'&&r.cat==='Intrusion'
 const row=all.find(r=>r.id===original.id&&same(r))
 if(!row||!original.articles.some(p=>has(row,p)))return
 const index=all.findIndex(r=>r.id===duplicate&&same(r)&&r.date==='2026-12-20')
 const other=index>=0?all[index]:null
 const unavailable=new Set(withdrawn.map(canonical))
 const reports=new Map(row.reports.map(p=>[canonical(p.link),p]))
 for(const article of [statement,filing,prosecutors,...other?.reports||[]]){
  const link=canonical(article.link)
  if(unavailable.has(link)||reports.has(link))continue
  const attached=news.find(p=>canonical(p.link)===link)
  if(attached&&attached.id!==row.id&&attached.id!==duplicate)continue
  const p={...article,id:row.id}
  reports.set(link,p)
  if(!attached)news.push({...p,item:row})
 }
 if(other){
  all.splice(index,1)
  for(const p of news)if(p.id===duplicate)Object.assign(p,{id:row.id,item:row})
 }
 row.reports=[...reports.values()].sort((a,b)=>b.date.localeCompare(a.date))
 row.previousIds=[duplicate,'R_2137166997523702260']
 row.publishers=new Set(row.reports.map(p=>p.source)).size
 row.relatedX=[...new Set([...(row.relatedX||[]),...(other?.relatedX||[]),...original.relatedX])].filter(url=>!unavailable.has(canonical(url)))
 const disclosed=has(row,statement)
 if(disclosed)Object.assign(row,{verified:true,websiteOnly:true,confidence:'Disclosed',
  title:'Crédit Mutuel Arkéa · Unauthorized transfers',
  evidence:'Arkéa disclosed the attack on November 4. The bank said the transfers came from its own account.'})
 // Only replace our previous estimates. Keep newer revisions and count a
 // documented loss once, even when loading an older cached estimate.
 if(row.amount?.stolen){
  delete row.money
  if(row.loss===original.loss)delete row.loss
  return
 }
 if(row.amount?.reported||row.money?.[0]!=='EUR'||![220000000,original.money[1]].includes(row.money[1]))return
 if(has(row,filing)||row.reports.some(p=>p.source==='Reuters'&&p.date.startsWith('2026-11-05'))){
  row.money=[...original.money]
  row.loss=original.loss
  if(disclosed)row.impact=original.impact
 }
}
