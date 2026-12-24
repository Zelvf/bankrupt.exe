(()=>{var f_=Object.create;var fm=Object.defineProperty;var d_=Object.getOwnPropertyDescriptor;var h_=Object.getOwnPropertyNames;var p_=Object.getPrototypeOf,m_=Object.prototype.hasOwnProperty;var g_=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var ge=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var x_=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var v_=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of h_(e))!m_.call(n,r)&&r!==t&&fm(n,r,{get:()=>e[r],enumerable:!(i=d_(e,r))||i.enumerable});return n};var y_=(n,e,t)=>(t=n!=null?f_(p_(n)):{},v_(e||!n||!n.__esModule?fm(t,"default",{value:n,enumerable:!0}):t,n));function sl(n,e=Date.now()){let t=n.filter(c=>Ur(c,7,e)),i=t.length,r=new Set(t.flatMap(c=>c.c)).size,a=t.filter(c=>c.money||c.recordCount>0).length,s=t.filter(c=>/disruption|ransomware|theft|destruction/i.test(c.cat)).length,o=[Math.min(40,4*i),Math.min(25,5*r),Math.min(20,s*5),Math.min(15,a*5)],l=o.reduce((c,u)=>c+u,0);return{week:t,places:r,factors:o,score:l,label:["Minimal","Guarded","Elevated","Severe","Critical"][Math.max(0,Math.ceil(l/20)-1)],single:t.filter(c=>c.reports?.length===1).length}}function sr(n){let e={},t={},i={},r=0,a=(s,[o,l])=>s[o]=(s[o]||0)+l;for(let s of n)s.money&&a(e,s.money),s.id==="B_maha"&&a(i,["INR",392e5]),s.id==="E842"&&a(t,["USD",81e6]),s.id==="E1144"&&a(t,["USD",135e5]),s.recordCount>0&&(r+=s.recordCount);return{reported:e,stolen:t,returned:i,records:r}}function dm(n,e,t,i=[]){let r=al(e),a=/24 hours|today|last day/.test(r)?1:/week|7 days/.test(r)?7:/month|30 days/.test(r)?30:0,s=r.match(/\b(?:19|20)\d\d\b/)?.[0],o=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(r),l=/actor|group|who |gang|responsib/.test(r),c=new Set(r.split(" ").filter(g=>g.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(g))),u=g=>[g.org,kt(g),...g.c.map(v=>t[v]?.[0]),...g.aliases||[]].some(v=>v&&al(v).split(" ").some(b=>c.has(b))),d=n.filter(g=>g.org&&g.org!=="Not available"&&r.includes(al(g.org))),f=d.length?d:n.filter(u),p=(f.length?f:i.length&&!a&&!s&&!/all banks|worldwide|global/.test(r)?n.filter(g=>i.includes(g.id)):n).filter(g=>(!a||Ur(g,a))&&(!s||qn(g)?.startsWith(s))).sort(or);if(!f.length&&(!i.length||a||s||/worldwide|global/.test(r))){o&&(p=p.filter(g=>g.money||g.loss||["E842","E1144"].includes(g.id))),l&&(p=p.filter(g=>kt(g))),/\bai\b|artificial intelligence/.test(r)&&(p=p.filter(g=>g.ai));for(let g of["ransomware","ddos","data breach"])r.includes(g)&&(p=p.filter(v=>al(v.cat+" "+v.title+" "+v.impact).includes(g)))}o&&p.sort((g,v)=>+!!(v.money||["E842","E1144"].includes(v.id))-+!!(g.money||["E842","E1144"].includes(g.id)));let y=sr(p),m=p.length+" matching bank incident"+(p.length===1?"":"s")+(a?" in the last "+a+" day"+(a>1?"s":""):s?" in "+s:"")+".";if(o&&(m+=" Reported estimates \xB7 "+Dn(y.reported)+". Documented theft \xB7 "+Dn(y.stolen)+". Documented returns \xB7 "+Dn(y.returned)+"."),/countr/.test(r)){let g={};for(let v of p)for(let b of v.c)if(o){let _=sr([v]);for(let[E,w]of Object.entries({..._.reported,..._.stolen}))g[E]??={},g[E][b]=(g[E][b]||0)+w}else g.incidents??={},g.incidents[b]=(g.incidents[b]||0)+1;for(let[v,b]of Object.entries(g)){let[_,E]=Object.entries(b).sort((w,x)=>x[1]-w[1])[0];m+=" "+t[_][0]+" leads \xB7 "+E.toLocaleString("en-US")+" "+v+"."}}return p.length||(m="No matching bank reports in the available coverage. Try another institution or a wider period."),{intro:m,found:p}}var __,xf,kt,qn,Nr,or,Ur,Dn,al,ol=ge(()=>{__={E3585:"LockBit",E2773:"LockBit",E2253:"LockBit",E2422:"BlackCat",E2291:"Anonymous Sudan",E2151:"Anonymous Sudan",E2015:"NB65",E1753:"IT Army of Ukraine",E1818:"IT Army of Ukraine",E1653:"IT Army of Ukraine",E1945:"NoName057(16)",E2297:"NoName057(16)",E1056:"Lazarus",E842:"Lazarus",E911:"Lazarus",E817:"Lazarus",E752:"Lazarus",E1134:"APT38",E769:"Monte Melkonian Cyber Army",E902:"Monte Melkonian Cyber Army",E4079:"Near2tlg",B_sepah:"Predatory Sparrow"},xf={BlackCat:"ALPHV",Lazarus:"HIDDEN COBRA (overlapping designation)","Monte Melkonian Cyber Army":"MMCA"},kt=n=>__[n.id]||n.group||"",qn=n=>n.reports?.at(-1)?.date||n.date,Nr=n=>n.reports?.[0]?.link||n.links?.find(e=>e.startsWith("https://"))||"https://zenodo.org/records/14965395",or=(n,e)=>(qn(e)||"").localeCompare(qn(n)||""),Ur=(n,e,t=Date.now())=>{let i=t-Date.parse(qn(n));return i>=0&&i<e*864e5};Dn=n=>Object.entries(n).map(([e,t])=>e+" "+t.toLocaleString("en-US")).join(" \xB7 ")||"Unknown",al=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()});function lr(n){let e=new Map;for(let t of n.filter(Boolean))e.set(t,(e.get(t)||0)+1);return Array.from(e).sort((t,i)=>i[1]-t[1]||t[0].localeCompare(i[0]))}function ll(n){let e=ws(n);return{total:e.length,banks:new Set(e.map(t=>t.org)).size,countries:new Set(e.flatMap(t=>t.c)).size,publications:e.reduce((t,i)=>t+(i.reports?.length||0),0),types:lr(e.map(t=>t.cat)),groups:lr(e.map(kt)),...sr(e)}}function vf(n,e=Date.now()){let t=S_(e-864e5),i=[],r=new Set;for(let o of ws(n)){let l=o.reports?.filter(u=>u.date?.slice(0,10)===t)||[];if(!l.length)continue;for(let u of l)u.source&&r.add(u.source);let c=l[0];i.push({id:o.id,fresh:qn(o)?.slice(0,10)===t,org:o.org,category:o.cat,confidence:o.confidence,countries:o.c,title:c.title,source:c.source,link:c.link,date:c.date,count:l.length})}i.sort((o,l)=>Number(l.fresh)-Number(o.fresh)||l.date.localeCompare(o.date));let a=i.filter(o=>o.fresh).length,s=r.size;return{date:t,created:new Date(e).toISOString(),summary:_f(i),method:"TextRank",list:i,fresh:a,sources:s,updates:i.length-a,publications:i.reduce((o,l)=>o+l.count,0)}}function pm(n){let e=[...n.reports||[]].reverse();return e.length?e.map((t,i)=>{let r=t.title||"",a=[i?"Follow-up":"First report"];/\b(?:claims?|alleges?|alleged|reportedly)\b/i.test(r)&&a.push("Claim");let s=/\b(?:not|no|denies|denied|unconfirmed|never|unable|may|might|still|possibly|yet|could|reportedly|claimed|claims|alleged)\b|[?]/i.test(r);return!s&&/\b(?:bank|lender|banco|credit union)\b.{0,50}\b(?:confirms?|confirmed|discloses?|acknowledges?|notifies)\b/i.test(r)&&a.push("Disclosure"),!s&&/\b(?:investigat(?:es|ion|ing)|probe[sd]?|probing)\b/i.test(r)&&a.push("Investigation"),!s&&/\b(?:services? (?:fully )?restored|back online|resumes? operations|restores? (?:online )?(?:banking|services)|recovery completed)\b/i.test(r)&&a.push("Service recovery"),{...t,label:a.join(" \xB7 ")}}):[{date:n.date,label:"Archive record",link:Nr(n),title:n.title}]}function yf(n,e=Date.now()){return{at:e,items:Object.fromEntries(n.filter(t=>t.coverage==="Feed").map(t=>[t.id,[t.confidence,...t.reports.map(i=>i.link)]]))}}function mm(n,e){let t={fresh:[],updated:[]};if(!e?.items)return t;for(let i of ws(n).filter(r=>r.coverage==="Feed")){let r=e.items[i.id];Array.isArray(r)?(r[0]!==i.confidence||i.reports.some(a=>!r.includes(a.link)))&&t.updated.push(i):t.fresh.push(i)}return t}function _f(n){let e=n.slice(0,40).map((s,o)=>{let l=(s.reports?.[0]?.title||s.title||s.impact||"").trim(),c=new Set((l.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(u=>u.length>2&&!["the","and","for","that","from","with","bank","banks","after","into","its","this"].includes(u)));return{i:o,headline:l,words:c}}).filter(s=>s.headline);if(!e.length)return"";let t=e.map(s=>e.map(o=>s===o?0:[...s.words].filter(l=>o.words.has(l)).length/Math.sqrt((s.words.size||1)*(o.words.size||1)))),i=t.map(s=>s.reduce((o,l)=>o+l,0)),r=e.map(()=>1);for(let s=0;s<20;s++)r=e.map((o,l)=>.15+.85*r.reduce((c,u,d)=>c+u*(i[d]?t[d][l]/i[d]:1/e.length),0));let a=[];for(;a.length<Math.min(e.length,3);){let s=r.map((o,l)=>({i:l,score:o*(1-Math.max(0,...a.map(c=>t[l][c])))})).filter(o=>!a.includes(o.i)).sort((o,l)=>l.score-o.score)[0];if(!s||s.score<=0)break;a.push(s.i)}return a.map(s=>{let o=e[s],l=o.headline.length>130?o.headline.slice(0,127)+"\u2026":o.headline;return"["+(o.i+1)+"] "+l}).join(`
`)}var ws,S_,hm,gm=ge(()=>{ol();ws=n=>[...new Map(n.map(e=>[e.id,e])).values()].sort(or),S_=n=>new Date(n).toISOString().slice(0,10),hm=(n,e="",t="")=>n.filter(i=>{let r=qn(i)?.slice(0,10);return(!e||r>=e)&&(!t||r<=t)})});function _m({state:n,esc:e,btn:t,tool:i,icon:r,geo:a,locations:s,external:o,go:l,matched:c,listRows:u,launch:d}){let f=[["board","LayoutDashboard","My desk"],["brief","Newspaper","Daily brief"],["network","Network","Network"],["countries","Earth","Compare"],["reports","FileText","Reports"]],h=xm("bexe.visit",null),p=h,y="board",m="",g="",v="",b="",_=0,E={bank:"",country:"",from:"",to:""},w="",x=xm("bexe.personal",{bank:"",country:"",cat:"",watch:!1}),S=()=>ws(n().rows),U=X=>X.org==="Not available"?"Unnamed bank"+(X.c.length?" \xB7 "+s(X):""):X.org,R=X=>document.querySelector(X),N=(X,L,ae,ee="dxButton")=>t("desk:"+X,(ae?r(ae):"")+e(L),ee),G=X=>X?String.fromCodePoint(...[...X].map(L=>127397+L.charCodeAt(0)))+" ":"",T=(X,L=3)=>X.slice(0,L).map(([ae,ee])=>e(ae)+" \xB7 "+ee).join(" &nbsp; / &nbsp; ")||"Unknown",P=(X,L,ae="")=>'<div class="dxStat"><small>'+e(X)+"</small><b>"+e(L)+"</b>"+(ae?"<small>"+e(ae)+"</small>":"")+"</div>",C=(X,L=6)=>X.length?u(X.slice(0,L))+(X.length>L?"<details><summary>Show "+(X.length-L)+" more</summary>"+u(X.slice(L))+"</details>":""):'<p class="dxEmpty">No matching reports in the available coverage.</p>',k=(X,L)=>X.filter(ae=>(!L.bank||ae.org===L.bank)&&(!L.country||ae.c.includes(L.country))&&(!L.cat||ae.cat===L.cat)&&(!L.watch||c(ae))),F=()=>ya(S().flatMap(X=>X.c)).sort((X,L)=>a(X).localeCompare(a(L))),W=()=>ya(S().map(X=>X.org).filter(X=>X!=="Not available")),V=(X,L,ae,ee,Re="",ie=be=>be)=>"<label>"+e(L)+'<select data-desk-input="'+X+'">'+(Re?'<option value="">'+e(Re)+"</option>":"")+ae.map(be=>'<option value="'+e(be)+'" '+(ee===be?"selected":"")+">"+e(ie(be))+"</option>").join("")+"</select></label>",$=X=>G(X)+a(X);function le(){let X=S();if(!X.some(ae=>ae.coverage==="Feed"))return;let L=yf(X);p||(p=L),Sf("bexe.visit",L)}function Te(){return mm(S(),p)}function ze(){let{fresh:X,updated:L}=Te();return X.length+L.length?t("desk:missed",r("History")+" Since your visit \xB7 "+X.length+" new \xB7 "+L.length+" updated","watchLink"):""}function J(X){let L=sr(X),ae=ee=>Object.entries(ee).map(([Re,ie])=>"<span>"+e(Re)+' <b data-amount="'+ie+'">'+As(ie)+"</b></span>").join("")||"<span>Unknown</span>";return'<div class="dxLedger">'+[["Documented theft",L.stolen],["Reported estimates",L.reported],["Returned funds",L.returned]].map(([ee,Re])=>"<div><small>"+ee+"</small>"+ae(Re)+"</div>").join("")+"</div>"}function ce(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let X=[...document.querySelectorAll("#page [data-amount]")];if(!X.length)return;let L=performance.now(),ae=ee=>{if(!X[0].isConnected)return;let Re=Math.max(0,Math.min(1,(ee-L)/900));for(let ie of X)ie.textContent=As(Re===1?+ie.dataset.amount:Math.floor(+ie.dataset.amount*(1-(1-Re)**3)));Re<1&&requestAnimationFrame(ae)};requestAnimationFrame(ae)}function Fe(){let X=S(),L=x,ae=k(X,L),ee=ll(ae),{fresh:Re,updated:ie}=Te(),be=Re.length+ie.length;return`<div class="dxGrid">
   <section class="dxBox dxWide"><div class="dxLine"><h2>My coverage</h2><small>Saved on this device</small></div>
   <div class="dxFields">${V("personalBank","Institution",W(),L.bank,"All banks")}${V("personalCountry","Country",F(),L.country,"Worldwide",$)}${V("personalCategory","Category",ya(X.map(Se=>Se.cat)),L.cat,"All categories")}</div>
   <div class="dxLine"><label class="dxCheck"><input type="checkbox" data-desk-input="onlyWatch" ${L.watch?"checked":""}> Watchlist only</label>${N("reset","Reset","RotateCcw","dxPlain")}</div>
   <div class="dxStats">${P("Incidents",ee.total,"All dates")}${P("Last 30 days",ae.filter(Se=>Ur(Se,30)).length,"First reports")}${P("Countries",ee.countries)}${P("Records",ee.records?As(ee.records):"Unknown")}</div></section>
   <div class="dxStack">
   <section class="dxBox"><div class="dxLine"><h2>What you missed</h2>${be?N("read","Mark read","Check","dxPlain"):""}</div>
   <p>${h?be?Re.length+" new incidents and "+ie.length+" updated since "+new Date(p.at).toLocaleString()+".":"You\u2019re caught up on worldwide bank reports.":"Your first visit sets the starting point for future updates."}</p>
   ${Re.length?"<h3>Added to the feed</h3>"+C(Re,3):""}${ie.length?"<h3>Follow-ups and revisions</h3>"+C(ie,3):""}</section>
   <section class="dxBox"><div class="dxLine"><h2>Latest in my coverage</h2>${N("myreport","Report","FileText","dxPlain")}</div>${C(ae,5)}</section></div>
   <div class="dxStack"><section class="dxBox"><div class="dxLine"><h2>Global financial impact</h2>${i("hub:finance","Coins","Review amounts and sources")}</div>${J(X)}
   <p>All recorded dates. Amounts are separate, can overlap and are never converted. Totals change when evidence changes.</p></section>
   <section class="dxBox"><h2>My top categories</h2>${Xe(ee.types)}<p>Reported groups \xB7 ${T(ee.groups)}</p></section></div></div>`}function Xe(X){return X.slice(0,5).map(([L,ae])=>'<div class="dxBar"><div class="dxLine"><span>'+e(L)+"</span><b>"+ae+'</b></div><i style="width:'+100*ae/X[0][1]+'%"></i></div>').join("")||"<p>Insufficient data</p>"}function Ee(){let X=n().data.edition||vf(S()),L=lr(X.list.flatMap(ae=>ae.countries.map(a)));return`<section class="dxBox dxBrief"><div class="dxLine"><span class="eyebrow">Morning briefing &nbsp; / &nbsp; ${e(X.date)} UTC</span>${N("briefPdf","Daily PDF","Download")}</div>
  <h2>${X.fresh} first reports \xB7 ${X.updates} follow-ups</h2>
  <p>${X.publications} publications from ${X.sources} sources. The daily edition covers the previous UTC day. Further coverage can arrive later.</p>
  ${X.summary?'<div class="dxAbstract"><small>'+(X.method==="OpenAI"?"AI briefing":"TextRank \xB7 Selected headlines")+" \xB7 Check references</small><p>"+e(X.summary)+"</p></div>":"<p>Leading categories \xB7 "+T(lr(X.list.map(ae=>ae.category)))+"</p>"}
  <small>Affected countries \xB7 ${T(L,6)}</small></section>
  <section class="dxBox"><h2>Source register</h2>${X.list.map((ae,ee)=>'<div class="dxNews"><b>['+(ee+1)+"]</b><div>"+t("detail:"+ae.id,e(ae.org),"dxPlain")+"<small> \xB7 "+(ae.fresh?"First report":"Follow-up")+" \xB7 "+e(ae.confidence)+"</small><p>"+e(ae.title)+"</p>"+o(ae.link,ae.source)+" \xB7 "+ae.count+" publication"+(ae.count===1?"":"s")+"</div></div>").join("")||"<p>No linked banking publications in this edition.</p>"}</section>`}function Ve(){let X=S().filter(kt),L=lr(X.map(kt));if(!L.length)return"<p>No named groups in current coverage.</p>";L.some(([pe])=>pe===m)||(m=L[0][0]);let ae=X.filter(pe=>kt(pe)===m),ee=ae.find(pe=>pe.id===g)||ae[0];g=ee.id;let Re=ae.indexOf(ee),ie=Math.floor(Re/8)*8,be=ae.slice(ie,ie+8),Se=be.map((pe,I)=>{let M=Math.PI*2*I/be.length-Math.PI/2;return{r:pe,i:I,x:50+33*Math.cos(M),y:50+35*Math.sin(M)}});return`<div class="dxGrid"><section class="dxBox"><div class="dxLine"><h2>Reported connections</h2><small>${ae.length} incidents</small></div>
  ${V("actor","Reported group",L.map(([pe])=>pe),m)}
  <div class="dxOrbit"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="18"/>${Se.map(pe=>'<line x1="50" y1="50" x2="'+pe.x+'" y2="'+pe.y+'" class="'+(pe.r===ee?"isSelected":"")+'"/>').join("")}</svg>
  <div class="dxCore">${r("Fingerprint",22)}<b>${e(m)}</b></div>
  ${Se.map(({r:pe,i:I,x:M,y:q})=>'<button class="dxPoint '+(pe===ee?"isSelected":"")+'" style="left:'+M+"%;top:"+q+'%" data-a="desk:node" data-id="'+e(pe.id)+'" aria-pressed="'+(pe===ee)+'" aria-label="'+e(pe.org+" "+cr(pe))+'">'+r("Landmark",15)+"<span>"+e(pe.c[0]||"\u2014")+" \xB7 "+cr(pe).slice(0,4)+"</span></button>").join("")}</div>
  <small>Each line links a reported group to a historical bank incident. Attribution can be disputed.</small></section>
  <section class="dxBox"><div class="eyebrow">Selected incident \xB7 ${e(cr(ee))}</div><h2>${e(U(ee))}</h2>
  <p>${e(s(ee))} \xB7 ${e(ee.cat)} \xB7 ${e(ee.confidence)}</p>
  <p>${e(ee.impact||ee.title)}</p><div class="dxLine">${N("inspect","Open incident","ArrowUpRight")}${o(Nr(ee),"Source")}</div>
  <h3>Explore the network</h3>${ae.map(pe=>'<button class="dxPick '+(pe===ee?"active":"")+'" data-a="desk:node" data-id="'+e(pe.id)+'"><span>'+e(U(pe))+"</span><small>"+e(cr(pe))+"</small></button>").join("")}</section></div>`}function At(X){let L=_===30?"day":_?"month":"year",ae=be=>be.slice(0,_===30?10:_?7:4),ee=X.map(be=>new Map(lr(be.map(Se=>ae(cr(Se))).filter(Se=>/^\d/.test(Se))))),Re=_?[...new Set(Array.from({length:_},(be,Se)=>ae(new Date(Date.now()-Se*864e5).toISOString())))].reverse():ya(ee.flatMap(be=>[...be.keys()]));if(!Re.length)return"";if(!_)for(let be=+Re.at(-1)-1;be>+Re[0];be--)Re.includes(String(be))||Re.push(String(be));Re.sort();let ie=Math.max(1,...ee.flatMap(be=>[...be.values()]));return'<section class="dxBox dxWide"><div class="dxLine"><h2>First reports by '+L+"</h2><small>"+e(a(v))+" \xB7 Mint &nbsp; / &nbsp; "+e(a(b))+' \xB7 Blue</small></div><div class="dxSequence">'+Re.map(be=>{let Se=ee.map(I=>I.get(be)||0),pe=be+" \xB7 "+a(v)+" "+Se[0]+" \xB7 "+a(b)+" "+Se[1];return'<div tabindex="0" aria-label="'+e(pe)+'" data-note="'+e(pe)+'">'+Se.map(I=>'<i style="height:'+100*I/ie+'%"></i>').join("")+"</div>"}).join("")+'</div><div class="dxLine"><small>'+Re[0]+"</small><small>Peak \xB7 "+ie+"</small><small>"+Re.at(-1)+"</small></div></section>"}function Ze(){let X=F();v=v||(X.includes("US")?"US":X[0]),b=b||(X.includes("IN")?"IN":X[1]);let L=[v,b].map(ee=>S().filter(Re=>Re.c.includes(ee)&&(!_||cr(Re)>=new Date(Date.now()-(_-1)*864e5).toISOString().slice(0,10)&&cr(Re)<=Mf()))),ae=L.map(ee=>ee.length);return'<section class="dxBox"><div class="dxFields">'+V("left","First country",X,v,"",$)+V("right","Second country",X,b,"",$)+V("duration","Period",["0","30","365"],String(_),"",ee=>+ee?"Last "+ee+" days":"All dates")+'</div><p>First reports and archive starts. A multi-country incident counts once in each affected country. Coverage varies across countries.</p></section><div class="dxGrid">'+At(L)+L.map((ee,Re)=>{let ie=[v,b][Re],be=ll(ee);return'<section class="dxBox"><div class="dxLine"><h2>'+e($(ie))+"</h2>"+N("country"+Re,"PDF","FileText","dxPlain")+'</div><div class="dxStats">'+P("Incidents",be.total)+P("Bank labels",be.banks)+P("Records",be.records?As(be.records):"Unknown")+'</div><div class="dxBar"><i style="width:'+be.total*100/Math.max(...ae,1)+'%"></i></div><p>Reported amounts \xB7 '+e(Dn(be.reported))+"<br>Documented theft \xB7 "+e(Dn(be.stolen))+"</p><h3>Categories</h3>"+Xe(be.types)+"<h3>Incident history</h3>"+C(ee,4)+"</section>"}).join("")+"</div>"}function nt(){let X=E.incident?S().filter(ee=>ee.id===E.incident):hm(k(S(),E),E.from,E.to),L=E.incident&&X.length?U(X[0])+" \xB7 "+E.incident:[E.bank,E.country?a(E.country):"",E.cat,E.watch?"Watchlist":""].filter(Boolean).join(" \xB7 ")||"Worldwide banking incidents",ae=(E.from||"Earliest record")+" to "+(E.to||Mf())+" UTC";return{rows:X,scope:L,range:ae,locations:s}}function Ke(){let X=nt(),L=X.rows.length,ae=(ee,Re)=>"<label>"+Re+'<input type="date" data-desk-input="'+ee+'" value="'+e(E[ee])+'"></label>';return`<div class="dxGrid"><section class="dxBox"><div class="eyebrow">Report builder</div><h2>Intelligence report</h2>
  <div class="dxFields dxTwo">${V("bank","Institution",W(),E.bank,"All banks")}${V("country","Country",F(),E.country,"Worldwide",$)}${ae("from","Start \xB7 UTC")}${ae("to","End \xB7 UTC")}${V("cat","Category",ya(S().map(ee=>ee.cat)),E.cat,"All categories")}</div>
  <label class="dxCheck"><input type="checkbox" data-desk-input="watch" ${E.watch?"checked":""}> Watchlist only</label>
  <div class="dxProof"><small>BANKRUPT.EXE &nbsp; / &nbsp; INTELLIGENCE</small><h2>${e(X.scope)}</h2><p>${e(X.range)}</p><strong>${L}</strong> incidents</div>
  <p>Includes totals for the selection and up to 40 recent incidents with links to original sources.</p>
  <div class="dxActions">${L?N("pdf","Download PDF","Download")+N("aiPdf",n().data.reportAI?"AI report PDF":"TextRank PDF","Sparkles","dxButton dxAlt"):""}${N("clear","Reset","RotateCcw","dxPlain")}</div>
  ${n().data.reportAI?"<small>AI reports summarize up to eight incidents through OpenAI. Check the citations.</small>":"<small>TextRank selects representative headlines from the cited records on this device.</small>"}
  <div id="reportStatus" role="status"></div></section><section class="dxBox"><h2>Evidence preview</h2>${C(X.rows.slice(0,40),5)}</section></div>`}let re=!1;async function ue(X,L,ae=!1){if(re)return;let ee=nt(),Re=R("#reportStatus")||X.parentElement.appendChild(document.createElement("small"));if(ae){let ie=n().data.edition||vf(S()),be=new Map(S().map(Se=>[Se.id,Se]));ee.scope="Daily briefing",ee.range=ie.date+" UTC \xB7 Linked coverage",ee.rows=ie.list.map(Se=>{let pe=be.get(Se.id);return pe?{...pe,reports:[Se]}:null}).filter(Boolean),ee.rows.length===ie.list.length&&(ee.summary=ie.summary,ee.method=ie.method)}if(!ee.rows.length){Re.textContent="No incidents in this selection.";return}X.disabled=!0,re=!0;try{let{save:ie,pdfReport:be}=await vm();if(L&&!n().data.reportAI)ee.summary=_f(ee.rows),ee.method="TextRank";else if(L){Re.textContent="Preparing an AI summary\u2026";let Se=await fetch("/api/report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:ee.rows.slice(0,8).map(pe=>pe.id)}),signal:AbortSignal.timeout(35e3)});if(!Se.ok){Re.textContent=Se.status===429?"Rate limit reached. Try again in one minute.":"AI summary unavailable. Download the standard PDF instead.";return}ee.summary=(await Se.json()).answer}Re.textContent="Building report\u2026",ie(await be(ee),"Bankrupt.exe-"+(ae?"brief-":"report-")+Mf()+".pdf"),Re.textContent="PDF ready."}catch{Re.textContent="Could not create the PDF. Try again when connected."}finally{X.disabled=!1,re=!1}}function he(){return'<div class="dxWorkspace"><div class="dxTabs">'+f.map(([X,L,ae])=>N(X,ae,L,"dxTab "+(y===X?"active":""))).join("")+"</div>"+{board:Fe,brief:Ee,network:Ve,countries:Ze,reports:Ke}[y]()+"</div>"}function De(X){y=X,R("#detail").open&&R("#detail").close(),R("#hub").open&&R("#hub").close(),R("#notifications").matches(":popover-open")&&R("#notifications").hidePopover(),l("Workspace")}function _e(){let X=R("#page .dxWorkspace");X&&(X.outerHTML=he(),ce())}function Je(X){let L=X.dataset.deskInput;if(!L)return!1;E.incident&&delete E.incident;let ae=X.type==="checkbox"?X.checked:X.value,ee={personalBank:"bank",personalCountry:"country",personalCategory:"cat",onlyWatch:"watch"};return ee[L]?(x[ee[L]]=ae,Sf("bexe.personal",x)):L==="actor"?(m=ae,g=""):L==="left"||L==="right"?L==="left"?(ae===b&&(b=v),v=ae):(ae===v&&(v=b),b=ae):L==="duration"?_=Number(ae):E[L]=ae,_e(),R('[data-desk-input="'+L+'"]')?.focus({preventScroll:!0}),!0}function ke(X,L){if(f.some(ae=>X===ae[0]))return De(X);if(X==="missed"){De("board"),R("#page .dxStack")?.scrollIntoView({block:"center"});return}if(X==="read"&&(p=yf(S()),R(".missedNotice")?.remove()),X==="node"&&(g=L.dataset.id),X==="inspect")return d(S().find(ae=>ae.id===(g||S().find(ee=>kt(ee)===m)?.id)));if(X==="reset"&&(x={},Sf("bexe.personal",x)),X==="clear"&&(E={}),X==="myreport")return E={...x},De("reports");if(X==="bankPdf")return E=w.org==="Not available"?{incident:w.id}:{bank:w.org},De("reports");if(X==="country0"||X==="country1")return E={country:X==="country0"?v:b,from:_?new Date(Date.now()-(_-1)*864e5).toISOString().slice(0,10):""},De("reports");if(X==="relations")return m=L.dataset.group,g=L.dataset.id,De("network");if(X==="pdf"||X==="aiPdf"||X==="briefPdf")return ue(L,X==="aiPdf",X==="briefPdf");if(X==="share")return ot(L.dataset.id);_e()}async function ot(X){let L=S().find(be=>be.id===X);if(!L)return;let ae=R("#sharePreview");if(ae.childElementCount){ae.replaceChildren();return}ae.innerHTML='<canvas aria-label="Incident graphic"></canvas><div class="dxActions"><button class="dxButton" disabled>Preparing\u2026</button><button class="dxPlain">Copy incident link</button></div><small role="status"></small>',ae.scrollIntoView({block:"nearest"});let[ee,Re]=ae.querySelectorAll("button"),ie=ae.querySelector("small");Re.onclick=async()=>{try{await navigator.clipboard.writeText(ym(L)),ie.textContent="Incident link copied."}catch{ie.textContent=ym(L)}};try{let{graphic:be,save:Se}=await vm(),pe=ae.querySelector("canvas");await be(pe,L,n().C),ee.disabled=!1,ee.textContent="Download PNG",ee.onclick=()=>pe.toBlob(I=>{I&&Se(I,"Bankrupt.exe-"+L.id+".png")},"image/png")}catch{ie.textContent="Graphic unavailable. You can still copy the link.",ee.remove()}}function ut(X,L){w=X;let ae=ll(L),ee=kt(X),Re=ya(L.map(be=>be.records)),ie=lr(L.map(be=>cr(be).slice(0,4))).sort((be,Se)=>Se[0].localeCompare(be[0]));return`<div class="dxExposure"><div class="dxActions"><button class="dxButton" data-a="desk:share" data-id="${e(X.id)}">${r("Share2")} Share card</button>${N("bankPdf","Create PDF","FileText","dxButton dxAlt")}${ee?'<button class="dxPlain" data-a="desk:relations" data-group="'+e(ee)+'" data-id="'+e(X.id)+'">'+r("Network")+" Network</button>":""}</div>
  <div id="sharePreview"></div>
  <details open><summary>Bank exposure \xB7 ${ae.total} recorded incident${ae.total===1?"":"s"}</summary>
  <div class="dxStats">${P("Past year",L.filter(be=>Ur(be,365)).length)}${P("Affected records",ae.records?As(ae.records):"Unknown")}${P("Reported amounts",Dn(ae.reported))}</div>
  ${Re.length?"<p>Reported scope \xB7 "+Re.map(e).join(" / ")+"</p>":""}<p>Documented theft \xB7 ${e(Dn(ae.stolen))} &nbsp; / &nbsp; Returns \xB7 ${e(Dn(ae.returned))}</p>
  <small>Incident counts by year \xB7 ${T(ie,10)}</small><p>Categories \xB7 ${T(ae.types)}</p><small>Matching institution labels and countries. Coverage is incomplete.</small></details>
  <details open><summary>Incident timeline</summary><small>Stages follow published wording and may be unverified. Missing stages remain unknown.</small><div class="dxTrail">${pm(X).map(be=>"<div><small>"+e(be.date?.slice(0,10)||"Undated")+"</small><b>"+e(be.label)+"</b><p>"+e(be.title)+"</p>"+o(be.link,be.source||"Source")+"</div>").join("")}</div></details></div>`}return{capture:le,missed:ze,render:he,click:ke,change:Je,exposure:ut,animate:ce}}var xm,Sf,cr,ya,As,vm,Mf,M_,ym,Sm=ge(()=>{ol();gm();xm=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},Sf=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},cr=n=>qn(n)?.slice(0,10)||"Undated",ya=n=>[...new Set(n.filter(Boolean))].sort((e,t)=>e.localeCompare(t)),As=n=>n.toLocaleString("en-US"),vm=()=>import("./exports.js"),Mf=()=>new Date().toISOString().slice(0,10),M_=n=>"#incident="+encodeURIComponent(n.id),ym=n=>location.origin+"/"+M_(n)});function bf(n){let e=n.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase(),t=/ddos/i.test(n)?"ddos":/ransomware/i.test(n)?"ransomware":/data breach|data leak/i.test(n)?"breach":"",i=n.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1];return{group:e,type:t,event:i}}function Ts(n,e,t=!1){let i=bf(n.reports.map(s=>s.normalized||s.title).join(" ")),r=bf(e.normalized||e.title);if(i.event&&r.event)return i.event===r.event;if(i.group&&r.group&&i.group!==r.group||i.type&&r.type&&i.type!==r.type&&[i.type,r.type].includes("ddos"))return!1;let a=Math.abs(Date.parse(e.date)-Date.parse(n.date))/864e5;return a<=90&&b_(n.reports.map(s=>s.title).join(" "),e.title)>=.6?!0:t||a<(r.group&&i.group===r.group||r.type&&i.type===r.type||!n.id.startsWith("A")?90:14)}function bm(n){if(!n.reports.length)return;let e=n.reports.map(i=>i.title).join(" | "),t=bf(e).group;n.publishers=new Set(n.reports.map(i=>(i.source||"unknown").toLowerCase().split(" \xB7 ")[0])).size,n.confidence==="Automated"&&(n.confidence=/claim|alleged|suspected/i.test(e)?"Claim":n.publishers>1?"Multiple reports":"Automated",n.evidence+=" "+n.publishers+" named publisher(s). Headline matches are provisional."),t&&(n.group=t),!n.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(e)&&(n.ai="AI involvement stated in linked headline");for(let i of n.reports){if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(i.title))continue;let r=i.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i);if(r&&!n.loss){let s=Number(r[2].replaceAll(",",""))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[r[3]?.toLowerCase()]||1);Number.isSafeInteger(s)&&(n.money=[{"\u20AC":"EUR","\xA3":"GBP"}[r[1]]||r[1].toUpperCase(),s],n.loss=r[0],n.lossSource=i.link)}let a=i.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i);a&&!n.records&&(n.recordCount=Number(a[1].replaceAll(",","")),n.records=a[0],n.recordSource=i.link)}}function wf(n,e=Date.now()){let t=n.map(o=>Date.parse(o.reports.at(-1)?.date||o.date)).filter(o=>o<=e),i=(o,l)=>t.filter(c=>c>e-l*864e5&&c<=e-o*864e5).length,r=[7,30,365].map(o=>[o,i(0,o),i(o,o*2)]),a=i(0,2),s=i(2,30)/14;return{periods:r,recent:a,baseline:s,warning:a>=4&&s>=1&&a>=s*2}}function Mm(n){let e=new Set;for(let[t,i]of Object.entries({cards:/card payments?|debit cards?|credit cards?/i,transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,atm:/cash withdrawals?|atms?\b/i,online:/mobile banking|online services|banking app|online banking/i,email:/mailbox|email account/i,identities:/social security|\bssns?\b/i,offline:/offline|service disruption|suspends|outage/i,theft:/theft|stolen|stole|exfiltrat/i,extortion:/extortion|ransom demand/i}))i.test(n)&&e.add(t);for(let t of n.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])e.add(t.replaceAll(",","").toLowerCase());return e}function b_(n,e){let t=Mm(n),i=Mm(e),r=new Set([...t,...i]);return r.size<2?0:[...t].filter(a=>i.has(a)).length/r.size}function wm(n,e,t=Date.now()){let i=new Map([["Worldwide",n]]);for(let r of n)for(let a of new Set(r.c.map(s=>e[s]?.[1]).filter(Boolean)))i.has(a)||i.set(a,[]),i.get(a).push(r);return[...i].flatMap(([r,a])=>{let s=wf(a,t);if(!s.warning)return[];let o=new Map;for(let l of a){let c=Date.parse(l.reports.at(-1)?.date||l.date);c<=t&&c>t-2*864e5&&o.set(l.cat,(o.get(l.cat)||0)+1)}return[{region:r,recent:s.recent,baseline:s.baseline,top:[...o].sort((l,c)=>c[1]-l[1])[0][0]}]})}var Fr,cC,cl=ge(()=>{Fr=[["Bank of America","US","bofa"],["JPMorgan Chase","US","jp morgan chase","jpmorgan"],["Citibank","US","citigroup"],["Wells Fargo","US"],["Western Alliance Bank","US"],["Huntington Bank","US"],["FinWise Bank","US"],["Deutsche Bank","DE","\u30C9\u30A4\u30C4\u9280\u884C"],["Commerzbank","DE"],["Santander","ES","banco santander"],["BBVA","ES"],["CaixaBank","ES"],["HSBC","GB","\u6ED9\u8C50\u9280\u884C","\u6C47\u4E30\u94F6\u884C"],["Barclays","GB"],["Cr\xE9dit Agricole","FR"],["BNP Paribas","FR"],["La Banque Postale","FR"],["Soci\xE9t\xE9 G\xE9n\xE9rale","FR"],["Banco do Brasil","BR"],["Banco Ita\xFA","BR","ita\xFA unibanco"],["Banco Bradesco","BR"],["State Bank of India","IN","\u092D\u093E\u0930\u0924\u0940\u092F \u0938\u094D\u091F\u0947\u091F \u092C\u0948\u0902\u0915"],["Bank of India","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u0907\u0902\u0921\u093F\u092F\u093E"],["HDFC Bank","IN","\u090F\u091A\u0921\u0940\u090F\u092B\u0938\u0940 \u092C\u0948\u0902\u0915"],["ICICI Bank","IN","\u0906\u0908\u0938\u0940\u0906\u0908\u0938\u0940\u0906\u0908 \u092C\u0948\u0902\u0915"],["Bank of China","CN","\u4E2D\u56FD\u94F6\u884C","\u4E2D\u570B\u9280\u884C"],["ICBC","CN","\u4E2D\u56FD\u5DE5\u5546\u94F6\u884C","\u4E2D\u570B\u5DE5\u5546\u9280\u884C"],["Cathay United Bank","TW","\u570B\u6CF0\u4E16\u83EF\u9280\u884C"],["MUFG Bank","JP","\u4E09\u83F1UFJ\u9280\u884C"],["Mizuho Bank","JP","\u307F\u305A\u307B\u9280\u884C"],["SMBC Bank","JP","\u4E09\u4E95\u4F4F\u53CB\u9280\u884C"],["Sberbank","RU","\u0441\u0431\u0435\u0440\u0431\u0430\u043D\u043A"],["VTB Bank","RU","\u0431\u0430\u043D\u043A \u0432\u0442\u0431"],["Al Rajhi Bank","SA","\u0645\u0635\u0631\u0641 \u0627\u0644\u0631\u0627\u062C\u062D\u064A"],["National Bank of Egypt","EG","\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A"],["Qatar National Bank","QA","\u0628\u0646\u0643 \u0642\u0637\u0631 \u0627\u0644\u0648\u0637\u0646\u064A"],["Zenith Bank","NG"],["Access Bank","NG"],["Punjab & Sind Bank","IN","punjab and sind bank"],["Bank of Maharashtra","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],["Caixa Geral de Dep\xF3sitos","PT"],["Belize Bank","BZ"]],cC=Fr.flatMap(([n,e,...t])=>[n,...t].map(i=>[i.toLowerCase(),n,e])).sort((n,e)=>e[0].length-n[0].length)});function en(n){if(!n)return!1;if(n.verified===!0&&n.coverage==="Feed")return!0;if(n.coverage==="Archive")return w_.has(n.id);if(n.id.startsWith("B_")||n.id==="L27")return!0;let e=(n.org||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");return!(!E_.test(e)&&!Fr.some(([t])=>t===n.org)||C_.test(e)||R_.test(n.title)||/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(e)||/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(n.title))}function Am(n){return{...n,org:A_[n.id]||n.org,c:T_[n.id]||n.c}}function Tm(n,e=3){return n.filter(t=>en(t)&&t.date).map(t=>{let i=t.coverage==="Feed"?t.reports.at(-1):null;return{item:t,id:t.id,title:i?.title||t.title,date:i?.date,sortDate:i?.date||t.date}}).sort((t,i)=>i.sortDate.localeCompare(t.sortDate)||t.id.localeCompare(i.id)).slice(0,e)}var w_,A_,T_,E_,C_,R_,Af=ge(()=>{cl();w_=new Set("4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177".split(" ").map(n=>"E"+n)),A_={E3989:"Bank of Italy",E3785:"ICBC London",E3700:"Iranian banks",E3467:"Santander",E3134:"Cr\xE9dit Agricole",E2440:"Pakistani public sector bank",E2433:"Russian bank",E2286:"Portuguese banks",E2151:"Israeli banks",E2027:"VTB Bank",E2019:"Mexican banks",E2015:"Petersburg Social Commercial Bank",E1753:"VTB Bank",E1575:"Ukrainian banks",E1511:"Ukrainian bank",E1144:"Cosmos Bank",E1056:"Far Eastern Bank",E911:"Polish banks",E177:"Citigroup"},T_={E4092:["UG"],E2433:["RU"],E911:["PL"]},E_=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i,C_=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i,R_=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i});var Em,Cm=ge(()=>{Af();Em=n=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(n)});var Xn,Tf=ge(()=>{Xn={VA:["Vatican City",41.903,12.453],SM:["San Marino",43.936,12.442],LI:["Vaduz",47.134,9.517],LU:["Luxembourg",49.612,6.13],FM:["Palikir",6.917,158.15],MH:["Majuro",7.103,171.38],TV:["Funafuti",-8.517,179.217],PW:["Melekeok",7.487,134.627],MC:["Monaco",43.74,7.407],KI:["Tarawa",1.338,173.018],KM:["Moroni",-11.704,43.24],AD:["Andorra",42.5,1.516],TT:["Port-of-Spain",10.652,-61.517],RW:["Kigali",-1.952,30.059],SZ:["Mbabane",-26.317,31.133],SI:["Ljubljana",46.055,14.515],SK:["Bratislava",48.15,17.117],QA:["Doha",25.287,51.533],ME:["Podgorica",42.466,19.266],CH:["Bern",46.917,7.467],DM:["Roseau",15.301,-61.387],DJ:["Djibouti",11.595,43.148],GM:["Banjul",13.454,-16.592],MK:["Skopje",42,21.433],BB:["Bridgetown",13.102,-59.617],BI:["Bujumbura",-3.376,29.36],VC:["Kingstown",13.148,-61.212],LC:["Castries",14.002,-61],KN:["Basseterre",17.302,-62.717],MU:["Port Louis",-20.167,57.5],GD:["Saint George's",12.053,-61.742],BH:["Manama",26.236,50.583],AG:["Saint John's",17.118,-61.85],UY:["Montevideo",-34.856,-56.173],TG:["Lom\xE9",6.134,1.221],TN:["Tunis",36.803,10.18],AE:["Abu Dhabi",24.467,54.367],TM:["Ashgabat",37.95,58.383],ZM:["Lusaka",-15.415,28.281],ZW:["Harare",-17.816,31.043],TL:["Dili",-8.559,125.579],VU:["Port Vila",-17.733,168.317],HN:["Tegucigalpa",14.104,-87.219],GY:["Georgetown",6.802,-58.167],IS:["Reykjav\xEDk",64.15,-21.95],HT:["Port-au-Prince",18.543,-72.338],UG:["Kampala",.319,32.581],SR:["Paramaribo",5.835,-55.167],NE:["Niamey",13.519,2.115],TJ:["Dushanbe",38.56,68.774],PY:["Asunci\xF3n",-25.294,-57.643],NI:["Managua",12.155,-86.27],SL:["Freetown",8.472,-13.236],PK:["Islamabad",33.702,73.165],NP:["Kathmandu",27.719,85.315],ZA:["Cape Town",-33.918,18.433],PG:["Port Moresby",-9.465,147.193],SB:["Honiara",-9.438,159.95],PA:["Panama City",8.97,-79.535],MA:["Rabat",34.025,-6.836],MD:["Chi\u0219in\u0103u",47.005,28.858],MZ:["Maputo",-25.953,32.587],SO:["Mogadishu",2.069,45.365],OM:["Muscat",23.613,58.593],LK:["Colombo",6.932,79.858],MN:["Ulaanbaatar",47.919,106.915],NA:["Windhoek",-22.57,17.084],NG:["Abuja",9.085,7.531],GW:["Bissau",11.865,-15.598],JO:["Amman",31.952,35.931],LT:["Vilnius",54.683,25.317],LV:["Riga",56.95,24.1],KG:["Bishkek",42.875,74.583],LS:["Maseru",-29.317,27.483],MG:["Antananarivo",-18.915,47.515],EC:["Quito",-.213,-78.502],CR:["San Jos\xE9",9.937,-84.086],SV:["San Salvador",13.712,-89.205],JM:["Kingston",17.977,-76.767],TD:["N'Djamena",12.115,15.047],GQ:["Malabo",3.75,8.783],ER:["Asmara",15.333,38.933],HR:["Zagreb",45.8,16],EE:["Tallinn",59.434,24.728],MW:["Lilongwe",-13.983,33.783],GT:["Guatemala City",14.623,-90.529],GA:["Libreville",.385,9.458],FJ:["Suva",-18.133,178.442],MR:["Nouakchott",18.086,-15.975],ML:["Bamako",12.652,-8.002],LB:["Beirut",33.874,35.508],GE:["Tbilisi",41.727,44.789],KZ:["Nur-Sultan",51.181,71.428],LA:["Vientiane",17.967,102.6],CG:["Brazzaville",-4.257,15.283],GN:["Conakry",9.533,-13.682],CI:["Abidjan",5.322,-4.042],CA:["Ottawa",45.419,-75.702],RS:["Belgrade",44.821,20.466],BN:["Bandar Seri Begawan",4.883,114.933],BO:["La Paz",-16.496,-68.152],BZ:["Belmopan",17.252,-88.767],CF:["Bangui",4.367,18.558],CM:["Yaound\xE9",3.869,11.515],AL:["Tirana",41.328,19.819],AM:["Yerevan",40.183,44.512],AZ:["Baku",40.397,49.86],KH:["Phnom Penh",11.552,104.915],BJ:["Cotonou",6.402,2.518],BG:["Sofia",42.685,23.315],BY:["Minsk",53.902,27.565],BT:["Thimphu",27.473,89.639],BW:["Gaborone",-24.646,25.912],AU:["Canberra",-35.283,149.129],BF:["Ouagadougou",12.372,-1.527],BA:["Sarajevo",43.85,18.383],MM:["Naypyidaw",19.769,96.117],BM:["Hamilton",32.294,-64.784],TO:["Nuku'alofa",-21.139,-175.221],SC:["Victoria",-4.617,55.45],ST:["S\xE3o Tom\xE9",.333,6.733],WS:["Apia",-13.842,-171.739],MT:["Valletta",35.9,14.515],MV:["Mal\xE9",4.167,73.5],IL:["Jerusalem",31.778,35.207],CV:["Praia",14.917,-23.517],BS:["Nassau",25.083,-77.35],CY:["Nicosia",35.167,33.367],NZ:["Wellington",-41.3,174.783],VN:["Hanoi",21.035,105.848],TR:["Ankara",39.929,32.862],HU:["Budapest",47.502,19.081],YE:["Sanaa",15.357,44.205],RO:["Bucharest",44.435,26.098],SY:["Damascus",33.502,36.298],PT:["Lisbon",38.725,-9.147],SD:["Khartoum",15.59,32.532],NO:["Oslo",59.919,10.748],PL:["Warsaw",52.252,20.998],KP:["Pyongyang",39.021,125.753],TZ:["Dar es Salaam",-6.798,39.266],IE:["Dublin",53.335,-6.251],LR:["Monrovia",6.315,-10.8],MY:["Kuala Lumpur",3.169,101.698],CU:["Havana",23.134,-82.366],CZ:["Prague",50.085,14.464],KW:["Kuwait City",29.372,47.976],DO:["Santo Domingo",18.472,-69.902],GH:["Accra",5.552,-.219],LY:["Tripoli",32.892,13.18],FI:["Helsinki",60.178,24.932],DK:["K\xF8benhavn",55.681,12.562],BR:["Bras\xEDlia",-15.781,-47.918],BE:["Brussels",50.835,4.331],BD:["Dhaka",23.725,90.407],AO:["Luanda",-8.836,13.232],DZ:["Algiers",36.765,3.049],VE:["Caracas",10.503,-66.919],UA:["Kyiv",50.435,30.515],UZ:["Tashkent",41.314,69.293],ES:["Madrid",40.402,-3.685],SE:["Stockholm",59.353,18.095],TH:["Bangkok",13.752,100.515],PE:["Lima",-12.046,-77.052],SN:["Dakar",14.718,-17.475],NL:["Amsterdam",52.352,4.915],KR:["Seoul",37.568,126.998],PH:["Manila",14.606,120.98],DE:["Berlin",52.524,13.4],CD:["Kinshasa",-4.328,15.313],IN:["New Delhi",28.6,77.2],GR:["Athens",37.985,23.731],IQ:["Baghdad",33.341,44.392],ET:["Addis Ababa",9.035,38.698],IR:["Tehran",35.674,51.422],AR:["Buenos Aires",-34.601,-58.399],AF:["Kabul",34.519,69.181],AT:["Vienna",48.202,16.365],TW:["Taipei",25.036,121.568],US:["Washington,  D.C.",38.901,-77.011],GB:["London",51.502,-.119],SA:["Riyadh",24.643,46.771],RU:["Moscow",55.754,37.614],MX:["Mexico City",19.444,-99.133],IT:["Rome",41.898,12.481],CN:["Beijing",39.931,116.386],KE:["Nairobi",-1.281,36.815],ID:["Jakarta",-6.172,106.827],CO:["Bogota",4.598,-74.085],EG:["Cairo",30.052,31.248],JP:["Tokyo",35.687,139.749],FR:["Paris",48.869,2.331],CL:["Santiago",-33.448,-70.669],SG:["Singapore",1.295,103.854]}});var ul,Rm=ge(()=>{ul={B_wa:["B_wa.ico","https://www.westernalliancebancorporation.com/themes/custom/cohesion-theme-child/favicon.ico"],B_bz:["B_bz.png","https://www.belizebank.com/favicon.ico"],B_arg:["B_arg.png","https://www.argenta.be/etc.clientlibs/argenta/clientlibs/clientlib-site/resources/img/favicons/favicon-32x32.png"],B_ibc:["B_ibc.ico","https://www.ibc.com/favicon.ico"],B_tw:["B_tw.ico","https://www.cathaybk.com.tw/favicon.ico"],B_bred:["B_bred.png","https://www.bred.fr/icon_bred.png"],B_buck:["B_buck.png","https://www.joinbsb.com/assets/img/logos/favicons/favicon-96x96.png"],B_amp:["B_amp.ico","https://www.amp.com.au/etc.clientlibs/amp-2024/clientlibs/clientlib-react/resources/assets/images/favicon.ico"],B_finwise:["B_finwise.png","https://www.finwise.bank/wp-content/uploads/2022/10/cropped-blue-owl-favicon-32x32.png"],E3989:["E3989.png","https://www.bancaditalia.it/application/themes/bdi2/img/favicon.png"],E3585:["E3585.png","https://www.getevolved.com/wp-content/uploads/2025/03/Logo.png"],E3559:["E3559.png","https://www.truist.com/favicon.ico"],E3969:["E3969.png","https://nbg.gov.ge/images/favicon.png"],E3634:["E3634.png","https://www.bb.org.bd/en/assets/img/website/favicon.png"],E3321:["E3321.png","https://cbl.gov.ly/micifaf/2023/07/favicon.png"],E3145:["E3145.ico","https://www.southstatebank.com/favicon.ico?favicon.0puxwa3m-hw_d.ico"],E3467:["E3467.png","https://www.santander.com/content/dam/santander-com/resources/favicon/apple-touch-icon.png"],E2773:["E2773.png","https://www.icbc.com.cn/favicon.ico"],E3134:["E3134.png","https://www.credit-agricole.com/themes/custom/prothis/images/favicons/apple-touch-icon.png"],E2362:["E2362.png","https://www.eib.org/img/icons/favicons/favicon-32x32.png?v=0.1"],E2469:["E2469.ico","https://www.intesasanpaolo.com/etc/designs/vetrina/favicon.ico"],E2347:["E2347.ico","https://www.dbsa.org/themes/custom/dbsa2020/favicon.ico"],E2046:["E2046.ico","https://www.td.com/etc.clientlibs/tdsite/clientlibs/clientlib-wealth/resources/images/favicon.ico"],E177:["E177.png","https://www.citigroup.com/global/citigroup-ui/akpublic/images/gpa_favicon.ico"],E2291:["E2291.ico","https://www.bankfab.com/favicon.ico"],B_nab:["B_nab.ico","https://www.nab.com.au/favicon.ico"],E442:["E442.ico","https://www.federalreserve.gov/favicon.ico"],E1945:["E1945.png","https://www.eestipank.ee/favicon.ico"],E1653:["E1653.ico","https://www.cbr.ru/favicon.ico"],E1835:["E1835.ico","https://www.nationalbanken.dk/favicon.ico"],E576:["E576.png","https://www.tcmb.gov.tr/wps/wcm/connect/aceca2cb-abc7-49e9-973a-74e5e4fd986a/Favicon%281%29.png?MOD=AJPERES&amp;CACHEID=ROOTWORKSPACE-aceca2cb-abc7-49e9-973a-74e5e4fd986a-nrp7cpr"],E2297:["E2297.ico","https://www.bccroma.it/favicon.ico"],E1056:["E1056.png","https://www.feib.com.tw/static/images/common/favicon-32x32.png"],E1145:["E1145.ico","https://www.bde.es/f/webbe/INF/assets/images/favicon.ico"]}});function I_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function N_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yg(){let n=ka("canvas");return n.style.display="block",n}function Bd(...n){let e="THREE."+n.shift();Ba?Ba("log",e,...n):console.log(e,...n)}function Zg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Zg(n);let e="THREE."+n.shift();if(Ba)Ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=Zg(n);let e="THREE."+n.shift();if(Ba)Ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _i(...n){let e=n.join(" ");e in Pm||(Pm[e]=!0,je(...n))}function Jg(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function ta(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Od(n,e){return(n%e+e)%e}function U_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function F_(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function k_(n,e,t,i){return Ns(n,e,1-Math.exp(-t*i))}function B_(n,e=1){return e-Math.abs(Od(n,e*2)-e)}function O_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function z_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function V_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function G_(n,e){return n+Math.random()*(e-n)}function H_(n){return n*(.5-Math.random())}function W_(n){n!==void 0&&(Lm=n);let e=Lm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q_(n){return n*Ds}function X_(n){return n*Oa}function Y_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Z_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ao(n){return Math.pow(2,Math.floor(Math.log2(n)))}function J_(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),u=s((e+i)/2),d=a((e-i)/2),f=s((e-i)/2),h=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*p,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*p,o*c);break;case"ZYZ":n.set(l*p,l*h,o*u,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function $_(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Tt&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Tt&&(r.r=Na(r.r),r.g=Na(r.g),r.b=Na(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:e,whitePoint:i,transfer:Os,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}function Wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ql.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}function Nf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Gf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Or.fromArray(n,a);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),u=i.dot(Or);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function hS(n,e,t,i,r,a,s,o){let l;if(e.side===Sn?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===Mr,o),l===null)return null;Rl.copy(o),Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Pl(n,e,t,i,r,a,s,o,l,c){n.getVertexAttribute("position",o,Ml),n.getVertexAttribute("position",l,bl),n.getVertexAttribute("position",c,wl);let u=hS(n,e,t,i,Ml,bl,wl,Zm);if(u){let d=new O;Hs.getBarycoord(Zm,Ml,bl,wl,d),r&&(n.getVertexAttribute("uv",o,Al),n.getVertexAttribute("uv",l,Tl),n.getVertexAttribute("uv",c,El),u.uv=new ve().addScaledVector(Al,d.x).addScaledVector(Tl,d.y).addScaledVector(El,d.z)),a&&(n.getVertexAttribute("uv1",o,Al),n.getVertexAttribute("uv1",l,Tl),n.getVertexAttribute("uv1",c,El),u.uv1=new ve().addScaledVector(Al,d.x).addScaledVector(Tl,d.y).addScaledVector(El,d.z)),s&&(n.getVertexAttribute("normal",o,qm),n.getVertexAttribute("normal",l,Xm),n.getVertexAttribute("normal",c,Ym),u.normal=new O().addScaledVector(qm,d.x).addScaledVector(Xm,d.y).addScaledVector(Ym,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};Hs.getNormal(Ml,bl,wl,f.normal),u.face=f,u.barycoord=d}return u}function Dl(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(rc.fromBufferAttribute(o,r),ac.fromBufferAttribute(o,a),t.distanceSqToSegment(rc,ac,Zf,jm)>i)return;Zf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Zf);if(!(c<e.near||c>e.far))return{distance:c,point:jm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function Vd(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,d){let f=(s-a)/c-(o-a)/(c+u)+(o-s)/u,h=(o-s)/u-(l-s)/(u+d)+(l-o)/d;f*=u,h*=u,r(s,o,f,h)},calc:function(a){let s=a*a,o=s*a;return n+e*a+t*s+i*o}}}function ng(n,e,t,i,r){let a=(i-e)*.5,s=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+s)*l+(-3*t+3*i-2*a-s)*o+a*n+t}function mS(n,e){let t=1-n;return t*t*e}function gS(n,e){return 2*(1-n)*n*e}function xS(n,e){return n*n*e}function Us(n,e,t,i){return mS(n,e)+gS(n,t)+xS(n,i)}function vS(n,e){let t=1-n;return t*t*t*e}function yS(n,e){let t=1-n;return 3*t*t*n*e}function _S(n,e){return 3*(1-n)*n*n*e}function SS(n,e){return n*n*n*e}function Fs(n,e,t,i,r){return vS(n,e)+yS(n,t)+_S(n,i)+SS(n,r)}function MS(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=e0(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=ES(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<r;f+=t){let h=n[f],p=n[f+1];h<o&&(o=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return eo(a,s,t,o,l,c,0),s}function e0(n,e,t,i,r){let a;if(r===BS(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=ig(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=ig(s/i|0,n[s],n[s+1],a);return a&&Xa(a,a.next)&&(no(a),a=a.next),a}function Zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xa(t,t.next)||Ot(t.prev,t,t.next)===0)){if(no(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function eo(n,e,t,i,r,a,s){if(!n)return;!s&&a&&IS(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?wS(n,i,r,a):bS(n)){e.push(l.i,n.i,c.i),no(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=AS(Zr(n),e),eo(n,e,t,i,r,a,2)):s===2&&TS(n,e,t,i,r,a):eo(Zr(n),e,t,i,r,a,1);break}}}function bS(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,a,s),d=Math.min(o,l,c),f=Math.max(r,a,s),h=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Is(r,o,a,l,s,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wS(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Ot(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,d=a.y,f=s.y,h=Math.min(o,l,c),p=Math.min(u,d,f),y=Math.max(o,l,c),m=Math.max(u,d,f),g=rd(h,p,e,t,i),v=rd(y,m,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=g&&_&&_.z<=v;){if(b.x>=h&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==s&&Is(o,u,l,d,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=h&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==s&&Is(o,u,l,d,c,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=h&&b.x<=y&&b.y>=p&&b.y<=m&&b!==r&&b!==s&&Is(o,u,l,d,c,f,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=h&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==s&&Is(o,u,l,d,c,f,_.x,_.y)&&Ot(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function AS(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Xa(i,r)&&n0(i,t,t.next,r)&&to(i,r)&&to(r,i)&&(e.push(i.i,t.i,r.i),no(t),no(t.next),t=n=r),t=t.next}while(t!==n);return Zr(t)}function TS(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&US(s,o)){let l=i0(s,o);s=Zr(s,s.next),l=Zr(l,l.next),eo(s,e,t,i,r,a,0),eo(l,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function ES(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,l=a<s-1?e[a+1]*i:n.length,c=e0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(NS(c))}r.sort(CS);for(let a=0;a<r.length;a++)t=RS(r[a],t);return t}function CS(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function RS(n,e){let t=PS(n,e);if(!t)return e;let i=i0(t,n);return Zr(i,i.next),Zr(t,t.next)}function PS(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(Xa(n,t))return t;do{if(Xa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,s=t.x<t.next.x?t:t.next,d===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&t0(r<c?i:a,r,l,c,r<c?a:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);to(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&LS(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function LS(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function IS(n,e,t,i){let r=n;do r.z===0&&(r.z=rd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,DS(r)}function DS(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function rd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function NS(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function t0(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function Is(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&t0(n,e,t,i,r,a,s,o)}function US(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!FS(n,e)&&(to(n,e)&&to(e,n)&&kS(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Xa(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xa(n,e){return n.x===e.x&&n.y===e.y}function n0(n,e,t,i){let r=Ul(Ot(n,e,t)),a=Ul(Ot(n,e,i)),s=Ul(Ot(t,i,n)),o=Ul(Ot(t,i,e));return!!(r!==a&&s!==o||r===0&&Nl(n,t,e)||a===0&&Nl(n,i,e)||s===0&&Nl(t,n,i)||o===0&&Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ul(n){return n>0?1:n<0?-1:0}function FS(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&n0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function to(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function kS(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function i0(n,e){let t=ad(n.i,n.x,n.y),i=ad(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function ig(n,e,t,i){let r=ad(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ad(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function BS(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}function rg(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ag(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function zS(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function na(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(sg(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sg(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=na(n[t]);for(let r in i)e[r]=i[r]}return e}function sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function VS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}function Pa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function a0(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function WS(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function qS(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=a0(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=WS(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function og(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function lg(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function cg(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function qd(n,e,t,i){let r=e1(i);switch(t){case Ld:return n*e;case Dd:return n*e/r.components*r.byteLength;case Dc:return n*e/r.components*r.byteLength;case wr:return n*e*2/r.components*r.byteLength;case Nc:return n*e*2/r.components*r.byteLength;case Id:return n*e*3/r.components*r.byteLength;case ci:return n*e*4/r.components*r.byteLength;case Uc:return n*e*4/r.components*r.byteLength;case yo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case So:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:case Oc:return Math.max(n,16)*Math.max(e,8)/4;case Fc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case zc:case Vc:case Hc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:case bo:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case su:case ou:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cu:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wo:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e1(n){switch(n){case An:case Ed:return{byteLength:1,components:1};case Qa:case Cd:case li:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case oi:case Pc:case Tn:return{byteLength:4,components:1};case Rd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var _r,Sr,pg,fd,mg,$r,gg,ja,Mr,Sn,wi,jr,Ka,dd,hd,pd,xg,Kr,vg,yg,_g,Sg,Mg,bg,wg,Ag,md,gd,Tg,Eg,Cg,Rg,Pg,Lg,Ig,Dg,Ng,Hl,Wl,ql,Ua,Xl,Yl,Zl,Jl,xd,Ug,Fg,Ai,vd,yd,_d,Sd,Md,bd,wd,Ad,Ji,br,xo,vo,$l,yi,jl,zt,Rc,Td,yn,kg,Qr,An,Ed,Cd,Qa,Pc,oi,Tn,li,Lc,Ic,ea,Rd,Pd,Ld,Id,ci,Si,Ti,Dd,Dc,wr,Nc,Uc,yo,_o,So,Mo,Fc,kc,Bc,Oc,zc,Vc,Gc,Hc,Wc,bo,qc,Xc,Yc,Zc,Jc,$c,jc,Kc,Qc,eu,tu,nu,iu,ru,au,su,ou,lu,cu,uu,wo,fu,ks,Kl,zl,Qf,ed,td,nd,Bg,du,Og,$i,vn,Bs,Os,Tt,Vl,zg,Vg,Gg,Hg,Nd,Wg,qg,Ud,Fd,Xg,kd,Zn,Fa,D_,Pm,Ba,$g,si,on,Lm,Ds,Oa,hu,ve,kn,O,Ef,Im,tt,Cf,Dm,Nm,pt,_a,Ql,j_,za,K_,Pf,un,It,ec,Bn,zs,tc,Ut,Sa,ni,Q_,eS,ur,fl,Nn,Um,Fm,qi,Vs,tS,km,Ma,Oi,dl,Es,nS,iS,Bm,Om,zm,Vm,rS,ba,Lf,If,Df,_n,Gr,aS,Va,Qg,ii,kr,ct,ln,Gs,Wr,ri,zi,Uf,Vi,wa,Aa,Gm,Ff,kf,Bf,Of,zf,Vf,Hs,pr,Gi,ai,hl,Ta,Ea,Ca,fr,dr,Br,Cs,pl,ml,Or,sS,Xt,gl,oS,Jn,Ga,Ha,bt,lS,Rs,Hf,qr,cS,Yn,Wf,Ra,Un,Ps,xi,xl,vl,tn,qf,uS,fS,Fn,dS,Xi,Hi,Xf,yl,_l,Xr,Yi,Hm,zr,Sl,Wm,Ml,bl,wl,qm,Xm,Ym,Al,Tl,El,Yf,Cl,Zm,Rl,fn,nc,Vr,pS,Ll,mr,Jm,ic,Ws,rc,ac,$m,Ls,Il,Zf,jm,sc,Km,Qm,oc,qs,Yr,Zi,Xs,Ys,Mi,Zs,lc,On,Wa,cc,eg,tg,Jf,$f,jf,uc,Js,fc,$s,dc,js,hc,Ks,id,pc,Qs,qa,sd,Hr,io,OS,ro,gr,ao,so,r0,GS,HS,$n,mc,bi,gc,xc,xr,vc,yc,_c,Sc,zn,vr,Mc,bc,wc,oo,yr,Ac,Gl,Tc,s0,Ya,La,Ec,lo,Za,co,Kf,ug,fg,uo,kl,Bl,vi,fo,hr,dg,hg,cn,od,ho,Jr,ld,po,Ia,Da,Ja,Cc,Hd,XS,Wd,YS,ZS,JS,$S,jS,KS,QS,Ol,cd,Bt,xC,$a,ud,mo,go,Xd=ge(()=>{_r={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pg=0,fd=1,mg=2,$r=1,gg=2,ja=3,Mr=0,Sn=1,wi=2,jr=0,Ka=1,dd=2,hd=3,pd=4,xg=5,Kr=100,vg=101,yg=102,_g=103,Sg=104,Mg=200,bg=201,wg=202,Ag=203,md=204,gd=205,Tg=206,Eg=207,Cg=208,Rg=209,Pg=210,Lg=211,Ig=212,Dg=213,Ng=214,Hl=0,Wl=1,ql=2,Ua=3,Xl=4,Yl=5,Zl=6,Jl=7,xd=0,Ug=1,Fg=2,Ai=0,vd=1,yd=2,_d=3,Sd=4,Md=5,bd=6,wd=7,Ad=300,Ji=301,br=302,xo=303,vo=304,$l=1e3,yi=1001,jl=1002,zt=1003,Rc=1004,Td=1005,yn=1006,kg=1007,Qr=1008,An=1009,Ed=1010,Cd=1011,Qa=1012,Pc=1013,oi=1014,Tn=1015,li=1016,Lc=1017,Ic=1018,ea=1020,Rd=35902,Pd=35899,Ld=1021,Id=1022,ci=1023,Si=1026,Ti=1027,Dd=1028,Dc=1029,wr=1030,Nc=1031,Uc=1033,yo=33776,_o=33777,So=33778,Mo=33779,Fc=35840,kc=35841,Bc=35842,Oc=35843,zc=36196,Vc=37492,Gc=37496,Hc=37488,Wc=37489,bo=37490,qc=37491,Xc=37808,Yc=37809,Zc=37810,Jc=37811,$c=37812,jc=37813,Kc=37814,Qc=37815,eu=37816,tu=37817,nu=37818,iu=37819,ru=37820,au=37821,su=36492,ou=36494,lu=36495,cu=36283,uu=36284,wo=36285,fu=36286,ks=2300,Kl=2301,zl=2302,Qf=2303,ed=2400,td=2401,nd=2402,Bg=3200,du=0,Og=1,$i="",vn="srgb",Bs="srgb-linear",Os="linear",Tt="srgb",Vl=7680,zg=519,Vg=512,Gg=513,Hg=514,Nd=515,Wg=516,qg=517,Ud=518,Fd=519,Xg=35044,kd="300 es",Zn=2e3,Fa=2001;D_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D_.Float16Array=Float16Array);Pm={},Ba=null;$g={[Hl]:Hl,[ql]:Zl,[Xl]:Xl,[Ua]:Yl,[Wl]:Wl,[Zl]:ql,[Jl]:Jl,[Yl]:Ua},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lm=1234567,Ds=Math.PI/180,Oa=180/Math.PI;hu={DEG2RAD:Ds,RAD2DEG:Oa,generateUUID:ta,clamp:lt,euclideanModulo:Od,mapLinear:U_,inverseLerp:F_,lerp:Ns,damp:k_,pingpong:B_,smoothstep:O_,smootherstep:z_,randInt:V_,randFloat:G_,randFloatSpread:H_,seededRandom:W_,degToRad:q_,radToDeg:X_,isPowerOfTwo:Y_,ceilPowerOfTwo:Z_,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:J_,normalize:Kg,denormalize:jg},ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=a[s+0],h=a[s+1],p=a[s+2],y=a[s+3];if(d!==y||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*y;m<0&&(f=-f,h=-h,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+y*o}else{l=l*g+f*o,c=c*g+h*o,u=u*g+p*o,d=d*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=a[s],f=a[s+1],h=a[s+2],p=a[s+3];return e[t]=o*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-o*h,e[t+2]=c*p+u*h+o*f-l*d,e[t+3]=u*p-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(a/2),f=l(i/2),h=l(r/2),p=l(a/2);switch(s){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-c)*h,this._z=(s-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+c)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(a-c)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(s-r)/h,this._x=(a+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Im.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+l*c+s*d-o*u,this.y=i+l*u+o*c-a*d,this.z=r+l*d+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new O,Im=new kn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],y=r[0],m=r[3],g=r[6],v=r[1],b=r[4],_=r[7],E=r[2],w=r[5],x=r[8];return a[0]=s*y+o*v+l*E,a[3]=s*m+o*b+l*w,a[6]=s*g+o*_+l*x,a[1]=c*y+u*v+d*E,a[4]=c*m+u*b+d*w,a[7]=c*g+u*_+d*x,a[2]=f*y+h*v+p*E,a[5]=f*m+h*b+p*w,a[8]=f*g+h*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,f=o*l-u*a,h=c*a-s*l,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*s)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*a-o*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cf=new tt,Dm=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt=$_();Ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=ka("canvas")),_a.width=e.width,_a.height=e.height;let r=_a.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Wi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wi(t[i]/255)*255):t[i]=Wi(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j_=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Rf(r[s].image)):a.push(Rf(r[s]))}else a=Rf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};K_=0,Pf=new O,un=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,r=yi,a=yn,s=Qr,o=ci,l=An,c=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=ta(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $l:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $l:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ad;un.DEFAULT_ANISOTROPY=1;It=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(h+1)/2,E=(g+1)/2,w=(u+f)/4,x=(d+y)/4,S=(p+m)/4;return b>_&&b>E?b<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(b),r=w/i,a=x/i):_>E?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=w/r,a=S/r):E<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),i=x/a,r=S/a),this.set(i,r,a,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new un({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new za(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},zs=class extends un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tc=class extends un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,l,c,u,d,f,h,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,d,f,h,p,y,m)}set(e,t,i,r,a,s,o,l,c,u,d,f,h,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Sa.setFromMatrixColumn(e,0).length(),a=1/Sa.setFromMatrixColumn(e,1).length(),s=1/Sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=s*u,h=s*d,p=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=p+h*c,t[10]=s*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,y=c*d;t[0]=f+y*o,t[4]=p*o-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=h*o-p,t[6]=y+f*o,t[10]=s*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,y=c*d;t[0]=f-y*o,t[4]=-s*d,t[8]=p+h*o,t[1]=h+p*o,t[5]=s*u,t[9]=y-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let f=s*u,h=s*d,p=o*u,y=o*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=h*c-p,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let f=s*l,h=s*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-f*d,t[8]=p*d+h,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-y*d}else if(e.order==="XZY"){let f=s*l,h=s*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=s*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=o*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Q_,e,eS)}lookAt(e,t,i){let r=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ur.crossVectors(i,Nn),ur.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ur.crossVectors(i,Nn)),ur.normalize(),fl.crossVectors(Nn,ur),r[0]=ur.x,r[4]=fl.x,r[8]=Nn.x,r[1]=ur.y,r[5]=fl.y,r[9]=Nn.y,r[2]=ur.z,r[6]=fl.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],y=i[6],m=i[10],g=i[14],v=i[3],b=i[7],_=i[11],E=i[15],w=r[0],x=r[4],S=r[8],U=r[12],R=r[1],N=r[5],G=r[9],T=r[13],P=r[2],C=r[6],k=r[10],F=r[14],W=r[3],V=r[7],$=r[11],le=r[15];return a[0]=s*w+o*R+l*P+c*W,a[4]=s*x+o*N+l*C+c*V,a[8]=s*S+o*G+l*k+c*$,a[12]=s*U+o*T+l*F+c*le,a[1]=u*w+d*R+f*P+h*W,a[5]=u*x+d*N+f*C+h*V,a[9]=u*S+d*G+f*k+h*$,a[13]=u*U+d*T+f*F+h*le,a[2]=p*w+y*R+m*P+g*W,a[6]=p*x+y*N+m*C+g*V,a[10]=p*S+y*G+m*k+g*$,a[14]=p*U+y*T+m*F+g*le,a[3]=v*w+b*R+_*P+E*W,a[7]=v*x+b*N+_*C+E*V,a[11]=v*S+b*G+_*k+E*$,a[15]=v*U+b*T+_*F+E*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=l*h-c*f,b=o*h-c*d,_=o*f-l*d,E=s*h-c*u,w=s*f-l*u,x=s*d-o*u;return t*(y*v-m*b+g*_)-i*(p*v-m*E+g*w)+r*(p*b-y*E+g*x)-a*(p*_-y*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*o-i*s,b=t*l-r*s,_=t*c-a*s,E=i*l-r*o,w=i*c-a*o,x=r*c-a*l,S=u*y-d*p,U=u*m-f*p,R=u*g-h*p,N=d*m-f*y,G=d*g-h*y,T=f*g-h*m,P=v*T-b*G+_*N+E*R-w*U+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=(o*T-l*G+c*N)*C,e[1]=(r*G-i*T-a*N)*C,e[2]=(y*x-m*w+g*E)*C,e[3]=(f*w-d*x-h*E)*C,e[4]=(l*R-s*T-c*U)*C,e[5]=(t*T-r*R+a*U)*C,e[6]=(m*_-p*x-g*b)*C,e[7]=(u*x-f*_+h*b)*C,e[8]=(s*G-o*R+c*S)*C,e[9]=(i*R-t*G-a*S)*C,e[10]=(p*w-y*_+g*v)*C,e[11]=(d*_-u*w-h*v)*C,e[12]=(o*U-s*N-l*S)*C,e[13]=(t*N-i*U+r*S)*C,e[14]=(y*b-p*E-m*v)*C,e[15]=(u*E-d*b+f*v)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,d=o+o,f=a*c,h=a*u,p=a*d,y=s*u,m=s*d,g=o*d,v=l*c,b=l*u,_=l*d,E=i.x,w=i.y,x=i.z;return r[0]=(1-(y+g))*E,r[1]=(h+_)*E,r[2]=(p-b)*E,r[3]=0,r[4]=(h-_)*w,r[5]=(1-(f+g))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(p+b)*x,r[9]=(m-v)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=Sa.set(r[0],r[1],r[2]).length(),o=Sa.set(r[4],r[5],r[6]).length(),l=Sa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ni.copy(this);let c=1/s,u=1/o,d=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=Zn,l=!1){let c=this.elements,u=2*a/(t-e),d=2*a/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),p,y;if(l)p=a/(s-a),y=s*a/(s-a);else if(o===Zn)p=-(s+a)/(s-a),y=-2*s*a/(s-a);else if(o===Fa)p=-s/(s-a),y=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Zn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),p,y;if(l)p=1/(s-a),y=s/(s-a);else if(o===Zn)p=-2/(s-a),y=-(s+a)/(s-a);else if(o===Fa)p=-1/(s-a),y=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Sa=new O,ni=new Ut,Q_=new O(0,0,0),eS=new O(1,1,1),ur=new O,fl=new O,Nn=new O,Um=new Ut,Fm=new kn,qi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tS=0,km=new O,Ma=new kn,Oi=new Ut,dl=new O,Es=new O,nS=new O,iS=new kn,Bm=new O(1,0,0),Om=new O(0,1,0),zm=new O(0,0,1),Vm={type:"added"},rS={type:"removed"},ba={type:"childadded",child:null},Lf={type:"childremoved",child:null},If=!0,Df=!0,_n=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new qi,i=new kn,r=new O(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ut},normalMatrix:{value:new tt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=If,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(zm,e)}translateOnAxis(e,t){return km.copy(e).applyQuaternion(this.quaternion),this.position.add(km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?dl.copy(e):dl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Es,dl,this.up):Oi.lookAt(dl,Es,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Ma.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vm),ba.child=e,this.dispatchEvent(ba),ba.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rS),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vm),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,nS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,iS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),If}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),If=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}};_n.DEFAULT_UP=new O(0,1,0);Gr=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},aS={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(aS)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Gr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},kr={h:0,s:0,l:0};ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=pt.workingColorSpace){if(e=Od(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Nf(s,a,e+1/3),this.g=Nf(s,a,e),this.b=Nf(s,a,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function i(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=Qg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return pt.workingToColorSpace(ln.copy(this),e),Math.round(lt(ln.r*255,0,255))*65536+Math.round(lt(ln.g*255,0,255))*256+Math.round(lt(ln.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(ln.copy(this),t);let i=ln.r,r=ln.g,a=ln.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-i)/d+2;break;case a:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=vn){pt.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,r=ln.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(kr),ii.s===0&&(ii.h=kr.h),kr.s===0&&(kr.h=ii.h);let i=Ns(ii.h,kr.h,t),r=Ns(ii.s,kr.s,t),a=Ns(ii.l,kr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ct;ct.NAMES=Qg;Gs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Wr=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new O,zi=new O,Uf=new O,Vi=new O,wa=new O,Aa=new O,Gm=new O,Ff=new O,kf=new O,Bf=new O,Of=new It,zf=new It,Vf=new It,Hs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ri.subVectors(e,t),r.cross(ri);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ri.subVectors(r,t),zi.subVectors(i,t),Uf.subVectors(e,t);let s=ri.dot(ri),o=ri.dot(zi),l=ri.dot(Uf),c=zi.dot(zi),u=zi.dot(Uf),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,h=(c*l-o*u)*f,p=(s*u-o*l)*f;return a.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Vi.x),l.addScaledVector(s,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Of.setScalar(0),zf.setScalar(0),Vf.setScalar(0),Of.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,i),Vf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Of,a.x),s.addScaledVector(zf,a.y),s.addScaledVector(Vf,a.z),s}static isFrontFacing(e,t,i,r){return ri.subVectors(i,t),zi.subVectors(e,t),ri.cross(zi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ri.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;wa.subVectors(r,i),Aa.subVectors(a,i),Ff.subVectors(e,i);let l=wa.dot(Ff),c=Aa.dot(Ff);if(l<=0&&c<=0)return t.copy(i);kf.subVectors(e,r);let u=wa.dot(kf),d=Aa.dot(kf);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(wa,s);Bf.subVectors(e,a);let h=wa.dot(Bf),p=Aa.dot(Bf);if(p>=0&&h<=p)return t.copy(a);let y=h*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Aa,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Gm.subVectors(a,r),o=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(Gm,o);let g=1/(m+y+f);return s=y*g,o=f*g,t.copy(i).addScaledVector(wa,s).addScaledVector(Aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pr=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ai):ai.fromBufferAttribute(a,s),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cs),pl.subVectors(this.max,Cs),Ta.subVectors(e.a,Cs),Ea.subVectors(e.b,Cs),Ca.subVectors(e.c,Cs),!Gf(sS,Ta,Ea,Ca,pl)))return!1;fr.subVectors(Ea,Ta),dr.subVectors(Ca,Ea),Br.subVectors(Ta,Ca);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Br.z,Br.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Br.z,0,-Br.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Br.y,Br.x,0];return Gf(t,Ta,Ea,Ca,pl)?(ml.crossVectors(fr,dr),t=[ml.x,ml.y,ml.z],Gf(t,Ta,Ea,Ca,pl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new O,new O,new O,new O,new O,new O,new O,new O],ai=new O,hl=new pr,Ta=new O,Ea=new O,Ca=new O,fr=new O,dr=new O,Br=new O,Cs=new O,pl=new O,ml=new O,Or=new O,sS=[1,0,0,0,1,0,0,0,1];Xt=new O,gl=new ve,oS=0,Jn=class extends si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xg,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?zd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}},Ga=class extends Jn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ha=class extends Jn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bt=class extends Jn{constructor(e,t,i){super(new Float32Array(e),t,i)}},lS=new pr,Rs=new O,Hf=new O,qr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lS.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Rs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Hf)),this.expandByPoint(Rs.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cS=0,Yn=new Ut,Wf=new _n,Ra=new O,Un=new pr,Ps=new pr,xi=new O,xl=new O,vl=new O,tn=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cS++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I_(e)?Ha:Ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new tt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Un.setFromBufferAttribute(a),this.morphTargetsRelative?(xl.addVectors(this.boundingBox.min,Un.min),vl.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(xl),this.boundingBox.expandByPoint(vl)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(xl.addVectors(Un.min,Ps.min),vl.addVectors(Un.max,Ps.max),Un.expandByPoint(xl),Un.expandByPoint(vl)):(Un.expandByPoint(Ps.min),Un.expandByPoint(Ps.max))}Un.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)xi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(xi));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xi.fromBufferAttribute(o,c),l&&(Ra.fromBufferAttribute(e,c),xi.add(Ra)),r=Math.max(r,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new O,l[U]=new O;let u=new O,d=new O,f=new O,h=new ve,p=new ve,y=new ve,m=new O,g=new O;function v(U,R,N){c[U]=c[R]=c[N]=1,u.fromBufferAttribute(i,U),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),h.fromBufferAttribute(a,U),p.fromBufferAttribute(a,R),y.fromBufferAttribute(a,N),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let G=1/(p.x*y.y-y.x*p.y);isFinite(G)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(G),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(G),o[U].add(m),o[R].add(m),o[N].add(m),l[U].add(g),l[R].add(g),l[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,R=b.length;U<R;++U){let N=b[U],G=N.start,T=N.count;for(let P=G,C=Math.min(e.count,G+T);P<C;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new O,E=new O,w=new O,x=new O;function S(U){w.fromBufferAttribute(r,U),x.copy(w);let R=o[U];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,R);let G=E.dot(l[U])<0?-1:1;s.setXYZW(U,_.x,_.y,_.z,G)}for(let U=0,R=i.count;U<R;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new O,a=new O,s=new O,o=new O,l=new O,c=new O,u=new O,d=new O;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new Jn(f,u,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],d=a[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new O,uS=new O,fS=new tt,Fn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=qf.subVectors(i,t).cross(uS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(qf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fS.getNormalMatrix(e),r=this.coplanarPoint(qf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dS=0,Xi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dS++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Ka,this.side=Mr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vl,this.stencilZFail=Vl,this.stencilZPass=Vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hi=new O,Xf=new O,yl=new O,_l=new O,Xr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xf.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(Xf);let a=e.distanceTo(t)*.5,s=-this.direction.dot(yl),o=_l.dot(this.direction),l=-_l.dot(yl),c=_l.lengthSq(),u=Math.abs(1-s*s),d,f,h,p;if(u>0)if(d=s*l-o,f=s*o-l,p=a*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+s*f+2*o)+f*(s*d+f+2*l)+c}else f=a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-s*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+c):(d=Math.max(0,-(s*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c);else f=s>0?-a:a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xf).addScaledVector(yl,f),h}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),r=Hi.dot(Hi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-s.x,f=e.y-s.y,h=e.z-s.z,p=t.x-s.x,y=t.y-s.y,m=t.z-s.z,g=i.x-s.x,v=i.y-s.y,b=i.z-s.z,_=Math.abs(l),E=Math.abs(c),w=Math.abs(u),x,S,U,R,N,G,T,P,C,k,F,W;if(_>=E&&_>=w?(U=l,G=d,C=p,W=g,l>=0?(x=c,S=u,R=f,N=h,T=y,P=m,k=v,F=b):(x=u,S=c,R=h,N=f,T=m,P=y,k=b,F=v)):E>=w?(U=c,G=f,C=y,W=v,c>=0?(x=u,S=l,R=h,N=d,T=m,P=p,k=b,F=g):(x=l,S=u,R=d,N=h,T=p,P=m,k=g,F=b)):(U=u,G=h,C=m,W=b,u>=0?(x=l,S=c,R=d,N=f,T=p,P=y,k=g,F=v):(x=c,S=l,R=f,N=d,T=y,P=p,k=v,F=g)),U===0)return null;let V=x/U,$=S/U,le=1/U,Te=R-V*G,ze=N-$*G,J=T-V*C,ce=P-$*C,Fe=k-V*W,Xe=F-$*W,Ee=Fe*ce-Xe*J,Ve=Te*Xe-ze*Fe,At=J*ze-ce*Te;if(r){if(Ee<0||Ve<0||At<0)return null}else if((Ee<0||Ve<0||At<0)&&(Ee>0||Ve>0||At>0))return null;let Ze=Ee+Ve+At;if(Ze===0)return null;let nt=le*(Ee*G+Ve*C+At*W);return(Ze>0?nt<0:nt>0)?null:this.at(nt/Ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hm=new Ut,zr=new Xr,Sl=new qr,Wm=new O,Ml=new O,bl=new O,wl=new O,qm=new O,Xm=new O,Ym=new O,Al=new ve,Tl=new ve,El=new ve,Yf=new It,Cl=new It,Zm=new O,Rl=new O,fn=class extends _n{constructor(e=new tn,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(s&&l){Cl.setScalar(0);for(let c=0,u=s.length;c<u;c++){let d=l[c];d!==0&&(Yf.fromBufferAttribute(s[c],t),o?Cl.addScaledVector(Yf,d):Cl.addScaledVector(Yf.sub(i),d))}i.add(Cl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sl.copy(i.boundingSphere),Sl.applyMatrix4(a),zr.copy(e.ray).recast(e.near),!(Sl.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Sl,Wm)===null||zr.origin.distanceToSquared(Wm)>(e.far-e.near)**2))&&(Hm.copy(a).invert(),zr.copy(e.ray).applyMatrix4(Hm),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=s[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,E=b;_<E;_+=3){let w=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);r=Pl(this,g,e,i,c,u,d,w,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let m=p,g=y;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);r=Pl(this,s,e,i,c,u,d,v,b,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=s[m.materialIndex],v=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,E=b;_<E;_+=3){let w=_,x=_+1,S=_+2;r=Pl(this,g,e,i,c,u,d,w,x,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=p,g=y;m<g;m+=3){let v=m,b=m+1,_=m+2;r=Pl(this,s,e,i,c,u,d,v,b,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};nc=class extends un{constructor(e=null,t=1,i=1,r,a,s,o,l,c=zt,u=zt,d,f){super(null,s,o,l,c,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vr=new qr,pS=new ve(.5,.5),Ll=new O,mr=class{constructor(e=new Fn,t=new Fn,i=new Fn,r=new Fn,a=new Fn,s=new Fn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],h=a[7],p=a[8],y=a[9],m=a[10],g=a[11],v=a[12],b=a[13],_=a[14],E=a[15];if(r[0].setComponents(c-s,h-u,g-p,E-v).normalize(),r[1].setComponents(c+s,h+u,g+p,E+v).normalize(),r[2].setComponents(c+o,h+d,g+y,E+b).normalize(),r[3].setComponents(c-o,h-d,g-y,E-b).normalize(),i)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,h-f,g-m,E-_).normalize();else if(r[4].setComponents(c-l,h-f,g-m,E-_).normalize(),t===Zn)r[5].setComponents(c+l,h+f,g+m,E+_).normalize();else if(t===Fa)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=pS.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ll.x=r.normal.x>0?e.max.x:e.min.x,Ll.y=r.normal.y>0?e.max.y:e.min.y,Ll.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jm=new Ut,ic=class n{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Jm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new mr),i[r].setFromProjectionMatrix(Jm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Ws=class extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rc=new O,ac=new O,$m=new Ut,Ls=new Xr,Il=new qr,Zf=new O,jm=new O,sc=class extends _n{constructor(e=new tn,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)rc.fromBufferAttribute(t,r-1),ac.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=rc.distanceTo(ac);e.setAttribute("lineDistance",new bt(i,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),Il.radius+=a,e.ray.intersectsSphere(Il)===!1)return;$m.copy(r).invert(),Ls.copy(e.ray).applyMatrix4($m);let o=a/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let y=h,m=p-1;y<m;y+=c){let g=u.getX(y),v=u.getX(y+1),b=Dl(this,e,Ls,l,g,v,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(h),g=Dl(this,e,Ls,l,y,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let y=h,m=p-1;y<m;y+=c){let g=Dl(this,e,Ls,l,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Dl(this,e,Ls,l,p-1,h,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};Km=new O,Qm=new O,oc=class extends sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Km.fromBufferAttribute(t,r),Qm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Km.distanceTo(Qm);e.setAttribute("lineDistance",new bt(i,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qs=class extends un{constructor(e=[],t=Ji,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yr=class extends un{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends un{constructor(e,t,i=oi,r,a,s,o=zt,l=zt,c,u=Si,d=1){if(u!==Si&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xs=class extends Zi{constructor(e,t=oi,i=Ji,r,a,s=zt,o=zt,l,c=Si){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ys=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class n extends tn{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function p(y,m,g,v,b,_,E,w,x,S,U){let R=_/x,N=E/S,G=_/2,T=E/2,P=w/2,C=x+1,k=S+1,F=0,W=0,V=new O;for(let $=0;$<k;$++){let le=$*N-T;for(let Te=0;Te<C;Te++){let ze=Te*R-G;V[y]=ze*v,V[m]=le*b,V[g]=P,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[g]=w>0?1:-1,u.push(V.x,V.y,V.z),d.push(Te/x),d.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let le=0;le<x;le++){let Te=f+le+C*$,ze=f+le+C*($+1),J=f+(le+1)+C*($+1),ce=f+(le+1)+C*$;l.push(Te,ze,ce),l.push(ze,J,ce),W+=6}o.addGroup(h,W,U),h+=W,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Zs=class n extends tn{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],d=[],f=[],h=[],p=0,y=[],m=i/2,g=0;v(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(h,2));function v(){let _=new O,E=new O,w=0,x=(t-e)/i;for(let S=0;S<=a;S++){let U=[],R=S/a,N=R*(t-e)+e;for(let G=0;G<=r;G++){let T=G/r,P=T*l+o,C=Math.sin(P),k=Math.cos(P);E.x=N*C,E.y=-R*i+m,E.z=N*k,d.push(E.x,E.y,E.z),_.set(C,x,k).normalize(),f.push(_.x,_.y,_.z),h.push(T,1-R),U.push(p++)}y.push(U)}for(let S=0;S<r;S++)for(let U=0;U<a;U++){let R=y[U][S],N=y[U+1][S],G=y[U+1][S+1],T=y[U][S+1];(e>0||U!==0)&&(u.push(R,N,T),w+=3),(t>0||U!==a-1)&&(u.push(N,G,T),w+=3)}c.addGroup(g,w,0),g+=w}function b(_){let E=p,w=new ve,x=new O,S=0,U=_===!0?e:t,R=_===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,m*R,0),f.push(0,R,0),h.push(.5,.5),p++;let N=p;for(let G=0;G<=r;G++){let P=G/r*l+o,C=Math.cos(P),k=Math.sin(P);x.x=U*k,x.y=m*R,x.z=U*C,d.push(x.x,x.y,x.z),f.push(0,R,0),w.x=C*.5+.5,w.y=k*.5*R+.5,h.push(w.x,w.y),p++}for(let G=0;G<r;G++){let T=E+G,P=N+G;_===!0?u.push(P,P+1,T):u.push(P+1,P,T),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lc=class n extends tn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(a.slice(),3)),this.setAttribute("uv",new bt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new O,_=new O,E=new O;for(let w=0;w<t.length;w+=3)h(t[w+0],b),h(t[w+1],_),h(t[w+2],E),l(b,_,E,v)}function l(v,b,_,E){let w=E+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let U=v.clone().lerp(_,S/w),R=b.clone().lerp(_,S/w),N=w-S;for(let G=0;G<=N;G++)G===0&&S===w?x[S][G]=U:x[S][G]=U.clone().lerp(R,G/N)}for(let S=0;S<w;S++)for(let U=0;U<2*(w-S)-1;U++){let R=Math.floor(U/2);U%2===0?(f(x[S][R+1]),f(x[S+1][R]),f(x[S][R])):(f(x[S][R+1]),f(x[S+1][R+1]),f(x[S+1][R]))}}function c(v){let b=new O;for(let _=0;_<a.length;_+=3)b.x=a[_+0],b.y=a[_+1],b.z=a[_+2],b.normalize().multiplyScalar(v),a[_+0]=b.x,a[_+1]=b.y,a[_+2]=b.z}function u(){let v=new O;for(let b=0;b<a.length;b+=3){v.x=a[b+0],v.y=a[b+1],v.z=a[b+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;s.push(_,1-E)}p(),d()}function d(){for(let v=0;v<s.length;v+=6){let b=s[v+0],_=s[v+2],E=s[v+4],w=Math.max(b,_,E),x=Math.min(b,_,E);w>.9&&x<.1&&(b<.2&&(s[v+0]+=1),_<.2&&(s[v+2]+=1),E<.2&&(s[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function h(v,b){let _=v*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let v=new O,b=new O,_=new O,E=new O,w=new ve,x=new ve,S=new ve;for(let U=0,R=0;U<a.length;U+=9,R+=6){v.set(a[U+0],a[U+1],a[U+2]),b.set(a[U+3],a[U+4],a[U+5]),_.set(a[U+6],a[U+7],a[U+8]),w.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),S.set(s[R+4],s[R+5]),E.copy(v).add(b).add(_).divideScalar(3);let N=m(E);y(w,R+0,v,N),y(x,R+2,b,N),y(S,R+4,_,N)}}function y(v,b,_,E){E<0&&v.x===1&&(s[b]=v.x-1),_.x===0&&_.z===0&&(s[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(a-1);let u=i[r],f=i[r+1]-u,h=(s-u)/f;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ve:new O);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],a=[],s=[],o=new O,l=new Ut;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new O)}a[0]=new O,s[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,p))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(lt(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wa=class extends On{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cc=class extends Wa{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};eg=new O,tg=new O,Jf=new Vd,$f=new Vd,jf=new Vd,uc=class extends On{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%a]:(tg.subVectors(r[0],r[1]).add(r[0]),c=tg);let d=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(eg.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=eg),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Jf.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,y,m),$f.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,y,m),jf.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Jf.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),$f.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),jf.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Jf.calc(l),$f.calc(l),jf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Js=class extends On{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Fs(e,r.x,a.x,s.x,o.x),Fs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends On{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(Fs(e,r.x,a.x,s.x,o.x),Fs(e,r.y,a.y,s.y,o.y),Fs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends On{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends On{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends On{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Us(e,r.x,a.x,s.x),Us(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends On{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Us(e,r.x,a.x,s.x),Us(e,r.y,a.y,s.y),Us(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(ng(o,l.x,c.x,u.x,d.x),ng(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},id=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:uc,CubicBezierCurve:Js,CubicBezierCurve3:fc,EllipseCurve:Wa,LineCurve:$s,LineCurve3:dc,QuadraticBezierCurve:js,QuadraticBezierCurve3:hc,SplineCurve:Ks}),pc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new id[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new id[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Qs=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new $s(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new js(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Js(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ks(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new Wa(e,t,i,r,a,s,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qa=class extends Qs{constructor(e){super(e),this.uuid=ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Qs().fromJSON(r))}return this}};sd=class{static triangulate(e,t,i=2){return MS(e,t,i)}},Hr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];rg(e),ag(i,e);let s=e.length;t.forEach(rg);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,ag(i,t[l]);let o=sd.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};io=class n extends tn{constructor(e=new qa([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new bt(r,3)),this.setAttribute("uv",new bt(a,2)),this.computeVertexNormals();function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:OS,b,_=!1,E,w,x,S;if(g){b=g.getSpacedPoints(u),_=!0,f=!1;let re=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,re),w=new O,x=new O,S=new O}f||(m=0,h=0,p=0,y=0);let U=o.extractPoints(c),R=U.shape,N=U.holes;!Hr.isClockWise(R)&&(R=R.reverse());for(let re=0,ue=N.length;re<ue;re++){let he=N[re];Hr.isClockWise(he)&&(N[re]=he.reverse())}function T(re){let he=10000000000000001e-36,De=re[0];for(let _e=1;_e<=re.length;_e++){let Je=_e%re.length,ke=re[Je],ot=ke.x-De.x,ut=ke.y-De.y,X=ot*ot+ut*ut,L=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(De.x),Math.abs(De.y)),ae=he*L*L;if(X<=ae){re.splice(Je,1),_e--;continue}De=ke}}T(R),N.forEach(T);let P=N.length,C=R;for(let re=0;re<P;re++){let ue=N[re];R=R.concat(ue)}function k(re,ue,he){return ue||Qe("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ue,he)}let F=R.length;function W(re,ue,he){let De,_e,Je,ke=re.x-ue.x,ot=re.y-ue.y,ut=he.x-re.x,X=he.y-re.y,L=ke*ke+ot*ot,ae=ke*X-ot*ut;if(Math.abs(ae)>Number.EPSILON){let ee=Math.sqrt(L),Re=Math.sqrt(ut*ut+X*X),ie=ue.x-ot/ee,be=ue.y+ke/ee,Se=he.x-X/Re,pe=he.y+ut/Re,I=((Se-ie)*X-(pe-be)*ut)/(ke*X-ot*ut);De=ie+ke*I-re.x,_e=be+ot*I-re.y;let M=De*De+_e*_e;if(M<=2)return new ve(De,_e);Je=Math.sqrt(M/2)}else{let ee=!1;ke>Number.EPSILON?ut>Number.EPSILON&&(ee=!0):ke<-Number.EPSILON?ut<-Number.EPSILON&&(ee=!0):Math.sign(ot)===Math.sign(X)&&(ee=!0),ee?(De=-ot,_e=ke,Je=Math.sqrt(L)):(De=ke,_e=ot,Je=Math.sqrt(L/2))}return new ve(De/Je,_e/Je)}let V=[];for(let re=0,ue=C.length,he=ue-1,De=re+1;re<ue;re++,he++,De++)he===ue&&(he=0),De===ue&&(De=0),V[re]=W(C[re],C[he],C[De]);let $=[],le,Te=V.concat();for(let re=0,ue=P;re<ue;re++){let he=N[re];le=[];for(let De=0,_e=he.length,Je=_e-1,ke=De+1;De<_e;De++,Je++,ke++)Je===_e&&(Je=0),ke===_e&&(ke=0),le[De]=W(he[De],he[Je],he[ke]);$.push(le),Te=Te.concat(le)}let ze;if(m===0)ze=Hr.triangulateShape(C,N);else{let re=[],ue=[];for(let he=0;he<m;he++){let De=he/m,_e=h*Math.cos(De*Math.PI/2),Je=p*Math.sin(De*Math.PI/2)+y;for(let ke=0,ot=C.length;ke<ot;ke++){let ut=k(C[ke],V[ke],Je);Ve(ut.x,ut.y,-_e),De===0&&re.push(ut)}for(let ke=0,ot=P;ke<ot;ke++){let ut=N[ke];le=$[ke];let X=[];for(let L=0,ae=ut.length;L<ae;L++){let ee=k(ut[L],le[L],Je);Ve(ee.x,ee.y,-_e),De===0&&X.push(ee)}De===0&&ue.push(X)}}ze=Hr.triangulateShape(re,ue)}let J=ze.length,ce=p+y;for(let re=0;re<F;re++){let ue=f?k(R[re],Te[re],ce):R[re];_?(x.copy(E.normals[0]).multiplyScalar(ue.x),w.copy(E.binormals[0]).multiplyScalar(ue.y),S.copy(b[0]).add(x).add(w),Ve(S.x,S.y,S.z)):Ve(ue.x,ue.y,0)}for(let re=1;re<=u;re++)for(let ue=0;ue<F;ue++){let he=f?k(R[ue],Te[ue],ce):R[ue];_?(x.copy(E.normals[re]).multiplyScalar(he.x),w.copy(E.binormals[re]).multiplyScalar(he.y),S.copy(b[re]).add(x).add(w),Ve(S.x,S.y,S.z)):Ve(he.x,he.y,d/u*re)}for(let re=m-1;re>=0;re--){let ue=re/m,he=h*Math.cos(ue*Math.PI/2),De=p*Math.sin(ue*Math.PI/2)+y;for(let _e=0,Je=C.length;_e<Je;_e++){let ke=k(C[_e],V[_e],De);Ve(ke.x,ke.y,d+he)}for(let _e=0,Je=N.length;_e<Je;_e++){let ke=N[_e];le=$[_e];for(let ot=0,ut=ke.length;ot<ut;ot++){let X=k(ke[ot],le[ot],De);_?Ve(X.x,X.y+b[u-1].y,b[u-1].x+he):Ve(X.x,X.y,d+he)}}}Fe(),Xe();function Fe(){let re=r.length/3;if(f){let ue=0,he=F*ue;for(let De=0;De<J;De++){let _e=ze[De];At(_e[2]+he,_e[1]+he,_e[0]+he)}ue=u+m*2,he=F*ue;for(let De=0;De<J;De++){let _e=ze[De];At(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let ue=0;ue<J;ue++){let he=ze[ue];At(he[2],he[1],he[0])}for(let ue=0;ue<J;ue++){let he=ze[ue];At(he[0]+F*u,he[1]+F*u,he[2]+F*u)}}i.addGroup(re,r.length/3-re,0)}function Xe(){let re=r.length/3,ue=0;Ee(C,ue),ue+=C.length;for(let he=0,De=N.length;he<De;he++){let _e=N[he];Ee(_e,ue),ue+=_e.length}i.addGroup(re,r.length/3-re,1)}function Ee(re,ue){let he=re.length;for(;--he>=0;){let De=he,_e=he-1;_e<0&&(_e=re.length-1);for(let Je=0,ke=u+m*2;Je<ke;Je++){let ot=F*Je,ut=F*(Je+1),X=ue+De+ot,L=ue+_e+ot,ae=ue+_e+ut,ee=ue+De+ut;Ze(X,L,ae,ee)}}}function Ve(re,ue,he){l.push(re),l.push(ue),l.push(he)}function At(re,ue,he){nt(re),nt(ue),nt(he);let De=r.length/3,_e=v.generateTopUV(i,r,De-3,De-2,De-1);Ke(_e[0]),Ke(_e[1]),Ke(_e[2])}function Ze(re,ue,he,De){nt(re),nt(ue),nt(De),nt(ue),nt(he),nt(De);let _e=r.length/3,Je=v.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);Ke(Je[0]),Ke(Je[1]),Ke(Je[3]),Ke(Je[1]),Ke(Je[2]),Ke(Je[3])}function nt(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function Ke(re){a.push(re.x),a.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return zS(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new id[r.type]().fromJSON(r)),new n(i,e.options)}},OS={generateTopUV:function(n,e,t,i,r){let a=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(a,s),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],h=e[r*3+1],p=e[r*3+2],y=e[a*3],m=e[a*3+1],g=e[a*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new ve(s,1-l),new ve(c,1-d),new ve(f,1-p),new ve(y,1-g)]:[new ve(o,1-l),new ve(u,1-d),new ve(h,1-p),new ve(m,1-g)]}};ro=class n extends lc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gr=class n extends tn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,h=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*f-s;for(let b=0;b<c;b++){let _=b*d-a;p.push(_,-v,0),y.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,_=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;h.push(b,_,w),h.push(_,E,w)}this.setIndex(h),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ao=class n extends tn{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],d=new O,f=new O,h=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let v=[],b=g/i,_=s+b*o,E=e*Math.cos(_),w=Math.sqrt(e*e-E*E),x=0;g===0&&s===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let U=S/t,R=r+U*a;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(U+x,1-b),v.push(c++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let b=u[g][v+1],_=u[g][v],E=u[g+1][v],w=u[g+1][v+1];(g!==0||s>0)&&h.push(b,_,w),(g!==i-1||l<Math.PI)&&h.push(_,E,w)}this.setIndex(h),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},so=class n extends tn{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=new O,h=new O,p=new O;for(let y=0;y<=i;y++){let m=s+y/i*o;for(let g=0;g<=r;g++){let v=g/r*a;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=r;m++){let g=(r+1)*y+m-1,v=(r+1)*(y-1)+m-1,b=(r+1)*(y-1)+m,_=(r+1)*y+m;l.push(g,v,_),l.push(v,b,_)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};r0={clone:na,merge:dn},GS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GS,this.fragmentShader=HS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=na(e.uniforms),this.uniformsGroups=VS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mc=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends Xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xc=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};xr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends xr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case td:a=e,o=2*t-i;break;case nd:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case td:s=e,l=2*i-t;break;case nd:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,b=(-1-h)*m+(1.5+h)*y+.5*p,_=h*m-h*y;for(let E=0;E!==o;++E)a[E]=g*s[u+E]+v*s[c+E]+b*s[l+E]+_*s[d+E];return a}},yc=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==o;++f)a[f]=s[c+f]*d+s[l+f]*u;return a}},_c=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sc=class extends xr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),y=1-p;for(let m=0;m!==o;++m)a[m]=s[c+m]*y+s[l+m]*p;return a}let f=o*2,h=e-1;for(let p=0;p!==o;++p){let y=s[c+p],m=s[l+p],g=h*f+p*2,v=d[g],b=d[g+1],_=e*f+p*2,E=u[_],w=u[_+1],x=qS(i,t,v,E,r);a[p]=a0(x,y,b,w,m)}return a}};zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Fl(e.settings)&&(i.settings={inTangents:Pa(e.settings.inTangents,Array),outTangents:Pa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case Kl:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break;case Qf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Kl;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return Qf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Fl(this.settings)&&(og(this.settings.inTangents,e),og(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Fl(this.settings)&&(lg(this.settings.inTangents,e),lg(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&N_(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[f+p]||y!==t[h+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let d=o*i,f=s*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Kl;vr=class extends zn{constructor(e,t,i){super(e,t,i)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=ks;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;Mc=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};Mc.prototype.ValueTypeName="color";bc=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};bc.prototype.ValueTypeName="number";wc=class extends xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)kn.slerpFlat(a,0,s,c-o,s,c,l);return a}},oo=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;yr=class extends zn{constructor(e,t,i){super(e,t,i)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=ks;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;Ac=class extends zn{constructor(e,t,i,r){super(e,t,i,r)}};Ac.prototype.ValueTypeName="vector";Gl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(cg(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!cg(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Tc=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s0=new Tc,Ya=class{constructor(e){this.manager=e!==void 0?e:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";La=new WeakMap,Ec=class extends Ya{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Gl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let d=La.get(s);d===void 0&&(d=[],La.set(s,d)),d.push({onLoad:t,onError:r})}return s}let o=ka("img");function l(){u(),t&&t(this);let d=La.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}La.delete(this),a.manager.itemEnd(e)}function c(d){u(),r&&r(d),Gl.remove(`image:${e}`);let f=La.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}La.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gl.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},lo=class extends Ya{constructor(e){super(e)}load(e,t,i,r){let a=new un,s=new Ec(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Za=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},co=class extends Za{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kf=new Ut,ug=new O,fg=new O,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ug.setFromMatrixPosition(e.matrixWorld),t.position.copy(ug),fg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kf,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kl=new O,Bl=new kn,vi=new O,fo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Bl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(kl,Bl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Bl,vi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hr=new O,dg=new ve,hg=new ve,cn=class extends fo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,dg,hg),t.subVectors(hg,dg)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},od=class extends uo{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},ho=class extends Za{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Jr=class extends fo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ld=class extends uo{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ld}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ia=-90,Da=1,Ja=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(Ia,Da,e,t);r.layers=this.layers,this.add(r);let a=new cn(Ia,Da,e,t);a.layers=this.layers,this.add(a);let s=new cn(Ia,Da,e,t);s.layers=this.layers,this.add(s);let o=new cn(Ia,Da,e,t);o.layers=this.layers,this.add(o);let l=new cn(Ia,Da,e,t);l.layers=this.layers,this.add(l);let c=new cn(Ia,Da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Cc=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hd="\\[\\]\\.:\\/",XS=new RegExp("["+Hd+"]","g"),Wd="[^"+Hd+"]",YS="[^"+Hd.replace("\\.","")+"]",ZS=/((?:WC+[\/:])*)/.source.replace("WC",Wd),JS=/(WCOD+)?/.source.replace("WCOD",YS),$S=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),jS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),KS=new RegExp("^"+ZS+JS+$S+jS+"$"),QS=["material","materials","bones","map"],Ol=["__proto__","constructor","prototype"],cd=class{constructor(e,t,i){let r=i||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(XS,"")}static parseTrackName(e){let t=KS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);QS.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ol.includes(i)||Ol.includes(t.objectIndex)||Ol.includes(r)||Ol.includes(a)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=cd;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];xC=new Float32Array(1),$a=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ud=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},mo=class extends oc{constructor(e=10,t=10,i=4473924,r=8947848){i=new ct(i),r=new ct(r);let a=t/2,s=e/t,o=e/2,l=[],c=[];for(let f=0,h=0,p=-o;f<=t;f++,p+=s){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let y=f===a?i:r;y.toArray(c,h),h+=3,y.toArray(c,h),h+=3,y.toArray(c,h),h+=3,y.toArray(c,h),h+=3}let u=new tn;u.setAttribute("position",new bt(l,3)),u.setAttribute("color",new bt(c,3));let d=new Ws({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},go=class extends si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function C0(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function l1(n){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let d=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,d);else{f.sort(r);let h=0;for(let p=1;p<f.length;p++){let y=f[h],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++h,f[h]=m)}f.length=h+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:a,remove:s,update:o}}function xu(n,e,t){return new Co(n,{minFilter:Qr,generateMipmaps:e,type:li,colorSpace:Bs,depthBuffer:t})}function ns(n,e,t){return new $n({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Sn,blending:jr,depthTest:!1,depthWrite:!1})}function o0(n){return ns(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function l0(n){return ns(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Wb(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Xb(n,e,t,i,r,a){let s=new ct(0),o=r===!0?0:1,l,c,u=null,d=0,f=null,h=new WeakMap,p=null;function y(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ji||x===br||x===xo||x===vo)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(E):w=e.get(w)}return w}function m(E){let w=E.background,x=h.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;p===null&&(p=new Jd(n)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let w=!1,x=y(E);x===null?b(s,o):x&&x.isColor&&(b(x,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new fn(new Mi(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:na(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(R0),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==Tt,(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fn(new gr(2,2),new $n({name:"BackgroundMaterial",uniforms:na(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Mr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,w){E.getRGB(pu,Gd(n)),t.buffers.color.setClear(pu.r,pu.g,pu.b,w,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(E,w=1){s.set(E),o=w,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(s,o)},render:g,addToRenderList:v,dispose:_}}function Yb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),a=r,s=!1;function o(N,G,T,P,C){let k=!1,F=d(N,P,T,G);a!==F&&(a=F,c(a.object)),k=h(N,P,T,C),k&&p(N,P,T,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,_(N,G,T,P),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,G,T,P){let C=P.wireframe===!0,k=i[G.id];k===void 0&&(k={},i[G.id]=k);let F=N.isInstancedMesh===!0?N.id:0,W=k[F];W===void 0&&(W={},k[F]=W);let V=W[T.id];V===void 0&&(V={},W[T.id]=V);let $=V[C];return $===void 0&&($=f(l()),V[C]=$),$}function f(N){let G=[],T=[],P=[];for(let C=0;C<t;C++)G[C]=0,T[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:T,attributeDivisors:P,object:N,attributes:{},index:null}}function h(N,G,T,P){let C=a.attributes,k=G.attributes,F=0,W=T.getAttributes();for(let V in W)if(W[V].location>=0){let le=C[V],Te=k[V];if(Te===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),le===void 0||le.attribute!==Te||Te&&le.data!==Te.data)return!0;F++}return a.attributesNum!==F||a.index!==P}function p(N,G,T,P){let C={},k=G.attributes,F=0,W=T.getAttributes();for(let V in W)if(W[V].location>=0){let le=k[V];le===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(le=N.instanceColor));let Te={};Te.attribute=le,le&&le.data&&(Te.data=le.data),C[V]=Te,F++}a.attributes=C,a.attributesNum=F,a.index=P}function y(){let N=a.newAttributes;for(let G=0,T=N.length;G<T;G++)N[G]=0}function m(N){g(N,0)}function g(N,G){let T=a.newAttributes,P=a.enabledAttributes,C=a.attributeDivisors;T[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),C[N]!==G&&(n.vertexAttribDivisor(N,G),C[N]=G)}function v(){let N=a.newAttributes,G=a.enabledAttributes;for(let T=0,P=G.length;T<P;T++)G[T]!==N[T]&&(n.disableVertexAttribArray(T),G[T]=0)}function b(N,G,T,P,C,k,F){F===!0?n.vertexAttribIPointer(N,G,T,C,k):n.vertexAttribPointer(N,G,T,P,C,k)}function _(N,G,T,P){y();let C=P.attributes,k=T.getAttributes(),F=G.defaultAttributeValues;for(let W in k){let V=k[W];if(V.location>=0){let $=C[W];if($===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),$!==void 0){let le=$.normalized,Te=$.itemSize,ze=e.get($);if(ze===void 0)continue;let J=ze.buffer,ce=ze.type,Fe=ze.bytesPerElement,Xe=ce===n.INT||ce===n.UNSIGNED_INT||$.gpuType===Pc;if($.isInterleavedBufferAttribute){let Ee=$.data,Ve=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,At=$.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ze=0;Ze<V.locationSize;Ze++)g(V.location+Ze,Ee.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ze=0;Ze<V.locationSize;Ze++)m(V.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ze=0;Ze<V.locationSize;Ze++)b(V.location+Ze,Te/V.locationSize,ce,le,Ve*Fe,(At+Te/V.locationSize*Ze)*Fe,Xe)}else{if($.isInstancedBufferAttribute){for(let Ee=0;Ee<V.locationSize;Ee++)g(V.location+Ee,$.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<V.locationSize;Ee++)m(V.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ee=0;Ee<V.locationSize;Ee++)b(V.location+Ee,Te/V.locationSize,ce,le,Te*Fe,Te/V.locationSize*Ee*Fe,Xe)}}else if(F!==void 0){let le=F[W];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(V.location,le);break;case 3:n.vertexAttrib3fv(V.location,le);break;case 4:n.vertexAttrib4fv(V.location,le);break;default:n.vertexAttrib1fv(V.location,le)}}}}v()}function E(){U();for(let N in i){let G=i[N];for(let T in G){let P=G[T];for(let C in P){let k=P[C];for(let F in k)u(k[F].object),delete k[F];delete P[C]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let T in G){let P=G[T];for(let C in P){let k=P[C];for(let F in k)u(k[F].object),delete k[F];delete P[C]}}delete i[N.id]}function x(N){for(let G in i){let T=i[G];for(let P in T){let C=T[P];if(C[N.id]===void 0)continue;let k=C[N.id];for(let F in k)u(k[F].object),delete k[F];delete C[N.id]}}}function S(N){for(let G in i){let T=i[G],P=N.isInstancedMesh===!0?N.id:0,C=T[P];if(C!==void 0){for(let k in C){let F=C[k];for(let W in F)u(F[W].object),delete F[W];delete C[k]}delete T[P],Object.keys(T).length===0&&delete i[G]}}}function U(){R(),s=!0,a!==r&&(a=r,c(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Zb(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Jb(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==ci&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==An&&x!==Tn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:E,samples:w}}function $b(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Fn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||a&&!m)a?u(null):c();else{let v=a?0:i,b=v*4,_=g.clippingState||null;l.value=_,_=u(p,f,b,h);for(let E=0;E!==b;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=h+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=h;b!==y;++b,_+=4)s.copy(d[b]).applyMatrix4(v,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function nw(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iw(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rw(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function aw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?s(f):a(f)}function a(f){if(f&&f.isTexture){let h=f.mapping;if(h===xo||h===vo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new Co(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===xo||h===vo,y=h===Ji||h===br;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new vu(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new vu(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===xo?f.mapping=Ji:h===vo&&(f.mapping=br),f}function l(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function sw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&_i("WebGLRenderer: "+i+" extension not supported."),r}}}function ow(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],s.unregister(p);let y=a.get(p);y&&(e.remove(y),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),s.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,b=m.count>=65535?Ha:Ga,_=new b(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let x=y.array;g=y.version;for(let S=0,U=0;S<v;S+=3){let R=x[S+0],N=x[S+1],G=x[S+2];E[U++]=R,E[U++]=N,E[U++]=N,E[U++]=G,E[U++]=G,E[U++]=R}}else{g=m.version;for(let x=0,S=0;x<v;x+=3){let U=x+0,R=x+1,N=x+2;E[S++]=U,E[S++]=R,E[S++]=R,E[S++]=N,E[S++]=N,E[S++]=U}}_.version=g;let w=a.get(p);w&&e.remove(w),a.set(p,_)}function f(p){let y=a.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return a.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function lw(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*s),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,a,d*s,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,h);let y=0;for(let m=0;m<h;m++)y+=f[m];t.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function cw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Qe("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function uw(n,e,t){let i=new WeakMap,r=new It;function a(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let U=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;h===!0&&(b=1),p===!0&&(b=2),y===!0&&(b=3);let _=o.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*E*4*d),x=new zs(w,_,E,d);x.type=Tn,x.needsUpdate=!0;let S=b*4;for(let R=0;R<d;R++){let N=m[R],G=g[R],T=v[R],P=_*E*4*R;for(let C=0;C<N.count;C++){let k=C*S;h===!0&&(r.fromBufferAttribute(N,C),w[P+k+0]=r.x,w[P+k+1]=r.y,w[P+k+2]=r.z,w[P+k+3]=0),p===!0&&(r.fromBufferAttribute(G,C),w[P+k+4]=r.x,w[P+k+5]=r.y,w[P+k+6]=r.z,w[P+k+7]=0),y===!0&&(r.fromBufferAttribute(T,C),w[P+k+8]=r.x,w[P+k+9]=r.y,w[P+k+10]=r.z,w[P+k+11]=T.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new ve(_,E)},i.set(o,f),o.addEventListener("dispose",U)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let p=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function fw(n,e,t,i,r){let a=new WeakMap;function s(c){let u=r.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}function hw(n,e,t,i,r,a){let s=new Bn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new tn;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fn(u,d),h=new Jr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,b=[],_=!1,E=performance.now();this.setSize=function(w,x){s.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<b.length;S++){let U=b[S];U.setSize&&U.setSize(w,x)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let x=s.width,S=s.height;b.length>0&&o===null&&(o=new Bn(x,S,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(x,S,{type:li,depthBuffer:!1,stencilBuffer:!1}));let U=r===!0&&b.some(R=>R.needsDepthTexture===!0);U!==(s.depthTexture!==null)&&(U===!0&&c===null&&(c=new Zi(x,S),a===!0&&(c.format=Ti,c.type=ea)),s.dispose(),s.depthTexture=U?c:null,s.resolveDepthBuffer=U,s.storeMultisampledDepthBuffer=U);for(let R=0;R<b.length;R++){let N=b[R];N.setSize&&N.setSize(x,S),U&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Ai&&b.length===0)return!1;if(v=x,x!==null){let S=x.width,U=x.height;(s.width!==S||s.height!==U)&&this.setSize(S,U)}return _===!1&&w.setRenderTarget(s),g=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let U=s,R=o;for(let N=0;N<b.length;N++){let G=b[N];G.enabled!==!1&&(G.render(w,R,U,S),G.needsSwap!==!1&&(U=R,R=R===o?l:o))}if(p!==w.outputColorSpace||y!==w.toneMapping){p=w.outputColorSpace,y=w.toneMapping,d.defines={},pt.getTransfer(p)===Tt&&(d.defines.SRGB_TRANSFER="");let N=dw[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(v),w.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function is(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=f0[r];if(a===void 0&&(a=new Float32Array(r),f0[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yu(n,e){let t=d0[e];t===void 0&&(t=new Int32Array(e),d0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function vw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;m0.set(i),n.uniformMatrix2fv(this.addr,!1,m0),Jt(t,i)}}function yw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;p0.set(i),n.uniformMatrix3fv(this.addr,!1,p0),Jt(t,i)}}function _w(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,i))return;h0.set(i),n.uniformMatrix4fv(this.addr,!1,h0),Jt(t,i)}}function Sw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function Aw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function _u(n){return n.version===0&&(n.compareFunction=Fd,n.needsUpdate=!0),n}function Rw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=_u(D0):a=I0,t.setTexture2D(e||a,r)}function Pw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||F0,r)}function Lw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_u(N0):a=k0,t.setTextureCube(e||a,r)}function Iw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||U0,r)}function Dw(n){switch(n){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return xw;case 35674:return vw;case 35675:return yw;case 35676:return _w;case 5124:case 35670:return Sw;case 35667:case 35671:return Mw;case 35668:case 35672:return bw;case 35669:case 35673:return ww;case 5125:return Aw;case 36294:return Tw;case 36295:return Ew;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Iw}}function Nw(n,e){n.uniform1fv(this.addr,e)}function Uw(n,e){let t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Fw(n,e){let t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function kw(n,e){let t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Bw(n,e){let t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ow(n,e){let t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zw(n,e){let t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vw(n,e){n.uniform1iv(this.addr,e)}function Gw(n,e){n.uniform2iv(this.addr,e)}function Hw(n,e){n.uniform3iv(this.addr,e)}function Ww(n,e){n.uniform4iv(this.addr,e)}function qw(n,e){n.uniform1uiv(this.addr,e)}function Xw(n,e){n.uniform2uiv(this.addr,e)}function Yw(n,e){n.uniform3uiv(this.addr,e)}function Zw(n,e){n.uniform4uiv(this.addr,e)}function Jw(n,e,t){let i=this.cache,r=e.length,a=yu(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=_u(D0):s=I0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function $w(n,e,t){let i=this.cache,r=e.length,a=yu(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||F0,a[s])}function jw(n,e,t){let i=this.cache,r=e.length,a=yu(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=_u(N0):s=k0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Kw(n,e,t){let i=this.cache,r=e.length,a=yu(t,r);Zt(i,a)||(n.uniform1iv(this.addr,a),Jt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||U0,a[s])}function Qw(n){switch(n){case 5126:return Nw;case 35664:return Uw;case 35665:return Fw;case 35666:return kw;case 35674:return Bw;case 35675:return Ow;case 35676:return zw;case 5124:case 35670:return Vw;case 35667:case 35671:return Gw;case 35668:case 35672:return Hw;case 35669:case 35673:return Ww;case 5125:return qw;case 36294:return Xw;case 36295:return Yw;case 36296:return Zw;case 35678:case 36198:case 36298:case 36306:case 35682:return Jw;case 35679:case 36299:case 36307:return $w;case 35680:case 36300:case 36308:case 36293:return jw;case 36289:case 36303:case 36311:case 36292:return Kw}}function g0(n,e){n.seq.push(e),n.map[e.id]=e}function eA(n,e,t){let i=n.name,r=i.length;for(Yd.lastIndex=0;;){let a=Yd.exec(i),s=Yd.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){g0(t,c===void 0?new $d(o,n,e):new jd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Kd(o),g0(t,d)),t=d}}}function x0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function iA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function rA(n){pt._getMatrix(v0,pt.workingColorSpace,n);let e=`mat3( ${v0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Os:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function y0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+iA(n.getShaderSource(e),o)}else return a}function aA(n,e){let t=rA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function oA(n,e){let t=sA[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lA(){pt.getLuminanceCoefficients(mu);let n=mu.x.toFixed(4),e=mu.y.toFixed(4),t=mu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function uA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Eo(n){return n!==""}function _0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function S0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qd(n){return n.replace(dA,hA)}function hA(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}function M0(n){return n.replace(pA,mA)}function mA(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function b0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xA(n){return gA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function yA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function SA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_A[n.combine]||"ENVMAP_BLENDING_NONE"}function MA(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=xA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yA(t),d=SA(t),f=cA(t),h=uA(a),p=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Eo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(y=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[b0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ai?oA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,aA("linearToOutputTexel",t.outputColorSpace),lA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),s=Qd(s),s=_0(s,t),s=S0(s,t),o=Qd(o),o=_0(o,t),o=S0(o,t),s=M0(s),o=M0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+s,b=g+m+o,_=x0(r,r.VERTEX_SHADER,v),E=x0(r,r.FRAGMENT_SHADER,b);r.attachShader(p,_),r.attachShader(p,E),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(p)||"",G=r.getShaderInfoLog(_)||"",T=r.getShaderInfoLog(E)||"",P=N.trim(),C=G.trim(),k=T.trim(),F=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,_,E);else{let V=y0(r,_,"vertex"),$=y0(r,E,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?je("WebGLProgram: Program Info Log:",P):(C===""||k==="")&&(W=!1);W&&(R.diagnostics={runnable:F,programLog:P,vertexShader:{log:C,prefix:y},fragmentShader:{log:k,prefix:m}})}r.deleteShader(_),r.deleteShader(E),x=new es(r,p),S=fA(r,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(p,tA)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}function wA(n){return n===wr||n===bo||n===wo}function AA(n,e,t,i,r,a){let s=new Vs,o=new eh,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,U,R,N,G){let T=R.fog,P=N.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||C,k),W=f[x.type],V=i.precision;x.precision!==null&&(V=i.getMaxPrecision(x.precision),V!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,le=$!==void 0?$.length:0,Te=0;P.morphAttributes.position!==void 0&&(Te=1),P.morphAttributes.normal!==void 0&&(Te=2),P.morphAttributes.color!==void 0&&(Te=3);let ze,J,ce,Fe;if(W){let me=Ci[W];ze=me.vertexShader,J=me.fragmentShader}else{ze=x.vertexShader,J=x.fragmentShader;let me=o.getVertexShaderStage(x),Be=o.getFragmentShaderStage(x);o.update(x,me,Be),ce=me.id,Fe=Be.id}let Xe=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,At=N.isBatchedMesh===!0,Ze=!!x.map,nt=!!x.matcap,Ke=!!F,re=Ke&&F.isPMREMTexture===!0,ue=!!x.aoMap,he=!!x.lightMap,De=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,Je=!!x.displacementMap,ke=!!x.emissiveMap,ot=!!x.metalnessMap,ut=!!x.roughnessMap,X=x.anisotropy>0,L=x.clearcoat>0,ae=x.diffuseRoughness>0,ee=x.dispersion>0,Re=x.retroreflectivity>0,ie=x.iridescence>0,be=x.sheen>0,Se=x.transmission>0,pe=X&&!!x.anisotropyMap,I=L&&!!x.clearcoatMap,M=L&&!!x.clearcoatNormalMap,q=L&&!!x.clearcoatRoughnessMap,oe=ae&&!!x.diffuseRoughnessMap,te=ie&&!!x.iridescenceMap,we=ie&&!!x.iridescenceThicknessMap,Ce=be&&!!x.sheenColorMap,B=be&&!!x.sheenRoughnessMap,H=!!x.specularMap,ne=!!x.specularColorMap,xe=!!x.specularIntensityMap,D=Se&&!!x.transmissionMap,j=Se&&!!x.thicknessMap,Q=!!x.gradientMap,fe=!!x.alphaMap,ye=x.alphaTest>0,Me=!!x.alphaHash,We=!!x.extensions,se=Ai;x.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(se=n.toneMapping);let qe=re?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ae={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:ze,fragmentShader:J,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:Fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:At,batchingColor:At&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:Xe===null?n.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ze,matcap:nt,envMap:Ke,envMapMode:Ke&&F.mapping,envMapPMREM:re,envMapMaxLod:re?qe.length-1:null,envMapSize:re?qe[0].width:null,aoMap:ue,lightMap:he,bumpMap:De,normalMap:_e,displacementMap:Je,emissiveMap:ke,normalMapObjectSpace:_e&&x.normalMapType===Og,normalMapTangentSpace:_e&&x.normalMapType===du,packedNormalMap:_e&&x.normalMapType===du&&wA(x.normalMap.format),metalnessMap:ot,roughnessMap:ut,anisotropy:X,anisotropyMap:pe,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:ae,diffuseRoughnessMap:oe,dispersion:ee,retroreflection:Re,iridescence:ie,iridescenceMap:te,iridescenceThicknessMap:we,sheen:be,sheenColorMap:Ce,sheenRoughnessMap:B,specularMap:H,specularColorMap:ne,specularIntensityMap:xe,transmission:Se,transmissionMap:D,thicknessMap:j,gradientMap:Q,opaque:x.transparent===!1&&x.blending===Ka&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ye,alphaHash:Me,combine:x.combine,mapUv:Ze&&h(x.map.channel),aoMapUv:ue&&h(x.aoMap.channel),lightMapUv:he&&h(x.lightMap.channel),bumpMapUv:De&&h(x.bumpMap.channel),normalMapUv:_e&&h(x.normalMap.channel),displacementMapUv:Je&&h(x.displacementMap.channel),emissiveMapUv:ke&&h(x.emissiveMap.channel),metalnessMapUv:ot&&h(x.metalnessMap.channel),roughnessMapUv:ut&&h(x.roughnessMap.channel),anisotropyMapUv:pe&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:B&&h(x.sheenRoughnessMap.channel),specularMapUv:H&&h(x.specularMap.channel),specularColorMapUv:ne&&h(x.specularColorMap.channel),specularIntensityMapUv:xe&&h(x.specularIntensityMap.channel),transmissionMapUv:D&&h(x.transmissionMap.channel),thicknessMapUv:j&&h(x.thicknessMap.channel),alphaMapUv:fe&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||X),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ze||fe),fog:!!T,useFog:x.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(me=>me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Ze&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wi,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)S.push(U),S.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function v(x){let S=f[x.type],U;if(S){let R=Ci[S];U=r0.clone(R.uniforms)}else U=x.uniforms;return U}function b(x,S){let U=u.get(S);return U!==void 0?++U.usedTimes:(U=new MA(n,S,x,r),c.push(U),u.set(S,U)),U}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:w}}function TA(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function EA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function w0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function A0(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,y,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:p,materialVariant:s(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=p,v.materialVariant=s(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function l(f,h,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(f,h,p,y,m,g);p.transmission>0?i.push(b):p.transparent===!0?r.push(b):t.push(b)}function c(f,h,p,y,m,g){let v=o(f,h,p,y,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||EA),i.length>1&&i.sort(h||w0),r.length>1&&r.sort(h||w0)}function d(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:d,sort:u}}function CA(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new A0,n.set(i,[s])):r>=a.length?(s=new A0,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function RA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ct};break;case"SpotLight":t={position:new O,direction:new O,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function PA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function IA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function DA(n){let e=new RA,t=PA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,a=new Ut,s=new Ut;function o(c){let u=0,d=0,f=0,h=0,p=0,y=0,m=0,g=0,v=0,b=0,_=0,E=0,w=0,x=0,S=0,U=0;c.sort(IA);for(let N=0,G=c.length;N<G;N++){let T=c[N],P=T.color,C=T.intensity,k=T.distance,F=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===wr?F=T.shadow.map.texture:F=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=P.r*C,d+=P.g*C,f+=P.b*C;else if(T.isSunLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=F;let le=V.getViewportCount();for(let Te=0;Te<le;Te++)i.sunShadowMatrix[y+Te]=V.getMatrix(Te),i.sunShadowCascade[y+Te]=V._cascadeData[Te];y+=le,p++}i.sun[h]=W,h++}else if(T.isDirectionalLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=T.shadow.matrix,E++}i.directional[m]=W,m++}else if(T.isSpotLight){let W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(P).multiplyScalar(C),W.distance=k,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,i.spot[v]=W;let V=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,V.updateMatrices(T),T.castShadow&&U++),i.spotLightMatrix[v]=V.matrix,T.castShadow){let $=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=F,x++}v++}else if(T.isRectAreaLight){let W=e.get(T);W.color.copy(P).multiplyScalar(C),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),i.rectArea[b]=W,b++}else if(T.isPointLight){let W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let V=T.shadow,$=t.get(T);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=T.shadow.matrix,w++}i.point[g]=W,g++}else if(T.isHemisphereLight){let W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(C),W.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[_]=W,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==h||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==b||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,R.sunLength=h,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=b,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=S,i.version=LA++)}function l(c,u){let d=0,f=0,h=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),s.identity(),a.copy(_.matrixWorld),a.premultiply(g),s.extractRotation(a),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),y++}else if(_.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function T0(n){let e=new DA(n),t=[],i=[],r=[];function a(d){u.camera=d,t.length=0,i.length=0,r.length=0}function s(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function NA(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new T0(n),e.set(r,[o])):a>=s.length?(o=new T0(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function OA(n,e,t){let i=new mr,r=new ve,a=new ve,s=new It,o=new gc,l=new xc,c={},u=t.maxTextureSize,d={[Mr]:Sn,[Sn]:Mr,[wi]:wi},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:UA,fragmentShader:FA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new fn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let g=this.type;this.render=function(w,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===gg&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let U=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(jr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let T=g!==this.type;T&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(C=>C.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,C=w.length;P<C;P++){let k=w[P],F=k.shadow;if(F===void 0){je("WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();r.multiply(W),a.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/W.x),r.x=a.x*W.x,F.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/W.y),r.y=a.y*W.y,F.mapSize.y=a.y));let V=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||T===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ja){if(k.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Bn(r.x,r.y,{format:wr,type:li,minFilter:yn,magFilter:yn,generateMipmaps:!1}),F.map.texture.name=k.name+".shadowMap",F.map.depthTexture=new Zi(r.x,r.y,Tn),F.map.depthTexture.name=k.name+".shadowMapDepth",F.map.depthTexture.format=Si,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt}else k.isPointLight?(F.map=new Co(r.x),F.map.depthTexture=new Xs(r.x,oi)):(F.map=new Bn(r.x,r.y),F.map.depthTexture=new Zi(r.x,r.y,oi)),F.map.depthTexture.name=k.name+".shadowMap",F.map.depthTexture.format=Si,this.type===$r?(F.map.depthTexture.compareFunction=V?Ud:Nd,F.map.depthTexture.minFilter=yn,F.map.depthTexture.magFilter=yn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();k.isPointLight!==!0&&F.updateMatrices(k,S);let le=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let Te=0;Te<$;Te++){let ze=F.getCamera(Te);if(k.isPointLight){let J=F.camera,ce=F.matrix,Fe=k.distance||J.far;Fe!==J.far&&(J.far=Fe,J.updateProjectionMatrix()),To.setFromMatrixPosition(k.matrixWorld),J.position.copy(To),Zd.copy(J.position),Zd.add(kA[Te]),J.up.copy(BA[Te]),J.lookAt(Zd),J.updateMatrixWorld(),ce.makeTranslation(-To.x,-To.y,-To.z),E0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(E0,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(F.map),n.clear());let J=F.getViewport(Te);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),G.viewport(s)}i=F.getFrustum(Te),_(x,S,ze,k,le,this.type)}F.isPointLightShadow!==!0&&this.type===ja&&v(F,S),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(U,R,N)};function v(w,x){let S=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bn(r.x,r.y,{format:wr,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,S,f,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,S,h,y,null)}function b(w,x,S,U){let R=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=R.uuid,T=x.uuid,P=c[G];P===void 0&&(P={},c[G]=P);let C=P[T];C===void 0&&(C=R.clone(),P[T]=C,x.addEventListener("dispose",E)),R=C}if(R.visible=x.visible,R.wireframe=x.wireframe,U===ja?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=S}return R}function _(w,x,S,U,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ja)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),C=w.material;if(Array.isArray(C)){let k=P.groups;for(let F=0,W=k.length;F<W;F++){let V=k[F],$=C[V.materialIndex];if($&&$.visible){let le=b(w,$,U,N);w.onBeforeShadow(n,w,x,S,P,le,V),n.renderBufferDirect(S,null,P,le,w,V),w.onAfterShadow(n,w,x,S,P,le,V)}}}else if(C.visible){let k=b(w,C,U,N);w.onBeforeShadow(n,w,x,S,P,k,null),n.renderBufferDirect(S,null,P,k,w,null),w.onAfterShadow(n,w,x,S,P,k,null)}}let T=w.children;for(let P=0,C=T.length;P<C;P++)_(T[P],x,S,U,R,N)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let U=c[S],R=w.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function zA(n,e){function t(){let D=!1,j=new It,Q=null,fe=new It(0,0,0,0);return{setMask:function(ye){Q!==ye&&!D&&(n.colorMask(ye,ye,ye,ye),Q=ye)},setLocked:function(ye){D=ye},setClear:function(ye,Me,We,se,qe){qe===!0&&(ye*=se,Me*=se,We*=se),j.set(ye,Me,We,se),fe.equals(j)===!1&&(n.clearColor(ye,Me,We,se),fe.copy(j))},reset:function(){D=!1,Q=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,Q=null,fe=null,ye=null;return{setReversed:function(Me){if(j!==Me){let We=e.get("EXT_clip_control");Me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),j=Me;let se=ye;ye=null,this.setClear(se)}},getReversed:function(){return j},setTest:function(Me){Me?Ee(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Me){Q!==Me&&!D&&(n.depthMask(Me),Q=Me)},setFunc:function(Me){if(j&&(Me=$g[Me]),fe!==Me){switch(Me){case Hl:n.depthFunc(n.NEVER);break;case Wl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case Ua:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Me}},setLocked:function(Me){D=Me},setClear:function(Me){ye!==Me&&(ye=Me,j&&(Me=1-Me),n.clearDepth(Me))},reset:function(){D=!1,Q=null,fe=null,ye=null,j=!1}}}function r(){let D=!1,j=null,Q=null,fe=null,ye=null,Me=null,We=null,se=null,qe=null;return{setTest:function(Ae){D||(Ae?Ee(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Ae){j!==Ae&&!D&&(n.stencilMask(Ae),j=Ae)},setFunc:function(Ae,me,Be){(Q!==Ae||fe!==me||ye!==Be)&&(n.stencilFunc(Ae,me,Be),Q=Ae,fe=me,ye=Be)},setOp:function(Ae,me,Be){(Me!==Ae||We!==me||se!==Be)&&(n.stencilOp(Ae,me,Be),Me=Ae,We=me,se=Be)},setLocked:function(Ae){D=Ae},setClear:function(Ae){qe!==Ae&&(n.clearStencil(Ae),qe=Ae)},reset:function(){D=!1,j=null,Q=null,fe=null,ye=null,Me=null,We=null,se=null,qe=null}}}let a=new t,s=new i,o=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,m=!1,g=null,v=null,b=null,_=null,E=null,w=null,x=null,S=new ct(0,0,0),U=0,R=!1,N=null,G=null,T=null,P=null,C=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=W>=2);let $=null,le={},Te=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),J=new It().fromArray(Te),ce=new It().fromArray(ze);function Fe(D,j,Q,fe){let ye=new Uint8Array(4),Me=n.createTexture();n.bindTexture(D,Me),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Q;We++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(j+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Me}let Xe={};Xe[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ee(n.DEPTH_TEST),s.setFunc(Ua),_e(!1),Je(fd),Ee(n.CULL_FACE),he(jr);function Ee(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ve(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function At(D,j){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===j&&f[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),f[n.DRAW_FRAMEBUFFER]=j,f[n.READ_FRAMEBUFFER]=j,!0):f[D]===j?!1:(n.bindFramebuffer(D,j),f[D]=j,!0)}function Ze(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function nt(D,j){let Q=p,fe=!1;if(D){Q=h.get(j),Q===void 0&&(Q=[],h.set(j,Q));let ye=D.textures;if(Q.length!==ye.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,We=ye.length;Me<We;Me++)Q[Me]=n.COLOR_ATTACHMENT0+Me;Q.length=ye.length,fe=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,fe=!0);fe&&n.drawBuffers(Q)}function Ke(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let re={[Kr]:n.FUNC_ADD,[vg]:n.FUNC_SUBTRACT,[yg]:n.FUNC_REVERSE_SUBTRACT};re[_g]=n.MIN,re[Sg]=n.MAX;let ue={[Mg]:n.ZERO,[bg]:n.ONE,[wg]:n.SRC_COLOR,[md]:n.SRC_ALPHA,[Pg]:n.SRC_ALPHA_SATURATE,[Cg]:n.DST_COLOR,[Tg]:n.DST_ALPHA,[Ag]:n.ONE_MINUS_SRC_COLOR,[gd]:n.ONE_MINUS_SRC_ALPHA,[Rg]:n.ONE_MINUS_DST_COLOR,[Eg]:n.ONE_MINUS_DST_ALPHA,[Lg]:n.CONSTANT_COLOR,[Ig]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Ng]:n.ONE_MINUS_CONSTANT_ALPHA};function he(D,j,Q,fe,ye,Me,We,se,qe,Ae){if(D===jr){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(Ee(n.BLEND),m=!0),D!==xg){if(D!==g||Ae!==R){if((v!==Kr||E!==Kr)&&(n.blendEquation(n.FUNC_ADD),v=Kr,E=Kr),Ae)switch(D){case Ka:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dd:n.blendFunc(n.ONE,n.ONE);break;case hd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",D);break}else switch(D){case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hd:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",D);break}b=null,_=null,w=null,x=null,S.set(0,0,0),U=0,g=D,R=Ae}return}ye=ye||j,Me=Me||Q,We=We||fe,(j!==v||ye!==E)&&(n.blendEquationSeparate(re[j],re[ye]),v=j,E=ye),(Q!==b||fe!==_||Me!==w||We!==x)&&(n.blendFuncSeparate(ue[Q],ue[fe],ue[Me],ue[We]),b=Q,_=fe,w=Me,x=We),(se.equals(S)===!1||qe!==U)&&(n.blendColor(se.r,se.g,se.b,qe),S.copy(se),U=qe),g=D,R=!1}function De(D,j){D.side===wi?Ve(n.CULL_FACE):Ee(n.CULL_FACE);let Q=D.side===Sn;j&&(Q=!Q),_e(Q),D.blending===Ka&&D.transparent===!1?he(jr):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let fe=D.stencilWrite;o.setTest(fe),fe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(D){N!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),N=D)}function Je(D){D!==pg?(Ee(n.CULL_FACE),D!==G&&(D===fd?n.cullFace(n.BACK):D===mg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),G=D}function ke(D){D!==T&&(F&&n.lineWidth(D),T=D)}function ot(D,j,Q){D?(Ee(n.POLYGON_OFFSET_FILL),(P!==j||C!==Q)&&(P=j,C=Q,s.getReversed()&&(j=-j,Q=-Q),n.polygonOffset(j,Q))):Ve(n.POLYGON_OFFSET_FILL)}function ut(D){D?Ee(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function X(D){D===void 0&&(D=n.TEXTURE0+k-1),$!==D&&(n.activeTexture(D),$=D)}function L(D,j,Q){Q===void 0&&($===null?Q=n.TEXTURE0+k-1:Q=$);let fe=le[Q];fe===void 0&&(fe={type:void 0,texture:void 0},le[Q]=fe),(fe.type!==D||fe.texture!==j)&&($!==Q&&(n.activeTexture(Q),$=Q),n.bindTexture(D,j||Xe[D]),fe.type=D,fe.texture=j)}function ae(){let D=le[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{n.compressedTexImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Re(){try{n.compressedTexImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function ie(){try{n.texSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function be(){try{n.texSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function I(){try{n.texStorage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function M(){try{n.texStorage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function q(){try{n.texImage2D(...arguments)}catch(D){Qe("WebGLState:",D)}}function oe(){try{n.texImage3D(...arguments)}catch(D){Qe("WebGLState:",D)}}function te(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function we(D,j){d[D]!==j&&(n.pixelStorei(D,j),d[D]=j)}function Ce(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function B(D){ce.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ce.copy(D))}function H(D,j){let Q=c.get(j);Q===void 0&&(Q=new WeakMap,c.set(j,Q));let fe=Q.get(D);fe===void 0&&(fe=n.getUniformBlockIndex(j,D.name),n.uniformBlockBinding(j,fe,fe),Q.set(D,fe))}function ne(D,j,Q){let ye=c.get(j).get(D);l[ye]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,Q),l[ye]=Q)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,le={},f={},l={},h=new WeakMap,p=[],y=null,m=!1,g=null,v=null,b=null,_=null,E=null,w=null,x=null,S=new ct(0,0,0),U=0,R=!1,N=null,G=null,T=null,P=null,C=null,J.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Ee,disable:Ve,bindFramebuffer:At,getBoundFramebuffer:Ze,drawBuffers:nt,useProgram:Ke,setBlending:he,setMaterial:De,setFlipSided:_e,setCullFace:Je,setLineWidth:ke,setPolygonOffset:ot,setScissorTest:ut,activeTexture:X,bindTexture:L,unbindTexture:ae,compressedTexImage2D:ee,compressedTexImage3D:Re,texImage2D:q,texImage3D:oe,pixelStorei:we,getParameter:te,updateUBOMapping:H,uniformBlockBinding:ne,texStorage2D:I,texStorage3D:M,texSubImage2D:ie,texSubImage3D:be,compressedTexSubImage2D:Se,compressedTexSubImage3D:pe,scissor:Ce,viewport:B,reset:xe}}function VA(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,M){return m?new OffscreenCanvas(I,M):ka("canvas")}function v(I,M,q){let oe=1,te=pe(I);if((te.width>q||te.height>q)&&(oe=q/Math.max(te.width,te.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(oe*te.width),Ce=Math.floor(oe*te.height);f===void 0&&(f=g(we,Ce));let B=M?g(we,Ce):f;return B.width=we,B.height=Ce,B.getContext("2d").drawImage(I,0,0,we,Ce),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+we+"x"+Ce+")."),B}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function b(I){return I.type===Tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function _(I){n.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(I,M,q,oe,te,we=!1){if(I!==null){if(n[I]!==void 0)return n[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ce;oe&&(Ce=e.get("EXT_texture_norm16"),Ce||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let B=M;if(M===n.RED&&(q===n.FLOAT&&(B=n.R32F),q===n.HALF_FLOAT&&(B=n.R16F),q===n.UNSIGNED_BYTE&&(B=n.R8),q===n.UNSIGNED_SHORT&&Ce&&(B=Ce.R16_EXT),q===n.SHORT&&Ce&&(B=Ce.R16_SNORM_EXT)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(B=n.R8UI),q===n.UNSIGNED_SHORT&&(B=n.R16UI),q===n.UNSIGNED_INT&&(B=n.R32UI),q===n.BYTE&&(B=n.R8I),q===n.SHORT&&(B=n.R16I),q===n.INT&&(B=n.R32I)),M===n.RG&&(q===n.FLOAT&&(B=n.RG32F),q===n.HALF_FLOAT&&(B=n.RG16F),q===n.UNSIGNED_BYTE&&(B=n.RG8),q===n.UNSIGNED_SHORT&&Ce&&(B=Ce.RG16_EXT),q===n.SHORT&&Ce&&(B=Ce.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(B=n.RG8UI),q===n.UNSIGNED_SHORT&&(B=n.RG16UI),q===n.UNSIGNED_INT&&(B=n.RG32UI),q===n.BYTE&&(B=n.RG8I),q===n.SHORT&&(B=n.RG16I),q===n.INT&&(B=n.RG32I)),M===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(B=n.RGB8UI),q===n.UNSIGNED_SHORT&&(B=n.RGB16UI),q===n.UNSIGNED_INT&&(B=n.RGB32UI),q===n.BYTE&&(B=n.RGB8I),q===n.SHORT&&(B=n.RGB16I),q===n.INT&&(B=n.RGB32I)),M===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(B=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(B=n.RGBA16UI),q===n.UNSIGNED_INT&&(B=n.RGBA32UI),q===n.BYTE&&(B=n.RGBA8I),q===n.SHORT&&(B=n.RGBA16I),q===n.INT&&(B=n.RGBA32I)),M===n.RGB&&(q===n.UNSIGNED_SHORT&&Ce&&(B=Ce.RGB16_EXT),q===n.SHORT&&Ce&&(B=Ce.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(B=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(B=n.R11F_G11F_B10F)),M===n.RGBA){let H=we?Os:pt.getTransfer(te);q===n.FLOAT&&(B=n.RGBA32F),q===n.HALF_FLOAT&&(B=n.RGBA16F),q===n.UNSIGNED_BYTE&&(B=H===Tt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ce&&(B=Ce.RGBA16_EXT),q===n.SHORT&&Ce&&(B=Ce.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(B=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(B=n.RGB5_A1)}return(B===n.R16F||B===n.R32F||B===n.RG16F||B===n.RG32F||B===n.RGBA16F||B===n.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function x(I,M){let q;return I?M===null||M===oi||M===ea?q=n.DEPTH24_STENCIL8:M===Tn?q=n.DEPTH32F_STENCIL8:M===Qa&&(q=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===oi||M===ea?q=n.DEPTH_COMPONENT24:M===Tn?q=n.DEPTH_COMPONENT32F:M===Qa&&(q=n.DEPTH_COMPONENT16),q}function S(I,M){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==zt&&I.minFilter!==yn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function U(I){let M=new WeakRef(I);i.get(I).__ref=M,p.add(M),y.register(I,M,M)}function R(I){let M=i.get(I).__ref;M!==void 0&&(p.delete(M),y.unregister(M))}function N(I){T(I.target)}function G(I){P(I.target)}function T(I){I.removeEventListener("dispose",N),R(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function P(I){I.removeEventListener("dispose",G),R(I),W(I)}function C(){for(let I of p){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?P(M):T(M))}p.clear(),d.clear()}function k(I){let M=i.get(I);if(M.__webglInit===void 0)return;let q=I.source,oe=h.get(q);if(oe){let te=oe[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&F(I),Object.keys(oe).length===0&&h.delete(q)}i.remove(I)}function F(I){let M=i.get(I);n.deleteTexture(M.__webglTexture);let q=I.source,oe=h.get(q);delete oe[M.__cacheKey],s.memory.textures--}function W(I){let M=i.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&T(q),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(M.__webglFramebuffer[te]))for(let we=0;we<M.__webglFramebuffer[te].length;we++)n.deleteFramebuffer(M.__webglFramebuffer[te][we]);else n.deleteFramebuffer(M.__webglFramebuffer[te]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[te])}else{if(Array.isArray(M.__webglFramebuffer))for(let te=0;te<M.__webglFramebuffer.length;te++)n.deleteFramebuffer(M.__webglFramebuffer[te]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let te=0;te<M.__webglColorRenderbuffer.length;te++)M.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[te]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let oe=I.textures;for(let te=0,we=oe.length;te<we;te++){let Ce=i.get(oe[te]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),s.memory.textures--),i.remove(oe[te])}i.remove(I)}let V=0;function $(){V=0}function le(){return V}function Te(I){V=I}function ze(){let I=V;return I>=r.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,I}function J(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function ce(I,M){let q=i.get(I);if(I.isVideoTexture&&be(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let oe=I.image;if(oe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,I,M);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function Fe(I,M){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){he(q,I,M);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function Xe(I,M){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){he(q,I,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function Ee(I,M){let q=i.get(I);if(I.version>0&&q.__version!==I.version){De(q,I,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let Ve={[$l]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},At={[zt]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[Td]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[kg]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},Ze={[Vg]:n.NEVER,[Fd]:n.ALWAYS,[Gg]:n.LESS,[Nd]:n.LEQUAL,[Hg]:n.EQUAL,[Ud]:n.GEQUAL,[Wg]:n.GREATER,[qg]:n.NOTEQUAL};function nt(I,M){let q=M.magFilter,oe=M.minFilter;if(M.type===Tn&&M.format!==Si&&M.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((q!==zt||oe!==zt&&oe!==Rc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=zt,oe=oe!==zt&&oe!==yn&&M.mipmaps.length>0?Rc:zt),n.texParameteri(I,n.TEXTURE_WRAP_S,Ve[M.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ve[M.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ve[M.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,At[q]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,At[oe]),M.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ze[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===zt||M.minFilter!==Td&&M.minFilter!==Qr||M.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ke(I,M){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",N),U(M));let oe=M.source,te=h.get(oe);te===void 0&&(te={},h.set(oe,te));let we=J(M);if(we!==I.__cacheKey){te[we]===void 0&&(te[we]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,q=!0),te[we].usedTimes++;let Ce=te[I.__cacheKey];Ce!==void 0&&(te[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&F(M)),I.__cacheKey=we,I.__webglTexture=te[we].texture}return q}function re(I,M,q){return Math.floor(Math.floor(I/q)/M)}function ue(I,M,q,oe){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,q,oe,M.data);else{we.sort((xe,D)=>xe.start-D.start);let Ce=0;for(let xe=1;xe<we.length;xe++){let D=we[Ce],j=we[xe],Q=D.start+D.count,fe=re(j.start,M.width,4),ye=re(D.start,M.width,4);j.start<=Q+1&&fe===ye&&re(j.start+j.count-1,M.width,4)===fe?D.count=Math.max(D.count,j.start+j.count-D.start):(++Ce,we[Ce]=j)}we.length=Ce+1;let B=t.getParameter(n.UNPACK_ROW_LENGTH),H=t.getParameter(n.UNPACK_SKIP_PIXELS),ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let xe=0,D=we.length;xe<D;xe++){let j=we[xe],Q=Math.floor(j.start/4),fe=Math.ceil(j.count/4),ye=Q%M.width,Me=Math.floor(Q/M.width),We=fe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,ye,Me,We,se,q,oe,M.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,B),t.pixelStorei(n.UNPACK_SKIP_PIXELS,H),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function he(I,M,q){let oe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=n.TEXTURE_3D);let te=Ke(I,M),we=M.source;t.bindTexture(oe,I.__webglTexture,n.TEXTURE0+q);let Ce=i.get(we);if(we.version!==Ce.__version||te===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=pt.getPrimaries(pt.workingColorSpace),qe=M.colorSpace===$i?null:pt.getPrimaries(M.colorSpace),Ae=M.colorSpace===$i||se===qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let H=v(M.image,!1,r.maxTextureSize);H=Se(M,H);let ne=a.convert(M.format,M.colorSpace),xe=a.convert(M.type),D=w(M.internalFormat,ne,xe,M.normalized,M.colorSpace,M.isVideoTexture);nt(oe,M);let j,Q=M.mipmaps,fe=M.isVideoTexture!==!0,ye=Ce.__version===void 0||te===!0,Me=we.dataReady,We=S(M,H);if(M.isDepthTexture)D=x(M.format===Ti,M.type),ye&&(fe?t.texStorage2D(n.TEXTURE_2D,1,D,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,D,H.width,H.height,0,ne,xe,null));else if(M.isDataTexture)if(Q.length>0){fe&&ye&&t.texStorage2D(n.TEXTURE_2D,We,D,Q[0].width,Q[0].height);for(let se=0,qe=Q.length;se<qe;se++)j=Q[se],fe?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,j.width,j.height,ne,xe,j.data):t.texImage2D(n.TEXTURE_2D,se,D,j.width,j.height,0,ne,xe,j.data);M.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(n.TEXTURE_2D,We,D,H.width,H.height),Me&&ue(M,H,ne,xe)):t.texImage2D(n.TEXTURE_2D,0,D,H.width,H.height,0,ne,xe,H.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,D,Q[0].width,Q[0].height,H.depth);for(let se=0,qe=Q.length;se<qe;se++)if(j=Q[se],M.format!==ci)if(ne!==null)if(fe){if(Me)if(M.layerUpdates.size>0){let Ae=qd(j.width,j.height,M.format,M.type);for(let me of M.layerUpdates){let Be=j.data.subarray(me*Ae/j.data.BYTES_PER_ELEMENT,(me+1)*Ae/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,me,j.width,j.height,1,ne,Be)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,H.depth,ne,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,D,j.width,j.height,H.depth,0,j.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,H.depth,ne,xe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,D,j.width,j.height,H.depth,0,ne,xe,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&ye&&t.texStorage2D(n.TEXTURE_2D,We,D,Q[0].width,Q[0].height);for(let se=0,qe=Q.length;se<qe;se++)j=Q[se],M.format!==ci?ne!==null?fe?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,j.width,j.height,ne,j.data):t.compressedTexImage2D(n.TEXTURE_2D,se,D,j.width,j.height,0,j.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,j.width,j.height,ne,xe,j.data):t.texImage2D(n.TEXTURE_2D,se,D,j.width,j.height,0,ne,xe,j.data)}else if(M.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,D,H.width,H.height,H.depth),Me)if(M.layerUpdates.size>0){let se=qd(H.width,H.height,M.format,M.type);for(let qe of M.layerUpdates){let Ae=H.data.subarray(qe*se/H.data.BYTES_PER_ELEMENT,(qe+1)*se/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,qe,H.width,H.height,1,ne,xe,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ne,xe,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,H.width,H.height,H.depth,0,ne,xe,H.data);else if(M.isData3DTexture)fe?(ye&&t.texStorage3D(n.TEXTURE_3D,We,D,H.width,H.height,H.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ne,xe,H.data)):t.texImage3D(n.TEXTURE_3D,0,D,H.width,H.height,H.depth,0,ne,xe,H.data);else if(M.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(n.TEXTURE_2D,We,D,H.width,H.height);else{let se=H.width,qe=H.height;for(let Ae=0;Ae<We;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,D,se,qe,0,ne,xe,null),se>>=1,qe>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==se){se.appendChild(H),d.add(M),se.onpaint=Be=>{let at=Be.changedElements;for(let St of d)at.includes(St.image)&&(St.needsUpdate=!0)},se.requestPaint();return}let qe;try{qe=se.getElementImageDefaultSize(H)}catch(Be){if(Be.name!=="InvalidStateError")throw Be;se.requestPaint();return}let Ae=Math.ceil(qe.width),me=Math.ceil(qe.height);if(Ae===0||me===0)return;(ye||I.__width!==Ae||I.__height!==me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ae,me,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Ae,I.__height=me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,H,{width:Ae,height:me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Q.length>0){if(fe&&ye){let se=pe(Q[0]);t.texStorage2D(n.TEXTURE_2D,We,D,se.width,se.height)}for(let se=0,qe=Q.length;se<qe;se++)j=Q[se],fe?Me&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ne,xe,j):t.texImage2D(n.TEXTURE_2D,se,D,ne,xe,j);M.generateMipmaps=!1}else if(fe){if(ye){let se=pe(H);t.texStorage2D(n.TEXTURE_2D,We,D,se.width,se.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,xe,H)}else t.texImage2D(n.TEXTURE_2D,0,D,ne,xe,H);b(M)&&M.mipmapsAutoUpdate===!0&&_(oe),Ce.__version=we.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function De(I,M,q){if(M.image.length!==6)return;let oe=Ke(I,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);let we=i.get(te);if(te.version!==we.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);let Ce=pt.getPrimaries(pt.workingColorSpace),B=M.colorSpace===$i?null:pt.getPrimaries(M.colorSpace),H=M.colorSpace===$i||Ce===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ne=M.isCompressedTexture||M.image[0].isCompressedTexture,xe=M.image[0]&&M.image[0].isDataTexture,D=[];for(let me=0;me<6;me++)!ne&&!xe?D[me]=v(M.image[me],!0,r.maxCubemapSize):D[me]=xe?M.image[me].image:M.image[me],D[me]=Se(M,D[me]);let j=D[0],Q=a.convert(M.format,M.colorSpace),fe=a.convert(M.type),ye=w(M.internalFormat,Q,fe,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,We=we.__version===void 0||oe===!0,se=te.dataReady,qe=S(M,j);nt(n.TEXTURE_CUBE_MAP,M);let Ae;if(M.isDepthTexture){if(ye=x(M.format===Ti,M.type),We)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,j.width,j.height);else for(let me=0;me<6;me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ye,j.width,j.height,0,Q,fe,null)}else if(ne){Me&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ye,j.width,j.height);for(let me=0;me<6;me++){Ae=D[me].mipmaps;for(let Be=0;Be<Ae.length;Be++){let at=Ae[Be];M.format!==ci?Q!==null?Me?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,at.width,at.height,Q,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,ye,at.width,at.height,0,at.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,0,0,at.width,at.height,Q,fe,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be,ye,at.width,at.height,0,Q,fe,at.data)}}}else{if(Ae=M.mipmaps,Me&&We){Ae.length>0&&qe++;let me=pe(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,ye,me.width,me.height)}for(let me=0;me<6;me++)if(xe){Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,D[me].width,D[me].height,Q,fe,D[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ye,D[me].width,D[me].height,0,Q,fe,D[me].data);for(let Be=0;Be<Ae.length;Be++){let St=Ae[Be].image[me].image;Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,St.width,St.height,Q,fe,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,ye,St.width,St.height,0,Q,fe,St.data)}}else{Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Q,fe,D[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ye,Q,fe,D[me]);for(let Be=0;Be<Ae.length;Be++){let at=Ae[Be];Me?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,0,0,Q,fe,at.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Be+1,ye,Q,fe,at.image[me])}}}b(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),we.__version=te.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function _e(I,M,q,oe,te,we){let Ce=a.convert(q.format,q.colorSpace),B=a.convert(q.type),H=w(q.internalFormat,Ce,B,q.normalized,q.colorSpace),ne=i.get(M),xe=i.get(q);if(xe.__renderTarget=M,!ne.__hasExternalTextures){let D=Math.max(1,M.width>>we),j=Math.max(1,M.height>>we);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,we,H,D,j,M.depth,0,Ce,B,null):t.texImage2D(te,we,H,D,j,0,Ce,B,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ie(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,te,xe.__webglTexture,0,Re(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,te,xe.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(I,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),M.depthBuffer){let oe=M.depthTexture,te=oe&&oe.isDepthTexture?oe.type:null,we=x(M.stencilBuffer,te),Ce=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(M),we,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(M),we,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,we,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,I)}else{let oe=M.textures;for(let te=0;te<oe.length;te++){let we=oe[te],Ce=a.convert(we.format,we.colorSpace),B=a.convert(we.type),H=w(we.internalFormat,Ce,B,we.normalized,we.colorSpace);ie(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Re(M),H,M.width,M.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Re(M),H,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,H,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(I,M,q){let oe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(M.depthTexture);te.__renderTarget=M;let we=oe?M.depthTexture.image[0]:M.depthTexture.image;(!te.__webglTexture||we.width!==M.width||we.height!==M.height)&&(we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0),oe?Ee(M.depthTexture,0):ce(M.depthTexture,0);let Ce=te.__webglTexture,B=Re(M),H=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ne=M.depthTexture.format===Ti?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Si)ie(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,H,Ce,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,ne,H,Ce,0);else if(M.depthTexture.format===Ti)ie(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,H,Ce,0,B):n.framebufferTexture2D(n.FRAMEBUFFER,ne,H,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(I){let M=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",te)};oe.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=oe}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)ke(M.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?ke(M.__webglFramebuffer[0],I,0):ke(M.__webglFramebuffer,I,0);else if(q){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=n.createRenderbuffer(),Je(M.__webglDepthbuffer[oe],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Je(M.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(I,M,q){let oe=i.get(I);M!==void 0&&_e(oe.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ot(I)}function X(I){let M=I.texture,q=i.get(I),oe=i.get(M);I.addEventListener("dispose",G),U(I);let te=I.textures,we=I.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=M.version,s.memory.textures++),we){q.__webglFramebuffer=[];for(let B=0;B<6;B++)if(M.mipmaps.length>0){q.__webglFramebuffer[B]=[];for(let H=0;H<M.mipmaps.length;H++)q.__webglFramebuffer[B][H]=n.createFramebuffer()}else q.__webglFramebuffer[B]=n.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let B=0;B<M.mipmaps.length;B++)q.__webglFramebuffer[B]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let B=0,H=te.length;B<H;B++){let ne=i.get(te[B]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),s.memory.textures++)}if(I.samples>0&&ie(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let B=0;B<te.length;B++){let H=te[B];q.__webglColorRenderbuffer[B]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[B]);let ne=a.convert(H.format,H.colorSpace),xe=a.convert(H.type),D=w(H.internalFormat,ne,xe,H.normalized,H.colorSpace,I.isXRRenderTarget===!0),j=Re(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,D,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,q.__webglColorRenderbuffer[B])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),nt(n.TEXTURE_CUBE_MAP,M);for(let B=0;B<6;B++)if(M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(q.__webglFramebuffer[B][H],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,H);else _e(q.__webglFramebuffer[B],I,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);b(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let B=0,H=te.length;B<H;B++){let ne=te[B],xe=i.get(ne),D=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,xe.__webglTexture),nt(D,ne),_e(q.__webglFramebuffer,I,ne,n.COLOR_ATTACHMENT0+B,D,0),b(ne)&&_(D)}t.unbindTexture()}else{let B=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(B,oe.__webglTexture),nt(B,M),M.mipmaps.length>0)for(let H=0;H<M.mipmaps.length;H++)_e(q.__webglFramebuffer[H],I,M,n.COLOR_ATTACHMENT0,B,H);else _e(q.__webglFramebuffer,I,M,n.COLOR_ATTACHMENT0,B,0);b(M)?_(B):M.mipmaps.length>0&&n.texParameteri(B,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ot(I)}function L(I){let M=I.textures;for(let q=0,oe=M.length;q<oe;q++){let te=M[q];if(b(te)&&te.mipmapsAutoUpdate===!0){let we=E(I),Ce=i.get(te).__webglTexture;t.bindTexture(we,Ce),_(we),t.unbindTexture()}}}let ae=[];function ee(I){if(I.samples>0){if(ie(I)===!1){let M=I.textures,q=I.width,oe=I.height,te=n.COLOR_BUFFER_BIT,we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(I),B=M.length>1;if(B)for(let ne=0;ne<M.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ne=0;ne<M.length;ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),B){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ne]);let xe=i.get(M[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,te,n.NEAREST),l===!0&&(ae.length=0,ae.push(n.COLOR_ATTACHMENT0+ne),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ae.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),B)for(let ne=0;ne<M.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[ne]);let xe=i.get(M[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Re(I){return Math.min(r.maxSamples,I.samples)}function ie(I){let M=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(I){let M=s.render.frame;u.get(I)!==M&&(u.set(I,M),I.update())}function Se(I,M){let q=I.colorSpace,oe=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Bs&&q!==$i&&(pt.getTransfer(q)===Tt?(oe!==ci||te!==An)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",q)),M}function pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ze,this.resetTextureUnits=$,this.getTextureUnits=le,this.setTextureUnits=Te,this.setTexture2D=ce,this.setTexture2DArray=Fe,this.setTexture3D=Xe,this.setTextureCube=Ee,this.rebindTextures=ut,this.setupRenderTarget=X,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ie,this.dispose=C}function GA(n,e){function t(i,r=$i){let a,s=pt.getTransfer(r);if(i===An)return n.UNSIGNED_BYTE;if(i===Lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ed)return n.BYTE;if(i===Cd)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===li)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Id)return n.RGB;if(i===ci)return n.RGBA;if(i===Si)return n.DEPTH_COMPONENT;if(i===Ti)return n.DEPTH_STENCIL;if(i===Dd)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===wr)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===Uc)return n.RGBA_INTEGER;if(i===yo||i===_o||i===So||i===Mo)if(s===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===kc||i===Bc||i===Oc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===bo||i===qc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===zc||i===Vc)return s===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return a.COMPRESSED_R11_EAC;if(i===Wc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===bo)return a.COMPRESSED_RG11_EAC;if(i===qc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xc||i===Yc||i===Zc||i===Jc||i===$c||i===jc||i===Kc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===ru||i===au)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eu)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tu)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nu)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===iu)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ru)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===au)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===su||i===ou||i===lu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===su)return s===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cu||i===uu||i===wo||i===fu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===cu)return a.COMPRESSED_RED_RGTC1_EXT;if(i===uu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function XA(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Gd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),d(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),y(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(qA.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(B0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function YA(n,e,t,i){let r={},a={};function s(v,b){let _=b.program;i.uniformBlockBinding(v,_,r[v.id])}function o(v,b){let _=r[v.id];_===void 0&&(p(v),_=l(v),r[v.id]=_,v.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(v,E);let w=e.render.frame;a[v.id]!==w&&(c(v),a[v.id]=w)}function l(v){let b=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){let b=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,x=_.length;w<x;w++){let S=_[w];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)u(S[U],w,U,E);else u(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,b,_,E){if(f(v,b,_,E)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let U=0;U<x.length;U++){let R=x[U],N=y(R,!0);d(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function d(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function f(v,b,_,E){let w=v.value,x=b+"_"+_;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],U=!1;for(let R=0;R<w.length;R++)h(w[R],S,R)===!0&&(U=!0);return U}return h(w,E,x)}function h(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let E=b[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let b=v.uniforms,_=0,E=16;for(let x=0,S=b.length;x<S;x++){let U=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,N=U.length;R<N;R++){let G=U[R],T=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(b[x])||Array.isArray(G.value),C=_;for(let F=0,W=T.length;F<W;F++){let V=T[F],$=y(V,P),le=_%E,Te=le%$.boundary,ze=le+Te;_+=Te,ze!==0&&E-ze<$.storage&&(_+=E-ze),F===0&&(C=_),_+=$.storage}let k=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new k((_-C)/Float32Array.BYTES_PER_ELEMENT),G.__offset=C}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function y(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(r[b.id]),delete r[b.id],delete a[b.id]}function g(){for(let v in r)n.deleteBuffer(r[v]);r={},a={}}return{bind:s,update:o,dispose:g}}function JA(){return Ei===null&&(Ei=new nc(ZA,16,16,wr,li),Ei.name="DFG_LUT",Ei.minFilter=yn,Ei.magFilter=yn,Ei.wrapS=yi,Ei.wrapT=yi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var c1,u1,f1,d1,h1,p1,m1,g1,x1,v1,y1,_1,S1,M1,b1,w1,A1,T1,E1,C1,R1,P1,L1,I1,D1,N1,U1,F1,k1,B1,O1,z1,V1,G1,H1,W1,q1,X1,Y1,Z1,J1,$1,j1,K1,Q1,eM,tM,nM,iM,rM,aM,sM,oM,lM,cM,uM,fM,dM,hM,pM,mM,gM,xM,vM,yM,_M,SM,MM,bM,wM,AM,TM,EM,CM,RM,PM,LM,IM,DM,NM,UM,FM,kM,BM,OM,zM,VM,GM,HM,WM,qM,XM,YM,ZM,JM,$M,jM,KM,QM,eb,tb,nb,ib,rb,ab,sb,ob,lb,cb,ub,fb,db,hb,pb,mb,gb,xb,vb,yb,_b,Sb,Mb,bb,wb,Ab,Tb,Eb,Cb,Rb,Pb,Lb,Ib,Db,Nb,Ub,Fb,kb,Bb,Ob,zb,Vb,ft,Co,gu,Gb,c0,Hb,Jd,Ne,Ci,pu,qb,R0,u0,jb,Kb,P0,L0,Qb,ew,tw,vu,dw,I0,D0,N0,U0,F0,k0,f0,d0,h0,p0,m0,$d,jd,Kd,Yd,es,tA,nA,v0,sA,mu,dA,pA,gA,vA,_A,bA,eh,th,LA,UA,FA,kA,BA,E0,To,Zd,HA,WA,nh,ih,qA,B0,ZA,Ei,ts,Ro=ge(()=>{Xd();Xd();c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,g1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,v1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,eM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,oM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uM=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,fM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_M=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,MM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,EM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,CM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,IM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,NM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,BM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,OM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,HM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,XM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,YM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ZM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,KM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ib=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Eb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ib=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Db=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ob=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:c1,alphahash_pars_fragment:u1,alphamap_fragment:f1,alphamap_pars_fragment:d1,alphatest_fragment:h1,alphatest_pars_fragment:p1,aomap_fragment:m1,aomap_pars_fragment:g1,batching_pars_vertex:x1,batching_vertex:v1,begin_vertex:y1,beginnormal_vertex:_1,bsdfs:S1,iridescence_fragment:M1,bumpmap_pars_fragment:b1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:E1,color_fragment:C1,color_pars_fragment:R1,color_pars_vertex:P1,color_vertex:L1,common:I1,defaultnormal_vertex:D1,displacementmap_pars_vertex:N1,displacementmap_vertex:U1,emissivemap_fragment:F1,emissivemap_pars_fragment:k1,colorspace_fragment:B1,colorspace_pars_fragment:O1,envmap_fragment:z1,envmap_common_pars_fragment:V1,envmap_pars_fragment:G1,envmap_pars_vertex:H1,envmap_physical_pars_fragment:eM,envmap_vertex:W1,fog_vertex:q1,fog_pars_vertex:X1,fog_fragment:Y1,fog_pars_fragment:Z1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:$1,lights_lambert_fragment:j1,lights_lambert_pars_fragment:K1,lights_pars_begin:Q1,lights_toon_fragment:tM,lights_toon_pars_fragment:nM,lights_phong_fragment:iM,lights_phong_pars_fragment:rM,lights_physical_fragment:aM,lights_physical_pars_fragment:sM,lights_fragment_begin:oM,lights_fragment_maps:lM,lights_fragment_end:cM,lightprobes_pars_fragment:uM,logdepthbuf_fragment:fM,logdepthbuf_pars_fragment:dM,logdepthbuf_pars_vertex:hM,logdepthbuf_vertex:pM,map_fragment:mM,map_pars_fragment:gM,map_particle_fragment:xM,map_particle_pars_fragment:vM,metalnessmap_fragment:yM,metalnessmap_pars_fragment:_M,morphinstance_vertex:SM,morphcolor_vertex:MM,morphnormal_vertex:bM,morphtarget_pars_vertex:wM,morphtarget_vertex:AM,normal_fragment_begin:TM,normal_fragment_maps:EM,normal_pars_fragment:CM,normal_pars_vertex:RM,normal_vertex:PM,normalmap_pars_fragment:LM,clearcoat_normal_fragment_begin:IM,clearcoat_normal_fragment_maps:DM,clearcoat_pars_fragment:NM,iridescence_pars_fragment:UM,opaque_fragment:FM,packing:kM,premultiplied_alpha_fragment:BM,project_vertex:OM,dithering_fragment:zM,dithering_pars_fragment:VM,roughnessmap_fragment:GM,roughnessmap_pars_fragment:HM,shadowmap_pars_fragment:WM,shadowmap_pars_vertex:qM,shadowmap_vertex:XM,shadowmask_pars_fragment:YM,skinbase_vertex:ZM,skinning_pars_vertex:JM,skinning_vertex:$M,skinnormal_vertex:jM,specularmap_fragment:KM,specularmap_pars_fragment:QM,tonemapping_fragment:eb,tonemapping_pars_fragment:tb,transmission_fragment:nb,transmission_pars_fragment:ib,uv_pars_fragment:rb,uv_pars_vertex:ab,uv_vertex:sb,worldpos_vertex:ob,background_vert:lb,background_frag:cb,backgroundCube_vert:ub,backgroundCube_frag:fb,cube_vert:db,cube_frag:hb,depth_vert:pb,depth_frag:mb,distance_vert:gb,distance_frag:xb,equirect_vert:vb,equirect_frag:yb,linedashed_vert:_b,linedashed_frag:Sb,meshbasic_vert:Mb,meshbasic_frag:bb,meshlambert_vert:wb,meshlambert_frag:Ab,meshmatcap_vert:Tb,meshmatcap_frag:Eb,meshnormal_vert:Cb,meshnormal_frag:Rb,meshphong_vert:Pb,meshphong_frag:Lb,meshphysical_vert:Ib,meshphysical_frag:Db,meshtoon_vert:Nb,meshtoon_frag:Ub,points_vert:Fb,points_frag:kb,shadow_vert:Bb,shadow_frag:Ob,sprite_vert:zb,sprite_frag:Vb},Co=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new qs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mi(5,5,5),a=new $n({name:"CubemapFromEquirect",uniforms:na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:jr});a.uniforms.tEquirect.value=t;let s=new fn(r,a),o=t.minFilter;return t.minFilter===Qr&&(t.minFilter=yn),new Ja(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},gu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ja(1,10,null),this._boxMesh=new fn(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ji||e.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Gb=256,c0=256,Hb=512,Jd=class{constructor(e){this._cubeMapGenerator=new gu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(Ao(6/a),16),Gb),o=Math.min(2*s,c0),l=2/o,c=2/s,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=xu(s,!1,!1),i.texture.minFilter=yn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Wb());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=s>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ji||e.mapping===br?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Ao(r),c0),Hb);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xu(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ne={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ci={basic:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:dn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:dn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:dn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:dn([Ne.points,Ne.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:dn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:dn([Ne.common,Ne.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:dn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:dn([Ne.sprite,Ne.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:dn([Ne.common,Ne.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:dn([Ne.lights,Ne.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ci.physical={uniforms:dn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};pu={r:0,b:0,g:0},qb=new Ut,R0=new tt;R0.set(-1,0,0,0,1,0,0,0,1);u0=256,jb=3,Kb=20,P0=256,L0=16,Qb=3,ew=new O,tw=new ct,vu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=ew}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(tw));let m=new Ja(i,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(u0,Ao(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===br?this._setSize(e.image.length===0?u0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xu(e,!1,!1),i=Math.log2(e)-jb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nw(),this._integrationMaterial=iw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/L0);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-Qb)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(P0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rw());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};dw={[vd]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[bd]:"AGX_TONE_MAPPING",[wd]:"NEUTRAL_TONE_MAPPING",[Md]:"CUSTOM_TONE_MAPPING"};I0=new un,D0=new Zi(1,1),N0=new Xs(1),U0=new zs,F0=new tc,k0=new qs,f0=[],d0=[],h0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);$d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Dw(t.type)}},jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qw(t.type)}},Kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Yd=/(\w+)(\])?(\[|\.)?/g;es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);eA(o,l,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};tA=37297,nA=0;v0=new tt;sA={[vd]:"Linear",[yd]:"Reinhard",[_d]:"Cineon",[Sd]:"ACESFilmic",[bd]:"AgX",[wd]:"Neutral",[Md]:"Custom"};mu=new O;dA=/^[ \t]*#include +<([\w\d./]+)>/gm;pA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;gA={[$r]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};vA={[br]:"ENVMAP_MODE_REFRACTION"};_A={[xd]:"ENVMAP_BLENDING_MULTIPLY",[Ug]:"ENVMAP_BLENDING_MIX",[Fg]:"ENVMAP_BLENDING_ADD"};bA=0,eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new th(e),t.set(e,i)),i}},th=class{constructor(e){this.id=bA++,this.code=e,this.usedTimes=0}};LA=0;UA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kA=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],BA=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],E0=new Ut,To=new O,Zd=new O;HA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ys(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $n({vertexShader:HA,fragmentShader:WA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fn(new gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends si{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",m=new nh,g={},v=t.getContextAttributes(),b=null,_=null,E=[],w=[],x=new ve,S=null,U=null,R=new cn;R.viewport=new It;let N=new cn;N.viewport=new It;let G=[R,N],T=new Cc,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=E[J];return ce===void 0&&(ce=new Va,E[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=E[J];return ce===void 0&&(ce=new Va,E[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=E[J];return ce===void 0&&(ce=new Va,E[J]=ce),ce.getHandSpace()};function k(J){let ce=w.indexOf(J.inputSource);if(ce===-1)return;let Fe=E[ce];Fe!==void 0&&(Fe.update(J.inputSource,J.frame,c||s),Fe.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let J=0;J<E.length;J++){let ce=w[J];ce!==null&&(w[J]=null,E[J].disconnect(ce))}P=null,C=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(b),h=null,f=null,d=null,r=null,_=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),U!==null){let J=U.camera;J.fov=U.fov,J.zoom=U.zoom,J.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Xe=null,Ee=null;v.depth&&(Ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=v.stencil?Ti:Si,Xe=v.stencil?ea:oi);let Ve={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Bn(f.textureWidth,f.textureHeight,{format:ci,type:An,depthTexture:new Zi(f.textureWidth,f.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,Fe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Bn(h.framebufferWidth,h.framebufferHeight,{format:ci,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(J){for(let ce=0;ce<J.removed.length;ce++){let Fe=J.removed[ce],Xe=w.indexOf(Fe);Xe>=0&&(w[Xe]=null,E[Xe].disconnect(Fe))}for(let ce=0;ce<J.added.length;ce++){let Fe=J.added[ce],Xe=w.indexOf(Fe);if(Xe===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=w.length){w.push(Fe),Xe=Ve;break}else if(w[Ve]===null){w[Ve]=Fe,Xe=Ve;break}if(Xe===-1)break}let Ee=E[Xe];Ee&&Ee.connect(Fe)}}function V(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ce=J.near,Fe=J.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Fe=m.depthFar)),T.near=N.near=R.near=ce,T.far=N.far=R.far=Fe,(P!==T.near||C!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,C=T.far),T.layers.mask=J.layers.mask|6,R.layers.mask=T.layers.mask&-5,N.layers.mask=T.layers.mask&-3;let Xe=J.parent,Ee=T.cameras;V(T,Xe);for(let Ve=0;Ve<Ee.length;Ve++)V(Ee[Ve],Xe);T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&J.isPerspectiveCamera&&(U={camera:J,fov:J.fov,zoom:J.zoom}),$(J,T,Xe)};function $(J,ce,Fe){Fe===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Fe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Oa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(J){return g[J]};let le=null;function Te(J,ce){if(u=ce.getViewerPose(c||s),p=ce,u!==null){let Fe=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Xe=!1;Fe.length!==T.cameras.length&&(T.cameras.length=0,Xe=!0);for(let Ze=0;Ze<Fe.length;Ze++){let nt=Fe[Ze],Ke=null;if(h!==null)Ke=h.getViewport(nt);else{let ue=d.getViewSubImage(f,nt);Ke=ue.viewport,Ze===0&&(e.setRenderTargetTextures(_,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(_))}let re=G[Ze];re===void 0&&(re=new cn,re.layers.enable(Ze),re.viewport=new It,G[Ze]=re),re.matrix.fromArray(nt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(nt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ze===0&&(T.matrix.copy(re.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Xe===!0&&T.cameras.push(re)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ze=d.getDepthInformation(Fe[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,r.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ze=0;Ze<Fe.length;Ze++){let nt=Fe[Ze].camera;if(nt){let Ke=g[nt];Ke||(Ke=new Ys,g[nt]=Ke);let re=d.getCameraImage(nt);Ke.sourceTexture=re}}}}for(let Fe=0;Fe<E.length;Fe++){let Xe=w[Fe],Ee=E[Fe];Xe!==null&&Ee!==void 0&&Ee.update(Xe,ce,c||s)}le&&le(J,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),p=null}let ze=new C0;ze.setAnimationLoop(Te),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},qA=new Ut,B0=new tt;B0.set(-1,0,0,0,1,0,0,0,1);ZA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;ts=class{constructor(e={}){let{canvas:t=Yg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=An}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let y=h,m=new Set([Uc,Nc,Dc]),g=new Set([An,oi,Qa,ea,Lc,Ic]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,T=null,P=null,C=null;this._outputColorSpace=vn;let k=0,F=0,W=null,V=-1,$=null,le=new It,Te=new It,ze=null,J=new ct(0),ce=0,Fe=t.width,Xe=t.height,Ee=1,Ve=null,At=null,Ze=new It(0,0,Fe,Xe),nt=new It(0,0,Fe,Xe),Ke=!1,re=new mr,ue=new ic,he=!1,De=!1,_e=new Ut,Je=new O,ke=new It,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function X(){return W===null?Ee:1}let L=i;function ae(A,z){return t.getContext(A,z)}let ee,Re,ie,be,Se,pe,I,M,q,oe,te,we,Ce,B,H,ne,xe,D,j,Q,fe,ye,Me;try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){let z="webgl2";if(L=ae(z,A),L===null)throw ae(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Qe("WebGLRenderer: "+A.message),A}function We(){ee=new sw(L),ee.init(),fe=new GA(L,ee),Re=new Jb(L,ee,e,fe),ie=new zA(L,ee),Re.reversedDepthBuffer&&f&&ie.buffers.depth.setReversed(!0),T=L.createFramebuffer(),P=L.createFramebuffer(),C=L.createFramebuffer(),be=new cw(L),Se=new TA,pe=new VA(L,ee,ie,Se,Re,fe,be),I=new aw(R),M=new l1(L),ye=new Yb(L,M),q=new ow(L,M,be,ye),oe=new fw(L,q,M,ye,be),D=new uw(L,Re,pe),H=new $b(Se),te=new AA(R,I,ee,Re,ye,H),we=new XA(R,Se),Ce=new CA,B=new NA(ee),xe=new Xb(R,I,ie,oe,p,l),ne=new OA(R,oe,Re),Me=new YA(L,be,Re,ie),j=new Zb(L,ee,be),Q=new lw(L,ee,be),be.programs=te.programs,R.capabilities=Re,R.extensions=ee,R.properties=Se,R.renderLists=Ce,R.shadowMap=ne,R.state=ie,R.info=be}y!==An&&(U=new hw(y,t.width,t.height,o,r,a));let se=new ih(R,L);this.xr=se,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(A){A===void 0||A===Ee||(Ee=A,this.setSize(Fe,Xe,!1))},this.getSize=function(A){return A.set(Fe,Xe)},this.setSize=function(A,z,K=!0){if(se.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=A,Xe=z,t.width=Math.floor(A*Ee),t.height=Math.floor(z*Ee),K===!0&&(t.style.width=A+"px",t.style.height=z+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Fe*Ee,Xe*Ee).floor()},this.setDrawingBufferSize=function(A,z,K){Fe=A,Xe=z,Ee=K,t.width=Math.floor(A*K),t.height=Math.floor(z*K),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(y===An){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(le)},this.getViewport=function(A){return A.copy(Ze)},this.setViewport=function(A,z,K,Y){A.isVector4?Ze.set(A.x,A.y,A.z,A.w):Ze.set(A,z,K,Y),ie.viewport(le.copy(Ze).multiplyScalar(X()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,z,K,Y){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,z,K,Y),ie.scissor(Te.copy(nt).multiplyScalar(X()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){ie.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){At=A},this.getClearColor=function(A){return A.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,K=!0){let Y=0;if(A){let Z=!1;if(W!==null){let Pe=W.texture.format;Z=m.has(Pe)}if(Z){let Pe=W.texture.type,Ge=g.has(Pe),Le=xe.getClearColor(),Ue=xe.getClearAlpha(),$e=Le.r,et=Le.g,ht=Le.b;Ge?(v[0]=$e,v[1]=et,v[2]=ht,v[3]=Ue,L.clearBufferuiv(L.COLOR,0,v)):(b[0]=$e,b[1]=et,b[2]=ht,b[3]=Ue,L.clearBufferiv(L.COLOR,0,b))}else Y|=L.COLOR_BUFFER_BIT}z&&(Y|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",me,!1),U!==null&&U.dispose(),xe.dispose(),Ce.dispose(),B.dispose(),pe.dispose(),Se.dispose(),I.dispose(),oe.dispose(),q.dispose(),ye.dispose(),Me.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",pi),se.removeEventListener("sessionend",mi),Bi.stop()};function qe(A){A.preventDefault(),Bd("WebGLRenderer: Context Lost."),N=!0}function Ae(){Bd("WebGLRenderer: Context Restored."),N=!1;let A=be.autoReset,z=ne.enabled,K=ne.autoUpdate,Y=ne.needsUpdate,Z=ne.type;We(),be.autoReset=A,ne.enabled=z,ne.autoUpdate=K,ne.needsUpdate=Y,ne.type=Z}function me(A){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Be(A){let z=A.target;z.removeEventListener("dispose",Be),at(z)}function at(A){St(A),Se.remove(A)}function St(A){let z=Se.get(A).programs;z!==void 0&&(z.forEach(function(K){te.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&te.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,K,Y,Z,Pe){z===null&&(z=ot);let Ge=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Le=l_(A,z,K,Y,Z);ie.setMaterial(Y,Ge);let Ue=K.index,$e=1;if(Y.wireframe===!0){if(Ue=q.getWireframeAttribute(K),Ue===void 0)return;$e=2}let et=K.drawRange,ht=K.attributes.position,Ye=et.start*$e,dt=(et.start+et.count)*$e;Pe!==null&&(Ye=Math.max(Ye,Pe.start*$e),dt=Math.min(dt,(Pe.start+Pe.count)*$e)),Ue!==null?(Ye=Math.max(Ye,0),dt=Math.min(dt,Ue.count)):ht!=null&&(Ye=Math.max(Ye,0),dt=Math.min(dt,ht.count));let Ht=dt-Ye;if(Ht<0||Ht===1/0)return;ye.setup(Z,Y,Le,K,Ue);let Nt,Lt=j;if(Ue!==null&&(Nt=M.get(Ue),Lt=Q,Lt.setIndex(Nt)),Z.isMesh)Y.wireframe===!0?(ie.setLineWidth(Y.wireframeLinewidth*X()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(Z.isLine){let an=Y.linewidth;an===void 0&&(an=1),ie.setLineWidth(an*X()),Z.isLineSegments?Lt.setMode(L.LINES):Z.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else Z.isPoints?Lt.setMode(L.POINTS):Z.isSprite&&Lt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let an=Z._multiDrawStarts,He=Z._multiDrawCounts,xn=Z._multiDrawCount,Mt=Ue?M.get(Ue).bytesPerElement:1,Ir=Se.get(Y).currentProgram.getUniforms();for(let sn=0;sn<xn;sn++)Ir.setValue(L,"_gl_DrawID",sn),Lt.render(an[sn]/Mt,He[sn])}else if(Z.isInstancedMesh)Lt.renderInstances(Ye,Ht,Z.count);else if(K.isInstancedBufferGeometry){let an=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,He=Math.min(K.instanceCount,an);Lt.renderInstances(Ye,Ht,He)}else Lt.render(Ye,Ht)};function wn(A,z,K,Y){G!==null&&A.isNodeMaterial&&G.setObject(Y,A),he===!0&&H.setState(A,K,!1),A.transparent===!0&&A.side===wi&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,bs(A,z,Y),A.side=Mr,A.needsUpdate=!0,bs(A,z,Y),A.side=wi):bs(A,z,Y)}this.compile=function(A,z,K=null){K===null&&(K=A),G!==null&&G.renderStart(A,z,K),w=B.get(K),w.init(z),S.push(w),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),A!==K&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),De=this.localClippingEnabled,he=H.init(this.clippingPlanes,De),he===!0&&H.setGlobalState(this.clippingPlanes,z),G!==null&&ne.render(w.state.shadowsArray,K,z);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Ge=0;Ge<Pe.length;Ge++){let Le=Pe[Ge];wn(Le,K,z,Z),Y.add(Le)}else wn(Pe,K,z,Z),Y.add(Pe)}),w=S.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(A,z,K=null){let Y=this.compile(A,z,K);return new Promise(Z=>{function Pe(){if(Y.forEach(function(Ge){let Ue=Se.get(Ge).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(Ge)}),Y.size===0){Z(A);return}setTimeout(Pe,10)}ee.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let In=null;function va(A){In&&In(A)}function pi(){Bi.stop()}function mi(){Bi.start()}let Bi=new C0;Bi.setAnimationLoop(va),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(A){In=A,se.setAnimationLoop(A),A===null?Bi.stop():Bi.start()},se.addEventListener("sessionstart",pi),se.addEventListener("sessionend",mi),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(A,z);let K=se.enabled===!0&&se.isPresenting===!0,Y=U!==null&&(W===null||K)&&U.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(z),z=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,z,W),w=B.get(A,S.length),w.init(z),w.state.textureUnits=pe.getTextureUnits(),S.push(w),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ue.setFromArrayCamera(z):re.setFromProjectionMatrix(_e,Zn,z.reversedDepth),De=this.localClippingEnabled,he=H.init(this.clippingPlanes,De),E=Ce.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&gf(Ge,z,-1/0,R.sortObjects)}gf(A,z,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ve,At),ut=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ut&&xe.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&H.beginShadows();let Z=w.state.shadowsArray;if(ne.render(Z,A,z),he===!0&&H.endShadows(),(Y&&U.hasRenderPass())===!1){let Ge=E.opaque,Le=E.transmissive;if(w.setupLights(),z.isArrayCamera){let Ue=z.cameras;if(Le.length>0)for(let $e=0,et=Ue.length;$e<et;$e++){let ht=Ue[$e];rm(Ge,Le,A,ht)}ut&&xe.render(A);for(let $e=0,et=Ue.length;$e<et;$e++){let ht=Ue[$e];im(E,A,ht,ht.viewport)}}else Le.length>0&&rm(Ge,Le,A,z),ut&&xe.render(A),im(E,A,z)}W!==null&&F===0&&(pe.updateMultisampleRenderTarget(W),pe.updateRenderTargetMipmap(W)),Y&&U.end(R),A.isScene===!0&&A.onAfterRender(R,A,z),ye.resetDefaultState(),V=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],pe.setTextureUnits(w.state.textureUnits),he===!0&&H.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,G!==null&&G.renderEnd()};function gf(A,z,K,Y){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Ge=z.isArrayCamera?ue:re;if(!A.frustumCulled||A.intersectsFrustum(Ge)){Y&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_e);let Le=oe.update(A),Ue=A.material;Ue.visible&&E.push(A,Le,Ue,K,ke.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Ge=z.isArrayCamera?ue:re;if(!A.frustumCulled||A.intersectsFrustum(Ge)){let Le=oe.update(A),Ue=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),ke.copy(Le.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(_e)),Array.isArray(Ue)){let $e=Le.groups;for(let et=0,ht=$e.length;et<ht;et++){let Ye=$e[et],dt=Ue[Ye.materialIndex];dt&&dt.visible&&E.push(A,Le,dt,K,ke.z,Ye,z)}}else Ue.visible&&E.push(A,Le,Ue,K,ke.z,null,z)}}}let Pe=A.children;for(let Ge=0,Le=Pe.length;Ge<Le;Ge++)gf(Pe[Ge],z,K,Y)}function im(A,z,K,Y){let{opaque:Z,transmissive:Pe,transparent:Ge}=A;w.setupLightsView(K),he===!0&&H.setGlobalState(R.clippingPlanes,K),Y&&ie.viewport(le.copy(Y)),Z.length>0&&il(Z,z,K),Pe.length>0&&il(Pe,z,K),Ge.length>0&&il(Ge,z,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function rm(A,z,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ye=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Bn(1,1,{generateMipmaps:!0,type:Ye?li:An,minFilter:Qr,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Pe=w.state.transmissionRenderTarget[Y.id],Ge=Y.viewport||le;Pe.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let Le=R.getRenderTarget(),Ue=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(J),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),ut&&xe.render(K);let et=R.toneMapping;R.toneMapping=Ai;let ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),he===!0&&H.setGlobalState(R.clippingPlanes,Y),il(A,K,Y),pe.updateMultisampleRenderTarget(Pe),pe.updateRenderTargetMipmap(Pe),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let dt=0,Ht=z.length;dt<Ht;dt++){let Nt=z[dt],{object:Lt,geometry:an,material:He,group:xn}=Nt;if(He.side===wi&&Lt.layers.test(Y.layers)){let Mt=He.side;He.side=Sn,He.needsUpdate=!0,am(Lt,K,Y,an,He,xn),He.side=Mt,He.needsUpdate=!0,Ye=!0}}Ye===!0&&(pe.updateMultisampleRenderTarget(Pe),pe.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Le,Ue,$e),R.setClearColor(J,ce),ht!==void 0&&(Y.viewport=ht),R.toneMapping=et}function il(A,z,K){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Pe=A.length;Z<Pe;Z++){let Ge=A[Z],{object:Le,geometry:Ue,group:$e}=Ge,et=Ge.material;et.allowOverride===!0&&Y!==null&&(et=Y),Le.layers.test(K.layers)&&am(Le,z,K,Ue,et,$e)}}function am(A,z,K,Y,Z,Pe){G!==null&&Z.isNodeMaterial&&G.setObject(A,Z),A.onBeforeRender(R,z,K,Y,Z,Pe),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,z,K,Y,A,Pe),Z.transparent===!0&&Z.side===wi&&Z.forceSinglePass===!1?(Z.side=Sn,Z.needsUpdate=!0,R.renderBufferDirect(K,z,Y,Z,A,Pe),Z.side=Mr,Z.needsUpdate=!0,R.renderBufferDirect(K,z,Y,Z,A,Pe),Z.side=wi):R.renderBufferDirect(K,z,Y,Z,A,Pe),A.onAfterRender(R,z,K,Y,Z,Pe)}function sm(A){let z=0;for(let K of A)K.texture!==null&&z++;return z}function bs(A,z,K){z.isScene!==!0&&(z=ot);let Y=Se.get(A),Z=w.state.lights,Pe=w.state.shadowsArray,Ge=Z.state.version,Le=te.getParameters(A,Z.state,Pe,z,K,w.state.lightProbeGridArray),Ue=te.getProgramCacheKey(Le),$e=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=I.get(A.envMap||Y.environment,et),Y.envMapRotation=Y.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",Be),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let ht=$e.get(Ue);if(ht!==void 0){if(Y.currentProgram===ht&&Y.lightsStateVersion===Ge)return lm(A,Le),ht}else Le.uniforms=te.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,K,Le),A.onBeforeCompile(Le,R),ht=te.acquireProgram(Le,Ue),$e.set(Ue,ht),Y.uniforms=Le.uniforms;let Ye=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=H.uniform),lm(A,Le),Y.needsLights=u_(A),Y.lightsStateVersion=Ge,Y.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=sm(w.state.lightProbeGridArray),Y.currentProgram=ht,Y.uniformsList=null,ht}function o_(A,z,K,Y,Z){let Pe=Se.get(A),Ge=Pe.currentProgram.id+","+Y+","+Z,Le=Pe.programVariants.get(Ge);return Le===void 0?(Le=bs(A,z,K),Pe.programVariants.set(Ge,Le)):(Pe.currentProgram=Le,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=Z),Le}function om(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=es.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function lm(A,z){let K=Se.get(A);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function l_(A,z,K,Y,Z){z.isScene!==!0&&(z=ot),pe.resetTextureUnits();let Pe=z.fog,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Le=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:pt.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=I.get(Y.envMap||Ge,Ue),et=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ht=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!K.morphAttributes.position,dt=!!K.morphAttributes.normal,Ht=!!K.morphAttributes.color,Nt=Ai;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,an=Lt!==void 0?Lt.length:0,He=Se.get(Y),xn=w.state.lights;if(he===!0&&(De===!0||A!==$)){let Ft=A===$&&Y.id===V;H.setState(Y,A,Ft)}let Mt=!1,Ir=!1;Y.version===He.__version?He.needsLights&&He.lightsStateVersion!==xn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==$e||Y.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==H.numPlanes||He.numIntersection!==H.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==ht||He.morphTargets!==Ye||He.morphNormals!==dt||He.morphColors!==Ht||He.morphTargetsCount!==an||He.numLightProbeGrids!==sm(w.state.lightProbeGridArray)?Mt=!0:(He.outputColorSpace!==Le||He.toneMapping!==Nt)&&(Ir=!0):(Mt=!0,He.__version=Y.version);let sn=He.currentProgram;(Mt===!0||Ir===!0)&&(sn=Ir===!0?o_(Y,z,Z,Le,Nt):bs(Y,z,Z),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,sn,He));let rl=!1,ar=!1,Dr=!1,vt=sn.getUniforms(),Kt=He.uniforms;if(ie.useProgram(sn.program)&&(rl=!0,ar=!0,Dr=!0),Y.id!==V&&(V=Y.id,ar=!0),rl||$!==A){ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(L,"projectionMatrix",A.projectionMatrix),vt.setValue(L,"viewMatrix",A.matrixWorldInverse);let Yt=vt.map.cameraPosition;Yt!==void 0&&Yt.setValue(L,Je.setFromMatrixPosition(A.matrixWorld)),Re.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&vt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,ar=!0,Dr=!0)}if(He.needsLights&&(xn.state.sunShadowMap.length>0&&vt.setValue(L,"sunShadowMap",xn.state.sunShadowMap,pe),xn.state.directionalShadowMap.length>0&&vt.setValue(L,"directionalShadowMap",xn.state.directionalShadowMap,pe),xn.state.spotShadowMap.length>0&&vt.setValue(L,"spotShadowMap",xn.state.spotShadowMap,pe),xn.state.pointShadowMap.length>0&&vt.setValue(L,"pointShadowMap",xn.state.pointShadowMap,pe)),Z.isSkinnedMesh){vt.setOptional(L,Z,"bindMatrix"),vt.setOptional(L,Z,"bindMatrixInverse");let Ft=Z.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),vt.setValue(L,"boneTexture",Ft.boneTexture,pe))}Z.isBatchedMesh&&(vt.setOptional(L,Z,"batchingTexture"),vt.setValue(L,"batchingTexture",Z._matricesTexture,pe),vt.setOptional(L,Z,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",Z._indirectTexture,pe),vt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",Z._colorsTexture,pe));let ti=K.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&D.update(Z,K,sn),(ar||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,vt.setValue(L,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Kt.envMapIntensity.value=z.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=JA()),ar){if(vt.setValue(L,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&c_(Kt,Dr),Pe&&Y.fog===!0&&we.refreshFogUniforms(Kt,Pe),we.refreshMaterialUniforms(Kt,Y,Ee,Xe,w.state.transmissionRenderTarget[A.id]),He.needsLights&&He.numLightProbeGrids>0){let Ft=_,Yt=0;for(let gi of w.state.lightProbeGridArray)gi.texture!==null&&(Ft.textures[Yt]=gi.texture,Ft.min[Yt]=gi.boundingBox.min,Ft.max[Yt]=gi.boundingBox.max,Ft.resolution[Yt]=gi.resolution,Ft.intensity[Yt]=gi.intensity,Yt++);for(let gi in Ft)Ft[gi].length=Yt;Kt.probesSH.value=Ft.textures,Kt.probesMin.value=Ft.min,Kt.probesMax.value=Ft.max,Kt.probesResolution.value=Ft.resolution,Kt.probesIntensity.value=Ft.intensity}es.upload(L,om(He),Kt,pe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(es.upload(L,om(He),Kt,pe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&vt.setValue(L,"center",Z.center),vt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),vt.setValue(L,"normalMatrix",Z.normalMatrix),vt.setValue(L,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ft=Y.uniformsGroups;for(let Yt=0,gi=Ft.length;Yt<gi;Yt++){let um=Ft[Yt];Me.update(um,sn),Me.bind(um,sn)}}return sn}function c_(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function u_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,z,K){let Y=Se.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Se.get(A.texture).__webglTexture=z,Se.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let K=Se.get(A);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,K=0){W=A,k=z,F=K;let Y=null,Z=!1,Pe=!1;if(A){let Le=Se.get(A);if(Le.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(L.FRAMEBUFFER,Le.__webglFramebuffer),le.copy(A.viewport),Te.copy(A.scissor),ze=A.scissorTest,ie.viewport(le),ie.scissor(Te),ie.setScissorTest(ze),V=-1;return}else if(Le.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Le.__hasExternalTextures)pe.rebindTextures(A,Se.get(A.texture).__webglTexture,Se.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(Le.__boundDepthTexture!==et){if(et!==null&&Se.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}let Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);let $e=Se.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[z])?Y=$e[z][K]:Y=$e[z],Z=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?Y=Se.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[K]:Y=$e,le.copy(A.viewport),Te.copy(A.scissor),ze=A.scissorTest}else le.copy(Ze).multiplyScalar(Ee).round(),Te.copy(nt).multiplyScalar(Ee).round(),ze=Ke;if(K!==0&&(Y=T),ie.bindFramebuffer(L.FRAMEBUFFER,Y)&&ie.drawBuffers(A,Y),ie.viewport(le),ie.scissor(Te),ie.setScissorTest(ze),Z){let Le=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Le.__webglTexture,K)}else if(Pe){let Le=z;for(let Ue=0;Ue<A.textures.length;Ue++){let $e=Se.get(A.textures[Ue]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,K,Le)}}else if(A!==null&&K!==0){let Le=Se.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Le.__webglTexture,K)}V=-1};function cm(A){let z=Se.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Re.textureFormatReadable(A.format),z.__typeReadable=Re.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,K,Y,Z,Pe,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let $e=ie.getBoundFramebuffer(L.READ_FRAMEBUFFER);ie.bindFramebuffer(L.READ_FRAMEBUFFER,Ue);try{let et=A.textures[Le],ht=et.format,Ye=et.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le);let dt=cm(et);if(dt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Y&&K>=0&&K<=A.height-Z&&L.readPixels(z,K,Y,Z,fe.convert(ht),fe.convert(Ye),Pe)}finally{ie.bindFramebuffer(L.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,z,K,Y,Z,Pe,Ge,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Se.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ue=Ue[Ge]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(z>=0&&z<=A.width-Y&&K>=0&&K<=A.height-Z){let $e=ie.getBoundFramebuffer(L.READ_FRAMEBUFFER);ie.bindFramebuffer(L.READ_FRAMEBUFFER,Ue);let et=A.textures[Le],ht=et.format,Ye=et.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Le);let dt=cm(et);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,Pe.byteLength,L.STREAM_READ),L.readPixels(z,K,Y,Z,fe.convert(ht),fe.convert(Ye),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(L.READ_FRAMEBUFFER,$e);let Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jg(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pe),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ht),L.deleteSync(Nt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,K=0){let Y=Math.pow(2,-K),Z=Math.floor(A.image.width*Y),Pe=Math.floor(A.image.height*Y),Ge=z!==null?z.x:0,Le=z!==null?z.y:0;pe.setTexture2D(A,0),ie.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,Ge,Le,Z,Pe),ie.unbindTexture()},this.copyTextureToTexture=function(A,z,K=null,Y=null,Z=0,Pe=0){let Ge,Le,Ue,$e,et,ht,Ye,dt,Ht,Nt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(K!==null)Ge=K.max.x-K.min.x,Le=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,$e=K.min.x,et=K.min.y,ht=K.isBox3?K.min.z:0;else{let vt=Math.pow(2,-Z);Ge=Math.floor(A.width*vt),Le=Math.floor(A.height*vt),A.isDataArrayTexture?Ue=Nt.depth:A.isData3DTexture?Ue=Math.floor(Nt.depth*vt):Ue=1,$e=0,et=0,ht=0}Y!==null?(Ye=Y.x,dt=Y.y,Ht=Y.z):(Ye=0,dt=0,Ht=0);let Lt=fe.convert(z.format),an=fe.convert(z.type),He;z.isData3DTexture?(pe.setTexture3D(z,0),He=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(pe.setTexture2DArray(z,0),He=L.TEXTURE_2D_ARRAY):(pe.setTexture2D(z,0),He=L.TEXTURE_2D),ie.activeTexture(L.TEXTURE0),ie.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),ie.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ie.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let xn=ie.getParameter(L.UNPACK_ROW_LENGTH),Mt=ie.getParameter(L.UNPACK_IMAGE_HEIGHT),Ir=ie.getParameter(L.UNPACK_SKIP_PIXELS),sn=ie.getParameter(L.UNPACK_SKIP_ROWS),rl=ie.getParameter(L.UNPACK_SKIP_IMAGES);ie.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),ie.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),ie.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),ie.pixelStorei(L.UNPACK_SKIP_ROWS,et),ie.pixelStorei(L.UNPACK_SKIP_IMAGES,ht);let ar=A.isDataArrayTexture||A.isData3DTexture,Dr=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let vt=Se.get(A),Kt=Se.get(z),ti=Se.get(vt.__renderTarget),Ft=Se.get(Kt.__renderTarget);ie.bindFramebuffer(L.READ_FRAMEBUFFER,ti.__webglFramebuffer),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Yt=0;Yt<Ue;Yt++)ar&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(A).__webglTexture,Z,ht+Yt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Se.get(z).__webglTexture,Pe,Ht+Yt)),L.blitFramebuffer($e,et,$e+Ge,et+Le,Ye,dt,Ye+Ge,dt+Le,L.DEPTH_BUFFER_BIT,L.NEAREST);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Se.has(A)){let vt=Se.get(A),Kt=Se.get(z);ie.bindFramebuffer(L.READ_FRAMEBUFFER,P),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,C);for(let ti=0;ti<Ue;ti++)ar?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.__webglTexture,Z,ht+ti):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,Z),Dr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,Ht+ti):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Kt.__webglTexture,Pe),Z!==0?L.blitFramebuffer($e,et,$e+Ge,et+Le,Ye,dt,Ye+Ge,dt+Le,L.COLOR_BUFFER_BIT,L.NEAREST):Dr?L.copyTexSubImage3D(He,Pe,Ye,dt,Ht+ti,$e,et,Ge,Le):L.copyTexSubImage2D(He,Pe,Ye,dt,$e,et,Ge,Le);ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Dr?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(He,Pe,Ye,dt,Ht,Ge,Le,Ue,Lt,an,Nt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(He,Pe,Ye,dt,Ht,Nt.width,Nt.height,Ue,Lt,Nt.data):L.texSubImage3D(He,Pe,Ye,dt,Ht,Ge,Le,Ue,Lt,an,Nt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Pe,Ye,dt,Ge,Le,Lt,an,Nt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Pe,Ye,dt,Nt.width,Nt.height,Lt,Nt.data):L.texSubImage2D(L.TEXTURE_2D,Pe,Ye,dt,Ge,Le,Lt,an,Nt);ie.pixelStorei(L.UNPACK_ROW_LENGTH,xn),ie.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt),ie.pixelStorei(L.UNPACK_SKIP_PIXELS,Ir),ie.pixelStorei(L.UNPACK_SKIP_ROWS,sn),ie.pixelStorei(L.UNPACK_SKIP_IMAGES,rl),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&L.generateMipmap(He),ie.unbindTexture()},this.initRenderTarget=function(A){Se.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),ie.unbindTexture()},this.resetState=function(){k=0,F=0,W=null,ie.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}});function jA(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function KA(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function QA(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(G0),this.state=wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=wt.DOLLY;break;case _r.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=wt.ROTATE}break;case _r.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(ah)}function tT(n){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function nT(n){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(n.preventDefault(),this.dispatchEvent(ah),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(G0))}function iT(n){this.enabled!==!1&&this._handleKeyDown(n)}function rT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1){this.state=wt.NONE;break}this._handleTouchStartRotate(n),this.state=wt.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1){this.state=wt.NONE;break}this._handleTouchStartPan(n),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=wt.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(ah)}function aT(n){switch(this._trackPointer(n),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=wt.NONE}}function sT(n){this.enabled!==!1&&n.preventDefault()}function oT(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var z0,ah,G0,Su,V0,$A,$t,En,wt,rh,Mu,H0=ge(()=>{Ro();z0={type:"change"},ah={type:"start"},G0={type:"end"},Su=new Xr,V0=new Fn,$A=Math.cos(70*hu.DEG2RAD),$t=new O,En=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rh=1e-6,Mu=class extends go{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new kn,this._lastTargetPosition=new O,this._quat=new kn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $a,this._sphericalDelta=new $a,this._scale=1,this._panOffset=new O,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new O,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KA.bind(this),this._onPointerDown=jA.bind(this),this._onPointerUp=QA.bind(this),this._onContextMenu=sT.bind(this),this._onMouseWheel=nT.bind(this),this._onKeyDown=iT.bind(this),this._onTouchStart=rT.bind(this),this._onTouchMove=aT.bind(this),this._onMouseDown=eT.bind(this),this._onMouseMove=tT.bind(this),this._interceptControlDown=oT.bind(this),this._interceptControlUp=lT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(z0),this.update(),this.state=wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;$t.copy(t).sub(this.target),$t.applyQuaternion(this._quat),this._spherical.setFromVector3($t),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=En:i>Math.PI&&(i-=En),r<-Math.PI?r+=En:r>Math.PI&&(r-=En),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if($t.setFromSpherical(this._spherical),$t.applyQuaternion(this._quatInverse),t.copy(this.target).add($t),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=$t.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=$t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Su.origin.copy(this.object.position),Su.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Su.direction))<$A?this.object.lookAt(this.target):(V0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Su.intersectPlane(V0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>rh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rh||this._lastTargetPosition.distanceToSquared(this.target)>rh?(this.dispatchEvent(z0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$t.setFromMatrixColumn(t,0),$t.multiplyScalar(-e),this._panOffset.add($t)}_panUp(e,t){this.screenSpacePanning===!0?$t.setFromMatrixColumn(t,1):($t.setFromMatrixColumn(t,0),$t.crossVectors(this.object.up,$t)),$t.multiplyScalar(e),this._panOffset.add($t)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$t.copy(r).sub(this.target);let a=$t.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function q0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}l.setIndex(d)}for(let u in a){let d=W0(a[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<s[u].length;++y)h.push(s[u][y][f]);let p=W0(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function W0(n){let e,t,i,r=-1,a=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Tn:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let s=new e(a),o=new Jn(s,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let y=u.getComponent(f,p);o.setComponent(f+d,p,y)}}else s.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var cT,x3,X0=ge(()=>{Ro();cT=new Float64Array(1),x3=new Int32Array(cT.buffer)});function sh(n,e){let t;try{t=new ts({alpha:!0,antialias:!0})}catch{return n.textContent="3D requires WebGL 2.",()=>{}}let i=Array.from(e).reduce((T,P)=>Math.imul(31,T)+P.codePointAt(0)>>>0,0),r=i%3,a=new Wr,s=new cn(34,1,.1,100);t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=$r,n.append(t.domElement);let o=new Mu(s,t.domElement);o.enablePan=!1,o.minDistance=10,o.maxDistance=31,o.maxPolarAngle=1.55,o.minPolarAngle=.12,o.target.set(0,2.2,0),s.position.set(8.4,7.6,15.8),o.update(),o.saveState();let l=new bi({color:10473144,roughness:.63}),c=new bi({color:13172704,roughness:.51}),u=new bi({color:1256487,metalness:.4}),d=new bi({color:534816,metalness:.6,roughness:.15}),f=new Yi({color:4915097}),h=new bi({color:10007686,metalness:.45}),p=new Yi({color:3903604}),y=new Yi({color:16768931}),m=new Map;function g(T,P,C,k,F){m.has(P)||m.set(P,[]);let W=T.index?T.toNonIndexed():T;m.get(P).push(W.translate(C,k,F))}let v=(T,P,C,k,F,W,V)=>g(new Mi(P,C,k),T,F,W,V),b=(T,P,C,k,F,W,V,$=32)=>g(new Zs(P,C,k,$),T,F,W,V);v(u,10.7,.24,8.1,0,-.18,0),v(f,10.64,.026,8.04,0,-.05,0),v(u,10.5,.1,7.96,0,.01,0);for(let T=0;T<6;T++)v(T%2?l:c,8.6-T*.14,.105,6.8-T*.32,0,.11+T*.105,-.05-T*.08);v(l,7.56,3.27,4.04,0,2.32,-.53);for(let T=0;T<12;T++)v(h,7.58,.018,4.055,0,.82+T*.27,-.53);for(let T of[-1,1]){for(let P=0;P<4;P++){let C=-2.03+P*1.01;v(c,.17,2.51,.76,T*3.77,2.28,C),v(d,.21,2.32,.61,T*3.77,2.28,C);for(let k=0;k<5;k++)v(k%3?h:p,.23,.038,.6,T*3.77,1.5+k*.39,C);v(c,.26,2.92,.14,T*3.78,2.27,C-.48)}for(let P=1;P<=3;P++){let C=T*P*1.045;for(let k of[1.51,-2.57]){v(c,.93,2.44,.1,C,2.27,k),v(d,.78,2.29,.13,C,2.27,k),v(h,.035,2.3,.15,C,2.27,k);for(let F=0;F<4;F++)v(F===3?p:h,.78,.043,.16,C,1.44+F*.49,k)}}v(d,.53,2.16,.18,T*.28,1.8,1.59),v(h,.034,.7,.1,T*.09,1.7,1.71),v(c,.13,2.5,.34,T*.62,1.92,1.64)}if(v(u,1.49,.33,.5,0,3.06,1.65),v(f,1.46,.04,.5,0,2.9,1.66),r===2){for(let T=-6;T<=6;T++){let P=T*.57;v(d,.54,3.05,.07,P,2.24,2.13),v(h,.026,3.08,.08,P+.275,2.24,2.16);for(let C=0;C<3;C++)v(C===2&&T%2?y:p,.49,.77,.035,P,1.28+C*.94,2.18)}for(let T of[-1,1])v(c,.2,3.26,.4,T*3.78,2.31,2.08),v(u,.67,1.27,.15,T*.35,1.32,2.3),v(h,.024,.56,.03,T*.09,1.26,2.405),v(h,.09,1.65,.12,T*1,1.51,2.86);v(u,3.65,.12,1.1,0,2.28,2.77),v(f,3.65,.028,1.1,0,2.2,2.77)}else for(let T=0;T<6;T++){let P=(T-2.5)*1.36,C=2.04;v(c,.6,.17,.62,P,.79,C),b(l,.26,.31,.15,P,.94,C),b(c,.18,.225,2.44,P,2.21,C);for(let k=0;k<15;k++){let F=k*2*Math.PI/15;b(l,.014,.016,2.4,P+.195*Math.cos(F),2.23,C+.195*Math.sin(F),8)}for(let[k,F]of[[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])b(c,F,F,.085,P,k,C);v(l,.64,.17,.64,P,3.7,C)}for(let[T,P,C,k]of[[3.86,7.95,.2,c],[4.02,8.15,.12,h],[4.27,7.95,.43,u],[4.54,8.24,.14,c],[4.66,8.45,.12,l]])v(k,P,C,5.35,0,T,-.15);for(let T=-16;T<=16;T++)v(c,.14,.13,.15,T*.24,4.52,2.55);if(v(f,7.96,.031,.04,0,4.1,2.54),r){let T=5+i%5;o.target.y=3.9+(T-5)*.23,s.position.set(10,9.7,19+(T-5)*.8),o.update(),o.saveState();for(let P=0;P<T;P++){let C=r===1?Math.floor(P/3)*.68:P*.09,k=7.4-C*2,F=4.55-C*.84,W=5+P*.56;v(d,k,.55,F,0,W,-.15),v(r===1?c:u,k+.11,.08,F+.12,0,W+.265,-.15);for(let V of[-1,1]){for(let $=0;$<12;$++){let le=($-5.5)*k/12;v((i+13*P+$*$+V*$)%7<2?y:($+P)%3?p:d,k/12-.085,.32,.02,le,W,V*(F/2)-.15),v(r===1?l:u,.047,.55,.09,le-k/24,W,V*F/2-.15)}for(let $=0;$<8;$++)v((i+7*$+P)%5?p:y,.02,.34,F/8-.064,V*k/2,W,($-3.5)*F/8-.15)}(P===T-1||r===1&&P%3===2)&&v(f,k+.12,.035,F+.13,0,W+.32,-.15)}v(u,2.7,.52,1.8,0,5+T*.56,-.15),b(h,.02,.06,1.08,.96,5.74+T*.56,-.3),b(f,.05,.05,.1,.96,6.28+T*.56,-.3)}else{let T=(P,C,k,F,W,V)=>{let $=new qa;$.moveTo(-P/2,0),$.lineTo(P/2,0),$.lineTo(0,C),$.closePath(),g(new io($,{depth:k,bevelEnabled:!1}),V,0,F,W)};T(8.35,1.34,5.43,4.71,-2.86,l),T(7.37,1.12,.05,4.76,2.57,u),T(6.75,.97,.04,4.78,2.62,h),T(6.34,.86,.03,4.79,2.66,u);for(let P of[-1,1]){g(new Mi(4.55,.14,5.66).rotateZ(-P*.316),c,P*2.11,5.39,-.15),g(new Mi(4.48,.035,.05).rotateZ(-P*.316),f,P*2.11,5.39,2.69);for(let C=0;C<3;C++){let k=P*4.65,F=C*2.45-2.4;b(u,.33,.27,.22,k,.17,F),b(h,.05,.055,.6,k,.55,F);for(let W=0;W<3;W++)b(u,0,.43-W*.09,.82,k,.92+W*.32,F,9)}for(let C=0;C<4;C++){let k=P*(1.9+C*.87);b(u,.073,.085,.42,k,.28,3.62),b(f,.07,.07,.09,k,.5,3.62)}}g(new so(.27,.026,10,48),f,0,5.14,2.72);for(let P=-1;P<=1;P++)v(f,.044,P===0?.34:.21,.035,P*.106,5.14,2.73)}for(let T of[-1,1])for(let P of[-2.8,-1,.85,2.6]){let C=T*4.78;v(l,.54,.19,.56,C,.16,P),b(h,.045,.064,.48,C,.45,P,8),g(new ro(.375,1).scale(1,1.6,1),u,C,.98,P)}for(let T of[-1,1]){v(u,15,.09,2,0,-.25,T*5.11),v(u,2,.09,8.2,T*6.45,-.25,0);for(let P=-5;P<=5;P++)v(l,.56,.012,.036,P*1.35,-.198,T*5.11);for(let P=0;P<6;P++)v(c,.65,.01,.13,T*4.82,-.195,4.4+P*.28);for(let P=-1;P<=1;P++){let C=T*5.05,k=P*3.65;b(h,.023,.042,1.6,C,.8,k,8),v(y,.21,.11,.21,C,1.62,k),v(u,.25,.05,.25,C,1.71,k)}v(l,.95,.22,.41,T*2.9,-.07,T*5.54),v(d,.57,.17,.37,T*2.9,.12,T*5.54);for(let P of[-.12,.12])v(y,.03,.062,.09,T*3.38,-.02,T*5.54+P)}for(let[T,P]of m){let C=new fn(q0(P),T);C.receiveShadow=!0,C.castShadow=!T.isMeshBasicMaterial,a.add(C),P.forEach(k=>k.dispose())}let _=document.createElement("canvas");_.width=1536,_.height=96;let E=_.getContext("2d");E.fillStyle="#daffdf",E.textAlign="center",E.font="bold 69px Georgia",E.fillText(e.toUpperCase(),768,73,1470);let w=new Yr(_);w.colorSpace=vn;let x=new fn(new gr(6.8,.4),new Yi({map:w,transparent:!0}));x.position.set(0,4.29,2.56),a.add(x);let S=new mo(42,70,2399587,1393202);S.position.y=-.33,a.add(S),a.fog=new Gs(200713,.026),a.add(new co(13303774,1389861,1.4));for(let[T,P,C,k,F]of[[-6,10,6,14155754,2.2],[5,3,-3,3276695,2.3]]){let W=new po(k,F);W.position.set(T,P,C),T<0&&(W.castShadow=!0,W.shadow.mapSize.set(1024,1024),Object.assign(W.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40}),W.shadow.normalBias=.025),a.add(W)}let U=new fn(new gr(15,12.4),new bi({color:1257255,roughness:.85}));U.rotation.x=-Math.PI/2,U.position.y=-.31,U.receiveShadow=!0,a.add(U);for(let T of[-4.9,4.9]){let P=new ho(16768416,4,4);P.position.set(T,1.52,3.5),a.add(P)}let R=()=>t.render(a,s);o.addEventListener("change",R);let N=new ResizeObserver(()=>{n.clientWidth&&(s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),t.setSize(n.clientWidth,n.clientHeight),R())});N.observe(n);let G=T=>{if(T==="reset")return o.reset();let P=s.position.clone().sub(o.target);T==="left"||T==="right"?P.applyAxisAngle(new O(0,1,0),T==="left"?-.27:.27):P.multiplyScalar(T==="in"?.84:1.18),s.position.copy(P.add(o.target)),o.update()};return n.parentElement.querySelectorAll("[data-bank]").forEach(T=>T.onclick=()=>G(T.dataset.bank)),n.onkeydown=T=>{let P={ArrowLeft:"left",ArrowRight:"right","+":"in","-":"out",Home:"reset"}[T.key];P&&(T.preventDefault(),G(P))},()=>{N.disconnect(),o.dispose(),a.traverse(T=>{T.geometry?.dispose(),T.material?.dispose()}),w.dispose(),t.dispose(),t.forceContextLoss()}}var Y0=ge(()=>{Ro();H0();X0()});function oh(n){return n}var lh=ge(()=>{});function bu(n){if(n==null)return oh;var e,t,i=n.scale[0],r=n.scale[1],a=n.translate[0],s=n.translate[1];return function(o,l){l||(e=t=0);var c=2,u=o.length,d=new Array(u);for(d[0]=(e+=o[0])*i+a,d[1]=(t+=o[1])*r+s;c<u;)d[c]=o[c],++c;return d}}var wu=ge(()=>{lh()});var ch=ge(()=>{wu()});function Z0(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var J0=ge(()=>{});function uh(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return $0(n,t)})}:$0(n,e)}function $0(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,a=fh(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:a}:i==null?{type:"Feature",id:t,properties:r,geometry:a}:{type:"Feature",id:t,bbox:i,properties:r,geometry:a}}function fh(n,e){var t=bu(n.transform),i=n.arcs;function r(u,d){d.length&&d.pop();for(var f=i[u<0?~u:u],h=0,p=f.length;h<p;++h)d.push(t(f[h],h));u<0&&Z0(d,p)}function a(u){return t(u)}function s(u){for(var d=[],f=0,h=u.length;f<h;++f)r(u[f],d);return d.length<2&&d.push(d[0]),d}function o(u){for(var d=s(u);d.length<4;)d.push(d[0]);return d}function l(u){return u.map(o)}function c(u){var d=u.type,f;switch(d){case"GeometryCollection":return{type:d,geometries:u.geometries.map(c)};case"Point":f=a(u.coordinates);break;case"MultiPoint":f=u.coordinates.map(a);break;case"LineString":f=s(u.arcs);break;case"MultiLineString":f=u.arcs.map(s);break;case"Polygon":f=l(u.arcs);break;case"MultiPolygon":f=u.arcs.map(l);break;default:return null}return{type:d,coordinates:f}}return c(e)}var Au=ge(()=>{J0();wu()});var dh=ge(()=>{});var j0=ge(()=>{Au();dh()});var K0=ge(()=>{Au();dh()});var Q0=ge(()=>{});var ex=ge(()=>{Q0()});var hh=ge(()=>{lh()});var tx=ge(()=>{ch();hh()});var nx=ge(()=>{ch();Au();j0();K0();ex();tx();wu();hh()});function Tu(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function hT(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function ix(n){let e,t,i;n.length!==2?(e=Tu,t=(o,l)=>Tu(n(o),l),i=(o,l)=>n(o)-l):(e=n===Tu||n===hT?n:pT,t=n,i=n);function r(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{let d=c+u>>>1;t(o[d],l)<0?c=d+1:u=d}while(c<u)}return c}function a(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{let d=c+u>>>1;t(o[d],l)<=0?c=d+1:u=d}while(c<u)}return c}function s(o,l,c=0,u=o.length){let d=r(o,l,c,u-1);return d>c&&i(o[d-1],l)>-i(o[d],l)?d-1:d}return{left:r,center:s,right:a}}function pT(){return 0}function mT(n){return n===null?NaN:+n}function ax(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:a,height:s}=e;if(!((a=Math.floor(a))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:r.length/a))>=0))throw new RangeError("invalid height");if(!a||!s||!t&&!i)return e;let o=t&&n(t),l=i&&n(i),c=r.slice();return o&&l?(rs(o,c,r,a,s),rs(o,r,c,a,s),rs(o,c,r,a,s),as(l,r,c,a,s),as(l,c,r,a,s),as(l,r,c,a,s)):o?(rs(o,r,c,a,s),rs(o,c,r,a,s),rs(o,r,c,a,s)):l&&(as(l,r,c,a,s),as(l,c,r,a,s),as(l,r,c,a,s)),e}}function rs(n,e,t,i,r){for(let a=0,s=i*r;a<s;)n(e,t,a,a+=i,1)}function as(n,e,t,i,r){for(let a=0,s=i*r;a<i;++a)n(e,t,a,a+s,i)}function gT(n){let e=sx(n);return(t,i,r,a,s)=>{r<<=2,a<<=2,s<<=2,e(t,i,r+0,a+0,s),e(t,i,r+1,a+1,s),e(t,i,r+2,a+2,s),e(t,i,r+3,a+3,s)}}function sx(n){let e=Math.floor(n);if(e===n)return xT(n);let t=n-e,i=2*n+1;return(r,a,s,o,l)=>{if(!((o-=l)>=s))return;let c=e*a[s],u=l*e,d=u+l;for(let f=s,h=s+u;f<h;f+=l)c+=a[Math.min(o,f)];for(let f=s,h=o;f<=h;f+=l)c+=a[Math.min(o,f+u)],r[f]=(c+t*(a[Math.max(s,f-d)]+a[Math.min(o,f+d)]))/i,c-=a[Math.max(s,f-u)]}}function xT(n){let e=2*n+1;return(t,i,r,a,s)=>{if(!((a-=s)>=r))return;let o=n*i[r],l=s*n;for(let c=r,u=r+l;c<u;c+=s)o+=i[Math.min(a,c)];for(let c=r,u=a;c<=u;c+=s)o+=i[Math.min(a,c+l)],t[c]=o/e,o-=i[Math.max(r,c-l)]}}function*yT(n){for(let e of n)yield*e}function ph(n){return Array.from(yT(n))}function _T(n){return function(t,i=0,r=t.length){let a=r-(i=+i);for(;a;){let s=n()*a--|0,o=t[a+i];t[a+i]=t[s+i],t[s+i]=o}return t}}var rx,lP,cP,uP,fP,dP,Cn,vT,hP,pP,mP,gP,xP,ox=ge(()=>{rx=ix(Tu),lP=rx.right,cP=rx.left,uP=ix(mT).center,fP=ax(sx),dP=ax(gT);Cn=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let a=t[r],s=e+a,o=Math.abs(e)<Math.abs(a)?e-(s-a):a-(s-e);o&&(t[i++]=o),e=s}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,a,s=0;if(t>0){for(s=e[--t];t>0&&(i=s,r=e[--t],s=i+r,a=r-(s-i),!a););t>0&&(a<0&&e[t-1]<0||a>0&&e[t-1]>0)&&(r=a*2,i=s+r,r==i-s&&(s=i))}return s}},vT=Array.prototype,hP=vT.slice,pP=Math.sqrt(50),mP=Math.sqrt(10),gP=Math.sqrt(2);xP=_T(Math.random)});function Dx(n){return n>1?0:n<-1?yt:Math.acos(n)}function Li(n){return n>1?hn:n<-1?-hn:Math.asin(n)}function pn(){}function Du(n,e){n&&cx.hasOwnProperty(n.type)&&cx[n.type](n,e)}function yh(n,e,t){var i=-1,r=n.length-t,a;for(e.lineStart();++i<r;)a=n[i],e.point(a[0],a[1],a[2]);e.lineEnd()}function ux(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)yh(n[t],e,1);e.polygonEnd()}function ra(n,e){n&&lx.hasOwnProperty(n.type)?lx[n.type](n,e):Du(n,e)}function MT(){Qi.point=wT}function bT(){Fx(Nx,Ux)}function wT(n,e){Qi.point=Fx,Nx=n,Ux=e,n*=jt,e*=jt,_h=n,Sh=xt(e=e/2+Iu),Mh=mt(e)}function Fx(n,e){n*=jt,e*=jt,e=e/2+Iu;var t=n-_h,i=t>=0?1:-1,r=i*t,a=xt(e),s=mt(e),o=Mh*s,l=Sh*a+o*xt(r),c=o*i*mt(r);Nu.add(aa(c,l)),_h=n,Sh=a,Mh=s}function Uu(n){return[aa(n[1],n[0]),Li(n[2])]}function sa(n){var e=n[0],t=n[1],i=xt(t);return[i*xt(e),i*mt(e),mt(t)]}function Eu(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function ls(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function mh(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function Cu(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Fu(n){var e=Ii(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}function bh(n,e){Ar.push(er=[Vt=n,Wt=n]),e<Rn&&(Rn=e),e>Gn&&(Gn=e)}function Ox(n,e){var t=sa([n*jt,e*jt]);if(os){var i=ls(os,t),r=[i[1],-i[0],0],a=ls(r,i);Fu(a),a=Uu(a);var s=n-ia,o=s>0?1:-1,l=a[0]*jn*o,c,u=Pt(s)>180;u^(o*ia<l&&l<o*n)?(c=a[1]*jn,c>Gn&&(Gn=c)):(l=(l+360)%360-180,u^(o*ia<l&&l<o*n)?(c=-a[1]*jn,c<Rn&&(Rn=c)):(e<Rn&&(Rn=e),e>Gn&&(Gn=e))),u?n<ia?Vn(Vt,n)>Vn(Vt,Wt)&&(Wt=n):Vn(n,Wt)>Vn(Vt,Wt)&&(Vt=n):Wt>=Vt?(n<Vt&&(Vt=n),n>Wt&&(Wt=n)):n>ia?Vn(Vt,n)>Vn(Vt,Wt)&&(Wt=n):Vn(n,Wt)>Vn(Vt,Wt)&&(Vt=n)}else Ar.push(er=[Vt=n,Wt=n]);e<Rn&&(Rn=e),e>Gn&&(Gn=e),os=t,ia=n}function dx(){ji.point=Ox}function hx(){er[0]=Vt,er[1]=Wt,ji.point=bh,os=null}function zx(n,e){if(os){var t=n-ia;Uo.add(Pt(t)>180?t+(t>0?360:-360):t)}else kx=n,Bx=e;Qi.point(n,e),Ox(n,e)}function AT(){Qi.lineStart()}function TT(){zx(kx,Bx),Qi.lineEnd(),Pt(Uo)>Et&&(Vt=-(Wt=180)),er[0]=Vt,er[1]=Wt,os=null}function Vn(n,e){return(e-=n)<0?e+360:e}function ET(n,e){return n[0]-e[0]}function px(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function Vx(n){var e,t,i,r,a,s,o;if(Gn=Wt=-(Vt=Rn=1/0),Ar=[],ra(n,ji),t=Ar.length){for(Ar.sort(ET),e=1,i=Ar[0],a=[i];e<t;++e)r=Ar[e],px(i,r[0])||px(i,r[1])?(Vn(i[0],r[1])>Vn(i[0],i[1])&&(i[1]=r[1]),Vn(r[0],i[1])>Vn(i[0],i[1])&&(i[0]=r[0])):a.push(i=r);for(s=-1/0,t=a.length-1,e=0,i=a[t];e<=t;i=r,++e)r=a[e],(o=Vn(i[1],r[0]))>s&&(s=o,Vt=r[0],Wt=i[1])}return Ar=er=null,Vt===1/0||Rn===1/0?[[NaN,NaN],[NaN,NaN]]:[[Vt,Rn],[Wt,Gn]]}function wh(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function Ah(n,e){return Pt(n)>yt&&(n-=Math.round(n/Pn)*Pn),[n,e]}function CT(n,e,t){return(n%=Pn)?e||t?wh(gx(n),xx(e,t)):gx(n):e||t?xx(e,t):Ah}function mx(n){return function(e,t){return e+=n,Pt(e)>yt&&(e-=Math.round(e/Pn)*Pn),[e,t]}}function gx(n){var e=mx(n);return e.invert=mx(-n),e}function xx(n,e){var t=xt(n),i=mt(n),r=xt(e),a=mt(e);function s(o,l){var c=xt(l),u=xt(o)*c,d=mt(o)*c,f=mt(l),h=f*t+u*i;return[aa(d*r-h*a,u*t-f*i),Li(h*r+d*a)]}return s.invert=function(o,l){var c=xt(l),u=xt(o)*c,d=mt(o)*c,f=mt(l),h=f*r-d*a;return[aa(d*r+f*a,u*t+h*i),Li(h*t-u*i)]},s}function RT(n,e,t,i,r,a){if(t){var s=xt(e),o=mt(e),l=i*t;r==null?(r=e+i*Pn,a=e-l/2):(r=vx(s,r),a=vx(s,a),(i>0?r<a:r>a)&&(r+=i*Pn));for(var c,u=r;i>0?u>a:u<a;u-=l)c=Uu([s,-o*xt(u),-o*mt(u)]),n.point(c[0],c[1])}}function vx(n,e){e=sa(e),e[0]-=n,Fu(e);var t=Dx(-e[1]);return((-e[2]<0?-t:t)+Pn-Et)%Pn}function Gx(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:pn,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function Lu(n,e){return Pt(n[0]-e[0])<Et&&Pt(n[1]-e[1])<Et}function Ru(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function Hx(n,e,t,i,r){var a=[],s=[],o,l;if(n.forEach(function(p){if(!((y=p.length-1)<=0)){var y,m=p[0],g=p[y],v;if(Lu(m,g)){if(!m[2]&&!g[2]){for(r.lineStart(),o=0;o<y;++o)r.point((m=p[o])[0],m[1]);r.lineEnd();return}g[0]+=2*Et}a.push(v=new Ru(m,p,null,!0)),s.push(v.o=new Ru(m,null,v,!1)),a.push(v=new Ru(g,p,null,!1)),s.push(v.o=new Ru(g,null,v,!0))}}),!!a.length){for(s.sort(e),yx(a),yx(s),o=0,l=s.length;o<l;++o)s[o].e=t=!t;for(var c=a[0],u,d;;){for(var f=c,h=!0;f.v;)if((f=f.n)===c)return;u=f.z,r.lineStart();do{if(f.v=f.o.v=!0,f.e){if(h)for(o=0,l=u.length;o<l;++o)r.point((d=u[o])[0],d[1]);else i(f.x,f.n.x,1,r);f=f.n}else{if(h)for(u=f.p.z,o=u.length-1;o>=0;--o)r.point((d=u[o])[0],d[1]);else i(f.x,f.p.x,-1,r);f=f.p}f=f.o,u=f.z,h=!h}while(!f.v);r.lineEnd()}}}function yx(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function gh(n){return Pt(n[0])<=yt?n[0]:ST(n[0])*((Pt(n[0])+yt)%Pn-yt)}function PT(n,e){var t=gh(e),i=e[1],r=mt(i),a=[mt(t),-xt(t),0],s=0,o=0,l=new Cn;r===1?i=hn+Et:r===-1&&(i=-hn-Et);for(var c=0,u=n.length;c<u;++c)if(f=(d=n[c]).length)for(var d,f,h=d[f-1],p=gh(h),y=h[1]/2+Iu,m=mt(y),g=xt(y),v=0;v<f;++v,p=_,m=w,g=x,h=b){var b=d[v],_=gh(b),E=b[1]/2+Iu,w=mt(E),x=xt(E),S=_-p,U=S>=0?1:-1,R=U*S,N=R>yt,G=m*w;if(l.add(aa(G*U*mt(R),g*x+G*xt(R))),s+=N?S+U*Pn:S,N^p>=t^_>=t){var T=ls(sa(h),sa(b));Fu(T);var P=ls(a,T);Fu(P);var C=(N^S>=0?-1:1)*Li(P[2]);(i>C||i===C&&(T[0]||T[1]))&&(o+=N^S>=0?1:-1)}}return(s<-Et||s<Et&&l<-Rx)^o&1}function Wx(n,e,t,i){return function(r){var a=e(r),s=Gx(),o=e(s),l=!1,c,u,d,f={point:h,lineStart:y,lineEnd:m,polygonStart:function(){f.point=g,f.lineStart=v,f.lineEnd=b,u=[],c=[]},polygonEnd:function(){f.point=h,f.lineStart=y,f.lineEnd=m,u=ph(u);var _=PT(c,i);u.length?(l||(r.polygonStart(),l=!0),Hx(u,IT,_,t,r)):_&&(l||(r.polygonStart(),l=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),l&&(r.polygonEnd(),l=!1),u=c=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function h(_,E){n(_,E)&&r.point(_,E)}function p(_,E){a.point(_,E)}function y(){f.point=p,a.lineStart()}function m(){f.point=h,a.lineEnd()}function g(_,E){d.push([_,E]),o.point(_,E)}function v(){o.lineStart(),d=[]}function b(){g(d[0][0],d[0][1]),o.lineEnd();var _=o.clean(),E=s.result(),w,x=E.length,S,U,R;if(d.pop(),c.push(d),d=null,!!x){if(_&1){if(U=E[0],(S=U.length-1)>0){for(l||(r.polygonStart(),l=!0),r.lineStart(),w=0;w<S;++w)r.point((R=U[w])[0],R[1]);r.lineEnd()}return}x>1&&_&2&&E.push(E.pop().concat(E.shift())),u.push(E.filter(LT))}}return f}}function LT(n){return n.length>1}function IT(n,e){return((n=n.x)[0]<0?n[1]-hn-Et:hn-n[1])-((e=e.x)[0]<0?e[1]-hn-Et:hn-e[1])}function DT(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(a,s){var o=a>0?yt:-yt,l=Pt(a-e);Pt(l-yt)<Et?(n.point(e,t=(t+s)/2>0?hn:-hn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(a,t),r=0):i!==o&&l>=yt&&(Pt(e-i)<Et&&(e-=i*Et),Pt(a-o)<Et&&(a-=o*Et),t=NT(e,t,a,s),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=a,t=s),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function NT(n,e,t,i){var r,a,s=mt(n-t);return Pt(s)>Et?Go((mt(e)*(a=xt(i))*mt(t)-mt(i)*(r=xt(e))*mt(n))/(r*a*s)):(e+i)/2}function UT(n,e,t,i){var r;if(n==null)r=t*hn,i.point(-yt,r),i.point(0,r),i.point(yt,r),i.point(yt,0),i.point(yt,-r),i.point(0,-r),i.point(-yt,-r),i.point(-yt,0),i.point(-yt,r);else if(Pt(n[0]-e[0])>Et){var a=n[0]<e[0]?yt:-yt;r=t*a/2,i.point(-a,r),i.point(0,r),i.point(a,r)}else i.point(e[0],e[1])}function FT(n){var e=xt(n),t=2*jt,i=e>0,r=Pt(e)>Et;function a(u,d,f,h){RT(h,n,t,f,u,d)}function s(u,d){return xt(u)*xt(d)>e}function o(u){var d,f,h,p,y;return{lineStart:function(){p=h=!1,y=1},point:function(m,g){var v=[m,g],b,_=s(m,g),E=i?_?0:c(m,g):_?c(m+(m<0?yt:-yt),g):0;if(!d&&(p=h=_)&&u.lineStart(),_!==h&&(b=l(d,v),(!b||Lu(d,b)||Lu(v,b))&&(v[2]=1)),_!==h)y=0,_?(u.lineStart(),b=l(v,d),u.point(b[0],b[1])):(b=l(d,v),u.point(b[0],b[1],2),u.lineEnd()),d=b;else if(r&&d&&i^_){var w;!(E&f)&&(w=l(v,d,!0))&&(y=0,i?(u.lineStart(),u.point(w[0][0],w[0][1]),u.point(w[1][0],w[1][1]),u.lineEnd()):(u.point(w[1][0],w[1][1]),u.lineEnd(),u.lineStart(),u.point(w[0][0],w[0][1],3)))}_&&(!d||!Lu(d,v))&&u.point(v[0],v[1]),d=v,h=_,f=E},lineEnd:function(){h&&u.lineEnd(),d=null},clean:function(){return y|(p&&h)<<1}}}function l(u,d,f){var h=sa(u),p=sa(d),y=[1,0,0],m=ls(h,p),g=Eu(m,m),v=m[0],b=g-v*v;if(!b)return!f&&u;var _=e*g/b,E=-e*v/b,w=ls(y,m),x=Cu(y,_),S=Cu(m,E);mh(x,S);var U=w,R=Eu(x,U),N=Eu(U,U),G=R*R-N*(Eu(x,x)-1);if(!(G<0)){var T=Ii(G),P=Cu(U,(-R-T)/N);if(mh(P,x),P=Uu(P),!f)return P;var C=u[0],k=d[0],F=u[1],W=d[1],V;k<C&&(V=C,C=k,k=V);var $=k-C,le=Pt($-yt)<Et,Te=le||$<Et;if(!le&&W<F&&(V=F,F=W,W=V),Te?le?F+W>0^P[1]<(Pt(P[0]-C)<Et?F:W):F<=P[1]&&P[1]<=W:$>yt^(C<=P[0]&&P[0]<=k)){var ze=Cu(U,(-R+T)/N);return mh(ze,x),[P,Uu(ze)]}}}function c(u,d){var f=i?n:yt-n,h=0;return u<-f?h|=1:u>f&&(h|=2),d<-f?h|=4:d>f&&(h|=8),h}return Wx(s,o,a,i?[0,-n]:[-yt,n-yt])}function kT(n,e,t,i,r,a){var s=n[0],o=n[1],l=e[0],c=e[1],u=0,d=1,f=l-s,h=c-o,p;if(p=t-s,!(!f&&p>0)){if(p/=f,f<0){if(p<u)return;p<d&&(d=p)}else if(f>0){if(p>d)return;p>u&&(u=p)}if(p=r-s,!(!f&&p<0)){if(p/=f,f<0){if(p>d)return;p>u&&(u=p)}else if(f>0){if(p<u)return;p<d&&(d=p)}if(p=i-o,!(!h&&p>0)){if(p/=h,h<0){if(p<u)return;p<d&&(d=p)}else if(h>0){if(p>d)return;p>u&&(u=p)}if(p=a-o,!(!h&&p<0)){if(p/=h,h<0){if(p>d)return;p>u&&(u=p)}else if(h>0){if(p<u)return;p<d&&(d=p)}return u>0&&(n[0]=s+u*f,n[1]=o+u*h),d<1&&(e[0]=s+d*f,e[1]=o+d*h),!0}}}}}function BT(n,e,t,i){function r(c,u){return n<=c&&c<=t&&e<=u&&u<=i}function a(c,u,d,f){var h=0,p=0;if(c==null||(h=s(c,d))!==(p=s(u,d))||l(c,u)<0^d>0)do f.point(h===0||h===3?n:t,h>1?i:e);while((h=(h+d+4)%4)!==p);else f.point(u[0],u[1])}function s(c,u){return Pt(c[0]-n)<Et?u>0?0:3:Pt(c[0]-t)<Et?u>0?2:1:Pt(c[1]-e)<Et?u>0?1:0:u>0?3:2}function o(c,u){return l(c.x,u.x)}function l(c,u){var d=s(c,1),f=s(u,1);return d!==f?d-f:d===0?u[1]-c[1]:d===1?c[0]-u[0]:d===2?c[1]-u[1]:u[0]-c[0]}return function(c){var u=c,d=Gx(),f,h,p,y,m,g,v,b,_,E,w,x={point:S,lineStart:G,lineEnd:T,polygonStart:R,polygonEnd:N};function S(C,k){r(C,k)&&u.point(C,k)}function U(){for(var C=0,k=0,F=h.length;k<F;++k)for(var W=h[k],V=1,$=W.length,le=W[0],Te,ze,J=le[0],ce=le[1];V<$;++V)Te=J,ze=ce,le=W[V],J=le[0],ce=le[1],ze<=i?ce>i&&(J-Te)*(i-ze)>(ce-ze)*(n-Te)&&++C:ce<=i&&(J-Te)*(i-ze)<(ce-ze)*(n-Te)&&--C;return C}function R(){u=d,f=[],h=[],w=!0}function N(){var C=U(),k=w&&C,F=(f=ph(f)).length;(k||F)&&(c.polygonStart(),k&&(c.lineStart(),a(null,null,1,c),c.lineEnd()),F&&Hx(f,o,C,a,c),c.polygonEnd()),u=c,f=h=p=null}function G(){x.point=P,h&&h.push(p=[]),E=!0,_=!1,v=b=NaN}function T(){f&&(P(y,m),g&&_&&d.rejoin(),f.push(d.result())),x.point=S,_&&u.lineEnd()}function P(C,k){var F=r(C,k);if(h&&p.push([C,k]),E)y=C,m=k,g=F,E=!1,F&&(u.lineStart(),u.point(C,k));else if(F&&_)u.point(C,k);else{var W=[v=Math.max(Pu,Math.min(Po,v)),b=Math.max(Pu,Math.min(Po,b))],V=[C=Math.max(Pu,Math.min(Po,C)),k=Math.max(Pu,Math.min(Po,k))];kT(W,V,n,e,t,i)?(_||(u.lineStart(),u.point(W[0],W[1])),u.point(V[0],V[1]),F||u.lineEnd(),w=!1):F&&(u.lineStart(),u.point(C,k),w=!1)}v=C,b=k,_=F}return x}}function OT(){Ki.point=zT}function zT(n,e){Ki.point=Yx,qx=Ch=n,Xx=Rh=e}function Yx(n,e){Eh.add(Rh*n-Ch*e),Ch=n,Rh=e}function VT(){Yx(qx,Xx)}function GT(n,e){n<cs&&(cs=n),n>zo&&(zo=n),e<ku&&(ku=e),e>Bu&&(Bu=e)}function oa(n,e){Ph+=n,Lh+=e,++Lo}function Sx(){Kn.point=HT}function HT(n,e){Kn.point=WT,oa(Ri=n,Pi=e)}function WT(n,e){var t=n-Ri,i=e-Pi,r=Ii(t*t+i*i);zu+=r*(Ri+n)/2,Vu+=r*(Pi+e)/2,ss+=r,oa(Ri=n,Pi=e)}function Mx(){Kn.point=oa}function qT(){Kn.point=YT}function XT(){$x(Zx,Jx)}function YT(n,e){Kn.point=$x,oa(Zx=Ri=n,Jx=Pi=e)}function $x(n,e){var t=n-Ri,i=e-Pi,r=Ii(t*t+i*i);zu+=r*(Ri+n)/2,Vu+=r*(Pi+e)/2,ss+=r,r=Pi*n-Ri*e,Ih+=r*(Ri+n),Dh+=r*(Pi+e),Io+=r*3,oa(Ri=n,Pi=e)}function jx(n){this._context=n}function ZT(n,e){Vo.point=ev,Kx=Do=n,Qx=No=e}function ev(n,e){Do-=n,No-=e,Nh.add(Ii(Do*Do+No*No)),Do=n,No=e}function tv(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function JT(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return tv;if(e!==bx){let t=10**e;bx=e,Gu=function(r){let a=1;this._+=r[0];for(let s=r.length;a<s;++a)this._+=Math.round(arguments[a]*t)/t+r[a]}}return Gu}function kh(n,e){let t=3,i=4.5,r,a;function s(o){return o&&(typeof i=="function"&&a.pointRadius(+i.apply(this,arguments)),ra(o,r(a))),a.result()}return s.area=function(o){return ra(o,r(Ki)),Ki.result()},s.measure=function(o){return ra(o,r(Vo)),Vo.result()},s.bounds=function(o){return ra(o,r(Ou)),Ou.result()},s.centroid=function(o){return ra(o,r(Kn)),Kn.result()},s.projection=function(o){return arguments.length?(r=o==null?(n=null,Th):(n=o).stream,s):n},s.context=function(o){return arguments.length?(a=o==null?(e=null,new Hu(t)):new jx(e=o),typeof i!="function"&&a.pointRadius(i),s):e},s.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(a.pointRadius(+o),+o),s):i},s.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let l=Math.floor(o);if(!(l>=0))throw new RangeError(`invalid digits: ${o}`);t=l}return e===null&&(a=new Hu(t)),s},s.projection(n).digits(t).context(e)}function Bh(n){return function(e){var t=new Uh;for(var i in n)t[i]=n[i];return t.stream=e,t}}function Uh(){}function Oh(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),ra(t,n.stream(Ou)),e(Ou.result()),i!=null&&n.clipExtent(i),n}function nv(n,e,t){return Oh(n,function(i){var r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=Math.min(r/(i[1][0]-i[0][0]),a/(i[1][1]-i[0][1])),o=+e[0][0]+(r-s*(i[1][0]+i[0][0]))/2,l=+e[0][1]+(a-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([o,l])},t)}function $T(n,e,t){return nv(n,[[0,0],e],t)}function jT(n,e,t){return Oh(n,function(i){var r=+e,a=r/(i[1][0]-i[0][0]),s=(r-a*(i[1][0]+i[0][0]))/2,o=-a*i[0][1];n.scale(150*a).translate([s,o])},t)}function KT(n,e,t){return Oh(n,function(i){var r=+e,a=r/(i[1][1]-i[0][1]),s=-a*i[0][0],o=(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([s,o])},t)}function Ex(n,e){return+e?tE(n,e):eE(n)}function eE(n){return Bh({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function tE(n,e){function t(i,r,a,s,o,l,c,u,d,f,h,p,y,m){var g=c-i,v=u-r,b=g*g+v*v;if(b>4*e&&y--){var _=s+f,E=o+h,w=l+p,x=Ii(_*_+E*E+w*w),S=Li(w/=x),U=Pt(Pt(w)-1)<Et||Pt(a-d)<Et?(a+d)/2:aa(E,_),R=n(U,S),N=R[0],G=R[1],T=N-i,P=G-r,C=v*T-g*P;(C*C/b>e||Pt((g*T+v*P)/b-.5)>.3||s*f+o*h+l*p<QT)&&(t(i,r,a,s,o,l,N,G,U,_/=x,E/=x,w,y,m),m.point(N,G),t(N,G,U,_,E,w,c,u,d,f,h,p,y,m))}}return function(i){var r,a,s,o,l,c,u,d,f,h,p,y,m={point:g,lineStart:v,lineEnd:_,polygonStart:function(){i.polygonStart(),m.lineStart=E},polygonEnd:function(){i.polygonEnd(),m.lineStart=v}};function g(S,U){S=n(S,U),i.point(S[0],S[1])}function v(){d=NaN,m.point=b,i.lineStart()}function b(S,U){var R=sa([S,U]),N=n(S,U);t(d,f,u,h,p,y,d=N[0],f=N[1],u=S,h=R[0],p=R[1],y=R[2],Tx,i),i.point(d,f)}function _(){m.point=g,i.lineEnd()}function E(){v(),m.point=w,m.lineEnd=x}function w(S,U){b(r=S,U),a=d,s=f,o=h,l=p,c=y,m.point=b}function x(){t(d,f,u,h,p,y,a,s,r,o,l,c,Tx,i),m.lineEnd=_,_()}return m}}function iE(n){return Bh({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function rE(n,e,t,i,r){function a(s,o){return s*=i,o*=r,[e+n*s,t-n*o]}return a.invert=function(s,o){return[(s-e)/n*i,(t-o)/n*r]},a}function Cx(n,e,t,i,r,a){if(!a)return rE(n,e,t,i,r);var s=xt(a),o=mt(a),l=s*n,c=o*n,u=s/n,d=o/n,f=(o*t-s*e)/n,h=(o*e+s*t)/n;function p(y,m){return y*=i,m*=r,[l*y-c*m+e,t-c*y-l*m]}return p.invert=function(y,m){return[i*(u*y-d*m+f),r*(h-d*y-u*m)]},p}function aE(n){return sE(function(){return n})()}function sE(n){var e,t=150,i=480,r=250,a=0,s=0,o=0,l=0,c=0,u,d=0,f=1,h=1,p=null,y=_x,m=null,g,v,b,_=Th,E=.5,w,x,S,U,R;function N(C){return S(C[0]*jt,C[1]*jt)}function G(C){return C=S.invert(C[0],C[1]),C&&[C[0]*jn,C[1]*jn]}N.stream=function(C){return U&&R===C?U:U=nE(iE(u)(y(w(_(R=C)))))},N.preclip=function(C){return arguments.length?(y=C,p=void 0,P()):y},N.postclip=function(C){return arguments.length?(_=C,m=g=v=b=null,P()):_},N.clipAngle=function(C){return arguments.length?(y=+C?FT(p=C*jt):(p=null,_x),P()):p*jn},N.clipExtent=function(C){return arguments.length?(_=C==null?(m=g=v=b=null,Th):BT(m=+C[0][0],g=+C[0][1],v=+C[1][0],b=+C[1][1]),P()):m==null?null:[[m,g],[v,b]]},N.scale=function(C){return arguments.length?(t=+C,T()):t},N.translate=function(C){return arguments.length?(i=+C[0],r=+C[1],T()):[i,r]},N.center=function(C){return arguments.length?(a=C[0]%360*jt,s=C[1]%360*jt,T()):[a*jn,s*jn]},N.rotate=function(C){return arguments.length?(o=C[0]%360*jt,l=C[1]%360*jt,c=C.length>2?C[2]%360*jt:0,T()):[o*jn,l*jn,c*jn]},N.angle=function(C){return arguments.length?(d=C%360*jt,T()):d*jn},N.reflectX=function(C){return arguments.length?(f=C?-1:1,T()):f<0},N.reflectY=function(C){return arguments.length?(h=C?-1:1,T()):h<0},N.precision=function(C){return arguments.length?(w=Ex(x,E=C*C),P()):Ii(E)},N.fitExtent=function(C,k){return nv(N,C,k)},N.fitSize=function(C,k){return $T(N,C,k)},N.fitWidth=function(C,k){return jT(N,C,k)},N.fitHeight=function(C,k){return KT(N,C,k)};function T(){var C=Cx(t,0,0,f,h,d).apply(null,e(a,s)),k=Cx(t,i-C[0],r-C[1],f,h,d);return u=CT(o,l,c),x=wh(e,k),S=wh(u,x),w=Ex(x,E),P()}function P(){return U=R=null,N}return function(){return e=n.apply(this,arguments),N.invert=e.invert&&G,T()}}function iv(n){return function(e,t){var i=xt(e),r=xt(t),a=n(i*r);return a===1/0?[2,0]:[a*r*mt(e),a*mt(t)]}}function Ho(n){return function(e,t){var i=Ii(e*e+t*t),r=n(i),a=mt(r),s=xt(r);return[aa(e*a,i*s),Li(i&&t*a/i)]}}function cE(n,e){return[n,Lx(Ix((hn+e)/2))]}function Fh(n,e){return[n,e]}function rv(){return aE(Fh).scale(152.63)}function fE(n,e){var t=Li(Wu*mt(e)),i=t*t,r=i*i*i;return[n*xt(t)/(Wu*(Fo+3*ko*i+r*(7*Bo+9*Oo*i))),t*(Fo+ko*i+r*(Bo+Oo*i))]}function dE(n,e){var t=xt(e),i=xt(n)*t;return[t*mt(n)/i,mt(e)/i]}function hE(n,e){var t=e*e,i=t*t;return[n*(.8707-.131979*t+i*(-.013791+i*(.003971*t-.001529*i))),e*(1.007226+t*(.015085+i*(-.044475+.028874*t-.005916*i)))]}function pE(n,e){return[xt(e)*mt(n),mt(e)]}function mE(n,e){var t=xt(e),i=1+xt(n)*t;return[t*mt(n)/i,mt(e)/i]}function gE(n,e){return[Lx(Ix((hn+e)/2)),-n]}var Et,Rx,yt,hn,Iu,Pn,jn,jt,Pt,Go,aa,xt,Px,Lx,mt,ST,Ii,Ix,lx,cx,Nu,fx,Nx,Ux,_h,Sh,Mh,Qi,Vt,Rn,Wt,Gn,ia,kx,Bx,os,Uo,Ar,er,ji,_x,Po,Pu,Th,xh,Eh,qx,Xx,Ch,Rh,Ki,cs,ku,zo,Bu,Ou,Ph,Lh,Lo,zu,Vu,ss,Ih,Dh,Io,Zx,Jx,Ri,Pi,Kn,Nh,vh,Kx,Qx,Do,No,Vo,bx,Gu,wx,Ax,Hu,Tx,QT,nE,oE,lE,Fo,ko,Bo,Oo,Wu,uE,av=ge(()=>{ox();Et=1e-6,Rx=1e-12,yt=Math.PI,hn=yt/2,Iu=yt/4,Pn=yt*2,jn=180/yt,jt=yt/180,Pt=Math.abs,Go=Math.atan,aa=Math.atan2,xt=Math.cos,Px=Math.exp,Lx=Math.log,mt=Math.sin,ST=Math.sign||function(n){return n>0?1:n<0?-1:0},Ii=Math.sqrt,Ix=Math.tan;lx={Feature:function(n,e){Du(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)Du(t[i].geometry,e)}},cx={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){yh(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)yh(t[i],e,0)},Polygon:function(n,e){ux(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)ux(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)Du(t[i],e)}};Nu=new Cn,fx=new Cn,Qi={point:pn,lineStart:pn,lineEnd:pn,polygonStart:function(){Nu=new Cn,Qi.lineStart=MT,Qi.lineEnd=bT},polygonEnd:function(){var n=+Nu;fx.add(n<0?Pn+n:n),this.lineStart=this.lineEnd=this.point=pn},sphere:function(){fx.add(Pn)}};ji={point:bh,lineStart:dx,lineEnd:hx,polygonStart:function(){ji.point=zx,ji.lineStart=AT,ji.lineEnd=TT,Uo=new Cn,Qi.polygonStart()},polygonEnd:function(){Qi.polygonEnd(),ji.point=bh,ji.lineStart=dx,ji.lineEnd=hx,Nu<0?(Vt=-(Wt=180),Rn=-(Gn=90)):Uo>Et?Gn=90:Uo<-Et&&(Rn=-90),er[0]=Vt,er[1]=Wt},sphere:function(){Vt=-(Wt=180),Rn=-(Gn=90)}};Ah.invert=Ah;_x=Wx(function(){return!0},DT,UT,[-yt,-hn]);Po=1e9,Pu=-Po;Th=n=>n,xh=new Cn,Eh=new Cn,Ki={point:pn,lineStart:pn,lineEnd:pn,polygonStart:function(){Ki.lineStart=OT,Ki.lineEnd=VT},polygonEnd:function(){Ki.lineStart=Ki.lineEnd=Ki.point=pn,xh.add(Pt(Eh)),Eh=new Cn},result:function(){var n=xh/2;return xh=new Cn,n}};cs=1/0,ku=cs,zo=-cs,Bu=zo,Ou={point:GT,lineStart:pn,lineEnd:pn,polygonStart:pn,polygonEnd:pn,result:function(){var n=[[cs,ku],[zo,Bu]];return zo=Bu=-(ku=cs=1/0),n}};Ph=0,Lh=0,Lo=0,zu=0,Vu=0,ss=0,Ih=0,Dh=0,Io=0,Kn={point:oa,lineStart:Sx,lineEnd:Mx,polygonStart:function(){Kn.lineStart=qT,Kn.lineEnd=XT},polygonEnd:function(){Kn.point=oa,Kn.lineStart=Sx,Kn.lineEnd=Mx},result:function(){var n=Io?[Ih/Io,Dh/Io]:ss?[zu/ss,Vu/ss]:Lo?[Ph/Lo,Lh/Lo]:[NaN,NaN];return Ph=Lh=Lo=zu=Vu=ss=Ih=Dh=Io=0,n}};jx.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Pn);break}}},result:pn};Nh=new Cn,Vo={point:pn,lineStart:function(){Vo.point=ZT},lineEnd:function(){vh&&ev(Kx,Qx),Vo.point=pn},polygonStart:function(){vh=!0},polygonEnd:function(){vh=null},result:function(){var n=+Nh;return Nh=new Cn,n}};Hu=class{constructor(e){this._append=e==null?tv:JT(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==wx||this._append!==Gu){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,wx=i,Gu=this._append,Ax=this._,this._=r}this._+=Ax;break}}}result(){let e=this._;return this._="",e.length?e:null}};Uh.prototype={constructor:Uh,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};Tx=16,QT=xt(30*jt);nE=Bh({point:function(n,e){this.stream.point(n*jt,e*jt)}});oE=iv(function(n){return Ii(2/(1+n))});oE.invert=Ho(function(n){return 2*Li(n/2)});lE=iv(function(n){return(n=Dx(n))&&n/mt(n)});lE.invert=Ho(function(n){return n});cE.invert=function(n,e){return[n,2*Go(Px(e))-hn]};Fh.invert=Fh;Fo=1.340264,ko=-.081106,Bo=893e-6,Oo=.003796,Wu=Ii(3)/2,uE=12;fE.invert=function(n,e){for(var t=e,i=t*t,r=i*i*i,a=0,s,o,l;a<uE&&(o=t*(Fo+ko*i+r*(Bo+Oo*i))-e,l=Fo+3*ko*i+r*(7*Bo+9*Oo*i),t-=s=o/l,i=t*t,r=i*i*i,!(Pt(s)<Rx));++a);return[Wu*n*(Fo+3*ko*i+r*(7*Bo+9*Oo*i))/xt(t),Li(mt(t)/Wu)]};dE.invert=Ho(Go);hE.invert=function(n,e){var t=e,i=25,r;do{var a=t*t,s=a*a;t-=r=(t*(1.007226+a*(.015085+s*(-.044475+.028874*a-.005916*s)))-e)/(1.007226+a*(.015085*3+s*(-.044475*7+.028874*9*a-.005916*11*s)))}while(Pt(r)>Et&&--i>0);return[n/(.8707+(a=t*t)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),t]};pE.invert=Ho(Li);mE.invert=Ho(function(n){return 2*Go(n)});gE.invert=function(n,e){return[-e,2*Go(Px(n))-hn]}});async function sv(n,e,t,i){let r=await fetch("/world.json").then(B=>B.json()),a=uh(r,r.objects.countries).features,s=matchMedia("(prefers-reduced-motion: reduce)"),o=s.matches,l=innerWidth<650?2048:4096,c=document.createElement("canvas");c.width=l,c.height=l/2;let u=c.getContext("2d",{willReadFrequently:!0}),d=kh(rv().scale(l/(2*Math.PI)).translate([l/2,l/4]),u),f=Object.keys(e),h=Object.fromEntries(f.map(B=>[e[B][2],B])),p={};a.forEach(B=>{let H=h[B.id]||{Kosovo:"XK",France:"FR",Norway:"NO"}[B.properties.name];H&&(p[H]=B,u.fillStyle="rgb("+(f.indexOf(H)+1)+",0,0)",u.beginPath(),d(B),u.fill())});let y=c.cloneNode(),m=y.getContext("2d"),g=kh(d.projection(),m),v=new Yr(y);function b(B){m.fillStyle="#000",m.fillRect(0,0,l,l/2);for(let[H,ne]of Object.entries(p))m.beginPath(),g(ne),m.fillStyle=H===B?"#ff0080":"#ff0000",m.fill(),m.strokeStyle="#ff9900",m.lineWidth=l/5700,m.stroke();p[B]&&(m.beginPath(),g(p[B]),m.lineWidth=3,m.strokeStyle="#ffffff",m.stroke()),v.needsUpdate=!0}b("");let _;try{_=new ts({alpha:!0,antialias:!0})}catch{return n.innerHTML='<button id="fallback">Browse countries \xB7 3D unavailable</button>',n.firstChild.onclick=()=>t("list"),()=>{}}let E=new Wr,w=new Jr(-1,1,1,-1,.01,30);w.position.z=10;let x=new lo,S=new Set,U=0,R=[],N="",G=!1,T={reveal:{value:1},sunDir:{value:new O(1,0,0)},night:{value:x.load("/night.jpg",()=>ce=!0)},land:{value:v},heightMap:{value:x.load("/height.jpg",()=>ce=!0)},photo:{value:x.load("/earth.jpg",()=>ce=!0)},mode:{value:0}},P=new $n({uniforms:T,vertexShader:`
 varying vec2 v;varying vec3 n;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;varying vec3 n;
 uniform sampler2D land,heightMap,photo,night;uniform vec3 sunDir;uniform float mode,reveal;
 void main(){
 vec3 m=texture2D(land,v).rgb;
 float h=texture2D(heightMap,v).r;
 float relief=clamp((h-texture2D(heightMap,v+vec2(-.001,.001)).r)*3.,-.35,.35);
 vec3 sun=normalize(sunDir);
 vec3 N=normalize(n);
 vec3 dx=dFdx(N),dy=dFdy(N);
 vec3 terrain=normalize(N-clamp(dFdx(h)*8.,-.4,.4)*normalize(dx)-clamp(dFdy(h)*8.,-.4,.4)*normalize(dy));
 float light=dot(normalize(mix(N,terrain,m.r)),sun);
 float sheen=pow(max(dot(N,normalize(sun+vec3(0.,0.,1.))),0.),34.);
 
 float edge=1.-max(n.z,0.);
 vec2 grid=v*vec2(540.,270.);
 float dots=1.-smoothstep(.14,.29,length(fract(grid)-.5));
 float fade=1.-smoothstep(.45,1.25,length(fwidth(grid)));
 vec3 earth=texture2D(photo,v).rgb;
 vec3 dark=texture2D(night,v).rgb;
 float dusk=smoothstep(-.17,.26,light);
 vec3 lamps=max(dark-vec3(.07,.10,.15),vec3(0.))*vec3(1.45,1.27,1.1);
 vec3 water=vec3(.002,.043,.05)+vec3(.018,.2,.21)*max(0.,light);
 float lum=dot(earth,vec3(.27,.6,.13));
 vec3 landTint=vec3(.025,.30,.19)+vec3(.33,.60,.47)*(lum*.85+relief*.8+h*.32);
 vec3 afterDark=mix(vec3(.006,.042,.056),vec3(.035,.146,.139)+lum*.084,m.r)+lamps;
 vec3 col=mix(afterDark,mix(water,landTint,m.r)*(.63+.52*max(light,0.)),dusk);
 if(mode==1.) col=mix(water,vec3(.09,.27,.19)+vec3(.64,.63,.41)*(h+relief*1.8)+lum*.27,m.r)*(.88+.23*light);
 if(mode==2.) col=mix(afterDark,earth*(.92+.25*light)+relief*.3,dusk);
 if(mode==5.) col=afterDark+lamps*.36;
 if(mode==4.) col=mix(vec3(.006,.043,.045),vec3(.028,.14,.10)+lum*.07,m.r);
 vec2 lines=v*vec2(24.,12.);
 vec2 q=abs(fract(lines+.5)-.5)/max(fwidth(lines),vec2(.00001));
 float wire=1.-smoothstep(.15,1.,min(q.x,q.y));
 if(mode==0.)col+=vec3(.01,.048,.045)*wire;
 if(mode==3.)col=vec3(.001,.024,.018)+vec3(.08,.74,.38)*(dots*fade*m.r*.7+wire*.36+m.r*.10);
 if(mode<3.)col+=vec3(.19,.43,.46)*sheen*(1.-m.r);
 col+=m.g*vec3(.15,.56,.37)*(mode==2.?.22:1.)+m.b*vec3(.33,.6,.18);
 col+=vec3(.012,.27,.19)*pow(edge,2.3)+vec3(.43,.98,.69)*pow(edge,11.);
 // Raking light over the North Atlantic, then blend back into live daylight.
 if(reveal<1.){
  float ignite=smoothstep(.0,.28,reveal);
  float spread=smoothstep(.1,.5,reveal);
  float facing=dot(terrain,vec3(-.66,.75,0.));
  float dawn=smoothstep(.58,1.,facing);
  float rim=pow(edge,8.);
  float arc=pow(max(dot(N,vec3(-.66,.75,0.)),0.),10.);
  vec3 ice=vec3(.22,1.,.75);
  vec3 surface=vec3(.006,.022,.024)+vec3(.085,.22,.20)*m.r*(.25+lum+relief);
  float lights=dot(dark,vec3(.299,.587,.114));
  surface+=vec3(.39,1.,.88)*smoothstep(.105,.86,lights);
  surface+=dawn*(.24+.95*lum+.2*m.r)*ice;
  vec3 opening=surface*spread+ice*rim*(.12+.14*spread+arc*1.9)*(.34+.66*ignite);
  opening+=ice*pow(edge,2.4)*(.018+.86*arc)*ignite;
  col=mix(opening,col,smoothstep(.64,1.,reveal));
 }
 gl_FragColor=vec4(col,1.);
 }`}),C=new fn(new ao(1,192,128).rotateY(-Math.PI/2),P);E.add(C);let k=document.createElement("canvas"),F=k.getContext("2d");n.append(_.domElement,k);let W,V,$,le=23,Te=24,ze=1,J=[23,24,1],ce=!0,Fe={},Xe=new Set,Ee=!1,Ve="",At=!1,Ze=[],nt=0,Ke=n.closest("#hero"),re=n.previousElementSibling,ue=!o&&!Ke.inert&&!Ke.classList.contains("war"),he=0,De=0,_e=document.createElement("span");_e.className="sunrise",_e.setAttribute("aria-hidden","true");function Je(){ue&&(ue=!1,ce=!0,T.reveal.value=1,Ke.classList.remove("revealing"),Ke.style.removeProperty("--arrival"),_e.remove(),W&&V&&ie(),document.removeEventListener("pointerdown",Je,!0),document.removeEventListener("keydown",Je,!0),document.removeEventListener("wheel",Je,!0))}ue&&(Ke.classList.add("revealing"),n.append(_e),document.addEventListener("pointerdown",Je,!0),document.addEventListener("keydown",Je,!0),document.addEventListener("wheel",Je,{capture:!0,passive:!0}));let ke=new Map;function ot({only:B,pins:H}){Ee=B;for(let[ne,xe]of ke)H.has(ne)||(xe.remove(),ke.delete(ne));for(let[ne,xe]of H){let D=ke.get(ne);if(!D){D=document.createElement("button"),D.className="bankPin",D.dataset.country=ne,D.hidden=!0,D.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>',D.onclick=Q=>{Q.stopPropagation(),i(),t(ne,!0)};for(let Q of["pointerdown","pointermove","pointerup","keydown"])D.addEventListener(Q,fe=>{fe.stopPropagation(),i()});n.append(D),ke.set(ne,D)}let j=xe.split(" \xB7 ")[0].split(/ +/).filter(Q=>/^[A-Z]/.test(Q)).slice(0,2).map(Q=>Q[0]).join("");D.dataset.monogram=j||ne,D.classList.toggle("fresh",Xe.has(ne)),D.classList.toggle("burst",S.has(ne)),D.setAttribute("aria-label",xe),D.dataset.hint=xe}}function ut(){let B=[],H=new Set,ne=W<450?12:14;for(let[xe,D,j]of Ze.filter(Q=>ke.has(Q[2])).reverse()){if(xe<0||xe>W||D<0||D>V)continue;let Q=ke.get(j),fe=1/0,ye,Me;for(let We of Ee?[0,29,45,61]:[24,34,45,58,74]){for(let se=0;se<(We?16:1);se++){let qe=(se-4)*Math.PI/8,Ae=xe+We*Math.cos(qe),me=D+We*Math.sin(qe);if(Ae<ne+2||Ae>W-ne-2||me<V*.04+ne||me>V*.96-ne||me<64&&Math.abs(Ae-W/2)<Math.min(195,W*.38)&&W>460||Ae>W*.96-52&&me>V*.89-235&&me<V*.89+20||N&&ze>2&&Math.abs(Ae-W/2)<90&&Math.abs(me-V/2+46)<18||B.some(([at,St])=>(at-Ae)**2+(St-me)**2<(ne*2+3)**2))continue;let Be=We+se*.05;if(!Ee)for(let[at,St]of Ze){let wn=(Ae-at)**2+(me-St)**2;wn<(ne+6)**2?Be+=60:wn<(ne+9)**2&&(Be+=8)}Be<fe&&(fe=Be,ye=Ae,Me=me)}if(fe<We+6)break}ye!==void 0&&(B.push([ye,Me]),H.add(j),Q.hidden=!1,Q.style.transform="translate3d("+Math.round(ye)+"px,"+Math.round(Me)+"px,0) translate(-50%,-50%)",Math.hypot(ye-xe,Me-D)>ne&&(F.beginPath(),F.moveTo(xe,D),F.lineTo(ye,Me),F.strokeStyle="#87ffb4b5",F.stroke()))}for(let[xe,D]of ke)H.has(xe)||(D.hidden=!0)}let X=Math.min(devicePixelRatio,2),L,ae,ee,Re;function ie(){W=n.clientWidth,V=n.clientHeight,$=Math.min(W*.463,V*.46),Re=ue&&innerWidth>940;let B=Ke.getBoundingClientRect(),H=n.getBoundingClientRect();ee=ue&&!Re?Math.min(48,Math.round(H.top-B.top)):0,L=ue?Math.ceil(B.right-H.left):W,ae=ue?Math.ceil(Math.min(B.bottom-H.top,V+80))+ee:V,_.domElement.style.top=-ee+"px",_.setPixelRatio(X),_.setSize(L,ae),k.width=W*X,k.height=V*X,F.setTransform(X,0,0,X,0,0),ce=!0}new ResizeObserver(ie).observe(n);let be=B=>B*B*(3-2*B),Se=Math.PI/180,pe=(B,H,ne)=>Math.min(ne,Math.max(H,B)),I=B=>new O().setFromSphericalCoords(1,(90-e[B][3])*Se,e[B][4]*Se);function M(B){if(requestAnimationFrame(M),!W||!V||document.hidden||((B-U>3e4||!U)&&(U=B,ce=!0),ue&&(Ke.inert||Ke.classList.contains("war")||s.matches)&&Je(),At&&!Ke.inert&&!q.size&&(J[1]+=Math.min(60,B-nt)*.002,ce=!0),nt=B,!ce))return;let H=o?1:.097,ne=((J[1]-Te)%360+540)%360-180;le+=(J[0]-le)*H,Te+=ne*H,ze+=(J[2]-ze)*H,ce=Math.abs(J[0]-le)+Math.abs(ne)+Math.abs(J[2]-ze)>.001;let xe=he?pe((B-he)/2650,0,1):0;ue&&xe>=1&&Je();let D=W/2,j=V/2,Q=$*(Ke.inert?1:ze),fe=le,ye=Te;if(ue){let qe=be(pe((xe-.04)/.96,0,1)),Ae=xe*(1.52-.52*xe),me=Re?Math.min(.82*V,.49*Ke.clientWidth):V*.73,Be=Math.max($*1.48,Math.min(me,W*.99)),at=Re?W*.34:W*.15;Q=Be+(Q-Be)*qe,D=(at+Be)*(1-qe)+D*qe,j=(Be+V*.008-ee)*(1-qe)+j*qe,ye=Te-91*(1-Ae),fe=le+6*(1-Ae),T.reveal.value=xe;let St=be(pe(xe/.22,0,1))*(1-be(pe((xe-.52)/.43,0,1)));_e.style.left=D-.66*Q+"px",_e.style.top=j-.7513*Q+"px",_e.style.opacity=String(1.12*St+.18*(1-xe)),Ke.style.setProperty("--arrival",be(pe((xe-.77)/.23,0,1))),ce=!0}C.rotation.set(fe*Se,-ye*Se,0,"XYZ");let Me=Date.now(),We=Me/864e5,se=23.44*Math.sin((Me-Date.UTC(new Date(Me).getUTCFullYear(),2,20))/864e5/365.2422*2*Math.PI);if(T.sunDir.value.setFromSphericalCoords(1,(90-se)*Se,(.5-We%1)*Math.PI*2).applyQuaternion(C.quaternion),re.style.width=re.style.height=2*Q+"px",re.style.opacity=(ue?be(pe((xe-.78)/.22,0,1)):1)*Math.max(0,1-Math.abs(Q/$-1)*12),Object.assign(w,{left:-D/Q,right:(L-D)/Q,top:(j+ee)/Q,bottom:(j+ee-ae)/Q}),w.updateProjectionMatrix(),_.render(E,w),n.classList.add("painted"),F.clearRect(0,0,W,V),Ze=[],ue&&!he&&T.photo.value.image&&T.night.value.image&&(he=performance.now()),ue&&!he&&!De&&(De=performance.now()),ue&&!he&&B-De>400&&(he=B),!(Ke.inert||ue)){F.save();for(let[qe,Ae]of R){let me=I(qe),Be=I(Ae);F.beginPath();let at=!1;for(let St=0;St<=48;St++){let wn=St/48,In=me.clone().lerp(Be,wn).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*wn)).applyQuaternion(C.quaternion);if(In.z<0){at=!1;continue}F[at?"lineTo":"moveTo"](W/2+In.x*Q,V/2-In.y*Q),at=!0}F.setLineDash([4,4]),F.strokeStyle="#ffcf81",F.lineWidth=1.6,F.stroke()}if(F.restore(),N&&Xn[N]){let[qe,Ae,me]=Xn[N],Be=new O().setFromSphericalCoords(1,(90-Ae)*Se,me*Se).applyQuaternion(C.quaternion),at=W/2+Be.x*Q,St=V/2-Be.y*Q;Be.z>0&&ze>2&&(F.save(),F.fillStyle="#ceffdc",F.fillRect(at-3,St-3,6,6),F.font="bold 12px monospace",F.textAlign="center",F.shadowColor="#000",F.shadowBlur=4,F.fillText(qe+" \xB7 capital",at,St-42),F.restore())}for(let[qe,Ae]of Object.entries(Fe).sort((me,Be)=>me[1]-Be[1])){let In=function(pi,mi,Bi){F.beginPath(),F.arc(Be,at,pi,0,Math.PI*2),Bi?(F.strokeStyle=mi,F.stroke()):(F.fillStyle=mi,F.fill())};if(!e[qe])continue;let me=I(qe).applyQuaternion(C.quaternion);if(me.z<.04)continue;let Be=W/2+me.x*Q,at=V/2-me.y*Q;if(Be<-30||Be>W+30||at<-30||at>V+30)continue;Ze.push([Be,at,qe]);let St=(Ae>=25?5:Ae>=10?3.7:Ae>=4?2.7:1.8)*(W<450?.8:1);if(G){let pi=Math.min(110,23+Math.sqrt(Ae)*13),mi=F.createRadialGradient(Be,at,0,Be,at,pi);mi.addColorStop(0,Ae>3?"#ff512acc":"#ffd968bd"),mi.addColorStop(.36,Ae>3?"#ff88288c":"#98fe6261"),mi.addColorStop(1,"#2ced7900"),F.fillStyle=mi,F.fillRect(Be-pi,at-pi,pi*2,pi*2)}let wn=Ae>=25?"#ff7543":Ae>=10?"#ffdc63":Ae>=4?"#adff70":"#5de5b4",va=F.createRadialGradient(Be,at,0,Be,at,St*5);va.addColorStop(0,wn+"ec"),va.addColorStop(.25,wn+"80"),va.addColorStop(1,wn+"00"),In(St*5,va),(Ae>=10||Ve===qe)&&In(St*2.6,Ve===qe?"white":wn+"d0",!0),Xe.has(qe)&&In(Math.max(10,St*3.5),"#a7ffcf",!0),In(St,wn),In(St*.51,"#fff6db")}ut()}}let q=new Map;requestAnimationFrame(M);function oe(B){let H=n.getBoundingClientRect(),ne=B.clientX-H.left,xe=B.clientY-H.top,D=Ze.map(([Me,We,se])=>[Math.hypot(Me-ne,We-xe),se]).sort((Me,We)=>Me[0]-We[0])[0];if(D?.[0]<(Ee?12:7))return D[1];let j=(ne-W/2)/($*ze),Q=(V/2-xe)/($*ze),fe=1-j*j-Q*Q;if(fe<0)return;let ye=new O(j,Q,Math.sqrt(fe)).applyQuaternion(C.quaternion.clone().invert());return f[u.getImageData(l*(.5+Math.atan2(ye.x,ye.z)/(2*Math.PI)),l*(.25-Math.asin(ye.y)/(2*Math.PI)),1,1).data[0]-1]}let te=!1,we=0,Ce=()=>{let[B,H]=[...q.values()];return Math.hypot(B.clientX-H.clientX,B.clientY-H.clientY)};return n.onpointerdown=B=>{n.setPointerCapture(B.pointerId),q.set(B.pointerId,B),te=q.size>1,te&&(we=Ce()),i()},n.onpointermove=B=>{let H=q.get(B.pointerId);if(!H){i(oe(B),B);return}if(q.set(B.pointerId,B),q.size===2){let ne=Ce();J[2]=pe(J[2]*ne/(we||1),.7,20),we=ne}else{let ne=65/($*ze);J[1]-=(B.clientX-H.clientX)*ne,J[0]=pe(J[0]+(B.clientY-H.clientY)*ne,-89,89),Math.hypot(B.clientX-H.clientX,B.clientY-H.clientY)>1&&(te=!0)}ce=!0},n.onpointerup=B=>{q.delete(B.pointerId),!te&&oe(B)&&t(oe(B))},n.onpointercancel=B=>q.delete(B.pointerId),n.onpointerleave=()=>i(),n.addEventListener("wheel",B=>{(B.ctrlKey||B.shiftKey||document.fullscreenElement)&&(B.preventDefault(),J[2]=pe(J[2]*Math.exp(-B.deltaY*.003),.7,20),ce=!0)},{passive:!1}),n.onkeydown=B=>{let H=B.key;if(H==="Enter")return B.preventDefault(),t("list");H.startsWith("Arrow")&&(B.preventDefault(),J[1]+=H==="ArrowRight"?10:H==="ArrowLeft"?-10:0,J[0]=pe(J[0]+(H==="ArrowUp"?10:H==="ArrowDown"?-10:0),-89,89),ce=!0)},(B,H)=>{if(B==="links"&&(R=H),B==="fly"&&e[H]&&(N=Xn[H]?H:"",J=N?[Xn[H][1],Xn[H][2],4.25]:[e[H][3],e[H][4],2.15]),B==="capital"&&Xn[H]&&(N=H,J=[Xn[H][1],Xn[H][2],13]),(B==="focus"||B==="spin"&&H)&&(N=""),B==="mode"&&(G=H===4),B==="data"&&(Fe=H),B==="burst"){S=H;for(let[ne,xe]of ke)xe.classList.toggle("burst",S.has(ne))}if(B==="recent"&&(Xe=H),B==="banks"&&ot(H),B==="mode"&&(T.mode.value=H),B==="zoom"&&(J[2]=pe(J[2]*H,.7,20)),B==="spin"&&(At=H),B==="focus"&&(Ve=H,b(Ve),J=[23,24,1],e[Ve])){let ne=3;if(p[Ve]){let[[xe,D],[j,Q]]=Vx(p[Ve]);ne=Math.max(Q-D,(j-xe+360)%360*Math.cos(e[Ve][3]*Se))}J=[e[Ve][3],e[Ve][4],pe(58/ne,1.25,17)]}ce=!0}}var ov=ge(()=>{Tf();Ro();nx();av()});var cv,lv=ge(()=>{cv=[{id:"B_wa",org:"Western Alliance Bank",c:["US"],cat:"Data breach",impact:"The bank disclosed exposure of customer information through a file transfer tool.",confidence:"Reported",aliases:[],records:"Nearly 22,000 customers",loss:"",articles:[{title:"Western Alliance Bank \xB7 Data breach",source:"The Record",date:"2025-03-18T18:00:03.000Z",link:"https://therecord.media/western-alliance-bank-data-breach"},{title:"Western Alliance Bank Discloses Data Breach Linked to Cleo Hack",source:"SecurityWeek",date:"2025-03-18T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdVIyblBtX0ZIWDU1SEtucFk3ZWhoMXA4SnZfaGZndWN4Qm1ZU3I4QTlZdWFiNkNFMkhZanF6akVTU1VGQlVlVnRuSFBqUDB6a09weHZfWEVzU0ZPQ1hFM0JWV3BFcGZHT3k4clIwRmZFWXIzTEhkenNYSDA4M29SaTIzUmVYaFY1UElGMnhhSkJkNE5mcFRiQw"},{title:"Western Alliance Bank Discloses Data Breach Impacting Nearly 22,000 Customers",source:"Bitdefender",date:"2025-03-19T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPZVhWSG1vMWZFU2FYclZIUnBTTmlSMlFheS1TT3h6V1hEaXl3eUhNSmFMb085cUgzdDJYNHdHVGlYTlhYa1UyYWVGQXVlQnRlT2o3UEdKdkNnZXY4OUp6ZUEzeUZhR0FlS0VpeHNjY1JHczZvelZPMTY5SDZ1emRURWdwYU9lUHZGNXVIdm5sSEhpaE8zdGF5Q3V6NXJIMTJxVnFhQl9GNTE2VS0zb3VqUHVCOWswVkxDYldtVXpJMG9tc2J3UUhfdWU3VQ"}]},{id:"B_sepah",org:"Bank Sepah",c:["IR"],cat:"Disruption",impact:"Card payments and withdrawals were disrupted. Predatory Sparrow claimed responsibility.",confidence:"Reported",aliases:["sepah bank"],records:"",loss:"",articles:[{title:"Bank Sepah \xB7 Disruption",source:"The Record",date:"2025-06-17T11:49:44.000Z",link:"https://therecord.media/pro-israel-hackers-claim-attack-on-iranian-bank"}],group:"predatory sparrow"},{id:"B_iran",org:"Iranian banks",c:["IR"],cat:"Disruption",impact:"Iran says card-based banking hit by cyberattack on three lenders",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Iran says card-based banking hit by cyberattack on three lenders",source:"Reuters",date:"2026-06-23T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMitgFBVV95cUxNRHhTemlqM2FLbkZLRG9tYmpfMVBxREt3dGF3QUNuOE9xLWF5U1A4bXYyVmc1OW1VbmtvZld3d21VNG5wYkRXYzAtRVl5QkN3eDBuc3NDRE54RVpFNUlfRW5lWWYxTWhDRDYtMUtYR1FYYURuclhRZndvMlRlRkl3M0EzYXpjS1c3SVhrcHZaNzdqNjVvUktlUkFKV3d3czRTcWFuZ2VtLWQ0SV9OYUdMMmdMdnpVdw"}]},{id:"B_baroda",org:"Bank of Baroda",c:["IN"],cat:"Intrusion",impact:"Employee email was compromised. Access to core banking systems was not confirmed.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Bank of Baroda \xB7 Intrusion",source:"The Record",date:"2026-07-28T14:46:04.000Z",link:"https://therecord.media/india-bank-of-baroda-reports-cybersecurity-incident"}]},{id:"B_korea",org:"South Korean banks",c:["KR"],cat:"Intrusion",impact:"Officials investigated a campaign across multiple institutions.",confidence:"Reported",aliases:[],records:"At least 68,000 people",loss:"",articles:[{title:"South Korean banks \xB7 Intrusion",source:"The Record",date:"2026-10-06T15:33:03.000Z",link:"https://therecord.media/south-korean-bank-hacks-ai-agents"}],ai:"South Korean officials suspected AI agents in the campaign."},{id:"B_jan",org:"Janata Bank",c:["BD"],cat:"Disruption",impact:"Janata Bank website hit by cyberattack despite being taken offline",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Janata Bank website hit by cyberattack despite being taken offline",source:"Prothom Alo English",date:"2026-10-25T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1UNkhuY2UxUHFoZVNwTi1rb0pmTzlqQXFJUjdnQjZaUFBnd2hqR2pDYTdJaE4wZVNoOW55YXJsSmlvY1JOX0Y5RTMyaDlEZzFZdTg2StIBYkFVX3lxTE1CVDdaRnltM1dmbTBKUEg1T0gySHNSV1dWNkRaVTJQTDZGTVlDenJMRk9ZY2tUTUVHU2IyekZ3dEVyc1JVZ1hFY2k0dUhKM1FCQVQxSWJtYmVwYmpXbGpBT0dR"}]},{id:"B_arkea",org:"Cr\xE9dit Mutuel Ark\xE9a",c:["FR"],cat:"Intrusion",impact:"Unauthorized transfers affected the bank\u2019s own account. The bank reported no access to customer accounts.",confidence:"Reported",aliases:["arkea"],records:"",loss:"\u20AC100 million reported missing initially. Final loss unknown.",articles:[{title:"Cr\xE9dit Mutuel Ark\xE9a \xB7 Intrusion",source:"The Record",date:"2026-11-04T19:01:55.000Z",link:"https://therecord.media/french-bank-confirms-cyber-heist"},{title:"French bank Credit Mutuel Arkea says \u20AC100 million missing after cyberattack",source:"Reuters",date:"2026-11-05T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMixgFBVV95cUxObnU2SlpvVWVvS09oNFhpM25OcnhQeDhHLVF5SC1HSjZSY2dUMVZ1eFlyX1J6OGxyQVctbVRGRnF6X2luaFhnZVlaTmRnaTl3MXd2YnVONS1fbFZhQ2xBUFZmR3JETFQwTWh6cjF1Ty0yMjFlTjRDN2QwVzFFekhPZTMwY19la3QxdldNUUhFbFVoRjNtOXdFSTNlMzBHRU1JRnlaWUxUY01RVHUyeTUtYjZDSDhPUjFlOXcwV3B5Nkkzakh0c1E"},{link:"https://gbhackers.com/french-bank-credit-mutuel-arkea-cyberattack/",source:"GBHackers News",title:"French Bank Cr\xE9dit Mutuel Ark\xE9a Cyberattack Losses Could Reach \u20AC220 Million",date:"2026-12-23T11:15:56.000Z",seen:"2026-12-24T01:07:49.485Z"}],money:["EUR",1e8]},{id:"B_ghana",org:"Ghanaian banks",c:["GH"],cat:"Disruption",impact:"The central bank reported disruptions across financial institutions.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Ghanaian banks \xB7 Disruption",source:"The Record",date:"2026-11-30T21:17:39.000Z",link:"https://therecord.media/ghana-cyberattack-financial-system"}]},{id:"B_bred",org:"BRED Banque Populaire",c:["FR"],cat:"Data breach",impact:"Customer identifiers and IBANs were exposed. The bank restricted online access.",confidence:"Reported",aliases:[],records:"Fewer than 3% of 1.7 million customers",loss:"",articles:[{title:"BRED Banque Populaire \xB7 Data breach",source:"The Record",date:"2026-12-03T16:14:20.000Z",link:"https://therecord.media/france-cyberattack-bred-breach"}]},{id:"B_nab",org:"National Australia Bank",c:["AU"],cat:"Disruption",impact:"National Australia Bank says cyberattack disrupts banking services",confidence:"Reported",aliases:["nab"],records:"",loss:"",articles:[{title:"National Australia Bank says cyberattack disrupts banking services",source:"Reuters",date:"2026-12-09T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPeUtYLUUxajZRWmZYSlRRcHUyd0tXbXpTUEQwSFJFc2FjRVFWZUdBd1NsNmNYYVhjQWxfQ2YyT3A4d3JKNUowd2lGUHhXNTM1ODZ1ZHF0UW9QQS1jUnpzZzZJUjliV0dWd3FXNXMyREtvNTJaWi1TckV3bWIzTkdzU0lSMmt4ajk5UUVZekdMVF9GZmtjeVQ4cFBtMUdxR3JYMm9uSVlyZU1sS2hhMEVxTWJLS0pOZUlKdXJ6YVlQRFpsRXZaaXplMXpRdw"}]},{id:"B_ibc",org:"International Bank of Commerce",c:["US"],cat:"Data theft",impact:"The bank reported theft of customer account details and Social Security numbers.",confidence:"Reported",aliases:["ibc bank"],records:"",loss:"",articles:[{title:"International Bank of Commerce \xB7 Data theft",source:"The Record",date:"2026-12-09T17:32:48.000Z",link:"https://therecord.media/texas-bank-cyberattack-ransomware"}]},{id:"B_hunt",org:"Huntington Bank",c:["US"],cat:"Intrusion",impact:"Huntington investigates claim that hackers breached systems",confidence:"Claim",aliases:["huntington"],records:"",loss:"",articles:[{title:"Huntington investigates claim that hackers breached systems",source:"American Banker",date:"2026-12-11T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOQXdXbk1Sb3lTNjlTbjQyWmpVSUl5Q3BpRUNtMDhxMlB2eUpablBtOTlaSmRycFB2S1hCM3FhYUNXaW05eGJtMExINUFsWXJ5N0Z4WVpIVmdiS3RKUUVEeHlGNkxvTk9YbGEtVXNGVndzQ1dXMk9nMGRkQnR2cXBMRzVFYXMxc25La2tCYTRTRmd5WVp0SHNBNnlwcw"},{title:"Investigation into cyber \u2018incident\u2019 at Huntington is ongoing, bank says",source:"Crain's Cleveland Business",date:"2026-12-14T19:34:00.000Z",link:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObWI1NEtYYWZWV0IwSEVVdGhpU3ZWdHVSWk9nT1hiNGF2bUlMV0d3N1MtbWVtZFk3UjVybUtTT0FEOWF6b0loMDhTbFNOTVBfN05YOVNldWNsS0tmMTdjUWNtM3ZkcmdhcGdqT015b0hQSHZLbVA2cTRkQjdsMU1CM2o1TVYtRHNJcFIzeWo4SWhnUW5keV9j"}]},{id:"B_art",org:"Artea Bank",c:["LT"],cat:"Data breach",impact:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",confidence:"Reported",aliases:[],records:"25,000 customers reported",loss:"",articles:[{title:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",source:"Anadolu Ajans\u0131",date:"2026-12-14T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQWmxrSko0RWFzSXZzMEt5MXlwQllmTWtjdEh4OWk0enROczFFeXdJZzhENGhNN2pYb1NjVHo0OG1rZlNDVjdfT3Q5bjNfMDRTMUVaM1JjbzY4aHRDb1I0em5qYTB4MnM1VkhJV0N1UEx5OUh2OEZJeWR4a2pzbno5TnlGOWttVV9rUVR2LWlxcFh1UFJiS0dRcWFyY1kwTjhCQXNsa240ZHNoQjYyallQd082aw"}]},{id:"B_buck",org:"Buckeye State Bank",c:["US"],cat:"Data breach",impact:"Buckeye State Bank Data Breach Exposes Social Security Numbers",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Buckeye State Bank Data Breach Exposes Social Security Numbers",source:"Claim Depot",date:"2026-12-18T18:37:54.000Z",link:"https://news.google.com/rss/articles/CBMic0FVX3lxTE5ETld6YlJKbFhTMWxVamFPNGgxWWpwcWtkSmZGUmpSZnR3ZWZraWtPcjZoNzFxWGpVWjc0N1FNUEdqbGMzM1JrUHhzRTRFMF93em83V1cydXhmQl9CdlJCS0NzaFNZWWVHQkhMLVRzX0d2MVU"}]},{id:"B_amp",org:"AMP Bank",c:["AU"],cat:"Data breach",impact:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",source:"Yahoo Finance Australia",date:"2026-12-18T05:37:00.000Z",link:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPbTBkLWwyb0o5Z3BmcUVXZ3RfM1NmTDRtLTVyMFhxYS00cXMtYnF3VTI4cm5RMjlHc0g2YTdNdTVoVHd3LVRnMUdRMEdvOTlncmc4emYtYXIxUHpvRGkzWENrY1pMcnZBWWZIZjBjaGdyUF9YdW5OZFFlMlU0SHJ6aUVmYTcyYXZiU1pJ"}]},{id:"B_maha",org:"Bank of Maharashtra",c:["IN"],cat:"Intrusion",impact:"Investigators reported funds frozen and a partial return to the BCCI. Frozen funds do not establish the final recovery.",confidence:"Reported",aliases:[],records:"",loss:"\u20B992.54 crore alleged theft \xB7 \u20B917 crore frozen",articles:[{title:"Bank of Maharashtra \xB7 Intrusion",source:"The Indian Express",date:"2026-12-20T09:34:56.000Z",link:"https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/"},{title:"IP addresses used in Bank of Maharashtra cyberattack flagged a month ago: Probe",source:"The Indian Express",date:"2026-12-23T01:49:38.000Z",link:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOOUxkbUd4QzRNd1lQVkV6TW5sZHBzdW5Pdkk3WTc2RFcwQjh0YlkzQXhSWi14eW5neV9wTW92cTEwOENDVVpuMFh5QnVQa3FRYVBRcEs3enJlY0hJdkg0QzBHR1ZEcHFsTld2YzVxVjFEMHJ3OHhFRlo4TGhjWW1MNDRVbmtSS1NTb2R4TWlaWE85eGh0ZFFaUGd1YW1OVEczbVgzSWF0TWU1N19qeG5IYlNnOGpGUktwRkJxRDdYNC1sSHVtY1pJaDR0SzF1SV9wQnRHUjEtSdIB3gFBVV95cUxPSDF3dzRSUTdxUUF1aUF3N0U5QVpRaXJzNDgwR2JpalBuSEVBaDNfN1pwa1lub0Fuamp4Nm5uMU9TTExYZ20yUDdNc0QtMEt0VW5Rd1BQY2dhMkN0d1NsNWZBa0lYTkV5NENXWklzTlJab2JMU3BWa0xELVgwRFZnbUoyTkljNW5hMlRMbTJ2ZmJ3WEVVaGpCVEpLVmNhQmZtbFdOa01mdmRrSW02TmI2RGg3enRmcV90RUw3dUN4NnhMb1RpNFdPb0JGVUdMeUh1Qkt4UmdJUHctNmc4V0E"},{title:"Bank of Maharashtra files cyber incident disclosure",date:"2026-12-19T08:37:26.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/MAHABANK_19122026140726_LettertoSE_Cyber_breach_incident_19122026.pdf"}],money:["INR",9254e5]},{id:"B_cgd",org:"Caixa Geral de Dep\xF3sitos",c:["PT"],cat:"Disruption",impact:"Online access was disrupted. The bank reported no loss of customer data.",confidence:"Reported",aliases:["portugal largest bank","portuguese bank cgd","caixa geral","cgd"],records:"",loss:"",articles:[{title:"Portugal's largest bank targeted by cyberattack",source:"The Brussels Times",date:"2026-12-23T00:07:57.000Z",link:"https://www.brusselstimes.com/business/2461347/portugals-largest-bank-targeted-by-cyberattack"},{title:"Portugal\u2019s largest bank suspends online services after cyberattack",source:"Anadolu Ajans\u0131",date:"2026-12-21T14:48:17.000Z",link:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQQWNrUzUtYmdUYkJvNVRIdlR2ZHNkRTFoY0liWXR4VkxiQUNPSmJxOWpSZ09OTzlyODJKRWpVSVRFay12XzE2UWgyUHFsa3NfX19hLWtVSlhib1c4U00tZ0h4NFBiRzFGWnBQMDA0NzdvWWFySTJmQTczM0xEV1ZNSUQxc0dNY19maDJhbTgyYzZtdllYTE1JdllROWFkRXE5X0R3bUJSX29Hdw"},{title:"Portugal\u2019s largest bank Caixa Geral de Depositos targeted by cyberattack",source:"The Straits Times",date:"2026-12-22T00:05:00.000Z",link:"https://news.google.com/rss/articles/CBMizwFBVV95cUxNcjYyU3NXcjRNaWdkLWlZUEkyeTVuSHBSaVdqTWpHTEprM1VJRW1YR3gteWdwdjh1QTlUUlh3Z3AzX1ZJeDdnc3d1NEloR01XOURFQjA0OTdrMkt3NzFKTElVdGJxUDdOR2FWNC1RUXB1YXZXUXJRNUdKY1J1bXhrbmJScTB5elJsTEJrcm9YcUhsTjNNd19ONDNsZUFCdmRwb3NlSkd1WGQxZEpVaFdDcDNacUxSRHJ5ZjdQaGFFSUY4cjNtU1pfeVVDVGlXWTg"},{title:"Portugal\u2019s Largest Bank Hit by Cyberattack Ahead of Holidays",source:"Yahoo",date:"2026-12-23T19:24:45.000Z",link:"https://news.google.com/rss/articles/CBMimgFBVV95cUxNcTVFLUtXbWNFak5xTWFLVFE3amtMNlJ1d29JMHVvZTFSVFhsZlFvQXJjZ3pTeVMxYXphR2VfSkVUUHhFR1ZRSGstTFNzQUExdVVmSzVPUEw1c1lRa01LVDRDUVN3a0E0TWJ1T2FGYnNjWjY0TDlsQzJZUUlaZC1iYXREYU94Vm42Wk1NeDhnLTBXcmZrX0FueWhB"},{title:"International News: Portugal\u2019s largest bank suspends online services following cyberattack",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T20:27:57.000Z",link:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUlVSREhXMk1ZY3hpWmtWSlpFelo5aXd6T0Vnc2ZIVWFha1lqUzJVWUhSR2VpdmlmN2VrX3ZMeHpUa3UxZlhuei04ZEtyQ2tYYVRVdHExejZTVm1sT1VlNGFXV0g5YTBzNkRKODNram9TTU5hTXJOZTlSMENNUDZJX01XNWJ1M0prSWF4ai0zaGxTUWlweHppNm91WFBxUF9HMmRsSnFrd2VlUVVreGgxNi02R2lCR2RrUmg1bUJGYjNNQmtQbzN2Uy1rVUlMQTZ0"}]},{id:"B_arg",org:"Argenta",c:["BE"],cat:"Data breach",impact:"Argenta hacked: Belgian bank victim of a data leak",confidence:"Claim",aliases:[],records:"",loss:"",articles:[{title:"Argenta hacked: Belgian bank victim of a data leak",source:"French Breaches",date:"2026-12-21T14:11:00.000Z",link:"https://news.google.com/rss/articles/CBMipwFBVV95cUxQZW1yQ3IyREUtLU41NTYyalNUTVAyTjFhMFh1V3UxTk54Q2J2bV9lU1pRVDgyVU5JWHV2S1hrWDFLZENsdWpXUU1hV1ptNEZhdFJFdEdsTURqQzN5Q3EtRktuVmhHVWJzQkRWZEo5OXhBT3Vqejg4Z05xWEVyRDFLZ0QzTnBwY1VCQUxibGxvM1dWQTZ4cTl5RmJTTWFMUjc4LUhKeWVDWQ"}]},{id:"B_tw",org:"Cathay United Bank",c:["TW"],cat:"Intrusion",impact:"The bank reported abnormal login attempts and no personal data leak.",confidence:"Reported",aliases:["cathay united"],records:"",loss:"",articles:[{title:"Cathay United Bank reports no personal data leaked after cyberattack in Taiwan",source:"Taiwan News",date:"2026-12-22T02:16:00.000Z",link:"https://www.taiwannews.com.tw/news/6491498"}]},{id:"B_bz",org:"Belize Bank",c:["BZ"],cat:"Disruption",impact:"Online services were taken offline following unauthorized activity.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Belize Bank \xB7 Disruption",source:"Greater Belize Media",date:"2026-12-22T18:20:28.000Z",link:"https://www.greaterbelize.com/belize-bank-digital-banking-stays-offline-after-unauthorized-activity-confirmed/"},{title:"PM Confirms Cyberattack on Belize Bank Ahead of Christmas",source:"Love FM Belize",date:"2026-12-23T03:18:24.000Z",link:"https://lovefm.com/pm-confirms-cyberattack-on-belize-bank-ahead-of-christmas/"},{title:"Belize Bank confirms cyberattack as online and mobile banking remain offline days before Christmas",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T17:23:33.000Z",link:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxPSGlXZElzT2hUNTJORmxYbG1iS1ctUlhqS1ZoaDR1Tl8zX1d2T1cweTMwU3B1UE90ckgxN2JScFZmNVZNd09JUkxoUFpCc1RQRWt3NXFYUmJKRXFkbVo2LU9ieFlBSDZsY2JsT2NjdVQ0YzFCSjRZVnZkMEZudFR1S1pQenNZTHJ6a0l0bHR5Y2toMWREbUx1Rm5PRUFTUTR6RWlTUzJ0cEw3cFFGSmY3MXdZSTFtbEJkS1dkU3gzZ3I5b2VIZUYzNHhacG4tLUVVZU9ZNTNQYTlEWTVxS1E"}]},{id:"B_psb",org:"Punjab & Sind Bank",c:["IN"],cat:"Intrusion",impact:"The bank reported an attempted intrusion and no initial loss of customer funds.",confidence:"Reported",aliases:["punjab and sind bank"],records:"",loss:"No initial loss reported",articles:[{title:"Punjab & Sind Bank \xB7 Intrusion",source:"India Today",date:"2026-12-23T09:33:25.000Z",link:"https://www.indiatoday.in/technology/news/story/punjab-sind-bank-flags-cyber-attempt-says-customer-funds-and-services-safe-3067394-2026-12-23"},{title:"Punjab & Sind Bank reports attempted cyberattack with no financial loss",source:"TechGig",date:"2026-12-23T23:39:43.000Z",link:"https://news.google.com/rss/articles/CBMi7wFBVV95cUxPWjViYUxaeHdkcEpUYkdvOUJHbFBSeXM5UkZWQ1dDX0JxRXRSdTJ5ay1oSF9YYUtxdVFSbERIaGlneHRhM2Noc0NGZVNQejVON1VTWWl0c2ptLTlXQjNNcS1FdGpSblg1dEttTnJkNFJUbERTaHVEVjVHZ20zSDVYcU1qeFlEWjFPUU1ESnZBNnJwWGRYVlZ3VzJDSm9QcVJ6emlPUWYwSHNpazJqT1M2Sk9mVXZyNlVmNG9ULVVVUXIzQXhhelNocmhfenZUMGJ0eXBVOUdkSlI5R2QwN0VuV3MxQk01bHJxelRjenVzUdIBvwFBVV95cUxNVTN0b3NLRHRPOFllN0k5REt2eVJRdHU4TzNralB0R0pBX2Exa29Vd0JNVlF4UExWdHZmQ2otZFZhMW1kcFNQdlczUEZONXluLXhSbkRVdEUtRG1YWjAyUTdGLWNmNWF4c0xHa1NfamNjdTVrbUM5enNYRU42Q2lxQkI1QzVoUTFwQ3kxQVBKVDlUUVlpMkh4RW1GYnRQUzFlRFoyWUNyVHpkaG9PcEd5VzlhXzduRDU0YUIzRnE1RQ"},{title:"Punjab & Sind Bank discloses attempted intrusion",date:"2026-12-22T18:05:47.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/PSB_22122026233547_bsense22122026.pdf"}]},{id:"B_finwise",org:"FinWise Bank",c:["US"],cat:"Data breach",impact:"An insider accessed data held for American First Finance. The reported customer count is specific to that partner.",aliases:[],confidence:"Reported",records:"689,000 partner customers",articles:[{title:"FinWise Bank \xB7 Data breach",source:"BleepingComputer",date:"2025-09-15T00:00:00.000Z",link:"https://www.bleepingcomputer.com/news/security/finwise-insider-breach-impacts-689k-american-first-finance-customers/"}]},{id:"B_postale",org:"La Banque Postale",c:["FR"],cat:"Disruption",impact:"A DDoS incident disrupted access to mobile and online banking. Card payments and ATM withdrawals continued.",aliases:[],confidence:"Reported",records:"",articles:[{title:"La Banque Postale \xB7 Disruption",source:"The Record",date:"2025-12-22T00:00:00.000Z",link:"https://therecord.media/la-poste-france-ddos-disruption-days-before-christmas"}]}]});function Qn(n){let e=new URL(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}function dv(n){let e=0;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e.toString(36)}function hv(n,e,t){let i=new Map,r=new Map,a=new Map;function s(c,u){if(!u)return;let d=[la(u.org),...u.aliases||[],...uv[c]||[]];for(let f of d)f.length>2&&!["kansas","unknown","not available"].includes(f)&&i.set(f,c)}for(let[c,u]of n)(u.aliases||c.startsWith("L")||uv[c])&&s(c,u);for(let c of e)c.id&&n.has(c.id)&&r.set(c.title.normalize().toLowerCase().trim(),c.id);let o=[...Object.entries(t).flatMap(([c,u])=>[la(u[0]),...vE[c]||[]].map(d=>[d,c]))].sort((c,u)=>u[0].length-c[0].length);function l(c,u){let d=n.get(u);d&&(c.item=d,c.id=u,d.reports.push({normalized:c.normalized,lang:c.lang,link:c.link,source:c.source,title:c.title,date:c.date,seen:c.seen}),r.set(c.title.normalize().toLowerCase().trim(),u))}for(let c of[...e].reverse()){if(c.id||c.seeded||c.origin==="filing")continue;let u=c.normalized||c.title,d=la(u),f=c.title.normalize().toLowerCase().trim();if(r.has(f)&&Ts(n.get(r.get(f)),c)){l(c,r.get(f));continue}if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(d)||/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(d))continue;let h=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(d),p=u.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i),y=u.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0],m=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(y)&&p?p[1]:y).replace(/^(the |a |an )/i,"").trim();if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(d))continue;let g=[...i].filter(([T])=>us(d,T)).sort(([T],[P])=>d.indexOf(T)-d.indexOf(P)||P.length-T.length)[0],v=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(d);if(g&&!v){let T=a.get(fv(n.get(g[1]).org));if(T&&Ts(T,c,h)){l(c,T.id);continue}let P=n.get(g[1]);if(!T&&Ts(P,c,h)){l(c,P.id);continue}}if(c.origin==="search"&&!g&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(c.title)&&!zh.some(T=>T[2]==="Finance"&&T.slice(3).some(P=>d.startsWith(P+" "))))continue;if(h){let T=[...a].find(([P])=>P.length>=5&&us(d,P))?.[1];T&&l(c,T.id);continue}if(/\b(?:202[0-5]|201\d)\b/.test(d)&&!/dating back/.test(d))continue;let b=zh.find(T=>c.target&&T[0]===c.target)||zh.find(T=>T.slice(3).some(P=>us(la(m),P)||us(d,P)&&/^(?:hackers?|data breach|ransomware)/.test(d))),_=b?.[0]||n.get(g?.[1])?.org||m;if(!b&&(_===c.title||_.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(_)||!/\p{Lu}/u.test(_)))continue;let E=la(m),w=o.find(([T])=>T&&us(E,T)),x=c.country||b?.[1]||w?.[1]||(/^(?:US|U\.S\.)\s/.test(m)?"US":b?.[1]||n.get(g?.[1])?.c[0]),S=fv(b?_:w&&E.startsWith(w[0]+" ")?E.slice(w[0].length+1):_);if(!S||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(S))continue;let U=c.category||(/ransomware/.test(d)?"Ransomware":/ddos|disrupt|offline/.test(d)?"Disruption":/stole|theft|steal/.test(d)?"Data theft":/breach|leak|expos/.test(d)?"Data breach":"Intrusion"),R=a.get(S)||[...a].find(([T])=>T.length>=5&&us(d,T)&&!/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(T))?.[1];if(R&&(!x||!R.c.length||R.c.includes(x))&&!v&&Ts(R,c)){!R.c.length&&x&&(R.c=[x]),l(c,R.id);continue}let N="A"+dv(S)+"-"+dv(c.link),G={id:N,title:c.title,date:c.date.slice(0,10),org:_,c:x?[x]:[],cat:U,sector:b?.[2]||yE(E),impact:"Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.",coverage:"Feed",confidence:"Automated",evidence:"Automatically grouped by named target and reporting window. "+(x?w?"Country named in the target description.":"Country from the organization directory or target label.":"Target location unresolved."),reports:[],links:[],actor:"Unknown",motive:"Unknown",ai:/\bai (assisted|driven|powered|enabled)\b/.test(d)?"Explicit AI involvement in publisher headline":void 0};n.set(N,G),a.set(S,G),l(c,N)}for(let c of n.values())c.reports.length&&(c.reports.sort((u,d)=>d.date.localeCompare(u.date)),bm(c))}var la,zh,uv,vE,us,yE,fv,pv=ge(()=>{cl();la=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9]+/g," ").trim();zh=[...Fr.map(([n,e,...t])=>[n,e,"Finance",n,...t].map((i,r)=>r<3?i:la(i)).filter(Boolean)),["OMEGA","CH","Business","omega"],["US Justice Department","US","Government","us justice department","department of justice","doj"],["Redis","US","Technology","redis"],["Booking.com","NL","Technology","booking com"],["1Password","CA","Technology","1password"],["Deloitte","","Business","deloitte"],["Polish energy companies","PL","Energy","polish energy"],["Quest Diagnostics","US","Health","quest diagnostics"],["Konami","JP","Technology","konami"],["Eurostar","GB","Transportation","eurostar"],["Coinbase","US","Finance","coinbase"],["Zenith Bank","NG","Finance","zenith bank"],["Access Bank","NG","Finance","access bank"],["First Bank of Nigeria","NG","Finance","first bank of nigeria"],["Guaranty Trust Bank","NG","Finance","gtbank","guaranty trust bank"],["United Bank for Africa","NG","Finance","united bank for africa"],["MoneyGram","US","Finance","moneygram"],["JPMorgan Chase","US","Finance","jpmorgan","jp morgan chase"],["Bank of America","US","Finance","bank of america"],["HSBC","GB","Finance","hsbc"],["Barclays","GB","Finance","barclays"],["Wells Fargo","US","Finance","wells fargo"],["Deutsche Bank","DE","Finance","deutsche bank"],["Santander","ES","Finance","santander"],["Microsoft","US","Technology","microsoft"],["Google","US","Technology","google"],["Apple","US","Technology","apple"],["Amazon","US","Technology","amazon"],["OpenAI","US","Technology","openai"],["Meta","US","Technology","meta platforms"],["PayPal","US","Finance","paypal"],["Equifax","US","Finance","equifax"],["Capital One","US","Finance","capital one"],["Bank of Canada","CA","Finance","bank of canada"],["Bank of England","GB","Finance","bank of england"]],uv={L27:["bangladesh bank finds","bb probes 12 banks","banking in bangladesh"],L1:["sompo"],L3:["voya"],L9:["nestle"],L10:["casio","yotpo"],L13:["digicert","barnes and noble"],L20:["dicker data"],L23:["usps","us postal service"],L36:["omaha"],L37:["fidelity uk"],E3830:["moneygram"]},vE={US:["united states","american","u s","us based"],GB:["uk","british","united kingdom","england"],FR:["french"],AU:["australian"],DE:["german"],JP:["japanese"],BR:["brazilian"],CA:["canadian"],PL:["polish"],NL:["dutch"],IT:["italian"],ES:["spanish"],IN:["indian"],KR:["south korean"],UA:["ukrainian"],NG:["nigerian"],SG:["singaporean"],CH:["swiss"],ZA:["south african"]},us=(n,e)=>(" "+n+" ").includes(" "+e+" "),yE=n=>/bank|credit union|financial|insurance/.test(n)?"Finance":/hospital|clinic|health|pharma/.test(n)?"Health":/university|school|college/.test(n)?"Education":/government|ministry|city of|council/.test(n)?"Government":/rail|airport|airline/.test(n)?"Transportation":"Unknown",fv=n=>la(n).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,"").replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,"")});function mv(n,e,t,i=[],r={}){let a=new Map(e.map(f=>[Qn(f.link),f]));for(let f of t)a.has(Qn(f.link))&&f.source.includes("Bluesky")||a.set(Qn(f.link),{...f,date:new Date(f.date).toISOString()});let s={title:"BB probes 12 banks after cyberattack reports",source:"The Daily Star",date:"2026-12-23T18:34:07.000Z",link:"https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911"};i.includes(s.link)||a.set(Qn(s.link),s);let o=new Map(e.map((f,h)=>[Qn(f.link),h]));for(let f of i)a.delete(Qn(f));let l=new Map(n.map(f=>[f.id,{...f,coverage:"Archive",reports:[]}]));for(let[f,h,p,y,m,g,v,b,_]of[["H1","Morris worm disrupts early internet research networks","1988-11-02","US universities and research centers",["US"],"Science","A rapidly spreading worm interrupted work on connected academic and government systems.","https://www.fbi.gov/history/cases-and-criminals/morris-worm"],["H2","Melissa virus overwhelms email systems","1999-03-26","Multiple organizations",["US"],"Business","The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.","https://www.fbi.gov/history/cases-and-criminals/melissa-virus"],["H3","Marks & Spencer reports service disruption","2025-04-23","Marks & Spencer",["GB"],"Business","The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.","https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update","2025-04-23"]])l.set(f,{id:f,title:h,date:p,org:y,c:m,sector:g,impact:v,links:[b],reports:[],published:_,coverage:"Archive",cat:"Disruption",actor:"Unknown",motive:"Unknown",confidence:_?"Disclosed":"Reviewed",evidence:_?"Company update":"FBI historical account"});let c=new Map;for(let{articles:f,...h}of cv){let p=[...f].sort((y,m)=>y.date.localeCompare(m.date))[0];l.set(h.id,{...h,title:p.title,date:p.date.slice(0,10),coverage:"Feed",sector:"Finance",actor:"Unknown",motive:"Unknown",evidence:"Selected bank reporting. Dates reflect the earliest linked publication.",reports:[],links:[]});for(let y of f){let m=Qn(y.link);i.some(g=>Qn(g)===m)||(a.set(m,{...y,seen:a.get(m)?.seen}),c.set(m,h.id))}}let u=new Set([...a.values()].filter(f=>!f.link.includes("news.google.com/")).map(f=>f.source+"|"+f.title.toLowerCase())),d=[];for(let f of[...a.values()].sort((h,p)=>p.date.localeCompare(h.date))){if(f.origin==="search"&&!c.has(Qn(f.link))&&u.has(f.source+"|"+f.title.toLowerCase()))continue;let h=o.get(Qn(f.link)),p=_E.find(g=>g[0].includes(h)),y=c.get(Qn(f.link))||(h===35?"E3830":"");if(p){let[g,v,b,_,E,w,x="Reported",S,U]=p;y="L"+g[0],l.has(y)||l.set(y,{id:y,org:v,c:b?[b]:[],sector:_,cat:E,impact:w,confidence:x,ai:S,records:U,title:f.title,date:f.date.slice(0,10),coverage:"Feed",evidence:"Editorial classification from attributed reporting. Location refers to organization or named target.",reports:[],links:[],actor:"Unknown",motive:"Unknown"})}let m=l.get(y);m&&m.reports.push(f),d.push({...f,id:y,item:m,seeded:h!==void 0})}hv(l,d,r);for(let[f,h]of l)f.startsWith("B_")&&!h.reports.length&&l.delete(f);return{all:[...l.values()],news:d}}var _E,gv=ge(()=>{lv();pv();_E=[[[0],"Aerospace and defense firms","US","Defence industry","Campaign","A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.","Reported","AI-assisted campaign in SecurityWeek headline"],[[1,19,30],"Sompo","JP","Finance","Data breach","A supplier breach may have put insurance customer information at risk.","Reported","","Up to 27.57 million at risk"],[[3,16],"Voya Financial","US","Finance","Data breach","The company disclosed a breach involving financial advisors.","Disclosed"],[[5],"Yazio","DE","Technology","Data breach","A nutrition app reportedly lost control of user information.","Reported","","26.5 million users"],[[9],"Nestl\xE9","CH","Business","Data breach","The report describes exposure of email addresses.","Reported","","1 million addresses"],[[10],"Casio","JP","Business","Data breach","Casio says a breach at its provider Yotpo exposed customer information.","Disclosed","","1.35 million records"],[[12],"W3C","","Technology","Data breach","The standards body reset account passwords after unauthorized access.","Disclosed"],[[13],"DigiCert and Barnes & Noble","US","Business","Data theft","Compromised websites put payment card information at risk. Theft totals remain unclear."],[[15],"itch.io","US","Technology","Data breach","The game marketplace disclosed exposure affecting early adopters.","Disclosed"],[[20],"Dicker Data","AU","Technology","Intrusion","A report describes unauthorized access to cloud partner environments."],[[23,34],"USPS","US","Transportation","Intrusion","USPS acknowledged an attack. The reported theft remains a separate claim.","Disclosed"],[[25],"Jacksonville University","US","Education","Data theft","Qilin reportedly published documents with personal information about students and families.","Claim"],[[26],"Total Waste Solutions","BE","Business","Intrusion","A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear."],[[27],"Banks in Bangladesh","BD","Finance","Disruption","Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank."],[[28],"Allstate","US","Finance","Intrusion","Reporting examines staffing changes preceding an incident. A causal connection is unproven."],[[29],"CloudSEK","IN","Technology","Data theft","WhiteArmor claims it took company data. Independent confirmation is pending.","Claim"],[[31],"Kansas","US","Government","Disruption","Kansas declared a disaster in response to a cyberattack."],[[32],"Ivanti","US","Technology","Disruption","The provider halted IT service management cloud services following an attack.","Reported","DataBreaches describes the attack as AI-driven"],[[36],"City of Omaha","US","Government","Ransomware","Omaha acknowledged a ransomware incident amid state emergency declarations.","Disclosed"],[[37],"Fidelity UK","GB","Finance","Data breach","A UK investment platform reported a breach.","Disclosed"],[[39],"French accounting software provider","FR","Technology","Intrusion","Bank account testing was reported after a provider was attacked."]]});var Vh,xv=ge(()=>{Vh=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var Gh,vv=ge(()=>{Gh=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]});var Hh,yv=ge(()=>{Hh=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var Wh,_v=ge(()=>{Wh=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var qh,Sv=ge(()=>{qh=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]]});var Xh,Mv=ge(()=>{Xh=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]]});var Yh,bv=ge(()=>{Yh=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]]});var Zh,wv=ge(()=>{Zh=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]});var Jh,Av=ge(()=>{Jh=[["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M12 9a4.17 4.17 0 0 1-3 4"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["path",{d:"M6 18a4 4 0 0 1-2-7.465"}],["path",{d:"M6.004 5.125a4 4 0 0 0-2.526 5.77"}],["path",{d:"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"}],["circle",{cx:"16",cy:"13",r:".5",fill:"currentColor"}],["circle",{cx:"18",cy:"3",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"21",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"8",r:".5",fill:"currentColor"}]]});var qu,Tv=ge(()=>{qu=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]]});var $h,Ev=ge(()=>{$h=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]]});var jh,Cv=ge(()=>{jh=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M8 2v3"}],["path",{d:"M17 13h-6"}],["path",{d:"M13 17H7"}],["path",{d:"M7 13h.01"}],["path",{d:"M17 17h.01"}]]});var Kh,Rv=ge(()=>{Kh=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]]});var Qh,Pv=ge(()=>{Qh=[["path",{d:"M20 6 9 17l-5-5"}]]});var ep,Lv=ge(()=>{ep=[["path",{d:"m6 9 6 6 6-6"}]]});var tp,Iv=ge(()=>{tp=[["path",{d:"m9 18 6-6-6-6"}]]});var np,Dv=ge(()=>{np=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]]});var ip,Nv=ge(()=>{ip=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]]});var rp,Uv=ge(()=>{rp=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var ap,Fv=ge(()=>{ap=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]]});var sp,kv=ge(()=>{sp=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]]});var Xu,Bv=ge(()=>{Xu=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]});var op,Ov=ge(()=>{op=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]});var Yu,zv=ge(()=>{Yu=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]]});var lp,Vv=ge(()=>{lp=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]]});var cp,Gv=ge(()=>{cp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var Wo,Hv=ge(()=>{Wo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]]});var up,Wv=ge(()=>{up=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]]});var fp,qv=ge(()=>{fp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]});var dp,Xv=ge(()=>{dp=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]]});var Zu,Yv=ge(()=>{Zu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var hp,Zv=ge(()=>{hp=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]]});var pp,Jv=ge(()=>{pp=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]]});var mp,$v=ge(()=>{mp=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]});var gp,jv=ge(()=>{gp=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]});var xp,Kv=ge(()=>{xp=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]]});var vp,Qv=ge(()=>{vp=[["path",{d:"M5 12h14"}]]});var yp,ey=ge(()=>{yp=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]]});var _p,ty=ge(()=>{_p=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]});var Sp,ny=ge(()=>{Sp=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]]});var Mp,iy=ge(()=>{Mp=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]});var bp,ry=ge(()=>{bp=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]]});var wp,ay=ge(()=>{wp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]]});var Ap,sy=ge(()=>{Ap=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]});var Tp,oy=ge(()=>{Tp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]});var Ep,ly=ge(()=>{Ep=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var Cp,cy=ge(()=>{Cp=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]]});var Ju,uy=ge(()=>{Ju=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]]});var $u,fy=ge(()=>{$u=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]});var Rp,dy=ge(()=>{Rp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]});var Pp,hy=ge(()=>{Pp=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]]});var Lp,py=ge(()=>{Lp=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]});var Ip,my=ge(()=>{Ip=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var Dp,gy=ge(()=>{Dp=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]});var Np,xy=ge(()=>{Np=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]});var Up,vy=ge(()=>{Up=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]]});var Fp,yy=ge(()=>{Fp=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]]});var kp,_y=ge(()=>{kp=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]]});var ju,Sy=ge(()=>{ju=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]]});var Bp,My=ge(()=>{Bp=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]]});var Op,by=ge(()=>{Op=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var zp,wy=ge(()=>{zp=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]});var Vp,Ay=ge(()=>{Vp=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]]});var Gp,Ty=ge(()=>{Gp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]});var Ey=ge(()=>{xv();vv();yv();_v();Sv();Mv();bv();wv();Av();Tv();Ev();Cv();Rv();Pv();Lv();Iv();Dv();Nv();Uv();Fv();kv();Bv();Ov();zv();Vv();Gv();Hv();Wv();qv();Xv();Yv();Zv();Jv();$v();jv();Kv();Qv();ey();ty();ny();iy();ry();ay();sy();oy();ly();cy();uy();fy();dy();hy();py();my();gy();xy();vy();yy();_y();Sy();My();by();wy();Ay();Ty();});var eC=x_(()=>{Sm();Cm();ol();Tf();Rm();cl();Y0();Af();ov();gv();Ey();var SE={Search:Ip,ChevronDown:ep,CalendarDays:$h,Earth:Xu,Globe:cp,SlidersHorizontal:kp,Download:sp,Shield:Np,Activity:Vh,Radio:Ep,ArrowRight:Hh,ArrowUpRight:Wh,Plus:Tp,Minus:vp,Maximize:gp,Rotate3d:Ju,Mountain:Sp,Satellite:Pp,RotateCcw:Rp,Info:fp,Layers:Zu,Building2:qu,X:Gp,ChevronRight:tp,Sparkles:ju,Share2:Dp,MapPin:mp,ChartNoAxesCombined:Kh,Landmark:dp,Newspaper:bp,Telescope:Bp,BrainCircuit:Jh,AllTime:up,ArrowLeft:Gh,Clock:np,CalendarRange:jh,MapPinOff:pp,ScanEye:Lp,Box:Zh,Bell:qh,History:$u,Volume2:zp,VolumeX:Vp,Play:Ap,Pause:wp,MessagesSquare:xp,Bookmark:Yh,BookmarkCheck:Xh,Fingerprint:Yu,Coins:rp,Terminal:Op,Code:ip,MonitorPlay:yp,Command:ap,Rewind:Cp,SkipBack:Up,SkipForward:Fp,Grid3X3:Wo,Flame:lp,Moon:_p,LayoutDashboard:hp,Network:Mp,FileText:op,Check:Qh},Ie=n=>document.querySelector(n),Ct=(n,e)=>Ie(n).innerHTML=e,de=n=>String(n??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),rt=(n,e=17)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SE[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")}</svg>`,st=(n,e,t="",i="")=>`<button data-a="${de(n)}" class="${t}" ${i?'title="'+de(i)+'" aria-label="'+de(i)+'"':""}>${e}</button>`,it=(n,e,t,i="",r="")=>'<button data-a="'+de(n)+'" class="tool '+i+'" aria-label="'+de(t)+'" data-hint="'+de(t)+'">'+rt(e,20)+r+"</button>",qp=["Overview","Workspace","Incidents","Analytics","Insights","News","Outlook"],ha="2022-11-30",Xo=n=>new Date(n).toISOString().slice(0,10),Tr=()=>Xo(Date.now()),ms=n=>Xo(Date.now()-864e5*n),Oe={start:ha,...Object.fromEntries(new URLSearchParams(location.search))},_t=qp.includes(Oe.view)?Oe.view:qp[0],ei=0,Ku="Newest",Qp=0,Ni=!1,gt=()=>{},Rt={},nn=[],uf=[],Dt=[],ef=[],hi={},Qt="Incidents",tr=!1;delete Oe.view;Qt=Oe.metric==="Reports"?"Reports":"Incidents";delete Oe.metric;Oe.start&&!/^\d{4}-\d{2}-\d{2}$/.test(Oe.start)&&(Oe.start=ha);Oe.end&&!/^\d{4}-\d{2}-\d{2}$/.test(Oe.end)&&(Oe.end="");var Mn=n=>n.toLocaleString("en-US"),ff=n=>`<time tabindex="0" data-time="${de(n)}" title="${de(new Date(n).toString()+" \xB7 "+new Date(n).toUTCString())}">${Fy(n)}</time>`;function Fy(n){let e=Math.max(0,Math.floor((Date.now()-Date.parse(n))/6e4));return e<1?"Just now":e<60?e+" min ago":e<1440?Math.floor(e/60)+" hr ago":Math.floor(e/1440)+" days ago"}var Er={country:"Country",region:"Region",sector:"Sector",cat:"Attack type",actor:"Actor type",motive:"Motive",ai:"AI involvement",confidence:"Confidence",coverage:"Coverage"},pa=n=>[...new Set(n)].sort(),ME=async n=>{let e=await fetch(n,{signal:AbortSignal.timeout(25e3)});if(!e.ok)throw Error();return e.json()},qt=n=>bn[n]?.[0]||"Unlocated",bE=n=>bn[n]?String.fromCodePoint(...[...n].map(e=>127397+e.charCodeAt(0))):"\u25CC",bn,em,ky,ki=n=>n.c.map(qt).join(", ")||"Unlocated",Xp=n=>Qt==="Reports"?n.reports.length:1,$o=n=>n.reduce((e,t)=>e+Xp(t),0);function tf(n,e=Dt){let t={};for(let i of e)for(let r of n==="country"?i.c:[i[n]])Xp(i)&&(t[r]=(t[r]||0)+Xp(i));return t}var By=n=>Object.entries(n).sort((e,t)=>t[1]-e[1]);function Cy(n,e,t=!1){if(e.banks&&!en(n)||!t&&(e.start&&n.date<e.start||e.end&&(!n.date||n.date>e.end))||e.q&&!t&&!n.search.includes(e.q.toLowerCase()))return!1;for(let i in Er)if(e[i]){if(i==="country"){if(e[i]==="??"?n.c.length:!n.c.includes(e[i]))return!1}else if(i==="region"){if(!n.c.some(r=>bn[r]?.[1]===e[i]))return!1}else if(i==="ai"){if(!!n.ai!=(e.ai==="Explicit"))return!1}else if(e[i]!==n[i])return!1}return!0}function Yp(n){_t==="Overview"&&(n={...n,banks:"1"});let e=new Set,t=new Map;return ef=uf.filter(i=>n.start&&i.date.slice(0,10)<n.start||n.end&&i.date.slice(0,10)>n.end||n.q&&!(i.title+" "+i.source+" "+(i.item?.search||"")).toLowerCase().includes(n.q.toLowerCase())||(i.item?!Cy(i.item,n,!0):n.banks||Object.keys(Er).some(r=>n[r]))?!1:(i.item&&(e.add(i.id),t.has(i.id)||t.set(i.id,[]),t.get(i.id).push(i)),!0)),nn.filter(i=>i.coverage==="Feed"||Qt==="Reports"?e.has(i.id):Cy(i,n)).map(i=>({...i,reports:t.get(i.id)||[]}))}function Oy(){let n=nn.filter(f=>en(f)&&f.date),e=Dt.filter(en),t=wf(n),i={},r=new Map,a=0,s=0;for(let f of e){if(f.money){let[h,p]=f.money;i[h]=(i[h]||0)+p}f.recordCount>0&&(a+=f.recordCount,s++),kt(f)&&r.set(kt(f),(r.get(kt(f))||0)+1)}let o=Object.entries(i).map(([f,h])=>de(f)+" "+Mn(h)).join(" \xB7 "),l=(f,h,p)=>"<div><small>"+f+"</small><strong>"+h+"</strong><small>"+p+"</small></div>",c=t.periods.map(([f,h,p])=>l(f+" days",Mn(h),Mn(p)+" in prior "+f+" days")).join(""),u=t.warning?"Elevated reporting volume":"48-hour reporting volume",d=[...r].sort((f,h)=>h[1]-f[1]).slice(0,4).map(([f,h])=>de(f)+" \xD7 "+h).join(" \xB7 ");return'<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+st("go:Outlook",rt("Telescope")+" Forecast","chip")+it("method","Info","Calculation details")+'</div></div><div class="metrics">'+c+'</div><div class="signal '+(t.warning?"high":"")+'">'+rt("Activity")+"<span><b>"+u+"</b> \xB7 "+t.recent+" distinct incidents \xB7 "+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+l("Reported amounts",o||"Unknown","Includes provisional amounts before recovery")+l("Exposed records",s?Mn(a):"Unknown",s+" incidents with exact record counts")+l("Explicit AI mentions",e.filter(f=>f.ai).length,"Linked bank incidents")+"</div><small>Named groups in reports \xB7 "+(d||"None identified")+"</small></section>"}function wE(n){let e=[...em.map(r=>({...r,coverage:"Archive",reports:[]})),...n.history.map(r=>({...r,reports:[]})),...n.events.map(r=>({...r,reports:[]}))],t=new Map(e.map(r=>[r.id,r])),i=n.articles.map(r=>{let a=t.get(r.id);return a&&a.reports.push(r),{...r,item:a}});return{all:e,news:i}}function zy(){({all:nn,news:uf}=Rt.intel?.version===2?wE(Rt.intel):mv(em,ky,Rt.rows||[],Rt.withdrawn,bn));for(let n of nn)en(n)&&Object.assign(n,Am(n));lf();for(let n of nn)n.search=[n.title,n.org,...n.aliases||[],...Fr.find(e=>e[0]===n.org)?.slice(2)||[],n.impact,n.cat,n.sector,n.actor,ki(n),n.id,...n.reports.map(e=>e.title+" "+e.source)].join(" ").toLowerCase()}var Rr=!1,df=matchMedia("(prefers-reduced-motion: reduce)").matches,da=!1,ua,fs=!1,qo,Ry,gs,ds,Wn=[],Di=0,Pr=document.createElement("div");Pr.id="arrival";Pr.setAttribute("role","status");document.body.append(Pr);function Vy(){if(!(!fs||!ua))for(let[n,e]of[587,880].entries()){let t=ua.createOscillator(),i=ua.createGain(),r=ua.currentTime+n*.12;t.frequency.value=e,t.connect(i).connect(ua.destination),i.gain.setValueAtTime(.001,r),i.gain.exponentialRampToValueAtTime(.064,r+.025),i.gain.exponentialRampToValueAtTime(.001,r+.36),t.start(r),t.stop(r+.4)}}function AE(n){let e=n.filter(t=>t.date&&!qo?.has(t.id)&&Date.now()-Date.parse(t.date)<864e5);if(qo&&e.length){gt("burst",new Set(e.flatMap(i=>i.item.c))),clearTimeout(Ly),Ly=setTimeout(()=>gt("burst",new Set),45e3);let t=e.find(i=>jo(i.item))||e[0];Pr.innerHTML=st("arrival:"+t.id,rt("Bell")+"<span>"+(jo(t.item)?"Watchlist alert":"New bank incident")+"<br><b>"+de(t.item.org)+" \xB7 "+de(ki(t.item))+"</b></span>"+rt("ArrowRight"))+it("dismiss","X","Dismiss"),clearTimeout(Ry),Ry=setTimeout(()=>Pr.replaceChildren(),9e3),Vy()}qo=new Set([...qo||[],...n.map(t=>t.id)])}function hs(n,e=[]){if(n){if(clearTimeout(gs),!en(n)||!bn[n.c[0]]||Ie("#detail").open||(Ui(),(_t!=="Overview"||!Dt.some(t=>t.id===n.id))&&(_t="Overview",Qt="Incidents",fi({start:""},!0)),document.fullscreenElement||Ie("#middle").scrollIntoView({block:"center",behavior:"instant"}),Ni=!1,gt("spin",!1),xa(),gt("fly",n.c[0]),df))return Cr(n,e);gs=setTimeout(()=>Cr(n,e),780)}}function Ui(){clearInterval(ds),ds=null;let n=Ie('[data-a="replay"]');n&&(n.innerHTML=rt("Play"),n.dataset.hint="Play timeline",n.setAttribute("aria-label",n.dataset.hint))}function Gy(){return Rr=!1,Wn=Dt.filter(n=>n.date&&bn[n.c[0]]).sort((n,e)=>n.date.localeCompare(e.date)),Di=0,Wn.length?'<div class="replay"><div class="transport">'+it("rewind","Rewind","Rewind")+it("prevEvent","SkipBack","Previous incident")+it("replay","Play","Play timeline")+it("nextEvent","SkipForward","Next incident")+st("speed",ca+"\xD7","pace","Playback speed")+'</div><input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(Wn.length-1)+'" value="0"><button data-a="event" id="event">'+de(Wn[0].date+" \xB7 "+Wn[0].org)+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay \xD7</button></div>':""}function nf(n){Di=n,Rr=!0;let e=Wn[n],t=Wn.slice(0,n+1),i={};for(let r of t)for(let a of r.c)i[a]=(i[a]||0)+1;gt("data",i),gt("recent",new Set(e.c)),gt("banks",{only:!0,pins:new Map(Object.keys(i).map(r=>[r,Ss(t.filter(a=>a.c.includes(r)).at(-1))+" \xB7 "+qt(r)]))}),Ie("#returnLive").hidden=!1,Ie("#scrub").value=n,Ie("#event").textContent=e.date+" \xB7 "+e.org,gt("fly",e.c[0]),gt("links",t_(e))}function TE(){let n=Dt.filter(e=>e.loss||e.records).sort((e,t)=>t.date.localeCompare(e.date));return n.length?'<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident \xB7 estimates may change</small>'+n.map(e=>st("detail:"+e.id,"<b>"+de(e.org)+"</b><span>"+de([e.loss,e.records].filter(Boolean).join(" \xB7 "))+"</span>"+rt("ChevronRight"))).join("")+"</section>":""}function EE(){if(df)return;let n=Ie("#hub .metrics strong");if(!n)return;let e=n.textContent,t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/640));n.textContent=e.replace(/[0-9,]+/g,s=>Mn(Math.round(Number(s.replaceAll(",",""))*(1-(1-a)**4)))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}function CE(){let n=Ie("#summary .big"),e=$o(Dt);if(df||!n||!e)return;let t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/550));n.textContent=Mn(Math.round(e*(1-(1-a)**3))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var Ln=()=>nn.filter(en).sort(or),hf=[["analyst","MessagesSquare","Incident analyst"],["watch","Bookmark","Watchlist"],["groups","Fingerprint","Threat groups"],["finance","Coins","Financial impact"],["compare","CalendarRange","Compare periods"],["console","Terminal","Processing terminal"],["api","Code","Developer API"],["room","MonitorPlay","War room"],["palette","Command","Commands \xB7 \u2318 K"]],RE=hf.filter(([n])=>n!=="analyst").map(([n,e,t])=>it("hub:"+n,e,t)).join(""),Gt=document.createElement("dialog");Gt.id="hub";document.body.append(Gt);var Qo="",mn=new Set,rr=[],ps=[],Yo="",di=!1,ca=1,Zo,rf,gn=[],af=0,nr=!1;try{mn=new Set(JSON.parse(localStorage.watchBanks||"[]"))}catch{}var jo=n=>mn.has("bank|"+n.org)||n.c.some(e=>mn.has("country|"+qt(e)))||!!kt(n)&&mn.has("group|"+kt(n)),tm=n=>it("follow:"+encodeURIComponent(n),mn.has(n)?"BookmarkCheck":"Bookmark",(mn.has(n)?"Unfollow ":"Follow ")+n.split("|")[1],mn.has(n)?"on":""),ga=n=>qn(n)?.slice(0,10)||"Undated",Hy=n=>{let e=ul[n.id]||ul[Ln().find(t=>t.org===n.org&&ul[t.id])?.id];return e?'<img width="30" height="30" class="insignia" src="/marks/'+de(e[0])+'" alt="'+de(n.org)+' site icon">':rt("Landmark",21)},pf=n=>st("detail:"+n.id,Hy(n)+"<span><b>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b><small>"+de(ga(n)+" \xB7 "+n.cat+" \xB7 "+ki(n))+"</small></span>"+rt("ChevronRight"),"case"),Ms=n=>n.map(pf).join("")||'<p class="muted">No incidents in this selection.</p>',Py=Object.fromEntries(hf.map(([n,,e])=>[n,e]));function Wy(){let n=sl(Ln());return st("hub:index",'<span class="dial" style="--score:'+n.score+'%"><b>'+n.score+"</b></span><span><small>THREAT INDEX</small><strong>"+n.label+"</strong><small>7 days \xB7 Worldwide</small></span>"+rt("ChevronRight"),"indexBadge","How the threat index works")}function PE(){let n=sl(Ln());return Wy()+"<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>"+["Frequency \xB7 4 per incident, up to 40","Reach \xB7 5 per country, up to 25","Severity \xB7 5 per disruption, theft or ransomware incident, up to 20","Impact \xB7 5 per quantified monetary or record loss, up to 15"].map((e,t)=>'<div class="split"><span>'+e+"</span><strong>+"+n.factors[t]+"</strong></div>").join("")+"<p>0\u201320 Minimal \xB7 21\u201340 Guarded \xB7 41\u201360 Elevated \xB7 61\u201380 Severe \xB7 81\u2013100 Critical</p><p>"+n.single+" of "+n.week.length+" incidents have only one linked report. Publication delays and missing figures can lower the score.</p>"+Ms(n.week)}var Fi=_m({state:()=>({data:Rt,C:bn,rows:Ln()}),esc:de,btn:st,tool:it,icon:rt,geo:qt,locations:ki,external:(...n)=>rn(...n),go:fa,matched:jo,listRows:Ms,launch:Jp}),Ly;function LE(n){let e=Ln().filter(a=>a.org===n.org&&n.org!=="Not available"&&a.c.some(s=>n.c.includes(s))),t=kt(n),i={E2773:"China \u2194 United States \xB7 ICBC and its affected US operations",E752:"Vietnam \u2194 Philippines \xB7 banks named in the same campaign"}[n.id],r=e.length?e:[n];return'<section class="profile"><div class="line">'+Hy(n)+"<b>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b>"+(n.org==="Not available"?"":tm("bank|"+n.org))+it("ask:"+n.id,"MessagesSquare","Ask about this incident")+'</div><div class="tags">'+n.c.map(a=>st("follow:"+encodeURIComponent("country|"+qt(a)),rt(mn.has("country|"+qt(a))?"BookmarkCheck":"Bookmark",14)+" "+de(qt(a)),"chip")).join("")+(t?st("group:"+encodeURIComponent(t),rt("Fingerprint")+" "+de(t),"chip"):"")+(Xn[n.c[0]]?st("city:"+n.c[0],rt("MapPin")+" "+de(Xn[n.c[0]][0])+" \xB7 capital","chip"):"")+"</div>"+(i?"<small>"+de(i)+"</small>":"")+"<p>"+de(n.impact)+"</p>"+Fi.exposure(n,r)+"<details><summary>Incident history \xB7 "+r.length+" &nbsp; / &nbsp; Linked reports \xB7 "+r.reduce((a,s)=>a+s.reports.length,0)+"</summary>"+r.map(a=>pf(a)+a.reports.map(s=>'<div class="ref">'+de(s.date.slice(0,10))+" \xB7 "+rn(s.link,s.source)+"<br>"+de(s.title)+"</div>").join("")).join("")+"</details></section>"}function IE(){let n=Ln(),e=sr(n);return'<div class="eyebrow">All recorded periods \xB7 Gross figures</div><div class="metrics">'+[["Reported estimates",Dn(e.reported)],["Documented thefts",Dn(e.stolen)],["Returned funds",Dn(e.returned)],["Exact record counts",e.records?Mn(e.records):"Unknown"],["Bank targets",Mn(new Set(n.map(i=>i.org)).size)],["Countries",new Set(n.flatMap(i=>i.c)).size]].map(([i,r])=>"<div><small>"+i+"</small><strong>"+r+"</strong></div>").join("")+"</div><p>Amounts use their original currencies. Initial estimates can change. The theft figure uses the Bangladesh and Cosmos Bank cases. The reported return to the BCCI is separate from frozen funds. No estimates are added to documented thefts. Record totals exclude customer counts.</p>"+Ms(n.filter(i=>i.money||i.recordCount||["E842","E1144"].includes(i.id)))+rn("https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/","Source for the BCCI recovery")}function DE(n){let e=Ln().filter(r=>kt(r)),t=pa(e.map(kt));if(!n)return"<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>"+t.map(r=>st("group:"+encodeURIComponent(r),rt("Fingerprint")+"<span><b>"+de(r)+"</b><small>"+e.filter(a=>kt(a)===r).length+" linked incidents</small></span>"+rt("ChevronRight"),"case")).join("");let i=e.filter(r=>kt(r)===n);return'<div class="line">'+it("hub:groups","ArrowLeft","All groups")+"<h3>"+de(n)+"</h3>"+tm("group|"+n)+"</div><p>"+de(xf[n]?"Also referenced as "+xf[n]+" \xB7 ":"")+de(pa(i.flatMap(r=>r.c.map(qt))).join(", "))+"</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>"+i.map(r=>pf(r)+"<p>"+de(r.title)+" \xB7 "+de(r.confidence)+"</p>"+rn(Nr(r),"Evidence")).join("")}function NE(){let n=Ln();return'<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+[...pa(n.filter(t=>t.org!=="Not available").map(t=>"bank|"+t.org)),...pa(n.flatMap(t=>t.c.map(i=>"country|"+qt(i)))),...pa(n.filter(kt).map(t=>"group|"+kt(t)))].filter(t=>!mn.has(t)).map(t=>'<option value="'+de(t)+'">'+de(t.replace("|"," \xB7 "))+"</option>").join("")+"</select>"+it("addWatch","Plus","Follow selection")+'</div><div class="tags">'+[...mn].map(t=>st("follow:"+encodeURIComponent(t),de(t.split("|")[1])+" \xD7","chip")).join("")+"</div>"+Ms(n.filter(jo))}function qy(){let n=Rt.runs||[];return'<div class="line"><div class="eyebrow">Cloudflare \xB7 UTC \xB7 Last 24 checks</div>'+it("poll","RotateCcw","Refresh log")+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(n.map(e=>"<section><div><time>"+de(e.at.slice(11,19))+"</time> IMPORT &nbsp; "+Number(e.count)+" read \xB7 "+Number(e.added)+" new"+(e.revised!=null?" \xB7 "+e.revised+" revised":"")+"</div>"+(e.events||[]).map(t=>st("detail:"+t.id,"\u21B3 "+de(t.kind+" \xB7 "+t.org+" \xB7 "+t.count),"link")).join("")+(e.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+de(e.errors.join(" \xB7 "))+"</div>":"")+"</section>").join("")||"Waiting for an import log.")+"</div>"}function UE(){return'<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(n=>"<fieldset><legend>Period "+(n?"B":"A")+'</legend><input aria-label="Start '+n+'" type="date" value="'+ms(29+30*n)+'"><input aria-label="End '+n+'" type="date" value="'+ms(30*n)+'"><div></div></fieldset>').join("")+'</div><p id="delta"></p>'}function Xy(){let n=[];for(let e of Gt.querySelectorAll("fieldset")){let[t,i]=[...e.querySelectorAll("input")].map(s=>s.value),r=t&&i&&t<=i,a=Ln().filter(s=>qn(s)&&ga(s)>=t&&ga(s)<=i);e.querySelector("div").innerHTML=r?"<strong>"+a.length+" incidents</strong><small>"+new Set(a.flatMap(s=>s.c)).size+" countries \xB7 "+a.filter(s=>s.ai).length+" AI mentions</small>"+Ms(a):"Select a valid range.",n.push(r?a.length:null)}Ie("#delta").textContent=n.includes(null)?"":"A minus B \xB7 "+(n[0]-n[1])+" incidents"}function FE(){return'<input type="search" id="commands" placeholder="Find a command, bank or country\u2026" aria-label="Find a command"><div id="results"></div>'}function Yy(n=""){let e=t=>t.toLowerCase().includes(n.toLowerCase());Ct("#results",[...hf.slice(0,-1),["index","Activity","Threat index"]].filter(t=>e(t[2])).map(([t,i,r])=>st("hub:"+t,rt(i)+" "+r,"case")).join("")+Ln().filter(t=>e(t.org+" "+ki(t))).map(pf).join(""))}var kE=()=>"<p>Public feed \xB7 bank incident metadata and source links. Excludes archive text and publisher articles. Cite the original publishers and check reuse permissions.</p><pre>GET /api/v1/incidents?country=IN&amp;limit=5</pre><p>Optional parameters include country (two-letter code), since (YYYY-MM-DD) and limit (1\u2013100, defaults to 50). Results include a global index and matching incident IDs, banks, categories, dates, assessments and source links. Expect HTTP 429 above 60 requests per IP per minute.</p>"+rn("https://bankruptdotexe.xyz/api/v1/incidents","Explore live JSON")+" \xB7 "+rn("https://github.com/Zelvf/bankrupt.exe/blob/main/API.md","API guide");function ir(n,e=""){if(n==="room")return Zy();Ui(),clearTimeout(gs),Ie("#detail").open&&Ie("#detail").close(),nl(),Qo=n,Gt.classList.toggle("chatPanel",n==="analyst"),Gt.setAttribute("closedby",n==="analyst"?"any":"closerequest"),Gt.setAttribute("aria-label",Py[n]||"Bankrupt Threat Index");let t=document.fullscreenElement||document.body;Gt.parentElement!==t&&t.append(Gt),Gt.innerHTML='<div class="line"><h2>'+rt(hf.find(i=>i[0]===n)?.[1]||"Activity",20)+" "+de(Py[n]||"Bankrupt Threat Index")+"</h2>"+it("close","X","Close panel")+'</div><section class="inside">'+{index:PE,console:qy,groups:()=>DE(e),watch:NE,finance:IE,compare:UE,palette:FE,api:kE,analyst:BE}[n]()+"</section>",Gt.open||Gt.showModal(),Gt.scrollTop=0,n==="palette"&&(Yy(),Ie("#commands").focus()),n==="compare"&&Xy(),n==="finance"&&EE(),n==="analyst"&&Ko()}function Iy(n,e){if(n){mn.has(n)?mn.delete(n):mn.add(n);try{localStorage.watchBanks=JSON.stringify([...mn])}catch{}if(Gt.open&&Qo==="watch")return ir("watch");e.classList.contains("chip")?e.querySelector("svg").outerHTML=rt(mn.has(n)?"BookmarkCheck":"Bookmark",14):e.outerHTML=tm(n)}}var Qu=!1;function BE(){return Qu=!!Rt.chatEnabled,`<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${["Daily forecast","Banks attacked this week","Reported losses","Which threat groups?"].map(n=>st("prompt",n,"chip")).join("")}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident\u2026" aria-label="Incident question" ${Qu?"":'aria-describedby="chatOffline"'}>${it("submitQuestion","ArrowRight","Send question")}</form>
 ${Qu?"":'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${st("clearChat","Clear conversation","link")}`}function OE(){Ie("#discussion")&&(Ie("#discussion").scrollTop=Ie("#discussion").scrollHeight)}function Ko(){!Gt.open||Qo!=="analyst"||(Ct("#discussion",rr.join("")+(di?"<small>Reading incident evidence\u2026</small>":"")),Ie("#starters").hidden=!!rr.length,Ie('[data-a="clearChat"]').hidden=!rr.length||di,Ie("#ask button").disabled=di,Ie("#question").disabled=di,di||Ie("#question").focus({preventScroll:!0}),OE())}async function Zp(n,e){if(di||!n.trim())return;let t=Em(n),i=t?nm():null,{intro:r,found:a}=t?{found:[]}:e?{intro:"Selected incident \xB7 "+ga(e),found:[e]}:dm(Ln(),n,bn,ps),s=a.slice(0,6);ps=s.map(u=>u.id),rr.push('<p class="question">'+de(n)+"</p>"),di=!0,Ie("#question").value="",Ko();let o="",l="";if(Qu&&Rt.chatEnabled&&(s.length||t&&!i.reason))try{let u=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:n,previous:Yo,ids:ps}),signal:AbortSignal.timeout(35e3)});if(u.ok){let d=await u.json();o=d.answer,t&&d.forecast&&(i=d.forecast)}else l=u.status===429?"Chat rate limit reached. Try again in a minute.":"AI unavailable. Showing linked evidence."}catch{l="AI unavailable. Showing linked evidence."}Yo=o&&!t?n:"";let c=t?st("showForecast","View forecast and data \u2197","link"):s.map((u,d)=>'<div class="source">'+st("detail:"+u.id,"["+(d+1)+"] "+de(u.org)+" \xB7 "+de(ga(u)),"link")+rn(Nr(u),"Source")+"</div>"+(o?"":"<small>"+de([u.cat,kt(u),u.impact,u.loss,u.records].filter(Boolean).join(" \xB7 "))+"</small>")).join("");rr.push('<div class="answer"><b>'+de(t?HE(i):r)+"</b><p>"+de(o||l)+"</p>"+c+"</div>"),rr=rr.slice(-16),di=!1,Ko()}Gt.onkeydown=n=>{n.target.id==="commands"&&n.key==="Enter"&&(n.preventDefault(),Ie("#results button")?.click())};Gt.onsubmit=n=>{n.preventDefault(),n.target.id==="ask"&&Zp(Ie("#question").value)};function mf(){if(!gn.length)return xs();if(nr)return;let n=gn[af++%gn.length];rf?.();let e=sl(Ln());gt("spin",!1),gt("fly",n.c[0]),Ct("#roomPanel",'<div class="eyebrow">Monitoring \xB7 '+String((af-1)%gn.length+1).padStart(2,"0")+" / "+gn.length+"</div><h2>"+de(n.org)+'</h2><div class="muted">'+de(ki(n)+" \xB7 "+ga(n))+'</div><section class="model"><div id="roomModel"></div></section><strong>'+de(n.cat)+" \xB7 "+de(n.confidence)+"</strong><p>"+de(n.impact)+"</p>"+st("roomCase:"+n.id,"Inspect report \u2197","link")),Ct("#roomStats","<strong>"+e.score+" / 100</strong> "+e.label+" \xB7 "+e.week.length+" incidents in 7 days \xB7 "+e.places+" countries"),rf=sh(Ie("#roomModel"),Ss(n)),clearTimeout(Zo),Zo=setTimeout(()=>{gt("focus",""),gt("spin",!df),Zo=setTimeout(mf,5500)},8500)}function Zy(){if(Gt.close(),Ui(),clearTimeout(gs),_t!=="Overview"&&fa("Overview"),gn=Dt.filter(n=>n.date&&bn[n.c[0]]).sort(or).slice(0,12),!gn.length)return Lr("War room","<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>");af=0,nr=!1,Ni=!1,Rr=!1,_s(),Ie("#hero").classList.add("war"),document.body.classList.add("presenting"),Ct("#broadcast",'<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+it("pauseRoom","Pause","Pause tour")+it("nextRoom","ArrowRight","Next incident")+it("endRoom","X","Exit war room")+'</div><aside id="roomPanel"></aside>'),mf()}function xs(){clearTimeout(Zo),rf?.(),rf=null,gn=[],Ie("#hero").classList.remove("war"),document.body.classList.remove("presenting"),Ct("#broadcast",""),gt("spin",!1),gt("focus",Oe.country),xa()}function Jy(){nr=!nr,clearTimeout(Zo),gt("spin",!1),Ie('[data-a="pauseRoom"]').outerHTML=it("pauseRoom",nr?"Play":"Pause",nr?"Resume tour":"Pause tour"),nr||(af--,mf())}function Jp(n){if(n)return Gt.open&&Gt.close(),gn.length&&xs(),Cr(n)}function Hp(n){Wn.length&&(Ui(),Ni=!1,gt("spin",!1),xa(),nf(Math.max(0,Math.min(n,Wn.length-1))))}document.addEventListener("keydown",n=>{if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k")return n.preventDefault(),gn.length&&xs(),Ie("#drawer").open&&Ie("#drawer").close(),ir("palette");if(n.key==="Escape"&&gn.length)return xs();if(n.target.id==="search"&&n.key==="Enter"&&!n.isComposing&&_t==="Overview"&&Oe.q?.trim()){let e=Dt.filter(en).sort(or),t=e.filter(r=>r.org.toLowerCase()===Oe.q.trim().toLowerCase()),i=t.length?t:e;if(i.length&&new Set(i.map(r=>r.org)).size===1)return n.preventDefault(),hs(i[0],i)}if(!(n.target.matches("input,select,textarea,[contenteditable]")||document.querySelector("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(gn.length){n.key===" "&&(n.preventDefault(),Jy());return}n.key==="/"&&(n.preventDefault(),Ie("#search").focus()),n.key==="d"&&Fi.click("board"),n.key==="w"&&Zy(),n.key==="t"&&ir("console"),n.key==="a"&&ir("analyst")}});var Hn=Ie("#notifications"),sf=[],of=new Set;try{of=new Set(JSON.parse(localStorage.getItem("bankocalypse.seen")||"[]"))}catch{}function $y(){for(let n of sf)of.add(n.id);try{localStorage.setItem("bankocalypse.seen",JSON.stringify([...of].slice(-200)))}catch{}jy()}function jy(){let n=sf.filter(t=>!of.has(t.id)).length,e=Ie("#alertCount");e.hidden=!n,e.textContent=n||"",Ie("#bell").setAttribute("aria-label","Notifications"+(n?", "+n+" unread":""))}function zE(){Ct("#dock",RE),Ct("#clock",rt("Radio",15)+"<time></time>");let n=()=>Ie("#clock time").textContent=new Date().toISOString().slice(11,19)+" UTC";n(),setInterval(n,1e3),Ct("#right",'<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+rt("Bell",21)+'<span id="alertCount" hidden></span></button>'+it("export","Download","Export CSV","export")),Ct("footer",st("method","Data & methodology \xB7 EuRepoC / CC BY-NC 4.0","link")+it("share","Share2","Copy view link")),Hn.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+rt("X",18)+'</button></div><div id="alerts"></div>',Hn.addEventListener("beforetoggle",e=>{e.newState==="open"&&(nl(),da=!1,lf(),$y())})}function lf(){let n=Tm(nn,1/0),t=wm(nn.filter(en),bn).map(a=>'<div class="signal high">'+rt("Activity")+"<span>"+de(a.region)+" \xB7 "+a.recent+" incidents in 48 hours \xB7 prior average "+a.baseline.toFixed(1)+" \xB7 leading type "+de(a.top)+"</span></div>").join("");Hn.querySelector("#warnings")||Ie("#alerts").insertAdjacentHTML("beforebegin",'<div id="warnings"></div>'),Ct("#warnings",'<div class="missedNotice">'+Fi.missed()+"</div>"+t+(mn.size?st("hub:watch",rt("Bookmark",15)+" "+n.filter(a=>jo(a.item)&&Ur(a.item,7)).length+" watchlist incidents \xB7 7 days","watchLink"):"")),sf=n.slice(0,3),AE(n),Ct("#noticeTools",it("sound",fs?"Volume2":"VolumeX",fs?"Mute alerts":"Enable alert sound",fs?"on":"")+it("history",da?"Bell":"History",da?"Latest three":"Incident history")),Hn.querySelector("small").textContent=da?"Bank incident history":"Latest 3 bank incidents worldwide";let i=document.activeElement?.dataset.a,r=Hn.contains(document.activeElement);Ct("#alerts",(da?n:sf).map(a=>$p(a,a.date?void 0:"Archive \xB7 "+a.item.date,!0)).join("")||"<p>No bank reports available.</p>"),r&&i&&[...Hn.querySelectorAll("[data-a]")].find(a=>a.dataset.a===i)?.focus({preventScroll:!0}),Hn.matches(":popover-open")?$y():jy()}async function el(){try{let n=await fetch("/api",{headers:{"X-Intel":Rt.intel?.created||"initial"},signal:AbortSignal.timeout(15e3)});if(!n.ok)return;let e=await n.json(),t=e?.forecast?.from!==Rt.forecast?.from||e?.forecast?.reason!==Rt.forecast?.reason,i=e?.edition?.date!==Rt.edition?.date||e?.edition?.summary!==Rt.edition?.summary||e?.reportAI!==Rt.reportAI;if(e?.unchanged&&(Rt.edition=e.edition,Rt.reportAI=e.reportAI,Rt.runs=e.runs,Rt.chatEnabled=e.chatEnabled,Rt.forecast=e.forecast),e?.unchanged&&(Fi.capture(),i&&_t==="Workspace"&&ys()),e?.unchanged&&t&&_t==="Outlook"&&ys(),e?.unchanged&&t&&_t==="Overview"&&Ct("#homeProjection",e_()),e?.runs&&Gt.open&&Qo==="console"&&(Rt.runs=e.runs,Ct("#hub .inside",qy())),!e||e.unchanged){_t==="Overview"&&!ds&&!gn.length&&!Rr&&_s();return}let r=i||t||e.intel?.created!==Rt.intel?.created||["rows","posts","withdrawn"].some(a=>JSON.stringify(e[a])!==JSON.stringify(Rt[a]));Rt=e;try{localStorage.desk=JSON.stringify(e)}catch{}r?(zy(),Fi.capture(),tl(!1),gn.length&&(gn=Dt.filter(a=>a.date&&bn[a.c[0]]).sort(or).slice(0,12))):(Fi.capture(),_t==="Overview"&&!Rr&&_s())}catch{}}function fi(n,e=!1){Oe={...e?{start:ha}:Oe,...n},ei=0,tl()}var Jo;function tl(n=!0){if(Ui(),clearTimeout(gs),Dt=Yp(Oe),hi=tf("country"),n){let a=new URLSearchParams({...Oe,view:_t,metric:Qt});history.replaceState(null,"","?"+a)}Ct("#nav",qp.map((a,s)=>it("go:"+a,["Landmark","LayoutDashboard","Shield","ChartNoAxesCombined","BrainCircuit","Newspaper","Telescope"][s],a,_t===a?"active":"")).join(""));let e=_t==="Overview",t=Oe.start===ha&&!Oe.end?"AI era":!Oe.start&&!Oe.end?"All time":Oe.start===ms(6)&&!Oe.end?"Last 7 days":Oe.start===ms(29)&&!Oe.end?"Last 30 days":"Custom dates",i=(a,s,o)=>it(a,s,o,"pill"),r=Object.keys(Er).filter(a=>Oe[a]);if((document.activeElement!==Ie("#search")||!Ie("#search"))&&Ct("#toolbar",`<label class="field">${rt("Search",19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${e?"Search banks or countries\u2026":"Search incidents or countries\u2026"}" value="${de(Oe.q)}"></label>`+i("dates","CalendarDays",t)+it("alltime","AllTime",t==="All time"?"AI era":"All time",t==="All time"?"on":"")+i("country","Earth",Oe.country?qt(Oe.country):"All locations")+i("cat","Layers",Oe.cat||"Attack types")+(e?it("banklist","Landmark","Browse 3D banks"):it("banks","Landmark",Oe.banks?"Show all sectors":"Banks only",Oe.banks?"on":""))+it("filters","SlidersHorizontal","Filters","solid",'<b class="badge">'+(r.length+(Oe.start||Oe.end?1:0)+(Oe.banks&&!e?1:0))+"</b>")),Ct("#chips",(!e&&Oe.banks?st("banks","Banks \xD7")+st("banklist",rt("Landmark")+" Browse 3D banks"):"")+[...r,...Oe.q?["q"]:[],...t==="Custom dates"?["dates"]:[]].map(a=>st("remove:"+a,de(a==="country"?qt(Oe.country):a==="dates"?(Oe.start||"Any")+" \u2013 "+(Oe.end||Tr()):Oe[a])+" \xD7")).join("")+(r.length||Oe.q||t==="Custom dates"?st("reset","Reset view"):"")),Ie("#toolbar").hidden=Ie("#chips").hidden=_t==="Workspace",Ie("#hero").classList.toggle("behind",!e),Ie("#hero").inert=!e,Ie("#below").hidden=!e,Ie("#page").hidden=e,e){_s();let s=(Oe.q?.trim()&&Object.keys(hi).length===1?Object.keys(hi)[0]:"")||Oe.country;Jo!==s&&(Jo=s,gt("focus",Jo));let o=Oe.country?qt(Oe.country):Oe.region||"Bank incidents";Ct("#summary",`<div class="eyebrow">${rt("Activity",16)} Bank observatory</div><h1>${de(o)}</h1><div class="big">${Mn($o(Dt))}</div><div class="dim">${Qt==="Reports"?"Linked reports":"Reported incidents"}</div><div class="stats">${st("country","<b>"+Object.keys(hi).length+"</b>"+rt("Earth",15)+"Countries")}${st("banklist","<b>"+Object.keys(tf("org")).length+"</b>"+rt("Landmark",15)+"Targets")}</div>`+st("method",rt("Info",14)+" "+(t==="AI era"?"Since 30 Nov 2022 \xB7 AI era":"Selected coverage")+"<br>Public reports \xB7 Coverage varies","note")+`<div class="legend"><div class="eyebrow">${Qt} per country</div><div class="scale"></div><div class="line"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div></div>`),CE(),Ct(".legend",'<div id="homeProjection">'+e_()+"</div>"+Wy());let l=new Set,c=Dt.filter(d=>d.coverage==="Feed"&&d.reports.length).map(d=>({...d.reports[0],update:d.reports[0].date!==nn.find(f=>f.id===d.id)?.reports.at(-1)?.date,item:d,id:d.id})).sort((d,f)=>f.date.localeCompare(d.date)).slice(0,4);for(let d of c)l.add(d.id);let u=c.map(d=>$p(d)).concat([...Dt].filter(d=>!l.has(d.id)).sort((d,f)=>f.date.localeCompare(d.date)).slice(0,4-c.length).map(d=>$p({title:d.title,id:d.id,item:d},d.date)));Ct("#latest",'<div class="line"><h2>Latest bank reports</h2><div class="row">'+it("banklist","Search","Find a bank")+it("desk:brief","Newspaper","Daily briefing")+"</div></div>"+(u.length?u.join(""):ma())+st("allbanks",rt("ArrowRight",19),"more","View all bank incidents")),Ct("#below",Dt.length?Oy()+TE()+Ky():ma()),xa(),Ie("#replaySlot").innerHTML=Gy()}else ys()}function $p(n,e,t=!1){let i=!t&&Oe.country&&n.item?.c.includes(Oe.country)?Oe.country:n.item?.c[0];return st(n.id?"detail:"+n.id:"news:"+uf.indexOf(n),"<strong>"+(n.item&&en(n.item)?rt("Landmark",15)+" ":"")+de(n.title)+'</strong><div class="meta">'+(i?bE(i)+" "+de(qt(i)):n.item?"Unlocated":de(n.source?.includes("Bluesky")?"Bluesky post":n.source||"Unlocated"))+" "+(n.update?'<span class="tag">Update</span>':cf(n.item))+" "+(n.date?ff(n.date):"<small>"+de(e||"Undated")+"</small>")+"</div>","report")}var cf=n=>'<span class="tag '+(n?.confidence||"")+'">'+(n?.confidence||"News")+"</span>",ma=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+st("clear","Show all time","pill")+"</div>";function xa(){Ct("#tools",it("world","Earth","World \xB7 reset camera and location")+it("plus","Plus","Zoom in")+it("minus","Minus","Zoom out")+it("spin","Rotate3d","Toggle rotation",Ni?"on":"")+it("full","Maximize","Full screen")),Ct("#modes",["Signals \xB7 solar lighting","Terrain","Satellite \xB7 solar lighting","Wireframe","Incident heatmap","Night lights"].map((n,e)=>it("mode:"+e,["Activity","Mountain","Satellite","Grid3X3","Flame","Moon"][e],n,Qp===e?"on":"")).join(""))}function VE(n){let[e,t]=By(tf(n))[0]||[],i=$o(Dt);return t?st("drill:"+n+"="+e,rt("Sparkles",20)+'<span class="eyebrow">Key insight</span><span><b>'+de(n==="country"?qt(e):e)+"</b> accounts for "+Mn(t)+" of "+Mn(i)+" "+Qt.toLowerCase()+" ("+Math.round(t/i*100)+"%) in this selection. "+(i<20?"Small sample.":n==="sector"?"Public reporting can favor regulated sectors.":"This reflects coverage, not risk.")+"</span>"+rt("ArrowRight"),"strip"):""}function Ky(){let n=$o(Dt),e=(f,h)=>'<div class="card"><h2>'+f+"</h2><small>"+Mn(n)+" "+Qt.toLowerCase()+" \xB7 "+de(Oe.start||"All time")+" \u2013 "+de(Oe.end||Tr())+"</small>"+h+"</div>";function t(f){let h=By(tf(f)).slice(0,6);return h.map(([p,y])=>{let m=f==="country"?qt(p):p;return st(f==="org"?"target:"+encodeURIComponent(p):"set:"+f+"="+p,"<span>"+de(m)+'</span><div><i style="width:'+y/h[0][1]*100+'%"></i></div><small>'+Mn(y)+"</small>","bar",m+" \xB7 "+y+" / "+n)}).join("")||"<p>No country identified.</p>"}let i=Dt.flatMap(f=>Qt==="Reports"?f.reports.map(h=>h.date.slice(0,10)):[f.date]).filter(Boolean).sort(),r=Oe.start||i[0]||Tr(),a=Oe.end||Tr(),s=(Date.parse(a)-Date.parse(r))/26298e5,o=s>60?4:s>1.5?7:10,l={};for(let f of i)l[f.slice(0,o)]=(l[f.slice(0,o)]||0)+1;let c=new Date(r.slice(0,o)),u="",d=Math.max(1,...Object.values(l));for(let f=0;f<80&&c<=new Date(a);f++){let h=Xo(c).slice(0,o),p=Xo(c),y=l[h];o===4?c.setUTCFullYear(c.getUTCFullYear()+1):o===7?c.setUTCMonth(c.getUTCMonth()+1):c.setUTCDate(c.getUTCDate()+1);let m=Xo(+c-864e5);u+=y?st("range:"+(p<r?r:p)+"="+(m>a?a:m),'<i style="height:'+Math.max(2,y/d*100)+'%"></i>',"column",h+" \xB7 "+y):'<button disabled class="column" title="'+h+' \xB7 No data"></button>'}return'<div class="grid">'+e(Qt+" over time",'<div class="chart">'+u+'</div><div class="line"><small>'+de(r)+"</small><small>"+de(a)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+e("Top countries",t("country"))+(_t==="Overview"?e("Top bank targets",t("org")):e("Top sectors",t("sector")))+e("Attack types",t("cat"))+e("Actor types",t("actor"))+e("Reported AI involvement",'<div class="big">'+$o(Dt.filter(f=>f.ai))+"</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>"+st("set:ai=Explicit","See evidence \u2192","link"))+"</div>"}var rn=(n,e)=>{try{let t=new URL(n);if(t.protocol==="https:"&&!t.username&&!t.password)return'<a target="_blank" rel="noopener noreferrer" href="'+de(t.href)+'">'+de(e||t.hostname)+" \u2197</a>"}catch{}return""},vs=n=>new Date(n+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),Qy=n=>vs(n.from)+" \u2013 "+vs(n.through)+" "+n.through.slice(0,4)+" UTC",nm=()=>Rt.forecast?.from===Tr()?Rt.forecast:{reason:"Waiting for the latest worldwide data."};function e_(){let n=nm(),e=n.reason?'<span class="fcWait">'+de(n.reason)+"</span>":'<span class="homeNumbers"><span>Today <b>'+n.daily.toFixed(1)+"</b></span><span>7 days <b>\u2248 "+n.estimate+"</b></span></span>";return st("go:Outlook",'<span class="homeForecastTitle">'+rt("Telescope",16)+" Daily forecast "+rt("ChevronRight",15)+"</span>"+e+"<small>Worldwide \xB7 Provisional</small>","homeForecast")}var Wp={average:"seven-day average",recent:"exponentially weighted average of the last 14 days",fortnight:"14-day average",weekday:"blend of the last week and four matching weekdays"};function GE(n){let e=n.dayModel?.method||"average",t=n.weekModel?.method||"average";return e===t?"Both estimates use the "+Wp[e]+".":"Daily method \xB7 "+Wp[e]+". Weekly method \xB7 "+Wp[t]+"."}function HE(n){return n.reason?n.reason:"Worldwide \xB7 "+vs(n.from)+" UTC \xB7 Today\u2019s projected pace is "+n.daily.toFixed(1)+" newly reported banking incidents per day. About "+n.estimate+" would be reported over seven days ("+Qy(n)+"). Reporting volume only \xB7 provisional."}function Dy(n){let e=n.history||[];return'<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(e.length?"<table><thead><tr><th>Day \xB7 UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+vs(t.date)+"</td><td>"+t.estimate.toFixed(1)+"</td><td>"+(t.observed??"No coverage")+"</td></tr>").join("")+"</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>":"<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>")+"</details>"}function WE(){let n=nm();if(n.reason)return'<section class="card forecast"><div class="eyebrow">Worldwide \xB7 Daily forecast</div><p>'+de(n.reason)+"</p>"+Dy(n)+"</section>";let e=new Set(n.incidentIds),t=Ln().filter(s=>s.coverage==="Feed"&&e.has(s.id)),i=Math.max(...n.days.map(s=>s.count)),r=n.days.map(s=>`<div title="${de(s.date)} \xB7 ${s.count} first reports"><b>${s.count}</b><i style="height:${Math.max(2,86*s.count/i)}px"></i><small>${vs(s.date)}${s.active?"":"*"}</small></div>`).join(""),a=n.meanAbsoluteError===null?"There are too few comparable weeks to measure typical error.":"Across "+n.comparisons+" historical comparisons, the average absolute error was "+n.meanAbsoluteError+" incidents per week. This uses today\u2019s snapshot and may include late reports.";return`<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${rt("Telescope")} Worldwide \xB7 Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today \xB7 ${vs(n.from)}</small><div class="fcNumber">${n.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">\u2248 ${n.estimate}</div></div></div>
 <small>${Qy(n)} \xB7 Includes today</small>
 <p>${GE(n)} Reports can arrive late or in batches.</p>
 <div class="fcAction">${st("explainForecast",rt("MessagesSquare")+" Explain forecast","fcAsk")}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${r}</div>
 <small>${n.coverage} of 7 days with feed articles \xB7 UTC${n.coverage<7?" \xB7 * No new feed articles":""}</small></div></div>
 <div class="fcFoot"><div><strong>How sensitive is the seven-day average?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${n.omitBusiest}</b> without the busiest day and <b>${n.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${a} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 <details><summary>How the forecast model is chosen</summary><p>We test earlier dates using the data now available for preceding days. We compare a seven-day average with estimates that give more weight to recent days, combine matching weekdays or use a longer window. A switch requires at least 10% lower average absolute error over 14 daily or four weekly comparisons. Late publications can change these comparisons.</p><p>${n.dayModel?.error!=null?"Daily test \xB7 "+n.dayModel.comparisons+" days \xB7 "+n.dayModel.error+" reports average absolute error.":"Too few comparable days to assess daily accuracy."}</p></details>
 ${Dy(n)}
 <details><summary>Review supporting incidents (${t.length})</summary>${Ms(t)}</details>
 </section>`}var qE=`<div class="card bodycopy"><div class="eyebrow">Scenarios \xB7 outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`;function XE(n){if(n.origin==="filing")return"Regulatory disclosure. The filing alone does not establish a direct attack against the bank.";if(n.normalized)return"Automated summary \xB7 "+n.normalized+" \xB7 source language "+n.lang;if(n.id==="E3830")return"A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.";if(n.item)return n.item.impact;let e=n.title.toLowerCase();return/sentenc|prison|extradit|plead|convict/.test(e)?"A legal development is being tracked separately from the underlying activity. No additional incident is counted.":/patch|vulnerabilit|zero.day|flaw/.test(e)?"Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.":/breach|ransomware|cyberattack|attack|theft/.test(e)?"The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.":"Security news from "+n.source+". The newsroom has not linked this item to a distinct incident."}function ys(){let n="",e="",t=Dt;if(_t==="Analytics"&&(e=["Incidents","Reports"].map(i=>it("metric:"+i,i==="Incidents"?"Shield":"Newspaper",i,Qt===i?"on":"")).join(""),n=Oy()+"<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>"+(t.length?Ky():ma())),_t==="Insights"&&(n=t.length?["country","sector","cat","actor"].map(i=>VE(i)+"<br>").join("")+"<p>Base period "+de(Oe.start||"All time")+" through "+de(Oe.end||Tr())+". See Analytics for worldwide bank activity over comparable time windows.</p>":ma()),_t==="Outlook"&&(n=WE()+qE),_t==="Workspace"&&(n=Fi.render(),e=it("hub:watch","Bookmark","Manage watchlist")),_t==="Incidents"||_t==="News"){let i=_t==="News";i?(e=it("articles","Newspaper","Articles",tr?"":"on")+it("posts","Radio","Social posts",tr?"on":""),t=tr?(Rt.posts||[]).map(r=>({...r,article:ef.find(a=>a.link===r.link)})).filter(r=>r.article):ef,n="<p>"+(tr?"Publisher posts on Bluesky \xB7 same-source links provide context, not independent corroboration.":"Chronological coverage includes unclassified news. Automated incidents are provisional. Several headlines can refer to one incident.")+"</p>"):(e='<select id="sort" aria-label="Sort incidents">'+["Newest","Oldest","Organization"].map(r=>"<option "+(Ku===r?"selected":"")+">"+r+"</option>").join("")+"</select>",t=[...Dt].sort((r,a)=>Ku==="Organization"?r.org.localeCompare(a.org):Ku==="Newest"?a.date.localeCompare(r.date):r.date.localeCompare(a.date)),n="<p>Archive start dates \xB7 feed publication dates \xB7 "+Mn(t.length)+" incidents</p>"),ei=Math.min(ei,Math.max(0,Math.ceil(t.length/12)-1)),n+='<div class="card" style="margin-top:18px">'+t.slice(ei*12,ei*12+12).map(r=>{if(!i)return st("detail:"+r.id,"<small>"+de(r.date||"Undated")+"</small><span>"+de(r.title)+'</span><span class="dim">'+de(r.c.length>1?r.c.length+" countries":ki(r))+"</span><span>"+cf(r)+"</span>"+rt("ChevronRight"),"listrow");let a=r.article||r;return'<article class="story"><div class="meta">'+de(tr?"@bleepingcomputer.com":a.source)+" \xB7 "+ff(r.date)+" "+cf(a.item)+"</div><h2>"+de(a.title)+"</h2><p>"+de(XE(a))+"</p>"+rn(r.url||r.link,tr?"View post":"Read source")+(tr?rn(a.link,"Related article"):"")+(a.id?st("detail:"+a.id,"Incident details","link"):"")+"</article>"}).join("")+(t.length?'<div class="line" style="margin-top:20px">'+(ei?it("prev","ArrowLeft","Previous"):"<span></span>")+"<small>Page "+(ei+1)+" / "+Math.ceil(t.length/12)+"</small>"+(t.length>12*(ei+1)?it("next","ArrowRight","Next"):"<span></span>")+"</div>":ma())+"</div>"}Ct("#page",'<div class="line sectionTitle"><h1>'+_t+'</h1><div class="controls">'+e+"</div></div>"+n),_t==="Workspace"&&Fi.animate()}function Lr(n,e,t=!1){let i=Ie(t?"#drawer":"#detail");document.fullscreenElement&&!document.fullscreenElement.contains(i)&&document.fullscreenElement.append(i),i.innerHTML='<div class="line"><h2>'+de(n)+"</h2>"+st("close",rt("X",22),"","Close")+"</div>"+e,i.open||i.showModal(),i.scrollTop=0}function t_(n){return{E2773:[["CN","US"]],E752:[["VN","PH"]]}[n.id]||[]}function _s(){if(_t!=="Overview")return;gt("data",hi),gt("links",Dt.flatMap(t_)),gt("recent",new Set(Dt.filter(e=>e.coverage==="Feed"&&e.reports.length&&Date.now()-Date.parse(nn.find(t=>t.id===e.id)?.reports.at(-1)?.date)<864e5).flatMap(e=>e.c)));let n=new Map;for(let e of Dt.filter(en).sort((t,i)=>i.date.localeCompare(t.date)))for(let t of e.c)hi[t]&&(n.has(t)||n.set(t,[]),n.get(t).push(e));gt("banks",{only:!0,pins:new Map([...n].map(([e,t])=>[e,Ss(t[0])+" \xB7 "+qt(e)]))})}function YE(n){let e=Dt.filter(r=>en(r)&&(!n||r.c.includes(n))).sort((r,a)=>a.date.localeCompare(r.date));if(e.length===1)return Cr(e[0]);Lr(n?"Banks \xB7 "+qt(n):"Bank incidents",e.length?'<input id="bankFind" type="search" aria-label="Find a bank or country" placeholder="Find a bank or country\u2026" enterkeyhint="search"><div class="options" id="bankMatches">'+e.map(r=>st("detail:"+r.id,rt("Landmark")+" "+de(Ss(r))+"<br><small>"+de(r.date)+" \xB7 "+de(ki(r))+"</small>")).join("")+"</div>":ma());let t=Ie("#bankFind");if(!t)return;let i=[...document.querySelectorAll("#bankMatches button")];t.oninput=()=>{let r=t.value.trim().toLowerCase();i.forEach((s,o)=>{s.hidden=!e[o].search.includes(r)});let a=i.filter(s=>!s.hidden).length;t.setCustomValidity(a?"":"No bank in these filters matches your search.")},t.onkeydown=r=>{if(r.key==="Enter"&&!r.isComposing){let a=i.find(s=>!s.hidden);a?a.click():t.reportValidity()}},t.focus({preventScroll:!0})}function Ss(n){return n.org&&n.org!=="Not available"?n.org.replace(/ and other institutions$/i,""):n.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||"Bank"}var jp;function n_(){jp?.(),jp=null,Ie("#detail").classList.remove("bankDialog")}Ie("#detail").addEventListener("close",()=>{Ie("#detail").classList.contains("bankDialog")&&gt("focus",Oe.country),n_()});function Cr(n,e=[]){if(!n)return;clearTimeout(gs),n_();let t=n.coverage==="Archive",i=en(n)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[["left","ArrowLeft","Rotate left"],["right","ArrowRight","Rotate right"],["in","Plus","Zoom in"],["out","Minus","Zoom out"],["reset","RotateCcw","Reset view"]].map(([s,o,l])=>'<button data-bank="'+s+'" data-hint="'+l+'" aria-label="'+l+'" class="tool">'+rt(o)+"</button>").join("")+"</div></section>":"",r=e.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+e.map(s=>'<option value="'+de(s.id)+'" '+(s.id===n.id?"selected":"")+">"+de(Ss(s))+" \xB7 "+de(s.date)+"</option>").join("")+"</select></label>":"",a=i?'<aside class="hud"><div class="eyebrow">'+rt("Landmark")+" "+de(n.c[0]||"\u2014")+"</div><h3>"+de(n.org==="Not available"?"Unnamed banking institution":n.org)+"</h3>"+[n.cat,n.date,n.confidence,n.loss,n.records].filter(Boolean).map(s=>"<div>"+de(s)+"</div>").join("")+"</aside>":"";Lr(n.title,(i?'<div class="scene">'+i+a+"</div>":"")+r+(i?LE(n):"")+'<div class="bodycopy">'+cf(n)+" <small>"+n.id+"</small>"+(i?"":"<p>"+de(n.impact)+"</p>")+"<dl>"+Object.entries({Organization:n.org,Country:ki(n),Precision:n.c.length?"Country only":"Unknown",Sector:n.sector,Category:n.cat,Actor:n.actor,Motive:n.motive,"Start date":t&&!n.published?n.date:"",Reported:n.reports[0]?.date||n.published||"","Named group":kt(n),Publishers:n.publishers,Assessment:n.evidence,"AI evidence":n.ai||"No explicit evidence coded","Loss / recovery":n.loss,"Affected customers":n.customers?.toLocaleString("en-US"),"Affected records":n.records,Retrieved:n.reports[0]?.seen}).map(([s,o])=>"<dt>"+s+"</dt><dd>"+de(o||"Not established")+"</dd>").join("")+"</dl><h3>Sources</h3>"+n.reports.map(s=>"<p>"+rn(s.link,s.source)+" \xB7 "+ff(s.date)+"<br><small>"+de(s.normalized?s.normalized+" \xB7 "+s.title:s.title)+"</small></p>").join("")+n.links.map(s=>"<p>"+rn(s)+"</p>").join("")+(n.id.startsWith("E")?rn("https://zenodo.org/records/14965395","EuRepoC \xB7 "+n.id):"")+"</div>"),r&&(Ie("#chooseBank").onchange=s=>Cr(e.find(o=>o.id===s.target.value),e)),i&&(Ie("#detail").classList.add("bankDialog"),jp=sh(Ie("#bank"),Ss(n)))}var ZE=`<div class="bodycopy"><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker\u2019s location.</p><p>Bank models are illustrative. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or \u2318/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${rn("https://openai.com/index/chatgpt/","ChatGPT")}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates refer to incident starts. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. The archive uses recorded start dates, which may be approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${rn("https://zenodo.org/records/14965395","EuRepoC Global Dataset v1.3.2")} by Zettl-Schabath et al. covers politically relevant incidents in 2000\u20132024. Adapted, shortened and regrouped under ${rn("https://creativecommons.org/licenses/by-nc/4.0/","CC BY-NC 4.0")}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company\u2019s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat uses absolute counts and four fixed bands. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. New bank incidents require an explicit attack disclosure from a monitored bank account or matching reports from two distinct publishers within 72 hours. Corroborated reports can still share sources. The assessment and source links appear in each incident. Older automated entries used headline matching. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography \xB7 Natural Earth via world-atlas, ${rn("https://github.com/mledoze/countries","world-countries (ODbL)")}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`;function i_(n){return n==="country"?["??",...Object.keys(bn).sort((e,t)=>qt(e).localeCompare(qt(t)))]:n==="region"?pa(Object.values(bn).map(e=>e[1])):n==="ai"?["Explicit","No evidence coded"]:pa((_t==="Overview"?nn.filter(en):nn).map(e=>e[n]))}var r_=(n,e)=>n==="country"?qt(e):e;function a_(n){let e=i_(n);Lr(Er[n],'<input type="search" id="find" placeholder="Find '+Er[n].toLowerCase()+'" aria-label="Find option"><div class="options">'+st("set:"+n+"=","All "+(n==="country"?"locations":Er[n].toLowerCase()+"s"))+e.map(t=>st(n==="org"?"target:"+encodeURIComponent(t):"set:"+n+"="+t,de(r_(n,t))+(n==="country"?" \xB7 "+(t==="??"?Dt.filter(i=>!i.c.length).length:hi[t]||0):""))).join("")+"</div>",!0),Ie("#find").oninput=t=>document.querySelectorAll(".options button").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(t.target.value.toLowerCase()))}function JE(){let n=Object.entries(Er).map(([i,r])=>"<label>"+r+'<select name="'+i+'"><option value="">All</option>'+i_(i).map(a=>'<option value="'+de(a)+'" '+(Oe[i]===a?"selected":"")+">"+de(r_(i,a))+"</option>").join("")+"</select></label>");Lr("Filters",'<form id="form"><div class="controls">'+[["era","AI era"],["all","All time"],["week","7 days"],["month","30 days"]].map(([i,r])=>'<button type="button" data-a="preset:'+i+'">'+r+"</button>").join("")+'</div><p class="note">AI era starts with ChatGPT\u2019s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+["start","end"].map(i=>"<label>"+i.toUpperCase()+' \xB7 UTC<input type="date" name="'+i+'" min="1900-01-01" max="'+Tr()+'" value="'+de(Oe[i])+'"></label>').join("")+"</div>"+n.join("")+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',!0);let e=Ie("#form"),t=()=>({...Oe,...Object.fromEntries(new FormData(e))});e.oninput=()=>{let i=t(),r=i.start&&i.end&&i.start>i.end;Ie("#apply").disabled=!!r;let a=Yp(i);Ie("#apply").textContent=r?"Check dates":"Show "+Mn(_t==="News"?ef.length:a.length)+" "+(_t==="News"?"stories":"incidents"),Yp(Oe)},e.onsubmit=i=>{i.preventDefault(),Ie("#drawer").close(),fi(t())},e.oninput()}function $E(){let n=Dt.flatMap(i=>(Qt==="Reports"?i.reports:[null]).map(r=>({id:i.id,title:r?.title||i.title,organization:i.org,countries:ki(i),sector:i.sector,category:i.cat,actor:i.actor,motive:i.motive,confidence:i.confidence,evidence:i.evidence,impact:i.impact,ai:i.ai,loss:i.loss,records:i.records,start:i.coverage==="Archive"&&!i.published?i.date:"",published:i.published||r?.date||i.reports.map(a=>a.date).join(" | "),retrieved:r?.seen||i.reports.map(a=>a.seen).join(" | "),references:r?.link||[...i.links,...i.reports.map(a=>a.link)].join(" | "),source:i.id.startsWith("H")?"Primary reference":i.coverage==="Archive"?"EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395":"Press"})));if(!n.length)return Lr("Export",ma());let e=i=>'"'+String(i??"").replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"',t=document.createElement("a");t.href=URL.createObjectURL(new Blob(["\uFEFF"+[Object.keys(n[0]),...n.map(Object.values)].map(i=>i.map(e).join(",")).join(`\r
`)],{type:"text/csv"})),t.download="Bankrupt.exe-"+Qt+"-"+Tr()+".csv",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}function jE(n,e=!1){if(Rr){let t=Wn.slice(0,Di+1).reverse().filter(i=>i.c.includes(n));return t.length?hs(t[0],t):void 0}if(e||n!=="list"&&hi[n]){let t=Dt.filter(i=>en(i)&&i.c.includes(n)).sort((i,r)=>r.date.localeCompare(i.date));if(t.length)return hs(t[0],t)}return Kp(n)}function Kp(n){if(n==="list")return a_("country");Ni=!1,gt("spin",!1),fi({country:n,region:""})}function fa(n){_t=n,ei=0,tl(),window.scrollTo(0,0)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;if(e.dataset.go)return fa(e.dataset.go);if(!e.dataset.a)return;let[t,i]=e.dataset.a.split(":"),[r,a]=(i||"").split("=");if(t==="desk")return Fi.click(i,e);if(t==="showForecast")return Gt.close(),gn.length&&xs(),fa("Outlook");if(t==="explainForecast")return ir("analyst"),di?void 0:Zp("Explain today\u2019s daily forecast");if(t==="hub")return Hn.matches(":popover-open")&&Hn.hidePopover(),ir(i);if(t==="follow")return Iy(decodeURIComponent(i),e);if(t==="addWatch")return Iy(Ie("#watchPick").value,e);if(t==="group")return ir("groups",decodeURIComponent(i));if(t==="poll")return el().then(()=>{Gt.open&&Qo==="console"&&ir("console")});if(t==="detail"&&Gt.contains(e))return Jp(nn.find(s=>s.id===i));if(t==="prompt")return n.preventDefault(),di?void 0:(Yo="",ps=[],Zp(e.textContent));if(t==="clearChat"){di||(rr=[],ps=[],Yo="",Ko());return}if(t==="ask"){let s=nn.find(o=>o.id===i);ir("analyst"),ps=[i],Yo="",Ie("#question").placeholder="Ask about "+s.org,rr.push("<small>Selected \xB7 "+de(s.org)+" \xB7 "+de(ga(s))+"</small>"),Ko();return}if(t==="city"){Ie("#detail").close(),_t!=="Overview"&&fa("Overview"),Ni=!1,gt("spin",!1),Ie("#middle").scrollIntoView({block:"center"}),setTimeout(()=>gt("capital",i),120);return}if(t==="leaveReplay"){Ui(),Rr=!1,_s(),gt("focus",Oe.country),Ie("#replaySlot").innerHTML=Gy();return}if(t==="prevEvent")return Hp(Di-1);if(t==="nextEvent")return Hp(Di+1);if(t==="rewind")return Hp(0);if(t==="speed"){let s=!!ds;Ui(),ca=ca===1?2:ca===2?4:ca===4?.5:1,e.textContent=ca+"\xD7",s&&Ie('[data-a="replay"]').click();return}if(t==="pauseRoom")return Jy();if(t==="nextRoom")return nr&&(nr=!1,Ie('[data-a="pauseRoom"]').outerHTML=it("pauseRoom","Pause","Pause tour")),mf();if(t==="endRoom")return xs();if(t==="roomCase")return Jp(nn.find(s=>s.id===i));if(t==="target")return Ie("#search").value=decodeURIComponent(i),fi({q:decodeURIComponent(i)});if(t==="history"){da=!da,lf(),Hn.scrollTop=0;return}if(t==="sound"){ua??=new AudioContext,ua.resume(),fs=!fs,Vy(),lf();return}if(t==="dismiss")return Pr.replaceChildren();if(t==="arrival")return Pr.replaceChildren(),hs(nn.find(s=>s.id===i));if(t==="event")return hs(Wn[Di]);if(t==="replay"){if(ds)return Ui();Ni=!1,gt("spin",!1),xa(),nf(Di===Wn.length-1?0:Di),e.innerHTML=rt("Pause"),e.dataset.hint="Pause timeline",e.setAttribute("aria-label",e.dataset.hint),ds=setInterval(()=>{if(Di>=Wn.length-1)return Ui();nf(Di+1)},2300/ca);return}if(t==="banks")return fi({banks:Oe.banks?"":"1"});if(t==="allbanks")return Oe.banks="1",fa("Incidents");if(t==="banklist")return YE();if(t==="close")return e.closest("dialog").close();if(t==="go")return i==="News"&&(tr=!1),fa(i);if(t==="set"||t==="drill"){Ie("#drawer").close(),t==="drill"&&(_t==="Overview"&&(Oe.banks="1"),_t="Incidents"),r==="country"?Kp(a):fi({[r]:a}),t==="drill"&&scrollTo(0,0);return}if(t==="range")return fi({start:r,end:a});if(t==="remove")return fi(i==="dates"?{start:"",end:""}:{[i]:""});if(t==="reset"||t==="clear")return document.querySelectorAll("dialog").forEach(s=>s.close()),Qt="Incidents",fi({start:t==="clear"?"":ha},!0);if(Hn.contains(e)&&Hn.hidePopover(),t==="detail")return(Hn.contains(e)||e.closest("#latest")?hs:Cr)(nn.find(s=>s.id===i));if(t==="news"){let s=uf[i];return Lr(s.title,"<p>"+de(s.source)+" \xB7 "+ff(s.date)+"</p><br>"+rn(s.link,"Open original report")+"<p>News only \xB7 no distinct incident identified</p>")}if(t==="alltime")return fi({start:Oe.start||Oe.end?"":ha,end:""});if(t==="filters"||t==="dates")return JE();if(t==="preset"){let s=Ie("#form");return s.elements.start.value={era:ha,all:"",week:ms(6),month:ms(29)}[i],s.elements.end.value="",s.oninput()}if(Er[t])return a_(t);if(t==="method")return Lr("Coverage & methodology",ZE);if(t==="share")return navigator.clipboard.writeText(location.href).then(()=>{Ct("#toast","View link copied"),setTimeout(()=>Ct("#toast",""),2200)});if(t==="export")return $E();if(t==="next"||t==="prev"){ei+=t==="next"?1:-1,ys(),scrollTo(0,0);return}if(t==="articles"||t==="posts"){tr=t==="posts",ei=0,ys();return}if(t==="metric")return Qt=i,tl();if(t==="world"){Rr=!1,Kp(""),gt("focus","");return}if((t==="plus"||t==="minus")&&gt("zoom",t==="plus"?1.3:1/1.3),t==="spin"&&gt("spin",Ni=!Ni),t==="full")return Ie("#hero").requestFullscreen?document.fullscreenElement?document.exitFullscreen():Ie("#hero").requestFullscreen():Ie("#hero").classList.toggle("expanded");t==="mode"&&gt("mode",Qp=+i),["mode","spin"].includes(t)&&(xa(),document.querySelector('[data-a="'+e.dataset.a+'"]')?.focus({preventScroll:!0}))};document.oninput=n=>{if(n.target.id==="commands")return Yy(n.target.value);if(n.target.closest("#periods"))return Xy();if(n.target.id==="scrub")return Ui(),Ni=!1,gt("spin",!1),xa(),nf(+n.target.value);n.target.id==="search"&&fi({q:n.target.value})};document.onchange=n=>{Fi.change(n.target)||n.target.id==="sort"&&(Ku=n.target.value,ei=0,ys())};var Ny;function KE(){clearInterval(Ny);let n=Ie("#stars"),e=n.getContext("2d");if(n.width=n.clientWidth,n.height=n.clientHeight,!n.width)return;let t="01\u30E1\u30A2\u30B9\u30AB\u30CF\u30BF\u30DF\u30ED\u30E6\u30CB\u30C4\u30CA\u30C6\u30A2\u30A4\u30B5\u30F2\u30AD\u30E8\u30B7\u30EF\u30D5\u30E90123456789",i=Array.from({length:Math.floor(n.width/21)},(a,s)=>({x:s*21,y:Math.random()*(n.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}));e.font="12px monospace";function r(){if(!document.hidden){e.clearRect(0,0,n.width,n.height);for(let a of i){a.y=(a.y+a.v)%(n.height+500);for(let s=0;s<28;s++){let o=a.y-s*16;o<0||o>n.height||(e.globalAlpha=(s===0?1.45:1-s/28)*a.a,e.fillStyle=s?"#16fb76":"#94ffba",e.fillText(t[Math.abs((a.x*73+s*41+Math.floor(a.y/160)*53)%t.length)],a.x,o))}}}}r(),matchMedia("(prefers-reduced-motion: reduce)").matches||(Ny=setInterval(r,42))}var ui=document.createElement("div");ui.id="hint";ui.hidden=!0;function nl(){ui.hidden=!0}function s_(n){let e=n.target.closest("[data-hint]");if(!e||n.pointerType==="touch")return nl();let t=e.closest("dialog")||document.fullscreenElement||document.body;ui.parentNode!==t&&t.append(ui),ui.textContent=e.dataset.hint,ui.hidden=!1;let i=e.getBoundingClientRect();ui.style.left=Math.max(6,Math.min(innerWidth-ui.offsetWidth-6,i.left+(i.width-ui.offsetWidth)/2))+"px",ui.style.top=(i.bottom+46<innerHeight?i.bottom+7:i.top-39)+"px"}document.addEventListener("pointerover",s_);document.addEventListener("focusin",s_);for(let n of["scroll","pointerout","focusout","pointerdown","keydown"])document.addEventListener(n,nl,!0);async function QE(){[bn,em,ky]=await Promise.all(["countries","archive","seed"].map(t=>ME("/"+t+".json")));try{Rt=JSON.parse(localStorage.desk||"{}")}catch{}let n=location.hash.startsWith("#incident=")?location.hash.slice(10):"";zE(),zy(),tl(),!Rt.intel?.created&&!Rt.rows?.length&&(qo=void 0);let e=t=>{if(t){let i=Ln().find(r=>encodeURIComponent(r.id)===t);i?Cr(i):(Ct("#toast","This incident is no longer in the current feed."),setTimeout(()=>Ct("#toast",""),4e3))}};el().finally(()=>e(n)),window.addEventListener("hashchange",()=>{location.hash.startsWith("#incident=")&&e(location.hash.slice(10))}),new ResizeObserver(KE).observe(Ie("#hero")),gt=await sv(Ie("#globe"),bn,jE,(t,i)=>{let r=Ie("#tip");r.hidden=!t,t&&(r.textContent=qt(t)+" \xB7 "+(hi[t]||0)+" "+(hi[t]===1?Qt.slice(0,-1):Qt).toLowerCase()+(hi[t]?" \xB7 3D":""),r.style.left=Math.min(innerWidth-r.offsetWidth-6,i.clientX+12)+"px",r.style.top=i.clientY+16+"px")}),_s(),gt("mode",Qp),Jo&&gt("focus",Jo)}QE().catch(n=>{console.error(n),Ct("#toast","Some assets failed to load. Reconnect and refresh.")});setInterval(()=>{document.hidden||(document.querySelectorAll("[data-time]").forEach(n=>n.textContent=Fy(n.dataset.time)),el())},3e4);window.addEventListener("online",el);document.addEventListener("visibilitychange",()=>{document.hidden||el()});"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});document.addEventListener("fullscreenchange",()=>{if((document.fullscreenElement||document.body).append(Pr,Ie("#chatBubble")),!document.fullscreenElement)for(let e of document.querySelectorAll("#hero dialog"))document.body.append(e)});var Uy;Ie("#copyAddress").onclick=async()=>{let n=Ie("#address"),e=Ie("#copyAddress"),t=n.textContent,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{e.classList.add("manual");let r=window.getSelection(),a=document.createRange();a.selectNodeContents(n),r.removeAllRanges(),r.addRange(a);try{i=document.execCommand("copy")}catch{}i&&r.removeAllRanges()}nl(),e.classList.toggle("copied",i),Ie("#toast").textContent=i?"Contract address copied":"Address selected \xB7 Use Copy",clearTimeout(Uy),Uy=setTimeout(()=>{e.classList.remove("copied"),Ie("#toast").textContent=""},2200)}});eC();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/activity.mjs:
lucide/dist/esm/icons/arrow-left.mjs:
lucide/dist/esm/icons/arrow-right.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/bell.mjs:
lucide/dist/esm/icons/bookmark-check.mjs:
lucide/dist/esm/icons/bookmark.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/brain-circuit.mjs:
lucide/dist/esm/icons/building-complex.mjs:
lucide/dist/esm/icons/calendar-days.mjs:
lucide/dist/esm/icons/calendar-range.mjs:
lucide/dist/esm/icons/chart-no-axes-combined.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/code.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/command.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/earth.mjs:
lucide/dist/esm/icons/file-text.mjs:
lucide/dist/esm/icons/fingerprint-pattern.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/grid-3x3.mjs:
lucide/dist/esm/icons/infinity.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/layout-dashboard.mjs:
lucide/dist/esm/icons/map-pin-off.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/messages-square.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/monitor-play.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/mountain.mjs:
lucide/dist/esm/icons/network.mjs:
lucide/dist/esm/icons/newspaper.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/radio.mjs:
lucide/dist/esm/icons/rewind.mjs:
lucide/dist/esm/icons/rotate-3d.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/satellite.mjs:
lucide/dist/esm/icons/scan-eye.mjs:
lucide/dist/esm/icons/search.mjs:
lucide/dist/esm/icons/share-2.mjs:
lucide/dist/esm/icons/shield.mjs:
lucide/dist/esm/icons/skip-back.mjs:
lucide/dist/esm/icons/skip-forward.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/telescope.mjs:
lucide/dist/esm/icons/terminal.mjs:
lucide/dist/esm/icons/volume-2.mjs:
lucide/dist/esm/icons/volume-x.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.96.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
