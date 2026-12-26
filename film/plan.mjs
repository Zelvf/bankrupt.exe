import {mergeCoverage,liveReports,sourceId} from '../reports.mjs'
import {feedRows} from '../services.mjs'
import {countryCodes,bankPost} from '../x-flags.mjs'
import {flag} from '../cyber-briefs.mjs'
import countries from '../public/countries.json' with {type:'json'}
import {HOUR} from '../fresh.mjs'
// Same all-reports view as the home page. Group first, then take five.
export function frontPage(intel,updates,now){
 const records=feedRows(intel).filter(r=>!r.websiteOnly&&r.coverage==='Feed'&&r.reports.length)
   .map(item=>({...item.reports[0],id:item.id,item}))
 const live=liveReports(updates,intel.articles,{},{},{},false,now)
 return mergeCoverage(records,live).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)).slice(0,5)
}
function lines(text){
 const words=text.split(/\s+/),out=['']
 for(const word of words){
  if(word.length>36)return
  if(out.at(-1).length+1+word.length>36)out.push(word)
  else out[out.length-1]=(out.at(-1)+' '+word).trim()
 }
 if(out.length>6)return
 if(out.length%2&&out.length>1&&out.at(-1).length>12){
  const last=out.pop(),mid=last.indexOf(' ',Math.floor(last.length/3))
  if(mid>0)out.push(last.slice(0,mid),last.slice(mid+1))
  else out.push(last)
 }
 return out
}
const themes=[
 [/restor|resume|back online/i,'Service update','Check the bank’s','official status page.','Look for any limits that','still apply to your account.','Service'],
 [/ransomware/i,'Ransomware report','Watch for fake','support messages.','Use the bank’s official app','to check any requests.','Ransomware'],
 [/transfers?|payment|withdrawal|transaction/i,'Payment update','Before you retry','a payment','Check the transaction history','in your banking app.','Payments'],
 [/data|leak|breach|records|expos/i,'Data security','Watch for','impersonation.','A caller who knows your name','may still be a scammer.','Data'],
 [/outage|disrupt|unavailable|online banking/i,'Service disruption','Where to check','for updates','Use the bank’s own website','or verified service notices.','Service'],
 [/cyber|hack|intrusion|security/i,'Bank security','Stay alert for','fake bank calls.','Call back using the number','on your bank card.','Security']
]
function rank(item,top){
 const id=item.kind==='social'?'x:'+item.source.slice(5):sourceId(item.source)
 if(!id)return -1
 return top.findIndex(r=>[r,...r.also||[]].some(p=>sourceId(p.link)===id))
}
// Prefer the newest front-page story across both queues. A verified story
// keeps priority over a social lead for the same grouped event.
export function prioritizeFilms(choices,top){
 const order=new Map(choices.map(item=>{
  const i=rank(item,top)
  return [item,i<0?top.length:i]
 }))
 return choices.sort((a,b)=>order.get(a)-order.get(b))
}
export function selectFilm(item,top,now){
 if(!['social','breaking','verified','update','article'].includes(item.kind)||item.phase==='outlook'||item.stamp<now-6*HOUR||item.stamp>now)return
 const social=item.kind==='social',early=item.plain.includes('EARLY REPORT')
 const row=top[rank(item,top)]
 if(!row||!Number.isFinite(item.stamp)||Date.parse(row.date)>now||!Number.isFinite(Date.parse(row.date))||now-Date.parse(row.date)>6*HOUR||(!row.unconfirmed&&social&&row.item))return
 const summary=item.plain.replace(/^🚨\s*(?:EARLY REPORT|UPDATE[^\n]*\n)?/u,'').replace(/\p{Regional_Indicator}/gu,'').trim()
 const cc=row.cc||row.item?.c?.[0]||item.cc||item.art?.codes?.[0]||countryCodes(summary)[0]
 if(!flag(cc)||!summary||/\b(?:sponsored|giveaway|unrelated|speculat\w*|betting|predictions?|will be hacked|hypothetical)\b/i.test(summary))return
 const theme=themes.find(([re])=>re.test(summary)),body=lines(summary)
 if(!theme||!body)return
 const [place,,numeric,lat,lon]=countries[cc]
 const source=social?'':new URL(item.source).hostname.replace(/^www\./,'')
 const date=new Date(item.stamp),dateLabel=date.toUTCString().slice(5,16).toUpperCase()
 const subject=row.item?.org||row.title?.split(' · ')[0]||place
 const org=subject.length<=32&&summary.toLowerCase().includes(subject.toLowerCase())?subject:place
 const chip=org===place?cc:!org.includes(' ')?org.slice(0,7):org.split(/\s+/).map(x=>x[0]).join('').slice(0,5).toUpperCase()
 const title=early?'Early report':item.kind==='update'?'Update':'Banking news'
 const [,category,l1,l2,l3,l4,short]=theme
 // Lead with the reported detail. Short briefs get a topic-specific
 // question in the second shot instead of repeating the header.
 const questions={
  'Payment update':['Did the transfer','go through?','Look for a receipt or a','pending payment notice.'],
  'Service update':['What’s back','online?','Check your bank’s notice for','the services it lists.'],
  'Service disruption':['Which services','are affected?','Check the app, online banking','and ATM updates separately.'],
  'Data security':['Which details','are involved?','Look for the list of data types','in the bank’s notice.'],
  'Bank security':['Who issued','the alert?','Check messages against the','bank’s own announcements.'],
  'Ransomware report':['What’s known','about the data?','A ransomware report alone','doesn’t prove data was taken.']
 }
 const [first,second='',...rest]=body
 const details=rest.length>2?rest.splice(0,2):['What the','report says']
 const scenes=[
  [early?'Early report':'Banking  /  '+place,org,category,first,second],
  rest.length?[early?'Early report  /  '+(source||place):'What was reported',...details,rest[0],rest[1]||'']:
   ['Key question',...questions[category]],
  ['Customer guidance',l1,l2,l3,l4]]
 const credit=social?'':'\n\n'+item.source
 // Keep the public caption short without cutting off a qualification or a source.
 const shorter=item.kind!=='article'&&summary.length>126&&org!==place&&!/disput|deni(?:al|ed|es)|no evidence|no sign|correction|false claim/i.test(summary)
 const headlineCopy=shorter?category+' at '+org+'. What the report says.':summary
 const caption=bankPost(flag(cc)+' '+(early?'Early report · ':item.phase==='restored'?'Service update · ':'')+headlineCopy+credit,{cc,bank:item.bank})
 if(Array.from(caption.replace(/https?:\/\/\S+/g,'x'.repeat(23))).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)>280)return
 return {caption,category,art:{source,iso:cc,place,location:[lon,lat],numeric,early,chip,scenes,dateLabel,
   fields:[place,date.toISOString().slice(5,10).replace('-',' / '),short,title]}}
}
