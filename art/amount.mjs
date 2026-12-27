// Read only the edited story. Never borrow a number from a URL, a different
// story, or the incident database. Ambiguous figures stay in the prose.
const empty=()=>({amount:'',qualifier:''})
const disputed=/\b(?:denies|denied|denial|disput\w*|conflicting|retract\w*|false|misleading|incorrect|wrong|correction|hoax|rumou?rs?|refut\w*|debunk\w*|ruled out|unclear|speculat\w*)\b/i
const singleSource=/\b(?:unconfirmed|unverified|unproven|claims?|claimed|alleg\w*|verification is pending|(?:not|never|yet to be) (?:independently )?(?:confirmed|verified)|could not be (?:independently )?(?:confirmed|verified))\b/i
const prohibited=/\b(?:hypothetical|simulation|for sale|seller|selling|asking price|auction|fabricated|invented|(?:did|does|has|had) not (?:lose|steal|pay|suffer|report)|never lost|not (?:the case|accurate|true|correct))\b|\bno evidence of (?:a )?(?=\p{Sc}|(?:USD|EUR|fraud|loss|theft)\b)/iu
// A link to an edited item's origin supports reporting a claim as a claim.
// This does not change whether the underlying loss is counted as confirmed.
export function reportableFigure(text,item={}){
 if(item.phase==='correction'||disputed.test(text)||prohibited.test(text))return false
 return !(item.unconfirmed||singleSource.test(text))||/^(?:post:[1-9]\d{0,21}|https:\/\/[^\s]+)$/.test(item.source)
}
const doubtful=/\b(?:no|not|never|without|could|may|might|possible|potential|suspected|attempt\w*|prevent\w*|blocked|avoided|between)\b|n['’]t\b/i
const bound=/\b(nearly|almost|around|about|approximately|roughly|just under|just over|more than|less than|at least|at most|up to|over|under|close to|as much as|as little as|in excess of|exceeding|above|below)\s*$/i
const currency='US\\$|A\\$|C\\$|HK\\$|S\\$|[€$£¥₹₦]|USD|EUR|GBP|INR|JPY|CAD|AUD|NGN|CHF|BRL|ZAR|CNY|HKD|SGD|AED|PKR|NZD|PHP|MYR|IDR|KRW|BDT|THB|KES'
const number=String.raw`(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(?:\s*(thousand|million|billion|trillion|crores?|lakhs?|bn|mn|[kmbt]))?`
const figures=new RegExp(String.raw`(?<![\p{L}\d])(?:(${currency})\s*${number}|${number}\s+(${currency}|euros?|pounds?|dollars?|rupees?|naira))(?![\p{L}\d]|[.,]\d)`,'giu')
const codes={'US$':'USD','A$':'AUD','C$':'CAD','S$':'SGD','HK$':'HKD','€':'EUR','£':'GBP','₹':'INR','₦':'NGN',
 EURO:'EUR',EUROS:'EUR',POUND:'GBP',POUNDS:'GBP',DOLLAR:'$',DOLLARS:'$',RUPEE:'INR',RUPEES:'INR',NAIRA:'NGN'}
const symbols={USD:'$',EUR:'€',GBP:'£','$':'$', '¥':'¥'}
const units={THOUSAND:'K',MILLION:'M',BILLION:'B',TRILLION:'T',MN:'M',BN:'B',CRORES:'CRORE',LAKHS:'LAKH'}
const powers={T:12,B:9,M:6,K:3,CRORE:7,LAKH:5}
function read(hit,line){
 const [,prefix,a,b,c,x,y,z,suffix]=hit
 const before=line.slice(0,hit.index),after=line.slice(hit.index+hit[0].length)
 if(doubtful.test(line)||/[~≈<>−\-+]\s*$|\d[.,'’]\s*$|\d\s*(?:to|[-–—])\s*$/i.test(before)||
    /^\s*(?:[-–—+%/]|['’]\d|\d|to\s+\d|trn\b|lacs?\b|cr\b|milliards?\b|billion\b|million\b)/i.test(after))return
 const iso=(prefix||suffix).toUpperCase(),currency=codes[iso]||iso
 const unit=(c||z||'').toUpperCase()
 let scale=units[unit]||unit
 const digits=(a||x).replaceAll(',',''),fraction=b||y||''
 let n=digits.replace(/\B(?=(\d{3})+(?!\d))/g,',')+fraction
 const value=Number(digits+fraction+'e'+(powers[scale]||0))
 if(!(value>0&&value<=Number.MAX_SAFE_INTEGER))return
 // Decimal shifts on the original digits keep the displayed figure exact.
 if(!scale&&!fraction){
  for(const [u,k] of [['T',12],['B',9],['M',6],['K',3]]){
   if(digits.length<=k)continue
   const decimals=digits.slice(-k).replace(/0+$/,'')
   if(decimals.length<=3&&(!decimals||k>3)){
    n=digits.slice(0,-k)+(decimals?'.'+decimals:'')
    scale=u
   }
   break
  }
 }
 const amount=(symbols[currency]||currency+' ')+n+(scale.length>1?' ':'')+scale
 if(amount.length>16)return
 const limit=before.match(bound)?.[1]?.replace(/\s+/g,' ').toUpperCase()
 const qualifier=limit||(/\bestimat(?:e|es|ed)\b/i.test(line)?'ESTIMATED':/\breported(?:ly)?\b/i.test(line)?'REPORTED':'')
 return {amount,qualifier,value,currency}
}
const limited=q=>q&&q!=='ESTIMATED'&&q!=='REPORTED'
export function cardAmount(copy,item={}){
 if(typeof copy!=='string')return empty()
 const text=copy.replace(/https?:\/\/\S+/gi,'')
 if(!reportableFigure(text,item)||/\b(?:amount|figure|loss|total|sum|number)\b.{0,40}\b(?:revised|reduced|inflated|incorrect)\b/i.test(text))return empty()
 let found
 for(const line of text.split(/\n+|(?<=[.!?])\s+/)){
  for(const hit of line.matchAll(figures)){
   const figure=read(hit,line)
   if(!figure||found&&(found.currency!==figure.currency||found.value!==figure.value))return empty()
   if(found&&limited(found.qualifier)&&limited(figure.qualifier)&&found.qualifier!==figure.qualifier)return empty()
   if(!found||!found.qualifier||limited(figure.qualifier))found=figure
  }
 }
 if(found&&!found.qualifier&&(item.unconfirmed||singleSource.test(text)||
   item.source&&item.kind!=='verified'&&!item.official&&!/\bconfirm(?:s|ed)?\b/i.test(text)))found.qualifier='REPORTED'
 return found||empty()
}
