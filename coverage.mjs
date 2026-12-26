// Persistent health, daily comparison and private alerts. No article bodies in diagnostics.
import {canonical} from './incident.mjs'
import {eventKey} from './news-editor.mjs'
import {findGaps} from './coverage-gaps.mjs'
import {isTracked} from './bank-targets.mjs'
import {feedDiagnostic} from './news-sources.mjs'
const hour=3600000,day=24*hour
const one=(sql,q,...a)=>sql.exec(q,...a).toArray()[0]
export function initCoverage(sql){
 sql.exec(`CREATE TABLE IF NOT EXISTS gap_names(identity TEXT PRIMARY KEY,name TEXT,stamp INTEGER);
 CREATE TABLE IF NOT EXISTS gap_checks(id INTEGER PRIMARY KEY,at INTEGER,waiting INTEGER);
 CREATE TABLE IF NOT EXISTS coverage_routes(source TEXT PRIMARY KEY,started INTEGER,fails INTEGER,warned INTEGER);
 CREATE TABLE IF NOT EXISTS coverage_alerts(id TEXT PRIMARY KEY,at INTEGER,expires INTEGER,body TEXT);
 CREATE TABLE IF NOT EXISTS coverage_audit(date TEXT PRIMARY KEY,at INTEGER,signals INTEGER,matched INTEGER,waiting INTEGER,cases_count INTEGER,reviewed INTEGER);
 CREATE TABLE IF NOT EXISTS coverage_history(link TEXT PRIMARY KEY,seen INTEGER,outcome TEXT);
 CREATE INDEX IF NOT EXISTS coverage_seen ON coverage_history(seen)`)
}
function emit(sql,id,at,expires,body){
 sql.exec('INSERT OR IGNORE INTO coverage_alerts VALUES(?,?,?,?)',id,at,expires,JSON.stringify(body))
}
export function monitorFeeds(sql,checks,now){
 for(const c of checks){
  if(c.ok){
   sql.exec('DELETE FROM coverage_routes WHERE source=?',c.source)
   sql.exec("DELETE FROM coverage_alerts WHERE id LIKE 'health:%' AND json_extract(body,'$.source')=?",c.source)
  }else sql.exec(`INSERT INTO coverage_routes VALUES(?,?,1,0)
   ON CONFLICT(source) DO UPDATE SET fails=fails+1`,c.source,now)
 }
 for(const r of sql.exec(`SELECT f.source,f.checked,f.success,h.started,h.fails,h.warned
  FROM news_feeds f LEFT JOIN coverage_routes h USING(source)`).toArray()){
  if(r.warned)continue
  const search=r.source.startsWith('News search ')||r.source==='Bank search'
  const gnews=r.source.startsWith('GNews · ')
  if(/GNews · (follow-up|more|backup)$/.test(r.source))continue
  const stale=search?3*hour:gnews?8*hour:r.source.startsWith('SEC EDGAR')?hour:35*60000
  if(!(r.fails>=3||now-r.checked>stale))continue
  const start=r.started||r.checked
  const detail=feedDiagnostic(checks.find(c=>c.source===r.source&&!c.ok)?.detail)
  const reason=detail?' ('+detail+')':''
  sql.exec('INSERT OR REPLACE INTO coverage_routes VALUES(?,?,?,1)',r.source,start,r.fails||0)
  emit(sql,'health:'+r.source+':'+start,now,now+day,{source:r.source,text:'⚠️ Bankrupt.exe · Feed watch\n\n'+r.source+
   (r.fails?' failed '+r.fails+' checks'+reason+'.':' missed its scheduled checks.')+
   '\nLast success '+(r.success?new Date(r.success).toISOString().slice(0,16)+' UTC':'not recorded')+
   '. Automatic checks continue. Coverage may be incomplete.'})
 }
}
export function indexCases(snapshot){
 const events=(snapshot?.events||[]).filter(isTracked)
 const ids=new Set(events.map(r=>r.id))
 const links=new Map()
 for(const p of snapshot?.articles||[])if(ids.has(p.id))links.set(canonical(p.link),p.id)
 return {events,links}
}
export function priorCase(index,s){
 const exact=index.links.get(canonical(s.article.link))
 if(exact)return exact
 const key=eventKey(s.org,s.org)
 const event=index.events.find(r=>r.c.includes(s.country)&&[r.org,...r.aliases||[]].some(n=>eventKey(n,n)===key)&&
  (r.attackDate&&s.attackDate?r.attackDate===s.attackDate:Math.abs(Date.parse(r.date)-Date.parse(s.article.date))<14*day))
 return event?.id
}
export function coverageReview(sql,intel,now=Date.now()){
 try{findGaps(sql,intel,now)}catch{console.warn('Coverage gap check deferred')}
 const date=new Date(now).toISOString().slice(0,10)
 const due=!one(sql,'SELECT 1 FROM coverage_audit WHERE date=?',date)
 const index=indexCases(intel)
 const waiting=sql.exec('SELECT * FROM v_signals WHERE matched IS NULL AND stamp>=? ORDER BY stamp DESC',now-(due?30:1)*day).toArray()
 let linked=0
 for(const row of waiting){
  const s=JSON.parse(row.body)
  const previous=priorCase(index,s)
  if(previous){
   sql.exec('UPDATE v_signals SET matched=? WHERE link=? AND matched IS NULL',previous,row.link)
   linked++;continue
  }
  if(s.sector||!s.screened||!s.newDisclosure||s.official||row.stamp<=now-day||s.stage!=='incident'||s.article.dateOnly||s.aggregate)continue
  if(one(sql,'SELECT 1 FROM v_cases WHERE identity=? AND created>?',row.identity,now-14*day))continue
  const id='early:'+s.country+':'+row.identity
  if(one(sql,'SELECT 1 FROM coverage_alerts WHERE id=?',id))continue
  emit(sql,id,now,row.stamp+day,{identity:row.identity,link:row.link,source:s.article.source,
   text:'⚠️ EARLY SIGNAL · UNVERIFIED\n\n'+s.org+' · '+s.country+'\n'+s.article.source+' is reporting a possible '+s.cat.toLowerCase()+'. Waiting for independent confirmation. Keep private.\n\n'+s.article.date.slice(0,16).replace('T',' ')+' UTC'})
 }
 if(due){
  const stats=one(sql,'SELECT count(*) signals,count(matched) linked FROM v_signals WHERE stamp>=?',now-30*day)
  const total=one(sql,'SELECT count(*) n FROM coverage_history WHERE seen>=?',now-30*day).n
  sql.exec('INSERT OR REPLACE INTO coverage_audit VALUES(?,?,?,?,?,?,?)',date,now,stats.signals,stats.linked,stats.signals-stats.linked,index.events.length,total)
  sql.exec('DELETE FROM coverage_history WHERE seen<?',now-32*day)
  sql.exec('DELETE FROM coverage_audit WHERE at<?',now-90*day)
  sql.exec('DELETE FROM coverage_alerts WHERE expires<?',now-3*day)
 }
 return linked
}
export function nextCoverage(sql,prefix,since,now,healthOnly=false){
 const r=one(sql,`SELECT a.id,a.body FROM coverage_alerts a LEFT JOIN tg_delivery t ON t.id=?||a.id
 WHERE a.at>=? AND a.at<=? AND a.expires>? AND (t.id IS NULL OR t.state='retry')
 AND (?=0 OR a.id LIKE 'health:%')
 AND (a.id LIKE 'health:%' OR EXISTS(SELECT 1 FROM v_signals s WHERE s.link=json_extract(a.body,'$.link') AND s.matched IS NULL
  AND NOT EXISTS(SELECT 1 FROM v_cases c WHERE c.identity=s.identity AND c.created>=s.stamp-?)))
 ORDER BY a.id LIKE 'early:%' DESC,a.at LIMIT 1`,prefix,since,now,now,Number(healthOnly),14*day)
 if(r)return {id:prefix+r.id,...JSON.parse(r.body)}
}
export function coverageStatus(sql){
 return {gaps:one(sql,'SELECT at,waiting FROM gap_checks WHERE id=1'),audit:one(sql,'SELECT * FROM coverage_audit ORDER BY at DESC LIMIT 1'),
  issues:sql.exec('SELECT * FROM coverage_routes ORDER BY fails DESC LIMIT 20').toArray(),
  reviews:sql.exec('SELECT outcome,count(*) n FROM coverage_history GROUP BY outcome').toArray(),
  receipts:sql.exec("SELECT state,count(*) n FROM tg_delivery WHERE id LIKE '%early:%' OR id LIKE '%health:%' GROUP BY state").toArray()}
}
