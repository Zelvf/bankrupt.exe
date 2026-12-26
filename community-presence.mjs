// Presence is ephemeral. Visible tabs renew independently but one browser
// contributes at most one viewer to each counter. Missed exits expire.
export class Presence{
 sessions=new Map()
 lastSweep=0
 update({uid,tab,bank,room,now,leave}){
  if(typeof tab!=='string'||!/^[a-z0-9-]{8,50}$/i.test(tab))return false
  if(now-this.lastSweep>=3000){
   for(const [id,tabs] of this.sessions){
    for(const [key,entry] of tabs)if(now-entry.at>=50000)tabs.delete(key)
    if(!tabs.size)this.sessions.delete(id)
   }
   this.lastSweep=now
  }
  const tabs=this.sessions.get(uid)||new Map()
  tabs.delete(tab)
  if(!leave){
   if(!tabs.size&&this.sessions.size>=30000&&!this.sessions.has(uid))return false
   if(tabs.size>=12)tabs.delete(tabs.keys().next().value)
   tabs.set(tab,{at:now,bank,room})
  }
  if(tabs.size)this.sessions.set(uid,tabs)
  else this.sessions.delete(uid)
  return true
 }
 count(bank,room){
  let bankWatching=0,roomWatching=0
  if(bank||room)for(const tabs of this.sessions.values()){
   let b=false,r=false
   for(const t of tabs.values()){
    if(bank&&t.bank===bank)b=true
    if(room&&t.room===room)r=true
   }
   if(b)bankWatching++
   if(r)roomWatching++
  }
  return {watching:this.sessions.size,bankWatching,roomWatching}
 }
}
