import {gap} from './x-priority.mjs'
import {places} from './art/story.mjs'

export const boundary=now=>Math.floor(now/gap)*gap
export const inWindow=(stamp,end)=>stamp>=end-gap&&stamp<end
const clock=t=>new Date(t).toISOString().slice(11,16)
export const separate=i=>i.urgent||i.phase==='discussion'
export function entry(text){
 return text.replace(/^🚨 (?:BREAKING|EARLY REPORT)\s*/u,'').replace(/^🚨\s*/u,'').replace(/\n\n(?=https:\/\/)/g,'\n').trim()
}
export function roundup(group,end){
 const codes=new Set(),lines=[]
 for(const {item,text} of group){
  for(const cc of places(item,text))codes.add(cc)
  lines.push(entry(text))
 }
 const period=clock(end-gap)+'–'+clock(end)+' UTC'
 const count=group.length
 return {
  text:['🏦 Banking roundup · '+period,...lines].join('\n\n'),
  art:{world:true,layout:0,codes:[...codes],label:'Banking roundup',stamp:new Date(end).toISOString().slice(0,16).replace('T',' '),
   headline:count+' updates'+(codes.size>1?' across '+codes.size+' countries':'')+' in 30 minutes',meta:period}
 }
}
