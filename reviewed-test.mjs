import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {reviewed,reviewVersion,archiveReviews} from './reviewed.mjs'
import {feedRows} from './services.mjs'
import {canonical} from './incident.mjs'
import {compareFeed} from './x-outbox.mjs'
import countries from './public/countries.json' with {type:'json'}
const bundle=await build({entryPoints:['pipeline.js'],bundle:true,format:'esm',write:false})
const {snapshot}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
const ids=new Set(reviewed.map(r=>r.id)),links=new Set()
assert.equal(ids.size,reviewed.length)
for(const r of reviewed){
 assert.ok(countries[r.c[0]])
 // Kuensel and its social post are a single report quoting the bank.
 if(r.id==='B_bhutan_20261215'){
  assert.equal(r.confidence,'Reported')
  assert.equal(r.verified,false)
  assert.ok(r.websiteOnly&&r.backfill)
  assert.deepEqual(r.reports.map(p=>new URL(p.link).hostname),['kuenselonline.com'])
 }else assert.ok(r.confidence==='Disclosed'||r.publishers>=2)
 assert.equal(r.date,r.reports.at(-1).date.slice(0,10))
 for(const p of r.reports){
  const url=canonical(p.link)
  assert.ok(url.startsWith('https://')&&!links.has(url),url)
  links.add(url)
 }
}
const first=snapshot([])
const previous={created:'2026-12-24T00:00:00Z',events:first.events.filter(r=>!ids.has(r.id)),articles:first.articles.filter(r=>!ids.has(r.id))}
const next=snapshot([],[],[],previous)
assert.equal(next.reviewVersion,reviewVersion)
assert.equal(feedRows(next).length,feedRows(previous).length+ids.size)
assert.deepEqual(compareFeed(previous,next,Date.parse('2026-12-24T09:00Z')),[])
assert.equal(feedRows(next).filter(r=>r.org==='Jeju Bank').length,2)
let repeat=next
for(let n=0;n<4;n++)repeat=snapshot([],[],[],repeat)
assert.deepEqual(feedRows(repeat),feedRows(next))
for(const row of reviewed){
 const [entry]=feedRows(repeat).filter(r=>r.id===row.id)
 assert.equal(entry.reports.length,row.reports.length+(archiveReviews.find(x=>x.id===row.id)?.reports.length||0))
}
const sample=reviewed[0]
for(const [org,link] of [['Another Bank',sample.reports[0].link+'?utm_source=test'],[sample.org,'https://example.org/another-source']]){
 const other={...sample,id:'Vtest',verified:true,org,reports:[{...sample.reports[0],link}]}
 const collision=feedRows(snapshot([],[],[other],previous))
 assert.ok(collision.some(r=>r.id===other.id)&&!collision.some(r=>r.id===sample.id))
}
const removed=new Set(sample.reports.map(p=>p.link))
assert.ok(!feedRows(snapshot([],[...removed],[],repeat)).some(r=>r.id===sample.id))
console.log('Reviewed bank cases:',ids.size,'incidents,',links.size,'unique links, repeat imports and collisions passed.')

// These filings concern different institutions and make different claims.
const {showCSB,contextView,social}=await import('./context.mjs')
const india=feedRows(repeat)
const boi=india.find(r=>r.id==='B_boi_20261224')
assert.ok(boi)
assert.equal(boi.date,'2026-12-24')
assert.equal(boi.confidence,'Disclosed')
assert.match(boi.title,/attempted/)
assert.equal(boi.reports.length,2)
assert.ok(boi.reports.some(p=>p.link.includes('/corporate/BANKINDIA2_')))
assert.equal(india.filter(r=>r.org==='Bank of India'&&r.date==='2026-12-24').length,1)
assert.ok(india.some(r=>r.org==='Indian Bank'&&r.id==='B_indian_bank'))
assert.equal(social(boi).filter(p=>p.context&&p.url.includes('BSCNews')).length,1)
const csb=india.find(r=>r.org==='CSB Bank')
assert.ok(csb.verified&&csb.websiteOnly&&csb.backfill)
assert.equal(csb.confidence,'Verified')
assert.match(csb.impact,/suspected/)
assert.equal(showCSB(india),false)
const beforeCSB=india.filter(x=>x!==csb)
const watch=rows=>contextView(rows,String,(_,label)=>label,String)
assert.equal(watch(beforeCSB).match(/id="csb-disclosure"/g)?.length,1)
assert.match(watch(beforeCSB),/CSBBANK_24122026/)
assert.match(watch(beforeCSB),/suspected a cyber incident/)
for(const org of ['CSB Bank','Catholic Syrian Bank','CSB Bank Limited']){
 const later={org,c:['IN'],date:'2026-12-25',reports:[]}
 assert.equal(showCSB([...beforeCSB,later]),false)
 assert.equal(showCSB([...beforeCSB,{...later,date:'2025-12-25'}]),true)
}
assert.equal(showCSB([{reports:[{link:'https://nsearchives.nseindia.in/corporate/CSBBANK_24122026173012_BSENSEReg30Intimation24122026f.pdf?ref=example'}]}]),false)
for(const org of ['BOI','Bank of India','बैंक ऑफ इंडिया']){
 const live={...boi,org,id:'Vexisting',verified:true,reports:[{...boi.reports[0],link:'https://example.org/live'}]}
 const imported=feedRows(snapshot([],[],[live],previous))
 assert.ok(imported.some(r=>r.id===live.id)&&!imported.some(r=>r.id===boi.id))
}
console.log('India disclosures passed. Separate bank disclosures, aliases and service watch checked.')

// Regional-language reports about the same event must not generate fresh pins.
for(const id of ['B_interbank_pe','B_easybank_at','B_cajamar_es','B_resona_jp','B_delubac_fr','B_hana_savings','B_korea_investment']){
 const record=reviewed.find(r=>r.id===id)
 assert.ok(record)
 const other={...record,id:'Valready',org:record.aliases[0],aliases:[],verified:true,
  reports:[{...record.reports[0],link:'https://publisher.example/'+id}]}
 assert.ok(!feedRows(snapshot([],[],[other],previous)).some(r=>r.id===id))
}
const legacy={...previous,events:previous.events.filter(e=>e.id!=='L27'),articles:previous.articles.filter(p=>p.id!=='L27')}
legacy.events.push({id:'L27',org:'Banks in Bangladesh',sector:'Finance',coverage:'Feed',c:['BD'],cat:'Disruption',date:'2026-12-23'})
legacy.articles.push({id:'L27',date:'2026-12-23T12:00:00Z',link:'https://example.org/bd',source:'Original',title:'Bangladesh banking attack'})
const updated=snapshot([],[],[],legacy)
const bd=feedRows(snapshot([],[],[],updated)).filter(r=>r.id==='L27')
assert.equal(bd.length,1)
assert.equal(bd[0].date,'2026-12-23')
assert.equal(bd[0].reports.length,3)
assert.ok(bd[0].impact.includes('NRB Bank'))
assert.ok(!feedRows(updated).some(r=>r.org==='NRB Bank'))

const {frontPage}=await import('./film/plan.mjs')
const catalog=feedRows(next).filter(r=>r.websiteOnly)
assert.ok(['B_csb_20261224','B_kotak_20261214','B_boi_ke_20261219','B_boi_ug_20261221'].every(id=>catalog.some(r=>r.id===id)))
const historic=new Set(catalog.map(r=>r.id))
const beforeReview={...next,created:'2026-12-24T12:00:00Z',
 events:next.events.filter(r=>!r.websiteOnly||!r.backfill).map(r=>r.websiteOnly?{...r,confidence:'Reported',websiteOnly:false}:r),
 articles:next.articles.filter(r=>!historic.has(r.id)||r.id==='B_interbank_pe'&&!archiveReviews.some(a=>a.reports.some(p=>p.link===r.link)))}
const asOf=Date.parse('2026-12-25T13:00:00Z')
assert.equal(compareFeed(beforeReview,next,asOf).filter(d=>historic.has(d.incident)).length,0)
assert.ok(!frontPage(next,[],asOf).some(r=>historic.has(r.id)))
for(const row of catalog){
 assert.equal(new Set(row.reports.map(p=>canonical(p.link))).size,row.reports.length)
 assert.equal(row.reviewedAlert,undefined)
}

const {isBank,isTracked}=await import('./bank-targets.mjs')
const {ledger}=await import('./research.mjs')
const exchange=feedRows(repeat).filter(r=>r.org==='Coinbase')
assert.equal(exchange.length,1)
assert.equal(isBank(exchange[0]),false)
assert.equal(isTracked(exchange[0]),true)
assert.equal(isTracked({...exchange[0],id:'other'}),false)
assert.equal(exchange[0].reports.length,4)
assert.equal(ledger(exchange).reported.USD,86000000)
assert.equal(ledger(exchange).stolen.USD,undefined)
assert.equal(compareFeed(previous,repeat,Date.parse('2026-12-25T23:35Z')).some(d=>d.incident===exchange[0].id),false)
const expanded=['B_caja_social_20261225','F_dias_20261224','L37','L3','L28','L1']
for(const id of expanded){
 const matches=feedRows(repeat).filter(r=>r.id===id)
 assert.equal(matches.length,1,id)
 const [r]=matches
 assert.equal(isBank(r),id.startsWith('B_'))
 assert.ok(r.websiteOnly&&r.verified)
 assert.ok(r.reports.length>=2)
 if(!isBank(r))assert(!isTracked({...r,org:'Unrelated lender'}))
}
// Repeat an upgrade from the former all-finance feed, including its original
// L identifiers. The six website additions must not trigger retroactive sends.
const oldFinanceFeed={...repeat,events:repeat.events.filter(r=>!expanded.slice(0,2).includes(r.id))
 .map(r=>expanded.includes(r.id)?{...r,sector:'Finance',verified:false,websiteOnly:false}:r),
 articles:repeat.articles.filter(p=>!expanded.slice(0,2).includes(p.id))}
const migrated=snapshot([],[],[],oldFinanceFeed)
assert.equal(feedRows(migrated).length,feedRows(oldFinanceFeed).length+6)
assert.ok(expanded.every(id=>migrated.events.filter(r=>r.id===id).length===1))
assert.deepEqual(compareFeed(oldFinanceFeed,migrated,Date.parse('2026-12-25T20:30Z')).filter(e=>expanded.includes(e.incident)),[])
const {recapList}=await import('./film/recap-list.mjs')
const sampleCopy=(text,cc)=>({text,cc,source:'post:1',phase:'incident',early:true})
const lines=recapList([sampleCopy('Coinbase reportedly suffered a hack that stole corporate cash.','US'),
 sampleCopy('A seller says they have 230 million records from China Merchants Bank. The data has yet to be authenticated.','CN'),
 sampleCopy('State Bank of India reportedly paused transfers.','IN'),
 sampleCopy('Bank of India reportedly paused digital transfers.','IN'),
 sampleCopy('A breach at Japan Post Bank exposed account data.','JP'),
 sampleCopy('ゆうちょ銀行 said its international transfer service suffered a data breach.','JP')],migrated,Date.parse('2026-12-25T23:00Z'))
assert.equal(lines.length,5)
assert.match(lines.find(r=>r.record==='F_coinbase_20261225').line,/Lookonchain estimated withdrawals at \$86 million/)
assert.equal(lines.find(r=>r.name==='State Bank of India').credit,'From X')
assert.equal(lines.find(r=>r.name==='Bank of India').record,'B_boi_20261224')
assert.equal(lines.filter(r=>r.name==='Japan Post Bank').length,1)
const byline=recapList([sampleCopy('Sankei News says ゆうちょ銀行 suffered a breach that exposed account numbers.','JP'),sampleCopy('Japan Post Bank reportedly suffered a data leak.','JP')],null,Date.now())
assert.equal(byline.length,1)
assert.equal(byline[0].name,'Japan Post Bank')
assert.match(byline[0].line,/Sankei News reports/)
const late=recapList([sampleCopy('Barclays reportedly suffered a US data breach affecting card applicants.','US'),
 sampleCopy('Japan Post Bank reportedly suffered a data leak.','JP')],migrated,Date.parse('2026-12-26T23:00Z'))
assert.equal(late.length,1)
assert.match(late[0].line,/379 senders and 360 recipients/)
const variants=recapList([sampleCopy('Reportedly, BOI faced a cyberattack attempt in India.','IN'),
 sampleCopy('Bank of India reportedly paused digital transfers.','IN'),
 sampleCopy('BOI reportedly suffered a cyberattack in Ireland.','IE')],migrated,Date.parse('2026-12-25T23:00Z'))
assert.equal(variants.length,2)
assert.ok(variants.some(row=>row.name==='BOI'&&row.cc==='IE'))

{
 const id='F_coinbase_20261225'
 const prior=structuredClone(repeat)
 const old=prior.events.find(r=>r.id===id)
 Object.assign(old,{money:['USD',80000000],loss:'$80 million',impact:'Old estimate',publishers:3})
 prior.articles=prior.articles.filter(p=>p.id!==id||p.source!=='CoinDesk')
 const stale=prior.articles.find(p=>p.id===id&&p.source==='The Next Web')
 stale.title='Analysts estimate $80 million'
 const corrected=snapshot([],[],[],prior)
 for(const result of [corrected,snapshot([],[],[],corrected)]){
  const rows=feedRows(result).filter(r=>r.id===id)
  assert.equal(rows.length,1)
  assert.equal(rows[0].date,old.date)
  assert.equal(rows[0].publishers,4)
  assert.equal(rows[0].reports.length,4)
  assert.equal(ledger(rows).reported.USD,86000000)
  assert.match(rows[0].loss,/Lookonchain/)
  assert.ok(!JSON.stringify(rows[0]).includes('$80 million'))
  assert.equal(compareFeed(prior,result,Date.parse('2026-12-26T06:47Z')).some(r=>r.incident===id),false)
 }
 assert.equal(stale.title,"Analysts estimate $80 million")
 old.money=['USD',90000000]
 assert.equal(snapshot([],[],[],prior).events.find(r=>r.id===id).money[1],90000000)
 console.log('Snapshot correction replaces only the previous estimate, once, without a new alert.')
}

// This is a single reported campaign affecting multiple unnamed providers.
// Reprints and related posts are not extra incidents or verified bank attacks.
{
 const {chinaPayments:caseInfo,chinaPaymentPosts}=await import('./china-payments.mjs')
 const {liveReports,mergeCoverage,socialReports}=await import('./reports.mjs')
 const {apiResponse}=await import('./services.mjs')
 const [row]=feedRows(repeat).filter(r=>r.id===caseInfo.id)
 assert.equal(row.confidence,'Reported')
 assert.equal(row.verified,false)
 assert.ok(row.websiteOnly&&row.aggregate&&!isBank(row))
 assert.deepEqual(row.c,['CN'])
 assert.equal(row.reports.at(-1).date,'2026-12-26T10:56:42.000Z')
 assert.match(row.impact,/more than 50 payment firms/)
 assert.match(row.evidence,/same reporting/)
 assert.match(row.loss,/one company/)
 assert.equal(ledger([row]).stolen.CNY,undefined)
 assert.equal(ledger([row]).reported.CNY,undefined)
 for(const change of [{org:'Another firm'},{c:['US']},{id:'unknown'},{websiteOnly:false},{aggregate:false}])
  assert.equal(isTracked({...row,...change}),false)
 const at=Date.parse('2026-12-26T19:00Z')
 assert(!compareFeed(previous,repeat,at).some(d=>d.incident===row.id))
 assert(!frontPage(repeat,[],at).some(r=>r.id===row.id))
 const api=apiResponse(feedRows(repeat),new URL('https://example.org/?country=CN&since=2026-12-26'),repeat.created)
 assert.equal(api.incidents.filter(r=>r.id===row.id).length,1)
 const coverage=[...chinaPaymentPosts].map(post=>({social:true,topic:caseInfo.topic,cc:'CN',
  link:'https://x.com/i/status/'+post,title:'Additional coverage',date:'2026-12-26T17:00:00Z'}))
 const live=liveReports(coverage,repeat.articles,{country:'CN'},countries,{},false,at)
 const groups=mergeCoverage([{...row.reports[0],item:row}],live)
 assert.equal(groups.length,1)
 assert.equal(groups[0].also.length,5)
 assert.equal(socialReports(live).length,1)
 console.log('China payment incident passed. One country case, five related posts, no invented loss or bank, no outgoing post.')
}

// Backfill a previous site snapshot, then replay the same source IDs in the
// read-time overlay. A social citation never makes a second case.
{
 const {DatabaseSync}=await import('node:sqlite')
 const {initReported,recordReported,reportedSnapshot}=await import('./reported-cases.mjs')
 const {researchResponse}=await import('./library.mjs')
 const {caseAmounts}=await import('./research.mjs')
 const batch=new Set([
  'B_tn_cybertech_20261226','B_saraswat_20261227','B_ibt_20261226','B_td_vendor_20261223','F_konfipay_20261223',
  'B_raj_coop_20261226','B_karur_20261226','F_nexi_20261221','F_praemium_20261224',
  'B_europabank_20261224','F_paycenter_20261223','F_jaccs_20261207','B_bhutan_20261215',
  'B_khyber_20261207','F_hargreaves_20261209','B_herring_20261118'
 ])
 const before={...repeat,events:repeat.events.filter(e=>!batch.has(e.id)),articles:repeat.articles.filter(a=>!batch.has(a.id))}
 const upgrade=snapshot([],[],[],before)
 const added=feedRows(upgrade).filter(e=>batch.has(e.id))
 assert.equal(added.length,batch.size)
 assert.equal(feedRows(upgrade).length,feedRows(before).length+batch.size)
 const at=Date.parse('2026-12-27T07:15Z')
 assert.deepEqual(compareFeed(before,upgrade,at),[])
 assert(!frontPage(upgrade,[],at).some(r=>batch.has(r.id)))
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(!args.length&&q.includes(';'))return db.exec(q)
  const rows=db.prepare(q).all(...args)
  return {toArray:()=>rows}
 }}
 initReported(sql)
 const posts=[]
 const response=async (data,q)=>researchResponse(data,new URL('https://example.org/api/v2/incidents?'+q)).json()
 for(const r of added){
  assert.ok(r.websiteOnly&&r.backfill&&isTracked(r))
  assert.equal(isBank(r),r.id.startsWith('B_'))
  assert.deepEqual(caseAmounts(r),{})
  assert.equal(r.verified,!['F_konfipay_20261223','B_bhutan_20261215'].includes(r.id))
  const refs=social(r)
  assert.ok(refs.length)
  for(const ref of refs){
   assert.equal(ref.context,r.id!=='B_saraswat_20261227')
   const post=ref.id
   // Disjoint labels and times ensure suppression depends on the exact source.
   posts.push({root:post,post,gid:post,report:{published:at-1000,title:'Payments disrupted',org:'',sector:'Bank',cat:'Disruption',c:[],sig:[posts.length+1]}})
  }
  const day=r.id.slice(-8).replace(/(....)(..)(..)/,'$1-$2-$3')
  const {incidents}=await response(upgrade,'id='+r.id+'&since='+day+'&until='+day)
  assert.equal(incidents.length,1,r.id)
  assert.equal(incidents[0].date,day)
  assert.equal(incidents[0].related_x.length,refs.length)
  if(r.period)assert.equal((await response(upgrade,'id='+r.id+'&since='+r.date)).total,0)
 }
 const konfipay=added.find(r=>r.id==='F_konfipay_20261223')
 for(const change of [{org:'Other'},{verified:true},{websiteOnly:false},{c:['US']}])
  assert.equal(isTracked({...konfipay,...change}),false)
 assert.equal(added.find(r=>r.id==='F_jaccs_20261207').recordCount,32622)
 assert.equal(added.find(r=>r.id==='F_nexi_20261221').recordCount,undefined)
 assert.equal(added.find(r=>r.id==='B_td_vendor_20261223').customers,undefined)
 recordReported(sql,posts,at)
 assert.equal(feedRows(reportedSnapshot(sql,before)).length,feedRows(before).length+posts.length)
 assert.deepEqual(feedRows(reportedSnapshot(sql,upgrade)),feedRows(upgrade))
 db.close()
 console.log('December website review passed. Sixteen cases, original dates, no extra losses or outbound candidates, no repeated social sources.')
}

// The first estimate, a later investigation and the Kratos follow-up
// describe a single attack. A late repeat of v_cases must not recreate it.
{
 const id='B_arkea',alias='Vd2a6ad1b28d2434ea834c9ab2065c4c0'
 const old=structuredClone(repeat)
 const bank=old.events.find(e=>e.id===id)
 const source='https://www.example.org/arkea-investigation'
 const v={id:alias,org:bank.org,cat:bank.cat,c:['FR'],coverage:'Feed',date:'2026-12-20',
  verified:true,confidence:'Corroborated',reports:[{date:'2026-12-20T10:00:00Z',link:source,source:'Other coverage',title:'Follow-up on the November incident'}]}
 Object.assign(bank,{confidence:'Reported',verified:false,loss:'€220 million',money:['EUR',220000000],relatedX:[]})
 old.articles=old.articles.filter(p=>p.id!==id||!p.link.includes('marketscreener.com')&&!p.link.includes('cm-arkea.com'))
 old.events.push({...v,reports:undefined})
 old.articles.push({...v.reports[0],id:alias})
 const initial=snapshot([],[],[v],old)
 for(const data of [initial,snapshot([],[],[v],initial)]){
  const list=feedRows(data).filter(r=>r.org===bank.org)
  assert.equal(list.length,1)
  const [caseRow]=list
  assert.equal(caseRow.id,id)
  assert.equal(caseRow.date,'2026-11-04')
  assert.equal(ledger(list).reported.EUR,100000000)
  assert.equal(ledger(list).stolen.EUR,undefined)
  assert.match(caseRow.loss,/impact on earnings of about €100 million/)
  assert.doesNotMatch(caseRow.loss+' '+caseRow.impact,/€220/)
  assert.ok(caseRow.reports.some(p=>p.source===bank.org&&p.date.startsWith('2026-11-18')))
  assert.ok(caseRow.reports.some(p=>p.source==='Reuters'&&p.title.includes('€220 million')))
  assert.equal(caseRow.reports.filter(p=>p.link===source).length,1)
  assert.ok(caseRow.relatedX.some(link=>link.endsWith('/2137166997523702260')))
  assert.ok(caseRow.reports.some(p=>p.source===bank.org))
  assert.ok(!data.articles.some(p=>p.id===alias))
 }
 const fresh={...v,id:'V'+'c'.repeat(32),date:'2026-12-30',reports:[{...v.reports[0],link:source+'-different'}]}
 assert.ok(snapshot([],[],[v,fresh],initial).events.some(e=>e.id===fresh.id))
 const original=initial.events.find(e=>e.id===id)
 original.amount={stolen:['EUR',1234]}
 original.loss='Reconciled'
 const final=feedRows(snapshot([],[],[v],initial)).find(e=>e.id===id)
 assert.equal(final.loss,'Reconciled')
 assert.equal(ledger([final]).reported.EUR,undefined)
 assert.equal(ledger([final]).stolen.EUR,1234)
 assert.equal(bank.money[1],220000000)
 console.log('Arkéa reports consolidated. The estimate counts once and later documented losses take precedence.')
}
