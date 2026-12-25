import countries from './public/countries.json' with {type:'json'}
import {flag} from './cyber-briefs.mjs'
import {bankCountry} from './story-topic.mjs'

// Prefer report metadata. Never use a URL, outlet handle or the word "us".
const keys=new Map(Object.entries(countries).filter(([cc])=>!['GE','JO','TD','TR','TO'].includes(cc)).map(([cc,[name]])=>[name.toLowerCase(),cc]))
for(const [cc,list] of Object.entries({
 GB:'british|britain|uk|u.k', US:'united states of america|u.s|u.s.a|usa',
 IN:'indian',GR:'greek',CN:'chinese',KH:'cambodian',JP:'japanese',KR:'south korean',TW:'taiwanese',CA:'canadian',
 SG:'singaporean',MY:'malaysian',NG:'nigerian',BD:'bangladeshi',DE:'german',FR:'french',IT:'italian',ES:'spanish',
 AU:'australian',UA:'ukrainian',RU:'russian',PK:'pakistani',PH:'philippine',BR:'brazilian',NL:'dutch',
 IR:'iranian',IL:'israeli',EG:'egyptian',AR:'argentine|argentinian',ID:'indonesian',HK:'hong kong',MX:'mexican',ZA:'south african',NZ:'new zealand',SE:'swedish',IE:'irish',PL:'polish',KE:'kenyan',TH:'thai',BE:'belgian',AE:'uae',CH:'swiss',AT:'austrian',PT:'portuguese',TR:'turkish',VN:'vietnamese',SA:'saudi'
}))for(const name of list.split('|'))keys.set(name,cc)
const matchPlaces=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+[...keys.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\p{N}_])','giu')
const indicators=/\p{Regional_Indicator}{2}/gu
export function countryCodes(copy,cc){
 if(typeof copy!=='string')return []
 const text=copy.replace(/https?:\/\/\S+|@\w+|\nFrom \w+ on X\s*$|\b(?:France 24|Times of India|India Today|China Daily|South China Morning Post|Bank of America Merrill Lynch)\b/gi,' ')
 const result=new Set(flag(cc)?[cc]:[])
 for(const m of text.matchAll(matchPlaces))result.add(keys.get(m[0].toLowerCase()))
 if(/\bUS\b/.test(text))result.add('US')
 for(const [code,re] of [['TR',/\bTurkey\b/],['JO',/\b(?:Jordanian|(?:in|of|across) Jordan|Jordan’s banks)\b/],['TD',/\b(?:in|of|across) Chad\b/],['GE',/\b(?:Georgia’s|Georgian|Bank of Georgia)\b/],['TO',/\bTonga\b/]])if(re.test(text))result.add(code)
 if(!result.size&&!text.match(indicators))result.add(bankCountry(text))
 return [...result].filter(c=>flag(c))
}
export function withFlags(text,cc){
 const icons=countryCodes(text,cc).map(flag).filter(icon=>!text.includes(icon)).join('')
 if(!icons)return text
 const marker=text.match(/^🚨 (?:EARLY REPORT|MARKET WATCH|BREAKING|UPDATE|ALERT)\b|^🚨/u)?.[0]
 return marker?marker+' '+icons+text.slice(marker.length):icons+' '+text
}
export const postIdentity=t=>t.replace(indicators,'').trim().replace(/\s+/g,' ')
