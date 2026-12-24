export const actorMap={
 E3585:'LockBit',E2773:'LockBit',E2253:'LockBit',E2422:'BlackCat',E2291:'Anonymous Sudan',E2151:'Anonymous Sudan',
 E2015:'NB65',E1753:'IT Army of Ukraine',E1818:'IT Army of Ukraine',E1653:'IT Army of Ukraine',E1945:'NoName057(16)',E2297:'NoName057(16)',
 E1056:'Lazarus',E842:'Lazarus',E911:'Lazarus',E817:'Lazarus',E752:'Lazarus',E1134:'APT38',E769:'Monte Melkonian Cyber Army',E902:'Monte Melkonian Cyber Army',E4079:'Near2tlg',B_sepah:'Predatory Sparrow'
}
export const aliases={BlackCat:'ALPHV',Lazarus:'HIDDEN COBRA (overlapping designation)','Monte Melkonian Cyber Army':'MMCA'}
export const actor=r=>actorMap[r.id]||r.group||''
export const first=r=>r.reports?.at(-1)?.date||r.date
export const ref=r=>r.reports?.[0]?.link||r.links?.find(x=>x.startsWith('https://'))||'https://zenodo.org/records/14965395'
export const byDate=(a,b)=>(first(b)||'').localeCompare(first(a)||'')
export const within=(r,n,now=Date.now())=>{const age=now-Date.parse(first(r));return age>=0&&age<n*864e5}
export function indexFor(rows,now=Date.now()){
 const week=rows.filter(r=>within(r,7,now)),n=week.length,places=new Set(week.flatMap(r=>r.c)).size
 const impact=week.filter(r=>r.money||r.recordCount>0).length
 const disruption=week.filter(r=>/disruption|ransomware|theft|destruction/i.test(r.cat)).length
 const factors=[Math.min(40,4*n),Math.min(25,5*places),Math.min(20,disruption*5),Math.min(15,impact*5)]
 const score=factors.reduce((a,b)=>a+b,0)
 return {week,places,factors,score,label:['Minimal','Guarded','Elevated','Severe','Critical'][Math.max(0,Math.ceil(score/20)-1)],single:week.filter(r=>r.reports?.length===1).length}
}
// Distinguish gross losses from frozen funds or returns. Preserve original denominations.
export function caseAmounts(r){
 const reviewed={
  B_maha:{returned:['INR',39200000],frozen:['INR',170000000]},
  B_banpara:{transferred:['BRL',8494558]},
  E842:{stolen:['USD',81000000]},E1144:{stolen:['USD',13500000]}
 }
 return {...(r.money?{reported:r.money}:{}),...reviewed[r.id],...r.amount}
}
export function ledger(rows){
 const totals={reported:{},stolen:{},returned:{},transferred:{},frozen:{},records:0}
 const seen=new Set()
 for(const r of rows){
  if(r.id&&seen.has(r.id))continue
  seen.add(r.id)
  for(const [kind,pair] of Object.entries(caseAmounts(r))){
   if(!Object.hasOwn(totals,kind)||kind==='records'||!Array.isArray(pair))continue
   const [code,n]=pair
   if(/^[A-Z]{3}$/.test(code)&&Number.isFinite(n)&&n>0)totals[kind][code]=(totals[kind][code]||0)+n
  }
  if(Number.isSafeInteger(r.recordCount)&&r.recordCount>0)totals.records+=r.recordCount
 }
 return totals
}
export const amounts=o=>Object.entries(o).map(([k,v])=>k+' '+v.toLocaleString('en-US')).join(' · ')||'Unknown'
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
export function research(rows,q,C,context=[]){
 const text=norm(q)
 const days=/24 hours|today|last day/.test(text)?1:/week|7 days/.test(text)?7:/month|30 days/.test(text)?30:0
 const year=text.match(/\b(?:19|20)\d\d\b/)?.[0]
 const money=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(text),groups=/actor|group|who |gang|responsib/.test(text)
 const keys=new Set(text.split(' ').filter(x=>x.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(x)))
 const match=r=>[r.org,actor(r),...r.c.map(k=>C[k]?.[0]),...(r.aliases||[])].some(s=>s&&norm(s).split(' ').some(x=>keys.has(x)))
 const exact=rows.filter(r=>r.org&&r.org!=='Not available'&&text.includes(norm(r.org)))
 const named=exact.length?exact:rows.filter(match)
 const base=named.length?named:context.length&&!days&&!year&&!/all banks|worldwide|global/.test(text)?rows.filter(r=>context.includes(r.id)):rows
 let found=base.filter(r=>(!days||within(r,days))&&(!year||first(r)?.startsWith(year))).sort(byDate)
 if(!named.length&&(!context.length||days||year||/worldwide|global/.test(text))){
 if(money)found=found.filter(r=>r.money||r.loss||['E842','E1144'].includes(r.id))
 if(groups)found=found.filter(r=>actor(r))
 if(/\bai\b|artificial intelligence/.test(text))found=found.filter(r=>r.ai)
 for(const term of ['ransomware','ddos','data breach'])if(text.includes(term))found=found.filter(r=>norm(r.cat+' '+r.title+' '+r.impact).includes(term))
 }
 if(money)found.sort((a,b)=>Number(Boolean(b.money||['E842','E1144'].includes(b.id)))-Number(Boolean(a.money||['E842','E1144'].includes(a.id))))
 const totals=ledger(found)
 let intro=found.length+' matching bank incident'+(found.length===1?'':'s')+(days?' in the last '+days+' day'+(days>1?'s':''):year?' in '+year:'')+'.'
 if(money)intro+=' Reported estimates · '+amounts(totals.reported)+'. Documented theft · '+amounts(totals.stolen)+'. Documented returns · '+amounts(totals.returned)+'.'
 if(/countr/.test(text)){
 const sums={}
 for(const r of found)for(const k of r.c){
 if(money){
 const m=ledger([r])
 for(const [code,n] of Object.entries({...m.reported,...m.stolen})){sums[code]??={};sums[code][k]=(sums[code][k]||0)+n}
 }else{sums.incidents??={};sums.incidents[k]=(sums.incidents[k]||0)+1}
 }
 for(const [unit,set] of Object.entries(sums)){const [k,n]=Object.entries(set).sort((a,b)=>b[1]-a[1])[0];intro+=' '+C[k][0]+' leads · '+n.toLocaleString('en-US')+' '+unit+'.'}
 }
 if(!found.length)intro='No matching bank reports in the available coverage. Try another institution or a wider period.'
 return {intro,found}
}
