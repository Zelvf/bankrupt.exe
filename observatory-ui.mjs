import {incidentMix,mixChart} from './incident-mix.mjs'
import {lossOverview,lossChart} from "./money-view.mjs"
import {overview,disruption} from './observatory.mjs'
import {first,amounts} from './research.mjs'

export function observatoryUI({esc,icon,geo,flag,btn,modal,banks,data}){
 let days=30,state
 const fmt=n=>n==null?'—':n.toLocaleString('en-US',{maximumFractionDigits:2})

 const short=n=>new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:2}).format(n)
 const time=s=>s==null?'—':s<60?s+'s':s<3600?Math.round(s/60)+'m':fmt(s/3600)+'h'
 const group=(k,title,body,info='')=>'<section class="obBox '+k+'"><div class="obHead"><h3>'+title+'</h3>'+info+'</div>'+body+'</section>'
 const tag=t=>'<small class="obTag">'+t+'</small>'
 const empty=t=>'<p class="obEmpty">'+t+'</p>'
 const arrow=icon('ArrowUpRight',15)
 const number=n=>'<b data-value="'+n+'">'+fmt(n)+'</b>'
 const tile=(k,s,t,v,n)=>btn('observe:'+k,'<span>'+icon(s,17)+t+arrow+'</span>'+v+'<small>'+n+'</small>','obTile')
 const arr=(k,rows,i)=>btn('observe:'+k+'-'+i,'<i>'+String(i+1).padStart(2,'0')+'</i><span>'+(k==='countries'?flag(rows[i].name)+' '+esc(geo(rows[i].name)):esc(rows[i].name))+'</span><em><u style="width:'+Math.round(100*rows[i].n/rows[0].n)+'%"></u></em><b>'+rows[i].n+'</b>','obRank')
 const ranking=(k,title,list,period)=>group('obRanking',title,list.length?list.slice(0,5).map((_,i)=>arr(k,list,i)).join('')+(list.length>5?btn('observe:'+k,'View all '+list.length+' '+arrow,'obMore'):''):empty('No named '+title.toLowerCase()+' in this period.'),tag(period))
 const money=o=>Object.entries(o).map(([c,v])=>'<b title="'+esc(c+' '+fmt(v))+'">'+esc(c)+' '+short(v)+'</b>').join('')||'<b>—</b>'
 function pipeline(){
  const s=data().monitoring
  if(!s)return empty('Waiting for a monitoring sample.')
  const stats=[['Feed reads',fmt(s.reads)],['Headlines added',fmt(s.headlines)],['Feeds responding',fmt(s.feeds)],['X leads',fmt(s.social)],['Cases verified',fmt(s.verified)],['Recent avg. delay',time(s.recentDelay)]]
  return '<div class="obFlow">'+stats.map(([t,n])=>'<div><small>'+t+'</small><b>'+n+'</b></div>').join('')+'</div>'+
   '<p class="obLag">At intake · '+fmt(s.recentN)+' articles up to 24h old averaged '+time(s.recentDelay)+' · '+fmt(s.olderN)+' older articles averaged '+time(s.olderDelay)+'</p>'+
   '<div class="obFoot"><span>'+fmt(s.checks)+' import checks · '+new Date(s.at).toISOString().slice(11,16)+' UTC'+(Date.now()-s.at>900000?' · Delayed sample':'')+'</span>'+btn('observe:method','How we measure '+icon('Info',14),'obMore')+'</div>'
 }
 function draw(){
  state=overview(banks(),days)
  const {span,rows,prior,recent,ai,countries,actors,banks:orgs,outlook,bins,impacts:m,service}=state
  const period=days===1?'24H':days?days+'D':'ALL TIME'
  const max=Math.max(1,...bins.map(b=>b.length)),rate=recent.length?24*span/recent.length:0
  const bars=bins.map((b,i)=>{
   const t=Date.now()-(bins.length-i)*span*86400000/bins.length
   const label=new Date(t).toISOString().slice(5,16).replace('T',' ')+' UTC · '+b.length+' cases'
   return '<button class="obBar" aria-label="'+label+'" data-hint="'+label+'" data-a="observe:bins-'+i+'" '+(!b.length?'disabled':'')+'><i style="height:'+Math.max(2,100*b.length/max)+'%"></i></button>'
  }).join('')
  const primary=group('obPrimary','Reporting frequency',
   '<div class="obLead"><strong>'+(rate?'1 every '+(rate<1?fmt(Math.round(rate*60))+' min':fmt(+rate.toFixed(1))+' h'):'No new cases')+'</strong><small>'+recent.length+' first reports · '+prior.length+' in prior period</small></div>'+
   '<div class="obBars">'+bars+'</div><div class="obFoot"><span>'+(span===1?'24 hours':span+' days')+' ago</span><span>'+(span===1?'Hourly':'Daily')+' · UTC</span><span>Now</span></div>',tag(span===1?'24H':span+'D'))
  state.kinds=incidentMix(rows)
  const mix=group('obMix','Incident breakdown',mixChart(state.kinds,rows.length,esc,btn),tag(period))
  const riskRows=outlook.slice(0,4).map(r=>btn('outlookPlace:'+r.name,'<span>'+flag(r.name)+' '+esc(geo(r.name))+'</span><small class="obL'+r.level+'">'+r.label+'</small><b>'+fmt(+r.expected.toFixed(1))+'</b>','obRiskRow')).join('')||empty('No recent country data.')
  const risk=group('obRisk','Country outlook',riskRows+'<small>Projected reports · Next 7 days</small>',btn('showRisk',icon('Globe',15)+' Map','obMore'))
  const watches=service.slice(0,4).map(r=>btn('detail:'+r.id,'<span>'+flag(r.c[0])+' '+esc(r.org)+'</span><small class="'+(disruption(r).startsWith('Restoration')?'':'obL3')+'">'+disruption(r)+'</small>','obServiceRow')).join('')
  const summary=lossOverview(state.all)
  const cards=[tile('rows','Activity','Bank incidents',number(rows.length),countries.length+' countries'),
   tile('ai','BrainCircuit','AI mentions',number(ai.length),'Includes suspected use'),
   tile('financial','Coins',summary.title,'<b>'+summary.amount+'</b>',summary.note),
   tile('exposed','FileText','Customers affected',number(m.customers||0),'Exact bank counts · All time')].join('')
  return '<section id="observatory" aria-label="Bank intelligence"><div class="obHeader"><div><div class="eyebrow">'+icon('Activity',16)+' Worldwide</div><h2>Bank intelligence</h2></div><div class="obTabs" role="group" aria-label="Reporting period">'+[1,7,30,0].map(n=>'<button data-a="observePeriod:'+n+'" aria-pressed="'+(n===days)+'">'+(n===1?'24h':n?n+'d':'All')+'</button>').join('')+'</div></div>'+
   '<div class="obTiles">'+cards+'</div><div class="obGrid">'+primary+mix+
   ranking('banks','Banks by incident count',orgs,period)+ranking('countries','Affected countries',countries,period)+ranking('actors','Threat groups',actors,'All time')+
   group('obService','Service disruptions',(watches||empty('No documented disruptions.'))+'<div class="obFoot">'+btn('observe:service','All '+service.length+' cases '+arrow,'obMore')+btn('hub:watchdesk','Service watch '+arrow,'obMore')+'</div>',tag('30D'))+
   group('obLedger','Financial impact', [['Documented theft',m.money.stolen],['Estimated',m.money.reported],['Returned',m.money.returned],['Frozen',m.money.frozen],['Reported less returns',m.outstanding]].map(([t,v])=>'<div class="obAmount"><small>'+t+'</small><div>'+money(v)+'</div></div>').join('')+
    btn('observe:financial','Chart by date & country '+arrow,'obMore'),tag('All time'))+
   group('obExposure','Data exposure', [['Bank customers',m.customers],['Records',m.records],['Bookings',m.bookings]].map(([k,v])=>'<div class="obAmount"><small>'+k+'</small>'+number(v)+'</div>').join('')+btn('observe:exposed','See disclosures '+arrow,'obMore'),tag('All time'))+
   risk+group('obOps','Monitoring activity','<div id="obPipeline">'+pipeline()+'</div>',tag('24H'))+'</div></section>'
 }
 function cases(rows){
  return rows.map(r=>btn('detail:'+r.id,'<div><strong>'+esc(r.org)+'</strong><small>'+esc((first(r)||'').slice(0,10)+' · '+r.cat+' · '+r.c.map(geo).join(', '))+'</small></div>'+arrow,'obCase')).join('')||empty('No matching cases for this period.')
 }
 function country(r){
  if(!r)return modal('Country outlook',empty('No bank incidents in the last 35 days. There is too little information for a projection.'))
  modal(geo(r.name)+' · '+r.label,'<div class="obExplain"><strong>'+fmt(+r.expected.toFixed(1))+' projected reports in 7 days</strong><p>'+r.confidence+' confidence in the reporting trend. '+r.week+' cases appeared in the past week. The previous four weeks averaged '+fmt(r.base)+' per week.</p><p>The estimate averages these two rates. Elevated means at least two cases and 1.5× the prior pace. High means at least four and twice the pace. Confidence is low below six cases or without earlier coverage, moderate from six cases with a baseline, and higher at 14 cases with at least one per prior week on average. Coverage varies by country. This estimates future public reports, not the chance of an attack.</p></div>'+cases(r.items))
 }
 function inspect(v){
  const [k,i]=v.split('-')
  if(k==='method'){
   const s=data().monitoring
   return modal('Monitoring activity','<div class="obExplain"><p>Rolling 24 hours, sampled every five minutes. Feed reads count every entry processed by the main importer across sectors, including repeat checks. Headlines added count distinct titles entering the global news queue.</p><p>Responding feeds had a successful check. Search requests are excluded. X leads count selected social alerts. Verified cases count newly created bank cases from the verification pipeline.</p><p>Average delay runs from article publication to entry in the news queue. The recent average includes articles up to 24 hours old at intake. The average across all '+fmt(s?.samples)+' timestamped articles, including older reports, was '+time(s?.delay)+'. Publication dates can be approximate. This measures article age, not when an attack began.</p></div>'+btn('hub:console','View import log '+arrow,'obMore'))
  }
  if(k==='kinds'&&state.kinds[i])return modal(state.kinds[i].name,cases(state.kinds[i].items))
  const titles={banks:'Banks',countries:'Countries',actors:'Threat groups',bins:'First reports',ai:'AI involvement',rows:'Bank incidents',service:'Service disruptions',financial:'Financial impact',exposed:'Data exposure'}
  if(!Object.hasOwn(titles,k))return
  const list=state[k]
  if(['banks','countries','actors'].includes(k)){
   if(i===undefined)return modal(titles[k],list.map((_,j)=>arr(k,list,j)).join(''))
   return modal(k==='countries'?geo(list[i].name):list[i].name,cases(list[i].items))
  }
  if(k==='bins')return modal(titles[k],cases(list[i]))
  let body=''
  if(k==='financial')return modal('Losses by country and date',lossChart(state.all,{geo,esc,icon,btn})+'<div class="obExplain"><p>Reported estimates less documented returns are provisional. Missing recovery figures stay unknown. Frozen funds are kept separate.</p><p>Reported less returns · '+esc(amounts(state.impacts.outstanding))+'</p></div>'+btn('hub:finance','Open money ledger '+arrow,'obMore'))
  if(k==='exposed')body='<p>Only explicitly counted bank customers enter the customer total. Staff records, bookings, estimates and partner customers stay separate. A person can appear in more than one case.</p>'
  if(k==='service')body='<p>Last reported status over 30 days. Open each case for the original notice. Service availability may have changed.</p>'
  const note=r=>k==='ai'?r.ai:k==='service'?disruption(r)+' · '+(r.reports[0]?.title||r.title):k==='exposed'?r.records||r.customers+' customers':k==='financial'?r.loss||r.impact:''
  modal(titles[k],body+(list.length?list.map(r=>'<div class="obNote">'+cases([r])+(note(r)?'<p>'+esc(note(r))+'</p>':'')+'</div>').join(''):empty('No cases in this period.')))
 }
 return {draw,inspect,country,pipeline,period:n=>{days=n;return draw()}}
}
