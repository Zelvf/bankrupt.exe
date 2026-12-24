(()=>{var he=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Lv=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function nf(n){let e=n.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase(),t=/ddos/i.test(n)?"ddos":/ransomware/i.test(n)?"ransomware":/data breach|data leak/i.test(n)?"breach":"",i=n.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1];return{group:e,type:t,event:i}}function ls(n,e,t=!1){let i=nf(n.reports.map(s=>s.normalized||s.title).join(" ")),r=nf(e.normalized||e.title);if(i.event&&r.event)return i.event===r.event;if(i.group&&r.group&&i.group!==r.group||i.type&&r.type&&i.type!==r.type&&[i.type,r.type].includes("ddos"))return!1;let a=Math.abs(Date.parse(e.date)-Date.parse(n.date))/864e5;return a<=90&&Dv(n.reports.map(s=>s.title).join(" "),e.title)>=.6?!0:t||a<(r.group&&i.group===r.group||r.type&&i.type===r.type||!n.id.startsWith("A")?90:14)}function qp(n){if(!n.reports.length)return;let e=n.reports.map(i=>i.title).join(" | "),t=nf(e).group;n.publishers=new Set(n.reports.map(i=>(i.source||"unknown").toLowerCase().split(" \xB7 ")[0])).size,n.confidence==="Automated"&&(n.confidence=/claim|alleged|suspected/i.test(e)?"Claim":n.publishers>1?"Multiple reports":"Automated",n.evidence+=" "+n.publishers+" named publisher(s). Headline matches are provisional."),t&&(n.group=t),!n.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(e)&&(n.ai="AI involvement stated in linked headline");for(let i of n.reports){if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(i.title))continue;let r=i.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i);if(r&&!n.loss){let s=Number(r[2].replaceAll(",",""))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[r[3]?.toLowerCase()]||1);Number.isSafeInteger(s)&&(n.money=[{"\u20AC":"EUR","\xA3":"GBP"}[r[1]]||r[1].toUpperCase(),s],n.loss=r[0],n.lossSource=i.link)}let a=i.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i);a&&!n.records&&(n.recordCount=Number(a[1].replaceAll(",","")),n.records=a[0],n.recordSource=i.link)}}function rf(n,e=Date.now()){let t=n.map(o=>Date.parse(o.reports.at(-1)?.date||o.date)).filter(o=>o<=e),i=(o,c)=>t.filter(l=>l>e-c*864e5&&l<=e-o*864e5).length,r=[7,30,365].map(o=>[o,i(0,o),i(o,o*2)]),a=i(0,2),s=i(2,30)/14;return{periods:r,recent:a,baseline:s,warning:a>=4&&s>=1&&a>=s*2}}function Wp(n){let e=new Set;for(let[t,i]of Object.entries({cards:/card payments?|debit cards?|credit cards?/i,transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,atm:/cash withdrawals?|atms?\b/i,online:/mobile banking|online services|banking app|online banking/i,email:/mailbox|email account/i,identities:/social security|\bssns?\b/i,offline:/offline|service disruption|suspends|outage/i,theft:/theft|stolen|stole|exfiltrat/i,extortion:/extortion|ransom demand/i}))i.test(n)&&e.add(t);for(let t of n.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])e.add(t.replaceAll(",","").toLowerCase());return e}function Dv(n,e){let t=Wp(n),i=Wp(e),r=new Set([...t,...i]);return r.size<2?0:[...t].filter(a=>i.has(a)).length/r.size}function Xp(n,e,t=Date.now()){let i=new Map([["Worldwide",n]]);for(let r of n)for(let a of new Set(r.c.map(s=>e[s]?.[1]).filter(Boolean)))i.has(a)||i.set(a,[]),i.get(a).push(r);return[...i].flatMap(([r,a])=>{let s=rf(a,t);if(!s.warning)return[];let o=new Map;for(let c of a){let l=Date.parse(c.reports.at(-1)?.date||c.date);l<=t&&l>t-2*864e5&&o.set(c.cat,(o.get(c.cat)||0)+1)}return[{region:r,recent:s.recent,baseline:s.baseline,top:[...o].sort((c,l)=>l[1]-c[1])[0][0]}]})}var os,dE,Go=he(()=>{os=[["Bank of America","US","bofa"],["JPMorgan Chase","US","jp morgan chase","jpmorgan"],["Citibank","US","citigroup"],["Wells Fargo","US"],["Western Alliance Bank","US"],["Huntington Bank","US"],["FinWise Bank","US"],["Deutsche Bank","DE","\u30C9\u30A4\u30C4\u9280\u884C"],["Commerzbank","DE"],["Santander","ES","banco santander"],["BBVA","ES"],["CaixaBank","ES"],["HSBC","GB","\u6ED9\u8C50\u9280\u884C","\u6C47\u4E30\u94F6\u884C"],["Barclays","GB"],["Cr\xE9dit Agricole","FR"],["BNP Paribas","FR"],["La Banque Postale","FR"],["Soci\xE9t\xE9 G\xE9n\xE9rale","FR"],["Banco do Brasil","BR"],["Banco Ita\xFA","BR","ita\xFA unibanco"],["Banco Bradesco","BR"],["State Bank of India","IN","\u092D\u093E\u0930\u0924\u0940\u092F \u0938\u094D\u091F\u0947\u091F \u092C\u0948\u0902\u0915"],["Bank of India","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u0907\u0902\u0921\u093F\u092F\u093E"],["HDFC Bank","IN","\u090F\u091A\u0921\u0940\u090F\u092B\u0938\u0940 \u092C\u0948\u0902\u0915"],["ICICI Bank","IN","\u0906\u0908\u0938\u0940\u0906\u0908\u0938\u0940\u0906\u0908 \u092C\u0948\u0902\u0915"],["Bank of China","CN","\u4E2D\u56FD\u94F6\u884C","\u4E2D\u570B\u9280\u884C"],["ICBC","CN","\u4E2D\u56FD\u5DE5\u5546\u94F6\u884C","\u4E2D\u570B\u5DE5\u5546\u9280\u884C"],["Cathay United Bank","TW","\u570B\u6CF0\u4E16\u83EF\u9280\u884C"],["MUFG Bank","JP","\u4E09\u83F1UFJ\u9280\u884C"],["Mizuho Bank","JP","\u307F\u305A\u307B\u9280\u884C"],["SMBC Bank","JP","\u4E09\u4E95\u4F4F\u53CB\u9280\u884C"],["Sberbank","RU","\u0441\u0431\u0435\u0440\u0431\u0430\u043D\u043A"],["VTB Bank","RU","\u0431\u0430\u043D\u043A \u0432\u0442\u0431"],["Al Rajhi Bank","SA","\u0645\u0635\u0631\u0641 \u0627\u0644\u0631\u0627\u062C\u062D\u064A"],["National Bank of Egypt","EG","\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A"],["Qatar National Bank","QA","\u0628\u0646\u0643 \u0642\u0637\u0631 \u0627\u0644\u0648\u0637\u0646\u064A"],["Zenith Bank","NG"],["Access Bank","NG"],["Punjab & Sind Bank","IN","punjab and sind bank"],["Bank of Maharashtra","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],["Caixa Geral de Dep\xF3sitos","PT"],["Belize Bank","BZ"]],dE=os.flatMap(([n,e,...t])=>[n,...t].map(i=>[i.toLowerCase(),n,e])).sort((n,e)=>e[0].length-n[0].length)});function rn(n){if(!n)return!1;if(n.coverage==="Archive")return Nv.has(n.id);if(n.id.startsWith("B_")||n.id==="L27")return!0;let e=(n.org||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");return!(!Bv.test(e)&&!os.some(([t])=>t===n.org)||kv.test(e)||Ov.test(n.title)||/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(e)||/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(n.title))}function Yp(n){return{...n,org:Uv[n.id]||n.org,c:Fv[n.id]||n.c}}function Zp(n,e=3){return n.filter(t=>rn(t)&&t.date).map(t=>{let i=t.coverage==="Feed"?t.reports.at(-1):null;return{item:t,id:t.id,title:i?.title||t.title,date:i?.date,sortDate:i?.date||t.date}}).sort((t,i)=>i.sortDate.localeCompare(t.sortDate)||t.id.localeCompare(i.id)).slice(0,e)}var Nv,Uv,Fv,Bv,kv,Ov,af=he(()=>{Go();Nv=new Set("4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177".split(" ").map(n=>"E"+n)),Uv={E3989:"Bank of Italy",E3785:"ICBC London",E3700:"Iranian banks",E3467:"Santander",E3134:"Cr\xE9dit Agricole",E2440:"Pakistani public sector bank",E2433:"Russian bank",E2286:"Portuguese banks",E2151:"Israeli banks",E2027:"VTB Bank",E2019:"Mexican banks",E2015:"Petersburg Social Commercial Bank",E1753:"VTB Bank",E1575:"Ukrainian banks",E1511:"Ukrainian bank",E1144:"Cosmos Bank",E1056:"Far Eastern Bank",E911:"Polish banks",E177:"Citigroup"},Fv={E4092:["UG"],E2433:["RU"],E911:["PL"]},Bv=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i,kv=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i,Ov=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i});var Jp,jp=he(()=>{af();Jp=n=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(n)});function Xo(n,e=Date.now()){let t=n.filter(l=>qo(l,7,e)),i=t.length,r=new Set(t.flatMap(l=>l.c)).size,a=t.filter(l=>l.money||l.recordCount>0).length,s=t.filter(l=>/disruption|ransomware|theft|destruction/i.test(l.cat)).length,o=[Math.min(40,4*i),Math.min(25,5*r),Math.min(20,s*5),Math.min(15,a*5)],c=o.reduce((l,u)=>l+u,0);return{week:t,places:r,factors:o,score:c,label:["Minimal","Guarded","Elevated","Severe","Critical"][Math.max(0,Math.ceil(c/20)-1)],single:t.filter(l=>l.reports?.length===1).length}}function Wo(n){let e={},t={},i={},r=0,a=(s,[o,c])=>s[o]=(s[o]||0)+c;for(let s of n)s.money&&a(e,s.money),s.id==="B_maha"&&a(i,["INR",392e5]),s.id==="E842"&&a(t,["USD",81e6]),s.id==="E1144"&&a(t,["USD",135e5]),s.recordCount>0&&(r+=s.recordCount);return{reported:e,stolen:t,returned:i,records:r}}function $p(n,e,t,i=[]){let r=Ho(e),a=/24 hours|today|last day/.test(r)?1:/week|7 days/.test(r)?7:/month|30 days/.test(r)?30:0,s=r.match(/\b(?:19|20)\d\d\b/)?.[0],o=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(r),c=/actor|group|who |gang|responsib/.test(r),l=new Set(r.split(" ").filter(m=>m.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(m))),u=m=>[m.org,Kt(m),...m.c.map(_=>t[_]?.[0]),...m.aliases||[]].some(_=>_&&Ho(_).split(" ").some(w=>l.has(w))),d=n.filter(m=>m.org&&m.org!=="Not available"&&r.includes(Ho(m.org))),f=d.length?d:n.filter(u),p=(f.length?f:i.length&&!a&&!s&&!/all banks|worldwide|global/.test(r)?n.filter(m=>i.includes(m.id)):n).filter(m=>(!a||qo(m,a))&&(!s||br(m)?.startsWith(s))).sort(cs);if(!f.length&&(!i.length||a||s||/worldwide|global/.test(r))){o&&(p=p.filter(m=>m.money||m.loss||["E842","E1144"].includes(m.id))),c&&(p=p.filter(m=>Kt(m))),/\bai\b|artificial intelligence/.test(r)&&(p=p.filter(m=>m.ai));for(let m of["ransomware","ddos","data breach"])r.includes(m)&&(p=p.filter(_=>Ho(_.cat+" "+_.title+" "+_.impact).includes(m)))}o&&p.sort((m,_)=>+!!(_.money||["E842","E1144"].includes(_.id))-+!!(m.money||["E842","E1144"].includes(m.id)));let v=Wo(p),g=p.length+" matching bank incident"+(p.length===1?"":"s")+(a?" in the last "+a+" day"+(a>1?"s":""):s?" in "+s:"")+".";if(o&&(g+=" Reported estimates \xB7 "+Mr(v.reported)+". Documented theft \xB7 "+Mr(v.stolen)+". Documented returns \xB7 "+Mr(v.returned)+"."),/countr/.test(r)){let m={};for(let _ of p)for(let w of _.c)if(o){let y=Wo([_]);for(let[C,b]of Object.entries({...y.reported,...y.stolen}))m[C]??={},m[C][w]=(m[C][w]||0)+b}else m.incidents??={},m.incidents[w]=(m.incidents[w]||0)+1;for(let[_,w]of Object.entries(m)){let[y,C]=Object.entries(w).sort((b,x)=>x[1]-b[1])[0];g+=" "+t[y][0]+" leads \xB7 "+C.toLocaleString("en-US")+" "+_+"."}}return p.length||(g="No matching bank reports in the available coverage. Try another institution or a wider period."),{intro:g,found:p}}var zv,sf,Kt,br,of,cs,qo,Mr,Ho,Kp=he(()=>{zv={E3585:"LockBit",E2773:"LockBit",E2253:"LockBit",E2422:"BlackCat",E2291:"Anonymous Sudan",E2151:"Anonymous Sudan",E2015:"NB65",E1753:"IT Army of Ukraine",E1818:"IT Army of Ukraine",E1653:"IT Army of Ukraine",E1945:"NoName057(16)",E2297:"NoName057(16)",E1056:"Lazarus",E842:"Lazarus",E911:"Lazarus",E817:"Lazarus",E752:"Lazarus",E1134:"APT38",E769:"Monte Melkonian Cyber Army",E902:"Monte Melkonian Cyber Army",E4079:"Near2tlg",B_sepah:"Predatory Sparrow"},sf={BlackCat:"ALPHV",Lazarus:"HIDDEN COBRA (overlapping designation)","Monte Melkonian Cyber Army":"MMCA"},Kt=n=>zv[n.id]||n.group||"",br=n=>n.reports?.at(-1)?.date||n.date,of=n=>n.reports?.[0]?.link||n.links?.find(e=>e.startsWith("https://"))||"https://zenodo.org/records/14965395",cs=(n,e)=>(br(e)||"").localeCompare(br(n)||""),qo=(n,e,t=Date.now())=>{let i=t-Date.parse(br(n));return i>=0&&i<e*864e5};Mr=n=>Object.entries(n).map(([e,t])=>e+" "+t.toLocaleString("en-US")).join(" \xB7 ")||"Unknown",Ho=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()});var zn,lf=he(()=>{zn={VA:["Vatican City",41.903,12.453],SM:["San Marino",43.936,12.442],LI:["Vaduz",47.134,9.517],LU:["Luxembourg",49.612,6.13],FM:["Palikir",6.917,158.15],MH:["Majuro",7.103,171.38],TV:["Funafuti",-8.517,179.217],PW:["Melekeok",7.487,134.627],MC:["Monaco",43.74,7.407],KI:["Tarawa",1.338,173.018],KM:["Moroni",-11.704,43.24],AD:["Andorra",42.5,1.516],TT:["Port-of-Spain",10.652,-61.517],RW:["Kigali",-1.952,30.059],SZ:["Mbabane",-26.317,31.133],SI:["Ljubljana",46.055,14.515],SK:["Bratislava",48.15,17.117],QA:["Doha",25.287,51.533],ME:["Podgorica",42.466,19.266],CH:["Bern",46.917,7.467],DM:["Roseau",15.301,-61.387],DJ:["Djibouti",11.595,43.148],GM:["Banjul",13.454,-16.592],MK:["Skopje",42,21.433],BB:["Bridgetown",13.102,-59.617],BI:["Bujumbura",-3.376,29.36],VC:["Kingstown",13.148,-61.212],LC:["Castries",14.002,-61],KN:["Basseterre",17.302,-62.717],MU:["Port Louis",-20.167,57.5],GD:["Saint George's",12.053,-61.742],BH:["Manama",26.236,50.583],AG:["Saint John's",17.118,-61.85],UY:["Montevideo",-34.856,-56.173],TG:["Lom\xE9",6.134,1.221],TN:["Tunis",36.803,10.18],AE:["Abu Dhabi",24.467,54.367],TM:["Ashgabat",37.95,58.383],ZM:["Lusaka",-15.415,28.281],ZW:["Harare",-17.816,31.043],TL:["Dili",-8.559,125.579],VU:["Port Vila",-17.733,168.317],HN:["Tegucigalpa",14.104,-87.219],GY:["Georgetown",6.802,-58.167],IS:["Reykjav\xEDk",64.15,-21.95],HT:["Port-au-Prince",18.543,-72.338],UG:["Kampala",.319,32.581],SR:["Paramaribo",5.835,-55.167],NE:["Niamey",13.519,2.115],TJ:["Dushanbe",38.56,68.774],PY:["Asunci\xF3n",-25.294,-57.643],NI:["Managua",12.155,-86.27],SL:["Freetown",8.472,-13.236],PK:["Islamabad",33.702,73.165],NP:["Kathmandu",27.719,85.315],ZA:["Cape Town",-33.918,18.433],PG:["Port Moresby",-9.465,147.193],SB:["Honiara",-9.438,159.95],PA:["Panama City",8.97,-79.535],MA:["Rabat",34.025,-6.836],MD:["Chi\u0219in\u0103u",47.005,28.858],MZ:["Maputo",-25.953,32.587],SO:["Mogadishu",2.069,45.365],OM:["Muscat",23.613,58.593],LK:["Colombo",6.932,79.858],MN:["Ulaanbaatar",47.919,106.915],NA:["Windhoek",-22.57,17.084],NG:["Abuja",9.085,7.531],GW:["Bissau",11.865,-15.598],JO:["Amman",31.952,35.931],LT:["Vilnius",54.683,25.317],LV:["Riga",56.95,24.1],KG:["Bishkek",42.875,74.583],LS:["Maseru",-29.317,27.483],MG:["Antananarivo",-18.915,47.515],EC:["Quito",-.213,-78.502],CR:["San Jos\xE9",9.937,-84.086],SV:["San Salvador",13.712,-89.205],JM:["Kingston",17.977,-76.767],TD:["N'Djamena",12.115,15.047],GQ:["Malabo",3.75,8.783],ER:["Asmara",15.333,38.933],HR:["Zagreb",45.8,16],EE:["Tallinn",59.434,24.728],MW:["Lilongwe",-13.983,33.783],GT:["Guatemala City",14.623,-90.529],GA:["Libreville",.385,9.458],FJ:["Suva",-18.133,178.442],MR:["Nouakchott",18.086,-15.975],ML:["Bamako",12.652,-8.002],LB:["Beirut",33.874,35.508],GE:["Tbilisi",41.727,44.789],KZ:["Nur-Sultan",51.181,71.428],LA:["Vientiane",17.967,102.6],CG:["Brazzaville",-4.257,15.283],GN:["Conakry",9.533,-13.682],CI:["Abidjan",5.322,-4.042],CA:["Ottawa",45.419,-75.702],RS:["Belgrade",44.821,20.466],BN:["Bandar Seri Begawan",4.883,114.933],BO:["La Paz",-16.496,-68.152],BZ:["Belmopan",17.252,-88.767],CF:["Bangui",4.367,18.558],CM:["Yaound\xE9",3.869,11.515],AL:["Tirana",41.328,19.819],AM:["Yerevan",40.183,44.512],AZ:["Baku",40.397,49.86],KH:["Phnom Penh",11.552,104.915],BJ:["Cotonou",6.402,2.518],BG:["Sofia",42.685,23.315],BY:["Minsk",53.902,27.565],BT:["Thimphu",27.473,89.639],BW:["Gaborone",-24.646,25.912],AU:["Canberra",-35.283,149.129],BF:["Ouagadougou",12.372,-1.527],BA:["Sarajevo",43.85,18.383],MM:["Naypyidaw",19.769,96.117],BM:["Hamilton",32.294,-64.784],TO:["Nuku'alofa",-21.139,-175.221],SC:["Victoria",-4.617,55.45],ST:["S\xE3o Tom\xE9",.333,6.733],WS:["Apia",-13.842,-171.739],MT:["Valletta",35.9,14.515],MV:["Mal\xE9",4.167,73.5],IL:["Jerusalem",31.778,35.207],CV:["Praia",14.917,-23.517],BS:["Nassau",25.083,-77.35],CY:["Nicosia",35.167,33.367],NZ:["Wellington",-41.3,174.783],VN:["Hanoi",21.035,105.848],TR:["Ankara",39.929,32.862],HU:["Budapest",47.502,19.081],YE:["Sanaa",15.357,44.205],RO:["Bucharest",44.435,26.098],SY:["Damascus",33.502,36.298],PT:["Lisbon",38.725,-9.147],SD:["Khartoum",15.59,32.532],NO:["Oslo",59.919,10.748],PL:["Warsaw",52.252,20.998],KP:["Pyongyang",39.021,125.753],TZ:["Dar es Salaam",-6.798,39.266],IE:["Dublin",53.335,-6.251],LR:["Monrovia",6.315,-10.8],MY:["Kuala Lumpur",3.169,101.698],CU:["Havana",23.134,-82.366],CZ:["Prague",50.085,14.464],KW:["Kuwait City",29.372,47.976],DO:["Santo Domingo",18.472,-69.902],GH:["Accra",5.552,-.219],LY:["Tripoli",32.892,13.18],FI:["Helsinki",60.178,24.932],DK:["K\xF8benhavn",55.681,12.562],BR:["Bras\xEDlia",-15.781,-47.918],BE:["Brussels",50.835,4.331],BD:["Dhaka",23.725,90.407],AO:["Luanda",-8.836,13.232],DZ:["Algiers",36.765,3.049],VE:["Caracas",10.503,-66.919],UA:["Kyiv",50.435,30.515],UZ:["Tashkent",41.314,69.293],ES:["Madrid",40.402,-3.685],SE:["Stockholm",59.353,18.095],TH:["Bangkok",13.752,100.515],PE:["Lima",-12.046,-77.052],SN:["Dakar",14.718,-17.475],NL:["Amsterdam",52.352,4.915],KR:["Seoul",37.568,126.998],PH:["Manila",14.606,120.98],DE:["Berlin",52.524,13.4],CD:["Kinshasa",-4.328,15.313],IN:["New Delhi",28.6,77.2],GR:["Athens",37.985,23.731],IQ:["Baghdad",33.341,44.392],ET:["Addis Ababa",9.035,38.698],IR:["Tehran",35.674,51.422],AR:["Buenos Aires",-34.601,-58.399],AF:["Kabul",34.519,69.181],AT:["Vienna",48.202,16.365],TW:["Taipei",25.036,121.568],US:["Washington,  D.C.",38.901,-77.011],GB:["London",51.502,-.119],SA:["Riyadh",24.643,46.771],RU:["Moscow",55.754,37.614],MX:["Mexico City",19.444,-99.133],IT:["Rome",41.898,12.481],CN:["Beijing",39.931,116.386],KE:["Nairobi",-1.281,36.815],ID:["Jakarta",-6.172,106.827],CO:["Bogota",4.598,-74.085],EG:["Cairo",30.052,31.248],JP:["Tokyo",35.687,139.749],FR:["Paris",48.869,2.331],CL:["Santiago",-33.448,-70.669],SG:["Singapore",1.295,103.854]}});var Yo,Qp=he(()=>{Yo={B_wa:["B_wa.ico","https://www.westernalliancebancorporation.com/themes/custom/cohesion-theme-child/favicon.ico"],B_bz:["B_bz.png","https://www.belizebank.com/favicon.ico"],B_arg:["B_arg.png","https://www.argenta.be/etc.clientlibs/argenta/clientlibs/clientlib-site/resources/img/favicons/favicon-32x32.png"],B_ibc:["B_ibc.ico","https://www.ibc.com/favicon.ico"],B_tw:["B_tw.ico","https://www.cathaybk.com.tw/favicon.ico"],B_bred:["B_bred.png","https://www.bred.fr/icon_bred.png"],B_buck:["B_buck.png","https://www.joinbsb.com/assets/img/logos/favicons/favicon-96x96.png"],B_amp:["B_amp.ico","https://www.amp.com.au/etc.clientlibs/amp-2024/clientlibs/clientlib-react/resources/assets/images/favicon.ico"],B_finwise:["B_finwise.png","https://www.finwise.bank/wp-content/uploads/2022/10/cropped-blue-owl-favicon-32x32.png"],E3989:["E3989.png","https://www.bancaditalia.it/application/themes/bdi2/img/favicon.png"],E3585:["E3585.png","https://www.getevolved.com/wp-content/uploads/2025/03/Logo.png"],E3559:["E3559.png","https://www.truist.com/favicon.ico"],E3969:["E3969.png","https://nbg.gov.ge/images/favicon.png"],E3634:["E3634.png","https://www.bb.org.bd/en/assets/img/website/favicon.png"],E3321:["E3321.png","https://cbl.gov.ly/micifaf/2023/07/favicon.png"],E3145:["E3145.ico","https://www.southstatebank.com/favicon.ico?favicon.0puxwa3m-hw_d.ico"],E3467:["E3467.png","https://www.santander.com/content/dam/santander-com/resources/favicon/apple-touch-icon.png"],E2773:["E2773.png","https://www.icbc.com.cn/favicon.ico"],E3134:["E3134.png","https://www.credit-agricole.com/themes/custom/prothis/images/favicons/apple-touch-icon.png"],E2362:["E2362.png","https://www.eib.org/img/icons/favicons/favicon-32x32.png?v=0.1"],E2469:["E2469.ico","https://www.intesasanpaolo.com/etc/designs/vetrina/favicon.ico"],E2347:["E2347.ico","https://www.dbsa.org/themes/custom/dbsa2020/favicon.ico"],E2046:["E2046.ico","https://www.td.com/etc.clientlibs/tdsite/clientlibs/clientlib-wealth/resources/images/favicon.ico"],E177:["E177.png","https://www.citigroup.com/global/citigroup-ui/akpublic/images/gpa_favicon.ico"],E2291:["E2291.ico","https://www.bankfab.com/favicon.ico"],B_nab:["B_nab.ico","https://www.nab.com.au/favicon.ico"],E442:["E442.ico","https://www.federalreserve.gov/favicon.ico"],E1945:["E1945.png","https://www.eestipank.ee/favicon.ico"],E1653:["E1653.ico","https://www.cbr.ru/favicon.ico"],E1835:["E1835.ico","https://www.nationalbanken.dk/favicon.ico"],E576:["E576.png","https://www.tcmb.gov.tr/wps/wcm/connect/aceca2cb-abc7-49e9-973a-74e5e4fd986a/Favicon%281%29.png?MOD=AJPERES&amp;CACHEID=ROOTWORKSPACE-aceca2cb-abc7-49e9-973a-74e5e4fd986a-nrp7cpr"],E2297:["E2297.ico","https://www.bccroma.it/favicon.ico"],E1056:["E1056.png","https://www.feib.com.tw/static/images/common/favicon-32x32.png"],E1145:["E1145.ico","https://www.bde.es/f/webbe/INF/assets/images/favicon.ico"]}});function Hv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xg(){let n=Ma("canvas");return n.style.display="block",n}function yd(...n){let e="THREE."+n.shift();ba?ba("log",e,...n):console.log(e,...n)}function _g(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=_g(n);let e="THREE."+n.shift();if(ba)ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=_g(n);let e="THREE."+n.shift();if(ba)ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hi(...n){let e=n.join(" ");e in em||(em[e]=!0,qe(...n))}function vg(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function Gr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Sd(n,e){return(n%e+e)%e}function Xv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Yv(n,e,t){return n!==e?(t-n)/(e-n):0}function xs(n,e,t){return(1-t)*n+t*e}function Zv(n,e,t,i){return xs(n,e,1-Math.exp(-t*i))}function Jv(n,e=1){return e-Math.abs(Sd(n,e*2)-e)}function jv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $v(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Kv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qv(n,e){return n+Math.random()*(e-n)}function ey(n){return n*(.5-Math.random())}function ty(n){n!==void 0&&(tm=n);let e=tm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ny(n){return n*gs}function iy(n){return n*wa}function ry(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ay(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function oo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function sy(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),u=s((e+i)/2),d=a((e-i)/2),f=s((e-i)/2),h=a((i-e)/2),p=s((i-e)/2);switch(r){case"XYX":n.set(o*u,c*d,c*f,o*l);break;case"YZY":n.set(c*f,o*u,c*d,o*l);break;case"ZXZ":n.set(c*d,c*f,o*u,o*l);break;case"XZX":n.set(o*u,c*p,c*h,o*l);break;case"YXY":n.set(c*h,o*u,c*p,o*l);break;case"ZYZ":n.set(c*p,c*h,o*u,o*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Md(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function oy(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Mt&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Mt&&(r.r=va(r.r),r.g=va(r.g),r.b=va(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:e,whitePoint:i,transfer:Ms,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}function Ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}function gf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function wf(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Ar.fromArray(n,a);let o=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),c=e.dot(Ar),l=t.dot(Ar),u=i.dot(Ar);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function wy(n,e,t,i,r,a,s,o){let c;if(e.side===yn?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===ur,o),c===null)return null;dl.copy(o),dl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(dl);return l<t.near||l>t.far?null:{distance:l,point:dl.clone(),object:n}}function hl(n,e,t,i,r,a,s,o,c,l){n.getVertexAttribute("position",o,al),n.getVertexAttribute("position",c,sl),n.getVertexAttribute("position",l,ol);let u=wy(n,e,t,i,al,sl,ol,_m);if(u){let d=new k;As.getBarycoord(_m,al,sl,ol,d),r&&(n.getVertexAttribute("uv",o,ll),n.getVertexAttribute("uv",c,cl),n.getVertexAttribute("uv",l,ul),u.uv=new ue().addScaledVector(ll,d.x).addScaledVector(cl,d.y).addScaledVector(ul,d.z)),a&&(n.getVertexAttribute("uv1",o,ll),n.getVertexAttribute("uv1",c,cl),n.getVertexAttribute("uv1",l,ul),u.uv1=new ue().addScaledVector(ll,d.x).addScaledVector(cl,d.y).addScaledVector(ul,d.z)),s&&(n.getVertexAttribute("normal",o,mm),n.getVertexAttribute("normal",c,gm),n.getVertexAttribute("normal",l,xm),u.normal=new k().addScaledVector(mm,d.x).addScaledVector(gm,d.y).addScaledVector(xm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new k,materialIndex:0};As.getNormal(al,sl,ol,f.normal),u.face=f,u.barycoord=d}return u}function gl(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(Vl.fromBufferAttribute(o,r),Gl.fromBufferAttribute(o,a),t.distanceSqToSegment(Vl,Gl,Pf,Sm)>i)return;Pf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Pf);if(!(l<e.near||l>e.far))return{distance:l,point:Sm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function bd(){let n=0,e=0,t=0,i=0;function r(a,s,o,c){n=a,e=o,t=-3*a+3*s-2*o-c,i=2*a-2*s+o+c}return{initCatmullRom:function(a,s,o,c,l){r(s,o,l*(o-a),l*(c-s))},initNonuniformCatmullRom:function(a,s,o,c,l,u,d){let f=(s-a)/l-(o-a)/(l+u)+(o-s)/u,h=(o-s)/u-(c-s)/(u+d)+(c-o)/d;f*=u,h*=u,r(s,o,f,h)},calc:function(a){let s=a*a,o=s*a;return n+e*a+t*s+i*o}}}function Am(n,e,t,i,r){let a=(i-e)*.5,s=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+a+s)*c+(-3*t+3*i-2*a-s)*o+a*n+t}function Ay(n,e){let t=1-n;return t*t*e}function Ey(n,e){return 2*(1-n)*n*e}function Cy(n,e){return n*n*e}function _s(n,e,t,i){return Ay(n,e)+Ey(n,t)+Cy(n,i)}function Ry(n,e){let t=1-n;return t*t*t*e}function Py(n,e){let t=1-n;return 3*t*t*n*e}function Iy(n,e){return 3*(1-n)*n*n*e}function Ly(n,e){return n*n*n*e}function vs(n,e,t,i,r){return Ry(n,e)+Py(n,t)+Iy(n,i)+Ly(n,r)}function Dy(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=wg(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,c,l;if(i&&(a=ky(n,e,a,t)),n.length>80*t){o=n[0],c=n[1];let u=o,d=c;for(let f=t;f<r;f+=t){let h=n[f],p=n[f+1];h<o&&(o=h),p<c&&(c=p),h>u&&(u=h),p>d&&(d=p)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Bs(a,s,t,o,c,l,0),s}function wg(n,e,t,i,r){let a;if(r===Jy(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Em(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Em(s/i|0,n[s],n[s+1],a);return a&&Ia(a,a.next)&&(Os(a),a=a.next),a}function Ur(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ia(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Os(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Bs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&Hy(n,i,r,a);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(a?Uy(n,i,r,a):Ny(n)){e.push(c.i,n.i,l.i),Os(n),n=l.next,o=l.next;continue}if(n=l,n===o){s?s===1?(n=Fy(Ur(n),e),Bs(n,e,t,i,r,a,2)):s===2&&By(n,e,t,i,r,a):Bs(Ur(n),e,t,i,r,a,1);break}}}function Ny(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(r,a,s),d=Math.min(o,c,l),f=Math.max(r,a,s),h=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&ms(r,o,a,c,s,l,p.x,p.y)&&Ut(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Uy(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Ut(r,a,s)>=0)return!1;let o=r.x,c=a.x,l=s.x,u=r.y,d=a.y,f=s.y,h=Math.min(o,c,l),p=Math.min(u,d,f),v=Math.max(o,c,l),g=Math.max(u,d,f),m=zf(h,p,e,t,i),_=zf(v,g,e,t,i),w=n.prevZ,y=n.nextZ;for(;w&&w.z>=m&&y&&y.z<=_;){if(w.x>=h&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==s&&ms(o,u,c,d,l,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=h&&y.x<=v&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&ms(o,u,c,d,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=h&&w.x<=v&&w.y>=p&&w.y<=g&&w!==r&&w!==s&&ms(o,u,c,d,l,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=p&&y.y<=g&&y!==r&&y!==s&&ms(o,u,c,d,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fy(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Ia(i,r)&&Ag(i,t,t.next,r)&&ks(i,r)&&ks(r,i)&&(e.push(i.i,t.i,r.i),Os(t),Os(t.next),t=n=r),t=t.next}while(t!==n);return Ur(t)}function By(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Xy(s,o)){let c=Eg(s,o);s=Ur(s,s.next),c=Ur(c,c.next),Bs(s,e,t,i,r,a,0),Bs(c,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function ky(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,c=a<s-1?e[a+1]*i:n.length,l=wg(n,o,c,i,!1);l===l.next&&(l.steiner=!0),r.push(qy(l))}r.sort(Oy);for(let a=0;a<r.length;a++)t=zy(r[a],t);return t}function Oy(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function zy(n,e){let t=Vy(n,e);if(!t)return e;let i=Eg(t,n);return Ur(i,i.next),Ur(t,t.next)}function Vy(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(Ia(n,t))return t;do{if(Ia(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,s=t.x<t.next.x?t:t.next,d===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Tg(r<l?i:a,r,c,l,r<l?a:i,r,t.x,t.y)){let d=Math.abs(r-t.y)/(i-t.x);ks(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Gy(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function Gy(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function Hy(n,e,t,i){let r=n;do r.z===0&&(r.z=zf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Wy(r)}function Wy(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let c=t;for(;o>0||c>0&&s;)o!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,c--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function zf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Tg(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ms(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Tg(n,e,t,i,r,a,s,o)}function Xy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yy(n,e)&&(ks(n,e)&&ks(e,n)&&Zy(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Ia(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ia(n,e){return n.x===e.x&&n.y===e.y}function Ag(n,e,t,i){let r=_l(Ut(n,e,t)),a=_l(Ut(n,e,i)),s=_l(Ut(t,i,n)),o=_l(Ut(t,i,e));return!!(r!==a&&s!==o||r===0&&xl(n,t,e)||a===0&&xl(n,i,e)||s===0&&xl(t,n,i)||o===0&&xl(t,e,i))}function xl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _l(n){return n>0?1:n<0?-1:0}function Yy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ag(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ks(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Zy(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Eg(n,e){let t=Vf(n.i,n.x,n.y),i=Vf(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Em(n,e,t,i){let r=Vf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Os(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jy(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}function Cm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Rm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function $y(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Pm(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Pm(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function un(n){let e={};for(let t=0;t<n.length;t++){let i=Hr(n[t]);for(let r in i)e[r]=i[r]}return e}function Pm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ky(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function wd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function ma(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function vl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Rg(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function tS(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function nS(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=Rg(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=tS(a,e,t,i,r);if(Math.abs(c)<1e-10)break;a=Math.max(0,Math.min(1,a-o/c))}return a}function Im(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Dm(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Ed(n,e,t,i){let r=fS(i);switch(t){case hd:return n*e;case md:return n*e/r.components*r.byteLength;case gc:return n*e/r.components*r.byteLength;case dr:return n*e*2/r.components*r.byteLength;case xc:return n*e*2/r.components*r.byteLength;case pd:return n*e*3/r.components*r.byteLength;case ai:return n*e*4/r.components*r.byteLength;case _c:return n*e*4/r.components*r.byteLength;case to:case no:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:case Mc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case Sc:return Math.max(n,8)*Math.max(e,8)/2;case bc:case wc:case Ac:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tc:case ao:case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Wc:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xc:case Yc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case so:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fS(n){switch(n){case Mn:case cd:return{byteLength:1,components:1};case ka:case ud:case ri:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case ii:case hc:case bn:return{byteLength:4,components:1};case fd:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var lr,cr,km,Yf,Om,Br,zm,Fa,ur,yn,xi,kr,Ba,Zf,Jf,jf,Vm,Or,Gm,Hm,Wm,qm,Xm,Ym,Zm,Jm,$f,Kf,jm,$m,Km,Qm,eg,tg,ng,ig,rg,Al,El,Cl,ya,Rl,Pl,Il,Ll,Qf,ag,sg,_i,ed,td,nd,id,rd,ad,sd,od,Oi,fr,Qs,eo,Dl,di,Nl,Ft,dc,ld,_n,og,zr,Mn,cd,ud,ka,hc,ii,bn,ri,pc,mc,Vr,fd,dd,hd,pd,ai,pi,vi,md,gc,dr,xc,_c,to,no,io,ro,vc,yc,Sc,Mc,bc,wc,Tc,Ac,Ec,ao,Cc,Rc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,Bc,kc,Oc,zc,Vc,Gc,Hc,Wc,qc,Xc,Yc,so,Zc,ys,Ul,bl,Uf,Ff,Bf,kf,lg,Jc,cg,zi,xn,Ss,Ms,Mt,wl,ug,fg,dg,hg,gd,pg,mg,xd,_d,gg,vd,Gn,Sa,Wv,em,ba,yg,ni,an,tm,gs,wa,jc,ue,Ln,k,cf,nm,je,uf,im,rm,ft,aa,Fl,ly,Ta,cy,df,ln,Et,Bl,Dn,bs,kl,Pt,sa,Kn,uy,fy,Ki,Zo,Rn,am,sm,Ui,ws,dy,om,oa,Ri,Jo,us,hy,py,lm,cm,um,fm,my,la,hf,pf,mf,vn,Rr,gy,Aa,bg,Qn,wr,tt,sn,Ts,Ir,ei,Pi,xf,Ii,ca,ua,dm,_f,vf,yf,Sf,Mf,bf,As,nr,Li,ti,jo,fa,da,ha,Qi,er,Tr,fs,$o,Ko,Ar,xy,Ht,Qo,_y,Hn,Ea,Ca,yt,vy,ds,Tf,Lr,yy,Vn,Af,pa,Pn,hs,ui,el,tl,Qt,Ef,Sy,My,In,by,Fi,Di,Cf,nl,il,Dr,Bi,hm,Er,rl,pm,al,sl,ol,mm,gm,xm,ll,cl,ul,Rf,fl,_m,dl,cn,Ol,Cr,Ty,pl,ir,vm,zl,Es,Vl,Gl,ym,ps,ml,Pf,Sm,Hl,Mm,bm,Wl,Cs,Nr,ki,Rs,Ps,mi,Is,ql,Nn,Ra,Xl,wm,Tm,If,Lf,Df,Yl,Ls,Zl,Ds,Jl,Ns,jl,Us,Of,$l,Fs,Pa,Gf,Pr,zs,jy,Vs,rr,Gs,Hs,Cg,Qy,eS,Wn,Kl,gi,Ql,ec,ar,tc,nc,ic,rc,Un,sr,ac,sc,oc,Ws,or,lc,Tl,cc,Pg,La,ga,uc,qs,Da,Xs,Nf,Nm,Um,Ys,yl,Sl,fi,Zs,tr,Fm,Bm,on,Hf,Js,Fr,Wf,js,xa,_a,Na,fc,Td,iS,Ad,rS,aS,sS,oS,lS,cS,uS,Ml,qf,Nt,SE,Ua,Xf,$s,Ks,Cd=he(()=>{lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},km=0,Yf=1,Om=2,Br=1,zm=2,Fa=3,ur=0,yn=1,xi=2,kr=0,Ba=1,Zf=2,Jf=3,jf=4,Vm=5,Or=100,Gm=101,Hm=102,Wm=103,qm=104,Xm=200,Ym=201,Zm=202,Jm=203,$f=204,Kf=205,jm=206,$m=207,Km=208,Qm=209,eg=210,tg=211,ng=212,ig=213,rg=214,Al=0,El=1,Cl=2,ya=3,Rl=4,Pl=5,Il=6,Ll=7,Qf=0,ag=1,sg=2,_i=0,ed=1,td=2,nd=3,id=4,rd=5,ad=6,sd=7,od=300,Oi=301,fr=302,Qs=303,eo=304,Dl=1e3,di=1001,Nl=1002,Ft=1003,dc=1004,ld=1005,_n=1006,og=1007,zr=1008,Mn=1009,cd=1010,ud=1011,ka=1012,hc=1013,ii=1014,bn=1015,ri=1016,pc=1017,mc=1018,Vr=1020,fd=35902,dd=35899,hd=1021,pd=1022,ai=1023,pi=1026,vi=1027,md=1028,gc=1029,dr=1030,xc=1031,_c=1033,to=33776,no=33777,io=33778,ro=33779,vc=35840,yc=35841,Sc=35842,Mc=35843,bc=36196,wc=37492,Tc=37496,Ac=37488,Ec=37489,ao=37490,Cc=37491,Rc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Bc=37816,kc=37817,Oc=37818,zc=37819,Vc=37820,Gc=37821,Hc=36492,Wc=36494,qc=36495,Xc=36283,Yc=36284,so=36285,Zc=36286,ys=2300,Ul=2301,bl=2302,Uf=2303,Ff=2400,Bf=2401,kf=2402,lg=3200,Jc=0,cg=1,zi="",xn="srgb",Ss="srgb-linear",Ms="linear",Mt="srgb",wl=7680,ug=519,fg=512,dg=513,hg=514,gd=515,pg=516,mg=517,xd=518,_d=519,gg=35044,vd="300 es",Gn=2e3,Sa=2001;Wv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wv.Float16Array=Float16Array);em={},ba=null;yg={[Al]:Al,[Cl]:Il,[Rl]:Rl,[ya]:Pl,[El]:El,[Il]:Cl,[Ll]:Ll,[Pl]:ya},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,gs=Math.PI/180,wa=180/Math.PI;jc={DEG2RAD:gs,RAD2DEG:wa,generateUUID:Gr,clamp:et,euclideanModulo:Sd,mapLinear:Xv,inverseLerp:Yv,lerp:xs,damp:Zv,pingpong:Jv,smoothstep:jv,smootherstep:$v,randInt:Kv,randFloat:Qv,randFloatSpread:ey,seededRandom:ty,degToRad:ny,radToDeg:iy,isPowerOfTwo:ry,ceilPowerOfTwo:ay,floorPowerOfTwo:oo,setQuaternionFromProperEuler:sy,normalize:Mg,denormalize:Sg},ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],f=a[s+0],h=a[s+1],p=a[s+2],v=a[s+3];if(d!==v||c!==f||l!==h||u!==p){let g=c*f+l*h+u*p+d*v;g<0&&(f=-f,h=-h,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);m=Math.sin(m*_)/w,o=Math.sin(o*_)/w,c=c*m+f*o,l=l*m+h*o,u=u*m+p*o,d=d*m+v*o}else{c=c*m+f*o,l=l*m+h*o,u=u*m+p*o,d=d*m+v*o;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=a[s],f=a[s+1],h=a[s+2],p=a[s+3];return e[t]=o*p+u*d+c*h-l*f,e[t+1]=c*p+u*f+l*d-o*h,e[t+2]=l*p+u*h+o*f-c*d,e[t+3]=u*p-o*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(a/2),f=c(i/2),h=c(r/2),p=c(a/2);switch(s){case"XYZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d+f*h*p;break;case"YZX":this._x=f*u*d+l*h*p,this._y=l*h*d+f*u*p,this._z=l*u*p-f*h*d,this._w=l*u*d-f*h*p;break;case"XZY":this._x=f*u*d-l*h*p,this._y=l*h*d-f*u*p,this._z=l*u*p+f*h*d,this._w=l*u*d+f*h*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(a-l)*h,this._z=(s-r)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(a-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(s-r)/h,this._x=(a+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*o+r*l-a*c,this._y=r*u+s*c+a*o-i*l,this._z=a*u+s*l+i*c-r*o,this._w=s*u-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),u=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+c*l+s*d-o*u,this.y=i+c*u+o*l-a*d,this.z=r+c*d+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new k,nm=new Ln,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],v=r[0],g=r[3],m=r[6],_=r[1],w=r[4],y=r[7],C=r[2],b=r[5],x=r[8];return a[0]=s*v+o*_+c*C,a[3]=s*g+o*w+c*b,a[6]=s*m+o*y+c*x,a[1]=l*v+u*_+d*C,a[4]=l*g+u*w+d*b,a[7]=l*m+u*y+d*x,a[2]=f*v+h*_+p*C,a[5]=f*g+h*w+p*b,a[8]=f*m+h*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-i*a*u+i*o*c+r*a*l-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*s-o*l,f=o*c-u*a,h=l*a-s*c,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(r*l-u*i)*v,e[2]=(o*i-r*s)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*a-o*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uf.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uf.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uf=new je,im=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=oy();Fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{aa===void 0&&(aa=Ma("canvas")),aa.width=e.width,aa.height=e.height;let r=aa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=aa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ni(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ni(t[i]/255)*255):t[i]=Ni(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ly=0,Ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ff(r[s].image)):a.push(ff(r[s]))}else a=ff(r);i.url=a}return t||(e.images[this.uuid]=i),i}};cy=0,df=new k,ln=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,r=di,a=_n,s=zr,o=ai,c=Mn,l=n.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cy++}),this.uuid=Gr(),this.name="",this.source=new Ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dl:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dl:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=od;ln.DEFAULT_ANISOTROPY=1;Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(h+1)/2,C=(m+1)/2,b=(u+f)/4,x=(d+v)/4,M=(p+g)/4;return w>y&&w>C?w<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(w),r=b/i,a=x/i):y>C?y<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),i=b/r,a=M/r):C<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(C),i=x/a,r=M/a),this.set(i,r,a,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(f-u)/_,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new ln({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ta(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bs=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kl=class extends ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,c,l,u,d,f,h,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,u,d,f,h,p,v,g)}set(e,t,i,r,a,s,o,c,l,u,d,f,h,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/sa.setFromMatrixColumn(e,0).length(),a=1/sa.setFromMatrixColumn(e,1).length(),s=1/sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=s*u,h=s*d,p=o*u,v=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+p*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=p+h*l,t[10]=s*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,p=l*u,v=l*d;t[0]=f+v*o,t[4]=p*o-h,t[8]=s*l,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=h*o-p,t[6]=v+f*o,t[10]=s*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,p=l*u,v=l*d;t[0]=f-v*o,t[4]=-s*d,t[8]=p+h*o,t[1]=h+p*o,t[5]=s*u,t[9]=v-f*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){let f=s*u,h=s*d,p=o*u,v=o*d;t[0]=c*u,t[4]=p*l-h,t[8]=f*l+v,t[1]=c*d,t[5]=v*l+f,t[9]=h*l-p,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){let f=s*c,h=s*l,p=o*c,v=o*l;t[0]=c*u,t[4]=v-f*d,t[8]=p*d+h,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*d+p,t[10]=f-v*d}else if(e.order==="XZY"){let f=s*c,h=s*l,p=o*c,v=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+v,t[5]=s*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uy,e,fy)}lookAt(e,t,i){let r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ki.crossVectors(i,Rn),Ki.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ki.crossVectors(i,Rn)),Ki.normalize(),Zo.crossVectors(Rn,Ki),r[0]=Ki.x,r[4]=Zo.x,r[8]=Rn.x,r[1]=Ki.y,r[5]=Zo.y,r[9]=Rn.y,r[2]=Ki.z,r[6]=Zo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],w=i[7],y=i[11],C=i[15],b=r[0],x=r[4],M=r[8],D=r[12],I=r[1],N=r[5],V=r[9],A=r[13],P=r[2],E=r[6],U=r[10],B=r[14],W=r[3],G=r[7],Y=r[11],ne=r[15];return a[0]=s*b+o*I+c*P+l*W,a[4]=s*x+o*N+c*E+l*G,a[8]=s*M+o*V+c*U+l*Y,a[12]=s*D+o*A+c*B+l*ne,a[1]=u*b+d*I+f*P+h*W,a[5]=u*x+d*N+f*E+h*G,a[9]=u*M+d*V+f*U+h*Y,a[13]=u*D+d*A+f*B+h*ne,a[2]=p*b+v*I+g*P+m*W,a[6]=p*x+v*N+g*E+m*G,a[10]=p*M+v*V+g*U+m*Y,a[14]=p*D+v*A+g*B+m*ne,a[3]=_*b+w*I+y*P+C*W,a[7]=_*x+w*N+y*E+C*G,a[11]=_*M+w*V+y*U+C*Y,a[15]=_*D+w*A+y*B+C*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=c*h-l*f,w=o*h-l*d,y=o*f-c*d,C=s*h-l*u,b=s*f-c*u,x=s*d-o*u;return t*(v*_-g*w+m*y)-i*(p*_-g*C+m*b)+r*(p*w-v*C+m*x)-a*(p*y-v*b+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-i*(a*u-o*c)+r*(a*l-s*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-i*s,w=t*c-r*s,y=t*l-a*s,C=i*c-r*o,b=i*l-a*o,x=r*l-a*c,M=u*v-d*p,D=u*g-f*p,I=u*m-h*p,N=d*g-f*v,V=d*m-h*v,A=f*m-h*g,P=_*A-w*V+y*N+C*I-b*D+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/P;return e[0]=(o*A-c*V+l*N)*E,e[1]=(r*V-i*A-a*N)*E,e[2]=(v*x-g*b+m*C)*E,e[3]=(f*b-d*x-h*C)*E,e[4]=(c*I-s*A-l*D)*E,e[5]=(t*A-r*I+a*D)*E,e[6]=(g*y-p*x-m*w)*E,e[7]=(u*x-f*y+h*w)*E,e[8]=(s*V-o*I+l*M)*E,e[9]=(i*I-t*V-a*M)*E,e[10]=(p*b-v*y+m*_)*E,e[11]=(d*y-u*b-h*_)*E,e[12]=(o*D-s*N-c*M)*E,e[13]=(t*N-i*D+r*M)*E,e[14]=(v*w-p*C-g*_)*E,e[15]=(u*C-d*w+f*_)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,u=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*s,0,l*c-r*o,u*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,u=s+s,d=o+o,f=a*l,h=a*u,p=a*d,v=s*u,g=s*d,m=o*d,_=c*l,w=c*u,y=c*d,C=i.x,b=i.y,x=i.z;return r[0]=(1-(v+m))*C,r[1]=(h+y)*C,r[2]=(p-w)*C,r[3]=0,r[4]=(h-y)*b,r[5]=(1-(f+m))*b,r[6]=(g+_)*b,r[7]=0,r[8]=(p+w)*x,r[9]=(g-_)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=sa.set(r[0],r[1],r[2]).length(),o=sa.set(r[4],r[5],r[6]).length(),c=sa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Kn.copy(this);let l=1/s,u=1/o,d=1/c;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,t.setFromRotationMatrix(Kn),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,a,s,o=Gn,c=!1){let l=this.elements,u=2*a/(t-e),d=2*a/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),p,v;if(c)p=a/(s-a),v=s*a/(s-a);else if(o===Gn)p=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Sa)p=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Gn,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),p,v;if(c)p=1/(s-a),v=s/(s-a);else if(o===Gn)p=-2/(s-a),v=-(s+a)/(s-a);else if(o===Sa)p=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sa=new k,Kn=new Pt,uy=new k(0,0,0),fy=new k(1,1,1),Ki=new k,Zo=new k,Rn=new k,am=new Pt,sm=new Ln,Ui=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-et(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dy=0,om=new k,oa=new Ln,Ri=new Pt,Jo=new k,us=new k,hy=new k,py=new Ln,lm=new k(1,0,0),cm=new k(0,1,0),um=new k(0,0,1),fm={type:"added"},my={type:"removed"},la={type:"childadded",child:null},hf={type:"childremoved",child:null},pf=!0,mf=!0,vn=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Ui,i=new Ln,r=new k(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new je}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=pf,this.matrixWorldAutoUpdate=mf,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(um,e)}translateOnAxis(e,t){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Jo.copy(e):Jo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(us,Jo,this.up):Ri.lookAt(Jo,us,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),oa.setFromRotationMatrix(Ri),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),la.child=e,this.dispatchEvent(la),la.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(my),hf.child=e,this.dispatchEvent(hf),hf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),la.child=e,this.dispatchEvent(la),la.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,hy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,py,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];a(e.shapes,d)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){let o=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),p=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mf=e}};vn.DEFAULT_UP=new k(0,1,0);Rr=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&f>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},wr={h:0,s:0,l:0};tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Sd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=gf(s,a,e+1/3),this.g=gf(s,a,e),this.b=gf(s,a,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function i(a){a!==void 0&&parseFloat(a)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=bg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ft.workingToColorSpace(sn.copy(this),e),Math.round(et(sn.r*255,0,255))*65536+Math.round(et(sn.g*255,0,255))*256+Math.round(et(sn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(sn.copy(this),t);let i=sn.r,r=sn.g,a=sn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),c,l,u=(o+s)/2;if(o===s)c=0,l=0;else{let d=s-o;switch(l=u<=.5?d/(s+o):d/(2-s-o),s){case i:c=(r-a)/d+(r<a?6:0);break;case r:c=(a-i)/d+2;break;case a:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=xn){ft.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,r=sn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(wr),Qn.s===0&&(Qn.h=wr.h),wr.s===0&&(wr.h=Qn.h);let i=xs(Qn.h,wr.h,t),r=xs(Qn.s,wr.s,t),a=xs(Qn.l,wr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new tt;tt.NAMES=bg;Ts=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ir=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new k,Pi=new k,xf=new k,Ii=new k,ca=new k,ua=new k,dm=new k,_f=new k,vf=new k,yf=new k,Sf=new Et,Mf=new Et,bf=new Et,As=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ei.subVectors(e,t),r.cross(ei);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ei.subVectors(r,t),Pi.subVectors(i,t),xf.subVectors(e,t);let s=ei.dot(ei),o=ei.dot(Pi),c=ei.dot(xf),l=Pi.dot(Pi),u=Pi.dot(xf),d=s*l-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,p=(s*u-o*c)*f;return a.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Ii.x),c.addScaledVector(s,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return Sf.setScalar(0),Mf.setScalar(0),bf.setScalar(0),Sf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,i),bf.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Sf,a.x),s.addScaledVector(Mf,a.y),s.addScaledVector(bf,a.z),s}static isFrontFacing(e,t,i,r){return ei.subVectors(i,t),Pi.subVectors(e,t),ei.cross(Pi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;ca.subVectors(r,i),ua.subVectors(a,i),_f.subVectors(e,i);let c=ca.dot(_f),l=ua.dot(_f);if(c<=0&&l<=0)return t.copy(i);vf.subVectors(e,r);let u=ca.dot(vf),d=ua.dot(vf);if(u>=0&&d<=u)return t.copy(r);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return s=c/(c-u),t.copy(i).addScaledVector(ca,s);yf.subVectors(e,a);let h=ca.dot(yf),p=ua.dot(yf);if(p>=0&&h<=p)return t.copy(a);let v=h*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(ua,o);let g=u*p-h*d;if(g<=0&&d-u>=0&&h-p>=0)return dm.subVectors(a,r),o=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(dm,o);let m=1/(g+v+f);return s=v*m,o=f*m,t.copy(i).addScaledVector(ca,s).addScaledVector(ua,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ti):ti.fromBufferAttribute(a,s),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fs),$o.subVectors(this.max,fs),fa.subVectors(e.a,fs),da.subVectors(e.b,fs),ha.subVectors(e.c,fs),!wf(xy,fa,da,ha,$o)))return!1;Qi.subVectors(da,fa),er.subVectors(ha,da),Tr.subVectors(fa,ha);let t=[0,-Qi.z,Qi.y,0,-er.z,er.y,0,-Tr.z,Tr.y,Qi.z,0,-Qi.x,er.z,0,-er.x,Tr.z,0,-Tr.x,-Qi.y,Qi.x,0,-er.y,er.x,0,-Tr.y,Tr.x,0];return wf(t,fa,da,ha,$o)?(Ko.crossVectors(Qi,er),t=[Ko.x,Ko.y,Ko.z],wf(t,fa,da,ha,$o)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new k,new k,new k,new k,new k,new k,new k,new k],ti=new k,jo=new nr,fa=new k,da=new k,ha=new k,Qi=new k,er=new k,Tr=new k,fs=new k,$o=new k,Ko=new k,Ar=new k,xy=[1,0,0,0,1,0,0,0,1];Ht=new k,Qo=new ue,_y=0,Hn=class extends ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_y++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gg,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Md(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mg(e,this.array)}},Ea=class extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ca=class extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},yt=class extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},vy=new nr,ds=new k,Tf=new k,Lr=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vy.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ds,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Tf)),this.expandByPoint(ds.copy(e.center).sub(Tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yy=0,Vn=new Pt,Af=new vn,pa=new k,Pn=new nr,hs=new nr,ui=new k,el=new k,tl=new k,Qt=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hv(e)?Ca:Ea)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new je().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,i){return Vn.makeTranslation(e,t,i),this.applyMatrix4(Vn),this}scale(e,t,i){return Vn.makeScale(e,t,i),this.applyMatrix4(Vn),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pa).negate(),this.translate(pa.x,pa.y,pa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new yt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Pn.setFromBufferAttribute(a),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,Pn.min),tl.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(el.addVectors(Pn.min,hs.min),tl.addVectors(Pn.max,hs.max),Pn.expandByPoint(el),Pn.expandByPoint(tl)):(Pn.expandByPoint(hs.min),Pn.expandByPoint(hs.max))}Pn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)ui.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(ui));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ui.fromBufferAttribute(o,l),c&&(pa.fromBufferAttribute(e,l),ui.add(pa)),r=Math.max(r,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new k,c[D]=new k;let u=new k,d=new k,f=new k,h=new ue,p=new ue,v=new ue,g=new k,m=new k;function _(D,I,N){l[D]=l[I]=l[N]=1,u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,I),f.fromBufferAttribute(i,N),h.fromBufferAttribute(a,D),p.fromBufferAttribute(a,I),v.fromBufferAttribute(a,N),d.sub(u),f.sub(u),p.sub(h),v.sub(h);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(V),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(V),o[D].add(g),o[I].add(g),o[N].add(g),c[D].add(m),c[I].add(m),c[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,I=w.length;D<I;++D){let N=w[D],V=N.start,A=N.count;for(let P=V,E=Math.min(e.count,V+A);P<E;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new k,C=new k,b=new k,x=new k;function M(D){b.fromBufferAttribute(r,D),x.copy(b);let I=o[D];y.copy(I),y.sub(b.multiplyScalar(b.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),C.crossVectors(x,I);let V=C.dot(c[D])<0?-1:1;s.setXYZW(D,y.x,y.y,y.z,V)}for(let D=0,I=i.count;D<I;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new k,a=new k,s=new k,o=new k,c=new k,l=new k,u=new k,d=new k;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?h=c[v]*o.data.stride+o.offset:h=c[v]*u;for(let m=0;m<u;m++)f[p++]=l[h++]}return new Hn(f,u,d)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,i);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,c=s.length;o<c;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],d=a[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,u=s.length;l<u;l++){let d=s[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ef=new k,Sy=new k,My=new je,In=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ef.subVectors(i,t).cross(Sy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ef),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||My.getNormalMatrix(e),r=this.coplanarPoint(Ef).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},by=0,Fi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ba,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$f,this.blendDst=Kf,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ug,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let c=a[o];delete c.metadata,s.push(c)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Di=new k,Cf=new k,nl=new k,il=new k,Dr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Cf.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),il.copy(this.origin).sub(Cf);let a=e.distanceTo(t)*.5,s=-this.direction.dot(nl),o=il.dot(this.direction),c=-il.dot(nl),l=il.lengthSq(),u=Math.abs(1-s*s),d,f,h,p;if(u>0)if(d=s*c-o,f=s*o-c,p=a*u,d>=0)if(f>=-p)if(f<=p){let v=1/u;d*=v,f*=v,h=d*(d+s*f+2*o)+f*(s*d+f+2*c)+l}else f=a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;else f=-a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-p?(d=Math.max(0,-(-s*a+o)),f=d>0?-a:Math.min(Math.max(-a,-c),a),h=-d*d+f*(f+2*c)+l):f<=p?(d=0,f=Math.min(Math.max(-a,-c),a),h=f*(f+2*c)+l):(d=Math.max(0,-(s*a+o)),f=d>0?a:Math.min(Math.max(-a,-c),a),h=-d*d+f*(f+2*c)+l);else f=s>0?-a:a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Cf).addScaledVector(nl,f),h}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),r=Di.dot(Di)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-s.x,f=e.y-s.y,h=e.z-s.z,p=t.x-s.x,v=t.y-s.y,g=t.z-s.z,m=i.x-s.x,_=i.y-s.y,w=i.z-s.z,y=Math.abs(c),C=Math.abs(l),b=Math.abs(u),x,M,D,I,N,V,A,P,E,U,B,W;if(y>=C&&y>=b?(D=c,V=d,E=p,W=m,c>=0?(x=l,M=u,I=f,N=h,A=v,P=g,U=_,B=w):(x=u,M=l,I=h,N=f,A=g,P=v,U=w,B=_)):C>=b?(D=l,V=f,E=v,W=_,l>=0?(x=u,M=c,I=h,N=d,A=g,P=p,U=w,B=m):(x=c,M=u,I=d,N=h,A=p,P=g,U=m,B=w)):(D=u,V=h,E=g,W=w,u>=0?(x=c,M=l,I=d,N=f,A=p,P=v,U=m,B=_):(x=l,M=c,I=f,N=d,A=v,P=p,U=_,B=m)),D===0)return null;let G=x/D,Y=M/D,ne=1/D,oe=I-G*V,Le=N-Y*V,$=A-G*E,me=P-Y*E,Re=U-G*W,Ue=B-Y*W,ye=Re*me-Ue*$,ze=oe*Ue-Le*Re,wt=$*Le-me*oe;if(r){if(ye<0||ze<0||wt<0)return null}else if((ye<0||ze<0||wt<0)&&(ye>0||ze>0||wt>0))return null;let Ve=ye+ze+wt;if(Ve===0)return null;let Ke=ne*(ye*V+ze*E+wt*W);return(Ve>0?Ke<0:Ke>0)?null:this.at(Ke/Ve,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hm=new Pt,Er=new Dr,rl=new Lr,pm=new k,al=new k,sl=new k,ol=new k,mm=new k,gm=new k,xm=new k,ll=new ue,cl=new ue,ul=new ue,Rf=new Et,fl=new Et,_m=new k,dl=new k,cn=class extends vn{constructor(e=new Qt,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let c=this.morphTargetInfluences;if(s&&c){fl.setScalar(0);for(let l=0,u=s.length;l<u;l++){let d=c[l];d!==0&&(Rf.fromBufferAttribute(s[l],t),o?fl.addScaledVector(Rf,d):fl.addScaledVector(Rf.sub(i),d))}i.add(fl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(a),Er.copy(e.ray).recast(e.near),!(rl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(rl,pm)===null||Er.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(a).invert(),Er.copy(e.ray).applyMatrix4(hm),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=_,C=w;y<C;y+=3){let b=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);r=hl(this,m,e,i,l,u,d,b,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);r=hl(this,s,e,i,l,u,d,_,w,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,v=f.length;p<v;p++){let g=f[p],m=s[g.materialIndex],_=Math.max(g.start,h.start),w=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let y=_,C=w;y<C;y+=3){let b=y,x=y+1,M=y+2;r=hl(this,m,e,i,l,u,d,b,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let g=p,m=v;g<m;g+=3){let _=g,w=g+1,y=g+2;r=hl(this,s,e,i,l,u,d,_,w,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Ol=class extends ln{constructor(e=null,t=1,i=1,r,a,s,o,c,l=Ft,u=Ft,d,f){super(null,s,o,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cr=new Lr,Ty=new ue(.5,.5),pl=new k,ir=class{constructor(e=new In,t=new In,i=new In,r=new In,a=new In,s=new In){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gn,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],u=a[4],d=a[5],f=a[6],h=a[7],p=a[8],v=a[9],g=a[10],m=a[11],_=a[12],w=a[13],y=a[14],C=a[15];if(r[0].setComponents(l-s,h-u,m-p,C-_).normalize(),r[1].setComponents(l+s,h+u,m+p,C+_).normalize(),r[2].setComponents(l+o,h+d,m+v,C+w).normalize(),r[3].setComponents(l-o,h-d,m-v,C-w).normalize(),i)r[4].setComponents(c,f,g,y).normalize(),r[5].setComponents(l-c,h-f,m-g,C-y).normalize();else if(r[4].setComponents(l-c,h-f,m-g,C-y).normalize(),t===Gn)r[5].setComponents(l+c,h+f,m+g,C+y).normalize();else if(t===Sa)r[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=Ty.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(pl.x=r.normal.x>0?e.max.x:e.min.x,pl.y=r.normal.y>0?e.max.y:e.min.y,pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vm=new Pt,zl=class n{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];vm.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new ir),i[r].setFromProjectionMatrix(vm,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Es=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Vl=new k,Gl=new k,ym=new Pt,ps=new Dr,ml=new Lr,Pf=new k,Sm=new k,Hl=class extends vn{constructor(e=new Qt,t=new Es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Vl.fromBufferAttribute(t,r-1),Gl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Vl.distanceTo(Gl);e.setAttribute("lineDistance",new yt(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(r),ml.radius+=a,e.ray.intersectsSphere(ml)===!1)return;ym.copy(r).invert(),ps.copy(e.ray).applyMatrix4(ym);let o=a/r.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let v=h,g=p-1;v<g;v+=l){let m=u.getX(v),_=u.getX(v+1),w=gl(this,e,ps,c,m,_,v);w&&t.push(w)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(h),m=gl(this,e,ps,c,v,g,p-1);m&&t.push(m)}}else{let h=Math.max(0,s.start),p=Math.min(f.count,s.start+s.count);for(let v=h,g=p-1;v<g;v+=l){let m=gl(this,e,ps,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=gl(this,e,ps,c,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};Mm=new k,bm=new k,Wl=class extends Hl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Mm.fromBufferAttribute(t,r),bm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Mm.distanceTo(bm);e.setAttribute("lineDistance",new yt(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cs=class extends ln{constructor(e=[],t=Oi,i,r,a,s,o,c,l,u){super(e,t,i,r,a,s,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nr=class extends ln{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ki=class extends ln{constructor(e,t,i=ii,r,a,s,o=Ft,c=Ft,l,u=pi,d=1){if(u!==pi&&u!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,a,s,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rs=class extends ki{constructor(e,t=ii,i=Oi,r,a,s=Ft,o=Ft,c,l=pi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ps=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class n extends Qt{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,t,e,s,a,0),p("z","y","x",1,-1,i,t,-e,s,a,1),p("x","z","y",1,1,e,i,t,r,s,2),p("x","z","y",1,-1,e,i,-t,r,s,3),p("x","y","z",1,-1,e,t,i,r,a,4),p("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function p(v,g,m,_,w,y,C,b,x,M,D){let I=y/x,N=C/M,V=y/2,A=C/2,P=b/2,E=x+1,U=M+1,B=0,W=0,G=new k;for(let Y=0;Y<U;Y++){let ne=Y*N-A;for(let oe=0;oe<E;oe++){let Le=oe*I-V;G[v]=Le*_,G[g]=ne*w,G[m]=P,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=b>0?1:-1,u.push(G.x,G.y,G.z),d.push(oe/x),d.push(1-Y/M),B+=1}}for(let Y=0;Y<M;Y++)for(let ne=0;ne<x;ne++){let oe=f+ne+E*Y,Le=f+ne+E*(Y+1),$=f+(ne+1)+E*(Y+1),me=f+(ne+1)+E*Y;c.push(oe,Le,me),c.push(Le,$,me),W+=6}o.addGroup(h,W,D),h+=W,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Is=class n extends Qt{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),a=Math.floor(a);let u=[],d=[],f=[],h=[],p=0,v=[],g=i/2,m=0;_(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(h,2));function _(){let y=new k,C=new k,b=0,x=(t-e)/i;for(let M=0;M<=a;M++){let D=[],I=M/a,N=I*(t-e)+e;for(let V=0;V<=r;V++){let A=V/r,P=A*c+o,E=Math.sin(P),U=Math.cos(P);C.x=N*E,C.y=-I*i+g,C.z=N*U,d.push(C.x,C.y,C.z),y.set(E,x,U).normalize(),f.push(y.x,y.y,y.z),h.push(A,1-I),D.push(p++)}v.push(D)}for(let M=0;M<r;M++)for(let D=0;D<a;D++){let I=v[D][M],N=v[D+1][M],V=v[D+1][M+1],A=v[D][M+1];(e>0||D!==0)&&(u.push(I,N,A),b+=3),(t>0||D!==a-1)&&(u.push(N,V,A),b+=3)}l.addGroup(m,b,0),m+=b}function w(y){let C=p,b=new ue,x=new k,M=0,D=y===!0?e:t,I=y===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,g*I,0),f.push(0,I,0),h.push(.5,.5),p++;let N=p;for(let V=0;V<=r;V++){let P=V/r*c+o,E=Math.cos(P),U=Math.sin(P);x.x=D*U,x.y=g*I,x.z=D*E,d.push(x.x,x.y,x.z),f.push(0,I,0),b.x=E*.5+.5,b.y=U*.5*I+.5,h.push(b.x,b.y),p++}for(let V=0;V<r;V++){let A=C+V,P=N+V;y===!0?u.push(P,P+1,A):u.push(P+1,P,A),M+=3}l.addGroup(m,M,y===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ql=class n extends Qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),l(i),u(),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(a.slice(),3)),this.setAttribute("uv",new yt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new k,y=new k,C=new k;for(let b=0;b<t.length;b+=3)h(t[b+0],w),h(t[b+1],y),h(t[b+2],C),c(w,y,C,_)}function c(_,w,y,C){let b=C+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let D=_.clone().lerp(y,M/b),I=w.clone().lerp(y,M/b),N=b-M;for(let V=0;V<=N;V++)V===0&&M===b?x[M][V]=D:x[M][V]=D.clone().lerp(I,V/N)}for(let M=0;M<b;M++)for(let D=0;D<2*(b-M)-1;D++){let I=Math.floor(D/2);D%2===0?(f(x[M][I+1]),f(x[M+1][I]),f(x[M][I])):(f(x[M][I+1]),f(x[M+1][I+1]),f(x[M+1][I]))}}function l(_){let w=new k;for(let y=0;y<a.length;y+=3)w.x=a[y+0],w.y=a[y+1],w.z=a[y+2],w.normalize().multiplyScalar(_),a[y+0]=w.x,a[y+1]=w.y,a[y+2]=w.z}function u(){let _=new k;for(let w=0;w<a.length;w+=3){_.x=a[w+0],_.y=a[w+1],_.z=a[w+2];let y=g(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;s.push(y,1-C)}p(),d()}function d(){for(let _=0;_<s.length;_+=6){let w=s[_+0],y=s[_+2],C=s[_+4],b=Math.max(w,y,C),x=Math.min(w,y,C);b>.9&&x<.1&&(w<.2&&(s[_+0]+=1),y<.2&&(s[_+2]+=1),C<.2&&(s[_+4]+=1))}}function f(_){a.push(_.x,_.y,_.z)}function h(_,w){let y=_*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function p(){let _=new k,w=new k,y=new k,C=new k,b=new ue,x=new ue,M=new ue;for(let D=0,I=0;D<a.length;D+=9,I+=6){_.set(a[D+0],a[D+1],a[D+2]),w.set(a[D+3],a[D+4],a[D+5]),y.set(a[D+6],a[D+7],a[D+8]),b.set(s[I+0],s[I+1]),x.set(s[I+2],s[I+3]),M.set(s[I+4],s[I+5]),C.copy(_).add(w).add(y).divideScalar(3);let N=g(C);v(b,I+0,_,N),v(x,I+2,w,N),v(M,I+4,y,N)}}function v(_,w,y,C){C<0&&_.x===1&&(s[w]=_.x-1),y.x===0&&y.z===0&&(s[w]=C/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,c=a-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-s,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(a-1);let u=i[r],f=i[r+1]-u,h=(s-u)/f;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),c=t||(s.isVector2?new ue:new k);return c.copy(o).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],a=[],s=[],o=new k,c=new Pt;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new k)}a[0]=new k,s[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(et(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(c.makeRotationAxis(o,p))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(et(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let p=1;p<=e;p++)a[p].applyMatrix4(c.makeRotationAxis(r[p],h*p)),s[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends Nn{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xl=class extends Ra{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};wm=new k,Tm=new k,If=new bd,Lf=new bd,Df=new bd,Yl=class extends Nn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),c=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%a]:(Tm.subVectors(r[0],r[1]).add(r[0]),l=Tm);let d=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(wm.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=wm),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),If.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,p,v,g),Lf.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,p,v,g),Df.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(If.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Lf.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Df.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(If.calc(c),Lf.calc(c),Df.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ls=class extends Nn{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vs(e,r.x,a.x,s.x,o.x),vs(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends Nn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(vs(e,r.x,a.x,s.x,o.x),vs(e,r.y,a.y,s.y,o.y),vs(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ds=class extends Nn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends Nn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ns=class extends Nn{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends Nn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y),_s(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Us=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,c=r[s===0?s:s-1],l=r[s],u=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(Am(o,c.x,l.x,u.x,d.x),Am(o,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Yl,CubicBezierCurve:Ls,CubicBezierCurve3:Zl,EllipseCurve:Ra,LineCurve:Ds,LineCurve3:Jl,QuadraticBezierCurve:Ns,QuadraticBezierCurve3:jl,SplineCurve:Us}),$l=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],c=o.getLength(),l=c===0?0:1-s/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Of[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Fs=class extends $l{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ds(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ns(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Ls(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Us(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,a,s,o,c),this}absellipse(e,t,i,r,a,s,o,c){let l=new Ra(e,t,i,r,a,s,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class extends Fs{constructor(e){super(e),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Fs().fromJSON(r))}return this}};Gf=class{static triangulate(e,t,i=2){return Dy(e,t,i)}},Pr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Cm(e),Rm(i,e);let s=e.length;t.forEach(Cm);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,Rm(i,t[c]);let o=Gf.triangulate(i,r);for(let c=0;c<o.length;c+=3)a.push(o.slice(c,c+3));return a}};zs=class n extends Qt{constructor(e=new Pa([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];s(l)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(a,2)),this.computeVertexNormals();function s(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:jy,w,y=!1,C,b,x,M;if(m){w=m.getSpacedPoints(u),y=!0,f=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(u,ee),b=new k,x=new k,M=new k}f||(g=0,h=0,p=0,v=0);let D=o.extractPoints(l),I=D.shape,N=D.holes;!Pr.isClockWise(I)&&(I=I.reverse());for(let ee=0,de=N.length;ee<de;ee++){let fe=N[ee];Pr.isClockWise(fe)&&(N[ee]=fe.reverse())}function A(ee){let fe=10000000000000001e-36,Pe=ee[0];for(let ge=1;ge<=ee.length;ge++){let He=ge%ee.length,ke=ee[He],$e=ke.x-Pe.x,rt=ke.y-Pe.y,ht=$e*$e+rt*rt,L=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Pe.x),Math.abs(Pe.y)),Se=fe*L*L;if(ht<=Se){ee.splice(He,1),ge--;continue}Pe=ke}}A(I),N.forEach(A);let P=N.length,E=I;for(let ee=0;ee<P;ee++){let de=N[ee];I=I.concat(de)}function U(ee,de,fe){return de||Ye("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,fe)}let B=I.length;function W(ee,de,fe){let Pe,ge,He,ke=ee.x-de.x,$e=ee.y-de.y,rt=fe.x-ee.x,ht=fe.y-ee.y,L=ke*ke+$e*$e,Se=ke*ht-$e*rt;if(Math.abs(Se)>Number.EPSILON){let we=Math.sqrt(L),Xe=Math.sqrt(rt*rt+ht*ht),te=de.x-$e/we,pt=de.y+ke/we,xe=fe.x-ht/Xe,Ne=fe.y+rt/Xe,R=((xe-te)*ht-(Ne-pt)*rt)/(ke*ht-$e*rt);Pe=te+ke*R-ee.x,ge=pt+$e*R-ee.y;let S=Pe*Pe+ge*ge;if(S<=2)return new ue(Pe,ge);He=Math.sqrt(S/2)}else{let we=!1;ke>Number.EPSILON?rt>Number.EPSILON&&(we=!0):ke<-Number.EPSILON?rt<-Number.EPSILON&&(we=!0):Math.sign($e)===Math.sign(ht)&&(we=!0),we?(Pe=-$e,ge=ke,He=Math.sqrt(L)):(Pe=ke,ge=$e,He=Math.sqrt(L/2))}return new ue(Pe/He,ge/He)}let G=[];for(let ee=0,de=E.length,fe=de-1,Pe=ee+1;ee<de;ee++,fe++,Pe++)fe===de&&(fe=0),Pe===de&&(Pe=0),G[ee]=W(E[ee],E[fe],E[Pe]);let Y=[],ne,oe=G.concat();for(let ee=0,de=P;ee<de;ee++){let fe=N[ee];ne=[];for(let Pe=0,ge=fe.length,He=ge-1,ke=Pe+1;Pe<ge;Pe++,He++,ke++)He===ge&&(He=0),ke===ge&&(ke=0),ne[Pe]=W(fe[Pe],fe[He],fe[ke]);Y.push(ne),oe=oe.concat(ne)}let Le;if(g===0)Le=Pr.triangulateShape(E,N);else{let ee=[],de=[];for(let fe=0;fe<g;fe++){let Pe=fe/g,ge=h*Math.cos(Pe*Math.PI/2),He=p*Math.sin(Pe*Math.PI/2)+v;for(let ke=0,$e=E.length;ke<$e;ke++){let rt=U(E[ke],G[ke],He);ze(rt.x,rt.y,-ge),Pe===0&&ee.push(rt)}for(let ke=0,$e=P;ke<$e;ke++){let rt=N[ke];ne=Y[ke];let ht=[];for(let L=0,Se=rt.length;L<Se;L++){let we=U(rt[L],ne[L],He);ze(we.x,we.y,-ge),Pe===0&&ht.push(we)}Pe===0&&de.push(ht)}}Le=Pr.triangulateShape(ee,de)}let $=Le.length,me=p+v;for(let ee=0;ee<B;ee++){let de=f?U(I[ee],oe[ee],me):I[ee];y?(x.copy(C.normals[0]).multiplyScalar(de.x),b.copy(C.binormals[0]).multiplyScalar(de.y),M.copy(w[0]).add(x).add(b),ze(M.x,M.y,M.z)):ze(de.x,de.y,0)}for(let ee=1;ee<=u;ee++)for(let de=0;de<B;de++){let fe=f?U(I[de],oe[de],me):I[de];y?(x.copy(C.normals[ee]).multiplyScalar(fe.x),b.copy(C.binormals[ee]).multiplyScalar(fe.y),M.copy(w[ee]).add(x).add(b),ze(M.x,M.y,M.z)):ze(fe.x,fe.y,d/u*ee)}for(let ee=g-1;ee>=0;ee--){let de=ee/g,fe=h*Math.cos(de*Math.PI/2),Pe=p*Math.sin(de*Math.PI/2)+v;for(let ge=0,He=E.length;ge<He;ge++){let ke=U(E[ge],G[ge],Pe);ze(ke.x,ke.y,d+fe)}for(let ge=0,He=N.length;ge<He;ge++){let ke=N[ge];ne=Y[ge];for(let $e=0,rt=ke.length;$e<rt;$e++){let ht=U(ke[$e],ne[$e],Pe);y?ze(ht.x,ht.y+w[u-1].y,w[u-1].x+fe):ze(ht.x,ht.y,d+fe)}}}Re(),Ue();function Re(){let ee=r.length/3;if(f){let de=0,fe=B*de;for(let Pe=0;Pe<$;Pe++){let ge=Le[Pe];wt(ge[2]+fe,ge[1]+fe,ge[0]+fe)}de=u+g*2,fe=B*de;for(let Pe=0;Pe<$;Pe++){let ge=Le[Pe];wt(ge[0]+fe,ge[1]+fe,ge[2]+fe)}}else{for(let de=0;de<$;de++){let fe=Le[de];wt(fe[2],fe[1],fe[0])}for(let de=0;de<$;de++){let fe=Le[de];wt(fe[0]+B*u,fe[1]+B*u,fe[2]+B*u)}}i.addGroup(ee,r.length/3-ee,0)}function Ue(){let ee=r.length/3,de=0;ye(E,de),de+=E.length;for(let fe=0,Pe=N.length;fe<Pe;fe++){let ge=N[fe];ye(ge,de),de+=ge.length}i.addGroup(ee,r.length/3-ee,1)}function ye(ee,de){let fe=ee.length;for(;--fe>=0;){let Pe=fe,ge=fe-1;ge<0&&(ge=ee.length-1);for(let He=0,ke=u+g*2;He<ke;He++){let $e=B*He,rt=B*(He+1),ht=de+Pe+$e,L=de+ge+$e,Se=de+ge+rt,we=de+Pe+rt;Ve(ht,L,Se,we)}}}function ze(ee,de,fe){c.push(ee),c.push(de),c.push(fe)}function wt(ee,de,fe){Ke(ee),Ke(de),Ke(fe);let Pe=r.length/3,ge=_.generateTopUV(i,r,Pe-3,Pe-2,Pe-1);ct(ge[0]),ct(ge[1]),ct(ge[2])}function Ve(ee,de,fe,Pe){Ke(ee),Ke(de),Ke(Pe),Ke(de),Ke(fe),Ke(Pe);let ge=r.length/3,He=_.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);ct(He[0]),ct(He[1]),ct(He[3]),ct(He[1]),ct(He[2]),ct(He[3])}function Ke(ee){r.push(c[ee*3+0]),r.push(c[ee*3+1]),r.push(c[ee*3+2])}function ct(ee){a.push(ee.x),a.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $y(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Of[r.type]().fromJSON(r)),new n(i,e.options)}},jy={generateTopUV:function(n,e,t,i,r){let a=e[t*3],s=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new ue(a,s),new ue(o,c),new ue(l,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],h=e[r*3+1],p=e[r*3+2],v=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-u)<Math.abs(s-l)?[new ue(s,1-c),new ue(l,1-d),new ue(f,1-p),new ue(v,1-m)]:[new ue(o,1-c),new ue(u,1-d),new ue(h,1-p),new ue(g,1-m)]}};Vs=class n extends ql{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rr=class n extends Qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,f=t/c,h=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*f-s;for(let w=0;w<l;w++){let y=w*d-a;p.push(y,-_,0),v.push(0,0,1),g.push(w/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let w=_+l*m,y=_+l*(m+1),C=_+1+l*(m+1),b=_+1+l*m;h.push(w,y,b),h.push(y,C,b)}this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gs=class n extends Qt{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+o,Math.PI),l=0,u=[],d=new k,f=new k,h=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],w=m/i,y=s+w*o,C=e*Math.cos(y),b=Math.sqrt(e*e-C*C),x=0;m===0&&s===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let D=M/t,I=r+D*a;d.x=-b*Math.cos(I),d.y=C,d.z=b*Math.sin(I),p.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(D+x,1-w),_.push(l++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let w=u[m][_+1],y=u[m][_],C=u[m+1][_],b=u[m+1][_+1];(m!==0||s>0)&&h.push(w,y,b),(m!==i-1||c<Math.PI)&&h.push(y,C,b)}this.setIndex(h),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hs=class n extends Qt{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],d=[],f=new k,h=new k,p=new k;for(let v=0;v<=i;v++){let g=s+v/i*o;for(let m=0;m<=r;m++){let _=m/r*a;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),l.push(h.x,h.y,h.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(m/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){let m=(r+1)*v+g-1,_=(r+1)*(v-1)+g-1,w=(r+1)*(v-1)+g,y=(r+1)*v+g;c.push(m,_,y),c.push(_,w,y)}this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Cg={clone:Hr,merge:un},Qy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qy,this.fragmentShader=eS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Ky(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends Fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ql=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ar=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends ar{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],c=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Bf:a=e,o=2*t-i;break;case kf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bf:s=e,c=2*i-t;break;case kf:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),v=p*p,g=v*p,m=-f*g+2*f*v-f*p,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*p+1,w=(-1-h)*g+(1.5+h)*v+.5*p,y=h*g-h*v;for(let C=0;C!==o;++C)a[C]=m*s[u+C]+_*s[l+C]+w*s[c+C]+y*s[d+C];return a}},nc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==o;++f)a[f]=s[l+f]*d+s[c+f]*u;return a}},ic=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rc=class extends ar{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),v=1-p;for(let g=0;g!==o;++g)a[g]=s[l+g]*v+s[c+g]*p;return a}let f=o*2,h=e-1;for(let p=0;p!==o;++p){let v=s[l+p],g=s[c+p],m=h*f+p*2,_=d[m],w=d[m+1],y=e*f+p*2,C=u[y],b=u[y+1],x=nS(i,t,_,C,r);a[p]=Rg(x,v,w,b,g)}return a}};Un=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),vl(e.settings)&&(i.settings={inTangents:ma(e.settings.inTangents,Array),outTangents:ma(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case Uf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return Uf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;vl(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;vl(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(s!==null&&s>c){Ye("KeyframeTrack: Out of order keys.",this,o,c,s),e=!1;break}s=c}if(r!==void 0&&qv(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bl,a=e.length-1,s=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let v=t[d+p];if(v!==t[f+p]||v!==t[h+p]){c=!0;break}}}if(c){if(o!==s){e[s]=e[o];let d=o*i,f=s*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,c=s*i,l=0;l!==i;++l)t[c+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,vl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ul;sr=class extends Un{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=ys;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;ac=class extends Un{constructor(e,t,i,r){super(e,t,i,r)}};ac.prototype.ValueTypeName="color";sc=class extends Un{constructor(e,t,i,r){super(e,t,i,r)}};sc.prototype.ValueTypeName="number";oc=class extends ar{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ln.slerpFlat(a,0,s,l-o,s,l,c);return a}},Ws=class extends Un{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;or=class extends Un{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ys;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends Un{constructor(e,t,i,r){super(e,t,i,r)}};lc.prototype.ValueTypeName="vector";Tl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Dm(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Dm(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};cc=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pg=new cc,La=class{constructor(e){this.manager=e!==void 0?e:Pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};La.DEFAULT_MATERIAL_NAME="__DEFAULT";ga=new WeakMap,uc=class extends La{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Tl.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let d=ga.get(s);d===void 0&&(d=[],ga.set(s,d)),d.push({onLoad:t,onError:r})}return s}let o=Ma("img");function c(){u(),t&&t(this);let d=ga.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}ga.delete(this),a.manager.itemEnd(e)}function l(d){u(),r&&r(d),Tl.remove(`image:${e}`);let f=ga.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}ga.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tl.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},qs=class extends La{constructor(e){super(e)}load(e,t,i,r){let a=new ln,s=new uc(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Da=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xs=class extends Da{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nf=new Pt,Nm=new k,Um=new k,Ys=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Nf,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Sa||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=new k,Sl=new Ln,fi=new k,Zs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,Sl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Sl,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(yl,Sl,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,Sl,fi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},tr=new k,Fm=new ue,Bm=new ue,on=class extends Zs{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,t){return this.getViewBounds(e,Fm,Bm),t.subVectors(Bm,Fm)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hf=class extends Ys{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0}},Js=class extends Da{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fr=class extends Zs{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wf=class extends Ys{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Da{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xa=-90,_a=1,Na=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new on(xa,_a,e,t);r.layers=this.layers,this.add(r);let a=new on(xa,_a,e,t);a.layers=this.layers,this.add(a);let s=new on(xa,_a,e,t);s.layers=this.layers,this.add(s);let o=new on(xa,_a,e,t);o.layers=this.layers,this.add(o);let c=new on(xa,_a,e,t);c.layers=this.layers,this.add(c);let l=new on(xa,_a,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fc=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Td="\\[\\]\\.:\\/",iS=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",rS="[^"+Td.replace("\\.","")+"]",aS=/((?:WC+[\/:])*)/.source.replace("WC",Ad),sS=/(WCOD+)?/.source.replace("WCOD",rS),oS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),lS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),cS=new RegExp("^"+aS+sS+oS+lS+"$"),uS=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],qf=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iS,"")}static parseTrackName(e){let t=cS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);uS.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(i)||Ml.includes(t.objectIndex)||Ml.includes(r)||Ml.includes(a)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=qf;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];SE=new Float32Array(1),Ua=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Xf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},$s=class extends Wl{constructor(e=10,t=10,i=4473924,r=8947848){i=new tt(i),r=new tt(r);let a=t/2,s=e/t,o=e/2,c=[],l=[];for(let f=0,h=0,p=-o;f<=t;f++,p+=s){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let v=f===a?i:r;v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3,v.toArray(l,h),h+=3}let u=new Qt;u.setAttribute("position",new yt(c,3)),u.setAttribute("color",new yt(l,3));let d=new Es({vertexColors:!0,toneMapped:!1});super(u,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ks=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Kg(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function vS(n){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,f=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let d=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,d);else{f.sort(r);let h=0;for(let p=1;p<f.length;p++){let v=f[h],g=f[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++h,f[h]=g)}f.length=h+1;for(let p=0,v=f.length;p<v;p++){let g=f[p];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function s(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:a,remove:s,update:o}}function eu(n,e,t){return new uo(n,{minFilter:zr,generateMipmaps:e,type:ri,colorSpace:Ss,depthBuffer:t})}function Va(n,e,t){return new Wn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:yn,blending:kr,depthTest:!1,depthWrite:!1})}function Ig(n){return Va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lg(n){return Va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function tb(){return Va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function ib(n,e,t,i,r,a){let s=new tt(0),o=r===!0?0:1,c,l,u=null,d=0,f=null,h=new WeakMap,p=null;function v(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Oi||x===fr||x===Qs||x===eo)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(C):b=e.get(b)}return b}function g(C){let b=C.background,x=h.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(C,x));let M=C.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Id(n)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(C){let b=!1,x=v(C);x===null?w(s,o):x&&x.isColor&&(w(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(C,b){let x=v(b);x&&x.isCubeTexture?(l===void 0&&(l=new cn(new mi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Hr(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nb.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qg),l.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,(u!==x||d!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new cn(new rr(2,2),new Wn({name:"BackgroundMaterial",uniforms:Hr(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ft.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function w(C,b){C.getRGB($c,wd(n)),t.buffers.color.setClear($c.r,$c.g,$c.b,b,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return s},setClearColor:function(C,b=1){s.set(C),o=b,w(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(s,o)},render:m,addToRenderList:_,dispose:y}}function rb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),a=r,s=!1;function o(N,V,A,P,E){let U=!1,B=d(N,P,A,V);a!==B&&(a=B,l(a.object)),U=h(N,P,A,E),U&&p(N,P,A,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,y(N,V,A,P),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function d(N,V,A,P){let E=P.wireframe===!0,U=i[V.id];U===void 0&&(U={},i[V.id]=U);let B=N.isInstancedMesh===!0?N.id:0,W=U[B];W===void 0&&(W={},U[B]=W);let G=W[A.id];G===void 0&&(G={},W[A.id]=G);let Y=G[E];return Y===void 0&&(Y=f(c()),G[E]=Y),Y}function f(N){let V=[],A=[],P=[];for(let E=0;E<t;E++)V[E]=0,A[E]=0,P[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:A,attributeDivisors:P,object:N,attributes:{},index:null}}function h(N,V,A,P){let E=a.attributes,U=V.attributes,B=0,W=A.getAttributes();for(let G in W)if(W[G].location>=0){let ne=E[G],oe=U[G];if(oe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;B++}return a.attributesNum!==B||a.index!==P}function p(N,V,A,P){let E={},U=V.attributes,B=0,W=A.getAttributes();for(let G in W)if(W[G].location>=0){let ne=U[G];ne===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));let oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),E[G]=oe,B++}a.attributes=E,a.attributesNum=B,a.index=P}function v(){let N=a.newAttributes;for(let V=0,A=N.length;V<A;V++)N[V]=0}function g(N){m(N,0)}function m(N,V){let A=a.newAttributes,P=a.enabledAttributes,E=a.attributeDivisors;A[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),E[N]!==V&&(n.vertexAttribDivisor(N,V),E[N]=V)}function _(){let N=a.newAttributes,V=a.enabledAttributes;for(let A=0,P=V.length;A<P;A++)V[A]!==N[A]&&(n.disableVertexAttribArray(A),V[A]=0)}function w(N,V,A,P,E,U,B){B===!0?n.vertexAttribIPointer(N,V,A,E,U):n.vertexAttribPointer(N,V,A,P,E,U)}function y(N,V,A,P){v();let E=P.attributes,U=A.getAttributes(),B=V.defaultAttributeValues;for(let W in U){let G=U[W];if(G.location>=0){let Y=E[W];if(Y===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let ne=Y.normalized,oe=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;let $=Le.buffer,me=Le.type,Re=Le.bytesPerElement,Ue=me===n.INT||me===n.UNSIGNED_INT||Y.gpuType===hc;if(Y.isInterleavedBufferAttribute){let ye=Y.data,ze=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,wt=Y.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)m(G.location+Ve,ye.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)g(G.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Ve=0;Ve<G.locationSize;Ve++)w(G.location+Ve,oe/G.locationSize,me,ne,ze*Re,(wt+oe/G.locationSize*Ve)*Re,Ue)}else{if(Y.isInstancedBufferAttribute){for(let ye=0;ye<G.locationSize;ye++)m(G.location+ye,Y.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ye=0;ye<G.locationSize;ye++)g(G.location+ye);n.bindBuffer(n.ARRAY_BUFFER,$);for(let ye=0;ye<G.locationSize;ye++)w(G.location+ye,oe/G.locationSize,me,ne,oe*Re,oe/G.locationSize*ye*Re,Ue)}}else if(B!==void 0){let ne=B[W];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(G.location,ne);break;case 3:n.vertexAttrib3fv(G.location,ne);break;case 4:n.vertexAttrib4fv(G.location,ne);break;default:n.vertexAttrib1fv(G.location,ne)}}}}_()}function C(){D();for(let N in i){let V=i[N];for(let A in V){let P=V[A];for(let E in P){let U=P[E];for(let B in U)u(U[B].object),delete U[B];delete P[E]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let V=i[N.id];for(let A in V){let P=V[A];for(let E in P){let U=P[E];for(let B in U)u(U[B].object),delete U[B];delete P[E]}}delete i[N.id]}function x(N){for(let V in i){let A=i[V];for(let P in A){let E=A[P];if(E[N.id]===void 0)continue;let U=E[N.id];for(let B in U)u(U[B].object),delete U[B];delete E[N.id]}}}function M(N){for(let V in i){let A=i[V],P=N.isInstancedMesh===!0?N.id:0,E=A[P];if(E!==void 0){for(let U in E){let B=E[U];for(let W in B)u(B[W].object),delete B[W];delete E[U]}delete A[P],Object.keys(A).length===0&&delete i[V]}}}function D(){I(),s=!0,a!==r&&(a=r,l(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ab(n,e,t){let i;function r(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];t.update(f,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function sb(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==bn&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:C,samples:b}}function ob(n){let e=this,t=null,i=0,r=!1,a=!1,s=new In,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||a&&!g)a?u(null):l();else{let _=a?0:i,w=_*4,y=m.clippingState||null;c.value=y,y=u(p,f,w,h);for(let C=0;C!==w;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=h+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=h;w!==v;++w,y+=4)s.copy(d[w]).applyMatrix4(_,o),s.normal.toArray(g,y),g[y+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function hb(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`)}function pb(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t0}},`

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
	`)}function mb(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cb}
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
	`)}function gb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?s(f):a(f)}function a(f){if(f&&f.isTexture){let h=f.mapping;if(h===Qs||h===eo)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new uo(p.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),o(v.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Qs||h===eo,v=h===Oi||h===fr;if(p||v){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new tu(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new tu(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===Qs?f.mapping=Oi:h===eo&&(f.mapping=fr),f}function c(f){let h=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&h++;return h===p}function l(f){let h=f.target;h.removeEventListener("dispose",l);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function xb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&hi("WebGLRenderer: "+i+" extension not supported."),r}}}function _b(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(p=>delete r[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],s.unregister(p);let v=a.get(p);v&&(e.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),s.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,w=g.count>=65535?Ca:Ea,y=new w(Math.ceil(_/3)*6,1),C=y.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,D=0;M<_;M+=3){let I=x[M+0],N=x[M+1],V=x[M+2];C[D++]=I,C[D++]=N,C[D++]=N,C[D++]=V,C[D++]=V,C[D++]=I}}else{m=g.version;for(let x=0,M=0;x<_;x+=3){let D=x+0,I=x+1,N=x+2;C[M++]=D,C[M++]=I,C[M++]=I,C[M++]=N,C[M++]=N,C[M++]=D}}y.version=m;let b=a.get(p);b&&e.remove(b),a.set(p,y)}function f(p){let v=a.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return a.get(p)}function h(){for(let p in r){let v=r[p].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function vb(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function c(d,f){n.drawElements(i,f,a,d*s),t.update(f,i,1)}function l(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,a,d*s,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,h);let v=0;for(let g=0;g<h;g++)v+=f[g];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function yb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ye("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Sb(n,e,t){let i=new WeakMap,r=new Et;function a(s,o,c){let l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;h===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let y=o.attributes.position.count*w,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*C*4*d),x=new bs(b,y,C,d);x.type=bn,x.needsUpdate=!0;let M=w*4;for(let I=0;I<d;I++){let N=g[I],V=m[I],A=_[I],P=y*C*4*I;for(let E=0;E<N.count;E++){let U=E*M;h===!0&&(r.fromBufferAttribute(N,E),b[P+U+0]=r.x,b[P+U+1]=r.y,b[P+U+2]=r.z,b[P+U+3]=0),p===!0&&(r.fromBufferAttribute(V,E),b[P+U+4]=r.x,b[P+U+5]=r.y,b[P+U+6]=r.z,b[P+U+7]=0),v===!0&&(r.fromBufferAttribute(A,E),b[P+U+8]=r.x,b[P+U+9]=r.y,b[P+U+10]=r.z,b[P+U+11]=A.itemSize===4?r.w:1)}}f={count:d,texture:x,size:new ue(y,C)},i.set(o,f),o.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let p=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function Mb(n,e,t,i,r){let a=new WeakMap;function s(l){let u=r.render.frame,d=l.geometry,f=e.get(l,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return f}function o(){a=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}function wb(n,e,t,i,r,a){let s=new Dn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Qt;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cn(u,d),h=new Fr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,w=[],y=!1,C=performance.now();this.setSize=function(b,x){s.setSize(b,x),o!==null&&o.setSize(b,x),c!==null&&c.setSize(b,x);for(let M=0;M<w.length;M++){let D=w[M];D.setSize&&D.setSize(b,x)}},this.setEffects=function(b){w=b,y=w.length>0&&w[0].isRenderPass===!0;let x=s.width,M=s.height;w.length>0&&o===null&&(o=new Dn(x,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(x,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&w.some(I=>I.needsDepthTexture===!0);D!==(s.depthTexture!==null)&&(D===!0&&l===null&&(l=new ki(x,M),a===!0&&(l.format=vi,l.type=Vr)),s.dispose(),s.depthTexture=D?l:null,s.resolveDepthBuffer=D,s.storeMultisampledDepthBuffer=D);for(let I=0;I<w.length;I++){let N=w[I];N.setSize&&N.setSize(x,M),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(b,x){if(g||b.toneMapping===_i&&w.length===0)return!1;if(_=x,x!==null){let M=x.width,D=x.height;(s.width!==M||s.height!==D)&&this.setSize(M,D)}return y===!1&&b.setRenderTarget(s),m=b.toneMapping,b.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),M=(x-C)/1e3;C=x;let D=s,I=o;for(let N=0;N<w.length;N++){let V=w[N];V.enabled!==!1&&(V.render(b,I,D,M),V.needsSwap!==!1&&(D=I,I=I===o?c:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,d.defines={},ft.getTransfer(p)===Mt&&(d.defines.SRGB_TRANSFER="");let N=bb[v];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(_),b.render(f,h),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function Ga(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Ug[r];if(a===void 0&&(a=new Float32Array(r),Ug[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nu(n,e){let t=Fg[e];t===void 0&&(t=new Int32Array(e),Fg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ab(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Og.set(i),n.uniformMatrix2fv(this.addr,!1,Og),Yt(t,i)}}function Pb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;kg.set(i),n.uniformMatrix3fv(this.addr,!1,kg),Yt(t,i)}}function Ib(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Bg.set(i),n.uniformMatrix4fv(this.addr,!1,Bg),Yt(t,i)}}function Lb(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Fb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function iu(n){return n.version===0&&(n.compareFunction=_d,n.needsUpdate=!0),n}function zb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=iu(i0):a=n0,t.setTexture2D(e||a,r)}function Vb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||s0,r)}function Gb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=iu(r0):a=o0,t.setTextureCube(e||a,r)}function Hb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||a0,r)}function Wb(n){switch(n){case 5126:return Tb;case 35664:return Ab;case 35665:return Eb;case 35666:return Cb;case 35674:return Rb;case 35675:return Pb;case 35676:return Ib;case 5124:case 35670:return Lb;case 35667:case 35671:return Db;case 35668:case 35672:return Nb;case 35669:case 35673:return Ub;case 5125:return Fb;case 36294:return Bb;case 36295:return kb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Hb}}function qb(n,e){n.uniform1fv(this.addr,e)}function Xb(n,e){let t=Ga(e,this.size,2);n.uniform2fv(this.addr,t)}function Yb(n,e){let t=Ga(e,this.size,3);n.uniform3fv(this.addr,t)}function Zb(n,e){let t=Ga(e,this.size,4);n.uniform4fv(this.addr,t)}function Jb(n,e){let t=Ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jb(n,e){let t=Ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $b(n,e){let t=Ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Kb(n,e){n.uniform1iv(this.addr,e)}function Qb(n,e){n.uniform2iv(this.addr,e)}function ew(n,e){n.uniform3iv(this.addr,e)}function tw(n,e){n.uniform4iv(this.addr,e)}function nw(n,e){n.uniform1uiv(this.addr,e)}function iw(n,e){n.uniform2uiv(this.addr,e)}function rw(n,e){n.uniform3uiv(this.addr,e)}function aw(n,e){n.uniform4uiv(this.addr,e)}function sw(n,e,t){let i=this.cache,r=e.length,a=nu(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=iu(i0):s=n0;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function ow(n,e,t){let i=this.cache,r=e.length,a=nu(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||s0,a[s])}function lw(n,e,t){let i=this.cache,r=e.length,a=nu(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=iu(r0):s=o0;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function cw(n,e,t){let i=this.cache,r=e.length,a=nu(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),Yt(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||a0,a[s])}function uw(n){switch(n){case 5126:return qb;case 35664:return Xb;case 35665:return Yb;case 35666:return Zb;case 35674:return Jb;case 35675:return jb;case 35676:return $b;case 5124:case 35670:return Kb;case 35667:case 35671:return Qb;case 35668:case 35672:return ew;case 35669:case 35673:return tw;case 5125:return nw;case 36294:return iw;case 36295:return rw;case 36296:return aw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return ow;case 35680:case 36300:case 36308:case 36293:return lw;case 36289:case 36303:case 36311:case 36292:return cw}}function zg(n,e){n.seq.push(e),n.map[e.id]=e}function fw(n,e,t){let i=n.name,r=i.length;for(Rd.lastIndex=0;;){let a=Rd.exec(i),s=Rd.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){zg(t,l===void 0?new Ld(o,n,e):new Dd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Nd(o),zg(t,d)),t=d}}}function Vg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function pw(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function mw(n){ft._getMatrix(Gg,ft.workingColorSpace,n);let e=`mat3( ${Gg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Ms:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+pw(n.getShaderSource(e),o)}else return a}function gw(n,e){let t=mw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function _w(n,e){let t=xw[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function vw(){ft.getLuminanceCoefficients(Kc);let n=Kc.x.toFixed(4),e=Kc.y.toFixed(4),t=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Sw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function co(n){return n!==""}function Wg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ud(n){return n.replace(bw,ww)}function ww(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}function Xg(n){return n.replace(Tw,Aw)}function Aw(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Cw(n){return Ew[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Pw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Rw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Lw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iw[n.combine]||"ENVMAP_BLENDING_NONE"}function Dw(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,c=Cw(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pw(t),d=Lw(t),f=yw(t),h=Sw(a),p=r.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(co).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(co).join(`
`),g.length>0&&(g+=`
`)):(v=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),g=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?st.tonemapping_pars_fragment:"",t.toneMapping!==_i?_w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,gw("linearToOutputTexel",t.outputColorSpace),vw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),s=Ud(s),s=Wg(s,t),s=qg(s,t),o=Ud(o),o=Wg(o,t),o=qg(o,t),s=Xg(s),o=Xg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+s,w=m+g+o,y=Vg(r,r.VERTEX_SHADER,_),C=Vg(r,r.FRAGMENT_SHADER,w);r.attachShader(p,y),r.attachShader(p,C),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(I){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(p)||"",V=r.getShaderInfoLog(y)||"",A=r.getShaderInfoLog(C)||"",P=N.trim(),E=V.trim(),U=A.trim(),B=!0,W=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,y,C);else{let G=Hg(r,y,"vertex"),Y=Hg(r,C,"fragment");Ye("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+G+`
`+Y)}else P!==""?qe("WebGLProgram: Program Info Log:",P):(E===""||U==="")&&(W=!1);W&&(I.diagnostics={runnable:B,programLog:P,vertexShader:{log:E,prefix:v},fragmentShader:{log:U,prefix:g}})}r.deleteShader(y),r.deleteShader(C),x=new Oa(r,p),M=Mw(r,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(p,dw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hw++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=C,this}function Uw(n){return n===dr||n===ao||n===so}function Fw(n,e,t,i,r,a){let s=new ws,o=new Fd,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,D,I,N,V){let A=I.fog,P=N.geometry,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||E,U),W=f[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Y=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=Y!==void 0?Y.length:0,oe=0;P.morphAttributes.position!==void 0&&(oe=1),P.morphAttributes.normal!==void 0&&(oe=2),P.morphAttributes.color!==void 0&&(oe=3);let Le,$,me,Re;if(W){let Ae=Si[W];Le=Ae.vertexShader,$=Ae.fragmentShader}else{Le=x.vertexShader,$=x.fragmentShader;let Ae=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,Ae,at),me=Ae.id,Re=at.id}let Ue=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),ze=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Ve=!!x.map,Ke=!!x.matcap,ct=!!B,ee=ct&&B.isPMREMTexture===!0,de=!!x.aoMap,fe=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,He=!!x.displacementMap,ke=!!x.emissiveMap,$e=!!x.metalnessMap,rt=!!x.roughnessMap,ht=x.anisotropy>0,L=x.clearcoat>0,Se=x.diffuseRoughness>0,we=x.dispersion>0,Xe=x.retroreflectivity>0,te=x.iridescence>0,pt=x.sheen>0,xe=x.transmission>0,Ne=ht&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,z=L&&!!x.clearcoatRoughnessMap,Q=Se&&!!x.diffuseRoughnessMap,j=te&&!!x.iridescenceMap,ie=te&&!!x.iridescenceThicknessMap,se=pt&&!!x.sheenColorMap,J=pt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ce=!!x.specularColorMap,Ie=!!x.specularIntensityMap,F=xe&&!!x.transmissionMap,K=xe&&!!x.thicknessMap,re=!!x.gradientMap,pe=!!x.alphaMap,Me=x.alphaTest>0,Te=!!x.alphaHash,Ze=!!x.extensions,ae=_i;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Qe=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:$,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:ze,instancingColor:ze&&N.instanceColor!==null,instancingMorph:ze&&N.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:Ke,envMap:ct,envMapMode:ct&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Qe.length-1:null,envMapSize:ee?Qe[0].width:null,aoMap:de,lightMap:fe,bumpMap:Pe,normalMap:ge,displacementMap:He,emissiveMap:ke,normalMapObjectSpace:ge&&x.normalMapType===cg,normalMapTangentSpace:ge&&x.normalMapType===Jc,packedNormalMap:ge&&x.normalMapType===Jc&&Uw(x.normalMap.format),metalnessMap:$e,roughnessMap:rt,anisotropy:ht,anisotropyMap:Ne,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:Se,diffuseRoughnessMap:Q,dispersion:we,retroreflection:Xe,iridescence:te,iridescenceMap:j,iridescenceThicknessMap:ie,sheen:pt,sheenColorMap:se,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ce,specularIntensityMap:Ie,transmission:xe,transmissionMap:F,thicknessMap:K,gradientMap:re,opaque:x.transparent===!1&&x.blending===Ba&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Me,alphaHash:Te,combine:x.combine,mapUv:Ve&&h(x.map.channel),aoMapUv:de&&h(x.aoMap.channel),lightMapUv:fe&&h(x.lightMap.channel),bumpMapUv:Pe&&h(x.bumpMap.channel),normalMapUv:ge&&h(x.normalMap.channel),displacementMapUv:He&&h(x.displacementMap.channel),emissiveMapUv:ke&&h(x.emissiveMap.channel),metalnessMapUv:$e&&h(x.metalnessMap.channel),roughnessMapUv:rt&&h(x.roughnessMap.channel),anisotropyMapUv:Ne&&h(x.anisotropyMap.channel),clearcoatMapUv:R&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:se&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(x.sheenRoughnessMap.channel),specularMapUv:Z&&h(x.specularMap.channel),specularColorMapUv:ce&&h(x.specularColorMap.channel),specularIntensityMapUv:Ie&&h(x.specularIntensityMap.channel),transmissionMapUv:F&&h(x.transmissionMap.channel),thicknessMapUv:K&&h(x.thicknessMap.channel),alphaMapUv:pe&&h(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||ht),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Ve||pe),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ye,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xi,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function _(x){let M=f[x.type],D;if(M){let I=Si[M];D=Cg.clone(I.uniforms)}else D=x.uniforms;return D}function w(x,M){let D=u.get(M);return D!==void 0?++D.usedTimes:(D=new Dw(n,M,x,r),l.push(D),u.set(M,D)),D}function y(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:C,programs:l,dispose:b}}function Bw(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function kw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jg(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,p,v,g,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:h,material:p,materialVariant:s(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=h,_.material=p,_.materialVariant=s(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=g,_.group=m),e++,_}function c(f,h,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let w=o(f,h,p,v,g,m);p.transmission>0?i.push(w):p.transparent===!0?r.push(w):t.push(w)}function l(f,h,p,v,g,m){let _=o(f,h,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?r.unshift(_):t.unshift(_)}function u(f,h){t.length>1&&t.sort(f||kw),i.length>1&&i.sort(h||Zg),r.length>1&&r.sort(h||Zg)}function d(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:l,finish:d,sort:u}}function Ow(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Jg,n.set(i,[s])):r>=a.length?(s=new Jg,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function zw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new tt};break;case"SpotLight":t={position:new k,direction:new k,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Vw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function Hw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ww(n){let e=new zw,t=Vw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new k,a=new Pt,s=new Pt;function o(l){let u=0,d=0,f=0,h=0,p=0,v=0,g=0,m=0,_=0,w=0,y=0,C=0,b=0,x=0,M=0,D=0;l.sort(Hw);for(let N=0,V=l.length;N<V;N++){let A=l[N],P=A.color,E=A.intensity,U=A.distance,B=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===dr?B=A.shadow.map.texture:B=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=P.r*E,d+=P.g*E,f+=P.b*E;else if(A.isSunLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,Y=t.get(A);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=B;let ne=G.getViewportCount();for(let oe=0;oe<ne;oe++)i.sunShadowMatrix[v+oe]=G.getMatrix(oe),i.sunShadowCascade[v+oe]=G._cascadeData[oe];v+=ne,p++}i.sun[h]=W,h++}else if(A.isDirectionalLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let G=A.shadow,Y=t.get(A);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=A.shadow.matrix,C++}i.directional[g]=W,g++}else if(A.isSpotLight){let W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(P).multiplyScalar(E),W.distance=U,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;let G=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,G.updateMatrices(A),A.castShadow&&D++),i.spotLightMatrix[_]=G.matrix,A.castShadow){let Y=t.get(A);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=B,x++}_++}else if(A.isRectAreaLight){let W=e.get(A);W.color.copy(P).multiplyScalar(E),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=W,w++}else if(A.isPointLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let G=A.shadow,Y=t.get(A);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=A.shadow.matrix,b++}i.point[m]=W,m++}else if(A.isHemisphereLight){let W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(E),W.groundColor.copy(A.groundColor).multiplyScalar(E),i.hemi[y]=W,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let I=i.hash;(I.sunLength!==h||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==w||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==C||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=g,i.spot.length=_,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,I.sunLength=h,I.directionalLength=g,I.pointLength=m,I.spotLength=_,I.rectAreaLength=w,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=C,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=M,i.version=Gw++)}function c(l,u){let d=0,f=0,h=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let y=l[_];if(y.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),f++}else if(y.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),s.identity(),a.copy(y.matrixWorld),a.premultiply(m),s.extractRotation(a),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(s),C.halfHeight.applyMatrix4(s),v++}else if(y.isPointLight){let C=i.point[h];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function jg(n){let e=new Ww(n),t=[],i=[],r=[];function a(d){u.camera=d,t.length=0,i.length=0,r.length=0}function s(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function qw(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new jg(n),e.set(r,[o])):a>=s.length?(o=new jg(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function jw(n,e,t){let i=new ir,r=new ue,a=new ue,s=new Et,o=new Ql,c=new ec,l={},u=t.maxTextureSize,d={[ur]:yn,[yn]:ur,[xi]:xi},f=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Xw,fragmentShader:Yw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Qt;p.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new cn(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let m=this.type;this.render=function(b,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===zm&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let D=n.getRenderTarget(),I=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),V=n.state;V.setBlending(kr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let A=m!==this.type;A&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(E=>E.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,E=b.length;P<E;P++){let U=b[P],B=U.shadow;if(B===void 0){qe("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let W=B.getFrameExtents();r.multiply(W),a.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/W.x),r.x=a.x*W.x,B.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/W.y),r.y=a.y*W.y,B.mapSize.y=a.y));let G=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||A===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Fa){if(U.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Dn(r.x,r.y,{format:dr,type:ri,minFilter:_n,magFilter:_n,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new ki(r.x,r.y,bn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=pi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft}else U.isPointLight?(B.map=new uo(r.x),B.map.depthTexture=new Rs(r.x,ii)):(B.map=new Dn(r.x,r.y),B.map.depthTexture=new ki(r.x,r.y,ii)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=pi,this.type===Br?(B.map.depthTexture.compareFunction=G?xd:gd,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ft,B.map.depthTexture.magFilter=Ft);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,M);let ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let oe=0;oe<Y;oe++){let Le=B.getCamera(oe);if(U.isPointLight){let $=B.camera,me=B.matrix,Re=U.distance||$.far;Re!==$.far&&($.far=Re,$.updateProjectionMatrix()),lo.setFromMatrixPosition(U.matrixWorld),$.position.copy(lo),Pd.copy($.position),Pd.add(Zw[oe]),$.up.copy(Jw[oe]),$.lookAt(Pd),$.updateMatrixWorld(),me.makeTranslation(-lo.x,-lo.y,-lo.z),$g.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix($g,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(B.map),n.clear());let $=B.getViewport(oe);s.set(a.x*$.x,a.y*$.y,a.x*$.z,a.y*$.w),V.viewport(s)}i=B.getFrustum(oe),y(x,M,Le,U,ne,this.type)}B.isPointLightShadow!==!0&&this.type===Fa&&_(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,I,N)};function _(b,x){let M=e.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null?b.mapPass=new Dn(r.x,r.y,{format:dr,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,h,v,null)}function w(b,x,M,D){let I=null,N=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)I=N;else if(I=M.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=I.uuid,A=x.uuid,P=l[V];P===void 0&&(P={},l[V]=P);let E=P[A];E===void 0&&(E=I.clone(),P[A]=E,x.addEventListener("dispose",C)),I=E}if(I.visible=x.visible,I.wireframe=x.wireframe,D===Fa?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=n.properties.get(I);V.light=M}return I}function y(b,x,M,D,I,N){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Fa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=e.update(b),E=b.material;if(Array.isArray(E)){let U=P.groups;for(let B=0,W=U.length;B<W;B++){let G=U[B],Y=E[G.materialIndex];if(Y&&Y.visible){let ne=w(b,Y,D,N);b.onBeforeShadow(n,b,x,M,P,ne,G),n.renderBufferDirect(M,null,P,ne,b,G),b.onAfterShadow(n,b,x,M,P,ne,G)}}}else if(E.visible){let U=w(b,E,D,N);b.onBeforeShadow(n,b,x,M,P,U,null),n.renderBufferDirect(M,null,P,U,b,null),b.onAfterShadow(n,b,x,M,P,U,null)}}let A=b.children;for(let P=0,E=A.length;P<E;P++)y(A[P],x,M,D,I,N)}function C(b){b.target.removeEventListener("dispose",C);for(let M in l){let D=l[M],I=b.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function $w(n,e){function t(){let F=!1,K=new Et,re=null,pe=new Et(0,0,0,0);return{setMask:function(Me){re!==Me&&!F&&(n.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){F=Me},setClear:function(Me,Te,Ze,ae,Qe){Qe===!0&&(Me*=ae,Te*=ae,Ze*=ae),K.set(Me,Te,Ze,ae),pe.equals(K)===!1&&(n.clearColor(Me,Te,Ze,ae),pe.copy(K))},reset:function(){F=!1,re=null,pe.set(-1,0,0,0)}}}function i(){let F=!1,K=!1,re=null,pe=null,Me=null;return{setReversed:function(Te){if(K!==Te){let Ze=e.get("EXT_clip_control");Te?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),K=Te;let ae=Me;Me=null,this.setClear(ae)}},getReversed:function(){return K},setTest:function(Te){Te?ye(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Te){re!==Te&&!F&&(n.depthMask(Te),re=Te)},setFunc:function(Te){if(K&&(Te=yg[Te]),pe!==Te){switch(Te){case Al:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case ya:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Te}},setLocked:function(Te){F=Te},setClear:function(Te){Me!==Te&&(Me=Te,K&&(Te=1-Te),n.clearDepth(Te))},reset:function(){F=!1,re=null,pe=null,Me=null,K=!1}}}function r(){let F=!1,K=null,re=null,pe=null,Me=null,Te=null,Ze=null,ae=null,Qe=null;return{setTest:function(Ge){F||(Ge?ye(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(Ge){K!==Ge&&!F&&(n.stencilMask(Ge),K=Ge)},setFunc:function(Ge,Ae,at){(re!==Ge||pe!==Ae||Me!==at)&&(n.stencilFunc(Ge,Ae,at),re=Ge,pe=Ae,Me=at)},setOp:function(Ge,Ae,at){(Te!==Ge||Ze!==Ae||ae!==at)&&(n.stencilOp(Ge,Ae,at),Te=Ge,Ze=Ae,ae=at)},setLocked:function(Ge){F=Ge},setClear:function(Ge){Qe!==Ge&&(n.clearStencil(Ge),Qe=Ge)},reset:function(){F=!1,K=null,re=null,pe=null,Me=null,Te=null,Ze=null,ae=null,Qe=null}}}let a=new t,s=new i,o=new r,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],v=null,g=!1,m=null,_=null,w=null,y=null,C=null,b=null,x=null,M=new tt(0,0,0),D=0,I=!1,N=null,V=null,A=null,P=null,E=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=W>=2);let Y=null,ne={},oe=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),$=new Et().fromArray(oe),me=new Et().fromArray(Le);function Re(F,K,re,pe){let Me=new Uint8Array(4),Te=n.createTexture();n.bindTexture(F,Te),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<re;Ze++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(K+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Te}let Ue={};Ue[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),s.setFunc(ya),ge(!1),He(Yf),ye(n.CULL_FACE),fe(kr);function ye(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function ze(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function wt(F,K){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===K&&f[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),f[n.DRAW_FRAMEBUFFER]=K,f[n.READ_FRAMEBUFFER]=K,!0):f[F]===K?!1:(n.bindFramebuffer(F,K),f[F]=K,!0)}function Ve(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function Ke(F,K){let re=p,pe=!1;if(F){re=h.get(K),re===void 0&&(re=[],h.set(K,re));let Me=F.textures;if(re.length!==Me.length||re[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Ze=Me.length;Te<Ze;Te++)re[Te]=n.COLOR_ATTACHMENT0+Te;re.length=Me.length,pe=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,pe=!0);pe&&n.drawBuffers(re)}function ct(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let ee={[Or]:n.FUNC_ADD,[Gm]:n.FUNC_SUBTRACT,[Hm]:n.FUNC_REVERSE_SUBTRACT};ee[Wm]=n.MIN,ee[qm]=n.MAX;let de={[Xm]:n.ZERO,[Ym]:n.ONE,[Zm]:n.SRC_COLOR,[$f]:n.SRC_ALPHA,[eg]:n.SRC_ALPHA_SATURATE,[Km]:n.DST_COLOR,[jm]:n.DST_ALPHA,[Jm]:n.ONE_MINUS_SRC_COLOR,[Kf]:n.ONE_MINUS_SRC_ALPHA,[Qm]:n.ONE_MINUS_DST_COLOR,[$m]:n.ONE_MINUS_DST_ALPHA,[tg]:n.CONSTANT_COLOR,[ng]:n.ONE_MINUS_CONSTANT_COLOR,[ig]:n.CONSTANT_ALPHA,[rg]:n.ONE_MINUS_CONSTANT_ALPHA};function fe(F,K,re,pe,Me,Te,Ze,ae,Qe,Ge){if(F===kr){g===!0&&(ze(n.BLEND),g=!1);return}if(g===!1&&(ye(n.BLEND),g=!0),F!==Vm){if(F!==m||Ge!==I){if((_!==Or||C!==Or)&&(n.blendEquation(n.FUNC_ADD),_=Or,C=Or),Ge)switch(F){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFunc(n.ONE,n.ONE);break;case Jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",F);break}else switch(F){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jf:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jf:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",F);break}w=null,y=null,b=null,x=null,M.set(0,0,0),D=0,m=F,I=Ge}return}Me=Me||K,Te=Te||re,Ze=Ze||pe,(K!==_||Me!==C)&&(n.blendEquationSeparate(ee[K],ee[Me]),_=K,C=Me),(re!==w||pe!==y||Te!==b||Ze!==x)&&(n.blendFuncSeparate(de[re],de[pe],de[Te],de[Ze]),w=re,y=pe,b=Te,x=Ze),(ae.equals(M)===!1||Qe!==D)&&(n.blendColor(ae.r,ae.g,ae.b,Qe),M.copy(ae),D=Qe),m=F,I=!1}function Pe(F,K){F.side===xi?ze(n.CULL_FACE):ye(n.CULL_FACE);let re=F.side===yn;K&&(re=!re),ge(re),F.blending===Ba&&F.transparent===!1?fe(kr):fe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),a.setMask(F.colorWrite);let pe=F.stencilWrite;o.setTest(pe),pe&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$e(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){N!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),N=F)}function He(F){F!==km?(ye(n.CULL_FACE),F!==V&&(F===Yf?n.cullFace(n.BACK):F===Om?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),V=F}function ke(F){F!==A&&(B&&n.lineWidth(F),A=F)}function $e(F,K,re){F?(ye(n.POLYGON_OFFSET_FILL),(P!==K||E!==re)&&(P=K,E=re,s.getReversed()&&(K=-K,re=-re),n.polygonOffset(K,re))):ze(n.POLYGON_OFFSET_FILL)}function rt(F){F?ye(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function ht(F){F===void 0&&(F=n.TEXTURE0+U-1),Y!==F&&(n.activeTexture(F),Y=F)}function L(F,K,re){re===void 0&&(Y===null?re=n.TEXTURE0+U-1:re=Y);let pe=ne[re];pe===void 0&&(pe={type:void 0,texture:void 0},ne[re]=pe),(pe.type!==F||pe.texture!==K)&&(Y!==re&&(n.activeTexture(re),Y=re),n.bindTexture(F,K||Ue[F]),pe.type=F,pe.texture=K)}function Se(){let F=ne[Y];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Xe(){try{n.compressedTexImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function te(){try{n.texSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function pt(){try{n.texSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function xe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function R(){try{n.texStorage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function S(){try{n.texStorage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function z(){try{n.texImage2D(...arguments)}catch(F){Ye("WebGLState:",F)}}function Q(){try{n.texImage3D(...arguments)}catch(F){Ye("WebGLState:",F)}}function j(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function ie(F,K){d[F]!==K&&(n.pixelStorei(F,K),d[F]=K)}function se(F){$.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function J(F){me.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function Z(F,K){let re=l.get(K);re===void 0&&(re=new WeakMap,l.set(K,re));let pe=re.get(F);pe===void 0&&(pe=n.getUniformBlockIndex(K,F.name),n.uniformBlockBinding(K,pe,pe),re.set(F,pe))}function ce(F,K,re){let Me=l.get(K).get(F);c[Me]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,re),c[Me]=re)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,ne={},f={},c={},h=new WeakMap,p=[],v=null,g=!1,m=null,_=null,w=null,y=null,C=null,b=null,x=null,M=new tt(0,0,0),D=0,I=!1,N=null,V=null,A=null,P=null,E=null,$.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ye,disable:ze,bindFramebuffer:wt,getBoundFramebuffer:Ve,drawBuffers:Ke,useProgram:ct,setBlending:fe,setMaterial:Pe,setFlipSided:ge,setCullFace:He,setLineWidth:ke,setPolygonOffset:$e,setScissorTest:rt,activeTexture:ht,bindTexture:L,unbindTexture:Se,compressedTexImage2D:we,compressedTexImage3D:Xe,texImage2D:z,texImage3D:Q,pixelStorei:ie,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ce,texStorage2D:R,texStorage3D:S,texSubImage2D:te,texSubImage3D:pt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ne,scissor:se,viewport:J,reset:Ie}}function Kw(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return g?new OffscreenCanvas(R,S):Ma("canvas")}function _(R,S,z){let Q=1,j=Ne(R);if((j.width>z||j.height>z)&&(Q=z/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ie=Math.floor(Q*j.width),se=Math.floor(Q*j.height);f===void 0&&(f=m(ie,se));let J=S?m(ie,se):f;return J.width=ie,J.height=se,J.getContext("2d").drawImage(R,0,0,ie,se),qe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ie+"x"+se+")."),J}else return"data"in R&&qe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function w(R){return R.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){n.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,S,z,Q,j,ie=!1){if(R!==null){if(n[R]!==void 0)return n[R];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se;Q&&(se=e.get("EXT_texture_norm16"),se||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8),z===n.UNSIGNED_SHORT&&se&&(J=se.R16_EXT),z===n.SHORT&&se&&(J=se.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),S===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8),z===n.UNSIGNED_SHORT&&se&&(J=se.RG16_EXT),z===n.SHORT&&se&&(J=se.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&se&&(J=se.RGB16_EXT),z===n.SHORT&&se&&(J=se.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let Z=ie?Ms:ft.getTransfer(j);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=Z===Mt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&se&&(J=se.RGBA16_EXT),z===n.SHORT&&se&&(J=se.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(R,S){let z;return R?S===null||S===ii||S===Vr?z=n.DEPTH24_STENCIL8:S===bn?z=n.DEPTH32F_STENCIL8:S===ka&&(z=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ii||S===Vr?z=n.DEPTH_COMPONENT24:S===bn?z=n.DEPTH_COMPONENT32F:S===ka&&(z=n.DEPTH_COMPONENT16),z}function M(R,S){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ft&&R.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function D(R){let S=new WeakRef(R);i.get(R).__ref=S,p.add(S),v.register(R,S,S)}function I(R){let S=i.get(R).__ref;S!==void 0&&(p.delete(S),v.unregister(S))}function N(R){A(R.target)}function V(R){P(R.target)}function A(R){R.removeEventListener("dispose",N),I(R),U(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",V),I(R),W(R)}function E(){for(let R of p){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):A(S))}p.clear(),d.clear()}function U(R){let S=i.get(R);if(S.__webglInit===void 0)return;let z=R.source,Q=h.get(z);if(Q){let j=Q[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(R),Object.keys(Q).length===0&&h.delete(z)}i.remove(R)}function B(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let z=R.source,Q=h.get(z);delete Q[S.__cacheKey],s.memory.textures--}function W(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&A(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ie=0;ie<S.__webglFramebuffer[j].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[j][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=R.textures;for(let j=0,ie=Q.length;j<ie;j++){let se=i.get(Q[j]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),s.memory.textures--),i.remove(Q[j])}i.remove(R)}let G=0;function Y(){G=0}function ne(){return G}function oe(R){G=R}function Le(){let R=G;return R>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function me(R,S){let z=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Q=R.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(z,R,S);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function Re(R,S){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){fe(z,R,S);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Ue(R,S){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){fe(z,R,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function ye(R,S){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Pe(z,R,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let ze={[Dl]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},wt={[Ft]:n.NEAREST,[dc]:n.NEAREST_MIPMAP_NEAREST,[ld]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[og]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Ve={[fg]:n.NEVER,[_d]:n.ALWAYS,[dg]:n.LESS,[gd]:n.LEQUAL,[hg]:n.EQUAL,[xd]:n.GEQUAL,[pg]:n.GREATER,[mg]:n.NOTEQUAL};function Ke(R,S){let z=S.magFilter,Q=S.minFilter;if(S.type===bn&&S.format!==pi&&S.format!==vi&&e.has("OES_texture_float_linear")===!1&&((z!==Ft||Q!==Ft&&Q!==dc)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ft,Q=Q!==Ft&&Q!==_n&&S.mipmaps.length>0?dc:Ft),n.texParameteri(R,n.TEXTURE_WRAP_S,ze[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ze[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ze[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,wt[z]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,wt[Q]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ft||S.minFilter!==ld&&S.minFilter!==zr||S.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ct(R,S){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",N),D(S));let Q=S.source,j=h.get(Q);j===void 0&&(j={},h.set(Q,j));let ie=$(S);if(ie!==R.__cacheKey){j[ie]===void 0&&(j[ie]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),j[ie].usedTimes++;let se=j[R.__cacheKey];se!==void 0&&(j[R.__cacheKey].usedTimes--,se.usedTimes===0&&B(S)),R.__cacheKey=ie,R.__webglTexture=j[ie].texture}return z}function ee(R,S,z){return Math.floor(Math.floor(R/z)/S)}function de(R,S,z,Q){let ie=R.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,Q,S.data);else{ie.sort((Ie,F)=>Ie.start-F.start);let se=0;for(let Ie=1;Ie<ie.length;Ie++){let F=ie[se],K=ie[Ie],re=F.start+F.count,pe=ee(K.start,S.width,4),Me=ee(F.start,S.width,4);K.start<=re+1&&pe===Me&&ee(K.start+K.count-1,S.width,4)===pe?F.count=Math.max(F.count,K.start+K.count-F.start):(++se,ie[se]=K)}ie.length=se+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Ie=0,F=ie.length;Ie<F;Ie++){let K=ie[Ie],re=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Me=re%S.width,Te=Math.floor(re/S.width),Ze=pe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Me,Te,Ze,ae,z,Q,S.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function fe(R,S,z){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let j=ct(R,S),ie=S.source;t.bindTexture(Q,R.__webglTexture,n.TEXTURE0+z);let se=i.get(ie);if(ie.version!==se.__version||j===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ae=ft.getPrimaries(ft.workingColorSpace),Qe=S.colorSpace===zi?null:ft.getPrimaries(S.colorSpace),Ge=S.colorSpace===zi||ae===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=_(S.image,!1,r.maxTextureSize);Z=xe(S,Z);let ce=a.convert(S.format,S.colorSpace),Ie=a.convert(S.type),F=b(S.internalFormat,ce,Ie,S.normalized,S.colorSpace,S.isVideoTexture);Ke(Q,S);let K,re=S.mipmaps,pe=S.isVideoTexture!==!0,Me=se.__version===void 0||j===!0,Te=ie.dataReady,Ze=M(S,Z);if(S.isDepthTexture)F=x(S.format===vi,S.type),Me&&(pe?t.texStorage2D(n.TEXTURE_2D,1,F,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,F,Z.width,Z.height,0,ce,Ie,null));else if(S.isDataTexture)if(re.length>0){pe&&Me&&t.texStorage2D(n.TEXTURE_2D,Ze,F,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)K=re[ae],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,Ie,K.data):t.texImage2D(n.TEXTURE_2D,ae,F,K.width,K.height,0,ce,Ie,K.data);S.generateMipmaps=!1}else pe?(Me&&t.texStorage2D(n.TEXTURE_2D,Ze,F,Z.width,Z.height),Te&&de(S,Z,ce,Ie)):t.texImage2D(n.TEXTURE_2D,0,F,Z.width,Z.height,0,ce,Ie,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,F,re[0].width,re[0].height,Z.depth);for(let ae=0,Qe=re.length;ae<Qe;ae++)if(K=re[ae],S.format!==ai)if(ce!==null)if(pe){if(Te)if(S.layerUpdates.size>0){let Ge=Ed(K.width,K.height,S.format,S.type);for(let Ae of S.layerUpdates){let at=K.data.subarray(Ae*Ge/K.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ae,K.width,K.height,1,ce,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Z.depth,ce,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,F,K.width,K.height,Z.depth,0,K.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,K.width,K.height,Z.depth,ce,Ie,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,F,K.width,K.height,Z.depth,0,ce,Ie,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&Me&&t.texStorage2D(n.TEXTURE_2D,Ze,F,re[0].width,re[0].height);for(let ae=0,Qe=re.length;ae<Qe;ae++)K=re[ae],S.format!==ai?ce!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,F,K.width,K.height,0,K.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,K.width,K.height,ce,Ie,K.data):t.texImage2D(n.TEXTURE_2D,ae,F,K.width,K.height,0,ce,Ie,K.data)}else if(S.isDataArrayTexture)if(pe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,F,Z.width,Z.height,Z.depth),Te)if(S.layerUpdates.size>0){let ae=Ed(Z.width,Z.height,S.format,S.type);for(let Qe of S.layerUpdates){let Ge=Z.data.subarray(Qe*ae/Z.data.BYTES_PER_ELEMENT,(Qe+1)*ae/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,Z.width,Z.height,1,ce,Ie,Ge)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ie,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,Z.width,Z.height,Z.depth,0,ce,Ie,Z.data);else if(S.isData3DTexture)pe?(Me&&t.texStorage3D(n.TEXTURE_3D,Ze,F,Z.width,Z.height,Z.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ce,Ie,Z.data)):t.texImage3D(n.TEXTURE_3D,0,F,Z.width,Z.height,Z.depth,0,ce,Ie,Z.data);else if(S.isFramebufferTexture){if(Me)if(pe)t.texStorage2D(n.TEXTURE_2D,Ze,F,Z.width,Z.height);else{let ae=Z.width,Qe=Z.height;for(let Ge=0;Ge<Ze;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,F,ae,Qe,0,ce,Ie,null),ae>>=1,Qe>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ae){ae.appendChild(Z),d.add(S),ae.onpaint=at=>{let Gt=at.changedElements;for(let jn of d)Gt.includes(jn.image)&&(jn.needsUpdate=!0)},ae.requestPaint();return}let Qe;try{Qe=ae.getElementImageDefaultSize(Z)}catch(at){if(at.name!=="InvalidStateError")throw at;ae.requestPaint();return}let Ge=Math.ceil(Qe.width),Ae=Math.ceil(Qe.height);if(Ge===0||Ae===0)return;(Me||R.__width!==Ge||R.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ge,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(pe&&Me){let ae=Ne(re[0]);t.texStorage2D(n.TEXTURE_2D,Ze,F,ae.width,ae.height)}for(let ae=0,Qe=re.length;ae<Qe;ae++)K=re[ae],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ce,Ie,K):t.texImage2D(n.TEXTURE_2D,ae,F,ce,Ie,K);S.generateMipmaps=!1}else if(pe){if(Me){let ae=Ne(Z);t.texStorage2D(n.TEXTURE_2D,Ze,F,ae.width,ae.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Ie,Z)}else t.texImage2D(n.TEXTURE_2D,0,F,ce,Ie,Z);w(S)&&S.mipmapsAutoUpdate===!0&&y(Q),se.__version=ie.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Pe(R,S,z){if(S.image.length!==6)return;let Q=ct(R,S),j=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);let ie=i.get(j);if(j.version!==ie.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let se=ft.getPrimaries(ft.workingColorSpace),J=S.colorSpace===zi?null:ft.getPrimaries(S.colorSpace),Z=S.colorSpace===zi||se===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ce=S.isCompressedTexture||S.image[0].isCompressedTexture,Ie=S.image[0]&&S.image[0].isDataTexture,F=[];for(let Ae=0;Ae<6;Ae++)!ce&&!Ie?F[Ae]=_(S.image[Ae],!0,r.maxCubemapSize):F[Ae]=Ie?S.image[Ae].image:S.image[Ae],F[Ae]=xe(S,F[Ae]);let K=F[0],re=a.convert(S.format,S.colorSpace),pe=a.convert(S.type),Me=b(S.internalFormat,re,pe,S.normalized,S.colorSpace),Te=S.isVideoTexture!==!0,Ze=ie.__version===void 0||Q===!0,ae=j.dataReady,Qe=M(S,K);Ke(n.TEXTURE_CUBE_MAP,S);let Ge;if(S.isDepthTexture){if(Me=x(S.format===vi,S.type),Ze)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,K.width,K.height,0,re,pe,null)}else if(ce){Te&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Me,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Ge=F[Ae].mipmaps;for(let at=0;at<Ge.length;at++){let Gt=Ge[at];S.format!==ai?re!==null?Te?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,Gt.width,Gt.height,re,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,Me,Gt.width,Gt.height,0,Gt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,0,0,Gt.width,Gt.height,re,pe,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at,Me,Gt.width,Gt.height,0,re,pe,Gt.data)}}}else{if(Ge=S.mipmaps,Te&&Ze){Ge.length>0&&Qe++;let Ae=Ne(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ie){Te?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,F[Ae].width,F[Ae].height,re,pe,F[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,F[Ae].width,F[Ae].height,0,re,pe,F[Ae].data);for(let at=0;at<Ge.length;at++){let jn=Ge[at].image[Ae].image;Te?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,jn.width,jn.height,re,pe,jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,Me,jn.width,jn.height,0,re,pe,jn.data)}}else{Te?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re,pe,F[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,re,pe,F[Ae]);for(let at=0;at<Ge.length;at++){let Gt=Ge[at];Te?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,0,0,re,pe,Gt.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,at+1,Me,re,pe,Gt.image[Ae])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ie.__version=j.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ge(R,S,z,Q,j,ie){let se=a.convert(z.format,z.colorSpace),J=a.convert(z.type),Z=b(z.internalFormat,se,J,z.normalized,z.colorSpace),ce=i.get(S),Ie=i.get(z);if(Ie.__renderTarget=S,!ce.__hasExternalTextures){let F=Math.max(1,S.width>>ie),K=Math.max(1,S.height>>ie);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ie,Z,F,K,S.depth,0,se,J,null):t.texImage2D(j,ie,Z,F,K,0,se,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),te(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,j,Ie.__webglTexture,0,Xe(S)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,j,Ie.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(R,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let Q=S.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,ie=x(S.stencilBuffer,j),se=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;te(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(S),ie,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(S),ie,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ie,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,R)}else{let Q=S.textures;for(let j=0;j<Q.length;j++){let ie=Q[j],se=a.convert(ie.format,ie.colorSpace),J=a.convert(ie.type),Z=b(ie.internalFormat,se,J,ie.normalized,ie.colorSpace);te(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xe(S),Z,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe(S),Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(R,S,z){let Q=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let ie=Q?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ie.width!==S.width||ie.height!==S.height)&&(ie.width=S.width,ie.height=S.height,S.depthTexture.needsUpdate=!0),Q?ye(S.depthTexture,0):me(S.depthTexture,0);let se=j.__webglTexture,J=Xe(S),Z=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ce=S.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===pi)te(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Z,se,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Z,se,0);else if(S.depthTexture.format===vi)te(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,Z,se,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,Z,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(R){let S=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=Q}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let Q=0;Q<6;Q++)ke(S.__webglFramebuffer[Q],R,Q);else R.texture.mipmaps.length>0?ke(S.__webglFramebuffer[0],R,0):ke(S.__webglFramebuffer,R,0);else if(z){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),He(S.__webglDepthbuffer[Q],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ie)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),He(S.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(R,S,z){let Q=i.get(R);S!==void 0&&ge(Q.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&$e(R)}function ht(R){let S=R.texture,z=i.get(R),Q=i.get(S);R.addEventListener("dispose",V),D(R);let j=R.textures,ie=R.isWebGLCubeRenderTarget===!0,se=j.length>1;if(se||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,s.memory.textures++),ie){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[J][Z]=n.createFramebuffer()}else z.__webglFramebuffer[J]=n.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[J]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(se)for(let J=0,Z=j.length;J<Z;J++){let ce=i.get(j[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&te(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Z=j[J];z.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ce=a.convert(Z.format,Z.colorSpace),Ie=a.convert(Z.type),F=b(Z.internalFormat,ce,Ie,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),K=Xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,F,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,z.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),He(z.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ge(z.__webglFramebuffer[J][Z],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ge(z.__webglFramebuffer[J],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(se){for(let J=0,Z=j.length;J<Z;J++){let ce=j[J],Ie=i.get(ce),F=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ie.__webglTexture),Ke(F,ce),ge(z.__webglFramebuffer,R,ce,n.COLOR_ATTACHMENT0+J,F,0),w(ce)&&y(F)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,Q.__webglTexture),Ke(J,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ge(z.__webglFramebuffer[Z],R,S,n.COLOR_ATTACHMENT0,J,Z);else ge(z.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,J,0);w(S)?y(J):S.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&$e(R)}function L(R){let S=R.textures;for(let z=0,Q=S.length;z<Q;z++){let j=S[z];if(w(j)&&j.mipmapsAutoUpdate===!0){let ie=C(R),se=i.get(j).__webglTexture;t.bindTexture(ie,se),y(ie),t.unbindTexture()}}}let Se=[];function we(R){if(R.samples>0){if(te(R)===!1){let S=R.textures,z=R.width,Q=R.height,j=n.COLOR_BUFFER_BIT,ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(R),J=S.length>1;if(J)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[ce]);let Ie=i.get(S[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,z,Q,0,0,z,Q,j,n.NEAREST),c===!0&&(Se.length=0,Se.push(n.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Se.push(ie),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,se.__webglColorRenderbuffer[ce]);let Ie=i.get(S[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xe(R){return Math.min(r.maxSamples,R.samples)}function te(R){let S=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(R){let S=s.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function xe(R,S){let z=R.colorSpace,Q=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Ss&&z!==zi&&(ft.getTransfer(z)===Mt?(Q!==ai||j!==Mn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",z)),S}function Ne(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=Y,this.getTextureUnits=ne,this.setTextureUnits=oe,this.setTexture2D=me,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=ye,this.rebindTextures=rt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=te,this.dispose=E}function Qw(n,e){function t(i,r=zi){let a,s=ft.getTransfer(r);if(i===Mn)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cd)return n.BYTE;if(i===ud)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===hc)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===pd)return n.RGB;if(i===ai)return n.RGBA;if(i===pi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===md)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===dr)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===to||i===no||i===io||i===ro)if(s===Mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===to)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===to)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===yc||i===Sc||i===Mc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===vc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bc||i===wc||i===Tc||i===Ac||i===Ec||i===ao||i===Cc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===bc||i===wc)return s===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Tc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ac)return a.COMPRESSED_R11_EAC;if(i===Ec)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return a.COMPRESSED_RG11_EAC;if(i===Cc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Bc||i===kc||i===Oc||i===zc||i===Vc||i===Gc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return s===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Wc||i===qc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Hc)return s===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xc||i===Yc||i===so||i===Zc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function iT(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,wd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,_,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),f(g,m),m.isMeshPhysicalMaterial&&h(g,m,y)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),w=_.envMap,y=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(nT.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(l0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rT(n,e,t,i){let r={},a={};function s(_,w){let y=w.program;i.uniformBlockBinding(_,y,r[_.id])}function o(_,w){let y=r[_.id];y===void 0&&(p(_),y=c(_),r[_.id]=y,_.addEventListener("dispose",g));let C=w.program;i.updateUBOMapping(_,C);let b=e.render.frame;a[_.id]!==b&&(l(_),a[_.id]=b)}function c(_){let w=n.createBuffer(),y=_.__size,C=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,C),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(_){let w=r[_.id],y=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let b=0,x=y.length;b<x;b++){let M=y[b];if(Array.isArray(M))for(let D=0,I=M.length;D<I;D++)u(M[D],b,D,C);else u(M,b,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,w,y,C){if(f(_,w,y,C)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let I=x[D],N=v(I,!0);d(I,_.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function d(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function f(_,w,y,C){let b=_.value,x=w+"_"+y;if(Array.isArray(b)){C[x]===void 0&&(C[x]=[]);let M=C[x],D=!1;for(let I=0;I<b.length;I++)h(b[I],M,I)===!0&&(D=!0);return D}return h(b,C,x)}function h(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let C=w[y];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function p(_){let w=_.uniforms,y=0,C=16;for(let x=0,M=w.length;x<M;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let I=0,N=D.length;I<N;I++){let V=D[I],A=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(w[x])||Array.isArray(V.value),E=y;for(let B=0,W=A.length;B<W;B++){let G=A[B],Y=v(G,P),ne=y%C,oe=ne%Y.boundary,Le=ne+oe;y+=oe,Le!==0&&C-Le<Y.storage&&(y+=C-Le),B===0&&(E=y),y+=Y.storage}let U=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new U((y-E)/Float32Array.BYTES_PER_ELEMENT),V.__offset=E}}let b=y%C;return b>0&&(y+=C-b),_.__size=y,_.__cache={},this}function v(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let w=_.target;w.removeEventListener("dispose",g),n.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},a={}}return{bind:s,update:o,dispose:m}}function sT(){return yi===null&&(yi=new Ol(aT,16,16,dr,ri),yi.name="DFG_LUT",yi.minFilter=_n,yi.magFilter=_n,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var yS,SS,MS,bS,wS,TS,AS,ES,CS,RS,PS,IS,LS,DS,NS,US,FS,BS,kS,OS,zS,VS,GS,HS,WS,qS,XS,YS,ZS,JS,jS,$S,KS,QS,e1,t1,n1,i1,r1,a1,s1,o1,l1,c1,u1,f1,d1,h1,p1,m1,g1,x1,_1,v1,y1,S1,M1,b1,w1,T1,A1,E1,C1,R1,P1,I1,L1,D1,N1,U1,F1,B1,k1,O1,z1,V1,G1,H1,W1,q1,X1,Y1,Z1,J1,j1,$1,K1,Q1,eM,tM,nM,iM,rM,aM,sM,oM,lM,cM,uM,fM,dM,hM,pM,mM,gM,xM,_M,vM,yM,SM,MM,bM,wM,TM,AM,EM,CM,RM,PM,IM,LM,DM,NM,UM,FM,BM,kM,OM,zM,VM,GM,HM,WM,qM,XM,YM,ZM,JM,jM,$M,KM,st,uo,Qc,QM,Dg,eb,Id,Ee,Si,$c,nb,Qg,Ng,lb,cb,e0,t0,ub,fb,db,tu,bb,n0,i0,r0,a0,s0,o0,Ug,Fg,Bg,kg,Og,Ld,Dd,Nd,Rd,Oa,dw,hw,Gg,xw,Kc,bw,Tw,Ew,Rw,Iw,Nw,Fd,Bd,Gw,Xw,Yw,Zw,Jw,$g,lo,Pd,eT,tT,kd,Od,nT,l0,aT,yi,za,fo=he(()=>{Cd();Cd();yS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,SS=`#ifdef USE_ALPHAHASH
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
#endif`,MS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AS=`#ifdef USE_AOMAP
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
#endif`,ES=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CS=`#ifdef USE_BATCHING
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
#endif`,RS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,DS=`#ifdef USE_IRIDESCENCE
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
#endif`,NS=`#ifdef USE_BUMPMAP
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
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,FS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,GS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,HS=`#define PI 3.141592653589793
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
} // validated`,WS=`vec3 transformedNormal = objectNormal;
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
#endif`,qS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JS="gl_FragColor = linearToOutputTexel( gl_FragColor );",jS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$S=`#ifdef USE_ENVMAP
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
#endif`,KS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,QS=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,f1=`#ifdef USE_ANISOTROPY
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
#endif`,d1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g1=`PhysicalMaterial material;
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
#endif`,x1=`uniform sampler2D dfgLUT;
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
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
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,oM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`uniform float backgroundBlurriness;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,EM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,NM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,kM=`#define MATCAP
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
}`,OM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,VM=`#define PHONG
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
}`,GM=`#define PHONG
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
}`,HM=`#define STANDARD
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
}`,WM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,XM=`#define TOON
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
}`,YM=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:yS,alphahash_pars_fragment:SS,alphamap_fragment:MS,alphamap_pars_fragment:bS,alphatest_fragment:wS,alphatest_pars_fragment:TS,aomap_fragment:AS,aomap_pars_fragment:ES,batching_pars_vertex:CS,batching_vertex:RS,begin_vertex:PS,beginnormal_vertex:IS,bsdfs:LS,iridescence_fragment:DS,bumpmap_pars_fragment:NS,clipping_planes_fragment:US,clipping_planes_pars_fragment:FS,clipping_planes_pars_vertex:BS,clipping_planes_vertex:kS,color_fragment:OS,color_pars_fragment:zS,color_pars_vertex:VS,color_vertex:GS,common:HS,defaultnormal_vertex:WS,displacementmap_pars_vertex:qS,displacementmap_vertex:XS,emissivemap_fragment:YS,emissivemap_pars_fragment:ZS,colorspace_fragment:JS,colorspace_pars_fragment:jS,envmap_fragment:$S,envmap_common_pars_fragment:KS,envmap_pars_fragment:QS,envmap_pars_vertex:e1,envmap_physical_pars_fragment:f1,envmap_vertex:t1,fog_vertex:n1,fog_pars_vertex:i1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:o1,lights_lambert_fragment:l1,lights_lambert_pars_fragment:c1,lights_pars_begin:u1,lights_toon_fragment:d1,lights_toon_pars_fragment:h1,lights_phong_fragment:p1,lights_phong_pars_fragment:m1,lights_physical_fragment:g1,lights_physical_pars_fragment:x1,lights_fragment_begin:_1,lights_fragment_maps:v1,lights_fragment_end:y1,lightprobes_pars_fragment:S1,logdepthbuf_fragment:M1,logdepthbuf_pars_fragment:b1,logdepthbuf_pars_vertex:w1,logdepthbuf_vertex:T1,map_fragment:A1,map_pars_fragment:E1,map_particle_fragment:C1,map_particle_pars_fragment:R1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:I1,morphinstance_vertex:L1,morphcolor_vertex:D1,morphnormal_vertex:N1,morphtarget_pars_vertex:U1,morphtarget_vertex:F1,normal_fragment_begin:B1,normal_fragment_maps:k1,normal_pars_fragment:O1,normal_pars_vertex:z1,normal_vertex:V1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:X1,opaque_fragment:Y1,packing:Z1,premultiplied_alpha_fragment:J1,project_vertex:j1,dithering_fragment:$1,dithering_pars_fragment:K1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:nM,shadowmap_vertex:iM,shadowmask_pars_fragment:rM,skinbase_vertex:aM,skinning_pars_vertex:sM,skinning_vertex:oM,skinnormal_vertex:lM,specularmap_fragment:cM,specularmap_pars_fragment:uM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:hM,transmission_pars_fragment:pM,uv_pars_fragment:mM,uv_pars_vertex:gM,uv_vertex:xM,worldpos_vertex:_M,background_vert:vM,background_frag:yM,backgroundCube_vert:SM,backgroundCube_frag:MM,cube_vert:bM,cube_frag:wM,depth_vert:TM,depth_frag:AM,distance_vert:EM,distance_frag:CM,equirect_vert:RM,equirect_frag:PM,linedashed_vert:IM,linedashed_frag:LM,meshbasic_vert:DM,meshbasic_frag:NM,meshlambert_vert:UM,meshlambert_frag:FM,meshmatcap_vert:BM,meshmatcap_frag:kM,meshnormal_vert:OM,meshnormal_frag:zM,meshphong_vert:VM,meshphong_frag:GM,meshphysical_vert:HM,meshphysical_frag:WM,meshtoon_vert:qM,meshtoon_frag:XM,points_vert:YM,points_frag:ZM,shadow_vert:JM,shadow_frag:jM,sprite_vert:$M,sprite_frag:KM},uo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mi(5,5,5),a=new Wn({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:kr});a.uniforms.tEquirect.value=t;let s=new cn(r,a),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=_n),new Na(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Qc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Na(1,10,null),this._boxMesh=new cn(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Oi||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};QM=256,Dg=256,eb=512,Id=class{constructor(e){this._cubeMapGenerator=new Qc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(oo(6/a),16),QM),o=Math.min(2*s,Dg),c=2/o,l=2/s,u=Math.max(Math.sqrt(Math.max(a*a-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=eu(s,!1,!1),i.texture.minFilter=_n);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tb());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=s>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Oi||e.mapping===fr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(oo(r),Dg),eb);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eu(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ee={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Si={basic:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:un([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:un([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:un([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new tt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:un([Ee.points,Ee.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:un([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:un([Ee.common,Ee.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:un([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:un([Ee.sprite,Ee.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:un([Ee.common,Ee.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:un([Ee.lights,Ee.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Si.physical={uniforms:un([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};$c={r:0,b:0,g:0},nb=new Pt,Qg=new je;Qg.set(-1,0,0,0,1,0,0,0,1);Ng=256,lb=3,cb=20,e0=256,t0=16,ub=3,fb=new k,db=new tt,tu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=fb}=a,c=this._renderer;this._setSize(s);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(db));let g=new Na(i,r,u);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ng,oo(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===fr?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=eu(e,!1,!1),i=Math.log2(e)-lb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=eu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hb(),this._integrationMaterial=pb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/t0);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-ub)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(e0*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mb());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};bb={[ed]:"LINEAR_TONE_MAPPING",[td]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[id]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};n0=new ln,i0=new ki(1,1),r0=new Rs(1),a0=new bs,s0=new kl,o0=new Cs,Ug=[],Fg=[],Bg=new Float32Array(16),kg=new Float32Array(9),Og=new Float32Array(4);Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wb(t.type)}},Dd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uw(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);fw(o,c,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};dw=37297,hw=0;Gg=new je;xw={[ed]:"Linear",[td]:"Reinhard",[nd]:"Cineon",[id]:"ACESFilmic",[ad]:"AgX",[sd]:"Neutral",[rd]:"Custom"};Kc=new k;bw=/^[ \t]*#include +<([\w\d./]+)>/gm;Tw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ew={[Br]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};Rw={[fr]:"ENVMAP_MODE_REFRACTION"};Iw={[Qf]:"ENVMAP_BLENDING_MULTIPLY",[ag]:"ENVMAP_BLENDING_MIX",[sg]:"ENVMAP_BLENDING_ADD"};Nw=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bd(e),t.set(e,i)),i}},Bd=class{constructor(e){this.id=Nw++,this.code=e,this.usedTimes=0}};Gw=0;Xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yw=`uniform sampler2D shadow_pass;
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
}`,Zw=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Jw=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],$g=new Pt,lo=new k,Pd=new k;eT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tT=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ps(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Wn({vertexShader:eT,fragmentShader:tT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cn(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Od=class extends ni{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,p=null,v=typeof XRWebGLBinding<"u",g=new kd,m={},_=t.getContextAttributes(),w=null,y=null,C=[],b=[],x=new ue,M=null,D=null,I=new on;I.viewport=new Et;let N=new on;N.viewport=new Et;let V=[I,N],A=new fc,P=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let me=C[$];return me===void 0&&(me=new Aa,C[$]=me),me.getTargetRaySpace()},this.getControllerGrip=function($){let me=C[$];return me===void 0&&(me=new Aa,C[$]=me),me.getGripSpace()},this.getHand=function($){let me=C[$];return me===void 0&&(me=new Aa,C[$]=me),me.getHandSpace()};function U($){let me=b.indexOf($.inputSource);if(me===-1)return;let Re=C[me];Re!==void 0&&(Re.update($.inputSource,$.frame,l||s),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",W);for(let $=0;$<C.length;$++){let me=b[$];me!==null&&(b[$]=null,C[$].disconnect(me))}P=null,E=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(w),h=null,f=null,d=null,r=null,y=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){a=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=_.stencil?vi:pi,Ue=_.stencil?Vr:ii);let ze={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Dn(f.textureWidth,f.textureHeight,{format:ai,type:Mn,depthTexture:new ki(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Dn(h.framebufferWidth,h.framebufferHeight,{format:ai,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W($){for(let me=0;me<$.removed.length;me++){let Re=$.removed[me],Ue=b.indexOf(Re);Ue>=0&&(b[Ue]=null,C[Ue].disconnect(Re))}for(let me=0;me<$.added.length;me++){let Re=$.added[me],Ue=b.indexOf(Re);if(Ue===-1){for(let ze=0;ze<C.length;ze++)if(ze>=b.length){b.push(Re),Ue=ze;break}else if(b[ze]===null){b[ze]=Re,Ue=ze;break}if(Ue===-1)break}let ye=C[Ue];ye&&ye.connect(Re)}}function G($,me){me===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(me.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let me=$.near,Re=$.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),A.near=N.near=I.near=me,A.far=N.far=I.far=Re,(P!==A.near||E!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,E=A.far),A.layers.mask=$.layers.mask|6,I.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;let Ue=$.parent,ye=A.cameras;G(A,Ue);for(let ze=0;ze<ye.length;ze++)G(ye[ze],Ue);A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),Y($,A,Ue)};function Y($,me,Re){Re===null?$.matrix.copy(me.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(me.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(me.projectionMatrix),$.projectionMatrixInverse.copy(me.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function($){return m[$]};let ne=null;function oe($,me){if(u=me.getViewerPose(l||s),p=me,u!==null){let Re=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Ue=!1;Re.length!==A.cameras.length&&(A.cameras.length=0,Ue=!0);for(let Ve=0;Ve<Re.length;Ve++){let Ke=Re[Ve],ct=null;if(h!==null)ct=h.getViewport(Ke);else{let de=d.getViewSubImage(f,Ke);ct=de.viewport,Ve===0&&(e.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(y))}let ee=V[Ve];ee===void 0&&(ee=new on,ee.layers.enable(Ve),ee.viewport=new Et,V[Ve]=ee),ee.matrix.fromArray(Ke.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ke.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ct.x,ct.y,ct.width,ct.height),Ve===0&&(A.matrix.copy(ee.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Ue===!0&&A.cameras.push(ee)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Ve=d.getDepthInformation(Re[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Ve=0;Ve<Re.length;Ve++){let Ke=Re[Ve].camera;if(Ke){let ct=m[Ke];ct||(ct=new Ps,m[Ke]=ct);let ee=d.getCameraImage(Ke);ct.sourceTexture=ee}}}}for(let Re=0;Re<C.length;Re++){let Ue=b[Re],ye=C[Re];Ue!==null&&ye!==void 0&&ye.update(Ue,me,l||s)}ne&&ne($,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),p=null}let Le=new Kg;Le.setAnimationLoop(oe),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}},nT=new Pt,l0=new je;l0.set(-1,0,0,0,1,0,0,0,1);aT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;za=class{constructor(e={}){let{canvas:t=xg(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Mn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;let v=h,g=new Set([_c,xc,gc]),m=new Set([Mn,ii,ka,Vr,pc,mc]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,x=[],M=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,V=null,A=null,P=null,E=null;this._outputColorSpace=xn;let U=0,B=0,W=null,G=-1,Y=null,ne=new Et,oe=new Et,Le=null,$=new tt(0),me=0,Re=t.width,Ue=t.height,ye=1,ze=null,wt=null,Ve=new Et(0,0,Re,Ue),Ke=new Et(0,0,Re,Ue),ct=!1,ee=new ir,de=new zl,fe=!1,Pe=!1,ge=new Pt,He=new k,ke=new Et,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function ht(){return W===null?ye:1}let L=i;function Se(T,O){return t.getContext(T,O)}let we,Xe,te,pt,xe,Ne,R,S,z,Q,j,ie,se,J,Z,ce,Ie,F,K,re,pe,Me,Te;try{let T={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),L===null){let O="webgl2";if(L=Se(O,T),L===null)throw Se(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(T){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ye("WebGLRenderer: "+T.message),T}function Ze(){we=new xb(L),we.init(),pe=new Qw(L,we),Xe=new sb(L,we,e,pe),te=new $w(L,we),Xe.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),A=L.createFramebuffer(),P=L.createFramebuffer(),E=L.createFramebuffer(),pt=new yb(L),xe=new Bw,Ne=new Kw(L,we,te,xe,Xe,pe,pt),R=new gb(I),S=new vS(L),Me=new rb(L,S),z=new _b(L,S,pt,Me),Q=new Mb(L,z,S,Me,pt),F=new Sb(L,Xe,Ne),Z=new ob(xe),j=new Fw(I,R,we,Xe,Me,Z),ie=new iT(I,xe),se=new Ow,J=new qw(we),Ie=new ib(I,R,te,Q,p,c),ce=new jw(I,Q,Xe),Te=new rT(L,pt,Xe,te),K=new ab(L,we,pt),re=new vb(L,we,pt),pt.programs=j.programs,I.capabilities=Xe,I.extensions=we,I.properties=xe,I.renderLists=se,I.shadowMap=ce,I.state=te,I.info=pt}v!==Mn&&(D=new wb(v,t.width,t.height,o,r,a));let ae=new Od(I,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(T){T===void 0||T===ye||(ye=T,this.setSize(Re,Ue,!1))},this.getSize=function(T){return T.set(Re,Ue)},this.setSize=function(T,O,X=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=T,Ue=O,t.width=Math.floor(T*ye),t.height=Math.floor(O*ye),X===!0&&(t.style.width=T+"px",t.style.height=O+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Re*ye,Ue*ye).floor()},this.setDrawingBufferSize=function(T,O,X){Re=T,Ue=O,ye=X,t.width=Math.floor(T*X),t.height=Math.floor(O*X),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Mn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ne)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,O,X,H){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,O,X,H),te.viewport(ne.copy(Ve).multiplyScalar(ht()).round())},this.getScissor=function(T){return T.copy(Ke)},this.setScissor=function(T,O,X,H){T.isVector4?Ke.set(T.x,T.y,T.z,T.w):Ke.set(T,O,X,H),te.scissor(oe.copy(Ke).multiplyScalar(ht()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){te.setScissorTest(ct=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){wt=T},this.getClearColor=function(T){return T.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,X=!0){let H=0;if(T){let q=!1;if(W!==null){let _e=W.texture.format;q=g.has(_e)}if(q){let _e=W.texture.type,Fe=m.has(_e),ve=Ie.getClearColor(),Ce=Ie.getClearAlpha(),We=ve.r,Je=ve.g,ut=ve.b;Fe?(_[0]=We,_[1]=Je,_[2]=ut,_[3]=Ce,L.clearBufferuiv(L.COLOR,0,_)):(w[0]=We,w[1]=Je,w[2]=ut,w[3]=Ce,L.clearBufferiv(L.COLOR,0,w))}else H|=L.COLOR_BUFFER_BIT}O&&(H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),V=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D!==null&&D.dispose(),Ie.dispose(),se.dispose(),J.dispose(),Ne.dispose(),xe.dispose(),R.dispose(),Q.dispose(),z.dispose(),Me.dispose(),Te.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Np),ae.removeEventListener("sessionend",Up),vr.stop()};function Qe(T){T.preventDefault(),yd("WebGLRenderer: Context Lost."),N=!0}function Ge(){yd("WebGLRenderer: Context Restored."),N=!1;let T=pt.autoReset,O=ce.enabled,X=ce.autoUpdate,H=ce.needsUpdate,q=ce.type;Ze(),pt.autoReset=T,ce.enabled=O,ce.autoUpdate=X,ce.needsUpdate=H,ce.type=q}function Ae(T){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function at(T){let O=T.target;O.removeEventListener("dispose",at),Gt(O)}function Gt(T){jn(T),xe.remove(T)}function jn(T){let O=xe.get(T).programs;O!==void 0&&(O.forEach(function(X){j.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,H,q,_e){O===null&&(O=$e);let Fe=q.isMesh&&q.matrixWorld.determinantAffine()<0,ve=Rv(T,O,X,H,q);te.setMaterial(H,Fe);let Ce=X.index,We=1;if(H.wireframe===!0){if(Ce=z.getWireframeAttribute(X),Ce===void 0)return;We=2}let Je=X.drawRange,ut=X.attributes.position,Oe=Je.start*We,lt=(Je.start+Je.count)*We;_e!==null&&(Oe=Math.max(Oe,_e.start*We),lt=Math.min(lt,(_e.start+_e.count)*We)),Ce!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,Ce.count)):ut!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,ut.count));let Ot=lt-Oe;if(Ot<0||Ot===1/0)return;Me.setup(q,H,ve,X,Ce);let Rt,At=K;if(Ce!==null&&(Rt=S.get(Ce),At=re,At.setIndex(Rt)),q.isMesh)H.wireframe===!0?(te.setLineWidth(H.wireframeLinewidth*ht()),At.setMode(L.LINES)):At.setMode(L.TRIANGLES);else if(q.isLine){let tn=H.linewidth;tn===void 0&&(tn=1),te.setLineWidth(tn*ht()),q.isLineSegments?At.setMode(L.LINES):q.isLineLoop?At.setMode(L.LINE_LOOP):At.setMode(L.LINE_STRIP)}else q.isPoints?At.setMode(L.POINTS):q.isSprite&&At.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(we.get("WEBGL_multi_draw"))At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let tn=q._multiDrawStarts,Be=q._multiDrawCounts,gn=q._multiDrawCount,vt=Ce?S.get(Ce).bytesPerElement:1,yr=xe.get(H).currentProgram.getUniforms();for(let nn=0;nn<gn;nn++)yr.setValue(L,"_gl_DrawID",nn),At.render(tn[nn]/vt,Be[nn])}else if(q.isInstancedMesh)At.renderInstances(Oe,Ot,q.count);else if(X.isInstancedBufferGeometry){let tn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Be=Math.min(X.instanceCount,tn);At.renderInstances(Oe,Ot,Be)}else At.render(Oe,Ot)};function Dp(T,O,X,H){V!==null&&T.isNodeMaterial&&V.setObject(H,T),fe===!0&&Z.setState(T,X,!1),T.transparent===!0&&T.side===xi&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,ss(T,O,H),T.side=ur,T.needsUpdate=!0,ss(T,O,H),T.side=xi):ss(T,O,H)}this.compile=function(T,O,X=null){X===null&&(X=T),V!==null&&V.renderStart(T,O,X),b=J.get(X),b.init(O),M.push(b),X.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),T!==X&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Pe=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,Pe),fe===!0&&Z.setGlobalState(this.clippingPlanes,O),V!==null&&ce.render(b.state.shadowsArray,X,O);let H=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Fe=0;Fe<_e.length;Fe++){let ve=_e[Fe];Dp(ve,X,O,q),H.add(ve)}else Dp(_e,X,O,q),H.add(_e)}),b=M.pop(),V!==null&&V.renderEnd(),H},this.compileAsync=function(T,O,X=null){let H=this.compile(T,O,X);return new Promise(q=>{function _e(){if(H.forEach(function(Fe){let Ce=xe.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&H.delete(Fe)}),H.size===0){q(T);return}setTimeout(_e,10)}we.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ef=null;function Ev(T){ef&&ef(T)}function Np(){vr.stop()}function Up(){vr.start()}let vr=new Kg;vr.setAnimationLoop(Ev),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(T){ef=T,ae.setAnimationLoop(T),T===null?vr.stop():vr.start()},ae.addEventListener("sessionstart",Np),ae.addEventListener("sessionend",Up),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(T,O);let X=ae.enabled===!0&&ae.isPresenting===!0,H=D!==null&&(W===null||X)&&D.begin(I,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,O,W),b=J.get(T,M.length),b.init(O),b.state.textureUnits=Ne.getTextureUnits(),M.push(b),ge.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):ee.setFromProjectionMatrix(ge,Gn,O.reversedDepth),Pe=this.localClippingEnabled,fe=Z.init(this.clippingPlanes,Pe),C=se.get(T,x.length),C.init(),x.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=I.xr.getDepthSensingMesh();Fe!==null&&tf(Fe,O,-1/0,I.sortObjects)}tf(T,O,0,I.sortObjects),C.finish(),V!==null&&V.updateLights(b.state.lightsArray),I.sortObjects===!0&&C.sort(ze,wt),rt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,rt&&Ie.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),fe===!0&&Z.beginShadows();let q=b.state.shadowsArray;if(ce.render(q,T,O),fe===!0&&Z.endShadows(),(H&&D.hasRenderPass())===!1){let Fe=C.opaque,ve=C.transmissive;if(b.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(ve.length>0)for(let We=0,Je=Ce.length;We<Je;We++){let ut=Ce[We];Bp(Fe,ve,T,ut)}rt&&Ie.render(T);for(let We=0,Je=Ce.length;We<Je;We++){let ut=Ce[We];Fp(C,T,ut,ut.viewport)}}else ve.length>0&&Bp(Fe,ve,T,O),rt&&Ie.render(T),Fp(C,T,O)}W!==null&&B===0&&(Ne.updateMultisampleRenderTarget(W),Ne.updateRenderTargetMipmap(W)),H&&D.end(I),T.isScene===!0&&T.onAfterRender(I,T,O),Me.resetDefaultState(),G=-1,Y=null,M.pop(),M.length>0?(b=M[M.length-1],Ne.setTextureUnits(b.state.textureUnits),fe===!0&&Z.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,V!==null&&V.renderEnd()};function tf(T,O,X,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Fe=O.isArrayCamera?de:ee;if(!T.frustumCulled||T.intersectsFrustum(Fe)){H&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let ve=Q.update(T),Ce=T.material;Ce.visible&&C.push(T,ve,Ce,X,ke.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=O.isArrayCamera?de:ee;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let ve=Q.update(T),Ce=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ke.copy(ve.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Ce)){let We=ve.groups;for(let Je=0,ut=We.length;Je<ut;Je++){let Oe=We[Je],lt=Ce[Oe.materialIndex];lt&&lt.visible&&C.push(T,ve,lt,X,ke.z,Oe,O)}}else Ce.visible&&C.push(T,ve,Ce,X,ke.z,null,O)}}}let _e=T.children;for(let Fe=0,ve=_e.length;Fe<ve;Fe++)tf(_e[Fe],O,X,H)}function Fp(T,O,X,H){let{opaque:q,transmissive:_e,transparent:Fe}=T;b.setupLightsView(X),fe===!0&&Z.setGlobalState(I.clippingPlanes,X),H&&te.viewport(ne.copy(H)),q.length>0&&zo(q,O,X),_e.length>0&&zo(_e,O,X),Fe.length>0&&zo(Fe,O,X),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Bp(T,O,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Oe=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:Oe?ri:Mn,minFilter:zr,samples:Math.max(4,Xe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let _e=b.state.transmissionRenderTarget[H.id],Fe=H.viewport||ne;_e.setSize(Fe.z*I.transmissionResolutionScale,Fe.w*I.transmissionResolutionScale);let ve=I.getRenderTarget(),Ce=I.getActiveCubeFace(),We=I.getActiveMipmapLevel();I.setRenderTarget(_e),I.getClearColor($),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),rt&&Ie.render(X);let Je=I.toneMapping;I.toneMapping=_i;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),fe===!0&&Z.setGlobalState(I.clippingPlanes,H),zo(T,X,H),Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e),we.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let lt=0,Ot=O.length;lt<Ot;lt++){let Rt=O[lt],{object:At,geometry:tn,material:Be,group:gn}=Rt;if(Be.side===xi&&At.layers.test(H.layers)){let vt=Be.side;Be.side=yn,Be.needsUpdate=!0,kp(At,X,H,tn,Be,gn),Be.side=vt,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e))}I.setRenderTarget(ve,Ce,We),I.setClearColor($,me),ut!==void 0&&(H.viewport=ut),I.toneMapping=Je}function zo(T,O,X){let H=O.isScene===!0?O.overrideMaterial:null;for(let q=0,_e=T.length;q<_e;q++){let Fe=T[q],{object:ve,geometry:Ce,group:We}=Fe,Je=Fe.material;Je.allowOverride===!0&&H!==null&&(Je=H),ve.layers.test(X.layers)&&kp(ve,O,X,Ce,Je,We)}}function kp(T,O,X,H,q,_e){V!==null&&q.isNodeMaterial&&V.setObject(T,q),T.onBeforeRender(I,O,X,H,q,_e),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(I,O,X,H,T,_e),q.transparent===!0&&q.side===xi&&q.forceSinglePass===!1?(q.side=yn,q.needsUpdate=!0,I.renderBufferDirect(X,O,H,q,T,_e),q.side=ur,q.needsUpdate=!0,I.renderBufferDirect(X,O,H,q,T,_e),q.side=xi):I.renderBufferDirect(X,O,H,q,T,_e),T.onAfterRender(I,O,X,H,q,_e)}function Op(T){let O=0;for(let X of T)X.texture!==null&&O++;return O}function ss(T,O,X){O.isScene!==!0&&(O=$e);let H=xe.get(T),q=b.state.lights,_e=b.state.shadowsArray,Fe=q.state.version,ve=j.getParameters(T,q.state,_e,O,X,b.state.lightProbeGridArray),Ce=j.getProgramCacheKey(ve),We=H.programs;H.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;H.envMap=R.get(T.envMap||H.environment,Je),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",at),We=new Map,H.programs=We,H.programVariants=new Map);let ut=We.get(Ce);if(ut!==void 0){if(H.currentProgram===ut&&H.lightsStateVersion===Fe)return Vp(T,ve),ut}else ve.uniforms=j.getUniforms(T),V!==null&&T.isNodeMaterial&&V.build(T,X,ve),T.onBeforeCompile(ve,I),ut=j.acquireProgram(ve,Ce),We.set(Ce,ut),H.uniforms=ve.uniforms;let Oe=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=Z.uniform),Vp(T,ve),H.needsLights=Iv(T),H.lightsStateVersion=Fe,H.needsLights&&(Oe.ambientLightColor.value=q.state.ambient,Oe.sunLights.value=q.state.sun,Oe.sunLightShadows.value=q.state.sunShadow,Oe.directionalLights.value=q.state.directional,Oe.directionalLightShadows.value=q.state.directionalShadow,Oe.spotLights.value=q.state.spot,Oe.spotLightShadows.value=q.state.spotShadow,Oe.rectAreaLights.value=q.state.rectArea,Oe.ltc_1.value=q.state.rectAreaLTC1,Oe.ltc_2.value=q.state.rectAreaLTC2,Oe.pointLights.value=q.state.point,Oe.pointLightShadows.value=q.state.pointShadow,Oe.hemisphereLights.value=q.state.hemi,Oe.sunShadowMatrix.value=q.state.sunShadowMatrix,Oe.sunShadowCascade.value=q.state.sunShadowCascade,Oe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Oe.spotLightMatrix.value=q.state.spotLightMatrix,Oe.spotLightMap.value=q.state.spotLightMap,Oe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Op(b.state.lightProbeGridArray),H.currentProgram=ut,H.uniformsList=null,ut}function Cv(T,O,X,H,q){let _e=xe.get(T),Fe=_e.currentProgram.id+","+H+","+q,ve=_e.programVariants.get(Fe);return ve===void 0?(ve=ss(T,O,X),_e.programVariants.set(Fe,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=q),ve}function zp(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Oa.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Vp(T,O){let X=xe.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function Rv(T,O,X,H,q){O.isScene!==!0&&(O=$e),Ne.resetTextureUnits();let _e=O.fog,Fe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,ve=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ft.workingColorSpace,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,We=R.get(H.envMap||Fe,Ce),Je=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,Ot=!!X.morphAttributes.color,Rt=_i;H.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Rt=I.toneMapping);let At=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,tn=At!==void 0?At.length:0,Be=xe.get(H),gn=b.state.lights;if(fe===!0&&(Pe===!0||T!==Y)){let Dt=T===Y&&H.id===G;Z.setState(H,T,Dt)}let vt=!1,yr=!1;H.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==gn.state.version||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==We||H.fog===!0&&Be.fog!==_e||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Z.numPlanes||Be.numIntersection!==Z.numIntersection)||Be.vertexAlphas!==Je||Be.vertexTangents!==ut||Be.morphTargets!==Oe||Be.morphNormals!==lt||Be.morphColors!==Ot||Be.morphTargetsCount!==tn||Be.numLightProbeGrids!==Op(b.state.lightProbeGridArray)?vt=!0:(Be.outputColorSpace!==ve||Be.toneMapping!==Rt)&&(yr=!0):(vt=!0,Be.__version=H.version);let nn=Be.currentProgram;(vt===!0||yr===!0)&&(nn=yr===!0?Cv(H,O,q,ve,Rt):ss(H,O,q),V&&H.isNodeMaterial&&V.onUpdateProgram(H,nn,Be));let Vo=!1,$i=!1,Sr=!1,xt=nn.getUniforms(),jt=Be.uniforms;if(te.useProgram(nn.program)&&(Vo=!0,$i=!0,Sr=!0),H.id!==G&&(G=H.id,$i=!0),Vo||Y!==T){te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(L,"projectionMatrix",T.projectionMatrix),xt.setValue(L,"viewMatrix",T.matrixWorldInverse);let qt=xt.map.cameraPosition;qt!==void 0&&qt.setValue(L,He.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&xt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,$i=!0,Sr=!0)}if(Be.needsLights&&(gn.state.sunShadowMap.length>0&&xt.setValue(L,"sunShadowMap",gn.state.sunShadowMap,Ne),gn.state.directionalShadowMap.length>0&&xt.setValue(L,"directionalShadowMap",gn.state.directionalShadowMap,Ne),gn.state.spotShadowMap.length>0&&xt.setValue(L,"spotShadowMap",gn.state.spotShadowMap,Ne),gn.state.pointShadowMap.length>0&&xt.setValue(L,"pointShadowMap",gn.state.pointShadowMap,Ne)),q.isSkinnedMesh){xt.setOptional(L,q,"bindMatrix"),xt.setOptional(L,q,"bindMatrixInverse");let Dt=q.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),xt.setValue(L,"boneTexture",Dt.boneTexture,Ne))}q.isBatchedMesh&&(xt.setOptional(L,q,"batchingTexture"),xt.setValue(L,"batchingTexture",q._matricesTexture,Ne),xt.setOptional(L,q,"batchingIdTexture"),xt.setValue(L,"batchingIdTexture",q._indirectTexture,Ne),xt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&xt.setValue(L,"batchingColorTexture",q._colorsTexture,Ne));let $n=X.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&F.update(q,X,nn),($i||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,xt.setValue(L,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(jt.envMapIntensity.value=O.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=sT()),$i){if(xt.setValue(L,"toneMappingExposure",I.toneMappingExposure),Be.needsLights&&Pv(jt,Sr),_e&&H.fog===!0&&ie.refreshFogUniforms(jt,_e),ie.refreshMaterialUniforms(jt,H,ye,Ue,b.state.transmissionRenderTarget[T.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Dt=y,qt=0;for(let ci of b.state.lightProbeGridArray)ci.texture!==null&&(Dt.textures[qt]=ci.texture,Dt.min[qt]=ci.boundingBox.min,Dt.max[qt]=ci.boundingBox.max,Dt.resolution[qt]=ci.resolution,Dt.intensity[qt]=ci.intensity,qt++);for(let ci in Dt)Dt[ci].length=qt;jt.probesSH.value=Dt.textures,jt.probesMin.value=Dt.min,jt.probesMax.value=Dt.max,jt.probesResolution.value=Dt.resolution,jt.probesIntensity.value=Dt.intensity}Oa.upload(L,zp(Be),jt,Ne)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Oa.upload(L,zp(Be),jt,Ne),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xt.setValue(L,"center",q.center),xt.setValue(L,"modelViewMatrix",q.modelViewMatrix),xt.setValue(L,"normalMatrix",q.normalMatrix),xt.setValue(L,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Dt=H.uniformsGroups;for(let qt=0,ci=Dt.length;qt<ci;qt++){let Hp=Dt[qt];Te.update(Hp,nn),Te.bind(Hp,nn)}}return nn}function Pv(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Iv(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,O,X){let H=xe.get(T);H.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),xe.get(T.texture).__webglTexture=O,xe.get(T.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let X=xe.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){W=T,U=O,B=X;let H=null,q=!1,_e=!1;if(T){let ve=xe.get(T);if(ve.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(L.FRAMEBUFFER,ve.__webglFramebuffer),ne.copy(T.viewport),oe.copy(T.scissor),Le=T.scissorTest,te.viewport(ne),te.scissor(oe),te.setScissorTest(Le),G=-1;return}else if(ve.__webglFramebuffer===void 0)Ne.setupRenderTarget(T);else if(ve.__hasExternalTextures)Ne.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&xe.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(T)}}let Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(_e=!0);let We=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[O])?H=We[O][X]:H=We[O],q=!0):T.samples>0&&Ne.useMultisampledRTT(T)===!1?H=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?H=We[X]:H=We,ne.copy(T.viewport),oe.copy(T.scissor),Le=T.scissorTest}else ne.copy(Ve).multiplyScalar(ye).round(),oe.copy(Ke).multiplyScalar(ye).round(),Le=ct;if(X!==0&&(H=A),te.bindFramebuffer(L.FRAMEBUFFER,H)&&te.drawBuffers(T,H),te.viewport(ne),te.scissor(oe),te.setScissorTest(Le),q){let ve=xe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,X)}else if(_e){let ve=O;for(let Ce=0;Ce<T.textures.length;Ce++){let We=xe.get(T.textures[Ce]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ce,We.__webglTexture,X,ve)}}else if(T!==null&&X!==0){let ve=xe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,X)}G=-1};function Gp(T){let O=xe.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Xe.textureFormatReadable(T.format),O.__typeReadable=Xe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,X,H,q,_e,Fe,ve=0){if(!(T&&T.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=te.getBoundFramebuffer(L.READ_FRAMEBUFFER);te.bindFramebuffer(L.READ_FRAMEBUFFER,Ce);try{let Je=T.textures[ve],ut=Je.format,Oe=Je.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);let lt=Gp(Je);if(lt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&X>=0&&X<=T.height-q&&L.readPixels(O,X,H,q,pe.convert(ut),pe.convert(Oe),_e)}finally{te.bindFramebuffer(L.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,H,q,_e,Fe,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(O>=0&&O<=T.width-H&&X>=0&&X<=T.height-q){let We=te.getBoundFramebuffer(L.READ_FRAMEBUFFER);te.bindFramebuffer(L.READ_FRAMEBUFFER,Ce);let Je=T.textures[ve],ut=Je.format,Oe=Je.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);let lt=Gp(Je);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(O,X,H,q,pe.convert(ut),pe.convert(Oe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(L.READ_FRAMEBUFFER,We);let Rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await vg(L,Rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ot),L.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,X=0){let H=Math.pow(2,-X),q=Math.floor(T.image.width*H),_e=Math.floor(T.image.height*H),Fe=O!==null?O.x:0,ve=O!==null?O.y:0;Ne.setTexture2D(T,0),te.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Fe,ve,q,_e),te.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,H=null,q=0,_e=0){let Fe,ve,Ce,We,Je,ut,Oe,lt,Ot,Rt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(X!==null)Fe=X.max.x-X.min.x,ve=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,We=X.min.x,Je=X.min.y,ut=X.isBox3?X.min.z:0;else{let xt=Math.pow(2,-q);Fe=Math.floor(T.width*xt),ve=Math.floor(T.height*xt),T.isDataArrayTexture?Ce=Rt.depth:T.isData3DTexture?Ce=Math.floor(Rt.depth*xt):Ce=1,We=0,Je=0,ut=0}H!==null?(Oe=H.x,lt=H.y,Ot=H.z):(Oe=0,lt=0,Ot=0);let At=pe.convert(O.format),tn=pe.convert(O.type),Be;O.isData3DTexture?(Ne.setTexture3D(O,0),Be=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ne.setTexture2DArray(O,0),Be=L.TEXTURE_2D_ARRAY):(Ne.setTexture2D(O,0),Be=L.TEXTURE_2D),te.activeTexture(L.TEXTURE0),te.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),te.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),te.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let gn=te.getParameter(L.UNPACK_ROW_LENGTH),vt=te.getParameter(L.UNPACK_IMAGE_HEIGHT),yr=te.getParameter(L.UNPACK_SKIP_PIXELS),nn=te.getParameter(L.UNPACK_SKIP_ROWS),Vo=te.getParameter(L.UNPACK_SKIP_IMAGES);te.pixelStorei(L.UNPACK_ROW_LENGTH,Rt.width),te.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Rt.height),te.pixelStorei(L.UNPACK_SKIP_PIXELS,We),te.pixelStorei(L.UNPACK_SKIP_ROWS,Je),te.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let $i=T.isDataArrayTexture||T.isData3DTexture,Sr=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let xt=xe.get(T),jt=xe.get(O),$n=xe.get(xt.__renderTarget),Dt=xe.get(jt.__renderTarget);te.bindFramebuffer(L.READ_FRAMEBUFFER,$n.__webglFramebuffer),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let qt=0;qt<Ce;qt++)$i&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(T).__webglTexture,q,ut+qt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xe.get(O).__webglTexture,_e,Ot+qt)),L.blitFramebuffer(We,Je,We+Fe,Je+ve,Oe,lt,Oe+Fe,lt+ve,L.DEPTH_BUFFER_BIT,L.NEAREST);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||xe.has(T)){let xt=xe.get(T),jt=xe.get(O);te.bindFramebuffer(L.READ_FRAMEBUFFER,P),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,E);for(let $n=0;$n<Ce;$n++)$i?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,q,ut+$n):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,q),Sr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,jt.__webglTexture,_e,Ot+$n):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,jt.__webglTexture,_e),q!==0?L.blitFramebuffer(We,Je,We+Fe,Je+ve,Oe,lt,Oe+Fe,lt+ve,L.COLOR_BUFFER_BIT,L.NEAREST):Sr?L.copyTexSubImage3D(Be,_e,Oe,lt,Ot+$n,We,Je,Fe,ve):L.copyTexSubImage2D(Be,_e,Oe,lt,We,Je,Fe,ve);te.bindFramebuffer(L.READ_FRAMEBUFFER,null),te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Sr?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Be,_e,Oe,lt,Ot,Fe,ve,Ce,At,tn,Rt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Be,_e,Oe,lt,Ot,Rt.width,Rt.height,Ce,At,Rt.data):L.texSubImage3D(Be,_e,Oe,lt,Ot,Fe,ve,Ce,At,tn,Rt):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,Oe,lt,Fe,ve,At,tn,Rt.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,Oe,lt,Rt.width,Rt.height,At,Rt.data):L.texSubImage2D(L.TEXTURE_2D,_e,Oe,lt,Fe,ve,At,tn,Rt);te.pixelStorei(L.UNPACK_ROW_LENGTH,gn),te.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt),te.pixelStorei(L.UNPACK_SKIP_PIXELS,yr),te.pixelStorei(L.UNPACK_SKIP_ROWS,nn),te.pixelStorei(L.UNPACK_SKIP_IMAGES,Vo),_e===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&L.generateMipmap(Be),te.unbindTexture()},this.initRenderTarget=function(T){xe.get(T).__webglFramebuffer===void 0&&Ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ne.setTextureCube(T,0):T.isData3DTexture?Ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ne.setTexture2DArray(T,0):Ne.setTexture2D(T,0),te.unbindTexture()},this.resetState=function(){U=0,B=0,W=null,te.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});function lT(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cT(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function uT(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(d0),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fT(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=St.DOLLY;break;case lr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}break;case lr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vd)}function dT(n){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function hT(n){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(n.preventDefault(),this.dispatchEvent(Vd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(d0))}function pT(n){this.enabled!==!1&&this._handleKeyDown(n)}function mT(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cr.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(n),this.state=St.TOUCH_ROTATE;break;case cr.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(n),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=St.TOUCH_DOLLY_PAN;break;case cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vd)}function gT(n){switch(this._trackPointer(n),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=St.NONE}}function xT(n){this.enabled!==!1&&n.preventDefault()}function _T(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vT(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var u0,Vd,d0,ru,f0,oT,Zt,wn,St,zd,au,h0=he(()=>{fo();u0={type:"change"},Vd={type:"start"},d0={type:"end"},ru=new Dr,f0=new In,oT=Math.cos(70*jc.DEG2RAD),Zt=new k,wn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zd=1e-6,au=class extends Ks{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:cr.ROTATE,TWO:cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Ln,this._lastTargetPosition=new k,this._quat=new Ln().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ua,this._sphericalDelta=new Ua,this._scale=1,this._panOffset=new k,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new k,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cT.bind(this),this._onPointerDown=lT.bind(this),this._onPointerUp=uT.bind(this),this._onContextMenu=xT.bind(this),this._onMouseWheel=hT.bind(this),this._onKeyDown=pT.bind(this),this._onTouchStart=mT.bind(this),this._onTouchMove=gT.bind(this),this._onMouseDown=fT.bind(this),this._onMouseMove=dT.bind(this),this._interceptControlDown=_T.bind(this),this._interceptControlUp=vT.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(u0),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=Zt.length();s=this._clampDistance(o*this._scale);let c=o-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){let o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),s=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ru.origin.copy(this.object.position),ru.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ru.direction))<oT?this.object.lookAt(this.target):(f0.setFromNormalAndCoplanarPoint(this.object.up,this.target),ru.intersectPlane(f0,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zd||this._lastTargetPosition.distanceToSquared(this.target)>zd?(this.dispatchEvent(u0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Zt.copy(r).sub(this.target);let a=Zt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function m0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,c=new Qt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.morphAttributes[p]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,d=[];for(let f=0;f<n.length;++f){let h=n[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(let u in a){let d=p0(a[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in s){let d=s[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let v=0;v<s[u].length;++v)h.push(s[u][v][f]);let p=p0(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function p0(n){let e,t,i,r=-1,a=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?bn:u.gpuType;if(r===-1&&(r=d),r!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let s=new e(a),o=new Hn(s,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);o.setComponent(f+d,p,v)}}else s.set(u.array,c);c+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var yT,SR,g0=he(()=>{fo();yT=new Float64Array(1),SR=new Int32Array(yT.buffer)});function Gd(n,e){let t;try{t=new za({alpha:!0,antialias:!0})}catch{return n.textContent="3D requires WebGL 2.",()=>{}}let i=Array.from(e).reduce((A,P)=>Math.imul(31,A)+P.codePointAt(0)>>>0,0),r=i%3,a=new Ir,s=new on(34,1,.1,100);t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Br,n.append(t.domElement);let o=new au(s,t.domElement);o.enablePan=!1,o.minDistance=10,o.maxDistance=31,o.maxPolarAngle=1.55,o.minPolarAngle=.12,o.target.set(0,2.2,0),s.position.set(8.4,7.6,15.8),o.update(),o.saveState();let c=new gi({color:10473144,roughness:.63}),l=new gi({color:13172704,roughness:.51}),u=new gi({color:1256487,metalness:.4}),d=new gi({color:534816,metalness:.6,roughness:.15}),f=new Bi({color:4915097}),h=new gi({color:10007686,metalness:.45}),p=new Bi({color:3903604}),v=new Bi({color:16768931}),g=new Map;function m(A,P,E,U,B){g.has(P)||g.set(P,[]);let W=A.index?A.toNonIndexed():A;g.get(P).push(W.translate(E,U,B))}let _=(A,P,E,U,B,W,G)=>m(new mi(P,E,U),A,B,W,G),w=(A,P,E,U,B,W,G,Y=32)=>m(new Is(P,E,U,Y),A,B,W,G);_(u,10.7,.24,8.1,0,-.18,0),_(f,10.64,.026,8.04,0,-.05,0),_(u,10.5,.1,7.96,0,.01,0);for(let A=0;A<6;A++)_(A%2?c:l,8.6-A*.14,.105,6.8-A*.32,0,.11+A*.105,-.05-A*.08);_(c,7.56,3.27,4.04,0,2.32,-.53);for(let A=0;A<12;A++)_(h,7.58,.018,4.055,0,.82+A*.27,-.53);for(let A of[-1,1]){for(let P=0;P<4;P++){let E=-2.03+P*1.01;_(l,.17,2.51,.76,A*3.77,2.28,E),_(d,.21,2.32,.61,A*3.77,2.28,E);for(let U=0;U<5;U++)_(U%3?h:p,.23,.038,.6,A*3.77,1.5+U*.39,E);_(l,.26,2.92,.14,A*3.78,2.27,E-.48)}for(let P=1;P<=3;P++){let E=A*P*1.045;for(let U of[1.51,-2.57]){_(l,.93,2.44,.1,E,2.27,U),_(d,.78,2.29,.13,E,2.27,U),_(h,.035,2.3,.15,E,2.27,U);for(let B=0;B<4;B++)_(B===3?p:h,.78,.043,.16,E,1.44+B*.49,U)}}_(d,.53,2.16,.18,A*.28,1.8,1.59),_(h,.034,.7,.1,A*.09,1.7,1.71),_(l,.13,2.5,.34,A*.62,1.92,1.64)}if(_(u,1.49,.33,.5,0,3.06,1.65),_(f,1.46,.04,.5,0,2.9,1.66),r===2){for(let A=-6;A<=6;A++){let P=A*.57;_(d,.54,3.05,.07,P,2.24,2.13),_(h,.026,3.08,.08,P+.275,2.24,2.16);for(let E=0;E<3;E++)_(E===2&&A%2?v:p,.49,.77,.035,P,1.28+E*.94,2.18)}for(let A of[-1,1])_(l,.2,3.26,.4,A*3.78,2.31,2.08),_(u,.67,1.27,.15,A*.35,1.32,2.3),_(h,.024,.56,.03,A*.09,1.26,2.405),_(h,.09,1.65,.12,A*1,1.51,2.86);_(u,3.65,.12,1.1,0,2.28,2.77),_(f,3.65,.028,1.1,0,2.2,2.77)}else for(let A=0;A<6;A++){let P=(A-2.5)*1.36,E=2.04;_(l,.6,.17,.62,P,.79,E),w(c,.26,.31,.15,P,.94,E),w(l,.18,.225,2.44,P,2.21,E);for(let U=0;U<15;U++){let B=U*2*Math.PI/15;w(c,.014,.016,2.4,P+.195*Math.cos(B),2.23,E+.195*Math.sin(B),8)}for(let[U,B]of[[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])w(l,B,B,.085,P,U,E);_(c,.64,.17,.64,P,3.7,E)}for(let[A,P,E,U]of[[3.86,7.95,.2,l],[4.02,8.15,.12,h],[4.27,7.95,.43,u],[4.54,8.24,.14,l],[4.66,8.45,.12,c]])_(U,P,E,5.35,0,A,-.15);for(let A=-16;A<=16;A++)_(l,.14,.13,.15,A*.24,4.52,2.55);if(_(f,7.96,.031,.04,0,4.1,2.54),r){let A=5+i%5;o.target.y=3.9+(A-5)*.23,s.position.set(10,9.7,19+(A-5)*.8),o.update(),o.saveState();for(let P=0;P<A;P++){let E=r===1?Math.floor(P/3)*.68:P*.09,U=7.4-E*2,B=4.55-E*.84,W=5+P*.56;_(d,U,.55,B,0,W,-.15),_(r===1?l:u,U+.11,.08,B+.12,0,W+.265,-.15);for(let G of[-1,1]){for(let Y=0;Y<12;Y++){let ne=(Y-5.5)*U/12;_((i+13*P+Y*Y+G*Y)%7<2?v:(Y+P)%3?p:d,U/12-.085,.32,.02,ne,W,G*(B/2)-.15),_(r===1?c:u,.047,.55,.09,ne-U/24,W,G*B/2-.15)}for(let Y=0;Y<8;Y++)_((i+7*Y+P)%5?p:v,.02,.34,B/8-.064,G*U/2,W,(Y-3.5)*B/8-.15)}(P===A-1||r===1&&P%3===2)&&_(f,U+.12,.035,B+.13,0,W+.32,-.15)}_(u,2.7,.52,1.8,0,5+A*.56,-.15),w(h,.02,.06,1.08,.96,5.74+A*.56,-.3),w(f,.05,.05,.1,.96,6.28+A*.56,-.3)}else{let A=(P,E,U,B,W,G)=>{let Y=new Pa;Y.moveTo(-P/2,0),Y.lineTo(P/2,0),Y.lineTo(0,E),Y.closePath(),m(new zs(Y,{depth:U,bevelEnabled:!1}),G,0,B,W)};A(8.35,1.34,5.43,4.71,-2.86,c),A(7.37,1.12,.05,4.76,2.57,u),A(6.75,.97,.04,4.78,2.62,h),A(6.34,.86,.03,4.79,2.66,u);for(let P of[-1,1]){m(new mi(4.55,.14,5.66).rotateZ(-P*.316),l,P*2.11,5.39,-.15),m(new mi(4.48,.035,.05).rotateZ(-P*.316),f,P*2.11,5.39,2.69);for(let E=0;E<3;E++){let U=P*4.65,B=E*2.45-2.4;w(u,.33,.27,.22,U,.17,B),w(h,.05,.055,.6,U,.55,B);for(let W=0;W<3;W++)w(u,0,.43-W*.09,.82,U,.92+W*.32,B,9)}for(let E=0;E<4;E++){let U=P*(1.9+E*.87);w(u,.073,.085,.42,U,.28,3.62),w(f,.07,.07,.09,U,.5,3.62)}}m(new Hs(.27,.026,10,48),f,0,5.14,2.72);for(let P=-1;P<=1;P++)_(f,.044,P===0?.34:.21,.035,P*.106,5.14,2.73)}for(let A of[-1,1])for(let P of[-2.8,-1,.85,2.6]){let E=A*4.78;_(c,.54,.19,.56,E,.16,P),w(h,.045,.064,.48,E,.45,P,8),m(new Vs(.375,1).scale(1,1.6,1),u,E,.98,P)}for(let A of[-1,1]){_(u,15,.09,2,0,-.25,A*5.11),_(u,2,.09,8.2,A*6.45,-.25,0);for(let P=-5;P<=5;P++)_(c,.56,.012,.036,P*1.35,-.198,A*5.11);for(let P=0;P<6;P++)_(l,.65,.01,.13,A*4.82,-.195,4.4+P*.28);for(let P=-1;P<=1;P++){let E=A*5.05,U=P*3.65;w(h,.023,.042,1.6,E,.8,U,8),_(v,.21,.11,.21,E,1.62,U),_(u,.25,.05,.25,E,1.71,U)}_(c,.95,.22,.41,A*2.9,-.07,A*5.54),_(d,.57,.17,.37,A*2.9,.12,A*5.54);for(let P of[-.12,.12])_(v,.03,.062,.09,A*3.38,-.02,A*5.54+P)}for(let[A,P]of g){let E=new cn(m0(P),A);E.receiveShadow=!0,E.castShadow=!A.isMeshBasicMaterial,a.add(E),P.forEach(U=>U.dispose())}let y=document.createElement("canvas");y.width=1536,y.height=96;let C=y.getContext("2d");C.fillStyle="#daffdf",C.textAlign="center",C.font="bold 69px Georgia",C.fillText(e.toUpperCase(),768,73,1470);let b=new Nr(y);b.colorSpace=xn;let x=new cn(new rr(6.8,.4),new Bi({map:b,transparent:!0}));x.position.set(0,4.29,2.56),a.add(x);let M=new $s(42,70,2399587,1393202);M.position.y=-.33,a.add(M),a.fog=new Ts(200713,.026),a.add(new Xs(13303774,1389861,1.4));for(let[A,P,E,U,B]of[[-6,10,6,14155754,2.2],[5,3,-3,3276695,2.3]]){let W=new js(U,B);W.position.set(A,P,E),A<0&&(W.castShadow=!0,W.shadow.mapSize.set(1024,1024),Object.assign(W.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40}),W.shadow.normalBias=.025),a.add(W)}let D=new cn(new rr(15,12.4),new gi({color:1257255,roughness:.85}));D.rotation.x=-Math.PI/2,D.position.y=-.31,D.receiveShadow=!0,a.add(D);for(let A of[-4.9,4.9]){let P=new Js(16768416,4,4);P.position.set(A,1.52,3.5),a.add(P)}let I=()=>t.render(a,s);o.addEventListener("change",I);let N=new ResizeObserver(()=>{n.clientWidth&&(s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),t.setSize(n.clientWidth,n.clientHeight),I())});N.observe(n);let V=A=>{if(A==="reset")return o.reset();let P=s.position.clone().sub(o.target);A==="left"||A==="right"?P.applyAxisAngle(new k(0,1,0),A==="left"?-.27:.27):P.multiplyScalar(A==="in"?.84:1.18),s.position.copy(P.add(o.target)),o.update()};return n.parentElement.querySelectorAll("[data-bank]").forEach(A=>A.onclick=()=>V(A.dataset.bank)),n.onkeydown=A=>{let P={ArrowLeft:"left",ArrowRight:"right","+":"in","-":"out",Home:"reset"}[A.key];P&&(A.preventDefault(),V(P))},()=>{N.disconnect(),o.dispose(),a.traverse(A=>{A.geometry?.dispose(),A.material?.dispose()}),b.dispose(),t.dispose(),t.forceContextLoss()}}var x0=he(()=>{fo();h0();g0()});function Hd(n){return n}var Wd=he(()=>{});function su(n){if(n==null)return Hd;var e,t,i=n.scale[0],r=n.scale[1],a=n.translate[0],s=n.translate[1];return function(o,c){c||(e=t=0);var l=2,u=o.length,d=new Array(u);for(d[0]=(e+=o[0])*i+a,d[1]=(t+=o[1])*r+s;l<u;)d[l]=o[l],++l;return d}}var ou=he(()=>{Wd()});var qd=he(()=>{ou()});function _0(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var v0=he(()=>{});function Xd(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return y0(n,t)})}:y0(n,e)}function y0(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,a=Yd(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:a}:i==null?{type:"Feature",id:t,properties:r,geometry:a}:{type:"Feature",id:t,bbox:i,properties:r,geometry:a}}function Yd(n,e){var t=su(n.transform),i=n.arcs;function r(u,d){d.length&&d.pop();for(var f=i[u<0?~u:u],h=0,p=f.length;h<p;++h)d.push(t(f[h],h));u<0&&_0(d,p)}function a(u){return t(u)}function s(u){for(var d=[],f=0,h=u.length;f<h;++f)r(u[f],d);return d.length<2&&d.push(d[0]),d}function o(u){for(var d=s(u);d.length<4;)d.push(d[0]);return d}function c(u){return u.map(o)}function l(u){var d=u.type,f;switch(d){case"GeometryCollection":return{type:d,geometries:u.geometries.map(l)};case"Point":f=a(u.coordinates);break;case"MultiPoint":f=u.coordinates.map(a);break;case"LineString":f=s(u.arcs);break;case"MultiLineString":f=u.arcs.map(s);break;case"Polygon":f=c(u.arcs);break;case"MultiPolygon":f=u.arcs.map(c);break;default:return null}return{type:d,coordinates:f}}return l(e)}var lu=he(()=>{v0();ou()});var Zd=he(()=>{});var S0=he(()=>{lu();Zd()});var M0=he(()=>{lu();Zd()});var b0=he(()=>{});var w0=he(()=>{b0()});var Jd=he(()=>{Wd()});var T0=he(()=>{qd();Jd()});var A0=he(()=>{qd();lu();S0();M0();w0();T0();ou();Jd()});function cu(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function wT(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function E0(n){let e,t,i;n.length!==2?(e=cu,t=(o,c)=>cu(n(o),c),i=(o,c)=>n(o)-c):(e=n===cu||n===wT?n:TT,t=n,i=n);function r(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let d=l+u>>>1;t(o[d],c)<0?l=d+1:u=d}while(l<u)}return l}function a(o,c,l=0,u=o.length){if(l<u){if(e(c,c)!==0)return u;do{let d=l+u>>>1;t(o[d],c)<=0?l=d+1:u=d}while(l<u)}return l}function s(o,c,l=0,u=o.length){let d=r(o,c,l,u-1);return d>l&&i(o[d-1],c)>-i(o[d],c)?d-1:d}return{left:r,center:s,right:a}}function TT(){return 0}function AT(n){return n===null?NaN:+n}function R0(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:a,height:s}=e;if(!((a=Math.floor(a))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:r.length/a))>=0))throw new RangeError("invalid height");if(!a||!s||!t&&!i)return e;let o=t&&n(t),c=i&&n(i),l=r.slice();return o&&c?(Ha(o,l,r,a,s),Ha(o,r,l,a,s),Ha(o,l,r,a,s),Wa(c,r,l,a,s),Wa(c,l,r,a,s),Wa(c,r,l,a,s)):o?(Ha(o,r,l,a,s),Ha(o,l,r,a,s),Ha(o,r,l,a,s)):c&&(Wa(c,r,l,a,s),Wa(c,l,r,a,s),Wa(c,r,l,a,s)),e}}function Ha(n,e,t,i,r){for(let a=0,s=i*r;a<s;)n(e,t,a,a+=i,1)}function Wa(n,e,t,i,r){for(let a=0,s=i*r;a<i;++a)n(e,t,a,a+s,i)}function ET(n){let e=P0(n);return(t,i,r,a,s)=>{r<<=2,a<<=2,s<<=2,e(t,i,r+0,a+0,s),e(t,i,r+1,a+1,s),e(t,i,r+2,a+2,s),e(t,i,r+3,a+3,s)}}function P0(n){let e=Math.floor(n);if(e===n)return CT(n);let t=n-e,i=2*n+1;return(r,a,s,o,c)=>{if(!((o-=c)>=s))return;let l=e*a[s],u=c*e,d=u+c;for(let f=s,h=s+u;f<h;f+=c)l+=a[Math.min(o,f)];for(let f=s,h=o;f<=h;f+=c)l+=a[Math.min(o,f+u)],r[f]=(l+t*(a[Math.max(s,f-d)]+a[Math.min(o,f+d)]))/i,l-=a[Math.max(s,f-u)]}}function CT(n){let e=2*n+1;return(t,i,r,a,s)=>{if(!((a-=s)>=r))return;let o=n*i[r],c=s*n;for(let l=r,u=r+c;l<u;l+=s)o+=i[Math.min(a,l)];for(let l=r,u=a;l<=u;l+=s)o+=i[Math.min(a,l+c)],t[l]=o/e,o-=i[Math.max(r,l-c)]}}function*PT(n){for(let e of n)yield*e}function jd(n){return Array.from(PT(n))}function IT(n){return function(t,i=0,r=t.length){let a=r-(i=+i);for(;a;){let s=n()*a--|0,o=t[a+i];t[a+i]=t[s+i],t[s+i]=o}return t}}var C0,d3,h3,p3,m3,g3,Tn,RT,x3,_3,v3,y3,S3,I0=he(()=>{C0=E0(cu),d3=C0.right,h3=C0.left,p3=E0(AT).center,m3=R0(P0),g3=R0(ET);Tn=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let a=t[r],s=e+a,o=Math.abs(e)<Math.abs(a)?e-(s-a):a-(s-e);o&&(t[i++]=o),e=s}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,a,s=0;if(t>0){for(s=e[--t];t>0&&(i=s,r=e[--t],s=i+r,a=r-(s-i),!a););t>0&&(a<0&&e[t-1]<0||a>0&&e[t-1]>0)&&(r=a*2,i=s+r,r==i-s&&(s=i))}return s}},RT=Array.prototype,x3=RT.slice,_3=Math.sqrt(50),v3=Math.sqrt(10),y3=Math.sqrt(2);S3=IT(Math.random)});function ix(n){return n>1?0:n<-1?_t:Math.acos(n)}function wi(n){return n>1?fn:n<-1?-fn:Math.asin(n)}function dn(){}function gu(n,e){n&&D0.hasOwnProperty(n.type)&&D0[n.type](n,e)}function th(n,e,t){var i=-1,r=n.length-t,a;for(e.lineStart();++i<r;)a=n[i],e.point(a[0],a[1],a[2]);e.lineEnd()}function N0(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)th(n[t],e,1);e.polygonEnd()}function qr(n,e){n&&L0.hasOwnProperty(n.type)?L0[n.type](n,e):gu(n,e)}function DT(){Hi.point=UT}function NT(){sx(rx,ax)}function UT(n,e){Hi.point=sx,rx=n,ax=e,n*=Jt,e*=Jt,nh=n,ih=mt(e=e/2+mu),rh=dt(e)}function sx(n,e){n*=Jt,e*=Jt,e=e/2+mu;var t=n-nh,i=t>=0?1:-1,r=i*t,a=mt(e),s=dt(e),o=rh*s,c=ih*a+o*mt(r),l=o*i*dt(r);xu.add(Xr(l,c)),nh=n,ih=a,rh=s}function _u(n){return[Xr(n[1],n[0]),wi(n[2])]}function Yr(n){var e=n[0],t=n[1],i=mt(t);return[i*mt(e),i*dt(e),dt(t)]}function uu(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function Ya(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function $d(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function fu(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function vu(n){var e=Ti(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}function ah(n,e){hr.push(Wi=[Bt=n,zt=n]),e<An&&(An=e),e>Bn&&(Bn=e)}function cx(n,e){var t=Yr([n*Jt,e*Jt]);if(Xa){var i=Ya(Xa,t),r=[i[1],-i[0],0],a=Ya(r,i);vu(a),a=_u(a);var s=n-Wr,o=s>0?1:-1,c=a[0]*qn*o,l,u=Tt(s)>180;u^(o*Wr<c&&c<o*n)?(l=a[1]*qn,l>Bn&&(Bn=l)):(c=(c+360)%360-180,u^(o*Wr<c&&c<o*n)?(l=-a[1]*qn,l<An&&(An=l)):(e<An&&(An=e),e>Bn&&(Bn=e))),u?n<Wr?Fn(Bt,n)>Fn(Bt,zt)&&(zt=n):Fn(n,zt)>Fn(Bt,zt)&&(Bt=n):zt>=Bt?(n<Bt&&(Bt=n),n>zt&&(zt=n)):n>Wr?Fn(Bt,n)>Fn(Bt,zt)&&(zt=n):Fn(n,zt)>Fn(Bt,zt)&&(Bt=n)}else hr.push(Wi=[Bt=n,zt=n]);e<An&&(An=e),e>Bn&&(Bn=e),Xa=t,Wr=n}function F0(){Vi.point=cx}function B0(){Wi[0]=Bt,Wi[1]=zt,Vi.point=ah,Xa=null}function ux(n,e){if(Xa){var t=n-Wr;_o.add(Tt(t)>180?t+(t>0?360:-360):t)}else ox=n,lx=e;Hi.point(n,e),cx(n,e)}function FT(){Hi.lineStart()}function BT(){ux(ox,lx),Hi.lineEnd(),Tt(_o)>bt&&(Bt=-(zt=180)),Wi[0]=Bt,Wi[1]=zt,Xa=null}function Fn(n,e){return(e-=n)<0?e+360:e}function kT(n,e){return n[0]-e[0]}function k0(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function fx(n){var e,t,i,r,a,s,o;if(Bn=zt=-(Bt=An=1/0),hr=[],qr(n,Vi),t=hr.length){for(hr.sort(kT),e=1,i=hr[0],a=[i];e<t;++e)r=hr[e],k0(i,r[0])||k0(i,r[1])?(Fn(i[0],r[1])>Fn(i[0],i[1])&&(i[1]=r[1]),Fn(r[0],i[1])>Fn(i[0],i[1])&&(i[0]=r[0])):a.push(i=r);for(s=-1/0,t=a.length-1,e=0,i=a[t];e<=t;i=r,++e)r=a[e],(o=Fn(i[1],r[0]))>s&&(s=o,Bt=r[0],zt=i[1])}return hr=Wi=null,Bt===1/0||An===1/0?[[NaN,NaN],[NaN,NaN]]:[[Bt,An],[zt,Bn]]}function sh(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function oh(n,e){return Tt(n)>_t&&(n-=Math.round(n/En)*En),[n,e]}function OT(n,e,t){return(n%=En)?e||t?sh(z0(n),V0(e,t)):z0(n):e||t?V0(e,t):oh}function O0(n){return function(e,t){return e+=n,Tt(e)>_t&&(e-=Math.round(e/En)*En),[e,t]}}function z0(n){var e=O0(n);return e.invert=O0(-n),e}function V0(n,e){var t=mt(n),i=dt(n),r=mt(e),a=dt(e);function s(o,c){var l=mt(c),u=mt(o)*l,d=dt(o)*l,f=dt(c),h=f*t+u*i;return[Xr(d*r-h*a,u*t-f*i),wi(h*r+d*a)]}return s.invert=function(o,c){var l=mt(c),u=mt(o)*l,d=dt(o)*l,f=dt(c),h=f*r-d*a;return[Xr(d*r+f*a,u*t+h*i),wi(h*t-u*i)]},s}function zT(n,e,t,i,r,a){if(t){var s=mt(e),o=dt(e),c=i*t;r==null?(r=e+i*En,a=e-c/2):(r=G0(s,r),a=G0(s,a),(i>0?r<a:r>a)&&(r+=i*En));for(var l,u=r;i>0?u>a:u<a;u-=c)l=_u([s,-o*mt(u),-o*dt(u)]),n.point(l[0],l[1])}}function G0(n,e){e=Yr(e),e[0]-=n,vu(e);var t=ix(-e[1]);return((-e[2]<0?-t:t)+En-bt)%En}function dx(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:dn,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function pu(n,e){return Tt(n[0]-e[0])<bt&&Tt(n[1]-e[1])<bt}function du(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function hx(n,e,t,i,r){var a=[],s=[],o,c;if(n.forEach(function(p){if(!((v=p.length-1)<=0)){var v,g=p[0],m=p[v],_;if(pu(g,m)){if(!g[2]&&!m[2]){for(r.lineStart(),o=0;o<v;++o)r.point((g=p[o])[0],g[1]);r.lineEnd();return}m[0]+=2*bt}a.push(_=new du(g,p,null,!0)),s.push(_.o=new du(g,null,_,!1)),a.push(_=new du(m,p,null,!1)),s.push(_.o=new du(m,null,_,!0))}}),!!a.length){for(s.sort(e),H0(a),H0(s),o=0,c=s.length;o<c;++o)s[o].e=t=!t;for(var l=a[0],u,d;;){for(var f=l,h=!0;f.v;)if((f=f.n)===l)return;u=f.z,r.lineStart();do{if(f.v=f.o.v=!0,f.e){if(h)for(o=0,c=u.length;o<c;++o)r.point((d=u[o])[0],d[1]);else i(f.x,f.n.x,1,r);f=f.n}else{if(h)for(u=f.p.z,o=u.length-1;o>=0;--o)r.point((d=u[o])[0],d[1]);else i(f.x,f.p.x,-1,r);f=f.p}f=f.o,u=f.z,h=!h}while(!f.v);r.lineEnd()}}}function H0(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function Kd(n){return Tt(n[0])<=_t?n[0]:LT(n[0])*((Tt(n[0])+_t)%En-_t)}function VT(n,e){var t=Kd(e),i=e[1],r=dt(i),a=[dt(t),-mt(t),0],s=0,o=0,c=new Tn;r===1?i=fn+bt:r===-1&&(i=-fn-bt);for(var l=0,u=n.length;l<u;++l)if(f=(d=n[l]).length)for(var d,f,h=d[f-1],p=Kd(h),v=h[1]/2+mu,g=dt(v),m=mt(v),_=0;_<f;++_,p=y,g=b,m=x,h=w){var w=d[_],y=Kd(w),C=w[1]/2+mu,b=dt(C),x=mt(C),M=y-p,D=M>=0?1:-1,I=D*M,N=I>_t,V=g*b;if(c.add(Xr(V*D*dt(I),m*x+V*mt(I))),s+=N?M+D*En:M,N^p>=t^y>=t){var A=Ya(Yr(h),Yr(w));vu(A);var P=Ya(a,A);vu(P);var E=(N^M>=0?-1:1)*wi(P[2]);(i>E||i===E&&(A[0]||A[1]))&&(o+=N^M>=0?1:-1)}}return(s<-bt||s<bt&&c<-Q0)^o&1}function px(n,e,t,i){return function(r){var a=e(r),s=dx(),o=e(s),c=!1,l,u,d,f={point:h,lineStart:v,lineEnd:g,polygonStart:function(){f.point=m,f.lineStart=_,f.lineEnd=w,u=[],l=[]},polygonEnd:function(){f.point=h,f.lineStart=v,f.lineEnd=g,u=jd(u);var y=VT(l,i);u.length?(c||(r.polygonStart(),c=!0),hx(u,HT,y,t,r)):y&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),u=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function h(y,C){n(y,C)&&r.point(y,C)}function p(y,C){a.point(y,C)}function v(){f.point=p,a.lineStart()}function g(){f.point=h,a.lineEnd()}function m(y,C){d.push([y,C]),o.point(y,C)}function _(){o.lineStart(),d=[]}function w(){m(d[0][0],d[0][1]),o.lineEnd();var y=o.clean(),C=s.result(),b,x=C.length,M,D,I;if(d.pop(),l.push(d),d=null,!!x){if(y&1){if(D=C[0],(M=D.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),b=0;b<M;++b)r.point((I=D[b])[0],I[1]);r.lineEnd()}return}x>1&&y&2&&C.push(C.pop().concat(C.shift())),u.push(C.filter(GT))}}return f}}function GT(n){return n.length>1}function HT(n,e){return((n=n.x)[0]<0?n[1]-fn-bt:fn-n[1])-((e=e.x)[0]<0?e[1]-fn-bt:fn-e[1])}function WT(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(a,s){var o=a>0?_t:-_t,c=Tt(a-e);Tt(c-_t)<bt?(n.point(e,t=(t+s)/2>0?fn:-fn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(a,t),r=0):i!==o&&c>=_t&&(Tt(e-i)<bt&&(e-=i*bt),Tt(a-o)<bt&&(a-=o*bt),t=qT(e,t,a,s),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=a,t=s),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function qT(n,e,t,i){var r,a,s=dt(n-t);return Tt(s)>bt?To((dt(e)*(a=mt(i))*dt(t)-dt(i)*(r=mt(e))*dt(n))/(r*a*s)):(e+i)/2}function XT(n,e,t,i){var r;if(n==null)r=t*fn,i.point(-_t,r),i.point(0,r),i.point(_t,r),i.point(_t,0),i.point(_t,-r),i.point(0,-r),i.point(-_t,-r),i.point(-_t,0),i.point(-_t,r);else if(Tt(n[0]-e[0])>bt){var a=n[0]<e[0]?_t:-_t;r=t*a/2,i.point(-a,r),i.point(0,r),i.point(a,r)}else i.point(e[0],e[1])}function YT(n){var e=mt(n),t=2*Jt,i=e>0,r=Tt(e)>bt;function a(u,d,f,h){zT(h,n,t,f,u,d)}function s(u,d){return mt(u)*mt(d)>e}function o(u){var d,f,h,p,v;return{lineStart:function(){p=h=!1,v=1},point:function(g,m){var _=[g,m],w,y=s(g,m),C=i?y?0:l(g,m):y?l(g+(g<0?_t:-_t),m):0;if(!d&&(p=h=y)&&u.lineStart(),y!==h&&(w=c(d,_),(!w||pu(d,w)||pu(_,w))&&(_[2]=1)),y!==h)v=0,y?(u.lineStart(),w=c(_,d),u.point(w[0],w[1])):(w=c(d,_),u.point(w[0],w[1],2),u.lineEnd()),d=w;else if(r&&d&&i^y){var b;!(C&f)&&(b=c(_,d,!0))&&(v=0,i?(u.lineStart(),u.point(b[0][0],b[0][1]),u.point(b[1][0],b[1][1]),u.lineEnd()):(u.point(b[1][0],b[1][1]),u.lineEnd(),u.lineStart(),u.point(b[0][0],b[0][1],3)))}y&&(!d||!pu(d,_))&&u.point(_[0],_[1]),d=_,h=y,f=C},lineEnd:function(){h&&u.lineEnd(),d=null},clean:function(){return v|(p&&h)<<1}}}function c(u,d,f){var h=Yr(u),p=Yr(d),v=[1,0,0],g=Ya(h,p),m=uu(g,g),_=g[0],w=m-_*_;if(!w)return!f&&u;var y=e*m/w,C=-e*_/w,b=Ya(v,g),x=fu(v,y),M=fu(g,C);$d(x,M);var D=b,I=uu(x,D),N=uu(D,D),V=I*I-N*(uu(x,x)-1);if(!(V<0)){var A=Ti(V),P=fu(D,(-I-A)/N);if($d(P,x),P=_u(P),!f)return P;var E=u[0],U=d[0],B=u[1],W=d[1],G;U<E&&(G=E,E=U,U=G);var Y=U-E,ne=Tt(Y-_t)<bt,oe=ne||Y<bt;if(!ne&&W<B&&(G=B,B=W,W=G),oe?ne?B+W>0^P[1]<(Tt(P[0]-E)<bt?B:W):B<=P[1]&&P[1]<=W:Y>_t^(E<=P[0]&&P[0]<=U)){var Le=fu(D,(-I+A)/N);return $d(Le,x),[P,_u(Le)]}}}function l(u,d){var f=i?n:_t-n,h=0;return u<-f?h|=1:u>f&&(h|=2),d<-f?h|=4:d>f&&(h|=8),h}return px(s,o,a,i?[0,-n]:[-_t,n-_t])}function ZT(n,e,t,i,r,a){var s=n[0],o=n[1],c=e[0],l=e[1],u=0,d=1,f=c-s,h=l-o,p;if(p=t-s,!(!f&&p>0)){if(p/=f,f<0){if(p<u)return;p<d&&(d=p)}else if(f>0){if(p>d)return;p>u&&(u=p)}if(p=r-s,!(!f&&p<0)){if(p/=f,f<0){if(p>d)return;p>u&&(u=p)}else if(f>0){if(p<u)return;p<d&&(d=p)}if(p=i-o,!(!h&&p>0)){if(p/=h,h<0){if(p<u)return;p<d&&(d=p)}else if(h>0){if(p>d)return;p>u&&(u=p)}if(p=a-o,!(!h&&p<0)){if(p/=h,h<0){if(p>d)return;p>u&&(u=p)}else if(h>0){if(p<u)return;p<d&&(d=p)}return u>0&&(n[0]=s+u*f,n[1]=o+u*h),d<1&&(e[0]=s+d*f,e[1]=o+d*h),!0}}}}}function JT(n,e,t,i){function r(l,u){return n<=l&&l<=t&&e<=u&&u<=i}function a(l,u,d,f){var h=0,p=0;if(l==null||(h=s(l,d))!==(p=s(u,d))||c(l,u)<0^d>0)do f.point(h===0||h===3?n:t,h>1?i:e);while((h=(h+d+4)%4)!==p);else f.point(u[0],u[1])}function s(l,u){return Tt(l[0]-n)<bt?u>0?0:3:Tt(l[0]-t)<bt?u>0?2:1:Tt(l[1]-e)<bt?u>0?1:0:u>0?3:2}function o(l,u){return c(l.x,u.x)}function c(l,u){var d=s(l,1),f=s(u,1);return d!==f?d-f:d===0?u[1]-l[1]:d===1?l[0]-u[0]:d===2?l[1]-u[1]:u[0]-l[0]}return function(l){var u=l,d=dx(),f,h,p,v,g,m,_,w,y,C,b,x={point:M,lineStart:V,lineEnd:A,polygonStart:I,polygonEnd:N};function M(E,U){r(E,U)&&u.point(E,U)}function D(){for(var E=0,U=0,B=h.length;U<B;++U)for(var W=h[U],G=1,Y=W.length,ne=W[0],oe,Le,$=ne[0],me=ne[1];G<Y;++G)oe=$,Le=me,ne=W[G],$=ne[0],me=ne[1],Le<=i?me>i&&($-oe)*(i-Le)>(me-Le)*(n-oe)&&++E:me<=i&&($-oe)*(i-Le)<(me-Le)*(n-oe)&&--E;return E}function I(){u=d,f=[],h=[],b=!0}function N(){var E=D(),U=b&&E,B=(f=jd(f)).length;(U||B)&&(l.polygonStart(),U&&(l.lineStart(),a(null,null,1,l),l.lineEnd()),B&&hx(f,o,E,a,l),l.polygonEnd()),u=l,f=h=p=null}function V(){x.point=P,h&&h.push(p=[]),C=!0,y=!1,_=w=NaN}function A(){f&&(P(v,g),m&&y&&d.rejoin(),f.push(d.result())),x.point=M,y&&u.lineEnd()}function P(E,U){var B=r(E,U);if(h&&p.push([E,U]),C)v=E,g=U,m=B,C=!1,B&&(u.lineStart(),u.point(E,U));else if(B&&y)u.point(E,U);else{var W=[_=Math.max(hu,Math.min(ho,_)),w=Math.max(hu,Math.min(ho,w))],G=[E=Math.max(hu,Math.min(ho,E)),U=Math.max(hu,Math.min(ho,U))];ZT(W,G,n,e,t,i)?(y||(u.lineStart(),u.point(W[0],W[1])),u.point(G[0],G[1]),B||u.lineEnd(),b=!1):B&&(u.lineStart(),u.point(E,U),b=!1)}_=E,w=U,y=B}return x}}function jT(){Gi.point=$T}function $T(n,e){Gi.point=xx,mx=uh=n,gx=fh=e}function xx(n,e){ch.add(fh*n-uh*e),uh=n,fh=e}function KT(){xx(mx,gx)}function QT(n,e){n<Za&&(Za=n),n>bo&&(bo=n),e<yu&&(yu=e),e>Su&&(Su=e)}function Zr(n,e){dh+=n,hh+=e,++po}function q0(){Xn.point=eA}function eA(n,e){Xn.point=tA,Zr(Mi=n,bi=e)}function tA(n,e){var t=n-Mi,i=e-bi,r=Ti(t*t+i*i);bu+=r*(Mi+n)/2,wu+=r*(bi+e)/2,qa+=r,Zr(Mi=n,bi=e)}function X0(){Xn.point=Zr}function nA(){Xn.point=rA}function iA(){yx(_x,vx)}function rA(n,e){Xn.point=yx,Zr(_x=Mi=n,vx=bi=e)}function yx(n,e){var t=n-Mi,i=e-bi,r=Ti(t*t+i*i);bu+=r*(Mi+n)/2,wu+=r*(bi+e)/2,qa+=r,r=bi*n-Mi*e,ph+=r*(Mi+n),mh+=r*(bi+e),mo+=r*3,Zr(Mi=n,bi=e)}function Sx(n){this._context=n}function aA(n,e){wo.point=wx,Mx=go=n,bx=xo=e}function wx(n,e){go-=n,xo-=e,gh.add(Ti(go*go+xo*xo)),go=n,xo=e}function Tx(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function sA(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return Tx;if(e!==Y0){let t=10**e;Y0=e,Tu=function(r){let a=1;this._+=r[0];for(let s=r.length;a<s;++a)this._+=Math.round(arguments[a]*t)/t+r[a]}}return Tu}function vh(n,e){let t=3,i=4.5,r,a;function s(o){return o&&(typeof i=="function"&&a.pointRadius(+i.apply(this,arguments)),qr(o,r(a))),a.result()}return s.area=function(o){return qr(o,r(Gi)),Gi.result()},s.measure=function(o){return qr(o,r(wo)),wo.result()},s.bounds=function(o){return qr(o,r(Mu)),Mu.result()},s.centroid=function(o){return qr(o,r(Xn)),Xn.result()},s.projection=function(o){return arguments.length?(r=o==null?(n=null,lh):(n=o).stream,s):n},s.context=function(o){return arguments.length?(a=o==null?(e=null,new Au(t)):new Sx(e=o),typeof i!="function"&&a.pointRadius(i),s):e},s.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(a.pointRadius(+o),+o),s):i},s.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let c=Math.floor(o);if(!(c>=0))throw new RangeError(`invalid digits: ${o}`);t=c}return e===null&&(a=new Au(t)),s},s.projection(n).digits(t).context(e)}function yh(n){return function(e){var t=new xh;for(var i in n)t[i]=n[i];return t.stream=e,t}}function xh(){}function Sh(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),qr(t,n.stream(Mu)),e(Mu.result()),i!=null&&n.clipExtent(i),n}function Ax(n,e,t){return Sh(n,function(i){var r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=Math.min(r/(i[1][0]-i[0][0]),a/(i[1][1]-i[0][1])),o=+e[0][0]+(r-s*(i[1][0]+i[0][0]))/2,c=+e[0][1]+(a-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([o,c])},t)}function oA(n,e,t){return Ax(n,[[0,0],e],t)}function lA(n,e,t){return Sh(n,function(i){var r=+e,a=r/(i[1][0]-i[0][0]),s=(r-a*(i[1][0]+i[0][0]))/2,o=-a*i[0][1];n.scale(150*a).translate([s,o])},t)}function cA(n,e,t){return Sh(n,function(i){var r=+e,a=r/(i[1][1]-i[0][1]),s=-a*i[0][0],o=(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([s,o])},t)}function $0(n,e){return+e?dA(n,e):fA(n)}function fA(n){return yh({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function dA(n,e){function t(i,r,a,s,o,c,l,u,d,f,h,p,v,g){var m=l-i,_=u-r,w=m*m+_*_;if(w>4*e&&v--){var y=s+f,C=o+h,b=c+p,x=Ti(y*y+C*C+b*b),M=wi(b/=x),D=Tt(Tt(b)-1)<bt||Tt(a-d)<bt?(a+d)/2:Xr(C,y),I=n(D,M),N=I[0],V=I[1],A=N-i,P=V-r,E=_*A-m*P;(E*E/w>e||Tt((m*A+_*P)/w-.5)>.3||s*f+o*h+c*p<uA)&&(t(i,r,a,s,o,c,N,V,D,y/=x,C/=x,b,v,g),g.point(N,V),t(N,V,D,y,C,b,l,u,d,f,h,p,v,g))}}return function(i){var r,a,s,o,c,l,u,d,f,h,p,v,g={point:m,lineStart:_,lineEnd:y,polygonStart:function(){i.polygonStart(),g.lineStart=C},polygonEnd:function(){i.polygonEnd(),g.lineStart=_}};function m(M,D){M=n(M,D),i.point(M[0],M[1])}function _(){d=NaN,g.point=w,i.lineStart()}function w(M,D){var I=Yr([M,D]),N=n(M,D);t(d,f,u,h,p,v,d=N[0],f=N[1],u=M,h=I[0],p=I[1],v=I[2],j0,i),i.point(d,f)}function y(){g.point=m,i.lineEnd()}function C(){_(),g.point=b,g.lineEnd=x}function b(M,D){w(r=M,D),a=d,s=f,o=h,c=p,l=v,g.point=w}function x(){t(d,f,u,h,p,v,a,s,r,o,c,l,j0,i),g.lineEnd=y,y()}return g}}function pA(n){return yh({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function mA(n,e,t,i,r){function a(s,o){return s*=i,o*=r,[e+n*s,t-n*o]}return a.invert=function(s,o){return[(s-e)/n*i,(t-o)/n*r]},a}function K0(n,e,t,i,r,a){if(!a)return mA(n,e,t,i,r);var s=mt(a),o=dt(a),c=s*n,l=o*n,u=s/n,d=o/n,f=(o*t-s*e)/n,h=(o*e+s*t)/n;function p(v,g){return v*=i,g*=r,[c*v-l*g+e,t-l*v-c*g]}return p.invert=function(v,g){return[i*(u*v-d*g+f),r*(h-d*v-u*g)]},p}function gA(n){return xA(function(){return n})()}function xA(n){var e,t=150,i=480,r=250,a=0,s=0,o=0,c=0,l=0,u,d=0,f=1,h=1,p=null,v=W0,g=null,m,_,w,y=lh,C=.5,b,x,M,D,I;function N(E){return M(E[0]*Jt,E[1]*Jt)}function V(E){return E=M.invert(E[0],E[1]),E&&[E[0]*qn,E[1]*qn]}N.stream=function(E){return D&&I===E?D:D=hA(pA(u)(v(b(y(I=E)))))},N.preclip=function(E){return arguments.length?(v=E,p=void 0,P()):v},N.postclip=function(E){return arguments.length?(y=E,g=m=_=w=null,P()):y},N.clipAngle=function(E){return arguments.length?(v=+E?YT(p=E*Jt):(p=null,W0),P()):p*qn},N.clipExtent=function(E){return arguments.length?(y=E==null?(g=m=_=w=null,lh):JT(g=+E[0][0],m=+E[0][1],_=+E[1][0],w=+E[1][1]),P()):g==null?null:[[g,m],[_,w]]},N.scale=function(E){return arguments.length?(t=+E,A()):t},N.translate=function(E){return arguments.length?(i=+E[0],r=+E[1],A()):[i,r]},N.center=function(E){return arguments.length?(a=E[0]%360*Jt,s=E[1]%360*Jt,A()):[a*qn,s*qn]},N.rotate=function(E){return arguments.length?(o=E[0]%360*Jt,c=E[1]%360*Jt,l=E.length>2?E[2]%360*Jt:0,A()):[o*qn,c*qn,l*qn]},N.angle=function(E){return arguments.length?(d=E%360*Jt,A()):d*qn},N.reflectX=function(E){return arguments.length?(f=E?-1:1,A()):f<0},N.reflectY=function(E){return arguments.length?(h=E?-1:1,A()):h<0},N.precision=function(E){return arguments.length?(b=$0(x,C=E*E),P()):Ti(C)},N.fitExtent=function(E,U){return Ax(N,E,U)},N.fitSize=function(E,U){return oA(N,E,U)},N.fitWidth=function(E,U){return lA(N,E,U)},N.fitHeight=function(E,U){return cA(N,E,U)};function A(){var E=K0(t,0,0,f,h,d).apply(null,e(a,s)),U=K0(t,i-E[0],r-E[1],f,h,d);return u=OT(o,c,l),x=sh(e,U),M=sh(u,x),b=$0(x,C),P()}function P(){return D=I=null,N}return function(){return e=n.apply(this,arguments),N.invert=e.invert&&V,A()}}function Ex(n){return function(e,t){var i=mt(e),r=mt(t),a=n(i*r);return a===1/0?[2,0]:[a*r*dt(e),a*dt(t)]}}function Ao(n){return function(e,t){var i=Ti(e*e+t*t),r=n(i),a=dt(r),s=mt(r);return[Xr(e*a,i*s),wi(i&&t*a/i)]}}function yA(n,e){return[n,tx(nx((fn+e)/2))]}function _h(n,e){return[n,e]}function Cx(){return gA(_h).scale(152.63)}function MA(n,e){var t=wi(Eu*dt(e)),i=t*t,r=i*i*i;return[n*mt(t)/(Eu*(vo+3*yo*i+r*(7*So+9*Mo*i))),t*(vo+yo*i+r*(So+Mo*i))]}function bA(n,e){var t=mt(e),i=mt(n)*t;return[t*dt(n)/i,dt(e)/i]}function wA(n,e){var t=e*e,i=t*t;return[n*(.8707-.131979*t+i*(-.013791+i*(.003971*t-.001529*i))),e*(1.007226+t*(.015085+i*(-.044475+.028874*t-.005916*i)))]}function TA(n,e){return[mt(e)*dt(n),dt(e)]}function AA(n,e){var t=mt(e),i=1+mt(n)*t;return[t*dt(n)/i,dt(e)/i]}function EA(n,e){return[tx(nx((fn+e)/2)),-n]}var bt,Q0,_t,fn,mu,En,qn,Jt,Tt,To,Xr,mt,ex,tx,dt,LT,Ti,nx,L0,D0,xu,U0,rx,ax,nh,ih,rh,Hi,Bt,An,zt,Bn,Wr,ox,lx,Xa,_o,hr,Wi,Vi,W0,ho,hu,lh,Qd,ch,mx,gx,uh,fh,Gi,Za,yu,bo,Su,Mu,dh,hh,po,bu,wu,qa,ph,mh,mo,_x,vx,Mi,bi,Xn,gh,eh,Mx,bx,go,xo,wo,Y0,Tu,Z0,J0,Au,j0,uA,hA,_A,vA,vo,yo,So,Mo,Eu,SA,Rx=he(()=>{I0();bt=1e-6,Q0=1e-12,_t=Math.PI,fn=_t/2,mu=_t/4,En=_t*2,qn=180/_t,Jt=_t/180,Tt=Math.abs,To=Math.atan,Xr=Math.atan2,mt=Math.cos,ex=Math.exp,tx=Math.log,dt=Math.sin,LT=Math.sign||function(n){return n>0?1:n<0?-1:0},Ti=Math.sqrt,nx=Math.tan;L0={Feature:function(n,e){gu(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)gu(t[i].geometry,e)}},D0={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){th(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)th(t[i],e,0)},Polygon:function(n,e){N0(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)N0(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)gu(t[i],e)}};xu=new Tn,U0=new Tn,Hi={point:dn,lineStart:dn,lineEnd:dn,polygonStart:function(){xu=new Tn,Hi.lineStart=DT,Hi.lineEnd=NT},polygonEnd:function(){var n=+xu;U0.add(n<0?En+n:n),this.lineStart=this.lineEnd=this.point=dn},sphere:function(){U0.add(En)}};Vi={point:ah,lineStart:F0,lineEnd:B0,polygonStart:function(){Vi.point=ux,Vi.lineStart=FT,Vi.lineEnd=BT,_o=new Tn,Hi.polygonStart()},polygonEnd:function(){Hi.polygonEnd(),Vi.point=ah,Vi.lineStart=F0,Vi.lineEnd=B0,xu<0?(Bt=-(zt=180),An=-(Bn=90)):_o>bt?Bn=90:_o<-bt&&(An=-90),Wi[0]=Bt,Wi[1]=zt},sphere:function(){Bt=-(zt=180),An=-(Bn=90)}};oh.invert=oh;W0=px(function(){return!0},WT,XT,[-_t,-fn]);ho=1e9,hu=-ho;lh=n=>n,Qd=new Tn,ch=new Tn,Gi={point:dn,lineStart:dn,lineEnd:dn,polygonStart:function(){Gi.lineStart=jT,Gi.lineEnd=KT},polygonEnd:function(){Gi.lineStart=Gi.lineEnd=Gi.point=dn,Qd.add(Tt(ch)),ch=new Tn},result:function(){var n=Qd/2;return Qd=new Tn,n}};Za=1/0,yu=Za,bo=-Za,Su=bo,Mu={point:QT,lineStart:dn,lineEnd:dn,polygonStart:dn,polygonEnd:dn,result:function(){var n=[[Za,yu],[bo,Su]];return bo=Su=-(yu=Za=1/0),n}};dh=0,hh=0,po=0,bu=0,wu=0,qa=0,ph=0,mh=0,mo=0,Xn={point:Zr,lineStart:q0,lineEnd:X0,polygonStart:function(){Xn.lineStart=nA,Xn.lineEnd=iA},polygonEnd:function(){Xn.point=Zr,Xn.lineStart=q0,Xn.lineEnd=X0},result:function(){var n=mo?[ph/mo,mh/mo]:qa?[bu/qa,wu/qa]:po?[dh/po,hh/po]:[NaN,NaN];return dh=hh=po=bu=wu=qa=ph=mh=mo=0,n}};Sx.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,En);break}}},result:dn};gh=new Tn,wo={point:dn,lineStart:function(){wo.point=aA},lineEnd:function(){eh&&wx(Mx,bx),wo.point=dn},polygonStart:function(){eh=!0},polygonEnd:function(){eh=null},result:function(){var n=+gh;return gh=new Tn,n}};Au=class{constructor(e){this._append=e==null?Tx:sA(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==Z0||this._append!==Tu){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,Z0=i,Tu=this._append,J0=this._,this._=r}this._+=J0;break}}}result(){let e=this._;return this._="",e.length?e:null}};xh.prototype={constructor:xh,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};j0=16,uA=mt(30*Jt);hA=yh({point:function(n,e){this.stream.point(n*Jt,e*Jt)}});_A=Ex(function(n){return Ti(2/(1+n))});_A.invert=Ao(function(n){return 2*wi(n/2)});vA=Ex(function(n){return(n=ix(n))&&n/dt(n)});vA.invert=Ao(function(n){return n});yA.invert=function(n,e){return[n,2*To(ex(e))-fn]};_h.invert=_h;vo=1.340264,yo=-.081106,So=893e-6,Mo=.003796,Eu=Ti(3)/2,SA=12;MA.invert=function(n,e){for(var t=e,i=t*t,r=i*i*i,a=0,s,o,c;a<SA&&(o=t*(vo+yo*i+r*(So+Mo*i))-e,c=vo+3*yo*i+r*(7*So+9*Mo*i),t-=s=o/c,i=t*t,r=i*i*i,!(Tt(s)<Q0));++a);return[Eu*n*(vo+3*yo*i+r*(7*So+9*Mo*i))/mt(t),wi(dt(t)/Eu)]};bA.invert=Ao(To);wA.invert=function(n,e){var t=e,i=25,r;do{var a=t*t,s=a*a;t-=r=(t*(1.007226+a*(.015085+s*(-.044475+.028874*a-.005916*s)))-e)/(1.007226+a*(.015085*3+s*(-.044475*7+.028874*9*a-.005916*11*s)))}while(Tt(r)>bt&&--i>0);return[n/(.8707+(a=t*t)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),t]};TA.invert=Ao(wi);AA.invert=Ao(function(n){return 2*To(n)});EA.invert=function(n,e){return[-e,2*To(ex(n))-fn]}});async function Px(n,e,t,i){let r=await fetch("/world.json").then(L=>L.json()),a=Xd(r,r.objects.countries).features,s=matchMedia("(prefers-reduced-motion: reduce)").matches,o=innerWidth<650?2048:4096,c=document.createElement("canvas");c.width=o,c.height=o/2;let l=c.getContext("2d",{willReadFrequently:!0}),u=vh(Cx().scale(o/(2*Math.PI)).translate([o/2,o/4]),l),d=Object.keys(e),f=Object.fromEntries(d.map(L=>[e[L][2],L])),h={};a.forEach(L=>{let Se=f[L.id]||{Kosovo:"XK",France:"FR",Norway:"NO"}[L.properties.name];Se&&(h[Se]=L,l.fillStyle="rgb("+(d.indexOf(Se)+1)+",0,0)",l.beginPath(),u(L),l.fill())});let p=c.cloneNode(),v=p.getContext("2d"),g=vh(u.projection(),v),m=new Nr(p);function _(L){v.fillStyle="#000",v.fillRect(0,0,o,o/2);for(let[Se,we]of Object.entries(h))v.beginPath(),g(we),v.fillStyle=Se===L?"#ff0080":"#ff0000",v.fill(),v.strokeStyle="#ff9900",v.lineWidth=o/5700,v.stroke();h[L]&&(v.beginPath(),g(h[L]),v.lineWidth=3,v.strokeStyle="#ffffff",v.stroke()),m.needsUpdate=!0}_("");let w;try{w=new za({alpha:!0,antialias:!0})}catch{return n.innerHTML='<button id="fallback">Browse countries \xB7 3D unavailable</button>',n.firstChild.onclick=()=>t("list"),()=>{}}let y=new Ir,C=new Fr(-1,1,1,-1,.01,30);C.position.z=10;let b=new qs,x=0,M=[],D="",I=!1,N={sunDir:{value:new k(1,0,0)},night:{value:b.load("/night.jpg",()=>Le=!0)},land:{value:m},heightMap:{value:b.load("/height.jpg",()=>Le=!0)},photo:{value:b.load("/earth.jpg",()=>Le=!0)},mode:{value:0}},V=new Wn({uniforms:N,vertexShader:`
 varying vec2 v;varying vec3 n;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;varying vec3 n;
 uniform sampler2D land,heightMap,photo,night;uniform vec3 sunDir;uniform float mode;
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
 gl_FragColor=vec4(col,1.);
 }`}),A=new cn(new Gs(1,192,128).rotateY(-Math.PI/2),V);y.add(A);let P=document.createElement("canvas"),E=P.getContext("2d");n.append(w.domElement,P);let U,B,W,G=23,Y=24,ne=s?1:.82,oe=[23,24,1],Le=!0,$={},me=new Set,Re=!1,Ue="",ye=!1,ze=[],wt=0,Ve=new Map;function Ke({only:L,pins:Se}){Re=L;for(let[we,Xe]of Ve)Se.has(we)||(Xe.remove(),Ve.delete(we));for(let[we,Xe]of Se){let te=Ve.get(we);if(!te){te=document.createElement("button"),te.className="bankPin",te.dataset.country=we,te.hidden=!0,te.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>',te.onclick=xe=>{xe.stopPropagation(),i(),t(we,!0)};for(let xe of["pointerdown","pointermove","pointerup","keydown"])te.addEventListener(xe,Ne=>{Ne.stopPropagation(),i()});n.append(te),Ve.set(we,te)}let pt=Xe.split(" \xB7 ")[0].split(/ +/).filter(xe=>/^[A-Z]/.test(xe)).slice(0,2).map(xe=>xe[0]).join("");te.dataset.monogram=pt||we,te.classList.toggle("fresh",me.has(we)),te.setAttribute("aria-label",Xe),te.dataset.hint=Xe}}function ct(){let L=[],Se=new Set,we=U<450?12:14;for(let[Xe,te,pt]of ze.filter(xe=>Ve.has(xe[2])).reverse()){if(Xe<0||Xe>U||te<0||te>B)continue;let xe=Ve.get(pt),Ne=1/0,R,S;for(let z of Re?[0,29,45,61]:[24,34,45,58,74]){for(let Q=0;Q<(z?16:1);Q++){let j=(Q-4)*Math.PI/8,ie=Xe+z*Math.cos(j),se=te+z*Math.sin(j);if(ie<we+2||ie>U-we-2||se<B*.04+we||se>B*.96-we||se<64&&Math.abs(ie-U/2)<Math.min(195,U*.38)&&U>460||ie>U*.96-52&&se>B*.89-235&&se<B*.89+20||D&&ne>2&&Math.abs(ie-U/2)<90&&Math.abs(se-B/2+46)<18||L.some(([Z,ce])=>(Z-ie)**2+(ce-se)**2<(we*2+3)**2))continue;let J=z+Q*.05;if(!Re)for(let[Z,ce]of ze){let Ie=(ie-Z)**2+(se-ce)**2;Ie<(we+6)**2?J+=60:Ie<(we+9)**2&&(J+=8)}J<Ne&&(Ne=J,R=ie,S=se)}if(Ne<z+6)break}R!==void 0&&(L.push([R,S]),Se.add(pt),xe.hidden=!1,xe.style.transform="translate3d("+Math.round(R)+"px,"+Math.round(S)+"px,0) translate(-50%,-50%)",Math.hypot(R-Xe,S-te)>we&&(E.beginPath(),E.moveTo(Xe,te),E.lineTo(R,S),E.strokeStyle="#87ffb4b5",E.stroke()))}for(let[Xe,te]of Ve)Se.has(Xe)||(te.hidden=!0)}let ee=Math.min(devicePixelRatio,2);new ResizeObserver(()=>{U=n.clientWidth,B=n.clientHeight,W=Math.min(U*.463,B*.46),w.setPixelRatio(ee),w.setSize(U,B),P.width=U*ee,P.height=B*ee,E.setTransform(ee,0,0,ee,0,0),Le=!0}).observe(n);let de=Math.PI/180,fe=(L,Se,we)=>Math.min(we,Math.max(Se,L)),Pe=L=>new k().setFromSphericalCoords(1,(90-e[L][3])*de,e[L][4]*de);function ge(L){if(requestAnimationFrame(ge),!U||document.hidden||((L-x>3e4||!x)&&(x=L,Le=!0),ye&&!He.size&&(oe[1]+=Math.min(60,L-wt)*.002,Le=!0),wt=L,!Le))return;let Se=s?1:.097,we=((oe[1]-Y)%360+540)%360-180;G+=(oe[0]-G)*Se,Y+=we*Se,ne+=(oe[2]-ne)*Se,Le=Math.abs(oe[0]-G)+Math.abs(we)+Math.abs(oe[2]-ne)>.001,A.rotation.set(G*de,-Y*de,0,"XYZ");let Xe=Date.now(),te=Xe/864e5,pt=23.44*Math.sin((Xe-Date.UTC(new Date(Xe).getUTCFullYear(),2,20))/864e5/365.2422*2*Math.PI);N.sunDir.value.setFromSphericalCoords(1,(90-pt)*de,(.5-te%1)*Math.PI*2).applyQuaternion(A.quaternion),n.previousElementSibling.style.width=n.previousElementSibling.style.height=2*W+"px",n.previousElementSibling.style.opacity=Math.max(0,1-Math.abs(ne-1)*12);let xe=W*ne;Object.assign(C,{left:-U/(2*xe),right:U/(2*xe),top:B/(2*xe),bottom:-B/(2*xe)}),C.updateProjectionMatrix(),w.render(y,C),E.clearRect(0,0,U,B),ze=[],E.save();for(let[Ne,R]of M){let S=Pe(Ne),z=Pe(R);E.beginPath();let Q=!1;for(let j=0;j<=48;j++){let ie=j/48,se=S.clone().lerp(z,ie).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*ie)).applyQuaternion(A.quaternion);if(se.z<0){Q=!1;continue}E[Q?"lineTo":"moveTo"](U/2+se.x*xe,B/2-se.y*xe),Q=!0}E.setLineDash([4,4]),E.strokeStyle="#ffcf81",E.lineWidth=1.6,E.stroke()}if(E.restore(),D&&zn[D]){let[Ne,R,S]=zn[D],z=new k().setFromSphericalCoords(1,(90-R)*de,S*de).applyQuaternion(A.quaternion),Q=U/2+z.x*xe,j=B/2-z.y*xe;z.z>0&&ne>2&&(E.save(),E.fillStyle="#ceffdc",E.fillRect(Q-3,j-3,6,6),E.font="bold 12px monospace",E.textAlign="center",E.shadowColor="#000",E.shadowBlur=4,E.fillText(Ne+" \xB7 capital",Q,j-42),E.restore())}for(let[Ne,R]of Object.entries($).sort((S,z)=>S[1]-z[1])){let se=function(Z,ce,Ie){E.beginPath(),E.arc(z,Q,Z,0,Math.PI*2),Ie?(E.strokeStyle=ce,E.stroke()):(E.fillStyle=ce,E.fill())};if(!e[Ne])continue;let S=Pe(Ne).applyQuaternion(A.quaternion);if(S.z<.04)continue;let z=U/2+S.x*xe,Q=B/2-S.y*xe;if(z<-30||z>U+30||Q<-30||Q>B+30)continue;ze.push([z,Q,Ne]);let j=(R>=25?5:R>=10?3.7:R>=4?2.7:1.8)*(U<450?.8:1);if(I){let Z=Math.min(110,23+Math.sqrt(R)*13),ce=E.createRadialGradient(z,Q,0,z,Q,Z);ce.addColorStop(0,R>3?"#ff512acc":"#ffd968bd"),ce.addColorStop(.36,R>3?"#ff88288c":"#98fe6261"),ce.addColorStop(1,"#2ced7900"),E.fillStyle=ce,E.fillRect(z-Z,Q-Z,Z*2,Z*2)}let ie=R>=25?"#ff7543":R>=10?"#ffdc63":R>=4?"#adff70":"#5de5b4",J=E.createRadialGradient(z,Q,0,z,Q,j*5);J.addColorStop(0,ie+"ec"),J.addColorStop(.25,ie+"80"),J.addColorStop(1,ie+"00"),se(j*5,J),(R>=10||Ue===Ne)&&se(j*2.6,Ue===Ne?"white":ie+"d0",!0),me.has(Ne)&&se(Math.max(10,j*3.5),"#a7ffcf",!0),se(j,ie),se(j*.51,"#fff6db")}ct()}let He=new Map;requestAnimationFrame(ge);function ke(L){let Se=n.getBoundingClientRect(),we=L.clientX-Se.left,Xe=L.clientY-Se.top,te=ze.map(([S,z,Q])=>[Math.hypot(S-we,z-Xe),Q]).sort((S,z)=>S[0]-z[0])[0];if(te?.[0]<(Re?12:7))return te[1];let pt=(we-U/2)/(W*ne),xe=(B/2-Xe)/(W*ne),Ne=1-pt*pt-xe*xe;if(Ne<0)return;let R=new k(pt,xe,Math.sqrt(Ne)).applyQuaternion(A.quaternion.clone().invert());return d[l.getImageData(o*(.5+Math.atan2(R.x,R.z)/(2*Math.PI)),o*(.25-Math.asin(R.y)/(2*Math.PI)),1,1).data[0]-1]}let $e=!1,rt=0,ht=()=>{let[L,Se]=[...He.values()];return Math.hypot(L.clientX-Se.clientX,L.clientY-Se.clientY)};return n.onpointerdown=L=>{n.setPointerCapture(L.pointerId),He.set(L.pointerId,L),$e=He.size>1,$e&&(rt=ht()),i()},n.onpointermove=L=>{let Se=He.get(L.pointerId);if(!Se){i(ke(L),L);return}if(He.set(L.pointerId,L),He.size===2){let we=ht();oe[2]=fe(oe[2]*we/(rt||1),.7,20),rt=we}else{let we=65/(W*ne);oe[1]-=(L.clientX-Se.clientX)*we,oe[0]=fe(oe[0]+(L.clientY-Se.clientY)*we,-89,89),Math.hypot(L.clientX-Se.clientX,L.clientY-Se.clientY)>1&&($e=!0)}Le=!0},n.onpointerup=L=>{He.delete(L.pointerId),!$e&&ke(L)&&t(ke(L))},n.onpointercancel=L=>He.delete(L.pointerId),n.onpointerleave=()=>i(),n.addEventListener("wheel",L=>{(L.ctrlKey||L.shiftKey||document.fullscreenElement)&&(L.preventDefault(),oe[2]=fe(oe[2]*Math.exp(-L.deltaY*.003),.7,20),Le=!0)},{passive:!1}),n.onkeydown=L=>{let Se=L.key;if(Se==="Enter")return L.preventDefault(),t("list");Se.startsWith("Arrow")&&(L.preventDefault(),oe[1]+=Se==="ArrowRight"?10:Se==="ArrowLeft"?-10:0,oe[0]=fe(oe[0]+(Se==="ArrowUp"?10:Se==="ArrowDown"?-10:0),-89,89),Le=!0)},(L,Se)=>{if(L==="links"&&(M=Se),L==="fly"&&e[Se]&&(D=zn[Se]?Se:"",oe=D?[zn[Se][1],zn[Se][2],4.25]:[e[Se][3],e[Se][4],2.15]),L==="capital"&&zn[Se]&&(D=Se,oe=[zn[Se][1],zn[Se][2],13]),(L==="focus"||L==="spin"&&Se)&&(D=""),L==="mode"&&(I=Se===4),L==="data"&&($=Se),L==="recent"&&(me=Se),L==="banks"&&Ke(Se),L==="mode"&&(N.mode.value=Se),L==="zoom"&&(oe[2]=fe(oe[2]*Se,.7,20)),L==="spin"&&(ye=Se),L==="focus"&&(Ue=Se,_(Ue),oe=[23,24,1],e[Ue])){let we=3;if(h[Ue]){let[[Xe,te],[pt,xe]]=fx(h[Ue]);we=Math.max(xe-te,(pt-Xe+360)%360*Math.cos(e[Ue][3]*de))}oe=[e[Ue][3],e[Ue][4],fe(58/we,1.25,17)]}Le=!0}}var Ix=he(()=>{lf();fo();A0();Rx()});var Dx,Lx=he(()=>{Dx=[{id:"B_wa",org:"Western Alliance Bank",c:["US"],cat:"Data breach",impact:"The bank disclosed exposure of customer information through a file transfer tool.",confidence:"Reported",aliases:[],records:"Nearly 22,000 customers",loss:"",articles:[{title:"Western Alliance Bank \xB7 Data breach",source:"The Record",date:"2025-03-18T18:00:03.000Z",link:"https://therecord.media/western-alliance-bank-data-breach"},{title:"Western Alliance Bank Discloses Data Breach Linked to Cleo Hack",source:"SecurityWeek",date:"2025-03-18T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdVIyblBtX0ZIWDU1SEtucFk3ZWhoMXA4SnZfaGZndWN4Qm1ZU3I4QTlZdWFiNkNFMkhZanF6akVTU1VGQlVlVnRuSFBqUDB6a09weHZfWEVzU0ZPQ1hFM0JWV3BFcGZHT3k4clIwRmZFWXIzTEhkenNYSDA4M29SaTIzUmVYaFY1UElGMnhhSkJkNE5mcFRiQw"},{title:"Western Alliance Bank Discloses Data Breach Impacting Nearly 22,000 Customers",source:"Bitdefender",date:"2025-03-19T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPZVhWSG1vMWZFU2FYclZIUnBTTmlSMlFheS1TT3h6V1hEaXl3eUhNSmFMb085cUgzdDJYNHdHVGlYTlhYa1UyYWVGQXVlQnRlT2o3UEdKdkNnZXY4OUp6ZUEzeUZhR0FlS0VpeHNjY1JHczZvelZPMTY5SDZ1emRURWdwYU9lUHZGNXVIdm5sSEhpaE8zdGF5Q3V6NXJIMTJxVnFhQl9GNTE2VS0zb3VqUHVCOWswVkxDYldtVXpJMG9tc2J3UUhfdWU3VQ"}]},{id:"B_sepah",org:"Bank Sepah",c:["IR"],cat:"Disruption",impact:"Card payments and withdrawals were disrupted. Predatory Sparrow claimed responsibility.",confidence:"Reported",aliases:["sepah bank"],records:"",loss:"",articles:[{title:"Bank Sepah \xB7 Disruption",source:"The Record",date:"2025-06-17T11:49:44.000Z",link:"https://therecord.media/pro-israel-hackers-claim-attack-on-iranian-bank"}],group:"predatory sparrow"},{id:"B_iran",org:"Iranian banks",c:["IR"],cat:"Disruption",impact:"Iran says card-based banking hit by cyberattack on three lenders",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Iran says card-based banking hit by cyberattack on three lenders",source:"Reuters",date:"2026-06-23T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMitgFBVV95cUxNRHhTemlqM2FLbkZLRG9tYmpfMVBxREt3dGF3QUNuOE9xLWF5U1A4bXYyVmc1OW1VbmtvZld3d21VNG5wYkRXYzAtRVl5QkN3eDBuc3NDRE54RVpFNUlfRW5lWWYxTWhDRDYtMUtYR1FYYURuclhRZndvMlRlRkl3M0EzYXpjS1c3SVhrcHZaNzdqNjVvUktlUkFKV3d3czRTcWFuZ2VtLWQ0SV9OYUdMMmdMdnpVdw"}]},{id:"B_baroda",org:"Bank of Baroda",c:["IN"],cat:"Intrusion",impact:"Employee email was compromised. Access to core banking systems was not confirmed.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Bank of Baroda \xB7 Intrusion",source:"The Record",date:"2026-07-28T14:46:04.000Z",link:"https://therecord.media/india-bank-of-baroda-reports-cybersecurity-incident"}]},{id:"B_korea",org:"South Korean banks",c:["KR"],cat:"Intrusion",impact:"Officials investigated a campaign across multiple institutions.",confidence:"Reported",aliases:[],records:"At least 68,000 people",loss:"",articles:[{title:"South Korean banks \xB7 Intrusion",source:"The Record",date:"2026-10-06T15:33:03.000Z",link:"https://therecord.media/south-korean-bank-hacks-ai-agents"}],ai:"South Korean officials suspected AI agents in the campaign."},{id:"B_jan",org:"Janata Bank",c:["BD"],cat:"Disruption",impact:"Janata Bank website hit by cyberattack despite being taken offline",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Janata Bank website hit by cyberattack despite being taken offline",source:"Prothom Alo English",date:"2026-10-25T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1UNkhuY2UxUHFoZVNwTi1rb0pmTzlqQXFJUjdnQjZaUFBnd2hqR2pDYTdJaE4wZVNoOW55YXJsSmlvY1JOX0Y5RTMyaDlEZzFZdTg2StIBYkFVX3lxTE1CVDdaRnltM1dmbTBKUEg1T0gySHNSV1dWNkRaVTJQTDZGTVlDenJMRk9ZY2tUTUVHU2IyekZ3dEVyc1JVZ1hFY2k0dUhKM1FCQVQxSWJtYmVwYmpXbGpBT0dR"}]},{id:"B_arkea",org:"Cr\xE9dit Mutuel Ark\xE9a",c:["FR"],cat:"Intrusion",impact:"Unauthorized transfers affected the bank\u2019s own account. The bank reported no access to customer accounts.",confidence:"Reported",aliases:["arkea"],records:"",loss:"\u20AC100 million reported missing initially. Final loss unknown.",articles:[{title:"Cr\xE9dit Mutuel Ark\xE9a \xB7 Intrusion",source:"The Record",date:"2026-11-04T19:01:55.000Z",link:"https://therecord.media/french-bank-confirms-cyber-heist"},{title:"French bank Credit Mutuel Arkea says \u20AC100 million missing after cyberattack",source:"Reuters",date:"2026-11-05T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMixgFBVV95cUxObnU2SlpvVWVvS09oNFhpM25OcnhQeDhHLVF5SC1HSjZSY2dUMVZ1eFlyX1J6OGxyQVctbVRGRnF6X2luaFhnZVlaTmRnaTl3MXd2YnVONS1fbFZhQ2xBUFZmR3JETFQwTWh6cjF1Ty0yMjFlTjRDN2QwVzFFekhPZTMwY19la3QxdldNUUhFbFVoRjNtOXdFSTNlMzBHRU1JRnlaWUxUY01RVHUyeTUtYjZDSDhPUjFlOXcwV3B5Nkkzakh0c1E"},{link:"https://gbhackers.com/french-bank-credit-mutuel-arkea-cyberattack/",source:"GBHackers News",title:"French Bank Cr\xE9dit Mutuel Ark\xE9a Cyberattack Losses Could Reach \u20AC220 Million",date:"2026-12-23T11:15:56.000Z",seen:"2026-12-24T01:07:49.485Z"}],money:["EUR",1e8]},{id:"B_ghana",org:"Ghanaian banks",c:["GH"],cat:"Disruption",impact:"The central bank reported disruptions across financial institutions.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Ghanaian banks \xB7 Disruption",source:"The Record",date:"2026-11-30T21:17:39.000Z",link:"https://therecord.media/ghana-cyberattack-financial-system"}]},{id:"B_bred",org:"BRED Banque Populaire",c:["FR"],cat:"Data breach",impact:"Customer identifiers and IBANs were exposed. The bank restricted online access.",confidence:"Reported",aliases:[],records:"Fewer than 3% of 1.7 million customers",loss:"",articles:[{title:"BRED Banque Populaire \xB7 Data breach",source:"The Record",date:"2026-12-03T16:14:20.000Z",link:"https://therecord.media/france-cyberattack-bred-breach"}]},{id:"B_nab",org:"National Australia Bank",c:["AU"],cat:"Disruption",impact:"National Australia Bank says cyberattack disrupts banking services",confidence:"Reported",aliases:["nab"],records:"",loss:"",articles:[{title:"National Australia Bank says cyberattack disrupts banking services",source:"Reuters",date:"2026-12-09T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPeUtYLUUxajZRWmZYSlRRcHUyd0tXbXpTUEQwSFJFc2FjRVFWZUdBd1NsNmNYYVhjQWxfQ2YyT3A4d3JKNUowd2lGUHhXNTM1ODZ1ZHF0UW9QQS1jUnpzZzZJUjliV0dWd3FXNXMyREtvNTJaWi1TckV3bWIzTkdzU0lSMmt4ajk5UUVZekdMVF9GZmtjeVQ4cFBtMUdxR3JYMm9uSVlyZU1sS2hhMEVxTWJLS0pOZUlKdXJ6YVlQRFpsRXZaaXplMXpRdw"}]},{id:"B_ibc",org:"International Bank of Commerce",c:["US"],cat:"Data theft",impact:"The bank reported theft of customer account details and Social Security numbers.",confidence:"Reported",aliases:["ibc bank"],records:"",loss:"",articles:[{title:"International Bank of Commerce \xB7 Data theft",source:"The Record",date:"2026-12-09T17:32:48.000Z",link:"https://therecord.media/texas-bank-cyberattack-ransomware"}]},{id:"B_hunt",org:"Huntington Bank",c:["US"],cat:"Intrusion",impact:"Huntington investigates claim that hackers breached systems",confidence:"Claim",aliases:["huntington"],records:"",loss:"",articles:[{title:"Huntington investigates claim that hackers breached systems",source:"American Banker",date:"2026-12-11T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOQXdXbk1Sb3lTNjlTbjQyWmpVSUl5Q3BpRUNtMDhxMlB2eUpablBtOTlaSmRycFB2S1hCM3FhYUNXaW05eGJtMExINUFsWXJ5N0Z4WVpIVmdiS3RKUUVEeHlGNkxvTk9YbGEtVXNGVndzQ1dXMk9nMGRkQnR2cXBMRzVFYXMxc25La2tCYTRTRmd5WVp0SHNBNnlwcw"},{title:"Investigation into cyber \u2018incident\u2019 at Huntington is ongoing, bank says",source:"Crain's Cleveland Business",date:"2026-12-14T19:34:00.000Z",link:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObWI1NEtYYWZWV0IwSEVVdGhpU3ZWdHVSWk9nT1hiNGF2bUlMV0d3N1MtbWVtZFk3UjVybUtTT0FEOWF6b0loMDhTbFNOTVBfN05YOVNldWNsS0tmMTdjUWNtM3ZkcmdhcGdqT015b0hQSHZLbVA2cTRkQjdsMU1CM2o1TVYtRHNJcFIzeWo4SWhnUW5keV9j"}]},{id:"B_art",org:"Artea Bank",c:["LT"],cat:"Data breach",impact:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",confidence:"Reported",aliases:[],records:"25,000 customers reported",loss:"",articles:[{title:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",source:"Anadolu Ajans\u0131",date:"2026-12-14T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQWmxrSko0RWFzSXZzMEt5MXlwQllmTWtjdEh4OWk0enROczFFeXdJZzhENGhNN2pYb1NjVHo0OG1rZlNDVjdfT3Q5bjNfMDRTMUVaM1JjbzY4aHRDb1I0em5qYTB4MnM1VkhJV0N1UEx5OUh2OEZJeWR4a2pzbno5TnlGOWttVV9rUVR2LWlxcFh1UFJiS0dRcWFyY1kwTjhCQXNsa240ZHNoQjYyallQd082aw"}]},{id:"B_buck",org:"Buckeye State Bank",c:["US"],cat:"Data breach",impact:"Buckeye State Bank Data Breach Exposes Social Security Numbers",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Buckeye State Bank Data Breach Exposes Social Security Numbers",source:"Claim Depot",date:"2026-12-18T18:37:54.000Z",link:"https://news.google.com/rss/articles/CBMic0FVX3lxTE5ETld6YlJKbFhTMWxVamFPNGgxWWpwcWtkSmZGUmpSZnR3ZWZraWtPcjZoNzFxWGpVWjc0N1FNUEdqbGMzM1JrUHhzRTRFMF93em83V1cydXhmQl9CdlJCS0NzaFNZWWVHQkhMLVRzX0d2MVU"}]},{id:"B_amp",org:"AMP Bank",c:["AU"],cat:"Data breach",impact:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",source:"Yahoo Finance Australia",date:"2026-12-18T05:37:00.000Z",link:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPbTBkLWwyb0o5Z3BmcUVXZ3RfM1NmTDRtLTVyMFhxYS00cXMtYnF3VTI4cm5RMjlHc0g2YTdNdTVoVHd3LVRnMUdRMEdvOTlncmc4emYtYXIxUHpvRGkzWENrY1pMcnZBWWZIZjBjaGdyUF9YdW5OZFFlMlU0SHJ6aUVmYTcyYXZiU1pJ"}]},{id:"B_maha",org:"Bank of Maharashtra",c:["IN"],cat:"Intrusion",impact:"Investigators reported funds frozen and a partial return to the BCCI. Frozen funds do not establish the final recovery.",confidence:"Reported",aliases:[],records:"",loss:"\u20B992.54 crore alleged theft \xB7 \u20B917 crore frozen",articles:[{title:"Bank of Maharashtra \xB7 Intrusion",source:"The Indian Express",date:"2026-12-20T09:34:56.000Z",link:"https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/"},{title:"IP addresses used in Bank of Maharashtra cyberattack flagged a month ago: Probe",source:"The Indian Express",date:"2026-12-23T01:49:38.000Z",link:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOOUxkbUd4QzRNd1lQVkV6TW5sZHBzdW5Pdkk3WTc2RFcwQjh0YlkzQXhSWi14eW5neV9wTW92cTEwOENDVVpuMFh5QnVQa3FRYVBRcEs3enJlY0hJdkg0QzBHR1ZEcHFsTld2YzVxVjFEMHJ3OHhFRlo4TGhjWW1MNDRVbmtSS1NTb2R4TWlaWE85eGh0ZFFaUGd1YW1OVEczbVgzSWF0TWU1N19qeG5IYlNnOGpGUktwRkJxRDdYNC1sSHVtY1pJaDR0SzF1SV9wQnRHUjEtSdIB3gFBVV95cUxPSDF3dzRSUTdxUUF1aUF3N0U5QVpRaXJzNDgwR2JpalBuSEVBaDNfN1pwa1lub0Fuamp4Nm5uMU9TTExYZ20yUDdNc0QtMEt0VW5Rd1BQY2dhMkN0d1NsNWZBa0lYTkV5NENXWklzTlJab2JMU3BWa0xELVgwRFZnbUoyTkljNW5hMlRMbTJ2ZmJ3WEVVaGpCVEpLVmNhQmZtbFdOa01mdmRrSW02TmI2RGg3enRmcV90RUw3dUN4NnhMb1RpNFdPb0JGVUdMeUh1Qkt4UmdJUHctNmc4V0E"},{title:"Bank of Maharashtra files cyber incident disclosure",date:"2026-12-19T08:37:26.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/MAHABANK_19122026140726_LettertoSE_Cyber_breach_incident_19122026.pdf"}],money:["INR",9254e5]},{id:"B_cgd",org:"Caixa Geral de Dep\xF3sitos",c:["PT"],cat:"Disruption",impact:"Online access was disrupted. The bank reported no loss of customer data.",confidence:"Reported",aliases:["portugal largest bank","portuguese bank cgd","caixa geral","cgd"],records:"",loss:"",articles:[{title:"Portugal's largest bank targeted by cyberattack",source:"The Brussels Times",date:"2026-12-23T00:07:57.000Z",link:"https://www.brusselstimes.com/business/2461347/portugals-largest-bank-targeted-by-cyberattack"},{title:"Portugal\u2019s largest bank suspends online services after cyberattack",source:"Anadolu Ajans\u0131",date:"2026-12-21T14:48:17.000Z",link:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQQWNrUzUtYmdUYkJvNVRIdlR2ZHNkRTFoY0liWXR4VkxiQUNPSmJxOWpSZ09OTzlyODJKRWpVSVRFay12XzE2UWgyUHFsa3NfX19hLWtVSlhib1c4U00tZ0h4NFBiRzFGWnBQMDA0NzdvWWFySTJmQTczM0xEV1ZNSUQxc0dNY19maDJhbTgyYzZtdllYTE1JdllROWFkRXE5X0R3bUJSX29Hdw"},{title:"Portugal\u2019s largest bank Caixa Geral de Depositos targeted by cyberattack",source:"The Straits Times",date:"2026-12-22T00:05:00.000Z",link:"https://news.google.com/rss/articles/CBMizwFBVV95cUxNcjYyU3NXcjRNaWdkLWlZUEkyeTVuSHBSaVdqTWpHTEprM1VJRW1YR3gteWdwdjh1QTlUUlh3Z3AzX1ZJeDdnc3d1NEloR01XOURFQjA0OTdrMkt3NzFKTElVdGJxUDdOR2FWNC1RUXB1YXZXUXJRNUdKY1J1bXhrbmJScTB5elJsTEJrcm9YcUhsTjNNd19ONDNsZUFCdmRwb3NlSkd1WGQxZEpVaFdDcDNacUxSRHJ5ZjdQaGFFSUY4cjNtU1pfeVVDVGlXWTg"},{title:"Portugal\u2019s Largest Bank Hit by Cyberattack Ahead of Holidays",source:"Yahoo",date:"2026-12-23T19:24:45.000Z",link:"https://news.google.com/rss/articles/CBMimgFBVV95cUxNcTVFLUtXbWNFak5xTWFLVFE3amtMNlJ1d29JMHVvZTFSVFhsZlFvQXJjZ3pTeVMxYXphR2VfSkVUUHhFR1ZRSGstTFNzQUExdVVmSzVPUEw1c1lRa01LVDRDUVN3a0E0TWJ1T2FGYnNjWjY0TDlsQzJZUUlaZC1iYXREYU94Vm42Wk1NeDhnLTBXcmZrX0FueWhB"},{title:"International News: Portugal\u2019s largest bank suspends online services following cyberattack",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T20:27:57.000Z",link:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUlVSREhXMk1ZY3hpWmtWSlpFelo5aXd6T0Vnc2ZIVWFha1lqUzJVWUhSR2VpdmlmN2VrX3ZMeHpUa3UxZlhuei04ZEtyQ2tYYVRVdHExejZTVm1sT1VlNGFXV0g5YTBzNkRKODNram9TTU5hTXJOZTlSMENNUDZJX01XNWJ1M0prSWF4ai0zaGxTUWlweHppNm91WFBxUF9HMmRsSnFrd2VlUVVreGgxNi02R2lCR2RrUmg1bUJGYjNNQmtQbzN2Uy1rVUlMQTZ0"}]},{id:"B_arg",org:"Argenta",c:["BE"],cat:"Data breach",impact:"Argenta hacked: Belgian bank victim of a data leak",confidence:"Claim",aliases:[],records:"",loss:"",articles:[{title:"Argenta hacked: Belgian bank victim of a data leak",source:"French Breaches",date:"2026-12-21T14:11:00.000Z",link:"https://news.google.com/rss/articles/CBMipwFBVV95cUxQZW1yQ3IyREUtLU41NTYyalNUTVAyTjFhMFh1V3UxTk54Q2J2bV9lU1pRVDgyVU5JWHV2S1hrWDFLZENsdWpXUU1hV1ptNEZhdFJFdEdsTURqQzN5Q3EtRktuVmhHVWJzQkRWZEo5OXhBT3Vqejg4Z05xWEVyRDFLZ0QzTnBwY1VCQUxibGxvM1dWQTZ4cTl5RmJTTWFMUjc4LUhKeWVDWQ"}]},{id:"B_tw",org:"Cathay United Bank",c:["TW"],cat:"Intrusion",impact:"The bank reported abnormal login attempts and no personal data leak.",confidence:"Reported",aliases:["cathay united"],records:"",loss:"",articles:[{title:"Cathay United Bank reports no personal data leaked after cyberattack in Taiwan",source:"Taiwan News",date:"2026-12-22T02:16:00.000Z",link:"https://www.taiwannews.com.tw/news/6491498"}]},{id:"B_bz",org:"Belize Bank",c:["BZ"],cat:"Disruption",impact:"Online services were taken offline following unauthorized activity.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Belize Bank \xB7 Disruption",source:"Greater Belize Media",date:"2026-12-22T18:20:28.000Z",link:"https://www.greaterbelize.com/belize-bank-digital-banking-stays-offline-after-unauthorized-activity-confirmed/"},{title:"PM Confirms Cyberattack on Belize Bank Ahead of Christmas",source:"Love FM Belize",date:"2026-12-23T03:18:24.000Z",link:"https://lovefm.com/pm-confirms-cyberattack-on-belize-bank-ahead-of-christmas/"},{title:"Belize Bank confirms cyberattack as online and mobile banking remain offline days before Christmas",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T17:23:33.000Z",link:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxPSGlXZElzT2hUNTJORmxYbG1iS1ctUlhqS1ZoaDR1Tl8zX1d2T1cweTMwU3B1UE90ckgxN2JScFZmNVZNd09JUkxoUFpCc1RQRWt3NXFYUmJKRXFkbVo2LU9ieFlBSDZsY2JsT2NjdVQ0YzFCSjRZVnZkMEZudFR1S1pQenNZTHJ6a0l0bHR5Y2toMWREbUx1Rm5PRUFTUTR6RWlTUzJ0cEw3cFFGSmY3MXdZSTFtbEJkS1dkU3gzZ3I5b2VIZUYzNHhacG4tLUVVZU9ZNTNQYTlEWTVxS1E"}]},{id:"B_psb",org:"Punjab & Sind Bank",c:["IN"],cat:"Intrusion",impact:"The bank reported an attempted intrusion and no initial loss of customer funds.",confidence:"Reported",aliases:["punjab and sind bank"],records:"",loss:"No initial loss reported",articles:[{title:"Punjab & Sind Bank \xB7 Intrusion",source:"India Today",date:"2026-12-23T09:33:25.000Z",link:"https://www.indiatoday.in/technology/news/story/punjab-sind-bank-flags-cyber-attempt-says-customer-funds-and-services-safe-3067394-2026-12-23"},{title:"Punjab & Sind Bank reports attempted cyberattack with no financial loss",source:"TechGig",date:"2026-12-23T23:39:43.000Z",link:"https://news.google.com/rss/articles/CBMi7wFBVV95cUxPWjViYUxaeHdkcEpUYkdvOUJHbFBSeXM5UkZWQ1dDX0JxRXRSdTJ5ay1oSF9YYUtxdVFSbERIaGlneHRhM2Noc0NGZVNQejVON1VTWWl0c2ptLTlXQjNNcS1FdGpSblg1dEttTnJkNFJUbERTaHVEVjVHZ20zSDVYcU1qeFlEWjFPUU1ESnZBNnJwWGRYVlZ3VzJDSm9QcVJ6emlPUWYwSHNpazJqT1M2Sk9mVXZyNlVmNG9ULVVVUXIzQXhhelNocmhfenZUMGJ0eXBVOUdkSlI5R2QwN0VuV3MxQk01bHJxelRjenVzUdIBvwFBVV95cUxNVTN0b3NLRHRPOFllN0k5REt2eVJRdHU4TzNralB0R0pBX2Exa29Vd0JNVlF4UExWdHZmQ2otZFZhMW1kcFNQdlczUEZONXluLXhSbkRVdEUtRG1YWjAyUTdGLWNmNWF4c0xHa1NfamNjdTVrbUM5enNYRU42Q2lxQkI1QzVoUTFwQ3kxQVBKVDlUUVlpMkh4RW1GYnRQUzFlRFoyWUNyVHpkaG9PcEd5VzlhXzduRDU0YUIzRnE1RQ"},{title:"Punjab & Sind Bank discloses attempted intrusion",date:"2026-12-22T18:05:47.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/PSB_22122026233547_bsense22122026.pdf"}]},{id:"B_finwise",org:"FinWise Bank",c:["US"],cat:"Data breach",impact:"An insider accessed data held for American First Finance. The reported customer count is specific to that partner.",aliases:[],confidence:"Reported",records:"689,000 partner customers",articles:[{title:"FinWise Bank \xB7 Data breach",source:"BleepingComputer",date:"2025-09-15T00:00:00.000Z",link:"https://www.bleepingcomputer.com/news/security/finwise-insider-breach-impacts-689k-american-first-finance-customers/"}]},{id:"B_postale",org:"La Banque Postale",c:["FR"],cat:"Disruption",impact:"A DDoS incident disrupted access to mobile and online banking. Card payments and ATM withdrawals continued.",aliases:[],confidence:"Reported",records:"",articles:[{title:"La Banque Postale \xB7 Disruption",source:"The Record",date:"2025-12-22T00:00:00.000Z",link:"https://therecord.media/la-poste-france-ddos-disruption-days-before-christmas"}]}]});function Yn(n){let e=new URL(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}function Fx(n){let e=0;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e.toString(36)}function Bx(n,e,t){let i=new Map,r=new Map,a=new Map;function s(l,u){if(!u)return;let d=[Jr(u.org),...u.aliases||[],...Nx[l]||[]];for(let f of d)f.length>2&&!["kansas","unknown","not available"].includes(f)&&i.set(f,l)}for(let[l,u]of n)(u.aliases||l.startsWith("L")||Nx[l])&&s(l,u);for(let l of e)l.id&&n.has(l.id)&&r.set(l.title.normalize().toLowerCase().trim(),l.id);let o=[...Object.entries(t).flatMap(([l,u])=>[Jr(u[0]),...RA[l]||[]].map(d=>[d,l]))].sort((l,u)=>u[0].length-l[0].length);function c(l,u){let d=n.get(u);d&&(l.item=d,l.id=u,d.reports.push({normalized:l.normalized,lang:l.lang,link:l.link,source:l.source,title:l.title,date:l.date,seen:l.seen}),r.set(l.title.normalize().toLowerCase().trim(),u))}for(let l of[...e].reverse()){if(l.id||l.seeded||l.origin==="filing")continue;let u=l.normalized||l.title,d=Jr(u),f=l.title.normalize().toLowerCase().trim();if(r.has(f)&&ls(n.get(r.get(f)),l)){c(l,r.get(f));continue}if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(d)||/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(d))continue;let h=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(d),p=u.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i),v=u.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0],g=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(v)&&p?p[1]:v).replace(/^(the |a |an )/i,"").trim();if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(d))continue;let m=[...i].filter(([A])=>Ja(d,A)).sort(([A],[P])=>d.indexOf(A)-d.indexOf(P)||P.length-A.length)[0],_=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(d);if(m&&!_){let A=a.get(Ux(n.get(m[1]).org));if(A&&ls(A,l,h)){c(l,A.id);continue}let P=n.get(m[1]);if(!A&&ls(P,l,h)){c(l,P.id);continue}}if(l.origin==="search"&&!m&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(l.title)&&!Mh.some(A=>A[2]==="Finance"&&A.slice(3).some(P=>d.startsWith(P+" "))))continue;if(h){let A=[...a].find(([P])=>P.length>=5&&Ja(d,P))?.[1];A&&c(l,A.id);continue}if(/\b(?:202[0-5]|201\d)\b/.test(d)&&!/dating back/.test(d))continue;let w=Mh.find(A=>l.target&&A[0]===l.target)||Mh.find(A=>A.slice(3).some(P=>Ja(Jr(g),P)||Ja(d,P)&&/^(?:hackers?|data breach|ransomware)/.test(d))),y=w?.[0]||n.get(m?.[1])?.org||g;if(!w&&(y===l.title||y.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(y)||!/\p{Lu}/u.test(y)))continue;let C=Jr(g),b=o.find(([A])=>A&&Ja(C,A)),x=l.country||w?.[1]||b?.[1]||(/^(?:US|U\.S\.)\s/.test(g)?"US":w?.[1]||n.get(m?.[1])?.c[0]),M=Ux(w?y:b&&C.startsWith(b[0]+" ")?C.slice(b[0].length+1):y);if(!M||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(M))continue;let D=l.category||(/ransomware/.test(d)?"Ransomware":/ddos|disrupt|offline/.test(d)?"Disruption":/stole|theft|steal/.test(d)?"Data theft":/breach|leak|expos/.test(d)?"Data breach":"Intrusion"),I=a.get(M)||[...a].find(([A])=>A.length>=5&&Ja(d,A)&&!/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(A))?.[1];if(I&&(!x||!I.c.length||I.c.includes(x))&&!_&&ls(I,l)){!I.c.length&&x&&(I.c=[x]),c(l,I.id);continue}let N="A"+Fx(M)+"-"+Fx(l.link),V={id:N,title:l.title,date:l.date.slice(0,10),org:y,c:x?[x]:[],cat:D,sector:w?.[2]||PA(C),impact:"Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.",coverage:"Feed",confidence:"Automated",evidence:"Automatically grouped by named target and reporting window. "+(x?b?"Country named in the target description.":"Country from the organization directory or target label.":"Target location unresolved."),reports:[],links:[],actor:"Unknown",motive:"Unknown",ai:/\bai (assisted|driven|powered|enabled)\b/.test(d)?"Explicit AI involvement in publisher headline":void 0};n.set(N,V),a.set(M,V),c(l,N)}for(let l of n.values())l.reports.length&&(l.reports.sort((u,d)=>d.date.localeCompare(u.date)),qp(l))}var Jr,Mh,Nx,RA,Ja,PA,Ux,kx=he(()=>{Go();Jr=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9]+/g," ").trim();Mh=[...os.map(([n,e,...t])=>[n,e,"Finance",n,...t].map((i,r)=>r<3?i:Jr(i)).filter(Boolean)),["OMEGA","CH","Business","omega"],["US Justice Department","US","Government","us justice department","department of justice","doj"],["Redis","US","Technology","redis"],["Booking.com","NL","Technology","booking com"],["1Password","CA","Technology","1password"],["Deloitte","","Business","deloitte"],["Polish energy companies","PL","Energy","polish energy"],["Quest Diagnostics","US","Health","quest diagnostics"],["Konami","JP","Technology","konami"],["Eurostar","GB","Transportation","eurostar"],["Coinbase","US","Finance","coinbase"],["Zenith Bank","NG","Finance","zenith bank"],["Access Bank","NG","Finance","access bank"],["First Bank of Nigeria","NG","Finance","first bank of nigeria"],["Guaranty Trust Bank","NG","Finance","gtbank","guaranty trust bank"],["United Bank for Africa","NG","Finance","united bank for africa"],["MoneyGram","US","Finance","moneygram"],["JPMorgan Chase","US","Finance","jpmorgan","jp morgan chase"],["Bank of America","US","Finance","bank of america"],["HSBC","GB","Finance","hsbc"],["Barclays","GB","Finance","barclays"],["Wells Fargo","US","Finance","wells fargo"],["Deutsche Bank","DE","Finance","deutsche bank"],["Santander","ES","Finance","santander"],["Microsoft","US","Technology","microsoft"],["Google","US","Technology","google"],["Apple","US","Technology","apple"],["Amazon","US","Technology","amazon"],["OpenAI","US","Technology","openai"],["Meta","US","Technology","meta platforms"],["PayPal","US","Finance","paypal"],["Equifax","US","Finance","equifax"],["Capital One","US","Finance","capital one"],["Bank of Canada","CA","Finance","bank of canada"],["Bank of England","GB","Finance","bank of england"]],Nx={L27:["bangladesh bank finds","bb probes 12 banks","banking in bangladesh"],L1:["sompo"],L3:["voya"],L9:["nestle"],L10:["casio","yotpo"],L13:["digicert","barnes and noble"],L20:["dicker data"],L23:["usps","us postal service"],L36:["omaha"],L37:["fidelity uk"],E3830:["moneygram"]},RA={US:["united states","american","u s","us based"],GB:["uk","british","united kingdom","england"],FR:["french"],AU:["australian"],DE:["german"],JP:["japanese"],BR:["brazilian"],CA:["canadian"],PL:["polish"],NL:["dutch"],IT:["italian"],ES:["spanish"],IN:["indian"],KR:["south korean"],UA:["ukrainian"],NG:["nigerian"],SG:["singaporean"],CH:["swiss"],ZA:["south african"]},Ja=(n,e)=>(" "+n+" ").includes(" "+e+" "),PA=n=>/bank|credit union|financial|insurance/.test(n)?"Finance":/hospital|clinic|health|pharma/.test(n)?"Health":/university|school|college/.test(n)?"Education":/government|ministry|city of|council/.test(n)?"Government":/rail|airport|airline/.test(n)?"Transportation":"Unknown",Ux=n=>Jr(n).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,"").replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,"")});function Ox(n,e,t,i=[],r={}){let a=new Map(e.map(f=>[Yn(f.link),f]));for(let f of t)a.has(Yn(f.link))&&f.source.includes("Bluesky")||a.set(Yn(f.link),{...f,date:new Date(f.date).toISOString()});let s={title:"BB probes 12 banks after cyberattack reports",source:"The Daily Star",date:"2026-12-23T18:34:07.000Z",link:"https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911"};i.includes(s.link)||a.set(Yn(s.link),s);let o=new Map(e.map((f,h)=>[Yn(f.link),h]));for(let f of i)a.delete(Yn(f));let c=new Map(n.map(f=>[f.id,{...f,coverage:"Archive",reports:[]}]));for(let[f,h,p,v,g,m,_,w,y]of[["H1","Morris worm disrupts early internet research networks","1988-11-02","US universities and research centers",["US"],"Science","A rapidly spreading worm interrupted work on connected academic and government systems.","https://www.fbi.gov/history/cases-and-criminals/morris-worm"],["H2","Melissa virus overwhelms email systems","1999-03-26","Multiple organizations",["US"],"Business","The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.","https://www.fbi.gov/history/cases-and-criminals/melissa-virus"],["H3","Marks & Spencer reports service disruption","2025-04-23","Marks & Spencer",["GB"],"Business","The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.","https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update","2025-04-23"]])c.set(f,{id:f,title:h,date:p,org:v,c:g,sector:m,impact:_,links:[w],reports:[],published:y,coverage:"Archive",cat:"Disruption",actor:"Unknown",motive:"Unknown",confidence:y?"Disclosed":"Reviewed",evidence:y?"Company update":"FBI historical account"});let l=new Map;for(let{articles:f,...h}of Dx){let p=[...f].sort((v,g)=>v.date.localeCompare(g.date))[0];c.set(h.id,{...h,title:p.title,date:p.date.slice(0,10),coverage:"Feed",sector:"Finance",actor:"Unknown",motive:"Unknown",evidence:"Selected bank reporting. Dates reflect the earliest linked publication.",reports:[],links:[]});for(let v of f){let g=Yn(v.link);i.some(m=>Yn(m)===g)||(a.set(g,{...v,seen:a.get(g)?.seen}),l.set(g,h.id))}}let u=new Set([...a.values()].filter(f=>!f.link.includes("news.google.com/")).map(f=>f.source+"|"+f.title.toLowerCase())),d=[];for(let f of[...a.values()].sort((h,p)=>p.date.localeCompare(h.date))){if(f.origin==="search"&&!l.has(Yn(f.link))&&u.has(f.source+"|"+f.title.toLowerCase()))continue;let h=o.get(Yn(f.link)),p=IA.find(m=>m[0].includes(h)),v=l.get(Yn(f.link))||(h===35?"E3830":"");if(p){let[m,_,w,y,C,b,x="Reported",M,D]=p;v="L"+m[0],c.has(v)||c.set(v,{id:v,org:_,c:w?[w]:[],sector:y,cat:C,impact:b,confidence:x,ai:M,records:D,title:f.title,date:f.date.slice(0,10),coverage:"Feed",evidence:"Editorial classification from attributed reporting. Location refers to organization or named target.",reports:[],links:[],actor:"Unknown",motive:"Unknown"})}let g=c.get(v);g&&g.reports.push(f),d.push({...f,id:v,item:g,seeded:h!==void 0})}Bx(c,d,r);for(let[f,h]of c)f.startsWith("B_")&&!h.reports.length&&c.delete(f);return{all:[...c.values()],news:d}}var IA,zx=he(()=>{Lx();kx();IA=[[[0],"Aerospace and defense firms","US","Defence industry","Campaign","A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.","Reported","AI-assisted campaign in SecurityWeek headline"],[[1,19,30],"Sompo","JP","Finance","Data breach","A supplier breach may have put insurance customer information at risk.","Reported","","Up to 27.57 million at risk"],[[3,16],"Voya Financial","US","Finance","Data breach","The company disclosed a breach involving financial advisors.","Disclosed"],[[5],"Yazio","DE","Technology","Data breach","A nutrition app reportedly lost control of user information.","Reported","","26.5 million users"],[[9],"Nestl\xE9","CH","Business","Data breach","The report describes exposure of email addresses.","Reported","","1 million addresses"],[[10],"Casio","JP","Business","Data breach","Casio says a breach at its provider Yotpo exposed customer information.","Disclosed","","1.35 million records"],[[12],"W3C","","Technology","Data breach","The standards body reset account passwords after unauthorized access.","Disclosed"],[[13],"DigiCert and Barnes & Noble","US","Business","Data theft","Compromised websites put payment card information at risk. Theft totals remain unclear."],[[15],"itch.io","US","Technology","Data breach","The game marketplace disclosed exposure affecting early adopters.","Disclosed"],[[20],"Dicker Data","AU","Technology","Intrusion","A report describes unauthorized access to cloud partner environments."],[[23,34],"USPS","US","Transportation","Intrusion","USPS acknowledged an attack. The reported theft remains a separate claim.","Disclosed"],[[25],"Jacksonville University","US","Education","Data theft","Qilin reportedly published documents with personal information about students and families.","Claim"],[[26],"Total Waste Solutions","BE","Business","Intrusion","A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear."],[[27],"Banks in Bangladesh","BD","Finance","Disruption","Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank."],[[28],"Allstate","US","Finance","Intrusion","Reporting examines staffing changes preceding an incident. A causal connection is unproven."],[[29],"CloudSEK","IN","Technology","Data theft","WhiteArmor claims it took company data. Independent confirmation is pending.","Claim"],[[31],"Kansas","US","Government","Disruption","Kansas declared a disaster in response to a cyberattack."],[[32],"Ivanti","US","Technology","Disruption","The provider halted IT service management cloud services following an attack.","Reported","DataBreaches describes the attack as AI-driven"],[[36],"City of Omaha","US","Government","Ransomware","Omaha acknowledged a ransomware incident amid state emergency declarations.","Disclosed"],[[37],"Fidelity UK","GB","Finance","Data breach","A UK investment platform reported a breach.","Disclosed"],[[39],"French accounting software provider","FR","Technology","Intrusion","Bank account testing was reported after a provider was attacked."]]});var bh,Vx=he(()=>{bh=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var wh,Gx=he(()=>{wh=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]});var Th,Hx=he(()=>{Th=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var Ah,Wx=he(()=>{Ah=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var Eh,qx=he(()=>{Eh=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]]});var Ch,Xx=he(()=>{Ch=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]]});var Rh,Yx=he(()=>{Rh=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]]});var Ph,Zx=he(()=>{Ph=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]});var Ih,Jx=he(()=>{Ih=[["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M12 9a4.17 4.17 0 0 1-3 4"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["path",{d:"M6 18a4 4 0 0 1-2-7.465"}],["path",{d:"M6.004 5.125a4 4 0 0 0-2.526 5.77"}],["path",{d:"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"}],["circle",{cx:"16",cy:"13",r:".5",fill:"currentColor"}],["circle",{cx:"18",cy:"3",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"21",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"8",r:".5",fill:"currentColor"}]]});var Cu,jx=he(()=>{Cu=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]]});var Lh,$x=he(()=>{Lh=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]]});var Dh,Kx=he(()=>{Dh=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M8 2v3"}],["path",{d:"M17 13h-6"}],["path",{d:"M13 17H7"}],["path",{d:"M7 13h.01"}],["path",{d:"M17 17h.01"}]]});var Nh,Qx=he(()=>{Nh=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]]});var Uh,e_=he(()=>{Uh=[["path",{d:"m6 9 6 6 6-6"}]]});var Fh,t_=he(()=>{Fh=[["path",{d:"m9 18 6-6-6-6"}]]});var Bh,n_=he(()=>{Bh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]]});var kh,i_=he(()=>{kh=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]]});var Oh,r_=he(()=>{Oh=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var zh,a_=he(()=>{zh=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]]});var Vh,s_=he(()=>{Vh=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]]});var Ru,o_=he(()=>{Ru=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]});var Pu,l_=he(()=>{Pu=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]]});var Gh,c_=he(()=>{Gh=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]]});var Hh,u_=he(()=>{Hh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var Eo,f_=he(()=>{Eo=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]]});var Wh,d_=he(()=>{Wh=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]]});var qh,h_=he(()=>{qh=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]});var Xh,p_=he(()=>{Xh=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]]});var Iu,m_=he(()=>{Iu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var Yh,g_=he(()=>{Yh=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]]});var Zh,x_=he(()=>{Zh=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]});var Jh,__=he(()=>{Jh=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]});var jh,v_=he(()=>{jh=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]]});var $h,y_=he(()=>{$h=[["path",{d:"M5 12h14"}]]});var Kh,S_=he(()=>{Kh=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]]});var Qh,M_=he(()=>{Qh=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]});var ep,b_=he(()=>{ep=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]]});var tp,w_=he(()=>{tp=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]]});var np,T_=he(()=>{np=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]]});var ip,A_=he(()=>{ip=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]});var rp,E_=he(()=>{rp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]});var ap,C_=he(()=>{ap=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var sp,R_=he(()=>{sp=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]]});var Lu,P_=he(()=>{Lu=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]]});var Du,I_=he(()=>{Du=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]});var op,L_=he(()=>{op=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]});var lp,D_=he(()=>{lp=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]]});var cp,N_=he(()=>{cp=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]});var up,U_=he(()=>{up=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var fp,F_=he(()=>{fp=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]});var dp,B_=he(()=>{dp=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]});var hp,k_=he(()=>{hp=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]]});var pp,O_=he(()=>{pp=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]]});var mp,z_=he(()=>{mp=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]]});var Nu,V_=he(()=>{Nu=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]]});var gp,G_=he(()=>{gp=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]]});var xp,H_=he(()=>{xp=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var _p,W_=he(()=>{_p=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]});var vp,q_=he(()=>{vp=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]]});var yp,X_=he(()=>{yp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]});var Y_=he(()=>{Vx();Gx();Hx();Wx();qx();Xx();Yx();Zx();Jx();jx();$x();Kx();Qx();e_();t_();n_();i_();r_();a_();s_();o_();l_();c_();u_();f_();d_();h_();p_();m_();g_();x_();__();v_();y_();S_();M_();b_();w_();T_();A_();E_();C_();R_();P_();I_();L_();D_();N_();U_();F_();B_();k_();O_();z_();V_();G_();H_();W_();q_();X_();});var uE=Lv(()=>{jp();Kp();lf();Qp();Go();x0();af();Ix();zx();Y_();var LA={Search:up,ChevronDown:Uh,CalendarDays:Lh,Earth:Ru,Globe:Hh,SlidersHorizontal:mp,Download:Vh,Shield:dp,Activity:bh,Radio:ap,ArrowRight:Th,ArrowUpRight:Ah,Plus:rp,Minus:$h,Maximize:Jh,Rotate3d:Lu,Mountain:ep,Satellite:lp,RotateCcw:op,Info:qh,Layers:Iu,Building2:Cu,X:yp,ChevronRight:Fh,Sparkles:Nu,Share2:fp,MapPin:Zh,ChartNoAxesCombined:Nh,Landmark:Xh,Newspaper:tp,Telescope:gp,BrainCircuit:Ih,AllTime:Wh,ArrowLeft:wh,Clock:Bh,CalendarRange:Dh,MapPinOff:Yh,ScanEye:cp,Box:Ph,Bell:Eh,History:Du,Volume2:_p,VolumeX:vp,Play:ip,Pause:np,MessagesSquare:jh,Bookmark:Rh,BookmarkCheck:Ch,Fingerprint:Pu,Coins:Oh,Terminal:xp,Code:kh,MonitorPlay:Kh,Command:zh,Rewind:sp,SkipBack:hp,SkipForward:pp,Grid3X3:Eo,Flame:Gh,Moon:Qh},be=n=>document.querySelector(n),Ct=(n,e)=>be(n).innerHTML=e,le=n=>String(n??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),it=(n,e=17)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LA[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")}</svg>`,nt=(n,e,t="",i="")=>`<button data-a="${le(n)}" class="${t}" ${i?'title="'+le(i)+'" aria-label="'+le(i)+'"':""}>${e}</button>`,ot=(n,e,t,i="",r="")=>'<button data-a="'+le(n)+'" class="tool '+i+'" aria-label="'+le(t)+'" data-hint="'+le(t)+'">'+it(e,20)+r+"</button>",bp=["Overview","Incidents","Analytics","Insights","News","Outlook"],Qr="2022-11-30",Co=n=>new Date(n).toISOString().slice(0,10),pr=()=>Co(Date.now()),es=n=>Co(Date.now()-864e5*n),De={start:Qr,...Object.fromEntries(new URLSearchParams(location.search))},It=bp.includes(De.view)?De.view:bp[0],Zn=0,Fu="Newest",Pp=0,Ei=!1,gt=()=>{},Vt={},en=[],Zu=[],Lt=[],ku=[],Ji={},$t="Incidents",qi=!1;delete De.view;$t=De.metric==="Reports"?"Reports":"Incidents";delete De.metric;De.start&&!/^\d{4}-\d{2}-\d{2}$/.test(De.start)&&(De.start=Qr);De.end&&!/^\d{4}-\d{2}-\d{2}$/.test(De.end)&&(De.end="");var Sn=n=>n.toLocaleString("en-US"),Ju=n=>`<time tabindex="0" data-time="${le(n)}" title="${le(new Date(n).toString()+" \xB7 "+new Date(n).toUTCString())}">${nv(n)}</time>`;function nv(n){let e=Math.max(0,Math.floor((Date.now()-Date.parse(n))/6e4));return e<1?"Just now":e<60?e+" min ago":e<1440?Math.floor(e/60)+" hr ago":Math.floor(e/1440)+" days ago"}var mr={country:"Country",region:"Region",sector:"Sector",cat:"Attack type",actor:"Actor type",motive:"Motive",ai:"AI involvement",confidence:"Confidence",coverage:"Coverage"},ea=n=>[...new Set(n)].sort(),DA=async n=>{let e=await fetch(n,{signal:AbortSignal.timeout(25e3)});if(!e.ok)throw Error();return e.json()},Wt=n=>Cn[n]?.[0]||"Unlocated",NA=n=>Cn[n]?String.fromCodePoint(...[...n].map(e=>127397+e.charCodeAt(0))):"\u25CC",Cn,Ip,iv,ji=n=>n.c.map(Wt).join(", ")||"Unlocated",wp=n=>$t==="Reports"?n.reports.length:1,Lo=n=>n.reduce((e,t)=>e+wp(t),0);function Ou(n,e=Lt){let t={};for(let i of e)for(let r of n==="country"?i.c:[i[n]])wp(i)&&(t[r]=(t[r]||0)+wp(i));return t}var rv=n=>Object.entries(n).sort((e,t)=>t[1]-e[1]);function Z_(n,e,t=!1){if(e.banks&&!rn(n)||!t&&(e.start&&n.date<e.start||e.end&&(!n.date||n.date>e.end))||e.q&&!t&&!n.search.includes(e.q.toLowerCase()))return!1;for(let i in mr)if(e[i]){if(i==="country"){if(e[i]==="??"?n.c.length:!n.c.includes(e[i]))return!1}else if(i==="region"){if(!n.c.some(r=>Cn[r]?.[1]===e[i]))return!1}else if(i==="ai"){if(!!n.ai!=(e.ai==="Explicit"))return!1}else if(e[i]!==n[i])return!1}return!0}function Tp(n){It==="Overview"&&(n={...n,banks:"1"});let e=new Set,t=new Map;return ku=Zu.filter(i=>n.start&&i.date.slice(0,10)<n.start||n.end&&i.date.slice(0,10)>n.end||n.q&&!(i.title+" "+i.source+" "+(i.item?.search||"")).toLowerCase().includes(n.q.toLowerCase())||(i.item?!Z_(i.item,n,!0):n.banks||Object.keys(mr).some(r=>n[r]))?!1:(i.item&&(e.add(i.id),t.has(i.id)||t.set(i.id,[]),t.get(i.id).push(i)),!0)),en.filter(i=>i.coverage==="Feed"||$t==="Reports"?e.has(i.id):Z_(i,n)).map(i=>({...i,reports:t.get(i.id)||[]}))}function av(){let n=en.filter(f=>rn(f)&&f.date),e=Lt.filter(rn),t=rf(n),i={},r=new Map,a=0,s=0;for(let f of e){if(f.money){let[h,p]=f.money;i[h]=(i[h]||0)+p}f.recordCount>0&&(a+=f.recordCount,s++),Kt(f)&&r.set(Kt(f),(r.get(Kt(f))||0)+1)}let o=Object.entries(i).map(([f,h])=>le(f)+" "+Sn(h)).join(" \xB7 "),c=(f,h,p)=>"<div><small>"+f+"</small><strong>"+h+"</strong><small>"+p+"</small></div>",l=t.periods.map(([f,h,p])=>c(f+" days",Sn(h),Sn(p)+" in prior "+f+" days")).join(""),u=t.warning?"Elevated reporting volume":"48-hour reporting volume",d=[...r].sort((f,h)=>h[1]-f[1]).slice(0,4).map(([f,h])=>le(f)+" \xD7 "+h).join(" \xB7 ");return'<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+nt("go:Outlook",it("Telescope")+" Forecast","chip")+ot("method","Info","Calculation details")+'</div></div><div class="metrics">'+l+'</div><div class="signal '+(t.warning?"high":"")+'">'+it("Activity")+"<span><b>"+u+"</b> \xB7 "+t.recent+" distinct incidents \xB7 "+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+c("Reported amounts",o||"Unknown","Includes provisional amounts before recovery")+c("Exposed records",s?Sn(a):"Unknown",s+" incidents with exact record counts")+c("Explicit AI mentions",e.filter(f=>f.ai).length,"Linked bank incidents")+"</div><small>Named groups in reports \xB7 "+(d||"None identified")+"</small></section>"}function UA(n){let e=[...Ip.map(r=>({...r,coverage:"Archive",reports:[]})),...n.history.map(r=>({...r,reports:[]})),...n.events.map(r=>({...r,reports:[]}))],t=new Map(e.map(r=>[r.id,r])),i=n.articles.map(r=>{let a=t.get(r.id);return a&&a.reports.push(r),{...r,item:a}});return{all:e,news:i}}function sv(){({all:en,news:Zu}=Vt.intel?.version===2?UA(Vt.intel):Ox(Ip,iv,Vt.rows||[],Vt.withdrawn,Cn));for(let n of en)rn(n)&&Object.assign(n,Yp(n));Xu();for(let n of en)n.search=[n.title,n.org,n.impact,n.cat,n.sector,n.actor,ji(n),n.id,...n.reports.map(e=>e.title+" "+e.source)].join(" ").toLowerCase()}var gr=!1,ju=matchMedia("(prefers-reduced-motion: reduce)").matches,Kr=!1,$r,$a=!1,Uu,J_,ts,Ka,On=[],Ai=0,xr=document.createElement("div");xr.id="arrival";xr.setAttribute("role","status");document.body.append(xr);function ov(){if(!(!$a||!$r))for(let[n,e]of[587,880].entries()){let t=$r.createOscillator(),i=$r.createGain(),r=$r.currentTime+n*.12;t.frequency.value=e,t.connect(i).connect($r.destination),i.gain.setValueAtTime(.001,r),i.gain.exponentialRampToValueAtTime(.064,r+.025),i.gain.exponentialRampToValueAtTime(.001,r+.36),t.start(r),t.stop(r+.4)}}function FA(n){let e=n.filter(t=>t.date&&!Uu?.has(t.id)&&Date.now()-Date.parse(t.date)<864e5);if(Uu&&e.length){let t=e.find(i=>Hu(i.item))||e[0];xr.innerHTML=nt("arrival:"+t.id,it("Bell")+"<span>"+(Hu(t.item)?"Watchlist alert":"New bank incident")+"<br><b>"+le(t.item.org)+" \xB7 "+le(ji(t.item))+"</b></span>"+it("ArrowRight"))+ot("dismiss","X","Dismiss"),clearTimeout(J_),J_=setTimeout(()=>xr.replaceChildren(),9e3),ov()}Uu=new Set([...Uu||[],...n.map(t=>t.id)])}function Ro(n,e=[]){if(n){if(clearTimeout(ts),!rn(n)||!Cn[n.c[0]]||be("#detail").open||(Ci(),(It!=="Overview"||!Lt.some(t=>t.id===n.id))&&(It="Overview",$t="Incidents",oi({start:""},!0)),document.fullscreenElement||be("#middle").scrollIntoView({block:"center",behavior:"instant"}),Ei=!1,gt("spin",!1),ra(),gt("fly",n.c[0]),ju))return na(n,e);ts=setTimeout(()=>na(n,e),780)}}function Ci(){clearInterval(Ka),Ka=null;let n=be('[data-a="replay"]');n&&(n.innerHTML=it("Play"),n.dataset.hint="Play timeline",n.setAttribute("aria-label",n.dataset.hint))}function lv(){return gr=!1,On=Lt.filter(n=>n.date&&Cn[n.c[0]]).sort((n,e)=>n.date.localeCompare(e.date)),Ai=0,On.length?'<div class="replay"><div class="transport">'+ot("rewind","Rewind","Rewind")+ot("prevEvent","SkipBack","Previous incident")+ot("replay","Play","Play timeline")+ot("nextEvent","SkipForward","Next incident")+nt("speed",jr+"\xD7","pace","Playback speed")+'</div><input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(On.length-1)+'" value="0"><button data-a="event" id="event">'+le(On[0].date+" \xB7 "+On[0].org)+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay \xD7</button></div>':""}function zu(n){Ai=n,gr=!0;let e=On[n],t=On.slice(0,n+1),i={};for(let r of t)for(let a of r.c)i[a]=(i[a]||0)+1;gt("data",i),gt("recent",new Set(e.c)),gt("banks",{only:!0,pins:new Map(Object.keys(i).map(r=>[r,as(t.filter(a=>a.c.includes(r)).at(-1))+" \xB7 "+Wt(r)]))}),be("#returnLive").hidden=!1,be("#scrub").value=n,be("#event").textContent=e.date+" \xB7 "+e.org,gt("fly",e.c[0]),gt("links",Sv(e))}function BA(){let n=Lt.filter(e=>e.loss||e.records).sort((e,t)=>t.date.localeCompare(e.date));return n.length?'<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident \xB7 estimates may change</small>'+n.map(e=>nt("detail:"+e.id,"<b>"+le(e.org)+"</b><span>"+le([e.loss,e.records].filter(Boolean).join(" \xB7 "))+"</span>"+it("ChevronRight"))).join("")+"</section>":""}function kA(){if(ju)return;let n=be("#hub .metrics strong");if(!n)return;let e=n.textContent,t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/640));n.textContent=e.replace(/[0-9,]+/g,s=>Sn(Math.round(Number(s.replaceAll(",",""))*(1-(1-a)**4)))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}function OA(){let n=be("#summary .big"),e=Lo(Lt);if(ju||!n||!e)return;let t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/550));n.textContent=Sn(Math.round(e*(1-(1-a)**3))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var Jn=()=>en.filter(rn).sort(cs),$u=[["analyst","MessagesSquare","Incident analyst"],["watch","Bookmark","Watchlist"],["groups","Fingerprint","Threat groups"],["finance","Coins","Financial impact"],["compare","CalendarRange","Compare periods"],["console","Terminal","Processing terminal"],["api","Code","Developer API"],["room","MonitorPlay","War room"],["palette","Command","Commands \xB7 \u2318 K"]],zA=$u.filter(([n])=>n!=="analyst").map(([n,e,t])=>ot("hub:"+n,e,t)).join(""),kt=document.createElement("dialog");kt.id="hub";document.body.append(kt);var Uo="",hn=new Set,Zi=[],Qa=[],Po="",li=!1,jr=1,Io,Vu,pn=[],Gu=0,Xi=!1;try{hn=new Set(JSON.parse(localStorage.watchBanks||"[]"))}catch{}var Hu=n=>hn.has("bank|"+n.org)||n.c.some(e=>hn.has("country|"+Wt(e)))||!!Kt(n)&&hn.has("group|"+Kt(n)),Lp=n=>ot("follow:"+encodeURIComponent(n),hn.has(n)?"BookmarkCheck":"Bookmark",(hn.has(n)?"Unfollow ":"Follow ")+n.split("|")[1],hn.has(n)?"on":""),ia=n=>br(n)?.slice(0,10)||"Undated",cv=n=>{let e=Yo[n.id]||Yo[Jn().find(t=>t.org===n.org&&Yo[t.id])?.id];return e?'<img width="30" height="30" class="insignia" src="/marks/'+le(e[0])+'" alt="'+le(n.org)+' site icon">':it("Landmark",21)},Ku=n=>nt("detail:"+n.id,cv(n)+"<span><b>"+le(n.org)+"</b><small>"+le(ia(n)+" \xB7 "+n.cat+" \xB7 "+ji(n))+"</small></span>"+it("ChevronRight"),"case"),Fo=n=>n.map(Ku).join("")||'<p class="muted">No incidents in this selection.</p>',j_=Object.fromEntries($u.map(([n,,e])=>[n,e]));function uv(){let n=Xo(Jn());return nt("hub:index",'<span class="dial" style="--score:'+n.score+'%"><b>'+n.score+"</b></span><span><small>THREAT INDEX</small><strong>"+n.label+"</strong><small>7 days \xB7 Worldwide</small></span>"+it("ChevronRight"),"indexBadge","How the threat index works")}function VA(){let n=Xo(Jn());return uv()+"<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>"+["Frequency \xB7 4 per incident, up to 40","Reach \xB7 5 per country, up to 25","Severity \xB7 5 per disruption, theft or ransomware incident, up to 20","Impact \xB7 5 per quantified monetary or record loss, up to 15"].map((e,t)=>'<div class="split"><span>'+e+"</span><strong>+"+n.factors[t]+"</strong></div>").join("")+"<p>0\u201320 Minimal \xB7 21\u201340 Guarded \xB7 41\u201360 Elevated \xB7 61\u201380 Severe \xB7 81\u2013100 Critical</p><p>"+n.single+" of "+n.week.length+" incidents have only one linked report. Publication delays and missing figures can lower the score.</p>"+Fo(n.week)}function GA(n){let e=Jn().filter(a=>a.org===n.org&&n.org!=="Not available"&&a.c.some(s=>n.c.includes(s))),t=Kt(n),i={E2773:"China \u2194 United States \xB7 ICBC and its affected US operations",E752:"Vietnam \u2194 Philippines \xB7 banks named in the same campaign"}[n.id],r=e.length?e:[n];return'<section class="profile"><div class="line">'+cv(n)+"<b>"+le(n.org)+"</b>"+(n.org==="Not available"?"":Lp("bank|"+n.org))+ot("ask:"+n.id,"MessagesSquare","Ask about this incident")+'</div><div class="tags">'+n.c.map(a=>nt("follow:"+encodeURIComponent("country|"+Wt(a)),it(hn.has("country|"+Wt(a))?"BookmarkCheck":"Bookmark",14)+" "+le(Wt(a)),"chip")).join("")+(t?nt("group:"+encodeURIComponent(t),it("Fingerprint")+" "+le(t),"chip"):"")+(zn[n.c[0]]?nt("city:"+n.c[0],it("MapPin")+" "+le(zn[n.c[0]][0])+" \xB7 capital","chip"):"")+"</div>"+(i?"<small>"+le(i)+"</small>":"")+"<p>"+le(n.impact)+"</p><details><summary>Incident history \xB7 "+r.length+" &nbsp; / &nbsp; Linked reports \xB7 "+r.reduce((a,s)=>a+s.reports.length,0)+"</summary>"+r.map(a=>Ku(a)+a.reports.map(s=>'<div class="ref">'+le(s.date.slice(0,10))+" \xB7 "+mn(s.link,s.source)+"<br>"+le(s.title)+"</div>").join("")).join("")+"</details></section>"}function HA(){let n=Jn(),e=Wo(n);return'<div class="eyebrow">All recorded periods \xB7 Gross figures</div><div class="metrics">'+[["Reported estimates",Mr(e.reported)],["Documented thefts",Mr(e.stolen)],["Returned funds",Mr(e.returned)],["Exact record counts",e.records?Sn(e.records):"Unknown"],["Bank targets",Sn(new Set(n.map(i=>i.org)).size)],["Countries",new Set(n.flatMap(i=>i.c)).size]].map(([i,r])=>"<div><small>"+i+"</small><strong>"+r+"</strong></div>").join("")+"</div><p>Amounts use their original currencies. Initial estimates can change. The theft figure uses the Bangladesh and Cosmos Bank cases. The reported return to the BCCI is separate from frozen funds. No estimates are added to documented thefts. Record totals exclude customer counts.</p>"+Fo(n.filter(i=>i.money||i.recordCount||["E842","E1144"].includes(i.id)))+mn("https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/","Source for the BCCI recovery")}function WA(n){let e=Jn().filter(r=>Kt(r)),t=ea(e.map(Kt));if(!n)return"<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>"+t.map(r=>nt("group:"+encodeURIComponent(r),it("Fingerprint")+"<span><b>"+le(r)+"</b><small>"+e.filter(a=>Kt(a)===r).length+" linked incidents</small></span>"+it("ChevronRight"),"case")).join("");let i=e.filter(r=>Kt(r)===n);return'<div class="line">'+ot("hub:groups","ArrowLeft","All groups")+"<h3>"+le(n)+"</h3>"+Lp("group|"+n)+"</div><p>"+le(sf[n]?"Also referenced as "+sf[n]+" \xB7 ":"")+le(ea(i.flatMap(r=>r.c.map(Wt))).join(", "))+"</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>"+i.map(r=>Ku(r)+"<p>"+le(r.title)+" \xB7 "+le(r.confidence)+"</p>"+mn(of(r),"Evidence")).join("")}function qA(){let n=Jn();return'<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+[...ea(n.filter(t=>t.org!=="Not available").map(t=>"bank|"+t.org)),...ea(n.flatMap(t=>t.c.map(i=>"country|"+Wt(i)))),...ea(n.filter(Kt).map(t=>"group|"+Kt(t)))].filter(t=>!hn.has(t)).map(t=>'<option value="'+le(t)+'">'+le(t.replace("|"," \xB7 "))+"</option>").join("")+"</select>"+ot("addWatch","Plus","Follow selection")+'</div><div class="tags">'+[...hn].map(t=>nt("follow:"+encodeURIComponent(t),le(t.split("|")[1])+" \xD7","chip")).join("")+"</div>"+Fo(n.filter(Hu))}function fv(){let n=Vt.runs||[];return'<div class="line"><div class="eyebrow">Cloudflare \xB7 UTC \xB7 Last 24 checks</div>'+ot("poll","RotateCcw","Refresh log")+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(n.map(e=>"<section><div><time>"+le(e.at.slice(11,19))+"</time> IMPORT &nbsp; "+Number(e.count)+" read \xB7 "+Number(e.added)+" new"+(e.revised!=null?" \xB7 "+e.revised+" revised":"")+"</div>"+(e.events||[]).map(t=>nt("detail:"+t.id,"\u21B3 "+le(t.kind+" \xB7 "+t.org+" \xB7 "+t.count),"link")).join("")+(e.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+le(e.errors.join(" \xB7 "))+"</div>":"")+"</section>").join("")||"Waiting for an import log.")+"</div>"}function XA(){return'<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(n=>"<fieldset><legend>Period "+(n?"B":"A")+'</legend><input aria-label="Start '+n+'" type="date" value="'+es(29+30*n)+'"><input aria-label="End '+n+'" type="date" value="'+es(30*n)+'"><div></div></fieldset>').join("")+'</div><p id="delta"></p>'}function dv(){let n=[];for(let e of kt.querySelectorAll("fieldset")){let[t,i]=[...e.querySelectorAll("input")].map(s=>s.value),r=t&&i&&t<=i,a=Jn().filter(s=>br(s)&&ia(s)>=t&&ia(s)<=i);e.querySelector("div").innerHTML=r?"<strong>"+a.length+" incidents</strong><small>"+new Set(a.flatMap(s=>s.c)).size+" countries \xB7 "+a.filter(s=>s.ai).length+" AI mentions</small>"+Fo(a):"Select a valid range.",n.push(r?a.length:null)}be("#delta").textContent=n.includes(null)?"":"A minus B \xB7 "+(n[0]-n[1])+" incidents"}function YA(){return'<input type="search" id="commands" placeholder="Find a command, bank or country\u2026" aria-label="Find a command"><div id="results"></div>'}function hv(n=""){let e=t=>t.toLowerCase().includes(n.toLowerCase());Ct("#results",[...$u.slice(0,-1),["index","Activity","Threat index"]].filter(t=>e(t[2])).map(([t,i,r])=>nt("hub:"+t,it(i)+" "+r,"case")).join("")+Jn().filter(t=>e(t.org+" "+ji(t))).map(Ku).join(""))}var ZA=()=>"<p>Public feed \xB7 bank incident metadata and source links. Excludes archive text and publisher articles. Cite the original publishers and check reuse permissions.</p><pre>GET /api/v1/incidents?country=IN&amp;limit=5</pre><p>Optional parameters include country (two-letter code), since (YYYY-MM-DD) and limit (1\u2013100, defaults to 50). Results include a global index and matching incident IDs, banks, categories, dates, assessments and source links. Expect HTTP 429 above 60 requests per IP per minute.</p>"+mn("https://bankruptdotexe.xyz/api/v1/incidents","Explore live JSON")+" \xB7 "+mn("https://github.com/Zelvf/bankrupt.exe/blob/main/API.md","API guide");function Yi(n,e=""){if(n==="room")return pv();Ci(),clearTimeout(ts),be("#detail").open&&be("#detail").close(),Oo(),Uo=n,kt.classList.toggle("chatPanel",n==="analyst"),kt.setAttribute("closedby",n==="analyst"?"any":"closerequest"),kt.setAttribute("aria-label",j_[n]||"Bankrupt Threat Index");let t=document.fullscreenElement||document.body;kt.parentElement!==t&&t.append(kt),kt.innerHTML='<div class="line"><h2>'+it($u.find(i=>i[0]===n)?.[1]||"Activity",20)+" "+le(j_[n]||"Bankrupt Threat Index")+"</h2>"+ot("close","X","Close panel")+'</div><section class="inside">'+{index:VA,console:fv,groups:()=>WA(e),watch:qA,finance:HA,compare:XA,palette:YA,api:ZA,analyst:JA}[n]()+"</section>",kt.open||kt.showModal(),kt.scrollTop=0,n==="palette"&&(hv(),be("#commands").focus()),n==="compare"&&dv(),n==="finance"&&kA(),n==="analyst"&&Do()}function $_(n,e){if(n){hn.has(n)?hn.delete(n):hn.add(n);try{localStorage.watchBanks=JSON.stringify([...hn])}catch{}if(kt.open&&Uo==="watch")return Yi("watch");e.classList.contains("chip")?e.querySelector("svg").outerHTML=it(hn.has(n)?"BookmarkCheck":"Bookmark",14):e.outerHTML=Lp(n)}}var Bu=!1;function JA(){return Bu=!!Vt.chatEnabled,`<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${["Daily forecast","Banks attacked this week","Reported losses","Which threat groups?"].map(n=>nt("prompt",n,"chip")).join("")}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident\u2026" aria-label="Incident question" ${Bu?"":'aria-describedby="chatOffline"'}>${ot("submitQuestion","ArrowRight","Send question")}</form>
 ${Bu?"":'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${nt("clearChat","Clear conversation","link")}`}function jA(){be("#discussion")&&(be("#discussion").scrollTop=be("#discussion").scrollHeight)}function Do(){!kt.open||Uo!=="analyst"||(Ct("#discussion",Zi.join("")+(li?"<small>Reading incident evidence\u2026</small>":"")),be("#starters").hidden=!!Zi.length,be('[data-a="clearChat"]').hidden=!Zi.length||li,be("#ask button").disabled=li,be("#question").disabled=li,li||be("#question").focus({preventScroll:!0}),jA())}async function Ap(n,e){if(li||!n.trim())return;let t=Jp(n),i=t?yv():null,{intro:r,found:a}=t?{found:[]}:e?{intro:"Selected incident \xB7 "+ia(e),found:[e]}:$p(Jn(),n,Cn,Qa),s=a.slice(0,6);Qa=s.map(u=>u.id),Zi.push('<p class="question">'+le(n)+"</p>"),li=!0,be("#question").value="",Do();let o="",c="";if(Bu&&Vt.chatEnabled&&(s.length||t&&!i.reason))try{let u=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:n,previous:Po,ids:Qa}),signal:AbortSignal.timeout(35e3)});if(u.ok){let d=await u.json();o=d.answer,t&&d.forecast&&(i=d.forecast)}else c=u.status===429?"Chat rate limit reached. Try again in a minute.":"AI unavailable. Showing linked evidence."}catch{c="AI unavailable. Showing linked evidence."}Po=o&&!t?n:"";let l=t?nt("showForecast","View forecast and data \u2197","link"):s.map((u,d)=>'<div class="source">'+nt("detail:"+u.id,"["+(d+1)+"] "+le(u.org)+" \xB7 "+le(ia(u)),"link")+mn(of(u),"Source")+"</div>"+(o?"":"<small>"+le([u.cat,Kt(u),u.impact,u.loss,u.records].filter(Boolean).join(" \xB7 "))+"</small>")).join("");Zi.push('<div class="answer"><b>'+le(t?QA(i):r)+"</b><p>"+le(o||c)+"</p>"+l+"</div>"),Zi=Zi.slice(-16),li=!1,Do()}kt.onkeydown=n=>{n.target.id==="commands"&&n.key==="Enter"&&(n.preventDefault(),be("#results button")?.click())};kt.onsubmit=n=>{n.preventDefault(),n.target.id==="ask"&&Ap(be("#question").value)};function Qu(){if(!pn.length)return ns();if(Xi)return;let n=pn[Gu++%pn.length];Vu?.();let e=Xo(Jn());gt("spin",!1),gt("fly",n.c[0]),Ct("#roomPanel",'<div class="eyebrow">Monitoring \xB7 '+String((Gu-1)%pn.length+1).padStart(2,"0")+" / "+pn.length+"</div><h2>"+le(n.org)+'</h2><div class="muted">'+le(ji(n)+" \xB7 "+ia(n))+'</div><section class="model"><div id="roomModel"></div></section><strong>'+le(n.cat)+" \xB7 "+le(n.confidence)+"</strong><p>"+le(n.impact)+"</p>"+nt("roomCase:"+n.id,"Inspect report \u2197","link")),Ct("#roomStats","<strong>"+e.score+" / 100</strong> "+e.label+" \xB7 "+e.week.length+" incidents in 7 days \xB7 "+e.places+" countries"),Vu=Gd(be("#roomModel"),as(n)),clearTimeout(Io),Io=setTimeout(()=>{gt("focus",""),gt("spin",!ju),Io=setTimeout(Qu,5500)},8500)}function pv(){if(kt.close(),Ci(),clearTimeout(ts),It!=="Overview"&&ja("Overview"),pn=Lt.filter(n=>n.date&&Cn[n.c[0]]).sort(cs).slice(0,12),!pn.length)return _r("War room","<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>");Gu=0,Xi=!1,Ei=!1,gr=!1,rs(),be("#hero").classList.add("war"),document.body.classList.add("presenting"),Ct("#broadcast",'<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+ot("pauseRoom","Pause","Pause tour")+ot("nextRoom","ArrowRight","Next incident")+ot("endRoom","X","Exit war room")+'</div><aside id="roomPanel"></aside>'),Qu()}function ns(){clearTimeout(Io),Vu?.(),Vu=null,pn=[],be("#hero").classList.remove("war"),document.body.classList.remove("presenting"),Ct("#broadcast",""),gt("spin",!1),gt("focus",De.country),ra()}function mv(){Xi=!Xi,clearTimeout(Io),gt("spin",!1),be('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom",Xi?"Play":"Pause",Xi?"Resume tour":"Pause tour"),Xi||(Gu--,Qu())}function K_(n){if(n)return kt.open&&kt.close(),pn.length&&ns(),na(n)}function Sp(n){On.length&&(Ci(),Ei=!1,gt("spin",!1),ra(),zu(Math.max(0,Math.min(n,On.length-1))))}document.addEventListener("keydown",n=>{if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k")return n.preventDefault(),pn.length&&ns(),be("#drawer").open&&be("#drawer").close(),Yi("palette");if(n.key==="Escape"&&pn.length)return ns();if(!(n.target.matches("input,select,textarea,[contenteditable]")||document.querySelector("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(pn.length){n.key===" "&&(n.preventDefault(),mv());return}n.key==="/"&&(n.preventDefault(),be("#search").focus()),n.key==="w"&&pv(),n.key==="t"&&Yi("console"),n.key==="a"&&Yi("analyst")}});var kn=be("#notifications"),Wu=[],qu=new Set;try{qu=new Set(JSON.parse(localStorage.getItem("bankocalypse.seen")||"[]"))}catch{}function gv(){for(let n of Wu)qu.add(n.id);try{localStorage.setItem("bankocalypse.seen",JSON.stringify([...qu].slice(-200)))}catch{}xv()}function xv(){let n=Wu.filter(t=>!qu.has(t.id)).length,e=be("#alertCount");e.hidden=!n,e.textContent=n||"",be("#bell").setAttribute("aria-label","Notifications"+(n?", "+n+" unread":""))}function $A(){Ct("#dock",zA),Ct("#clock",it("Radio",15)+"<time></time>");let n=()=>be("#clock time").textContent=new Date().toISOString().slice(11,19)+" UTC";n(),setInterval(n,1e3),Ct("#right",'<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+it("Bell",21)+'<span id="alertCount" hidden></span></button>'+ot("export","Download","Export CSV","export")),Ct("footer",nt("method","Data & methodology \xB7 EuRepoC / CC BY-NC 4.0","link")+ot("share","Share2","Copy view link")),kn.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+it("X",18)+'</button></div><div id="alerts"></div>',kn.addEventListener("beforetoggle",e=>{e.newState==="open"&&(Oo(),Kr=!1,Xu(),gv())})}function Xu(){let n=Zp(en,1/0),t=Xp(en.filter(rn),Cn).map(a=>'<div class="signal high">'+it("Activity")+"<span>"+le(a.region)+" \xB7 "+a.recent+" incidents in 48 hours \xB7 prior average "+a.baseline.toFixed(1)+" \xB7 leading type "+le(a.top)+"</span></div>").join("");kn.querySelector("#warnings")||be("#alerts").insertAdjacentHTML("beforebegin",'<div id="warnings"></div>'),Ct("#warnings",t+(hn.size?nt("hub:watch",it("Bookmark",15)+" "+n.filter(a=>Hu(a.item)&&qo(a.item,7)).length+" watchlist incidents \xB7 7 days","watchLink"):"")),Wu=n.slice(0,3),FA(n),Ct("#noticeTools",ot("sound",$a?"Volume2":"VolumeX",$a?"Mute alerts":"Enable alert sound",$a?"on":"")+ot("history",Kr?"Bell":"History",Kr?"Latest three":"Incident history")),kn.querySelector("small").textContent=Kr?"Bank incident history":"Latest 3 bank incidents worldwide";let i=document.activeElement?.dataset.a,r=kn.contains(document.activeElement);Ct("#alerts",(Kr?n:Wu).map(a=>Ep(a,a.date?void 0:"Archive \xB7 "+a.item.date,!0)).join("")||"<p>No bank reports available.</p>"),r&&i&&[...kn.querySelectorAll("[data-a]")].find(a=>a.dataset.a===i)?.focus({preventScroll:!0}),kn.matches(":popover-open")?gv():xv()}async function Bo(){try{let n=await fetch("/api",{headers:{"X-Intel":Vt.intel?.created||"initial"},signal:AbortSignal.timeout(15e3)});if(!n.ok)return;let e=await n.json(),t=e?.forecast?.from!==Vt.forecast?.from||e?.forecast?.reason!==Vt.forecast?.reason;if(e?.unchanged&&(Vt.runs=e.runs,Vt.chatEnabled=e.chatEnabled,Vt.forecast=e.forecast),e?.unchanged&&t&&It==="Outlook"&&No(),e?.runs&&kt.open&&Uo==="console"&&(Vt.runs=e.runs,Ct("#hub .inside",fv())),!e||e.unchanged){It==="Overview"&&!Ka&&!pn.length&&!gr&&rs();return}let i=t||e.intel?.created!==Vt.intel?.created||["rows","posts","withdrawn"].some(r=>JSON.stringify(e[r])!==JSON.stringify(Vt[r]));Vt=e;try{localStorage.desk=JSON.stringify(e)}catch{}i?(sv(),ko(!1),pn.length&&(pn=Lt.filter(r=>r.date&&Cn[r.c[0]]).sort(cs).slice(0,12))):It==="Overview"&&!gr&&rs()}catch{}}function oi(n,e=!1){De={...e?{start:Qr}:De,...n},Zn=0,ko()}var Mp;function ko(n=!0){if(Ci(),clearTimeout(ts),Lt=Tp(De),Ji=Ou("country"),n){let a=new URLSearchParams({...De,view:It,metric:$t});history.replaceState(null,"","?"+a)}Ct("#nav",bp.map((a,s)=>ot("go:"+a,["Landmark","Shield","ChartNoAxesCombined","BrainCircuit","Newspaper","Telescope"][s],a,It===a?"active":"")).join(""));let e=It==="Overview",t=De.start===Qr&&!De.end?"AI era":!De.start&&!De.end?"All time":De.start===es(6)&&!De.end?"Last 7 days":De.start===es(29)&&!De.end?"Last 30 days":"Custom dates",i=(a,s,o)=>ot(a,s,o,"pill"),r=Object.keys(mr).filter(a=>De[a]);if((document.activeElement!==be("#search")||!be("#search"))&&Ct("#toolbar",`<label class="field">${it("Search",19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${e?"Search banks or countries\u2026":"Search incidents or countries\u2026"}" value="${le(De.q)}"></label>`+i("dates","CalendarDays",t)+ot("alltime","AllTime",t==="All time"?"AI era":"All time",t==="All time"?"on":"")+i("country","Earth",De.country?Wt(De.country):"All locations")+i("cat","Layers",De.cat||"Attack types")+(e?ot("banklist","Landmark","Browse 3D banks"):ot("banks","Landmark",De.banks?"Show all sectors":"Banks only",De.banks?"on":""))+ot("filters","SlidersHorizontal","Filters","solid",'<b class="badge">'+(r.length+(De.start||De.end?1:0)+(De.banks&&!e?1:0))+"</b>")),Ct("#chips",(!e&&De.banks?nt("banks","Banks \xD7")+nt("banklist",it("Landmark")+" Browse 3D banks"):"")+[...r,...De.q?["q"]:[],...t==="Custom dates"?["dates"]:[]].map(a=>nt("remove:"+a,le(a==="country"?Wt(De.country):a==="dates"?(De.start||"Any")+" \u2013 "+(De.end||pr()):De[a])+" \xD7")).join("")+(r.length||De.q||t==="Custom dates"?nt("reset","Reset view"):"")),be("#hero").hidden=be("#below").hidden=!e,be("#page").hidden=e,e){rs(),Mp!==De.country&&(Mp=De.country,gt("focus",Mp));let a=De.country?Wt(De.country):De.region||"Bank incidents";Ct("#summary",`<div class="eyebrow">${it("Activity",16)} Bank observatory</div><h1>${le(a)}</h1><div class="big">${Sn(Lo(Lt))}</div><div class="dim">${$t==="Reports"?"Linked reports":"Reported incidents"}</div><div class="stats">${nt("country","<b>"+Object.keys(Ji).length+"</b>"+it("Earth",15)+"Countries")}${nt("banklist","<b>"+Object.keys(Ou("org")).length+"</b>"+it("Landmark",15)+"Targets")}</div>`+nt("method",it("Info",14)+" "+(t==="AI era"?"Since 30 Nov 2022 \xB7 AI era":"Selected coverage")+"<br>Public reports \xB7 Coverage varies","note")+`<div class="legend"><div class="eyebrow">${$t} per country</div><div class="scale"></div><div class="line"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div></div>`),OA(),Ct(".legend",uv());let s=new Set,o=Lt.filter(l=>l.coverage==="Feed"&&l.reports.length).map(l=>({...l.reports[0],update:l.reports[0].date!==en.find(u=>u.id===l.id)?.reports.at(-1)?.date,item:l,id:l.id})).sort((l,u)=>u.date.localeCompare(l.date)).slice(0,4);for(let l of o)s.add(l.id);let c=o.map(l=>Ep(l)).concat([...Lt].filter(l=>!s.has(l.id)).sort((l,u)=>u.date.localeCompare(l.date)).slice(0,4-o.length).map(l=>Ep({title:l.title,id:l.id,item:l},l.date)));Ct("#latest",'<div class="line"><h2>Latest bank reports</h2></div>'+(c.length?c.join(""):ta())+nt("allbanks",it("ArrowRight",19),"more","View all bank incidents")),Ct("#below",Lt.length?av()+BA()+_v():ta()),ra(),be("#replaySlot").innerHTML=lv()}else No()}function Ep(n,e,t=!1){let i=!t&&De.country&&n.item?.c.includes(De.country)?De.country:n.item?.c[0];return nt(n.id?"detail:"+n.id:"news:"+Zu.indexOf(n),"<strong>"+(n.item&&rn(n.item)?it("Landmark",15)+" ":"")+le(n.title)+'</strong><div class="meta">'+(i?NA(i)+" "+le(Wt(i)):n.item?"Unlocated":le(n.source?.includes("Bluesky")?"Bluesky post":n.source||"Unlocated"))+" "+(n.update?'<span class="tag">Update</span>':Yu(n.item))+" "+(n.date?Ju(n.date):"<small>"+le(e||"Undated")+"</small>")+"</div>","report")}var Yu=n=>'<span class="tag '+(n?.confidence||"")+'">'+(n?.confidence||"News")+"</span>",ta=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+nt("clear","Show all time","pill")+"</div>";function ra(){Ct("#tools",ot("world","Earth","World \xB7 reset camera and location")+ot("plus","Plus","Zoom in")+ot("minus","Minus","Zoom out")+ot("spin","Rotate3d","Toggle rotation",Ei?"on":"")+ot("full","Maximize","Full screen")),Ct("#modes",["Signals \xB7 solar lighting","Terrain","Satellite \xB7 solar lighting","Wireframe","Incident heatmap","Night lights"].map((n,e)=>ot("mode:"+e,["Activity","Mountain","Satellite","Grid3X3","Flame","Moon"][e],n,Pp===e?"on":"")).join(""))}function KA(n){let[e,t]=rv(Ou(n))[0]||[],i=Lo(Lt);return t?nt("drill:"+n+"="+e,it("Sparkles",20)+'<span class="eyebrow">Key insight</span><span><b>'+le(n==="country"?Wt(e):e)+"</b> accounts for "+Sn(t)+" of "+Sn(i)+" "+$t.toLowerCase()+" ("+Math.round(t/i*100)+"%) in this selection. "+(i<20?"Small sample.":n==="sector"?"Public reporting can favor regulated sectors.":"This reflects coverage, not risk.")+"</span>"+it("ArrowRight"),"strip"):""}function _v(){let n=Lo(Lt),e=(f,h)=>'<div class="card"><h2>'+f+"</h2><small>"+Sn(n)+" "+$t.toLowerCase()+" \xB7 "+le(De.start||"All time")+" \u2013 "+le(De.end||pr())+"</small>"+h+"</div>";function t(f){let h=rv(Ou(f)).slice(0,6);return h.map(([p,v])=>{let g=f==="country"?Wt(p):p;return nt(f==="org"?"target:"+encodeURIComponent(p):"set:"+f+"="+p,"<span>"+le(g)+'</span><div><i style="width:'+v/h[0][1]*100+'%"></i></div><small>'+Sn(v)+"</small>","bar",g+" \xB7 "+v+" / "+n)}).join("")||"<p>No country identified.</p>"}let i=Lt.flatMap(f=>$t==="Reports"?f.reports.map(h=>h.date.slice(0,10)):[f.date]).filter(Boolean).sort(),r=De.start||i[0]||pr(),a=De.end||pr(),s=(Date.parse(a)-Date.parse(r))/26298e5,o=s>60?4:s>1.5?7:10,c={};for(let f of i)c[f.slice(0,o)]=(c[f.slice(0,o)]||0)+1;let l=new Date(r.slice(0,o)),u="",d=Math.max(1,...Object.values(c));for(let f=0;f<80&&l<=new Date(a);f++){let h=Co(l).slice(0,o),p=Co(l),v=c[h];o===4?l.setUTCFullYear(l.getUTCFullYear()+1):o===7?l.setUTCMonth(l.getUTCMonth()+1):l.setUTCDate(l.getUTCDate()+1);let g=Co(+l-864e5);u+=v?nt("range:"+(p<r?r:p)+"="+(g>a?a:g),'<i style="height:'+Math.max(2,v/d*100)+'%"></i>',"column",h+" \xB7 "+v):'<button disabled class="column" title="'+h+' \xB7 No data"></button>'}return'<div class="grid">'+e($t+" over time",'<div class="chart">'+u+'</div><div class="line"><small>'+le(r)+"</small><small>"+le(a)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+e("Top countries",t("country"))+(It==="Overview"?e("Top bank targets",t("org")):e("Top sectors",t("sector")))+e("Attack types",t("cat"))+e("Actor types",t("actor"))+e("Reported AI involvement",'<div class="big">'+Lo(Lt.filter(f=>f.ai))+"</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>"+nt("set:ai=Explicit","See evidence \u2192","link"))+"</div>"}var mn=(n,e)=>{try{let t=new URL(n);if(t.protocol==="https:"&&!t.username&&!t.password)return'<a target="_blank" rel="noopener noreferrer" href="'+le(t.href)+'">'+le(e||t.hostname)+" \u2197</a>"}catch{}return""},is=n=>new Date(n+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),vv=n=>is(n.from)+" \u2013 "+is(n.through)+" "+n.through.slice(0,4)+" UTC",yv=()=>Vt.forecast?.from===pr()?Vt.forecast:{reason:"Waiting for the latest worldwide data."};function QA(n){return n.reason?n.reason:"Worldwide \xB7 "+is(n.from)+" UTC \xB7 Today\u2019s projected pace is "+n.daily.toFixed(1)+" newly reported banking incidents per day. At that pace, about "+n.estimate+" would be reported over seven days ("+vv(n)+"). Reporting volume only \xB7 provisional."}function Q_(n){let e=n.history||[];return'<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(e.length?"<table><thead><tr><th>Day \xB7 UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+is(t.date)+"</td><td>"+t.estimate.toFixed(1)+"</td><td>"+(t.observed??"No coverage")+"</td></tr>").join("")+"</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>":"<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>")+"</details>"}function eE(){let n=yv();if(n.reason)return'<section class="card forecast"><div class="eyebrow">Worldwide \xB7 Daily forecast</div><p>'+le(n.reason)+"</p>"+Q_(n)+"</section>";let e=new Set(n.incidentIds),t=Jn().filter(s=>s.coverage==="Feed"&&e.has(s.id)),i=Math.max(...n.days.map(s=>s.count)),r=n.days.map(s=>`<div title="${le(s.date)} \xB7 ${s.count} first reports"><b>${s.count}</b><i style="height:${Math.max(2,86*s.count/i)}px"></i><small>${is(s.date)}${s.active?"":"*"}</small></div>`).join(""),a=n.meanAbsoluteError===null?"There are too few comparable weeks to measure typical error.":"Across "+n.comparisons+" historical comparisons, the average absolute error was "+n.meanAbsoluteError+" incidents per week. This uses today\u2019s snapshot and may include late reports.";return`<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${it("Telescope")} Worldwide \xB7 Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today \xB7 ${is(n.from)}</small><div class="fcNumber">${n.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">\u2248 ${n.estimate}</div></div></div>
 <small>${vv(n)} \xB7 Includes today</small>
 <p>Today\u2019s estimate is the average daily count from the last seven complete days. Reports can arrive late or in batches.</p>
 <div class="fcAction">${nt("explainForecast",it("MessagesSquare")+" Explain forecast","fcAsk")}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${r}</div>
 <small>${n.coverage} of 7 days with feed articles \xB7 UTC${n.coverage<7?" \xB7 * No new feed articles":""}</small></div></div>
 <div class="fcFoot"><div><strong>How much does one day change the estimate?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${n.omitBusiest}</b> without the busiest day and <b>${n.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${a} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 ${Q_(n)}
 <details><summary>Review supporting incidents (${t.length})</summary>${Fo(t)}</details>
 </section>`}var tE=`<div class="card bodycopy"><div class="eyebrow">Scenarios \xB7 outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`;function nE(n){if(n.origin==="filing")return"Regulatory disclosure. The filing alone does not establish a direct attack against the bank.";if(n.normalized)return"Automated summary \xB7 "+n.normalized+" \xB7 source language "+n.lang;if(n.id==="E3830")return"A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.";if(n.item)return n.item.impact;let e=n.title.toLowerCase();return/sentenc|prison|extradit|plead|convict/.test(e)?"A legal development is being tracked separately from the underlying activity. No additional incident is counted.":/patch|vulnerabilit|zero.day|flaw/.test(e)?"Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.":/breach|ransomware|cyberattack|attack|theft/.test(e)?"The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.":"Security news from "+n.source+". The newsroom has not linked this item to a distinct incident."}function No(){let n="",e="",t=Lt;if(It==="Analytics"&&(e=["Incidents","Reports"].map(i=>ot("metric:"+i,i==="Incidents"?"Shield":"Newspaper",i,$t===i?"on":"")).join(""),n=av()+"<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>"+(t.length?_v():ta())),It==="Insights"&&(n=t.length?["country","sector","cat","actor"].map(i=>KA(i)+"<br>").join("")+"<p>Base period "+le(De.start||"All time")+" through "+le(De.end||pr())+". See Analytics for worldwide bank activity over comparable time windows.</p>":ta()),It==="Outlook"&&(n=eE()+tE),It==="Incidents"||It==="News"){let i=It==="News";i?(e=ot("articles","Newspaper","Articles",qi?"":"on")+ot("posts","Radio","Social posts",qi?"on":""),t=qi?(Vt.posts||[]).map(r=>({...r,article:ku.find(a=>a.link===r.link)})).filter(r=>r.article):ku,n="<p>"+(qi?"Publisher posts on Bluesky \xB7 same-source links provide context, not independent corroboration.":"Chronological coverage includes unclassified news. Automated incidents are provisional. Several headlines can refer to one incident.")+"</p>"):(e='<select id="sort" aria-label="Sort incidents">'+["Newest","Oldest","Organization"].map(r=>"<option "+(Fu===r?"selected":"")+">"+r+"</option>").join("")+"</select>",t=[...Lt].sort((r,a)=>Fu==="Organization"?r.org.localeCompare(a.org):Fu==="Newest"?a.date.localeCompare(r.date):r.date.localeCompare(a.date)),n="<p>Archive start dates \xB7 feed publication dates \xB7 "+Sn(t.length)+" incidents</p>"),Zn=Math.min(Zn,Math.max(0,Math.ceil(t.length/12)-1)),n+='<div class="card" style="margin-top:18px">'+t.slice(Zn*12,Zn*12+12).map(r=>{if(!i)return nt("detail:"+r.id,"<small>"+le(r.date||"Undated")+"</small><span>"+le(r.title)+'</span><span class="dim">'+le(r.c.length>1?r.c.length+" countries":ji(r))+"</span><span>"+Yu(r)+"</span>"+it("ChevronRight"),"listrow");let a=r.article||r;return'<article class="story"><div class="meta">'+le(qi?"@bleepingcomputer.com":a.source)+" \xB7 "+Ju(r.date)+" "+Yu(a.item)+"</div><h2>"+le(a.title)+"</h2><p>"+le(nE(a))+"</p>"+mn(r.url||r.link,qi?"View post":"Read source")+(qi?mn(a.link,"Related article"):"")+(a.id?nt("detail:"+a.id,"Incident details","link"):"")+"</article>"}).join("")+(t.length?'<div class="line" style="margin-top:20px">'+(Zn?ot("prev","ArrowLeft","Previous"):"<span></span>")+"<small>Page "+(Zn+1)+" / "+Math.ceil(t.length/12)+"</small>"+(t.length>12*(Zn+1)?ot("next","ArrowRight","Next"):"<span></span>")+"</div>":ta())+"</div>"}Ct("#page",'<div class="line sectionTitle"><h1>'+It+'</h1><div class="controls">'+e+"</div></div>"+n)}function _r(n,e,t=!1){let i=be(t?"#drawer":"#detail");document.fullscreenElement&&!document.fullscreenElement.contains(i)&&document.fullscreenElement.append(i),i.innerHTML='<div class="line"><h2>'+le(n)+"</h2>"+nt("close",it("X",22),"","Close")+"</div>"+e,i.open||i.showModal(),i.scrollTop=0}function Sv(n){return{E2773:[["CN","US"]],E752:[["VN","PH"]]}[n.id]||[]}function rs(){if(It!=="Overview")return;gt("data",Ji),gt("links",Lt.flatMap(Sv)),gt("recent",new Set(Lt.filter(e=>e.coverage==="Feed"&&e.reports.length&&Date.now()-Date.parse(en.find(t=>t.id===e.id)?.reports.at(-1)?.date)<864e5).flatMap(e=>e.c)));let n=new Map;for(let e of Lt.filter(rn).sort((t,i)=>i.date.localeCompare(t.date)))for(let t of e.c)Ji[t]&&(n.has(t)||n.set(t,[]),n.get(t).push(e));gt("banks",{only:!0,pins:new Map([...n].map(([e,t])=>[e,as(t[0])+" \xB7 "+Wt(e)+" \xB7 Open 3D bank"]))})}function iE(n){let e=Lt.filter(t=>rn(t)&&(!n||t.c.includes(n))).sort((t,i)=>i.date.localeCompare(t.date));if(e.length===1)return na(e[0]);_r(n?"Banks \xB7 "+Wt(n):"Bank incidents",e.length?'<div class="options">'+e.map(t=>nt("detail:"+t.id,it("Landmark")+" "+le(as(t))+"<br><small>"+le(t.date)+" \xB7 "+le(ji(t))+"</small>")).join("")+"</div>":ta())}function as(n){return n.org&&n.org!=="Not available"?n.org.replace(/ and other institutions$/i,""):n.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||"Bank"}var Cp;function Mv(){Cp?.(),Cp=null,be("#detail").classList.remove("bankDialog")}be("#detail").addEventListener("close",()=>{be("#detail").classList.contains("bankDialog")&&gt("focus",De.country),Mv()});function na(n,e=[]){if(!n)return;clearTimeout(ts),Mv();let t=n.coverage==="Archive",i=rn(n)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[["left","ArrowLeft","Rotate left"],["right","ArrowRight","Rotate right"],["in","Plus","Zoom in"],["out","Minus","Zoom out"],["reset","RotateCcw","Reset view"]].map(([s,o,c])=>'<button data-bank="'+s+'" data-hint="'+c+'" aria-label="'+c+'" class="tool">'+it(o)+"</button>").join("")+"</div></section>":"",r=e.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+e.map(s=>'<option value="'+le(s.id)+'" '+(s.id===n.id?"selected":"")+">"+le(as(s))+" \xB7 "+le(s.date)+"</option>").join("")+"</select></label>":"",a=i?'<aside class="hud"><div class="eyebrow">'+it("Landmark")+" "+le(n.c[0]||"\u2014")+"</div><h3>"+le(n.org)+"</h3>"+[n.cat,n.date,n.confidence,n.loss,n.records].filter(Boolean).map(s=>"<div>"+le(s)+"</div>").join("")+"</aside>":"";_r(n.title,(i?'<div class="scene">'+i+a+"</div>":"")+r+(i?GA(n):"")+'<div class="bodycopy">'+Yu(n)+" <small>"+n.id+"</small>"+(i?"":"<p>"+le(n.impact)+"</p>")+"<dl>"+Object.entries({Organization:n.org,Country:ji(n),Precision:n.c.length?"Country only":"Unknown",Sector:n.sector,Category:n.cat,Actor:n.actor,Motive:n.motive,"Start date":t&&!n.published?n.date:"",Reported:n.reports[0]?.date||n.published||"","Named group":Kt(n),Publishers:n.publishers,Assessment:n.evidence,"AI evidence":n.ai||"No explicit evidence coded","Loss / recovery":n.loss,"Affected records":n.records,Retrieved:n.reports[0]?.seen}).map(([s,o])=>"<dt>"+s+"</dt><dd>"+le(o||"Not established")+"</dd>").join("")+"</dl><h3>Sources</h3>"+n.reports.map(s=>"<p>"+mn(s.link,s.source)+" \xB7 "+Ju(s.date)+"<br><small>"+le(s.normalized?s.normalized+" \xB7 "+s.title:s.title)+"</small></p>").join("")+n.links.map(s=>"<p>"+mn(s)+"</p>").join("")+(n.id.startsWith("E")?mn("https://zenodo.org/records/14965395","EuRepoC \xB7 "+n.id):"")+"</div>"),r&&(be("#chooseBank").onchange=s=>na(e.find(o=>o.id===s.target.value),e)),i&&(be("#detail").classList.add("bankDialog"),Cp=Gd(be("#bank"),as(n)))}var rE=`<div class="bodycopy"><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker\u2019s location.</p><p>Bank models are illustrative. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or \u2318/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${mn("https://openai.com/index/chatgpt/","ChatGPT")}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates refer to incident starts. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. The archive uses recorded start dates, which may be approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${mn("https://zenodo.org/records/14965395","EuRepoC Global Dataset v1.3.2")} by Zettl-Schabath et al. covers politically relevant incidents in 2000\u20132024. Adapted, shortened and regrouped under ${mn("https://creativecommons.org/licenses/by-nc/4.0/","CC BY-NC 4.0")}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company\u2019s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat uses absolute counts and four fixed bands. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. Automated incidents appear on import without manual review. They use named targets and headline cues and can contain errors. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography \xB7 Natural Earth via world-atlas, ${mn("https://github.com/mledoze/countries","world-countries (ODbL)")}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`;function bv(n){return n==="country"?["??",...Object.keys(Cn).sort((e,t)=>Wt(e).localeCompare(Wt(t)))]:n==="region"?ea(Object.values(Cn).map(e=>e[1])):n==="ai"?["Explicit","No evidence coded"]:ea((It==="Overview"?en.filter(rn):en).map(e=>e[n]))}var wv=(n,e)=>n==="country"?Wt(e):e;function Tv(n){let e=bv(n);_r(mr[n],'<input type="search" id="find" placeholder="Find '+mr[n].toLowerCase()+'" aria-label="Find option"><div class="options">'+nt("set:"+n+"=","All "+(n==="country"?"locations":mr[n].toLowerCase()+"s"))+e.map(t=>nt(n==="org"?"target:"+encodeURIComponent(t):"set:"+n+"="+t,le(wv(n,t))+(n==="country"?" \xB7 "+(t==="??"?Lt.filter(i=>!i.c.length).length:Ji[t]||0):""))).join("")+"</div>",!0),be("#find").oninput=t=>document.querySelectorAll(".options button").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(t.target.value.toLowerCase()))}function aE(){let n=Object.entries(mr).map(([i,r])=>"<label>"+r+'<select name="'+i+'"><option value="">All</option>'+bv(i).map(a=>'<option value="'+le(a)+'" '+(De[i]===a?"selected":"")+">"+le(wv(i,a))+"</option>").join("")+"</select></label>");_r("Filters",'<form id="form"><div class="controls">'+[["era","AI era"],["all","All time"],["week","7 days"],["month","30 days"]].map(([i,r])=>'<button type="button" data-a="preset:'+i+'">'+r+"</button>").join("")+'</div><p class="note">AI era starts with ChatGPT\u2019s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+["start","end"].map(i=>"<label>"+i.toUpperCase()+' \xB7 UTC<input type="date" name="'+i+'" min="1900-01-01" max="'+pr()+'" value="'+le(De[i])+'"></label>').join("")+"</div>"+n.join("")+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',!0);let e=be("#form"),t=()=>({...De,...Object.fromEntries(new FormData(e))});e.oninput=()=>{let i=t(),r=i.start&&i.end&&i.start>i.end;be("#apply").disabled=!!r;let a=Tp(i);be("#apply").textContent=r?"Check dates":"Show "+Sn(It==="News"?ku.length:a.length)+" "+(It==="News"?"stories":"incidents"),Tp(De)},e.onsubmit=i=>{i.preventDefault(),be("#drawer").close(),oi(t())},e.oninput()}function sE(){let n=Lt.flatMap(i=>($t==="Reports"?i.reports:[null]).map(r=>({id:i.id,title:r?.title||i.title,organization:i.org,countries:ji(i),sector:i.sector,category:i.cat,actor:i.actor,motive:i.motive,confidence:i.confidence,evidence:i.evidence,impact:i.impact,ai:i.ai,loss:i.loss,records:i.records,start:i.coverage==="Archive"&&!i.published?i.date:"",published:i.published||r?.date||i.reports.map(a=>a.date).join(" | "),retrieved:r?.seen||i.reports.map(a=>a.seen).join(" | "),references:r?.link||[...i.links,...i.reports.map(a=>a.link)].join(" | "),source:i.id.startsWith("H")?"Primary reference":i.coverage==="Archive"?"EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395":"Press"})));if(!n.length)return _r("Export",ta());let e=i=>'"'+String(i??"").replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"',t=document.createElement("a");t.href=URL.createObjectURL(new Blob(["\uFEFF"+[Object.keys(n[0]),...n.map(Object.values)].map(i=>i.map(e).join(",")).join(`\r
`)],{type:"text/csv"})),t.download="Bankrupt.exe-"+$t+"-"+pr()+".csv",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}function oE(n,e=!1){if(gr){let t=On.slice(0,Ai+1).reverse().filter(i=>i.c.includes(n));return t.length?Ro(t[0],t):void 0}if(e||n!=="list"&&Ji[n]){let t=Lt.filter(i=>rn(i)&&i.c.includes(n)).sort((i,r)=>r.date.localeCompare(i.date));if(t.length)return Ro(t[0],t)}return Rp(n)}function Rp(n){if(n==="list")return Tv("country");Ei=!1,gt("spin",!1),oi({country:n,region:""})}function ja(n){It=n,Zn=0,ko(),window.scrollTo(0,0)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;if(e.dataset.go)return ja(e.dataset.go);if(!e.dataset.a)return;let[t,i]=e.dataset.a.split(":"),[r,a]=(i||"").split("=");if(t==="showForecast")return kt.close(),pn.length&&ns(),ja("Outlook");if(t==="explainForecast")return Yi("analyst"),li?void 0:Ap("Explain today\u2019s daily forecast");if(t==="hub")return kn.matches(":popover-open")&&kn.hidePopover(),Yi(i);if(t==="follow")return $_(decodeURIComponent(i),e);if(t==="addWatch")return $_(be("#watchPick").value,e);if(t==="group")return Yi("groups",decodeURIComponent(i));if(t==="poll")return Bo().then(()=>{kt.open&&Uo==="console"&&Yi("console")});if(t==="detail"&&kt.contains(e))return K_(en.find(s=>s.id===i));if(t==="prompt")return n.preventDefault(),li?void 0:(Po="",Qa=[],Ap(e.textContent));if(t==="clearChat"){li||(Zi=[],Qa=[],Po="",Do());return}if(t==="ask"){let s=en.find(o=>o.id===i);Yi("analyst"),Qa=[i],Po="",be("#question").placeholder="Ask about "+s.org,Zi.push("<small>Selected \xB7 "+le(s.org)+" \xB7 "+le(ia(s))+"</small>"),Do();return}if(t==="city"){be("#detail").close(),It!=="Overview"&&ja("Overview"),Ei=!1,gt("spin",!1),be("#middle").scrollIntoView({block:"center"}),setTimeout(()=>gt("capital",i),120);return}if(t==="leaveReplay"){Ci(),gr=!1,rs(),gt("focus",De.country),be("#replaySlot").innerHTML=lv();return}if(t==="prevEvent")return Sp(Ai-1);if(t==="nextEvent")return Sp(Ai+1);if(t==="rewind")return Sp(0);if(t==="speed"){let s=!!Ka;Ci(),jr=jr===1?2:jr===2?4:jr===4?.5:1,e.textContent=jr+"\xD7",s&&be('[data-a="replay"]').click();return}if(t==="pauseRoom")return mv();if(t==="nextRoom")return Xi&&(Xi=!1,be('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom","Pause","Pause tour")),Qu();if(t==="endRoom")return ns();if(t==="roomCase")return K_(en.find(s=>s.id===i));if(t==="target")return be("#search").value=decodeURIComponent(i),oi({q:decodeURIComponent(i)});if(t==="history"){Kr=!Kr,Xu(),kn.scrollTop=0;return}if(t==="sound"){$r??=new AudioContext,$r.resume(),$a=!$a,ov(),Xu();return}if(t==="dismiss")return xr.replaceChildren();if(t==="arrival")return xr.replaceChildren(),Ro(en.find(s=>s.id===i));if(t==="event")return Ro(On[Ai]);if(t==="replay"){if(Ka)return Ci();Ei=!1,gt("spin",!1),ra(),zu(Ai===On.length-1?0:Ai),e.innerHTML=it("Pause"),e.dataset.hint="Pause timeline",e.setAttribute("aria-label",e.dataset.hint),Ka=setInterval(()=>{if(Ai>=On.length-1)return Ci();zu(Ai+1)},2300/jr);return}if(t==="banks")return oi({banks:De.banks?"":"1"});if(t==="allbanks")return De.banks="1",ja("Incidents");if(t==="banklist")return iE();if(t==="close")return e.closest("dialog").close();if(t==="go")return i==="News"&&(qi=!1),ja(i);if(t==="set"||t==="drill"){be("#drawer").close(),t==="drill"&&(It==="Overview"&&(De.banks="1"),It="Incidents"),r==="country"?Rp(a):oi({[r]:a}),t==="drill"&&scrollTo(0,0);return}if(t==="range")return oi({start:r,end:a});if(t==="remove")return oi(i==="dates"?{start:"",end:""}:{[i]:""});if(t==="reset"||t==="clear")return document.querySelectorAll("dialog").forEach(s=>s.close()),$t="Incidents",oi({start:t==="clear"?"":Qr},!0);if(kn.contains(e)&&kn.hidePopover(),t==="detail")return(kn.contains(e)||e.closest("#latest")?Ro:na)(en.find(s=>s.id===i));if(t==="news"){let s=Zu[i];return _r(s.title,"<p>"+le(s.source)+" \xB7 "+Ju(s.date)+"</p><br>"+mn(s.link,"Open original report")+"<p>News only \xB7 no distinct incident identified</p>")}if(t==="alltime")return oi({start:De.start||De.end?"":Qr,end:""});if(t==="filters"||t==="dates")return aE();if(t==="preset"){let s=be("#form");return s.elements.start.value={era:Qr,all:"",week:es(6),month:es(29)}[i],s.elements.end.value="",s.oninput()}if(mr[t])return Tv(t);if(t==="method")return _r("Coverage & methodology",rE);if(t==="share")return navigator.clipboard.writeText(location.href).then(()=>{Ct("#toast","View link copied"),setTimeout(()=>Ct("#toast",""),2200)});if(t==="export")return sE();if(t==="next"||t==="prev"){Zn+=t==="next"?1:-1,No(),scrollTo(0,0);return}if(t==="articles"||t==="posts"){qi=t==="posts",Zn=0,No();return}if(t==="metric")return $t=i,ko();if(t==="world"){gr=!1,Rp(""),gt("focus","");return}if((t==="plus"||t==="minus")&&gt("zoom",t==="plus"?1.3:1/1.3),t==="spin"&&gt("spin",Ei=!Ei),t==="full")return be("#hero").requestFullscreen?document.fullscreenElement?document.exitFullscreen():be("#hero").requestFullscreen():be("#hero").classList.toggle("expanded");t==="mode"&&gt("mode",Pp=+i),["mode","spin"].includes(t)&&(ra(),document.querySelector('[data-a="'+e.dataset.a+'"]')?.focus({preventScroll:!0}))};document.oninput=n=>{if(n.target.id==="commands")return hv(n.target.value);if(n.target.closest("#periods"))return dv();if(n.target.id==="scrub")return Ci(),Ei=!1,gt("spin",!1),ra(),zu(+n.target.value);n.target.id==="search"&&oi({q:n.target.value})};document.onchange=n=>{n.target.id==="sort"&&(Fu=n.target.value,Zn=0,No())};var ev;function lE(){clearInterval(ev);let n=be("#stars"),e=n.getContext("2d");if(n.width=n.clientWidth,n.height=n.clientHeight,!n.width)return;let t="01\u30E1\u30A2\u30B9\u30AB\u30CF\u30BF\u30DF\u30ED\u30E6\u30CB\u30C4\u30CA\u30C6\u30A2\u30A4\u30B5\u30F2\u30AD\u30E8\u30B7\u30EF\u30D5\u30E90123456789",i=Array.from({length:Math.floor(n.width/21)},(a,s)=>({x:s*21,y:Math.random()*(n.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}));e.font="12px monospace";function r(){if(!document.hidden){e.clearRect(0,0,n.width,n.height);for(let a of i){a.y=(a.y+a.v)%(n.height+500);for(let s=0;s<28;s++){let o=a.y-s*16;o<0||o>n.height||(e.globalAlpha=(s===0?1.45:1-s/28)*a.a,e.fillStyle=s?"#16fb76":"#94ffba",e.fillText(t[Math.abs((a.x*73+s*41+Math.floor(a.y/160)*53)%t.length)],a.x,o))}}}}r(),matchMedia("(prefers-reduced-motion: reduce)").matches||(ev=setInterval(r,42))}var si=document.createElement("div");si.id="hint";si.hidden=!0;function Oo(){si.hidden=!0}function Av(n){let e=n.target.closest("[data-hint]");if(!e||n.pointerType==="touch")return Oo();let t=e.closest("dialog")||document.fullscreenElement||document.body;si.parentNode!==t&&t.append(si),si.textContent=e.dataset.hint,si.hidden=!1;let i=e.getBoundingClientRect();si.style.left=Math.max(6,Math.min(innerWidth-si.offsetWidth-6,i.left+(i.width-si.offsetWidth)/2))+"px",si.style.top=(i.bottom+46<innerHeight?i.bottom+7:i.top-39)+"px"}document.addEventListener("pointerover",Av);document.addEventListener("focusin",Av);for(let n of["scroll","pointerout","focusout","pointerdown","keydown"])document.addEventListener(n,Oo,!0);async function cE(){[Cn,Ip,iv]=await Promise.all(["countries","archive","seed"].map(n=>DA("/"+n+".json")));try{Vt=JSON.parse(localStorage.desk||"{}")}catch{}$A(),sv(),ko(),Bo(),new ResizeObserver(lE).observe(be("#hero")),gt=await Px(be("#globe"),Cn,oE,(n,e)=>{let t=be("#tip");t.hidden=!n,n&&(t.textContent=Wt(n)+" \xB7 "+(Ji[n]||0)+" "+(Ji[n]===1?$t.slice(0,-1):$t).toLowerCase()+(Ji[n]?" \xB7 3D":""),t.style.left=Math.min(innerWidth-t.offsetWidth-6,e.clientX+12)+"px",t.style.top=e.clientY+16+"px")}),rs(),gt("mode",Pp),De.country&&gt("focus",De.country)}cE().catch(n=>{console.error(n),Ct("#toast","Some assets failed to load. Reconnect and refresh.")});setInterval(()=>{document.hidden||(document.querySelectorAll("[data-time]").forEach(n=>n.textContent=nv(n.dataset.time)),Bo())},3e4);window.addEventListener("online",Bo);document.addEventListener("visibilitychange",()=>{document.hidden||Bo()});"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});document.addEventListener("fullscreenchange",()=>{if((document.fullscreenElement||document.body).append(xr,be("#chatBubble")),!document.fullscreenElement)for(let e of document.querySelectorAll("#hero dialog"))document.body.append(e)});var tv;be("#copyAddress").onclick=async()=>{let n=be("#address"),e=be("#copyAddress"),t=n.textContent,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{e.classList.add("manual");let r=window.getSelection(),a=document.createRange();a.selectNodeContents(n),r.removeAllRanges(),r.addRange(a);try{i=document.execCommand("copy")}catch{}i&&r.removeAllRanges()}Oo(),e.classList.toggle("copied",i),be("#toast").textContent=i?"Contract address copied":"Address selected \xB7 Use Copy",clearTimeout(tv),tv=setTimeout(()=>{e.classList.remove("copied"),be("#toast").textContent=""},2200)}});uE();})();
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
