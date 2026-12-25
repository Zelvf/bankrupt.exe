// Only aggregates from the existing ingestion tables cross the public boundary.
export function monitoringStats(sql,now=Date.now()){
 const start=now-86400000
 const query=(q,...args)=>sql.exec(q,...args).toArray()[0]
 const {reads,checks,last}=query(`SELECT sum(json_extract(info,'$.count')) reads,
  count(*) checks,max(at) last FROM runs WHERE at>? AND at<=?`,new Date(start).toISOString(),new Date(now).toISOString())
 const {feeds}=query("SELECT count(*) feeds FROM news_feeds WHERE source NOT LIKE 'GNews%' AND success>? AND success<=?",start,now)
 const {headlines,samples,delay,recentN,recentDelay,olderN,olderDelay}=query(`SELECT count(DISTINCT titlekey) headlines,
   count(CASE WHEN published>0 AND published<=added THEN 1 END) samples,
   round(avg(age)) delay,
   count(CASE WHEN age<=86400 THEN 1 END) recentN,
   round(avg(CASE WHEN age<=86400 THEN age END)) recentDelay,
   count(CASE WHEN age>86400 THEN 1 END) olderN,
   round(avg(CASE WHEN age>86400 THEN age END)) olderDelay
   FROM (SELECT titlekey,added,published,
    CASE WHEN published>0 AND published<=added THEN (added-published)/1000.0 END age
    FROM news_queue WHERE added>? AND added<=?)`,start,now)
 const {verified}=query('SELECT count(*) verified FROM v_cases WHERE created>? AND created<=?',start,now)
 const {social}=query('SELECT count(*) social FROM research_alerts WHERE seen>? AND seen<=?',start,now)
 return {at:now,reads,checks,last,feeds,headlines,samples,delay,recentN,recentDelay,olderN,olderDelay,verified,social}
}
