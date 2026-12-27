import {initLossNotices,recordArkeaNotice} from './arkea-notice.mjs'
import {validPlaces} from './report-places.mjs'
import {earlyCandidate} from './early-x.mjs'
import {immediateReport} from './x-priority.mjs'
import {initAccess,saveAccess} from './account-access.mjs'
import {marketSummary} from './market-brief.mjs'
import {handleOf,verifiedSource,institutional} from './source-identity.mjs'
import countries from './public/countries.json' with {type:'json'}
import {flag} from './cyber-briefs.mjs'
import {sectors} from './finance-coverage.mjs'
import {quoteButton,quoteComment,quoteSection} from './quote-comment.mjs'
// The private service supplies categories, source IDs and a bounded original draft.
// The receiver controls all links, labels, buttons and destinations.
import {formatDraft} from './draft-format.mjs'
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {bankAccounts} from './x-rules.mjs'
const known=new Set([...banks.map(b=>b[0]),...researchBanks.map(b=>b[0]),...bankAccounts.values(),'Crédit Mutuel Arkéa'])
const types=new Set(['Ransomware','Theft','Data exposure','Disruption','Cyber incident','Service notice','Investigation','Sector context'])
const lanes=new Set(['Bank lead','Context','Financial services','Service notice','Check claim','Possible update','Unverified lead'])
const aiClaims=new Set(['AI disputed','Possible defensive AI','AI mentioned · unverified'])
const id=s=>typeof s==='string'&&/^[1-9]\d{0,21}$/.test(s)
const day=86400000
export function initAlerts(sql){
 initAccess(sql)
 initLossNotices(sql)
 sql.exec('CREATE TABLE IF NOT EXISTS urgent_copy(post TEXT PRIMARY KEY,gid TEXT,body TEXT,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS alert_copy(gid TEXT PRIMARY KEY,body TEXT,seen INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS research_alerts(gid TEXT PRIMARY KEY, post TEXT UNIQUE, seen INTEGER, note TEXT)')
}
export function queueAlerts(sql,items,now=Date.now(),priorityOnly=false){
 if(!Array.isArray(items)||items.length>25)throw Error('Invalid batch')
 const accepted=[]
 sql.exec('DELETE FROM urgent_copy WHERE stamp<=?',now-3600000)
 sql.exec('DELETE FROM access_reports WHERE stamp<=?',now-day)
 sql.exec('DELETE FROM alert_copy WHERE seen<?',now-day)
 sql.exec('DELETE FROM research_alerts WHERE seen<?',now-day)
 for(const item of items){
  if(!item||!id(item.post)||!id(item.gid)||!Number.isSafeInteger(item.seen)||item.seen<now-day||item.seen>now+30000||!types.has(item.kind)||!lanes.has(item.lane))continue
  if(item.access!==undefined){
   if(!priorityOnly&&saveAccess(sql,item,now))accepted.push(item.gid)
   continue
  }
  const market=item.market
  if(market&&(!marketSummary(market)||item.kind!=='Sector context'||item.lane!=='Context'||item.bank||item.sector||item.disclosure||item.cc||item.copy?.text!==marketSummary(market).text))continue
  const cc=item.spectator===true&&item.kind==='Sector context'&&item.lane==='Context'&&flag(item.cc)?item.cc:undefined
  const published=Number.isSafeInteger(item.published)&&item.published<=item.seen?item.published:undefined
  const finance=item.lane==='Financial services'
  if(finance&&(!sectors.has(item.sector)||item.bank||item.disclosure))continue
  const bank=!finance&&known.has(item.bank)?item.bank:undefined
  const sector=finance?item.sector:undefined
  const caution=finance?'Financial services report. Check the source before posting.':item.lane==='Check claim'?'The claim is disputed. Check the original statement.':
   item.lane==='Service notice'?'A service notice alone does not confirm an attack.':
   item.lane==='Context'?'Sector news. No individual incident confirmed.':
   item.lane==='Possible update'?'Possible follow-up to an earlier incident. Verify before sharing.':
   'Check the source before sharing. The scope and cause are unconfirmed.'
  const authorType=institutional(item.authorType)&&handleOf(item.byline)?item.authorType:undefined
  const trusted=verifiedSource(item.byline)||(authorType||bankAccounts.has(item.byline)?handleOf(item.byline):undefined)
  const note=[(trusted?'Verified source · @'+trusted:'Unverified X lead')+' · '+(countries[cc]?.[0]||sector||bank||'Bank unidentified'),item.kind+(aiClaims.has(item.ai)?' · '+item.ai:''),caution].join('\n')
  const added=priorityOnly?item:sql.exec('INSERT OR IGNORE INTO research_alerts VALUES(?,?,?,?) RETURNING gid',item.gid,item.post,item.seen,note).toArray()[0]
  if(added&&formatDraft(item.copy)){
   const {label,reason,text}=item.copy
   const reporter=bank&&bankAccounts.get(item.reporter)===bank?item.reporter:
    item.spectator&&item.reporter==='spectatorindex'?'spectatorindex':undefined
   const byline=trusted||(item.byline==='spectatorindex'||item.byline==='DarkWebInformer'?handleOf(item.byline):undefined)
   const original=trusted&&item.original===true||undefined
   const edited=item.edited===true
   if(edited&&published&&item.lane!=='Check claim'&&(!priorityOnly||original))
    recordArkeaNotice(sql,text,'https://x.com/i/status/'+item.post,published,now)
   const citation=typeof item.citation==='string'&&item.citation.length<512?item.citation:undefined
   const reportCountries=!market&&!cc&&Array.isArray(item.reportCountries)?validPlaces(item.reportCountries):undefined
   const body=JSON.stringify({label,reason,text,kind:item.kind,lane:item.lane,bank,sector,cc,reportCountries,published,reporter,citation,byline,authorType,original,edited,market,spectator:item.spectator===true,ai:aiClaims.has(item.ai)?item.ai:undefined})
   if(!priorityOnly)sql.exec('INSERT INTO alert_copy VALUES(?,?,?)',added.gid,body,item.seen)
   // Keep the trusted author's own reviewed copy even when a different account
   // broke the story first. This never replaces the first public feed record.
   if(original&&edited&&immediateReport(earlyCandidate({gid:item.gid,post:item.post,body},now),now))
    sql.exec('INSERT OR IGNORE INTO urgent_copy VALUES(?,?,?,?)',item.post,item.gid,body,published)
  }
  accepted.push(item.gid)
 }
 return accepted
}
export function nextAlert(sql,chat,prefix,since,now){
 const r=sql.exec("SELECT a.* FROM research_alerts a LEFT JOIN tg_delivery t ON t.id=(?||a.gid) WHERE a.seen>=? AND a.seen<=? AND NOT EXISTS (SELECT 1 FROM v_signals WHERE link='https://x.com/i/status/'||a.post) AND NOT EXISTS (SELECT 1 FROM v_case_social WHERE post=a.post) AND (t.id IS NULL OR t.state='retry') ORDER BY a.seen,a.gid LIMIT 1",prefix+'research:',since,now).toArray()[0]
 if(!r)return
 const url='https://x.com/i/status/'+r.post
 const row=sql.exec('SELECT body FROM alert_copy WHERE gid=?',r.gid).toArray()[0]
 const copy=row&&JSON.parse(row.body)
 const draft=copy&&formatDraft(copy)
 if(copy?.cc&&draft&&flag(copy.cc)){
  const brief=flag(copy.cc)+' '+copy.text
  const text=['Unverified X report · @spectatorindex',brief,'National cyber alert · No bank attack established',url].join('\n\n')
  return {id:prefix+'research:'+r.gid,body:{chat_id:chat,text,allow_paid_broadcast:false,link_preview_options:{is_disabled:false,url},
   reply_markup:{inline_keyboard:[[{text:'Copy draft',copy_text:{text:brief}},{text:'View original on X',url}]]}}}
 }
 const comment=draft?.mode==='quote'?quoteComment(copy):null
 const original={text:'View original on X',url}
 const advice=comment?quoteSection(comment):draft&&'Post standalone · '+draft.why
 const heading=copy?.sector?'Unverified X lead · '+copy.sector+'\nCheck the source before posting.':'Unverified X lead · Check the source before posting.'
 const text=draft?[heading+(copy?.spectator?' · @spectatorindex':''),draft.tweet,advice,url].join('\n\n'):r.note+'\n\n'+url
 const buttons=comment?[quoteButton(comment),original]:draft?[{text:'Copy draft',copy_text:{text:draft.tweet}},original]:[original,{text:'Copy note',copy_text:{text:r.note}}]
 return {id:prefix+'research:'+r.gid,body:{chat_id:chat,text,allow_paid_broadcast:false,link_preview_options:{is_disabled:false,url,show_above_text:false},
  reply_markup:{inline_keyboard:comment?[buttons,[{text:'Copy summary',copy_text:{text:draft.tweet}}]]:[buttons]}}}
}
