// The activation timestamp is durable. A deploy, restart or account pause
// cannot replay historical posts or reopen the inbound draft queue.
export function enablePublishedLinks(sql,now=Date.now()){
 sql.exec("INSERT OR IGNORE INTO tg_cursor(k,v) VALUES('publishedLinks',?)",now)
}
export function linksSince(sql){
 return sql.exec("SELECT v FROM tg_cursor WHERE k='publishedLinks'").toArray()[0]?.v
}
// Preserve historical delivery records for the private owner dashboard.
export function publicationReceipts(sql){
 return sql.exec(`SELECT n.remote,n.state,n.attempted,w.kind,p.state AS privateState,g.state AS groupState
 FROM news_x n JOIN wire_log w USING(incident)
 LEFT JOIN tg_delivery p ON p.id='posted:'||n.remote
 LEFT JOIN tg_delivery g ON g.id='group:posted:'||n.remote
 WHERE n.incident NOT IN (SELECT incident FROM x_members) AND n.attempted>=(SELECT v FROM tg_cursor WHERE k='publishedLinks')
 ORDER BY n.attempted DESC LIMIT 15`).toArray()
}
