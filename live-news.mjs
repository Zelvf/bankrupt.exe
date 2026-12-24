import countries from './public/countries.json' with {type:'json'}
import {DAY} from './fresh.mjs'
import {safeSource} from './weekly.mjs'

// The public feed gets category labels and original links only. Never
// return raw X posts, private Telegram copy, internal scores or recipients.
export function updatesForNews(sql,now=Date.now()){
 const updates=[]
 const rows=sql.exec(`SELECT a.post,a.seen,
  json_extract(c.body,'$.kind') AS kind,json_extract(c.body,'$.lane') AS lane,
  json_extract(c.body,'$.cc') AS cc,json_extract(c.body,'$.bank') AS bank,
  json_extract(c.body,'$.sector') AS sector,json_extract(c.body,'$.published') AS published,
  json_extract(c.body,'$.spectator') AS spectator
  FROM research_alerts a JOIN alert_copy c USING(gid)
  WHERE a.seen>? AND a.seen<=? AND NOT EXISTS(SELECT 1 FROM v_case_social WHERE post=a.post)
  AND NOT EXISTS(SELECT 1 FROM v_signals WHERE link='https://x.com/i/status/'||a.post AND matched IS NOT NULL)
  ORDER BY a.seen DESC LIMIT 150`,now-DAY,now).toArray()
 for(const r of rows){
  if(!/^[1-9]\d{0,21}$/.test(r.post))continue
  const posted=Number((BigInt(r.post)>>22n)+1288834974657n)
  const stamp=r.published||(posted>1577836800000?posted:r.seen)
  if(stamp<=now-DAY||stamp>now)continue
  const place=countries[r.cc]?.[0]
  const label=r.lane==='Check claim'?'Disputed account':r.lane==='Possible update'?'Follow-up report':r.kind
  const title=place?place+' · National cyber alert':(r.bank||r.sector||'Banking')+' · '+label
  const link='https://x.com/'+(r.spectator?'spectatorindex':'i')+'/status/'+r.post
  updates.push({social:true,link,title,date:new Date(stamp).toISOString(),source:r.spectator?'X · @spectatorindex':'X',
    ...(place?{cc:r.cc}:{}),...(r.bank?{bank:true}:{})})
 }
 for(const {body} of sql.exec('SELECT body FROM post_headlines WHERE stamp>? AND stamp<=? ORDER BY stamp DESC LIMIT 80',now-DAY,now).toArray()){
  const {link,headline,stamp,source,label,cc}=JSON.parse(body)
  if(!safeSource(link))continue
  updates.push({link,title:headline,date:new Date(stamp).toISOString(),source,label,...(cc?{cc}:{})})
 }
 return updates.sort((a,b)=>b.date.localeCompare(a.date))
}
