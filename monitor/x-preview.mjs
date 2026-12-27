import {formatDraft} from '../draft-format.mjs'
// A read-only, server-rendered preview. There are deliberately no action buttons.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const when=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC'
function inbox(m){
 if(!m)return ''
 const cost=(m.received*0.005).toFixed(3)
 const ai=m.screening
 const label=code=>({MARKET:'Selected · Market Watch',NATIONAL:'Selected · National alert',FINANCE:'Selected · financial services',FINANCE_UPDATE:'Selected · financial update',INCIDENT:'Selected · incident',NOTICE:'Selected · bank notice',UPDATE:'Selected · update',OTHER:'Held · different target',OPINION:'Held · opinion',UNCLEAR:'Held · uncertain',UNAVAILABLE:'Held · review unavailable'})[code]||'Before AI review'
 const fresh=m.groups.filter(g=>Date.now()-g.seen<300000).length
 const badge=m.active&&m.heartbeat&&Date.now()-m.heartbeat>35000?'Awaiting heartbeat':m.state
 const usage=m.unlimited?null:Math.min(100,100*m.received/m.cap).toFixed(1)
 const metrics=[['X posts',m.unlimited?m.received:m.received+' / '+m.cap],['Dashboard groups',m.leads??m.groups.length],['Forwarded for publishing',m.forwarded??0],['Est. X reads','$'+cost]]
 const check=m.secondReview
 const second=check?'<h2>Second review · 24 hours</h2><aside><b>'+esc(check.model)+'</b><p>'+check.checked+' checked · '+check.recovered+' leads recovered · '+check.repaired+' drafts rescued · '+check.pendingReview+' to review · '+check.unavailable+' unavailable</p>Recovered leads still go through source, timing and duplicate checks. Website receipts track ingestion before merging related reports. A missing receipt after two minutes flags the source for review.</aside>'+
  (check.flagged.length?'<section>'+check.flagged.map(x=>'<article><div class="top"><b>'+esc(x.bank||x.sector||'Report')+'</b><span>'+esc(x.route)+'</span></div><p>'+esc(x.first_code)+' → '+esc(x.second_code)+'</p><div class="meta">Final '+esc(x.decision)+' · Website '+esc(x.site)+'</div><footer><time>'+when(x.seen)+'</time><a href="https://x.com/i/status/'+esc(x.post)+'" target="_blank" rel="noopener noreferrer">Source ↗</a></footer></article>').join('')+'</section>':''):''
 const held=m.reviewQueue||[]
 const watch=held.length?'<section><h2>Needs verification · '+held.length+'</h2><p>Past 24 hours · Private leads only. Links are grouped by target and claim type. An additional post does not confirm the claim.</p>'+held.map(g=>{
  const title=g.target[0].toUpperCase()+g.target.slice(1)
  return '<article><div class="top"><b>'+esc(title)+'</b><span>Unverified</span></div><p>'+esc([g.sector,g.kind,g.ai].filter(Boolean).join(' · '))+'</p><footer><time>'+when(g.seen)+'</time>'+g.links.slice(0,5).map((link,i)=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Source '+(i+1)+' ↗</a>').join('')+'</footer></article>'
 }).join('')+'</section>':''
 const entries=m.groups.map(g=>{
  const editorial=formatDraft(g.copy)
  const recommendation=editorial?'<div class="meta">'+(editorial.mode==='quote'?'Quote the original':'Post standalone')+' · '+esc(editorial.why)+(g.backup?' · Template fallback':'')+'</div>':''
  const links=g.links.slice(0,5).map((link,i)=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Source '+(i+1)+' ↗</a>').join('')
  return '<article><div class="top"><b>'+esc(g.bank||g.sector||g.kind)+'</b><span>'+esc(g.lane)+'</span></div><p>'+esc(g.draft||'For background checks only. No proposed post.')+'</p>'+recommendation+'<div class="meta">'+esc([label(g.review),g.source,g.kind,...g.claims].join(' · '))+'</div><footer><time>'+when(g.seen)+'</time>'+links+'</footer></article>'
 })
 return '<aside><div class="top"><b>Private alerts'+(fresh?' · '+fresh+' new in 5 min':'')+'</b><small>'+esc(badge)+'</small></div>'+
  '<div class="metrics">'+metrics.map(([label,value])=>'<div><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong></div>').join('')+'</div>'+
  (m.unlimited?'':'<div class="meter"><div style="width:'+usage+'%"></div></div>')+
  '<div class="meta">'+m.rules+' filters · Originals and quotes · '+(m.heartbeat?'Last signal '+when(m.heartbeat):'Checking connection')+' · Telegram '+esc(m.relay||'waiting')+'</div>'+
  (m.recovery?'<div class="meta">Catch-up '+esc(m.recovery.state)+' · '+m.recovery.used+(m.unlimited?'':' / '+m.recovery.limit)+' reads · '+m.recovery.matched+' new candidates · '+m.recovery.windows+' intervals queued · '+m.recovery.blocked+' excluded · Account ID check '+(m.ownerGuard?'ready':'waiting')+'</div>':'')+
  (ai?'<div class="meta">GPT-5.4 mini · Queue totals · '+ai.reviewed+' checked · '+ai.selected+' selected · '+ai.held+' held · '+ai.failures+' unavailable · '+ai.pending+' pending</div>':'')+
  (m.locked?'Live reads locked. '+(m.credentialReady?'App credential stored. ':'')+'Monitoring stopped.':m.unlimited?'Continuous monitoring · No app read limit.':m.continuous?'No time limit · Stops at '+m.cap+' total deliveries.':m.cap?'Stop after '+m.cap+' deliveries or '+when(m.until):'No active monitoring window.')+
  ' Similar reports are grouped. X bills delivered posts before local filtering.</aside>'+
  second+watch+(entries.length?'<section>'+entries.join('')+'</section>':'<p class="intro">No qualifying leads yet. New findings will appear here automatically while monitoring is active.</p>')
}
export function preview(data){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">${(data.monitor?.state?.includes('awaiting')||data.monitor?.claimed&&!data.monitor.locked&&data.monitor.received<data.monitor.cap)?'<meta http-equiv="refresh" content="20">':''}<title>Kratos · Private monitor</title>
 <style>
 *{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 82% 5%,#0c3829,transparent 58%),#030e0b;color:#e6fff2;font:16px/1.5 system-ui,sans-serif;min-height:100vh}
 main{max-width:950px;margin:auto;padding:40px 22px 80px}header,.top,footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
 header{padding-bottom:22px;border-bottom:1px solid #316050}header strong{font-size:22px;letter-spacing:-1px}em,b,a{color:#89ffba;font-style:normal}
 h1{font-size:clamp(36px,6vw,56px);line-height:1.1;letter-spacing:-.05em;margin:40px 0 14px}
 small,footer,span,.intro{color:#abd0c2}small,footer,span{font:12px/1.6 ui-monospace,monospace}
 small{border:1px solid #477c68;border-radius:22px;padding:6px 13px;text-transform:uppercase}
 section{margin-top:32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(335px,100%),1fr));gap:16px}
 article{border:1px solid #295344;border-radius:18px;background:#0a211bbd;padding:24px;display:flex;flex-direction:column;overflow-wrap:anywhere}
 p{white-space:pre-line;font-size:17px;line-height:1.6;margin:22px 0 30px}footer{margin-top:auto;border-top:1px solid #23473b;padding-top:15px;justify-content:flex-start}
 time{margin-right:auto}a{text-decoration:none}a:hover{text-decoration:underline}span{text-transform:uppercase;letter-spacing:.08em}
 aside{margin-top:24px;background:#0a211b;border:1px solid #34644e;border-radius:16px;padding:20px;color:#bcdecd;font-size:14px}aside b{font-size:19px}.meta{font:13px/1.65 ui-monospace,monospace;color:#99c8b3;margin:12px 0;overflow-wrap:anywhere}h2{margin:32px 0 -18px}
 .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:22px;margin:26px 0 16px}.metrics small{display:block;border:0;padding:0;letter-spacing:.04em}.metrics strong{font-size:25px;color:#f4fff9;letter-spacing:-.04em;font-variant-numeric:tabular-nums}.meter{height:5px;background:#1c4a3c;border-radius:12px;overflow:hidden}.meter div{background:#77fdab;height:100%}@media(max-width:560px){main{padding:25px 14px}.metrics{grid-template-columns:1fr 1fr;gap:16px}.metrics strong{font-size:20px}.metrics small{font-size:10px}}
 </style></head><body><main><header><strong>Kratos<em> Bank Monitor</em></strong><small>Private · ${esc(data.mode)}</small></header>
 <h1>Bank incident watch</h1><div class="intro">Updated ${when(Date.now())} · X filtered stream</div>
 <p class="intro">Private research leads. Verify each source before sharing.</p>
 ${inbox(data.monitor)}</main></body></html>`
}
