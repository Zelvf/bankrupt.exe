import {featured,newsLead,headlineLine,middleLine,newsCaption} from './x-news-copy.mjs'
import {discussion} from './x-impact.mjs'
import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'
import {publicSource} from './x-wire.mjs'
import {expanded} from './x-figures.mjs'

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
export function roundup(group,end){
 const blocks=group.map(row=>row.block||reportBlock(row))
 const {cover}=featured(blocks.map(b=>b.story))
 return {
  text:blocks.map(b=>b.text).join('\n\n'),
  art:{world:true,layout:0,codes:cover.codes,label:'Breaking',dateOnly:true,stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:cover.middle,cover,meta:''}
 }
}
