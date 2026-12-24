// A private service binding supplies only IDs and categories, never raw posts,
// arbitrary message text, URLs, credentials or recipient information.
import {banks} from './signals.mjs'
import {bankAccounts} from './x-rules.mjs'
const known=new Set([...banks.map(b=>b[0]),...bankAccounts.values(),'Crédit Mutuel Arkéa'])
const types=new Set(['Ransomware','Theft','Data exposure','Disruption','Cyber incident','Service notice','Investigation','Sector context'])
const lanes=new Set(['Bank lead','Context','Service notice','Check claim','Possible update','Unverified lead'])
const aiClaims=new Set(['AI disputed','Possible defensive AI','AI mentioned · unverified'])
const id=s=>typeof s==='string'&&/^[1-9]\d{0,21}$/.test(s)
const day=86400000
export function initAlerts(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS research_alerts(gid TEXT PRIMARY KEY, post TEXT UNIQUE, seen INTEGER, note TEXT)')
}
export function queueAlerts(sql,items,now=Date.now()){
 if(!Array.isArray(items)||items.length>25)throw Error('Invalid batch')
 const accepted=[]
 sql.exec('DELETE FROM research_alerts WHERE seen<?',now-day)
 for(const item of items){
  if(!item||!id(item.post)||!id(item.gid)||!Number.isSafeInteger(item.seen)||item.seen<now-day||item.seen>now+30000||!types.has(item.kind)||!lanes.has(item.lane))continue
  const bank=known.has(item.bank)?item.bank:'Bank unidentified'
  const caution=item.lane==='Check claim'?'The claim is disputed. Check the original statement.':
   item.lane==='Service notice'?'A service notice alone does not confirm an attack.':
   item.lane==='Context'?'Sector news. No individual incident confirmed.':
   item.lane==='Possible update'?'Possible follow-up to an earlier incident. Verify before sharing.':
   'Check the source before sharing. The scope and cause are unconfirmed.'
  const note=['Unverified X lead · '+bank,item.kind+(aiClaims.has(item.ai)?' · '+item.ai:''),caution].join('\n')
  sql.exec('INSERT OR IGNORE INTO research_alerts VALUES(?,?,?,?)',item.gid,item.post,item.seen,note)
  accepted.push(item.gid)
 }
 return accepted
}
export function nextAlert(sql,chat,prefix,since,now){
 const r=sql.exec("SELECT a.* FROM research_alerts a LEFT JOIN tg_delivery t ON t.id=(?||a.gid) WHERE a.seen>=? AND a.seen<=? AND (t.id IS NULL OR t.state='retry') ORDER BY a.seen,a.gid LIMIT 1",prefix+'research:',since,now).toArray()[0]
 if(!r)return
 const url='https://x.com/i/status/'+r.post
 return {id:prefix+'research:'+r.gid,body:{chat_id:chat,text:r.note+'\n\n'+url,allow_paid_broadcast:false,link_preview_options:{is_disabled:false,url,show_above_text:false},
  reply_markup:{inline_keyboard:[[{text:'View original on X',url},{text:'Copy note',copy_text:{text:r.note}}]]}}}
}
