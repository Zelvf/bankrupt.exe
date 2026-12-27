import {brief} from './art/brief.mjs'
import {topicTitle,discussion} from './x-impact.mjs'
import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'
import {publicSource} from './x-wire.mjs'
import {formatDraft} from './draft-format.mjs'
import {financialFollowup} from './financial-followup.mjs'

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
// Classify only the published wording. Never infer an attack from a service interruption.
function category(item,line){
 const copy=line.replace(/https?:\/\/\S+/g,'')
 if(['correction','outlook','national'].includes(item.phase)||
    /\b(?:denies|denied|no evidence|ruled out|not a|unrelated|risk of|warning|prevented|attempted)\b/i.test(copy))return 'updates'
 const action=financialFollowup(copy)
 if(action)return action==='arrest'?'arrests':action
 if(item.phase==='scope')return 'updates'
 if(item.phase==='restored'||/\b(?:restored|resumed|back online|working again|reopened)\b/i.test(copy))return 'restoration'
 if(/\b(?:data (?:breach|leak|theft)|breach(?:es)?|exposed records)\b/i.test(copy))return 'breach'
 if(/\b(?:cyber[ -]?attacks?|ransomware|cyber intrusion|hacked|ddos)\b/i.test(copy))return 'attack'
 if(/\b(?:outages?|offline|disrupt\w*|unavailable|suspend\w*|paused|interrupt\w*|restricted|unable to access)\b/i.test(copy))return 'service'
 if(/\b(?:unauthori[sz]ed transactions?|fraud)\b/i.test(copy))return 'fraud'
 return 'updates'
}
const labels={
 attack:['a cyberattack','cyberattacks'],breach:['a data breach','data breaches'],
 service:['a service disruption','service disruptions'],restoration:['service restoration','service restorations'],
 arrests:['arrests','arrests'],charges:['criminal charges','criminal charges'],freeze:['an asset freeze','asset freezes'],
 fraud:['suspected fraud','suspected fraud'],updates:['a banking update','banking updates']
}
function lead(group,lines,codes){
 const types=new Map()
 let definite=true,banks=true
 for(const [i,{item}] of group.entries()){
  const copy=lines[i].replace(/https?:\/\/\S+/g,'')
  const type=category(item,copy)
  types.set(type,(types.get(type)||0)+1)
  if(item.sector||!(/\bbanks?\b/i.test(copy)||item.bank))banks=false
  if(!['attack','breach','service'].includes(type)||
    /\b(?:may|might|could|suspected|potential|alleged|possible|unconfirmed|reportedly|claims?|under investigation)\b/i.test(copy)||
    (type!=='service'&&item.kind!=='verified'&&!item.official))definite=false
 }
 const where=codes.size>1?' across '+codes.size+' countries':''
 const parts=Object.keys(labels).filter(k=>types.has(k)).map(k=>labels[k][Number(types.get(k)>1)])
 const last=parts.pop()
 const topics=parts.length?parts.join(', ')+' and '+last:last
 const prefix='🚨 BREAKING: '
 if(definite&&banks&&codes.size>1)return prefix+'Banks'+where+' hit by '+topics+'.'
 if(types.size===1&&types.has('updates'))return prefix+'Financial news'+where+'.'
 if(types.size>1)return prefix+'Reports of '+topics+where+'.'
 const news=topics.replace(/^an? /,'')
 return prefix+news[0].toUpperCase()+news.slice(1)+' reported'+where+'.'
}
export function single({item,text}){
 if(item.phase==='discussion')return discussion(item)
 const line=entry(text,item)
 const [body,source]=line.split(/\n(?=https:\/\/)/)
 const title=topicTitle(body)
 const label=text.startsWith('🚨 BREAKING')?'BREAKING':item.phase==='correction'?'CORRECTION':'UPDATE'
 const confirmedBreach=title==='DATA SECURITY'&&(item.kind==='verified'||item.official)&&
  /\b(?:data (?:breach|leak|theft)|leaked data|exposed (?:personal|customer) data)\b/i.test(body)&&
  !/\b(?:may|might|could|suspected|potential|alleged|possible|unconfirmed|reportedly|claims?|under investigation)\b/i.test(body)
 const org=item.org&&body.includes(item.org)&&item.org.length<=48?' AT '+item.org.toUpperCase():''
 return ['🚨 '+label+': '+(item.phase==='correction'?'CORRECTION · ':'')+(confirmedBreach?'BANK DATA BREACH':title+org),body,source].filter(Boolean).join('\n\n')
}
export function roundup(group,end){
 const codes=new Set(),lines=[]
 for(const {item,text} of group){
  const line=entry(text,item)
  for(const cc of places(item,line))codes.add(cc)
  lines.push(line)
 }
 // The map covers every item even when the card has room for only three leads.
 const stories=group.slice(0,3).map(({item},i)=>{
  const body=lines[i].split(/\n(?=https:\/\/)/)[0]
  const {subject,headline,fact}=brief(item,body,true)
  const tags=places(item,body)
  return {codes:tags,bank:subject,summary:subject?fact:headline}
 })
 return {
  text:[lead(group,lines,codes).replace(/\.$/,'').toUpperCase(),...lines].join('\n\n'),
  art:{world:true,layout:0,codes:[...codes],label:'Breaking',dateOnly:true,stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:stories.map(s=>[s.bank,s.summary].filter(Boolean).join(' · ')).join(' / '),stories,more:group.length-stories.length,meta:''}
 }
}
