import {cardAmount} from '../art/amount.mjs'
import {coinbaseEstimate} from '../coinbase-estimate.mjs'
// Only use already edited publication copy and identifiable, recent disclosures.
// Prefer the disclosure for a known case. Keep claims tied to a speaker.
import {flag} from '../cyber-briefs.mjs'
import {countryCodes,bankPost} from '../x-flags.mjs'
import {reportPlaces} from '../report-places.mjs'
import {isTracked} from '../bank-targets.mjs'
import {DAY,resurfaced} from '../fresh.mjs'

const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()
const capitalize=s=>s.replace(/^[a-z]/,c=>c.toUpperCase())
const activity=/\b(?:banking|records?|cash shortages|cyber\w*|bot traffic|breach|hack\w*|intrusion|theft|stole\w*|disrupt\w*|attack\w*|unauthori[zs]ed|incident|leak\w*|expos\w*|data|offline|outage|transfer\w*|recovered|refund\w*|suspen\w*|security|payments?|loss(?:es)?|lost|restor\w*)\b/i
const hearsay=/\b(?:reportedly|report suggests|alleg\w*|rumou?r\w*|unconfirmed|unverified|pending verification|according to a report|source says|early reports?|suspected|could have|may have|might have)\b/i
const speech=/^(.{2,62}?) (?:says?|said|announced|disclosed|confirms|confirmed|warned|denied|denies|reported) (?:that )?(.+)$/i
const proper=/^[\p{Lu}\d][\p{L}\d&.()’' -]+$/u
const subject=/^(.{2,62}?) (?:has |had )?((?:restored|paused|suspended|detected|stopped|blocked|identified|reopened|lost|suffered|resumed|halted|restricted|imposed|recovered|reimbursed|refunded|temporarily|faced|disabled|lifted|limited|took|filed|found|warned|launched|notified|reset|had|experienced|let|has|is|was|will)\b.+)$/i
const cleanName=n=>n.replace(/^The /,'').replace(/ Ltd\.?$/,'')
const badName=/^(?:a |an |the |hackers?|customers?|reports?|sources?|attackers?|according|several|unknown|unnamed|an? seller|officials?|data|it |this |they |some )/i
const validName=n=>proper.test(n)&&!badName.test(n)&&!/[’']s |\b(?:after|inspections|several|largest|biggest|raised|found|including|other|during|government|across|and the|from)\b/i.test(n)
const localNames=[['ゆうちょ銀行','Japan Post Bank'],['郵貯銀行','Japan Post Bank'],['インド銀行','Bank of India']]
function category(text){
 if(/\b(?:refund\w*|recover\w*|reimburs\w*)\b/i.test(text))return 'Recovery'
 if(/\b(?:restore[sd]?|resumed|back online|reopened)\b/i.test(text))return 'Services'
 if(/\b(?:theft|stole\w*|loss|losses|unauthorized transactions)\b/i.test(text))return 'Funds'
 if(/\b(?:leak\w*|expos\w*|data|records?|breach)\b/i.test(text))return 'Data security'
 if(/\b(?:payments?|transfers?|withdrawals?)\b/i.test(text))return 'Payments'
 return 'Security'
}
// Concise editorial summaries for reviewed cases, usable only when the day's
// published copy matches both the institution and the development.
const summaries=new Map([
 ['B_japan_post_20261225',[/data|leak|breach|remittance|transfer|exposed|access/i,'The breach exposed information about 379 senders and 360 recipients. The bank found no unauthorized international transfers.']],
 ['B_snappi_20261225',[/data|breach|security|access/i,'A breach put 20,737 customers’ data at risk. The bank found no impact on customer funds.']],
 ['B_credibom_20261224',[/data|attack|breach|access/i,'Intruders accessed customer data on a supplier’s platform.']],
 ['B_arkea',[/attack|divert|transfer/i,'The bank said the transfers came from its own account and customer accounts were untouched.']],
 ['F_coinbase_20261225',[/\b(?:corporate|company) (?:funds|cash|money)\b/i,'Company funds were stolen. Lookonchain estimated withdrawals at '+coinbaseEstimate+'. Customer funds were safe.']],
 ['B_caja_social_20261225',[/data|access|breach/i,'Intruders accessed customer data at the bank and Colmena Seguros. Login credentials stayed protected.']],
 ['F_dias_20261224',[/personal|data|iban|tax id/i,'Names, phone numbers, tax IDs and IBANs leaked. Payments continued and no money was lost.']],
 ['L37',[/data|information/i,'An intruder obtained personal information about UK investment customers.']],
 ['B_indian_bank',[/bot|automat|internet banking/i,'Internet banking resumed after a surge in bot traffic. Mobile banking stayed online.']],
 ['B_csb_20261224',[/incident|transaction|digital services/i,'The bank restored digital services after detecting unauthorized transactions in customer accounts.']],
 ['B_boi_20261224',[/digital|online|transfer|payee/i,'The bank paused digital transfers and new payee registrations after an attempted attack.']],
 ['B_kh_20261224',[/cap|limit|khqr/i,'The central bank set a two-week limit of 2 million riel per interbank transfer or cross-bank KHQR payment.']],
 ['B_cgd',[/offline|online|website|app/i,'App and web banking resumed after an outage. The bank reported no customer data loss.']],
 ['B_maha',[/funds|theft|attack/i,'Investigators froze funds after the ₹92.54 crore theft. The BCCI recovered part of its money.']],
 ['L27',[/NRB Bank.*(?:reclaim|recover|refund)/i,'An NRB Bank official said the bank recovered most of the stolen money and refunded customers.']]
])
const aliases=[
 [/\bFrench credit Akéa Bank\b/ig,'Crédit Mutuel Arkéa'],
 [/^Sumeria, run by Lydia Solutions, /,'Sumeria '],[/^Credibom /,'Banco Credibom '],
 [/\b(?:Bank OfIndia|bankofindia)\b/ig,'Bank of India'],[/\b(?:Yucho Bank|Japan Post Bank)\b/gi,'Japan Post Bank'],
 [/\bSaraswat (?:co[- ]?op(?:erative)? )?bank\b/ig,'Saraswat Bank'],
 [/\b(?:Indian )?Regional Rural Bank Uttar Pradesh Gramin Bank\b/ig,'Uttar Pradesh Gramin Bank'],
 [/\bbankofbaroda\b/ig,'Bank of Baroda'],
 [/^BOB (?=reportedly had customer data leaked)/,'Bank of Baroda '],
 [/^CSG(?: Systems| Forte)?\b/,'CSG'],[/^Snappi bank\b/i,'Snappi']
]
const places=new Map(Object.entries({'Japan Post Bank':'JP','Shinsei Bank':'JP','Hachijuni Nagano Bank':'JP','Tomato Bank':'JP',
 'Uttar Pradesh Gramin Bank':'IN','Jio Payments Bank':'IN','Saraswat Bank':'IN',
 'Bank of Baroda':'IN','Keystone Bank':'NG','Crédit Mutuel Arkéa':'FR','Nagad':'BD','Rajasthan':'IN','CSB Bank':'IN','Moneris':'CA','China Merchants Bank':'CN','Snappi':'GR','Banco de Previsión Social':'UY','CSG':'US','Sumeria':'FR',
 'Banco Credibom':'PT','Credibom':'PT','Kutxabank':'ES','North Dallas Bank & Trust Co.':'US','Abrigo':'US','Paytm':'IN'}))

function direct(text,r){
 const sentence=text.replace(/^Reportedly,? /i,'').replace(/, (?:according to a report|reportedly|the post says|according to an online post|sources? says?)\.$/i,'.')
  .replace(/ reportedly (?=said |says |confirms |disclosed |announced |warned |denied )/i,' ')
 const m=sentence.match(speech)
 if(m&&validName(m[1])&&!hearsay.test(m[2])){
  const source=cleanName(m[1])
  const target=m[2].match(subject)
  if(/\b(?:News|Times|Post|Reuters|Bloomberg|Press|Journal|Tribune|BBC|CNBC|Herald|Guardian)$/i.test(source)&&!source.endsWith(' Bank')){
   if(target&&validName(target[1])){
    const name=cleanName(target[1])
    const detail=target[2].replace(/^suffered a breach that exposed /i,'a breach exposed ')
    return {name,detail:source+' reports '+(detail===target[2]?'it ':'')+detail,priority:2}
   }
   return {name:'',detail:sentence,priority:2}
  }
  const name=source
  return {name,detail:capitalize(sentence.slice(m[1].length+1)),priority:2}
 }
 const copy=sentence.replace(/\breportedly /ig,'').replace(/, (?:prompting (?:advice|worries|concerns|users)|raising (?:concerns|questions)|showing progress)\b[^.]*\.$/,'.').replace(/^The (?=Bank of India)/,'')
 const seller=copy.match(/^A seller says they have (.+?) from ([^.]{3,60})\./)
 if(seller&&validName(seller[2]))return {name:seller[2],detail:'A seller claims to hold '+seller[1]+'.'}
 const match=copy.match(subject)
 const name=match&&validName(match[1])?cleanName(match[1]):''
 if(!r.early&&!hearsay.test(text))return name?{name,detail:capitalize(match[2])}:{name:'',detail:copy}
 // Keep these lines under one explicit attribution in the caption and on
 // each standalone film card. Avoid repeating the source before every verb.
 const fromX=r.source?.startsWith('post:')
 const claimed=(name,detail)=>({name,detail:capitalize(detail),priority:1,fromX,
  fromNews:!fromX})
 if(name)return claimed(name,match[2].replace(/^let an outside contractor’s web system expose /i,'A contractor’s web system exposed '))
 const possessive=copy.match(/^(.{2,48}?)[’']s (.+)$/)
 if(possessive&&validName(possessive[1])&&!/^(?:largest|biggest|main) /i.test(possessive[2]))return claimed(possessive[1],possessive[2])
 const account=copy.match(/^(?:hackers posted|attackers published) (.{2,48}?) (customer data .+)$/i)
 if(account&&validName(account[1]))return claimed(account[1],account[2].replace('customer data online','Customer data posted online'))
 const named=copy.match(/^(?:a cyber ?attack on|a breach at) (.{2,48}?) (exposed|diverted|affected|forced|halted) (.+)$/i)
 if(named&&validName(named[1]))return claimed(named[1],'A '+(/breach at/i.test(copy)?'breach':'cyberattack')+' '+named[2]+' '+named[3])
 const region=copy.match(/^Cybercriminals breached the (.+?) in (.{2,35}), causing (.+)\.$/i)
 if(region)return claimed(region[1]+' in '+region[2],'A breach caused '+region[3]+'.')
 const court=copy.match(/^A Lagos court (.+) for unauthorized access to (.+?)’s API, ordering restitution to the bank\./)
 if(court)return claimed(court[2],'A Lagos court '+court[1]+' for unauthorized API access and ordered restitution.')
 const names=copy.match(/\b((?:[A-Z][a-z]+ ){1,3}Bank|Bank of [A-Z][a-z]+|(?:[A-Z][a-z]+ )?cooperative banks)\b/)
 if(names&&validName(names[1])&&!/^India Bank |^The Indian bank /i.test(copy)&&!/\b(?:several|including|many|wave|other|unverified source)\b/i.test(copy))return claimed('',capitalize(copy))
 if(/^The Financial Times reports /i.test(copy))return {name:'',detail:copy,priority:2}
 if(r.phase==='national'||/\b(?:DuitNow|Rajasthan|Nagad|SonicWall|Principal Financial|banking system|government holiday alert|Bangladeshi banks)\b/i.test(copy))return claimed('',capitalize(copy))
}
function directory(snapshot,end){
 const rows=[],latest=new Map()
 for(const p of snapshot?.articles||[]){
  if(Date.parse(p.date)<end&&(!latest.has(p.id)||p.date>latest.get(p.id)))latest.set(p.id,p.date)
 }
 for(const r of snapshot?.events||[]){
  const age=end-Date.parse(latest.get(r.id)||r.date)
  if(!isTracked(r)||!r.impact||!(age>=0&&age<14*DAY)||(!summaries.has(r.id)&&!['Disclosed','Verified','Corroborated'].includes(r.confidence)))continue
  for(const alias of [r.org,...r.aliases||[],...(r.id==='B_kh_20261224'?['National Bank of Cambodia','Cambodia']:[])]){
   const id=normalize(alias)
   if(id.length>=4)rows.push({id,r})
  }
 }
 return rows.sort((a,b)=>b.id.length-a.id.length)
}
function supported(text,cc,rows,phase){
 if(/\b(?:denies|denied|retracted|unrelated|debunked|lawsuit|not affected|unaffected by)\b/i.test(text)||phase==='correction')return
 const key=' '+normalize(text)+' '
 const hit=rows.find(({id,r})=>(!cc||r.c.includes(cc))&&key.includes(' '+id+' '))
 if(!hit)return
 const {r,id}=hit
 // Avoid matching a shorter name inside a subsidiary, a different bank,
 // or a company mentioned only in a comparison.
 if(id==='bank of india'&&/\b(?:state|union|central|reserve|overseas) bank of india|\bbank of india (?:kenya|uganda)/.test(key))return
 if(key.indexOf(' '+id+' ')>48||/\b(?:after|following|unlike|including|alongside|like|other than|state bank of|union bank of|central bank of|reserve bank of)\s*$/.test(key.slice(0,key.indexOf(' '+id+' '))))return
 if(phase==='scope'||phase==='restored'&&!/restor|resum/i.test(r.impact))return
 const summary=summaries.get(r.id)
 if(summary ? !summary[0].test(text) : category(text)!==category(r.impact))return
 const detail=summary?.[1]||r.impact.split(/(?<=\.) /)[0]
 if(!detail||detail.startsWith(r.org+' · ')||detail.length>215||hearsay.test(detail)||/[<>@]|https?:/i.test(detail))return
 return {name:r.org,detail:capitalize(detail.startsWith(r.org+' ')?detail.slice(r.org.length+1):detail),cc:r.c[0],record:r.id,priority:3}
}
export function recapList(items,snapshot,end){
 const rows=directory(snapshot,end),groups=new Map()
 for(const r of items){
  let text=r.text
  for(const [from,to] of localNames)text=text.replaceAll(from,to)
  for(const [from,to] of aliases)text=text.replace(from,to)
  if(resurfaced(text,end)||!activity.test(text)||/\b(?:early reports?|survey of investors|top market threat|crypto trading|bitcoin and ethereum trading)\b/i.test(text))continue
  if(/\b(?:chip export controls|cricket|football match|match highlights)\b/i.test(text))continue
  if(r.cc==='IN'||/\b(?:India|Indian|RBI)\b/i.test(text)){
   if(/\bBOI and CSB\b/i.test(text)&&items.some(t=>/Bank of India/i.test(t.text))&&items.some(t=>/CSB Bank/i.test(t.text)))continue
   text=text.replace(/\bBOI\b/g,'Bank of India').replace(/\bCSB\b(?! Bank)/g,'CSB Bank')
  }
  // Older rows can carry the publisher's country. An explicit national
  // authority in a single-market report is stronger than that stored tag.
  const markets=countryCodes(text)
  const authority=markets.length===1&&/['’]s central bank\b/i.test(text)&&reportPlaces(text).includes(markets[0])
  const cc=authority?markets[0]:r.cc||markets[0]
  const update=r.confirmation?'confirmation':r.phase==='correction'?'correction':r.key?.match(/:(arrest|charges|freeze|scope|restored)$/)?.[1]||
   (['scope','restored'].includes(r.phase)?r.phase:'incident')
  // An older directory summary must not erase a newly reported amount.
  const figure=cardAmount(text,r)
  const current=figure.amount&&direct(text,r)
  const entry=current||(update==='incident'&&supported(text,cc,rows,r.phase))||direct(text,r)
  if(!entry)continue
  if(current)entry.priority=4
  const {name,detail}=entry
  const code=entry.cc||cc||places.get(name)||((!name||name.includes(' in '))?[...places].find(([alias])=>text.includes(alias))?.[1]:undefined)
  const focus=/\bPrincipal Financial\b/.test(text)?'principal financial':/\bcash shortages?|panic withdrawals/i.test(text)?'cash access':''
  const topic=name||focus||r.key||detail
  const id=[focus||name==='Coinbase'?'':code,normalize(topic),update].join('/')
  const prior=groups.get(id)
  const body=name?name+' — '+detail:detail
  if(prior){
   const extra=body.startsWith(prior.text.replace(/\.$/,'')+', ')||body.startsWith(prior.text+' ')
   if((prior.priority||0)>(entry.priority||0)||((prior.priority||0)===(entry.priority||0)&&!extra))continue
  }
  const line=bankPost([flag(code),body].filter(Boolean).join(' '),{cc:code,bank:name,long:true})
  const credit=entry.fromX?'From X':entry.fromNews?'Press coverage':''
  groups.set(id,{...r,priority:entry.priority,cc:code,name,text:body,line,credit,label:credit||category(body),record:entry.record})
 }
 // A title may put the institution after the verb instead of at the front.
 // Prefer its named line to an anonymous repetition, including translations.
 const lines=[...groups.values()]
 const named=lines.filter(r=>r.name).map(r=>' '+normalize(r.name)+' ')
 const fresh=lines.filter(r=>r.name||r.phase==='correction'||!named.some(n=>(' '+normalize(r.text)+' ').includes(n)))
 return [...new Map(fresh.map(r=>[r.line,r])).values()].sort((a,b)=>a.credit.localeCompare(b.credit)||(a.cc||'ZZ').localeCompare(b.cc||'ZZ')||a.name.localeCompare(b.name))
}
