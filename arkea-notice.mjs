import {cardAmount} from './art/amount.mjs'

// A request for an update on one case. Only newly reviewed evidence enters
// here. This path cannot publish to X, modify the ledger or enable drafts.
export function initLossNotices(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS owner_loss_notices(id TEXT PRIMARY KEY,stamp INTEGER,amount TEXT,link TEXT)')
}
const bank=/\barkea\b/i
const attack=/\b(?:cyber[ -]?(?:attack|attaque|heist|incident)|heist|hack(?:ed|ing)?|unauthori[sz]ed transfers?|piratage|cyberbraquage|virements? frauduleux)\b/i
const exclude=/\b(?:unconfirmed|unverified|estim\w*|preliminary|provisional|provisoire|environ|initial\w*|not|never|deni\w*|disputed|claims?|alleg\w*|rumou?r\w*|might|could|would|may|pas|aucun|pourrait|aurait|dement\w*|another|(?:new|second|another) (?:cyber[ -]?)?attack|separate|different|nouvelle attaque|recovered|seized|frozen|ransom|fine|reimburs\w*|recuper\w*|rancon)\b|[?]/i
const speaker=/\b(?:arkea|the bank|(?:paris |french )?prosecutors?|le parquet(?: de paris)?|la banque) (?:(?:has|have|a|ont|reportedly|officially|now) )*confirm(?:s|ed|e|ent)?\b/i
const loss=/\b(?:loss(?:es)?|lost|stolen|stole|theft|pertes?|prejudice|derobe\w*|detourne\w*)\b/i
export function arkeaLoss(raw){
 if(typeof raw!=='string'||!/ark[eé]a/i.test(raw))return
 const text=raw.normalize('NFD').replace(/\p{M}/gu,'').replace(/https?:\/\/\S+/g,'')
  .replace(/\bmillions?\s+d['’]euros?\b/gi,'million euros').replace(/\s+/g,' ')
 const current=text.replace(/(?:, | )?(?:up |down |revised )?from (?:an?|the) (?:initial|previous|earlier) estimate of (?:€|EUR\s*)[\d,.]+(?:\s*(?:million|billion|mn|bn|m|b)\b)?/gi,'')
 if(!bank.test(current)||!attack.test(current)||exclude.test(current))return
 const total=cardAmount(current)
 if(total.currency!=='EUR'||total.qualifier&&total.qualifier!=='REPORTED')return
 for(const line of current.split(/(?<=[.!?])\s+|[,;]\s+|\s+(?:but|while|however|mais|and|et)\s+/i)){
  const match=speaker.exec(line)
  if(!match)continue
  const statement=line.slice(match.index+match[0].length).split(/\b(?:after|despite|following|apres)\b/i)[0]
  if(/\b(?:reported|potential|earlier|anticipated|possible|projected|expected)\b/i.test(statement))continue
  if(loss.test(statement)&&cardAmount(statement).value===total.value)return total
 }
}
export function recordArkeaNotice(sql,text,link,stamp,now){
 if(!Number.isSafeInteger(stamp)||stamp<=now-86400000||stamp>now||!link?.startsWith('https://')||link.length>1024)return
 const loss=arkeaLoss(text)
 if(!loss)return
 sql.exec('INSERT OR IGNORE INTO owner_loss_notices VALUES(?,?,?,?)','loss:B_arkea:EUR:'+loss.value,stamp,loss.amount,link)
}
export function nextLossNotice(sql,chat,since,now){
 const r=sql.exec("SELECT n.* FROM owner_loss_notices n LEFT JOIN tg_delivery t ON n.id=t.id WHERE n.stamp BETWEEN ? AND ? AND (t.id IS NULL OR t.state='retry') ORDER BY n.stamp DESC LIMIT 1",since,now).toArray()[0]
 if(!r)return
 const text='Bankrupt.exe · Crédit Mutuel Arkéa\n\nA new report says the cyberattack loss was confirmed at '+r.amount+'. The bank previously estimated a €100M impact on earnings.'
 return {id:r.id,body:{chat_id:chat,text,allow_paid_broadcast:false,link_preview_options:{is_disabled:true},
  reply_markup:{inline_keyboard:[[{text:'Check source',url:r.link}]]}}}
}
