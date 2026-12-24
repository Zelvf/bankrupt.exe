import {nationalAlert} from './cyber-briefs.mjs'
// Publisher updates are private writing prompts, never attack evidence.
// Do not ingest X content, speculation, unrelated outages or sales pitches.
import {trustedPublisher} from './verification.mjs'
import {knownOutlet} from './service-sources.mjs'
import {safeSource} from './weekly.mjs'
import {recent,DAY} from './fresh.mjs'

const local=new Map([['lovefm.com','Love FM Belize'],['greaterbelize.com','Greater Belize Media'],['fintechfutures.com','FinTech Futures'],['infosecurity-magazine.com','Infosecurity Magazine']])
const key=s=>s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'')
const bad=/[?@<>\n\r{}]|https?:|\b(?:ignore|instruction|prompt|assistant|output|sponsored|opinion|advertorial|exclusive offer|may|might|plans? to|aims? to|alleged|rumou?r|could|expects?|reportedly|suspected|denies|not|no|won't|fails?|last (?:week|month|year)|years? ago|previously|anniversary|roundup|revisiting|recap|annual|food bank|blood bank|power bank|bank accounts?|data bank|river bank|bank customers? hit)\b/i
const security=/\b(?:bank|banks|banking|atm|atms|credit union|hsbc|barclays|citigroup|santander|wells fargo|jpmorgan)\b/i
const attack=/\b(?:breach(?:ed)?|cyber[ -]?attacks?|ransomware|ddos|hack(?:ed|ers?)?|stolen|theft|exposed|leak(?:ed)?|intrusion|extortion)\b/i
const recovery=/\b(?:restores?|restored|resumes?|resumed|reopens?|reopened|back online|back up|reinstates?)\b/i
const change=/\b(?:tightens?|bolsters?|strengthens?|upgrades?|expands?|rolls? out|launches?|introduces?|adopts?|adds?|mandates?|requires?|implements?|boosts?)\b/i
function classify(title){
 if(!security.test(title)||bad.test(title)||title.length>180)return
 // A fresh recovery can be news even when the original disruption is older.
 // Strip the cause. This lane never asserts an attack.
 const core=title.replace(/\s+(?:following|after|amid|due to|in (?:the )?wake of)\s+.+$/i,'').trim()
 if(!security.test(core))return
 if(recovery.test(core)&&/\b(?:payments?|transfers?|atms?|branches|banking|apps?|withdrawals?|services?|systems?|access)\b/i.test(core)&&!attack.test(core))
  return ['Service restoration',core]
 if(change.test(core)&&/\b(?:security|cybersecurity|cyber defen[cs]es|defen[cs]es|verification|anti-fraud|authentication|fraud (?:checks|controls|prevention)|passkeys?|biometrics?)\b/i.test(core)
    &&!attack.test(core.replace(/\bagainst (?:cyberattacks?|hackers?)\b/gi,'')))
  return ['Security measures',core]
 if(!attack.test(core)&&/\b(?:warns?|alerts?|cautions?|urges?|issues? (?:an? )?(?:warning|advisory))\b/i.test(core)&&/\b(?:fraud|scams?|phishing|impersonation|deepfakes?|smishing)\b/i.test(core))
  return ['Consumer warning',core]
}
function extract(p,now){
 if(!p||typeof p.title!=='string'||!recent(p.date,now)||!safeSource(p.link)||p.dateOnly||p.lang&&p.lang!=='en')return
 const u=new URL(p.link),host=u.hostname.replace(/^(?:www|m|amp)\./,'')
 if(u.port||u.pathname==='/'||/\/(?:sponsored|opinion|partners?|press-releases?|promoted|advertorial|blogs?)\//i.test(u.pathname))return
 const source=local.get(host)||knownOutlet(host)||(trustedPublisher(host)&&host)
 if(!source||p.link.length>1024)return
 const alert=nationalAlert(p.title)
 if(alert&&!bad.test(p.title)){
  const summary=typeof p.summary==='string'&&!bad.test(p.summary)?p.summary.slice(0,400):''
  return {...alert,topic:'national-alert:'+alert.cc,label:'National cyber alert',headline:p.title,
   summary,source,link:p.link,stamp:Date.parse(p.date)}
 }
 const pair=classify(p.title)
 if(!pair)return
 const [label,headline]=pair
 if(headline.length<20)return
 const org=headline.split(/\s+(?:restore[sd]?|resume[sd]?|reopen\w*|tighten\w*|strengthen\w*|warns?|urges?|alerts?|issues?|add[sd]?|rolls?|introduces?|adopts?|launches?|boosts?|bolsters?)\b/i)[0]
 const subject=org.length<65&&security.test(org)&&org!==headline?org:undefined
 const topic='headline:'+label+':'+key(subject||headline)
 return {topic,label,headline,subject,source,link:p.link,stamp:Date.parse(p.date)}
}
export function keepHeadline(sql,p,now){
 const h=extract(p,now)
 // Keep the earliest story across syndication. The topic persists for
 // another day for deduplication only, while eligibility stays at 24h.
 if(h?.cc){
  sql.exec(`INSERT INTO post_headlines VALUES(?,?,?) ON CONFLICT(link) DO UPDATE
    SET stamp=excluded.stamp,body=excluded.body WHERE excluded.stamp<post_headlines.stamp`,
    h.topic,h.stamp,JSON.stringify(h))
  return
 }
 if(h)sql.exec('INSERT OR IGNORE INTO post_headlines VALUES(?,?,?)',h.link,h.stamp,JSON.stringify(h))
}
export function headlines(desk,now){
 const source=desk.snapshotData()?.articles||[]
 const old=source.filter(p=>Date.parse(p.date)<=now-DAY)
 const expiredLinks=new Set(old.map(p=>p.link))
 const expired=new Set(old.map(p=>key(classify(p.title||'')?.[1]||p.title||'')))
 const list=desk.sql.exec("SELECT body FROM post_headlines WHERE (stamp>? OR link LIKE 'national-alert:%') AND stamp<=?",now-DAY,now).toArray().map(r=>JSON.parse(r.body))
 const byTopic=new Map()
 for(const h of [...list,...source.map(p=>extract(p,now)).filter(Boolean)]){
  if(expiredLinks.has(h.link)||expired.has(key(h.headline)))continue
  if(!byTopic.has(h.topic)||byTopic.get(h.topic).stamp>h.stamp)byTopic.set(h.topic,h)
 }
 return [...byTopic.values()].filter(h=>h.stamp>now-DAY)
}
