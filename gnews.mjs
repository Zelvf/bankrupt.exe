// https://gnews.io/docs/search-endpoint · https://gnews.io/docs/error-handling
// Essential only. Configure GNEWS_API_KEY as a Worker secret after activation.
// Each query pairs local bank terms with evidence of a cyber incident. Restrict
// matching to headline/description, never pass article bodies or media through.
import {cleanText,relevant} from './news-sources.mjs'
import {canonical} from './incident.mjs'
import {initService,stageService,pruneService,serviceSearches,serviceWatch} from './service-sources.mjs'
export {serviceWatch}
const minute=60000,day=1440*minute,quota=1000
const topics=[
 ['en','(bank OR banks OR banking OR HSBC OR Barclays OR Citi) AND (cyberattack OR "cyber attack" OR ransomware OR DDoS OR "data breach" OR "unauthorized access" OR "data theft" OR hacked)'],
 ['es-pt','(banco OR bancos OR bancaria OR bancário) AND (ciberataque OR "ataque hacker" OR hackeo OR "filtración de datos" OR ransomware OR "vazamento de dados" OR invasão)'],
 ['ja-zh','(銀行 OR 银行) AND (サイバー攻撃 OR 不正アクセス OR 情報漏洩 OR 情報流出 OR ランサムウェア OR 駭客 OR 外洩 OR 網路攻擊 OR 黑客 OR 数据泄露 OR 网络攻击 OR 勒索软件)'],
 ['hi-mr-bn','(बैंक OR बँक OR बँकेवर OR ব্যাংক OR ব্যাঙ্ক) AND (हैक OR "साइबर हमला" OR "डेटा लीक" OR "सायबर हल्ला" OR হ্যাক OR সাইবার OR "তথ্য ফাঁস")'],
 ['fr-it','(banque OR banques OR banca OR banche) AND (cyberattaque OR piratage OR "fuite de données" OR rançongiciel OR ransomware OR "attacco informatico" OR "furto di dati")'],
 ['ar-he','(بنك OR بنوك OR البنك OR المصرف OR בנק OR הבנק) AND (اختراق OR "هجوم سيبراني" OR تسريب OR "هجوم إلكتروني" OR "מתקפת סייבר" OR "דליפת מידע" OR כופרה)'],
 ['de-nl-no-sv','(Bank OR Banken OR banker) AND (Cyberangriff OR Hackerangriff OR Datenleck OR datalek OR cyberaanval OR dataangrep OR hackerangrepp OR cyberattack OR dataintrång OR ransomware)'],
 ['id-tr','(bank OR banka OR bankası) AND (diretas OR "serangan siber" OR "kebocoran data" OR "siber saldırı" OR "veri sızıntısı" OR hacklendi)'],
 ['ru-uk','(банк OR банка OR банки OR банку) AND (кибератака OR взлом OR "утечка данных" OR кібератака OR злам OR "витік даних" OR DDoS)'],
 ['ta-te-ml-pa','(வங்கி OR బ్యాంక్ OR ബാങ്ക് OR ਬੈਂਕ) AND (ஹேக் OR சைபர் OR "தரவு கசிவு" OR హ్యాక్ OR "సైబర్ దాడి" OR ഹാക്ക് OR "സൈബർ ആക്രമണം" OR ਹੈਕ OR "ਸਾਈਬਰ ਹਮਲਾ")'],
 ['ro-el','(bancă OR banca OR bănci OR τράπεζα OR τράπεζες) AND ("atac cibernetic" OR "scurgere de date" OR ransomware OR κυβερνοεπίθεση OR "διαρροή δεδομένων")']
]
// Combining marks in Indic words are not letters in Unicode. Quote those
// tokens too so they obey GNews's literal-phrase query syntax.
const queryText=q=>q.replace(/"[^"]+"|[\p{L}\p{M}\p{N}]+/gu,word=>
 !word.startsWith('"')&&/\p{M}/u.test(word)?'"'+word+'"':word)
const moreBanks=/בנק|बँक|బ్యాంక|ബാങ്ക|ਬੈਂਕ|τράπεζ|bancă|bănci/iu
const moreCyber=/סייבר|דליפת מידע|כופרה|सायबर|హ్యాక్|సైబర్|ഹാക്ക്|സൈബർ|ਹੈਕ|ਸਾਈਬਰ|κυβερνοεπίθεση|διαρροή δεδομένων|scurgere de date|dataangrep|dataintrång|кібер|злам|витік/iu
const blocked=/(^|\.)(?:x\.com|twitter\.com|t\.co|facebook\.com|reddit\.com|instagram\.com|youtube\.com|tiktok\.com|news\.google\.com|gnews\.io|t\.me|linkedin\.com|localhost|local|internal)$/i
const normalizeHost=h=>h.replace(/^(?:www|m|amp)\./,'')
function article(a,from,now,service=false){
 try{
  const title=cleanText(a.title,400),summary=cleanText(a.description,780)
  const text=title+' '+summary
  const stamp=Date.parse(a.publishedAt)
  if(!title||!(stamp>=from&&stamp<=now)||!/^[a-z]{2}$/.test(a.lang))return
  const u=new URL(a.url),publisher=new URL(a.source.url)
  const domain=normalizeHost(publisher.hostname),host=normalizeHost(u.hostname)
  if(u.protocol!=='https:'||u.username||u.password||u.port||u.href.length>1024||
     !['https:','http:'].includes(publisher.protocol)||!domain.includes('.')||!/[a-z]$/i.test(domain)||
     blocked.test(domain)||blocked.test(host)||host!==domain&&!host.endsWith('.'+domain)||
     u.pathname==='/'&&!u.search)return
  const source=cleanText(a.source.name,100)||domain
  if(!service&&!relevant({title,summary})&&!(moreCyber.test(text)&&(/bank|банк|banca/iu.test(text)||moreBanks.test(text)))
     &&!(moreBanks.test(text)&&relevant({title,summary,search:true})))return
  const link=canonical(u.href)
  return {title,summary,link,source,date:new Date(stamp).toISOString(),lang:a.lang,
   domain,search:false,via:'GNews'}
 }catch{return}
}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
function init(sql){
 initService(sql)
 sql.exec(`CREATE TABLE IF NOT EXISTS gnews_log(slot INTEGER PRIMARY KEY,at INTEGER,topic TEXT,status INTEGER,seen INTEGER,added INTEGER,overlap INTEGER,resume INTEGER);
 CREATE TABLE IF NOT EXISTS gnews_sources(link TEXT PRIMARY KEY,at INTEGER);
 CREATE INDEX IF NOT EXISTS gnews_on ON gnews_sources(at)`)
}
const titleKey=t=>t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
function stage(sql,world,articles,now){
 const known=new Set(),titles=new Set()
 for(const i of world.items){
  // Prefer a direct, full publisher link over an index redirect.
  if(i.search)continue
  known.add(canonical(i.link));titles.add(titleKey(i.title))
 }
 let added=0,overlap=0
 for(const a of articles){
  const item=article(a,world.since,now)
  if(!item)continue
  const k=titleKey(item.title)
  if(known.has(item.link)||titles.has(k)||one(sql,'SELECT 1 FROM news_queue WHERE link=? OR titlekey=? LIMIT 1',item.link,k)){
   overlap++;continue
  }
  known.add(item.link);titles.add(k)
  world.items.push(item)
  sql.exec('INSERT OR IGNORE INTO gnews_sources VALUES(?,?)',item.link,now)
  added++
 }
 return {added,overlap}
}
// 960 scheduled searches per UTC day. Global English every six minutes,
// ten regional queries about every 21 minutes and 48 service-only searches.
// Service Watch replaces a regional slot twice an hour. No catch-up bursts.
// Reserve the slot *before* fetching even on timeout, restart or duplicate cron.
export async function ingestGNews(sql,env,world,now=Date.now()){
 if(!env.GNEWS_API_KEY||!world)return
 init(sql)
 const slot=Math.floor(now/minute)
 if(slot%3===2)return
 const last=one(sql,'SELECT status,resume FROM gnews_log ORDER BY slot DESC LIMIT 1')
 if(last?.resume>now)return
 const start=Math.floor(now/day)*day
 if(one(sql,'SELECT count(*) n FROM gnews_log WHERE slot>=?',start/minute).n>=quota)return
 const j=Math.floor(slot/3)*2+slot%3
 const service=j%20===19
 const [topic,q]=service?serviceSearches[Math.floor(j/20)%serviceSearches.length]:
  topics[j%4===0?0:1+(j-Math.floor(j/4)-Math.floor(j/20)-1)%(topics.length-1)]
 if(!one(sql,'INSERT OR IGNORE INTO gnews_log VALUES(?,?,?,0,0,0,0,?) RETURNING slot',slot,now,topic,now+20000))return
 if(slot%60===0){
  pruneService(sql,now)
  sql.exec('DELETE FROM gnews_log WHERE slot<?',slot-14*1440)
  sql.exec('DELETE FROM gnews_sources WHERE at<? AND link NOT IN (SELECT link FROM v_signals WHERE matched IS NOT NULL)',now-14*day)
 }
 const url=new URL('https://gnews.io/api/v4/search')
 url.search=new URLSearchParams({q:queryText(q),from:new Date(world.since).toISOString(),sortby:'publishedAt',max:'25',
  in:'title,description',nullable:'description,content,image',truncate:'content'})
 let status=0,seen=0,added=0,overlap=0,resume=0
 try{
  const res=await fetch(url.href,{redirect:'manual',headers:{'X-Api-Key':env.GNEWS_API_KEY},signal:AbortSignal.timeout(6500)})
  status=res.status
  if(!res.ok){
   const retry=res.headers.get('Retry-After')
   const minimum=retry?(/^\d+$/.test(retry)?now+Number(retry)*1000:Date.parse(retry)):0
   const wait=status===403?start+day:status===401?now+3600000:status===400?now+minute:now+(status===last?.status?15:3)*minute
   resume=Math.max(minimum||0,wait)
   await res.body?.cancel()
  }else{
   const data=await res.json()
   if(!Array.isArray(data.articles)||data.errors?.length||data.articles.length>25)throw Error()
   seen=data.articles.length
   if(service){
    for(const a of data.articles){
     const item=article(a,world.since,now,true)
     if(item)stageService(sql,item)
    }
   }else{
    const stats=stage(sql,world,data.articles,now)
    added=stats.added;overlap=stats.overlap
   }
  }
 }catch{
  status=0;resume=now+(last?.status===0?15:3)*minute
 }
 sql.exec('UPDATE gnews_log SET status=?,seen=?,added=?,overlap=?,resume=? WHERE slot=?',status,seen,added,overlap,resume,slot)
 world.checks.push({source:'GNews · '+topic,lang:'mul',ok:status===200,seen})
}
export function gnewsStatus(sql,env,now=Date.now()){
 if(!env.GNEWS_API_KEY)return {configured:false}
 init(sql)
 const today=one(sql,`SELECT count(*) requests,coalesce(sum(status=200),0) success,coalesce(sum(seen),0) results,
 coalesce(sum(added),0) candidates,coalesce(sum(overlap),0) overlapping FROM gnews_log WHERE slot>=?`,Math.floor(now/day)*1440)
 const recent=one(sql,`SELECT count(v.link) evidence,count(DISTINCT v.matched) casesWithEvidence
 FROM gnews_sources g JOIN v_signals v ON v.link=g.link WHERE g.at>=?`,now-10*day)
 return {configured:true,quota,today,serviceGroups:serviceWatch(sql,now).length,last:one(sql,'SELECT * FROM gnews_log ORDER BY slot DESC LIMIT 1'),last10Days:recent}
}
