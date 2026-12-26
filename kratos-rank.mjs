import {HOUR} from './fresh.mjs'
import {storyTopic} from './story-topic.mjs'

// Count public post roots only. Revisions, retries and duplicate stream deliveries
// never create additional votes. No post bodies or account details are stored here.
export const base=70,increment=3
const id=v=>typeof v==='string'&&/^[1-9]\d{0,21}$/.test(v)
export function initKratos(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS kratos_mentions(root TEXT PRIMARY KEY,post TEXT,gid TEXT,published INTEGER,seen INTEGER)')
 sql.exec('CREATE INDEX IF NOT EXISTS kratos_window ON kratos_mentions(published,gid)')
 // Keep the prior five-column mention format usable during a rolling upgrade.
 sql.exec('CREATE TABLE IF NOT EXISTS kratos_impact(root TEXT PRIMARY KEY,post TEXT,score INTEGER)')
}
export function receiveMentions(sql,rows,now=Date.now()){
 if(!Array.isArray(rows)||rows.length>25)throw Error('Invalid mention batch')
 sql.exec('DELETE FROM kratos_mentions WHERE seen<?',now-2*HOUR)
 sql.exec('DELETE FROM kratos_impact WHERE root NOT IN (SELECT root FROM kratos_mentions)')
 for(const row of rows){
  const {root,post,gid,published}=row||{}
  if(!id(root)||!id(post)||!id(gid)||BigInt(post)<BigInt(root)||!Number.isSafeInteger(published))continue
  if(published!==0&&(published<now-HOUR||published>now+30000))continue
  const old=sql.exec('SELECT post,published FROM kratos_mentions WHERE root=?',root).toArray()[0]
  if(old&&(BigInt(old.post)>BigInt(post)||old.post===post&&published!==0))continue
  sql.exec('INSERT OR REPLACE INTO kratos_mentions VALUES(?,?,?,?,?)',root,post,gid,old?.published?Math.min(old.published,published):published,now)
  if(old)sql.exec('DELETE FROM kratos_impact WHERE root=?',root)
  if(published&&[80,85,90,95].includes(row.impact))sql.exec('INSERT OR REPLACE INTO kratos_impact VALUES(?,?,?)',root,post,row.impact)
 }
 return true
}
export function kratosStatus(sql,now=Date.now()){
 const end=Math.floor(now/(HOUR/2))*(HOUR/2)
 const counts=sql.exec('SELECT count(*) n,max(score) impact FROM kratos_mentions LEFT JOIN kratos_impact USING(root,post) WHERE published>=? AND published<? GROUP BY gid',end-HOUR/2,end).toArray()
 const top=counts.reduce((n,r)=>Math.max(n,r.n),0)
 return {base,increment,end,groups:counts.length,posts:counts.reduce((n,r)=>n+r.n,0),topPosts:top,topRating:top?counts.reduce((v,r)=>Math.max(v,(r.impact||base)+increment*(r.n-1)),base):null}
}
// Match coverage by the specific development, not just an institution. Never
// carry an incident's popularity into the next slot, a correction or a recovery.
export function rankCoverage(sql,items,now,gap){
 const end=Math.floor(now/gap)*gap
 const counts=new Map(),superseded=new Set()
 for(const r of sql.exec('SELECT root,post,gid,published,score FROM kratos_mentions LEFT JOIN kratos_impact USING(root,post) WHERE published=0 OR published BETWEEN ? AND ?',end-gap,now).toArray()){
  if(!r.published||r.root!==r.post)superseded.add('post:'+r.root)
  if(!r.published){
   superseded.add('post:'+r.post)
   continue
  }
  const key=Math.floor(r.published/gap)+'/'+r.gid
  const entry=counts.get(key)||{n:0,floor:base}
  entry.n++
  entry.floor=Math.max(entry.floor,r.score||base)
  counts.set(key,entry)
 }
 const groups=new Map()
 for(const item of items){
  // A cached first draft must not retain the old priority after an edit.
  if(item.kind==='social'&&item.verifiedSource&&superseded.has(item.source))item.score=base
  item.rating=item.score
  if(item.score<base||item.phase==='discussion')continue
  const slot=Math.floor(item.stamp/gap)+'/'
  const fact=storyTopic(item.plain,{bank:item.bank||item.subject,phase:item.phase,allowNames:true})
  const key=slot+(fact&&!fact.endsWith(':incident')?fact:item.incident)
  if(!groups.has(key))groups.set(key,{items:[],reports:new Map(),floor:base})
  const group=groups.get(key)
  group.items.push(item)
  if(item.kind==='social'){
   const gid=item.kratosGroup||item.incident
   const entry=counts.get(slot+gid)
   // A second source can lift ordering, never the first author's own score.
   const impact=['incident','service'].includes(item.phase)?entry?.floor:undefined
   group.floor=Math.max(group.floor,item.score,impact||base)
   group.reports.set(gid,entry?.n||1)
  }
 }
 for(const {items,reports,floor} of groups.values()){
  if(!reports.size)continue
  const n=[...reports.values()].reduce((a,b)=>a+b,0)
  for(const item of items){
   item.reportCount=n
   // A matching article can supply a direct URL for the same story. Volume
   // affects ordering, never editorial severity, confirmation or urgent sends.
   item.rating=Math.max(item.score,floor+increment*(n-1))
  }
 }
 return superseded
}
