// Never place raw URLs or handles in a recap. An X status URL can attach
// a second post to the video. Preserve the underlying links in storage.
const publications=new Map([
 ['in.gr','in Greece'],['tovima.com','To Vima'],['reuters.com','Reuters'],['apnews.com','Associated Press'],['bbc.co.uk','BBC News'],['bbc.com','BBC News'],
 ['cnbc.com','CNBC'],['bloomberg.com','Bloomberg'],['securityweek.com','SecurityWeek'],
 ['therecord.media','The Record'],['bleepingcomputer.com','BleepingComputer'],['databreaches.net','DataBreaches'],
 ['ft.com','Financial Times'],['thehackernews.com','The Hacker News'],['nbcnews.com','NBC News'],
 ['bankinfosecurity.com','BankInfoSecurity'],['timesofindia.indiatimes.com','Times of India']
])
// Only identifiable news desks can be named in addition to X.
const desks=new Map([
 ['bscnews','BSC News'],['watcherguru','Watcher Guru'],['nbcnews','NBC News'],['bbcnews','BBC News'],
 ['spectatorindex','The Spectator Index'],['reuters','Reuters'],['ap','Associated Press'],
 ['cnbc','CNBC'],['coinbureau','Coin Bureau'],['theblock__','The Block'],['coindesk','CoinDesk'],
 ['bricsinfo','BRICS News'],['leadingreport','Leading Report'],['bloomberg','Bloomberg'],
 ['bleepincomputer','BleepingComputer'],['securityweek','SecurityWeek'],['therecord_media','The Record'],
 ['thehackersnews','The Hacker News'],['darkwebinformer','Dark Web Informer'],['thecircuitry_','The Circuitry']
])
const domain=/\b(?:[a-z0-9-]+\.)+[a-z]{2,}\b/gi
function name(host){
 host=host.toLowerCase().replace(/^(?:www|amp|m)\./,'')
 return publications.get(host)||host.replace(/\.(?:co|com|org|gov|net)\.[a-z]{2}$|\.[a-z]+$/,'')
  .replace(/[.\-]+/g,' ').replace(/\b\w/g,x=>x.toUpperCase())
}
export function recapText(text){
 return text.replace(domain,host=>name(host)).replace(/\s+/g,' ').trim()
}
export function sourceNames(rows){
 const social=new Set(),articles=new Set()
 let x=false
 for(const r of rows){
  if(r.source.startsWith('post:')){
   x=true
   const title=desks.get(r.byline?.toLowerCase())
   if(title)social.add(title)
  }else{
   const host=new URL(r.source).hostname
   const title=r.outlet?.trim()
   if(publications.has(host.replace(/^www\./,'')))articles.add(name(host))
   else if(title&&/^[\p{L}\p{N} &’'-]{2,52}$/u.test(title))articles.add(title)
   else if(host!=='news.google.com')articles.add(name(host))
  }
 }
 const labels=[...new Set([...(x?['X']:[]),...articles,...social].map(recapText).filter(Boolean))]
 return labels.slice(0,6).join(', ')
}
