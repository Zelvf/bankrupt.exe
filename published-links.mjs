// The activation timestamp is durable. A deploy, restart or account pause
// cannot replay historical posts or reopen the inbound draft queue.
export function enablePublishedLinks(sql,now=Date.now()){
 sql.exec("INSERT OR IGNORE INTO tg_cursor(k,v) VALUES('publishedLinks',?)",now)
}
export function linksSince(sql){
 return sql.exec("SELECT v FROM tg_cursor WHERE k='publishedLinks'").toArray()[0]?.v
}
export function nextPublished(sql,chat,prefix,since,now){
 const row=sql.exec(`SELECT n.remote FROM news_x n
  LEFT JOIN tg_delivery t ON t.id=?||'posted:'||n.remote
  WHERE n.state='sent' AND n.attempted BETWEEN ? AND ?
  AND length(n.remote) BETWEEN 1 AND 22 AND n.remote NOT GLOB '*[^0-9]*'
  AND n.remote GLOB '[1-9]*' AND (t.id IS NULL OR t.state='retry')
  ORDER BY n.attempted,n.remote LIMIT 1`,prefix,since,now).toArray()[0]
 if(!row)return
 return {id:prefix+'posted:'+row.remote,body:{chat_id:chat,
  text:'https://x.com/Bankruptexe/status/'+row.remote,
  link_preview_options:{is_disabled:true},allow_paid_broadcast:false}}
}
export function publicationReceipts(sql){
 return sql.exec(`SELECT n.remote,n.state,n.attempted,w.kind,p.state AS privateState,g.state AS groupState
 FROM news_x n JOIN wire_log w USING(incident)
 LEFT JOIN tg_delivery p ON p.id='posted:'||n.remote
 LEFT JOIN tg_delivery g ON g.id='group:posted:'||n.remote
 WHERE n.attempted>=(SELECT v FROM tg_cursor WHERE k='publishedLinks')
 ORDER BY n.attempted DESC LIMIT 15`).toArray()
}
