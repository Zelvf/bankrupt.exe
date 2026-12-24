(()=>{var pe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Ny=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function of(n){let e=n.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase(),t=/ddos/i.test(n)?"ddos":/ransomware/i.test(n)?"ransomware":/data breach|data leak/i.test(n)?"breach":"",i=n.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1];return{group:e,type:t,event:i}}function ds(n,e,t=!1){let i=of(n.reports.map(s=>s.normalized||s.title).join(" ")),r=of(e.normalized||e.title);if(i.event&&r.event)return i.event===r.event;if(i.group&&r.group&&i.group!==r.group||i.type&&r.type&&i.type!==r.type&&[i.type,r.type].includes("ddos"))return!1;let a=Math.abs(Date.parse(e.date)-Date.parse(n.date))/864e5;return a<=90&&Uy(n.reports.map(s=>s.title).join(" "),e.title)>=.6?!0:t||a<(r.group&&i.group===r.group||r.type&&i.type===r.type||!n.id.startsWith("A")?90:14)}function Zp(n){if(!n.reports.length)return;let e=n.reports.map(i=>i.title).join(" | "),t=of(e).group;n.publishers=new Set(n.reports.map(i=>(i.source||"unknown").toLowerCase().split(" \xB7 ")[0])).size,n.confidence==="Automated"&&(n.confidence=/claim|alleged|suspected/i.test(e)?"Claim":n.publishers>1?"Multiple reports":"Automated",n.evidence+=" "+n.publishers+" named publisher(s). Headline matches are provisional."),t&&(n.group=t),!n.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(e)&&(n.ai="AI involvement stated in linked headline");for(let i of n.reports){if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(i.title))continue;let r=i.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i);if(r&&!n.loss){let s=Number(r[2].replaceAll(",",""))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[r[3]?.toLowerCase()]||1);Number.isSafeInteger(s)&&(n.money=[{"\u20AC":"EUR","\xA3":"GBP"}[r[1]]||r[1].toUpperCase(),s],n.loss=r[0],n.lossSource=i.link)}let a=i.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i);a&&!n.records&&(n.recordCount=Number(a[1].replaceAll(",","")),n.records=a[0],n.recordSource=i.link)}}function lf(n,e=Date.now()){let t=n.map(o=>Date.parse(o.reports.at(-1)?.date||o.date)).filter(o=>o<=e),i=(o,c)=>t.filter(l=>l>e-c*864e5&&l<=e-o*864e5).length,r=[7,30,365].map(o=>[o,i(0,o),i(o,o*2)]),a=i(0,2),s=i(2,30)/14;return{periods:r,recent:a,baseline:s,warning:a>=4&&s>=1&&a>=s*2}}function Yp(n){let e=new Set;for(let[t,i]of Object.entries({cards:/card payments?|debit cards?|credit cards?/i,transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,atm:/cash withdrawals?|atms?\b/i,online:/mobile banking|online services|banking app|online banking/i,email:/mailbox|email account/i,identities:/social security|\bssns?\b/i,offline:/offline|service disruption|suspends|outage/i,theft:/theft|stolen|stole|exfiltrat/i,extortion:/extortion|ransom demand/i}))i.test(n)&&e.add(t);for(let t of n.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])e.add(t.replaceAll(",","").toLowerCase());return e}function Uy(n,e){let t=Yp(n),i=Yp(e),r=new Set([...t,...i]);return r.size<2?0:[...t].filter(a=>i.has(a)).length/r.size}function Jp(n,e,t=Date.now()){let i=new Map([["Worldwide",n]]);for(let r of n)for(let a of new Set(r.c.map(s=>e[s]?.[1]).filter(Boolean)))i.has(a)||i.set(a,[]),i.get(a).push(r);return[...i].flatMap(([r,a])=>{let s=lf(a,t);if(!s.warning)return[];let o=new Map;for(let c of a){let l=Date.parse(c.reports.at(-1)?.date||c.date);l<=t&&l>t-2*864e5&&o.set(c.cat,(o.get(c.cat)||0)+1)}return[{region:r,recent:s.recent,baseline:s.baseline,top:[...o].sort((c,l)=>l[1]-c[1])[0][0]}]})}var fs,mE,Yo=pe(()=>{fs=[["Bank of America","US","bofa"],["JPMorgan Chase","US","jp morgan chase","jpmorgan"],["Citibank","US","citigroup"],["Wells Fargo","US"],["Western Alliance Bank","US"],["Huntington Bank","US"],["FinWise Bank","US"],["Deutsche Bank","DE","\u30C9\u30A4\u30C4\u9280\u884C"],["Commerzbank","DE"],["Santander","ES","banco santander"],["BBVA","ES"],["CaixaBank","ES"],["HSBC","GB","\u6ED9\u8C50\u9280\u884C","\u6C47\u4E30\u94F6\u884C"],["Barclays","GB"],["Cr\xE9dit Agricole","FR"],["BNP Paribas","FR"],["La Banque Postale","FR"],["Soci\xE9t\xE9 G\xE9n\xE9rale","FR"],["Banco do Brasil","BR"],["Banco Ita\xFA","BR","ita\xFA unibanco"],["Banco Bradesco","BR"],["State Bank of India","IN","\u092D\u093E\u0930\u0924\u0940\u092F \u0938\u094D\u091F\u0947\u091F \u092C\u0948\u0902\u0915"],["Bank of India","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u0907\u0902\u0921\u093F\u092F\u093E"],["HDFC Bank","IN","\u090F\u091A\u0921\u0940\u090F\u092B\u0938\u0940 \u092C\u0948\u0902\u0915"],["ICICI Bank","IN","\u0906\u0908\u0938\u0940\u0906\u0908\u0938\u0940\u0906\u0908 \u092C\u0948\u0902\u0915"],["Bank of China","CN","\u4E2D\u56FD\u94F6\u884C","\u4E2D\u570B\u9280\u884C"],["ICBC","CN","\u4E2D\u56FD\u5DE5\u5546\u94F6\u884C","\u4E2D\u570B\u5DE5\u5546\u9280\u884C"],["Cathay United Bank","TW","\u570B\u6CF0\u4E16\u83EF\u9280\u884C"],["MUFG Bank","JP","\u4E09\u83F1UFJ\u9280\u884C"],["Mizuho Bank","JP","\u307F\u305A\u307B\u9280\u884C"],["SMBC Bank","JP","\u4E09\u4E95\u4F4F\u53CB\u9280\u884C"],["Sberbank","RU","\u0441\u0431\u0435\u0440\u0431\u0430\u043D\u043A"],["VTB Bank","RU","\u0431\u0430\u043D\u043A \u0432\u0442\u0431"],["Al Rajhi Bank","SA","\u0645\u0635\u0631\u0641 \u0627\u0644\u0631\u0627\u062C\u062D\u064A"],["National Bank of Egypt","EG","\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A"],["Qatar National Bank","QA","\u0628\u0646\u0643 \u0642\u0637\u0631 \u0627\u0644\u0648\u0637\u0646\u064A"],["Zenith Bank","NG"],["Access Bank","NG"],["Punjab & Sind Bank","IN","punjab and sind bank"],["Bank of Maharashtra","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],["Caixa Geral de Dep\xF3sitos","PT"],["Belize Bank","BZ"]],mE=fs.flatMap(([n,e,...t])=>[n,...t].map(i=>[i.toLowerCase(),n,e])).sort((n,e)=>e[0].length-n[0].length)});function an(n){if(!n)return!1;if(n.coverage==="Archive")return Fy.has(n.id);if(n.id.startsWith("B_")||n.id==="L27")return!0;let e=(n.org||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");return!(!Oy.test(e)&&!fs.some(([t])=>t===n.org)||zy.test(e)||Vy.test(n.title)||/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(e)||/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(n.title))}function jp(n){return{...n,org:By[n.id]||n.org,c:ky[n.id]||n.c}}function $p(n,e=3){return n.filter(t=>an(t)&&t.date).map(t=>{let i=t.coverage==="Feed"?t.reports.at(-1):null;return{item:t,id:t.id,title:i?.title||t.title,date:i?.date,sortDate:i?.date||t.date}}).sort((t,i)=>i.sortDate.localeCompare(t.sortDate)||t.id.localeCompare(i.id)).slice(0,e)}var Fy,By,ky,Oy,zy,Vy,cf=pe(()=>{Yo();Fy=new Set("4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177".split(" ").map(n=>"E"+n)),By={E3989:"Bank of Italy",E3785:"ICBC London",E3700:"Iranian banks",E3467:"Santander",E3134:"Cr\xE9dit Agricole",E2440:"Pakistani public sector bank",E2433:"Russian bank",E2286:"Portuguese banks",E2151:"Israeli banks",E2027:"VTB Bank",E2019:"Mexican banks",E2015:"Petersburg Social Commercial Bank",E1753:"VTB Bank",E1575:"Ukrainian banks",E1511:"Ukrainian bank",E1144:"Cosmos Bank",E1056:"Far Eastern Bank",E911:"Polish banks",E177:"Citigroup"},ky={E4092:["UG"],E2433:["RU"],E911:["PL"]},Oy=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i,zy=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i,Vy=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i});var Kp,Qp=pe(()=>{cf();Kp=n=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(n)});function $o(n,e=Date.now()){let t=n.filter(l=>jo(l,7,e)),i=t.length,r=new Set(t.flatMap(l=>l.c)).size,a=t.filter(l=>l.money||l.recordCount>0).length,s=t.filter(l=>/disruption|ransomware|theft|destruction/i.test(l.cat)).length,o=[Math.min(40,4*i),Math.min(25,5*r),Math.min(20,s*5),Math.min(15,a*5)],c=o.reduce((l,u)=>l+u,0);return{week:t,places:r,factors:o,score:c,label:["Minimal","Guarded","Elevated","Severe","Critical"][Math.max(0,Math.ceil(c/20)-1)],single:t.filter(l=>l.reports?.length===1).length}}function Jo(n){let e={},t={},i={},r=0,a=(s,[o,c])=>s[o]=(s[o]||0)+c;for(let s of n)s.money&&a(e,s.money),s.id==="B_maha"&&a(i,["INR",392e5]),s.id==="E842"&&a(t,["USD",81e6]),s.id==="E1144"&&a(t,["USD",135e5]),s.recordCount>0&&(r+=s.recordCount);return{reported:e,stolen:t,returned:i,records:r}}function em(n,e,t,i=[]){let r=Zo(e),a=/24 hours|today|last day/.test(r)?1:/week|7 days/.test(r)?7:/month|30 days/.test(r)?30:0,s=r.match(/\b(?:19|20)\d\d\b/)?.[0],o=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(r),c=/actor|group|who |gang|responsib/.test(r),l=new Set(r.split(" ").filter(g=>g.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(g))),u=g=>[g.org,Qt(g),...g.c.map(v=>t[v]?.[0]),...g.aliases||[]].some(v=>v&&Zo(v).split(" ").some(w=>l.has(w))),d=n.filter(g=>g.org&&g.org!=="Not available"&&r.includes(Zo(g.org))),f=d.length?d:n.filter(u),p=(f.length?f:i.length&&!a&&!s&&!/all banks|worldwide|global/.test(r)?n.filter(g=>i.includes(g.id)):n).filter(g=>(!a||jo(g,a))&&(!s||Er(g)?.startsWith(s))).sort(hs);if(!f.length&&(!i.length||a||s||/worldwide|global/.test(r))){o&&(p=p.filter(g=>g.money||g.loss||["E842","E1144"].includes(g.id))),c&&(p=p.filter(g=>Qt(g))),/\bai\b|artificial intelligence/.test(r)&&(p=p.filter(g=>g.ai));for(let g of["ransomware","ddos","data breach"])r.includes(g)&&(p=p.filter(v=>Zo(v.cat+" "+v.title+" "+v.impact).includes(g)))}o&&p.sort((g,v)=>+!!(v.money||["E842","E1144"].includes(v.id))-+!!(g.money||["E842","E1144"].includes(g.id)));let y=Jo(p),m=p.length+" matching bank incident"+(p.length===1?"":"s")+(a?" in the last "+a+" day"+(a>1?"s":""):s?" in "+s:"")+".";if(o&&(m+=" Reported estimates \xB7 "+Ar(y.reported)+". Documented theft \xB7 "+Ar(y.stolen)+". Documented returns \xB7 "+Ar(y.returned)+"."),/countr/.test(r)){let g={};for(let v of p)for(let w of v.c)if(o){let _=Jo([v]);for(let[E,b]of Object.entries({..._.reported,..._.stolen}))g[E]??={},g[E][w]=(g[E][w]||0)+b}else g.incidents??={},g.incidents[w]=(g.incidents[w]||0)+1;for(let[v,w]of Object.entries(g)){let[_,E]=Object.entries(w).sort((b,x)=>x[1]-b[1])[0];m+=" "+t[_][0]+" leads \xB7 "+E.toLocaleString("en-US")+" "+v+"."}}return p.length||(m="No matching bank reports in the available coverage. Try another institution or a wider period."),{intro:m,found:p}}var Gy,uf,Qt,Er,ff,hs,jo,Ar,Zo,tm=pe(()=>{Gy={E3585:"LockBit",E2773:"LockBit",E2253:"LockBit",E2422:"BlackCat",E2291:"Anonymous Sudan",E2151:"Anonymous Sudan",E2015:"NB65",E1753:"IT Army of Ukraine",E1818:"IT Army of Ukraine",E1653:"IT Army of Ukraine",E1945:"NoName057(16)",E2297:"NoName057(16)",E1056:"Lazarus",E842:"Lazarus",E911:"Lazarus",E817:"Lazarus",E752:"Lazarus",E1134:"APT38",E769:"Monte Melkonian Cyber Army",E902:"Monte Melkonian Cyber Army",E4079:"Near2tlg",B_sepah:"Predatory Sparrow"},uf={BlackCat:"ALPHV",Lazarus:"HIDDEN COBRA (overlapping designation)","Monte Melkonian Cyber Army":"MMCA"},Qt=n=>Gy[n.id]||n.group||"",Er=n=>n.reports?.at(-1)?.date||n.date,ff=n=>n.reports?.[0]?.link||n.links?.find(e=>e.startsWith("https://"))||"https://zenodo.org/records/14965395",hs=(n,e)=>(Er(e)||"").localeCompare(Er(n)||""),jo=(n,e,t=Date.now())=>{let i=t-Date.parse(Er(n));return i>=0&&i<e*864e5};Ar=n=>Object.entries(n).map(([e,t])=>e+" "+t.toLocaleString("en-US")).join(" \xB7 ")||"Unknown",Zo=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()});var Gn,df=pe(()=>{Gn={VA:["Vatican City",41.903,12.453],SM:["San Marino",43.936,12.442],LI:["Vaduz",47.134,9.517],LU:["Luxembourg",49.612,6.13],FM:["Palikir",6.917,158.15],MH:["Majuro",7.103,171.38],TV:["Funafuti",-8.517,179.217],PW:["Melekeok",7.487,134.627],MC:["Monaco",43.74,7.407],KI:["Tarawa",1.338,173.018],KM:["Moroni",-11.704,43.24],AD:["Andorra",42.5,1.516],TT:["Port-of-Spain",10.652,-61.517],RW:["Kigali",-1.952,30.059],SZ:["Mbabane",-26.317,31.133],SI:["Ljubljana",46.055,14.515],SK:["Bratislava",48.15,17.117],QA:["Doha",25.287,51.533],ME:["Podgorica",42.466,19.266],CH:["Bern",46.917,7.467],DM:["Roseau",15.301,-61.387],DJ:["Djibouti",11.595,43.148],GM:["Banjul",13.454,-16.592],MK:["Skopje",42,21.433],BB:["Bridgetown",13.102,-59.617],BI:["Bujumbura",-3.376,29.36],VC:["Kingstown",13.148,-61.212],LC:["Castries",14.002,-61],KN:["Basseterre",17.302,-62.717],MU:["Port Louis",-20.167,57.5],GD:["Saint George's",12.053,-61.742],BH:["Manama",26.236,50.583],AG:["Saint John's",17.118,-61.85],UY:["Montevideo",-34.856,-56.173],TG:["Lom\xE9",6.134,1.221],TN:["Tunis",36.803,10.18],AE:["Abu Dhabi",24.467,54.367],TM:["Ashgabat",37.95,58.383],ZM:["Lusaka",-15.415,28.281],ZW:["Harare",-17.816,31.043],TL:["Dili",-8.559,125.579],VU:["Port Vila",-17.733,168.317],HN:["Tegucigalpa",14.104,-87.219],GY:["Georgetown",6.802,-58.167],IS:["Reykjav\xEDk",64.15,-21.95],HT:["Port-au-Prince",18.543,-72.338],UG:["Kampala",.319,32.581],SR:["Paramaribo",5.835,-55.167],NE:["Niamey",13.519,2.115],TJ:["Dushanbe",38.56,68.774],PY:["Asunci\xF3n",-25.294,-57.643],NI:["Managua",12.155,-86.27],SL:["Freetown",8.472,-13.236],PK:["Islamabad",33.702,73.165],NP:["Kathmandu",27.719,85.315],ZA:["Cape Town",-33.918,18.433],PG:["Port Moresby",-9.465,147.193],SB:["Honiara",-9.438,159.95],PA:["Panama City",8.97,-79.535],MA:["Rabat",34.025,-6.836],MD:["Chi\u0219in\u0103u",47.005,28.858],MZ:["Maputo",-25.953,32.587],SO:["Mogadishu",2.069,45.365],OM:["Muscat",23.613,58.593],LK:["Colombo",6.932,79.858],MN:["Ulaanbaatar",47.919,106.915],NA:["Windhoek",-22.57,17.084],NG:["Abuja",9.085,7.531],GW:["Bissau",11.865,-15.598],JO:["Amman",31.952,35.931],LT:["Vilnius",54.683,25.317],LV:["Riga",56.95,24.1],KG:["Bishkek",42.875,74.583],LS:["Maseru",-29.317,27.483],MG:["Antananarivo",-18.915,47.515],EC:["Quito",-.213,-78.502],CR:["San Jos\xE9",9.937,-84.086],SV:["San Salvador",13.712,-89.205],JM:["Kingston",17.977,-76.767],TD:["N'Djamena",12.115,15.047],GQ:["Malabo",3.75,8.783],ER:["Asmara",15.333,38.933],HR:["Zagreb",45.8,16],EE:["Tallinn",59.434,24.728],MW:["Lilongwe",-13.983,33.783],GT:["Guatemala City",14.623,-90.529],GA:["Libreville",.385,9.458],FJ:["Suva",-18.133,178.442],MR:["Nouakchott",18.086,-15.975],ML:["Bamako",12.652,-8.002],LB:["Beirut",33.874,35.508],GE:["Tbilisi",41.727,44.789],KZ:["Nur-Sultan",51.181,71.428],LA:["Vientiane",17.967,102.6],CG:["Brazzaville",-4.257,15.283],GN:["Conakry",9.533,-13.682],CI:["Abidjan",5.322,-4.042],CA:["Ottawa",45.419,-75.702],RS:["Belgrade",44.821,20.466],BN:["Bandar Seri Begawan",4.883,114.933],BO:["La Paz",-16.496,-68.152],BZ:["Belmopan",17.252,-88.767],CF:["Bangui",4.367,18.558],CM:["Yaound\xE9",3.869,11.515],AL:["Tirana",41.328,19.819],AM:["Yerevan",40.183,44.512],AZ:["Baku",40.397,49.86],KH:["Phnom Penh",11.552,104.915],BJ:["Cotonou",6.402,2.518],BG:["Sofia",42.685,23.315],BY:["Minsk",53.902,27.565],BT:["Thimphu",27.473,89.639],BW:["Gaborone",-24.646,25.912],AU:["Canberra",-35.283,149.129],BF:["Ouagadougou",12.372,-1.527],BA:["Sarajevo",43.85,18.383],MM:["Naypyidaw",19.769,96.117],BM:["Hamilton",32.294,-64.784],TO:["Nuku'alofa",-21.139,-175.221],SC:["Victoria",-4.617,55.45],ST:["S\xE3o Tom\xE9",.333,6.733],WS:["Apia",-13.842,-171.739],MT:["Valletta",35.9,14.515],MV:["Mal\xE9",4.167,73.5],IL:["Jerusalem",31.778,35.207],CV:["Praia",14.917,-23.517],BS:["Nassau",25.083,-77.35],CY:["Nicosia",35.167,33.367],NZ:["Wellington",-41.3,174.783],VN:["Hanoi",21.035,105.848],TR:["Ankara",39.929,32.862],HU:["Budapest",47.502,19.081],YE:["Sanaa",15.357,44.205],RO:["Bucharest",44.435,26.098],SY:["Damascus",33.502,36.298],PT:["Lisbon",38.725,-9.147],SD:["Khartoum",15.59,32.532],NO:["Oslo",59.919,10.748],PL:["Warsaw",52.252,20.998],KP:["Pyongyang",39.021,125.753],TZ:["Dar es Salaam",-6.798,39.266],IE:["Dublin",53.335,-6.251],LR:["Monrovia",6.315,-10.8],MY:["Kuala Lumpur",3.169,101.698],CU:["Havana",23.134,-82.366],CZ:["Prague",50.085,14.464],KW:["Kuwait City",29.372,47.976],DO:["Santo Domingo",18.472,-69.902],GH:["Accra",5.552,-.219],LY:["Tripoli",32.892,13.18],FI:["Helsinki",60.178,24.932],DK:["K\xF8benhavn",55.681,12.562],BR:["Bras\xEDlia",-15.781,-47.918],BE:["Brussels",50.835,4.331],BD:["Dhaka",23.725,90.407],AO:["Luanda",-8.836,13.232],DZ:["Algiers",36.765,3.049],VE:["Caracas",10.503,-66.919],UA:["Kyiv",50.435,30.515],UZ:["Tashkent",41.314,69.293],ES:["Madrid",40.402,-3.685],SE:["Stockholm",59.353,18.095],TH:["Bangkok",13.752,100.515],PE:["Lima",-12.046,-77.052],SN:["Dakar",14.718,-17.475],NL:["Amsterdam",52.352,4.915],KR:["Seoul",37.568,126.998],PH:["Manila",14.606,120.98],DE:["Berlin",52.524,13.4],CD:["Kinshasa",-4.328,15.313],IN:["New Delhi",28.6,77.2],GR:["Athens",37.985,23.731],IQ:["Baghdad",33.341,44.392],ET:["Addis Ababa",9.035,38.698],IR:["Tehran",35.674,51.422],AR:["Buenos Aires",-34.601,-58.399],AF:["Kabul",34.519,69.181],AT:["Vienna",48.202,16.365],TW:["Taipei",25.036,121.568],US:["Washington,  D.C.",38.901,-77.011],GB:["London",51.502,-.119],SA:["Riyadh",24.643,46.771],RU:["Moscow",55.754,37.614],MX:["Mexico City",19.444,-99.133],IT:["Rome",41.898,12.481],CN:["Beijing",39.931,116.386],KE:["Nairobi",-1.281,36.815],ID:["Jakarta",-6.172,106.827],CO:["Bogota",4.598,-74.085],EG:["Cairo",30.052,31.248],JP:["Tokyo",35.687,139.749],FR:["Paris",48.869,2.331],CL:["Santiago",-33.448,-70.669],SG:["Singapore",1.295,103.854]}});var Ko,nm=pe(()=>{Ko={B_wa:["B_wa.ico","https://www.westernalliancebancorporation.com/themes/custom/cohesion-theme-child/favicon.ico"],B_bz:["B_bz.png","https://www.belizebank.com/favicon.ico"],B_arg:["B_arg.png","https://www.argenta.be/etc.clientlibs/argenta/clientlibs/clientlib-site/resources/img/favicons/favicon-32x32.png"],B_ibc:["B_ibc.ico","https://www.ibc.com/favicon.ico"],B_tw:["B_tw.ico","https://www.cathaybk.com.tw/favicon.ico"],B_bred:["B_bred.png","https://www.bred.fr/icon_bred.png"],B_buck:["B_buck.png","https://www.joinbsb.com/assets/img/logos/favicons/favicon-96x96.png"],B_amp:["B_amp.ico","https://www.amp.com.au/etc.clientlibs/amp-2024/clientlibs/clientlib-react/resources/assets/images/favicon.ico"],B_finwise:["B_finwise.png","https://www.finwise.bank/wp-content/uploads/2022/10/cropped-blue-owl-favicon-32x32.png"],E3989:["E3989.png","https://www.bancaditalia.it/application/themes/bdi2/img/favicon.png"],E3585:["E3585.png","https://www.getevolved.com/wp-content/uploads/2025/03/Logo.png"],E3559:["E3559.png","https://www.truist.com/favicon.ico"],E3969:["E3969.png","https://nbg.gov.ge/images/favicon.png"],E3634:["E3634.png","https://www.bb.org.bd/en/assets/img/website/favicon.png"],E3321:["E3321.png","https://cbl.gov.ly/micifaf/2023/07/favicon.png"],E3145:["E3145.ico","https://www.southstatebank.com/favicon.ico?favicon.0puxwa3m-hw_d.ico"],E3467:["E3467.png","https://www.santander.com/content/dam/santander-com/resources/favicon/apple-touch-icon.png"],E2773:["E2773.png","https://www.icbc.com.cn/favicon.ico"],E3134:["E3134.png","https://www.credit-agricole.com/themes/custom/prothis/images/favicons/apple-touch-icon.png"],E2362:["E2362.png","https://www.eib.org/img/icons/favicons/favicon-32x32.png?v=0.1"],E2469:["E2469.ico","https://www.intesasanpaolo.com/etc/designs/vetrina/favicon.ico"],E2347:["E2347.ico","https://www.dbsa.org/themes/custom/dbsa2020/favicon.ico"],E2046:["E2046.ico","https://www.td.com/etc.clientlibs/tdsite/clientlibs/clientlib-wealth/resources/images/favicon.ico"],E177:["E177.png","https://www.citigroup.com/global/citigroup-ui/akpublic/images/gpa_favicon.ico"],E2291:["E2291.ico","https://www.bankfab.com/favicon.ico"],B_nab:["B_nab.ico","https://www.nab.com.au/favicon.ico"],E442:["E442.ico","https://www.federalreserve.gov/favicon.ico"],E1945:["E1945.png","https://www.eestipank.ee/favicon.ico"],E1653:["E1653.ico","https://www.cbr.ru/favicon.ico"],E1835:["E1835.ico","https://www.nationalbanken.dk/favicon.ico"],E576:["E576.png","https://www.tcmb.gov.tr/wps/wcm/connect/aceca2cb-abc7-49e9-973a-74e5e4fd986a/Favicon%281%29.png?MOD=AJPERES&amp;CACHEID=ROOTWORKSPACE-aceca2cb-abc7-49e9-973a-74e5e4fd986a-nrp7cpr"],E2297:["E2297.ico","https://www.bccroma.it/favicon.ico"],E1056:["E1056.png","https://www.feib.com.tw/static/images/common/favicon-32x32.png"],E1145:["E1145.ico","https://www.bde.es/f/webbe/INF/assets/images/favicon.ico"]}});function qy(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _g(){let n=Aa("canvas");return n.style.display="block",n}function wd(...n){let e="THREE."+n.shift();Ea?Ea("log",e,...n):console.log(e,...n)}function Sg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Sg(n);let e="THREE."+n.shift();if(Ea)Ea("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ze(...n){n=Sg(n);let e="THREE."+n.shift();if(Ea)Ea("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mi(...n){let e=n.join(" ");e in im||(im[e]=!0,Xe(...n))}function Mg(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Xr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Td(n,e){return(n%e+e)%e}function Zy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Jy(n,e,t){return n!==e?(t-n)/(e-n):0}function Ss(n,e,t){return(1-t)*n+t*e}function jy(n,e,t,i){return Ss(n,e,1-Math.exp(-t*i))}function $y(n,e=1){return e-Math.abs(Td(n,e*2)-e)}function Ky(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function e_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function t_(n,e){return n+Math.random()*(e-n)}function n_(n){return n*(.5-Math.random())}function i_(n){n!==void 0&&(rm=n);let e=rm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r_(n){return n*_s}function a_(n){return n*Ca}function s_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function o_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function fo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function l_(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),u=s((e+i)/2),d=a((e-i)/2),f=s((e-i)/2),h=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*u,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*h,o*l);break;case"YXY":n.set(c*h,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*h,o*u,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ad(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Tg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function c_(){let n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===bt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===bt&&(r.r=ba(r.r),r.g=ba(r.g),r.b=ba(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?As:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:e,whitePoint:i,transfer:As,toXYZ:sm,fromXYZ:om,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:sm,fromXYZ:om,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function _f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Cf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Pr.fromArray(n,a);let o=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),c=e.dot(Pr),l=t.dot(Pr),u=i.dot(Pr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function A_(n,e,t,i,r,a,s,o){let c;if(e.side===Sn?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===pr,o),c===null)return null;xl.copy(o),xl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(xl);return l<t.near||l>t.far?null:{distance:l,point:xl.clone(),object:n}}function vl(n,e,t,i,r,a,s,o,c,l){n.getVertexAttribute("position",o,ul),n.getVertexAttribute("position",c,fl),n.getVertexAttribute("position",l,dl);let u=A_(n,e,t,i,ul,fl,dl,Sm);if(u){let d=new B;Ps.getBarycoord(Sm,ul,fl,dl,d),r&&(n.getVertexAttribute("uv",o,hl),n.getVertexAttribute("uv",c,pl),n.getVertexAttribute("uv",l,ml),u.uv=new ue().addScaledVector(hl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z)),a&&(n.getVertexAttribute("uv1",o,hl),n.getVertexAttribute("uv1",c,pl),n.getVertexAttribute("uv1",l,ml),u.uv1=new ue().addScaledVector(hl,d.x).addScaledVector(pl,d.y).addScaledVector(ml,d.z)),s&&(n.getVertexAttribute("normal",o,vm),n.getVertexAttribute("normal",c,ym),n.getVertexAttribute("normal",l,_m),u.normal=new B().addScaledVector(vm,d.x).addScaledVector(ym,d.y).addScaledVector(_m,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new B,materialIndex:0};Ps.getNormal(ul,fl,dl,f.normal),u.face=f,u.barycoord=d}return u}function Sl(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(Xl.fromBufferAttribute(o,r),Yl.fromBufferAttribute(o,a),t.distanceSqToSegment(Xl,Yl,Nf,wm)>i)return;Nf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Nf);if(!(l<e.near||l>e.far))return{distance:l,point:wm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function Ed(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,u,d){let f=(s-a)/l-(o-a)/(l+u)+(o-s)/u,h=(o-s)/u-(c-s)/(u+d)+(c-o)/d;f*=u,h*=u,r(s,o,f,h)},calc:function(a){let s=a*a,o=s*a;return n+e*a+t*s+i*o}}}function Rm(n,e,t,i,r){let a=(i-e)*.5,s=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+s)*c+(-3*t+3*i-2*a-s)*o+a*n+t}function C_(n,e){let t=1-n;return t*t*e}function R_(n,e){return 2*(1-n)*n*e}function P_(n,e){return n*n*e}function Ms(n,e,t,i){return C_(n,e)+R_(n,t)+P_(n,i)}function L_(n,e){let t=1-n;return t*t*t*e}function I_(n,e){let t=1-n;return 3*t*t*n*e}function D_(n,e){return 3*(1-n)*n*n*e}function N_(n,e){return n*n*n*e}function bs(n,e,t,i,r){return L_(n,e)+I_(n,t)+D_(n,i)+N_(n,r)}function U_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Eg(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=z_(n,e,a,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let f=t;f<r;f+=t){let h=n[f],p=n[f+1];h<o&&(o=h),p<c&&(c=p),h>u&&(u=h),p>d&&(d=p)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Vs(a,s,t,o,c,l,0),s}function Eg(n,e,t,i,r){let a;if(r===$_(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Pm(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Pm(s/i|0,n[s],n[s+1],a);return a&&Ua(a,a.next)&&(Hs(a),a=a.next),a}function Or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ua(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Hs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&q_(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?B_(n,i,r,a):F_(n)){e.push(c.i,n.i,l.i),Hs(n),n=l.next,o=l.next;continue}if(n=l,n===o){s?s===1?(n=k_(Or(n),e),Vs(n,e,t,i,r,a,2)):s===2&&O_(n,e,t,i,r,a):Vs(Or(n),e,t,i,r,a,1);break}}}function F_(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(r,a,s),d=Math.min(o,c,l),f=Math.max(r,a,s),h=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&ys(r,o,a,c,s,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function B_(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Bt(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,u=r.y,d=a.y,f=s.y,h=Math.min(o,c,l),p=Math.min(u,d,f),y=Math.max(o,c,l),m=Math.max(u,d,f),g=Wf(h,p,e,t,i),v=Wf(y,m,e,t,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=g&&_&&_.z<=v;){if(w.x>=h&&w.x<=y&&w.y>=p&&w.y<=m&&w!==r&&w!==s&&ys(o,u,c,d,l,f,w.x,w.y)&&Bt(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=h&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==s&&ys(o,u,c,d,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=g;){if(w.x>=h&&w.x<=y&&w.y>=p&&w.y<=m&&w!==r&&w!==s&&ys(o,u,c,d,l,f,w.x,w.y)&&Bt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=h&&_.x<=y&&_.y>=p&&_.y<=m&&_!==r&&_!==s&&ys(o,u,c,d,l,f,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function k_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ua(i,r)&&Rg(i,t,t.next,r)&&Gs(i,r)&&Gs(r,i)&&(e.push(i.i,t.i,r.i),Hs(t),Hs(t.next),t=n=r),t=t.next}while(t!==n);return Or(t)}function O_(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Z_(s,o)){let c=Pg(s,o);s=Or(s,s.next),c=Or(c,c.next),Vs(s,e,t,i,r,a,0),Vs(c,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function z_(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,c=a<s-1?e[a+1]*i:n.length,l=Eg(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Y_(l))}r.sort(V_);for(let a=0;a<r.length;a++)t=G_(r[a],t);return t}function V_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function G_(n,e){let t=H_(n,e);if(!t)return e;let i=Pg(t,n);return Or(i,i.next),Or(t,t.next)}function H_(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(Ua(n,t))return t;do{if(Ua(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,s=t.x<t.next.x?t:t.next,d===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Cg(r<l?i:a,r,c,l,r<l?a:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);Gs(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&W_(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function W_(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function q_(n,e,t,i){let r=n;do r.z===0&&(r.z=Wf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,X_(r)}function X_(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,c--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function Wf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Y_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cg(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ys(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Cg(n,e,t,i,r,a,s,o)}function Z_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!J_(n,e)&&(Gs(n,e)&&Gs(e,n)&&j_(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||Ua(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ua(n,e){return n.x===e.x&&n.y===e.y}function Rg(n,e,t,i){let r=bl(Bt(n,e,t)),a=bl(Bt(n,e,i)),s=bl(Bt(t,i,n)),o=bl(Bt(t,i,e));return!!(r!==a&&s!==o||r===0&&Ml(n,t,e)||a===0&&Ml(n,i,e)||s===0&&Ml(t,n,i)||o===0&&Ml(t,e,i))}function Ml(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function bl(n){return n>0?1:n<0?-1:0}function J_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Rg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gs(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function j_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pg(n,e){let t=qf(n.i,n.x,n.y),i=qf(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Pm(n,e,t,i){let r=qf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Hs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $_(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}function Lm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Im(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Q_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Dm(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Dm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let r in i)e[r]=i[r]}return e}function Dm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function eS(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function ya(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Ig(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function iS(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function rS(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=Ig(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=iS(a,e,t,i,r);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}function Nm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Um(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Fm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ld(n,e,t,i){let r=hS(i);switch(t){case xd:return n*e;case yd:return n*e/r.components*r.byteLength;case Sc:return n*e/r.components*r.byteLength;case gr:return n*e*2/r.components*r.byteLength;case Mc:return n*e*2/r.components*r.byteLength;case vd:return n*e*3/r.components*r.byteLength;case si:return n*e*4/r.components*r.byteLength;case bc:return n*e*4/r.components*r.byteLength;case ao:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ec:return Math.max(n,16)*Math.max(e,8)/4;case wc:case Ac:return Math.max(n,8)*Math.max(e,8)/2;case Cc:case Rc:case Lc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pc:case co:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zc:case Jc:case jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $c:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hS(n){switch(n){case bn:case hd:return{byteLength:1,components:1};case Ga:case pd:case ai:return{byteLength:2,components:1};case yc:case _c:return{byteLength:2,components:4};case ri:case vc:case wn:return{byteLength:4,components:1};case md:case gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var dr,hr,Vm,$f,Gm,Vr,Hm,za,pr,Sn,yi,Gr,Va,Kf,Qf,ed,Wm,Hr,qm,Xm,Ym,Zm,Jm,jm,$m,Km,td,nd,Qm,eg,tg,ng,ig,rg,ag,sg,og,Ll,Il,Dl,wa,Nl,Ul,Fl,Bl,id,lg,cg,_i,rd,ad,sd,od,ld,cd,ud,fd,Gi,mr,io,ro,kl,pi,Ol,kt,xc,dd,yn,ug,Wr,bn,hd,pd,Ga,vc,ri,wn,ai,yc,_c,qr,md,gd,xd,vd,si,gi,Si,yd,Sc,gr,Mc,bc,ao,so,oo,lo,wc,Tc,Ac,Ec,Cc,Rc,Pc,Lc,Ic,co,Dc,Nc,Uc,Fc,Bc,kc,Oc,zc,Vc,Gc,Hc,Wc,qc,Xc,Yc,Zc,Jc,jc,$c,Kc,uo,Qc,ws,zl,Cl,Of,zf,Vf,Gf,fg,eu,dg,Hi,vn,Ts,As,bt,Rl,hg,pg,mg,gg,_d,xg,vg,Sd,Md,yg,bd,Wn,Ta,Xy,im,Ea,bg,ii,sn,rm,_s,Ca,tu,ue,Dn,B,hf,am,je,pf,sm,om,ft,ca,Vl,u_,Ra,f_,gf,cn,Rt,Gl,Nn,Es,Hl,It,ua,Qn,d_,h_,nr,Qo,Pn,lm,cm,ki,Cs,p_,um,fa,Ii,el,ps,m_,g_,fm,dm,hm,pm,x_,da,xf,vf,yf,_n,Dr,v_,Pa,Ag,ei,Cr,nt,on,Rs,Ur,ti,Di,Sf,Ni,ha,pa,mm,Mf,bf,wf,Tf,Af,Ef,Ps,sr,Ui,ni,tl,ma,ga,xa,ir,rr,Rr,ms,nl,il,Pr,y_,Wt,rl,__,qn,La,Ia,_t,S_,gs,Rf,Fr,M_,Hn,Pf,va,Ln,xs,di,al,sl,en,Lf,b_,w_,In,T_,Oi,Fi,If,ol,ll,Br,zi,gm,Lr,cl,xm,ul,fl,dl,vm,ym,_m,hl,pl,ml,Df,gl,Sm,xl,un,Wl,Ir,E_,yl,or,Mm,ql,Ls,Xl,Yl,bm,vs,_l,Nf,wm,Zl,Tm,Am,Jl,Is,kr,Vi,Ds,Ns,xi,Us,jl,Un,Da,$l,Em,Cm,Uf,Ff,Bf,Kl,Fs,Ql,Bs,ec,ks,tc,Os,Hf,nc,zs,Na,Xf,Nr,Ws,K_,qs,lr,Xs,Ys,Lg,tS,nS,Xn,ic,vi,rc,ac,cr,sc,oc,lc,cc,Fn,ur,uc,fc,dc,Zs,fr,hc,Pl,pc,Dg,Fa,_a,mc,Js,Ba,js,kf,Bm,km,$s,Tl,Al,hi,Ks,ar,Om,zm,ln,Yf,Qs,zr,Zf,eo,Sa,Ma,ka,gc,Rd,aS,Pd,sS,oS,lS,cS,uS,fS,dS,El,Jf,Ut,wE,Oa,jf,to,no,Id=pe(()=>{dr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vm=0,$f=1,Gm=2,Vr=1,Hm=2,za=3,pr=0,Sn=1,yi=2,Gr=0,Va=1,Kf=2,Qf=3,ed=4,Wm=5,Hr=100,qm=101,Xm=102,Ym=103,Zm=104,Jm=200,jm=201,$m=202,Km=203,td=204,nd=205,Qm=206,eg=207,tg=208,ng=209,ig=210,rg=211,ag=212,sg=213,og=214,Ll=0,Il=1,Dl=2,wa=3,Nl=4,Ul=5,Fl=6,Bl=7,id=0,lg=1,cg=2,_i=0,rd=1,ad=2,sd=3,od=4,ld=5,cd=6,ud=7,fd=300,Gi=301,mr=302,io=303,ro=304,kl=1e3,pi=1001,Ol=1002,kt=1003,xc=1004,dd=1005,yn=1006,ug=1007,Wr=1008,bn=1009,hd=1010,pd=1011,Ga=1012,vc=1013,ri=1014,wn=1015,ai=1016,yc=1017,_c=1018,qr=1020,md=35902,gd=35899,xd=1021,vd=1022,si=1023,gi=1026,Si=1027,yd=1028,Sc=1029,gr=1030,Mc=1031,bc=1033,ao=33776,so=33777,oo=33778,lo=33779,wc=35840,Tc=35841,Ac=35842,Ec=35843,Cc=36196,Rc=37492,Pc=37496,Lc=37488,Ic=37489,co=37490,Dc=37491,Nc=37808,Uc=37809,Fc=37810,Bc=37811,kc=37812,Oc=37813,zc=37814,Vc=37815,Gc=37816,Hc=37817,Wc=37818,qc=37819,Xc=37820,Yc=37821,Zc=36492,Jc=36494,jc=36495,$c=36283,Kc=36284,uo=36285,Qc=36286,ws=2300,zl=2301,Cl=2302,Of=2303,zf=2400,Vf=2401,Gf=2402,fg=3200,eu=0,dg=1,Hi="",vn="srgb",Ts="srgb-linear",As="linear",bt="srgb",Rl=7680,hg=519,pg=512,mg=513,gg=514,_d=515,xg=516,vg=517,Sd=518,Md=519,yg=35044,bd="300 es",Wn=2e3,Ta=2001;Xy={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xy.Float16Array=Float16Array);im={},Ea=null;bg={[Ll]:Ll,[Dl]:Fl,[Nl]:Nl,[wa]:Ul,[Il]:Il,[Fl]:Dl,[Bl]:Bl,[Ul]:wa},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rm=1234567,_s=Math.PI/180,Ca=180/Math.PI;tu={DEG2RAD:_s,RAD2DEG:Ca,generateUUID:Xr,clamp:tt,euclideanModulo:Td,mapLinear:Zy,inverseLerp:Jy,lerp:Ss,damp:jy,pingpong:$y,smoothstep:Ky,smootherstep:Qy,randInt:e_,randFloat:t_,randFloatSpread:n_,seededRandom:i_,degToRad:r_,radToDeg:a_,isPowerOfTwo:s_,ceilPowerOfTwo:o_,floorPowerOfTwo:fo,setQuaternionFromProperEuler:l_,normalize:Tg,denormalize:wg},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=a[s+0],h=a[s+1],p=a[s+2],y=a[s+3];if(d!==y||c!==f||l!==h||u!==p){let m=c*f+l*h+u*p+d*y;m<0&&(f=-f,h=-h,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,c=c*g+f*o,l=l*g+h*o,u=u*g+p*o,d=d*g+y*o}else{c=c*g+f*o,l=l*g+h*o,u=u*g+p*o,d=d*g+y*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=a[s],f=a[s+1],h=a[s+2],p=a[s+3];return e[t]=o*p+u*d+c*h-l*f,e[t+1]=c*p+u*f+l*d-o*h,e[t+2]=l*p+u*h+o*f-c*d,e[t+3]=u*p-o*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(a/2),f=c(i/2),h=c(r/2),p=c(a/2);switch(s){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(a-l)*h,this._z=(s-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(a-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(s-r)/h,this._x=(a+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*u,this.y=i+c*u+o*l-a*d,this.z=r+c*d+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new B,am=new Dn,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],y=r[0],m=r[3],g=r[6],v=r[1],w=r[4],_=r[7],E=r[2],b=r[5],x=r[8];return a[0]=s*y+o*v+c*E,a[3]=s*m+o*w+c*b,a[6]=s*g+o*_+c*x,a[1]=l*y+u*v+d*E,a[4]=l*m+u*w+d*b,a[7]=l*g+u*_+d*x,a[2]=f*y+h*v+p*E,a[5]=f*m+h*w+p*b,a[8]=f*g+h*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*s-o*l,f=o*c-u*a,h=l*a-s*c,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(r*l-u*i)*y,e[2]=(o*i-r*s)*y,e[3]=f*y,e[4]=(u*t-r*c)*y,e[5]=(r*a-o*t)*y,e[6]=h*y,e[7]=(i*c-l*t)*y,e[8]=(s*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pf.makeScale(e,t)),this}rotate(e){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new je,sm=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),om=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=c_();Vl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ca===void 0&&(ca=Aa("canvas")),ca.width=e.width,ca.height=e.height;let r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Bi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,Ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(mf(r[s].image)):a.push(mf(r[s]))}else a=mf(r);i.url=a}return t||(e.images[this.uuid]=i),i}};f_=0,gf=new B,cn=class n extends ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,r=pi,a=yn,s=Wr,o=si,c=bn,l=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Xr(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kl:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kl:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=fd;cn.DEFAULT_ANISOTROPY=1;Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],y=c[2],m=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,_=(h+1)/2,E=(g+1)/2,b=(u+f)/4,x=(d+y)/4,M=(p+m)/4;return w>_&&w>E?w<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(w),r=b/i,a=x/i):_>E?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=b/r,a=M/r):E<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),i=x/a,r=M/a),this.set(i,r,a,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(f-u)/v,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gl=class extends ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new cn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Es=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hl=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},It=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,c,l,u,d,f,h,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,d,f,h,p,y,m)}set(e,t,i,r,a,s,o,c,l,u,d,f,h,p,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ua.setFromMatrixColumn(e,0).length(),a=1/ua.setFromMatrixColumn(e,1).length(),s=1/ua.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=s*u,h=s*d,p=o*u,y=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+p*l,t[5]=f-y*l,t[9]=-o*c,t[2]=y-f*l,t[6]=p+h*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,p=l*u,y=l*d;t[0]=f+y*o,t[4]=p*o-h,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=h*o-p,t[6]=y+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,p=l*u,y=l*d;t[0]=f-y*o,t[4]=-s*d,t[8]=p+h*o,t[1]=h+p*o,t[5]=s*u,t[9]=y-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*u,h=s*d,p=o*u,y=o*d;t[0]=c*u,t[4]=p*l-h,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=h*l-p,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,h=s*l,p=o*c,y=o*l;t[0]=c*u,t[4]=y-f*d,t[8]=p*d+h,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*d+p,t[10]=f-y*d}else if(e.order==="XZY"){let f=s*c,h=s*l,p=o*c,y=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+y,t[5]=s*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=o*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d_,e,h_)}lookAt(e,t,i){let r=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),nr.crossVectors(i,Pn),nr.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),nr.crossVectors(i,Pn)),nr.normalize(),Qo.crossVectors(Pn,nr),r[0]=nr.x,r[4]=Qo.x,r[8]=Pn.x,r[1]=nr.y,r[5]=Qo.y,r[9]=Pn.y,r[2]=nr.z,r[6]=Qo.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],y=i[6],m=i[10],g=i[14],v=i[3],w=i[7],_=i[11],E=i[15],b=r[0],x=r[4],M=r[8],I=r[12],R=r[1],U=r[5],z=r[9],A=r[13],P=r[2],C=r[6],N=r[10],F=r[14],G=r[3],W=r[7],$=r[11],oe=r[15];return a[0]=s*b+o*R+c*P+l*G,a[4]=s*x+o*U+c*C+l*W,a[8]=s*M+o*z+c*N+l*$,a[12]=s*I+o*A+c*F+l*oe,a[1]=u*b+d*R+f*P+h*G,a[5]=u*x+d*U+f*C+h*W,a[9]=u*M+d*z+f*N+h*$,a[13]=u*I+d*A+f*F+h*oe,a[2]=p*b+y*R+m*P+g*G,a[6]=p*x+y*U+m*C+g*W,a[10]=p*M+y*z+m*N+g*$,a[14]=p*I+y*A+m*F+g*oe,a[3]=v*b+w*R+_*P+E*G,a[7]=v*x+w*U+_*C+E*W,a[11]=v*M+w*z+_*N+E*$,a[15]=v*I+w*A+_*F+E*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],y=e[7],m=e[11],g=e[15],v=c*h-l*f,w=o*h-l*d,_=o*f-c*d,E=s*h-l*u,b=s*f-c*u,x=s*d-o*u;return t*(y*v-m*w+g*_)-i*(p*v-m*E+g*b)+r*(p*w-y*E+g*x)-a*(p*_-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-i*(a*u-o*c)+r*(a*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],y=e[13],m=e[14],g=e[15],v=t*o-i*s,w=t*c-r*s,_=t*l-a*s,E=i*c-r*o,b=i*l-a*o,x=r*l-a*c,M=u*y-d*p,I=u*m-f*p,R=u*g-h*p,U=d*m-f*y,z=d*g-h*y,A=f*g-h*m,P=v*A-w*z+_*U+E*R-b*I+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return e[0]=(o*A-c*z+l*U)*C,e[1]=(r*z-i*A-a*U)*C,e[2]=(y*x-m*b+g*E)*C,e[3]=(f*b-d*x-h*E)*C,e[4]=(c*R-s*A-l*I)*C,e[5]=(t*A-r*R+a*I)*C,e[6]=(m*_-p*x-g*w)*C,e[7]=(u*x-f*_+h*w)*C,e[8]=(s*z-o*R+l*M)*C,e[9]=(i*R-t*z-a*M)*C,e[10]=(p*b-y*_+g*v)*C,e[11]=(d*_-u*b-h*v)*C,e[12]=(o*I-s*U-c*M)*C,e[13]=(t*U-i*I+r*M)*C,e[14]=(y*w-p*E-m*v)*C,e[15]=(u*E-d*w+f*v)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,d=o+o,f=a*l,h=a*u,p=a*d,y=s*u,m=s*d,g=o*d,v=c*l,w=c*u,_=c*d,E=i.x,b=i.y,x=i.z;return r[0]=(1-(y+g))*E,r[1]=(h+_)*E,r[2]=(p-w)*E,r[3]=0,r[4]=(h-_)*b,r[5]=(1-(f+g))*b,r[6]=(m+v)*b,r[7]=0,r[8]=(p+w)*x,r[9]=(m-v)*x,r[10]=(1-(f+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=ua.set(r[0],r[1],r[2]).length(),o=ua.set(r[4],r[5],r[6]).length(),c=ua.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Qn.copy(this);let l=1/s,u=1/o,d=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,a,s,o=Wn,c=!1){let l=this.elements,u=2*a/(t-e),d=2*a/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),p,y;if(c)p=a/(s-a),y=s*a/(s-a);else if(o===Wn)p=-(s+a)/(s-a),y=-2*s*a/(s-a);else if(o===Ta)p=-s/(s-a),y=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Wn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),p,y;if(c)p=1/(s-a),y=s/(s-a);else if(o===Wn)p=-2/(s-a),y=-(s+a)/(s-a);else if(o===Ta)p=-1/(s-a),y=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ua=new B,Qn=new It,d_=new B(0,0,0),h_=new B(1,1,1),nr=new B,Qo=new B,Pn=new B,lm=new It,cm=new Dn,ki=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cm.setFromEuler(this),this.setFromQuaternion(cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p_=0,um=new B,fa=new Dn,Ii=new It,el=new B,ps=new B,m_=new B,g_=new Dn,fm=new B(1,0,0),dm=new B(0,1,0),hm=new B(0,0,1),pm={type:"added"},x_={type:"removed"},da={type:"childadded",child:null},xf={type:"childremoved",child:null},vf=!0,yf=!0,_n=class n extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new ki,i=new Dn,r=new B(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new It},normalMatrix:{value:new je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=vf,this.matrixWorldAutoUpdate=yf,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(fm,e)}rotateY(e){return this.rotateOnAxis(dm,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,t){return um.copy(e).applyQuaternion(this.quaternion),this.position.add(um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fm,e)}translateY(e){return this.translateOnAxis(dm,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?el.copy(e):el.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(ps,el,this.up):Ii.lookAt(el,ps,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),fa.setFromRotationMatrix(Ii),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pm),da.child=e,this.dispatchEvent(da),da.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),xf.child=e,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pm),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,g_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yf=e}};_n.DEFAULT_UP=new B(0,1,0);Dr=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(l,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Cr={h:0,s:0,l:0};nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Td(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=_f(s,a,e+1/3),this.g=_f(s,a,e),this.b=_f(s,a,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=vn){function i(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=Ag[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ft.workingToColorSpace(on.copy(this),e),Math.round(tt(on.r*255,0,255))*65536+Math.round(tt(on.g*255,0,255))*256+Math.round(tt(on.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(on.copy(this),t);let i=on.r,r=on.g,a=on.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=u<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=vn){ft.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,r=on.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Cr),ei.s===0&&(ei.h=Cr.h),Cr.s===0&&(Cr.h=ei.h);let i=Ss(ei.h,Cr.h,t),r=Ss(ei.s,Cr.s,t),a=Ss(ei.l,Cr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new nt;nt.NAMES=Ag;Rs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ur=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ti=new B,Di=new B,Sf=new B,Ni=new B,ha=new B,pa=new B,mm=new B,Mf=new B,bf=new B,wf=new B,Tf=new Rt,Af=new Rt,Ef=new Rt,Ps=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ti.subVectors(r,t),Di.subVectors(i,t),Sf.subVectors(e,t);let s=ti.dot(ti),o=ti.dot(Di),c=ti.dot(Sf),l=Di.dot(Di),u=Di.dot(Sf),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,p=(s*u-o*c)*f;return a.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Ni.x),c.addScaledVector(s,Ni.y),c.addScaledVector(o,Ni.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Tf.setScalar(0),Af.setScalar(0),Ef.setScalar(0),Tf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Tf,a.x),s.addScaledVector(Af,a.y),s.addScaledVector(Ef,a.z),s}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Di.subVectors(e,t),ti.cross(Di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ha.subVectors(r,i),pa.subVectors(a,i),Mf.subVectors(e,i);let c=ha.dot(Mf),l=pa.dot(Mf);if(c<=0&&l<=0)return t.copy(i);bf.subVectors(e,r);let u=ha.dot(bf),d=pa.dot(bf);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return s=c/(c-u),t.copy(i).addScaledVector(ha,s);wf.subVectors(e,a);let h=ha.dot(wf),p=pa.dot(wf);if(p>=0&&h<=p)return t.copy(a);let y=h*l-c*p;if(y<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(pa,o);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return mm.subVectors(a,r),o=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(mm,o);let g=1/(m+y+f);return s=y*g,o=f*g,t.copy(i).addScaledVector(ha,s).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sr=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ni):ni.fromBufferAttribute(a,s),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),nl.subVectors(this.max,ms),ma.subVectors(e.a,ms),ga.subVectors(e.b,ms),xa.subVectors(e.c,ms),!Cf(y_,ma,ga,xa,nl)))return!1;ir.subVectors(ga,ma),rr.subVectors(xa,ga),Rr.subVectors(ma,xa);let t=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-Rr.z,Rr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,Rr.z,0,-Rr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-Rr.y,Rr.x,0];return Cf(t,ma,ga,xa,nl)?(il.crossVectors(ir,rr),t=[il.x,il.y,il.z],Cf(t,ma,ga,xa,nl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new B,new B,new B,new B,new B,new B,new B,new B],ni=new B,tl=new sr,ma=new B,ga=new B,xa=new B,ir=new B,rr=new B,Rr=new B,ms=new B,nl=new B,il=new B,Pr=new B,y_=[1,0,0,0,1,0,0,0,1];Wt=new B,rl=new ue,__=0,qn=class extends ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:__++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yg,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tg(e,this.array)}},La=class extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ia=class extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},_t=class extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},S_=new sr,gs=new B,Rf=new B,Fr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):S_.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(gs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Rf)),this.expandByPoint(gs.copy(e.center).sub(Rf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},M_=0,Hn=new It,Pf=new _n,va=new B,Ln=new sr,xs=new sr,di=new B,al=new B,sl=new B,en=class n extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qy(e)?Ia:La)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(va).negate(),this.translate(va.x,va.y,va.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new _t(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,Ln.min),sl.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(al.addVectors(Ln.min,xs.min),sl.addVectors(Ln.max,xs.max),Ln.expandByPoint(al),Ln.expandByPoint(sl)):(Ln.expandByPoint(xs.min),Ln.expandByPoint(xs.max))}Ln.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)di.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(di));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)di.fromBufferAttribute(o,l),c&&(va.fromBufferAttribute(e,l),di.add(va)),r=Math.max(r,i.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new B,c[I]=new B;let u=new B,d=new B,f=new B,h=new ue,p=new ue,y=new ue,m=new B,g=new B;function v(I,R,U){l[I]=l[R]=l[U]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,U),h.fromBufferAttribute(a,I),p.fromBufferAttribute(a,R),y.fromBufferAttribute(a,U),d.sub(u),f.sub(u),p.sub(h),y.sub(h);let z=1/(p.x*y.y-y.x*p.y);isFinite(z)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(z),o[I].add(m),o[R].add(m),o[U].add(m),c[I].add(g),c[R].add(g),c[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){let U=w[I],z=U.start,A=U.count;for(let P=z,C=Math.min(e.count,z+A);P<C;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new B,E=new B,b=new B,x=new B;function M(I){b.fromBufferAttribute(r,I),x.copy(b);let R=o[I];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,R);let z=E.dot(c[I])<0?-1:1;s.setXYZW(I,_.x,_.y,_.z,z)}for(let I=0,R=i.count;I<R;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new B,a=new B,s=new B,o=new B,c=new B,l=new B,u=new B,d=new B;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,y),s.fromBufferAttribute(t,m),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,p=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?h=c[y]*o.data.stride+o.offset:h=c[y]*u;for(let g=0;g<u;g++)f[p++]=l[h++]}return new qn(f,u,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],d=a[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new B,b_=new B,w_=new je,In=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lf.subVectors(i,t).cross(b_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Lf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w_.getNormalMatrix(e),r=this.coplanarPoint(Lf).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T_=0,Oi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Va,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=td,this.blendDst=nd,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rl,this.stencilZFail=Rl,this.stencilZPass=Rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=new B,If=new B,ol=new B,ll=new B,Br=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){If.copy(e).add(t).multiplyScalar(.5),ol.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(If);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ol),o=ll.dot(this.direction),c=-ll.dot(ol),l=ll.lengthSq(),u=Math.abs(1-s*s),d,f,h,p;if(u>0)if(d=s*c-o,f=s*o-c,p=a*u,d>=0)if(f>=-p)if(f<=p){let y=1/u;d*=y,f*=y,h=d*(d+s*f+2*o)+f*(s*d+f+2*c)+l}else f=a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;else f=-a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-s*a+o)),f=d>0?-a:Math.min(Math.max(-a,-c),a),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-a,-c),a),h=f*(f+2*c)+l):(d=Math.max(0,-(s*a+o)),f=d>0?a:Math.min(Math.max(-a,-c),a),h=-d*d+f*(f+2*c)+l);else f=s>0?-a:a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(If).addScaledVector(ol,f),h}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-s.x,f=e.y-s.y,h=e.z-s.z,p=t.x-s.x,y=t.y-s.y,m=t.z-s.z,g=i.x-s.x,v=i.y-s.y,w=i.z-s.z,_=Math.abs(c),E=Math.abs(l),b=Math.abs(u),x,M,I,R,U,z,A,P,C,N,F,G;if(_>=E&&_>=b?(I=c,z=d,C=p,G=g,c>=0?(x=l,M=u,R=f,U=h,A=y,P=m,N=v,F=w):(x=u,M=l,R=h,U=f,A=m,P=y,N=w,F=v)):E>=b?(I=l,z=f,C=y,G=v,l>=0?(x=u,M=c,R=h,U=d,A=m,P=p,N=w,F=g):(x=c,M=u,R=d,U=h,A=p,P=m,N=g,F=w)):(I=u,z=h,C=m,G=w,u>=0?(x=c,M=l,R=d,U=f,A=p,P=y,N=g,F=v):(x=l,M=c,R=f,U=d,A=y,P=p,N=v,F=g)),I===0)return null;let W=x/I,$=M/I,oe=1/I,ye=R-W*z,Te=U-$*z,j=A-W*C,_e=P-$*C,Pe=N-W*G,Oe=F-$*G,xe=Pe*_e-Oe*j,Ve=ye*Oe-Te*Pe,xt=j*Te-_e*ye;if(r){if(xe<0||Ve<0||xt<0)return null}else if((xe<0||Ve<0||xt<0)&&(xe>0||Ve>0||xt>0))return null;let Ge=xe+Ve+xt;if(Ge===0)return null;let We=oe*(xe*z+Ve*C+xt*G);return(Ge>0?We<0:We>0)?null:this.at(We/Ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gm=new It,Lr=new Br,cl=new Fr,xm=new B,ul=new B,fl=new B,dl=new B,vm=new B,ym=new B,_m=new B,hl=new ue,pl=new ue,ml=new ue,Df=new Rt,gl=new Rt,Sm=new B,xl=new B,un=class extends _n{constructor(e=new en,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(s&&c){gl.setScalar(0);for(let l=0,u=s.length;l<u;l++){let d=c[l];d!==0&&(Df.fromBufferAttribute(s[l],t),o?gl.addScaledVector(Df,d):gl.addScaledVector(Df.sub(i),d))}i.add(gl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(a),Lr.copy(e.ray).recast(e.near),!(cl.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(cl,xm)===null||Lr.origin.distanceToSquared(xm)>(e.far-e.near)**2))&&(gm.copy(a).invert(),Lr.copy(e.ray).applyMatrix4(gm),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=s[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,E=w;_<E;_+=3){let b=o.getX(_),x=o.getX(_+1),M=o.getX(_+2);r=vl(this,g,e,i,l,u,d,b,x,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let m=p,g=y;m<g;m+=3){let v=o.getX(m),w=o.getX(m+1),_=o.getX(m+2);r=vl(this,s,e,i,l,u,d,v,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,y=f.length;p<y;p++){let m=f[p],g=s[m.materialIndex],v=Math.max(m.start,h.start),w=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let _=v,E=w;_<E;_+=3){let b=_,x=_+1,M=_+2;r=vl(this,g,e,i,l,u,d,b,x,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let m=p,g=y;m<g;m+=3){let v=m,w=m+1,_=m+2;r=vl(this,s,e,i,l,u,d,v,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Wl=class extends cn{constructor(e=null,t=1,i=1,r,a,s,o,c,l=kt,u=kt,d,f){super(null,s,o,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ir=new Fr,E_=new ue(.5,.5),yl=new B,or=class{constructor(e=new In,t=new In,i=new In,r=new In,a=new In,s=new In){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],d=a[5],f=a[6],h=a[7],p=a[8],y=a[9],m=a[10],g=a[11],v=a[12],w=a[13],_=a[14],E=a[15];if(r[0].setComponents(l-s,h-u,g-p,E-v).normalize(),r[1].setComponents(l+s,h+u,g+p,E+v).normalize(),r[2].setComponents(l+o,h+d,g+y,E+w).normalize(),r[3].setComponents(l-o,h-d,g-y,E-w).normalize(),i)r[4].setComponents(c,f,m,_).normalize(),r[5].setComponents(l-c,h-f,g-m,E-_).normalize();else if(r[4].setComponents(l-c,h-f,g-m,E-_).normalize(),t===Wn)r[5].setComponents(l+c,h+f,g+m,E+_).normalize();else if(t===Ta)r[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(e){Ir.center.set(0,0,0);let t=E_.distanceTo(e.center);return Ir.radius=.7071067811865476+t,Ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mm=new It,ql=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Mm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new or),i[r].setFromProjectionMatrix(Mm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new or),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Ls=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xl=new B,Yl=new B,bm=new It,vs=new Br,_l=new Fr,Nf=new B,wm=new B,Zl=class extends _n{constructor(e=new en,t=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Xl.fromBufferAttribute(t,r-1),Yl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Xl.distanceTo(Yl);e.setAttribute("lineDistance",new _t(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=a,e.ray.intersectsSphere(_l)===!1)return;bm.copy(r).invert(),vs.copy(e.ray).applyMatrix4(bm);let o=a/r.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let y=h,m=p-1;y<m;y+=l){let g=u.getX(y),v=u.getX(y+1),w=Sl(this,e,vs,c,g,v,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(p-1),m=u.getX(h),g=Sl(this,e,vs,c,y,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let y=h,m=p-1;y<m;y+=l){let g=Sl(this,e,vs,c,y,y+1,y);g&&t.push(g)}if(this.isLineLoop){let y=Sl(this,e,vs,c,p-1,h,p-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};Tm=new B,Am=new B,Jl=class extends Zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Tm.fromBufferAttribute(t,r),Am.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Tm.distanceTo(Am);e.setAttribute("lineDistance",new _t(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Is=class extends cn{constructor(e=[],t=Gi,i,r,a,s,o,c,l,u){super(e,t,i,r,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kr=class extends cn{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class extends cn{constructor(e,t,i=ri,r,a,s,o=kt,c=kt,l,u=gi,d=1){if(u!==gi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ds=class extends Vi{constructor(e,t=ri,i=Gi,r,a,s=kt,o=kt,c,l=gi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ns=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class n extends en{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function p(y,m,g,v,w,_,E,b,x,M,I){let R=_/x,U=E/M,z=_/2,A=E/2,P=b/2,C=x+1,N=M+1,F=0,G=0,W=new B;for(let $=0;$<N;$++){let oe=$*U-A;for(let ye=0;ye<C;ye++){let Te=ye*R-z;W[y]=Te*v,W[m]=oe*w,W[g]=P,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[g]=b>0?1:-1,u.push(W.x,W.y,W.z),d.push(ye/x),d.push(1-$/M),F+=1}}for(let $=0;$<M;$++)for(let oe=0;oe<x;oe++){let ye=f+oe+C*$,Te=f+oe+C*($+1),j=f+(oe+1)+C*($+1),_e=f+(oe+1)+C*$;c.push(ye,Te,_e),c.push(Te,j,_e),G+=6}o.addGroup(h,G,I),h+=G,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Us=class n extends en{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let u=[],d=[],f=[],h=[],p=0,y=[],m=i/2,g=0;v(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(h,2));function v(){let _=new B,E=new B,b=0,x=(t-e)/i;for(let M=0;M<=a;M++){let I=[],R=M/a,U=R*(t-e)+e;for(let z=0;z<=r;z++){let A=z/r,P=A*c+o,C=Math.sin(P),N=Math.cos(P);E.x=U*C,E.y=-R*i+m,E.z=U*N,d.push(E.x,E.y,E.z),_.set(C,x,N).normalize(),f.push(_.x,_.y,_.z),h.push(A,1-R),I.push(p++)}y.push(I)}for(let M=0;M<r;M++)for(let I=0;I<a;I++){let R=y[I][M],U=y[I+1][M],z=y[I+1][M+1],A=y[I][M+1];(e>0||I!==0)&&(u.push(R,U,A),b+=3),(t>0||I!==a-1)&&(u.push(U,z,A),b+=3)}l.addGroup(g,b,0),g+=b}function w(_){let E=p,b=new ue,x=new B,M=0,I=_===!0?e:t,R=_===!0?1:-1;for(let z=1;z<=r;z++)d.push(0,m*R,0),f.push(0,R,0),h.push(.5,.5),p++;let U=p;for(let z=0;z<=r;z++){let P=z/r*c+o,C=Math.cos(P),N=Math.sin(P);x.x=I*N,x.y=m*R,x.z=I*C,d.push(x.x,x.y,x.z),f.push(0,R,0),b.x=C*.5+.5,b.y=N*.5*R+.5,h.push(b.x,b.y),p++}for(let z=0;z<r;z++){let A=E+z,P=U+z;_===!0?u.push(P,P+1,A):u.push(P+1,P,A),M+=3}l.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jl=class n extends en{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),u(),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(a.slice(),3)),this.setAttribute("uv",new _t(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new B,_=new B,E=new B;for(let b=0;b<t.length;b+=3)h(t[b+0],w),h(t[b+1],_),h(t[b+2],E),c(w,_,E,v)}function c(v,w,_,E){let b=E+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let I=v.clone().lerp(_,M/b),R=w.clone().lerp(_,M/b),U=b-M;for(let z=0;z<=U;z++)z===0&&M===b?x[M][z]=I:x[M][z]=I.clone().lerp(R,z/U)}for(let M=0;M<b;M++)for(let I=0;I<2*(b-M)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[M][R+1]),f(x[M+1][R]),f(x[M][R])):(f(x[M][R+1]),f(x[M+1][R+1]),f(x[M+1][R]))}}function l(v){let w=new B;for(let _=0;_<a.length;_+=3)w.x=a[_+0],w.y=a[_+1],w.z=a[_+2],w.normalize().multiplyScalar(v),a[_+0]=w.x,a[_+1]=w.y,a[_+2]=w.z}function u(){let v=new B;for(let w=0;w<a.length;w+=3){v.x=a[w+0],v.y=a[w+1],v.z=a[w+2];let _=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;s.push(_,1-E)}p(),d()}function d(){for(let v=0;v<s.length;v+=6){let w=s[v+0],_=s[v+2],E=s[v+4],b=Math.max(w,_,E),x=Math.min(w,_,E);b>.9&&x<.1&&(w<.2&&(s[v+0]+=1),_<.2&&(s[v+2]+=1),E<.2&&(s[v+4]+=1))}}function f(v){a.push(v.x,v.y,v.z)}function h(v,w){let _=v*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function p(){let v=new B,w=new B,_=new B,E=new B,b=new ue,x=new ue,M=new ue;for(let I=0,R=0;I<a.length;I+=9,R+=6){v.set(a[I+0],a[I+1],a[I+2]),w.set(a[I+3],a[I+4],a[I+5]),_.set(a[I+6],a[I+7],a[I+8]),b.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),M.set(s[R+4],s[R+5]),E.copy(v).add(w).add(_).divideScalar(3);let U=m(E);y(b,R+0,v,U),y(x,R+2,w,U),y(M,R+4,_,U)}}function y(v,w,_,E){E<0&&v.x===1&&(s[w]=v.x-1),_.x===0&&_.z===0&&(s[w]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-s,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(a-1);let u=i[r],f=i[r+1]-u,h=(s-u)/f;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ue:new B);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,r=[],a=[],s=[],o=new B,c=new It;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new B)}a[0]=new B,s[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(tt(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(c.makeRotationAxis(o,p))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(tt(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(r[p],h*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Da=class extends Un{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends Da{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};Em=new B,Cm=new B,Uf=new Ed,Ff=new Ed,Bf=new Ed,Kl=class extends Un{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%a]:(Cm.subVectors(r[0],r[1]).add(r[0]),l=Cm);let d=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(Em.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Em),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),Uf.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,y,m),Ff.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,y,m),Bf.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,y,m)}else this.curveType==="catmullrom"&&(Uf.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Ff.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Bf.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Uf.calc(c),Ff.calc(c),Bf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Fs=class extends Un{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(bs(e,r.x,a.x,s.x,o.x),bs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Un{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(bs(e,r.x,a.x,s.x,o.x),bs(e,r.y,a.y,s.y,o.y),bs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bs=class extends Un{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Un{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends Un{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ms(e,r.x,a.x,s.x),Ms(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tc=class extends Un{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Ms(e,r.x,a.x,s.x),Ms(e,r.y,a.y,s.y),Ms(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],u=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(Rm(o,c.x,l.x,u.x,d.x),Rm(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Hf=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Kl,CubicBezierCurve:Fs,CubicBezierCurve3:Ql,EllipseCurve:Da,LineCurve:Bs,LineCurve3:ec,QuadraticBezierCurve:ks,QuadraticBezierCurve3:tc,SplineCurve:Os}),nc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Hf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},zs=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Bs(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new ks(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Fs(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Os(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new Da(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Na=class extends zs{constructor(e){super(e),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new zs().fromJSON(r))}return this}};Xf=class{static triangulate(e,t,i=2){return U_(e,t,i)}},Nr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Lm(e),Im(i,e);let s=e.length;t.forEach(Lm);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Im(i,t[c]);let o=Xf.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};Ws=class n extends en{constructor(e=new Na([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];s(l)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(a,2)),this.computeVertexNormals();function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:K_,w,_=!1,E,b,x,M;if(g){w=g.getSpacedPoints(u),_=!0,f=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,Q),b=new B,x=new B,M=new B}f||(m=0,h=0,p=0,y=0);let I=o.extractPoints(l),R=I.shape,U=I.holes;!Nr.isClockWise(R)&&(R=R.reverse());for(let Q=0,de=U.length;Q<de;Q++){let he=U[Q];Nr.isClockWise(he)&&(U[Q]=he.reverse())}function A(Q){let he=10000000000000001e-36,Ce=Q[0];for(let ge=1;ge<=Q.length;ge++){let qe=ge%Q.length,ke=Q[qe],it=ke.x-Ce.x,Qe=ke.y-Ce.y,ct=it*it+Qe*Qe,k=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ce.x),Math.abs(Ce.y)),Et=he*k*k;if(ct<=Et){Q.splice(qe,1),ge--;continue}Ce=ke}}A(R),U.forEach(A);let P=U.length,C=R;for(let Q=0;Q<P;Q++){let de=U[Q];R=R.concat(de)}function N(Q,de,he){return de||Ze("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(de,he)}let F=R.length;function G(Q,de,he){let Ce,ge,qe,ke=Q.x-de.x,it=Q.y-de.y,Qe=he.x-Q.x,ct=he.y-Q.y,k=ke*ke+it*it,Et=ke*ct-it*Qe;if(Math.abs(Et)>Number.EPSILON){let $e=Math.sqrt(k),Mt=Math.sqrt(Qe*Qe+ct*ct),me=de.x-it/$e,vt=de.y+ke/$e,De=he.x-ct/Mt,Ye=he.y+Qe/Mt,L=((De-me)*ct-(Ye-vt)*Qe)/(ke*ct-it*Qe);Ce=me+ke*L-Q.x,ge=vt+it*L-Q.y;let S=Ce*Ce+ge*ge;if(S<=2)return new ue(Ce,ge);qe=Math.sqrt(S/2)}else{let $e=!1;ke>Number.EPSILON?Qe>Number.EPSILON&&($e=!0):ke<-Number.EPSILON?Qe<-Number.EPSILON&&($e=!0):Math.sign(it)===Math.sign(ct)&&($e=!0),$e?(Ce=-it,ge=ke,qe=Math.sqrt(k)):(Ce=ke,ge=it,qe=Math.sqrt(k/2))}return new ue(Ce/qe,ge/qe)}let W=[];for(let Q=0,de=C.length,he=de-1,Ce=Q+1;Q<de;Q++,he++,Ce++)he===de&&(he=0),Ce===de&&(Ce=0),W[Q]=G(C[Q],C[he],C[Ce]);let $=[],oe,ye=W.concat();for(let Q=0,de=P;Q<de;Q++){let he=U[Q];oe=[];for(let Ce=0,ge=he.length,qe=ge-1,ke=Ce+1;Ce<ge;Ce++,qe++,ke++)qe===ge&&(qe=0),ke===ge&&(ke=0),oe[Ce]=G(he[Ce],he[qe],he[ke]);$.push(oe),ye=ye.concat(oe)}let Te;if(m===0)Te=Nr.triangulateShape(C,U);else{let Q=[],de=[];for(let he=0;he<m;he++){let Ce=he/m,ge=h*Math.cos(Ce*Math.PI/2),qe=p*Math.sin(Ce*Math.PI/2)+y;for(let ke=0,it=C.length;ke<it;ke++){let Qe=N(C[ke],W[ke],qe);Ve(Qe.x,Qe.y,-ge),Ce===0&&Q.push(Qe)}for(let ke=0,it=P;ke<it;ke++){let Qe=U[ke];oe=$[ke];let ct=[];for(let k=0,Et=Qe.length;k<Et;k++){let $e=N(Qe[k],oe[k],qe);Ve($e.x,$e.y,-ge),Ce===0&&ct.push($e)}Ce===0&&de.push(ct)}}Te=Nr.triangulateShape(Q,de)}let j=Te.length,_e=p+y;for(let Q=0;Q<F;Q++){let de=f?N(R[Q],ye[Q],_e):R[Q];_?(x.copy(E.normals[0]).multiplyScalar(de.x),b.copy(E.binormals[0]).multiplyScalar(de.y),M.copy(w[0]).add(x).add(b),Ve(M.x,M.y,M.z)):Ve(de.x,de.y,0)}for(let Q=1;Q<=u;Q++)for(let de=0;de<F;de++){let he=f?N(R[de],ye[de],_e):R[de];_?(x.copy(E.normals[Q]).multiplyScalar(he.x),b.copy(E.binormals[Q]).multiplyScalar(he.y),M.copy(w[Q]).add(x).add(b),Ve(M.x,M.y,M.z)):Ve(he.x,he.y,d/u*Q)}for(let Q=m-1;Q>=0;Q--){let de=Q/m,he=h*Math.cos(de*Math.PI/2),Ce=p*Math.sin(de*Math.PI/2)+y;for(let ge=0,qe=C.length;ge<qe;ge++){let ke=N(C[ge],W[ge],Ce);Ve(ke.x,ke.y,d+he)}for(let ge=0,qe=U.length;ge<qe;ge++){let ke=U[ge];oe=$[ge];for(let it=0,Qe=ke.length;it<Qe;it++){let ct=N(ke[it],oe[it],Ce);_?Ve(ct.x,ct.y+w[u-1].y,w[u-1].x+he):Ve(ct.x,ct.y,d+he)}}}Pe(),Oe();function Pe(){let Q=r.length/3;if(f){let de=0,he=F*de;for(let Ce=0;Ce<j;Ce++){let ge=Te[Ce];xt(ge[2]+he,ge[1]+he,ge[0]+he)}de=u+m*2,he=F*de;for(let Ce=0;Ce<j;Ce++){let ge=Te[Ce];xt(ge[0]+he,ge[1]+he,ge[2]+he)}}else{for(let de=0;de<j;de++){let he=Te[de];xt(he[2],he[1],he[0])}for(let de=0;de<j;de++){let he=Te[de];xt(he[0]+F*u,he[1]+F*u,he[2]+F*u)}}i.addGroup(Q,r.length/3-Q,0)}function Oe(){let Q=r.length/3,de=0;xe(C,de),de+=C.length;for(let he=0,Ce=U.length;he<Ce;he++){let ge=U[he];xe(ge,de),de+=ge.length}i.addGroup(Q,r.length/3-Q,1)}function xe(Q,de){let he=Q.length;for(;--he>=0;){let Ce=he,ge=he-1;ge<0&&(ge=Q.length-1);for(let qe=0,ke=u+m*2;qe<ke;qe++){let it=F*qe,Qe=F*(qe+1),ct=de+Ce+it,k=de+ge+it,Et=de+ge+Qe,$e=de+Ce+Qe;Ge(ct,k,Et,$e)}}}function Ve(Q,de,he){c.push(Q),c.push(de),c.push(he)}function xt(Q,de,he){We(Q),We(de),We(he);let Ce=r.length/3,ge=v.generateTopUV(i,r,Ce-3,Ce-2,Ce-1);ot(ge[0]),ot(ge[1]),ot(ge[2])}function Ge(Q,de,he,Ce){We(Q),We(de),We(Ce),We(de),We(he),We(Ce);let ge=r.length/3,qe=v.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);ot(qe[0]),ot(qe[1]),ot(qe[3]),ot(qe[1]),ot(qe[2]),ot(qe[3])}function We(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function ot(Q){a.push(Q.x),a.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Q_(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Hf[r.type]().fromJSON(r)),new n(i,e.options)}},K_={generateTopUV:function(n,e,t,i,r){let a=e[t*3],s=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new ue(a,s),new ue(o,c),new ue(l,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],h=e[r*3+1],p=e[r*3+2],y=e[a*3],m=e[a*3+1],g=e[a*3+2];return Math.abs(o-u)<Math.abs(s-l)?[new ue(s,1-c),new ue(l,1-d),new ue(f,1-p),new ue(y,1-g)]:[new ue(o,1-c),new ue(u,1-d),new ue(h,1-p),new ue(m,1-g)]}};qs=class n extends jl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},lr=class n extends en{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,f=t/c,h=[],p=[],y=[],m=[];for(let g=0;g<u;g++){let v=g*f-s;for(let w=0;w<l;w++){let _=w*d-a;p.push(_,-v,0),y.push(0,0,1),m.push(w/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let w=v+l*g,_=v+l*(g+1),E=v+1+l*(g+1),b=v+1+l*g;h.push(w,_,b),h.push(_,E,b)}this.setIndex(h),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xs=class n extends en{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],d=new B,f=new B,h=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let v=[],w=g/i,_=s+w*o,E=e*Math.cos(_),b=Math.sqrt(e*e-E*E),x=0;g===0&&s===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=r+I*a;d.x=-b*Math.cos(R),d.y=E,d.z=b*Math.sin(R),p.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(I+x,1-w),v.push(l++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let w=u[g][v+1],_=u[g][v],E=u[g+1][v],b=u[g+1][v+1];(g!==0||s>0)&&h.push(w,_,b),(g!==i-1||c<Math.PI)&&h.push(_,E,b)}this.setIndex(h),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ys=class n extends en{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],d=[],f=new B,h=new B,p=new B;for(let y=0;y<=i;y++){let m=s+y/i*o;for(let g=0;g<=r;g++){let v=g/r*a;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=r;m++){let g=(r+1)*y+m-1,v=(r+1)*(y-1)+m-1,w=(r+1)*(y-1)+m,_=(r+1)*y+m;c.push(g,v,_),c.push(v,w,_)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Lg={clone:Yr,merge:fn},tS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tS,this.fragmentShader=nS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=eS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new It().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ic=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vi=class extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rc=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ac=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};cr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends cr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Vf:a=e,o=2*t-i;break;case Gf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vf:s=e,c=2*i-t;break;case Gf:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),y=p*p,m=y*p,g=-f*m+2*f*y-f*p,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*p+1,w=(-1-h)*m+(1.5+h)*y+.5*p,_=h*m-h*y;for(let E=0;E!==o;++E)a[E]=g*s[u+E]+v*s[l+E]+w*s[c+E]+_*s[d+E];return a}},oc=class extends cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==o;++f)a[f]=s[l+f]*d+s[c+f]*u;return a}},lc=class extends cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cc=class extends cr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),y=1-p;for(let m=0;m!==o;++m)a[m]=s[l+m]*y+s[c+m]*p;return a}let f=o*2,h=e-1;for(let p=0;p!==o;++p){let y=s[l+p],m=s[c+p],g=h*f+p*2,v=d[g],w=d[g+1],_=e*f+p*2,E=u[_],b=u[_+1],x=rS(i,t,v,E,r);a[p]=Ig(x,y,w,b,m)}return a}};Fn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),wl(e.settings)&&(i.settings={inTangents:ya(e.settings.inTangents,Array),outTangents:ya(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break;case Of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Cl;case this.InterpolantFactoryMethodBezier:return Of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;wl(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;wl(this.settings)&&(Um(this.settings.inTangents,e),Um(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){Ze("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&Yy(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Cl,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let y=t[d+p];if(y!==t[f+p]||y!==t[h+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let d=o*i,f=s*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,wl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=zl;ur=class extends Fn{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=ws;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;uc=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};uc.prototype.ValueTypeName="color";fc=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};fc.prototype.ValueTypeName="number";dc=class extends cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Dn.slerpFlat(a,0,s,l-o,s,l,c);return a}},Zs=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;fr=class extends Fn{constructor(e,t,i){super(e,t,i)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ws;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;hc=class extends Fn{constructor(e,t,i,r){super(e,t,i,r)}};hc.prototype.ValueTypeName="vector";Pl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Fm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Fm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};pc=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new pc,Fa=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";_a=new WeakMap,mc=class extends Fa{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Pl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let d=_a.get(s);d===void 0&&(d=[],_a.set(s,d)),d.push({onLoad:t,onError:r})}return s}let o=Aa("img");function c(){u(),t&&t(this);let d=_a.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}_a.delete(this),a.manager.itemEnd(e)}function l(d){u(),r&&r(d),Pl.remove(`image:${e}`);let f=_a.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}_a.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pl.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Js=class extends Fa{constructor(e){super(e)}load(e,t,i,r){let a=new cn,s=new mc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ba=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},js=class extends Ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kf=new It,Bm=new B,km=new B,$s=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kf,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ta||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new B,Al=new Dn,hi=new B,Ks=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,Al,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Tl,Al,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,hi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ar=new B,Om=new ue,zm=new ue,ln=class extends Ks{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,Om,zm),t.subVectors(zm,Om)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_s*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yf=class extends $s{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends Ba{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zr=class extends Ks{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zf=class extends $s{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Zf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sa=-90,Ma=1,ka=class extends _n{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(Sa,Ma,e,t);r.layers=this.layers,this.add(r);let a=new ln(Sa,Ma,e,t);a.layers=this.layers,this.add(a);let s=new ln(Sa,Ma,e,t);s.layers=this.layers,this.add(s);let o=new ln(Sa,Ma,e,t);o.layers=this.layers,this.add(o);let c=new ln(Sa,Ma,e,t);c.layers=this.layers,this.add(c);let l=new ln(Sa,Ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},gc=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rd="\\[\\]\\.:\\/",aS=new RegExp("["+Rd+"]","g"),Pd="[^"+Rd+"]",sS="[^"+Rd.replace("\\.","")+"]",oS=/((?:WC+[\/:])*)/.source.replace("WC",Pd),lS=/(WCOD+)?/.source.replace("WCOD",sS),cS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),uS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),fS=new RegExp("^"+oS+lS+cS+uS+"$"),dS=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],Jf=class{constructor(e,t,i){let r=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(aS,"")}static parseTrackName(e){let t=fS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);dS.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(i)||El.includes(t.objectIndex)||El.includes(r)||El.includes(a)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Jf;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];wE=new Float32Array(1),Oa=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},jf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},to=class extends Jl{constructor(e=10,t=10,i=4473924,r=8947848){i=new nt(i),r=new nt(r);let a=t/2,s=e/t,o=e/2,c=[],l=[];for(let f=0,h=0,p=-o;f<=t;f++,p+=s){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let y=f===a?i:r;y.toArray(l,h),h+=3,y.toArray(l,h),h+=3,y.toArray(l,h),h+=3,y.toArray(l,h),h+=3}let u=new en;u.setAttribute("position",new _t(c,3)),u.setAttribute("color",new _t(l,3));let d=new Ls({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},no=class extends ii{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function t0(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function SS(n){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let d=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,d);else{f.sort(r);let h=0;for(let p=1;p<f.length;p++){let y=f[h],m=f[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++h,f[h]=m)}f.length=h+1;for(let p=0,y=f.length;p<y;p++){let m=f[p];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:a,remove:s,update:o}}function au(n,e,t){return new mo(n,{minFilter:Wr,generateMipmaps:e,type:ai,colorSpace:Ts,depthBuffer:t})}function qa(n,e,t){return new Xn({name:n,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Sn,blending:Gr,depthTest:!1,depthWrite:!1})}function Ng(n){return qa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ug(n){return qa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ib(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ab(n,e,t,i,r,a){let s=new nt(0),o=r===!0?0:1,c,l,u=null,d=0,f=null,h=new WeakMap,p=null;function y(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Gi||x===mr||x===io||x===ro)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,x=h.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(E,x));let M=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Ud(n)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(E){let b=!1,x=y(E);x===null?w(s,o):x&&x.isColor&&(w(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,b){let x=y(b);x&&x.isCubeTexture?(l===void 0&&(l=new un(new xi(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Yr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rb.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(n0),l.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,(u!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new un(new lr(2,2),new Xn({name:"BackgroundMaterial",uniforms:Yr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,b){E.getRGB(nu,Cd(n)),t.buffers.color.setClear(nu.r,nu.g,nu.b,b,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(E,b=1){s.set(E),o=b,w(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(s,o)},render:g,addToRenderList:v,dispose:_}}function sb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),a=r,s=!1;function o(U,z,A,P,C){let N=!1,F=d(U,P,A,z);a!==F&&(a=F,l(a.object)),N=h(U,P,A,C),N&&p(U,P,A,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(N||s)&&(s=!1,_(U,z,A,P),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return n.createVertexArray()}function l(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,z,A,P){let C=P.wireframe===!0,N=i[z.id];N===void 0&&(N={},i[z.id]=N);let F=U.isInstancedMesh===!0?U.id:0,G=N[F];G===void 0&&(G={},N[F]=G);let W=G[A.id];W===void 0&&(W={},G[A.id]=W);let $=W[C];return $===void 0&&($=f(c()),W[C]=$),$}function f(U){let z=[],A=[],P=[];for(let C=0;C<t;C++)z[C]=0,A[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:A,attributeDivisors:P,object:U,attributes:{},index:null}}function h(U,z,A,P){let C=a.attributes,N=z.attributes,F=0,G=A.getAttributes();for(let W in G)if(G[W].location>=0){let oe=C[W],ye=N[W];if(ye===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(ye=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(ye=U.instanceColor)),oe===void 0||oe.attribute!==ye||ye&&oe.data!==ye.data)return!0;F++}return a.attributesNum!==F||a.index!==P}function p(U,z,A,P){let C={},N=z.attributes,F=0,G=A.getAttributes();for(let W in G)if(G[W].location>=0){let oe=N[W];oe===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor));let ye={};ye.attribute=oe,oe&&oe.data&&(ye.data=oe.data),C[W]=ye,F++}a.attributes=C,a.attributesNum=F,a.index=P}function y(){let U=a.newAttributes;for(let z=0,A=U.length;z<A;z++)U[z]=0}function m(U){g(U,0)}function g(U,z){let A=a.newAttributes,P=a.enabledAttributes,C=a.attributeDivisors;A[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),C[U]!==z&&(n.vertexAttribDivisor(U,z),C[U]=z)}function v(){let U=a.newAttributes,z=a.enabledAttributes;for(let A=0,P=z.length;A<P;A++)z[A]!==U[A]&&(n.disableVertexAttribArray(A),z[A]=0)}function w(U,z,A,P,C,N,F){F===!0?n.vertexAttribIPointer(U,z,A,C,N):n.vertexAttribPointer(U,z,A,P,C,N)}function _(U,z,A,P){y();let C=P.attributes,N=A.getAttributes(),F=z.defaultAttributeValues;for(let G in N){let W=N[G];if(W.location>=0){let $=C[G];if($===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let oe=$.normalized,ye=$.itemSize,Te=e.get($);if(Te===void 0)continue;let j=Te.buffer,_e=Te.type,Pe=Te.bytesPerElement,Oe=_e===n.INT||_e===n.UNSIGNED_INT||$.gpuType===vc;if($.isInterleavedBufferAttribute){let xe=$.data,Ve=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,xt=$.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ge=0;Ge<W.locationSize;Ge++)g(W.location+Ge,xe.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)m(W.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Ge=0;Ge<W.locationSize;Ge++)w(W.location+Ge,ye/W.locationSize,_e,oe,Ve*Pe,(xt+ye/W.locationSize*Ge)*Pe,Oe)}else{if($.isInstancedBufferAttribute){for(let xe=0;xe<W.locationSize;xe++)g(W.location+xe,$.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xe=0;xe<W.locationSize;xe++)m(W.location+xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let xe=0;xe<W.locationSize;xe++)w(W.location+xe,ye/W.locationSize,_e,oe,ye*Pe,ye/W.locationSize*xe*Pe,Oe)}}else if(F!==void 0){let oe=F[G];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(W.location,oe);break;case 3:n.vertexAttrib3fv(W.location,oe);break;case 4:n.vertexAttrib4fv(W.location,oe);break;default:n.vertexAttrib1fv(W.location,oe)}}}}v()}function E(){I();for(let U in i){let z=i[U];for(let A in z){let P=z[A];for(let C in P){let N=P[C];for(let F in N)u(N[F].object),delete N[F];delete P[C]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let z=i[U.id];for(let A in z){let P=z[A];for(let C in P){let N=P[C];for(let F in N)u(N[F].object),delete N[F];delete P[C]}}delete i[U.id]}function x(U){for(let z in i){let A=i[z];for(let P in A){let C=A[P];if(C[U.id]===void 0)continue;let N=C[U.id];for(let F in N)u(N[F].object),delete N[F];delete C[U.id]}}}function M(U){for(let z in i){let A=i[z],P=U.isInstancedMesh===!0?U.id:0,C=A[P];if(C!==void 0){for(let N in C){let F=C[N];for(let G in F)u(F[G].object),delete F[G];delete C[N]}delete A[P],Object.keys(A).length===0&&delete i[z]}}}function I(){R(),s=!0,a!==r&&(a=r,l(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function ob(n,e,t){let i;function r(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];t.update(f,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function lb(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==si&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bn&&x!==wn&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:E,samples:b}}function cb(n){let e=this,t=null,i=0,r=!1,a=!1,s=new In,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||a&&!m)a?u(null):l();else{let v=a?0:i,w=v*4,_=g.clippingState||null;c.value=_,_=u(p,f,w,h);for(let E=0;E!==w;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,p!==!0||m===null){let g=h+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,_=h;w!==y;++w,_+=4)s.copy(d[w]).applyMatrix4(v,o),s.normal.toArray(m,_),m[_+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function mb(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function gb(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function xb(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fb}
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
	`)}function vb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?s(f):a(f)}function a(f){if(f&&f.isTexture){let h=f.mapping;if(h===io||h===ro)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let y=new mo(p.height);return y.fromEquirectangularTexture(n,f),e.set(f,y),f.addEventListener("dispose",l),o(y.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===io||h===ro,y=h===Gi||h===mr;if(p||y){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new su(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new su(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,h){return h===io?f.mapping=Gi:h===ro&&(f.mapping=mr),f}function c(f){let h=0,p=6;for(let y=0;y<p;y++)f[y]!==void 0&&h++;return h===p}function l(f){let h=f.target;h.removeEventListener("dispose",l);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function yb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&mi("WebGLRenderer: "+i+" extension not supported."),r}}}function _b(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(p=>delete r[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id],s.unregister(p);let y=a.get(p);y&&(e.remove(y),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),s.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,w=m.count>=65535?Ia:La,_=new w(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let x=y.array;g=y.version;for(let M=0,I=0;M<v;M+=3){let R=x[M+0],U=x[M+1],z=x[M+2];E[I++]=R,E[I++]=U,E[I++]=U,E[I++]=z,E[I++]=z,E[I++]=R}}else{g=m.version;for(let x=0,M=0;x<v;x+=3){let I=x+0,R=x+1,U=x+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=U,E[M++]=U,E[M++]=I}}_.version=g;let b=a.get(p);b&&e.remove(b),a.set(p,_)}function f(p){let y=a.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return a.get(p)}function h(){for(let p in r){let y=r[p].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function Sb(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,f){n.drawElements(i,f,a,d*s),t.update(f,i,1)}function l(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,a,d*s,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,h);let y=0;for(let m=0;m<h;m++)y+=f[m];t.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Mb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ze("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function bb(n,e,t){let i=new WeakMap,r=new Rt;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let _=o.attributes.position.count*w,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*E*4*d),x=new Es(b,_,E,d);x.type=wn,x.needsUpdate=!0;let M=w*4;for(let R=0;R<d;R++){let U=m[R],z=g[R],A=v[R],P=_*E*4*R;for(let C=0;C<U.count;C++){let N=C*M;h===!0&&(r.fromBufferAttribute(U,C),b[P+N+0]=r.x,b[P+N+1]=r.y,b[P+N+2]=r.z,b[P+N+3]=0),p===!0&&(r.fromBufferAttribute(z,C),b[P+N+4]=r.x,b[P+N+5]=r.y,b[P+N+6]=r.z,b[P+N+7]=0),y===!0&&(r.fromBufferAttribute(A,C),b[P+N+8]=r.x,b[P+N+9]=r.y,b[P+N+10]=r.z,b[P+N+11]=A.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new ue(_,E)},i.set(o,f),o.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let p=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function wb(n,e,t,i,r){let a=new WeakMap;function s(l){let u=r.render.frame,d=l.geometry,f=e.get(l,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return f}function o(){a=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}function Ab(n,e,t,i,r,a){let s=new Nn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new en;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let d=new ic({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new un(u,d),h=new zr(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,w=[],_=!1,E=performance.now();this.setSize=function(b,x){s.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let M=0;M<w.length;M++){let I=w[M];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){w=b,_=w.length>0&&w[0].isRenderPass===!0;let x=s.width,M=s.height;w.length>0&&o===null&&(o=new Nn(x,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(x,M,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&l===null&&(l=new Vi(x,M),a===!0&&(l.format=Si,l.type=qr)),s.dispose(),s.depthTexture=I?l:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(x,M),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,x){if(m||b.toneMapping===_i&&w.length===0)return!1;if(v=x,x!==null){let M=x.width,I=x.height;(s.width!==M||s.height!==I)&&this.setSize(M,I)}return _===!1&&b.setRenderTarget(s),g=b.toneMapping,b.toneMapping=_i,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),M=(x-E)/1e3;E=x;let I=s,R=o;for(let U=0;U<w.length;U++){let z=w[U];z.enabled!==!1&&(z.render(b,R,I,M),z.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,d.defines={},ft.getTransfer(p)===bt&&(d.defines.SRGB_TRANSFER="");let U=Tb[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(f,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function Xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=kg[r];if(a===void 0&&(a=new Float32Array(r),kg[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ou(n,e){let t=Og[e];t===void 0&&(t=new Int32Array(e),Og[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function Lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Gg.set(i),n.uniformMatrix2fv(this.addr,!1,Gg),Zt(t,i)}}function Ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Vg.set(i),n.uniformMatrix3fv(this.addr,!1,Vg),Zt(t,i)}}function Db(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;zg.set(i),n.uniformMatrix4fv(this.addr,!1,zg),Zt(t,i)}}function Nb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function kb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function zb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function lu(n){return n.version===0&&(n.compareFunction=Md,n.needsUpdate=!0),n}function Gb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=lu(s0):a=a0,t.setTexture2D(e||a,r)}function Hb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||c0,r)}function Wb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lu(o0):a=u0,t.setTextureCube(e||a,r)}function qb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||l0,r)}function Xb(n){switch(n){case 5126:return Eb;case 35664:return Cb;case 35665:return Rb;case 35666:return Pb;case 35674:return Lb;case 35675:return Ib;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return Fb;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return Ob;case 36295:return zb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Hb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return qb}}function Yb(n,e){n.uniform1fv(this.addr,e)}function Zb(n,e){let t=Xa(e,this.size,2);n.uniform2fv(this.addr,t)}function Jb(n,e){let t=Xa(e,this.size,3);n.uniform3fv(this.addr,t)}function jb(n,e){let t=Xa(e,this.size,4);n.uniform4fv(this.addr,t)}function $b(n,e){let t=Xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Kb(n,e){let t=Xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qb(n,e){let t=Xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ew(n,e){n.uniform1iv(this.addr,e)}function tw(n,e){n.uniform2iv(this.addr,e)}function nw(n,e){n.uniform3iv(this.addr,e)}function iw(n,e){n.uniform4iv(this.addr,e)}function rw(n,e){n.uniform1uiv(this.addr,e)}function aw(n,e){n.uniform2uiv(this.addr,e)}function sw(n,e){n.uniform3uiv(this.addr,e)}function ow(n,e){n.uniform4uiv(this.addr,e)}function lw(n,e,t){let i=this.cache,r=e.length,a=ou(t,r);Yt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=lu(s0):s=a0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function cw(n,e,t){let i=this.cache,r=e.length,a=ou(t,r);Yt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||c0,a[s])}function uw(n,e,t){let i=this.cache,r=e.length,a=ou(t,r);Yt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=lu(o0):s=u0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function fw(n,e,t){let i=this.cache,r=e.length,a=ou(t,r);Yt(i,a)||(n.uniform1iv(this.addr,a),Zt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||l0,a[s])}function dw(n){switch(n){case 5126:return Yb;case 35664:return Zb;case 35665:return Jb;case 35666:return jb;case 35674:return $b;case 35675:return Kb;case 35676:return Qb;case 5124:case 35670:return ew;case 35667:case 35671:return tw;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return rw;case 36294:return aw;case 36295:return sw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return cw;case 35680:case 36300:case 36308:case 36293:return uw;case 36289:case 36303:case 36311:case 36292:return fw}}function Hg(n,e){n.seq.push(e),n.map[e.id]=e}function hw(n,e,t){let i=n.name,r=i.length;for(Dd.lastIndex=0;;){let a=Dd.exec(i),s=Dd.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){Hg(t,l===void 0?new Fd(o,n,e):new Bd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new kd(o),Hg(t,d)),t=d}}}function Wg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function gw(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function xw(n){ft._getMatrix(qg,ft.workingColorSpace,n);let e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case As:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+gw(n.getShaderSource(e),o)}else return a}function vw(n,e){let t=xw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function _w(n,e){let t=yw[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Sw(){ft.getLuminanceCoefficients(iu);let n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function bw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ww(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function po(n){return n!==""}function Yg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Od(n){return n.replace(Tw,Aw)}function Aw(n,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Od(t)}function Jg(n){return n.replace(Ew,Cw)}function Cw(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function jg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Pw(n){return Rw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Iw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Nw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dw[n.combine]||"ENVMAP_BLENDING_NONE"}function Uw(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=Pw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Iw(t),d=Nw(t),f=Mw(t),h=bw(a),p=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(po).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(po).join(`
`),m.length>0&&(m+=`
`)):(y=[jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[jg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?at.tonemapping_pars_fragment:"",t.toneMapping!==_i?_w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,vw("linearToOutputTexel",t.outputColorSpace),Sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),s=Od(s),s=Yg(s,t),s=Zg(s,t),o=Od(o),o=Yg(o,t),o=Zg(o,t),s=Jg(s),o=Jg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+s,w=g+m+o,_=Wg(r,r.VERTEX_SHADER,v),E=Wg(r,r.FRAGMENT_SHADER,w);r.attachShader(p,_),r.attachShader(p,E),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(p)||"",z=r.getShaderInfoLog(_)||"",A=r.getShaderInfoLog(E)||"",P=U.trim(),C=z.trim(),N=A.trim(),F=!0,G=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,_,E);else{let W=Xg(r,_,"vertex"),$=Xg(r,E,"fragment");Ze("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?Xe("WebGLProgram: Program Info Log:",P):(C===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:F,programLog:P,vertexShader:{log:C,prefix:y},fragmentShader:{log:N,prefix:m}})}r.deleteShader(_),r.deleteShader(E),x=new Ha(r,p),M=ww(r,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(p,pw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}function Bw(n){return n===gr||n===co||n===uo}function kw(n,e,t,i,r,a){let s=new Cs,o=new zd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,I,R,U,z){let A=R.fog,P=U.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||C,N),G=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=$!==void 0?$.length:0,ye=0;P.morphAttributes.position!==void 0&&(ye=1),P.morphAttributes.normal!==void 0&&(ye=2),P.morphAttributes.color!==void 0&&(ye=3);let Te,j,_e,Pe;if(G){let ae=bi[G];Te=ae.vertexShader,j=ae.fragmentShader}else{Te=x.vertexShader,j=x.fragmentShader;let ae=o.getVertexShaderStage(x),Ne=o.getFragmentShaderStage(x);o.update(x,ae,Ne),_e=ae.id,Pe=Ne.id}let Oe=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Ve=U.isInstancedMesh===!0,xt=U.isBatchedMesh===!0,Ge=!!x.map,We=!!x.matcap,ot=!!F,Q=ot&&F.isPMREMTexture===!0,de=!!x.aoMap,he=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,qe=!!x.displacementMap,ke=!!x.emissiveMap,it=!!x.metalnessMap,Qe=!!x.roughnessMap,ct=x.anisotropy>0,k=x.clearcoat>0,Et=x.diffuseRoughness>0,$e=x.dispersion>0,Mt=x.retroreflectivity>0,me=x.iridescence>0,vt=x.sheen>0,De=x.transmission>0,Ye=ct&&!!x.anisotropyMap,L=k&&!!x.clearcoatMap,S=k&&!!x.clearcoatNormalMap,q=k&&!!x.clearcoatRoughnessMap,re=Et&&!!x.diffuseRoughnessMap,ee=me&&!!x.iridescenceMap,Se=me&&!!x.iridescenceThicknessMap,H=vt&&!!x.sheenColorMap,V=vt&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ie=!!x.specularColorMap,ce=!!x.specularIntensityMap,D=De&&!!x.transmissionMap,X=De&&!!x.thicknessMap,ne=!!x.gradientMap,se=!!x.alphaMap,fe=x.alphaTest>0,ve=!!x.alphaHash,ze=!!x.extensions,te=_i;x.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(te=n.toneMapping);let Le=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Me={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:j,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:xt,batchingColor:xt&&U._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&U.instanceColor!==null,instancingMorph:Ve&&U.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ge,matcap:We,envMap:ot,envMapMode:ot&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?Le.length-1:null,envMapSize:Q?Le[0].width:null,aoMap:de,lightMap:he,bumpMap:Ce,normalMap:ge,displacementMap:qe,emissiveMap:ke,normalMapObjectSpace:ge&&x.normalMapType===dg,normalMapTangentSpace:ge&&x.normalMapType===eu,packedNormalMap:ge&&x.normalMapType===eu&&Bw(x.normalMap.format),metalnessMap:it,roughnessMap:Qe,anisotropy:ct,anisotropyMap:Ye,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:re,dispersion:$e,retroreflection:Mt,iridescence:me,iridescenceMap:ee,iridescenceThicknessMap:Se,sheen:vt,sheenColorMap:H,sheenRoughnessMap:V,specularMap:Y,specularColorMap:ie,specularIntensityMap:ce,transmission:De,transmissionMap:D,thicknessMap:X,gradientMap:ne,opaque:x.transparent===!1&&x.blending===Va&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:fe,alphaHash:ve,combine:x.combine,mapUv:Ge&&h(x.map.channel),aoMapUv:de&&h(x.aoMap.channel),lightMapUv:he&&h(x.lightMap.channel),bumpMapUv:Ce&&h(x.bumpMap.channel),normalMapUv:ge&&h(x.normalMap.channel),displacementMapUv:qe&&h(x.displacementMap.channel),emissiveMapUv:ke&&h(x.emissiveMap.channel),metalnessMapUv:it&&h(x.metalnessMap.channel),roughnessMapUv:Qe&&h(x.roughnessMap.channel),anisotropyMapUv:Ye&&h(x.anisotropyMap.channel),clearcoatMapUv:L&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:H&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&h(x.sheenRoughnessMap.channel),specularMapUv:Y&&h(x.specularMap.channel),specularColorMapUv:ie&&h(x.specularColorMap.channel),specularIntensityMapUv:ce&&h(x.specularIntensityMap.channel),transmissionMapUv:D&&h(x.transmissionMap.channel),thicknessMapUv:X&&h(x.thicknessMap.channel),alphaMapUv:se&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||ct),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ge||se),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ye,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ae=>ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:Ge&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&x.extensions.multiDraw===!0||xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function v(x){let M=f[x.type],I;if(M){let R=bi[M];I=Lg.clone(R.uniforms)}else I=x.uniforms;return I}function w(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new Uw(n,M,x,r),l.push(I),u.set(M,I)),I}function _(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:b}}function Ow(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function zw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function $g(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kg(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,y,m,g){let v=n[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:p,materialVariant:s(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},n[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=p,v.materialVariant=s(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=m,v.group=g),e++,v}function c(f,h,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let w=o(f,h,p,y,m,g);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):t.push(w)}function l(f,h,p,y,m,g){let v=o(f,h,p,y,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||zw),i.length>1&&i.sort(h||$g),r.length>1&&r.sort(h||$g)}function d(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:l,finish:d,sort:u}}function Vw(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Kg,n.set(i,[s])):r>=a.length?(s=new Kg,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new nt};break;case"SpotLight":t={position:new B,direction:new B,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Hw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function qw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xw(n){let e=new Gw,t=Hw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new B,a=new It,s=new It;function o(l){let u=0,d=0,f=0,h=0,p=0,y=0,m=0,g=0,v=0,w=0,_=0,E=0,b=0,x=0,M=0,I=0;l.sort(qw);for(let U=0,z=l.length;U<z;U++){let A=l[U],P=A.color,C=A.intensity,N=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===gr?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=P.r*C,d+=P.g*C,f+=P.b*C;else if(A.isSunLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,$=t.get(A);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=F;let oe=W.getViewportCount();for(let ye=0;ye<oe;ye++)i.sunShadowMatrix[y+ye]=W.getMatrix(ye),i.sunShadowCascade[y+ye]=W._cascadeData[ye];y+=oe,p++}i.sun[h]=G,h++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,$=t.get(A);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=A.shadow.matrix,E++}i.directional[m]=G,m++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(P).multiplyScalar(C),G.distance=N,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[v]=G;let W=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,W.updateMatrices(A),A.castShadow&&I++),i.spotLightMatrix[v]=W.matrix,A.castShadow){let $=t.get(A);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=F,x++}v++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(P).multiplyScalar(C),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=G,w++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let W=A.shadow,$=t.get(A);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=A.shadow.matrix,b++}i.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(C),G.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[_]=G,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==h||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,R.sunLength=h,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=M,i.version=Ww++)}function c(l,u){let d=0,f=0,h=0,p=0,y=0,m=0,g=u.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let _=l[v];if(_.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),d++}else if(_.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(_.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),s.identity(),a.copy(_.matrixWorld),a.premultiply(g),s.extractRotation(a),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),y++}else if(_.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),h++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Qg(n){let e=new Xw(n),t=[],i=[],r=[];function a(d){u.camera=d,t.length=0,i.length=0,r.length=0}function s(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function Yw(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Qg(n),e.set(r,[o])):a>=s.length?(o=new Qg(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function Kw(n,e,t){let i=new or,r=new ue,a=new ue,s=new Rt,o=new rc,c=new ac,l={},u=t.maxTextureSize,d={[pr]:Sn,[Sn]:pr,[yi]:yi},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Zw,fragmentShader:Jw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new en;p.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new un(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Hm&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Gr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let A=g!==this.type;A&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(C=>C.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,C=b.length;P<C;P++){let N=b[P],F=N.shadow;if(F===void 0){Xe("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let G=F.getFrameExtents();r.multiply(G),a.copy(F.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/G.x),r.x=a.x*G.x,F.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/G.y),r.y=a.y*G.y,F.mapSize.y=a.y));let W=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===za){if(N.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Nn(r.x,r.y,{format:gr,type:ai,minFilter:yn,magFilter:yn,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Vi(r.x,r.y,wn),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=gi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt}else N.isPointLight?(F.map=new mo(r.x),F.map.depthTexture=new Ds(r.x,ri)):(F.map=new Nn(r.x,r.y),F.map.depthTexture=new Vi(r.x,r.y,ri)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=gi,this.type===Vr?(F.map.depthTexture.compareFunction=W?Sd:_d,F.map.depthTexture.minFilter=yn,F.map.depthTexture.magFilter=yn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=kt,F.map.depthTexture.magFilter=kt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,M);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:M.layers;for(let ye=0;ye<$;ye++){let Te=F.getCamera(ye);if(N.isPointLight){let j=F.camera,_e=F.matrix,Pe=N.distance||j.far;Pe!==j.far&&(j.far=Pe,j.updateProjectionMatrix()),ho.setFromMatrixPosition(N.matrixWorld),j.position.copy(ho),Nd.copy(j.position),Nd.add(jw[ye]),j.up.copy($w[ye]),j.lookAt(Nd),j.updateMatrixWorld(),_e.makeTranslation(-ho.x,-ho.y,-ho.z),e0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(e0,j.coordinateSystem,j.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ye),n.clear();else{ye===0&&(n.setRenderTarget(F.map),n.clear());let j=F.getViewport(ye);s.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),z.viewport(s)}i=F.getFrustum(ye),_(x,M,Te,N,oe,this.type)}F.isPointLightShadow!==!0&&this.type===za&&v(F,M),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,U)};function v(b,x){let M=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nn(r.x,r.y,{format:gr,type:ai}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,y,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,h,y,null)}function w(b,x,M,I){let R=null,U=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=R.uuid,A=x.uuid,P=l[z];P===void 0&&(P={},l[z]=P);let C=P[A];C===void 0&&(C=R.clone(),P[A]=C,x.addEventListener("dispose",E)),R=C}if(R.visible=x.visible,R.wireframe=x.wireframe,I===za?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=M}return R}function _(b,x,M,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===za)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=e.update(b),C=b.material;if(Array.isArray(C)){let N=P.groups;for(let F=0,G=N.length;F<G;F++){let W=N[F],$=C[W.materialIndex];if($&&$.visible){let oe=w(b,$,I,U);b.onBeforeShadow(n,b,x,M,P,oe,W),n.renderBufferDirect(M,null,P,oe,b,W),b.onAfterShadow(n,b,x,M,P,oe,W)}}}else if(C.visible){let N=w(b,C,I,U);b.onBeforeShadow(n,b,x,M,P,N,null),n.renderBufferDirect(M,null,P,N,b,null),b.onAfterShadow(n,b,x,M,P,N,null)}}let A=b.children;for(let P=0,C=A.length;P<C;P++)_(A[P],x,M,I,R,U)}function E(b){b.target.removeEventListener("dispose",E);for(let M in l){let I=l[M],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Qw(n,e){function t(){let D=!1,X=new Rt,ne=null,se=new Rt(0,0,0,0);return{setMask:function(fe){ne!==fe&&!D&&(n.colorMask(fe,fe,fe,fe),ne=fe)},setLocked:function(fe){D=fe},setClear:function(fe,ve,ze,te,Le){Le===!0&&(fe*=te,ve*=te,ze*=te),X.set(fe,ve,ze,te),se.equals(X)===!1&&(n.clearColor(fe,ve,ze,te),se.copy(X))},reset:function(){D=!1,ne=null,se.set(-1,0,0,0)}}}function i(){let D=!1,X=!1,ne=null,se=null,fe=null;return{setReversed:function(ve){if(X!==ve){let ze=e.get("EXT_clip_control");ve?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),X=ve;let te=fe;fe=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(ve){ve?xe(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ve){ne!==ve&&!D&&(n.depthMask(ve),ne=ve)},setFunc:function(ve){if(X&&(ve=bg[ve]),se!==ve){switch(ve){case Ll:n.depthFunc(n.NEVER);break;case Il:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case Nl:n.depthFunc(n.EQUAL);break;case Ul:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ve}},setLocked:function(ve){D=ve},setClear:function(ve){fe!==ve&&(fe=ve,X&&(ve=1-ve),n.clearDepth(ve))},reset:function(){D=!1,ne=null,se=null,fe=null,X=!1}}}function r(){let D=!1,X=null,ne=null,se=null,fe=null,ve=null,ze=null,te=null,Le=null;return{setTest:function(Me){D||(Me?xe(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Me){X!==Me&&!D&&(n.stencilMask(Me),X=Me)},setFunc:function(Me,ae,Ne){(ne!==Me||se!==ae||fe!==Ne)&&(n.stencilFunc(Me,ae,Ne),ne=Me,se=ae,fe=Ne)},setOp:function(Me,ae,Ne){(ve!==Me||ze!==ae||te!==Ne)&&(n.stencilOp(Me,ae,Ne),ve=Me,ze=ae,te=Ne)},setLocked:function(Me){D=Me},setClear:function(Me){Le!==Me&&(n.clearStencil(Me),Le=Me)},reset:function(){D=!1,X=null,ne=null,se=null,fe=null,ve=null,ze=null,te=null,Le=null}}}let a=new t,s=new i,o=new r,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],y=null,m=!1,g=null,v=null,w=null,_=null,E=null,b=null,x=null,M=new nt(0,0,0),I=0,R=!1,U=null,z=null,A=null,P=null,C=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=G>=1):W.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=G>=2);let $=null,oe={},ye=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),j=new Rt().fromArray(ye),_e=new Rt().fromArray(Te);function Pe(D,X,ne,se){let fe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(D,ve),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ne;ze++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(X+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ve}let Oe={};Oe[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),xe(n.DEPTH_TEST),s.setFunc(wa),ge(!1),qe($f),xe(n.CULL_FACE),he(Gr);function xe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ve(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function xt(D,X){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[D]===X?!1:(n.bindFramebuffer(D,X),f[D]=X,!0)}function Ge(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function We(D,X){let ne=p,se=!1;if(D){ne=h.get(X),ne===void 0&&(ne=[],h.set(X,ne));let fe=D.textures;if(ne.length!==fe.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,ze=fe.length;ve<ze;ve++)ne[ve]=n.COLOR_ATTACHMENT0+ve;ne.length=fe.length,se=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,se=!0);se&&n.drawBuffers(ne)}function ot(D){return y!==D?(n.useProgram(D),y=D,!0):!1}let Q={[Hr]:n.FUNC_ADD,[qm]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};Q[Ym]=n.MIN,Q[Zm]=n.MAX;let de={[Jm]:n.ZERO,[jm]:n.ONE,[$m]:n.SRC_COLOR,[td]:n.SRC_ALPHA,[ig]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[nd]:n.ONE_MINUS_SRC_ALPHA,[ng]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[rg]:n.CONSTANT_COLOR,[ag]:n.ONE_MINUS_CONSTANT_COLOR,[sg]:n.CONSTANT_ALPHA,[og]:n.ONE_MINUS_CONSTANT_ALPHA};function he(D,X,ne,se,fe,ve,ze,te,Le,Me){if(D===Gr){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),D!==Wm){if(D!==g||Me!==R){if((v!==Hr||E!==Hr)&&(n.blendEquation(n.FUNC_ADD),v=Hr,E=Hr),Me)switch(D){case Va:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kf:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ed:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ze("WebGLState: Invalid blending: ",D);break}else switch(D){case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qf:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",D);break}w=null,_=null,b=null,x=null,M.set(0,0,0),I=0,g=D,R=Me}return}fe=fe||X,ve=ve||ne,ze=ze||se,(X!==v||fe!==E)&&(n.blendEquationSeparate(Q[X],Q[fe]),v=X,E=fe),(ne!==w||se!==_||ve!==b||ze!==x)&&(n.blendFuncSeparate(de[ne],de[se],de[ve],de[ze]),w=ne,_=se,b=ve,x=ze),(te.equals(M)===!1||Le!==I)&&(n.blendColor(te.r,te.g,te.b,Le),M.copy(te),I=Le),g=D,R=!1}function Ce(D,X){D.side===yi?Ve(n.CULL_FACE):xe(n.CULL_FACE);let ne=D.side===Sn;X&&(ne=!ne),ge(ne),D.blending===Va&&D.transparent===!1?he(Gr):he(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);let se=D.stencilWrite;o.setTest(se),se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),it(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){U!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),U=D)}function qe(D){D!==Vm?(xe(n.CULL_FACE),D!==z&&(D===$f?n.cullFace(n.BACK):D===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),z=D}function ke(D){D!==A&&(F&&n.lineWidth(D),A=D)}function it(D,X,ne){D?(xe(n.POLYGON_OFFSET_FILL),(P!==X||C!==ne)&&(P=X,C=ne,s.getReversed()&&(X=-X,ne=-ne),n.polygonOffset(X,ne))):Ve(n.POLYGON_OFFSET_FILL)}function Qe(D){D?xe(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function ct(D){D===void 0&&(D=n.TEXTURE0+N-1),$!==D&&(n.activeTexture(D),$=D)}function k(D,X,ne){ne===void 0&&($===null?ne=n.TEXTURE0+N-1:ne=$);let se=oe[ne];se===void 0&&(se={type:void 0,texture:void 0},oe[ne]=se),(se.type!==D||se.texture!==X)&&($!==ne&&(n.activeTexture(ne),$=ne),n.bindTexture(D,X||Oe[D]),se.type=D,se.texture=X)}function Et(){let D=oe[$];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $e(){try{n.compressedTexImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function me(){try{n.texSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function vt(){try{n.texSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function De(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function L(){try{n.texStorage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function S(){try{n.texStorage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function q(){try{n.texImage2D(...arguments)}catch(D){Ze("WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){Ze("WebGLState:",D)}}function ee(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function Se(D,X){d[D]!==X&&(n.pixelStorei(D,X),d[D]=X)}function H(D){j.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function V(D){_e.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),_e.copy(D))}function Y(D,X){let ne=l.get(X);ne===void 0&&(ne=new WeakMap,l.set(X,ne));let se=ne.get(D);se===void 0&&(se=n.getUniformBlockIndex(X,D.name),n.uniformBlockBinding(X,se,se),ne.set(D,se))}function ie(D,X,ne){let fe=l.get(X).get(D);c[fe]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ne),c[fe]=ne)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,oe={},f={},c={},h=new WeakMap,p=[],y=null,m=!1,g=null,v=null,w=null,_=null,E=null,b=null,x=null,M=new nt(0,0,0),I=0,R=!1,U=null,z=null,A=null,P=null,C=null,j.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:xe,disable:Ve,bindFramebuffer:xt,getBoundFramebuffer:Ge,drawBuffers:We,useProgram:ot,setBlending:he,setMaterial:Ce,setFlipSided:ge,setCullFace:qe,setLineWidth:ke,setPolygonOffset:it,setScissorTest:Qe,activeTexture:ct,bindTexture:k,unbindTexture:Et,compressedTexImage2D:$e,compressedTexImage3D:Mt,texImage2D:q,texImage3D:re,pixelStorei:Se,getParameter:ee,updateUBOMapping:Y,uniformBlockBinding:ie,texStorage2D:L,texStorage3D:S,texSubImage2D:me,texSubImage3D:vt,compressedTexSubImage2D:De,compressedTexSubImage3D:Ye,scissor:H,viewport:V,reset:ce}}function eT(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,y=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return m?new OffscreenCanvas(L,S):Aa("canvas")}function v(L,S,q){let re=1,ee=Ye(L);if((ee.width>q||ee.height>q)&&(re=q/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Se=Math.floor(re*ee.width),H=Math.floor(re*ee.height);f===void 0&&(f=g(Se,H));let V=S?g(Se,H):f;return V.width=Se,V.height=H,V.getContext("2d").drawImage(L,0,0,Se,H),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Se+"x"+H+")."),V}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function w(L){return L.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,S,q,re,ee,Se=!1){if(L!==null){if(n[L]!==void 0)return n[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let H;re&&(H=e.get("EXT_texture_norm16"),H||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===n.RED&&(q===n.FLOAT&&(V=n.R32F),q===n.HALF_FLOAT&&(V=n.R16F),q===n.UNSIGNED_BYTE&&(V=n.R8),q===n.UNSIGNED_SHORT&&H&&(V=H.R16_EXT),q===n.SHORT&&H&&(V=H.R16_SNORM_EXT)),S===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.R8UI),q===n.UNSIGNED_SHORT&&(V=n.R16UI),q===n.UNSIGNED_INT&&(V=n.R32UI),q===n.BYTE&&(V=n.R8I),q===n.SHORT&&(V=n.R16I),q===n.INT&&(V=n.R32I)),S===n.RG&&(q===n.FLOAT&&(V=n.RG32F),q===n.HALF_FLOAT&&(V=n.RG16F),q===n.UNSIGNED_BYTE&&(V=n.RG8),q===n.UNSIGNED_SHORT&&H&&(V=H.RG16_EXT),q===n.SHORT&&H&&(V=H.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RG8UI),q===n.UNSIGNED_SHORT&&(V=n.RG16UI),q===n.UNSIGNED_INT&&(V=n.RG32UI),q===n.BYTE&&(V=n.RG8I),q===n.SHORT&&(V=n.RG16I),q===n.INT&&(V=n.RG32I)),S===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGB8UI),q===n.UNSIGNED_SHORT&&(V=n.RGB16UI),q===n.UNSIGNED_INT&&(V=n.RGB32UI),q===n.BYTE&&(V=n.RGB8I),q===n.SHORT&&(V=n.RGB16I),q===n.INT&&(V=n.RGB32I)),S===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),q===n.UNSIGNED_INT&&(V=n.RGBA32UI),q===n.BYTE&&(V=n.RGBA8I),q===n.SHORT&&(V=n.RGBA16I),q===n.INT&&(V=n.RGBA32I)),S===n.RGB&&(q===n.UNSIGNED_SHORT&&H&&(V=H.RGB16_EXT),q===n.SHORT&&H&&(V=H.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),S===n.RGBA){let Y=Se?As:ft.getTransfer(ee);q===n.FLOAT&&(V=n.RGBA32F),q===n.HALF_FLOAT&&(V=n.RGBA16F),q===n.UNSIGNED_BYTE&&(V=Y===bt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&H&&(V=H.RGBA16_EXT),q===n.SHORT&&H&&(V=H.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(L,S){let q;return L?S===null||S===ri||S===qr?q=n.DEPTH24_STENCIL8:S===wn?q=n.DEPTH32F_STENCIL8:S===Ga&&(q=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ri||S===qr?q=n.DEPTH_COMPONENT24:S===wn?q=n.DEPTH_COMPONENT32F:S===Ga&&(q=n.DEPTH_COMPONENT16),q}function M(L,S){return w(L)===!0||L.isFramebufferTexture&&L.minFilter!==kt&&L.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function I(L){let S=new WeakRef(L);i.get(L).__ref=S,p.add(S),y.register(L,S,S)}function R(L){let S=i.get(L).__ref;S!==void 0&&(p.delete(S),y.unregister(S))}function U(L){A(L.target)}function z(L){P(L.target)}function A(L){L.removeEventListener("dispose",U),R(L),N(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function P(L){L.removeEventListener("dispose",z),R(L),G(L)}function C(){for(let L of p){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):A(S))}p.clear(),d.clear()}function N(L){let S=i.get(L);if(S.__webglInit===void 0)return;let q=L.source,re=h.get(q);if(re){let ee=re[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(L),Object.keys(re).length===0&&h.delete(q)}i.remove(L)}function F(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let q=L.source,re=h.get(q);delete re[S.__cacheKey],s.memory.textures--}function G(L){let S=i.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&A(q),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let Se=0;Se<S.__webglFramebuffer[ee].length;Se++)n.deleteFramebuffer(S.__webglFramebuffer[ee][Se]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=L.textures;for(let ee=0,Se=re.length;ee<Se;ee++){let H=i.get(re[ee]);H.__webglTexture&&(n.deleteTexture(H.__webglTexture),s.memory.textures--),i.remove(re[ee])}i.remove(L)}let W=0;function $(){W=0}function oe(){return W}function ye(L){W=L}function Te(){let L=W;return L>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,L}function j(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function _e(L,S){let q=i.get(L);if(L.isVideoTexture&&vt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let re=L.image;if(re===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(q,L,S);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+S)}function Pe(L,S){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){he(q,L,S);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+S)}function Oe(L,S){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){he(q,L,S);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+S)}function xe(L,S){let q=i.get(L);if(L.version>0&&q.__version!==L.version){Ce(q,L,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+S)}let Ve={[kl]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[Ol]:n.MIRRORED_REPEAT},xt={[kt]:n.NEAREST,[xc]:n.NEAREST_MIPMAP_NEAREST,[dd]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[ug]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},Ge={[pg]:n.NEVER,[Md]:n.ALWAYS,[mg]:n.LESS,[_d]:n.LEQUAL,[gg]:n.EQUAL,[Sd]:n.GEQUAL,[xg]:n.GREATER,[vg]:n.NOTEQUAL};function We(L,S){let q=S.magFilter,re=S.minFilter;if(S.type===wn&&S.format!==gi&&S.format!==Si&&e.has("OES_texture_float_linear")===!1&&((q!==kt||re!==kt&&re!==xc)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=kt,re=re!==kt&&re!==yn&&S.mipmaps.length>0?xc:kt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ve[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ve[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ve[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,xt[q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,xt[re]),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===kt||S.minFilter!==dd&&S.minFilter!==Wr||S.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ot(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",U),I(S));let re=S.source,ee=h.get(re);ee===void 0&&(ee={},h.set(re,ee));let Se=j(S);if(Se!==L.__cacheKey){ee[Se]===void 0&&(ee[Se]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,q=!0),ee[Se].usedTimes++;let H=ee[L.__cacheKey];H!==void 0&&(ee[L.__cacheKey].usedTimes--,H.usedTimes===0&&F(S)),L.__cacheKey=Se,L.__webglTexture=ee[Se].texture}return q}function Q(L,S,q){return Math.floor(Math.floor(L/q)/S)}function de(L,S,q,re){let Se=L.updateRanges;if(Se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,q,re,S.data);else{Se.sort((ce,D)=>ce.start-D.start);let H=0;for(let ce=1;ce<Se.length;ce++){let D=Se[H],X=Se[ce],ne=D.start+D.count,se=Q(X.start,S.width,4),fe=Q(D.start,S.width,4);X.start<=ne+1&&se===fe&&Q(X.start+X.count-1,S.width,4)===se?D.count=Math.max(D.count,X.start+X.count-D.start):(++H,Se[H]=X)}Se.length=H+1;let V=t.getParameter(n.UNPACK_ROW_LENGTH),Y=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ce=0,D=Se.length;ce<D;ce++){let X=Se[ce],ne=Math.floor(X.start/4),se=Math.ceil(X.count/4),fe=ne%S.width,ve=Math.floor(ne/S.width),ze=se,te=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(n.TEXTURE_2D,0,fe,ve,ze,te,q,re,S.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,V),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function he(L,S,q){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let ee=ot(L,S),Se=S.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+q);let H=i.get(Se);if(Se.version!==H.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=ft.getPrimaries(ft.workingColorSpace),Le=S.colorSpace===Hi?null:ft.getPrimaries(S.colorSpace),Me=S.colorSpace===Hi||te===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=v(S.image,!1,r.maxTextureSize);Y=De(S,Y);let ie=a.convert(S.format,S.colorSpace),ce=a.convert(S.type),D=b(S.internalFormat,ie,ce,S.normalized,S.colorSpace,S.isVideoTexture);We(re,S);let X,ne=S.mipmaps,se=S.isVideoTexture!==!0,fe=H.__version===void 0||ee===!0,ve=Se.dataReady,ze=M(S,Y);if(S.isDepthTexture)D=x(S.format===Si,S.type),fe&&(se?t.texStorage2D(n.TEXTURE_2D,1,D,Y.width,Y.height):t.texImage2D(n.TEXTURE_2D,0,D,Y.width,Y.height,0,ie,ce,null));else if(S.isDataTexture)if(ne.length>0){se&&fe&&t.texStorage2D(n.TEXTURE_2D,ze,D,ne[0].width,ne[0].height);for(let te=0,Le=ne.length;te<Le;te++)X=ne[te],se?ve&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,X.width,X.height,ie,ce,X.data):t.texImage2D(n.TEXTURE_2D,te,D,X.width,X.height,0,ie,ce,X.data);S.generateMipmaps=!1}else se?(fe&&t.texStorage2D(n.TEXTURE_2D,ze,D,Y.width,Y.height),ve&&de(S,Y,ie,ce)):t.texImage2D(n.TEXTURE_2D,0,D,Y.width,Y.height,0,ie,ce,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){se&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,D,ne[0].width,ne[0].height,Y.depth);for(let te=0,Le=ne.length;te<Le;te++)if(X=ne[te],S.format!==si)if(ie!==null)if(se){if(ve)if(S.layerUpdates.size>0){let Me=Ld(X.width,X.height,S.format,S.type);for(let ae of S.layerUpdates){let Ne=X.data.subarray(ae*Me/X.data.BYTES_PER_ELEMENT,(ae+1)*Me/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,ae,X.width,X.height,1,ie,Ne)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,ie,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,D,X.width,X.height,Y.depth,0,X.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,Y.depth,ie,ce,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,D,X.width,X.height,Y.depth,0,ie,ce,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{se&&fe&&t.texStorage2D(n.TEXTURE_2D,ze,D,ne[0].width,ne[0].height);for(let te=0,Le=ne.length;te<Le;te++)X=ne[te],S.format!==si?ie!==null?se?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,X.width,X.height,ie,X.data):t.compressedTexImage2D(n.TEXTURE_2D,te,D,X.width,X.height,0,X.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ve&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,X.width,X.height,ie,ce,X.data):t.texImage2D(n.TEXTURE_2D,te,D,X.width,X.height,0,ie,ce,X.data)}else if(S.isDataArrayTexture)if(se){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,D,Y.width,Y.height,Y.depth),ve)if(S.layerUpdates.size>0){let te=Ld(Y.width,Y.height,S.format,S.type);for(let Le of S.layerUpdates){let Me=Y.data.subarray(Le*te/Y.data.BYTES_PER_ELEMENT,(Le+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,Y.width,Y.height,1,ie,ce,Me)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ie,ce,Y.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,Y.width,Y.height,Y.depth,0,ie,ce,Y.data);else if(S.isData3DTexture)se?(fe&&t.texStorage3D(n.TEXTURE_3D,ze,D,Y.width,Y.height,Y.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ie,ce,Y.data)):t.texImage3D(n.TEXTURE_3D,0,D,Y.width,Y.height,Y.depth,0,ie,ce,Y.data);else if(S.isFramebufferTexture){if(fe)if(se)t.texStorage2D(n.TEXTURE_2D,ze,D,Y.width,Y.height);else{let te=Y.width,Le=Y.height;for(let Me=0;Me<ze;Me++)t.texImage2D(n.TEXTURE_2D,Me,D,te,Le,0,ie,ce,null),te>>=1,Le>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let te=n.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),d.add(S),te.onpaint=Ne=>{let rt=Ne.changedElements;for(let Ft of d)rt.includes(Ft.image)&&(Ft.needsUpdate=!0)},te.requestPaint();return}let Le;try{Le=te.getElementImageDefaultSize(Y)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;te.requestPaint();return}let Me=Math.ceil(Le.width),ae=Math.ceil(Le.height);if(Me===0||ae===0)return;(fe||L.__width!==Me||L.__height!==ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Me,ae,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Me,L.__height=ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Me,height:ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&fe){let te=Ye(ne[0]);t.texStorage2D(n.TEXTURE_2D,ze,D,te.width,te.height)}for(let te=0,Le=ne.length;te<Le;te++)X=ne[te],se?ve&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ie,ce,X):t.texImage2D(n.TEXTURE_2D,te,D,ie,ce,X);S.generateMipmaps=!1}else if(se){if(fe){let te=Ye(Y);t.texStorage2D(n.TEXTURE_2D,ze,D,te.width,te.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,ce,Y)}else t.texImage2D(n.TEXTURE_2D,0,D,ie,ce,Y);w(S)&&S.mipmapsAutoUpdate===!0&&_(re),H.__version=Se.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Ce(L,S,q){if(S.image.length!==6)return;let re=ot(L,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let Se=i.get(ee);if(ee.version!==Se.__version||re===!0){t.activeTexture(n.TEXTURE0+q);let H=ft.getPrimaries(ft.workingColorSpace),V=S.colorSpace===Hi?null:ft.getPrimaries(S.colorSpace),Y=S.colorSpace===Hi||H===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ie=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,D=[];for(let ae=0;ae<6;ae++)!ie&&!ce?D[ae]=v(S.image[ae],!0,r.maxCubemapSize):D[ae]=ce?S.image[ae].image:S.image[ae],D[ae]=De(S,D[ae]);let X=D[0],ne=a.convert(S.format,S.colorSpace),se=a.convert(S.type),fe=b(S.internalFormat,ne,se,S.normalized,S.colorSpace),ve=S.isVideoTexture!==!0,ze=Se.__version===void 0||re===!0,te=ee.dataReady,Le=M(S,X);We(n.TEXTURE_CUBE_MAP,S);let Me;if(S.isDepthTexture){if(fe=x(S.format===Si,S.type),ze)if(ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,X.width,X.height);else for(let ae=0;ae<6;ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,X.width,X.height,0,ne,se,null)}else if(ie){ve&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,fe,X.width,X.height);for(let ae=0;ae<6;ae++){Me=D[ae].mipmaps;for(let Ne=0;Ne<Me.length;Ne++){let rt=Me[Ne];S.format!==si?ne!==null?ve?te&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne,0,0,rt.width,rt.height,ne,rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne,fe,rt.width,rt.height,0,rt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne,0,0,rt.width,rt.height,ne,se,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne,fe,rt.width,rt.height,0,ne,se,rt.data)}}}else{if(Me=S.mipmaps,ve&&ze){Me.length>0&&Le++;let ae=Ye(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,fe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(ce){ve?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,D[ae].width,D[ae].height,ne,se,D[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,D[ae].width,D[ae].height,0,ne,se,D[ae].data);for(let Ne=0;Ne<Me.length;Ne++){let Ft=Me[Ne].image[ae].image;ve?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne+1,0,0,Ft.width,Ft.height,ne,se,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne+1,fe,Ft.width,Ft.height,0,ne,se,Ft.data)}}else{ve?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ne,se,D[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,fe,ne,se,D[ae]);for(let Ne=0;Ne<Me.length;Ne++){let rt=Me[Ne];ve?te&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne+1,0,0,ne,se,rt.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ne+1,fe,ne,se,rt.image[ae])}}}w(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Se.__version=ee.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ge(L,S,q,re,ee,Se){let H=a.convert(q.format,q.colorSpace),V=a.convert(q.type),Y=b(q.internalFormat,H,V,q.normalized,q.colorSpace),ie=i.get(S),ce=i.get(q);if(ce.__renderTarget=S,!ie.__hasExternalTextures){let D=Math.max(1,S.width>>Se),X=Math.max(1,S.height>>Se);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Se,Y,D,X,S.depth,0,H,V,null):t.texImage2D(ee,Se,Y,D,X,0,H,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,ce.__webglTexture,0,Mt(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,ce.__webglTexture,Se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(L,S,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer){let re=S.depthTexture,ee=re&&re.isDepthTexture?re.type:null,Se=x(S.stencilBuffer,ee),H=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(S),Se,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(S),Se,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Se,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,L)}else{let re=S.textures;for(let ee=0;ee<re.length;ee++){let Se=re[ee],H=a.convert(Se.format,Se.colorSpace),V=a.convert(Se.type),Y=b(Se.internalFormat,H,V,Se.normalized,Se.colorSpace);me(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(S),Y,S.width,S.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(L,S,q){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let Se=re?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||Se.width!==S.width||Se.height!==S.height)&&(Se.width=S.width,Se.height=S.height,S.depthTexture.needsUpdate=!0),re?xe(S.depthTexture,0):_e(S.depthTexture,0);let H=ee.__webglTexture,V=Mt(S),Y=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ie=S.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===gi)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Y,H,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Y,H,0);else if(S.depthTexture.format===Si)me(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,Y,H,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,ie,Y,H,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(L){let S=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=re}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let re=0;re<6;re++)ke(S.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],L,0):ke(S.__webglFramebuffer,L,0);else if(q){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),qe(S.__webglDepthbuffer[re],L,!1);else{let ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Se)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),qe(S.__webglDepthbuffer,L,!1);else{let ee=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(L,S,q){let re=i.get(L);S!==void 0&&ge(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&it(L)}function ct(L){let S=L.texture,q=i.get(L),re=i.get(S);L.addEventListener("dispose",z),I(L);let ee=L.textures,Se=L.isWebGLCubeRenderTarget===!0,H=ee.length>1;if(H||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,s.memory.textures++),Se){q.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){q.__webglFramebuffer[V]=[];for(let Y=0;Y<S.mipmaps.length;Y++)q.__webglFramebuffer[V][Y]=n.createFramebuffer()}else q.__webglFramebuffer[V]=n.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)q.__webglFramebuffer[V]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(H)for(let V=0,Y=ee.length;V<Y;V++){let ie=i.get(ee[V]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),s.memory.textures++)}if(L.samples>0&&me(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let V=0;V<ee.length;V++){let Y=ee[V];q.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[V]);let ie=a.convert(Y.format,Y.colorSpace),ce=a.convert(Y.type),D=b(Y.internalFormat,ie,ce,Y.normalized,Y.colorSpace,L.isXRRenderTarget===!0),X=Mt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,D,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,q.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),qe(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Se){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),We(n.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ge(q.__webglFramebuffer[V][Y],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,Y);else ge(q.__webglFramebuffer[V],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);w(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(H){for(let V=0,Y=ee.length;V<Y;V++){let ie=ee[V],ce=i.get(ie),D=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ce.__webglTexture),We(D,ie),ge(q.__webglFramebuffer,L,ie,n.COLOR_ATTACHMENT0+V,D,0),w(ie)&&_(D)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(V=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,re.__webglTexture),We(V,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)ge(q.__webglFramebuffer[Y],L,S,n.COLOR_ATTACHMENT0,V,Y);else ge(q.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,V,0);w(S)?_(V):S.mipmaps.length>0&&n.texParameteri(V,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&it(L)}function k(L){let S=L.textures;for(let q=0,re=S.length;q<re;q++){let ee=S[q];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let Se=E(L),H=i.get(ee).__webglTexture;t.bindTexture(Se,H),_(Se),t.unbindTexture()}}}let Et=[];function $e(L){if(L.samples>0){if(me(L)===!1){let S=L.textures,q=L.width,re=L.height,ee=n.COLOR_BUFFER_BIT,Se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(L),V=S.length>1;if(V)for(let ie=0;ie<S.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let ie=0;ie<S.length;ie++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);let ce=i.get(S[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,q,re,0,0,q,re,ee,n.NEAREST),c===!0&&(Et.length=0,Et.push(n.COLOR_ATTACHMENT0+ie),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Et.push(Se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<S.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);let ce=i.get(S[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let S=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Mt(L){return Math.min(r.maxSamples,L.samples)}function me(L){let S=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function vt(L){let S=s.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function De(L,S){let q=L.colorSpace,re=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ts&&q!==Hi&&(ft.getTransfer(q)===bt?(re!==si||ee!==bn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",q)),S}function Ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=$,this.getTextureUnits=oe,this.setTextureUnits=ye,this.setTexture2D=_e,this.setTexture2DArray=Pe,this.setTexture3D=Oe,this.setTextureCube=xe,this.rebindTextures=Qe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=me,this.dispose=C}function tT(n,e){function t(i,r=Hi){let a,s=ft.getTransfer(r);if(i===bn)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===md)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hd)return n.BYTE;if(i===pd)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===ai)return n.HALF_FLOAT;if(i===xd)return n.ALPHA;if(i===vd)return n.RGB;if(i===si)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===yd)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===gr)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===ao||i===so||i===oo||i===lo)if(s===bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ao)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ao)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wc||i===Tc||i===Ac||i===Ec)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===wc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cc||i===Rc||i===Pc||i===Lc||i===Ic||i===co||i===Dc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Cc||i===Rc)return s===bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Pc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return a.COMPRESSED_R11_EAC;if(i===Ic)return a.COMPRESSED_SIGNED_R11_EAC;if(i===co)return a.COMPRESSED_RG11_EAC;if(i===Dc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nc||i===Uc||i===Fc||i===Bc||i===kc||i===Oc||i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===qc||i===Xc||i===Yc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Nc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return s===bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===jc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Zc)return s===bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===Kc||i===uo||i===Qc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===$c)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function aT(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Cd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,w,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),d(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),y(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(rT.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(f0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sT(n,e,t,i){let r={},a={};function s(v,w){let _=w.program;i.uniformBlockBinding(v,_,r[v.id])}function o(v,w){let _=r[v.id];_===void 0&&(p(v),_=c(v),r[v.id]=_,v.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(v,E);let b=e.render.frame;a[v.id]!==b&&(l(v),a[v.id]=b)}function c(v){let w=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(v){let w=r[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=_.length;b<x;b++){let M=_[b];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)u(M[I],b,I,E);else u(M,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,w,_,E){if(f(v,w,_,E)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let R=x[I],U=y(R,!0);d(R,v.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,v.__data)}}function d(v,w,_){typeof v=="number"||typeof v=="boolean"?w[_]=v:v.isMatrix3?(w[_]=v.elements[0],w[_+1]=v.elements[1],w[_+2]=v.elements[2],w[_+3]=0,w[_+4]=v.elements[3],w[_+5]=v.elements[4],w[_+6]=v.elements[5],w[_+7]=0,w[_+8]=v.elements[6],w[_+9]=v.elements[7],w[_+10]=v.elements[8],w[_+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-_),_):v.toArray(w,_)}function f(v,w,_,E){let b=v.value,x=w+"_"+_;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let M=E[x],I=!1;for(let R=0;R<b.length;R++)h(b[R],M,R)===!0&&(I=!0);return I}return h(b,E,x)}function h(v,w,_){if(w[_]===void 0)return typeof v=="number"||typeof v=="boolean"?w[_]=v:ArrayBuffer.isView(v)?w[_]=v.slice():w[_]=v.clone(),!0;{let E=w[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let w=v.uniforms,_=0,E=16;for(let x=0,M=w.length;x<M;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=I.length;R<U;R++){let z=I[R],A=Array.isArray(z.value)?z.value:[z.value],P=Array.isArray(w[x])||Array.isArray(z.value),C=_;for(let F=0,G=A.length;F<G;F++){let W=A[F],$=y(W,P),oe=_%E,ye=oe%$.boundary,Te=oe+ye;_+=ye,Te!==0&&E-Te<$.storage&&(_+=E-Te),F===0&&(C=_),_+=$.storage}let N=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new N((_-C)/Float32Array.BYTES_PER_ELEMENT),z.__offset=C}}let b=_%E;return b>0&&(_+=E-b),v.__size=_,v.__cache={},this}function y(v,w){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function g(){for(let v in r)n.deleteBuffer(r[v]);r={},a={}}return{bind:s,update:o,dispose:g}}function lT(){return Mi===null&&(Mi=new Wl(oT,16,16,gr,ai),Mi.name="DFG_LUT",Mi.minFilter=yn,Mi.magFilter=yn,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var MS,bS,wS,TS,AS,ES,CS,RS,PS,LS,IS,DS,NS,US,FS,BS,kS,OS,zS,VS,GS,HS,WS,qS,XS,YS,ZS,JS,jS,$S,KS,QS,e1,t1,n1,i1,r1,a1,s1,o1,l1,c1,u1,f1,d1,h1,p1,m1,g1,x1,v1,y1,_1,S1,M1,b1,w1,T1,A1,E1,C1,R1,P1,L1,I1,D1,N1,U1,F1,B1,k1,O1,z1,V1,G1,H1,W1,q1,X1,Y1,Z1,J1,j1,$1,K1,Q1,eM,tM,nM,iM,rM,aM,sM,oM,lM,cM,uM,fM,dM,hM,pM,mM,gM,xM,vM,yM,_M,SM,MM,bM,wM,TM,AM,EM,CM,RM,PM,LM,IM,DM,NM,UM,FM,BM,kM,OM,zM,VM,GM,HM,WM,qM,XM,YM,ZM,JM,jM,$M,KM,QM,eb,at,mo,ru,tb,Fg,nb,Ud,Ee,bi,nu,rb,n0,Bg,ub,fb,i0,r0,db,hb,pb,su,Tb,a0,s0,o0,l0,c0,u0,kg,Og,zg,Vg,Gg,Fd,Bd,kd,Dd,Ha,pw,mw,qg,yw,iu,Tw,Ew,Rw,Lw,Dw,Fw,zd,Vd,Ww,Zw,Jw,jw,$w,e0,ho,Nd,nT,iT,Gd,Hd,rT,f0,oT,Mi,Wa,go=pe(()=>{Id();Id();MS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bS=`#ifdef USE_ALPHAHASH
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
#endif`,wS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ES=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CS=`#ifdef USE_AOMAP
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
#endif`,RS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PS=`#ifdef USE_BATCHING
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
#endif`,LS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,IS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,US=`#ifdef USE_IRIDESCENCE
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
#endif`,FS=`#ifdef USE_BUMPMAP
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
#endif`,BS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qS=`#define PI 3.141592653589793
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
} // validated`,XS=`vec3 transformedNormal = objectNormal;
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
#endif`,YS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$S="gl_FragColor = linearToOutputTexel( gl_FragColor );",KS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QS=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h1=`#ifdef USE_ANISOTROPY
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,y1=`uniform sampler2D dfgLUT;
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
}`,_1=`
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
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
#endif`,F1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform float backgroundBlurriness;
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,CM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,BM=`#define LAMBERT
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
}`,kM=`#define LAMBERT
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
}`,OM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,VM=`#define NORMAL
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
}`,GM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,WM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,YM=`#define TOON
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
}`,ZM=`#define TOON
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
}`,JM=`uniform float size;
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
}`,jM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:MS,alphahash_pars_fragment:bS,alphamap_fragment:wS,alphamap_pars_fragment:TS,alphatest_fragment:AS,alphatest_pars_fragment:ES,aomap_fragment:CS,aomap_pars_fragment:RS,batching_pars_vertex:PS,batching_vertex:LS,begin_vertex:IS,beginnormal_vertex:DS,bsdfs:NS,iridescence_fragment:US,bumpmap_pars_fragment:FS,clipping_planes_fragment:BS,clipping_planes_pars_fragment:kS,clipping_planes_pars_vertex:OS,clipping_planes_vertex:zS,color_fragment:VS,color_pars_fragment:GS,color_pars_vertex:HS,color_vertex:WS,common:qS,defaultnormal_vertex:XS,displacementmap_pars_vertex:YS,displacementmap_vertex:ZS,emissivemap_fragment:JS,emissivemap_pars_fragment:jS,colorspace_fragment:$S,colorspace_pars_fragment:KS,envmap_fragment:QS,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:h1,envmap_vertex:i1,fog_vertex:r1,fog_pars_vertex:a1,fog_fragment:s1,fog_pars_fragment:o1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:_1,lights_fragment_maps:S1,lights_fragment_end:M1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:A1,logdepthbuf_vertex:E1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:P1,map_particle_pars_fragment:L1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:D1,morphinstance_vertex:N1,morphcolor_vertex:U1,morphnormal_vertex:F1,morphtarget_pars_vertex:B1,morphtarget_vertex:k1,normal_fragment_begin:O1,normal_fragment_maps:z1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:q1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:J1,packing:j1,premultiplied_alpha_fragment:$1,project_vertex:K1,dithering_fragment:Q1,dithering_pars_fragment:eM,roughnessmap_fragment:tM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:rM,shadowmap_vertex:aM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:lM,skinning_vertex:cM,skinnormal_vertex:uM,specularmap_fragment:fM,specularmap_pars_fragment:dM,tonemapping_fragment:hM,tonemapping_pars_fragment:pM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:xM,uv_pars_vertex:vM,uv_vertex:yM,worldpos_vertex:_M,background_vert:SM,background_frag:MM,backgroundCube_vert:bM,backgroundCube_frag:wM,cube_vert:TM,cube_frag:AM,depth_vert:EM,depth_frag:CM,distance_vert:RM,distance_frag:PM,equirect_vert:LM,equirect_frag:IM,linedashed_vert:DM,linedashed_frag:NM,meshbasic_vert:UM,meshbasic_frag:FM,meshlambert_vert:BM,meshlambert_frag:kM,meshmatcap_vert:OM,meshmatcap_frag:zM,meshnormal_vert:VM,meshnormal_frag:GM,meshphong_vert:HM,meshphong_frag:WM,meshphysical_vert:qM,meshphysical_frag:XM,meshtoon_vert:YM,meshtoon_frag:ZM,points_vert:JM,points_frag:jM,shadow_vert:$M,shadow_frag:KM,sprite_vert:QM,sprite_frag:eb},mo=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Is(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xi(5,5,5),a=new Xn({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Gr});a.uniforms.tEquirect.value=t;let s=new un(r,a),o=t.minFilter;return t.minFilter===Wr&&(t.minFilter=yn),new ka(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},ru=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ka(1,10,null),this._boxMesh=new un(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gi||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ng(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ng(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};tb=256,Fg=256,nb=512,Ud=class{constructor(e){this._cubeMapGenerator=new ru(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(fo(6/a),16),tb),o=Math.min(2*s,Fg),c=2/o,l=2/s,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=au(s,!1,!1),i.texture.minFilter=yn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ib());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=s>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Gi||e.mapping===mr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(fo(r),Fg),nb);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ee={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:fn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:fn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:fn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new nt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:fn([Ee.points,Ee.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:fn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:fn([Ee.common,Ee.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:fn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:fn([Ee.sprite,Ee.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:fn([Ee.common,Ee.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:fn([Ee.lights,Ee.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};nu={r:0,b:0,g:0},rb=new It,n0=new je;n0.set(-1,0,0,0,1,0,0,0,1);Bg=256,ub=3,fb=20,i0=256,r0=16,db=3,hb=new B,pb=new nt,su=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ru(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=hb}=a,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(pb));let m=new ka(i,r,u);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bg,fo(e))}_fromTexture(e,t){e.mapping===Gi||e.mapping===mr?this._setSize(e.image.length===0?Bg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),i=Math.log2(e)-ub;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=mb(),this._integrationMaterial=gb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/r0);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-db)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(i0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xb());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};Tb={[rd]:"LINEAR_TONE_MAPPING",[ad]:"REINHARD_TONE_MAPPING",[sd]:"CINEON_TONE_MAPPING",[od]:"ACES_FILMIC_TONE_MAPPING",[cd]:"AGX_TONE_MAPPING",[ud]:"NEUTRAL_TONE_MAPPING",[ld]:"CUSTOM_TONE_MAPPING"};a0=new cn,s0=new Vi(1,1),o0=new Ds(1),l0=new Es,c0=new Hl,u0=new Is,kg=[],Og=[],zg=new Float32Array(16),Vg=new Float32Array(9),Gg=new Float32Array(4);Fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xb(t.type)}},Bd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dw(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;Ha=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);hw(o,c,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};pw=37297,mw=0;qg=new je;yw={[rd]:"Linear",[ad]:"Reinhard",[sd]:"Cineon",[od]:"ACESFilmic",[cd]:"AgX",[ud]:"Neutral",[ld]:"Custom"};iu=new B;Tw=/^[ \t]*#include +<([\w\d./]+)>/gm;Ew=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Rw={[Vr]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};Lw={[mr]:"ENVMAP_MODE_REFRACTION"};Dw={[id]:"ENVMAP_BLENDING_MULTIPLY",[lg]:"ENVMAP_BLENDING_MIX",[cg]:"ENVMAP_BLENDING_ADD"};Fw=0,zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vd(e),t.set(e,i)),i}},Vd=class{constructor(e){this.id=Fw++,this.code=e,this.usedTimes=0}};Ww=0;Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jw=`uniform sampler2D shadow_pass;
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
}`,jw=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],$w=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],e0=new It,ho=new B,Nd=new B;nT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iT=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:nT,fragmentShader:iT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends ii{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null,y=typeof XRWebGLBinding<"u",m=new Gd,g={},v=t.getContextAttributes(),w=null,_=null,E=[],b=[],x=new ue,M=null,I=null,R=new ln;R.viewport=new Rt;let U=new ln;U.viewport=new Rt;let z=[R,U],A=new gc,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _e=E[j];return _e===void 0&&(_e=new Pa,E[j]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(j){let _e=E[j];return _e===void 0&&(_e=new Pa,E[j]=_e),_e.getGripSpace()},this.getHand=function(j){let _e=E[j];return _e===void 0&&(_e=new Pa,E[j]=_e),_e.getHandSpace()};function N(j){let _e=b.indexOf(j.inputSource);if(_e===-1)return;let Pe=E[_e];Pe!==void 0&&(Pe.update(j.inputSource,j.frame,l||s),Pe.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",G);for(let j=0;j<E.length;j++){let _e=b[j];_e!==null&&(b[j]=null,E[j].disconnect(_e))}P=null,C=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(w),h=null,f=null,d=null,r=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",F),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Oe=null,xe=null;v.depth&&(xe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=v.stencil?Si:gi,Oe=v.stencil?qr:ri);let Ve={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Nn(f.textureWidth,f.textureHeight,{format:si,type:bn,depthTexture:new Vi(f.textureWidth,f.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Nn(h.framebufferWidth,h.framebufferHeight,{format:si,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(j){for(let _e=0;_e<j.removed.length;_e++){let Pe=j.removed[_e],Oe=b.indexOf(Pe);Oe>=0&&(b[Oe]=null,E[Oe].disconnect(Pe))}for(let _e=0;_e<j.added.length;_e++){let Pe=j.added[_e],Oe=b.indexOf(Pe);if(Oe===-1){for(let Ve=0;Ve<E.length;Ve++)if(Ve>=b.length){b.push(Pe),Oe=Ve;break}else if(b[Ve]===null){b[Ve]=Pe,Oe=Ve;break}if(Oe===-1)break}let xe=E[Oe];xe&&xe.connect(Pe)}}function W(j,_e){_e===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_e.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let _e=j.near,Pe=j.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),A.near=U.near=R.near=_e,A.far=U.far=R.far=Pe,(P!==A.near||C!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,C=A.far),A.layers.mask=j.layers.mask|6,R.layers.mask=A.layers.mask&-5,U.layers.mask=A.layers.mask&-3;let Oe=j.parent,xe=A.cameras;W(A,Oe);for(let Ve=0;Ve<xe.length;Ve++)W(xe[Ve],Oe);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),$(j,A,Oe)};function $(j,_e,Pe){Pe===null?j.matrix.copy(_e.matrixWorld):(j.matrix.copy(Pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(_e.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_e.projectionMatrix),j.projectionMatrixInverse.copy(_e.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ca*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(j){return g[j]};let oe=null;function ye(j,_e){if(u=_e.getViewerPose(l||s),p=_e,u!==null){let Pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Oe=!1;Pe.length!==A.cameras.length&&(A.cameras.length=0,Oe=!0);for(let Ge=0;Ge<Pe.length;Ge++){let We=Pe[Ge],ot=null;if(h!==null)ot=h.getViewport(We);else{let de=d.getViewSubImage(f,We);ot=de.viewport,Ge===0&&(e.setRenderTargetTextures(_,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(_))}let Q=z[Ge];Q===void 0&&(Q=new ln,Q.layers.enable(Ge),Q.viewport=new Rt,z[Ge]=Q),Q.matrix.fromArray(We.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(We.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ot.x,ot.y,ot.width,ot.height),Ge===0&&(A.matrix.copy(Q.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Oe===!0&&A.cameras.push(Q)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ge=d.getDepthInformation(Pe[0]);Ge&&Ge.isValid&&Ge.texture&&m.init(Ge,r.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ge=0;Ge<Pe.length;Ge++){let We=Pe[Ge].camera;if(We){let ot=g[We];ot||(ot=new Ns,g[We]=ot);let Q=d.getCameraImage(We);ot.sourceTexture=Q}}}}for(let Pe=0;Pe<E.length;Pe++){let Oe=b[Pe],xe=E[Pe];Oe!==null&&xe!==void 0&&xe.update(Oe,_e,l||s)}oe&&oe(j,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),p=null}let Te=new t0;Te.setAnimationLoop(ye),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}},rT=new It,f0=new je;f0.set(-1,0,0,0,1,0,0,0,1);oT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;Wa=class{constructor(e={}){let{canvas:t=_g(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=bn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let y=h,m=new Set([bc,Mc,Sc]),g=new Set([bn,ri,Ga,qr,yc,_c]),v=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,z=null,A=null,P=null,C=null;this._outputColorSpace=vn;let N=0,F=0,G=null,W=-1,$=null,oe=new Rt,ye=new Rt,Te=null,j=new nt(0),_e=0,Pe=t.width,Oe=t.height,xe=1,Ve=null,xt=null,Ge=new Rt(0,0,Pe,Oe),We=new Rt(0,0,Pe,Oe),ot=!1,Q=new or,de=new ql,he=!1,Ce=!1,ge=new It,qe=new B,ke=new Rt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ct(){return G===null?xe:1}let k=i;function Et(T,O){return t.getContext(T,O)}let $e,Mt,me,vt,De,Ye,L,S,q,re,ee,Se,H,V,Y,ie,ce,D,X,ne,se,fe,ve;try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ae,!1),k===null){let O="webgl2";if(k=Et(O,T),k===null)throw Et(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(T){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ze("WebGLRenderer: "+T.message),T}function ze(){$e=new yb(k),$e.init(),se=new tT(k,$e),Mt=new lb(k,$e,e,se),me=new Qw(k,$e),Mt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),A=k.createFramebuffer(),P=k.createFramebuffer(),C=k.createFramebuffer(),vt=new Mb(k),De=new Ow,Ye=new eT(k,$e,me,De,Mt,se,vt),L=new vb(R),S=new SS(k),fe=new sb(k,S),q=new _b(k,S,vt,fe),re=new wb(k,q,S,fe,vt),D=new bb(k,Mt,Ye),Y=new cb(De),ee=new kw(R,L,$e,Mt,fe,Y),Se=new aT(R,De),H=new Vw,V=new Yw($e),ce=new ab(R,L,me,re,p,c),ie=new Kw(R,re,Mt),ve=new sT(k,vt,Mt,me),X=new ob(k,$e,vt),ne=new Sb(k,$e,vt),vt.programs=ee.programs,R.capabilities=Mt,R.extensions=$e,R.properties=De,R.renderLists=H,R.shadowMap=ie,R.state=me,R.info=vt}y!==bn&&(I=new Ab(y,t.width,t.height,o,r,a));let te=new Hd(R,k);this.xr=te,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(T){T===void 0||T===xe||(xe=T,this.setSize(Pe,Oe,!1))},this.getSize=function(T){return T.set(Pe,Oe)},this.setSize=function(T,O,K=!0){if(te.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=T,Oe=O,t.width=Math.floor(T*xe),t.height=Math.floor(O*xe),K===!0&&(t.style.width=T+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Pe*xe,Oe*xe).floor()},this.setDrawingBufferSize=function(T,O,K){Pe=T,Oe=O,xe=K,t.width=Math.floor(T*K),t.height=Math.floor(O*K),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===bn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(Ge)},this.setViewport=function(T,O,K,Z){T.isVector4?Ge.set(T.x,T.y,T.z,T.w):Ge.set(T,O,K,Z),me.viewport(oe.copy(Ge).multiplyScalar(ct()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,O,K,Z){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,O,K,Z),me.scissor(ye.copy(We).multiplyScalar(ct()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){me.setScissorTest(ot=T)},this.setOpaqueSort=function(T){Ve=T},this.setTransparentSort=function(T){xt=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,K=!0){let Z=0;if(T){let J=!1;if(G!==null){let be=G.texture.format;J=m.has(be)}if(J){let be=G.texture.type,Ue=g.has(be),we=ce.getClearColor(),Re=ce.getClearAlpha(),He=we.r,Je=we.g,ut=we.b;Ue?(v[0]=He,v[1]=Je,v[2]=ut,v[3]=Re,k.clearBufferuiv(k.COLOR,0,v)):(w[0]=He,w[1]=Je,w[2]=ut,w[3]=Re,k.clearBufferiv(k.COLOR,0,w))}else Z|=k.COLOR_BUFFER_BIT}O&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),I!==null&&I.dispose(),ce.dispose(),H.dispose(),V.dispose(),Ye.dispose(),De.dispose(),L.dispose(),re.dispose(),q.dispose(),fe.dispose(),ve.dispose(),ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",ui),te.removeEventListener("sessionend",Wo),br.stop()};function Le(T){T.preventDefault(),wd("WebGLRenderer: Context Lost."),U=!0}function Me(){wd("WebGLRenderer: Context Restored."),U=!1;let T=vt.autoReset,O=ie.enabled,K=ie.autoUpdate,Z=ie.needsUpdate,J=ie.type;ze(),vt.autoReset=T,ie.enabled=O,ie.autoUpdate=K,ie.needsUpdate=Z,ie.type=J}function ae(T){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ne(T){let O=T.target;O.removeEventListener("dispose",Ne),rt(O)}function rt(T){Ft(T),De.remove(T)}function Ft(T){let O=De.get(T).programs;O!==void 0&&(O.forEach(function(K){ee.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,K,Z,J,be){O===null&&(O=it);let Ue=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=Ly(T,O,K,Z,J);me.setMaterial(Z,Ue);let Re=K.index,He=1;if(Z.wireframe===!0){if(Re=q.getWireframeAttribute(K),Re===void 0)return;He=2}let Je=K.drawRange,ut=K.attributes.position,Be=Je.start*He,lt=(Je.start+Je.count)*He;be!==null&&(Be=Math.max(Be,be.start*He),lt=Math.min(lt,(be.start+be.count)*He)),Re!==null?(Be=Math.max(Be,0),lt=Math.min(lt,Re.count)):ut!=null&&(Be=Math.max(Be,0),lt=Math.min(lt,ut.count));let Vt=lt-Be;if(Vt<0||Vt===1/0)return;fe.setup(J,Z,we,K,Re);let Lt,Ct=X;if(Re!==null&&(Lt=S.get(Re),Ct=ne,Ct.setIndex(Lt)),J.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*ct()),Ct.setMode(k.LINES)):Ct.setMode(k.TRIANGLES);else if(J.isLine){let nn=Z.linewidth;nn===void 0&&(nn=1),me.setLineWidth(nn*ct()),J.isLineSegments?Ct.setMode(k.LINES):J.isLineLoop?Ct.setMode(k.LINE_LOOP):Ct.setMode(k.LINE_STRIP)}else J.isPoints?Ct.setMode(k.POINTS):J.isSprite&&Ct.setMode(k.TRIANGLES);if(J.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let nn=J._multiDrawStarts,Fe=J._multiDrawCounts,xn=J._multiDrawCount,yt=Re?S.get(Re).bytesPerElement:1,wr=De.get(Z).currentProgram.getUniforms();for(let rn=0;rn<xn;rn++)wr.setValue(k,"_gl_DrawID",rn),Ct.render(nn[rn]/yt,Fe[rn])}else if(J.isInstancedMesh)Ct.renderInstances(Be,Vt,J.count);else if(K.isInstancedBufferGeometry){let nn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Fe=Math.min(K.instanceCount,nn);Ct.renderInstances(Be,Vt,Fe)}else Ct.render(Be,Vt)};function Vn(T,O,K,Z){z!==null&&T.isNodeMaterial&&z.setObject(Z,T),he===!0&&Y.setState(T,K,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=Sn,T.needsUpdate=!0,us(T,O,Z),T.side=pr,T.needsUpdate=!0,us(T,O,Z),T.side=yi):us(T,O,Z)}this.compile=function(T,O,K=null){K===null&&(K=T),z!==null&&z.renderStart(T,O,K),b=V.get(K),b.init(O),M.push(b),K.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),T!==K&&T.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Ce=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Ce),he===!0&&Y.setGlobalState(this.clippingPlanes,O),z!==null&&ie.render(b.state.shadowsArray,K,O);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let be=J.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let we=be[Ue];Vn(we,K,O,J),Z.add(we)}else Vn(be,K,O,J),Z.add(be)}),b=M.pop(),z!==null&&z.renderEnd(),Z},this.compileAsync=function(T,O,K=null){let Z=this.compile(T,O,K);return new Promise(J=>{function be(){if(Z.forEach(function(Ue){let Re=De.get(Ue).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Ue)}),Z.size===0){J(T);return}setTimeout(be,10)}$e.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let er=null;function Li(T){er&&er(T)}function ui(){br.stop()}function Wo(){br.start()}let br=new t0;br.setAnimationLoop(Li),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(T){er=T,te.setAnimationLoop(T),T===null?br.stop():br.start()},te.addEventListener("sessionstart",ui),te.addEventListener("sessionend",Wo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,O);let K=te.enabled===!0&&te.isPresenting===!0,Z=I!==null&&(G===null||K)&&I.begin(R,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(O),O=te.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,G),b=V.get(T,M.length),b.init(O),b.state.textureUnits=Ye.getTextureUnits(),M.push(b),ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):Q.setFromProjectionMatrix(ge,Wn,O.reversedDepth),Ce=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Ce),E=H.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&sf(Ue,O,-1/0,R.sortObjects)}sf(T,O,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Ve,xt),Qe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Qe&&ce.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let J=b.state.shadowsArray;if(ie.render(J,T,O),he===!0&&Y.endShadows(),(Z&&I.hasRenderPass())===!1){let Ue=E.opaque,we=E.transmissive;if(b.setupLights(),O.isArrayCamera){let Re=O.cameras;if(we.length>0)for(let He=0,Je=Re.length;He<Je;He++){let ut=Re[He];zp(Ue,we,T,ut)}Qe&&ce.render(T);for(let He=0,Je=Re.length;He<Je;He++){let ut=Re[He];Op(E,T,ut,ut.viewport)}}else we.length>0&&zp(Ue,we,T,O),Qe&&ce.render(T),Op(E,T,O)}G!==null&&F===0&&(Ye.updateMultisampleRenderTarget(G),Ye.updateRenderTargetMipmap(G)),Z&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),fe.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(b=M[M.length-1],Ye.setTextureUnits(b.state.textureUnits),he===!0&&Y.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,z!==null&&z.renderEnd()};function sf(T,O,K,Z){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Ue=O.isArrayCamera?de:Q;if(!T.frustumCulled||T.intersectsFrustum(Ue)){Z&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let we=re.update(T),Re=T.material;Re.visible&&E.push(T,we,Re,K,ke.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ue=O.isArrayCamera?de:Q;if(!T.frustumCulled||T.intersectsFrustum(Ue)){let we=re.update(T),Re=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ke.copy(we.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Re)){let He=we.groups;for(let Je=0,ut=He.length;Je<ut;Je++){let Be=He[Je],lt=Re[Be.materialIndex];lt&&lt.visible&&E.push(T,we,lt,K,ke.z,Be,O)}}else Re.visible&&E.push(T,we,Re,K,ke.z,null,O)}}}let be=T.children;for(let Ue=0,we=be.length;Ue<we;Ue++)sf(be[Ue],O,K,Z)}function Op(T,O,K,Z){let{opaque:J,transmissive:be,transparent:Ue}=T;b.setupLightsView(K),he===!0&&Y.setGlobalState(R.clippingPlanes,K),Z&&me.viewport(oe.copy(Z)),J.length>0&&qo(J,O,K),be.length>0&&qo(be,O,K),Ue.length>0&&qo(Ue,O,K),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function zp(T,O,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Be=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:Be?ai:bn,minFilter:Wr,samples:Math.max(4,Mt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let be=b.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||oe;be.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let we=R.getRenderTarget(),Re=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(j),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&ce.render(K);let Je=R.toneMapping;R.toneMapping=_i;let ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),he===!0&&Y.setGlobalState(R.clippingPlanes,Z),qo(T,K,Z),Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let lt=0,Vt=O.length;lt<Vt;lt++){let Lt=O[lt],{object:Ct,geometry:nn,material:Fe,group:xn}=Lt;if(Fe.side===yi&&Ct.layers.test(Z.layers)){let yt=Fe.side;Fe.side=Sn,Fe.needsUpdate=!0,Vp(Ct,K,Z,nn,Fe,xn),Fe.side=yt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Ye.updateMultisampleRenderTarget(be),Ye.updateRenderTargetMipmap(be))}R.setRenderTarget(we,Re,He),R.setClearColor(j,_e),ut!==void 0&&(Z.viewport=ut),R.toneMapping=Je}function qo(T,O,K){let Z=O.isScene===!0?O.overrideMaterial:null;for(let J=0,be=T.length;J<be;J++){let Ue=T[J],{object:we,geometry:Re,group:He}=Ue,Je=Ue.material;Je.allowOverride===!0&&Z!==null&&(Je=Z),we.layers.test(K.layers)&&Vp(we,O,K,Re,Je,He)}}function Vp(T,O,K,Z,J,be){z!==null&&J.isNodeMaterial&&z.setObject(T,J),T.onBeforeRender(R,O,K,Z,J,be),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(R,O,K,Z,T,be),J.transparent===!0&&J.side===yi&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,R.renderBufferDirect(K,O,Z,J,T,be),J.side=pr,J.needsUpdate=!0,R.renderBufferDirect(K,O,Z,J,T,be),J.side=yi):R.renderBufferDirect(K,O,Z,J,T,be),T.onAfterRender(R,O,K,Z,J,be)}function Gp(T){let O=0;for(let K of T)K.texture!==null&&O++;return O}function us(T,O,K){O.isScene!==!0&&(O=it);let Z=De.get(T),J=b.state.lights,be=b.state.shadowsArray,Ue=J.state.version,we=ee.getParameters(T,J.state,be,O,K,b.state.lightProbeGridArray),Re=ee.getProgramCacheKey(we),He=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=L.get(T.envMap||Z.environment,Je),Z.envMapRotation=Z.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Ne),He=new Map,Z.programs=He,Z.programVariants=new Map);let ut=He.get(Re);if(ut!==void 0){if(Z.currentProgram===ut&&Z.lightsStateVersion===Ue)return Wp(T,we),ut}else we.uniforms=ee.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,K,we),T.onBeforeCompile(we,R),ut=ee.acquireProgram(we,Re),He.set(Re,ut),Z.uniforms=we.uniforms;let Be=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=Y.uniform),Wp(T,we),Z.needsLights=Dy(T),Z.lightsStateVersion=Ue,Z.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Gp(b.state.lightProbeGridArray),Z.currentProgram=ut,Z.uniformsList=null,ut}function Py(T,O,K,Z,J){let be=De.get(T),Ue=be.currentProgram.id+","+Z+","+J,we=be.programVariants.get(Ue);return we===void 0?(we=us(T,O,K),be.programVariants.set(Ue,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=Z,be.toneMapping=J),we}function Hp(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ha.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Wp(T,O){let K=De.get(T);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Ly(T,O,K,Z,J){O.isScene!==!0&&(O=it),Ye.resetTextureUnits();let be=O.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,we=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ft.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=L.get(Z.envMap||Ue,Re),Je=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ut=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!K.morphAttributes.position,lt=!!K.morphAttributes.normal,Vt=!!K.morphAttributes.color,Lt=_i;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Lt=R.toneMapping);let Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,nn=Ct!==void 0?Ct.length:0,Fe=De.get(Z),xn=b.state.lights;if(he===!0&&(Ce===!0||T!==$)){let Nt=T===$&&Z.id===W;Y.setState(Z,T,Nt)}let yt=!1,wr=!1;Z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==xn.state.version||J.isBatchedMesh&&Fe.batching===!1||!J.isBatchedMesh&&Fe.batching===!0||J.isBatchedMesh&&Fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Fe.instancing===!1||!J.isInstancedMesh&&Fe.instancing===!0||J.isSkinnedMesh&&Fe.skinning===!1||!J.isSkinnedMesh&&Fe.skinning===!0||J.isInstancedMesh&&Fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Fe.instancingMorph===!1&&J.morphTexture!==null||Fe.envMap!==He||Z.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Y.numPlanes||Fe.numIntersection!==Y.numIntersection)||Fe.vertexAlphas!==Je||Fe.vertexTangents!==ut||Fe.morphTargets!==Be||Fe.morphNormals!==lt||Fe.morphColors!==Vt||Fe.morphTargetsCount!==nn||Fe.numLightProbeGrids!==Gp(b.state.lightProbeGridArray)?yt=!0:(Fe.outputColorSpace!==we||Fe.toneMapping!==Lt)&&(wr=!0):(yt=!0,Fe.__version=Z.version);let rn=Fe.currentProgram;(yt===!0||wr===!0)&&(rn=wr===!0?Py(Z,O,J,we,Lt):us(Z,O,J),z&&Z.isNodeMaterial&&z.onUpdateProgram(Z,rn,Fe));let Xo=!1,tr=!1,Tr=!1,mt=rn.getUniforms(),$t=Fe.uniforms;if(me.useProgram(rn.program)&&(Xo=!0,tr=!0,Tr=!0),Z.id!==W&&(W=Z.id,tr=!0),Xo||$!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",T.projectionMatrix),mt.setValue(k,"viewMatrix",T.matrixWorldInverse);let Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(k,qe.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&mt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,tr=!0,Tr=!0)}if(Fe.needsLights&&(xn.state.sunShadowMap.length>0&&mt.setValue(k,"sunShadowMap",xn.state.sunShadowMap,Ye),xn.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",xn.state.directionalShadowMap,Ye),xn.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",xn.state.spotShadowMap,Ye),xn.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",xn.state.pointShadowMap,Ye)),J.isSkinnedMesh){mt.setOptional(k,J,"bindMatrix"),mt.setOptional(k,J,"bindMatrixInverse");let Nt=J.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(k,"boneTexture",Nt.boneTexture,Ye))}J.isBatchedMesh&&(mt.setOptional(k,J,"batchingTexture"),mt.setValue(k,"batchingTexture",J._matricesTexture,Ye),mt.setOptional(k,J,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",J._indirectTexture,Ye),mt.setOptional(k,J,"batchingColorTexture"),J._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",J._colorsTexture,Ye));let Kn=K.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&D.update(J,K,rn),(tr||Fe.receiveShadow!==J.receiveShadow)&&(Fe.receiveShadow=J.receiveShadow,mt.setValue(k,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&($t.envMapIntensity.value=O.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=lT()),tr){if(mt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&Iy($t,Tr),be&&Z.fog===!0&&Se.refreshFogUniforms($t,be),Se.refreshMaterialUniforms($t,Z,xe,Oe,b.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Nt=_,Xt=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(Nt.textures[Xt]=fi.texture,Nt.min[Xt]=fi.boundingBox.min,Nt.max[Xt]=fi.boundingBox.max,Nt.resolution[Xt]=fi.resolution,Nt.intensity[Xt]=fi.intensity,Xt++);for(let fi in Nt)Nt[fi].length=Xt;$t.probesSH.value=Nt.textures,$t.probesMin.value=Nt.min,$t.probesMax.value=Nt.max,$t.probesResolution.value=Nt.resolution,$t.probesIntensity.value=Nt.intensity}Ha.upload(k,Hp(Fe),$t,Ye)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ha.upload(k,Hp(Fe),$t,Ye),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&mt.setValue(k,"center",J.center),mt.setValue(k,"modelViewMatrix",J.modelViewMatrix),mt.setValue(k,"normalMatrix",J.normalMatrix),mt.setValue(k,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Nt=Z.uniformsGroups;for(let Xt=0,fi=Nt.length;Xt<fi;Xt++){let Xp=Nt[Xt];ve.update(Xp,rn),ve.bind(Xp,rn)}}return rn}function Iy(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Dy(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,O,K){let Z=De.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=O,De.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let K=De.get(T);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,K=0){G=T,N=O,F=K;let Z=null,J=!1,be=!1;if(T){let we=De.get(T);if(we.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(k.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(T.viewport),ye.copy(T.scissor),Te=T.scissorTest,me.viewport(oe),me.scissor(ye),me.setScissorTest(Te),W=-1;return}else if(we.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(we.__hasExternalTextures)Ye.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(we.__boundDepthTexture!==Je){if(Je!==null&&De.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(be=!0);let He=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[O])?Z=He[O][K]:Z=He[O],J=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?Z=De.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[K]:Z=He,oe.copy(T.viewport),ye.copy(T.scissor),Te=T.scissorTest}else oe.copy(Ge).multiplyScalar(xe).round(),ye.copy(We).multiplyScalar(xe).round(),Te=ot;if(K!==0&&(Z=A),me.bindFramebuffer(k.FRAMEBUFFER,Z)&&me.drawBuffers(T,Z),me.viewport(oe),me.scissor(ye),me.setScissorTest(Te),J){let we=De.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,K)}else if(be){let we=O;for(let Re=0;Re<T.textures.length;Re++){let He=De.get(T.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,He.__webglTexture,K,we)}}else if(T!==null&&K!==0){let we=De.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,we.__webglTexture,K)}W=-1};function qp(T){let O=De.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Mt.textureFormatReadable(T.format),O.__typeReadable=Mt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,K,Z,J,be,Ue,we=0){if(!(T&&T.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re){let He=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Re);try{let Je=T.textures[we],ut=Je.format,Be=Je.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let lt=qp(Je);if(lt.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Z&&K>=0&&K<=T.height-J&&k.readPixels(O,K,Z,J,se.convert(ut),se.convert(Be),be)}finally{me.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,O,K,Z,J,be,Ue,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re)if(O>=0&&O<=T.width-Z&&K>=0&&K<=T.height-J){let He=me.getBoundFramebuffer(k.READ_FRAMEBUFFER);me.bindFramebuffer(k.READ_FRAMEBUFFER,Re);let Je=T.textures[we],ut=Je.format,Be=Je.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+we);let lt=qp(Je);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Vt),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(O,K,Z,J,se.convert(ut),se.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(k.READ_FRAMEBUFFER,He);let Lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Mg(k,Lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Vt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Vt),k.deleteSync(Lt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(T.image.width*Z),be=Math.floor(T.image.height*Z),Ue=O!==null?O.x:0,we=O!==null?O.y:0;Ye.setTexture2D(T,0),me.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,Ue,we,J,be),me.unbindTexture()},this.copyTextureToTexture=function(T,O,K=null,Z=null,J=0,be=0){let Ue,we,Re,He,Je,ut,Be,lt,Vt,Lt=T.isCompressedTexture?T.mipmaps[be]:T.image;if(K!==null)Ue=K.max.x-K.min.x,we=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,Je=K.min.y,ut=K.isBox3?K.min.z:0;else{let mt=Math.pow(2,-J);Ue=Math.floor(T.width*mt),we=Math.floor(T.height*mt),T.isDataArrayTexture?Re=Lt.depth:T.isData3DTexture?Re=Math.floor(Lt.depth*mt):Re=1,He=0,Je=0,ut=0}Z!==null?(Be=Z.x,lt=Z.y,Vt=Z.z):(Be=0,lt=0,Vt=0);let Ct=se.convert(O.format),nn=se.convert(O.type),Fe;O.isData3DTexture?(Ye.setTexture3D(O,0),Fe=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),Fe=k.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),Fe=k.TEXTURE_2D),me.activeTexture(k.TEXTURE0),me.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),me.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),me.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=me.getParameter(k.UNPACK_ROW_LENGTH),yt=me.getParameter(k.UNPACK_IMAGE_HEIGHT),wr=me.getParameter(k.UNPACK_SKIP_PIXELS),rn=me.getParameter(k.UNPACK_SKIP_ROWS),Xo=me.getParameter(k.UNPACK_SKIP_IMAGES);me.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),me.pixelStorei(k.UNPACK_SKIP_PIXELS,He),me.pixelStorei(k.UNPACK_SKIP_ROWS,Je),me.pixelStorei(k.UNPACK_SKIP_IMAGES,ut);let tr=T.isDataArrayTexture||T.isData3DTexture,Tr=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let mt=De.get(T),$t=De.get(O),Kn=De.get(mt.__renderTarget),Nt=De.get($t.__renderTarget);me.bindFramebuffer(k.READ_FRAMEBUFFER,Kn.__webglFramebuffer),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Xt=0;Xt<Re;Xt++)tr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(T).__webglTexture,J,ut+Xt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.get(O).__webglTexture,be,Vt+Xt)),k.blitFramebuffer(He,Je,He+Ue,Je+we,Be,lt,Be+Ue,lt+we,k.DEPTH_BUFFER_BIT,k.NEAREST);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||De.has(T)){let mt=De.get(T),$t=De.get(O);me.bindFramebuffer(k.READ_FRAMEBUFFER,P),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,C);for(let Kn=0;Kn<Re;Kn++)tr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.__webglTexture,J,ut+Kn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,J),Tr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.__webglTexture,be,Vt+Kn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$t.__webglTexture,be),J!==0?k.blitFramebuffer(He,Je,He+Ue,Je+we,Be,lt,Be+Ue,lt+we,k.COLOR_BUFFER_BIT,k.NEAREST):Tr?k.copyTexSubImage3D(Fe,be,Be,lt,Vt+Kn,He,Je,Ue,we):k.copyTexSubImage2D(Fe,be,Be,lt,He,Je,Ue,we);me.bindFramebuffer(k.READ_FRAMEBUFFER,null),me.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Tr?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Fe,be,Be,lt,Vt,Ue,we,Re,Ct,nn,Lt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Fe,be,Be,lt,Vt,Lt.width,Lt.height,Re,Ct,Lt.data):k.texSubImage3D(Fe,be,Be,lt,Vt,Ue,we,Re,Ct,nn,Lt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,be,Be,lt,Ue,we,Ct,nn,Lt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,be,Be,lt,Lt.width,Lt.height,Ct,Lt.data):k.texSubImage2D(k.TEXTURE_2D,be,Be,lt,Ue,we,Ct,nn,Lt);me.pixelStorei(k.UNPACK_ROW_LENGTH,xn),me.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt),me.pixelStorei(k.UNPACK_SKIP_PIXELS,wr),me.pixelStorei(k.UNPACK_SKIP_ROWS,rn),me.pixelStorei(k.UNPACK_SKIP_IMAGES,Xo),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Fe),me.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){N=0,F=0,G=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function uT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function fT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(m0),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function hT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case dr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case dr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case dr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(qd)}function pT(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mT(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(qd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(m0))}function gT(n){this.enabled!==!1&&this._handleKeyDown(n)}function xT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case hr.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case hr.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case hr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case hr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(qd)}function vT(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function yT(n){this.enabled!==!1&&n.preventDefault()}function _T(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ST(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var h0,qd,m0,cu,p0,cT,Jt,Tn,St,Wd,uu,g0=pe(()=>{go();h0={type:"change"},qd={type:"start"},m0={type:"end"},cu=new Br,p0=new In,cT=Math.cos(70*tu.DEG2RAD),Jt=new B,Tn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6,uu=class extends no{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:dr.ROTATE,MIDDLE:dr.DOLLY,RIGHT:dr.PAN},this.touches={ONE:hr.ROTATE,TWO:hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Dn,this._lastTargetPosition=new B,this._quat=new Dn().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Oa,this._sphericalDelta=new Oa,this._scale=1,this._panOffset=new B,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new B,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fT.bind(this),this._onPointerDown=uT.bind(this),this._onPointerUp=dT.bind(this),this._onContextMenu=yT.bind(this),this._onMouseWheel=mT.bind(this),this._onKeyDown=gT.bind(this),this._onTouchStart=xT.bind(this),this._onTouchMove=vT.bind(this),this._onMouseDown=hT.bind(this),this._onMouseMove=pT.bind(this),this._interceptControlDown=_T.bind(this),this._interceptControlUp=ST.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(h0),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Jt.copy(t).sub(this.target),Jt.applyQuaternion(this._quat),this._spherical.setFromVector3(Jt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Tn:i>Math.PI&&(i-=Tn),r<-Math.PI?r+=Tn:r>Math.PI&&(r-=Tn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Jt.setFromSpherical(this._spherical),Jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Jt.length();s=this._clampDistance(o*this._scale);let c=o-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),s=Jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(cu.origin.copy(this.object.position),cu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cu.direction))<cT?this.object.lookAt(this.target):(p0.setFromNormalAndCoplanarPoint(this.object.up,this.target),cu.intersectPlane(p0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(h0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Jt.setFromMatrixColumn(t,0),Jt.multiplyScalar(-e),this._panOffset.add(Jt)}_panUp(e,t){this.screenSpacePanning===!0?Jt.setFromMatrixColumn(t,1):(Jt.setFromMatrixColumn(t,0),Jt.crossVectors(this.object.up,Jt)),Jt.multiplyScalar(e),this._panOffset.add(Jt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Jt.copy(r).sub(this.target);let a=Jt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function v0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,c=new en;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(let u in a){let d=x0(a[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let y=0;y<s[u].length;++y)h.push(s[u][y][f]);let p=x0(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function x0(n){let e,t,i,r=-1,a=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?wn:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let s=new e(a),o=new qn(s,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let y=u.getComponent(f,p);o.setComponent(f+d,p,y)}}else s.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var MT,wR,y0=pe(()=>{go();MT=new Float64Array(1),wR=new Int32Array(MT.buffer)});function Xd(n,e){let t;try{t=new Wa({alpha:!0,antialias:!0})}catch{return n.textContent="3D requires WebGL 2.",()=>{}}let i=Array.from(e).reduce((A,P)=>Math.imul(31,A)+P.codePointAt(0)>>>0,0),r=i%3,a=new Ur,s=new ln(34,1,.1,100);t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Vr,n.append(t.domElement);let o=new uu(s,t.domElement);o.enablePan=!1,o.minDistance=10,o.maxDistance=31,o.maxPolarAngle=1.55,o.minPolarAngle=.12,o.target.set(0,2.2,0),s.position.set(8.4,7.6,15.8),o.update(),o.saveState();let c=new vi({color:10473144,roughness:.63}),l=new vi({color:13172704,roughness:.51}),u=new vi({color:1256487,metalness:.4}),d=new vi({color:534816,metalness:.6,roughness:.15}),f=new zi({color:4915097}),h=new vi({color:10007686,metalness:.45}),p=new zi({color:3903604}),y=new zi({color:16768931}),m=new Map;function g(A,P,C,N,F){m.has(P)||m.set(P,[]);let G=A.index?A.toNonIndexed():A;m.get(P).push(G.translate(C,N,F))}let v=(A,P,C,N,F,G,W)=>g(new xi(P,C,N),A,F,G,W),w=(A,P,C,N,F,G,W,$=32)=>g(new Us(P,C,N,$),A,F,G,W);v(u,10.7,.24,8.1,0,-.18,0),v(f,10.64,.026,8.04,0,-.05,0),v(u,10.5,.1,7.96,0,.01,0);for(let A=0;A<6;A++)v(A%2?c:l,8.6-A*.14,.105,6.8-A*.32,0,.11+A*.105,-.05-A*.08);v(c,7.56,3.27,4.04,0,2.32,-.53);for(let A=0;A<12;A++)v(h,7.58,.018,4.055,0,.82+A*.27,-.53);for(let A of[-1,1]){for(let P=0;P<4;P++){let C=-2.03+P*1.01;v(l,.17,2.51,.76,A*3.77,2.28,C),v(d,.21,2.32,.61,A*3.77,2.28,C);for(let N=0;N<5;N++)v(N%3?h:p,.23,.038,.6,A*3.77,1.5+N*.39,C);v(l,.26,2.92,.14,A*3.78,2.27,C-.48)}for(let P=1;P<=3;P++){let C=A*P*1.045;for(let N of[1.51,-2.57]){v(l,.93,2.44,.1,C,2.27,N),v(d,.78,2.29,.13,C,2.27,N),v(h,.035,2.3,.15,C,2.27,N);for(let F=0;F<4;F++)v(F===3?p:h,.78,.043,.16,C,1.44+F*.49,N)}}v(d,.53,2.16,.18,A*.28,1.8,1.59),v(h,.034,.7,.1,A*.09,1.7,1.71),v(l,.13,2.5,.34,A*.62,1.92,1.64)}if(v(u,1.49,.33,.5,0,3.06,1.65),v(f,1.46,.04,.5,0,2.9,1.66),r===2){for(let A=-6;A<=6;A++){let P=A*.57;v(d,.54,3.05,.07,P,2.24,2.13),v(h,.026,3.08,.08,P+.275,2.24,2.16);for(let C=0;C<3;C++)v(C===2&&A%2?y:p,.49,.77,.035,P,1.28+C*.94,2.18)}for(let A of[-1,1])v(l,.2,3.26,.4,A*3.78,2.31,2.08),v(u,.67,1.27,.15,A*.35,1.32,2.3),v(h,.024,.56,.03,A*.09,1.26,2.405),v(h,.09,1.65,.12,A*1,1.51,2.86);v(u,3.65,.12,1.1,0,2.28,2.77),v(f,3.65,.028,1.1,0,2.2,2.77)}else for(let A=0;A<6;A++){let P=(A-2.5)*1.36,C=2.04;v(l,.6,.17,.62,P,.79,C),w(c,.26,.31,.15,P,.94,C),w(l,.18,.225,2.44,P,2.21,C);for(let N=0;N<15;N++){let F=N*2*Math.PI/15;w(c,.014,.016,2.4,P+.195*Math.cos(F),2.23,C+.195*Math.sin(F),8)}for(let[N,F]of[[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])w(l,F,F,.085,P,N,C);v(c,.64,.17,.64,P,3.7,C)}for(let[A,P,C,N]of[[3.86,7.95,.2,l],[4.02,8.15,.12,h],[4.27,7.95,.43,u],[4.54,8.24,.14,l],[4.66,8.45,.12,c]])v(N,P,C,5.35,0,A,-.15);for(let A=-16;A<=16;A++)v(l,.14,.13,.15,A*.24,4.52,2.55);if(v(f,7.96,.031,.04,0,4.1,2.54),r){let A=5+i%5;o.target.y=3.9+(A-5)*.23,s.position.set(10,9.7,19+(A-5)*.8),o.update(),o.saveState();for(let P=0;P<A;P++){let C=r===1?Math.floor(P/3)*.68:P*.09,N=7.4-C*2,F=4.55-C*.84,G=5+P*.56;v(d,N,.55,F,0,G,-.15),v(r===1?l:u,N+.11,.08,F+.12,0,G+.265,-.15);for(let W of[-1,1]){for(let $=0;$<12;$++){let oe=($-5.5)*N/12;v((i+13*P+$*$+W*$)%7<2?y:($+P)%3?p:d,N/12-.085,.32,.02,oe,G,W*(F/2)-.15),v(r===1?c:u,.047,.55,.09,oe-N/24,G,W*F/2-.15)}for(let $=0;$<8;$++)v((i+7*$+P)%5?p:y,.02,.34,F/8-.064,W*N/2,G,($-3.5)*F/8-.15)}(P===A-1||r===1&&P%3===2)&&v(f,N+.12,.035,F+.13,0,G+.32,-.15)}v(u,2.7,.52,1.8,0,5+A*.56,-.15),w(h,.02,.06,1.08,.96,5.74+A*.56,-.3),w(f,.05,.05,.1,.96,6.28+A*.56,-.3)}else{let A=(P,C,N,F,G,W)=>{let $=new Na;$.moveTo(-P/2,0),$.lineTo(P/2,0),$.lineTo(0,C),$.closePath(),g(new Ws($,{depth:N,bevelEnabled:!1}),W,0,F,G)};A(8.35,1.34,5.43,4.71,-2.86,c),A(7.37,1.12,.05,4.76,2.57,u),A(6.75,.97,.04,4.78,2.62,h),A(6.34,.86,.03,4.79,2.66,u);for(let P of[-1,1]){g(new xi(4.55,.14,5.66).rotateZ(-P*.316),l,P*2.11,5.39,-.15),g(new xi(4.48,.035,.05).rotateZ(-P*.316),f,P*2.11,5.39,2.69);for(let C=0;C<3;C++){let N=P*4.65,F=C*2.45-2.4;w(u,.33,.27,.22,N,.17,F),w(h,.05,.055,.6,N,.55,F);for(let G=0;G<3;G++)w(u,0,.43-G*.09,.82,N,.92+G*.32,F,9)}for(let C=0;C<4;C++){let N=P*(1.9+C*.87);w(u,.073,.085,.42,N,.28,3.62),w(f,.07,.07,.09,N,.5,3.62)}}g(new Ys(.27,.026,10,48),f,0,5.14,2.72);for(let P=-1;P<=1;P++)v(f,.044,P===0?.34:.21,.035,P*.106,5.14,2.73)}for(let A of[-1,1])for(let P of[-2.8,-1,.85,2.6]){let C=A*4.78;v(c,.54,.19,.56,C,.16,P),w(h,.045,.064,.48,C,.45,P,8),g(new qs(.375,1).scale(1,1.6,1),u,C,.98,P)}for(let A of[-1,1]){v(u,15,.09,2,0,-.25,A*5.11),v(u,2,.09,8.2,A*6.45,-.25,0);for(let P=-5;P<=5;P++)v(c,.56,.012,.036,P*1.35,-.198,A*5.11);for(let P=0;P<6;P++)v(l,.65,.01,.13,A*4.82,-.195,4.4+P*.28);for(let P=-1;P<=1;P++){let C=A*5.05,N=P*3.65;w(h,.023,.042,1.6,C,.8,N,8),v(y,.21,.11,.21,C,1.62,N),v(u,.25,.05,.25,C,1.71,N)}v(c,.95,.22,.41,A*2.9,-.07,A*5.54),v(d,.57,.17,.37,A*2.9,.12,A*5.54);for(let P of[-.12,.12])v(y,.03,.062,.09,A*3.38,-.02,A*5.54+P)}for(let[A,P]of m){let C=new un(v0(P),A);C.receiveShadow=!0,C.castShadow=!A.isMeshBasicMaterial,a.add(C),P.forEach(N=>N.dispose())}let _=document.createElement("canvas");_.width=1536,_.height=96;let E=_.getContext("2d");E.fillStyle="#daffdf",E.textAlign="center",E.font="bold 69px Georgia",E.fillText(e.toUpperCase(),768,73,1470);let b=new kr(_);b.colorSpace=vn;let x=new un(new lr(6.8,.4),new zi({map:b,transparent:!0}));x.position.set(0,4.29,2.56),a.add(x);let M=new to(42,70,2399587,1393202);M.position.y=-.33,a.add(M),a.fog=new Rs(200713,.026),a.add(new js(13303774,1389861,1.4));for(let[A,P,C,N,F]of[[-6,10,6,14155754,2.2],[5,3,-3,3276695,2.3]]){let G=new eo(N,F);G.position.set(A,P,C),A<0&&(G.castShadow=!0,G.shadow.mapSize.set(1024,1024),Object.assign(G.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40}),G.shadow.normalBias=.025),a.add(G)}let I=new un(new lr(15,12.4),new vi({color:1257255,roughness:.85}));I.rotation.x=-Math.PI/2,I.position.y=-.31,I.receiveShadow=!0,a.add(I);for(let A of[-4.9,4.9]){let P=new Qs(16768416,4,4);P.position.set(A,1.52,3.5),a.add(P)}let R=()=>t.render(a,s);o.addEventListener("change",R);let U=new ResizeObserver(()=>{n.clientWidth&&(s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),t.setSize(n.clientWidth,n.clientHeight),R())});U.observe(n);let z=A=>{if(A==="reset")return o.reset();let P=s.position.clone().sub(o.target);A==="left"||A==="right"?P.applyAxisAngle(new B(0,1,0),A==="left"?-.27:.27):P.multiplyScalar(A==="in"?.84:1.18),s.position.copy(P.add(o.target)),o.update()};return n.parentElement.querySelectorAll("[data-bank]").forEach(A=>A.onclick=()=>z(A.dataset.bank)),n.onkeydown=A=>{let P={ArrowLeft:"left",ArrowRight:"right","+":"in","-":"out",Home:"reset"}[A.key];P&&(A.preventDefault(),z(P))},()=>{U.disconnect(),o.dispose(),a.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()}),b.dispose(),t.dispose(),t.forceContextLoss()}}var _0=pe(()=>{go();g0();y0()});function Yd(n){return n}var Zd=pe(()=>{});function fu(n){if(n==null)return Yd;var e,t,i=n.scale[0],r=n.scale[1],a=n.translate[0],s=n.translate[1];return function(o,c){c||(e=t=0);var l=2,u=o.length,d=new Array(u);for(d[0]=(e+=o[0])*i+a,d[1]=(t+=o[1])*r+s;l<u;)d[l]=o[l],++l;return d}}var du=pe(()=>{Zd()});var Jd=pe(()=>{du()});function S0(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var M0=pe(()=>{});function jd(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return b0(n,t)})}:b0(n,e)}function b0(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,a=$d(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:a}:i==null?{type:"Feature",id:t,properties:r,geometry:a}:{type:"Feature",id:t,bbox:i,properties:r,geometry:a}}function $d(n,e){var t=fu(n.transform),i=n.arcs;function r(u,d){d.length&&d.pop();for(var f=i[u<0?~u:u],h=0,p=f.length;h<p;++h)d.push(t(f[h],h));u<0&&S0(d,p)}function a(u){return t(u)}function s(u){for(var d=[],f=0,h=u.length;f<h;++f)r(u[f],d);return d.length<2&&d.push(d[0]),d}function o(u){for(var d=s(u);d.length<4;)d.push(d[0]);return d}function c(u){return u.map(o)}function l(u){var d=u.type,f;switch(d){case"GeometryCollection":return{type:d,geometries:u.geometries.map(l)};case"Point":f=a(u.coordinates);break;case"MultiPoint":f=u.coordinates.map(a);break;case"LineString":f=s(u.arcs);break;case"MultiLineString":f=u.arcs.map(s);break;case"Polygon":f=c(u.arcs);break;case"MultiPolygon":f=u.arcs.map(c);break;default:return null}return{type:d,coordinates:f}}return l(e)}var hu=pe(()=>{M0();du()});var Kd=pe(()=>{});var w0=pe(()=>{hu();Kd()});var T0=pe(()=>{hu();Kd()});var A0=pe(()=>{});var E0=pe(()=>{A0()});var Qd=pe(()=>{Zd()});var C0=pe(()=>{Jd();Qd()});var R0=pe(()=>{Jd();hu();w0();T0();E0();C0();du();Qd()});function pu(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function AT(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function P0(n){let e,t,i;n.length!==2?(e=pu,t=(o,c)=>pu(n(o),c),i=(o,c)=>n(o)-c):(e=n===pu||n===AT?n:ET,t=n,i=n);function r(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let d=l+u>>>1;t(o[d],c)<0?l=d+1:u=d}while(l<u)}return l}function a(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let d=l+u>>>1;t(o[d],c)<=0?l=d+1:u=d}while(l<u)}return l}function s(o,c,l=0,u=o.length){let d=r(o,c,l,u-1);return d>l&&i(o[d-1],c)>-i(o[d],c)?d-1:d}return{left:r,center:s,right:a}}function ET(){return 0}function CT(n){return n===null?NaN:+n}function I0(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:a,height:s}=e;if(!((a=Math.floor(a))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:r.length/a))>=0))throw new RangeError("invalid height");if(!a||!s||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(Ya(o,l,r,a,s),Ya(o,r,l,a,s),Ya(o,l,r,a,s),Za(c,r,l,a,s),Za(c,l,r,a,s),Za(c,r,l,a,s)):o?(Ya(o,r,l,a,s),Ya(o,l,r,a,s),Ya(o,r,l,a,s)):c&&(Za(c,r,l,a,s),Za(c,l,r,a,s),Za(c,r,l,a,s)),e}}function Ya(n,e,t,i,r){for(let a=0,s=i*r;a<s;)n(e,t,a,a+=i,1)}function Za(n,e,t,i,r){for(let a=0,s=i*r;a<i;++a)n(e,t,a,a+s,i)}function RT(n){let e=D0(n);return(t,i,r,a,s)=>{r<<=2,a<<=2,s<<=2,e(t,i,r+0,a+0,s),e(t,i,r+1,a+1,s),e(t,i,r+2,a+2,s),e(t,i,r+3,a+3,s)}}function D0(n){let e=Math.floor(n);if(e===n)return PT(n);let t=n-e,i=2*n+1;return(r,a,s,o,c)=>{if(!((o-=c)>=s))return;let l=e*a[s],u=c*e,d=u+c;for(let f=s,h=s+u;f<h;f+=c)l+=a[Math.min(o,f)];for(let f=s,h=o;f<=h;f+=c)l+=a[Math.min(o,f+u)],r[f]=(l+t*(a[Math.max(s,f-d)]+a[Math.min(o,f+d)]))/i,l-=a[Math.max(s,f-u)]}}function PT(n){let e=2*n+1;return(t,i,r,a,s)=>{if(!((a-=s)>=r))return;let o=n*i[r],c=s*n;for(let l=r,u=r+c;l<u;l+=s)o+=i[Math.min(a,l)];for(let l=r,u=a;l<=u;l+=s)o+=i[Math.min(a,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*IT(n){for(let e of n)yield*e}function eh(n){return Array.from(IT(n))}function DT(n){return function(t,i=0,r=t.length){let a=r-(i=+i);for(;a;){let s=n()*a--|0,o=t[a+i];t[a+i]=t[s+i],t[s+i]=o}return t}}var L0,m3,g3,x3,v3,y3,An,LT,_3,S3,M3,b3,w3,N0=pe(()=>{L0=P0(pu),m3=L0.right,g3=L0.left,x3=P0(CT).center,v3=I0(D0),y3=I0(RT);An=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let a=t[r],s=e+a,o=Math.abs(e)<Math.abs(a)?e-(s-a):a-(s-e);o&&(t[i++]=o),e=s}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,a,s=0;if(t>0){for(s=e[--t];t>0&&(i=s,r=e[--t],s=i+r,a=r-(s-i),!a););t>0&&(a<0&&e[t-1]<0||a>0&&e[t-1]>0)&&(r=a*2,i=s+r,r==i-s&&(s=i))}return s}},LT=Array.prototype,_3=LT.slice,S3=Math.sqrt(50),M3=Math.sqrt(10),b3=Math.sqrt(2);w3=DT(Math.random)});function sx(n){return n>1?0:n<-1?gt:Math.acos(n)}function Ai(n){return n>1?dn:n<-1?-dn:Math.asin(n)}function hn(){}function Su(n,e){n&&F0.hasOwnProperty(n.type)&&F0[n.type](n,e)}function ah(n,e,t){var i=-1,r=n.length-t,a;for(e.lineStart();++i<r;)a=n[i],e.point(a[0],a[1],a[2]);e.lineEnd()}function B0(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)ah(n[t],e,1);e.polygonEnd()}function Jr(n,e){n&&U0.hasOwnProperty(n.type)?U0[n.type](n,e):Su(n,e)}function UT(){Xi.point=BT}function FT(){cx(ox,lx)}function BT(n,e){Xi.point=cx,ox=n,lx=e,n*=jt,e*=jt,sh=n,oh=ht(e=e/2+_u),lh=dt(e)}function cx(n,e){n*=jt,e*=jt,e=e/2+_u;var t=n-sh,i=t>=0?1:-1,r=i*t,a=ht(e),s=dt(e),o=lh*s,c=oh*a+o*ht(r),l=o*i*dt(r);Mu.add(jr(l,c)),sh=n,oh=a,lh=s}function bu(n){return[jr(n[1],n[0]),Ai(n[2])]}function $r(n){var e=n[0],t=n[1],i=ht(t);return[i*ht(e),i*dt(e),dt(t)]}function mu(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function $a(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function th(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function gu(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function wu(n){var e=Ei(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}function ch(n,e){xr.push(Yi=[Ot=n,Gt=n]),e<En&&(En=e),e>kn&&(kn=e)}function dx(n,e){var t=$r([n*jt,e*jt]);if(ja){var i=$a(ja,t),r=[i[1],-i[0],0],a=$a(r,i);wu(a),a=bu(a);var s=n-Zr,o=s>0?1:-1,c=a[0]*Yn*o,l,u=Tt(s)>180;u^(o*Zr<c&&c<o*n)?(l=a[1]*Yn,l>kn&&(kn=l)):(c=(c+360)%360-180,u^(o*Zr<c&&c<o*n)?(l=-a[1]*Yn,l<En&&(En=l)):(e<En&&(En=e),e>kn&&(kn=e))),u?n<Zr?Bn(Ot,n)>Bn(Ot,Gt)&&(Gt=n):Bn(n,Gt)>Bn(Ot,Gt)&&(Ot=n):Gt>=Ot?(n<Ot&&(Ot=n),n>Gt&&(Gt=n)):n>Zr?Bn(Ot,n)>Bn(Ot,Gt)&&(Gt=n):Bn(n,Gt)>Bn(Ot,Gt)&&(Ot=n)}else xr.push(Yi=[Ot=n,Gt=n]);e<En&&(En=e),e>kn&&(kn=e),ja=t,Zr=n}function O0(){Wi.point=dx}function z0(){Yi[0]=Ot,Yi[1]=Gt,Wi.point=ch,ja=null}function hx(n,e){if(ja){var t=n-Zr;Mo.add(Tt(t)>180?t+(t>0?360:-360):t)}else ux=n,fx=e;Xi.point(n,e),dx(n,e)}function kT(){Xi.lineStart()}function OT(){hx(ux,fx),Xi.lineEnd(),Tt(Mo)>wt&&(Ot=-(Gt=180)),Yi[0]=Ot,Yi[1]=Gt,ja=null}function Bn(n,e){return(e-=n)<0?e+360:e}function zT(n,e){return n[0]-e[0]}function V0(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function px(n){var e,t,i,r,a,s,o;if(kn=Gt=-(Ot=En=1/0),xr=[],Jr(n,Wi),t=xr.length){for(xr.sort(zT),e=1,i=xr[0],a=[i];e<t;++e)r=xr[e],V0(i,r[0])||V0(i,r[1])?(Bn(i[0],r[1])>Bn(i[0],i[1])&&(i[1]=r[1]),Bn(r[0],i[1])>Bn(i[0],i[1])&&(i[0]=r[0])):a.push(i=r);for(s=-1/0,t=a.length-1,e=0,i=a[t];e<=t;i=r,++e)r=a[e],(o=Bn(i[1],r[0]))>s&&(s=o,Ot=r[0],Gt=i[1])}return xr=Yi=null,Ot===1/0||En===1/0?[[NaN,NaN],[NaN,NaN]]:[[Ot,En],[Gt,kn]]}function uh(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function fh(n,e){return Tt(n)>gt&&(n-=Math.round(n/Cn)*Cn),[n,e]}function VT(n,e,t){return(n%=Cn)?e||t?uh(H0(n),W0(e,t)):H0(n):e||t?W0(e,t):fh}function G0(n){return function(e,t){return e+=n,Tt(e)>gt&&(e-=Math.round(e/Cn)*Cn),[e,t]}}function H0(n){var e=G0(n);return e.invert=G0(-n),e}function W0(n,e){var t=ht(n),i=dt(n),r=ht(e),a=dt(e);function s(o,c){var l=ht(c),u=ht(o)*l,d=dt(o)*l,f=dt(c),h=f*t+u*i;return[jr(d*r-h*a,u*t-f*i),Ai(h*r+d*a)]}return s.invert=function(o,c){var l=ht(c),u=ht(o)*l,d=dt(o)*l,f=dt(c),h=f*r-d*a;return[jr(d*r+f*a,u*t+h*i),Ai(h*t-u*i)]},s}function GT(n,e,t,i,r,a){if(t){var s=ht(e),o=dt(e),c=i*t;r==null?(r=e+i*Cn,a=e-c/2):(r=q0(s,r),a=q0(s,a),(i>0?r<a:r>a)&&(r+=i*Cn));for(var l,u=r;i>0?u>a:u<a;u-=c)l=bu([s,-o*ht(u),-o*dt(u)]),n.point(l[0],l[1])}}function q0(n,e){e=$r(e),e[0]-=n,wu(e);var t=sx(-e[1]);return((-e[2]<0?-t:t)+Cn-wt)%Cn}function mx(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:hn,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function yu(n,e){return Tt(n[0]-e[0])<wt&&Tt(n[1]-e[1])<wt}function xu(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function gx(n,e,t,i,r){var a=[],s=[],o,c;if(n.forEach(function(p){if(!((y=p.length-1)<=0)){var y,m=p[0],g=p[y],v;if(yu(m,g)){if(!m[2]&&!g[2]){for(r.lineStart(),o=0;o<y;++o)r.point((m=p[o])[0],m[1]);r.lineEnd();return}g[0]+=2*wt}a.push(v=new xu(m,p,null,!0)),s.push(v.o=new xu(m,null,v,!1)),a.push(v=new xu(g,p,null,!1)),s.push(v.o=new xu(g,null,v,!0))}}),!!a.length){for(s.sort(e),X0(a),X0(s),o=0,c=s.length;o<c;++o)s[o].e=t=!t;for(var l=a[0],u,d;;){for(var f=l,h=!0;f.v;)if((f=f.n)===l)return;u=f.z,r.lineStart();do{if(f.v=f.o.v=!0,f.e){if(h)for(o=0,c=u.length;o<c;++o)r.point((d=u[o])[0],d[1]);else i(f.x,f.n.x,1,r);f=f.n}else{if(h)for(u=f.p.z,o=u.length-1;o>=0;--o)r.point((d=u[o])[0],d[1]);else i(f.x,f.p.x,-1,r);f=f.p}f=f.o,u=f.z,h=!h}while(!f.v);r.lineEnd()}}}function X0(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function nh(n){return Tt(n[0])<=gt?n[0]:NT(n[0])*((Tt(n[0])+gt)%Cn-gt)}function HT(n,e){var t=nh(e),i=e[1],r=dt(i),a=[dt(t),-ht(t),0],s=0,o=0,c=new An;r===1?i=dn+wt:r===-1&&(i=-dn-wt);for(var l=0,u=n.length;l<u;++l)if(f=(d=n[l]).length)for(var d,f,h=d[f-1],p=nh(h),y=h[1]/2+_u,m=dt(y),g=ht(y),v=0;v<f;++v,p=_,m=b,g=x,h=w){var w=d[v],_=nh(w),E=w[1]/2+_u,b=dt(E),x=ht(E),M=_-p,I=M>=0?1:-1,R=I*M,U=R>gt,z=m*b;if(c.add(jr(z*I*dt(R),g*x+z*ht(R))),s+=U?M+I*Cn:M,U^p>=t^_>=t){var A=$a($r(h),$r(w));wu(A);var P=$a(a,A);wu(P);var C=(U^M>=0?-1:1)*Ai(P[2]);(i>C||i===C&&(A[0]||A[1]))&&(o+=U^M>=0?1:-1)}}return(s<-wt||s<wt&&c<-nx)^o&1}function xx(n,e,t,i){return function(r){var a=e(r),s=mx(),o=e(s),c=!1,l,u,d,f={point:h,lineStart:y,lineEnd:m,polygonStart:function(){f.point=g,f.lineStart=v,f.lineEnd=w,u=[],l=[]},polygonEnd:function(){f.point=h,f.lineStart=y,f.lineEnd=m,u=eh(u);var _=HT(l,i);u.length?(c||(r.polygonStart(),c=!0),gx(u,qT,_,t,r)):_&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),u=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function h(_,E){n(_,E)&&r.point(_,E)}function p(_,E){a.point(_,E)}function y(){f.point=p,a.lineStart()}function m(){f.point=h,a.lineEnd()}function g(_,E){d.push([_,E]),o.point(_,E)}function v(){o.lineStart(),d=[]}function w(){g(d[0][0],d[0][1]),o.lineEnd();var _=o.clean(),E=s.result(),b,x=E.length,M,I,R;if(d.pop(),l.push(d),d=null,!!x){if(_&1){if(I=E[0],(M=I.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),b=0;b<M;++b)r.point((R=I[b])[0],R[1]);r.lineEnd()}return}x>1&&_&2&&E.push(E.pop().concat(E.shift())),u.push(E.filter(WT))}}return f}}function WT(n){return n.length>1}function qT(n,e){return((n=n.x)[0]<0?n[1]-dn-wt:dn-n[1])-((e=e.x)[0]<0?e[1]-dn-wt:dn-e[1])}function XT(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(a,s){var o=a>0?gt:-gt,c=Tt(a-e);Tt(c-gt)<wt?(n.point(e,t=(t+s)/2>0?dn:-dn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(a,t),r=0):i!==o&&c>=gt&&(Tt(e-i)<wt&&(e-=i*wt),Tt(a-o)<wt&&(a-=o*wt),t=YT(e,t,a,s),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=a,t=s),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function YT(n,e,t,i){var r,a,s=dt(n-t);return Tt(s)>wt?Ro((dt(e)*(a=ht(i))*dt(t)-dt(i)*(r=ht(e))*dt(n))/(r*a*s)):(e+i)/2}function ZT(n,e,t,i){var r;if(n==null)r=t*dn,i.point(-gt,r),i.point(0,r),i.point(gt,r),i.point(gt,0),i.point(gt,-r),i.point(0,-r),i.point(-gt,-r),i.point(-gt,0),i.point(-gt,r);else if(Tt(n[0]-e[0])>wt){var a=n[0]<e[0]?gt:-gt;r=t*a/2,i.point(-a,r),i.point(0,r),i.point(a,r)}else i.point(e[0],e[1])}function JT(n){var e=ht(n),t=2*jt,i=e>0,r=Tt(e)>wt;function a(u,d,f,h){GT(h,n,t,f,u,d)}function s(u,d){return ht(u)*ht(d)>e}function o(u){var d,f,h,p,y;return{lineStart:function(){p=h=!1,y=1},point:function(m,g){var v=[m,g],w,_=s(m,g),E=i?_?0:l(m,g):_?l(m+(m<0?gt:-gt),g):0;if(!d&&(p=h=_)&&u.lineStart(),_!==h&&(w=c(d,v),(!w||yu(d,w)||yu(v,w))&&(v[2]=1)),_!==h)y=0,_?(u.lineStart(),w=c(v,d),u.point(w[0],w[1])):(w=c(d,v),u.point(w[0],w[1],2),u.lineEnd()),d=w;else if(r&&d&&i^_){var b;!(E&f)&&(b=c(v,d,!0))&&(y=0,i?(u.lineStart(),u.point(b[0][0],b[0][1]),u.point(b[1][0],b[1][1]),u.lineEnd()):(u.point(b[1][0],b[1][1]),u.lineEnd(),u.lineStart(),u.point(b[0][0],b[0][1],3)))}_&&(!d||!yu(d,v))&&u.point(v[0],v[1]),d=v,h=_,f=E},lineEnd:function(){h&&u.lineEnd(),d=null},clean:function(){return y|(p&&h)<<1}}}function c(u,d,f){var h=$r(u),p=$r(d),y=[1,0,0],m=$a(h,p),g=mu(m,m),v=m[0],w=g-v*v;if(!w)return!f&&u;var _=e*g/w,E=-e*v/w,b=$a(y,m),x=gu(y,_),M=gu(m,E);th(x,M);var I=b,R=mu(x,I),U=mu(I,I),z=R*R-U*(mu(x,x)-1);if(!(z<0)){var A=Ei(z),P=gu(I,(-R-A)/U);if(th(P,x),P=bu(P),!f)return P;var C=u[0],N=d[0],F=u[1],G=d[1],W;N<C&&(W=C,C=N,N=W);var $=N-C,oe=Tt($-gt)<wt,ye=oe||$<wt;if(!oe&&G<F&&(W=F,F=G,G=W),ye?oe?F+G>0^P[1]<(Tt(P[0]-C)<wt?F:G):F<=P[1]&&P[1]<=G:$>gt^(C<=P[0]&&P[0]<=N)){var Te=gu(I,(-R+A)/U);return th(Te,x),[P,bu(Te)]}}}function l(u,d){var f=i?n:gt-n,h=0;return u<-f?h|=1:u>f&&(h|=2),d<-f?h|=4:d>f&&(h|=8),h}return xx(s,o,a,i?[0,-n]:[-gt,n-gt])}function jT(n,e,t,i,r,a){var s=n[0],o=n[1],c=e[0],l=e[1],u=0,d=1,f=c-s,h=l-o,p;if(p=t-s,!(!f&&p>0)){if(p/=f,f<0){if(p<u)return;p<d&&(d=p)}else if(f>0){if(p>d)return;p>u&&(u=p)}if(p=r-s,!(!f&&p<0)){if(p/=f,f<0){if(p>d)return;p>u&&(u=p)}else if(f>0){if(p<u)return;p<d&&(d=p)}if(p=i-o,!(!h&&p>0)){if(p/=h,h<0){if(p<u)return;p<d&&(d=p)}else if(h>0){if(p>d)return;p>u&&(u=p)}if(p=a-o,!(!h&&p<0)){if(p/=h,h<0){if(p>d)return;p>u&&(u=p)}else if(h>0){if(p<u)return;p<d&&(d=p)}return u>0&&(n[0]=s+u*f,n[1]=o+u*h),d<1&&(e[0]=s+d*f,e[1]=o+d*h),!0}}}}}function $T(n,e,t,i){function r(l,u){return n<=l&&l<=t&&e<=u&&u<=i}function a(l,u,d,f){var h=0,p=0;if(l==null||(h=s(l,d))!==(p=s(u,d))||c(l,u)<0^d>0)do f.point(h===0||h===3?n:t,h>1?i:e);while((h=(h+d+4)%4)!==p);else f.point(u[0],u[1])}function s(l,u){return Tt(l[0]-n)<wt?u>0?0:3:Tt(l[0]-t)<wt?u>0?2:1:Tt(l[1]-e)<wt?u>0?1:0:u>0?3:2}function o(l,u){return c(l.x,u.x)}function c(l,u){var d=s(l,1),f=s(u,1);return d!==f?d-f:d===0?u[1]-l[1]:d===1?l[0]-u[0]:d===2?l[1]-u[1]:u[0]-l[0]}return function(l){var u=l,d=mx(),f,h,p,y,m,g,v,w,_,E,b,x={point:M,lineStart:z,lineEnd:A,polygonStart:R,polygonEnd:U};function M(C,N){r(C,N)&&u.point(C,N)}function I(){for(var C=0,N=0,F=h.length;N<F;++N)for(var G=h[N],W=1,$=G.length,oe=G[0],ye,Te,j=oe[0],_e=oe[1];W<$;++W)ye=j,Te=_e,oe=G[W],j=oe[0],_e=oe[1],Te<=i?_e>i&&(j-ye)*(i-Te)>(_e-Te)*(n-ye)&&++C:_e<=i&&(j-ye)*(i-Te)<(_e-Te)*(n-ye)&&--C;return C}function R(){u=d,f=[],h=[],b=!0}function U(){var C=I(),N=b&&C,F=(f=eh(f)).length;(N||F)&&(l.polygonStart(),N&&(l.lineStart(),a(null,null,1,l),l.lineEnd()),F&&gx(f,o,C,a,l),l.polygonEnd()),u=l,f=h=p=null}function z(){x.point=P,h&&h.push(p=[]),E=!0,_=!1,v=w=NaN}function A(){f&&(P(y,m),g&&_&&d.rejoin(),f.push(d.result())),x.point=M,_&&u.lineEnd()}function P(C,N){var F=r(C,N);if(h&&p.push([C,N]),E)y=C,m=N,g=F,E=!1,F&&(u.lineStart(),u.point(C,N));else if(F&&_)u.point(C,N);else{var G=[v=Math.max(vu,Math.min(xo,v)),w=Math.max(vu,Math.min(xo,w))],W=[C=Math.max(vu,Math.min(xo,C)),N=Math.max(vu,Math.min(xo,N))];jT(G,W,n,e,t,i)?(_||(u.lineStart(),u.point(G[0],G[1])),u.point(W[0],W[1]),F||u.lineEnd(),b=!1):F&&(u.lineStart(),u.point(C,N),b=!1)}v=C,w=N,_=F}return x}}function KT(){qi.point=QT}function QT(n,e){qi.point=_x,vx=ph=n,yx=mh=e}function _x(n,e){hh.add(mh*n-ph*e),ph=n,mh=e}function eA(){_x(vx,yx)}function tA(n,e){n<Ka&&(Ka=n),n>Eo&&(Eo=n),e<Tu&&(Tu=e),e>Au&&(Au=e)}function Kr(n,e){gh+=n,xh+=e,++vo}function Z0(){Zn.point=nA}function nA(n,e){Zn.point=iA,Kr(wi=n,Ti=e)}function iA(n,e){var t=n-wi,i=e-Ti,r=Ei(t*t+i*i);Cu+=r*(wi+n)/2,Ru+=r*(Ti+e)/2,Ja+=r,Kr(wi=n,Ti=e)}function J0(){Zn.point=Kr}function rA(){Zn.point=sA}function aA(){bx(Sx,Mx)}function sA(n,e){Zn.point=bx,Kr(Sx=wi=n,Mx=Ti=e)}function bx(n,e){var t=n-wi,i=e-Ti,r=Ei(t*t+i*i);Cu+=r*(wi+n)/2,Ru+=r*(Ti+e)/2,Ja+=r,r=Ti*n-wi*e,vh+=r*(wi+n),yh+=r*(Ti+e),yo+=r*3,Kr(wi=n,Ti=e)}function wx(n){this._context=n}function oA(n,e){Co.point=Ex,Tx=_o=n,Ax=So=e}function Ex(n,e){_o-=n,So-=e,_h.add(Ei(_o*_o+So*So)),_o=n,So=e}function Cx(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function lA(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Cx;if(e!==j0){let t=10**e;j0=e,Pu=function(r){let a=1;this._+=r[0];for(let s=r.length;a<s;++a)this._+=Math.round(arguments[a]*t)/t+r[a]}}return Pu}function bh(n,e){let t=3,i=4.5,r,a;function s(o){return o&&(typeof i=="function"&&a.pointRadius(+i.apply(this,arguments)),Jr(o,r(a))),a.result()}return s.area=function(o){return Jr(o,r(qi)),qi.result()},s.measure=function(o){return Jr(o,r(Co)),Co.result()},s.bounds=function(o){return Jr(o,r(Eu)),Eu.result()},s.centroid=function(o){return Jr(o,r(Zn)),Zn.result()},s.projection=function(o){return arguments.length?(r=o==null?(n=null,dh):(n=o).stream,s):n},s.context=function(o){return arguments.length?(a=o==null?(e=null,new Lu(t)):new wx(e=o),typeof i!="function"&&a.pointRadius(i),s):e},s.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(a.pointRadius(+o),+o),s):i},s.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(a=new Lu(t)),s},s.projection(n).digits(t).context(e)}function wh(n){return function(e){var t=new Sh;for(var i in n)t[i]=n[i];return t.stream=e,t}}function Sh(){}function Th(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Jr(t,n.stream(Eu)),e(Eu.result()),i!=null&&n.clipExtent(i),n}function Rx(n,e,t){return Th(n,function(i){var r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=Math.min(r/(i[1][0]-i[0][0]),a/(i[1][1]-i[0][1])),o=+e[0][0]+(r-s*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(a-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([o,c])},t)}function cA(n,e,t){return Rx(n,[[0,0],e],t)}function uA(n,e,t){return Th(n,function(i){var r=+e,a=r/(i[1][0]-i[0][0]),s=(r-a*(i[1][0]+i[0][0]))/2,o=-a*i[0][1];n.scale(150*a).translate([s,o])},t)}function fA(n,e,t){return Th(n,function(i){var r=+e,a=r/(i[1][1]-i[0][1]),s=-a*i[0][0],o=(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([s,o])},t)}function ex(n,e){return+e?pA(n,e):hA(n)}function hA(n){return wh({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function pA(n,e){function t(i,r,a,s,o,c,l,u,d,f,h,p,y,m){var g=l-i,v=u-r,w=g*g+v*v;if(w>4*e&&y--){var _=s+f,E=o+h,b=c+p,x=Ei(_*_+E*E+b*b),M=Ai(b/=x),I=Tt(Tt(b)-1)<wt||Tt(a-d)<wt?(a+d)/2:jr(E,_),R=n(I,M),U=R[0],z=R[1],A=U-i,P=z-r,C=v*A-g*P;(C*C/w>e||Tt((g*A+v*P)/w-.5)>.3||s*f+o*h+c*p<dA)&&(t(i,r,a,s,o,c,U,z,I,_/=x,E/=x,b,y,m),m.point(U,z),t(U,z,I,_,E,b,l,u,d,f,h,p,y,m))}}return function(i){var r,a,s,o,c,l,u,d,f,h,p,y,m={point:g,lineStart:v,lineEnd:_,polygonStart:function(){i.polygonStart(),m.lineStart=E},polygonEnd:function(){i.polygonEnd(),m.lineStart=v}};function g(M,I){M=n(M,I),i.point(M[0],M[1])}function v(){d=NaN,m.point=w,i.lineStart()}function w(M,I){var R=$r([M,I]),U=n(M,I);t(d,f,u,h,p,y,d=U[0],f=U[1],u=M,h=R[0],p=R[1],y=R[2],Q0,i),i.point(d,f)}function _(){m.point=g,i.lineEnd()}function E(){v(),m.point=b,m.lineEnd=x}function b(M,I){w(r=M,I),a=d,s=f,o=h,c=p,l=y,m.point=w}function x(){t(d,f,u,h,p,y,a,s,r,o,c,l,Q0,i),m.lineEnd=_,_()}return m}}function gA(n){return wh({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function xA(n,e,t,i,r){function a(s,o){return s*=i,o*=r,[e+n*s,t-n*o]}return a.invert=function(s,o){return[(s-e)/n*i,(t-o)/n*r]},a}function tx(n,e,t,i,r,a){if(!a)return xA(n,e,t,i,r);var s=ht(a),o=dt(a),c=s*n,l=o*n,u=s/n,d=o/n,f=(o*t-s*e)/n,h=(o*e+s*t)/n;function p(y,m){return y*=i,m*=r,[c*y-l*m+e,t-l*y-c*m]}return p.invert=function(y,m){return[i*(u*y-d*m+f),r*(h-d*y-u*m)]},p}function vA(n){return yA(function(){return n})()}function yA(n){var e,t=150,i=480,r=250,a=0,s=0,o=0,c=0,l=0,u,d=0,f=1,h=1,p=null,y=Y0,m=null,g,v,w,_=dh,E=.5,b,x,M,I,R;function U(C){return M(C[0]*jt,C[1]*jt)}function z(C){return C=M.invert(C[0],C[1]),C&&[C[0]*Yn,C[1]*Yn]}U.stream=function(C){return I&&R===C?I:I=mA(gA(u)(y(b(_(R=C)))))},U.preclip=function(C){return arguments.length?(y=C,p=void 0,P()):y},U.postclip=function(C){return arguments.length?(_=C,m=g=v=w=null,P()):_},U.clipAngle=function(C){return arguments.length?(y=+C?JT(p=C*jt):(p=null,Y0),P()):p*Yn},U.clipExtent=function(C){return arguments.length?(_=C==null?(m=g=v=w=null,dh):$T(m=+C[0][0],g=+C[0][1],v=+C[1][0],w=+C[1][1]),P()):m==null?null:[[m,g],[v,w]]},U.scale=function(C){return arguments.length?(t=+C,A()):t},U.translate=function(C){return arguments.length?(i=+C[0],r=+C[1],A()):[i,r]},U.center=function(C){return arguments.length?(a=C[0]%360*jt,s=C[1]%360*jt,A()):[a*Yn,s*Yn]},U.rotate=function(C){return arguments.length?(o=C[0]%360*jt,c=C[1]%360*jt,l=C.length>2?C[2]%360*jt:0,A()):[o*Yn,c*Yn,l*Yn]},U.angle=function(C){return arguments.length?(d=C%360*jt,A()):d*Yn},U.reflectX=function(C){return arguments.length?(f=C?-1:1,A()):f<0},U.reflectY=function(C){return arguments.length?(h=C?-1:1,A()):h<0},U.precision=function(C){return arguments.length?(b=ex(x,E=C*C),P()):Ei(E)},U.fitExtent=function(C,N){return Rx(U,C,N)},U.fitSize=function(C,N){return cA(U,C,N)},U.fitWidth=function(C,N){return uA(U,C,N)},U.fitHeight=function(C,N){return fA(U,C,N)};function A(){var C=tx(t,0,0,f,h,d).apply(null,e(a,s)),N=tx(t,i-C[0],r-C[1],f,h,d);return u=VT(o,c,l),x=uh(e,N),M=uh(u,x),b=ex(x,E),P()}function P(){return I=R=null,U}return function(){return e=n.apply(this,arguments),U.invert=e.invert&&z,A()}}function Px(n){return function(e,t){var i=ht(e),r=ht(t),a=n(i*r);return a===1/0?[2,0]:[a*r*dt(e),a*dt(t)]}}function Po(n){return function(e,t){var i=Ei(e*e+t*t),r=n(i),a=dt(r),s=ht(r);return[jr(e*a,i*s),Ai(i&&t*a/i)]}}function MA(n,e){return[n,rx(ax((dn+e)/2))]}function Mh(n,e){return[n,e]}function Lx(){return vA(Mh).scale(152.63)}function wA(n,e){var t=Ai(Iu*dt(e)),i=t*t,r=i*i*i;return[n*ht(t)/(Iu*(bo+3*wo*i+r*(7*To+9*Ao*i))),t*(bo+wo*i+r*(To+Ao*i))]}function TA(n,e){var t=ht(e),i=ht(n)*t;return[t*dt(n)/i,dt(e)/i]}function AA(n,e){var t=e*e,i=t*t;return[n*(.8707-.131979*t+i*(-.013791+i*(.003971*t-.001529*i))),e*(1.007226+t*(.015085+i*(-.044475+.028874*t-.005916*i)))]}function EA(n,e){return[ht(e)*dt(n),dt(e)]}function CA(n,e){var t=ht(e),i=1+ht(n)*t;return[t*dt(n)/i,dt(e)/i]}function RA(n,e){return[rx(ax((dn+e)/2)),-n]}var wt,nx,gt,dn,_u,Cn,Yn,jt,Tt,Ro,jr,ht,ix,rx,dt,NT,Ei,ax,U0,F0,Mu,k0,ox,lx,sh,oh,lh,Xi,Ot,En,Gt,kn,Zr,ux,fx,ja,Mo,xr,Yi,Wi,Y0,xo,vu,dh,ih,hh,vx,yx,ph,mh,qi,Ka,Tu,Eo,Au,Eu,gh,xh,vo,Cu,Ru,Ja,vh,yh,yo,Sx,Mx,wi,Ti,Zn,_h,rh,Tx,Ax,_o,So,Co,j0,Pu,$0,K0,Lu,Q0,dA,mA,_A,SA,bo,wo,To,Ao,Iu,bA,Ix=pe(()=>{N0();wt=1e-6,nx=1e-12,gt=Math.PI,dn=gt/2,_u=gt/4,Cn=gt*2,Yn=180/gt,jt=gt/180,Tt=Math.abs,Ro=Math.atan,jr=Math.atan2,ht=Math.cos,ix=Math.exp,rx=Math.log,dt=Math.sin,NT=Math.sign||function(n){return n>0?1:n<0?-1:0},Ei=Math.sqrt,ax=Math.tan;U0={Feature:function(n,e){Su(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)Su(t[i].geometry,e)}},F0={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){ah(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)ah(t[i],e,0)},Polygon:function(n,e){B0(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)B0(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)Su(t[i],e)}};Mu=new An,k0=new An,Xi={point:hn,lineStart:hn,lineEnd:hn,polygonStart:function(){Mu=new An,Xi.lineStart=UT,Xi.lineEnd=FT},polygonEnd:function(){var n=+Mu;k0.add(n<0?Cn+n:n),this.lineStart=this.lineEnd=this.point=hn},sphere:function(){k0.add(Cn)}};Wi={point:ch,lineStart:O0,lineEnd:z0,polygonStart:function(){Wi.point=hx,Wi.lineStart=kT,Wi.lineEnd=OT,Mo=new An,Xi.polygonStart()},polygonEnd:function(){Xi.polygonEnd(),Wi.point=ch,Wi.lineStart=O0,Wi.lineEnd=z0,Mu<0?(Ot=-(Gt=180),En=-(kn=90)):Mo>wt?kn=90:Mo<-wt&&(En=-90),Yi[0]=Ot,Yi[1]=Gt},sphere:function(){Ot=-(Gt=180),En=-(kn=90)}};fh.invert=fh;Y0=xx(function(){return!0},XT,ZT,[-gt,-dn]);xo=1e9,vu=-xo;dh=n=>n,ih=new An,hh=new An,qi={point:hn,lineStart:hn,lineEnd:hn,polygonStart:function(){qi.lineStart=KT,qi.lineEnd=eA},polygonEnd:function(){qi.lineStart=qi.lineEnd=qi.point=hn,ih.add(Tt(hh)),hh=new An},result:function(){var n=ih/2;return ih=new An,n}};Ka=1/0,Tu=Ka,Eo=-Ka,Au=Eo,Eu={point:tA,lineStart:hn,lineEnd:hn,polygonStart:hn,polygonEnd:hn,result:function(){var n=[[Ka,Tu],[Eo,Au]];return Eo=Au=-(Tu=Ka=1/0),n}};gh=0,xh=0,vo=0,Cu=0,Ru=0,Ja=0,vh=0,yh=0,yo=0,Zn={point:Kr,lineStart:Z0,lineEnd:J0,polygonStart:function(){Zn.lineStart=rA,Zn.lineEnd=aA},polygonEnd:function(){Zn.point=Kr,Zn.lineStart=Z0,Zn.lineEnd=J0},result:function(){var n=yo?[vh/yo,yh/yo]:Ja?[Cu/Ja,Ru/Ja]:vo?[gh/vo,xh/vo]:[NaN,NaN];return gh=xh=vo=Cu=Ru=Ja=vh=yh=yo=0,n}};wx.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,Cn);break}}},result:hn};_h=new An,Co={point:hn,lineStart:function(){Co.point=oA},lineEnd:function(){rh&&Ex(Tx,Ax),Co.point=hn},polygonStart:function(){rh=!0},polygonEnd:function(){rh=null},result:function(){var n=+_h;return _h=new An,n}};Lu=class{constructor(e){this._append=e==null?Cx:lA(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==$0||this._append!==Pu){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,$0=i,Pu=this._append,K0=this._,this._=r}this._+=K0;break}}}result(){let e=this._;return this._="",e.length?e:null}};Sh.prototype={constructor:Sh,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};Q0=16,dA=ht(30*jt);mA=wh({point:function(n,e){this.stream.point(n*jt,e*jt)}});_A=Px(function(n){return Ei(2/(1+n))});_A.invert=Po(function(n){return 2*Ai(n/2)});SA=Px(function(n){return(n=sx(n))&&n/dt(n)});SA.invert=Po(function(n){return n});MA.invert=function(n,e){return[n,2*Ro(ix(e))-dn]};Mh.invert=Mh;bo=1.340264,wo=-.081106,To=893e-6,Ao=.003796,Iu=Ei(3)/2,bA=12;wA.invert=function(n,e){for(var t=e,i=t*t,r=i*i*i,a=0,s,o,c;a<bA&&(o=t*(bo+wo*i+r*(To+Ao*i))-e,c=bo+3*wo*i+r*(7*To+9*Ao*i),t-=s=o/c,i=t*t,r=i*i*i,!(Tt(s)<nx));++a);return[Iu*n*(bo+3*wo*i+r*(7*To+9*Ao*i))/ht(t),Ai(dt(t)/Iu)]};TA.invert=Po(Ro);AA.invert=function(n,e){var t=e,i=25,r;do{var a=t*t,s=a*a;t-=r=(t*(1.007226+a*(.015085+s*(-.044475+.028874*a-.005916*s)))-e)/(1.007226+a*(.015085*3+s*(-.044475*7+.028874*9*a-.005916*11*s)))}while(Tt(r)>wt&&--i>0);return[n/(.8707+(a=t*t)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),t]};EA.invert=Po(Ai);CA.invert=Po(function(n){return 2*Ro(n)});RA.invert=function(n,e){return[-e,2*Ro(ix(n))-dn]}});async function Dx(n,e,t,i){let r=await fetch("/world.json").then(H=>H.json()),a=jd(r,r.objects.countries).features,s=matchMedia("(prefers-reduced-motion: reduce)"),o=s.matches,c=innerWidth<650?2048:4096,l=document.createElement("canvas");l.width=c,l.height=c/2;let u=l.getContext("2d",{willReadFrequently:!0}),d=bh(Lx().scale(c/(2*Math.PI)).translate([c/2,c/4]),u),f=Object.keys(e),h=Object.fromEntries(f.map(H=>[e[H][2],H])),p={};a.forEach(H=>{let V=h[H.id]||{Kosovo:"XK",France:"FR",Norway:"NO"}[H.properties.name];V&&(p[V]=H,u.fillStyle="rgb("+(f.indexOf(V)+1)+",0,0)",u.beginPath(),d(H),u.fill())});let y=l.cloneNode(),m=y.getContext("2d"),g=bh(d.projection(),m),v=new kr(y);function w(H){m.fillStyle="#000",m.fillRect(0,0,c,c/2);for(let[V,Y]of Object.entries(p))m.beginPath(),g(Y),m.fillStyle=V===H?"#ff0080":"#ff0000",m.fill(),m.strokeStyle="#ff9900",m.lineWidth=c/5700,m.stroke();p[H]&&(m.beginPath(),g(p[H]),m.lineWidth=3,m.strokeStyle="#ffffff",m.stroke()),v.needsUpdate=!0}w("");let _;try{_=new Wa({alpha:!0,antialias:!0})}catch{return n.innerHTML='<button id="fallback">Browse countries \xB7 3D unavailable</button>',n.firstChild.onclick=()=>t("list"),()=>{}}let E=new Ur,b=new zr(-1,1,1,-1,.01,30);b.position.z=10;let x=new Js,M=0,I=[],R="",U=!1,z={reveal:{value:1},sunDir:{value:new B(1,0,0)},night:{value:x.load("/night.jpg",()=>j=!0)},land:{value:v},heightMap:{value:x.load("/height.jpg",()=>j=!0)},photo:{value:x.load("/earth.jpg",()=>j=!0)},mode:{value:0}},A=new Xn({uniforms:z,vertexShader:`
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
 }`}),P=new un(new Xs(1,192,128).rotateY(-Math.PI/2),A);E.add(P);let C=document.createElement("canvas"),N=C.getContext("2d");n.append(_.domElement,C);let F,G,W,$=23,oe=24,ye=1,Te=[23,24,1],j=!0,_e={},Pe=new Set,Oe=!1,xe="",Ve=!1,xt=[],Ge=0,We=n.closest("#hero"),ot=n.previousElementSibling,Q=!o&&!We.inert&&!We.classList.contains("war"),de=0,he=0,Ce=document.createElement("span");Ce.className="sunrise",Ce.setAttribute("aria-hidden","true");function ge(){Q&&(Q=!1,j=!0,z.reveal.value=1,We.classList.remove("revealing"),We.style.removeProperty("--arrival"),Ce.remove(),F&&G&&Mt(),document.removeEventListener("pointerdown",ge,!0),document.removeEventListener("keydown",ge,!0),document.removeEventListener("wheel",ge,!0))}Q&&(We.classList.add("revealing"),n.append(Ce),document.addEventListener("pointerdown",ge,!0),document.addEventListener("keydown",ge,!0),document.addEventListener("wheel",ge,{capture:!0,passive:!0}));let qe=new Map;function ke({only:H,pins:V}){Oe=H;for(let[Y,ie]of qe)V.has(Y)||(ie.remove(),qe.delete(Y));for(let[Y,ie]of V){let ce=qe.get(Y);if(!ce){ce=document.createElement("button"),ce.className="bankPin",ce.dataset.country=Y,ce.hidden=!0,ce.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>',ce.onclick=X=>{X.stopPropagation(),i(),t(Y,!0)};for(let X of["pointerdown","pointermove","pointerup","keydown"])ce.addEventListener(X,ne=>{ne.stopPropagation(),i()});n.append(ce),qe.set(Y,ce)}let D=ie.split(" \xB7 ")[0].split(/ +/).filter(X=>/^[A-Z]/.test(X)).slice(0,2).map(X=>X[0]).join("");ce.dataset.monogram=D||Y,ce.classList.toggle("fresh",Pe.has(Y)),ce.setAttribute("aria-label",ie),ce.dataset.hint=ie}}function it(){let H=[],V=new Set,Y=F<450?12:14;for(let[ie,ce,D]of xt.filter(X=>qe.has(X[2])).reverse()){if(ie<0||ie>F||ce<0||ce>G)continue;let X=qe.get(D),ne=1/0,se,fe;for(let ve of Oe?[0,29,45,61]:[24,34,45,58,74]){for(let ze=0;ze<(ve?16:1);ze++){let te=(ze-4)*Math.PI/8,Le=ie+ve*Math.cos(te),Me=ce+ve*Math.sin(te);if(Le<Y+2||Le>F-Y-2||Me<G*.04+Y||Me>G*.96-Y||Me<64&&Math.abs(Le-F/2)<Math.min(195,F*.38)&&F>460||Le>F*.96-52&&Me>G*.89-235&&Me<G*.89+20||R&&ye>2&&Math.abs(Le-F/2)<90&&Math.abs(Me-G/2+46)<18||H.some(([Ne,rt])=>(Ne-Le)**2+(rt-Me)**2<(Y*2+3)**2))continue;let ae=ve+ze*.05;if(!Oe)for(let[Ne,rt]of xt){let Ft=(Le-Ne)**2+(Me-rt)**2;Ft<(Y+6)**2?ae+=60:Ft<(Y+9)**2&&(ae+=8)}ae<ne&&(ne=ae,se=Le,fe=Me)}if(ne<ve+6)break}se!==void 0&&(H.push([se,fe]),V.add(D),X.hidden=!1,X.style.transform="translate3d("+Math.round(se)+"px,"+Math.round(fe)+"px,0) translate(-50%,-50%)",Math.hypot(se-ie,fe-ce)>Y&&(N.beginPath(),N.moveTo(ie,ce),N.lineTo(se,fe),N.strokeStyle="#87ffb4b5",N.stroke()))}for(let[ie,ce]of qe)V.has(ie)||(ce.hidden=!0)}let Qe=Math.min(devicePixelRatio,2),ct,k,Et,$e;function Mt(){F=n.clientWidth,G=n.clientHeight,W=Math.min(F*.463,G*.46),$e=Q&&innerWidth>940;let H=We.getBoundingClientRect(),V=n.getBoundingClientRect();Et=Q&&!$e?Math.min(48,Math.round(V.top-H.top)):0,ct=Q?Math.ceil(H.right-V.left):F,k=Q?Math.ceil(Math.min(H.bottom-V.top,G+80))+Et:G,_.domElement.style.top=-Et+"px",_.setPixelRatio(Qe),_.setSize(ct,k),C.width=F*Qe,C.height=G*Qe,N.setTransform(Qe,0,0,Qe,0,0),j=!0}new ResizeObserver(Mt).observe(n);let me=H=>H*H*(3-2*H),vt=Math.PI/180,De=(H,V,Y)=>Math.min(Y,Math.max(V,H)),Ye=H=>new B().setFromSphericalCoords(1,(90-e[H][3])*vt,e[H][4]*vt);function L(H){if(requestAnimationFrame(L),!F||!G||document.hidden||((H-M>3e4||!M)&&(M=H,j=!0),Q&&(We.inert||We.classList.contains("war")||s.matches)&&ge(),Ve&&!We.inert&&!S.size&&(Te[1]+=Math.min(60,H-Ge)*.002,j=!0),Ge=H,!j))return;let V=o?1:.097,Y=((Te[1]-oe)%360+540)%360-180;$+=(Te[0]-$)*V,oe+=Y*V,ye+=(Te[2]-ye)*V,j=Math.abs(Te[0]-$)+Math.abs(Y)+Math.abs(Te[2]-ye)>.001;let ie=de?De((H-de)/2650,0,1):0;Q&&ie>=1&&ge();let ce=F/2,D=G/2,X=W*(We.inert?1:ye),ne=$,se=oe;if(Q){let te=me(De((ie-.04)/.96,0,1)),Le=ie*(1.52-.52*ie),Me=$e?Math.min(.82*G,.49*We.clientWidth):G*.73,ae=Math.max(W*1.48,Math.min(Me,F*.99)),Ne=$e?F*.34:F*.15;X=ae+(X-ae)*te,ce=(Ne+ae)*(1-te)+ce*te,D=(ae+G*.008-Et)*(1-te)+D*te,se=oe-91*(1-Le),ne=$+6*(1-Le),z.reveal.value=ie;let rt=me(De(ie/.22,0,1))*(1-me(De((ie-.52)/.43,0,1)));Ce.style.left=ce-.66*X+"px",Ce.style.top=D-.7513*X+"px",Ce.style.opacity=String(1.12*rt+.18*(1-ie)),We.style.setProperty("--arrival",me(De((ie-.77)/.23,0,1))),j=!0}P.rotation.set(ne*vt,-se*vt,0,"XYZ");let fe=Date.now(),ve=fe/864e5,ze=23.44*Math.sin((fe-Date.UTC(new Date(fe).getUTCFullYear(),2,20))/864e5/365.2422*2*Math.PI);if(z.sunDir.value.setFromSphericalCoords(1,(90-ze)*vt,(.5-ve%1)*Math.PI*2).applyQuaternion(P.quaternion),ot.style.width=ot.style.height=2*X+"px",ot.style.opacity=(Q?me(De((ie-.78)/.22,0,1)):1)*Math.max(0,1-Math.abs(X/W-1)*12),Object.assign(b,{left:-ce/X,right:(ct-ce)/X,top:(D+Et)/X,bottom:(D+Et-k)/X}),b.updateProjectionMatrix(),_.render(E,b),n.classList.add("painted"),N.clearRect(0,0,F,G),xt=[],Q&&!de&&z.photo.value.image&&z.night.value.image&&(de=performance.now()),Q&&!de&&!he&&(he=performance.now()),Q&&!de&&H-he>400&&(de=H),!(We.inert||Q)){N.save();for(let[te,Le]of I){let Me=Ye(te),ae=Ye(Le);N.beginPath();let Ne=!1;for(let rt=0;rt<=48;rt++){let Ft=rt/48,Vn=Me.clone().lerp(ae,Ft).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*Ft)).applyQuaternion(P.quaternion);if(Vn.z<0){Ne=!1;continue}N[Ne?"lineTo":"moveTo"](F/2+Vn.x*X,G/2-Vn.y*X),Ne=!0}N.setLineDash([4,4]),N.strokeStyle="#ffcf81",N.lineWidth=1.6,N.stroke()}if(N.restore(),R&&Gn[R]){let[te,Le,Me]=Gn[R],ae=new B().setFromSphericalCoords(1,(90-Le)*vt,Me*vt).applyQuaternion(P.quaternion),Ne=F/2+ae.x*X,rt=G/2-ae.y*X;ae.z>0&&ye>2&&(N.save(),N.fillStyle="#ceffdc",N.fillRect(Ne-3,rt-3,6,6),N.font="bold 12px monospace",N.textAlign="center",N.shadowColor="#000",N.shadowBlur=4,N.fillText(te+" \xB7 capital",Ne,rt-42),N.restore())}for(let[te,Le]of Object.entries(_e).sort((Me,ae)=>Me[1]-ae[1])){let Vn=function(Li,ui,Wo){N.beginPath(),N.arc(ae,Ne,Li,0,Math.PI*2),Wo?(N.strokeStyle=ui,N.stroke()):(N.fillStyle=ui,N.fill())};if(!e[te])continue;let Me=Ye(te).applyQuaternion(P.quaternion);if(Me.z<.04)continue;let ae=F/2+Me.x*X,Ne=G/2-Me.y*X;if(ae<-30||ae>F+30||Ne<-30||Ne>G+30)continue;xt.push([ae,Ne,te]);let rt=(Le>=25?5:Le>=10?3.7:Le>=4?2.7:1.8)*(F<450?.8:1);if(U){let Li=Math.min(110,23+Math.sqrt(Le)*13),ui=N.createRadialGradient(ae,Ne,0,ae,Ne,Li);ui.addColorStop(0,Le>3?"#ff512acc":"#ffd968bd"),ui.addColorStop(.36,Le>3?"#ff88288c":"#98fe6261"),ui.addColorStop(1,"#2ced7900"),N.fillStyle=ui,N.fillRect(ae-Li,Ne-Li,Li*2,Li*2)}let Ft=Le>=25?"#ff7543":Le>=10?"#ffdc63":Le>=4?"#adff70":"#5de5b4",er=N.createRadialGradient(ae,Ne,0,ae,Ne,rt*5);er.addColorStop(0,Ft+"ec"),er.addColorStop(.25,Ft+"80"),er.addColorStop(1,Ft+"00"),Vn(rt*5,er),(Le>=10||xe===te)&&Vn(rt*2.6,xe===te?"white":Ft+"d0",!0),Pe.has(te)&&Vn(Math.max(10,rt*3.5),"#a7ffcf",!0),Vn(rt,Ft),Vn(rt*.51,"#fff6db")}it()}}let S=new Map;requestAnimationFrame(L);function q(H){let V=n.getBoundingClientRect(),Y=H.clientX-V.left,ie=H.clientY-V.top,ce=xt.map(([fe,ve,ze])=>[Math.hypot(fe-Y,ve-ie),ze]).sort((fe,ve)=>fe[0]-ve[0])[0];if(ce?.[0]<(Oe?12:7))return ce[1];let D=(Y-F/2)/(W*ye),X=(G/2-ie)/(W*ye),ne=1-D*D-X*X;if(ne<0)return;let se=new B(D,X,Math.sqrt(ne)).applyQuaternion(P.quaternion.clone().invert());return f[u.getImageData(c*(.5+Math.atan2(se.x,se.z)/(2*Math.PI)),c*(.25-Math.asin(se.y)/(2*Math.PI)),1,1).data[0]-1]}let re=!1,ee=0,Se=()=>{let[H,V]=[...S.values()];return Math.hypot(H.clientX-V.clientX,H.clientY-V.clientY)};return n.onpointerdown=H=>{n.setPointerCapture(H.pointerId),S.set(H.pointerId,H),re=S.size>1,re&&(ee=Se()),i()},n.onpointermove=H=>{let V=S.get(H.pointerId);if(!V){i(q(H),H);return}if(S.set(H.pointerId,H),S.size===2){let Y=Se();Te[2]=De(Te[2]*Y/(ee||1),.7,20),ee=Y}else{let Y=65/(W*ye);Te[1]-=(H.clientX-V.clientX)*Y,Te[0]=De(Te[0]+(H.clientY-V.clientY)*Y,-89,89),Math.hypot(H.clientX-V.clientX,H.clientY-V.clientY)>1&&(re=!0)}j=!0},n.onpointerup=H=>{S.delete(H.pointerId),!re&&q(H)&&t(q(H))},n.onpointercancel=H=>S.delete(H.pointerId),n.onpointerleave=()=>i(),n.addEventListener("wheel",H=>{(H.ctrlKey||H.shiftKey||document.fullscreenElement)&&(H.preventDefault(),Te[2]=De(Te[2]*Math.exp(-H.deltaY*.003),.7,20),j=!0)},{passive:!1}),n.onkeydown=H=>{let V=H.key;if(V==="Enter")return H.preventDefault(),t("list");V.startsWith("Arrow")&&(H.preventDefault(),Te[1]+=V==="ArrowRight"?10:V==="ArrowLeft"?-10:0,Te[0]=De(Te[0]+(V==="ArrowUp"?10:V==="ArrowDown"?-10:0),-89,89),j=!0)},(H,V)=>{if(H==="links"&&(I=V),H==="fly"&&e[V]&&(R=Gn[V]?V:"",Te=R?[Gn[V][1],Gn[V][2],4.25]:[e[V][3],e[V][4],2.15]),H==="capital"&&Gn[V]&&(R=V,Te=[Gn[V][1],Gn[V][2],13]),(H==="focus"||H==="spin"&&V)&&(R=""),H==="mode"&&(U=V===4),H==="data"&&(_e=V),H==="recent"&&(Pe=V),H==="banks"&&ke(V),H==="mode"&&(z.mode.value=V),H==="zoom"&&(Te[2]=De(Te[2]*V,.7,20)),H==="spin"&&(Ve=V),H==="focus"&&(xe=V,w(xe),Te=[23,24,1],e[xe])){let Y=3;if(p[xe]){let[[ie,ce],[D,X]]=px(p[xe]);Y=Math.max(X-ce,(D-ie+360)%360*Math.cos(e[xe][3]*vt))}Te=[e[xe][3],e[xe][4],De(58/Y,1.25,17)]}j=!0}}var Nx=pe(()=>{df();go();R0();Ix()});var Fx,Ux=pe(()=>{Fx=[{id:"B_wa",org:"Western Alliance Bank",c:["US"],cat:"Data breach",impact:"The bank disclosed exposure of customer information through a file transfer tool.",confidence:"Reported",aliases:[],records:"Nearly 22,000 customers",loss:"",articles:[{title:"Western Alliance Bank \xB7 Data breach",source:"The Record",date:"2025-03-18T18:00:03.000Z",link:"https://therecord.media/western-alliance-bank-data-breach"},{title:"Western Alliance Bank Discloses Data Breach Linked to Cleo Hack",source:"SecurityWeek",date:"2025-03-18T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdVIyblBtX0ZIWDU1SEtucFk3ZWhoMXA4SnZfaGZndWN4Qm1ZU3I4QTlZdWFiNkNFMkhZanF6akVTU1VGQlVlVnRuSFBqUDB6a09weHZfWEVzU0ZPQ1hFM0JWV3BFcGZHT3k4clIwRmZFWXIzTEhkenNYSDA4M29SaTIzUmVYaFY1UElGMnhhSkJkNE5mcFRiQw"},{title:"Western Alliance Bank Discloses Data Breach Impacting Nearly 22,000 Customers",source:"Bitdefender",date:"2025-03-19T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPZVhWSG1vMWZFU2FYclZIUnBTTmlSMlFheS1TT3h6V1hEaXl3eUhNSmFMb085cUgzdDJYNHdHVGlYTlhYa1UyYWVGQXVlQnRlT2o3UEdKdkNnZXY4OUp6ZUEzeUZhR0FlS0VpeHNjY1JHczZvelZPMTY5SDZ1emRURWdwYU9lUHZGNXVIdm5sSEhpaE8zdGF5Q3V6NXJIMTJxVnFhQl9GNTE2VS0zb3VqUHVCOWswVkxDYldtVXpJMG9tc2J3UUhfdWU3VQ"}]},{id:"B_sepah",org:"Bank Sepah",c:["IR"],cat:"Disruption",impact:"Card payments and withdrawals were disrupted. Predatory Sparrow claimed responsibility.",confidence:"Reported",aliases:["sepah bank"],records:"",loss:"",articles:[{title:"Bank Sepah \xB7 Disruption",source:"The Record",date:"2025-06-17T11:49:44.000Z",link:"https://therecord.media/pro-israel-hackers-claim-attack-on-iranian-bank"}],group:"predatory sparrow"},{id:"B_iran",org:"Iranian banks",c:["IR"],cat:"Disruption",impact:"Iran says card-based banking hit by cyberattack on three lenders",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Iran says card-based banking hit by cyberattack on three lenders",source:"Reuters",date:"2026-06-23T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMitgFBVV95cUxNRHhTemlqM2FLbkZLRG9tYmpfMVBxREt3dGF3QUNuOE9xLWF5U1A4bXYyVmc1OW1VbmtvZld3d21VNG5wYkRXYzAtRVl5QkN3eDBuc3NDRE54RVpFNUlfRW5lWWYxTWhDRDYtMUtYR1FYYURuclhRZndvMlRlRkl3M0EzYXpjS1c3SVhrcHZaNzdqNjVvUktlUkFKV3d3czRTcWFuZ2VtLWQ0SV9OYUdMMmdMdnpVdw"}]},{id:"B_baroda",org:"Bank of Baroda",c:["IN"],cat:"Intrusion",impact:"Employee email was compromised. Access to core banking systems was not confirmed.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Bank of Baroda \xB7 Intrusion",source:"The Record",date:"2026-07-28T14:46:04.000Z",link:"https://therecord.media/india-bank-of-baroda-reports-cybersecurity-incident"}]},{id:"B_korea",org:"South Korean banks",c:["KR"],cat:"Intrusion",impact:"Officials investigated a campaign across multiple institutions.",confidence:"Reported",aliases:[],records:"At least 68,000 people",loss:"",articles:[{title:"South Korean banks \xB7 Intrusion",source:"The Record",date:"2026-10-06T15:33:03.000Z",link:"https://therecord.media/south-korean-bank-hacks-ai-agents"}],ai:"South Korean officials suspected AI agents in the campaign."},{id:"B_jan",org:"Janata Bank",c:["BD"],cat:"Disruption",impact:"Janata Bank website hit by cyberattack despite being taken offline",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Janata Bank website hit by cyberattack despite being taken offline",source:"Prothom Alo English",date:"2026-10-25T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1UNkhuY2UxUHFoZVNwTi1rb0pmTzlqQXFJUjdnQjZaUFBnd2hqR2pDYTdJaE4wZVNoOW55YXJsSmlvY1JOX0Y5RTMyaDlEZzFZdTg2StIBYkFVX3lxTE1CVDdaRnltM1dmbTBKUEg1T0gySHNSV1dWNkRaVTJQTDZGTVlDenJMRk9ZY2tUTUVHU2IyekZ3dEVyc1JVZ1hFY2k0dUhKM1FCQVQxSWJtYmVwYmpXbGpBT0dR"}]},{id:"B_arkea",org:"Cr\xE9dit Mutuel Ark\xE9a",c:["FR"],cat:"Intrusion",impact:"Unauthorized transfers affected the bank\u2019s own account. The bank reported no access to customer accounts.",confidence:"Reported",aliases:["arkea"],records:"",loss:"\u20AC100 million reported missing initially. Final loss unknown.",articles:[{title:"Cr\xE9dit Mutuel Ark\xE9a \xB7 Intrusion",source:"The Record",date:"2026-11-04T19:01:55.000Z",link:"https://therecord.media/french-bank-confirms-cyber-heist"},{title:"French bank Credit Mutuel Arkea says \u20AC100 million missing after cyberattack",source:"Reuters",date:"2026-11-05T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMixgFBVV95cUxObnU2SlpvVWVvS09oNFhpM25OcnhQeDhHLVF5SC1HSjZSY2dUMVZ1eFlyX1J6OGxyQVctbVRGRnF6X2luaFhnZVlaTmRnaTl3MXd2YnVONS1fbFZhQ2xBUFZmR3JETFQwTWh6cjF1Ty0yMjFlTjRDN2QwVzFFekhPZTMwY19la3QxdldNUUhFbFVoRjNtOXdFSTNlMzBHRU1JRnlaWUxUY01RVHUyeTUtYjZDSDhPUjFlOXcwV3B5Nkkzakh0c1E"},{link:"https://gbhackers.com/french-bank-credit-mutuel-arkea-cyberattack/",source:"GBHackers News",title:"French Bank Cr\xE9dit Mutuel Ark\xE9a Cyberattack Losses Could Reach \u20AC220 Million",date:"2026-12-23T11:15:56.000Z",seen:"2026-12-24T01:07:49.485Z"}],money:["EUR",1e8]},{id:"B_ghana",org:"Ghanaian banks",c:["GH"],cat:"Disruption",impact:"The central bank reported disruptions across financial institutions.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Ghanaian banks \xB7 Disruption",source:"The Record",date:"2026-11-30T21:17:39.000Z",link:"https://therecord.media/ghana-cyberattack-financial-system"}]},{id:"B_bred",org:"BRED Banque Populaire",c:["FR"],cat:"Data breach",impact:"Customer identifiers and IBANs were exposed. The bank restricted online access.",confidence:"Reported",aliases:[],records:"Fewer than 3% of 1.7 million customers",loss:"",articles:[{title:"BRED Banque Populaire \xB7 Data breach",source:"The Record",date:"2026-12-03T16:14:20.000Z",link:"https://therecord.media/france-cyberattack-bred-breach"}]},{id:"B_nab",org:"National Australia Bank",c:["AU"],cat:"Disruption",impact:"National Australia Bank says cyberattack disrupts banking services",confidence:"Reported",aliases:["nab"],records:"",loss:"",articles:[{title:"National Australia Bank says cyberattack disrupts banking services",source:"Reuters",date:"2026-12-09T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPeUtYLUUxajZRWmZYSlRRcHUyd0tXbXpTUEQwSFJFc2FjRVFWZUdBd1NsNmNYYVhjQWxfQ2YyT3A4d3JKNUowd2lGUHhXNTM1ODZ1ZHF0UW9QQS1jUnpzZzZJUjliV0dWd3FXNXMyREtvNTJaWi1TckV3bWIzTkdzU0lSMmt4ajk5UUVZekdMVF9GZmtjeVQ4cFBtMUdxR3JYMm9uSVlyZU1sS2hhMEVxTWJLS0pOZUlKdXJ6YVlQRFpsRXZaaXplMXpRdw"}]},{id:"B_ibc",org:"International Bank of Commerce",c:["US"],cat:"Data theft",impact:"The bank reported theft of customer account details and Social Security numbers.",confidence:"Reported",aliases:["ibc bank"],records:"",loss:"",articles:[{title:"International Bank of Commerce \xB7 Data theft",source:"The Record",date:"2026-12-09T17:32:48.000Z",link:"https://therecord.media/texas-bank-cyberattack-ransomware"}]},{id:"B_hunt",org:"Huntington Bank",c:["US"],cat:"Intrusion",impact:"Huntington investigates claim that hackers breached systems",confidence:"Claim",aliases:["huntington"],records:"",loss:"",articles:[{title:"Huntington investigates claim that hackers breached systems",source:"American Banker",date:"2026-12-11T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOQXdXbk1Sb3lTNjlTbjQyWmpVSUl5Q3BpRUNtMDhxMlB2eUpablBtOTlaSmRycFB2S1hCM3FhYUNXaW05eGJtMExINUFsWXJ5N0Z4WVpIVmdiS3RKUUVEeHlGNkxvTk9YbGEtVXNGVndzQ1dXMk9nMGRkQnR2cXBMRzVFYXMxc25La2tCYTRTRmd5WVp0SHNBNnlwcw"},{title:"Investigation into cyber \u2018incident\u2019 at Huntington is ongoing, bank says",source:"Crain's Cleveland Business",date:"2026-12-14T19:34:00.000Z",link:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObWI1NEtYYWZWV0IwSEVVdGhpU3ZWdHVSWk9nT1hiNGF2bUlMV0d3N1MtbWVtZFk3UjVybUtTT0FEOWF6b0loMDhTbFNOTVBfN05YOVNldWNsS0tmMTdjUWNtM3ZkcmdhcGdqT015b0hQSHZLbVA2cTRkQjdsMU1CM2o1TVYtRHNJcFIzeWo4SWhnUW5keV9j"}]},{id:"B_art",org:"Artea Bank",c:["LT"],cat:"Data breach",impact:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",confidence:"Reported",aliases:[],records:"25,000 customers reported",loss:"",articles:[{title:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",source:"Anadolu Ajans\u0131",date:"2026-12-14T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQWmxrSko0RWFzSXZzMEt5MXlwQllmTWtjdEh4OWk0enROczFFeXdJZzhENGhNN2pYb1NjVHo0OG1rZlNDVjdfT3Q5bjNfMDRTMUVaM1JjbzY4aHRDb1I0em5qYTB4MnM1VkhJV0N1UEx5OUh2OEZJeWR4a2pzbno5TnlGOWttVV9rUVR2LWlxcFh1UFJiS0dRcWFyY1kwTjhCQXNsa240ZHNoQjYyallQd082aw"}]},{id:"B_buck",org:"Buckeye State Bank",c:["US"],cat:"Data breach",impact:"Buckeye State Bank Data Breach Exposes Social Security Numbers",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Buckeye State Bank Data Breach Exposes Social Security Numbers",source:"Claim Depot",date:"2026-12-18T18:37:54.000Z",link:"https://news.google.com/rss/articles/CBMic0FVX3lxTE5ETld6YlJKbFhTMWxVamFPNGgxWWpwcWtkSmZGUmpSZnR3ZWZraWtPcjZoNzFxWGpVWjc0N1FNUEdqbGMzM1JrUHhzRTRFMF93em83V1cydXhmQl9CdlJCS0NzaFNZWWVHQkhMLVRzX0d2MVU"}]},{id:"B_amp",org:"AMP Bank",c:["AU"],cat:"Data breach",impact:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",source:"Yahoo Finance Australia",date:"2026-12-18T05:37:00.000Z",link:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPbTBkLWwyb0o5Z3BmcUVXZ3RfM1NmTDRtLTVyMFhxYS00cXMtYnF3VTI4cm5RMjlHc0g2YTdNdTVoVHd3LVRnMUdRMEdvOTlncmc4emYtYXIxUHpvRGkzWENrY1pMcnZBWWZIZjBjaGdyUF9YdW5OZFFlMlU0SHJ6aUVmYTcyYXZiU1pJ"}]},{id:"B_maha",org:"Bank of Maharashtra",c:["IN"],cat:"Intrusion",impact:"Investigators reported funds frozen and a partial return to the BCCI. Frozen funds do not establish the final recovery.",confidence:"Reported",aliases:[],records:"",loss:"\u20B992.54 crore alleged theft \xB7 \u20B917 crore frozen",articles:[{title:"Bank of Maharashtra \xB7 Intrusion",source:"The Indian Express",date:"2026-12-20T09:34:56.000Z",link:"https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/"},{title:"IP addresses used in Bank of Maharashtra cyberattack flagged a month ago: Probe",source:"The Indian Express",date:"2026-12-23T01:49:38.000Z",link:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOOUxkbUd4QzRNd1lQVkV6TW5sZHBzdW5Pdkk3WTc2RFcwQjh0YlkzQXhSWi14eW5neV9wTW92cTEwOENDVVpuMFh5QnVQa3FRYVBRcEs3enJlY0hJdkg0QzBHR1ZEcHFsTld2YzVxVjFEMHJ3OHhFRlo4TGhjWW1MNDRVbmtSS1NTb2R4TWlaWE85eGh0ZFFaUGd1YW1OVEczbVgzSWF0TWU1N19qeG5IYlNnOGpGUktwRkJxRDdYNC1sSHVtY1pJaDR0SzF1SV9wQnRHUjEtSdIB3gFBVV95cUxPSDF3dzRSUTdxUUF1aUF3N0U5QVpRaXJzNDgwR2JpalBuSEVBaDNfN1pwa1lub0Fuamp4Nm5uMU9TTExYZ20yUDdNc0QtMEt0VW5Rd1BQY2dhMkN0d1NsNWZBa0lYTkV5NENXWklzTlJab2JMU3BWa0xELVgwRFZnbUoyTkljNW5hMlRMbTJ2ZmJ3WEVVaGpCVEpLVmNhQmZtbFdOa01mdmRrSW02TmI2RGg3enRmcV90RUw3dUN4NnhMb1RpNFdPb0JGVUdMeUh1Qkt4UmdJUHctNmc4V0E"},{title:"Bank of Maharashtra files cyber incident disclosure",date:"2026-12-19T08:37:26.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/MAHABANK_19122026140726_LettertoSE_Cyber_breach_incident_19122026.pdf"}],money:["INR",9254e5]},{id:"B_cgd",org:"Caixa Geral de Dep\xF3sitos",c:["PT"],cat:"Disruption",impact:"Online access was disrupted. The bank reported no loss of customer data.",confidence:"Reported",aliases:["portugal largest bank","portuguese bank cgd","caixa geral","cgd"],records:"",loss:"",articles:[{title:"Portugal's largest bank targeted by cyberattack",source:"The Brussels Times",date:"2026-12-23T00:07:57.000Z",link:"https://www.brusselstimes.com/business/2461347/portugals-largest-bank-targeted-by-cyberattack"},{title:"Portugal\u2019s largest bank suspends online services after cyberattack",source:"Anadolu Ajans\u0131",date:"2026-12-21T14:48:17.000Z",link:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQQWNrUzUtYmdUYkJvNVRIdlR2ZHNkRTFoY0liWXR4VkxiQUNPSmJxOWpSZ09OTzlyODJKRWpVSVRFay12XzE2UWgyUHFsa3NfX19hLWtVSlhib1c4U00tZ0h4NFBiRzFGWnBQMDA0NzdvWWFySTJmQTczM0xEV1ZNSUQxc0dNY19maDJhbTgyYzZtdllYTE1JdllROWFkRXE5X0R3bUJSX29Hdw"},{title:"Portugal\u2019s largest bank Caixa Geral de Depositos targeted by cyberattack",source:"The Straits Times",date:"2026-12-22T00:05:00.000Z",link:"https://news.google.com/rss/articles/CBMizwFBVV95cUxNcjYyU3NXcjRNaWdkLWlZUEkyeTVuSHBSaVdqTWpHTEprM1VJRW1YR3gteWdwdjh1QTlUUlh3Z3AzX1ZJeDdnc3d1NEloR01XOURFQjA0OTdrMkt3NzFKTElVdGJxUDdOR2FWNC1RUXB1YXZXUXJRNUdKY1J1bXhrbmJScTB5elJsTEJrcm9YcUhsTjNNd19ONDNsZUFCdmRwb3NlSkd1WGQxZEpVaFdDcDNacUxSRHJ5ZjdQaGFFSUY4cjNtU1pfeVVDVGlXWTg"},{title:"Portugal\u2019s Largest Bank Hit by Cyberattack Ahead of Holidays",source:"Yahoo",date:"2026-12-23T19:24:45.000Z",link:"https://news.google.com/rss/articles/CBMimgFBVV95cUxNcTVFLUtXbWNFak5xTWFLVFE3amtMNlJ1d29JMHVvZTFSVFhsZlFvQXJjZ3pTeVMxYXphR2VfSkVUUHhFR1ZRSGstTFNzQUExdVVmSzVPUEw1c1lRa01LVDRDUVN3a0E0TWJ1T2FGYnNjWjY0TDlsQzJZUUlaZC1iYXREYU94Vm42Wk1NeDhnLTBXcmZrX0FueWhB"},{title:"International News: Portugal\u2019s largest bank suspends online services following cyberattack",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T20:27:57.000Z",link:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUlVSREhXMk1ZY3hpWmtWSlpFelo5aXd6T0Vnc2ZIVWFha1lqUzJVWUhSR2VpdmlmN2VrX3ZMeHpUa3UxZlhuei04ZEtyQ2tYYVRVdHExejZTVm1sT1VlNGFXV0g5YTBzNkRKODNram9TTU5hTXJOZTlSMENNUDZJX01XNWJ1M0prSWF4ai0zaGxTUWlweHppNm91WFBxUF9HMmRsSnFrd2VlUVVreGgxNi02R2lCR2RrUmg1bUJGYjNNQmtQbzN2Uy1rVUlMQTZ0"}]},{id:"B_arg",org:"Argenta",c:["BE"],cat:"Data breach",impact:"Argenta hacked: Belgian bank victim of a data leak",confidence:"Claim",aliases:[],records:"",loss:"",articles:[{title:"Argenta hacked: Belgian bank victim of a data leak",source:"French Breaches",date:"2026-12-21T14:11:00.000Z",link:"https://news.google.com/rss/articles/CBMipwFBVV95cUxQZW1yQ3IyREUtLU41NTYyalNUTVAyTjFhMFh1V3UxTk54Q2J2bV9lU1pRVDgyVU5JWHV2S1hrWDFLZENsdWpXUU1hV1ptNEZhdFJFdEdsTURqQzN5Q3EtRktuVmhHVWJzQkRWZEo5OXhBT3Vqejg4Z05xWEVyRDFLZ0QzTnBwY1VCQUxibGxvM1dWQTZ4cTl5RmJTTWFMUjc4LUhKeWVDWQ"}]},{id:"B_tw",org:"Cathay United Bank",c:["TW"],cat:"Intrusion",impact:"The bank reported abnormal login attempts and no personal data leak.",confidence:"Reported",aliases:["cathay united"],records:"",loss:"",articles:[{title:"Cathay United Bank reports no personal data leaked after cyberattack in Taiwan",source:"Taiwan News",date:"2026-12-22T02:16:00.000Z",link:"https://www.taiwannews.com.tw/news/6491498"}]},{id:"B_bz",org:"Belize Bank",c:["BZ"],cat:"Disruption",impact:"Online services were taken offline following unauthorized activity.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Belize Bank \xB7 Disruption",source:"Greater Belize Media",date:"2026-12-22T18:20:28.000Z",link:"https://www.greaterbelize.com/belize-bank-digital-banking-stays-offline-after-unauthorized-activity-confirmed/"},{title:"PM Confirms Cyberattack on Belize Bank Ahead of Christmas",source:"Love FM Belize",date:"2026-12-23T03:18:24.000Z",link:"https://lovefm.com/pm-confirms-cyberattack-on-belize-bank-ahead-of-christmas/"},{title:"Belize Bank confirms cyberattack as online and mobile banking remain offline days before Christmas",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T17:23:33.000Z",link:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxPSGlXZElzT2hUNTJORmxYbG1iS1ctUlhqS1ZoaDR1Tl8zX1d2T1cweTMwU3B1UE90ckgxN2JScFZmNVZNd09JUkxoUFpCc1RQRWt3NXFYUmJKRXFkbVo2LU9ieFlBSDZsY2JsT2NjdVQ0YzFCSjRZVnZkMEZudFR1S1pQenNZTHJ6a0l0bHR5Y2toMWREbUx1Rm5PRUFTUTR6RWlTUzJ0cEw3cFFGSmY3MXdZSTFtbEJkS1dkU3gzZ3I5b2VIZUYzNHhacG4tLUVVZU9ZNTNQYTlEWTVxS1E"}]},{id:"B_psb",org:"Punjab & Sind Bank",c:["IN"],cat:"Intrusion",impact:"The bank reported an attempted intrusion and no initial loss of customer funds.",confidence:"Reported",aliases:["punjab and sind bank"],records:"",loss:"No initial loss reported",articles:[{title:"Punjab & Sind Bank \xB7 Intrusion",source:"India Today",date:"2026-12-23T09:33:25.000Z",link:"https://www.indiatoday.in/technology/news/story/punjab-sind-bank-flags-cyber-attempt-says-customer-funds-and-services-safe-3067394-2026-12-23"},{title:"Punjab & Sind Bank reports attempted cyberattack with no financial loss",source:"TechGig",date:"2026-12-23T23:39:43.000Z",link:"https://news.google.com/rss/articles/CBMi7wFBVV95cUxPWjViYUxaeHdkcEpUYkdvOUJHbFBSeXM5UkZWQ1dDX0JxRXRSdTJ5ay1oSF9YYUtxdVFSbERIaGlneHRhM2Noc0NGZVNQejVON1VTWWl0c2ptLTlXQjNNcS1FdGpSblg1dEttTnJkNFJUbERTaHVEVjVHZ20zSDVYcU1qeFlEWjFPUU1ESnZBNnJwWGRYVlZ3VzJDSm9QcVJ6emlPUWYwSHNpazJqT1M2Sk9mVXZyNlVmNG9ULVVVUXIzQXhhelNocmhfenZUMGJ0eXBVOUdkSlI5R2QwN0VuV3MxQk01bHJxelRjenVzUdIBvwFBVV95cUxNVTN0b3NLRHRPOFllN0k5REt2eVJRdHU4TzNralB0R0pBX2Exa29Vd0JNVlF4UExWdHZmQ2otZFZhMW1kcFNQdlczUEZONXluLXhSbkRVdEUtRG1YWjAyUTdGLWNmNWF4c0xHa1NfamNjdTVrbUM5enNYRU42Q2lxQkI1QzVoUTFwQ3kxQVBKVDlUUVlpMkh4RW1GYnRQUzFlRFoyWUNyVHpkaG9PcEd5VzlhXzduRDU0YUIzRnE1RQ"},{title:"Punjab & Sind Bank discloses attempted intrusion",date:"2026-12-22T18:05:47.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/PSB_22122026233547_bsense22122026.pdf"}]},{id:"B_finwise",org:"FinWise Bank",c:["US"],cat:"Data breach",impact:"An insider accessed data held for American First Finance. The reported customer count is specific to that partner.",aliases:[],confidence:"Reported",records:"689,000 partner customers",articles:[{title:"FinWise Bank \xB7 Data breach",source:"BleepingComputer",date:"2025-09-15T00:00:00.000Z",link:"https://www.bleepingcomputer.com/news/security/finwise-insider-breach-impacts-689k-american-first-finance-customers/"}]},{id:"B_postale",org:"La Banque Postale",c:["FR"],cat:"Disruption",impact:"A DDoS incident disrupted access to mobile and online banking. Card payments and ATM withdrawals continued.",aliases:[],confidence:"Reported",records:"",articles:[{title:"La Banque Postale \xB7 Disruption",source:"The Record",date:"2025-12-22T00:00:00.000Z",link:"https://therecord.media/la-poste-france-ddos-disruption-days-before-christmas"}]}]});function Jn(n){let e=new URL(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}function Ox(n){let e=0;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e.toString(36)}function zx(n,e,t){let i=new Map,r=new Map,a=new Map;function s(l,u){if(!u)return;let d=[Qr(u.org),...u.aliases||[],...Bx[l]||[]];for(let f of d)f.length>2&&!["kansas","unknown","not available"].includes(f)&&i.set(f,l)}for(let[l,u]of n)(u.aliases||l.startsWith("L")||Bx[l])&&s(l,u);for(let l of e)l.id&&n.has(l.id)&&r.set(l.title.normalize().toLowerCase().trim(),l.id);let o=[...Object.entries(t).flatMap(([l,u])=>[Qr(u[0]),...LA[l]||[]].map(d=>[d,l]))].sort((l,u)=>u[0].length-l[0].length);function c(l,u){let d=n.get(u);d&&(l.item=d,l.id=u,d.reports.push({normalized:l.normalized,lang:l.lang,link:l.link,source:l.source,title:l.title,date:l.date,seen:l.seen}),r.set(l.title.normalize().toLowerCase().trim(),u))}for(let l of[...e].reverse()){if(l.id||l.seeded||l.origin==="filing")continue;let u=l.normalized||l.title,d=Qr(u),f=l.title.normalize().toLowerCase().trim();if(r.has(f)&&ds(n.get(r.get(f)),l)){c(l,r.get(f));continue}if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(d)||/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(d))continue;let h=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(d),p=u.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i),y=u.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0],m=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(y)&&p?p[1]:y).replace(/^(the |a |an )/i,"").trim();if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(d))continue;let g=[...i].filter(([A])=>Qa(d,A)).sort(([A],[P])=>d.indexOf(A)-d.indexOf(P)||P.length-A.length)[0],v=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(d);if(g&&!v){let A=a.get(kx(n.get(g[1]).org));if(A&&ds(A,l,h)){c(l,A.id);continue}let P=n.get(g[1]);if(!A&&ds(P,l,h)){c(l,P.id);continue}}if(l.origin==="search"&&!g&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(l.title)&&!Ah.some(A=>A[2]==="Finance"&&A.slice(3).some(P=>d.startsWith(P+" "))))continue;if(h){let A=[...a].find(([P])=>P.length>=5&&Qa(d,P))?.[1];A&&c(l,A.id);continue}if(/\b(?:202[0-5]|201\d)\b/.test(d)&&!/dating back/.test(d))continue;let w=Ah.find(A=>l.target&&A[0]===l.target)||Ah.find(A=>A.slice(3).some(P=>Qa(Qr(m),P)||Qa(d,P)&&/^(?:hackers?|data breach|ransomware)/.test(d))),_=w?.[0]||n.get(g?.[1])?.org||m;if(!w&&(_===l.title||_.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(_)||!/\p{Lu}/u.test(_)))continue;let E=Qr(m),b=o.find(([A])=>A&&Qa(E,A)),x=l.country||w?.[1]||b?.[1]||(/^(?:US|U\.S\.)\s/.test(m)?"US":w?.[1]||n.get(g?.[1])?.c[0]),M=kx(w?_:b&&E.startsWith(b[0]+" ")?E.slice(b[0].length+1):_);if(!M||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(M))continue;let I=l.category||(/ransomware/.test(d)?"Ransomware":/ddos|disrupt|offline/.test(d)?"Disruption":/stole|theft|steal/.test(d)?"Data theft":/breach|leak|expos/.test(d)?"Data breach":"Intrusion"),R=a.get(M)||[...a].find(([A])=>A.length>=5&&Qa(d,A)&&!/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(A))?.[1];if(R&&(!x||!R.c.length||R.c.includes(x))&&!v&&ds(R,l)){!R.c.length&&x&&(R.c=[x]),c(l,R.id);continue}let U="A"+Ox(M)+"-"+Ox(l.link),z={id:U,title:l.title,date:l.date.slice(0,10),org:_,c:x?[x]:[],cat:I,sector:w?.[2]||IA(E),impact:"Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.",coverage:"Feed",confidence:"Automated",evidence:"Automatically grouped by named target and reporting window. "+(x?b?"Country named in the target description.":"Country from the organization directory or target label.":"Target location unresolved."),reports:[],links:[],actor:"Unknown",motive:"Unknown",ai:/\bai (assisted|driven|powered|enabled)\b/.test(d)?"Explicit AI involvement in publisher headline":void 0};n.set(U,z),a.set(M,z),c(l,U)}for(let l of n.values())l.reports.length&&(l.reports.sort((u,d)=>d.date.localeCompare(u.date)),Zp(l))}var Qr,Ah,Bx,LA,Qa,IA,kx,Vx=pe(()=>{Yo();Qr=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9]+/g," ").trim();Ah=[...fs.map(([n,e,...t])=>[n,e,"Finance",n,...t].map((i,r)=>r<3?i:Qr(i)).filter(Boolean)),["OMEGA","CH","Business","omega"],["US Justice Department","US","Government","us justice department","department of justice","doj"],["Redis","US","Technology","redis"],["Booking.com","NL","Technology","booking com"],["1Password","CA","Technology","1password"],["Deloitte","","Business","deloitte"],["Polish energy companies","PL","Energy","polish energy"],["Quest Diagnostics","US","Health","quest diagnostics"],["Konami","JP","Technology","konami"],["Eurostar","GB","Transportation","eurostar"],["Coinbase","US","Finance","coinbase"],["Zenith Bank","NG","Finance","zenith bank"],["Access Bank","NG","Finance","access bank"],["First Bank of Nigeria","NG","Finance","first bank of nigeria"],["Guaranty Trust Bank","NG","Finance","gtbank","guaranty trust bank"],["United Bank for Africa","NG","Finance","united bank for africa"],["MoneyGram","US","Finance","moneygram"],["JPMorgan Chase","US","Finance","jpmorgan","jp morgan chase"],["Bank of America","US","Finance","bank of america"],["HSBC","GB","Finance","hsbc"],["Barclays","GB","Finance","barclays"],["Wells Fargo","US","Finance","wells fargo"],["Deutsche Bank","DE","Finance","deutsche bank"],["Santander","ES","Finance","santander"],["Microsoft","US","Technology","microsoft"],["Google","US","Technology","google"],["Apple","US","Technology","apple"],["Amazon","US","Technology","amazon"],["OpenAI","US","Technology","openai"],["Meta","US","Technology","meta platforms"],["PayPal","US","Finance","paypal"],["Equifax","US","Finance","equifax"],["Capital One","US","Finance","capital one"],["Bank of Canada","CA","Finance","bank of canada"],["Bank of England","GB","Finance","bank of england"]],Bx={L27:["bangladesh bank finds","bb probes 12 banks","banking in bangladesh"],L1:["sompo"],L3:["voya"],L9:["nestle"],L10:["casio","yotpo"],L13:["digicert","barnes and noble"],L20:["dicker data"],L23:["usps","us postal service"],L36:["omaha"],L37:["fidelity uk"],E3830:["moneygram"]},LA={US:["united states","american","u s","us based"],GB:["uk","british","united kingdom","england"],FR:["french"],AU:["australian"],DE:["german"],JP:["japanese"],BR:["brazilian"],CA:["canadian"],PL:["polish"],NL:["dutch"],IT:["italian"],ES:["spanish"],IN:["indian"],KR:["south korean"],UA:["ukrainian"],NG:["nigerian"],SG:["singaporean"],CH:["swiss"],ZA:["south african"]},Qa=(n,e)=>(" "+n+" ").includes(" "+e+" "),IA=n=>/bank|credit union|financial|insurance/.test(n)?"Finance":/hospital|clinic|health|pharma/.test(n)?"Health":/university|school|college/.test(n)?"Education":/government|ministry|city of|council/.test(n)?"Government":/rail|airport|airline/.test(n)?"Transportation":"Unknown",kx=n=>Qr(n).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,"").replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,"")});function Gx(n,e,t,i=[],r={}){let a=new Map(e.map(f=>[Jn(f.link),f]));for(let f of t)a.has(Jn(f.link))&&f.source.includes("Bluesky")||a.set(Jn(f.link),{...f,date:new Date(f.date).toISOString()});let s={title:"BB probes 12 banks after cyberattack reports",source:"The Daily Star",date:"2026-12-23T18:34:07.000Z",link:"https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911"};i.includes(s.link)||a.set(Jn(s.link),s);let o=new Map(e.map((f,h)=>[Jn(f.link),h]));for(let f of i)a.delete(Jn(f));let c=new Map(n.map(f=>[f.id,{...f,coverage:"Archive",reports:[]}]));for(let[f,h,p,y,m,g,v,w,_]of[["H1","Morris worm disrupts early internet research networks","1988-11-02","US universities and research centers",["US"],"Science","A rapidly spreading worm interrupted work on connected academic and government systems.","https://www.fbi.gov/history/cases-and-criminals/morris-worm"],["H2","Melissa virus overwhelms email systems","1999-03-26","Multiple organizations",["US"],"Business","The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.","https://www.fbi.gov/history/cases-and-criminals/melissa-virus"],["H3","Marks & Spencer reports service disruption","2025-04-23","Marks & Spencer",["GB"],"Business","The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.","https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update","2025-04-23"]])c.set(f,{id:f,title:h,date:p,org:y,c:m,sector:g,impact:v,links:[w],reports:[],published:_,coverage:"Archive",cat:"Disruption",actor:"Unknown",motive:"Unknown",confidence:_?"Disclosed":"Reviewed",evidence:_?"Company update":"FBI historical account"});let l=new Map;for(let{articles:f,...h}of Fx){let p=[...f].sort((y,m)=>y.date.localeCompare(m.date))[0];c.set(h.id,{...h,title:p.title,date:p.date.slice(0,10),coverage:"Feed",sector:"Finance",actor:"Unknown",motive:"Unknown",evidence:"Selected bank reporting. Dates reflect the earliest linked publication.",reports:[],links:[]});for(let y of f){let m=Jn(y.link);i.some(g=>Jn(g)===m)||(a.set(m,{...y,seen:a.get(m)?.seen}),l.set(m,h.id))}}let u=new Set([...a.values()].filter(f=>!f.link.includes("news.google.com/")).map(f=>f.source+"|"+f.title.toLowerCase())),d=[];for(let f of[...a.values()].sort((h,p)=>p.date.localeCompare(h.date))){if(f.origin==="search"&&!l.has(Jn(f.link))&&u.has(f.source+"|"+f.title.toLowerCase()))continue;let h=o.get(Jn(f.link)),p=DA.find(g=>g[0].includes(h)),y=l.get(Jn(f.link))||(h===35?"E3830":"");if(p){let[g,v,w,_,E,b,x="Reported",M,I]=p;y="L"+g[0],c.has(y)||c.set(y,{id:y,org:v,c:w?[w]:[],sector:_,cat:E,impact:b,confidence:x,ai:M,records:I,title:f.title,date:f.date.slice(0,10),coverage:"Feed",evidence:"Editorial classification from attributed reporting. Location refers to organization or named target.",reports:[],links:[],actor:"Unknown",motive:"Unknown"})}let m=c.get(y);m&&m.reports.push(f),d.push({...f,id:y,item:m,seeded:h!==void 0})}zx(c,d,r);for(let[f,h]of c)f.startsWith("B_")&&!h.reports.length&&c.delete(f);return{all:[...c.values()],news:d}}var DA,Hx=pe(()=>{Ux();Vx();DA=[[[0],"Aerospace and defense firms","US","Defence industry","Campaign","A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.","Reported","AI-assisted campaign in SecurityWeek headline"],[[1,19,30],"Sompo","JP","Finance","Data breach","A supplier breach may have put insurance customer information at risk.","Reported","","Up to 27.57 million at risk"],[[3,16],"Voya Financial","US","Finance","Data breach","The company disclosed a breach involving financial advisors.","Disclosed"],[[5],"Yazio","DE","Technology","Data breach","A nutrition app reportedly lost control of user information.","Reported","","26.5 million users"],[[9],"Nestl\xE9","CH","Business","Data breach","The report describes exposure of email addresses.","Reported","","1 million addresses"],[[10],"Casio","JP","Business","Data breach","Casio says a breach at its provider Yotpo exposed customer information.","Disclosed","","1.35 million records"],[[12],"W3C","","Technology","Data breach","The standards body reset account passwords after unauthorized access.","Disclosed"],[[13],"DigiCert and Barnes & Noble","US","Business","Data theft","Compromised websites put payment card information at risk. Theft totals remain unclear."],[[15],"itch.io","US","Technology","Data breach","The game marketplace disclosed exposure affecting early adopters.","Disclosed"],[[20],"Dicker Data","AU","Technology","Intrusion","A report describes unauthorized access to cloud partner environments."],[[23,34],"USPS","US","Transportation","Intrusion","USPS acknowledged an attack. The reported theft remains a separate claim.","Disclosed"],[[25],"Jacksonville University","US","Education","Data theft","Qilin reportedly published documents with personal information about students and families.","Claim"],[[26],"Total Waste Solutions","BE","Business","Intrusion","A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear."],[[27],"Banks in Bangladesh","BD","Finance","Disruption","Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank."],[[28],"Allstate","US","Finance","Intrusion","Reporting examines staffing changes preceding an incident. A causal connection is unproven."],[[29],"CloudSEK","IN","Technology","Data theft","WhiteArmor claims it took company data. Independent confirmation is pending.","Claim"],[[31],"Kansas","US","Government","Disruption","Kansas declared a disaster in response to a cyberattack."],[[32],"Ivanti","US","Technology","Disruption","The provider halted IT service management cloud services following an attack.","Reported","DataBreaches describes the attack as AI-driven"],[[36],"City of Omaha","US","Government","Ransomware","Omaha acknowledged a ransomware incident amid state emergency declarations.","Disclosed"],[[37],"Fidelity UK","GB","Finance","Data breach","A UK investment platform reported a breach.","Disclosed"],[[39],"French accounting software provider","FR","Technology","Intrusion","Bank account testing was reported after a provider was attacked."]]});var Eh,Wx=pe(()=>{Eh=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var Ch,qx=pe(()=>{Ch=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]});var Rh,Xx=pe(()=>{Rh=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var Ph,Yx=pe(()=>{Ph=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var Lh,Zx=pe(()=>{Lh=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]]});var Ih,Jx=pe(()=>{Ih=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]]});var Dh,jx=pe(()=>{Dh=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]]});var Nh,$x=pe(()=>{Nh=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]});var Uh,Kx=pe(()=>{Uh=[["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M12 9a4.17 4.17 0 0 1-3 4"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["path",{d:"M6 18a4 4 0 0 1-2-7.465"}],["path",{d:"M6.004 5.125a4 4 0 0 0-2.526 5.77"}],["path",{d:"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"}],["circle",{cx:"16",cy:"13",r:".5",fill:"currentColor"}],["circle",{cx:"18",cy:"3",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"21",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"8",r:".5",fill:"currentColor"}]]});var Du,Qx=pe(()=>{Du=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]]});var Fh,ev=pe(()=>{Fh=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]]});var Bh,tv=pe(()=>{Bh=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M8 2v3"}],["path",{d:"M17 13h-6"}],["path",{d:"M13 17H7"}],["path",{d:"M7 13h.01"}],["path",{d:"M17 17h.01"}]]});var kh,nv=pe(()=>{kh=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]]});var Oh,iv=pe(()=>{Oh=[["path",{d:"m6 9 6 6 6-6"}]]});var zh,rv=pe(()=>{zh=[["path",{d:"m9 18 6-6-6-6"}]]});var Vh,av=pe(()=>{Vh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]]});var Gh,sv=pe(()=>{Gh=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]]});var Hh,ov=pe(()=>{Hh=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var Wh,lv=pe(()=>{Wh=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]]});var qh,cv=pe(()=>{qh=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]]});var Nu,uv=pe(()=>{Nu=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]});var Uu,fv=pe(()=>{Uu=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]]});var Xh,dv=pe(()=>{Xh=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]]});var Yh,hv=pe(()=>{Yh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var Lo,pv=pe(()=>{Lo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]]});var Zh,mv=pe(()=>{Zh=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]]});var Jh,gv=pe(()=>{Jh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]});var jh,xv=pe(()=>{jh=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]]});var Fu,vv=pe(()=>{Fu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var $h,yv=pe(()=>{$h=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]]});var Kh,_v=pe(()=>{Kh=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]});var Qh,Sv=pe(()=>{Qh=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]});var ep,Mv=pe(()=>{ep=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]]});var tp,bv=pe(()=>{tp=[["path",{d:"M5 12h14"}]]});var np,wv=pe(()=>{np=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]]});var ip,Tv=pe(()=>{ip=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]});var rp,Av=pe(()=>{rp=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]]});var ap,Ev=pe(()=>{ap=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]]});var sp,Cv=pe(()=>{sp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]]});var op,Rv=pe(()=>{op=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]});var lp,Pv=pe(()=>{lp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]});var cp,Lv=pe(()=>{cp=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var up,Iv=pe(()=>{up=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]]});var Bu,Dv=pe(()=>{Bu=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]]});var ku,Nv=pe(()=>{ku=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]});var fp,Uv=pe(()=>{fp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]});var dp,Fv=pe(()=>{dp=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]]});var hp,Bv=pe(()=>{hp=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]});var pp,kv=pe(()=>{pp=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var mp,Ov=pe(()=>{mp=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]});var gp,zv=pe(()=>{gp=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]});var xp,Vv=pe(()=>{xp=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]]});var vp,Gv=pe(()=>{vp=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]]});var yp,Hv=pe(()=>{yp=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]]});var Ou,Wv=pe(()=>{Ou=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]]});var _p,qv=pe(()=>{_p=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]]});var Sp,Xv=pe(()=>{Sp=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var Mp,Yv=pe(()=>{Mp=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]});var bp,Zv=pe(()=>{bp=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]]});var wp,Jv=pe(()=>{wp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]});var jv=pe(()=>{Wx();qx();Xx();Yx();Zx();Jx();jx();$x();Kx();Qx();ev();tv();nv();iv();rv();av();sv();ov();lv();cv();uv();fv();dv();hv();pv();mv();gv();xv();vv();yv();_v();Sv();Mv();bv();wv();Tv();Av();Ev();Cv();Rv();Pv();Lv();Iv();Dv();Nv();Uv();Fv();Bv();kv();Ov();zv();Vv();Gv();Hv();Wv();qv();Xv();Yv();Zv();Jv();});var hE=Ny(()=>{Qp();tm();df();nm();Yo();_0();cf();Nx();Hx();jv();var NA={Search:pp,ChevronDown:Oh,CalendarDays:Fh,Earth:Nu,Globe:Yh,SlidersHorizontal:yp,Download:qh,Shield:gp,Activity:Eh,Radio:cp,ArrowRight:Rh,ArrowUpRight:Ph,Plus:lp,Minus:tp,Maximize:Qh,Rotate3d:Bu,Mountain:rp,Satellite:dp,RotateCcw:fp,Info:Jh,Layers:Fu,Building2:Du,X:wp,ChevronRight:zh,Sparkles:Ou,Share2:mp,MapPin:Kh,ChartNoAxesCombined:kh,Landmark:jh,Newspaper:ap,Telescope:_p,BrainCircuit:Uh,AllTime:Zh,ArrowLeft:Ch,Clock:Vh,CalendarRange:Bh,MapPinOff:$h,ScanEye:hp,Box:Nh,Bell:Lh,History:ku,Volume2:Mp,VolumeX:bp,Play:op,Pause:sp,MessagesSquare:ep,Bookmark:Dh,BookmarkCheck:Ih,Fingerprint:Uu,Coins:Hh,Terminal:Sp,Code:Gh,MonitorPlay:np,Command:Wh,Rewind:up,SkipBack:xp,SkipForward:vp,Grid3X3:Lo,Flame:Xh,Moon:ip},Ae=n=>document.querySelector(n),At=(n,e)=>Ae(n).innerHTML=e,le=n=>String(n??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Ke=(n,e=17)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NA[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")}</svg>`,et=(n,e,t="",i="")=>`<button data-a="${le(n)}" class="${t}" ${i?'title="'+le(i)+'" aria-label="'+le(i)+'"':""}>${e}</button>`,st=(n,e,t,i="",r="")=>'<button data-a="'+le(n)+'" class="tool '+i+'" aria-label="'+le(t)+'" data-hint="'+le(t)+'">'+Ke(e,20)+r+"</button>",Cp=["Overview","Incidents","Analytics","Insights","News","Outlook"],ia="2022-11-30",Io=n=>new Date(n).toISOString().slice(0,10),vr=()=>Io(Date.now()),rs=n=>Io(Date.now()-864e5*n),Ie={start:ia,...Object.fromEntries(new URLSearchParams(location.search))},Pt=Cp.includes(Ie.view)?Ie.view:Cp[0],jn=0,Vu="Newest",Up=0,Ri=!1,pt=()=>{},Ht={},tn=[],Qu=[],Dt=[],Hu=[],Ki={},Kt="Incidents",Zi=!1;delete Ie.view;Kt=Ie.metric==="Reports"?"Reports":"Incidents";delete Ie.metric;Ie.start&&!/^\d{4}-\d{2}-\d{2}$/.test(Ie.start)&&(Ie.start=ia);Ie.end&&!/^\d{4}-\d{2}-\d{2}$/.test(Ie.end)&&(Ie.end="");var Mn=n=>n.toLocaleString("en-US"),ef=n=>`<time tabindex="0" data-time="${le(n)}" title="${le(new Date(n).toString()+" \xB7 "+new Date(n).toUTCString())}">${ay(n)}</time>`;function ay(n){let e=Math.max(0,Math.floor((Date.now()-Date.parse(n))/6e4));return e<1?"Just now":e<60?e+" min ago":e<1440?Math.floor(e/60)+" hr ago":Math.floor(e/1440)+" days ago"}var yr={country:"Country",region:"Region",sector:"Sector",cat:"Attack type",actor:"Actor type",motive:"Motive",ai:"AI involvement",confidence:"Confidence",coverage:"Coverage"},ra=n=>[...new Set(n)].sort(),UA=async n=>{let e=await fetch(n,{signal:AbortSignal.timeout(25e3)});if(!e.ok)throw Error();return e.json()},qt=n=>Rn[n]?.[0]||"Unlocated",FA=n=>Rn[n]?String.fromCodePoint(...[...n].map(e=>127397+e.charCodeAt(0))):"\u25CC",Rn,Fp,sy,Qi=n=>n.c.map(qt).join(", ")||"Unlocated",Rp=n=>Kt==="Reports"?n.reports.length:1,Fo=n=>n.reduce((e,t)=>e+Rp(t),0);function Wu(n,e=Dt){let t={};for(let i of e)for(let r of n==="country"?i.c:[i[n]])Rp(i)&&(t[r]=(t[r]||0)+Rp(i));return t}var oy=n=>Object.entries(n).sort((e,t)=>t[1]-e[1]);function $v(n,e,t=!1){if(e.banks&&!an(n)||!t&&(e.start&&n.date<e.start||e.end&&(!n.date||n.date>e.end))||e.q&&!t&&!n.search.includes(e.q.toLowerCase()))return!1;for(let i in yr)if(e[i]){if(i==="country"){if(e[i]==="??"?n.c.length:!n.c.includes(e[i]))return!1}else if(i==="region"){if(!n.c.some(r=>Rn[r]?.[1]===e[i]))return!1}else if(i==="ai"){if(!!n.ai!=(e.ai==="Explicit"))return!1}else if(e[i]!==n[i])return!1}return!0}function Pp(n){Pt==="Overview"&&(n={...n,banks:"1"});let e=new Set,t=new Map;return Hu=Qu.filter(i=>n.start&&i.date.slice(0,10)<n.start||n.end&&i.date.slice(0,10)>n.end||n.q&&!(i.title+" "+i.source+" "+(i.item?.search||"")).toLowerCase().includes(n.q.toLowerCase())||(i.item?!$v(i.item,n,!0):n.banks||Object.keys(yr).some(r=>n[r]))?!1:(i.item&&(e.add(i.id),t.has(i.id)||t.set(i.id,[]),t.get(i.id).push(i)),!0)),tn.filter(i=>i.coverage==="Feed"||Kt==="Reports"?e.has(i.id):$v(i,n)).map(i=>({...i,reports:t.get(i.id)||[]}))}function ly(){let n=tn.filter(f=>an(f)&&f.date),e=Dt.filter(an),t=lf(n),i={},r=new Map,a=0,s=0;for(let f of e){if(f.money){let[h,p]=f.money;i[h]=(i[h]||0)+p}f.recordCount>0&&(a+=f.recordCount,s++),Qt(f)&&r.set(Qt(f),(r.get(Qt(f))||0)+1)}let o=Object.entries(i).map(([f,h])=>le(f)+" "+Mn(h)).join(" \xB7 "),c=(f,h,p)=>"<div><small>"+f+"</small><strong>"+h+"</strong><small>"+p+"</small></div>",l=t.periods.map(([f,h,p])=>c(f+" days",Mn(h),Mn(p)+" in prior "+f+" days")).join(""),u=t.warning?"Elevated reporting volume":"48-hour reporting volume",d=[...r].sort((f,h)=>h[1]-f[1]).slice(0,4).map(([f,h])=>le(f)+" \xD7 "+h).join(" \xB7 ");return'<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+et("go:Outlook",Ke("Telescope")+" Forecast","chip")+st("method","Info","Calculation details")+'</div></div><div class="metrics">'+l+'</div><div class="signal '+(t.warning?"high":"")+'">'+Ke("Activity")+"<span><b>"+u+"</b> \xB7 "+t.recent+" distinct incidents \xB7 "+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+c("Reported amounts",o||"Unknown","Includes provisional amounts before recovery")+c("Exposed records",s?Mn(a):"Unknown",s+" incidents with exact record counts")+c("Explicit AI mentions",e.filter(f=>f.ai).length,"Linked bank incidents")+"</div><small>Named groups in reports \xB7 "+(d||"None identified")+"</small></section>"}function BA(n){let e=[...Fp.map(r=>({...r,coverage:"Archive",reports:[]})),...n.history.map(r=>({...r,reports:[]})),...n.events.map(r=>({...r,reports:[]}))],t=new Map(e.map(r=>[r.id,r])),i=n.articles.map(r=>{let a=t.get(r.id);return a&&a.reports.push(r),{...r,item:a}});return{all:e,news:i}}function cy(){({all:tn,news:Qu}=Ht.intel?.version===2?BA(Ht.intel):Gx(Fp,sy,Ht.rows||[],Ht.withdrawn,Rn));for(let n of tn)an(n)&&Object.assign(n,jp(n));$u();for(let n of tn)n.search=[n.title,n.org,n.impact,n.cat,n.sector,n.actor,Qi(n),n.id,...n.reports.map(e=>e.title+" "+e.source)].join(" ").toLowerCase()}var _r=!1,tf=matchMedia("(prefers-reduced-motion: reduce)").matches,na=!1,ta,ts=!1,zu,Kv,as,ns,zn=[],Ci=0,Sr=document.createElement("div");Sr.id="arrival";Sr.setAttribute("role","status");document.body.append(Sr);function uy(){if(!(!ts||!ta))for(let[n,e]of[587,880].entries()){let t=ta.createOscillator(),i=ta.createGain(),r=ta.currentTime+n*.12;t.frequency.value=e,t.connect(i).connect(ta.destination),i.gain.setValueAtTime(.001,r),i.gain.exponentialRampToValueAtTime(.064,r+.025),i.gain.exponentialRampToValueAtTime(.001,r+.36),t.start(r),t.stop(r+.4)}}function kA(n){let e=n.filter(t=>t.date&&!zu?.has(t.id)&&Date.now()-Date.parse(t.date)<864e5);if(zu&&e.length){let t=e.find(i=>Zu(i.item))||e[0];Sr.innerHTML=et("arrival:"+t.id,Ke("Bell")+"<span>"+(Zu(t.item)?"Watchlist alert":"New bank incident")+"<br><b>"+le(t.item.org)+" \xB7 "+le(Qi(t.item))+"</b></span>"+Ke("ArrowRight"))+st("dismiss","X","Dismiss"),clearTimeout(Kv),Kv=setTimeout(()=>Sr.replaceChildren(),9e3),uy()}zu=new Set([...zu||[],...n.map(t=>t.id)])}function Do(n,e=[]){if(n){if(clearTimeout(as),!an(n)||!Rn[n.c[0]]||Ae("#detail").open||(Pi(),(Pt!=="Overview"||!Dt.some(t=>t.id===n.id))&&(Pt="Overview",Kt="Incidents",li({start:""},!0)),document.fullscreenElement||Ae("#middle").scrollIntoView({block:"center",behavior:"instant"}),Ri=!1,pt("spin",!1),la(),pt("fly",n.c[0]),tf))return sa(n,e);as=setTimeout(()=>sa(n,e),780)}}function Pi(){clearInterval(ns),ns=null;let n=Ae('[data-a="replay"]');n&&(n.innerHTML=Ke("Play"),n.dataset.hint="Play timeline",n.setAttribute("aria-label",n.dataset.hint))}function fy(){return _r=!1,zn=Dt.filter(n=>n.date&&Rn[n.c[0]]).sort((n,e)=>n.date.localeCompare(e.date)),Ci=0,zn.length?'<div class="replay"><div class="transport">'+st("rewind","Rewind","Rewind")+st("prevEvent","SkipBack","Previous incident")+st("replay","Play","Play timeline")+st("nextEvent","SkipForward","Next incident")+et("speed",ea+"\xD7","pace","Playback speed")+'</div><input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(zn.length-1)+'" value="0"><button data-a="event" id="event">'+le(zn[0].date+" \xB7 "+zn[0].org)+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay \xD7</button></div>':""}function qu(n){Ci=n,_r=!0;let e=zn[n],t=zn.slice(0,n+1),i={};for(let r of t)for(let a of r.c)i[a]=(i[a]||0)+1;pt("data",i),pt("recent",new Set(e.c)),pt("banks",{only:!0,pins:new Map(Object.keys(i).map(r=>[r,cs(t.filter(a=>a.c.includes(r)).at(-1))+" \xB7 "+qt(r)]))}),Ae("#returnLive").hidden=!1,Ae("#scrub").value=n,Ae("#event").textContent=e.date+" \xB7 "+e.org,pt("fly",e.c[0]),pt("links",wy(e))}function OA(){let n=Dt.filter(e=>e.loss||e.records).sort((e,t)=>t.date.localeCompare(e.date));return n.length?'<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident \xB7 estimates may change</small>'+n.map(e=>et("detail:"+e.id,"<b>"+le(e.org)+"</b><span>"+le([e.loss,e.records].filter(Boolean).join(" \xB7 "))+"</span>"+Ke("ChevronRight"))).join("")+"</section>":""}function zA(){if(tf)return;let n=Ae("#hub .metrics strong");if(!n)return;let e=n.textContent,t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/640));n.textContent=e.replace(/[0-9,]+/g,s=>Mn(Math.round(Number(s.replaceAll(",",""))*(1-(1-a)**4)))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}function VA(){let n=Ae("#summary .big"),e=Fo(Dt);if(tf||!n||!e)return;let t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/550));n.textContent=Mn(Math.round(e*(1-(1-a)**3))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var $n=()=>tn.filter(an).sort(hs),nf=[["analyst","MessagesSquare","Incident analyst"],["watch","Bookmark","Watchlist"],["groups","Fingerprint","Threat groups"],["finance","Coins","Financial impact"],["compare","CalendarRange","Compare periods"],["console","Terminal","Processing terminal"],["api","Code","Developer API"],["room","MonitorPlay","War room"],["palette","Command","Commands \xB7 \u2318 K"]],GA=nf.filter(([n])=>n!=="analyst").map(([n,e,t])=>st("hub:"+n,e,t)).join(""),zt=document.createElement("dialog");zt.id="hub";document.body.append(zt);var Oo="",pn=new Set,$i=[],is=[],No="",ci=!1,ea=1,Uo,Xu,mn=[],Yu=0,Ji=!1;try{pn=new Set(JSON.parse(localStorage.watchBanks||"[]"))}catch{}var Zu=n=>pn.has("bank|"+n.org)||n.c.some(e=>pn.has("country|"+qt(e)))||!!Qt(n)&&pn.has("group|"+Qt(n)),Bp=n=>st("follow:"+encodeURIComponent(n),pn.has(n)?"BookmarkCheck":"Bookmark",(pn.has(n)?"Unfollow ":"Follow ")+n.split("|")[1],pn.has(n)?"on":""),oa=n=>Er(n)?.slice(0,10)||"Undated",dy=n=>{let e=Ko[n.id]||Ko[$n().find(t=>t.org===n.org&&Ko[t.id])?.id];return e?'<img width="30" height="30" class="insignia" src="/marks/'+le(e[0])+'" alt="'+le(n.org)+' site icon">':Ke("Landmark",21)},rf=n=>et("detail:"+n.id,dy(n)+"<span><b>"+le(n.org)+"</b><small>"+le(oa(n)+" \xB7 "+n.cat+" \xB7 "+Qi(n))+"</small></span>"+Ke("ChevronRight"),"case"),zo=n=>n.map(rf).join("")||'<p class="muted">No incidents in this selection.</p>',Qv=Object.fromEntries(nf.map(([n,,e])=>[n,e]));function hy(){let n=$o($n());return et("hub:index",'<span class="dial" style="--score:'+n.score+'%"><b>'+n.score+"</b></span><span><small>THREAT INDEX</small><strong>"+n.label+"</strong><small>7 days \xB7 Worldwide</small></span>"+Ke("ChevronRight"),"indexBadge","How the threat index works")}function HA(){let n=$o($n());return hy()+"<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>"+["Frequency \xB7 4 per incident, up to 40","Reach \xB7 5 per country, up to 25","Severity \xB7 5 per disruption, theft or ransomware incident, up to 20","Impact \xB7 5 per quantified monetary or record loss, up to 15"].map((e,t)=>'<div class="split"><span>'+e+"</span><strong>+"+n.factors[t]+"</strong></div>").join("")+"<p>0\u201320 Minimal \xB7 21\u201340 Guarded \xB7 41\u201360 Elevated \xB7 61\u201380 Severe \xB7 81\u2013100 Critical</p><p>"+n.single+" of "+n.week.length+" incidents have only one linked report. Publication delays and missing figures can lower the score.</p>"+zo(n.week)}function WA(n){let e=$n().filter(a=>a.org===n.org&&n.org!=="Not available"&&a.c.some(s=>n.c.includes(s))),t=Qt(n),i={E2773:"China \u2194 United States \xB7 ICBC and its affected US operations",E752:"Vietnam \u2194 Philippines \xB7 banks named in the same campaign"}[n.id],r=e.length?e:[n];return'<section class="profile"><div class="line">'+dy(n)+"<b>"+le(n.org)+"</b>"+(n.org==="Not available"?"":Bp("bank|"+n.org))+st("ask:"+n.id,"MessagesSquare","Ask about this incident")+'</div><div class="tags">'+n.c.map(a=>et("follow:"+encodeURIComponent("country|"+qt(a)),Ke(pn.has("country|"+qt(a))?"BookmarkCheck":"Bookmark",14)+" "+le(qt(a)),"chip")).join("")+(t?et("group:"+encodeURIComponent(t),Ke("Fingerprint")+" "+le(t),"chip"):"")+(Gn[n.c[0]]?et("city:"+n.c[0],Ke("MapPin")+" "+le(Gn[n.c[0]][0])+" \xB7 capital","chip"):"")+"</div>"+(i?"<small>"+le(i)+"</small>":"")+"<p>"+le(n.impact)+"</p><details><summary>Incident history \xB7 "+r.length+" &nbsp; / &nbsp; Linked reports \xB7 "+r.reduce((a,s)=>a+s.reports.length,0)+"</summary>"+r.map(a=>rf(a)+a.reports.map(s=>'<div class="ref">'+le(s.date.slice(0,10))+" \xB7 "+gn(s.link,s.source)+"<br>"+le(s.title)+"</div>").join("")).join("")+"</details></section>"}function qA(){let n=$n(),e=Jo(n);return'<div class="eyebrow">All recorded periods \xB7 Gross figures</div><div class="metrics">'+[["Reported estimates",Ar(e.reported)],["Documented thefts",Ar(e.stolen)],["Returned funds",Ar(e.returned)],["Exact record counts",e.records?Mn(e.records):"Unknown"],["Bank targets",Mn(new Set(n.map(i=>i.org)).size)],["Countries",new Set(n.flatMap(i=>i.c)).size]].map(([i,r])=>"<div><small>"+i+"</small><strong>"+r+"</strong></div>").join("")+"</div><p>Amounts use their original currencies. Initial estimates can change. The theft figure uses the Bangladesh and Cosmos Bank cases. The reported return to the BCCI is separate from frozen funds. No estimates are added to documented thefts. Record totals exclude customer counts.</p>"+zo(n.filter(i=>i.money||i.recordCount||["E842","E1144"].includes(i.id)))+gn("https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/","Source for the BCCI recovery")}function XA(n){let e=$n().filter(r=>Qt(r)),t=ra(e.map(Qt));if(!n)return"<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>"+t.map(r=>et("group:"+encodeURIComponent(r),Ke("Fingerprint")+"<span><b>"+le(r)+"</b><small>"+e.filter(a=>Qt(a)===r).length+" linked incidents</small></span>"+Ke("ChevronRight"),"case")).join("");let i=e.filter(r=>Qt(r)===n);return'<div class="line">'+st("hub:groups","ArrowLeft","All groups")+"<h3>"+le(n)+"</h3>"+Bp("group|"+n)+"</div><p>"+le(uf[n]?"Also referenced as "+uf[n]+" \xB7 ":"")+le(ra(i.flatMap(r=>r.c.map(qt))).join(", "))+"</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>"+i.map(r=>rf(r)+"<p>"+le(r.title)+" \xB7 "+le(r.confidence)+"</p>"+gn(ff(r),"Evidence")).join("")}function YA(){let n=$n();return'<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+[...ra(n.filter(t=>t.org!=="Not available").map(t=>"bank|"+t.org)),...ra(n.flatMap(t=>t.c.map(i=>"country|"+qt(i)))),...ra(n.filter(Qt).map(t=>"group|"+Qt(t)))].filter(t=>!pn.has(t)).map(t=>'<option value="'+le(t)+'">'+le(t.replace("|"," \xB7 "))+"</option>").join("")+"</select>"+st("addWatch","Plus","Follow selection")+'</div><div class="tags">'+[...pn].map(t=>et("follow:"+encodeURIComponent(t),le(t.split("|")[1])+" \xD7","chip")).join("")+"</div>"+zo(n.filter(Zu))}function py(){let n=Ht.runs||[];return'<div class="line"><div class="eyebrow">Cloudflare \xB7 UTC \xB7 Last 24 checks</div>'+st("poll","RotateCcw","Refresh log")+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(n.map(e=>"<section><div><time>"+le(e.at.slice(11,19))+"</time> IMPORT &nbsp; "+Number(e.count)+" read \xB7 "+Number(e.added)+" new"+(e.revised!=null?" \xB7 "+e.revised+" revised":"")+"</div>"+(e.events||[]).map(t=>et("detail:"+t.id,"\u21B3 "+le(t.kind+" \xB7 "+t.org+" \xB7 "+t.count),"link")).join("")+(e.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+le(e.errors.join(" \xB7 "))+"</div>":"")+"</section>").join("")||"Waiting for an import log.")+"</div>"}function ZA(){return'<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(n=>"<fieldset><legend>Period "+(n?"B":"A")+'</legend><input aria-label="Start '+n+'" type="date" value="'+rs(29+30*n)+'"><input aria-label="End '+n+'" type="date" value="'+rs(30*n)+'"><div></div></fieldset>').join("")+'</div><p id="delta"></p>'}function my(){let n=[];for(let e of zt.querySelectorAll("fieldset")){let[t,i]=[...e.querySelectorAll("input")].map(s=>s.value),r=t&&i&&t<=i,a=$n().filter(s=>Er(s)&&oa(s)>=t&&oa(s)<=i);e.querySelector("div").innerHTML=r?"<strong>"+a.length+" incidents</strong><small>"+new Set(a.flatMap(s=>s.c)).size+" countries \xB7 "+a.filter(s=>s.ai).length+" AI mentions</small>"+zo(a):"Select a valid range.",n.push(r?a.length:null)}Ae("#delta").textContent=n.includes(null)?"":"A minus B \xB7 "+(n[0]-n[1])+" incidents"}function JA(){return'<input type="search" id="commands" placeholder="Find a command, bank or country\u2026" aria-label="Find a command"><div id="results"></div>'}function gy(n=""){let e=t=>t.toLowerCase().includes(n.toLowerCase());At("#results",[...nf.slice(0,-1),["index","Activity","Threat index"]].filter(t=>e(t[2])).map(([t,i,r])=>et("hub:"+t,Ke(i)+" "+r,"case")).join("")+$n().filter(t=>e(t.org+" "+Qi(t))).map(rf).join(""))}var jA=()=>"<p>Public feed \xB7 bank incident metadata and source links. Excludes archive text and publisher articles. Cite the original publishers and check reuse permissions.</p><pre>GET /api/v1/incidents?country=IN&amp;limit=5</pre><p>Optional parameters include country (two-letter code), since (YYYY-MM-DD) and limit (1\u2013100, defaults to 50). Results include a global index and matching incident IDs, banks, categories, dates, assessments and source links. Expect HTTP 429 above 60 requests per IP per minute.</p>"+gn("https://bankruptdotexe.xyz/api/v1/incidents","Explore live JSON")+" \xB7 "+gn("https://github.com/Zelvf/bankrupt.exe/blob/main/API.md","API guide");function ji(n,e=""){if(n==="room")return xy();Pi(),clearTimeout(as),Ae("#detail").open&&Ae("#detail").close(),Ho(),Oo=n,zt.classList.toggle("chatPanel",n==="analyst"),zt.setAttribute("closedby",n==="analyst"?"any":"closerequest"),zt.setAttribute("aria-label",Qv[n]||"Bankrupt Threat Index");let t=document.fullscreenElement||document.body;zt.parentElement!==t&&t.append(zt),zt.innerHTML='<div class="line"><h2>'+Ke(nf.find(i=>i[0]===n)?.[1]||"Activity",20)+" "+le(Qv[n]||"Bankrupt Threat Index")+"</h2>"+st("close","X","Close panel")+'</div><section class="inside">'+{index:HA,console:py,groups:()=>XA(e),watch:YA,finance:qA,compare:ZA,palette:JA,api:jA,analyst:$A}[n]()+"</section>",zt.open||zt.showModal(),zt.scrollTop=0,n==="palette"&&(gy(),Ae("#commands").focus()),n==="compare"&&my(),n==="finance"&&zA(),n==="analyst"&&Bo()}function ey(n,e){if(n){pn.has(n)?pn.delete(n):pn.add(n);try{localStorage.watchBanks=JSON.stringify([...pn])}catch{}if(zt.open&&Oo==="watch")return ji("watch");e.classList.contains("chip")?e.querySelector("svg").outerHTML=Ke(pn.has(n)?"BookmarkCheck":"Bookmark",14):e.outerHTML=Bp(n)}}var Gu=!1;function $A(){return Gu=!!Ht.chatEnabled,`<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${["Daily forecast","Banks attacked this week","Reported losses","Which threat groups?"].map(n=>et("prompt",n,"chip")).join("")}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident\u2026" aria-label="Incident question" ${Gu?"":'aria-describedby="chatOffline"'}>${st("submitQuestion","ArrowRight","Send question")}</form>
 ${Gu?"":'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${et("clearChat","Clear conversation","link")}`}function KA(){Ae("#discussion")&&(Ae("#discussion").scrollTop=Ae("#discussion").scrollHeight)}function Bo(){!zt.open||Oo!=="analyst"||(At("#discussion",$i.join("")+(ci?"<small>Reading incident evidence\u2026</small>":"")),Ae("#starters").hidden=!!$i.length,Ae('[data-a="clearChat"]').hidden=!$i.length||ci,Ae("#ask button").disabled=ci,Ae("#question").disabled=ci,ci||Ae("#question").focus({preventScroll:!0}),KA())}async function Lp(n,e){if(ci||!n.trim())return;let t=Kp(n),i=t?kp():null,{intro:r,found:a}=t?{found:[]}:e?{intro:"Selected incident \xB7 "+oa(e),found:[e]}:em($n(),n,Rn,is),s=a.slice(0,6);is=s.map(u=>u.id),$i.push('<p class="question">'+le(n)+"</p>"),ci=!0,Ae("#question").value="",Bo();let o="",c="";if(Gu&&Ht.chatEnabled&&(s.length||t&&!i.reason))try{let u=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:n,previous:No,ids:is}),signal:AbortSignal.timeout(35e3)});if(u.ok){let d=await u.json();o=d.answer,t&&d.forecast&&(i=d.forecast)}else c=u.status===429?"Chat rate limit reached. Try again in a minute.":"AI unavailable. Showing linked evidence."}catch{c="AI unavailable. Showing linked evidence."}No=o&&!t?n:"";let l=t?et("showForecast","View forecast and data \u2197","link"):s.map((u,d)=>'<div class="source">'+et("detail:"+u.id,"["+(d+1)+"] "+le(u.org)+" \xB7 "+le(oa(u)),"link")+gn(ff(u),"Source")+"</div>"+(o?"":"<small>"+le([u.cat,Qt(u),u.impact,u.loss,u.records].filter(Boolean).join(" \xB7 "))+"</small>")).join("");$i.push('<div class="answer"><b>'+le(t?nE(i):r)+"</b><p>"+le(o||c)+"</p>"+l+"</div>"),$i=$i.slice(-16),ci=!1,Bo()}zt.onkeydown=n=>{n.target.id==="commands"&&n.key==="Enter"&&(n.preventDefault(),Ae("#results button")?.click())};zt.onsubmit=n=>{n.preventDefault(),n.target.id==="ask"&&Lp(Ae("#question").value)};function af(){if(!mn.length)return ss();if(Ji)return;let n=mn[Yu++%mn.length];Xu?.();let e=$o($n());pt("spin",!1),pt("fly",n.c[0]),At("#roomPanel",'<div class="eyebrow">Monitoring \xB7 '+String((Yu-1)%mn.length+1).padStart(2,"0")+" / "+mn.length+"</div><h2>"+le(n.org)+'</h2><div class="muted">'+le(Qi(n)+" \xB7 "+oa(n))+'</div><section class="model"><div id="roomModel"></div></section><strong>'+le(n.cat)+" \xB7 "+le(n.confidence)+"</strong><p>"+le(n.impact)+"</p>"+et("roomCase:"+n.id,"Inspect report \u2197","link")),At("#roomStats","<strong>"+e.score+" / 100</strong> "+e.label+" \xB7 "+e.week.length+" incidents in 7 days \xB7 "+e.places+" countries"),Xu=Xd(Ae("#roomModel"),cs(n)),clearTimeout(Uo),Uo=setTimeout(()=>{pt("focus",""),pt("spin",!tf),Uo=setTimeout(af,5500)},8500)}function xy(){if(zt.close(),Pi(),clearTimeout(as),Pt!=="Overview"&&es("Overview"),mn=Dt.filter(n=>n.date&&Rn[n.c[0]]).sort(hs).slice(0,12),!mn.length)return Mr("War room","<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>");Yu=0,Ji=!1,Ri=!1,_r=!1,ls(),Ae("#hero").classList.add("war"),document.body.classList.add("presenting"),At("#broadcast",'<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+st("pauseRoom","Pause","Pause tour")+st("nextRoom","ArrowRight","Next incident")+st("endRoom","X","Exit war room")+'</div><aside id="roomPanel"></aside>'),af()}function ss(){clearTimeout(Uo),Xu?.(),Xu=null,mn=[],Ae("#hero").classList.remove("war"),document.body.classList.remove("presenting"),At("#broadcast",""),pt("spin",!1),pt("focus",Ie.country),la()}function vy(){Ji=!Ji,clearTimeout(Uo),pt("spin",!1),Ae('[data-a="pauseRoom"]').outerHTML=st("pauseRoom",Ji?"Play":"Pause",Ji?"Resume tour":"Pause tour"),Ji||(Yu--,af())}function ty(n){if(n)return zt.open&&zt.close(),mn.length&&ss(),sa(n)}function Tp(n){zn.length&&(Pi(),Ri=!1,pt("spin",!1),la(),qu(Math.max(0,Math.min(n,zn.length-1))))}document.addEventListener("keydown",n=>{if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k")return n.preventDefault(),mn.length&&ss(),Ae("#drawer").open&&Ae("#drawer").close(),ji("palette");if(n.key==="Escape"&&mn.length)return ss();if(!(n.target.matches("input,select,textarea,[contenteditable]")||document.querySelector("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(mn.length){n.key===" "&&(n.preventDefault(),vy());return}n.key==="/"&&(n.preventDefault(),Ae("#search").focus()),n.key==="w"&&xy(),n.key==="t"&&ji("console"),n.key==="a"&&ji("analyst")}});var On=Ae("#notifications"),Ju=[],ju=new Set;try{ju=new Set(JSON.parse(localStorage.getItem("bankocalypse.seen")||"[]"))}catch{}function yy(){for(let n of Ju)ju.add(n.id);try{localStorage.setItem("bankocalypse.seen",JSON.stringify([...ju].slice(-200)))}catch{}_y()}function _y(){let n=Ju.filter(t=>!ju.has(t.id)).length,e=Ae("#alertCount");e.hidden=!n,e.textContent=n||"",Ae("#bell").setAttribute("aria-label","Notifications"+(n?", "+n+" unread":""))}function QA(){At("#dock",GA),At("#clock",Ke("Radio",15)+"<time></time>");let n=()=>Ae("#clock time").textContent=new Date().toISOString().slice(11,19)+" UTC";n(),setInterval(n,1e3),At("#right",'<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+Ke("Bell",21)+'<span id="alertCount" hidden></span></button>'+st("export","Download","Export CSV","export")),At("footer",et("method","Data & methodology \xB7 EuRepoC / CC BY-NC 4.0","link")+st("share","Share2","Copy view link")),On.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+Ke("X",18)+'</button></div><div id="alerts"></div>',On.addEventListener("beforetoggle",e=>{e.newState==="open"&&(Ho(),na=!1,$u(),yy())})}function $u(){let n=$p(tn,1/0),t=Jp(tn.filter(an),Rn).map(a=>'<div class="signal high">'+Ke("Activity")+"<span>"+le(a.region)+" \xB7 "+a.recent+" incidents in 48 hours \xB7 prior average "+a.baseline.toFixed(1)+" \xB7 leading type "+le(a.top)+"</span></div>").join("");On.querySelector("#warnings")||Ae("#alerts").insertAdjacentHTML("beforebegin",'<div id="warnings"></div>'),At("#warnings",t+(pn.size?et("hub:watch",Ke("Bookmark",15)+" "+n.filter(a=>Zu(a.item)&&jo(a.item,7)).length+" watchlist incidents \xB7 7 days","watchLink"):"")),Ju=n.slice(0,3),kA(n),At("#noticeTools",st("sound",ts?"Volume2":"VolumeX",ts?"Mute alerts":"Enable alert sound",ts?"on":"")+st("history",na?"Bell":"History",na?"Latest three":"Incident history")),On.querySelector("small").textContent=na?"Bank incident history":"Latest 3 bank incidents worldwide";let i=document.activeElement?.dataset.a,r=On.contains(document.activeElement);At("#alerts",(na?n:Ju).map(a=>Ip(a,a.date?void 0:"Archive \xB7 "+a.item.date,!0)).join("")||"<p>No bank reports available.</p>"),r&&i&&[...On.querySelectorAll("[data-a]")].find(a=>a.dataset.a===i)?.focus({preventScroll:!0}),On.matches(":popover-open")?yy():_y()}async function Vo(){try{let n=await fetch("/api",{headers:{"X-Intel":Ht.intel?.created||"initial"},signal:AbortSignal.timeout(15e3)});if(!n.ok)return;let e=await n.json(),t=e?.forecast?.from!==Ht.forecast?.from||e?.forecast?.reason!==Ht.forecast?.reason;if(e?.unchanged&&(Ht.runs=e.runs,Ht.chatEnabled=e.chatEnabled,Ht.forecast=e.forecast),e?.unchanged&&t&&Pt==="Outlook"&&ko(),e?.unchanged&&t&&Pt==="Overview"&&At("#homeProjection",by()),e?.runs&&zt.open&&Oo==="console"&&(Ht.runs=e.runs,At("#hub .inside",py())),!e||e.unchanged){Pt==="Overview"&&!ns&&!mn.length&&!_r&&ls();return}let i=t||e.intel?.created!==Ht.intel?.created||["rows","posts","withdrawn"].some(r=>JSON.stringify(e[r])!==JSON.stringify(Ht[r]));Ht=e;try{localStorage.desk=JSON.stringify(e)}catch{}i?(cy(),Go(!1),mn.length&&(mn=Dt.filter(r=>r.date&&Rn[r.c[0]]).sort(hs).slice(0,12))):Pt==="Overview"&&!_r&&ls()}catch{}}function li(n,e=!1){Ie={...e?{start:ia}:Ie,...n},jn=0,Go()}var Ap;function Go(n=!0){if(Pi(),clearTimeout(as),Dt=Pp(Ie),Ki=Wu("country"),n){let a=new URLSearchParams({...Ie,view:Pt,metric:Kt});history.replaceState(null,"","?"+a)}At("#nav",Cp.map((a,s)=>st("go:"+a,["Landmark","Shield","ChartNoAxesCombined","BrainCircuit","Newspaper","Telescope"][s],a,Pt===a?"active":"")).join(""));let e=Pt==="Overview",t=Ie.start===ia&&!Ie.end?"AI era":!Ie.start&&!Ie.end?"All time":Ie.start===rs(6)&&!Ie.end?"Last 7 days":Ie.start===rs(29)&&!Ie.end?"Last 30 days":"Custom dates",i=(a,s,o)=>st(a,s,o,"pill"),r=Object.keys(yr).filter(a=>Ie[a]);if((document.activeElement!==Ae("#search")||!Ae("#search"))&&At("#toolbar",`<label class="field">${Ke("Search",19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${e?"Search banks or countries\u2026":"Search incidents or countries\u2026"}" value="${le(Ie.q)}"></label>`+i("dates","CalendarDays",t)+st("alltime","AllTime",t==="All time"?"AI era":"All time",t==="All time"?"on":"")+i("country","Earth",Ie.country?qt(Ie.country):"All locations")+i("cat","Layers",Ie.cat||"Attack types")+(e?st("banklist","Landmark","Browse 3D banks"):st("banks","Landmark",Ie.banks?"Show all sectors":"Banks only",Ie.banks?"on":""))+st("filters","SlidersHorizontal","Filters","solid",'<b class="badge">'+(r.length+(Ie.start||Ie.end?1:0)+(Ie.banks&&!e?1:0))+"</b>")),At("#chips",(!e&&Ie.banks?et("banks","Banks \xD7")+et("banklist",Ke("Landmark")+" Browse 3D banks"):"")+[...r,...Ie.q?["q"]:[],...t==="Custom dates"?["dates"]:[]].map(a=>et("remove:"+a,le(a==="country"?qt(Ie.country):a==="dates"?(Ie.start||"Any")+" \u2013 "+(Ie.end||vr()):Ie[a])+" \xD7")).join("")+(r.length||Ie.q||t==="Custom dates"?et("reset","Reset view"):"")),Ae("#hero").classList.toggle("behind",!e),Ae("#hero").inert=!e,Ae("#below").hidden=!e,Ae("#page").hidden=e,e){ls(),Ap!==Ie.country&&(Ap=Ie.country,pt("focus",Ap));let a=Ie.country?qt(Ie.country):Ie.region||"Bank incidents";At("#summary",`<div class="eyebrow">${Ke("Activity",16)} Bank observatory</div><h1>${le(a)}</h1><div class="big">${Mn(Fo(Dt))}</div><div class="dim">${Kt==="Reports"?"Linked reports":"Reported incidents"}</div><div class="stats">${et("country","<b>"+Object.keys(Ki).length+"</b>"+Ke("Earth",15)+"Countries")}${et("banklist","<b>"+Object.keys(Wu("org")).length+"</b>"+Ke("Landmark",15)+"Targets")}</div>`+et("method",Ke("Info",14)+" "+(t==="AI era"?"Since 30 Nov 2022 \xB7 AI era":"Selected coverage")+"<br>Public reports \xB7 Coverage varies","note")+`<div class="legend"><div class="eyebrow">${Kt} per country</div><div class="scale"></div><div class="line"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div></div>`),VA(),At(".legend",'<div id="homeProjection">'+by()+"</div>"+hy());let s=new Set,o=Dt.filter(l=>l.coverage==="Feed"&&l.reports.length).map(l=>({...l.reports[0],update:l.reports[0].date!==tn.find(u=>u.id===l.id)?.reports.at(-1)?.date,item:l,id:l.id})).sort((l,u)=>u.date.localeCompare(l.date)).slice(0,4);for(let l of o)s.add(l.id);let c=o.map(l=>Ip(l)).concat([...Dt].filter(l=>!s.has(l.id)).sort((l,u)=>u.date.localeCompare(l.date)).slice(0,4-o.length).map(l=>Ip({title:l.title,id:l.id,item:l},l.date)));At("#latest",'<div class="line"><h2>Latest bank reports</h2></div>'+(c.length?c.join(""):aa())+et("allbanks",Ke("ArrowRight",19),"more","View all bank incidents")),At("#below",Dt.length?ly()+OA()+Sy():aa()),la(),Ae("#replaySlot").innerHTML=fy()}else ko()}function Ip(n,e,t=!1){let i=!t&&Ie.country&&n.item?.c.includes(Ie.country)?Ie.country:n.item?.c[0];return et(n.id?"detail:"+n.id:"news:"+Qu.indexOf(n),"<strong>"+(n.item&&an(n.item)?Ke("Landmark",15)+" ":"")+le(n.title)+'</strong><div class="meta">'+(i?FA(i)+" "+le(qt(i)):n.item?"Unlocated":le(n.source?.includes("Bluesky")?"Bluesky post":n.source||"Unlocated"))+" "+(n.update?'<span class="tag">Update</span>':Ku(n.item))+" "+(n.date?ef(n.date):"<small>"+le(e||"Undated")+"</small>")+"</div>","report")}var Ku=n=>'<span class="tag '+(n?.confidence||"")+'">'+(n?.confidence||"News")+"</span>",aa=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+et("clear","Show all time","pill")+"</div>";function la(){At("#tools",st("world","Earth","World \xB7 reset camera and location")+st("plus","Plus","Zoom in")+st("minus","Minus","Zoom out")+st("spin","Rotate3d","Toggle rotation",Ri?"on":"")+st("full","Maximize","Full screen")),At("#modes",["Signals \xB7 solar lighting","Terrain","Satellite \xB7 solar lighting","Wireframe","Incident heatmap","Night lights"].map((n,e)=>st("mode:"+e,["Activity","Mountain","Satellite","Grid3X3","Flame","Moon"][e],n,Up===e?"on":"")).join(""))}function eE(n){let[e,t]=oy(Wu(n))[0]||[],i=Fo(Dt);return t?et("drill:"+n+"="+e,Ke("Sparkles",20)+'<span class="eyebrow">Key insight</span><span><b>'+le(n==="country"?qt(e):e)+"</b> accounts for "+Mn(t)+" of "+Mn(i)+" "+Kt.toLowerCase()+" ("+Math.round(t/i*100)+"%) in this selection. "+(i<20?"Small sample.":n==="sector"?"Public reporting can favor regulated sectors.":"This reflects coverage, not risk.")+"</span>"+Ke("ArrowRight"),"strip"):""}function Sy(){let n=Fo(Dt),e=(f,h)=>'<div class="card"><h2>'+f+"</h2><small>"+Mn(n)+" "+Kt.toLowerCase()+" \xB7 "+le(Ie.start||"All time")+" \u2013 "+le(Ie.end||vr())+"</small>"+h+"</div>";function t(f){let h=oy(Wu(f)).slice(0,6);return h.map(([p,y])=>{let m=f==="country"?qt(p):p;return et(f==="org"?"target:"+encodeURIComponent(p):"set:"+f+"="+p,"<span>"+le(m)+'</span><div><i style="width:'+y/h[0][1]*100+'%"></i></div><small>'+Mn(y)+"</small>","bar",m+" \xB7 "+y+" / "+n)}).join("")||"<p>No country identified.</p>"}let i=Dt.flatMap(f=>Kt==="Reports"?f.reports.map(h=>h.date.slice(0,10)):[f.date]).filter(Boolean).sort(),r=Ie.start||i[0]||vr(),a=Ie.end||vr(),s=(Date.parse(a)-Date.parse(r))/26298e5,o=s>60?4:s>1.5?7:10,c={};for(let f of i)c[f.slice(0,o)]=(c[f.slice(0,o)]||0)+1;let l=new Date(r.slice(0,o)),u="",d=Math.max(1,...Object.values(c));for(let f=0;f<80&&l<=new Date(a);f++){let h=Io(l).slice(0,o),p=Io(l),y=c[h];o===4?l.setUTCFullYear(l.getUTCFullYear()+1):o===7?l.setUTCMonth(l.getUTCMonth()+1):l.setUTCDate(l.getUTCDate()+1);let m=Io(+l-864e5);u+=y?et("range:"+(p<r?r:p)+"="+(m>a?a:m),'<i style="height:'+Math.max(2,y/d*100)+'%"></i>',"column",h+" \xB7 "+y):'<button disabled class="column" title="'+h+' \xB7 No data"></button>'}return'<div class="grid">'+e(Kt+" over time",'<div class="chart">'+u+'</div><div class="line"><small>'+le(r)+"</small><small>"+le(a)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+e("Top countries",t("country"))+(Pt==="Overview"?e("Top bank targets",t("org")):e("Top sectors",t("sector")))+e("Attack types",t("cat"))+e("Actor types",t("actor"))+e("Reported AI involvement",'<div class="big">'+Fo(Dt.filter(f=>f.ai))+"</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>"+et("set:ai=Explicit","See evidence \u2192","link"))+"</div>"}var gn=(n,e)=>{try{let t=new URL(n);if(t.protocol==="https:"&&!t.username&&!t.password)return'<a target="_blank" rel="noopener noreferrer" href="'+le(t.href)+'">'+le(e||t.hostname)+" \u2197</a>"}catch{}return""},os=n=>new Date(n+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),My=n=>os(n.from)+" \u2013 "+os(n.through)+" "+n.through.slice(0,4)+" UTC",kp=()=>Ht.forecast?.from===vr()?Ht.forecast:{reason:"Waiting for the latest worldwide data."};function by(){let n=kp(),e=n.reason?'<span class="fcWait">'+le(n.reason)+"</span>":'<span class="homeNumbers"><span>Today <b>'+n.daily.toFixed(1)+"</b></span><span>7 days <b>\u2248 "+n.estimate+"</b></span></span>";return et("go:Outlook",'<span class="homeForecastTitle">'+Ke("Telescope",16)+" Daily forecast "+Ke("ChevronRight",15)+"</span>"+e+"<small>Worldwide \xB7 Provisional</small>","homeForecast")}var Ep={average:"seven-day average",recent:"exponentially weighted average of the last 14 days",fortnight:"14-day average",weekday:"blend of the last week and four matching weekdays"};function tE(n){let e=n.dayModel?.method||"average",t=n.weekModel?.method||"average";return e===t?"Both estimates use the "+Ep[e]+".":"Daily method \xB7 "+Ep[e]+". Weekly method \xB7 "+Ep[t]+"."}function nE(n){return n.reason?n.reason:"Worldwide \xB7 "+os(n.from)+" UTC \xB7 Today\u2019s projected pace is "+n.daily.toFixed(1)+" newly reported banking incidents per day. About "+n.estimate+" would be reported over seven days ("+My(n)+"). Reporting volume only \xB7 provisional."}function ny(n){let e=n.history||[];return'<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(e.length?"<table><thead><tr><th>Day \xB7 UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+os(t.date)+"</td><td>"+t.estimate.toFixed(1)+"</td><td>"+(t.observed??"No coverage")+"</td></tr>").join("")+"</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>":"<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>")+"</details>"}function iE(){let n=kp();if(n.reason)return'<section class="card forecast"><div class="eyebrow">Worldwide \xB7 Daily forecast</div><p>'+le(n.reason)+"</p>"+ny(n)+"</section>";let e=new Set(n.incidentIds),t=$n().filter(s=>s.coverage==="Feed"&&e.has(s.id)),i=Math.max(...n.days.map(s=>s.count)),r=n.days.map(s=>`<div title="${le(s.date)} \xB7 ${s.count} first reports"><b>${s.count}</b><i style="height:${Math.max(2,86*s.count/i)}px"></i><small>${os(s.date)}${s.active?"":"*"}</small></div>`).join(""),a=n.meanAbsoluteError===null?"There are too few comparable weeks to measure typical error.":"Across "+n.comparisons+" historical comparisons, the average absolute error was "+n.meanAbsoluteError+" incidents per week. This uses today\u2019s snapshot and may include late reports.";return`<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${Ke("Telescope")} Worldwide \xB7 Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today \xB7 ${os(n.from)}</small><div class="fcNumber">${n.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">\u2248 ${n.estimate}</div></div></div>
 <small>${My(n)} \xB7 Includes today</small>
 <p>${tE(n)} Reports can arrive late or in batches.</p>
 <div class="fcAction">${et("explainForecast",Ke("MessagesSquare")+" Explain forecast","fcAsk")}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${r}</div>
 <small>${n.coverage} of 7 days with feed articles \xB7 UTC${n.coverage<7?" \xB7 * No new feed articles":""}</small></div></div>
 <div class="fcFoot"><div><strong>How sensitive is the seven-day average?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${n.omitBusiest}</b> without the busiest day and <b>${n.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${a} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 <details><summary>How the forecast model is chosen</summary><p>We test earlier dates using the data now available for preceding days. We compare a seven-day average with estimates that give more weight to recent days, combine matching weekdays or use a longer window. A switch requires at least 10% lower average absolute error over 14 daily or four weekly comparisons. Late publications can change these comparisons.</p><p>${n.dayModel?.error!=null?"Daily test \xB7 "+n.dayModel.comparisons+" days \xB7 "+n.dayModel.error+" reports average absolute error.":"Too few comparable days to assess daily accuracy."}</p></details>
 ${ny(n)}
 <details><summary>Review supporting incidents (${t.length})</summary>${zo(t)}</details>
 </section>`}var rE=`<div class="card bodycopy"><div class="eyebrow">Scenarios \xB7 outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`;function aE(n){if(n.origin==="filing")return"Regulatory disclosure. The filing alone does not establish a direct attack against the bank.";if(n.normalized)return"Automated summary \xB7 "+n.normalized+" \xB7 source language "+n.lang;if(n.id==="E3830")return"A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.";if(n.item)return n.item.impact;let e=n.title.toLowerCase();return/sentenc|prison|extradit|plead|convict/.test(e)?"A legal development is being tracked separately from the underlying activity. No additional incident is counted.":/patch|vulnerabilit|zero.day|flaw/.test(e)?"Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.":/breach|ransomware|cyberattack|attack|theft/.test(e)?"The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.":"Security news from "+n.source+". The newsroom has not linked this item to a distinct incident."}function ko(){let n="",e="",t=Dt;if(Pt==="Analytics"&&(e=["Incidents","Reports"].map(i=>st("metric:"+i,i==="Incidents"?"Shield":"Newspaper",i,Kt===i?"on":"")).join(""),n=ly()+"<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>"+(t.length?Sy():aa())),Pt==="Insights"&&(n=t.length?["country","sector","cat","actor"].map(i=>eE(i)+"<br>").join("")+"<p>Base period "+le(Ie.start||"All time")+" through "+le(Ie.end||vr())+". See Analytics for worldwide bank activity over comparable time windows.</p>":aa()),Pt==="Outlook"&&(n=iE()+rE),Pt==="Incidents"||Pt==="News"){let i=Pt==="News";i?(e=st("articles","Newspaper","Articles",Zi?"":"on")+st("posts","Radio","Social posts",Zi?"on":""),t=Zi?(Ht.posts||[]).map(r=>({...r,article:Hu.find(a=>a.link===r.link)})).filter(r=>r.article):Hu,n="<p>"+(Zi?"Publisher posts on Bluesky \xB7 same-source links provide context, not independent corroboration.":"Chronological coverage includes unclassified news. Automated incidents are provisional. Several headlines can refer to one incident.")+"</p>"):(e='<select id="sort" aria-label="Sort incidents">'+["Newest","Oldest","Organization"].map(r=>"<option "+(Vu===r?"selected":"")+">"+r+"</option>").join("")+"</select>",t=[...Dt].sort((r,a)=>Vu==="Organization"?r.org.localeCompare(a.org):Vu==="Newest"?a.date.localeCompare(r.date):r.date.localeCompare(a.date)),n="<p>Archive start dates \xB7 feed publication dates \xB7 "+Mn(t.length)+" incidents</p>"),jn=Math.min(jn,Math.max(0,Math.ceil(t.length/12)-1)),n+='<div class="card" style="margin-top:18px">'+t.slice(jn*12,jn*12+12).map(r=>{if(!i)return et("detail:"+r.id,"<small>"+le(r.date||"Undated")+"</small><span>"+le(r.title)+'</span><span class="dim">'+le(r.c.length>1?r.c.length+" countries":Qi(r))+"</span><span>"+Ku(r)+"</span>"+Ke("ChevronRight"),"listrow");let a=r.article||r;return'<article class="story"><div class="meta">'+le(Zi?"@bleepingcomputer.com":a.source)+" \xB7 "+ef(r.date)+" "+Ku(a.item)+"</div><h2>"+le(a.title)+"</h2><p>"+le(aE(a))+"</p>"+gn(r.url||r.link,Zi?"View post":"Read source")+(Zi?gn(a.link,"Related article"):"")+(a.id?et("detail:"+a.id,"Incident details","link"):"")+"</article>"}).join("")+(t.length?'<div class="line" style="margin-top:20px">'+(jn?st("prev","ArrowLeft","Previous"):"<span></span>")+"<small>Page "+(jn+1)+" / "+Math.ceil(t.length/12)+"</small>"+(t.length>12*(jn+1)?st("next","ArrowRight","Next"):"<span></span>")+"</div>":aa())+"</div>"}At("#page",'<div class="line sectionTitle"><h1>'+Pt+'</h1><div class="controls">'+e+"</div></div>"+n)}function Mr(n,e,t=!1){let i=Ae(t?"#drawer":"#detail");document.fullscreenElement&&!document.fullscreenElement.contains(i)&&document.fullscreenElement.append(i),i.innerHTML='<div class="line"><h2>'+le(n)+"</h2>"+et("close",Ke("X",22),"","Close")+"</div>"+e,i.open||i.showModal(),i.scrollTop=0}function wy(n){return{E2773:[["CN","US"]],E752:[["VN","PH"]]}[n.id]||[]}function ls(){if(Pt!=="Overview")return;pt("data",Ki),pt("links",Dt.flatMap(wy)),pt("recent",new Set(Dt.filter(e=>e.coverage==="Feed"&&e.reports.length&&Date.now()-Date.parse(tn.find(t=>t.id===e.id)?.reports.at(-1)?.date)<864e5).flatMap(e=>e.c)));let n=new Map;for(let e of Dt.filter(an).sort((t,i)=>i.date.localeCompare(t.date)))for(let t of e.c)Ki[t]&&(n.has(t)||n.set(t,[]),n.get(t).push(e));pt("banks",{only:!0,pins:new Map([...n].map(([e,t])=>[e,cs(t[0])+" \xB7 "+qt(e)]))})}function sE(n){let e=Dt.filter(t=>an(t)&&(!n||t.c.includes(n))).sort((t,i)=>i.date.localeCompare(t.date));if(e.length===1)return sa(e[0]);Mr(n?"Banks \xB7 "+qt(n):"Bank incidents",e.length?'<div class="options">'+e.map(t=>et("detail:"+t.id,Ke("Landmark")+" "+le(cs(t))+"<br><small>"+le(t.date)+" \xB7 "+le(Qi(t))+"</small>")).join("")+"</div>":aa())}function cs(n){return n.org&&n.org!=="Not available"?n.org.replace(/ and other institutions$/i,""):n.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||"Bank"}var Dp;function Ty(){Dp?.(),Dp=null,Ae("#detail").classList.remove("bankDialog")}Ae("#detail").addEventListener("close",()=>{Ae("#detail").classList.contains("bankDialog")&&pt("focus",Ie.country),Ty()});function sa(n,e=[]){if(!n)return;clearTimeout(as),Ty();let t=n.coverage==="Archive",i=an(n)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[["left","ArrowLeft","Rotate left"],["right","ArrowRight","Rotate right"],["in","Plus","Zoom in"],["out","Minus","Zoom out"],["reset","RotateCcw","Reset view"]].map(([s,o,c])=>'<button data-bank="'+s+'" data-hint="'+c+'" aria-label="'+c+'" class="tool">'+Ke(o)+"</button>").join("")+"</div></section>":"",r=e.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+e.map(s=>'<option value="'+le(s.id)+'" '+(s.id===n.id?"selected":"")+">"+le(cs(s))+" \xB7 "+le(s.date)+"</option>").join("")+"</select></label>":"",a=i?'<aside class="hud"><div class="eyebrow">'+Ke("Landmark")+" "+le(n.c[0]||"\u2014")+"</div><h3>"+le(n.org)+"</h3>"+[n.cat,n.date,n.confidence,n.loss,n.records].filter(Boolean).map(s=>"<div>"+le(s)+"</div>").join("")+"</aside>":"";Mr(n.title,(i?'<div class="scene">'+i+a+"</div>":"")+r+(i?WA(n):"")+'<div class="bodycopy">'+Ku(n)+" <small>"+n.id+"</small>"+(i?"":"<p>"+le(n.impact)+"</p>")+"<dl>"+Object.entries({Organization:n.org,Country:Qi(n),Precision:n.c.length?"Country only":"Unknown",Sector:n.sector,Category:n.cat,Actor:n.actor,Motive:n.motive,"Start date":t&&!n.published?n.date:"",Reported:n.reports[0]?.date||n.published||"","Named group":Qt(n),Publishers:n.publishers,Assessment:n.evidence,"AI evidence":n.ai||"No explicit evidence coded","Loss / recovery":n.loss,"Affected records":n.records,Retrieved:n.reports[0]?.seen}).map(([s,o])=>"<dt>"+s+"</dt><dd>"+le(o||"Not established")+"</dd>").join("")+"</dl><h3>Sources</h3>"+n.reports.map(s=>"<p>"+gn(s.link,s.source)+" \xB7 "+ef(s.date)+"<br><small>"+le(s.normalized?s.normalized+" \xB7 "+s.title:s.title)+"</small></p>").join("")+n.links.map(s=>"<p>"+gn(s)+"</p>").join("")+(n.id.startsWith("E")?gn("https://zenodo.org/records/14965395","EuRepoC \xB7 "+n.id):"")+"</div>"),r&&(Ae("#chooseBank").onchange=s=>sa(e.find(o=>o.id===s.target.value),e)),i&&(Ae("#detail").classList.add("bankDialog"),Dp=Xd(Ae("#bank"),cs(n)))}var oE=`<div class="bodycopy"><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker\u2019s location.</p><p>Bank models are illustrative. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or \u2318/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${gn("https://openai.com/index/chatgpt/","ChatGPT")}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates refer to incident starts. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. The archive uses recorded start dates, which may be approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${gn("https://zenodo.org/records/14965395","EuRepoC Global Dataset v1.3.2")} by Zettl-Schabath et al. covers politically relevant incidents in 2000\u20132024. Adapted, shortened and regrouped under ${gn("https://creativecommons.org/licenses/by-nc/4.0/","CC BY-NC 4.0")}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company\u2019s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat uses absolute counts and four fixed bands. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. Automated incidents appear on import without manual review. They use named targets and headline cues and can contain errors. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography \xB7 Natural Earth via world-atlas, ${gn("https://github.com/mledoze/countries","world-countries (ODbL)")}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`;function Ay(n){return n==="country"?["??",...Object.keys(Rn).sort((e,t)=>qt(e).localeCompare(qt(t)))]:n==="region"?ra(Object.values(Rn).map(e=>e[1])):n==="ai"?["Explicit","No evidence coded"]:ra((Pt==="Overview"?tn.filter(an):tn).map(e=>e[n]))}var Ey=(n,e)=>n==="country"?qt(e):e;function Cy(n){let e=Ay(n);Mr(yr[n],'<input type="search" id="find" placeholder="Find '+yr[n].toLowerCase()+'" aria-label="Find option"><div class="options">'+et("set:"+n+"=","All "+(n==="country"?"locations":yr[n].toLowerCase()+"s"))+e.map(t=>et(n==="org"?"target:"+encodeURIComponent(t):"set:"+n+"="+t,le(Ey(n,t))+(n==="country"?" \xB7 "+(t==="??"?Dt.filter(i=>!i.c.length).length:Ki[t]||0):""))).join("")+"</div>",!0),Ae("#find").oninput=t=>document.querySelectorAll(".options button").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(t.target.value.toLowerCase()))}function lE(){let n=Object.entries(yr).map(([i,r])=>"<label>"+r+'<select name="'+i+'"><option value="">All</option>'+Ay(i).map(a=>'<option value="'+le(a)+'" '+(Ie[i]===a?"selected":"")+">"+le(Ey(i,a))+"</option>").join("")+"</select></label>");Mr("Filters",'<form id="form"><div class="controls">'+[["era","AI era"],["all","All time"],["week","7 days"],["month","30 days"]].map(([i,r])=>'<button type="button" data-a="preset:'+i+'">'+r+"</button>").join("")+'</div><p class="note">AI era starts with ChatGPT\u2019s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+["start","end"].map(i=>"<label>"+i.toUpperCase()+' \xB7 UTC<input type="date" name="'+i+'" min="1900-01-01" max="'+vr()+'" value="'+le(Ie[i])+'"></label>').join("")+"</div>"+n.join("")+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',!0);let e=Ae("#form"),t=()=>({...Ie,...Object.fromEntries(new FormData(e))});e.oninput=()=>{let i=t(),r=i.start&&i.end&&i.start>i.end;Ae("#apply").disabled=!!r;let a=Pp(i);Ae("#apply").textContent=r?"Check dates":"Show "+Mn(Pt==="News"?Hu.length:a.length)+" "+(Pt==="News"?"stories":"incidents"),Pp(Ie)},e.onsubmit=i=>{i.preventDefault(),Ae("#drawer").close(),li(t())},e.oninput()}function cE(){let n=Dt.flatMap(i=>(Kt==="Reports"?i.reports:[null]).map(r=>({id:i.id,title:r?.title||i.title,organization:i.org,countries:Qi(i),sector:i.sector,category:i.cat,actor:i.actor,motive:i.motive,confidence:i.confidence,evidence:i.evidence,impact:i.impact,ai:i.ai,loss:i.loss,records:i.records,start:i.coverage==="Archive"&&!i.published?i.date:"",published:i.published||r?.date||i.reports.map(a=>a.date).join(" | "),retrieved:r?.seen||i.reports.map(a=>a.seen).join(" | "),references:r?.link||[...i.links,...i.reports.map(a=>a.link)].join(" | "),source:i.id.startsWith("H")?"Primary reference":i.coverage==="Archive"?"EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395":"Press"})));if(!n.length)return Mr("Export",aa());let e=i=>'"'+String(i??"").replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"',t=document.createElement("a");t.href=URL.createObjectURL(new Blob(["\uFEFF"+[Object.keys(n[0]),...n.map(Object.values)].map(i=>i.map(e).join(",")).join(`\r
`)],{type:"text/csv"})),t.download="Bankrupt.exe-"+Kt+"-"+vr()+".csv",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}function uE(n,e=!1){if(_r){let t=zn.slice(0,Ci+1).reverse().filter(i=>i.c.includes(n));return t.length?Do(t[0],t):void 0}if(e||n!=="list"&&Ki[n]){let t=Dt.filter(i=>an(i)&&i.c.includes(n)).sort((i,r)=>r.date.localeCompare(i.date));if(t.length)return Do(t[0],t)}return Np(n)}function Np(n){if(n==="list")return Cy("country");Ri=!1,pt("spin",!1),li({country:n,region:""})}function es(n){Pt=n,jn=0,Go(),window.scrollTo(0,0)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;if(e.dataset.go)return es(e.dataset.go);if(!e.dataset.a)return;let[t,i]=e.dataset.a.split(":"),[r,a]=(i||"").split("=");if(t==="showForecast")return zt.close(),mn.length&&ss(),es("Outlook");if(t==="explainForecast")return ji("analyst"),ci?void 0:Lp("Explain today\u2019s daily forecast");if(t==="hub")return On.matches(":popover-open")&&On.hidePopover(),ji(i);if(t==="follow")return ey(decodeURIComponent(i),e);if(t==="addWatch")return ey(Ae("#watchPick").value,e);if(t==="group")return ji("groups",decodeURIComponent(i));if(t==="poll")return Vo().then(()=>{zt.open&&Oo==="console"&&ji("console")});if(t==="detail"&&zt.contains(e))return ty(tn.find(s=>s.id===i));if(t==="prompt")return n.preventDefault(),ci?void 0:(No="",is=[],Lp(e.textContent));if(t==="clearChat"){ci||($i=[],is=[],No="",Bo());return}if(t==="ask"){let s=tn.find(o=>o.id===i);ji("analyst"),is=[i],No="",Ae("#question").placeholder="Ask about "+s.org,$i.push("<small>Selected \xB7 "+le(s.org)+" \xB7 "+le(oa(s))+"</small>"),Bo();return}if(t==="city"){Ae("#detail").close(),Pt!=="Overview"&&es("Overview"),Ri=!1,pt("spin",!1),Ae("#middle").scrollIntoView({block:"center"}),setTimeout(()=>pt("capital",i),120);return}if(t==="leaveReplay"){Pi(),_r=!1,ls(),pt("focus",Ie.country),Ae("#replaySlot").innerHTML=fy();return}if(t==="prevEvent")return Tp(Ci-1);if(t==="nextEvent")return Tp(Ci+1);if(t==="rewind")return Tp(0);if(t==="speed"){let s=!!ns;Pi(),ea=ea===1?2:ea===2?4:ea===4?.5:1,e.textContent=ea+"\xD7",s&&Ae('[data-a="replay"]').click();return}if(t==="pauseRoom")return vy();if(t==="nextRoom")return Ji&&(Ji=!1,Ae('[data-a="pauseRoom"]').outerHTML=st("pauseRoom","Pause","Pause tour")),af();if(t==="endRoom")return ss();if(t==="roomCase")return ty(tn.find(s=>s.id===i));if(t==="target")return Ae("#search").value=decodeURIComponent(i),li({q:decodeURIComponent(i)});if(t==="history"){na=!na,$u(),On.scrollTop=0;return}if(t==="sound"){ta??=new AudioContext,ta.resume(),ts=!ts,uy(),$u();return}if(t==="dismiss")return Sr.replaceChildren();if(t==="arrival")return Sr.replaceChildren(),Do(tn.find(s=>s.id===i));if(t==="event")return Do(zn[Ci]);if(t==="replay"){if(ns)return Pi();Ri=!1,pt("spin",!1),la(),qu(Ci===zn.length-1?0:Ci),e.innerHTML=Ke("Pause"),e.dataset.hint="Pause timeline",e.setAttribute("aria-label",e.dataset.hint),ns=setInterval(()=>{if(Ci>=zn.length-1)return Pi();qu(Ci+1)},2300/ea);return}if(t==="banks")return li({banks:Ie.banks?"":"1"});if(t==="allbanks")return Ie.banks="1",es("Incidents");if(t==="banklist")return sE();if(t==="close")return e.closest("dialog").close();if(t==="go")return i==="News"&&(Zi=!1),es(i);if(t==="set"||t==="drill"){Ae("#drawer").close(),t==="drill"&&(Pt==="Overview"&&(Ie.banks="1"),Pt="Incidents"),r==="country"?Np(a):li({[r]:a}),t==="drill"&&scrollTo(0,0);return}if(t==="range")return li({start:r,end:a});if(t==="remove")return li(i==="dates"?{start:"",end:""}:{[i]:""});if(t==="reset"||t==="clear")return document.querySelectorAll("dialog").forEach(s=>s.close()),Kt="Incidents",li({start:t==="clear"?"":ia},!0);if(On.contains(e)&&On.hidePopover(),t==="detail")return(On.contains(e)||e.closest("#latest")?Do:sa)(tn.find(s=>s.id===i));if(t==="news"){let s=Qu[i];return Mr(s.title,"<p>"+le(s.source)+" \xB7 "+ef(s.date)+"</p><br>"+gn(s.link,"Open original report")+"<p>News only \xB7 no distinct incident identified</p>")}if(t==="alltime")return li({start:Ie.start||Ie.end?"":ia,end:""});if(t==="filters"||t==="dates")return lE();if(t==="preset"){let s=Ae("#form");return s.elements.start.value={era:ia,all:"",week:rs(6),month:rs(29)}[i],s.elements.end.value="",s.oninput()}if(yr[t])return Cy(t);if(t==="method")return Mr("Coverage & methodology",oE);if(t==="share")return navigator.clipboard.writeText(location.href).then(()=>{At("#toast","View link copied"),setTimeout(()=>At("#toast",""),2200)});if(t==="export")return cE();if(t==="next"||t==="prev"){jn+=t==="next"?1:-1,ko(),scrollTo(0,0);return}if(t==="articles"||t==="posts"){Zi=t==="posts",jn=0,ko();return}if(t==="metric")return Kt=i,Go();if(t==="world"){_r=!1,Np(""),pt("focus","");return}if((t==="plus"||t==="minus")&&pt("zoom",t==="plus"?1.3:1/1.3),t==="spin"&&pt("spin",Ri=!Ri),t==="full")return Ae("#hero").requestFullscreen?document.fullscreenElement?document.exitFullscreen():Ae("#hero").requestFullscreen():Ae("#hero").classList.toggle("expanded");t==="mode"&&pt("mode",Up=+i),["mode","spin"].includes(t)&&(la(),document.querySelector('[data-a="'+e.dataset.a+'"]')?.focus({preventScroll:!0}))};document.oninput=n=>{if(n.target.id==="commands")return gy(n.target.value);if(n.target.closest("#periods"))return my();if(n.target.id==="scrub")return Pi(),Ri=!1,pt("spin",!1),la(),qu(+n.target.value);n.target.id==="search"&&li({q:n.target.value})};document.onchange=n=>{n.target.id==="sort"&&(Vu=n.target.value,jn=0,ko())};var iy;function fE(){clearInterval(iy);let n=Ae("#stars"),e=n.getContext("2d");if(n.width=n.clientWidth,n.height=n.clientHeight,!n.width)return;let t="01\u30E1\u30A2\u30B9\u30AB\u30CF\u30BF\u30DF\u30ED\u30E6\u30CB\u30C4\u30CA\u30C6\u30A2\u30A4\u30B5\u30F2\u30AD\u30E8\u30B7\u30EF\u30D5\u30E90123456789",i=Array.from({length:Math.floor(n.width/21)},(a,s)=>({x:s*21,y:Math.random()*(n.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}));e.font="12px monospace";function r(){if(!document.hidden){e.clearRect(0,0,n.width,n.height);for(let a of i){a.y=(a.y+a.v)%(n.height+500);for(let s=0;s<28;s++){let o=a.y-s*16;o<0||o>n.height||(e.globalAlpha=(s===0?1.45:1-s/28)*a.a,e.fillStyle=s?"#16fb76":"#94ffba",e.fillText(t[Math.abs((a.x*73+s*41+Math.floor(a.y/160)*53)%t.length)],a.x,o))}}}}r(),matchMedia("(prefers-reduced-motion: reduce)").matches||(iy=setInterval(r,42))}var oi=document.createElement("div");oi.id="hint";oi.hidden=!0;function Ho(){oi.hidden=!0}function Ry(n){let e=n.target.closest("[data-hint]");if(!e||n.pointerType==="touch")return Ho();let t=e.closest("dialog")||document.fullscreenElement||document.body;oi.parentNode!==t&&t.append(oi),oi.textContent=e.dataset.hint,oi.hidden=!1;let i=e.getBoundingClientRect();oi.style.left=Math.max(6,Math.min(innerWidth-oi.offsetWidth-6,i.left+(i.width-oi.offsetWidth)/2))+"px",oi.style.top=(i.bottom+46<innerHeight?i.bottom+7:i.top-39)+"px"}document.addEventListener("pointerover",Ry);document.addEventListener("focusin",Ry);for(let n of["scroll","pointerout","focusout","pointerdown","keydown"])document.addEventListener(n,Ho,!0);async function dE(){[Rn,Fp,sy]=await Promise.all(["countries","archive","seed"].map(n=>UA("/"+n+".json")));try{Ht=JSON.parse(localStorage.desk||"{}")}catch{}QA(),cy(),Go(),Vo(),new ResizeObserver(fE).observe(Ae("#hero")),pt=await Dx(Ae("#globe"),Rn,uE,(n,e)=>{let t=Ae("#tip");t.hidden=!n,n&&(t.textContent=qt(n)+" \xB7 "+(Ki[n]||0)+" "+(Ki[n]===1?Kt.slice(0,-1):Kt).toLowerCase()+(Ki[n]?" \xB7 3D":""),t.style.left=Math.min(innerWidth-t.offsetWidth-6,e.clientX+12)+"px",t.style.top=e.clientY+16+"px")}),ls(),pt("mode",Up),Ie.country&&pt("focus",Ie.country)}dE().catch(n=>{console.error(n),At("#toast","Some assets failed to load. Reconnect and refresh.")});setInterval(()=>{document.hidden||(document.querySelectorAll("[data-time]").forEach(n=>n.textContent=ay(n.dataset.time)),Vo())},3e4);window.addEventListener("online",Vo);document.addEventListener("visibilitychange",()=>{document.hidden||Vo()});"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});document.addEventListener("fullscreenchange",()=>{if((document.fullscreenElement||document.body).append(Sr,Ae("#chatBubble")),!document.fullscreenElement)for(let e of document.querySelectorAll("#hero dialog"))document.body.append(e)});var ry;Ae("#copyAddress").onclick=async()=>{let n=Ae("#address"),e=Ae("#copyAddress"),t=n.textContent,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{e.classList.add("manual");let r=window.getSelection(),a=document.createRange();a.selectNodeContents(n),r.removeAllRanges(),r.addRange(a);try{i=document.execCommand("copy")}catch{}i&&r.removeAllRanges()}Ho(),e.classList.toggle("copied",i),Ae("#toast").textContent=i?"Contract address copied":"Address selected \xB7 Use Copy",clearTimeout(ry),ry=setTimeout(()=>{e.classList.remove("copied"),Ae("#toast").textContent=""},2200)}});hE();})();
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
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/clock.mjs:
lucide/dist/esm/icons/code.mjs:
lucide/dist/esm/icons/coins.mjs:
lucide/dist/esm/icons/command.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/earth.mjs:
lucide/dist/esm/icons/fingerprint-pattern.mjs:
lucide/dist/esm/icons/flame.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/grid-3x3.mjs:
lucide/dist/esm/icons/infinity.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/landmark.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/map-pin-off.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/messages-square.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/monitor-play.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/mountain.mjs:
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
