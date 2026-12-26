import countries from './public/countries.json' with {type:'json'}
import {flag} from './cyber-briefs.mjs'
import {bankCountry,directory} from './story-topic.mjs'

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

// Resolve the location from the report first. Names are a fallback when a
// publisher omitted the country. Never mine article URLs for bank names.
const bankWords=/\b(?:banks?|banking|banca|banco|banque|credit union|savings and loan|building society)\b|銀行|银行/iu
const extra=[
 ['Japan Post Bank','JP','ゆうちょ銀行','郵貯銀行'],['Shinsei Bank','JP'],['Hachijuni Nagano Bank','JP'],
 ['Bank of Baroda','IN'],['Keystone Bank','NG'],['Crédit Mutuel Arkéa','FR'],['Banco Credibom','PT'],
 ['Kutxabank','ES'],['North Dallas Bank & Trust','US'],['JPMorgan Chase','US','Chase'],
 ['Standard Chartered Bank Korea','KR'],['ICBC London','GB'],['Banco Caja Social','CO']
]
const bankNames=[...directory,...extra].filter(([org])=>org!=='Moneris')
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
function buildNames(list){
 const names=new Map()
 for(const [org,cc,...other] of list){
  if(!countries[cc])continue
  for(const alias of [org,...other]){
   if(!alias||alias.length>90||/^(boi|interbank)$/i.test(alias))continue
   const key=alias.toLowerCase()
   names.set(key,names.has(key)&&names.get(key)!==cc?null:cc)
  }
 }
 const words=[...names.keys()].sort((a,b)=>b.length-a.length).map(escaped)
 const pattern=new RegExp('(?<![\\p{L}\\d_])(?:'+words.join('|')+')(?![\\p{L}\\d_])','giu')
 return {names,pattern}
}
const standard=buildNames(bankNames)
export function locationIndex(events){
 const local=[]
 for(const r of events){
  if(r.c?.length===1&&typeof r.org==='string'&&r.org.length>=4&&bankWords.test(r.org)&&!/[|,;]|\b(?:and|several|multiple|unnamed|various)\b/i.test(r.org))local.push([r.org,r.c[0]])
 }
 return local.length?buildNames([...bankNames,...local]):standard
}
const iconCodes=new Map(Object.keys(countries).filter(k=>flag(k)).map(k=>[flag(k),k]))
const lengthX=s=>Array.from(s.replace(/https?:\/\/\S+/g,'x'.repeat(23))).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
export function locationLabel(cc){
 return countries[cc]&&flag(cc)?flag(cc)+' '+countries[cc][0]:''
}
export function bankPost(copy,{cc,bank,index=standard,long=false}={}){
 const text=copy.replace(/https?:\/\/\S+|@\w+/g,m=>' '.repeat(m.length))
 const matches=[...text.matchAll(index.pattern)].filter(m=>{
  if(/^chase$/i.test(m[0])&&(!/Chase/.test(m[0])||/police chase|chase down|to chase/i.test(text)))return false
  if(/^sbi$/i.test(m[0])&&/sbi (?:neo|life|securities|sumishin)/i.test(text))return false
  return index.names.get(m[0].toLowerCase())
 })
 if(!matches.length&&!bank&&!bankWords.test(text))return withFlags(copy,cc)
 const explicit=[...new Set([...text.matchAll(indicators)].map(m=>iconCodes.get(m[0])).filter(Boolean))]
 const inferred=matches.map(m=>index.names.get(m[0].toLowerCase()))
 const multiple=new Set(inferred).size>1
 const places=countryCodes(text)
 // On a multi-country story keep each label next to its institution.
 if(multiple){
  // Replace a legacy leading icon with the bank-level labels below.
  const seen=new Set()
  let offset=0,out=''
  for(const m of matches){
   const code=index.names.get(m[0].toLowerCase())
   if(seen.has(code))continue
   seen.add(code)
   const end=m.index+m[0].length
   out+=copy.slice(offset,end).replace(indicators,'')+' ('+locationLabel(code)+')'
   offset=end
  }
  out=(out+copy.slice(offset)).trimStart()
  if(long||lengthX(out)<=280)return out
  for(const code of seen)out=out.replace('('+locationLabel(code)+')','('+flag(code)+' '+code+')')
  if(lengthX(out)<=280)return out
 }
 const code=locationLabel(cc)?cc:explicit.length===1?explicit[0]:
  places.length===1?places[0]:inferred[0]||bankCountry(bank)
 if(!locationLabel(code)||multiple)return withFlags(copy,cc)
 const icon=flag(code),label=locationLabel(code)
 if(copy.includes(label+' · ')||copy.includes(label+'\n\n'))return copy
 const original=copy.replace(icon,'').replace(/ +\n/g,'\n').replace(/\n +/g,'\n').trim()
 const make=prefix=>{
  const m=original.match(/^🚨 (?:EARLY REPORT|BREAKING|UPDATE|ALERT)\n\n/u)
  if(m)return m[0].trim()+' '+prefix+'\n\n'+original.slice(m[0].length)
  return original.startsWith('🚨 ')?'🚨 '+prefix+' · '+original.slice(3).trim():prefix+' · '+original
 }
 const full=make(label)
 if(long||lengthX(full)<=280)return full
 const compact=make(icon+' '+code)
 return lengthX(compact)<=280?compact:withFlags(copy,code)
}
