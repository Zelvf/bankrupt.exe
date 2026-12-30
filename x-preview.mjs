// A read-only, server-rendered preview. There are deliberately no action buttons.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const when=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC'
function card(d){
 const source=/^https:\/\//i.test(d.source)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(d.source)+'">Check source ↗</a>':''
 const globe=d.incident?'<a href="/#incident='+encodeURIComponent(d.incident)+'" target="_blank" rel="noopener noreferrer">View on globe ↗</a>':''
 return '<article><div class="top"><b>'+esc(d.kind)+'</b><span>'+esc(d.state)+'</span></div><p>'+esc(d.text)+'</p><footer><time>'+when(d.created)+'</time>'+source+globe+'</footer></article>'
}
function inbox(m){
 if(!m)return ''
 const cost=(m.received*0.005).toFixed(3)
 const fresh=m.groups.filter(g=>Date.now()-g.seen<300000).length
 const entries=m.groups.map(g=>{
  const links=g.links.slice(0,5).map((link,i)=>'<a href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Source '+(i+1)+' ↗</a>').join('')
  return '<article><div class="top"><b>'+esc(g.bank||g.kind)+'</b><span>'+esc(g.lane)+'</span></div><p>'+esc(g.draft||'For background checks only. No proposed post.')+'</p><div class="meta">'+esc([g.source,g.kind,...g.claims].join(' · '))+'</div><footer><time>'+when(g.seen)+'</time>'+links+'</footer></article>'
 })
 return '<aside><div class="top"><b>Private alerts'+(fresh?' · '+fresh+' new in 5 min':'')+'</b><small>'+esc(m.state)+'</small></div>'+
  '<div class="meta">'+esc(m.profile)+' · '+m.rules+' rules · '+m.received+' deliveries · $'+cost+' estimated reads</div>'+
  (m.locked?'Live reads locked. '+(m.credentialReady?'App credential stored. ':'')+'No AI calls.':m.cap?'Stop after '+m.cap+' deliveries or '+when(m.until):'No active monitoring window.')+
  ' Leads stay separate from public incidents. Similar reports may be grouped.</aside>'+
  (entries.length?'<section>'+entries.join('')+'</section>':'')
}
export function preview(data){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">${data.monitor?.until&&!data.monitor.locked&&data.monitor.received<data.monitor.cap?'<meta http-equiv="refresh" content="20">':''}<title>Bankrupt.exe · X drafts</title>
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
 </style></head><body><main><header><strong>Bankrupt<em>.exe</em></strong><small>Private · ${esc(data.mode)}</small></header>
 <h1>X drafts</h1><div class="intro">@Bankruptexe · ${data.connected?'Connected':'Disconnected'} · ${when(Date.now())}</div>
 ${data.automatic?'<aside><b>News, updates and insights · '+(data.automatic.enabled?'On':'Off')+'</b><div class="meta">'+data.automatic.sent+' sent · '+data.automatic.uncertain+' to check · '+data.automatic.attempts+(data.automatic.unlimited?' attempts · No app limit':' of '+data.automatic.limit+' attempts used')+(data.automatic.reason?' · '+esc(data.automatic.reason):'')+'</div>'+(data.automatic.check?.checked?'<div>Last check · '+when(data.automatic.check.checked)+' · '+esc(data.automatic.check.result)+'</div>':'')+(data.automatic.last?'<div>Last attempt · '+when(data.automatic.last.attempted)+' · '+esc(data.automatic.last.state)+'</div>':'')+'</aside>':''}
 <p class="intro">${data.telegramPublishing?data.telegram?.privateOnly?'Only the private owner can approve Telegram previews.':'Any Bankrupt group member can approve group previews. Private previews require owner approval.':'Manual posting only.'} Opening this page never sends a post.</p>
 ${data.telegram?.configured?'<aside><div class="top"><b>Telegram drafts</b><a href="https://t.me/BankruptExeDraftsBot" target="_blank" rel="noopener noreferrer">Open bot ↗</a></div><div class="meta">'+esc(data.telegram.state)+' · '+esc(data.telegram.delivered)+' alerts in the last 32 days'+(data.telegram.last?' · '+when(data.telegram.last):'')+'</div>'+(data.telegram.group?'New drafts go to your private chat and the Bankrupt group. New unverified X leads are labeled in both chats. Only the owner can confirm posts in private.<div class="meta">Bankrupt · '+esc(data.telegram.group.state)+' · '+esc(data.telegram.group.delivered)+' drafts in the last 32 days</div>':'New drafts go to your paired private chat.')+' Review each source before sharing.</aside>':''}
 ${inbox(data.monitor)}<h2>Editorial drafts</h2>
 <section>${data.drafts.map(card).join('')||'<article>Waiting for the next eligible update. Earlier incidents are excluded.</article>'}</section></main></body></html>`
}
