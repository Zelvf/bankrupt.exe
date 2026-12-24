import {keepHeadline} from './post-headlines.mjs'
import {enabled,newsSignal} from './verification.mjs'
import {model,request,review} from './news-editor.mjs'

const hour=3600000
const languages={bn:'Bengali',fa:'Persian',sw:'Swahili',ta:'Tamil',ur:'Urdu',ar:'Arabic',de:'German',en:'English',es:'Spanish',fr:'French',hi:'Hindi',id:'Indonesian',it:'Italian',ja:'Japanese',ko:'Korean',nl:'Dutch',pl:'Polish',pt:'Portuguese',ru:'Russian',th:'Thai',tr:'Turkish',vi:'Vietnamese',zh:'Chinese'}
export function initNews(sql){
 sql.exec(`CREATE TABLE IF NOT EXISTS news_queue(
 id INTEGER PRIMARY KEY AUTOINCREMENT,link TEXT UNIQUE,titlekey TEXT,published INTEGER,added INTEGER,
 state TEXT,body TEXT,tries INTEGER DEFAULT 0,resume INTEGER DEFAULT 0,
 event TEXT,stage TEXT,ready INTEGER,draft TEXT);
 CREATE INDEX IF NOT EXISTS news_state ON news_queue(state,resume);
 CREATE INDEX IF NOT EXISTS news_titles ON news_queue(titlekey);
 CREATE INDEX IF NOT EXISTS news_events ON news_queue(event,ready);
 CREATE TABLE IF NOT EXISTS post_headlines(link TEXT PRIMARY KEY,stamp INTEGER,body TEXT);
 CREATE INDEX IF NOT EXISTS post_stamp ON post_headlines(stamp);
 CREATE TABLE IF NOT EXISTS post_picks(room TEXT,topic TEXT,seen INTEGER,turn INTEGER,style TEXT,PRIMARY KEY(room,topic));
 CREATE TABLE IF NOT EXISTS news_routes(source TEXT PRIMARY KEY,via TEXT,detail TEXT);
 CREATE TABLE IF NOT EXISTS news_feeds(source TEXT PRIMARY KEY,lang TEXT,checked INTEGER,success INTEGER,seen INTEGER)`)
}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
export function startNews(sql,now=Date.now()){
 sql.exec("INSERT OR IGNORE INTO x_state VALUES('newsStart',?)",String(now))
 const start=Number(one(sql,"SELECT v FROM x_state WHERE k='newsStart'").v)
 return {since:Math.max(now-6*hour,start-hour/2),checks:[],items:[],pause:0}
}
export function stageNews(sql,world,now=Date.now()){
 sql.exec("UPDATE news_queue SET state='failed',body=NULL WHERE state='pending' AND tries>=3 AND resume<=?",now)
 sql.exec('DELETE FROM post_headlines WHERE stamp<=?',now-24*hour)
 sql.exec('DELETE FROM post_picks WHERE seen<=?',now-48*hour)
 for(const item of world.headlines||[])keepHeadline(sql,item,now)
 for(const c of world.checks){
  sql.exec(`INSERT INTO news_feeds VALUES(?,?,?,?,?) ON CONFLICT(source) DO UPDATE SET
  lang=excluded.lang,checked=excluded.checked,success=coalesce(excluded.success,success),seen=excluded.seen`,
  c.source,c.lang,now,c.ok?now:null,c.seen)
  sql.exec('INSERT OR REPLACE INTO news_routes VALUES(?,?,?)',c.source,c.via||'RSS',c.detail||(c.ok?'':'Feed unavailable'))
 }
 // Prefer the publisher's excerpt and URL over search headlines in this batch.
 for(const item of world.items.sort((a,b)=>Number(!!a.search)-Number(!!b.search))){
  const published=Date.parse(item.date)
  if(!(published>=world.since&&published<=now))continue
  keepHeadline(sql,item,now)
  const key=item.title.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
  if(!key||one(sql,'SELECT 1 FROM news_queue WHERE link=?',item.link))continue
  const duplicate=one(sql,'SELECT 1 FROM news_queue WHERE titlekey=?',key)
  sql.exec('INSERT INTO news_queue(link,titlekey,published,added,state,body) VALUES(?,?,?,?,?,?)',
   item.link,key,published,now,duplicate?'duplicate':'pending',duplicate?null:JSON.stringify(item))
 }
 sql.exec("UPDATE news_queue SET state='expired',body=NULL WHERE state='pending' AND published<?",now-6*hour)
 sql.exec('DELETE FROM news_queue WHERE added<?',now-96*hour)
}
async function edit(sql,ai,row,now){
 let answer
 try{
  const item=JSON.parse(row.body)
  const out=await ai.run(model,request(item))
  answer=review(out,item,now)
  if(enabled(sql)){
   const stored=answer&&newsSignal(sql,item,answer,languages[item.lang])
   sql.exec('UPDATE news_queue SET state=?,body=NULL WHERE id=?',stored?'evidence':'held',row.id)
   return
  }
  if(answer){
   const recent=one(sql,`SELECT 1 FROM news_queue WHERE event=? AND ready>=? AND (stage=? OR ?='incident')`,
    answer.event,now-72*hour,answer.stage,answer.stage)
   if(!recent){
    const draft={text:answer.text,source:item.link,publisher:item.source,language:languages[item.lang]||item.lang,published:item.date}
    sql.exec("UPDATE news_queue SET state='ready',body=NULL,event=?,stage=?,ready=?,draft=? WHERE id=?",
     answer.event,answer.stage,now,JSON.stringify(draft),row.id)
    return
   }
  }
  sql.exec('UPDATE news_queue SET state=?,body=NULL WHERE id=?',answer?'duplicate':'held',row.id)
 }catch{
  // Retry transient provider failures on a future tick, without publishing raw text.
  sql.exec(`UPDATE news_queue SET state=CASE WHEN tries>=3 THEN 'failed' ELSE 'pending' END,
   body=CASE WHEN tries>=3 THEN NULL ELSE body END,resume=? WHERE id=?`,now+60000*row.tries,row.id)
 }
}
export async function editNews(sql,ai,now=Date.now()){
 // Claim synchronously before the first await, including across overlapping cron runs.
 const rows=sql.exec(`UPDATE news_queue SET resume=?,tries=tries+1 WHERE id IN
 (SELECT id FROM news_queue WHERE state='pending' AND resume<=? AND tries<3
 ORDER BY published DESC LIMIT 4) RETURNING id,body,tries`,now+180000,now).toArray()
 await Promise.all(rows.map(row=>edit(sql,ai,row,now)))
}
export function nextNews(sql,prefix,since,now){
 const row=one(sql,`SELECT n.id,n.draft FROM news_queue n LEFT JOIN tg_delivery t ON t.id=?||'news:'||n.id
 WHERE n.state='ready' AND n.ready BETWEEN ? AND ? AND (t.id IS NULL OR t.state='retry')
 ORDER BY n.ready,n.id LIMIT 1`,prefix,since,now)
 if(!row)return
 const draft=JSON.parse(row.draft)
 const time=draft.published.slice(0,16).replace('T',' ')+' UTC'
 const context=[draft.publisher+' · '+draft.language+' · '+time,'Suggested standalone post · Check the source before posting.'].join('\n')
 return {id:prefix+'news:'+row.id,draft:{...draft,state:'preview'},context}
}
export function newsStatus(sql){
 const feeds=sql.exec('SELECT f.*,r.via,r.detail FROM news_feeds f LEFT JOIN news_routes r USING(source) ORDER BY f.source').toArray()
 const counts=sql.exec('SELECT state,count(*) n FROM news_queue GROUP BY state').toArray()
 return {feeds,counts,latest:one(sql,'SELECT max(added) at FROM news_queue').at}
}
