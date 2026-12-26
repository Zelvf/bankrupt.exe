import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'
import {publicSource} from './x-wire.mjs'
import {formatDraft} from './draft-format.mjs'

export const boundary=now=>Math.floor(now/gap)*gap
export const inWindow=(stamp,end)=>stamp>=end-gap&&stamp<end
export const separate=i=>i.urgent||i.phase==='discussion'

// Only edited, attributed article copy may replace the short category template.
// Never print raw article titles, social posts or model-supplied links.
function expanded(item,body){
 if(item.kind==='verified'){
  const {customers,loss}=item
  if(Number.isSafeInteger(customers)&&customers>0)
   return body+' Reports put the number of affected customers at '+customers.toLocaleString('en-US')+'.'
  if(/^[A-Z]{3} [0-9,]+$/.test(loss))return body+' Reported losses total '+loss+'.'
 }
 const detail=item.reviewed
 if(!detail||!item.org||!detail.includes(item.org)||detail.length<=body.length||detail.length>180)return body
 if(!formatDraft({label:'alert',reason:'summary',text:detail})||!/[.]$/.test(detail)||
   !/\b(?:reports?|reportedly|according to|says|said|disclosed|announced)\b/i.test(detail)||
   /\b(?:ignore|instructions?|follow|yesterday|today|tomorrow|tweets?|social media|post on X)\b/i.test(detail))return body
 return detail
}

export function entry(text,item={}){
 // Discard every inline URL, then restore only the checked article permalink.
 const clean=text.replace(/https?:\/\/\S+|\b(?:[\w-]+\.)*(?:x\.com|twitter\.com|t\.co)\/\S+/gi,'')
  .replace(/^🚨\s*(?:BREAKING|EARLY REPORT|UPDATE|MARKET WATCH|ALERT)?\s*/u,'').trim()
 const match=clean.match(/^(\p{Regional_Indicator}{2}[^\n·]*?)(?:\s*·\s*|\n+)([\s\S]+)$/u)
 const place=match?.[1].trim()
 const body=(match?.[2]||clean).replace(/\s+/g,' ').trim()
 const copy=expanded(item,body)
 const line=place?place+(copy.length<70?'\n':' · ')+copy:copy
 const url=publicSource(item.source)
 return url&&!/(^|\.)(?:x\.com|twitter\.com|t\.co|x\.co)\.?$/i.test(new URL(url).hostname)?line+'\n'+url:line
}
export function roundup(group,end){
 const codes=new Set(),lines=[]
 for(const {item,text} of group){
  const line=entry(text,item)
  for(const cc of places(item,line))codes.add(cc)
  lines.push(line)
 }
 const count=group.length
 return {
  text:lines.join('\n\n'),
  art:{world:true,layout:0,codes:[...codes],label:'Banking news',dateOnly:true,stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:count+' updates'+(codes.size>1?' across '+codes.size+' countries':'')+' in 30 minutes',meta:''}
 }
}
