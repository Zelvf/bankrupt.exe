import {featured,newsLead,headlineLine,middleLine,newsCaption} from './x-news-copy.mjs'
import {discussion} from './x-impact.mjs'
import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'
import {publicSource} from './x-wire.mjs'
import {expanded} from './x-figures.mjs'
import {financialFollowup} from './financial-followup.mjs'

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
function prepare({item,text}){
 const line=entry(text,item)
 return {line,story:newsLead(item,line,places(item,line))}
}
export function singleReport(row){
 const {item,text}=row
 if(item.phase==='discussion')return {text:discussion(item)}
 const {story}=prepare(row)
 const label=text.startsWith('🚨 BREAKING')?'BREAKING':item.phase==='correction'?'CORRECTION':'UPDATE'
 const caption=newsCaption(story,label)
 return {text:caption,cover:story.cover}
}
export function single(row){return singleReport(row).text}
export function roundup(group,end){
 const prepared=group.map(prepare)
 const lines=prepared.map(r=>r.line)
 const codes=new Set(prepared.flatMap(r=>r.story.cover.codes))
 const selected=featured(prepared.map(r=>r.story))
 const {cover}=selected
 const title=lead(group,lines,codes).replace(/^🚨 BREAKING: /,'').replace(/[.]$/,'').toUpperCase()
 const heading=headlineLine('BREAKING',title.startsWith('FINANCIAL NEWS')?selected.title:title)
 return {
  text:[heading,middleLine(selected),...lines].join('\n\n'),
  art:{world:true,layout:0,codes:cover.codes,label:'Breaking',dateOnly:true,stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:cover.middle,cover,meta:''}
 }
}
