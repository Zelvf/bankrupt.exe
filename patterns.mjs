import {first} from './research.mjs'
import {weeklySummary,supportedCases,utc,dayMs} from './weekly.mjs'

const windows=[[2,28,'48 hours'],[14,56,'14 days'],[30,90,'30 days']]
const names=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const unique=values=>[...new Set(values)]
const bank=r=>r.org.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const dateLabel=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const count=(n,name)=>n+' '+name+(n===1?'':'s')

// A baseline is a rate over earlier coverage. Gaps in collection make a
// percentage rise from a zero count meaningless. Keep these cases separate.
export function detectClusters(rows,now,days,baselineDays){
 const start=now-days*dayMs,prior=start-baselineDays*dayMs
 const current=[],topics=new Map()
 for(const r of supportedCases(rows,now)){
  const t=Date.parse(first(r))
  if(t<=prior)continue
  if(t>start)current.push(r)
  for(const [kind,key] of [['category',r.cat],...unique(r.c).map(k=>['country',k])]){
   if(!key)continue
   const id=kind+'|'+key
   if(!topics.has(id))topics.set(id,{kind,key,events:[],previous:0})
   const group=topics.get(id)
   if(t>start)group.events.push(r)
   else group.previous++
  }
 }
 const clusters=[]
 for(const group of topics.values()){
  const {events,previous}=group
  const size=unique(events.map(bank).filter(Boolean)).length
  const expected=previous*days/baselineDays
  if(size<2||events.length<Math.max(3,3*expected))continue
  clusters.push({...group,size,expected})
 }
 return {current,clusters:clusters.sort((a,b)=>b.events.length-a.events.length||a.expected-b.expected||a.key.localeCompare(b.key))}
}

export function patternView(rows,geo,esc,btn,now=Date.now(),chatEnabled=false){
 const cases=supportedCases(rows,now)
 const w=weeklySummary(cases,now)
 const byId=new Map(cases.map(r=>[r.id,r]))
 const tag=(v)=>'<span class="ptTag">'+esc(v)+'</span>'
 function links(items,copy='View evidence'){
  if(!items.length)return ''
  return '<details class="ptMore"><summary>'+esc(copy)+' <span>'+items.length+'</span></summary><div class="ptCases">'+items.map(r=>{
   const about=utc(Date.parse(first(r)))+' · '+r.c.map(geo).join(', ')+' · '+r.cat
   const open=btn('detail:'+r.id,'<span>'+esc(r.org)+'</span><small>'+esc(about)+'</small>','ptOpen','Inspect sources for '+r.org)
   return '<div>'+open+(chatEnabled?btn('ask:'+r.id,'Ask analyst','chip','Ask analyst about '+r.org):'')+'</div>'
  }).join('')+'</div></details>'
 }
 function signal(c,baseline){
  const {events,expected,kind,key,size,previous}=c
  const topic=kind==='country'?geo(key):key
  const caption=previous?count(previous,'case')+' in the preceding '+baseline+' days. The corresponding average for this window is '+expected.toFixed(1)+'.':'No matching reports in the preceding '+baseline+' days. Earlier coverage may be sparse.'
  const badge=previous?(events.length/expected).toFixed(1)+'× average':'No baseline'
  return '<article class="ptSignal"><div class="ptHead"><h4>'+esc(topic)+'</h4>'+tag(badge)+'</div>'+
   '<div class="ptMeta">'+count(events.length,'case')+' · '+count(size,'bank target')+' · '+(kind==='country'?'Same country':'Same category')+'</div>'+
   '<p>'+esc(caption)+'</p>'+links(events)+'</article>'
 }
 function panel([days,baseline,label],i){
  const {current,clusters}=detectClusters(cases,now,days,baseline)
  const banks=unique(current.map(bank)).length
  const alerts=clusters.length?clusters.map(c=>signal(c,baseline)).join(''):
   '<div class="ptQuiet"><h4>'+(current.length<3||banks<2?'Limited evidence':'No unusual concentration')+'</h4><p>'+
   (current.length<3||banks<2?'A signal needs three or more cases across at least two banks. Try a longer window.':'No group meets both the size and frequency thresholds in this window.')+'</p></div>'
  return '<section class="ptRange ptR'+i+'" aria-label="Last '+label+'"><div class="ptReadout">'+
   [[current.length,'Incidents'],[banks,'Bank targets'],[clusters.length,'Clusters']].map(([n,t])=>'<div><b>'+n+'</b><small>'+t+'</small></div>').join('')+
   '</div>'+alerts+links(current,'All cases in this window')+'</section>'
 }
 const peak=Math.max(1,...w.days)
 const chart=w.days.map((n,i)=>{
  const date=utc(Date.parse(w.start)+i*dayMs)
  const alt=esc(dateLabel(date)+' · '+count(n,'incident'))
  return '<div role="img" title="'+alt+'" aria-label="'+alt+'"><b>'+n+'</b><i style="--ptHeight:'+(n/peak*100).toFixed(1)+'%"></i><small>'+names[i]+'</small></div>'
 }).join('')
 const weekly=w.ids.map(id=>byId.get(id)).filter(Boolean)
 const lists=[['Countries',w.places.map(([k,n])=>[geo(k),n])],['Categories',w.categories]]
 const rankings=lists.map(([name,list])=>'<div><h4>'+name+'</h4>'+list.map(([s,n])=>'<div class="ptRank"><span>'+esc(s)+'</span><b>'+n+'</b></div>').join('')+'</div>').join('')
 return '<div class="ptRoot">'+
  '<div class="ptHead"><div class="ptKicker">Reporting patterns</div><time>'+esc(new Date(now).toISOString().slice(0,16).replace('T',' '))+' UTC</time></div>'+
  '<p>Compare recent bank disclosures and corroborated reports. Shared timing alone cannot establish a common attacker.</p>'+
  '<fieldset class="ptWindows"><legend>Reporting period</legend>'+
  windows.map(([, ,label],i)=>'<input type="radio" name="ptWindow" id="ptWindow'+i+'" '+(i===2?'checked':'')+'><label for="ptWindow'+i+'">'+label+'</label>').join('')+
  windows.map(panel).join('')+'</fieldset>'+
  '<section class="ptWeekly"><div class="ptHead"><div class="ptKicker">Weekly global report</div>'+tag('Mon – Sun · UTC')+'</div>'+
  '<h3>'+esc(dateLabel(w.start)+' – '+dateLabel(w.end))+'</h3>'+
  '<div class="ptWeekGrid"><div><strong>'+w.total+'</strong> '+(w.total===1?'incident':'incidents')+
  '<small>'+count(w.previous,'incident')+' in the prior week</small><p>'+w.countries+(w.countries===1?' country':' countries')+' · '+count(w.targets,'bank target')+'<br>'+count(w.sources,'publisher')+'</p></div>'+
  '<div class="ptChart">'+chart+'</div></div>'+
  (w.total?'<div class="ptRanks">'+rankings+'</div>'+links(weekly,'Weekly evidence'):'<p>No qualifying first reports for the completed week. Missing coverage does not establish that no attacks occurred.</p>')+'</section>'+
  '<details class="ptMore ptMethod"><summary>How patterns are measured</summary><p>Each incident counts once by its earliest linked publication. We include verified feed cases and reviewed disclosures or corroborated reports. Late additions can change the figures.</p>'+
  '<p>A cluster requires at least three reports of distinct incidents across two or more bank targets in one country or category, at least triple the earlier reporting rate. The 48-hour, 14-day and 30-day windows use the previous 28, 56 and 90 days respectively. A zero baseline is flagged separately.</p>'+
  '<p>One case can appear in several clusters or countries. Counts depend on coverage, which varies by place and language. These comparisons measure publication activity. They cannot predict future attacks.</p></details></div>'
}
