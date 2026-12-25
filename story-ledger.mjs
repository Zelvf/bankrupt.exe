import {storyTopic} from './story-topic.mjs'
import {DAY} from './fresh.mjs'

// Store normalized public story identifiers only. No preview text or X bodies.
export function initStories(sql,now=Date.now()){
 sql.exec(`CREATE TABLE IF NOT EXISTS posted_topics(
  id TEXT PRIMARY KEY, topic TEXT NOT NULL, stamp INTEGER NOT NULL);
  CREATE INDEX IF NOT EXISTS topic_time ON posted_topics(topic, stamp)`)
 sql.exec('DELETE FROM posted_topics WHERE stamp<?',now-14*DAY)
 // Reconstruct recent submissions on rollout. Edited copy may have expired,
 // so retain a fallback to the institution and normalized terms in wire_log.
 const rows=sql.exec(`SELECT n.incident,n.attempted,w.subject,w.phase,w.terms,
      json_extract(c.body,'$.text') AS copy,json_extract(c.body,'$.bank') AS bank
  FROM news_x n JOIN wire_log w USING(incident)
  LEFT JOIN alert_copy c ON n.incident='social:'||c.gid
  WHERE n.state IN ('sent','uncertain') AND n.attempted>?
   AND NOT EXISTS(SELECT 1 FROM posted_topics WHERE id='auto:'||n.incident)`,now-14*DAY).toArray()
 for(const r of rows){
  const topic=storyTopic(r.copy||JSON.parse(r.terms).join(' '),{phase:r.phase,bank:r.bank||r.subject,allowNames:true})
  recordStory(sql,'auto:'+r.incident,topic,r.attempted)
 }
}
export function covered(sql,topic,now){
 if(!topic)return false
 return !!sql.exec(`SELECT 1 FROM posted_topics p
  LEFT JOIN tg_publish t ON t.id=substr(p.id,4) AND p.id LIKE 'tg:%'
  WHERE p.topic=? AND p.stamp>? AND
   (p.id NOT LIKE 'tg:%' OR t.state IN ('sent','uncertain') OR
   (t.state IN ('pending','preparing') AND t.expires>?)) LIMIT 1`,topic,now-14*DAY,now).toArray()[0]
}
export function recordStory(sql,id,topic,now){
 if(topic)sql.exec('INSERT OR IGNORE INTO posted_topics VALUES(?,?,?)',id,topic,now)
}
