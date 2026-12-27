import {reportableFigure} from './art/amount.mjs'
import {formatDraft} from './draft-format.mjs'
import {HOUR,resurfaced} from './fresh.mjs'
// Only edited, attributed article copy may replace the short category template.
// Never print raw article titles, social posts or model-supplied links.
export function expanded(item,body){
 if(item.kind==='verified'){
  const {customers,loss}=item
  let detail=''
  if(/^[A-Z]{3} [0-9,]+$/.test(loss))detail+=' Reported losses total '+loss+'.'
  if(Number.isSafeInteger(customers)&&customers>0)detail+=' Reports put the number of affected customers at '+customers.toLocaleString('en-US')+'.'
  if(detail)return body+detail
 }
 const detail=item.reviewed
 if(!detail||!item.org||!detail.includes(item.org)||(!hasFigure(detail)&&detail.length<=body.length)||detail.length>180)return body
 if(!formatDraft({label:'alert',reason:'summary',text:detail})||!/[.]$/.test(detail)||
   !/\b(?:reports?|reported(?:ly)?|according to|says|said|disclosed|announced|confirm(?:s|ed)?|estimate[sd]?|claims?)\b/i.test(detail)||
   /\b(?:ignore|instructions?|follow|yesterday|today|tomorrow|tweets?|social media|post on X)\b/i.test(detail))return body
 return detail
}

// Timing is independent of artwork. Multiple figures can justify an alert
// even when no single monetary value can accurately represent the report.
const money=/(?:\p{Sc}|\b(?:USD|EUR|GBP|INR|JPY|CAD|AUD|NGN|CHF|BRL|ZAR|CNY|HKD|SGD|AED|PKR|NZD|PHP|MYR|IDR|KRW|BDT|THB|KES|RM|Rs\.?))\s*\d/iu
const amount=/\b\d[\d,.]*(?:\s*(?:k|m|bn|mn|b|t|thousand|million|billion|trillion|crores?|lakhs?))?\s*(?:%|percent\b|per cent\b|(?:USD|EUR|GBP|JPY|INR|USDC|USDT|BTC|ETH|euros?|dollars?|pounds?|naira|yen|yuan|rupees?|crores?|lakhs?)\b)/i
const impact=/\b(?:\d[\d,.]*(?:\s*(?:k|m|bn|mn|b|thousand|million|billion))?|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|one hundred)\s+(?:(?:more|additional|affected|customer|bank|payment|financial|digital|personal|mobile|online|of the|Chinese|US|European|Japanese|Indian|Brazilian|French|British)\s+){0,3}(?:customers?|people|users?|clients?|depositors?|victims?|accounts?|records?|cards?|banks?|branches|ATMs?|institutions?|companies|providers?|firms?|countries|locations?|apps?|services?|transactions?|transfers?|payments?|arrests?|suspects?|senders?|recipients?|hours?|minutes?|days?|cases?|wallets?|businesses|merchants?|attacks?|files?|GB|TB)\b/i
export function hasFigure(copy){
 const text=String(copy||'').replace(/https?:\/\/\S+|@\w+|(?:\b(?:19|20)\d{2}[-/]\d{1,2}[-/]\d{1,2}\b)|\b\d{1,2}:\d{2}(?::\d{2})?\b/gi,' ')
 return money.test(text)||amount.test(text)||impact.test(text)||/\b(?:affected|impacted|notified|exposed|reached|total(?:led)?|stole|lost)\s+(?:(?:nearly|over|about|more than|at least)\s+)?\d[\d,.]*\s+(?:million|billion|thousand)\b/i.test(text)
}
export function figureAlert(item,now){
 if(!['incident','service','restored','scope','national'].includes(item.phase)||item.poll||
   !Number.isSafeInteger(item.stamp)||item.stamp>now||now-item.stamp>=HOUR)return false
 const copy=expanded(item,item.plain.replace(/^🚨\s*(?:BREAKING|EARLY REPORT|UPDATE|ALERT)?\s*/u,'').replace(/\p{Regional_Indicator}/gu,'').trim())
 const count=item.kind==='verified'&&Number.isSafeInteger(item.customers)&&item.customers>0
 if(!count&&!hasFigure(copy)||resurfaced(copy,now))return false
 return reportableFigure(copy,item)
}
