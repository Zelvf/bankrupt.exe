export function initSocial(sql){
 sql.exec(`
 CREATE TABLE IF NOT EXISTS cm_people (uid TEXT PRIMARY KEY, name TEXT UNIQUE COLLATE NOCASE, seen INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS cm_messages (id TEXT PRIMARY KEY, room TEXT NOT NULL, uid TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL, hidden INTEGER DEFAULT 0);
 CREATE INDEX IF NOT EXISTS cm_thread ON cm_messages(room,at);
 CREATE INDEX IF NOT EXISTS cm_speaker ON cm_messages(uid,at);
 CREATE TABLE IF NOT EXISTS cm_flags (id TEXT,uid TEXT,PRIMARY KEY(id,uid));
 CREATE TABLE IF NOT EXISTS cm_follows (uid TEXT,room TEXT,title TEXT,since INTEGER,PRIMARY KEY(uid,room));
 CREATE TABLE IF NOT EXISTS cm_activity (n INTEGER PRIMARY KEY AUTOINCREMENT,room TEXT,summary TEXT,actor TEXT,at INTEGER,mid TEXT);
 CREATE INDEX IF NOT EXISTS cm_updates ON cm_activity(room,n);
 CREATE INDEX IF NOT EXISTS cm_link ON cm_activity(mid);`)
}
const bad=(error,status=400)=>({error,status})
const rows=(sql,q,...args)=>sql.exec(q,...args).toArray()
const one=(sql,q,...args)=>rows(sql,q,...args)[0]
const latest=sql=>one(sql,'SELECT coalesce(max(n),0) n FROM cm_activity').n
export function profileFor(sql,ctx,uid){
 const verified=ctx.verifiedCount(uid)
 const name=one(sql,'SELECT name FROM cm_people WHERE uid=?',uid)?.name||'Observer '+uid.slice(0,6).toUpperCase()
 return {id:uid,name,verified,reputation:verified*10}
}
// One log shared by all followers prevents fan-out writes in busy rooms.
export function notifyRoom(sql,ctx,room,summary,actorUid,mid=null){
 sql.exec('INSERT INTO cm_activity(room,summary,actor,at,mid) VALUES(?,?,?,?,?)',room,summary,actorUid||'',ctx.now,mid)
 if(latest(sql)%100===0){
  sql.exec('DELETE FROM cm_activity WHERE n<=(SELECT max(n)-10000 FROM cm_activity) OR at<?',ctx.now-30*86400000)
  sql.exec('DELETE FROM cm_messages WHERE rowid IN (SELECT rowid FROM cm_messages ORDER BY rowid DESC LIMIT -1 OFFSET 12000) OR at<?',ctx.now-30*86400000)
  sql.exec('DELETE FROM cm_flags WHERE id NOT IN (SELECT id FROM cm_messages)')
 }
}
export function socialAction(sql,ctx,input){
 const {uid,now}=ctx,{action,room,id,on}=input
 if(action==='profile'){
  const name=ctx.clean(input.name,24)
  if(!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{1,23}$/u.test(name)||/admin|official|moderator|support|verified|bankrupt|kratos|observer\s*[a-f0-9]{6}/i.test(name))
   return bad('Use 2–24 letters, numbers, spaces, dots or dashes. Staff names are reserved.')
  if(one(sql,'SELECT 1 FROM cm_people WHERE name=? AND uid<>?',name,uid))return bad('That name is already taken.',409)
  sql.exec('INSERT INTO cm_people(uid,name) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET name=excluded.name',uid,name)
 }else if(action==='read'){
  sql.exec('INSERT INTO cm_people(uid,seen) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET seen=excluded.seen',uid,latest(sql))
 }else if(action==='follow'){
  if(!ctx.validRoom(room)||typeof on!=='boolean')return bad('Select a valid discussion.')
  if(on){
   if(one(sql,'SELECT count(*) n FROM cm_follows WHERE uid=?',uid).n>=50)return bad('You can follow up to 50 discussions.')
   sql.exec('INSERT OR IGNORE INTO cm_follows VALUES(?,?,?,?)',uid,room,ctx.roomTitle(room).slice(0,160),latest(sql))
  }else sql.exec('DELETE FROM cm_follows WHERE uid=? AND room=?',uid,room)
 }else if(action==='message'){
  if(!ctx.validRoom(room))return bad('Unknown discussion.',404)
  const text=ctx.clean(input.text,400)
  if(!text)return bad('Use up to 400 characters. Leave out links, personal information and account details.')
  if(one(sql,'SELECT id FROM cm_messages WHERE uid=? AND at>? AND text=? COLLATE NOCASE',uid,now-60000,text))return bad('You already sent this message.',409)
  const id=crypto.randomUUID()
  sql.exec('INSERT INTO cm_messages(id,room,uid,text,at) VALUES(?,?,?,?,?)',id,room,uid,text,now)
  notifyRoom(sql,ctx,room,profileFor(sql,ctx,uid).name+' posted a message',uid,id)
  return {id}
 }else if(action==='remove'||action==='flag'){
  if(typeof id!=='string')return bad('Choose a message.')
  const m=one(sql,'SELECT uid,room FROM cm_messages WHERE id=?',id)
  if(!m||!ctx.admin&&m.room!==room)return bad('Message is no longer available.',404)
  if(action==='remove'){
   if(!ctx.admin&&m.uid!==uid)return bad('Only the author can remove this message.',403)
   sql.exec('DELETE FROM cm_messages WHERE id=?',id)
   sql.exec('DELETE FROM cm_flags WHERE id=?',id)
   sql.exec('DELETE FROM cm_activity WHERE mid=?',id)
  }else{
   if(m.uid===uid)return bad('Use Remove for your own messages.')
   sql.exec('INSERT OR IGNORE INTO cm_flags VALUES(?,?)',id,uid)
   if(one(sql,'SELECT count(*) n FROM cm_flags WHERE id=?',id).n>=3){
    sql.exec('UPDATE cm_messages SET hidden=1 WHERE id=?',id)
    sql.exec('DELETE FROM cm_activity WHERE mid=?',id)
   }
  }
 }else return bad('Unknown action.')
 return {}
}
export function socialState(sql,ctx,room){
 const {uid}=ctx
 const following=rows(sql,'SELECT room,title FROM cm_follows WHERE uid=? ORDER BY rowid DESC',uid)
 let alerts=[]
 if(following.length){
  const seen=one(sql,'SELECT seen FROM cm_people WHERE uid=?',uid)?.seen||0
  alerts=rows(sql,`SELECT a.room,f.title,a.summary AS text,a.at,a.n FROM cm_follows f
   JOIN cm_activity a ON a.room=f.room AND a.n>f.since
   WHERE f.uid=? AND a.actor<>? ORDER BY a.n DESC LIMIT 40`,uid,uid).map(({n,...item})=>({...item,read:n<=seen}))
 }
 const unread=alerts.filter(a=>!a.read).length
 if(!room)return {unread}
 const people=new Map()
 const person=id=>{
  if(!people.has(id))people.set(id,profileFor(sql,ctx,id))
  return people.get(id)
 }
 const messages=rows(sql,`SELECT m.id,m.room,m.uid,m.text,m.at,EXISTS(SELECT 1 FROM cm_flags f WHERE f.id=m.id AND f.uid=?) flagged
  FROM cm_messages m WHERE m.room=? AND m.hidden=0 ORDER BY m.at DESC,m.rowid DESC LIMIT 60`,uid,room)
  .reverse().map(({uid:id,flagged,...m})=>({...m,text:flagged?'Hidden after your flag':m.text,author:person(id),mine:id===uid,flagged:!!flagged}))
 return {me:person(uid),messages,following,alerts,unread}
}
export function flaggedMessages(sql,ctx){
 if(!ctx.admin)return []
 return rows(sql,'SELECT m.*,count(*) flags FROM cm_messages m JOIN cm_flags f USING(id) GROUP BY m.id ORDER BY flags DESC,m.at DESC LIMIT 100')
}
