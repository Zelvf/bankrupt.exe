import {featured,newsLead,headlineLine,middleLine,newsCaption} from './x-news-copy.mjs'
import {discussion} from './x-impact.mjs'
import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'
import {publicSource} from './x-wire.mjs'
import {expanded,hasFigure} from './x-figures.mjs'

export const boundary=now=>Math.floor(now/gap)*gap
export const inWindow=(stamp,end)=>stamp>=end-gap&&stamp<end
export const separate=i=>i.urgent||i.phase==='discussion'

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
function prepare({item,text}){
 const line=entry(text,item)
 return newsLead(item,line,places(item,line))
}
export function singleReport(row){
 const {item,text}=row
 if(item.phase==='discussion')return {text:discussion(item)}
 const story=prepare(row)
 const label=text.startsWith('🚨 BREAKING')?'BREAKING':item.phase==='correction'?'CORRECTION':'UPDATE'
 const caption=newsCaption(story,label)
 return {text:caption,cover:story.cover}
}
export function single(row){return singleReport(row).text}
// Build a complete block per report before choosing the one image. Each
// report keeps its own attribution, flags, source and any estimate link.
export function reportBlock(row){
 const story=prepare(row)
 const label=row.item.phase==='correction'?'CORRECTION':'BREAKING'
 const earlier=story.earlier?'Earlier estimate ↓\n'+story.earlier:''
 const text=[headlineLine(label,story.title),middleLine(story),story.detail,story.link,earlier]
  .filter(Boolean).join('\n\n')
 return {story,text}
}
const counts='ZERO ONE TWO THREE FOUR FIVE SIX SEVEN EIGHT NINE TEN ELEVEN TWELVE THIRTEEN FOURTEEN FIFTEEN SIXTEEN SEVENTEEN EIGHTEEN NINETEEN TWENTY'.split(' ')
// A joint headline needs an actual interruption in every report. A possible
// cause later in a sentence does not make an explicit shutdown speculative.
function disruption({body,cover}){
 if(cover.codes.length!==1||cover.amount||hasFigure(body)||cover.event==='CLAIM DISPUTED')return
 const match=body.match(/\b(?:(?:critical )?(?:service |banking )?(?:outage|disruption)|took (?:its |the )?([^,.]{2,36}) offline|(?:suspended|halted|paused) (?:its |the )?([^,.]{0,25}?(?:app|shop|banking|payments|transfers|services))|(?:app|shop|banking|payments|transfers|services) (?:were |was |is |are |went )(?:offline|down|suspended|unavailable))\b/i)
 if(!match||/\b(?:no|not|never|may|might|could|would|possible|potential|denies|denied|claims?|planned|scheduled|prevented|avoided|risk|warns?|expected|suspected|unconfirmed|unverified|disputed|rumou?rs?|without|if|false|ruled out)\b|n['’]t\b/i.test(body.slice(0,match.index)))return
 if(/^ (?:was |is |has been )?(?:avoided|averted|prevented|ruled out|unlikely|denied|unconfirmed|planned|scheduled|expected|false|may|might|could|would|will)\b/i.test(body.slice(match.index+match[0].length)))return
 const service=match[1]||match[2]
 const critical=/^critical /i.test(match[0])
 if(!service||!/(?:app|shop|banking|payments|transfers|website|portal|platform)$/i.test(service))return {critical}
 const restored=/\b(?:the (?:app|service|shop)|it) (?:is (?:now )?back online|has been restored|was restored)\b/i.test(body)
 const detail=service[0].toUpperCase()+service.slice(1)+(restored?' restored':' suspended')
 const bank=body.match(/^(?:The )?([A-Za-z .&'-]{1,34}?\bbank(?: of [A-Za-z-]+)?) (?:reportedly )?(?:took|suspended|paused|halted)\b/i)?.[1]
 const institution=cover.institution.replace(/ (?:temporarily|briefly)$/i,'')||bank?.replace(/^central bank/i,'Central Bank')||''
 return {critical,fact:{cc:cover.codes[0],institution,detail}}
}
function serviceGroup(stories,codes){
 if(codes.length<2||!counts[codes.length])return
 const events=stories.map(disruption)
 if(!events.every(Boolean))return
 const headline=events.every(e=>e.critical)?'CRITICAL SERVICE DISRUPTION':'SERVICE DISRUPTION'
 const scope='ACROSS '+counts[codes.length]+' COUNTRIES.'
 const details=events.map(e=>e.fact).filter(Boolean).slice(0,2)
 return {headline,scope,details}
}
export function roundup(group,end){
 const blocks=group.map(row=>row.block||reportBlock(row))
 const stories=blocks.map(b=>b.story)
 const {cover}=featured(stories)
 // Keep the featured amount tied to its bank. The map covers the entire post.
 const codes=[...new Set([...cover.codes,...stories.flatMap(s=>s.cover.codes)])]
 let service=serviceGroup(stories,codes)
 let text=blocks.map(b=>b.text).join('\n\n')
 if(service){
  const reports=stories.map(s=>[s.flags+' '+s.body,s.link,s.earlier?'Earlier estimate ↓\n'+s.earlier:''].filter(Boolean).join('\n\n'))
  const joint=[headlineLine('BREAKING',service.headline+' '+service.scope),...reports].join('\n\n')
  if(joint.length<=22000)text=joint
  else service=undefined
 }
 return {
  text,
  art:{world:true,layout:0,codes,label:'Breaking',dateOnly:true,stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:service?service.headline+' '+service.scope:cover.middle,cover,meta:'',...(service?{service}:{})}
 }
}
