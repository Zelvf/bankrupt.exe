// A short-lived public reading list. These rows never feed verification,
// notifications, forecasts, article generation or outbound publishing.
import {safeSource} from './weekly.mjs'
import {DAY} from './fresh.mjs'
import {canonical} from './incident.mjs'
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
const names=[...banks,...researchBanks].filter(([name])=>name!=='Interbank').sort(([a],[b])=>b.length-a.length)
const finance=/\b(?:banks?|banking|bancos?|banques?|banken|banca|credit unions?|payment (?:network|processor|system)|interbank|fintech|fintechs|building society|payments? platform|financial institutions?|bankowy|banku|банк\S*)\b|銀行|银行|은행|ธนาคาร|بنك|مصرف|बैंक|ব্যাংক|банка|διατραπεζ/iu
const incident=/cyber[ -]?(?:attack|incident|angriff|attaque)|ciberataque|attacco informatico|ransomware|DDoS|data (?:leak|breach|theft)|hack(?:ed|ers? (?:target|breach|steal))|security (?:breach|incident)|unauthori[sz]ed (?:access|transfers|transactions)|suspend(?:ed|s)? (?:online )?(?:banking|transfers)|brecha de datos|fuite de données|datenleck|vazamento de dados|siber saldırı|サイバー攻撃|不正アクセス|情報漏洩|网络攻击|網路攻擊|数据泄露|사이버 공격|해킹|кибератак|κυβερνοεπίθεση|هجوم إلكتروني|साइबर हमला|সাইবার হামলা/iu
const noise=/[<>@{}\p{C}]|https?:|www\.|\d{9,}|\b(?:sponsored|opinion|promoted|roundup|recap|simulation|drill|training|predictions?|could|how to|market size|food bank|blood bank|power bank|river bank|bank details|bank accounts?|banking trojan|giveaway|airdrop|subscribe|buy now)\b/iu
export function keepEarly(sql,item,now){
 const {link,title,date}=item
 const stamp=Date.parse(date)
 if(!(stamp>now-DAY&&stamp<=now)||item.dateOnly||!safeSource(link)||typeof title!=='string'||title.length<18||title.length>220||noise.test(title)||!incident.test(title))return
 const u=new URL(link),source=u.hostname.replace(/^www\./,'')
 if(u.port||u.pathname==='/'||!source.includes('.')||/(^|\.)(?:x\.com|twitter\.com|t\.co|t\.me|localhost|internal|local|\d+)$/i.test(source))return
 const match=names.find(([name])=>name.length>=4&&title.includes(name))
 if(!match&&!finance.test(title))return
 const body={link,title,source,date:new Date(stamp).toISOString(),unconfirmed:true,...(match?{cc:match[1],bank:true}:{})}
 sql.exec('INSERT OR IGNORE INTO early_reports VALUES(?,?,?)',canonical(link),stamp,JSON.stringify(body))
}
export function appendEarly(sql,updates,now){
 const known=new Set(updates.map(r=>canonical(r.link)))
 const evidence=sql.exec('SELECT link,stamp,body,matched FROM v_signals WHERE stamp>? AND stamp<=? ORDER BY stamp DESC',now-DAY,now).toArray()
 for(const row of evidence){
  if(!safeSource(row.link))continue
  const key=canonical(row.link)
  if(known.has(key))continue
  known.add(key)
  if(row.matched)continue
  const s=JSON.parse(row.body)
  if(!s.screened||!s.article?.title||s.article.dateOnly||s.article.link!==row.link)continue
  updates.push({link:row.link,date:new Date(row.stamp).toISOString(),title:s.article.title,cc:s.country,bank:true,
   source:s.article.source||new URL(row.link).hostname,unconfirmed:true})
 }
 for(const r of sql.exec('SELECT link,body FROM early_reports WHERE stamp>? AND stamp<=? ORDER BY stamp DESC',now-DAY,now).toArray()){
  if(!known.has(r.link))updates.push(JSON.parse(r.body))
 }
}
