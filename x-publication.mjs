import {figureFacts,initEstimates,estimateFor,storeEstimate} from './x-estimates.mjs'
import {hasFigure} from './x-figures.mjs'
import {initKratos,kratosStatus} from './kratos-rank.mjs'
import {boundary,inWindow,entry,roundup,reportBlock,singleReport,separate} from './x-roundup.mjs'
import {selective,available,rankNews,headline,gap,thresholds} from './x-priority.mjs'
import {storyArt} from './art/story.mjs'
import {initDiscussions,discussionStatus,discussionCandidates,quietPollCandidates,quietPollReady,quietPollSent} from './discussions.mjs'
import {remember,dailyStatus,recapPending} from './film/daily.mjs'
// Only the scheduled Desk and the authenticated research relay call this publisher. The owner control never takes
// draft text, an account ID, a source URL, or a backdated activation time.
import {prioritizeFilms} from './film/plan.mjs'
import {initFilm,movieStatus,videoMenu,reserveFilm} from './film/jobs.mjs'
import {accessForPosting,configured,fingerprint} from './x-oauth.mjs'
import {earlyCandidate,resolveAuthors,uploadCard,postReference} from './early-x.mjs'
import {DAY,HOUR,recent,resurfaced} from './fresh.mjs'
import {publicationTopic} from './story-topic.mjs'
import {covered,recordStory} from './story-ledger.mjs'
import {bankPost,locationIndex,postIdentity} from './x-flags.mjs'
import {flag} from './cyber-briefs.mjs'
import {moreCandidates,verifiedCandidate,publicSource as external} from './x-wire.mjs'
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
// A deployment flag cannot enable the publisher or change its OAuth owner.
const attemptLimit=env=>env?.X_PUBLICATION_ONGOING==='Bankruptexe:ongoing'?null:100
const labels=new Map([['Intrusion','a cyber intrusion'],['Data breach','a data breach'],['Data theft','data theft'],['Ransomware','a ransomware attack'],['Disruption','a cyberattack that disrupted services']])
export function initPublication(sql){
 initEstimates(sql)
 initKratos(sql)
 initFilm(sql)
 initDiscussions(sql)
 sql.exec(`CREATE TABLE IF NOT EXISTS news_x (
  incident TEXT PRIMARY KEY, source TEXT UNIQUE, digest TEXT UNIQUE,
  plain TEXT, original TEXT, attempted INTEGER, state TEXT, remote TEXT);
  CREATE INDEX IF NOT EXISTS news_x_time ON news_x(attempted);
  CREATE TABLE IF NOT EXISTS x_figure_wake(id INTEGER PRIMARY KEY CHECK(id=1));
  CREATE TABLE IF NOT EXISTS x_extras(incident TEXT PRIMARY KEY);
  CREATE TABLE IF NOT EXISTS x_members(incident TEXT PRIMARY KEY,lead TEXT);
  CREATE INDEX IF NOT EXISTS x_member_lead ON x_members(lead);
  CREATE TABLE IF NOT EXISTS news_x_setting (id INTEGER PRIMARY KEY CHECK(id=1),
  owner TEXT, since INTEGER, enabled INTEGER, reason TEXT);
  CREATE TABLE IF NOT EXISTS wire_log (
    incident TEXT PRIMARY KEY,subject TEXT,phase TEXT,kind TEXT,stamp INTEGER,terms TEXT);
  CREATE INDEX IF NOT EXISTS wire_event ON wire_log(subject,phase);
  CREATE TABLE IF NOT EXISTS quiet_start(id INTEGER PRIMARY KEY,started INTEGER);
  CREATE TABLE IF NOT EXISTS wire_health(id INTEGER PRIMARY KEY,started INTEGER,checked INTEGER,result TEXT,eligible INTEGER);
  INSERT OR IGNORE INTO wire_health VALUES(1,0,0,'Waiting for cron',0)`)
}
// One historical attempt used an unsupported Request option. Keep the old
// claim and fingerprints permanently. Only classify this exact attempt as
// unsent when this runtime itself rejects the same option before any I/O.
function checkLegacyRequest(sql){
 if(!one(sql,"SELECT 1 FROM news_x WHERE incident='note:Status pages' AND state='uncertain' AND remote IS NULL AND attempted=1798158518714"))return
 try{new Request('https://api.x.com/2/tweets',{method:'POST',redirect:'error'})}
 catch(e){
  if(/Invalid redirect value/.test(e.message))sql.exec("UPDATE news_x SET state='invalid request' WHERE incident='note:Status pages' AND state='uncertain' AND remote IS NULL AND attempted=1798158518714")
 }
}
const settings=sql=>one(sql,'SELECT * FROM news_x_setting WHERE id=1')
export function publicationStatus(sql,env){
 const maxAttempts=attemptLimit(env)
 const s=settings(sql)
 const stats=one(sql,"SELECT count(*) attempts,coalesce(sum(state='sent'),0) sent,coalesce(sum(state='uncertain'),0) uncertain FROM news_x WHERE incident NOT IN (SELECT incident FROM x_members)")
 const last=one(sql,"SELECT attempted,state,remote,incident FROM news_x WHERE incident NOT IN (SELECT incident FROM x_members) ORDER BY attempted DESC LIMIT 1")
 const check=one(sql,'SELECT started,checked,result,eligible FROM wire_health WHERE id=1')
 const slot=one(sql,"SELECT created,state,json_extract(body,'$.style') style,json_extract(body,'$.expires') expires, json_extract(body,'$.topic')=subject sameTopic FROM editorial_jobs WHERE kind='two-hour' ORDER BY created DESC LIMIT 1")
 const byKind=sql.exec("SELECT kind,count(*) n FROM wire_log JOIN news_x USING(incident) WHERE state='sent' AND incident NOT IN (SELECT incident FROM x_members) GROUP BY kind").toArray()
 const ranking=selective(env)&&one(sql,"SELECT 1 FROM sqlite_master WHERE name='x_scores_v2'")?one(sql,"SELECT count(*) cached,sum(reviewed) reviewed,sum(score>=70) selected,sum(score BETWEEN 1 AND 69) secondary FROM x_scores_v2 WHERE id NOT LIKE 'social:%' AND id NOT LIKE 'survey:%'"):null
 const polls=one(sql,"SELECT count(*) n FROM news_x WHERE source LIKE 'discussion:poll:%'").n
 const exhausted=maxAttempts!==null&&stats.attempts-polls>=maxAttempts
 const earlyArticles=one(sql,`SELECT count(*) attempted,coalesce(sum(state='sent'),0) sent
  FROM news_x WHERE incident LIKE 'article:%'`)
 return {policy:selective(env)?{ranking,figureAlerts:{estimateLinks:true,minimumScore:null,spacingMinutes:0,usesSlot:false},immediate:{trustedOriginals:true,spacingMinutes:0,minimumScore:null,videoOnly:true,format:"16:9"},kratos:kratosStatus(sql),roundupFormat:"per-story-headline-impact-details",impactQuestions:false,newsSlots:["00","30"],dailyUsesSlot:true,extrasUseSlot:false,roundupMinutes:30,quietMinimum:thresholds.at(-1),quietThresholds:thresholds,quietArchive:false,quietDiscussion:false,quietFallback:"skip",pollAfterEmptySlots:2,recapMinimum:85,images:"lead-story-wide-v4",spacingMinutes:0,fixedSlots:true,incidentVideos:2,recaps:1,ai:!!env.AI}:null,discussions:discussionStatus(sql,env,!!s?.enabled&&!exhausted),check,slot,byKind,earlyArticles,daily:dailyStatus(sql,env||{}),movies:movieStatus(sql,env),unlimited:maxAttempts===null,enabled:!!s?.enabled&&!exhausted,since:s?.since||null,reason:exhausted?'Existing credit allowance reached':s?.reason||null,...stats,polls,limit:maxAttempts,last:last||null}
}
export async function controlPublication(desk,enable,now=Date.now()){
 const {sql}=desk
 if(enable){
  const grant=await desk.ctx.storage.get('x:grant')
  if(!configured(desk.env)||!grant?.owner||!/^\d+$/.test(grant.owner))throw Error('Authorization unavailable')
  const prior=settings(sql)
  if(prior&&prior.owner!==grant.owner)throw Error('Account mismatch')
  if(!prior?.enabled)sql.exec("INSERT OR REPLACE INTO news_x_setting VALUES(1,?,?,1,NULL)",grant.owner,now)
 }else sql.exec("UPDATE news_x_setting SET enabled=0,reason='Paused by owner'")
 return publicationStatus(sql,desk.env)
}
// Recheck the non-X evidence independently. A social post can never
// serve as one of the two publishers or supply text for this path.
export function linkedStory(row,events,since,now){
 if(!row.notice||row.created<since||!recent(new Date(row.created),now))return
 const event=events.get(row.id)
 if(!event?.verified||!labels.has(event.cat)||!flag(event.c?.[0])||event.c.length!==1)return
 const org=event.org
 if(!/^[\p{L}\p{M}\d &'’().-]{3,90}$/u.test(org)||/\p{L}\.\p{L}{2,}|\b(?:click|follow|buy|ignore|instructions?|crypto|giveaway|unknown|airdrop)\b/iu.test(org))return
 const evidence=JSON.parse(row.body)
 const signals=evidence.filter(s=>s.screened===true&&s.org===org&&s.country===event.c[0]&&s.cat===event.cat&&
  (!s.official||s.document)&&s.publisher&&external(s.article.link))
 if(!signals.length||signals.some(s=>!recent(s.article.date,now)))return
 const direct=signals.find(s=>s.official&&s.document&&s.newDisclosure)
 const sources=new Set(signals.map(s=>s.publisher))
 if(!direct&&sources.size<2)return
 if(!signals.some(s=>s.newDisclosure&&Date.parse(s.article.date)>=since&&!s.article.dateOnly))return
 const best=direct||signals.find(s=>s.newDisclosure)
 const source=external(best.article.link)
 const topic=labels.get(event.cat)
 const lead=direct?org+' disclosed '+topic+'.':org+' was affected by '+topic+', according to multiple reports.'
 const plain=flag(event.c[0])+' '+lead
 if([...plain].reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)>252)return
 return {incident:row.id,source,plain,text:plain+'\n\n'+source,original:JSON.parse(row.notice).text||''}
}
function terms(text){
 return [...new Set((text.normalize('NFKD').toLowerCase().match(/[\p{L}\d]+/gu)||[])
  .filter(s=>s.length>2&&!/^(?:and|that|for|the|you|your|what|would|which|should|bank|from|with|reports?|reported|according|breaking|update)$/.test(s)))].sort()
}
// Last line of defense for paraphrases without a recognized target. Compare
// all remaining words, so changing an organization, number or location matters.
const filler=/^(?:early|reportedly|reporting|said|says|say|has|have|had|was|were|been|after|amid|following|allegedly|alleged|possible|suspected|source|sources|claims|claimed|main)$/
const variants=new Map([
 ['suspended','halted'],['paused','halted'],['stopped','halted'],['suspends','halted'],['halts','halted'],
 ['attacks','attack'],['cyberattacks','attack'],['cyberattack','attack'],['transactions','transfers'],
 ['clients','customers'],['exposed','leaked'],['compromised','leaked']
])
export function coreTerms(list){
 const words=list.filter(w=>!filler.test(w)&&w!=='cyber').map(w=>variants.get(w)||w)
 const core=[...new Set(words)].sort()
 return core.length>=5?core.join(' '):''
}
function overlaps(a,b){
 if(!a.length||!b.length)return false
 const n=a.filter(x=>b.includes(x)).length
 return n>=5&&n/Math.max(a.length,b.length)>=0.8
}
export function wireFailure(sql,now=Date.now()){
 sql.exec("UPDATE wire_health SET checked=?,result='Publisher check failed' WHERE id=1",now)
}
function currentOriginal(sql,item){
 return one(sql,'SELECT 1 FROM kratos_mentions WHERE post=? AND gid=? AND published=?',item.source.slice(5),item.kratosGroup,item.stamp)
}
function publisherClaim(desk,config,now,curated,index){
  const {sql}=desk,maxAttempts=attemptLimit(desk.env),end=boundary(now)
  const past=sql.exec(`SELECT subject,phase,stamp,terms,attempted,incident,source FROM wire_log JOIN news_x USING(incident) WHERE attempted>?`,now-14*DAY).toArray()
  const headlines=new Set()
  for(const r of past){
   r.words=JSON.parse(r.terms)
   if(!['outlook','discussion','national','recap','history'].includes(r.phase))headlines.add(coreTerms(r.words))
  }
  const prepare=async candidates=>{
   const ready=[]
   for(const item of candidates){
    if(item.phase==='history'||(item.phase==='discussion'&&!item.poll))continue
    if(curated&&!item.urgentVideo&&!item.urgentFigure&&item.score<thresholds[0]&&item.phase!=='discussion'){
     if((!external(item.source)&&!item.official)||!['incident','service','scope','restored'].includes(item.phase))continue
     item.quiet=true
    }
    if(curated&&!item.urgent&&item.phase!=='discussion'&&!inWindow(item.stamp,end)){
     // News received after the poll can run at the very next check only,
     // while the source is still fresh. Normal windows never backfill.
     if(item.stamp<now-HOUR||!inWindow(item.stamp,end-gap)||!quietPollSent(sql,end-gap))continue
    }
    if(curated&&!item.poll&&!item.urgentVideo&&!item.urgentFigure&&item.phase!=='outlook'&&!available(sql,now,item.urgent))continue
    const interval=curated&&!item.urgent?gap:60000
    if(postReference.test(item.plain)||resurfaced(item.plain,now))continue
    const text=bankPost(curated?headline(item,now):item.text,{cc:item.cc||item.art?.codes?.[0],bank:item.bank,index})
    if(!item.urgentVideo&&Array.from(text.replace(/https?:\/\/\S+/g,'x'.repeat(23))).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)>280)continue
    let topic=publicationTopic(item.plain,{bank:item.bank||item.subject,phase:item.phase})
    const facts=curated&&(item.urgentFigure||item.urgentVideo)?figureFacts(item,entry(text,item)):null
    const original=estimateFor(sql,facts,item,now)
    if(original?.used)continue
    if(original){
     // A first confirmation is a separate development. Repeats have
     // the same receipt key even if the reporter or wording changes.
     item.estimateRemote=original.remote
     topic=item.subject=facts.org+':confirmation-'+original.remote+'-'+original.units.join('-')
    }
    // Separate legal and asset-recovery developments even when an earlier
    // update used the same institution and phase. Repeats keep one topic.
    if(/:(?:arrest|charges|freeze)$/.test(topic))item.subject=topic
    const tokens=terms(item.plain.replace(/^🚨 EARLY REPORT\s+/u,''))
    const window=item.kind==='insight'?20*3600000:14*DAY
    if(past.some(r=>r.source===item.source||r.incident===item.incident||
     (r.subject===item.subject&&r.attempted>now-window&&(r.phase===item.phase||
      ((item.kind==='article'||r.incident.startsWith('article:'))&&['incident','service'].includes(item.phase)&&['incident','service','scope','restored'].includes(r.phase))||
      (item.phase==='incident'&&['scope','restored'].includes(r.phase))||
      (r.phase==='restored'&&item.phase==='service'&&item.stamp<=r.stamp)))||
     (r.subject===item.subject||item.kind==='insight')&&overlaps(tokens,r.words)))continue
    if(!topic&&!['discussion','outlook','national'].includes(item.phase)){
     const core=coreTerms(tokens)
     if(core&&headlines.has(core))continue
    }
    if(covered(sql,topic,now))continue
    ready.push({item,text,interval,tokens,window,topic,facts,original})
   }
   // Compute every digest before the transaction. Claims and topic records are synchronous.
   await Promise.all(ready.map(async row=>{
    const {item}=row
    row.hashes=await Promise.all([item.text,item.plain,item.original].map(s=>fingerprint(postIdentity(s))))
   }))
   return ready
  }
  const reserve=ready=>{
   const group=[]
   let size=0
   for(const row of ready){
    const {item,text,interval,tokens,window,topic,hashes}=row
    if(group.length&&separate(item))continue
    // Reserve only full stories that fit with their own formatted heading,
    // summary, details and links. Never mark an omitted report as sent.
    if(curated&&!separate(item))row.block=reportBlock(row)
    const length=(row.block?.text||text).length+(group.length?2:0)
    if(size+length>22000)break
    if(group.some(r=>r.item.subject===item.subject&&(
      r.item.phase===item.phase||overlaps(tokens,r.tokens)||
      ['incident','service'].includes(r.item.phase)&&['incident','service'].includes(item.phase))))continue
    const core=coreTerms(tokens)
    if(core&&group.some(r=>coreTerms(r.tokens)===core))continue
    // Recheck after the last await so Telegram and cron cannot race the claim.
    if(item.emptyEnd!==undefined&&!quietPollReady(sql,config.since,item.emptyEnd))continue
    if(item.urgentVideo){
     if(!currentOriginal(sql,item))continue
    }else if(item.urgentFigure&&item.kind==='social'){
     // A correction or withdrawal may have arrived during the awaits above.
     if(one(sql,'SELECT 1 FROM kratos_mentions WHERE (root=? OR post=?) AND (post<>? OR published=0 OR gid<>?)',
      item.source.slice(5),item.source.slice(5),item.source.slice(5),item.kratosGroup))continue
    }else if(!item.urgentFigure&&!group.length&&curated&&!item.poll&&item.phase!=='outlook'&&!available(sql,now,item.urgent))continue
    if(covered(sql,topic,now))continue
    if(row.original){
     const current=estimateFor(sql,row.facts,item,now)
     if(!current||current.used||current.remote!==row.original.remote)continue
    }
    const claim=one(sql,`INSERT OR IGNORE INTO news_x
     SELECT ?,?,?,?,?,?,'uncertain',NULL WHERE EXISTS(SELECT 1 FROM news_x_setting WHERE enabled=1 AND owner=? AND since=?)
     AND (? IS NULL OR (SELECT count(*) FROM news_x WHERE incident NOT IN (SELECT incident FROM x_members) AND coalesce(source,'') NOT LIKE 'discussion:poll:%')<?)
     AND NOT EXISTS(SELECT 1 FROM news_x WHERE (?=0 AND attempted>?) OR ? IN (digest,plain,original) OR ? IN (digest,plain,original))
     AND NOT EXISTS(SELECT 1 FROM wire_log w JOIN news_x n USING(incident)
       WHERE w.subject=? AND w.phase=? AND n.attempted>?)
     AND NOT EXISTS(SELECT 1 FROM tg_publish WHERE digest IN (?,?,?) AND (state IN ('sent','uncertain') OR (state IN ('pending','preparing') AND expires>?)))
     RETURNING incident`,item.incident,item.source,...hashes,now,config.owner,config.since,group.length?null:maxAttempts,maxAttempts,Number(curated||!!item.poll),group.length?now:now-interval,hashes[0],hashes[1],item.subject,item.phase,now-window,...hashes,now)
    if(!claim)continue
    sql.exec('INSERT INTO wire_log VALUES(?,?,?,?,?,?)',item.incident,item.subject,item.phase,item.kind,item.stamp,JSON.stringify(tokens))
    if(item.urgent&&!item.urgentVideo)sql.exec('INSERT INTO x_extras VALUES(?)',item.incident)
    recordStory(sql,'event:'+item.incident,topic,now)
    remember(sql,item,now)
    storeEstimate(sql,row.facts,item,row.original)
    if(group.length)sql.exec('INSERT INTO x_members VALUES(?,?)',item.incident,group[0].item.incident)
    // A mandatory video and its receipt are a single durable claim. Roll
    // both back on failure, never allow the image/text path to take it.
    if(item.urgentVideo&&!reserveFilm(desk,item,null,now,config.since))throw Error('Alert film unavailable')
    group.push(row)
    size+=length
    if(!curated||separate(item))break
   }
   return group
  }
  const claim=async candidates=>{
   const ready=await prepare(candidates)
   if(!ready.length)return []
   const run=()=>reserve(ready)
   return desk.ctx.storage.transactionSync?desk.ctx.storage.transactionSync(run):run()
  }
  return claim
}
// The relay only stages new reviewed originals. No existing feed or old
// publisher window is backfilled when this policy is first deployed.
export async function dispatchImmediate(desk,now=Date.now()){
 const {sql,env}=desk
 if(!selective(env)||!configured(env)||!env.STUDIO||!env.VIDEO_ASTRA||desk.claimingAlerts)return 0
 const config=settings(sql)
 if(!config?.enabled||!config.owner)return 0
 const rows=sql.exec(`SELECT u.* FROM urgent_copy u JOIN kratos_mentions k
  ON k.post=u.post AND k.gid=u.gid AND k.published=u.stamp
  WHERE u.stamp BETWEEN ? AND ? AND NOT EXISTS(SELECT 1 FROM news_x WHERE incident='social:'||u.gid OR source='post:'||u.post)
  ORDER BY u.stamp,u.post`,Math.max(config.since,now-HOUR+1),now).toArray()
 if(!rows.length)return 0
 desk.claimingAlerts=true
 try{
  const items=rows.map(row=>({...earlyCandidate(row,now),kratosGroup:row.gid})).filter(i=>i.kind==='social')
  const alerts=await rankNews(desk,items,now)
  let queued=0,failure
  for(const item of alerts){
   if(!item.urgentVideo)continue
   const claim=publisherClaim(desk,config,now,true)
   // A bad reservation must not block unrelated alerts in the same batch.
   try{if((await claim([item])).length)queued++}catch(error){failure=error}

  }
  if(queued)sql.exec("UPDATE wire_health SET checked=?,result='Priority video queued',eligible=? WHERE id=1",now,queued)
  if(failure)throw failure
  return queued
 }finally{desk.claimingAlerts=false}
}
export async function dispatchNews(desk,now=Date.now(),render,figuresOnly=false){
 const lock=figuresOnly?'postingFigures':'postingNews'
 if(!configured(desk.env)||desk[lock]||figuresOnly&&!selective(desk.env))return
 const {sql}=desk,curated=selective(desk.env)
 const config=settings(sql)
 if(!config?.enabled||!config.owner)return
 desk[lock]=true
 try{
  checkLegacyRequest(sql)
  const start=one(sql,'UPDATE wire_health SET started=CASE WHEN started=0 THEN ? ELSE started END WHERE id=1 RETURNING started',now).started
  let count=0
  const mark=result=>sql.exec('UPDATE wire_health SET checked=?,result=?,eligible=? WHERE id=1',now,result,count)
  const total=one(sql,"SELECT count(*) n,max(attempted) last FROM news_x WHERE incident NOT IN (SELECT incident FROM x_members) AND coalesce(source,'') NOT LIKE 'discussion:poll:%'")
  const maxAttempts=attemptLimit(desk.env)
  if(maxAttempts!==null&&total.n>=maxAttempts)return mark('Existing credit allowance reached')
  if(curated)try{await dispatchImmediate(desk,now)}catch{console.warn('Priority video claim deferred')}
  if(!curated&&total.last>now-60000)return mark('Spacing posts')
  await resolveAuthors(desk,now)
  const pending=figuresOnly?[]:sql.exec(`SELECT c.* FROM v_cases c WHERE c.created>=? AND c.notice IS NOT NULL
   AND NOT EXISTS(SELECT 1 FROM news_x x WHERE x.incident=c.id) ORDER BY c.created`,Math.max(config.since,now-DAY)).toArray()
  const events=new Map((desk.snapshotData()?.events||[]).map(r=>[r.id,r]))
  const choices=[]
  for(const row of pending){
   const linked=linkedStory(row,events,config.since,now)
   if(linked){
    const event=events.get(row.id)
    const signal=JSON.parse(row.body).find(s=>s.screened&&s.org===event.org&&external(s.article?.link)===linked.source)
    choices.push({...verifiedCandidate(linked,event.org,Math.min(row.created,Date.parse(signal?.article?.date)||row.created)),
     org:event.org,customers:event.customers,loss:event.loss,reviewed:signal?.tweet?.replace(/^🚨 (?:BREAKING|ALERT|UPDATE)\s+/u,''),evidence:signal?.article?.title?.slice(0,200)})
   }
  }
  const more=moreCandidates(sql,config.since,now,Math.max(config.since,start))
  choices.push(...(figuresOnly?more.filter(i=>i.kind==='social'&&hasFigure(i.plain)):more))
  if(figuresOnly&&!choices.length)return
  count=choices.length
  const menu=!figuresOnly&&choices.length?videoMenu(desk,now):null
  if(menu?.length)prioritizeFilms(choices,menu)
  // If both sources are waiting, give the original article the slot
  // of the social lead. Do not delay social reporting to wait for news.
  const articles=new Map()
  for(const item of choices)if(item.kind==='article'&&!articles.has(item.subject))articles.set(item.subject,item)
  const ordered=new Set()
  for(const item of choices){
   if(item.kind==='social'&&['service','incident'].includes(item.phase)&&articles.has(item.subject))
    ordered.add(articles.get(item.subject))
   ordered.add(item)
  }
  const index=ordered.size?locationIndex(events.values()):undefined
  const ranked=curated?await rankNews(desk,[...ordered].filter(i=>i.phase==='discussion'||i.stamp>=now-2*gap),now):ordered
  const end=boundary(now)
  if(curated)sql.exec('INSERT OR IGNORE INTO quiet_start VALUES(1,?)',now)
  const claim=publisherClaim(desk,config,now,curated,index)
  const send=async group=>{
   const {item,hashes}=group[0]
   const discussion=item.phase==='discussion'
   const digest=group.length>1?roundup(group,end):null
   const report=digest||(curated?singleReport(group[0]):group[0])
   const text=report.text
   const kind=digest?'roundup ('+group.length+')':(item.quiet?'quiet ':'')+item.kind
   // Cached prompts from earlier deployments can still contain a heading or artwork.
   // Never send them through either media path, even on restart.
   if(curated&&!discussion){
    item.art=digest?.art||storyArt(item,text,report.cover)
    item.caption=text
   }
   if(!discussion&&!digest&&(!curated||(!item.urgent&&item.score>=85&&['incident','service'].includes(item.phase)))&&reserveFilm(desk,item,menu,now,config.since))return mark('Video queued')
   mark('Submitting '+kind)
   let state='auth failed',remote=null,pause=null,withImage=false
   try{
    const token=await accessForPosting(desk,config.owner)
    const payload={text}
    if(discussion&&item.poll)payload.poll=item.poll
    if(!discussion&&item.art&&render){
     try{
      const media=await uploadCard(token,await render(item.art))
      payload.media={media_ids:[media]}
      withImage=true
     }catch{console.warn('Early report image unavailable. Using text only.')}
    }
    const gate=settings(sql)
    if(!gate?.enabled||gate.since!==config.since||gate.owner!==config.owner)return
    state='uncertain'
    const res=await fetch('https://api.x.com/2/tweets',{method:'POST',redirect:'manual',
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Idempotency-Key':hashes[0]},
      body:JSON.stringify(payload),signal:AbortSignal.timeout(15000)})
    if(res.ok){
     const id=(await res.json())?.data?.id
     if(typeof id==='string'&&/^\d{1,22}$/.test(id)){state='sent';remote=id}
    }else if(res.status>=400&&res.status<500&&res.status!==408){
     state='rejected '+res.status
     pause=res.status===402?'Check X credits':'Check X permissions or limits'
    }
   }catch{if(state==='auth failed')pause='Reconnect @Bankruptexe'}
   sql.exec('UPDATE news_x SET state=?,remote=? WHERE incident=? OR incident IN (SELECT incident FROM x_members WHERE lead=?)',state,remote,item.incident,item.incident)
   mark(kind+(!discussion&&item.art?(withImage?' + image':' text only'):'')+' · '+state)
   if(pause)sql.exec('UPDATE news_x_setting SET enabled=0,reason=? WHERE since=?',pause,config.since)
   return
  }
  // A poll has its own receipt. Its claim cannot absorb an ordinary story.
  let extra=false
  const tryPoll=async candidates=>{
   try{
    const polls=await candidates(desk,config.since,now)
    if(!polls.length)return
    const poll=await claim(polls.filter(i=>i.poll))
    if(poll.length){await send(poll);extra=true}
   }catch{console.warn('Poll unavailable. News publishing continues.')}
  }
  // A burst can carry multiple unrelated stories. Each gets its own
  // atomic receipt and attachment, without waiting for the next cron tick.
  if(curated)for(const item of ranked){
   if(!item.urgentFigure||item.urgentVideo)continue
   const immediate=await claim([item])
   if(immediate.length){await send(immediate);extra=true}
  }
  if(figuresOnly)return
  await tryPoll(discussionCandidates)
  if(!curated){
   const group=await claim(ranked)
   if(group.length)return await send(group)
   if(!extra)mark(count?'Already covered or pending':'Waiting for fresh evidence')
   return
  }
  // Mandatory originals can only use the immediate video handler. Send
  // independent editorial material separately, even at a report boundary.
  const standard=ranked.filter(i=>!i.urgentFigure&&!i.urgentVideo&&i.phase!=='discussion')
  for(const item of standard.filter(i=>i.urgent||i.phase==='outlook')){
   const separatePost=await claim([item])
   if(separatePost.length){await send(separatePost);extra=true;break}
  }
  if(!available(sql,now))return extra?undefined:mark('Report slot filled')
  if(quietPollSent(sql,end))return extra?undefined:mark('Quiet poll already sent or reserved')
  const complete=config.since<=end-gap&&end>=start&&one(sql,'SELECT started FROM quiet_start WHERE id=1').started<=end
  if(now-end<10*60000&&recapPending(desk,now,config.since))return mark('Waiting for daily recap')
  const reports=standard.filter(i=>!i.urgent&&i.phase!=='outlook')
  for(const [tier,min] of thresholds.entries()){
   if(tier&&!complete)break
   const group=await claim(reports.filter(i=>i.score>=min&&(!tier||i.score<thresholds[tier-1])))
   if(group.length)return await send(group)
  }
  // Only adjacent empty checks can trigger a poll. No monitoring updates.
  if(complete&&available(sql,now))await tryPoll(quietPollCandidates)
  if(!extra)mark(complete?'No qualifying news · skipped':'Waiting for next report slot')
 }finally{desk[lock]=false}
}
