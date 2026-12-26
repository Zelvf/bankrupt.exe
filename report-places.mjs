import names from './report-places.json' with {type:'json'}
import countries from './public/countries.json' with {type:'json'}

// Only use explicit geography. The author's identity, a link, a bank's HQ
// and a suspected attacker's origin are not evidence of the affected market.
const maxPlaces=Object.keys(countries).length
const words=new Map(Object.entries({...names,
 'uk':'GB','u.k.':'GB','britain':'GB','usa':'US','u.s.':'US','u.s.a.':'US','united states of america':'US',
 american:'US','u.s':'US','u.k':'GB','u.s.a':'US',indian:'IN',french:'FR',dutch:'NL',turkey:'TR',uae:'AE',saudi:'SA',argentinian:'AR',
 'south korean':'KR','north korean':'KP','czech republic':'CZ','côte d’ivoire':'CI',"côte d'ivoire":'CI', 'cote d’ivoire':'CI',
 '中國':'CN','台湾':'TW','臺灣':'TW','美国':'US','美國':'US','英国':'GB','英國':'GB','印度':'IN','韩国':'KR','韓國':'KR',
 'mainland china':'CN','中国大陆':'CN','中國大陸':'CN','中国香港':'HK','中國香港':'HK'
}))
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const keys=[...words.keys()].sort((a,b)=>b.length-a.length)
const cjk=k=>/^[\p{Script=Han}\p{Script=Hangul}]+$/u.test(k)
const pattern=new RegExp('(?<![\\p{L}\\p{M}\\d_])(?:'+keys.filter(k=>!cjk(k)).map(escape).join('|')+'|US)(?![\\p{L}\\p{M}\\d_])|'+keys.filter(cjk).join('|')+'|\\p{Regional_Indicator}{2}','giu')
const flagCode=s=>[...s].map(c=>String.fromCharCode(c.codePointAt(0)-127397)).join('')
const finance=/\b(?:banks?|banking|payment|financial|fintech|lenders?|transfers?|institutions?|wallets?|credit unions?|accounts?|exchanges?)\b/i
const actor=/^(?:['’]s)?(?:[\s-]+(?:based|backed|linked|state|sponsored|cyber|threat|ransomware|suspected|government|hacking|criminal|speaking|affiliated|nation))*(?:[\s-]+(?:hackers?|attackers?|actors?|criminals?|cybercriminals?|hacktivists?|groups?|gangs?|operatives?|spies|hacking teams?|media|journalists?|outlets?|researchers?))\b|^(?:的)?(?:黑客|駭客)/i
const origin=/(?:\b(?:attackers?|hackers?|actors?|gang|group|attack|attacks|threats?|malware|campaign)\b[^.!?\n]{0,35}\b(?:from|linked to|traced to|based in|originating in|associated with|attributed to)|\b(?:blamed on|attributed to|reported by|according to|backed by))\s+(?:the )?$/i
export function validPlaces(input){
 if(!Array.isArray(input)||input.length>maxPlaces)return []
 return [...new Set(input.filter(cc=>typeof cc==='string'&&/^[A-Z]{2}$/.test(cc)&&Object.hasOwn(countries,cc)))]
}
export function reportPlaces(copy){
 if(typeof copy!=='string')return []
 const text=copy.slice(0,12000).normalize('NFKC').replace(/https?:\/\/\S+|www\.\S+|@[\w_]+|\b(?:France 24|Times of India|India Today|China Daily|South China Morning Post|American Express|New Jersey|Indian Ocean|South China Sea|West Bank)\b/gi,' ')
 const out=new Set(),flags=new Set(),excluded=new Set()
 for(const m of text.matchAll(pattern)){
  const key=m[0].toLowerCase(),flag=/^\p{Regional_Indicator}/u.test(key)
  const cc=flag?flagCode(key):key==='us'?(m[0]==='US'?'US':null):words.get(key)
  if(!cc||!Object.hasOwn(countries,cc))continue
  const before=text.slice(Math.max(0,m.index-90),m.index),after=text.slice(m.index+m[0].length,m.index+m[0].length+90)
  if((actor.test(after)&&!/\b(?:in|across|throughout)\s*$/i.test(before))||(origin.test(before)&&!/^(?:['’]s)?\s+(?:banks?|banking|payment|financial|fintech|lenders?)\b/i.test(after))||/^(?:['’]s)?\s+(?:claims? responsibility|targets|attacks|hacks)\b/i.test(after)){
   excluded.add(cc);continue
  }
  if(/^(?:chad|georgia|jordan|turkey|tonga|jersey)$/i.test(key)&&!/\b(?:in|of|across|throughout|within|around)\s+$/i.test(before)&&!finance.test(after.slice(0,30))&&!/^['’]s\b/.test(after))continue
  if(cc==='GE'&&/\b(?:state of|US state of)\s+$/i.test(before))continue
  if(flag)flags.add(cc)
  else out.add(cc)
 }
 for(const cc of flags)if(!excluded.has(cc))out.add(cc)
 return [...out]
}
