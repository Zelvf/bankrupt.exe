// A read-only, server-rendered preview. There are deliberately no action buttons.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const when=t=>new Date(t).toISOString().slice(0,16).replace('T',' ')+' UTC'
function card(d){
 const source=/^https:\/\//i.test(d.source)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(d.source)+'">Check source ↗</a>':''
 const globe=d.incident?'<a href="/#incident='+encodeURIComponent(d.incident)+'" target="_blank" rel="noopener noreferrer">View on globe ↗</a>':''
 return '<article><div class="top"><b>'+esc(d.kind)+'</b><span>'+esc(d.state)+'</span></div><p>'+esc(d.text)+'</p><footer><time>'+when(d.created)+'</time>'+source+globe+'</footer></article>'
}
export function preview(data){
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Bankrupt.exe · X drafts</title>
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
 </style></head><body><main><header><strong>Bankrupt<em>.exe</em></strong><small>Private · ${esc(data.mode)}</small></header>
 <h1>X drafts</h1><div class="intro">@Bankruptexe · ${data.connected?'Connected':'Disconnected'} · ${when(Date.now())}</div>
 <p class="intro">Read-only preview. Opening this page never sends a post. Refresh to see new drafts.</p>
 <section>${data.drafts.map(card).join('')||'<article>Waiting for the next eligible update. Earlier incidents are excluded.</article>'}</section></main></body></html>`
}
