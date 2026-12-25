(()=>{var cb=Object.create;var dg=Object.defineProperty;var ub=Object.getOwnPropertyDescriptor;var db=Object.getOwnPropertyNames;var fb=Object.getPrototypeOf,hb=Object.prototype.hasOwnProperty;var pb=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var fe=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var mb=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var gb=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of db(e))!hb.call(n,r)&&r!==t&&dg(n,r,{get:()=>e[r],enumerable:!(i=ub(e,r))||i.enumerable});return n};var xb=(n,e,t)=>(t=n!=null?cb(fb(n)):{},gb(e||!n||!n.__esModule?dg(t,"default",{value:n,enumerable:!0}):t,n));function tf(n){let e=n.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase(),t=/ddos/i.test(n)?"ddos":/ransomware/i.test(n)?"ransomware":/data breach|data leak/i.test(n)?"breach":"",i=n.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1];return{group:e,type:t,event:i}}function zs(n,e,t=!1){let i=tf(n.reports.map(s=>s.normalized||s.title).join(" ")),r=tf(e.normalized||e.title);if(i.event&&r.event)return i.event===r.event;if(i.group&&r.group&&i.group!==r.group||i.type&&r.type&&i.type!==r.type&&[i.type,r.type].includes("ddos"))return!1;let a=Math.abs(Date.parse(e.date)-Date.parse(n.date))/864e5;return a<=90&&vb(n.reports.map(s=>s.title).join(" "),e.title)>=.6?!0:t||a<(r.group&&i.group===r.group||r.type&&i.type===r.type||!n.id.startsWith("A")?90:14)}function hg(n){if(!n.reports.length)return;let e=n.reports.map(i=>i.title).join(" | "),t=tf(e).group;n.publishers=new Set(n.reports.map(i=>(i.source||"unknown").toLowerCase().split(" \xB7 ")[0])).size,n.confidence==="Automated"&&(n.confidence=/claim|alleged|suspected/i.test(e)?"Claim":n.publishers>1?"Multiple reports":"Automated",n.evidence+=" "+n.publishers+" named publisher(s). Headline matches are provisional."),t&&(n.group=t),!n.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(e)&&(n.ai="AI involvement stated in linked headline");for(let i of n.reports){if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(i.title))continue;let r=i.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i);if(r&&!n.loss){let s=Number(r[2].replaceAll(",",""))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[r[3]?.toLowerCase()]||1);Number.isSafeInteger(s)&&(n.money=[{"\u20AC":"EUR","\xA3":"GBP"}[r[1]]||r[1].toUpperCase(),s],n.loss=r[0],n.lossSource=i.link)}let a=i.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i);a&&!n.records&&(n.recordCount=Number(a[1].replaceAll(",","")),n.records=a[0],n.recordSource=i.link)}}function nf(n,e=Date.now()){let t=n.map(o=>Date.parse(o.reports.at(-1)?.date||o.date)).filter(o=>o<=e),i=(o,l)=>t.filter(c=>c>e-l*864e5&&c<=e-o*864e5).length,r=[7,30,365].map(o=>[o,i(0,o),i(o,o*2)]),a=i(0,2),s=i(2,30)/14;return{periods:r,recent:a,baseline:s,warning:a>=4&&s>=1&&a>=s*2}}function fg(n){let e=new Set;for(let[t,i]of Object.entries({cards:/card payments?|debit cards?|credit cards?/i,transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,atm:/cash withdrawals?|atms?\b/i,online:/mobile banking|online services|banking app|online banking/i,email:/mailbox|email account/i,identities:/social security|\bssns?\b/i,offline:/offline|service disruption|suspends|outage/i,theft:/theft|stolen|stole|exfiltrat/i,extortion:/extortion|ransom demand/i}))i.test(n)&&e.add(t);for(let t of n.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])e.add(t.replaceAll(",","").toLowerCase());return e}function vb(n,e){let t=fg(n),i=fg(e),r=new Set([...t,...i]);return r.size<2?0:[...t].filter(a=>i.has(a)).length/r.size}function pg(n,e,t=Date.now()){let i=new Map([["Worldwide",n]]);for(let r of n)for(let a of new Set(r.c.map(s=>e[s]?.[1]).filter(Boolean)))i.has(a)||i.set(a,[]),i.get(a).push(r);return[...i].flatMap(([r,a])=>{let s=nf(a,t);if(!s.warning)return[];let o=new Map;for(let l of a){let c=Date.parse(l.reports.at(-1)?.date||l.date);c<=t&&c>t-2*864e5&&o.set(l.cat,(o.get(l.cat)||0)+1)}return[{region:r,recent:s.recent,baseline:s.baseline,top:[...o].sort((l,c)=>c[1]-l[1])[0][0]}]})}var Wi,DR,Vs=fe(()=>{Wi=[["Resona Bank","JP","\u308A\u305D\u306A\u9280\u884C"],["Korea Investment Savings Bank","KR","\uD55C\uAD6D\uD22C\uC790\uC800\uCD95\uC740\uD589"],["Hana Savings Bank","KR","\uD558\uB098\uC800\uCD95\uC740\uD589"],["BAWAG (easybank)","AT","BAWAG","BAWAG P.S.K.","easybank"],["Grupo Cooperativo Cajamar","ES","Cajamar","Cajamar Caja Rural"],["Interbank","PE","Banco Internacional del Per\xFA"],["Bank of America","US","bofa"],["JPMorgan Chase","US","jp morgan chase","jpmorgan"],["Citibank","US","citigroup"],["Wells Fargo","US"],["Western Alliance Bank","US"],["Huntington Bank","US"],["FinWise Bank","US"],["Deutsche Bank","DE","\u30C9\u30A4\u30C4\u9280\u884C"],["Commerzbank","DE"],["Santander","ES","banco santander"],["BBVA","ES"],["CaixaBank","ES"],["HSBC","GB","\u6ED9\u8C50\u9280\u884C","\u6C47\u4E30\u94F6\u884C"],["Barclays","GB"],["Cr\xE9dit Agricole","FR"],["BNP Paribas","FR"],["La Banque Postale","FR"],["Soci\xE9t\xE9 G\xE9n\xE9rale","FR"],["Banco do Brasil","BR"],["Banco Ita\xFA","BR","ita\xFA unibanco"],["Banco Bradesco","BR"],["State Bank of India","IN","\u092D\u093E\u0930\u0924\u0940\u092F \u0938\u094D\u091F\u0947\u091F \u092C\u0948\u0902\u0915"],["Bank of India","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u0907\u0902\u0921\u093F\u092F\u093E"],["HDFC Bank","IN","\u090F\u091A\u0921\u0940\u090F\u092B\u0938\u0940 \u092C\u0948\u0902\u0915"],["ICICI Bank","IN","\u0906\u0908\u0938\u0940\u0906\u0908\u0938\u0940\u0906\u0908 \u092C\u0948\u0902\u0915"],["Bank of China","CN","\u4E2D\u56FD\u94F6\u884C","\u4E2D\u570B\u9280\u884C"],["ICBC","CN","\u4E2D\u56FD\u5DE5\u5546\u94F6\u884C","\u4E2D\u570B\u5DE5\u5546\u9280\u884C"],["Cathay United Bank","TW","\u570B\u6CF0\u4E16\u83EF\u9280\u884C"],["MUFG Bank","JP","\u4E09\u83F1UFJ\u9280\u884C"],["Mizuho Bank","JP","\u307F\u305A\u307B\u9280\u884C"],["SMBC Bank","JP","\u4E09\u4E95\u4F4F\u53CB\u9280\u884C"],["Sberbank","RU","\u0441\u0431\u0435\u0440\u0431\u0430\u043D\u043A"],["VTB Bank","RU","\u0431\u0430\u043D\u043A \u0432\u0442\u0431"],["Al Rajhi Bank","SA","\u0645\u0635\u0631\u0641 \u0627\u0644\u0631\u0627\u062C\u062D\u064A"],["National Bank of Egypt","EG","\u0627\u0644\u0628\u0646\u0643 \u0627\u0644\u0623\u0647\u0644\u064A \u0627\u0644\u0645\u0635\u0631\u064A"],["Qatar National Bank","QA","\u0628\u0646\u0643 \u0642\u0637\u0631 \u0627\u0644\u0648\u0637\u0646\u064A"],["Zenith Bank","NG"],["Access Bank","NG"],["Punjab & Sind Bank","IN","punjab and sind bank"],["Bank of Maharashtra","IN","\u092C\u0948\u0902\u0915 \u0911\u092B \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930"],["Caixa Geral de Dep\xF3sitos","PT"],["Belize Bank","BZ"]],DR=Wi.flatMap(([n,e,...t])=>[n,...t].map(i=>[i.toLowerCase(),n,e])).sort((n,e)=>e[0].length-n[0].length)});var yb,gg,mg,_b,bb,Sb,Mb,UR,xg=fe(()=>{yb=["BSCNews","AimInvestments"],gg=[["CSB Bank","IN","Catholic Syrian Bank"],["China Merchants Bank","CN","\u62DB\u5546\u94F6\u884C","\u62DB\u5546\u9280\u884C"]],mg='(bank OR banks OR banking OR "credit union" OR "credit unions" OR "building society" OR HSBC OR Citibank OR Barclays OR Santander OR JPMorgan OR "Wells Fargo" OR "Standard Chartered" OR "BNP Paribas" OR BBVA OR ICBC OR Commerzbank OR Maybank OR Westpac OR "Deutsche Bank" OR "Goldman Sachs")',_b='(cyberattack OR cyberattacks OR "cyber attack" OR "cyber attacks" OR "cyber incident" OR "cyber incidents" OR "cybersecurity incident" OR "security breach" OR "security incident" OR "data breach" OR "data breaches" OR "data leak" OR "digital heist" OR "cyber heist" OR cyberheist OR "third-party IT provider" OR ransomware OR "hackers stole" OR "hackers broke into" OR "bank hack" OR "bank suffers hack" OR "hackers breached" OR "hackers targeted" OR "hacked into" OR "bank hacked" OR "bank was hacked" OR "bank has been hacked" OR "unauthorised access" OR "unauthorized access" OR "DDoS attack")',bb='("suspended transfers" OR "suspended online transfers" OR "suspended money transfers" OR "suspended fund transfers" OR "suspended funds transfers" OR "suspended online money transfers" OR "suspended online fund transfers" OR "suspended online funds transfers" OR "transfers suspended" OR "transfers halted" OR "paused transfers" OR "halted online transfers" OR "halted transfers" OR "suspended digital banking" OR "suspended internet banking" OR "unauthorised transactions" OR "unauthorized transactions" OR "unauthorised transfers" OR "unauthorized transfers")',Sb="("+yb.map(n=>"from:"+n).join(" OR ")+")",Mb='(cyberattack OR cyberattacks OR "cyber attack" OR "cyber attacks" OR "cyber incident" OR "cybersecurity incident" OR "security incident" OR "data breach" OR "data leak" OR ransomware OR hacked OR hackers OR heist OR "security breach" OR "unauthorised access" OR "unauthorized access" OR "unauthorised transactions" OR "unauthorized transactions" OR "unauthorised transfers" OR "unauthorized transfers" OR "fund transfers" OR "money transfers" OR "suspended transfers" OR "transfers suspended" OR "banking services" OR "login details")',UR=[["bankwire",Sb+" "+Mb],["incident",mg+" "+_b+" lang:en"],["transfers",mg+" "+bb+" lang:en"]]});function yg(n){let e=" "+vg(n)+" ";if(/ (?:dias|διασ) /.test(e)&&/ interbank | greece | greek | iban[s]? | iris | διατραπεζ/.test(e))return{sector:"Payment processor",key:"dias"};if(/ interbank (?:payments?|network) | payments? (?:network|switch) | clearing house /.test(e))return{sector:"Payment processor"};for(let[t,i]of Tb)if(e.includes(" "+t+" "))return{sector:i,key:t==="powerwrap"?"praemium":t};if(/wealth (?:manage|platform)|asset manage|gestion de patrimoine|gestion d actifs|gestión patrimonial|gestora de activos|vermögensverwalter/.test(e))return{sector:"Wealth management"};if(/payments? (?:process|provider|gateway|platform)|digital wallet|de paiement|procesador de pagos|meios de pagamento|zahlungsdienstleister|決済代行/.test(e))return{sector:"Payment processor"};if(/investment (?:platform|firm|app)|trading platform|brokerage firm|online broker|portfolio management|fund administrator|plataforma de inve|投資平台|证券公司/.test(e))return{sector:"Investment platform"};if(/fintech|financial technology/.test(e))return{sector:"Fintech"};if(/financial services firm/.test(e))return{sector:"Financial services"}}var Pl,wb,Ab,rf,vg,Tb,Eb,FR,OR,_g=fe(()=>{Pl='(cyberattack OR cyberattacks OR "cyber attack" OR "security incident" OR "cyber incident" OR "cybersecurity incident" OR "data breach" OR "data leak" OR ransomware OR hacked OR "unauthorised access" OR "unauthorized access")',wb=["WatcherGuru","Reuters","ReutersBiz","business","BloombergTV","FT","WSJ","CNBC","MarketWatch","YahooFinance","Breakingviews","TechCrunch","BleepinComputer","SecurityWeek","TheRecord_Media","DataBreachesNet","CoinDesk","Cointelegraph","coinbureau","BRICSinfo","LeadingReport","Polymarket","Kalshi"],Ab=wb.map(n=>"from:"+n).join(" OR "),rf=[["Wealth management",["Praemium","Powerwrap","Netwealth","FNZ","Iress","Wealthfront","Betterment","St. James\u2019s Place","Hargreaves Lansdown"]],["Investment platform",["Robinhood","eToro","Interactive Brokers","Fidelity Investments","Vanguard Group","Charles Schwab","Trading 212","Zerodha","Groww","Upstox","Wealthsimple","Webull"]],["Payment processor",["Stripe","Adyen","Worldpay","Fiserv","PayPal","Razorpay","Paystack","Flutterwave","Global Payments","Checkout.com","Block Inc","Mastercard","Visa Inc","Rapyd","Payoneer","Marqeta","PayU","Mollie"]],["Fintech",["Plaid","Klarna","Venmo","Cash App","Affirm Holdings","Wise Plc","Afterpay","Chime Financial","PhonePe","Paytm"]]],vg=n=>n.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim(),Tb=rf.flatMap(([n,e])=>e.map(t=>[vg(t),n])),Eb=rf.flatMap(([,n])=>n).map(n=>'"'+n+'"').join(" OR "),FR=[["press","("+Ab+") "+Pl],["invest",'("wealth management" OR "wealth manager" OR "wealth managers" OR "wealth platform" OR "asset management" OR "asset manager" OR "investment platform" OR "investment firm" OR "investment app" OR "trading platform" OR "brokerage firm" OR "online broker" OR "portfolio management" OR "fund administrator") '+Pl],["payments",'(fintech OR fintechs OR "financial technology" OR "payment processor" OR "payments processor" OR "payment processing" OR "payment provider" OR "payments provider" OR "payment gateway" OR "payments platform" OR "payment platform" OR "digital wallet" OR "financial services firm") '+Pl],["firms","("+Eb+") "+Pl],["global",'(fintech OR "gestion de patrimoine" OR "gestion d\u2019actifs" OR "plateforme de paiement" OR "prestataire de paiement" OR "gesti\xF3n patrimonial" OR "gestora de activos" OR "procesador de pagos" OR "plataforma de inversi\xF3n" OR "meios de pagamento" OR "plataforma de investimentos" OR Verm\xF6gensverwalter OR Zahlungsdienstleister OR \u6295\u8CC7\u5E73\u53F0 OR \u6C7A\u6E08\u4EE3\u884C OR \u8BC1\u5238\u516C\u53F8) (cyberattaque OR piratage OR "fuite de donn\xE9es" OR ciberataque OR hackeo OR "filtraci\xF3n de datos" OR "vazamento de dados" OR Cyberangriff OR Datenleck OR ransomware OR \u30B5\u30A4\u30D0\u30FC\u653B\u6483 OR \u60C5\u5831\u6F0F\u6D29 OR \u6570\u636E\u6CC4\u9732 OR \u7F51\u7EDC\u653B\u51FB)']],OR=new Set(rf.map(([n])=>n).concat("Financial services"))});function Mg(n,e){let t=" "+n+" ",i=1/0,r="";for(let[a,s]of Sg){if(a==="interbank"&&/interbank (?:payments?|transfers?|transactions?)/.test(n)||a==="sbi"&&/sbi (?:neo|life|securities|sumishin)/.test(n)||a==="boi"&&/ireland|irish|israel/.test(n))continue;let o=/[一-鿿]/u.test(a)?t.indexOf(a):t.indexOf(" "+a+" ");o>=0&&o<i&&(i=o,r=s)}return r||(e&&bg.has(Wr(e))?bg.get(Wr(e)):yg(n)?.key||"")}function kb(n,e,t){if(/インド銀行/.test(e))return"bankofindia";if(/\bbank of baroda\b/.test(e)||/\b(?:BOB|BoB)\b/.test(n)&&/\b(?:leak\w*|breach\w*|expos\w*|data|accounts?|banking|cyber\w*)\b/.test(e))return"bankofbaroda";if(/\b(?:credit mutuel arkea|arkea|credit akea bank)\b/.test(e))return"creditmutuelarkea";if(/\b(?:p and s|p s|psb) bank\b/.test(e)&&/\b(?:punjab|sind|kotak|india|indian)\b/.test(e))return"punjabsindbank";if(/\b(?:third|another|unnamed|an|major|large) indian bank\b/.test(e)&&!e.includes("indian bank ltd"))return"sectorin";let i=Mg(e,t);if(i)return i;if(/\bfidelity international\b/.test(e)||/\bfidelity (?:email|reportedly|warned|clients|customers|disclosed|says|said|was|has)\b/.test(e)&&!e.includes("fidelity bank"))return"fidelityinternational";if(/\bcoinbase\b/.test(e)&&/\b(?:withdraw\w*|outflows?|pull\w*|moved|drain\w*|eth|usdc)\b/.test(e))return"coinbaseflows";if(/\b(?:my number portal|mynaportal)\b/.test(e))return"mynaportal";if(/\b(?:portugal s largest bank|largest bank in portugal|largest portuguese bank)\b/.test(e))return"ptlargest";if(/\b(?:indian banks|banks (?:in|across) india|india s banks|india s banking (?:sector|system))\b/.test(e)&&!/\b(?:[A-Z][a-z]+ ){1,3}Bank\b/.test(n))return"sectorin";if(/\b(?:asian banks|banks (?:in|across) asia)\b/.test(e))return"sectorasia";if(/\b(?:bangladeshi banks|banks in bangladesh)\b/.test(e))return"sectorbd";let a=n.replace(/^🚨\s*(?:EARLY REPORT|BREAKING|ALERT|UPDATE)?/u,"").replace(/\p{Regional_Indicator}/gu,"").trim().replace(/^(?:Reportedly,? |The |A )/i,"").match(/^([\p{Lu}][\p{L}\d-]*(?: [\p{Lu}][\p{L}\d-]*){0,3})(?:['’]s)? (?:reportedly|says it|was hacked|suffered|disclosed|warned|has suspended|has halted|has resumed)\b/u)?.[1];return a&&Wr(a).length>=3&&!/\b(?:a|an|the|bank|banks|customers|hackers|reports|attacks|authorities|police|users|investors|funds|services|group|government|regulator|data)\b/i.test(a)?Wr(a):""}function af(n,{bank:e,phase:t,lane:i,kind:r,allowNames:a=!1}={}){if(["outlook","discussion","national"].includes(t))return;let s=Il(String(n||"").replace(/https?:\/\/\S+/ig,"").replace(/\nFrom \w+ on X\s*$/i,"")),o=a?kb(String(n),s,e):Mg(s,e);if(/\bcambodia(?:n)?\b/.test(s)&&/\b(?:khqr|interbank|cross bank|multiple banks|several banks|cambodian banks|banks in cambodia|central bank|national bank)\b/.test(s)&&!o&&(o="banksinkh"),!o&&a){let l=String(n).replace(/^🚨\s*(?:EARLY REPORT|UPDATE|BREAKING|ALERT)?\s*/u,"").match(/\b(?:[A-Z][\w’-]+ ){1,4}(?:Bank|Bancorp|Credit Union)\b|\bBank of (?:[A-Z][a-z]+ ?){1,3}\b|\b(?:Banco|Banque|Banca) (?:\p{Lu}[\p{L}’-]+ ?){1,3}\b/u)?.[0];l&&!/^(?:The |A |Reports |Central |National |Major |One )?(?:Central |National |Major |Unnamed )?Bank$/i.test(l)&&(o=Wr(l.replace(/^(?:The|Reportedly|Reports|At) /,"")))}if(o)return sf(s,o,{phase:t,lane:i,kind:r,allowNames:a})}function sf(n,e,{phase:t,lane:i,kind:r,allowNames:a=!1}={}){let s=Il(n),o=l=>e+":"+l;if(i==="Check claim"||t==="correction"||Lb.test(s))return o("response");if((t==="restored"||Ib.test(s))&&!/\b(?:not|being restored|being resumed|currently restoring|partial\w*|plan\w*|yet|expect\w*|working to|will|aims? to|hopes? to)\b/.test(s))return o("restored");if(/\b(?:arrested|arrests|indicted|charged with)\b/.test(s))return o("arrest");if(/\b(?:expanded|revised|additional|increased|newly|raised|lowered)\b/.test(s)&&/\b(?:customers?|records?|accounts?|victims?|clients?|losses)\b/.test(s)&&/\d|additional (?:customers|victims|records)|revised (?:toll|estimate|losses)/.test(s))return o("scope");if(Rb.test(s)&&(Pb.test(s)||/\b(?:security measures|service notice)\b/.test(s)))return o("restriction");if(/\bransomware\b/.test(s))return o("ransomware");if(/\b(?:breach|leak\w*|expos\w*|data theft|stolen data|data security)\b/.test(s)||r==="Data exposure")return o("exposure");if(/\b(?:unauthori[sz]ed|suspicious|fraudulent) (?:transfers?|transactions?)\b/.test(s))return o("transactions");if(/\b(?:cyber ?attacks?|cyber incident|security incident|intrusion|hacked)\b/.test(s)||r==="Cyber incident"||a&&["incident","scope","service","restored"].includes(t))return o("incident")}var Il,Wr,Cb,Sg,bg,Rb,Pb,Ib,Lb,wg=fe(()=>{Vs();xg();_g();Il=n=>String(n||"").normalize("NFKD").toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu,"$1").normalize("NFC").replace(/[^\p{L}\p{N}\p{M}]+/gu," ").trim(),Wr=n=>Il(n).replaceAll(" ",""),Cb=[...Wi,...gg,["Maybank","MY","Maybank2u","Malayan Banking"],["Indian Bank","IN"],["Reserve Bank of India","IN","RBI"],["Central Bank of India","IN"],["Union Bank of India","IN"],["Bank of Ireland","IE"],["State Bank of India","IN","SBI"],["Tomato Bank","JP"],["SBI NeoBanking","JP","SBI Neo Banking"],["Moneris","CA"],["Bank of India","IN","BOI"],["Commonwealth Bank","AU","CommBank"]],Sg=Cb.flatMap(([n,,...e])=>[n,...e].map(t=>[Il(t),Wr(n)])).sort(([n],[e])=>e.length-n.length),bg=new Map(Sg.map(([n,e])=>[Wr(n),e]));Rb=/\b(?:transfers?|transactions?|payments?|payees?|beneficiar\w*|banking|digital|electronic|online|internet|mobile|upi|neft|imps|rtgs|withdrawals?|khqr|services?)\b/,Pb=/\b(?:halt\w*|suspend\w*|suspension|stop(?:s|ped|ping)?|paus\w*|block\w*|freez\w*|froz\w*|restrict\w*|limit\w*|cap(?:s|ped|ping)?|shut\w*|disable\w*|unavailable|offline|disrupt\w*|outage|down|curb\w*|interrupt\w*|barred|temporarily off|unable to|cannot|on hold)\b/,Ib=/\b(?:restor(?:es|ed|ation)|resum(?:es|ed|ption)|reopen(?:s|ed)|reinstated|back (?:up|online|to normal)|lifted|re enabled)\b/,Lb=/\b(?:denies|denied|refutes|retracted|correction|debunked|disputed account)\b/});function Nb(n){let e=String(n||"").replace(/https?:\/\/\S+/gi,"");for(let[t,i]of Db)e=e.replace(t,i);return e}function Ag(n){if(n)return/^(?:banks in cambodia|cambodian banks)$/i.test(n)?"banksinkh":/^DIAS$/i.test(n)?"dias":/^bank of baroda$/i.test(n)?"bankofbaroda":/^cr[eé]dit mutuel ark[eé]a$/i.test(n)?"creditmutuelarkea":af(n,{kind:"Cyber incident"})?.split(":")[0]}function Ub(n,e={}){let t=Nb(n),i=af(t,e),r=Ag(e.bank);if(!r&&i?.startsWith("indianbank:")&&/\b(?:a|an|unnamed|another|major|large) indian bank\b/i.test(t))return;let a=!i&&(/\bbank of baroda\b/i.test(t)?"bankofbaroda":/\bcr[eé]dit mutuel ark[eé]a\b/i.test(t)?"creditmutuelarkea":void 0),s=r||i?.split(":")[0]||a;if(s)return i?s+i.slice(i.indexOf(":")):sf(t,s,{...e,kind:"Cyber incident"})}function Ll(n){if(n.label==="Market Watch"||n.title?.endsWith(" \xB7 National cyber alert"))return;let e=n.item?.org||(n.social&&n.title?.includes(" \xB7 ")?n.title.split(" \xB7 ")[0]:""),t=n.topic==="GR-DIAS-20261221"?"dias:exposure":n.topic||Ub(n.title,{bank:e});if(!t)return;let i=Ag(e),r=i&&t.includes(":")?i+t.slice(t.indexOf(":")):t;return/:(?:arrest|scope|response|restored)$/.test(r)?r:n.social&&/ · Service recovery$/.test(n.title)?r.split(":")[0]+":restored":n.social&&/ · (Disputed account|Response to a claim)$/.test(n.title)?r.split(":")[0]+":response":r.replace(/:(?:restriction|transactions|exposure|ransomware|incident)$/,":incident")}var Db,Tg=fe(()=>{wg();Db=[[/\b(?:bankofindia|bank ofindia)\b|インド銀行/gi,"Bank of India"],[/\bcsbbank\b/gi,"CSB Bank"],[/\b(?:CGD|Portugal[’']s largest bank|largest bank in Portugal)\b/gi,"Caixa Geral de Dep\xF3sitos"],[/\bBOB\b(?=.{0,60}\b(?:leak|data|breach|banking)\b)/g,"Bank of Baroda"]]});function kl(n){try{let e=new URL(n);if(e.protocol!=="https:"||e.username||e.password)return;if(gr(n))return"x:"+gr(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}catch{}}function Rg(n,e,t,i,r,a=!1,s=Date.now()){let o=new Set(e.map(d=>kl(d.link))),l=s-Cg,c=Date.parse(Ca.date),u=[...n];if(c<=s&&(a||c>l)){u.unshift(Ca);for(let d of Ca.references)o.add(kl(d.link))}let f=new Map;for(let d of u.sort((p,h)=>Date.parse(h.date)-Date.parse(p.date))){let p=kl(d.link),h=Date.parse(d.date);if(!p||o.has(p)||!Number.isFinite(h)||h>s||h<=l&&d!==Ca||t.start&&d.date.slice(0,10)<t.start||t.end&&d.date.slice(0,10)>t.end||t.country&&t.country!==d.cc||t.region&&t.region!==i[d.cc]?.[1]||t.banks&&!d.bank||Object.keys(r).some(y=>y!=="country"&&y!=="region"&&t[y]))continue;let _=d.headline||d.title,g=[_,d.title,d.source,d.label,d.link,i[d.cc]?.[0],...(d.references||[]).map(y=>y.source)].join(" ").toLowerCase();if(t.q&&!g.includes(t.q.toLowerCase().trim()))continue;o.add(p);let m=(d===Ca&&h<=l?d.topic:Ll(d))||(d.social&&(!d.cc||d.verifiedSource||/^Banking ·/.test(_))?p:null)||[d.cc,d.social?"x":"news",_.toLowerCase().replace(/[^\p{L}\d]/gu,"")].join("|"),v=f.get(m);v&&d===Ca?f.set(m,{...d,also:[{...v,also:void 0},...v.also],unconfirmed:!1}):v?v.also.push(d):f.set(m,{...d,title:_,also:[],supplement:!d.social,unconfirmed:d.unconfirmed??(d.social&&!d.label)})}return[...f.values()]}function Gs(n,e){let t=new Map,i=[],r=new Set;for(let a of n){let s=kl(a.link);if(s&&r.has(s))continue;s&&r.add(s);let o=Ll(a);if(!o){i.push(a);continue}let l=t.get(o)||[],c=a.id||a.item?.id,u=c&&l.find(d=>(d.id||d.item?.id)===c&&Eg(d,a));if(u){u.also.push(a);continue}let f={...a,also:[]};l.push(f),t.set(o,l),i.push(f)}for(let a of e){let s=t.get(Ll(a))?.filter(o=>Eg(o,a));if(s?.length!==1){i.push(a);continue}s[0].also.push(a,...a.also)}return i}function Dl(n){let e=new Map,t=[];for(let i of n){if(!i.social||!i.unconfirmed||!i.title.includes(" \xB7 ")||i.detail){t.push(i);continue}let r=[i.cc||"",i.title].join("|"),a=e.get(r);if(a)a.collection??=[],a.collection.push(i);else{let s={...i};e.set(r,s),t.push(s)}}return t}function of(n){return n.flatMap(e=>{if(e.social)return[e];let t=e.also.filter(i=>i.social);return t.length?[{...t[0],also:t.slice(1)}]:[]})}var Ca,Cg,gr,Eg,Pg=fe(()=>{Tg();Ca={verifiedSource:"MarioNawfal",social:!0,cc:"GR",source:"X \xB7 @MarioNawfal",date:"2026-12-24T22:30:02.209Z",link:"https://x.com/MarioNawfal/status/2136227929348620729",label:"Payment network",topic:"GR-DIAS-20261221",title:"Greece\u2019s DIAS payment network reported a data leak. Payments continued.",detail:"DIAS said names, phone numbers, tax IDs and IBANs were exposed. It reported no loss of funds or change to account balances.",references:[{source:"Kathimerini",link:"https://www.kathimerini.gr/society/564676792/kyvernoepithesi-sti-dias-me-chrisi-ai-dierreysan-afm-iban-kai-arithmoi-kiniton/"},{source:"To Vima",link:"https://www.tovima.com/society/dias-hit-by-ai-assisted-cyberattack-personal-data-leaked"},{source:"X \xB7 @CodeRedAlertUS",link:"https://x.com/CodeRedAlertUS/status/2136221894336459144"}]},Cg=864e5,gr=n=>/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/(?:\w+|i\/web)\/status\/(\d{1,22})(?:[/?#]|$)/i.exec(n)?.[1];Eg=(n,e)=>Math.abs(Date.parse(n.date)-Date.parse(e.date))<=3*Cg});function Nl(n,e){return n==null||e==null?NaN:n<e?-1:n>e?1:n>=e?0:NaN}function Bb(n,e){return n==null||e==null?NaN:e<n?-1:e>n?1:e>=n?0:NaN}function Ig(n){let e,t,i;n.length!==2?(e=Nl,t=(o,l)=>Nl(n(o),l),i=(o,l)=>n(o)-l):(e=n===Nl||n===Bb?n:Fb,t=n,i=n);function r(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{let f=c+u>>>1;t(o[f],l)<0?c=f+1:u=f}while(c<u)}return c}function a(o,l,c=0,u=o.length){if(c<u){if(e(l,l)!==0)return u;do{let f=c+u>>>1;t(o[f],l)<=0?c=f+1:u=f}while(c<u)}return c}function s(o,l,c=0,u=o.length){let f=r(o,l,c,u-1);return f>c&&i(o[f-1],l)>-i(o[f],l)?f-1:f}return{left:r,center:s,right:a}}function Fb(){return 0}function Ob(n){return n===null?NaN:+n}function kg(n){return function(e,t,i=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((i=+i)>=0))throw new RangeError("invalid ry");let{data:r,width:a,height:s}=e;if(!((a=Math.floor(a))>=0))throw new RangeError("invalid width");if(!((s=Math.floor(s!==void 0?s:r.length/a))>=0))throw new RangeError("invalid height");if(!a||!s||!t&&!i)return e;let o=t&&n(t),l=i&&n(i),c=r.slice();return o&&l?(Ra(o,c,r,a,s),Ra(o,r,c,a,s),Ra(o,c,r,a,s),Pa(l,r,c,a,s),Pa(l,c,r,a,s),Pa(l,r,c,a,s)):o?(Ra(o,r,c,a,s),Ra(o,c,r,a,s),Ra(o,r,c,a,s)):l&&(Pa(l,r,c,a,s),Pa(l,c,r,a,s),Pa(l,r,c,a,s)),e}}function Ra(n,e,t,i,r){for(let a=0,s=i*r;a<s;)n(e,t,a,a+=i,1)}function Pa(n,e,t,i,r){for(let a=0,s=i*r;a<i;++a)n(e,t,a,a+s,i)}function zb(n){let e=Dg(n);return(t,i,r,a,s)=>{r<<=2,a<<=2,s<<=2,e(t,i,r+0,a+0,s),e(t,i,r+1,a+1,s),e(t,i,r+2,a+2,s),e(t,i,r+3,a+3,s)}}function Dg(n){let e=Math.floor(n);if(e===n)return Vb(n);let t=n-e,i=2*n+1;return(r,a,s,o,l)=>{if(!((o-=l)>=s))return;let c=e*a[s],u=l*e,f=u+l;for(let d=s,p=s+u;d<p;d+=l)c+=a[Math.min(o,d)];for(let d=s,p=o;d<=p;d+=l)c+=a[Math.min(o,d+u)],r[d]=(c+t*(a[Math.max(s,d-f)]+a[Math.min(o,d+f)]))/i,c-=a[Math.max(s,d-u)]}}function Vb(n){let e=2*n+1;return(t,i,r,a,s)=>{if(!((a-=s)>=r))return;let o=n*i[r],l=s*n;for(let c=r,u=r+l;c<u;c+=s)o+=i[Math.min(a,c)];for(let c=r,u=a;c<=u;c+=s)o+=i[Math.min(a,c+l)],t[c]=o/e,o-=i[Math.max(r,c-l)]}}function*Hb(n){for(let e of n)yield*e}function lf(n){return Array.from(Hb(n))}function qr(n,e,t){n=+n,e=+e,t=(r=arguments.length)<2?(e=n,n=0,1):r<3?1:+t;for(var i=-1,r=Math.max(0,Math.ceil((e-n)/t))|0,a=new Array(r);++i<r;)a[i]=n+i*t;return a}function Wb(n){return function(t,i=0,r=t.length){let a=r-(i=+i);for(;a;){let s=n()*a--|0,o=t[a+i];t[a+i]=t[s+i],t[s+i]=o}return t}}var Lg,jR,JR,$R,KR,QR,Rn,Gb,e3,t3,n3,i3,r3,Ng=fe(()=>{Lg=Ig(Nl),jR=Lg.right,JR=Lg.left,$R=Ig(Ob).center,KR=kg(Dg),QR=kg(zb);Rn=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,i=0;for(let r=0;r<this._n&&r<32;r++){let a=t[r],s=e+a,o=Math.abs(e)<Math.abs(a)?e-(s-a):a-(s-e);o&&(t[i++]=o),e=s}return t[i]=e,this._n=i+1,this}valueOf(){let e=this._partials,t=this._n,i,r,a,s=0;if(t>0){for(s=e[--t];t>0&&(i=s,r=e[--t],s=i+r,a=r-(s-i),!a););t>0&&(a<0&&e[t-1]<0||a>0&&e[t-1]>0)&&(r=a*2,i=s+r,r==i-s&&(s=i))}return s}},Gb=Array.prototype,e3=Gb.slice,t3=Math.sqrt(50),n3=Math.sqrt(10),i3=Math.sqrt(2);r3=Wb(Math.random)});function c0(n){return n>1?0:n<-1?wt:Math.acos(n)}function wi(n){return n>1?dn:n<-1?-dn:Math.asin(n)}function fn(){}function Hl(n,e){n&&Bg.hasOwnProperty(n.type)&&Bg[n.type](n,e)}function hf(n,e,t){var i=-1,r=n.length-t,a;for(e.lineStart();++i<r;)a=n[i],e.point(a[0],a[1],a[2]);e.lineEnd()}function Fg(n,e){var t=-1,i=n.length;for(e.polygonStart();++t<i;)hf(n[t],e,1);e.polygonEnd()}function Yr(n,e){n&&Ug.hasOwnProperty(n.type)?Ug[n.type](n,e):Hl(n,e)}function Xb(){Yi.point=Zb}function Yb(){f0(u0,d0)}function Zb(n,e){Yi.point=f0,u0=n,d0=e,n*=Qt,e*=Qt,pf=n,mf=bt(e=e/2+Gl),gf=xt(e)}function f0(n,e){n*=Qt,e*=Qt,e=e/2+Gl;var t=n-pf,i=t>=0?1:-1,r=i*t,a=bt(e),s=xt(e),o=gf*s,l=mf*a+o*bt(r),c=o*i*xt(r);Wl.add(Zr(c,l)),pf=n,mf=a,gf=s}function ql(n){return[Zr(n[1],n[0]),wi(n[2])]}function jr(n){var e=n[0],t=n[1],i=bt(t);return[i*bt(e),i*xt(e),xt(t)]}function Bl(n,e){return n[0]*e[0]+n[1]*e[1]+n[2]*e[2]}function ka(n,e){return[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]]}function cf(n,e){n[0]+=e[0],n[1]+=e[1],n[2]+=e[2]}function Fl(n,e){return[n[0]*e,n[1]*e,n[2]*e]}function Xl(n){var e=Ai(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);n[0]/=e,n[1]/=e,n[2]/=e}function xf(n,e){xr.push(Zi=[Gt=n,Yt=n]),e<Pn&&(Pn=e),e>Un&&(Un=e)}function m0(n,e){var t=jr([n*Qt,e*Qt]);if(La){var i=ka(La,t),r=[i[1],-i[0],0],a=ka(r,i);Xl(a),a=ql(a);var s=n-Xr,o=s>0?1:-1,l=a[0]*Yn*o,c,u=Pt(s)>180;u^(o*Xr<l&&l<o*n)?(c=a[1]*Yn,c>Un&&(Un=c)):(l=(l+360)%360-180,u^(o*Xr<l&&l<o*n)?(c=-a[1]*Yn,c<Pn&&(Pn=c)):(e<Pn&&(Pn=e),e>Un&&(Un=e))),u?n<Xr?Nn(Gt,n)>Nn(Gt,Yt)&&(Yt=n):Nn(n,Yt)>Nn(Gt,Yt)&&(Gt=n):Yt>=Gt?(n<Gt&&(Gt=n),n>Yt&&(Yt=n)):n>Xr?Nn(Gt,n)>Nn(Gt,Yt)&&(Yt=n):Nn(n,Yt)>Nn(Gt,Yt)&&(Gt=n)}else xr.push(Zi=[Gt=n,Yt=n]);e<Pn&&(Pn=e),e>Un&&(Un=e),La=t,Xr=n}function zg(){qi.point=m0}function Vg(){Zi[0]=Gt,Zi[1]=Yt,qi.point=xf,La=null}function g0(n,e){if(La){var t=n-Xr;Zs.add(Pt(t)>180?t+(t>0?360:-360):t)}else h0=n,p0=e;Yi.point(n,e),m0(n,e)}function jb(){Yi.lineStart()}function Jb(){g0(h0,p0),Yi.lineEnd(),Pt(Zs)>ht&&(Gt=-(Yt=180)),Zi[0]=Gt,Zi[1]=Yt,La=null}function Nn(n,e){return(e-=n)<0?e+360:e}function $b(n,e){return n[0]-e[0]}function Gg(n,e){return n[0]<=n[1]?n[0]<=e&&e<=n[1]:e<n[0]||n[1]<e}function x0(n){var e,t,i,r,a,s,o;if(Un=Yt=-(Gt=Pn=1/0),xr=[],Yr(n,qi),t=xr.length){for(xr.sort($b),e=1,i=xr[0],a=[i];e<t;++e)r=xr[e],Gg(i,r[0])||Gg(i,r[1])?(Nn(i[0],r[1])>Nn(i[0],i[1])&&(i[1]=r[1]),Nn(r[0],i[1])>Nn(i[0],i[1])&&(i[0]=r[0])):a.push(i=r);for(s=-1/0,t=a.length-1,e=0,i=a[t];e<=t;i=r,++e)r=a[e],(o=Nn(i[1],r[0]))>s&&(s=o,Gt=r[0],Yt=i[1])}return xr=Zi=null,Gt===1/0||Pn===1/0?[[NaN,NaN],[NaN,NaN]]:[[Gt,Pn],[Yt,Un]]}function vf(n,e){function t(i,r){return i=n(i,r),e(i[0],i[1])}return n.invert&&e.invert&&(t.invert=function(i,r){return i=e.invert(i,r),i&&n.invert(i[0],i[1])}),t}function yf(n,e){return Pt(n)>wt&&(n-=Math.round(n/In)*In),[n,e]}function Kb(n,e,t){return(n%=In)?e||t?vf(Wg(n),qg(e,t)):Wg(n):e||t?qg(e,t):yf}function Hg(n){return function(e,t){return e+=n,Pt(e)>wt&&(e-=Math.round(e/In)*In),[e,t]}}function Wg(n){var e=Hg(n);return e.invert=Hg(-n),e}function qg(n,e){var t=bt(n),i=xt(n),r=bt(e),a=xt(e);function s(o,l){var c=bt(l),u=bt(o)*c,f=xt(o)*c,d=xt(l),p=d*t+u*i;return[Zr(f*r-p*a,u*t-d*i),wi(p*r+f*a)]}return s.invert=function(o,l){var c=bt(l),u=bt(o)*c,f=xt(o)*c,d=xt(l),p=d*r-f*a;return[Zr(f*r+d*a,u*t+p*i),wi(p*t-u*i)]},s}function Qb(n,e,t,i,r,a){if(t){var s=bt(e),o=xt(e),l=i*t;r==null?(r=e+i*In,a=e-l/2):(r=Xg(s,r),a=Xg(s,a),(i>0?r<a:r>a)&&(r+=i*In));for(var c,u=r;i>0?u>a:u<a;u-=l)c=ql([s,-o*bt(u),-o*xt(u)]),n.point(c[0],c[1])}}function Xg(n,e){e=jr(e),e[0]-=n,Xl(e);var t=c0(-e[1]);return((-e[2]<0?-t:t)+In-ht)%In}function v0(){var n=[],e;return{point:function(t,i,r){e.push([t,i,r])},lineStart:function(){n.push(e=[])},lineEnd:fn,rejoin:function(){n.length>1&&n.push(n.pop().concat(n.shift()))},result:function(){var t=n;return n=[],e=null,t}}}function Vl(n,e){return Pt(n[0]-e[0])<ht&&Pt(n[1]-e[1])<ht}function Ol(n,e,t,i){this.x=n,this.z=e,this.o=t,this.e=i,this.v=!1,this.n=this.p=null}function y0(n,e,t,i,r){var a=[],s=[],o,l;if(n.forEach(function(h){if(!((_=h.length-1)<=0)){var _,g=h[0],m=h[_],v;if(Vl(g,m)){if(!g[2]&&!m[2]){for(r.lineStart(),o=0;o<_;++o)r.point((g=h[o])[0],g[1]);r.lineEnd();return}m[0]+=2*ht}a.push(v=new Ol(g,h,null,!0)),s.push(v.o=new Ol(g,null,v,!1)),a.push(v=new Ol(m,h,null,!1)),s.push(v.o=new Ol(m,null,v,!0))}}),!!a.length){for(s.sort(e),Yg(a),Yg(s),o=0,l=s.length;o<l;++o)s[o].e=t=!t;for(var c=a[0],u,f;;){for(var d=c,p=!0;d.v;)if((d=d.n)===c)return;u=d.z,r.lineStart();do{if(d.v=d.o.v=!0,d.e){if(p)for(o=0,l=u.length;o<l;++o)r.point((f=u[o])[0],f[1]);else i(d.x,d.n.x,1,r);d=d.n}else{if(p)for(u=d.p.z,o=u.length-1;o>=0;--o)r.point((f=u[o])[0],f[1]);else i(d.x,d.p.x,-1,r);d=d.p}d=d.o,u=d.z,p=!p}while(!d.v);r.lineEnd()}}}function Yg(n){if(e=n.length){for(var e,t=0,i=n[0],r;++t<e;)i.n=r=n[t],r.p=i,i=r;i.n=r=n[0],r.p=i}}function uf(n){return Pt(n[0])<=wt?n[0]:qb(n[0])*((Pt(n[0])+wt)%In-wt)}function eS(n,e){var t=uf(e),i=e[1],r=xt(i),a=[xt(t),-bt(t),0],s=0,o=0,l=new Rn;r===1?i=dn+ht:r===-1&&(i=-dn-ht);for(var c=0,u=n.length;c<u;++c)if(d=(f=n[c]).length)for(var f,d,p=f[d-1],h=uf(p),_=p[1]/2+Gl,g=xt(_),m=bt(_),v=0;v<d;++v,h=b,g=M,m=x,p=y){var y=f[v],b=uf(y),T=y[1]/2+Gl,M=xt(T),x=bt(T),S=b-h,D=S>=0?1:-1,R=D*S,N=R>wt,W=g*M;if(l.add(Zr(W*D*xt(R),m*x+W*bt(R))),s+=N?S+D*In:S,N^h>=t^b>=t){var E=ka(jr(p),jr(y));Xl(E);var P=ka(a,E);Xl(P);var A=(N^S>=0?-1:1)*wi(P[2]);(i>A||i===A&&(E[0]||E[1]))&&(o+=N^S>=0?1:-1)}}return(s<-ht||s<ht&&l<-a0)^o&1}function _0(n,e,t,i){return function(r){var a=e(r),s=v0(),o=e(s),l=!1,c,u,f,d={point:p,lineStart:_,lineEnd:g,polygonStart:function(){d.point=m,d.lineStart=v,d.lineEnd=y,u=[],c=[]},polygonEnd:function(){d.point=p,d.lineStart=_,d.lineEnd=g,u=lf(u);var b=eS(c,i);u.length?(l||(r.polygonStart(),l=!0),y0(u,nS,b,t,r)):b&&(l||(r.polygonStart(),l=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),l&&(r.polygonEnd(),l=!1),u=c=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function p(b,T){n(b,T)&&r.point(b,T)}function h(b,T){a.point(b,T)}function _(){d.point=h,a.lineStart()}function g(){d.point=p,a.lineEnd()}function m(b,T){f.push([b,T]),o.point(b,T)}function v(){o.lineStart(),f=[]}function y(){m(f[0][0],f[0][1]),o.lineEnd();var b=o.clean(),T=s.result(),M,x=T.length,S,D,R;if(f.pop(),c.push(f),f=null,!!x){if(b&1){if(D=T[0],(S=D.length-1)>0){for(l||(r.polygonStart(),l=!0),r.lineStart(),M=0;M<S;++M)r.point((R=D[M])[0],R[1]);r.lineEnd()}return}x>1&&b&2&&T.push(T.pop().concat(T.shift())),u.push(T.filter(tS))}}return d}}function tS(n){return n.length>1}function nS(n,e){return((n=n.x)[0]<0?n[1]-dn-ht:dn-n[1])-((e=e.x)[0]<0?e[1]-dn-ht:dn-e[1])}function iS(n){var e=NaN,t=NaN,i=NaN,r;return{lineStart:function(){n.lineStart(),r=1},point:function(a,s){var o=a>0?wt:-wt,l=Pt(a-e);Pt(l-wt)<ht?(n.point(e,t=(t+s)/2>0?dn:-dn),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),n.point(a,t),r=0):i!==o&&l>=wt&&(Pt(e-i)<ht&&(e-=i*ht),Pt(a-o)<ht&&(a-=o*ht),t=rS(e,t,a,s),n.point(i,t),n.lineEnd(),n.lineStart(),n.point(o,t),r=0),n.point(e=a,t=s),i=o},lineEnd:function(){n.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function rS(n,e,t,i){var r,a,s=xt(n-t);return Pt(s)>ht?to((xt(e)*(a=bt(i))*xt(t)-xt(i)*(r=bt(e))*xt(n))/(r*a*s)):(e+i)/2}function aS(n,e,t,i){var r;if(n==null)r=t*dn,i.point(-wt,r),i.point(0,r),i.point(wt,r),i.point(wt,0),i.point(wt,-r),i.point(0,-r),i.point(-wt,-r),i.point(-wt,0),i.point(-wt,r);else if(Pt(n[0]-e[0])>ht){var a=n[0]<e[0]?wt:-wt;r=t*a/2,i.point(-a,r),i.point(0,r),i.point(a,r)}else i.point(e[0],e[1])}function sS(n){var e=bt(n),t=2*Qt,i=e>0,r=Pt(e)>ht;function a(u,f,d,p){Qb(p,n,t,d,u,f)}function s(u,f){return bt(u)*bt(f)>e}function o(u){var f,d,p,h,_;return{lineStart:function(){h=p=!1,_=1},point:function(g,m){var v=[g,m],y,b=s(g,m),T=i?b?0:c(g,m):b?c(g+(g<0?wt:-wt),m):0;if(!f&&(h=p=b)&&u.lineStart(),b!==p&&(y=l(f,v),(!y||Vl(f,y)||Vl(v,y))&&(v[2]=1)),b!==p)_=0,b?(u.lineStart(),y=l(v,f),u.point(y[0],y[1])):(y=l(f,v),u.point(y[0],y[1],2),u.lineEnd()),f=y;else if(r&&f&&i^b){var M;!(T&d)&&(M=l(v,f,!0))&&(_=0,i?(u.lineStart(),u.point(M[0][0],M[0][1]),u.point(M[1][0],M[1][1]),u.lineEnd()):(u.point(M[1][0],M[1][1]),u.lineEnd(),u.lineStart(),u.point(M[0][0],M[0][1],3)))}b&&(!f||!Vl(f,v))&&u.point(v[0],v[1]),f=v,p=b,d=T},lineEnd:function(){p&&u.lineEnd(),f=null},clean:function(){return _|(h&&p)<<1}}}function l(u,f,d){var p=jr(u),h=jr(f),_=[1,0,0],g=ka(p,h),m=Bl(g,g),v=g[0],y=m-v*v;if(!y)return!d&&u;var b=e*m/y,T=-e*v/y,M=ka(_,g),x=Fl(_,b),S=Fl(g,T);cf(x,S);var D=M,R=Bl(x,D),N=Bl(D,D),W=R*R-N*(Bl(x,x)-1);if(!(W<0)){var E=Ai(W),P=Fl(D,(-R-E)/N);if(cf(P,x),P=ql(P),!d)return P;var A=u[0],U=f[0],B=u[1],O=f[1],F;U<A&&(F=A,A=U,U=F);var G=U-A,ne=Pt(G-wt)<ht,_e=ne||G<ht;if(!ne&&O<B&&(F=B,B=O,O=F),_e?ne?B+O>0^P[1]<(Pt(P[0]-A)<ht?B:O):B<=P[1]&&P[1]<=O:G>wt^(A<=P[0]&&P[0]<=U)){var pe=Fl(D,(-R+E)/N);return cf(pe,x),[P,ql(pe)]}}}function c(u,f){var d=i?n:wt-n,p=0;return u<-d?p|=1:u>d&&(p|=2),f<-d?p|=4:f>d&&(p|=8),p}return _0(s,o,a,i?[0,-n]:[-wt,n-wt])}function oS(n,e,t,i,r,a){var s=n[0],o=n[1],l=e[0],c=e[1],u=0,f=1,d=l-s,p=c-o,h;if(h=t-s,!(!d&&h>0)){if(h/=d,d<0){if(h<u)return;h<f&&(f=h)}else if(d>0){if(h>f)return;h>u&&(u=h)}if(h=r-s,!(!d&&h<0)){if(h/=d,d<0){if(h>f)return;h>u&&(u=h)}else if(d>0){if(h<u)return;h<f&&(f=h)}if(h=i-o,!(!p&&h>0)){if(h/=p,p<0){if(h<u)return;h<f&&(f=h)}else if(p>0){if(h>f)return;h>u&&(u=h)}if(h=a-o,!(!p&&h<0)){if(h/=p,p<0){if(h>f)return;h>u&&(u=h)}else if(p>0){if(h<u)return;h<f&&(f=h)}return u>0&&(n[0]=s+u*d,n[1]=o+u*p),f<1&&(e[0]=s+f*d,e[1]=o+f*p),!0}}}}}function lS(n,e,t,i){function r(c,u){return n<=c&&c<=t&&e<=u&&u<=i}function a(c,u,f,d){var p=0,h=0;if(c==null||(p=s(c,f))!==(h=s(u,f))||l(c,u)<0^f>0)do d.point(p===0||p===3?n:t,p>1?i:e);while((p=(p+f+4)%4)!==h);else d.point(u[0],u[1])}function s(c,u){return Pt(c[0]-n)<ht?u>0?0:3:Pt(c[0]-t)<ht?u>0?2:1:Pt(c[1]-e)<ht?u>0?1:0:u>0?3:2}function o(c,u){return l(c.x,u.x)}function l(c,u){var f=s(c,1),d=s(u,1);return f!==d?f-d:f===0?u[1]-c[1]:f===1?c[0]-u[0]:f===2?c[1]-u[1]:u[0]-c[0]}return function(c){var u=c,f=v0(),d,p,h,_,g,m,v,y,b,T,M,x={point:S,lineStart:W,lineEnd:E,polygonStart:R,polygonEnd:N};function S(A,U){r(A,U)&&u.point(A,U)}function D(){for(var A=0,U=0,B=p.length;U<B;++U)for(var O=p[U],F=1,G=O.length,ne=O[0],_e,pe,q=ne[0],oe=ne[1];F<G;++F)_e=q,pe=oe,ne=O[F],q=ne[0],oe=ne[1],pe<=i?oe>i&&(q-_e)*(i-pe)>(oe-pe)*(n-_e)&&++A:oe<=i&&(q-_e)*(i-pe)<(oe-pe)*(n-_e)&&--A;return A}function R(){u=f,d=[],p=[],M=!0}function N(){var A=D(),U=M&&A,B=(d=lf(d)).length;(U||B)&&(c.polygonStart(),U&&(c.lineStart(),a(null,null,1,c),c.lineEnd()),B&&y0(d,o,A,a,c),c.polygonEnd()),u=c,d=p=h=null}function W(){x.point=P,p&&p.push(h=[]),T=!0,b=!1,v=y=NaN}function E(){d&&(P(_,g),m&&b&&f.rejoin(),d.push(f.result())),x.point=S,b&&u.lineEnd()}function P(A,U){var B=r(A,U);if(p&&h.push([A,U]),T)_=A,g=U,m=B,T=!1,B&&(u.lineStart(),u.point(A,U));else if(B&&b)u.point(A,U);else{var O=[v=Math.max(zl,Math.min(Hs,v)),y=Math.max(zl,Math.min(Hs,y))],F=[A=Math.max(zl,Math.min(Hs,A)),U=Math.max(zl,Math.min(Hs,U))];oS(O,F,n,e,t,i)?(b||(u.lineStart(),u.point(O[0],O[1])),u.point(F[0],F[1]),B||u.lineEnd(),M=!1):B&&(u.lineStart(),u.point(A,U),M=!1)}v=A,y=U,b=B}return x}}function jg(n,e,t){var i=qr(n,e-ht,t).concat(e);return function(r){return i.map(function(a){return[r,a]})}}function Jg(n,e,t){var i=qr(n,e-ht,t).concat(e);return function(r){return i.map(function(a){return[a,r]})}}function cS(){var n,e,t,i,r,a,s,o,l=10,c=l,u=90,f=360,d,p,h,_,g=2.5;function m(){return{type:"MultiLineString",coordinates:v()}}function v(){return qr(Ul(i/u)*u,t,u).map(h).concat(qr(Ul(o/f)*f,s,f).map(_)).concat(qr(Ul(e/l)*l,n,l).filter(function(y){return Pt(y%u)>ht}).map(d)).concat(qr(Ul(a/c)*c,r,c).filter(function(y){return Pt(y%f)>ht}).map(p))}return m.lines=function(){return v().map(function(y){return{type:"LineString",coordinates:y}})},m.outline=function(){return{type:"Polygon",coordinates:[h(i).concat(_(s).slice(1),h(t).reverse().slice(1),_(o).reverse().slice(1))]}},m.extent=function(y){return arguments.length?m.extentMajor(y).extentMinor(y):m.extentMinor()},m.extentMajor=function(y){return arguments.length?(i=+y[0][0],t=+y[1][0],o=+y[0][1],s=+y[1][1],i>t&&(y=i,i=t,t=y),o>s&&(y=o,o=s,s=y),m.precision(g)):[[i,o],[t,s]]},m.extentMinor=function(y){return arguments.length?(e=+y[0][0],n=+y[1][0],a=+y[0][1],r=+y[1][1],e>n&&(y=e,e=n,n=y),a>r&&(y=a,a=r,r=y),m.precision(g)):[[e,a],[n,r]]},m.step=function(y){return arguments.length?m.stepMajor(y).stepMinor(y):m.stepMinor()},m.stepMajor=function(y){return arguments.length?(u=+y[0],f=+y[1],m):[u,f]},m.stepMinor=function(y){return arguments.length?(l=+y[0],c=+y[1],m):[l,c]},m.precision=function(y){return arguments.length?(g=+y,d=jg(a,r,90),p=Jg(e,n,g),h=jg(o,s,90),_=Jg(i,t,g),m):g},m.extentMajor([[-180,-90+ht],[180,90-ht]]).extentMinor([[-180,-80-ht],[180,80+ht]])}function b0(){return cS()()}function uS(){Xi.point=dS}function dS(n,e){Xi.point=w0,S0=Sf=n,M0=Mf=e}function w0(n,e){bf.add(Mf*n-Sf*e),Sf=n,Mf=e}function fS(){w0(S0,M0)}function hS(n,e){n<Da&&(Da=n),n>Qs&&(Qs=n),e<Yl&&(Yl=e),e>Zl&&(Zl=e)}function Jr(n,e){wf+=n,Af+=e,++Ws}function $g(){Zn.point=pS}function pS(n,e){Zn.point=mS,Jr(Si=n,Mi=e)}function mS(n,e){var t=n-Si,i=e-Mi,r=Ai(t*t+i*i);Jl+=r*(Si+n)/2,$l+=r*(Mi+e)/2,Ia+=r,Jr(Si=n,Mi=e)}function Kg(){Zn.point=Jr}function gS(){Zn.point=vS}function xS(){E0(A0,T0)}function vS(n,e){Zn.point=E0,Jr(A0=Si=n,T0=Mi=e)}function E0(n,e){var t=n-Si,i=e-Mi,r=Ai(t*t+i*i);Jl+=r*(Si+n)/2,$l+=r*(Mi+e)/2,Ia+=r,r=Mi*n-Si*e,Tf+=r*(Si+n),Ef+=r*(Mi+e),qs+=r*3,Jr(Si=n,Mi=e)}function C0(n){this._context=n}function yS(n,e){eo.point=I0,R0=Xs=n,P0=Ys=e}function I0(n,e){Xs-=n,Ys-=e,Cf.add(Ai(Xs*Xs+Ys*Ys)),Xs=n,Ys=e}function L0(n){let e=1;this._+=n[0];for(let t=n.length;e<t;++e)this._+=arguments[e]+n[e]}function _S(n){let e=Math.floor(n);if(!(e>=0))throw new RangeError(`invalid digits: ${n}`);if(e>15)return L0;if(e!==Qg){let t=10**e;Qg=e,Kl=function(r){let a=1;this._+=r[0];for(let s=r.length;a<s;++a)this._+=Math.round(arguments[a]*t)/t+r[a]}}return Kl}function no(n,e){let t=3,i=4.5,r,a;function s(o){return o&&(typeof i=="function"&&a.pointRadius(+i.apply(this,arguments)),Yr(o,r(a))),a.result()}return s.area=function(o){return Yr(o,r(Xi)),Xi.result()},s.measure=function(o){return Yr(o,r(eo)),eo.result()},s.bounds=function(o){return Yr(o,r(jl)),jl.result()},s.centroid=function(o){return Yr(o,r(Zn)),Zn.result()},s.projection=function(o){return arguments.length?(r=o==null?(n=null,_f):(n=o).stream,s):n},s.context=function(o){return arguments.length?(a=o==null?(e=null,new Ql(t)):new C0(e=o),typeof i!="function"&&a.pointRadius(i),s):e},s.pointRadius=function(o){return arguments.length?(i=typeof o=="function"?o:(a.pointRadius(+o),+o),s):i},s.digits=function(o){if(!arguments.length)return t;if(o==null)t=null;else{let l=Math.floor(o);if(!(l>=0))throw new RangeError(`invalid digits: ${o}`);t=l}return e===null&&(a=new Ql(t)),s},s.projection(n).digits(t).context(e)}function If(n){return function(e){var t=new Rf;for(var i in n)t[i]=n[i];return t.stream=e,t}}function Rf(){}function Lf(n,e,t){var i=n.clipExtent&&n.clipExtent();return n.scale(150).translate([0,0]),i!=null&&n.clipExtent(null),Yr(t,n.stream(jl)),e(jl.result()),i!=null&&n.clipExtent(i),n}function k0(n,e,t){return Lf(n,function(i){var r=e[1][0]-e[0][0],a=e[1][1]-e[0][1],s=Math.min(r/(i[1][0]-i[0][0]),a/(i[1][1]-i[0][1])),o=+e[0][0]+(r-s*(i[1][0]+i[0][0]))/2,l=+e[0][1]+(a-s*(i[1][1]+i[0][1]))/2;n.scale(150*s).translate([o,l])},t)}function bS(n,e,t){return k0(n,[[0,0],e],t)}function SS(n,e,t){return Lf(n,function(i){var r=+e,a=r/(i[1][0]-i[0][0]),s=(r-a*(i[1][0]+i[0][0]))/2,o=-a*i[0][1];n.scale(150*a).translate([s,o])},t)}function MS(n,e,t){return Lf(n,function(i){var r=+e,a=r/(i[1][1]-i[0][1]),s=-a*i[0][0],o=(r-a*(i[1][1]+i[0][1]))/2;n.scale(150*a).translate([s,o])},t)}function i0(n,e){return+e?TS(n,e):AS(n)}function AS(n){return If({point:function(e,t){e=n(e,t),this.stream.point(e[0],e[1])}})}function TS(n,e){function t(i,r,a,s,o,l,c,u,f,d,p,h,_,g){var m=c-i,v=u-r,y=m*m+v*v;if(y>4*e&&_--){var b=s+d,T=o+p,M=l+h,x=Ai(b*b+T*T+M*M),S=wi(M/=x),D=Pt(Pt(M)-1)<ht||Pt(a-f)<ht?(a+f)/2:Zr(T,b),R=n(D,S),N=R[0],W=R[1],E=N-i,P=W-r,A=v*E-m*P;(A*A/y>e||Pt((m*E+v*P)/y-.5)>.3||s*d+o*p+l*h<wS)&&(t(i,r,a,s,o,l,N,W,D,b/=x,T/=x,M,_,g),g.point(N,W),t(N,W,D,b,T,M,c,u,f,d,p,h,_,g))}}return function(i){var r,a,s,o,l,c,u,f,d,p,h,_,g={point:m,lineStart:v,lineEnd:b,polygonStart:function(){i.polygonStart(),g.lineStart=T},polygonEnd:function(){i.polygonEnd(),g.lineStart=v}};function m(S,D){S=n(S,D),i.point(S[0],S[1])}function v(){f=NaN,g.point=y,i.lineStart()}function y(S,D){var R=jr([S,D]),N=n(S,D);t(f,d,u,p,h,_,f=N[0],d=N[1],u=S,p=R[0],h=R[1],_=R[2],n0,i),i.point(f,d)}function b(){g.point=m,i.lineEnd()}function T(){v(),g.point=M,g.lineEnd=x}function M(S,D){y(r=S,D),a=f,s=d,o=p,l=h,c=_,g.point=y}function x(){t(f,d,u,p,h,_,a,s,r,o,l,c,n0,i),g.lineEnd=b,b()}return g}}function CS(n){return If({point:function(e,t){var i=n(e,t);return this.stream.point(i[0],i[1])}})}function RS(n,e,t,i,r){function a(s,o){return s*=i,o*=r,[e+n*s,t-n*o]}return a.invert=function(s,o){return[(s-e)/n*i,(t-o)/n*r]},a}function r0(n,e,t,i,r,a){if(!a)return RS(n,e,t,i,r);var s=bt(a),o=xt(a),l=s*n,c=o*n,u=s/n,f=o/n,d=(o*t-s*e)/n,p=(o*e+s*t)/n;function h(_,g){return _*=i,g*=r,[l*_-c*g+e,t-c*_-l*g]}return h.invert=function(_,g){return[i*(u*_-f*g+d),r*(p-f*_-u*g)]},h}function D0(n){return PS(function(){return n})()}function PS(n){var e,t=150,i=480,r=250,a=0,s=0,o=0,l=0,c=0,u,f=0,d=1,p=1,h=null,_=Zg,g=null,m,v,y,b=_f,T=.5,M,x,S,D,R;function N(A){return S(A[0]*Qt,A[1]*Qt)}function W(A){return A=S.invert(A[0],A[1]),A&&[A[0]*Yn,A[1]*Yn]}N.stream=function(A){return D&&R===A?D:D=ES(CS(u)(_(M(b(R=A)))))},N.preclip=function(A){return arguments.length?(_=A,h=void 0,P()):_},N.postclip=function(A){return arguments.length?(b=A,g=m=v=y=null,P()):b},N.clipAngle=function(A){return arguments.length?(_=+A?sS(h=A*Qt):(h=null,Zg),P()):h*Yn},N.clipExtent=function(A){return arguments.length?(b=A==null?(g=m=v=y=null,_f):lS(g=+A[0][0],m=+A[0][1],v=+A[1][0],y=+A[1][1]),P()):g==null?null:[[g,m],[v,y]]},N.scale=function(A){return arguments.length?(t=+A,E()):t},N.translate=function(A){return arguments.length?(i=+A[0],r=+A[1],E()):[i,r]},N.center=function(A){return arguments.length?(a=A[0]%360*Qt,s=A[1]%360*Qt,E()):[a*Yn,s*Yn]},N.rotate=function(A){return arguments.length?(o=A[0]%360*Qt,l=A[1]%360*Qt,c=A.length>2?A[2]%360*Qt:0,E()):[o*Yn,l*Yn,c*Yn]},N.angle=function(A){return arguments.length?(f=A%360*Qt,E()):f*Yn},N.reflectX=function(A){return arguments.length?(d=A?-1:1,E()):d<0},N.reflectY=function(A){return arguments.length?(p=A?-1:1,E()):p<0},N.precision=function(A){return arguments.length?(M=i0(x,T=A*A),P()):Ai(T)},N.fitExtent=function(A,U){return k0(N,A,U)},N.fitSize=function(A,U){return bS(N,A,U)},N.fitWidth=function(A,U){return SS(N,A,U)},N.fitHeight=function(A,U){return MS(N,A,U)};function E(){var A=r0(t,0,0,d,p,f).apply(null,e(a,s)),U=r0(t,i-A[0],r-A[1],d,p,f);return u=Kb(o,l,c),x=vf(e,U),S=vf(u,x),M=i0(x,T),P()}function P(){return D=R=null,N}return function(){return e=n.apply(this,arguments),N.invert=e.invert&&W,E()}}function N0(n){return function(e,t){var i=bt(e),r=bt(t),a=n(i*r);return a===1/0?[2,0]:[a*r*xt(e),a*xt(t)]}}function io(n){return function(e,t){var i=Ai(e*e+t*t),r=n(i),a=xt(r),s=bt(r);return[Zr(e*a,i*s),wi(i&&t*a/i)]}}function kS(n,e){return[n,o0(l0((dn+e)/2))]}function Pf(n,e){return[n,e]}function U0(){return D0(Pf).scale(152.63)}function NS(n,e){var t=wi(ec*xt(e)),i=t*t,r=i*i*i;return[n*bt(t)/(ec*(js+3*Js*i+r*(7*$s+9*Ks*i))),t*(js+Js*i+r*($s+Ks*i))]}function US(n,e){var t=bt(e),i=bt(n)*t;return[t*xt(n)/i,xt(e)/i]}function BS(n,e){var t=e*e,i=t*t;return[n*(.8707-.131979*t+i*(-.013791+i*(.003971*t-.001529*i))),e*(1.007226+t*(.015085+i*(-.044475+.028874*t-.005916*i)))]}function B0(n,e){return[bt(e)*xt(n),xt(e)]}function F0(){return D0(B0).scale(249.5).clipAngle(90+ht)}function FS(n,e){var t=bt(e),i=1+bt(n)*t;return[t*xt(n)/i,xt(e)/i]}function OS(n,e){return[o0(l0((dn+e)/2)),-n]}var ht,a0,wt,dn,Gl,In,Yn,Qt,Pt,to,Zr,bt,Ul,s0,o0,xt,qb,Ai,l0,Ug,Bg,Wl,Og,u0,d0,pf,mf,gf,Yi,Gt,Pn,Yt,Un,Xr,h0,p0,La,Zs,xr,Zi,qi,Zg,Hs,zl,_f,df,bf,S0,M0,Sf,Mf,Xi,Da,Yl,Qs,Zl,jl,wf,Af,Ws,Jl,$l,Ia,Tf,Ef,qs,A0,T0,Si,Mi,Zn,Cf,ff,R0,P0,Xs,Ys,eo,Qg,Kl,e0,t0,Ql,n0,wS,ES,IS,LS,js,Js,$s,Ks,ec,DS,kf=fe(()=>{Ng();ht=1e-6,a0=1e-12,wt=Math.PI,dn=wt/2,Gl=wt/4,In=wt*2,Yn=180/wt,Qt=wt/180,Pt=Math.abs,to=Math.atan,Zr=Math.atan2,bt=Math.cos,Ul=Math.ceil,s0=Math.exp,o0=Math.log,xt=Math.sin,qb=Math.sign||function(n){return n>0?1:n<0?-1:0},Ai=Math.sqrt,l0=Math.tan;Ug={Feature:function(n,e){Hl(n.geometry,e)},FeatureCollection:function(n,e){for(var t=n.features,i=-1,r=t.length;++i<r;)Hl(t[i].geometry,e)}},Bg={Sphere:function(n,e){e.sphere()},Point:function(n,e){n=n.coordinates,e.point(n[0],n[1],n[2])},MultiPoint:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)n=t[i],e.point(n[0],n[1],n[2])},LineString:function(n,e){hf(n.coordinates,e,0)},MultiLineString:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)hf(t[i],e,0)},Polygon:function(n,e){Fg(n.coordinates,e)},MultiPolygon:function(n,e){for(var t=n.coordinates,i=-1,r=t.length;++i<r;)Fg(t[i],e)},GeometryCollection:function(n,e){for(var t=n.geometries,i=-1,r=t.length;++i<r;)Hl(t[i],e)}};Wl=new Rn,Og=new Rn,Yi={point:fn,lineStart:fn,lineEnd:fn,polygonStart:function(){Wl=new Rn,Yi.lineStart=Xb,Yi.lineEnd=Yb},polygonEnd:function(){var n=+Wl;Og.add(n<0?In+n:n),this.lineStart=this.lineEnd=this.point=fn},sphere:function(){Og.add(In)}};qi={point:xf,lineStart:zg,lineEnd:Vg,polygonStart:function(){qi.point=g0,qi.lineStart=jb,qi.lineEnd=Jb,Zs=new Rn,Yi.polygonStart()},polygonEnd:function(){Yi.polygonEnd(),qi.point=xf,qi.lineStart=zg,qi.lineEnd=Vg,Wl<0?(Gt=-(Yt=180),Pn=-(Un=90)):Zs>ht?Un=90:Zs<-ht&&(Pn=-90),Zi[0]=Gt,Zi[1]=Yt},sphere:function(){Gt=-(Yt=180),Pn=-(Un=90)}};yf.invert=yf;Zg=_0(function(){return!0},iS,aS,[-wt,-dn]);Hs=1e9,zl=-Hs;_f=n=>n,df=new Rn,bf=new Rn,Xi={point:fn,lineStart:fn,lineEnd:fn,polygonStart:function(){Xi.lineStart=uS,Xi.lineEnd=fS},polygonEnd:function(){Xi.lineStart=Xi.lineEnd=Xi.point=fn,df.add(Pt(bf)),bf=new Rn},result:function(){var n=df/2;return df=new Rn,n}};Da=1/0,Yl=Da,Qs=-Da,Zl=Qs,jl={point:hS,lineStart:fn,lineEnd:fn,polygonStart:fn,polygonEnd:fn,result:function(){var n=[[Da,Yl],[Qs,Zl]];return Qs=Zl=-(Yl=Da=1/0),n}};wf=0,Af=0,Ws=0,Jl=0,$l=0,Ia=0,Tf=0,Ef=0,qs=0,Zn={point:Jr,lineStart:$g,lineEnd:Kg,polygonStart:function(){Zn.lineStart=gS,Zn.lineEnd=xS},polygonEnd:function(){Zn.point=Jr,Zn.lineStart=$g,Zn.lineEnd=Kg},result:function(){var n=qs?[Tf/qs,Ef/qs]:Ia?[Jl/Ia,$l/Ia]:Ws?[wf/Ws,Af/Ws]:[NaN,NaN];return wf=Af=Ws=Jl=$l=Ia=Tf=Ef=qs=0,n}};C0.prototype={_radius:4.5,pointRadius:function(n){return this._radius=n,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(n,e){switch(this._point){case 0:{this._context.moveTo(n,e),this._point=1;break}case 1:{this._context.lineTo(n,e);break}default:{this._context.moveTo(n+this._radius,e),this._context.arc(n,e,this._radius,0,In);break}}},result:fn};Cf=new Rn,eo={point:fn,lineStart:function(){eo.point=yS},lineEnd:function(){ff&&I0(R0,P0),eo.point=fn},polygonStart:function(){ff=!0},polygonEnd:function(){ff=null},result:function(){var n=+Cf;return Cf=new Rn,n}};Ql=class{constructor(e){this._append=e==null?L0:_S(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==e0||this._append!==Kl){let i=this._radius,r=this._;this._="",this._append`m0,${i}a${i},${i} 0 1,1 0,${-2*i}a${i},${i} 0 1,1 0,${2*i}z`,e0=i,Kl=this._append,t0=this._,this._=r}this._+=t0;break}}}result(){let e=this._;return this._="",e.length?e:null}};Rf.prototype={constructor:Rf,point:function(n,e){this.stream.point(n,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};n0=16,wS=bt(30*Qt);ES=If({point:function(n,e){this.stream.point(n*Qt,e*Qt)}});IS=N0(function(n){return Ai(2/(1+n))});IS.invert=io(function(n){return 2*wi(n/2)});LS=N0(function(n){return(n=c0(n))&&n/xt(n)});LS.invert=io(function(n){return n});kS.invert=function(n,e){return[n,2*to(s0(e))-dn]};Pf.invert=Pf;js=1.340264,Js=-.081106,$s=893e-6,Ks=.003796,ec=Ai(3)/2,DS=12;NS.invert=function(n,e){for(var t=e,i=t*t,r=i*i*i,a=0,s,o,l;a<DS&&(o=t*(js+Js*i+r*($s+Ks*i))-e,l=js+3*Js*i+r*(7*$s+9*Ks*i),t-=s=o/l,i=t*t,r=i*i*i,!(Pt(s)<a0));++a);return[ec*n*(js+3*Js*i+r*(7*$s+9*Ks*i))/bt(t),wi(xt(t)/ec)]};US.invert=io(to);BS.invert=function(n,e){var t=e,i=25,r;do{var a=t*t,s=a*a;t-=r=(t*(1.007226+a*(.015085+s*(-.044475+.028874*a-.005916*s)))-e)/(1.007226+a*(.015085*3+s*(-.044475*7+.028874*9*a-.005916*11*s)))}while(Pt(r)>ht&&--i>0);return[n/(.8707+(a=t*t)*(-.131979+a*(-.013791+a*a*a*(.003971-.001529*a)))),t]};B0.invert=io(wi);FS.invert=io(function(n){return 2*to(n)});OS.invert=function(n,e){return[-e,2*to(s0(n))-dn]}});function Df(n){return n}var Nf=fe(()=>{});function tc(n){if(n==null)return Df;var e,t,i=n.scale[0],r=n.scale[1],a=n.translate[0],s=n.translate[1];return function(o,l){l||(e=t=0);var c=2,u=o.length,f=new Array(u);for(f[0]=(e+=o[0])*i+a,f[1]=(t+=o[1])*r+s;c<u;)f[c]=o[c],++c;return f}}var nc=fe(()=>{Nf()});var Uf=fe(()=>{nc()});function O0(n,e){for(var t,i=n.length,r=i-e;r<--i;)t=n[r],n[r++]=n[i],n[i]=t}var z0=fe(()=>{});function ro(n,e){return typeof e=="string"&&(e=n.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(t){return V0(n,t)})}:V0(n,e)}function V0(n,e){var t=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,a=Bf(n,e);return t==null&&i==null?{type:"Feature",properties:r,geometry:a}:i==null?{type:"Feature",id:t,properties:r,geometry:a}:{type:"Feature",id:t,bbox:i,properties:r,geometry:a}}function Bf(n,e){var t=tc(n.transform),i=n.arcs;function r(u,f){f.length&&f.pop();for(var d=i[u<0?~u:u],p=0,h=d.length;p<h;++p)f.push(t(d[p],p));u<0&&O0(f,h)}function a(u){return t(u)}function s(u){for(var f=[],d=0,p=u.length;d<p;++d)r(u[d],f);return f.length<2&&f.push(f[0]),f}function o(u){for(var f=s(u);f.length<4;)f.push(f[0]);return f}function l(u){return u.map(o)}function c(u){var f=u.type,d;switch(f){case"GeometryCollection":return{type:f,geometries:u.geometries.map(c)};case"Point":d=a(u.coordinates);break;case"MultiPoint":d=u.coordinates.map(a);break;case"LineString":d=s(u.arcs);break;case"MultiLineString":d=u.arcs.map(s);break;case"Polygon":d=l(u.arcs);break;case"MultiPolygon":d=u.arcs.map(l);break;default:return null}return{type:f,coordinates:d}}return c(e)}var ic=fe(()=>{z0();nc()});var Ff=fe(()=>{});var G0=fe(()=>{ic();Ff()});var H0=fe(()=>{ic();Ff()});var W0=fe(()=>{});var q0=fe(()=>{W0()});var Of=fe(()=>{Nf()});var X0=fe(()=>{Uf();Of()});var zf=fe(()=>{Uf();ic();G0();H0();q0();X0();nc();Of()});var rc,Y0=fe(()=>{rc={AW:["Aruba","Americas","533",12.5,-69.96666666],AF:["Afghanistan","Asia","004",33,65],AO:["Angola","Africa","024",-12.5,18.5],AI:["Anguilla","Americas","660",18.25,-63.16666666],AX:["\xC5land Islands","Europe","248",60.116667,19.9],AL:["Albania","Europe","008",41,20],AD:["Andorra","Europe","020",42.5,1.5],AE:["United Arab Emirates","Asia","784",24,54],AR:["Argentina","Americas","032",-34,-64],AM:["Armenia","Asia","051",40,45],AS:["American Samoa","Oceania","016",-14.33333333,-170],AQ:["Antarctica","Antarctic","010",-90,0],TF:["French Southern and Antarctic Lands","Antarctic","260",-49.25,69.167],AG:["Antigua and Barbuda","Americas","028",17.05,-61.8],AU:["Australia","Oceania","036",-27,133],AT:["Austria","Europe","040",47.33333333,13.33333333],AZ:["Azerbaijan","Asia","031",40.5,47.5],BI:["Burundi","Africa","108",-3.5,30],BE:["Belgium","Europe","056",50.83333333,4],BJ:["Benin","Africa","204",9.5,2.25],BF:["Burkina Faso","Africa","854",13,-2],BD:["Bangladesh","Asia","050",24,90],BG:["Bulgaria","Europe","100",43,25],BH:["Bahrain","Asia","048",26,50.55],BS:["Bahamas","Americas","044",24.25,-76],BA:["Bosnia and Herzegovina","Europe","070",44,18],BL:["Saint Barth\xE9lemy","Americas","652",18.5,-63.41666666],SH:["Saint Helena, Ascension and Tristan da Cunha","Africa","654",-15.95,-5.72],BY:["Belarus","Europe","112",53,28],BZ:["Belize","Americas","084",17.25,-88.75],BM:["Bermuda","Americas","060",32.33333333,-64.75],BO:["Bolivia","Americas","068",-17,-65],BQ:["Caribbean Netherlands","Americas","535",12.18,-68.25],BR:["Brazil","Americas","076",-10,-55],BB:["Barbados","Americas","052",13.16666666,-59.53333333],BN:["Brunei","Asia","096",4.5,114.66666666],BT:["Bhutan","Asia","064",27.5,90.5],BV:["Bouvet Island","Antarctic","074",-54.43333333,3.4],BW:["Botswana","Africa","072",-22,24],CF:["Central African Republic","Africa","140",7,21],CA:["Canada","Americas","124",60,-95],CC:["Cocos (Keeling) Islands","Oceania","166",-12.5,96.83333333],CH:["Switzerland","Europe","756",47,8],CL:["Chile","Americas","152",-30,-71],CN:["China","Asia","156",35,105],CI:["Ivory Coast","Africa","384",8,-5],CM:["Cameroon","Africa","120",6,12],CD:["DR Congo","Africa","180",0,25],CG:["Republic of the Congo","Africa","178",-1,15],CK:["Cook Islands","Oceania","184",-21.23333333,-159.76666666],CO:["Colombia","Americas","170",4,-72],KM:["Comoros","Africa","174",-12.16666666,44.25],CV:["Cape Verde","Africa","132",16,-24],CR:["Costa Rica","Americas","188",10,-84],CU:["Cuba","Americas","192",21.5,-80],CW:["Cura\xE7ao","Americas","531",12.116667,-68.933333],CX:["Christmas Island","Oceania","162",-10.5,105.66666666],KY:["Cayman Islands","Americas","136",19.5,-80.5],CY:["Cyprus","Europe","196",35,33],CZ:["Czechia","Europe","203",49.75,15.5],DE:["Germany","Europe","276",51,9],DJ:["Djibouti","Africa","262",11.5,43],DM:["Dominica","Americas","212",15.41666666,-61.33333333],DK:["Denmark","Europe","208",56,10],DO:["Dominican Republic","Americas","214",19,-70.66666666],DZ:["Algeria","Africa","012",28,3],EC:["Ecuador","Americas","218",-2,-77.5],EG:["Egypt","Africa","818",27,30],ER:["Eritrea","Africa","232",15,39],EH:["Western Sahara","Africa","732",24.5,-13],ES:["Spain","Europe","724",40,-4],EE:["Estonia","Europe","233",59,26],ET:["Ethiopia","Africa","231",8,38],FI:["Finland","Europe","246",64,26],FJ:["Fiji","Oceania","242",-18,175],FK:["Falkland Islands","Americas","238",-51.75,-59],FR:["France","Europe","250",46,2],FO:["Faroe Islands","Europe","234",62,-7],FM:["Micronesia","Oceania","583",6.91666666,158.25],GA:["Gabon","Africa","266",-1,11.75],GB:["United Kingdom","Europe","826",54,-2],GE:["Georgia","Asia","268",42,43.5],GG:["Guernsey","Europe","831",49.46666666,-2.58333333],GH:["Ghana","Africa","288",8,-2],GI:["Gibraltar","Europe","292",36.13333333,-5.35],GN:["Guinea","Africa","324",11,-10],GP:["Guadeloupe","Americas","312",16.25,-61.583333],GM:["Gambia","Africa","270",13.46666666,-16.56666666],GW:["Guinea-Bissau","Africa","624",12,-15],GQ:["Equatorial Guinea","Africa","226",2,10],GR:["Greece","Europe","300",39,22],GD:["Grenada","Americas","308",12.11666666,-61.66666666],GL:["Greenland","Americas","304",72,-40],GT:["Guatemala","Americas","320",15.5,-90.25],GF:["French Guiana","Americas","254",4,-53],GU:["Guam","Oceania","316",13.46666666,144.78333333],GY:["Guyana","Americas","328",5,-59],HK:["Hong Kong","Asia","344",22.267,114.188],HM:["Heard Island and McDonald Islands","Antarctic","334",-53.1,72.51666666],HN:["Honduras","Americas","340",15,-86.5],HR:["Croatia","Europe","191",45.16666666,15.5],HT:["Haiti","Americas","332",19,-72.41666666],HU:["Hungary","Europe","348",47,20],ID:["Indonesia","Asia","360",-5,120],IM:["Isle of Man","Europe","833",54.25,-4.5],IN:["India","Asia","356",20,77],IO:["British Indian Ocean Territory","Africa","086",-6,71.5],IE:["Ireland","Europe","372",53,-8],IR:["Iran","Asia","364",32,53],IQ:["Iraq","Asia","368",33,44],IS:["Iceland","Europe","352",65,-18],IL:["Israel","Asia","376",31.47,35.13],IT:["Italy","Europe","380",42.83333333,12.83333333],JM:["Jamaica","Americas","388",18.25,-77.5],JE:["Jersey","Europe","832",49.25,-2.16666666],JO:["Jordan","Asia","400",31,36],JP:["Japan","Asia","392",36,138],KZ:["Kazakhstan","Asia","398",48,68],KE:["Kenya","Africa","404",1,38],KG:["Kyrgyzstan","Asia","417",41,75],KH:["Cambodia","Asia","116",13,105],KI:["Kiribati","Oceania","296",1.41666666,173],KN:["Saint Kitts and Nevis","Americas","659",17.33333333,-62.75],KR:["South Korea","Asia","410",37,127.5],XK:["Kosovo","Europe","",42.666667,21.166667],KW:["Kuwait","Asia","414",29.5,45.75],LA:["Laos","Asia","418",18,105],LB:["Lebanon","Asia","422",33.83333333,35.83333333],LR:["Liberia","Africa","430",6.5,-9.5],LY:["Libya","Africa","434",25,17],LC:["Saint Lucia","Americas","662",13.88333333,-60.96666666],LI:["Liechtenstein","Europe","438",47.26666666,9.53333333],LK:["Sri Lanka","Asia","144",7,81],LS:["Lesotho","Africa","426",-29.5,28.5],LT:["Lithuania","Europe","440",56,24],LU:["Luxembourg","Europe","442",49.75,6.16666666],LV:["Latvia","Europe","428",57,25],MO:["Macau","Asia","446",22.16666666,113.55],MF:["Saint Martin","Americas","663",18.08333333,-63.95],MA:["Morocco","Africa","504",32,-5],MC:["Monaco","Europe","492",43.73333333,7.4],MD:["Moldova","Europe","498",47,29],MG:["Madagascar","Africa","450",-20,47],MV:["Maldives","Asia","462",3.25,73],MX:["Mexico","Americas","484",23,-102],MH:["Marshall Islands","Oceania","584",9,168],MK:["North Macedonia","Europe","807",41.83333333,22],ML:["Mali","Africa","466",17,-4],MT:["Malta","Europe","470",35.83333333,14.58333333],MM:["Myanmar","Asia","104",22,98],ME:["Montenegro","Europe","499",42.5,19.3],MN:["Mongolia","Asia","496",46,105],MP:["Northern Mariana Islands","Oceania","580",15.2,145.75],MZ:["Mozambique","Africa","508",-18.25,35],MR:["Mauritania","Africa","478",20,-12],MS:["Montserrat","Americas","500",16.75,-62.2],MQ:["Martinique","Americas","474",14.666667,-61],MU:["Mauritius","Africa","480",-20.28333333,57.55],MW:["Malawi","Africa","454",-13.5,34],MY:["Malaysia","Asia","458",2.5,112.5],YT:["Mayotte","Africa","175",-12.83333333,45.16666666],NA:["Namibia","Africa","516",-22,17],NC:["New Caledonia","Oceania","540",-21.5,165.5],NE:["Niger","Africa","562",16,8],NF:["Norfolk Island","Oceania","574",-29.03333333,167.95],NG:["Nigeria","Africa","566",10,8],NI:["Nicaragua","Americas","558",13,-85],NU:["Niue","Oceania","570",-19.03333333,-169.86666666],NL:["Netherlands","Europe","528",52.5,5.75],NO:["Norway","Europe","578",62,10],NP:["Nepal","Asia","524",28,84],NR:["Nauru","Oceania","520",-.53333333,166.91666666],NZ:["New Zealand","Oceania","554",-41,174],OM:["Oman","Asia","512",21,57],PK:["Pakistan","Asia","586",30,70],PA:["Panama","Americas","591",9,-80],PN:["Pitcairn Islands","Oceania","612",-25.06666666,-130.1],PE:["Peru","Americas","604",-10,-76],PH:["Philippines","Asia","608",13,122],PW:["Palau","Oceania","585",7.5,134.5],PG:["Papua New Guinea","Oceania","598",-6,147],PL:["Poland","Europe","616",52,20],PR:["Puerto Rico","Americas","630",18.25,-66.5],KP:["North Korea","Asia","408",40,127],PT:["Portugal","Europe","620",39.5,-8],PY:["Paraguay","Americas","600",-23,-58],PS:["Palestine","Asia","275",31.9,35.2],PF:["French Polynesia","Oceania","258",-15,-140],QA:["Qatar","Asia","634",25.5,51.25],RE:["R\xE9union","Africa","638",-21.15,55.5],RO:["Romania","Europe","642",46,25],RU:["Russia","Europe","643",60,100],RW:["Rwanda","Africa","646",-2,30],SA:["Saudi Arabia","Asia","682",25,45],SD:["Sudan","Africa","729",15,30],SN:["Senegal","Africa","686",14,-14],SG:["Singapore","Asia","702",1.36666666,103.8],GS:["South Georgia","Antarctic","239",-54.5,-37],SJ:["Svalbard and Jan Mayen","Europe","744",78,20],SB:["Solomon Islands","Oceania","090",-8,159],SL:["Sierra Leone","Africa","694",8.5,-11.5],SV:["El Salvador","Americas","222",13.83333333,-88.91666666],SM:["San Marino","Europe","674",43.76666666,12.41666666],SO:["Somalia","Africa","706",10,49],PM:["Saint Pierre and Miquelon","Americas","666",46.83333333,-56.33333333],RS:["Serbia","Europe","688",44,21],SS:["South Sudan","Africa","728",7,30],ST:["S\xE3o Tom\xE9 and Pr\xEDncipe","Africa","678",1,7],SR:["Suriname","Americas","740",4,-56],SK:["Slovakia","Europe","703",48.66666666,19.5],SI:["Slovenia","Europe","705",46.11666666,14.81666666],SE:["Sweden","Europe","752",62,15],SZ:["Eswatini","Africa","748",-26.5,31.5],SX:["Sint Maarten","Americas","534",18.033333,-63.05],SC:["Seychelles","Africa","690",-4.58333333,55.66666666],SY:["Syria","Asia","760",35,38],TC:["Turks and Caicos Islands","Americas","796",21.75,-71.58333333],TD:["Chad","Africa","148",15,19],TG:["Togo","Africa","768",8,1.16666666],TH:["Thailand","Asia","764",15,100],TJ:["Tajikistan","Asia","762",39,71],TK:["Tokelau","Oceania","772",-9,-172],TM:["Turkmenistan","Asia","795",40,60],TL:["Timor-Leste","Asia","626",-8.83333333,125.91666666],TO:["Tonga","Oceania","776",-20,-175],TT:["Trinidad and Tobago","Americas","780",11,-61],TN:["Tunisia","Africa","788",34,9],TR:["T\xFCrkiye","Asia","792",39,35],TV:["Tuvalu","Oceania","798",-8,178],TW:["Taiwan","Asia","158",23.5,121],TZ:["Tanzania","Africa","834",-6,35],UG:["Uganda","Africa","800",1,32],UA:["Ukraine","Europe","804",49,32],UM:["United States Minor Outlying Islands","Americas","581",19.3,166.633333],UY:["Uruguay","Americas","858",-33,-56],US:["United States","Americas","840",38,-97],UZ:["Uzbekistan","Asia","860",41,64],VA:["Vatican City","Europe","336",41.9,12.45],VC:["Saint Vincent and the Grenadines","Americas","670",13.25,-61.2],VE:["Venezuela","Americas","862",8,-66],VG:["British Virgin Islands","Americas","092",18.431383,-64.62305],VI:["United States Virgin Islands","Americas","850",18.35,-64.933333],VN:["Vietnam","Asia","704",16.16666666,107.83333333],VU:["Vanuatu","Oceania","548",-16,167],WF:["Wallis and Futuna","Oceania","876",-13.3,-176.2],WS:["Samoa","Oceania","882",-13.58333333,-172.33333333],YE:["Yemen","Asia","887",15,48],ZA:["South Africa","Africa","710",-29,24],ZM:["Zambia","Africa","894",-15,30],ZW:["Zimbabwe","Africa","716",-20,30]}});function sc(n,e=Date.now()){let t=n.filter(c=>$r(c,7,e)),i=t.length,r=new Set(t.flatMap(c=>c.c)).size,a=t.filter(c=>c.money||c.recordCount>0).length,s=t.filter(c=>/disruption|ransomware|theft|destruction/i.test(c.cat)).length,o=[Math.min(40,4*i),Math.min(25,5*r),Math.min(20,s*5),Math.min(15,a*5)],l=o.reduce((c,u)=>c+u,0);return{week:t,places:r,factors:o,score:l,label:["Minimal","Guarded","Elevated","Severe","Critical"][Math.max(0,Math.ceil(l/20)-1)],single:t.filter(c=>c.reports?.length===1).length}}function ao(n){let e={B_maha:{returned:["INR",392e5],frozen:["INR",17e7]},B_banpara:{transferred:["BRL",8494558]},E842:{stolen:["USD",81e6]},E1144:{stolen:["USD",135e5]}};return{...n.money?{reported:n.money}:{},...e[n.id],...n.amount}}function ji(n){let e={reported:{},stolen:{},returned:{},transferred:{},frozen:{},records:0},t=new Set;for(let i of n)if(!(i.id&&t.has(i.id))){t.add(i.id);for(let[r,a]of Object.entries(ao(i))){if(!Object.hasOwn(e,r)||r==="records"||!Array.isArray(a))continue;let[s,o]=a;/^[A-Z]{3}$/.test(s)&&Number.isFinite(o)&&o>0&&(e[r][s]=(e[r][s]||0)+o)}Number.isSafeInteger(i.recordCount)&&i.recordCount>0&&(e.records+=i.recordCount)}return e}function Z0(n,e,t,i=[]){let r=ac(e),a=/24 hours|today|last day/.test(r)?1:/week|7 days/.test(r)?7:/month|30 days/.test(r)?30:0,s=r.match(/\b(?:19|20)\d\d\b/)?.[0],o=/loss|lost|cost|stole|stolen|amount|financial damage|recover|money/.test(r),l=/actor|group|who |gang|responsib/.test(r),c=new Set(r.split(" ").filter(m=>m.length>=3&&!/^(and|the|are|for|was|what|who|how|were|did|bank|banks|this|has|have|can|with|about|from|that|which|its|any|there|most|new|reported|attack|attacks|incident|incidents|hack|hacked|data|breach|national|central|largest|united|group|latest|news|recent|their|loss|why|where|when|these|them|country|financial|corporation|customers)$/.test(m))),u=m=>[m.org,At(m),...m.c.map(v=>t[v]?.[0]),...m.aliases||[]].some(v=>v&&ac(v).split(" ").some(y=>c.has(y))),f=n.filter(m=>m.org&&m.org!=="Not available"&&r.includes(ac(m.org))),d=f.length?f:n.filter(u),h=(d.length?d:i.length&&!a&&!s&&!/all banks|worldwide|global/.test(r)?n.filter(m=>i.includes(m.id)):n).filter(m=>(!a||$r(m,a))&&(!s||Lt(m)?.startsWith(s))).sort(Mn);if(!d.length&&(!i.length||a||s||/worldwide|global/.test(r))){o&&(h=h.filter(m=>m.money||m.loss||["E842","E1144"].includes(m.id))),l&&(h=h.filter(m=>At(m))),/\bai\b|artificial intelligence/.test(r)&&(h=h.filter(m=>m.ai));for(let m of["ransomware","ddos","data breach"])r.includes(m)&&(h=h.filter(v=>ac(v.cat+" "+v.title+" "+v.impact).includes(m)))}o&&h.sort((m,v)=>+!!(v.money||["E842","E1144"].includes(v.id))-+!!(m.money||["E842","E1144"].includes(m.id)));let _=ji(h),g=h.length+" matching bank incident"+(h.length===1?"":"s")+(a?" in the last "+a+" day"+(a>1?"s":""):s?" in "+s:"")+".";if(o&&(g+=" Reported estimates \xB7 "+ai(_.reported)+". Documented theft \xB7 "+ai(_.stolen)+". Documented returns \xB7 "+ai(_.returned)+"."),/countr/.test(r)){let m={};for(let v of h)for(let y of v.c)if(o){let b=ji([v]);for(let[T,M]of Object.entries({...b.reported,...b.stolen}))m[T]??={},m[T][y]=(m[T][y]||0)+M}else m.incidents??={},m.incidents[y]=(m.incidents[y]||0)+1;for(let[v,y]of Object.entries(m)){let[b,T]=Object.entries(y).sort((M,x)=>x[1]-M[1])[0];g+=" "+t[b][0]+" leads \xB7 "+T.toLocaleString("en-US")+" "+v+"."}}return h.length||(g="No matching bank reports in the available coverage. Try another institution or a wider period."),{intro:g,found:h}}var WS,Vf,At,Lt,Ji,Mn,$r,ai,ac,$i=fe(()=>{WS={E3585:"LockBit",E2773:"LockBit",E2253:"LockBit",E2422:"BlackCat",E2291:"Anonymous Sudan",E2151:"Anonymous Sudan",E2015:"NB65",E1753:"IT Army of Ukraine",E1818:"IT Army of Ukraine",E1653:"IT Army of Ukraine",E1945:"NoName057(16)",E2297:"NoName057(16)",E1056:"Lazarus",E842:"Lazarus",E911:"Lazarus",E817:"Lazarus",E752:"Lazarus",E1134:"APT38",E769:"Monte Melkonian Cyber Army",E902:"Monte Melkonian Cyber Army",E4079:"Near2tlg",B_sepah:"Predatory Sparrow"},Vf={BlackCat:"ALPHV",Lazarus:"HIDDEN COBRA (overlapping designation)","Monte Melkonian Cyber Army":"MMCA"},At=n=>WS[n.id]||n.group||"",Lt=n=>n.reports?.at(-1)?.date||n.date,Ji=n=>n.reports?.[0]?.link||n.links?.find(e=>e.startsWith("https://"))||"https://zenodo.org/records/14965395",Mn=(n,e)=>(Lt(e)||"").localeCompare(Lt(n)||""),$r=(n,e,t=Date.now())=>{let i=t-Date.parse(Lt(n));return i>=0&&i<e*864e5};ai=n=>Object.entries(n).map(([e,t])=>e+" "+t.toLocaleString("en-US")).join(" \xB7 ")||"Unknown",ac=n=>String(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()});function qS(){return oc||(oc=fetch("/world.json",{signal:AbortSignal.timeout(8e3)}).then(n=>n.json()).then(n=>ro(n,n.objects.countries).features).catch(()=>(oc=null,[]))),oc}async function Q0(n,e,t,i,r){let a=await qS(),[,,,s=15,o=12]=rc[e.c[0]]||[],l=F0().rotate([-o,-s]).translate([0,0]).scale(r),c=no(l,n);n.save(),n.translate(t,i);function u(h,_,g=0){n.beginPath(),n.arc(0,0,h,0,Math.PI*2),g?(n.lineWidth=g,n.strokeStyle=_,n.stroke()):(n.fillStyle=_,n.fill())}let f=n.createRadialGradient(0,0,0,0,0,r*1.26);f.addColorStop(0,"#16d77a44"),f.addColorStop(.78,"#24d58f38"),f.addColorStop(1,"#16a56700"),u(r*1.26,f),u(r*1.13,"#38ffa92c",1.2),u(r,"#06201c");let d=e.c.map(h=>rc[h]?.[2]).filter(Boolean);for(let h of a){let _=h.id&&d.includes(h.id)||e.c.includes({Kosovo:"XK",France:"FR",Norway:"NO"}[h.properties.name]);n.beginPath(),c(h),n.fillStyle=_?"#61ffb4":"#10503d",n.fill(),n.strokeStyle=_?"#d4ffe9":"#439679",n.lineWidth=_?1.9:.95,n.stroke()}n.beginPath(),c(b0()),n.strokeStyle="#91ffca33",n.lineWidth=.8,n.stroke();let p=n.createRadialGradient(-r*.32,-r*.32,0,0,0,r);p.addColorStop(0,"#33f2ae16"),p.addColorStop(.54,"#0225190a"),p.addColorStop(.95,"#000908be"),p.addColorStop(1,"#0bc58223"),u(r,p),u(r,"#85ffcf95",1.8),a.length&&rc[e.c[0]]&&(u(r*.13,"#a0ffbe66",1.7),u(r*.072,"#c9ffe4",2.4),u(r*.035,"#002516"),u(r*.019,"#cdffe4")),n.restore()}function Hf(n,e,t,i){let r=[],a="";for(let s of e.trim().split(/\s+/)){let o=a?a+" "+s:s;if(n.measureText(o).width<=t){a=o;continue}a&&r.push(a),a="";for(let l of s)n.measureText(a+l).width>t&&(r.push(a),a=""),a+=l}if(a&&r.push(a),r.length>i){let s=Array.from(r[i-1]);for(;s.length&&n.measureText(s.join("")+"\u2026").width>t;)s.pop();r[i-1]=s.join("")+"\u2026"}return r.slice(0,i)}async function XS(n,e,t){n.width=1600,n.height=900;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1570,890);r.addColorStop(0,"#0a2b23"),r.addColorStop(.5,"#041411"),r.addColorStop(1,"#071d17"),i.fillStyle=r,i.fillRect(0,0,1600,900),i.fillStyle="#8dffc620";for(let p=25;p<1600;p+=24)for(let h=22;h<900;h+=24)i.fillRect(p,h,2,2);await Promise.all([document.fonts.ready,Q0(i,e,1250,438,266)]);let a="#73ffb4",s="#edfff7",o="#add2c3";function l(p,h,_,g,m=s,v=!1,y=1460,b=600){i.fillStyle=m,i.font=v?"500 "+g+"px Plex,monospace":b+" "+g+"px Space,sans-serif",i.fillText(Hf(i,p,y,1)[0]||"",h,_)}i.fillStyle=a,i.fillRect(74,64,9,42),l("Bankrupt.exe",105,101,46),l("BANK INCIDENT    /    "+e.id,969,94,25,a,!0,552),i.fillStyle="#5ccb9959",i.fillRect(74,145,1450,2),i.fillRect(74,751,1450,2),l(t(e).toUpperCase(),74,237,30,a,!0,802);let c=Na(e),u=92,f;do{if(i.font="700 "+u+"px Space,sans-serif",f=Hf(i,c,811,9),f.length<=2||u<=48)break;u-=4}while(!0);Hf(i,c,811,2).forEach((p,h)=>l(p,70,277+u+h*u*1.06,u,s,!1,818,700)),l(so(e),74,529,50,s,!1,820,500),l(K0(e).toUpperCase(),74,636,24,o,!0),l(Yf(e),74,693,38),l("ASSESSMENT",504,636,24,o,!0),l(qf(e),504,693,38,s,!1,405),l("COUNTRY REFERENCE",1115,737,22,o,!0),l("Source  /  "+(Xf(e)[0]?.source||"Archive"),74,831,26,o,!0,695),i.textAlign="right";let d=location.host+"/#incident="+encodeURIComponent(e.id);l(d,1524,831,Math.min(25,Math.floor(1200/d.length)),a,!0,748)}function ex({banksNow:n,esc:e,icon:t,locations:i,geo:r,launchRow:a,mark:s}){let o=document.createElement("dialog");o.id="prPanel",o.setAttribute("aria-labelledby","prName"),document.body.append(o);let l="",c="",u="",f=0,d,p="",h;function _(){if(h){let A=h;setTimeout(()=>URL.revokeObjectURL(A),3e4)}h=null}let g=[["bank","Landmark","Profile"],["graph","Network","Connections"],["card","Share2","Share graphic"]],m=(A,U,B,O="",F="")=>'<button type="button" class="'+O+'" data-pr="'+A+'" data-rid="'+e(U)+'" '+F+">"+B+"</button>",v=(A,U,B,O,F="")=>m(A,U,t(B,16)+"<span>"+e(O)+"</span>",F),y=(A,U)=>'<div class="prTabs" role="group" aria-label="Bank research">'+g.map(([B,O,F])=>m(B,A.id,t(O,17)+"<span>"+F+"</span>","",'aria-pressed="'+(B===U)+'"')).join("")+"</div>",b=A=>y(A,""),T=A=>n().find(U=>U.id===A),M=A=>'<div class="prSources">'+Xf(A).map(U=>'<a rel="noopener noreferrer" target="_blank" href="'+e(U.url)+'">'+e(U.source)+t("ArrowUpRight",14)+"</a>").join("")+"</div>",x=A=>v("case",A.id,"ArrowUpRight","View incident","prLink");function S(A,U){let B=U.filter(G=>$0(A,G)).sort(Mn),O=j0(B.flatMap(G=>Xf(G).map(ne=>ne.url))).length;return'<div class="prBanner"><div><div class="prMicro">All recorded periods</div><div class="prFacts">'+[[B.length,"Incidents"],[O,"Sources"],[j0(B.map(so)).length,"Attack types"]].map(([G,ne])=>"<div><strong>"+G+"</strong><span>"+ne+"</span></div>").join("")+"</div><p>"+(Wf(A)?"History matches the institution name and country on file. Coverage varies by year.":"This record covers a group or unnamed institution. Its history is limited to this case.")+'</p></div><canvas width="460" height="400" aria-hidden="true"></canvas></div><div class="prStep">Incident history</div><div class="prTimeline">'+B.map(G=>'<article><div class="prMeta">'+e(K0(G)+" \xB7 "+Yf(G))+"<em>"+e(qf(G))+"</em></div><h3>"+e(G.title||so(G))+"</h3><p>"+e(G.impact||G.evidence)+'</p><div class="prMeta">'+e([so(G),At(G)&&"Reported group \xB7 "+At(G),G.records||G.loss].filter(Boolean).join("  /  "))+"</div>"+M(G)+'<div class="prLine">'+x(G)+v("card",G.id,"Share2","Graphic","prLink")+"</div></article>").join("")+"</div>"}function D(A,U){let B=[{title:Na(A),type:"Institution",symbol:"Landmark",test:pe=>$0(A,pe)},...A.c.map(pe=>({title:r(pe),type:"Country",symbol:"Earth",test:q=>q.c.includes(pe)}))];At(A)&&B.unshift({title:At(A),type:"Reported group",symbol:"Fingerprint",test:pe=>At(pe)===At(A)});let O=U.filter(pe=>pe.id!==A.id).map(pe=>({x:pe,via:B.flatMap((q,oe)=>q.test(pe)?[oe]:[])})).filter(pe=>pe.via.length);O.sort((pe,q)=>q.via.length-pe.via.length||pe.via[0]-q.via[0]||Mn(pe.x,q.x));let F=O.filter(pe=>u===""||pe.via.includes(+u)),G=matchMedia("(max-width: 680px)").matches?2:5,ne=Math.max(0,Math.ceil(F.length/G)-1);f=Math.min(ne,f);let _e=F.slice(f*G,f*G+G);return'<div class="prIntro">Select a connection to filter. Select a case to explore its links.</div><div class="prNet"><svg aria-hidden="true" class="prEdges"></svg><div class="prRoots"><div class="prNode prRoot">'+t("FileText",18)+"<small>Selected case</small><b>"+e(Na(A))+"</b><small>"+e(Gf(A))+'</small></div></div><div class="prTags">'+B.map((pe,q)=>m("filter",q,t(pe.symbol,17)+"<small>"+pe.type+"</small><b>"+e(pe.title)+"</b><small>"+O.filter(oe=>oe.via.includes(q)).length+" other cases</small>","prNode",'aria-pressed="'+(String(q)===u)+'"')).join("")+'</div><div class="prPeers">'+(_e.map(({x:pe,via:q})=>m("graph",pe.id,"<b>"+e(Na(pe))+"</b><small>"+e(Gf(pe))+"</small>","prNode",'data-via="'+q.filter(oe=>u===""||oe===+u).join(",")+'"')).join("")||"<p>No other cases share this connection.</p>")+'</div></div><div class="prLine">'+v("filter","","Network",u===""?"All connections":"Clear filter","prLink")+(ne?'<div class="prPages">'+m("prev","",t("ChevronDown",20),"",'aria-label="Previous cases" '+(f?"":"disabled"))+"<span>"+(f+1)+" / "+(ne+1)+"</span>"+m("next","",t("ChevronDown",20),"",'aria-label="More cases" '+(f>=ne?"disabled":""))+"</div>":"")+'</div><p class="prIntro">Lines show shared fields in public records. They do not establish coordination or confirm attribution. Countries refer to affected institutions.</p><h3>'+e(A.title)+"</h3>"+M(A)+x(A)}function R(){let A=o.querySelector(".prNet"),U=A.querySelector(".prEdges"),B=Array.from(A.querySelectorAll(".prTags button")),O=A.querySelector(".prRoot");d=new ResizeObserver(()=>{if(!A.isConnected)return;let F=A.getBoundingClientRect(),G=getComputedStyle(A).display==="flex",ne=(pe,q,oe)=>{let Se=pe.getBoundingClientRect(),Fe=q.getBoundingClientRect(),[Ae,Ge,st,Xe]=G?[Se.left+Se.width/2,Se.bottom,Fe.left+Fe.width/2,Fe.top]:[Se.right,Se.top+Se.height/2,Fe.left,Fe.top+Fe.height/2],$e=(Ae+st)/2,lt=(Ge+Xe)/2,ee=G?[Ae,lt,st,lt]:[$e,Ge,$e,Xe];return'<path d="M'+Ae+" "+Ge+" C"+ee.join(" ")+" "+st+" "+Xe+'" stroke="'+(oe?"#66efac":"#397859")+'"/>'},_e=B.map(pe=>ne(O,pe,pe.getAttribute("aria-pressed")==="true")).join("");for(let pe of A.querySelectorAll("[data-via]"))for(let q of pe.dataset.via.split(","))_e+=ne(B[q],pe,u!=="");U.innerHTML='<g transform="translate('+-F.left+" "+-F.top+')">'+_e+"</g>"}),d.observe(A);for(let F of A.querySelectorAll(".prNode"))d.observe(F)}let N=A=>'<canvas class="prArt" role="img" aria-label="'+e([Na(A),i(A),Gf(A),qf(A)].join(", "))+'"></canvas><div class="prLine"><span class="prMicro">PNG \xB7 1600 \xD7 900</span>'+m("save",A.id,t("Download",18)+" Download PNG","prSave","disabled")+"</div>"+M(A)+x(A),W=(A,U)=>"#"+A+"="+encodeURIComponent(U);function E(A,U,B=!0){let O=n(),F=O.find(pe=>pe.id===U);if(!F)return!1;B&&(u="",f=0),o.open||(p=/^#(bank|graph|card)=/.test(location.hash)?"":location.hash),d?.disconnect(),_(),l=U,c=A;let G=W(A,U);location.hash!==G&&history.replaceState(history.state,"",G);let ne=document.fullscreenElement||document.body;o.parentNode!==ne&&ne.append(o);let _e=A==="bank"?S(F,O):A==="graph"?D(F,O):N(F);if(o.innerHTML='<div class="prTop"><div class="prMicro">Bankrupt.exe &nbsp; / &nbsp; '+e(F.id)+"</div>"+v("copy",U,"Share2","Copy link","prLink")+m("close","",t("X",20),"prClose",'aria-label="Close research"')+'</div><div class="prBody"><div class="prName">'+s(F)+'<div><h2 id="prName">'+e(Na(F))+"</h2><small>"+e(i(F))+"</small></div></div>"+y(F,A)+'<div class="prStatus" role="status"></div>'+_e+"</div>",o.open||o.showModal(),B&&(o.scrollTop=0),A==="graph"&&R(),A==="bank"&&Q0(o.querySelector("canvas").getContext("2d"),F,230,200,164),A==="card"){let pe=o.querySelector(".prArt");XS(pe,F,i).then(()=>new Promise(q=>pe.toBlob(q,"image/png"))).then(q=>{if(!q)throw Error("Image unavailable");pe.isConnected&&(h=URL.createObjectURL(q),o.querySelector(".prSave").disabled=!1)}).catch(()=>{pe.isConnected&&(o.querySelector(".prStatus").textContent="Could not render the graphic. Please reopen it.")})}return B&&o.querySelector('[aria-pressed="true"]')?.focus({preventScroll:!0}),!0}function P(){let A=location.hash.match(/^#(bank|graph|card)=(.+)$/);if(A)try{if(E(A[1],decodeURIComponent(A[2])))return!0}catch{}return o.open&&o.close(),!1}return o.addEventListener("close",()=>{o.open||(d?.disconnect(),_(),location.hash===W(c,l)&&history.replaceState(history.state,"",location.pathname+location.search+p),o.replaceChildren())}),document.addEventListener("click",async A=>{let U=A.target.closest("button[data-pr]");if(!U)return;let{pr:B,rid:O}=U.dataset;if(B==="close")return o.close();if(B==="case")return o.close(),a(T(O));if(B==="copy"){let F=location.origin+"/"+W(c,l),G=o.querySelector(".prStatus");try{await navigator.clipboard.writeText(F),G.textContent="Link copied"}catch{let ne=document.createElement("input");ne.readOnly=!0,ne.value=F,ne.setAttribute("aria-label","Copy this link"),G.replaceChildren(ne),ne.select()}return}if(B==="save"&&h){let F=document.createElement("a");F.href=h,F.download="Bankrupt.exe-"+O+".png",o.append(F),F.click(),F.remove();return}if(B==="filter"||B==="next"||B==="prev"){B==="filter"?(u=u===O?"":O,f=0):f+=B==="next"?1:-1,E("graph",l,!1),Array.from(o.querySelectorAll("[data-pr]")).find(F=>F.dataset.pr===B&&F.dataset.rid===O&&!F.disabled)?.focus({preventScroll:!0});return}g.some(([F])=>B===F)&&E(B,O)}),{actions:b,open:A=>E("bank",A),graph:A=>E("graph",A),share:A=>E("card",A),route:P}}var j0,Wf,Na,Yf,so,K0,qf,Gf,J0,$0,Xf,oc,tx=fe(()=>{kf();zf();Y0();$i();j0=n=>[...new Set(n)],Wf=n=>n.org&&!/^(not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b|^(?:a |an )?(?:commercial |central |national )?bank$/i.test(n.org.trim()),Na=n=>n.org&&n.org!=="Not available"?n.org:"Unnamed bank",Yf=n=>n.period||Lt(n)?.slice(0,10)||"Undated",so=n=>n.cat||"Unclassified",K0=n=>n.basis||(n.coverage==="Archive"?"Archive date":"First report"),qf=n=>n.confidence||"Unclassified",Gf=n=>[Yf(n),so(n)].join(" \xB7 "),J0=n=>n.normalize("NFKC").toLowerCase().trim().replace(/\s+/g," "),$0=(n,e)=>n.id===e.id||Wf(n)&&Wf(e)&&n.c.some(t=>e.c.includes(t))&&J0(n.org)===J0(e.org),Xf=n=>{let e=new Map;for(let t of[...n.reports||[],...(n.links||[]).map(i=>({link:i})),{link:Ji(n)}])try{let i=new URL(t.link);if(!["http:","https:"].includes(i.protocol)||i.username||i.password||e.has(i.href))continue;let r=t.source||i.hostname.replace(/^www\./,"");e.set(i.href,{url:i.href,source:r,date:t.date?.slice(0,10)})}catch{}return[...e.values()]}});var YS,ZS,nx,ix=fe(()=>{YS={est:"https://www.ccdcoe.org/uploads/2018/10/legalconsiderations_0.pdf#page=22",boi:"https://www.computerworld.com/article/1583558/bank-of-india-site-hacked-serves-up-22-exploits.html",sk:"https://fsc.go.kr/eng/pr010101/21862",dd:"https://www.justice.gov/usao-sdny/pr/manhattan-us-attorney-announces-charges-against-seven-iranians-conducting-coordinated",post:"https://www.gov.za/news/media-statements/parliament-condemns-bank-heist-16-jan-2012",jp:"https://www.sec.gov/Archives/edgar/data/19617/000119312514362173/d799478d8k.htm",aus:"https://www.gadgets360.com/internet/news/cyber-thieves-exploit-banks-faith-in-swift-transfer-network-840155",tes:"https://www.fca.org.uk/news/press-releases/fca-fines-tesco-bank-failures-2016-cyber-attack",bmo:"https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2021/pipeda-2021-003/",isl:"https://www.dawn.com/news/1442324",mal:"https://timesofmalta.com/article/bank-of-valletta-resumes-operations.701970",co:"https://www.justice.gov/usao-wdwa/pr/seattle-tech-worker-arrested-data-theft-involving-large-financial-services-company",cay:"https://www.caymannational.com/about/news/29-press-release/40-data-hack-at-cayman-national-in-the-isle-of-man",ch:"https://www.bleepingcomputer.com/news/security/development-bank-of-seychelles-hit-by-ransomware-attack/",pac:"https://www.sec.gov/Archives/edgar/data/1423869/000142386921000038/pcb-20211007.htm",flag2:"https://www.sec.gov/files/litigation/admin/2024/33-11343.pdf#page=3"},ZS=[["est","2007-05-09","EE","Hansapank and SEB Eesti \xDChispank","Disruption","Estonian online banking services disrupted","NATO CCDCOE documents interruptions to two banks in the May campaign. Counted once across the two institutions.","Campaign start"],["boi","2007-08-31","IN","Bank of India","Intrusion","Bank of India public website compromised","Computerworld reported malware distribution from the public site. This report does not establish access to customer accounts.","Report"],["sk","2009-07-07","KR","South Korean banks","Disruption","Seven Korean banks report interrupted internet banking","The Financial Services Commission reported delays and outages across seven banks during July 7\u20139. It found no illegal transfers or disclosure of private information.","Campaign start"],["dd","2011-12","US","US banks","Disruption","Coordinated denial of service campaign against US financial institutions","The US Justice Department described recurring online banking outages through 2013 in an indictment. This entry groups the campaign.","Approximate start"],["post","2012-01-01","ZA","Postbank","Data theft","South African Parliament reports a Postbank theft","A parliamentary statement described a three-day cyber theft of 42 million rand. The notice does not establish how much was recovered.","Reported start",{stolen:["ZAR",42e6]}],["jp","2014-10-02","US","JPMorgan Chase","Data breach","JPMorgan Chase discloses a breach of contact data","The bank estimated that the incident affected around 76 million households and seven million small businesses. Its filing reported no evidence of compromised account credentials.","Disclosure"],["aus","2015-01-12","EC","Banco del Austro","Intrusion","Fraudulent international transfers at Banco del Austro","Reuters documented USD 12 million in transfers from the bank\u2019s account. The amount transferred does not establish its final loss.","First transfer",{transferred:["USD",12e6]}],["tes","2016-11","GB","Tesco Bank","Intrusion","Tesco Bank current accounts targeted","The UK Financial Conduct Authority said the attackers took GBP 2.26 million. The later regulatory fine is excluded from this figure.","Attack month",{stolen:["GBP",226e4]}],["bmo1","2017-06","CA","Bank of Montreal","Data breach","First of two distinct BMO online banking breaches","Canada\u2019s privacy commissioner identified an initial attack between June and November 2017. The combined customer count for both attacks is excluded to avoid double counting.","First period","bmo"],["bmo2","2017-12","CA","Bank of Montreal","Data breach","Second BMO online banking breach","Canada\u2019s privacy commissioner documented a separate attack in late December 2017. Both incidents appear in the same investigation.","Second period","bmo"],["isl","2018-10-27","PK","BankIslami","Intrusion","BankIslami suspends international payments after unauthorized transactions","Dawn reported a PKR 2.6 million loss and customer account reversals. Reimbursements do not establish recovery from the perpetrators.","Attack",{stolen:["PKR",26e5]}],["mal","2019-02-13","MT","Bank of Valletta","Intrusion","Bank of Valletta suspends services after unauthorized transfers","The bank temporarily suspended operations. The Times of Malta reported EUR 13 million in transfers to overseas accounts.","Interruption",{transferred:["EUR",13e6]}],["co","2019-07-29","US","Capital One","Data breach","Capital One credit application records accessed","The US Justice Department announced an arrest following unauthorized access to stored Capital One application data.","Disclosure"],["cay","2019-11-17","IM","Cayman National Bank (Isle of Man)","Data theft","Cayman National reports theft affecting Isle of Man operations","The bank identified its Isle of Man bank and trust business as affected. Its notice distinguishes their operations from those in the Cayman Islands.","Claim date"],["cl","2020-09-07","CL","BancoEstado","Ransomware","Chilean bank closes branches after ransomware attack","BancoEstado closed branches after an attack over the weekend. The press report also describes a separate incident in Seychelles.","Branch closure","ch"],["ch","2020-09-09","SC","Development Bank of Seychelles","Ransomware","Development Bank of Seychelles reports ransomware","The central bank reported a ransomware incident at the development bank. The date records notification to the regulator.","Notification"],["pac","2021-08-30","US","Pacific City Bank","Data breach","Pacific City Bank detects unusual network activity","The bank subsequently determined an external actor accessed or acquired data. Its SEC filing distinguished that finding from ransomware claims.","Detection"],["flag2","2021-12-03","US","Flagstar Bank","Data breach","Flagstar Bank network breach interrupts operations","A subsequent SEC order covered the December 3\u20134 breach and resulting interruption of bank operations.","Incident start"]],nx=ZS.map(([n,e,t,i,r,a,s,o,l])=>{let c=YS[typeof l=="string"?l:n],u=typeof l=="object"?l:void 0;return{id:"H_"+n,org:i,c:[t],date:e.length===7?e+"-01":e,period:e,basis:o,cat:r,title:a,impact:s,links:[c],confidence:"Reviewed",evidence:o+" \xB7 "+e+" \xB7 "+new URL(c).hostname,actor:"Unknown",motive:"Unknown",sector:"Finance",coverage:"Archive",...u?{amount:u,loss:Object.entries(u).map(([f,[d,p]])=>d+" "+p.toLocaleString("en-US")+" "+f).join(" ")}:{}}})});function Zt(n){if(!n)return!1;if(n.verified===!0&&n.coverage==="Feed")return!0;if(n.coverage==="Archive")return jS.has(n.id)||n.id.startsWith("H_");if(n.id.startsWith("B_")||n.id==="L27")return!0;let e=(n.org||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"");return!(!KS.test(e)&&!Wi.some(([t])=>t===n.org)||QS.test(e)||eM.test(n.title)||/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(e)||/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(n.title))}function rx(n){return{...n,org:JS[n.id]||n.org,c:$S[n.id]||n.c}}function ax(n,e=3){return n.filter(t=>Zt(t)&&t.date).map(t=>{let i=t.coverage==="Feed"?t.reports.at(-1):null;return{item:t,id:t.id,title:i?.title||t.title,date:i?.date,sortDate:i?.date||t.date}}).sort((t,i)=>i.sortDate.localeCompare(t.sortDate)||t.id.localeCompare(i.id)).slice(0,e)}var jS,JS,$S,KS,QS,eM,oo=fe(()=>{Vs();jS=new Set("4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177".split(" ").map(n=>"E"+n)),JS={E3989:"Bank of Italy",E3785:"ICBC London",E3700:"Iranian banks",E3467:"Santander",E3134:"Cr\xE9dit Agricole",E2440:"Pakistani public sector bank",E2433:"Russian bank",E2286:"Portuguese banks",E2151:"Israeli banks",E2027:"VTB Bank",E2019:"Mexican banks",E2015:"Petersburg Social Commercial Bank",E1753:"VTB Bank",E1575:"Ukrainian banks",E1511:"Ukrainian bank",E1144:"Cosmos Bank",E1056:"Far Eastern Bank",E911:"Polish banks",E177:"Citigroup"},$S={E4092:["UG"],E2433:["RU"],E911:["PL"]},KS=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i,QS=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i,eM=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i});function Ki(n,e,t,i=""){return'<a class="swLink '+i+'" href="'+t(n)+'" target="_blank" rel="noopener noreferrer">'+t(e)+ox+"</a>"}function aM(n){try{let e=new URL(n);if(e.protocol!=="https:"||e.username||e.password||e.port||!/^(?:(?:mobile|www)\.)?(?:twitter|x)\.com$/.test(e.hostname))return;let t=e.pathname.match(/^\/([a-zA-Z0-9_]{1,15}|i\/web)\/status\/([1-9]\d{0,19})\/?$/);if(t)return{id:t[2],url:"https://x.com/"+(t[1]==="i/web"?"i":t[1])+"/status/"+t[2]}}catch{}}function lx(n){let e=new Map,t=(r,a,s=!1)=>{let o=aM(r);o&&!e.has(o.id)&&e.set(o.id,{...o,label:a,context:s})},i=sx[n.id];i&&t(i[0],"Bank notice on X");for(let r of n.reports||[])t(r.link,"Source on X");for(let[r,a]of tM[n.id]||[])t(r,a+" on X",!0);for(let r of Array.isArray(n.relatedX)?n.relatedX:[n.relatedX])r&&t(r,"Related X post",!0);return[...e.values()]}function lc(n,e){let t=lx(n);if(!t.length)return"";let i=sx[n.id];return'<aside class="swRelated" aria-label="Related posts on X"><div class="swLinks">'+t.map((r,a)=>{let s=r.label+(t.filter(o=>o.label===r.label).length>1?" "+(1+t.slice(0,a).filter(o=>o.label===r.label).length):"");return Ki(r.url,s,e,r.context?"swAmber":"")}).join("")+(i?Ki(i[1],"Le Parisien",e):"")+"</div>"+(t.some(r=>r.context)?'<div class="swCaution">Related posts are unverified context. Their claims may differ from the reporting.</div>':"")+"</aside>"}function sM(n,e){let t=new Map,i=[...n.reports||[]].sort((a,s)=>Number(a.link?.startsWith("https://news.google."))-Number(s.link?.startsWith("https://news.google."))),r=new Set;for(let a of i)try{let s=new URL(a.link),o=s.hostname.replace(/^www\./,"");if(s.protocol!=="https:"||s.username||s.password||/(^|\.)(?:twitter|x)\.com$/.test(o)||t.has(o)||r.has(a.source||o))continue;r.add(a.source||o),t.set(o,Ki(s.href,a.source||o,e))}catch{}return'<div class="swLinks">'+[...t.values()].slice(0,3).join("")+"</div>"}function Ua(n){return!n.some(e=>e.reports?.some(t=>[cx,ux].includes(t.link?.split(/[?#]/)[0]))||e.c?.includes("IN")&&/^(?:csb bank|catholic syrian bank|csbbank)(?: (?:ltd\.?|limited))?$/i.test(e.org)&&Math.abs(Date.parse(e.date)-Date.parse("2026-12-24"))<14*864e5)}function oM(n){return'<article class="swEntry" id="csb-disclosure"><div class="swRail"><span>India \xB7 CSB Bank</span><span>24 Dec 2026</span></div><h3>CSB Bank restored digital services after unauthorized transactions</h3><p>CSB Bank found unauthorized transactions in some customer accounts. It temporarily suspended several digital services and restored them before filing its notice. The bank suspected a cyber incident but did not establish the cause.</p><div class="swLinks">'+Ki(cx,"CSB Bank filing \xB7 NSE",n)+Ki(ux,"Business Standard",n)+Ki("https://x.com/AimInvestments/status/2136145105199468683","AIM Investments on X \xB7 Context only",n,"swAmber")+'</div><div class="swCaution">The bank did not disclose the number of affected customers or the amounts involved.</div></article>'}function lM(n){return'<article class="swCanada"><div class="swRail"><span>CA &nbsp; / &nbsp; Branch access</span><span>22\u201323 Dec 2026</span></div><h3>Canadian branches faced uneven demand for cash</h3><p>After Ottawa issued cyber preparedness guidance, some branches ran low on notes. These reports describe local demand and do not establish a bank attack.</p><div class="swSample"><div><strong>4 of 5</strong><span>TD branches visited in Ottawa reported no withdrawal restrictions.</span></div><div class="swBars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><small>The fifth lacked $5 and $10 notes. Global News checked these five branches on 22 December. This sample covers only those locations.</small></div><div class="swEvents"><div><b>Ottawa \xB7 22 Dec</b><span>A Royal Bank teller said cash deliveries had increased and the branch had lifted restrictions.</span></div><div><b>Bank of Canada \xB7 23 Dec</b><span>The central bank said it had enough cash to meet the extra demand and was arranging deliveries with banks.</span></div></div><div class="swLinks">'+Ki(nM,"Global News \xB7 Branch checks",n)+Ki(iM,"Global News \xB7 Bank response",n)+Ki(rM,"X \xB7 Unverified discussion",n,"swAmber")+'</div><div class="swCaution">Reports are dated observations. Current branch availability may differ.</div></article>'}function dx(n,e,t,i){let r=new Set,a=n.filter(o=>!Zt(o)||o.coverage!=="Feed"||!o.org||/^(?:not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b/i.test(o.org)||r.has(o.id)||!lx(o).length&&!(o.cat==="Disruption"&&o.reports?.length)?!1:(r.add(o.id),!0)).sort(Mn),s=o=>'<article class="swEntry"><div class="swRail"><span>'+e(o.c.map(i).join(" \xB7 ")||"Country unknown")+"</span><span>"+e(Lt(o)?.slice(0,10)||"Undated")+"</span></div>"+t("detail:"+o.id,e(o.org)+ox,"swCase")+'<div class="swCaution">'+e([o.cat,o.confidence].filter(Boolean).join(" \xB7 "))+"</div>"+sM(o,e)+lc(o,e)+"</article>";return'<section class="swPanel"><div class="swLabel">Service context \xB7 Excluded from attack totals</div>'+(Ua(n)?oM(e):"")+lM(e)+(a.length?'<div class="swHeading">Linked bank incidents</div><p>Service disruptions and related X posts from existing records. Open each case to check the evidence.</p>'+a.slice(0,6).map(s).join("")+(a.length>6?"<details><summary>Earlier records ("+(a.length-6)+")</summary>"+a.slice(6).map(s).join("")+"</details>":""):"")+"</section>"}var sx,tM,nM,iM,rM,ox,cx,ux,Zf=fe(()=>{$i();oo();sx={B_postale:["https://x.com/LaBanquePostale/status/2003001246698131494","https://www.leparisien.fr/economie/un-incident-technique-entraine-un-dysfonctionnement-a-la-banque-postale-la-caisse-depargne-et-la-banque-populaire-22-12-2025-7XPVOHVD7JA5NBDKMT52WNAPDE.php"]},tM={B_boi_20261224:[["https://x.com/BSCNews/status/2136138582553419961","BSC News"]],B_maha:[["https://x.com/PTI_News/status/2134941971076763697","Press Trust of India"],["https://x.com/fpjindia/status/2134587607694856368","Free Press Journal"]],B_arkea:[["https://x.com/le20hfrancetele/status/2118087587814351207","France T\xE9l\xE9visions"]]},nM="https://globalnews.ca/news/12203704/canada-bank-cash-shortages-emergency-adviceberattack-warning/",iM="https://globalnews.ca/news/12205141/canada-bank-withdrawal-advice/",rM="https://x.com/Tablesalt13/status/2135825869881188473",ox='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12 12 4M4 4h8v8"/></svg>';cx="https://nsearchives.nseindia.in/corporate/CSBBANK_24122026173012_BSENSEReg30Intimation24122026f.pdf",ux="https://www.business-standard.com/industry/banking/csb-bank-detects-unauthorised-transactions-in-suspected-cyber-incident-126122401112_1.html"});function hx(n){try{let e=new URL(n);if(e.protocol==="https:"&&!e.username&&!e.password&&e.href.length<=1024)return e.href}catch{}return""}function cc(n,e){let t=new Map;for(let i of n){if(i.coverage!=="Feed"||!Zt(i)||t.has(i.id)||!(i.verified===!0||i.backfill===!0)||!Array.isArray(i.reports)||!(Date.parse(Lt(i))<=e))continue;let r=new Set(i.reports.filter(a=>Date.parse(a.date)<=e&&hx(a.link)).map(a=>a.source));(["Disclosed","Bank disclosure"].includes(i.confidence)&&r.size||i.confidence==="Corroborated"&&r.size>=2)&&t.set(i.id,i)}return[...t.values()].sort(Mn)}function fx(n){let e=new Map;for(let t of n)e.set(t,(e.get(t)||0)+1);return[...e].sort(([t,i],[r,a])=>a-i||t.localeCompare(r))}function uc(n,e=Date.now()){let t=Date.parse(Ba(e))-(new Date(e).getUTCDay()+6)%7*vr,i=t-7*vr,r=cc(n,e).filter(c=>Date.parse(Lt(c))<t),a=r.filter(c=>Date.parse(Lt(c))>=i),s=r.filter(c=>Date.parse(Lt(c))<i&&Date.parse(Lt(c))>=i-7*vr),o=fx(a.flatMap(c=>[...new Set(c.c)])),l=Array(7).fill(0);for(let c of a)l[Math.floor((Date.parse(Lt(c))-i)/vr)]++;return{start:Ba(i),end:Ba(t-1),total:a.length,previous:s.length,countries:o.length,targets:new Set(a.map(c=>c.org)).size,categories:fx(a.map(c=>c.cat)),places:o,ids:a.map(c=>c.id),days:l,sources:new Set(a.flatMap(c=>c.reports.filter(u=>hx(u.link)&&Date.parse(u.date)<t).map(u=>u.source))).size}}var vr,Ba,jf=fe(()=>{oo();$i();vr=864e5,Ba=n=>new Date(n).toISOString().slice(0,10)});function uM(n,e,t,i){let r=e-t*vr,a=r-i*vr,s=[],o=new Map;for(let c of cc(n,e)){let u=Date.parse(Lt(c));if(!(u<=a)){u>r&&s.push(c);for(let[f,d]of[["category",c.cat],...$f(c.c).map(p=>["country",p])]){if(!d)continue;let p=f+"|"+d;o.has(p)||o.set(p,{kind:f,key:d,events:[],previous:0});let h=o.get(p);u>r?h.events.push(c):h.previous++}}}let l=[];for(let c of o.values()){let{events:u,previous:f}=c,d=$f(u.map(mx).filter(Boolean)).length,p=f*t/i;d<2||u.length<Math.max(3,3*p)||l.push({...c,size:d,expected:p})}return{current:s,clusters:l.sort((c,u)=>u.events.length-c.events.length||c.expected-u.expected||c.key.localeCompare(u.key))}}function gx(n,e,t,i,r=Date.now(),a=!1){let s=cc(n,r),o=uc(s,r),l=new Map(s.map(v=>[v.id,v])),c=v=>'<span class="ptTag">'+t(v)+"</span>";function u(v,y="View evidence"){return v.length?'<details class="ptMore"><summary>'+t(y)+" <span>"+v.length+'</span></summary><div class="ptCases">'+v.map(b=>{let T=Ba(Date.parse(Lt(b)))+" \xB7 "+b.c.map(e).join(", ")+" \xB7 "+b.cat;return"<div>"+i("detail:"+b.id,"<span>"+t(b.org)+"</span><small>"+t(T)+"</small>","ptOpen","Inspect sources for "+b.org)+(a?i("ask:"+b.id,"Ask analyst","chip","Ask analyst about "+b.org):"")+"</div>"}).join("")+"</div></details>":""}function f(v,y){let{events:b,expected:T,kind:M,key:x,size:S,previous:D}=v,R=M==="country"?e(x):x,N=D?Kr(D,"case")+" in the preceding "+y+" days. The corresponding average for this window is "+T.toFixed(1)+".":"No matching reports in the preceding "+y+" days. Earlier coverage may be sparse.",W=D?(b.length/T).toFixed(1)+"\xD7 average":"No baseline";return'<article class="ptSignal"><div class="ptHead"><h4>'+t(R)+"</h4>"+c(W)+'</div><div class="ptMeta">'+Kr(b.length,"case")+" \xB7 "+Kr(S,"bank target")+" \xB7 "+(M==="country"?"Same country":"Same category")+"</div><p>"+t(N)+"</p>"+u(b)+"</article>"}function d([v,y,b],T){let{current:M,clusters:x}=uM(s,r,v,y),S=$f(M.map(mx)).length,D=x.length?x.map(R=>f(R,y)).join(""):'<div class="ptQuiet"><h4>'+(M.length<3||S<2?"Limited evidence":"No unusual concentration")+"</h4><p>"+(M.length<3||S<2?"A signal needs three or more cases across at least two banks. Try a longer window.":"No group meets both the size and frequency thresholds in this window.")+"</p></div>";return'<section class="ptRange ptR'+T+'" aria-label="Last '+b+'"><div class="ptReadout">'+[[M.length,"Incidents"],[S,"Bank targets"],[x.length,"Clusters"]].map(([R,N])=>"<div><b>"+R+"</b><small>"+N+"</small></div>").join("")+"</div>"+D+u(M,"All cases in this window")+"</section>"}let p=Math.max(1,...o.days),h=o.days.map((v,y)=>{let b=Ba(Date.parse(o.start)+y*vr),T=t(Jf(b)+" \xB7 "+Kr(v,"incident"));return'<div role="img" title="'+T+'" aria-label="'+T+'"><b>'+v+'</b><i style="--ptHeight:'+(v/p*100).toFixed(1)+'%"></i><small>'+cM[y]+"</small></div>"}).join(""),_=o.ids.map(v=>l.get(v)).filter(Boolean),m=[["Countries",o.places.map(([v,y])=>[e(v),y])],["Categories",o.categories]].map(([v,y])=>"<div><h4>"+v+"</h4>"+y.map(([b,T])=>'<div class="ptRank"><span>'+t(b)+"</span><b>"+T+"</b></div>").join("")+"</div>").join("");return'<div class="ptRoot"><div class="ptHead"><div class="ptKicker">Reporting patterns</div><time>'+t(new Date(r).toISOString().slice(0,16).replace("T"," "))+' UTC</time></div><p>Compare recent bank disclosures and corroborated reports. Shared timing alone cannot establish a common attacker.</p><fieldset class="ptWindows"><legend>Reporting period</legend>'+px.map(([,,v],y)=>'<input type="radio" name="ptWindow" id="ptWindow'+y+'" '+(y===2?"checked":"")+'><label for="ptWindow'+y+'">'+v+"</label>").join("")+px.map(d).join("")+'</fieldset><section class="ptWeekly"><div class="ptHead"><div class="ptKicker">Weekly global report</div>'+c("Mon \u2013 Sun \xB7 UTC")+"</div><h3>"+t(Jf(o.start)+" \u2013 "+Jf(o.end))+'</h3><div class="ptWeekGrid"><div><strong>'+o.total+"</strong> "+(o.total===1?"incident":"incidents")+"<small>"+Kr(o.previous,"incident")+" in the prior week</small><p>"+o.countries+(o.countries===1?" country":" countries")+" \xB7 "+Kr(o.targets,"bank target")+"<br>"+Kr(o.sources,"publisher")+'</p></div><div class="ptChart">'+h+"</div></div>"+(o.total?'<div class="ptRanks">'+m+"</div>"+u(_,"Weekly evidence"):"<p>No qualifying first reports for the completed week. Missing coverage does not establish that no attacks occurred.</p>")+'</section><details class="ptMore ptMethod"><summary>How patterns are measured</summary><p>Each incident counts once by its earliest linked publication. We include verified feed cases and reviewed disclosures or corroborated reports. Late additions can change the figures.</p><p>A cluster requires at least three reports of distinct incidents across two or more bank targets in one country or category, at least triple the earlier reporting rate. The 48-hour, 14-day and 30-day windows use the previous 28, 56 and 90 days respectively. A zero baseline is flagged separately.</p><p>One case can appear in several clusters or countries. Counts depend on coverage, which varies by place and language. These comparisons measure publication activity. They cannot predict future attacks.</p></details></div>'}var px,cM,$f,mx,Jf,Kr,xx=fe(()=>{$i();jf();px=[[2,28,"48 hours"],[14,56,"14 days"],[30,90,"30 days"]],cM=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],$f=n=>[...new Set(n)],mx=n=>n.org.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),Jf=n=>new Date(n).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),Kr=(n,e)=>n+" "+e+(n===1?"":"s")});function vx({banksNow:n,esc:e,btn:t,icon:i,geo:r,external:a,chat:s,signals:o}){let l=[["watchdesk","Radio","Service watch"],["patterns","ChartNoAxesCombined","Patterns & weekly"],["finance","Coins","Money trail"],["directory","Landmark","Bank profiles"],["api","Code","Research API"]],c=g=>g.org==="Not available"?"Unnamed bank":g.org;function u(){let g=n(),m=ji(g),v=uc(g),y=(T,M,x,S,D)=>t("hub:"+T,"<span>"+i(M,16)+x+i("ArrowUpRight",15)+"</span><strong>"+e(S)+"</strong><small>"+e(D)+"</small>","rdTile"),b=o()[0];return'<section class="rdRibbon" aria-label="Research desk">'+y("watchdesk","Radio","Service watch",b?r(b.country)+" \xB7 "+b.topic:Ua(g)?"CSB Bank \xB7 India":"Cash access in Canada",b?"View corroborating reports":Ua(g)?"Digital services restored \xB7 Cause under review":"Branch checks and the central bank response")+y("patterns","ChartNoAxesCombined","Last full week",v.total+" reviewed cases",v.start+" \u2013 "+v.end+" UTC")+y("finance","Coins","Documented thefts",m.stolen.USD?"USD "+(m.stolen.USD/1e6).toFixed(1)+"M":"See ledger","USD cases only \xB7 All currencies inside")+y("directory","Landmark","Bank profiles",g.length+" cases in the library","Since 2007 \xB7 All periods")+"</section>"}function f(){let g=n(),m=ji(g),v=[["stolen","Documented thefts"],["returned","Returned funds"],["frozen","Frozen funds"],["transferred","Unauthorized transfers"],["reported","Reported estimates"]],y=g.filter(T=>Object.keys(ao(T)).length),b=([T,M])=>"<div><small>"+M+"</small>"+Object.entries(m[T]).map(([x,S])=>"<strong>"+e(x)+" "+S.toLocaleString("en-US")+"</strong>").join("")+"</div>";return'<div class="rdTitle">Where the money went</div><p>'+y.length+" of "+g.length+' cases have a classified amount across all periods. These are documented figures from the library. Unknown amounts are excluded. A frozen balance may later be returned, so categories must never be added together.</p><div class="metrics rdMoney">'+v.map(b).join("")+"<div><small>Exact record counts</small><strong>"+m.records.toLocaleString("en-US")+"</strong><small>Customers and bookings excluded</small></div></div>"+y.map(T=>t("detail:"+T.id,"<span><b>"+e(c(T))+"</b><small>"+e(T.period||T.date)+"</small></span><span>"+v.filter(([M])=>ao(T)[M]).map(([M,x])=>{let[S,D]=ao(T)[M];return"<small>"+x+"</small><b>"+e(ai({[S]:D}))+"</b>"}).join("")+"</span>"+i("ArrowUpRight",17),"rdCase")).join("")+"<p>"+a("https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/","Bank of Maharashtra \xB7 recovery and frozen funds")+"</p>"}function d(){let g=n(),m=new Map;for(let v of g){let y=v.org==="Not available"||/\bbanks\b/i.test(v.org)?v.id:v.c[0]+"|"+v.org;m.has(y)||m.set(y,[]),m.get(y).push(v)}return'<div class="rdTitle">Explore the bank archive</div><p>'+g.length+' incidents across all periods. Multi-bank campaigns stay grouped. Open a profile to view sources, connections and share graphics.</p><input class="rdSearch" id="rdSearch" type="search" placeholder="Find an institution, country or year\u2026" aria-label="Filter bank profiles"><div id="rdCount" aria-live="polite"></div>'+[...m.values()].map(v=>{let y=v[0],b=v.flatMap(T=>[T.org,T.title,T.date,...T.c.map(r),...T.aliases||[]]).join(" ").toLowerCase();return'<button class="rdCase" data-pr="bank" data-rid="'+e(y.id)+'" data-bank-search="'+e(b)+'"><span><b>'+e(c(y))+"</b><small>"+e(y.c.map(r).join(" \xB7 "))+"</small></span><span>"+v.length+" case"+(v.length>1?"s":"")+"<small>"+e(y.period||Lt(y)?.slice(0,10)||"Undated")+"</small></span>"+i("ChevronRight")+"</button>"}).join("")}let p=()=>'<div class="rdTitle">Public research API</div><p>Explore all recorded bank incidents, including the historical archive. Each case includes the source links, reported attribution, original currencies, date basis and share links. News coverage varies. Cite each original publisher. Historical EuRepoC material is subject to CC BY-NC 4.0.</p><div class="rdLinks">'+[["incidents?limit=500","View JSON"],["incidents?format=csv","Download CSV"],["weekly","Weekly report"]].map(([g,m])=>'<a target="_blank" rel="noopener" href="/api/v2/'+g+'">'+e(m)+i("ArrowUpRight",16)+"</a>").join("")+`</div><pre>GET /api/v2/incidents?country=KR&amp;since=2026-11-01
GET /api/v2/incidents?bank=Jeju&amp;format=csv
GET /api/v2/weekly</pre><p>Filter by bank, country, category, group, id, coverage (all, feed, archive), since or until. Use YYYY-MM-DD, two-letter country codes and a limit of 1\u2013500. Continue with offset. The original feed is available at /api/v1/incidents. Production allows 60 reads per minute per IP.</p>`;function h(){return o().map(m=>'<article class="swEntry"><div class="swRail"><span>'+e(r(m.country))+"</span><span>"+e(m.date.slice(0,10))+"</span></div><h3>"+e(m.topic)+'</h3><p>Two publishers reported on this topic. Check the source dates and locations for details. This signal does not establish an attack.</p><div class="swLinks">'+m.links.map(v=>a(v.link,v.source)).join(" \xB7 ")+"</div></article>").join("")+dx(n(),e,t,r)}let _=g=>'<div class="rdBar">'+l.map(([m,v,y])=>t("hub:"+m,i(v,15)+y,m===g?"rdOn":"")).join("")+"</div>"+{watchdesk:h,patterns:()=>gx(n(),r,e,t,Date.now(),s()),finance:f,directory:d,api:p}[g]();return document.addEventListener("input",g=>{if(g.target.id!=="rdSearch")return;let m=g.target.value.toLowerCase().trim(),v=0;for(let y of document.querySelectorAll("[data-bank-search]"))y.hidden=!y.dataset.bankSearch.includes(m),y.hidden||v++;document.getElementById("rdCount").textContent=v?v+" results":"No matching profiles"}),{tabs:l,ribbon:u,render:_,has:g=>l.some(([m])=>g===m)}}var yx=fe(()=>{$i();Zf();xx();jf()});function yr(n){let e=new Map;for(let t of n.filter(Boolean))e.set(t,(e.get(t)||0)+1);return Array.from(e).sort((t,i)=>i[1]-t[1]||t[0].localeCompare(i[0]))}function dc(n){let e=lo(n);return{total:e.length,banks:new Set(e.map(t=>t.org)).size,countries:new Set(e.flatMap(t=>t.c)).size,publications:e.reduce((t,i)=>t+(i.reports?.length||0),0),types:yr(e.map(t=>t.cat)),groups:yr(e.map(At)),...ji(e)}}function Kf(n,e=Date.now()){let t=dM(e-864e5),i=[],r=new Set;for(let o of lo(n)){let l=o.reports?.filter(u=>u.date?.slice(0,10)===t)||[];if(!l.length)continue;for(let u of l)u.source&&r.add(u.source);let c=l[0];i.push({id:o.id,fresh:Lt(o)?.slice(0,10)===t,org:o.org,category:o.cat,confidence:o.confidence,countries:o.c,title:c.title,source:c.source,link:c.link,date:c.date,count:l.length})}i.sort((o,l)=>Number(l.fresh)-Number(o.fresh)||l.date.localeCompare(o.date));let a=i.filter(o=>o.fresh).length,s=r.size;return{date:t,created:new Date(e).toISOString(),summary:eh(i),method:"TextRank",list:i,fresh:a,sources:s,updates:i.length-a,publications:i.reduce((o,l)=>o+l.count,0)}}function bx(n){let e=[...n.reports||[]].reverse();return e.length?e.map((t,i)=>{let r=t.title||"",a=[i?"Follow-up":"First report"];/\b(?:claims?|alleges?|alleged|reportedly)\b/i.test(r)&&a.push("Claim");let s=/\b(?:not|no|denies|denied|unconfirmed|never|unable|may|might|still|possibly|yet|could|reportedly|claimed|claims|alleged)\b|[?]/i.test(r);return!s&&/\b(?:bank|lender|banco|credit union)\b.{0,50}\b(?:confirms?|confirmed|discloses?|acknowledges?|notifies)\b/i.test(r)&&a.push("Disclosure"),!s&&/\b(?:investigat(?:es|ion|ing)|probe[sd]?|probing)\b/i.test(r)&&a.push("Investigation"),!s&&/\b(?:services? (?:fully )?restored|back online|resumes? operations|restores? (?:online )?(?:banking|services)|recovery completed)\b/i.test(r)&&a.push("Service recovery"),{...t,label:a.join(" \xB7 ")}}):[{date:n.date,label:"Archive record",link:Ji(n),title:n.title}]}function Qf(n,e=Date.now()){return{at:e,items:Object.fromEntries(n.filter(t=>t.coverage==="Feed").map(t=>[t.id,[t.confidence,...t.reports.map(i=>i.link)]]))}}function Sx(n,e){let t={fresh:[],updated:[]};if(!e?.items)return t;for(let i of lo(n).filter(r=>r.coverage==="Feed")){let r=e.items[i.id];Array.isArray(r)?(r[0]!==i.confidence||i.reports.some(a=>!r.includes(a.link)))&&t.updated.push(i):t.fresh.push(i)}return t}function eh(n){let e=n.slice(0,40).map((s,o)=>{let l=(s.reports?.[0]?.title||s.title||s.impact||"").trim(),c=new Set((l.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).filter(u=>u.length>2&&!["the","and","for","that","from","with","bank","banks","after","into","its","this"].includes(u)));return{i:o,headline:l,words:c}}).filter(s=>s.headline);if(!e.length)return"";let t=e.map(s=>e.map(o=>s===o?0:[...s.words].filter(l=>o.words.has(l)).length/Math.sqrt((s.words.size||1)*(o.words.size||1)))),i=t.map(s=>s.reduce((o,l)=>o+l,0)),r=e.map(()=>1);for(let s=0;s<20;s++)r=e.map((o,l)=>.15+.85*r.reduce((c,u,f)=>c+u*(i[f]?t[f][l]/i[f]:1/e.length),0));let a=[];for(;a.length<Math.min(e.length,3);){let s=r.map((o,l)=>({i:l,score:o*(1-Math.max(0,...a.map(c=>t[l][c])))})).filter(o=>!a.includes(o.i)).sort((o,l)=>l.score-o.score)[0];if(!s||s.score<=0)break;a.push(s.i)}return a.map(s=>{let o=e[s],l=o.headline.length>130?o.headline.slice(0,127)+"\u2026":o.headline;return"["+(o.i+1)+"] "+l}).join(`
`)}var lo,dM,_x,Mx=fe(()=>{$i();lo=n=>[...new Map(n.map(e=>[e.id,e])).values()].sort(Mn),dM=n=>new Date(n).toISOString().slice(0,10),_x=(n,e="",t="")=>n.filter(i=>{let r=Lt(i)?.slice(0,10);return(!e||r>=e)&&(!t||r<=t)})});function Ex({state:n,esc:e,btn:t,tool:i,icon:r,geo:a,locations:s,external:o,go:l,matched:c,listRows:u,launch:f}){let d=[["board","LayoutDashboard","My desk"],["brief","Newspaper","Daily brief"],["network","Network","Network"],["countries","Earth","Compare"],["reports","FileText","Reports"]],p=wx("bexe.visit",null),h=p,_="board",g="",m="",v="",y="",b=0,T={bank:"",country:"",from:"",to:""},M="",x=wx("bexe.personal",{bank:"",country:"",cat:"",watch:!1}),S=()=>lo(n().rows),D=X=>X.org==="Not available"?"Unnamed bank"+(X.c.length?" \xB7 "+s(X):""):X.org,R=X=>document.querySelector(X),N=(X,L,se,ie="dxButton")=>t("desk:"+X,(se?r(se):"")+e(L),ie),W=X=>X?String.fromCodePoint(...[...X].map(L=>127397+L.charCodeAt(0)))+" ":"",E=(X,L=3)=>X.slice(0,L).map(([se,ie])=>e(se)+" \xB7 "+ie).join(" &nbsp; / &nbsp; ")||"Unknown",P=(X,L,se="")=>'<div class="dxStat"><small>'+e(X)+"</small><b>"+e(L)+"</b>"+(se?"<small>"+e(se)+"</small>":"")+"</div>",A=(X,L=6)=>X.length?u(X.slice(0,L))+(X.length>L?"<details><summary>Show "+(X.length-L)+" more</summary>"+u(X.slice(L))+"</details>":""):'<p class="dxEmpty">No matching reports in the available coverage.</p>',U=(X,L)=>X.filter(se=>(!L.bank||se.org===L.bank)&&(!L.country||se.c.includes(L.country))&&(!L.cat||se.cat===L.cat)&&(!L.watch||c(se))),B=()=>Fa(S().flatMap(X=>X.c)).sort((X,L)=>a(X).localeCompare(a(L))),O=()=>Fa(S().map(X=>X.org).filter(X=>X!=="Not available")),F=(X,L,se,ie,Ie="",re=Re=>Re)=>"<label>"+e(L)+'<select data-desk-input="'+X+'">'+(Ie?'<option value="">'+e(Ie)+"</option>":"")+se.map(Re=>'<option value="'+e(Re)+'" '+(ie===Re?"selected":"")+">"+e(re(Re))+"</option>").join("")+"</select></label>",G=X=>W(X)+a(X);function ne(){let X=S();if(!X.some(se=>se.coverage==="Feed"))return;let L=Qf(X);h||(h=L),th("bexe.visit",L)}function _e(){return Sx(S(),h)}function pe(){let{fresh:X,updated:L}=_e();return X.length+L.length?t("desk:missed",r("History")+" Since your visit \xB7 "+X.length+" new \xB7 "+L.length+" updated","watchLink"):""}function q(X){let L=ji(X),se=ie=>Object.entries(ie).map(([Ie,re])=>"<span>"+e(Ie)+' <b data-amount="'+re+'">'+co(re)+"</b></span>").join("")||"<span>Unknown</span>";return'<div class="dxLedger">'+[["Documented theft",L.stolen],["Reported estimates",L.reported],["Returned funds",L.returned]].map(([ie,Ie])=>"<div><small>"+ie+"</small>"+se(Ie)+"</div>").join("")+"</div>"}function oe(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;let X=[...document.querySelectorAll("#page [data-amount]")];if(!X.length)return;let L=performance.now(),se=ie=>{if(!X[0].isConnected)return;let Ie=Math.max(0,Math.min(1,(ie-L)/900));for(let re of X)re.textContent=co(Ie===1?+re.dataset.amount:Math.floor(+re.dataset.amount*(1-(1-Ie)**3)));Ie<1&&requestAnimationFrame(se)};requestAnimationFrame(se)}function Se(){let X=S(),L=x,se=U(X,L),ie=dc(se),{fresh:Ie,updated:re}=_e(),Re=Ie.length+re.length;return`<div class="dxGrid">
   <section class="dxBox dxWide"><div class="dxLine"><h2>My coverage</h2><small>Saved on this device</small></div>
   <div class="dxFields">${F("personalBank","Institution",O(),L.bank,"All banks")}${F("personalCountry","Country",B(),L.country,"Worldwide",G)}${F("personalCategory","Category",Fa(X.map(Te=>Te.cat)),L.cat,"All categories")}</div>
   <div class="dxLine"><label class="dxCheck"><input type="checkbox" data-desk-input="onlyWatch" ${L.watch?"checked":""}> Watchlist only</label>${N("reset","Reset","RotateCcw","dxPlain")}</div>
   <div class="dxStats">${P("Incidents",ie.total,"All dates")}${P("Last 30 days",se.filter(Te=>$r(Te,30)).length,"First reports")}${P("Countries",ie.countries)}${P("Records",ie.records?co(ie.records):"Unknown")}</div></section>
   <div class="dxStack">
   <section class="dxBox"><div class="dxLine"><h2>What you missed</h2>${Re?N("read","Mark read","Check","dxPlain"):""}</div>
   <p>${p?Re?Ie.length+" new incidents and "+re.length+" updated since "+new Date(h.at).toLocaleString()+".":"You\u2019re caught up on worldwide bank reports.":"Your first visit sets the starting point for future updates."}</p>
   ${Ie.length?"<h3>Added to the feed</h3>"+A(Ie,3):""}${re.length?"<h3>Follow-ups and revisions</h3>"+A(re,3):""}</section>
   <section class="dxBox"><div class="dxLine"><h2>Latest in my coverage</h2>${N("myreport","Report","FileText","dxPlain")}</div>${A(se,5)}</section></div>
   <div class="dxStack"><section class="dxBox"><div class="dxLine"><h2>Global financial impact</h2>${i("hub:finance","Coins","Review amounts and sources")}</div>${q(X)}
   <p>All recorded dates. Amounts are separate, can overlap and are never converted. Totals change when evidence changes.</p></section>
   <section class="dxBox"><h2>My top categories</h2>${Fe(ie.types)}<p>Reported groups \xB7 ${E(ie.groups)}</p></section></div></div>`}function Fe(X){return X.slice(0,5).map(([L,se])=>'<div class="dxBar"><div class="dxLine"><span>'+e(L)+"</span><b>"+se+'</b></div><i style="width:'+100*se/X[0][1]+'%"></i></div>').join("")||"<p>Insufficient data</p>"}function Ae(){let X=n().data.edition||Kf(S()),L=yr(X.list.flatMap(se=>se.countries.map(a)));return`<section class="dxBox dxBrief"><div class="dxLine"><span class="eyebrow">Morning briefing &nbsp; / &nbsp; ${e(X.date)} UTC</span>${N("briefPdf","Daily PDF","Download")}</div>
  <h2>${X.fresh} first reports \xB7 ${X.updates} follow-ups</h2>
  <p>${X.publications} publications from ${X.sources} sources. The daily edition covers the previous UTC day. Further coverage can arrive later.</p>
  ${X.summary?'<div class="dxAbstract"><small>'+(X.method==="OpenAI"?"AI briefing":"TextRank \xB7 Selected headlines")+" \xB7 Check references</small><p>"+e(X.summary)+"</p></div>":"<p>Leading categories \xB7 "+E(yr(X.list.map(se=>se.category)))+"</p>"}
  <small>Affected countries \xB7 ${E(L,6)}</small></section>
  <section class="dxBox"><h2>Source register</h2>${X.list.map((se,ie)=>'<div class="dxNews"><b>['+(ie+1)+"]</b><div>"+t("detail:"+se.id,e(se.org),"dxPlain")+"<small> \xB7 "+(se.fresh?"First report":"Follow-up")+" \xB7 "+e(se.confidence)+"</small><p>"+e(se.title)+"</p>"+o(se.link,se.source)+" \xB7 "+se.count+" publication"+(se.count===1?"":"s")+"</div></div>").join("")||"<p>No linked banking publications in this edition.</p>"}</section>`}function Ge(){let X=S().filter(At),L=yr(X.map(At));if(!L.length)return"<p>No named groups in current coverage.</p>";L.some(([ve])=>ve===g)||(g=L[0][0]);let se=X.filter(ve=>At(ve)===g),ie=se.find(ve=>ve.id===m)||se[0];m=ie.id;let Ie=se.indexOf(ie),re=Math.floor(Ie/8)*8,Re=se.slice(re,re+8),Te=Re.map((ve,I)=>{let w=Math.PI*2*I/Re.length-Math.PI/2;return{r:ve,i:I,x:50+33*Math.cos(w),y:50+35*Math.sin(w)}});return`<div class="dxGrid"><section class="dxBox"><div class="dxLine"><h2>Reported connections</h2><small>${se.length} incidents</small></div>
  ${F("actor","Reported group",L.map(([ve])=>ve),g)}
  <div class="dxOrbit"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="18"/>${Te.map(ve=>'<line x1="50" y1="50" x2="'+ve.x+'" y2="'+ve.y+'" class="'+(ve.r===ie?"isSelected":"")+'"/>').join("")}</svg>
  <div class="dxCore">${r("Fingerprint",22)}<b>${e(g)}</b></div>
  ${Te.map(({r:ve,i:I,x:w,y:Y})=>'<button class="dxPoint '+(ve===ie?"isSelected":"")+'" style="left:'+w+"%;top:"+Y+'%" data-a="desk:node" data-id="'+e(ve.id)+'" aria-pressed="'+(ve===ie)+'" aria-label="'+e(ve.org+" "+_r(ve))+'">'+r("Landmark",15)+"<span>"+e(ve.c[0]||"\u2014")+" \xB7 "+_r(ve).slice(0,4)+"</span></button>").join("")}</div>
  <small>Each line links a reported group to a historical bank incident. Attribution can be disputed.</small></section>
  <section class="dxBox"><div class="eyebrow">Selected incident \xB7 ${e(_r(ie))}</div><h2>${e(D(ie))}</h2>
  <p>${e(s(ie))} \xB7 ${e(ie.cat)} \xB7 ${e(ie.confidence)}</p>
  <p>${e(ie.impact||ie.title)}</p><div class="dxLine">${N("inspect","Open incident","ArrowUpRight")}${o(Ji(ie),"Source")}</div>
  <h3>Explore the network</h3>${se.map(ve=>'<button class="dxPick '+(ve===ie?"active":"")+'" data-a="desk:node" data-id="'+e(ve.id)+'"><span>'+e(D(ve))+"</span><small>"+e(_r(ve))+"</small></button>").join("")}</section></div>`}function st(X){let L=b===30?"day":b?"month":"year",se=Re=>Re.slice(0,b===30?10:b?7:4),ie=X.map(Re=>new Map(yr(Re.map(Te=>se(_r(Te))).filter(Te=>/^\d/.test(Te))))),Ie=b?[...new Set(Array.from({length:b},(Re,Te)=>se(new Date(Date.now()-Te*864e5).toISOString())))].reverse():Fa(ie.flatMap(Re=>[...Re.keys()]));if(!Ie.length)return"";if(!b)for(let Re=+Ie.at(-1)-1;Re>+Ie[0];Re--)Ie.includes(String(Re))||Ie.push(String(Re));Ie.sort();let re=Math.max(1,...ie.flatMap(Re=>[...Re.values()]));return'<section class="dxBox dxWide"><div class="dxLine"><h2>First reports by '+L+"</h2><small>"+e(a(v))+" \xB7 Mint &nbsp; / &nbsp; "+e(a(y))+' \xB7 Blue</small></div><div class="dxSequence">'+Ie.map(Re=>{let Te=ie.map(I=>I.get(Re)||0),ve=Re+" \xB7 "+a(v)+" "+Te[0]+" \xB7 "+a(y)+" "+Te[1];return'<div tabindex="0" aria-label="'+e(ve)+'" data-note="'+e(ve)+'">'+Te.map(I=>'<i style="height:'+100*I/re+'%"></i>').join("")+"</div>"}).join("")+'</div><div class="dxLine"><small>'+Ie[0]+"</small><small>Peak \xB7 "+re+"</small><small>"+Ie.at(-1)+"</small></div></section>"}function Xe(){let X=B();v=v||(X.includes("US")?"US":X[0]),y=y||(X.includes("IN")?"IN":X[1]);let L=[v,y].map(ie=>S().filter(Ie=>Ie.c.includes(ie)&&(!b||_r(Ie)>=new Date(Date.now()-(b-1)*864e5).toISOString().slice(0,10)&&_r(Ie)<=nh()))),se=L.map(ie=>ie.length);return'<section class="dxBox"><div class="dxFields">'+F("left","First country",X,v,"",G)+F("right","Second country",X,y,"",G)+F("duration","Period",["0","30","365"],String(b),"",ie=>+ie?"Last "+ie+" days":"All dates")+'</div><p>First reports and archive starts. A multi-country incident counts once in each affected country. Coverage varies across countries.</p></section><div class="dxGrid">'+st(L)+L.map((ie,Ie)=>{let re=[v,y][Ie],Re=dc(ie);return'<section class="dxBox"><div class="dxLine"><h2>'+e(G(re))+"</h2>"+N("country"+Ie,"PDF","FileText","dxPlain")+'</div><div class="dxStats">'+P("Incidents",Re.total)+P("Bank labels",Re.banks)+P("Records",Re.records?co(Re.records):"Unknown")+'</div><div class="dxBar"><i style="width:'+Re.total*100/Math.max(...se,1)+'%"></i></div><p>Reported amounts \xB7 '+e(ai(Re.reported))+"<br>Documented theft \xB7 "+e(ai(Re.stolen))+"</p><h3>Categories</h3>"+Fe(Re.types)+"<h3>Incident history</h3>"+A(ie,4)+"</section>"}).join("")+"</div>"}function $e(){let X=T.incident?S().filter(ie=>ie.id===T.incident):_x(U(S(),T),T.from,T.to),L=T.incident&&X.length?D(X[0])+" \xB7 "+T.incident:[T.bank,T.country?a(T.country):"",T.cat,T.watch?"Watchlist":""].filter(Boolean).join(" \xB7 ")||"Worldwide banking incidents",se=(T.from||"Earliest record")+" to "+(T.to||nh())+" UTC";return{rows:X,scope:L,range:se,locations:s}}function lt(){let X=$e(),L=X.rows.length,se=(ie,Ie)=>"<label>"+Ie+'<input type="date" data-desk-input="'+ie+'" value="'+e(T[ie])+'"></label>';return`<div class="dxGrid"><section class="dxBox"><div class="eyebrow">Report builder</div><h2>Intelligence report</h2>
  <div class="dxFields dxTwo">${F("bank","Institution",O(),T.bank,"All banks")}${F("country","Country",B(),T.country,"Worldwide",G)}${se("from","Start \xB7 UTC")}${se("to","End \xB7 UTC")}${F("cat","Category",Fa(S().map(ie=>ie.cat)),T.cat,"All categories")}</div>
  <label class="dxCheck"><input type="checkbox" data-desk-input="watch" ${T.watch?"checked":""}> Watchlist only</label>
  <div class="dxProof"><small>BANKRUPT.EXE &nbsp; / &nbsp; INTELLIGENCE</small><h2>${e(X.scope)}</h2><p>${e(X.range)}</p><strong>${L}</strong> incidents</div>
  <p>Includes totals for the selection and up to 40 recent incidents with links to original sources.</p>
  <div class="dxActions">${L?N("pdf","Download PDF","Download")+N("aiPdf",n().data.reportAI?"AI report PDF":"TextRank PDF","Sparkles","dxButton dxAlt"):""}${N("clear","Reset","RotateCcw","dxPlain")}</div>
  ${n().data.reportAI?"<small>AI reports summarize up to eight incidents through OpenAI. Check the citations.</small>":"<small>TextRank selects representative headlines from the cited records on this device.</small>"}
  <div id="reportStatus" role="status"></div></section><section class="dxBox"><h2>Evidence preview</h2>${A(X.rows.slice(0,40),5)}</section></div>`}let ee=!1;async function Me(X,L,se=!1){if(ee)return;let ie=$e(),Ie=R("#reportStatus")||X.parentElement.appendChild(document.createElement("small"));if(se){let re=n().data.edition||Kf(S()),Re=new Map(S().map(Te=>[Te.id,Te]));ie.scope="Daily briefing",ie.range=re.date+" UTC \xB7 Linked coverage",ie.rows=re.list.map(Te=>{let ve=Re.get(Te.id);return ve?{...ve,reports:[Te]}:null}).filter(Boolean),ie.rows.length===re.list.length&&(ie.summary=re.summary,ie.method=re.method)}if(!ie.rows.length){Ie.textContent="No incidents in this selection.";return}X.disabled=!0,ee=!0;try{let{save:re,pdfReport:Re}=await Ax();if(L&&!n().data.reportAI)ie.summary=eh(ie.rows),ie.method="TextRank";else if(L){Ie.textContent="Preparing an AI summary\u2026";let Te=await fetch("/api/report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:ie.rows.slice(0,8).map(ve=>ve.id)}),signal:AbortSignal.timeout(35e3)});if(!Te.ok){Ie.textContent=Te.status===429?"Rate limit reached. Try again in one minute.":"AI summary unavailable. Download the standard PDF instead.";return}ie.summary=(await Te.json()).answer}Ie.textContent="Building report\u2026",re(await Re(ie),"Bankrupt.exe-"+(se?"brief-":"report-")+nh()+".pdf"),Ie.textContent="PDF ready."}catch{Ie.textContent="Could not create the PDF. Try again when connected."}finally{X.disabled=!1,ee=!1}}function he(){return'<div class="dxWorkspace"><div class="dxTabs">'+d.map(([X,L,se])=>N(X,se,L,"dxTab "+(_===X?"active":""))).join("")+"</div>"+{board:Se,brief:Ae,network:Ge,countries:Xe,reports:lt}[_]()+"</div>"}function ke(X){_=X,R("#detail").open&&R("#detail").close(),R("#hub").open&&R("#hub").close(),R("#notifications").matches(":popover-open")&&R("#notifications").hidePopover(),l("Workspace")}function Ce(){let X=R("#page .dxWorkspace");X&&(X.outerHTML=he(),oe())}function Ze(X){let L=X.dataset.deskInput;if(!L)return!1;T.incident&&delete T.incident;let se=X.type==="checkbox"?X.checked:X.value,ie={personalBank:"bank",personalCountry:"country",personalCategory:"cat",onlyWatch:"watch"};return ie[L]?(x[ie[L]]=se,th("bexe.personal",x)):L==="actor"?(g=se,m=""):L==="left"||L==="right"?L==="left"?(se===y&&(y=v),v=se):(se===v&&(v=y),y=se):L==="duration"?b=Number(se):T[L]=se,Ce(),R('[data-desk-input="'+L+'"]')?.focus({preventScroll:!0}),!0}function ze(X,L){if(d.some(se=>X===se[0]))return ke(X);if(X==="missed"){ke("board"),R("#page .dxStack")?.scrollIntoView({block:"center"});return}if(X==="read"&&(h=Qf(S()),R(".missedNotice")?.remove()),X==="node"&&(m=L.dataset.id),X==="inspect")return f(S().find(se=>se.id===(m||S().find(ie=>At(ie)===g)?.id)));if(X==="reset"&&(x={},th("bexe.personal",x)),X==="clear"&&(T={}),X==="myreport")return T={...x},ke("reports");if(X==="bankPdf")return T=M.org==="Not available"?{incident:M.id}:{bank:M.org},ke("reports");if(X==="country0"||X==="country1")return T={country:X==="country0"?v:y,from:b?new Date(Date.now()-(b-1)*864e5).toISOString().slice(0,10):""},ke("reports");if(X==="relations")return g=L.dataset.group,m=L.dataset.id,ke("network");if(X==="pdf"||X==="aiPdf"||X==="briefPdf")return Me(L,X==="aiPdf",X==="briefPdf");if(X==="share")return et(L.dataset.id);Ce()}async function et(X){let L=S().find(Re=>Re.id===X);if(!L)return;let se=R("#sharePreview");if(se.childElementCount){se.replaceChildren();return}se.innerHTML='<canvas aria-label="Incident graphic"></canvas><div class="dxActions"><button class="dxButton" disabled>Preparing\u2026</button><button class="dxPlain">Copy incident link</button></div><small role="status"></small>',se.scrollIntoView({block:"nearest"});let[ie,Ie]=se.querySelectorAll("button"),re=se.querySelector("small");Ie.onclick=async()=>{try{await navigator.clipboard.writeText(Tx(L)),re.textContent="Incident link copied."}catch{re.textContent=Tx(L)}};try{let{graphic:Re,save:Te}=await Ax(),ve=se.querySelector("canvas");await Re(ve,L,n().C),ie.disabled=!1,ie.textContent="Download PNG",ie.onclick=()=>ve.toBlob(I=>{I&&Te(I,"Bankrupt.exe-"+L.id+".png")},"image/png")}catch{re.textContent="Graphic unavailable. You can still copy the link.",ie.remove()}}function dt(X,L){M=X;let se=dc(L),ie=At(X),Ie=Fa(L.map(Re=>Re.records)),re=yr(L.map(Re=>_r(Re).slice(0,4))).sort((Re,Te)=>Te[0].localeCompare(Re[0]));return`<div class="dxExposure"><div class="dxActions"><button class="dxButton" data-a="desk:share" data-id="${e(X.id)}">${r("Share2")} Share card</button>${N("bankPdf","Create PDF","FileText","dxButton dxAlt")}${ie?'<button class="dxPlain" data-a="desk:relations" data-group="'+e(ie)+'" data-id="'+e(X.id)+'">'+r("Network")+" Network</button>":""}</div>
  <div id="sharePreview"></div>
  <details open><summary>Bank exposure \xB7 ${se.total} recorded incident${se.total===1?"":"s"}</summary>
  <div class="dxStats">${P("Past year",L.filter(Re=>$r(Re,365)).length)}${P("Affected records",se.records?co(se.records):"Unknown")}${P("Reported amounts",ai(se.reported))}</div>
  ${Ie.length?"<p>Reported scope \xB7 "+Ie.map(e).join(" / ")+"</p>":""}<p>Documented theft \xB7 ${e(ai(se.stolen))} &nbsp; / &nbsp; Returns \xB7 ${e(ai(se.returned))}</p>
  <small>Incident counts by year \xB7 ${E(re,10)}</small><p>Categories \xB7 ${E(se.types)}</p><small>Matching institution labels and countries. Coverage is incomplete.</small></details>
  <details open><summary>Incident timeline</summary><small>Stages follow published wording and may be unverified. Missing stages remain unknown.</small><div class="dxTrail">${bx(X).map(Re=>"<div><small>"+e(Re.date?.slice(0,10)||"Undated")+"</small><b>"+e(Re.label)+"</b><p>"+e(Re.title)+"</p>"+o(Re.link,Re.source||"Source")+"</div>").join("")}</div></details></div>`}return{capture:ne,missed:pe,render:he,click:ze,change:Ze,exposure:dt,animate:oe}}var wx,th,_r,Fa,co,Ax,nh,fM,Tx,Cx=fe(()=>{$i();Mx();wx=(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},th=(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}},_r=n=>Lt(n)?.slice(0,10)||"Undated",Fa=n=>[...new Set(n.filter(Boolean))].sort((e,t)=>e.localeCompare(t)),co=n=>n.toLocaleString("en-US"),Ax=()=>import("./exports.js"),nh=()=>new Date().toISOString().slice(0,10),fM=n=>"#incident="+encodeURIComponent(n.id),Tx=n=>location.origin+"/"+fM(n)});var Rx,Px=fe(()=>{oo();Rx=n=>/\b(?:forecast(?:ing|s)?|predict(?:ions?|ing|ed|s)?|next (?:week|seven days|7 days)|(?:will|might|could) .{0,60}(?:attacked|be next|hit next))\b/i.test(n)});var jn,ih=fe(()=>{jn={VA:["Vatican City",41.903,12.453],SM:["San Marino",43.936,12.442],LI:["Vaduz",47.134,9.517],LU:["Luxembourg",49.612,6.13],FM:["Palikir",6.917,158.15],MH:["Majuro",7.103,171.38],TV:["Funafuti",-8.517,179.217],PW:["Melekeok",7.487,134.627],MC:["Monaco",43.74,7.407],KI:["Tarawa",1.338,173.018],KM:["Moroni",-11.704,43.24],AD:["Andorra",42.5,1.516],TT:["Port-of-Spain",10.652,-61.517],RW:["Kigali",-1.952,30.059],SZ:["Mbabane",-26.317,31.133],SI:["Ljubljana",46.055,14.515],SK:["Bratislava",48.15,17.117],QA:["Doha",25.287,51.533],ME:["Podgorica",42.466,19.266],CH:["Bern",46.917,7.467],DM:["Roseau",15.301,-61.387],DJ:["Djibouti",11.595,43.148],GM:["Banjul",13.454,-16.592],MK:["Skopje",42,21.433],BB:["Bridgetown",13.102,-59.617],BI:["Bujumbura",-3.376,29.36],VC:["Kingstown",13.148,-61.212],LC:["Castries",14.002,-61],KN:["Basseterre",17.302,-62.717],MU:["Port Louis",-20.167,57.5],GD:["Saint George's",12.053,-61.742],BH:["Manama",26.236,50.583],AG:["Saint John's",17.118,-61.85],UY:["Montevideo",-34.856,-56.173],TG:["Lom\xE9",6.134,1.221],TN:["Tunis",36.803,10.18],AE:["Abu Dhabi",24.467,54.367],TM:["Ashgabat",37.95,58.383],ZM:["Lusaka",-15.415,28.281],ZW:["Harare",-17.816,31.043],TL:["Dili",-8.559,125.579],VU:["Port Vila",-17.733,168.317],HN:["Tegucigalpa",14.104,-87.219],GY:["Georgetown",6.802,-58.167],IS:["Reykjav\xEDk",64.15,-21.95],HT:["Port-au-Prince",18.543,-72.338],UG:["Kampala",.319,32.581],SR:["Paramaribo",5.835,-55.167],NE:["Niamey",13.519,2.115],TJ:["Dushanbe",38.56,68.774],PY:["Asunci\xF3n",-25.294,-57.643],NI:["Managua",12.155,-86.27],SL:["Freetown",8.472,-13.236],PK:["Islamabad",33.702,73.165],NP:["Kathmandu",27.719,85.315],ZA:["Cape Town",-33.918,18.433],PG:["Port Moresby",-9.465,147.193],SB:["Honiara",-9.438,159.95],PA:["Panama City",8.97,-79.535],MA:["Rabat",34.025,-6.836],MD:["Chi\u0219in\u0103u",47.005,28.858],MZ:["Maputo",-25.953,32.587],SO:["Mogadishu",2.069,45.365],OM:["Muscat",23.613,58.593],LK:["Colombo",6.932,79.858],MN:["Ulaanbaatar",47.919,106.915],NA:["Windhoek",-22.57,17.084],NG:["Abuja",9.085,7.531],GW:["Bissau",11.865,-15.598],JO:["Amman",31.952,35.931],LT:["Vilnius",54.683,25.317],LV:["Riga",56.95,24.1],KG:["Bishkek",42.875,74.583],LS:["Maseru",-29.317,27.483],MG:["Antananarivo",-18.915,47.515],EC:["Quito",-.213,-78.502],CR:["San Jos\xE9",9.937,-84.086],SV:["San Salvador",13.712,-89.205],JM:["Kingston",17.977,-76.767],TD:["N'Djamena",12.115,15.047],GQ:["Malabo",3.75,8.783],ER:["Asmara",15.333,38.933],HR:["Zagreb",45.8,16],EE:["Tallinn",59.434,24.728],MW:["Lilongwe",-13.983,33.783],GT:["Guatemala City",14.623,-90.529],GA:["Libreville",.385,9.458],FJ:["Suva",-18.133,178.442],MR:["Nouakchott",18.086,-15.975],ML:["Bamako",12.652,-8.002],LB:["Beirut",33.874,35.508],GE:["Tbilisi",41.727,44.789],KZ:["Nur-Sultan",51.181,71.428],LA:["Vientiane",17.967,102.6],CG:["Brazzaville",-4.257,15.283],GN:["Conakry",9.533,-13.682],CI:["Abidjan",5.322,-4.042],CA:["Ottawa",45.419,-75.702],RS:["Belgrade",44.821,20.466],BN:["Bandar Seri Begawan",4.883,114.933],BO:["La Paz",-16.496,-68.152],BZ:["Belmopan",17.252,-88.767],CF:["Bangui",4.367,18.558],CM:["Yaound\xE9",3.869,11.515],AL:["Tirana",41.328,19.819],AM:["Yerevan",40.183,44.512],AZ:["Baku",40.397,49.86],KH:["Phnom Penh",11.552,104.915],BJ:["Cotonou",6.402,2.518],BG:["Sofia",42.685,23.315],BY:["Minsk",53.902,27.565],BT:["Thimphu",27.473,89.639],BW:["Gaborone",-24.646,25.912],AU:["Canberra",-35.283,149.129],BF:["Ouagadougou",12.372,-1.527],BA:["Sarajevo",43.85,18.383],MM:["Naypyidaw",19.769,96.117],BM:["Hamilton",32.294,-64.784],TO:["Nuku'alofa",-21.139,-175.221],SC:["Victoria",-4.617,55.45],ST:["S\xE3o Tom\xE9",.333,6.733],WS:["Apia",-13.842,-171.739],MT:["Valletta",35.9,14.515],MV:["Mal\xE9",4.167,73.5],IL:["Jerusalem",31.778,35.207],CV:["Praia",14.917,-23.517],BS:["Nassau",25.083,-77.35],CY:["Nicosia",35.167,33.367],NZ:["Wellington",-41.3,174.783],VN:["Hanoi",21.035,105.848],TR:["Ankara",39.929,32.862],HU:["Budapest",47.502,19.081],YE:["Sanaa",15.357,44.205],RO:["Bucharest",44.435,26.098],SY:["Damascus",33.502,36.298],PT:["Lisbon",38.725,-9.147],SD:["Khartoum",15.59,32.532],NO:["Oslo",59.919,10.748],PL:["Warsaw",52.252,20.998],KP:["Pyongyang",39.021,125.753],TZ:["Dar es Salaam",-6.798,39.266],IE:["Dublin",53.335,-6.251],LR:["Monrovia",6.315,-10.8],MY:["Kuala Lumpur",3.169,101.698],CU:["Havana",23.134,-82.366],CZ:["Prague",50.085,14.464],KW:["Kuwait City",29.372,47.976],DO:["Santo Domingo",18.472,-69.902],GH:["Accra",5.552,-.219],LY:["Tripoli",32.892,13.18],FI:["Helsinki",60.178,24.932],DK:["K\xF8benhavn",55.681,12.562],BR:["Bras\xEDlia",-15.781,-47.918],BE:["Brussels",50.835,4.331],BD:["Dhaka",23.725,90.407],AO:["Luanda",-8.836,13.232],DZ:["Algiers",36.765,3.049],VE:["Caracas",10.503,-66.919],UA:["Kyiv",50.435,30.515],UZ:["Tashkent",41.314,69.293],ES:["Madrid",40.402,-3.685],SE:["Stockholm",59.353,18.095],TH:["Bangkok",13.752,100.515],PE:["Lima",-12.046,-77.052],SN:["Dakar",14.718,-17.475],NL:["Amsterdam",52.352,4.915],KR:["Seoul",37.568,126.998],PH:["Manila",14.606,120.98],DE:["Berlin",52.524,13.4],CD:["Kinshasa",-4.328,15.313],IN:["New Delhi",28.6,77.2],GR:["Athens",37.985,23.731],IQ:["Baghdad",33.341,44.392],ET:["Addis Ababa",9.035,38.698],IR:["Tehran",35.674,51.422],AR:["Buenos Aires",-34.601,-58.399],AF:["Kabul",34.519,69.181],AT:["Vienna",48.202,16.365],TW:["Taipei",25.036,121.568],US:["Washington,  D.C.",38.901,-77.011],GB:["London",51.502,-.119],SA:["Riyadh",24.643,46.771],RU:["Moscow",55.754,37.614],MX:["Mexico City",19.444,-99.133],IT:["Rome",41.898,12.481],CN:["Beijing",39.931,116.386],KE:["Nairobi",-1.281,36.815],ID:["Jakarta",-6.172,106.827],CO:["Bogota",4.598,-74.085],EG:["Cairo",30.052,31.248],JP:["Tokyo",35.687,139.749],FR:["Paris",48.869,2.331],CL:["Santiago",-33.448,-70.669],SG:["Singapore",1.295,103.854]}});var fc,Ix=fe(()=>{fc={B_wa:["B_wa.ico","https://www.westernalliancebancorporation.com/themes/custom/cohesion-theme-child/favicon.ico"],B_bz:["B_bz.png","https://www.belizebank.com/favicon.ico"],B_arg:["B_arg.png","https://www.argenta.be/etc.clientlibs/argenta/clientlibs/clientlib-site/resources/img/favicons/favicon-32x32.png"],B_ibc:["B_ibc.ico","https://www.ibc.com/favicon.ico"],B_tw:["B_tw.ico","https://www.cathaybk.com.tw/favicon.ico"],B_bred:["B_bred.png","https://www.bred.fr/icon_bred.png"],B_buck:["B_buck.png","https://www.joinbsb.com/assets/img/logos/favicons/favicon-96x96.png"],B_amp:["B_amp.ico","https://www.amp.com.au/etc.clientlibs/amp-2024/clientlibs/clientlib-react/resources/assets/images/favicon.ico"],B_finwise:["B_finwise.png","https://www.finwise.bank/wp-content/uploads/2022/10/cropped-blue-owl-favicon-32x32.png"],E3989:["E3989.png","https://www.bancaditalia.it/application/themes/bdi2/img/favicon.png"],E3585:["E3585.png","https://www.getevolved.com/wp-content/uploads/2025/03/Logo.png"],E3559:["E3559.png","https://www.truist.com/favicon.ico"],E3969:["E3969.png","https://nbg.gov.ge/images/favicon.png"],E3634:["E3634.png","https://www.bb.org.bd/en/assets/img/website/favicon.png"],E3321:["E3321.png","https://cbl.gov.ly/micifaf/2023/07/favicon.png"],E3145:["E3145.ico","https://www.southstatebank.com/favicon.ico?favicon.0puxwa3m-hw_d.ico"],E3467:["E3467.png","https://www.santander.com/content/dam/santander-com/resources/favicon/apple-touch-icon.png"],E2773:["E2773.png","https://www.icbc.com.cn/favicon.ico"],E3134:["E3134.png","https://www.credit-agricole.com/themes/custom/prothis/images/favicons/apple-touch-icon.png"],E2362:["E2362.png","https://www.eib.org/img/icons/favicons/favicon-32x32.png?v=0.1"],E2469:["E2469.ico","https://www.intesasanpaolo.com/etc/designs/vetrina/favicon.ico"],E2347:["E2347.ico","https://www.dbsa.org/themes/custom/dbsa2020/favicon.ico"],E2046:["E2046.ico","https://www.td.com/etc.clientlibs/tdsite/clientlibs/clientlib-wealth/resources/images/favicon.ico"],E177:["E177.png","https://www.citigroup.com/global/citigroup-ui/akpublic/images/gpa_favicon.ico"],E2291:["E2291.ico","https://www.bankfab.com/favicon.ico"],B_nab:["B_nab.ico","https://www.nab.com.au/favicon.ico"],E442:["E442.ico","https://www.federalreserve.gov/favicon.ico"],E1945:["E1945.png","https://www.eestipank.ee/favicon.ico"],E1653:["E1653.ico","https://www.cbr.ru/favicon.ico"],E1835:["E1835.ico","https://www.nationalbanken.dk/favicon.ico"],E576:["E576.png","https://www.tcmb.gov.tr/wps/wcm/connect/aceca2cb-abc7-49e9-973a-74e5e4fd986a/Favicon%281%29.png?MOD=AJPERES&amp;CACHEID=ROOTWORKSPACE-aceca2cb-abc7-49e9-973a-74e5e4fd986a-nrp7cpr"],E2297:["E2297.ico","https://www.bccroma.it/favicon.ico"],E1056:["E1056.png","https://www.feib.com.tw/static/images/common/favicon-32x32.png"],E1145:["E1145.ico","https://www.bde.es/f/webbe/INF/assets/images/favicon.ico"]}});function mM(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ns(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jv(){let n=ns("canvas");return n.style.display="block",n}function mp(...n){let e="THREE."+n.shift();is?is("log",e,...n):console.log(e,...n)}function Jv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Jv(n);let e="THREE."+n.shift();if(is)is("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Jv(n);let e="THREE."+n.shift();if(is)is("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ri(...n){let e=n.join(" ");e in Lx||(Lx[e]=!0,Je(...n))}function $v(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function xa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function gp(n,e){return(n%e+e)%e}function vM(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function yM(n,e,t){return n!==e?(t-n)/(e-n):0}function vo(n,e,t){return(1-t)*n+t*e}function _M(n,e,t,i){return vo(n,e,1-Math.exp(-t*i))}function bM(n,e=1){return e-Math.abs(gp(n,e*2)-e)}function SM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function MM(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wM(n,e){return n+Math.floor(Math.random()*(e-n+1))}function AM(n,e){return n+Math.random()*(e-n)}function TM(n){return n*(.5-Math.random())}function EM(n){n!==void 0&&(kx=n);let e=kx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function CM(n){return n*xo}function RM(n){return n*rs}function PM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function IM(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ll(n){return Math.pow(2,Math.floor(Math.log2(n)))}function LM(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),u=s((e+i)/2),f=a((e-i)/2),d=s((e-i)/2),p=a((i-e)/2),h=s((i-e)/2);switch(r){case"XYX":n.set(o*u,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*h,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*h,o*c);break;case"ZYZ":n.set(l*h,l*p,o*u,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ey(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function kM(){let n={enabled:!0,workingColorSpace:So,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===It&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===It&&(r.r=Qa(r.r),r.g=Qa(r.g),r.b=Qa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ur?Mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[So]:{primaries:e,whitePoint:i,transfer:Mo,toXYZ:Nx,fromXYZ:Ux,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:Nx,fromXYZ:Ux,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),n}function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}function dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function yh(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){ta.fromArray(n,a);let o=r.x*Math.abs(ta.x)+r.y*Math.abs(ta.y)+r.z*Math.abs(ta.z),l=e.dot(ta),c=t.dot(ta),u=i.dot(ta);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function JM(n,e,t,i,r,a,s,o){let l;if(e.side===En?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===kr,o),l===null)return null;Ic.copy(o),Ic.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:n}}function Lc(n,e,t,i,r,a,s,o,l,c){n.getVertexAttribute("position",o,wc),n.getVertexAttribute("position",l,Ac),n.getVertexAttribute("position",c,Tc);let u=JM(n,e,t,i,wc,Ac,Tc,Jx);if(u){let f=new V;Eo.getBarycoord(Jx,wc,Ac,Tc,f),r&&(n.getVertexAttribute("uv",o,Ec),n.getVertexAttribute("uv",l,Cc),n.getVertexAttribute("uv",c,Rc),u.uv=new xe().addScaledVector(Ec,f.x).addScaledVector(Cc,f.y).addScaledVector(Rc,f.z)),a&&(n.getVertexAttribute("uv1",o,Ec),n.getVertexAttribute("uv1",l,Cc),n.getVertexAttribute("uv1",c,Rc),u.uv1=new xe().addScaledVector(Ec,f.x).addScaledVector(Cc,f.y).addScaledVector(Rc,f.z)),s&&(n.getVertexAttribute("normal",o,Yx),n.getVertexAttribute("normal",l,Zx),n.getVertexAttribute("normal",c,jx),u.normal=new V().addScaledVector(Yx,f.x).addScaledVector(Zx,f.y).addScaledVector(jx,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Eo.getNormal(wc,Ac,Tc,d.normal),u.face=d,u.barycoord=f}return u}function Nc(n,e,t,i,r,a,s){let o=n.geometry.attributes.position;if(su.fromBufferAttribute(o,r),ou.fromBufferAttribute(o,a),t.distanceSqToSegment(su,ou,Ah,Qx)>i)return;Ah.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ah);if(!(c<e.near||c>e.far))return{distance:c,point:Qx.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}function vp(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,f){let d=(s-a)/c-(o-a)/(c+u)+(o-s)/u,p=(o-s)/u-(l-s)/(u+f)+(l-o)/f;d*=u,p*=u,r(s,o,d,p)},calc:function(a){let s=a*a,o=s*a;return n+e*a+t*s+i*o}}}function rv(n,e,t,i,r){let a=(i-e)*.5,s=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+s)*l+(-3*t+3*i-2*a-s)*o+a*n+t}function KM(n,e){let t=1-n;return t*t*e}function QM(n,e){return 2*(1-n)*n*e}function ew(n,e){return n*n*e}function yo(n,e,t,i){return KM(n,e)+QM(n,t)+ew(n,i)}function tw(n,e){let t=1-n;return t*t*t*e}function nw(n,e){let t=1-n;return 3*t*t*n*e}function iw(n,e){return 3*(1-n)*n*n*e}function rw(n,e){return n*n*n*e}function _o(n,e,t,i,r){return tw(n,e)+nw(n,t)+iw(n,i)+rw(n,r)}function aw(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=ny(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=uw(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let d=t;d<r;d+=t){let p=n[d],h=n[d+1];p<o&&(o=p),h<l&&(l=h),p>u&&(u=p),h>f&&(f=h)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Fo(a,s,t,o,l,c,0),s}function ny(n,e,t,i,r){let a;if(r===bw(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=av(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=av(s/i|0,n[s],n[s+1],a);return a&&ds(a,a.next)&&(zo(a),a=a.next),a}function ua(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ds(t,t.next)||Ht(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fo(n,e,t,i,r,a,s){if(!n)return;!s&&a&&mw(n,i,r,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?ow(n,i,r,a):sw(n)){e.push(l.i,n.i,c.i),zo(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=lw(ua(n),e),Fo(n,e,t,i,r,a,2)):s===2&&cw(n,e,t,i,r,a):Fo(ua(n),e,t,i,r,a,1);break}}}function sw(n){let e=n.prev,t=n,i=n.next;if(Ht(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,a,s),f=Math.min(o,l,c),d=Math.max(r,a,s),p=Math.max(o,l,c),h=i.next;for(;h!==e;){if(h.x>=u&&h.x<=d&&h.y>=f&&h.y<=p&&go(r,o,a,l,s,c,h.x,h.y)&&Ht(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function ow(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Ht(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,u=r.y,f=a.y,d=s.y,p=Math.min(o,l,c),h=Math.min(u,f,d),_=Math.max(o,l,c),g=Math.max(u,f,d),m=Nh(p,h,e,t,i),v=Nh(_,g,e,t,i),y=n.prevZ,b=n.nextZ;for(;y&&y.z>=m&&b&&b.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=h&&y.y<=g&&y!==r&&y!==s&&go(o,u,l,f,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=_&&b.y>=h&&b.y<=g&&b!==r&&b!==s&&go(o,u,l,f,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=h&&y.y<=g&&y!==r&&y!==s&&go(o,u,l,f,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=_&&b.y>=h&&b.y<=g&&b!==r&&b!==s&&go(o,u,l,f,c,d,b.x,b.y)&&Ht(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lw(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ds(i,r)&&ry(i,t,t.next,r)&&Oo(i,r)&&Oo(r,i)&&(e.push(i.i,t.i,r.i),zo(t),zo(t.next),t=n=r),t=t.next}while(t!==n);return ua(t)}function cw(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&vw(s,o)){let l=ay(s,o);s=ua(s,s.next),l=ua(l,l.next),Fo(s,e,t,i,r,a,0),Fo(l,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function uw(n,e,t,i){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*i,l=a<s-1?e[a+1]*i:n.length,c=ny(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(xw(c))}r.sort(dw);for(let a=0;a<r.length;a++)t=fw(r[a],t);return t}function dw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function fw(n,e){let t=hw(n,e);if(!t)return e;let i=ay(t,n);return ua(i,i.next),ua(t,t.next)}function hw(n,e){let t=e,i=n.x,r=n.y,a=-1/0,s;if(ds(n,t))return t;do{if(ds(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>a&&(a=f,s=t.x<t.next.x?t:t.next,f===i))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&iy(r<c?i:a,r,l,c,r<c?a:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Oo(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&pw(s,t)))&&(s=t,u=f)}t=t.next}while(t!==o);return s}function pw(n,e){return Ht(n.prev,n,e.prev)<0&&Ht(e.next,n,n.next)<0}function mw(n,e,t,i){let r=n;do r.z===0&&(r.z=Nh(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,gw(r)}function gw(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function Nh(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function iy(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function go(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&iy(n,e,t,i,r,a,s,o)}function vw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!yw(n,e)&&(Oo(n,e)&&Oo(e,n)&&_w(n,e)&&(Ht(n.prev,n,e.prev)||Ht(n,e.prev,e))||ds(n,e)&&Ht(n.prev,n,n.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ds(n,e){return n.x===e.x&&n.y===e.y}function ry(n,e,t,i){let r=Bc(Ht(n,e,t)),a=Bc(Ht(n,e,i)),s=Bc(Ht(t,i,n)),o=Bc(Ht(t,i,e));return!!(r!==a&&s!==o||r===0&&Uc(n,t,e)||a===0&&Uc(n,i,e)||s===0&&Uc(t,n,i)||o===0&&Uc(t,e,i))}function Uc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bc(n){return n>0?1:n<0?-1:0}function yw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ry(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oo(n,e){return Ht(n.prev,n,n.next)<0?Ht(n,e,n.next)>=0&&Ht(n,n.prev,e)>=0:Ht(n,e,n.prev)<0||Ht(n,n.next,e)<0}function _w(n,e){let t=n,i=!1,r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ay(n,e){let t=Uh(n.i,n.x,n.y),i=Uh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function av(n,e,t,i){let r=Uh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function zo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bw(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}function sv(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ov(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Mw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function va(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(lv(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(lv(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=va(n[t]);for(let r in i)e[r]=i[r]}return e}function lv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ww(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}function ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function oy(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function Ew(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function Cw(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=oy(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Ew(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function cv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function uv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function dv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Sp(n,e,t,i){let r=Bw(i);switch(t){case lp:return n*e;case up:return n*e/r.components*r.byteLength;case Nu:return n*e/r.components*r.byteLength;case Nr:return n*e*2/r.components*r.byteLength;case Uu:return n*e*2/r.components*r.byteLength;case cp:return n*e*3/r.components*r.byteLength;case hi:return n*e*4/r.components*r.byteLength;case Bu:return n*e*4/r.components*r.byteLength;case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rl:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ou:case Vu:return Math.max(n,16)*Math.max(e,8)/4;case Fu:case zu:return Math.max(n,8)*Math.max(e,8)/2;case Gu:case Hu:case qu:case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wu:case sl:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $u:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ld:case cd:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dd:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ol:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bw(n){switch(n){case Ln:case rp:return{byteLength:1,components:1};case vs:case ap:case fi:return{byteLength:2,components:1};case ku:case Du:return{byteLength:2,components:4};case di:case Lu:case kn:return{byteLength:4,components:1};case sp:case op:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ir,Lr,gv,Gh,xv,fa,vv,gs,kr,En,ki,ha,xs,Hh,Wh,qh,yv,pa,_v,bv,Sv,Mv,wv,Av,Tv,Ev,Xh,Yh,Cv,Rv,Pv,Iv,Lv,kv,Dv,Nv,Uv,qc,Xc,Yc,es,Zc,jc,Jc,$c,Zh,Bv,Fv,Di,jh,Jh,$h,Kh,Qh,ep,tp,np,cr,Dr,el,tl,Kc,Ci,Qc,Wt,Iu,ip,An,Ov,ma,Ln,rp,ap,vs,Lu,di,kn,fi,ku,Du,ga,sp,op,lp,cp,hi,Pi,Ni,up,Nu,Nr,Uu,Bu,nl,il,rl,al,Fu,Ou,zu,Vu,Gu,Hu,Wu,qu,Xu,sl,Yu,Zu,ju,Ju,$u,Ku,Qu,ed,td,nd,id,rd,ad,sd,od,ld,cd,ud,dd,fd,ol,hd,bo,eu,Gc,Ph,Ih,Lh,kh,zv,pd,Vv,ur,wn,So,Mo,It,Hc,Gv,Hv,Wv,qv,dp,Xv,Yv,fp,hp,Zv,pp,$n,ts,gM,Lx,is,Kv,ui,hn,kx,xo,rs,md,xe,zn,V,rh,Dx,at,ah,Nx,Ux,vt,Oa,tu,DM,as,NM,oh,gn,Dt,nu,Vn,wo,iu,Ft,za,si,UM,BM,br,hc,Bn,Bx,Fx,ar,Ao,FM,Ox,Va,Qi,pc,uo,OM,zM,zx,Vx,Gx,Hx,VM,Ga,lh,ch,uh,Tn,ra,GM,ss,ty,oi,Qr,ut,pn,To,sa,li,er,fh,tr,Ha,Wa,Wx,hh,ph,mh,gh,xh,vh,Eo,Ar,nr,ci,mc,qa,Xa,Ya,Sr,Mr,ea,fo,gc,xc,ta,HM,Jt,vc,WM,Kn,os,ls,Et,qM,ho,_h,oa,XM,Jn,bh,Za,Fn,po,Ti,yc,_c,an,Sh,YM,ZM,On,jM,sr,ir,Mh,bc,Sc,la,or,qx,na,Mc,Xx,wc,Ac,Tc,Yx,Zx,jx,Ec,Cc,Rc,wh,Pc,Jx,Ic,xn,ru,ia,$M,kc,Tr,$x,au,Co,su,ou,Kx,mo,Dc,Ah,Qx,lu,ev,tv,cu,Ro,ca,lr,Po,Io,Ii,Lo,uu,Gn,cs,du,nv,iv,Th,Eh,Ch,fu,ko,hu,Do,pu,No,mu,Uo,Dh,gu,Bo,us,Bh,aa,Vo,Sw,Go,Er,Ho,Wo,sy,Aw,Tw,Qn,xu,Li,vu,yu,Cr,_u,bu,Su,Mu,Hn,Rr,wu,Au,Tu,qo,Pr,Eu,Wc,Cu,ly,fs,Ja,Ru,Xo,hs,Yo,Rh,fv,hv,Zo,Oc,zc,Ei,jo,wr,pv,mv,mn,Fh,Jo,da,Oh,$o,$a,Ka,ps,Pu,_p,Rw,bp,Pw,Iw,Lw,kw,Dw,Nw,Uw,Vc,zh,zt,CP,ms,Vh,Ko,Qo,Mp=fe(()=>{Ir={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gv=0,Gh=1,xv=2,fa=1,vv=2,gs=3,kr=0,En=1,ki=2,ha=0,xs=1,Hh=2,Wh=3,qh=4,yv=5,pa=100,_v=101,bv=102,Sv=103,Mv=104,wv=200,Av=201,Tv=202,Ev=203,Xh=204,Yh=205,Cv=206,Rv=207,Pv=208,Iv=209,Lv=210,kv=211,Dv=212,Nv=213,Uv=214,qc=0,Xc=1,Yc=2,es=3,Zc=4,jc=5,Jc=6,$c=7,Zh=0,Bv=1,Fv=2,Di=0,jh=1,Jh=2,$h=3,Kh=4,Qh=5,ep=6,tp=7,np=300,cr=301,Dr=302,el=303,tl=304,Kc=1e3,Ci=1001,Qc=1002,Wt=1003,Iu=1004,ip=1005,An=1006,Ov=1007,ma=1008,Ln=1009,rp=1010,ap=1011,vs=1012,Lu=1013,di=1014,kn=1015,fi=1016,ku=1017,Du=1018,ga=1020,sp=35902,op=35899,lp=1021,cp=1022,hi=1023,Pi=1026,Ni=1027,up=1028,Nu=1029,Nr=1030,Uu=1031,Bu=1033,nl=33776,il=33777,rl=33778,al=33779,Fu=35840,Ou=35841,zu=35842,Vu=35843,Gu=36196,Hu=37492,Wu=37496,qu=37488,Xu=37489,sl=37490,Yu=37491,Zu=37808,ju=37809,Ju=37810,$u=37811,Ku=37812,Qu=37813,ed=37814,td=37815,nd=37816,id=37817,rd=37818,ad=37819,sd=37820,od=37821,ld=36492,cd=36494,ud=36495,dd=36283,fd=36284,ol=36285,hd=36286,bo=2300,eu=2301,Gc=2302,Ph=2303,Ih=2400,Lh=2401,kh=2402,zv=3200,pd=0,Vv=1,ur="",wn="srgb",So="srgb-linear",Mo="linear",It="srgb",Hc=7680,Gv=519,Hv=512,Wv=513,qv=514,dp=515,Xv=516,Yv=517,fp=518,hp=519,Zv=35044,pp="300 es",$n=2e3,ts=2001;gM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gM.Float16Array=Float16Array);Lx={},is=null;Kv={[qc]:qc,[Yc]:Jc,[Zc]:Zc,[es]:jc,[Xc]:Xc,[Jc]:Yc,[$c]:$c,[jc]:es},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kx=1234567,xo=Math.PI/180,rs=180/Math.PI;md={DEG2RAD:xo,RAD2DEG:rs,generateUUID:xa,clamp:ct,euclideanModulo:gp,mapLinear:vM,inverseLerp:yM,lerp:vo,damp:_M,pingpong:bM,smoothstep:SM,smootherstep:MM,randInt:wM,randFloat:AM,randFloatSpread:TM,seededRandom:EM,degToRad:CM,radToDeg:RM,isPowerOfTwo:PM,ceilPowerOfTwo:IM,floorPowerOfTwo:ll,setQuaternionFromProperEuler:LM,normalize:ey,denormalize:Qv},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=a[s+0],p=a[s+1],h=a[s+2],_=a[s+3];if(f!==_||l!==d||c!==p||u!==h){let g=l*d+c*p+u*h+f*_;g<0&&(d=-d,p=-p,h=-h,_=-_,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,o=Math.sin(o*v)/y,l=l*m+d*o,c=c*m+p*o,u=u*m+h*o,f=f*m+_*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+h*o,f=f*m+_*o;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=a[s],d=a[s+1],p=a[s+2],h=a[s+3];return e[t]=o*h+u*f+l*p-c*d,e[t+1]=l*h+u*d+c*f-o*p,e[t+2]=c*h+u*p+o*d-l*f,e[t+3]=u*h-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),f=o(a/2),d=l(i/2),p=l(r/2),h=l(a/2);switch(s){case"XYZ":this._x=d*u*f+c*p*h,this._y=c*p*f-d*u*h,this._z=c*u*h+d*p*f,this._w=c*u*f-d*p*h;break;case"YXZ":this._x=d*u*f+c*p*h,this._y=c*p*f-d*u*h,this._z=c*u*h-d*p*f,this._w=c*u*f+d*p*h;break;case"ZXY":this._x=d*u*f-c*p*h,this._y=c*p*f+d*u*h,this._z=c*u*h+d*p*f,this._w=c*u*f-d*p*h;break;case"ZYX":this._x=d*u*f-c*p*h,this._y=c*p*f+d*u*h,this._z=c*u*h-d*p*f,this._w=c*u*f+d*p*h;break;case"YZX":this._x=d*u*f+c*p*h,this._y=c*p*f+d*u*h,this._z=c*u*h-d*p*f,this._w=c*u*f-d*p*h;break;case"XZY":this._x=d*u*f-c*p*h,this._y=c*p*f-d*u*h,this._z=c*u*h+d*p*f,this._w=c*u*f+d*p*h;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+l*c+s*f-o*u,this.y=i+l*u+o*c-a*f,this.z=r+l*f+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new V,Dx=new zn,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],h=i[8],_=r[0],g=r[3],m=r[6],v=r[1],y=r[4],b=r[7],T=r[2],M=r[5],x=r[8];return a[0]=s*_+o*v+l*T,a[3]=s*g+o*y+l*M,a[6]=s*m+o*b+l*x,a[1]=c*_+u*v+f*T,a[4]=c*g+u*y+f*M,a[7]=c*m+u*b+f*x,a[2]=d*_+p*v+h*T,a[5]=d*g+p*y+h*M,a[8]=d*m+p*b+h*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*s-o*c,d=o*l-u*a,p=c*a-s*l,h=t*f+i*d+r*p;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/h;return e[0]=f*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*s)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*a-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(s*t-i*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return Ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return Ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new at,Nx=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ux=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);vt=kM();tu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oa===void 0&&(Oa=ns("canvas")),Oa.width=e.width,Oa.height=e.height;let r=Oa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Oa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ns("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=rr(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(rr(t[i]/255)*255):t[i]=rr(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},DM=0,as=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(sh(r[s].image)):a.push(sh(r[s]))}else a=sh(r);i.url=a}return t||(e.images[this.uuid]=i),i}};NM=0,oh=new V,gn=class n extends ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,r=Ci,a=An,s=ma,o=hi,l=Ln,c=n.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=xa(),this.name="",this.source=new as(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oh).x}get height(){return this.source.getSize(oh).y}get depth(){return this.source.getSize(oh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kc:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case Qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kc:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case Qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=np;gn.DEFAULT_ANISOTROPY=1;Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],h=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(h+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(p+1)/2,T=(m+1)/2,M=(u+d)/4,x=(f+_)/4,S=(h+g)/4;return y>b&&y>T?y<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(y),r=M/i,a=x/i):b>T?b<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(b),i=M/r,a=S/r):T<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=x/a,r=S/a),this.set(i,r,a,t),this}let v=Math.sqrt((g-h)*(g-h)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-h)/v,this.y=(f-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nu=class extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new gn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new as(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends nu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},iu=class extends gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ft=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,l,c,u,f,d,p,h,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,f,d,p,h,_,g)}set(e,t,i,r,a,s,o,l,c,u,f,d,p,h,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=a,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=h,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/za.setFromMatrixColumn(e,0).length(),a=1/za.setFromMatrixColumn(e,1).length(),s=1/za.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let d=s*u,p=s*f,h=o*u,_=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+h*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=h+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,h=c*u,_=c*f;t[0]=d+_*o,t[4]=h*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*u,t[9]=-o,t[2]=p*o-h,t[6]=_+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,h=c*u,_=c*f;t[0]=d-_*o,t[4]=-s*f,t[8]=h+p*o,t[1]=p+h*o,t[5]=s*u,t[9]=_-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*u,p=s*f,h=o*u,_=o*f;t[0]=l*u,t[4]=h*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-h,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,h=o*l,_=o*c;t[0]=l*u,t[4]=_-d*f,t[8]=h*f+p,t[1]=f,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*f+h,t[10]=d-_*f}else if(e.order==="XZY"){let d=s*l,p=s*c,h=o*l,_=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=s*u,t[9]=p*f-h,t[2]=h*f-p,t[6]=o*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UM,e,BM)}lookAt(e,t,i){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),br.crossVectors(i,Bn),br.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),br.crossVectors(i,Bn)),br.normalize(),hc.crossVectors(Bn,br),r[0]=br.x,r[4]=hc.x,r[8]=Bn.x,r[1]=br.y,r[5]=hc.y,r[9]=Bn.y,r[2]=br.z,r[6]=hc.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],h=i[2],_=i[6],g=i[10],m=i[14],v=i[3],y=i[7],b=i[11],T=i[15],M=r[0],x=r[4],S=r[8],D=r[12],R=r[1],N=r[5],W=r[9],E=r[13],P=r[2],A=r[6],U=r[10],B=r[14],O=r[3],F=r[7],G=r[11],ne=r[15];return a[0]=s*M+o*R+l*P+c*O,a[4]=s*x+o*N+l*A+c*F,a[8]=s*S+o*W+l*U+c*G,a[12]=s*D+o*E+l*B+c*ne,a[1]=u*M+f*R+d*P+p*O,a[5]=u*x+f*N+d*A+p*F,a[9]=u*S+f*W+d*U+p*G,a[13]=u*D+f*E+d*B+p*ne,a[2]=h*M+_*R+g*P+m*O,a[6]=h*x+_*N+g*A+m*F,a[10]=h*S+_*W+g*U+m*G,a[14]=h*D+_*E+g*B+m*ne,a[3]=v*M+y*R+b*P+T*O,a[7]=v*x+y*N+b*A+T*F,a[11]=v*S+y*W+b*U+T*G,a[15]=v*D+y*E+b*B+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],h=e[3],_=e[7],g=e[11],m=e[15],v=l*p-c*d,y=o*p-c*f,b=o*d-l*f,T=s*p-c*u,M=s*d-l*u,x=s*f-o*u;return t*(_*v-g*y+m*b)-i*(h*v-g*T+m*M)+r*(h*y-_*T+m*x)-a*(h*b-_*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],h=e[12],_=e[13],g=e[14],m=e[15],v=t*o-i*s,y=t*l-r*s,b=t*c-a*s,T=i*l-r*o,M=i*c-a*o,x=r*c-a*l,S=u*_-f*h,D=u*g-d*h,R=u*m-p*h,N=f*g-d*_,W=f*m-p*_,E=d*m-p*g,P=v*E-y*W+b*N+T*R-M*D+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=(o*E-l*W+c*N)*A,e[1]=(r*W-i*E-a*N)*A,e[2]=(_*x-g*M+m*T)*A,e[3]=(d*M-f*x-p*T)*A,e[4]=(l*R-s*E-c*D)*A,e[5]=(t*E-r*R+a*D)*A,e[6]=(g*b-h*x-m*y)*A,e[7]=(u*x-d*b+p*y)*A,e[8]=(s*W-o*R+c*S)*A,e[9]=(i*R-t*W-a*S)*A,e[10]=(h*M-_*b+m*v)*A,e[11]=(f*b-u*M-p*v)*A,e[12]=(o*D-s*N-l*S)*A,e[13]=(t*N-i*D+r*S)*A,e[14]=(_*y-h*T-g*v)*A,e[15]=(u*T-f*y+d*v)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,f=o+o,d=a*c,p=a*u,h=a*f,_=s*u,g=s*f,m=o*f,v=l*c,y=l*u,b=l*f,T=i.x,M=i.y,x=i.z;return r[0]=(1-(_+m))*T,r[1]=(p+b)*T,r[2]=(h-y)*T,r[3]=0,r[4]=(p-b)*M,r[5]=(1-(d+m))*M,r[6]=(g+v)*M,r[7]=0,r[8]=(h+y)*x,r[9]=(g-v)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=za.set(r[0],r[1],r[2]).length(),o=za.set(r[4],r[5],r[6]).length(),l=za.set(r[8],r[9],r[10]).length();a<0&&(s=-s),si.copy(this);let c=1/s,u=1/o,f=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=$n,l=!1){let c=this.elements,u=2*a/(t-e),f=2*a/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),h,_;if(l)h=a/(s-a),_=s*a/(s-a);else if(o===$n)h=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===ts)h=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=$n,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),h,_;if(l)h=1/(s-a),_=s/(s-a);else if(o===$n)h=-2/(s-a),_=-(s+a)/(s-a);else if(o===ts)h=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=h,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},za=new V,si=new Ft,UM=new V(0,0,0),BM=new V(1,1,1),br=new V,hc=new V,Bn=new V,Bx=new Ft,Fx=new zn,ar=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fx.setFromEuler(this),this.setFromQuaternion(Fx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ar.DEFAULT_ORDER="XYZ";Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},FM=0,Ox=new V,Va=new zn,Qi=new Ft,pc=new V,uo=new V,OM=new V,zM=new zn,zx=new V(1,0,0),Vx=new V(0,1,0),Gx=new V(0,0,1),Hx={type:"added"},VM={type:"removed"},Ga={type:"childadded",child:null},lh={type:"childremoved",child:null},ch=!0,uh=!0,Tn=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:FM++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ar,i=new zn,r=new V(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ft},normalMatrix:{value:new at}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=ch,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.multiply(Va),this}rotateOnWorldAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.premultiply(Va),this}rotateX(e){return this.rotateOnAxis(zx,e)}rotateY(e){return this.rotateOnAxis(Vx,e)}rotateZ(e){return this.rotateOnAxis(Gx,e)}translateOnAxis(e,t){return Ox.copy(e).applyQuaternion(this.quaternion),this.position.add(Ox.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zx,e)}translateY(e){return this.translateOnAxis(Vx,e)}translateZ(e){return this.translateOnAxis(Gx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pc.copy(e):pc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(uo,pc,this.up):Qi.lookAt(pc,uo,this.up),this.quaternion.setFromRotationMatrix(Qi),r&&(Qi.extractRotation(r.matrixWorld),Va.setFromRotationMatrix(Qi),this.quaternion.premultiply(Va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hx),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(VM),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hx),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,OM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,zM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),h=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),h.length>0&&(i.nodes=h)}return i.object=r,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ch=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=e}};Tn.DEFAULT_UP=new V(0,1,0);ra=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},GM={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ra,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ra,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ra,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,h=.005;c.inputState.pinching&&d>p+h?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-h&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(GM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ra;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=gp(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=dh(s,a,e+1/3),this.g=dh(s,a,e),this.b=dh(s,a,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function i(a){a!==void 0&&parseFloat(a)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let i=ty[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return vt.workingToColorSpace(pn.copy(this),e),Math.round(ct(pn.r*255,0,255))*65536+Math.round(ct(pn.g*255,0,255))*256+Math.round(ct(pn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(pn.copy(this),t);let i=pn.r,r=pn.g,a=pn.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=u<=.5?f/(s+o):f/(2-s-o),s){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=wn){vt.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,r=pn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Qr),oi.s===0&&(oi.h=Qr.h),Qr.s===0&&(Qr.h=oi.h);let i=vo(oi.h,Qr.h,t),r=vo(oi.s,Qr.s,t),a=vo(oi.l,Qr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ut;ut.NAMES=ty;To=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},sa=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new V,er=new V,fh=new V,tr=new V,Ha=new V,Wa=new V,Wx=new V,hh=new V,ph=new V,mh=new V,gh=new Dt,xh=new Dt,vh=new Dt,Eo=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),li.subVectors(e,t),r.cross(li);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){li.subVectors(r,t),er.subVectors(i,t),fh.subVectors(e,t);let s=li.dot(li),o=li.dot(er),l=li.dot(fh),c=er.dot(er),u=er.dot(fh),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,p=(c*l-o*u)*d,h=(s*u-o*l)*d;return a.set(1-p-h,h,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,tr.x),l.addScaledVector(s,tr.y),l.addScaledVector(o,tr.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return gh.setScalar(0),xh.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),vh.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(gh,a.x),s.addScaledVector(xh,a.y),s.addScaledVector(vh,a.z),s}static isFrontFacing(e,t,i,r){return li.subVectors(i,t),er.subVectors(e,t),li.cross(er).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),er.subVectors(this.a,this.b),li.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Ha.subVectors(r,i),Wa.subVectors(a,i),hh.subVectors(e,i);let l=Ha.dot(hh),c=Wa.dot(hh);if(l<=0&&c<=0)return t.copy(i);ph.subVectors(e,r);let u=Ha.dot(ph),f=Wa.dot(ph);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),t.copy(i).addScaledVector(Ha,s);mh.subVectors(e,a);let p=Ha.dot(mh),h=Wa.dot(mh);if(h>=0&&p<=h)return t.copy(a);let _=p*c-l*h;if(_<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Wa,o);let g=u*h-p*f;if(g<=0&&f-u>=0&&p-h>=0)return Wx.subVectors(a,r),o=(f-u)/(f-u+(p-h)),t.copy(r).addScaledVector(Wx,o);let m=1/(g+_+d);return s=_*m,o=d*m,t.copy(i).addScaledVector(Ha,s).addScaledVector(Wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ar=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ci):ci.fromBufferAttribute(a,s),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fo),gc.subVectors(this.max,fo),qa.subVectors(e.a,fo),Xa.subVectors(e.b,fo),Ya.subVectors(e.c,fo),!yh(HM,qa,Xa,Ya,gc)))return!1;Sr.subVectors(Xa,qa),Mr.subVectors(Ya,Xa),ea.subVectors(qa,Ya);let t=[0,-Sr.z,Sr.y,0,-Mr.z,Mr.y,0,-ea.z,ea.y,Sr.z,0,-Sr.x,Mr.z,0,-Mr.x,ea.z,0,-ea.x,-Sr.y,Sr.x,0,-Mr.y,Mr.x,0,-ea.y,ea.x,0];return yh(t,qa,Xa,Ya,gc)?(xc.crossVectors(Sr,Mr),t=[xc.x,xc.y,xc.z],yh(t,qa,Xa,Ya,gc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,mc=new Ar,qa=new V,Xa=new V,Ya=new V,Sr=new V,Mr=new V,ea=new V,fo=new V,gc=new V,xc=new V,ta=new V,HM=[1,0,0,0,1,0,0,0,1];Jt=new V,vc=new xe,WM=0,Kn=class extends ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zv,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ey(e,this.array)}},os=class extends Kn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ls=class extends Kn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Et=class extends Kn{constructor(e,t,i){super(new Float32Array(e),t,i)}},qM=new Ar,ho=new V,_h=new V,oa=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qM.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(_h)),this.expandByPoint(ho.copy(e.center).sub(_h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},XM=0,Jn=new Ft,bh=new Tn,Za=new V,Fn=new Ar,po=new Ar,Ti=new V,yc=new V,_c=new V,an=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mM(e)?ls:os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new at().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Za).negate(),this.translate(Za.x,Za.y,Za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Fn.setFromBufferAttribute(a),this.morphTargetsRelative?(yc.addVectors(this.boundingBox.min,Fn.min),_c.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(yc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];po.setFromBufferAttribute(o),this.morphTargetsRelative?(yc.addVectors(Fn.min,po.min),_c.addVectors(Fn.max,po.max),Fn.expandByPoint(yc),Fn.expandByPoint(_c)):(Fn.expandByPoint(po.min),Fn.expandByPoint(po.max))}Fn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Ti.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Ti));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ti.fromBufferAttribute(o,c),l&&(Za.fromBufferAttribute(e,c),Ti.add(Za)),r=Math.max(r,i.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new V,l[D]=new V;let u=new V,f=new V,d=new V,p=new xe,h=new xe,_=new xe,g=new V,m=new V;function v(D,R,N){c[D]=c[R]=c[N]=1,u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),p.fromBufferAttribute(a,D),h.fromBufferAttribute(a,R),_.fromBufferAttribute(a,N),f.sub(u),d.sub(u),h.sub(p),_.sub(p);let W=1/(h.x*_.y-_.x*h.y);isFinite(W)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-h.y).multiplyScalar(W),m.copy(d).multiplyScalar(h.x).addScaledVector(f,-_.x).multiplyScalar(W),o[D].add(g),o[R].add(g),o[N].add(g),l[D].add(m),l[R].add(m),l[N].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,R=y.length;D<R;++D){let N=y[D],W=N.start,E=N.count;for(let P=W,A=Math.min(e.count,W+E);P<A;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let b=new V,T=new V,M=new V,x=new V;function S(D){M.fromBufferAttribute(r,D),x.copy(M);let R=o[D];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),T.crossVectors(x,R);let W=T.dot(l[D])<0?-1:1;s.setXYZW(D,b.x,b.y,b.z,W)}for(let D=0,R=i.count;D<R;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new V,a=new V,s=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let h=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,h),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),o.fromBufferAttribute(i,h),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(h,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,a),f.subVectors(r,a),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ti.fromBufferAttribute(e,t),Ti.normalize(),e.setXYZ(t,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u),p=0,h=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)d[h++]=c[p++]}return new Kn(d,u,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],f=a[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new V,YM=new V,ZM=new at,On=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Sh.subVectors(i,t).cross(YM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Sh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ZM.getNormalMatrix(e),r=this.coplanarPoint(Sh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jM=0,sr=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=xa(),this.name="",this.type="Material",this.blending=xs,this.side=kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=Yh,this.blendEquation=pa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new On().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ir=new V,Mh=new V,bc=new V,Sc=new V,la=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Mh.copy(e).add(t).multiplyScalar(.5),bc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(Mh);let a=e.distanceTo(t)*.5,s=-this.direction.dot(bc),o=Sc.dot(this.direction),l=-Sc.dot(bc),c=Sc.lengthSq(),u=Math.abs(1-s*s),f,d,p,h;if(u>0)if(f=s*l-o,d=s*o-l,h=a*u,f>=0)if(d>=-h)if(d<=h){let _=1/u;f*=_,d*=_,p=f*(f+s*d+2*o)+d*(s*f+d+2*l)+c}else d=a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-h?(f=Math.max(0,-(-s*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c):d<=h?(f=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(f=Math.max(0,-(s*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+d*(d+2*l)+c);else d=s>0?-a:a,f=Math.max(0,-(s*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mh).addScaledVector(bc,d),p}intersectSphere(e,t){if(e.radius<0)return null;ir.subVectors(e.center,this.origin);let i=ir.dot(this.direction),r=ir.dot(ir)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(a=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-s.x,d=e.y-s.y,p=e.z-s.z,h=t.x-s.x,_=t.y-s.y,g=t.z-s.z,m=i.x-s.x,v=i.y-s.y,y=i.z-s.z,b=Math.abs(l),T=Math.abs(c),M=Math.abs(u),x,S,D,R,N,W,E,P,A,U,B,O;if(b>=T&&b>=M?(D=l,W=f,A=h,O=m,l>=0?(x=c,S=u,R=d,N=p,E=_,P=g,U=v,B=y):(x=u,S=c,R=p,N=d,E=g,P=_,U=y,B=v)):T>=M?(D=c,W=d,A=_,O=v,c>=0?(x=u,S=l,R=p,N=f,E=g,P=h,U=y,B=m):(x=l,S=u,R=f,N=p,E=h,P=g,U=m,B=y)):(D=u,W=p,A=g,O=y,u>=0?(x=l,S=c,R=f,N=d,E=h,P=_,U=m,B=v):(x=c,S=l,R=d,N=f,E=_,P=h,U=v,B=m)),D===0)return null;let F=x/D,G=S/D,ne=1/D,_e=R-F*W,pe=N-G*W,q=E-F*A,oe=P-G*A,Se=U-F*O,Fe=B-G*O,Ae=Se*oe-Fe*q,Ge=_e*Fe-pe*Se,st=q*pe-oe*_e;if(r){if(Ae<0||Ge<0||st<0)return null}else if((Ae<0||Ge<0||st<0)&&(Ae>0||Ge>0||st>0))return null;let Xe=Ae+Ge+st;if(Xe===0)return null;let $e=ne*(Ae*W+Ge*A+st*O);return(Xe>0?$e<0:$e>0)?null:this.at($e/Xe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},or=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qx=new Ft,na=new la,Mc=new oa,Xx=new V,wc=new V,Ac=new V,Tc=new V,Yx=new V,Zx=new V,jx=new V,Ec=new xe,Cc=new xe,Rc=new xe,wh=new Dt,Pc=new Dt,Jx=new V,Ic=new V,xn=class extends Tn{constructor(e=new an,t=new or){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(s&&l){Pc.setScalar(0);for(let c=0,u=s.length;c<u;c++){let f=l[c];f!==0&&(wh.fromBufferAttribute(s[c],t),o?Pc.addScaledVector(wh,f):Pc.addScaledVector(wh.sub(i),f))}i.add(Pc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(a),na.copy(e.ray).recast(e.near),!(Mc.containsPoint(na.origin)===!1&&(na.intersectSphere(Mc,Xx)===null||na.origin.distanceToSquared(Xx)>(e.far-e.near)**2))&&(qx.copy(a).invert(),na.copy(e.ray).applyMatrix4(qx),!(i.boundingBox!==null&&na.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,na)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,f=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let h=0,_=d.length;h<_;h++){let g=d[h],m=s[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=y;b<T;b+=3){let M=o.getX(b),x=o.getX(b+1),S=o.getX(b+2);r=Lc(this,m,e,i,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let h=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=h,m=_;g<m;g+=3){let v=o.getX(g),y=o.getX(g+1),b=o.getX(g+2);r=Lc(this,s,e,i,c,u,f,v,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let h=0,_=d.length;h<_;h++){let g=d[h],m=s[g.materialIndex],v=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=y;b<T;b+=3){let M=b,x=b+1,S=b+2;r=Lc(this,m,e,i,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let h=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=h,m=_;g<m;g+=3){let v=g,y=g+1,b=g+2;r=Lc(this,s,e,i,c,u,f,v,y,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};ru=class extends gn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=Wt,u=Wt,f,d){super(null,s,o,l,c,u,r,a,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ia=new oa,$M=new xe(.5,.5),kc=new V,Tr=class{constructor(e=new On,t=new On,i=new On,r=new On,a=new On,s=new On){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],f=a[5],d=a[6],p=a[7],h=a[8],_=a[9],g=a[10],m=a[11],v=a[12],y=a[13],b=a[14],T=a[15];if(r[0].setComponents(c-s,p-u,m-h,T-v).normalize(),r[1].setComponents(c+s,p+u,m+h,T+v).normalize(),r[2].setComponents(c+o,p+f,m+_,T+y).normalize(),r[3].setComponents(c-o,p-f,m-_,T-y).normalize(),i)r[4].setComponents(l,d,g,b).normalize(),r[5].setComponents(c-l,p-d,m-g,T-b).normalize();else if(r[4].setComponents(c-l,p-d,m-g,T-b).normalize(),t===$n)r[5].setComponents(c+l,p+d,m+g,T+b).normalize();else if(t===ts)r[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ia.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ia.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ia)}intersectsSprite(e){ia.center.set(0,0,0);let t=$M.distanceTo(e.center);return ia.radius=.7071067811865476+t,ia.applyMatrix4(e.matrixWorld),this.intersectsSphere(ia)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(kc.x=r.normal.x>0?e.max.x:e.min.x,kc.y=r.normal.y>0?e.max.y:e.min.y,kc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$x=new Ft,au=class n{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];$x.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new Tr),i[r].setFromProjectionMatrix($x,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},Co=class extends sr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},su=new V,ou=new V,Kx=new Ft,mo=new la,Dc=new oa,Ah=new V,Qx=new V,lu=class extends Tn{constructor(e=new an,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)su.fromBufferAttribute(t,r-1),ou.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=su.distanceTo(ou);e.setAttribute("lineDistance",new Et(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(r),Dc.radius+=a,e.ray.intersectsSphere(Dc)===!1)return;Kx.copy(r).invert(),mo.copy(e.ray).applyMatrix4(Kx);let o=a/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let _=p,g=h-1;_<g;_+=c){let m=u.getX(_),v=u.getX(_+1),y=Nc(this,e,mo,l,m,v,_);y&&t.push(y)}if(this.isLineLoop){let _=u.getX(h-1),g=u.getX(p),m=Nc(this,e,mo,l,_,g,h-1);m&&t.push(m)}}else{let p=Math.max(0,s.start),h=Math.min(d.count,s.start+s.count);for(let _=p,g=h-1;_<g;_+=c){let m=Nc(this,e,mo,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Nc(this,e,mo,l,h-1,p,h-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};ev=new V,tv=new V,cu=class extends lu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)ev.fromBufferAttribute(t,r),tv.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ev.distanceTo(tv);e.setAttribute("lineDistance",new Et(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends gn{constructor(e=[],t=cr,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends gn{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends gn{constructor(e,t,i=di,r,a,s,o=Wt,l=Wt,c,u=Pi,f=1){if(u!==Pi&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new as(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends lr{constructor(e,t=di,i=cr,r,a,s=Wt,o=Wt,l,c=Pi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class n extends an{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=0,p=0;h("z","y","x",-1,-1,i,t,e,s,a,0),h("z","y","x",1,-1,i,t,-e,s,a,1),h("x","z","y",1,1,e,i,t,r,s,2),h("x","z","y",1,-1,e,i,-t,r,s,3),h("x","y","z",1,-1,e,t,i,r,a,4),h("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2));function h(_,g,m,v,y,b,T,M,x,S,D){let R=b/x,N=T/S,W=b/2,E=T/2,P=M/2,A=x+1,U=S+1,B=0,O=0,F=new V;for(let G=0;G<U;G++){let ne=G*N-E;for(let _e=0;_e<A;_e++){let pe=_e*R-W;F[_]=pe*v,F[g]=ne*y,F[m]=P,c.push(F.x,F.y,F.z),F[_]=0,F[g]=0,F[m]=M>0?1:-1,u.push(F.x,F.y,F.z),f.push(_e/x),f.push(1-G/S),B+=1}}for(let G=0;G<S;G++)for(let ne=0;ne<x;ne++){let _e=d+ne+A*G,pe=d+ne+A*(G+1),q=d+(ne+1)+A*(G+1),oe=d+(ne+1)+A*G;l.push(_e,pe,oe),l.push(pe,q,oe),O+=6}o.addGroup(p,O,D),p+=O,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lo=class n extends an{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let u=[],f=[],d=[],p=[],h=0,_=[],g=i/2,m=0;v(),s===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Et(f,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(p,2));function v(){let b=new V,T=new V,M=0,x=(t-e)/i;for(let S=0;S<=a;S++){let D=[],R=S/a,N=R*(t-e)+e;for(let W=0;W<=r;W++){let E=W/r,P=E*l+o,A=Math.sin(P),U=Math.cos(P);T.x=N*A,T.y=-R*i+g,T.z=N*U,f.push(T.x,T.y,T.z),b.set(A,x,U).normalize(),d.push(b.x,b.y,b.z),p.push(E,1-R),D.push(h++)}_.push(D)}for(let S=0;S<r;S++)for(let D=0;D<a;D++){let R=_[D][S],N=_[D+1][S],W=_[D+1][S+1],E=_[D][S+1];(e>0||D!==0)&&(u.push(R,N,E),M+=3),(t>0||D!==a-1)&&(u.push(N,W,E),M+=3)}c.addGroup(m,M,0),m+=M}function y(b){let T=h,M=new xe,x=new V,S=0,D=b===!0?e:t,R=b===!0?1:-1;for(let W=1;W<=r;W++)f.push(0,g*R,0),d.push(0,R,0),p.push(.5,.5),h++;let N=h;for(let W=0;W<=r;W++){let P=W/r*l+o,A=Math.cos(P),U=Math.sin(P);x.x=D*U,x.y=g*R,x.z=D*A,f.push(x.x,x.y,x.z),d.push(0,R,0),M.x=A*.5+.5,M.y=U*.5*R+.5,p.push(M.x,M.y),h++}for(let W=0;W<r;W++){let E=T+W,P=N+W;b===!0?u.push(P,P+1,E):u.push(P+1,P,E),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uu=class n extends an{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];o(r),c(i),u(),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(a.slice(),3)),this.setAttribute("uv",new Et(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new V,b=new V,T=new V;for(let M=0;M<t.length;M+=3)p(t[M+0],y),p(t[M+1],b),p(t[M+2],T),l(y,b,T,v)}function l(v,y,b,T){let M=T+1,x=[];for(let S=0;S<=M;S++){x[S]=[];let D=v.clone().lerp(b,S/M),R=y.clone().lerp(b,S/M),N=M-S;for(let W=0;W<=N;W++)W===0&&S===M?x[S][W]=D:x[S][W]=D.clone().lerp(R,W/N)}for(let S=0;S<M;S++)for(let D=0;D<2*(M-S)-1;D++){let R=Math.floor(D/2);D%2===0?(d(x[S][R+1]),d(x[S+1][R]),d(x[S][R])):(d(x[S][R+1]),d(x[S+1][R+1]),d(x[S+1][R]))}}function c(v){let y=new V;for(let b=0;b<a.length;b+=3)y.x=a[b+0],y.y=a[b+1],y.z=a[b+2],y.normalize().multiplyScalar(v),a[b+0]=y.x,a[b+1]=y.y,a[b+2]=y.z}function u(){let v=new V;for(let y=0;y<a.length;y+=3){v.x=a[y+0],v.y=a[y+1],v.z=a[y+2];let b=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;s.push(b,1-T)}h(),f()}function f(){for(let v=0;v<s.length;v+=6){let y=s[v+0],b=s[v+2],T=s[v+4],M=Math.max(y,b,T),x=Math.min(y,b,T);M>.9&&x<.1&&(y<.2&&(s[v+0]+=1),b<.2&&(s[v+2]+=1),T<.2&&(s[v+4]+=1))}}function d(v){a.push(v.x,v.y,v.z)}function p(v,y){let b=v*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function h(){let v=new V,y=new V,b=new V,T=new V,M=new xe,x=new xe,S=new xe;for(let D=0,R=0;D<a.length;D+=9,R+=6){v.set(a[D+0],a[D+1],a[D+2]),y.set(a[D+3],a[D+4],a[D+5]),b.set(a[D+6],a[D+7],a[D+8]),M.set(s[R+0],s[R+1]),x.set(s[R+2],s[R+3]),S.set(s[R+4],s[R+5]),T.copy(v).add(y).add(b).divideScalar(3);let N=g(T);_(M,R+0,v,N),_(x,R+2,y,N),_(S,R+4,b,N)}}function _(v,y,b,T){T<0&&v.x===1&&(s[y]=v.x-1),b.x===0&&b.z===0&&(s[y]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;t?s=t:s=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(a-1);let u=i[r],d=i[r+1]-u,p=(s-u)/d;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new xe:new V);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],a=[],s=[],o=new V,l=new Ft;for(let p=0;p<=e;p++){let h=p/e;r[p]=this.getTangentAt(h,new V)}a[0]=new V,s[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(ct(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,h))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(ct(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let h=1;h<=e;h++)a[h].applyMatrix4(l.makeRotationAxis(r[h],p*h)),s[h].crossVectors(r[h],a[h])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cs=class extends Gn{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},du=class extends cs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};nv=new V,iv=new V,Th=new vp,Eh=new vp,Ch=new vp,fu=class extends Gn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%a]:(iv.subVectors(r[0],r[1]).add(r[0]),c=iv);let f=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(nv.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=nv),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),h<1e-4&&(h=_),g<1e-4&&(g=_),Th.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,h,_,g),Eh.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,h,_,g),Ch.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,h,_,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Eh.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Ch.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Th.calc(l),Eh.calc(l),Ch.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ko=class extends Gn{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(_o(e,r.x,a.x,s.x,o.x),_o(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends Gn{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(_o(e,r.x,a.x,s.x,o.x),_o(e,r.y,a.y,s.y,o.y),_o(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Do=class extends Gn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends Gn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Gn{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(yo(e,r.x,a.x,s.x),yo(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends Gn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(yo(e,r.x,a.x,s.x),yo(e,r.y,a.y,s.y),yo(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return i.set(rv(o,l.x,c.x,u.x,f.x),rv(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:du,CatmullRomCurve3:fu,CubicBezierCurve:ko,CubicBezierCurve3:hu,EllipseCurve:cs,LineCurve:Do,LineCurve3:pu,QuadraticBezierCurve:No,QuadraticBezierCurve3:mu,SplineCurve:Uo}),gu=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Dh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Bo=class extends gu{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Do(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new No(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new ko(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new cs(e,t,i,r,a,s,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},us=class extends Bo{constructor(e){super(e),this.uuid=xa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Bo().fromJSON(r))}return this}};Bh=class{static triangulate(e,t,i=2){return aw(e,t,i)}},aa=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];sv(e),ov(i,e);let s=e.length;t.forEach(sv);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,ov(i,t[l]);let o=Bh.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};Vo=class n extends an{constructor(e=new us([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new Et(r,3)),this.setAttribute("uv",new Et(a,2)),this.computeVertexNormals();function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,h=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sw,y,b=!1,T,M,x,S;if(m){y=m.getSpacedPoints(u),b=!0,d=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ee),M=new V,x=new V,S=new V}d||(g=0,p=0,h=0,_=0);let D=o.extractPoints(c),R=D.shape,N=D.holes;!aa.isClockWise(R)&&(R=R.reverse());for(let ee=0,Me=N.length;ee<Me;ee++){let he=N[ee];aa.isClockWise(he)&&(N[ee]=he.reverse())}function E(ee){let he=10000000000000001e-36,ke=ee[0];for(let Ce=1;Ce<=ee.length;Ce++){let Ze=Ce%ee.length,ze=ee[Ze],et=ze.x-ke.x,dt=ze.y-ke.y,X=et*et+dt*dt,L=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(ke.x),Math.abs(ke.y)),se=he*L*L;if(X<=se){ee.splice(Ze,1),Ce--;continue}ke=ze}}E(R),N.forEach(E);let P=N.length,A=R;for(let ee=0;ee<P;ee++){let Me=N[ee];R=R.concat(Me)}function U(ee,Me,he){return Me||tt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Me,he)}let B=R.length;function O(ee,Me,he){let ke,Ce,Ze,ze=ee.x-Me.x,et=ee.y-Me.y,dt=he.x-ee.x,X=he.y-ee.y,L=ze*ze+et*et,se=ze*X-et*dt;if(Math.abs(se)>Number.EPSILON){let ie=Math.sqrt(L),Ie=Math.sqrt(dt*dt+X*X),re=Me.x-et/ie,Re=Me.y+ze/ie,Te=he.x-X/Ie,ve=he.y+dt/Ie,I=((Te-re)*X-(ve-Re)*dt)/(ze*X-et*dt);ke=re+ze*I-ee.x,Ce=Re+et*I-ee.y;let w=ke*ke+Ce*Ce;if(w<=2)return new xe(ke,Ce);Ze=Math.sqrt(w/2)}else{let ie=!1;ze>Number.EPSILON?dt>Number.EPSILON&&(ie=!0):ze<-Number.EPSILON?dt<-Number.EPSILON&&(ie=!0):Math.sign(et)===Math.sign(X)&&(ie=!0),ie?(ke=-et,Ce=ze,Ze=Math.sqrt(L)):(ke=ze,Ce=et,Ze=Math.sqrt(L/2))}return new xe(ke/Ze,Ce/Ze)}let F=[];for(let ee=0,Me=A.length,he=Me-1,ke=ee+1;ee<Me;ee++,he++,ke++)he===Me&&(he=0),ke===Me&&(ke=0),F[ee]=O(A[ee],A[he],A[ke]);let G=[],ne,_e=F.concat();for(let ee=0,Me=P;ee<Me;ee++){let he=N[ee];ne=[];for(let ke=0,Ce=he.length,Ze=Ce-1,ze=ke+1;ke<Ce;ke++,Ze++,ze++)Ze===Ce&&(Ze=0),ze===Ce&&(ze=0),ne[ke]=O(he[ke],he[Ze],he[ze]);G.push(ne),_e=_e.concat(ne)}let pe;if(g===0)pe=aa.triangulateShape(A,N);else{let ee=[],Me=[];for(let he=0;he<g;he++){let ke=he/g,Ce=p*Math.cos(ke*Math.PI/2),Ze=h*Math.sin(ke*Math.PI/2)+_;for(let ze=0,et=A.length;ze<et;ze++){let dt=U(A[ze],F[ze],Ze);Ge(dt.x,dt.y,-Ce),ke===0&&ee.push(dt)}for(let ze=0,et=P;ze<et;ze++){let dt=N[ze];ne=G[ze];let X=[];for(let L=0,se=dt.length;L<se;L++){let ie=U(dt[L],ne[L],Ze);Ge(ie.x,ie.y,-Ce),ke===0&&X.push(ie)}ke===0&&Me.push(X)}}pe=aa.triangulateShape(ee,Me)}let q=pe.length,oe=h+_;for(let ee=0;ee<B;ee++){let Me=d?U(R[ee],_e[ee],oe):R[ee];b?(x.copy(T.normals[0]).multiplyScalar(Me.x),M.copy(T.binormals[0]).multiplyScalar(Me.y),S.copy(y[0]).add(x).add(M),Ge(S.x,S.y,S.z)):Ge(Me.x,Me.y,0)}for(let ee=1;ee<=u;ee++)for(let Me=0;Me<B;Me++){let he=d?U(R[Me],_e[Me],oe):R[Me];b?(x.copy(T.normals[ee]).multiplyScalar(he.x),M.copy(T.binormals[ee]).multiplyScalar(he.y),S.copy(y[ee]).add(x).add(M),Ge(S.x,S.y,S.z)):Ge(he.x,he.y,f/u*ee)}for(let ee=g-1;ee>=0;ee--){let Me=ee/g,he=p*Math.cos(Me*Math.PI/2),ke=h*Math.sin(Me*Math.PI/2)+_;for(let Ce=0,Ze=A.length;Ce<Ze;Ce++){let ze=U(A[Ce],F[Ce],ke);Ge(ze.x,ze.y,f+he)}for(let Ce=0,Ze=N.length;Ce<Ze;Ce++){let ze=N[Ce];ne=G[Ce];for(let et=0,dt=ze.length;et<dt;et++){let X=U(ze[et],ne[et],ke);b?Ge(X.x,X.y+y[u-1].y,y[u-1].x+he):Ge(X.x,X.y,f+he)}}}Se(),Fe();function Se(){let ee=r.length/3;if(d){let Me=0,he=B*Me;for(let ke=0;ke<q;ke++){let Ce=pe[ke];st(Ce[2]+he,Ce[1]+he,Ce[0]+he)}Me=u+g*2,he=B*Me;for(let ke=0;ke<q;ke++){let Ce=pe[ke];st(Ce[0]+he,Ce[1]+he,Ce[2]+he)}}else{for(let Me=0;Me<q;Me++){let he=pe[Me];st(he[2],he[1],he[0])}for(let Me=0;Me<q;Me++){let he=pe[Me];st(he[0]+B*u,he[1]+B*u,he[2]+B*u)}}i.addGroup(ee,r.length/3-ee,0)}function Fe(){let ee=r.length/3,Me=0;Ae(A,Me),Me+=A.length;for(let he=0,ke=N.length;he<ke;he++){let Ce=N[he];Ae(Ce,Me),Me+=Ce.length}i.addGroup(ee,r.length/3-ee,1)}function Ae(ee,Me){let he=ee.length;for(;--he>=0;){let ke=he,Ce=he-1;Ce<0&&(Ce=ee.length-1);for(let Ze=0,ze=u+g*2;Ze<ze;Ze++){let et=B*Ze,dt=B*(Ze+1),X=Me+ke+et,L=Me+Ce+et,se=Me+Ce+dt,ie=Me+ke+dt;Xe(X,L,se,ie)}}}function Ge(ee,Me,he){l.push(ee),l.push(Me),l.push(he)}function st(ee,Me,he){$e(ee),$e(Me),$e(he);let ke=r.length/3,Ce=v.generateTopUV(i,r,ke-3,ke-2,ke-1);lt(Ce[0]),lt(Ce[1]),lt(Ce[2])}function Xe(ee,Me,he,ke){$e(ee),$e(Me),$e(ke),$e(Me),$e(he),$e(ke);let Ce=r.length/3,Ze=v.generateSideWallUV(i,r,Ce-6,Ce-3,Ce-2,Ce-1);lt(Ze[0]),lt(Ze[1]),lt(Ze[3]),lt(Ze[1]),lt(Ze[2]),lt(Ze[3])}function $e(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function lt(ee){a.push(ee.x),a.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Mw(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Dh[r.type]().fromJSON(r)),new n(i,e.options)}},Sw={generateTopUV:function(n,e,t,i,r){let a=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new xe(a,s),new xe(o,l),new xe(c,u)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],h=e[r*3+2],_=e[a*3],g=e[a*3+1],m=e[a*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new xe(s,1-l),new xe(c,1-f),new xe(d,1-h),new xe(_,1-m)]:[new xe(o,1-l),new xe(u,1-f),new xe(p,1-h),new xe(g,1-m)]}};Go=class n extends uu{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Er=class n extends an{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=t/l,p=[],h=[],_=[],g=[];for(let m=0;m<u;m++){let v=m*d-s;for(let y=0;y<c;y++){let b=y*f-a;h.push(b,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let y=v+c*m,b=v+c*(m+1),T=v+1+c*(m+1),M=v+1+c*m;p.push(y,b,M),p.push(b,T,M)}this.setIndex(p),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ho=class n extends an{constructor(e=1,t=32,i=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],f=new V,d=new V,p=[],h=[],_=[],g=[];for(let m=0;m<=i;m++){let v=[],y=m/i,b=s+y*o,T=e*Math.cos(b),M=Math.sqrt(e*e-T*T),x=0;m===0&&s===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let D=S/t,R=r+D*a;f.x=-M*Math.cos(R),f.y=T,f.z=M*Math.sin(R),h.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(D+x,1-y),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let y=u[m][v+1],b=u[m][v],T=u[m+1][v],M=u[m+1][v+1];(m!==0||s>0)&&p.push(y,b,M),(m!==i-1||l<Math.PI)&&p.push(b,T,M)}this.setIndex(p),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wo=class n extends an{constructor(e=1,t=.4,i=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=new V,p=new V,h=new V;for(let _=0;_<=i;_++){let g=s+_/i*o;for(let m=0;m<=r;m++){let v=m/r*a;p.x=(e+t*Math.cos(g))*Math.cos(v),p.y=(e+t*Math.cos(g))*Math.sin(v),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),h.subVectors(p,d).normalize(),u.push(h.x,h.y,h.z),f.push(m/r),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,v=(r+1)*(_-1)+g-1,y=(r+1)*(_-1)+g,b=(r+1)*_+g;l.push(m,v,b),l.push(v,y,b)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};sy={clone:va,merge:vn},Aw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Aw,this.fragmentShader=Tw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=ww(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(r.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Li=class extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vu=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yu=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Cr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_u=class extends Cr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case Lh:a=e,o=2*t-i;break;case kh:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lh:s=e,l=2*i-t;break;case kh:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=s*u}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,h=(i-t)/(r-t),_=h*h,g=_*h,m=-d*g+2*d*_-d*h,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*h+1,y=(-1-p)*g+(1.5+p)*_+.5*h,b=p*g-p*_;for(let T=0;T!==o;++T)a[T]=m*s[u+T]+v*s[c+T]+y*s[l+T]+b*s[f+T];return a}},bu=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)a[d]=s[c+d]*f+s[l+d]*u;return a}},Su=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mu=class extends Cr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let h=(i-t)/(r-t),_=1-h;for(let g=0;g!==o;++g)a[g]=s[c+g]*_+s[l+g]*h;return a}let d=o*2,p=e-1;for(let h=0;h!==o;++h){let _=s[c+h],g=s[l+h],m=p*d+h*2,v=f[m],y=f[m+1],b=e*d+h*2,T=u[b],M=u[b+1],x=Cw(i,t,v,T,r);a[h]=oy(x,_,y,M,g)}return a}};Hn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Fc(e.settings)&&(i.settings={inTangents:ja(e.settings.inTangents,Array),outTangents:ja(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case eu:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case Ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return eu;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Fc(this.settings)&&(cv(this.settings.inTangents,e),cv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Fc(this.settings)&&(uv(this.settings.inTangents,e),uv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){tt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&xM(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let h=0;h!==i;++h){let _=t[f+h];if(_!==t[d+h]||_!==t[p+h]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,d=s*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=eu;Rr=class extends Hn{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=bo;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;wu=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};wu.prototype.ValueTypeName="color";Au=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};Au.prototype.ValueTypeName="number";Tu=class extends Cr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)zn.slerpFlat(a,0,s,c-o,s,c,l);return a}},qo=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Tu(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;Pr=class extends Hn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=bo;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;Eu=class extends Hn{constructor(e,t,i,r){super(e,t,i,r)}};Eu.prototype.ValueTypeName="vector";Wc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(dv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!dv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Cu=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&r.onStart!==void 0&&r.onStart(u,s,o),a=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],h=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ly=new Cu,fs=class{constructor(e){this.manager=e!==void 0?e:ly,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fs.DEFAULT_MATERIAL_NAME="__DEFAULT";Ja=new WeakMap,Ru=class extends fs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Wc.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let f=Ja.get(s);f===void 0&&(f=[],Ja.set(s,f)),f.push({onLoad:t,onError:r})}return s}let o=ns("img");function l(){u(),t&&t(this);let f=Ja.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Ja.delete(this),a.manager.itemEnd(e)}function c(f){u(),r&&r(f),Wc.remove(`image:${e}`);let d=Ja.get(this)||[];for(let p=0;p<d.length;p++){let h=d[p];h.onError&&h.onError(f)}Ja.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wc.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Xo=class extends fs{constructor(e){super(e)}load(e,t,i,r){let a=new gn,s=new Ru(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},hs=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends hs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rh=new Ft,fv=new V,hv=new V,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fv.setFromMatrixPosition(e.matrixWorld),t.position.copy(fv),hv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Rh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===ts||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oc=new V,zc=new zn,Ei=new V,jo=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,zc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Oc,zc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,zc,Ei.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wr=new V,pv=new xe,mv=new xe,mn=class extends jo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,pv,mv),t.subVectors(mv,pv)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fh=class extends Zo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Jo=class extends hs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},da=class extends jo{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oh=class extends Zo{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$a=-90,Ka=1,ps=class extends Tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn($a,Ka,e,t);r.layers=this.layers,this.add(r);let a=new mn($a,Ka,e,t);a.layers=this.layers,this.add(a);let s=new mn($a,Ka,e,t);s.layers=this.layers,this.add(s);let o=new mn($a,Ka,e,t);o.layers=this.layers,this.add(o);let l=new mn($a,Ka,e,t);l.layers=this.layers,this.add(l);let c=new mn($a,Ka,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ts)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),h=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=h,i.texture.needsPMREMUpdate=!0}},Pu=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_p="\\[\\]\\.:\\/",Rw=new RegExp("["+_p+"]","g"),bp="[^"+_p+"]",Pw="[^"+_p.replace("\\.","")+"]",Iw=/((?:WC+[\/:])*)/.source.replace("WC",bp),Lw=/(WCOD+)?/.source.replace("WCOD",Pw),kw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bp),Dw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bp),Nw=new RegExp("^"+Iw+Lw+kw+Dw+"$"),Uw=["material","materials","bones","map"],Vc=["__proto__","constructor","prototype"],zh=class{constructor(e,t,i){let r=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rw,"")}static parseTrackName(e){let t=Nw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Uw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vc.includes(i)||Vc.includes(t.objectIndex)||Vc.includes(r)||Vc.includes(a)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=zh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];CP=new Float32Array(1),ms=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Vh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},Ko=class extends cu{constructor(e=10,t=10,i=4473924,r=8947848){i=new ut(i),r=new ut(r);let a=t/2,s=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,h=-o;d<=t;d++,h+=s){l.push(-o,0,h,o,0,h),l.push(h,0,-o,h,0,o);let _=d===a?i:r;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}let u=new an;u.setAttribute("position",new Et(l,3)),u.setAttribute("color",new Et(c,3));let f=new Co({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Qo=class extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Py(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function qw(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,f),l.onUploadCallback();let h;if(u instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=n.HALF_FLOAT;else if(u instanceof Uint16Array)h=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=n.SHORT;else if(u instanceof Uint32Array)h=n.UNSIGNED_INT;else if(u instanceof Int32Array)h=n.INT;else if(u instanceof Int8Array)h=n.BYTE;else if(u instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,f);else{d.sort(r);let p=0;for(let h=1;h<d.length;h++){let _=d[p],g=d[h];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,d[p]=g)}d.length=p+1;for(let h=0,_=d.length;h<_;h++){let g=d[h];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:a,remove:s,update:o}}function yd(n,e,t){return new dl(n,{minFilter:ma,generateMipmaps:e,type:fi,colorSpace:So,depthBuffer:t})}function bs(n,e,t){return new Qn({name:n,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:En,blending:ha,depthTest:!1,depthWrite:!1})}function cy(n){return bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uy(n){return bs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function E2(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function R2(n,e,t,i,r,a){let s=new ut(0),o=r===!0?0:1,l,c,u=null,f=0,d=null,p=new WeakMap,h=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===cr||x===Dr||x===el||x===tl)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=e.get(M)}return M}function g(T){let M=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;h===null&&(h=new Tp(n)),x.renderTarget=h.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(T){let M=!1,x=_(T);x===null?y(s,o):x&&x.isColor&&(y(x,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(T,M){let x=_(M);x&&x.isCubeTexture?(c===void 0&&(c=new xn(new Ii(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:va(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iy),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==It,(u!==x||f!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xn(new Er(2,2),new Qn({name:"BackgroundMaterial",uniforms:va(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,M){T.getRGB(gd,yp(n)),t.buffers.color.setClear(gd.r,gd.g,gd.b,M,a)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return s},setClearColor:function(T,M=1){s.set(T),o=M,y(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(s,o)},render:m,addToRenderList:v,dispose:b}}function P2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),a=r,s=!1;function o(N,W,E,P,A){let U=!1,B=f(N,P,E,W);a!==B&&(a=B,c(a.object)),U=p(N,P,E,A),U&&h(N,P,E,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,b(N,W,E,P),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,W,E,P){let A=P.wireframe===!0,U=i[W.id];U===void 0&&(U={},i[W.id]=U);let B=N.isInstancedMesh===!0?N.id:0,O=U[B];O===void 0&&(O={},U[B]=O);let F=O[E.id];F===void 0&&(F={},O[E.id]=F);let G=F[A];return G===void 0&&(G=d(l()),F[A]=G),G}function d(N){let W=[],E=[],P=[];for(let A=0;A<t;A++)W[A]=0,E[A]=0,P[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:E,attributeDivisors:P,object:N,attributes:{},index:null}}function p(N,W,E,P){let A=a.attributes,U=W.attributes,B=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let ne=A[F],_e=U[F];if(_e===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),ne===void 0||ne.attribute!==_e||_e&&ne.data!==_e.data)return!0;B++}return a.attributesNum!==B||a.index!==P}function h(N,W,E,P){let A={},U=W.attributes,B=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let ne=U[F];ne===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(ne=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(ne=N.instanceColor));let _e={};_e.attribute=ne,ne&&ne.data&&(_e.data=ne.data),A[F]=_e,B++}a.attributes=A,a.attributesNum=B,a.index=P}function _(){let N=a.newAttributes;for(let W=0,E=N.length;W<E;W++)N[W]=0}function g(N){m(N,0)}function m(N,W){let E=a.newAttributes,P=a.enabledAttributes,A=a.attributeDivisors;E[N]=1,P[N]===0&&(n.enableVertexAttribArray(N),P[N]=1),A[N]!==W&&(n.vertexAttribDivisor(N,W),A[N]=W)}function v(){let N=a.newAttributes,W=a.enabledAttributes;for(let E=0,P=W.length;E<P;E++)W[E]!==N[E]&&(n.disableVertexAttribArray(E),W[E]=0)}function y(N,W,E,P,A,U,B){B===!0?n.vertexAttribIPointer(N,W,E,A,U):n.vertexAttribPointer(N,W,E,P,A,U)}function b(N,W,E,P){_();let A=P.attributes,U=E.getAttributes(),B=W.defaultAttributeValues;for(let O in U){let F=U[O];if(F.location>=0){let G=A[O];if(G===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let ne=G.normalized,_e=G.itemSize,pe=e.get(G);if(pe===void 0)continue;let q=pe.buffer,oe=pe.type,Se=pe.bytesPerElement,Fe=oe===n.INT||oe===n.UNSIGNED_INT||G.gpuType===Lu;if(G.isInterleavedBufferAttribute){let Ae=G.data,Ge=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,st=G.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let Xe=0;Xe<F.locationSize;Xe++)m(F.location+Xe,Ae.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Xe=0;Xe<F.locationSize;Xe++)g(F.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Xe=0;Xe<F.locationSize;Xe++)y(F.location+Xe,_e/F.locationSize,oe,ne,Ge*Se,(st+_e/F.locationSize*Xe)*Se,Fe)}else{if(G.isInstancedBufferAttribute){for(let Ae=0;Ae<F.locationSize;Ae++)m(F.location+Ae,G.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Ae=0;Ae<F.locationSize;Ae++)g(F.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ae=0;Ae<F.locationSize;Ae++)y(F.location+Ae,_e/F.locationSize,oe,ne,_e*Se,_e/F.locationSize*Ae*Se,Fe)}}else if(B!==void 0){let ne=B[O];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(F.location,ne);break;case 3:n.vertexAttrib3fv(F.location,ne);break;case 4:n.vertexAttrib4fv(F.location,ne);break;default:n.vertexAttrib1fv(F.location,ne)}}}}v()}function T(){D();for(let N in i){let W=i[N];for(let E in W){let P=W[E];for(let A in P){let U=P[A];for(let B in U)u(U[B].object),delete U[B];delete P[A]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let W=i[N.id];for(let E in W){let P=W[E];for(let A in P){let U=P[A];for(let B in U)u(U[B].object),delete U[B];delete P[A]}}delete i[N.id]}function x(N){for(let W in i){let E=i[W];for(let P in E){let A=E[P];if(A[N.id]===void 0)continue;let U=A[N.id];for(let B in U)u(U[B].object),delete U[B];delete A[N.id]}}}function S(N){for(let W in i){let E=i[W],P=N.isInstancedMesh===!0?N.id:0,A=E[P];if(A!==void 0){for(let U in A){let B=A[U];for(let O in B)u(B[O].object),delete B[O];delete A[U]}delete E[P],Object.keys(E).length===0&&delete i[W]}}}function D(){R(),s=!0,a!==r&&(a=r,c(a.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function I2(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function L2(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==hi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==kn&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:M}}function k2(n){let e=this,t=null,i=0,r=!1,a=!1,s=new On,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let h=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!r||h===null||h.length===0||a&&!g)a?u(null):c();else{let v=a?0:i,y=v*4,b=m.clippingState||null;l.value=b,b=u(h,d,y,p);for(let T=0;T!==y;++T)b[T]=t[T];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,h){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,h!==!0||g===null){let m=p+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,b=p;y!==_;++y,b+=4)s.copy(f[y]).applyMatrix4(v,o),s.normal.toArray(g,b),g[b+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function O2(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ly}u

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
	`)}function z2(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ky}},`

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
	`)}function V2(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N2}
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
	`)}function G2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?s(d):a(d)}function a(d){if(d&&d.isTexture){let p=d.mapping;if(p===el||p===tl)if(e.has(d)){let h=e.get(d).texture;return o(h,d.mapping)}else{let h=d.image;if(h&&h.height>0){let _=new dl(h.height);return _.fromEquirectangularTexture(n,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,h=p===el||p===tl,_=p===cr||p===Dr;if(h||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new _d(n)),g=h?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return h&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new _d(n)),g=h?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,p){return p===el?d.mapping=cr:p===tl&&(d.mapping=Dr),d}function l(d){let p=0,h=6;for(let _=0;_<h;_++)d[_]!==void 0&&p++;return p===h}function c(d){let p=d.target;p.removeEventListener("dispose",c);let h=e.get(p);h!==void 0&&(e.delete(p),h.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let h=t.get(p);h!==void 0&&(t.delete(p),h.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function H2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ri("WebGLRenderer: "+i+" extension not supported."),r}}}function W2(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(h=>delete r[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id],s.unregister(h);let _=a.get(h);_&&(e.remove(_),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),s.register(_,_.id,_),t.memory.geometries++),_}function u(h){let _=h.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function f(h){let _=h.index,g=h.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,y=g.count>=65535?ls:os,b=new y(Math.ceil(v/3)*6,1),T=b.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,D=0;S<v;S+=3){let R=x[S+0],N=x[S+1],W=x[S+2];T[D++]=R,T[D++]=N,T[D++]=N,T[D++]=W,T[D++]=W,T[D++]=R}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){let D=x+0,R=x+1,N=x+2;T[S++]=D,T[S++]=R,T[S++]=R,T[S++]=N,T[S++]=N,T[S++]=D}}b.version=m;let M=a.get(h);M&&e.remove(M),a.set(h,b)}function d(h){let _=a.get(h);if(_){let g=h.index;g!==null&&_.version<g.version&&f(h)}else f(h);return a.get(h)}function p(){for(let h in r){let _=r[h].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function q2(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,d){n.drawElements(i,d,a,f*s),t.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,a,f*s,p),t.update(d,i,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];t.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function X2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:tt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Y2(n,e,t){let i=new WeakMap,r=new Dt;function a(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==f){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),h===!0&&(y=2),_===!0&&(y=3);let b=o.attributes.position.count*y,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*T*4*f),x=new wo(M,b,T,f);x.type=kn,x.needsUpdate=!0;let S=y*4;for(let R=0;R<f;R++){let N=g[R],W=m[R],E=v[R],P=b*T*4*R;for(let A=0;A<N.count;A++){let U=A*S;p===!0&&(r.fromBufferAttribute(N,A),M[P+U+0]=r.x,M[P+U+1]=r.y,M[P+U+2]=r.z,M[P+U+3]=0),h===!0&&(r.fromBufferAttribute(W,A),M[P+U+4]=r.x,M[P+U+5]=r.y,M[P+U+6]=r.z,M[P+U+7]=0),_===!0&&(r.fromBufferAttribute(E,A),M[P+U+8]=r.x,M[P+U+9]=r.y,M[P+U+10]=r.z,M[P+U+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:x,size:new xe(b,T)},i.set(o,d),o.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let h=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",h),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function Z2(n,e,t,i,r){let a=new WeakMap;function s(c){let u=r.render.frame,f=c.geometry,d=e.get(c,f);if(a.get(d)!==u&&(e.update(d),a.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return d}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}function J2(n,e,t,i,r,a){let s=new Vn(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new an;u.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Et([0,2,0,0,2,0],2));let f=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xn(u,f),p=new da(-1,1,1,-1,0,1),h=null,_=null,g=!1,m,v=null,y=[],b=!1,T=performance.now();this.setSize=function(M,x){s.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<y.length;S++){let D=y[S];D.setSize&&D.setSize(M,x)}},this.setEffects=function(M){y=M,b=y.length>0&&y[0].isRenderPass===!0;let x=s.width,S=s.height;y.length>0&&o===null&&(o=new Vn(x,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(x,S,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&y.some(R=>R.needsDepthTexture===!0);D!==(s.depthTexture!==null)&&(D===!0&&c===null&&(c=new lr(x,S),a===!0&&(c.format=Ni,c.type=ga)),s.dispose(),s.depthTexture=D?c:null,s.resolveDepthBuffer=D,s.storeMultisampledDepthBuffer=D);for(let R=0;R<y.length;R++){let N=y[R];N.setSize&&N.setSize(x,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Di&&y.length===0)return!1;if(v=x,x!==null){let S=x.width,D=x.height;(s.width!==S||s.height!==D)&&this.setSize(S,D)}return b===!1&&M.setRenderTarget(s),m=M.toneMapping,M.toneMapping=Di,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let D=s,R=o;for(let N=0;N<y.length;N++){let W=y[N];W.enabled!==!1&&(W.render(M,R,D,S),W.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(h!==M.outputColorSpace||_!==M.toneMapping){h=M.outputColorSpace,_=M.toneMapping,f.defines={},vt.getTransfer(h)===It&&(f.defines.SRGB_TRANSFER="");let N=j2[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(d,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function Ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=hy[r];if(a===void 0&&(a=new Float32Array(r),hy[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bd(n,e){let t=py[e];t===void 0&&(t=new Int32Array(e),py[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function eE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function tE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;xy.set(i),n.uniformMatrix2fv(this.addr,!1,xy),tn(t,i)}}function nE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;gy.set(i),n.uniformMatrix3fv(this.addr,!1,gy),tn(t,i)}}function iE(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;my.set(i),n.uniformMatrix4fv(this.addr,!1,my),tn(t,i)}}function rE(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function sE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function oE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function lE(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function uE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function dE(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Sd(n){return n.version===0&&(n.compareFunction=hp,n.needsUpdate=!0),n}function fE(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=Sd(Ny):a=Dy,t.setTexture2D(e||a,r)}function hE(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fy,r)}function pE(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Sd(Uy):a=Oy,t.setTextureCube(e||a,r)}function mE(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||By,r)}function gE(n){switch(n){case 5126:return $2;case 35664:return K2;case 35665:return Q2;case 35666:return eE;case 35674:return tE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return rE;case 35667:case 35671:return aE;case 35668:case 35672:return sE;case 35669:case 35673:return oE;case 5125:return lE;case 36294:return cE;case 36295:return uE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return fE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return pE;case 36289:case 36303:case 36311:case 36292:return mE}}function xE(n,e){n.uniform1fv(this.addr,e)}function vE(n,e){let t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function yE(n,e){let t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function _E(n,e){let t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function bE(n,e){let t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SE(n,e){let t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ME(n,e){let t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wE(n,e){n.uniform1iv(this.addr,e)}function AE(n,e){n.uniform2iv(this.addr,e)}function TE(n,e){n.uniform3iv(this.addr,e)}function EE(n,e){n.uniform4iv(this.addr,e)}function CE(n,e){n.uniform1uiv(this.addr,e)}function RE(n,e){n.uniform2uiv(this.addr,e)}function PE(n,e){n.uniform3uiv(this.addr,e)}function IE(n,e){n.uniform4uiv(this.addr,e)}function LE(n,e,t){let i=this.cache,r=e.length,a=bd(t,r);en(i,a)||(n.uniform1iv(this.addr,a),tn(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=Sd(Ny):s=Dy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function kE(n,e,t){let i=this.cache,r=e.length,a=bd(t,r);en(i,a)||(n.uniform1iv(this.addr,a),tn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Fy,a[s])}function DE(n,e,t){let i=this.cache,r=e.length,a=bd(t,r);en(i,a)||(n.uniform1iv(this.addr,a),tn(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Sd(Uy):s=Oy;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function NE(n,e,t){let i=this.cache,r=e.length,a=bd(t,r);en(i,a)||(n.uniform1iv(this.addr,a),tn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||By,a[s])}function UE(n){switch(n){case 5126:return xE;case 35664:return vE;case 35665:return yE;case 35666:return _E;case 35674:return bE;case 35675:return SE;case 35676:return ME;case 5124:case 35670:return wE;case 35667:case 35671:return AE;case 35668:case 35672:return TE;case 35669:case 35673:return EE;case 5125:return CE;case 36294:return RE;case 36295:return PE;case 36296:return IE;case 35678:case 36198:case 36298:case 36306:case 35682:return LE;case 35679:case 36299:case 36307:return kE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return NE}}function vy(n,e){n.seq.push(e),n.map[e.id]=e}function BE(n,e,t){let i=n.name,r=i.length;for(wp.lastIndex=0;;){let a=wp.exec(i),s=wp.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){vy(t,c===void 0?new Ep(o,n,e):new Cp(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Rp(o),vy(t,f)),t=f}}}function yy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function zE(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function VE(n){vt._getMatrix(_y,vt.workingColorSpace,n);let e=`mat3( ${_y.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Mo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function by(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+zE(n.getShaderSource(e),o)}else return a}function GE(n,e){let t=VE(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function WE(n,e){let t=HE[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qE(){vt.getLuminanceCoefficients(xd);let n=xd.x.toFixed(4),e=xd.y.toFixed(4),t=xd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XE(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function YE(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ZE(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function ul(n){return n!==""}function Sy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function My(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Pp(n){return n.replace(jE,JE)}function JE(n,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pp(t)}function wy(n){return n.replace($E,KE)}function KE(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ay(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function eC(n){return QE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nC(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tC[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function rC(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iC[n.combine]||"ENVMAP_BLENDING_NONE"}function aC(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=eC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nC(t),f=rC(t),d=XE(t),p=YE(a),h=r.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ul).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ul).join(`
`),g.length>0&&(g+=`
`)):(_=[Ay(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),g=[Ay(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ft.tonemapping_pars_fragment:"",t.toneMapping!==Di?WE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,GE("linearToOutputTexel",t.outputColorSpace),qE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ul).join(`
`)),s=Pp(s),s=Sy(s,t),s=My(s,t),o=Pp(o),o=Sy(o,t),o=My(o,t),s=wy(s),o=wy(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===pp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+s,y=m+g+o,b=yy(r,r.VERTEX_SHADER,v),T=yy(r,r.FRAGMENT_SHADER,y);r.attachShader(h,b),r.attachShader(h,T),t.index0AttributeName!==void 0?r.bindAttribLocation(h,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h);function M(R){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(h)||"",W=r.getShaderInfoLog(b)||"",E=r.getShaderInfoLog(T)||"",P=N.trim(),A=W.trim(),U=E.trim(),B=!0,O=!0;if(r.getProgramParameter(h,r.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,h,b,T);else{let F=by(r,b,"vertex"),G=by(r,T,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+F+`
`+G)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(A===""||U==="")&&(O=!1);O&&(R.diagnostics={runnable:B,programLog:P,vertexShader:{log:A,prefix:_},fragmentShader:{log:U,prefix:g}})}r.deleteShader(b),r.deleteShader(T),x=new ys(r,h),S=ZE(r,h)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(h,FE)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OE++,this.cacheKey=e,this.usedTimes=1,this.program=h,this.vertexShader=b,this.fragmentShader=T,this}function oC(n){return n===Nr||n===sl||n===ol}function lC(n,e,t,i,r,a){let s=new Ao,o=new Ip,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,S,D,R,N,W){let E=R.fog,P=N.geometry,A=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||A,U),O=d[x.type],F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ne=G!==void 0?G.length:0,_e=0;P.morphAttributes.position!==void 0&&(_e=1),P.morphAttributes.normal!==void 0&&(_e=2),P.morphAttributes.color!==void 0&&(_e=3);let pe,q,oe,Se;if(O){let ye=Bi[O];pe=ye.vertexShader,q=ye.fragmentShader}else{pe=x.vertexShader,q=x.fragmentShader;let ye=o.getVertexShaderStage(x),qe=o.getFragmentShaderStage(x);o.update(x,ye,qe),oe=ye.id,Se=qe.id}let Fe=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ge=N.isInstancedMesh===!0,st=N.isBatchedMesh===!0,Xe=!!x.map,$e=!!x.matcap,lt=!!B,ee=lt&&B.isPMREMTexture===!0,Me=!!x.aoMap,he=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,Ce=!!x.normalMap,Ze=!!x.displacementMap,ze=!!x.emissiveMap,et=!!x.metalnessMap,dt=!!x.roughnessMap,X=x.anisotropy>0,L=x.clearcoat>0,se=x.diffuseRoughness>0,ie=x.dispersion>0,Ie=x.retroreflectivity>0,re=x.iridescence>0,Re=x.sheen>0,Te=x.transmission>0,ve=X&&!!x.anisotropyMap,I=L&&!!x.clearcoatMap,w=L&&!!x.clearcoatNormalMap,Y=L&&!!x.clearcoatRoughnessMap,de=se&&!!x.diffuseRoughnessMap,ae=re&&!!x.iridescenceMap,we=re&&!!x.iridescenceThicknessMap,Pe=Re&&!!x.sheenColorMap,te=Re&&!!x.sheenRoughnessMap,z=!!x.specularMap,$=!!x.specularColorMap,me=!!x.specularIntensityMap,k=Te&&!!x.transmissionMap,Z=Te&&!!x.thicknessMap,K=!!x.gradientMap,le=!!x.alphaMap,ge=x.alphaTest>0,be=!!x.alphaHash,Ve=!!x.extensions,ce=Di;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Ke=ee?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Le={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:pe,fragmentShader:q,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:st,batchingColor:st&&N._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&N.instanceColor!==null,instancingMorph:Ge&&N.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:$e,envMap:lt,envMapMode:lt&&B.mapping,envMapPMREM:ee,envMapMaxLod:ee?Ke.length-1:null,envMapSize:ee?Ke[0].width:null,aoMap:Me,lightMap:he,bumpMap:ke,normalMap:Ce,displacementMap:Ze,emissiveMap:ze,normalMapObjectSpace:Ce&&x.normalMapType===Vv,normalMapTangentSpace:Ce&&x.normalMapType===pd,packedNormalMap:Ce&&x.normalMapType===pd&&oC(x.normalMap.format),metalnessMap:et,roughnessMap:dt,anisotropy:X,anisotropyMap:ve,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:se,diffuseRoughnessMap:de,dispersion:ie,retroreflection:Ie,iridescence:re,iridescenceMap:ae,iridescenceThicknessMap:we,sheen:Re,sheenColorMap:Pe,sheenRoughnessMap:te,specularMap:z,specularColorMap:$,specularIntensityMap:me,transmission:Te,transmissionMap:k,thicknessMap:Z,gradientMap:K,opaque:x.transparent===!1&&x.blending===xs&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:be,combine:x.combine,mapUv:Xe&&p(x.map.channel),aoMapUv:Me&&p(x.aoMap.channel),lightMapUv:he&&p(x.lightMap.channel),bumpMapUv:ke&&p(x.bumpMap.channel),normalMapUv:Ce&&p(x.normalMap.channel),displacementMapUv:Ze&&p(x.displacementMap.channel),emissiveMapUv:ze&&p(x.emissiveMap.channel),metalnessMapUv:et&&p(x.metalnessMap.channel),roughnessMapUv:dt&&p(x.roughnessMap.channel),anisotropyMapUv:ve&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&p(x.sheenRoughnessMap.channel),specularMapUv:z&&p(x.specularMap.channel),specularColorMapUv:$&&p(x.specularColorMap.channel),specularIntensityMapUv:me&&p(x.specularIntensityMap.channel),transmissionMapUv:k&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:le&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ce||X),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(Xe||le),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&Ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:_e,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(ye=>ye.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ki,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)S.push(D),S.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function v(x){let S=d[x.type],D;if(S){let R=Bi[S];D=sy.clone(R.uniforms)}else D=x.uniforms;return D}function y(x,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new aC(n,S,x,r),c.push(D),u.set(S,D)),D}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:h,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:M}}function cC(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function uC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ey(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,h,_,g,m){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:p,material:h,materialVariant:s(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[e]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=h,v.materialVariant=s(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,p,h,_,g,m,v){v.reversedDepth===!0&&(g=-g);let y=o(d,p,h,_,g,m);h.transmission>0?i.push(y):h.transparent===!0?r.push(y):t.push(y)}function c(d,p,h,_,g,m){let v=o(d,p,h,_,g,m);h.transmission>0?i.unshift(v):h.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,p){t.length>1&&t.sort(d||uC),i.length>1&&i.sort(p||Ty),r.length>1&&r.sort(p||Ty)}function f(){for(let d=e,p=n.length;d<p;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:f,sort:u}}function dC(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Ey,n.set(i,[s])):r>=a.length?(s=new Ey,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function fC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new ut};break;case"SpotLight":t={position:new V,direction:new V,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function hC(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function mC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gC(n){let e=new fC,t=hC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,a=new Ft,s=new Ft;function o(c){let u=0,f=0,d=0,p=0,h=0,_=0,g=0,m=0,v=0,y=0,b=0,T=0,M=0,x=0,S=0,D=0;c.sort(mC);for(let N=0,W=c.length;N<W;N++){let E=c[N],P=E.color,A=E.intensity,U=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Nr?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=P.r*A,f+=P.g*A,d+=P.b*A;else if(E.isSunLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,G=t.get(E);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[h]=G,i.sunShadowMap[h]=B;let ne=F.getViewportCount();for(let _e=0;_e<ne;_e++)i.sunShadowMatrix[_+_e]=F.getMatrix(_e),i.sunShadowCascade[_+_e]=F._cascadeData[_e];_+=ne,h++}i.sun[p]=O,p++}else if(E.isDirectionalLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,G=t.get(E);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=E.shadow.matrix,T++}i.directional[g]=O,g++}else if(E.isSpotLight){let O=e.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(P).multiplyScalar(A),O.distance=U,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,i.spot[v]=O;let F=E.shadow;if(E.map&&(i.spotLightMap[S]=E.map,S++,F.updateMatrices(E),E.castShadow&&D++),i.spotLightMatrix[v]=F.matrix,E.castShadow){let G=t.get(E);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=B,x++}v++}else if(E.isRectAreaLight){let O=e.get(E);O.color.copy(P).multiplyScalar(A),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),i.rectArea[y]=O,y++}else if(E.isPointLight){let O=e.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let F=E.shadow,G=t.get(E);G.shadowIntensity=F.intensity,G.shadowBias=F.bias,G.shadowNormalBias=F.normalBias,G.shadowRadius=F.radius,G.shadowMapSize=F.mapSize,G.shadowCameraNear=F.camera.near,G.shadowCameraFar=F.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=E.shadow.matrix,M++}i.point[m]=O,m++}else if(E.isHemisphereLight){let O=e.get(E);O.skyColor.copy(E.color).multiplyScalar(A),O.groundColor.copy(E.groundColor).multiplyScalar(A),i.hemi[b]=O,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==b||R.numSunShadows!==h||R.numDirectionalShadows!==T||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=y,i.point.length=m,i.hemi.length=b,i.sunShadow.length=h,i.sunShadowMap.length=h,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=b,R.numSunShadows=h,R.numDirectionalShadows=T,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=S,i.version=pC++)}function l(c,u){let f=0,d=0,p=0,h=0,_=0,g=0,m=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let b=c[v];if(b.isSunLight){let T=i.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),d++}else if(b.isSpotLight){let T=i.spot[h];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),h++}else if(b.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),s.identity(),a.copy(b.matrixWorld),a.premultiply(m),s.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(b.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Cy(n){let e=new gC(n),t=[],i=[],r=[];function a(f){u.camera=f,t.length=0,i.length=0,r.length=0}function s(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function xC(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Cy(n),e.set(r,[o])):a>=s.length?(o=new Cy(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function SC(n,e,t){let i=new Tr,r=new xe,a=new xe,s=new Dt,o=new vu,l=new yu,c={},u=t.maxTextureSize,f={[kr]:En,[En]:kr,[ki]:ki},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:vC,fragmentShader:yC}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let h=new an;h.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xn(h,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let m=this.type;this.render=function(M,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===vv&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ha),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let E=m!==this.type;E&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(A=>A.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,A=M.length;P<A;P++){let U=M[P],B=U.shadow;if(B===void 0){Je("WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let O=B.getFrameExtents();r.multiply(O),a.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/O.x),r.x=a.x*O.x,B.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/O.y),r.y=a.y*O.y,B.mapSize.y=a.y));let F=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=F,B.map===null||E===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gs){if(U.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Vn(r.x,r.y,{format:Nr,type:fi,minFilter:An,magFilter:An,generateMipmaps:!1}),B.map.texture.name=U.name+".shadowMap",B.map.depthTexture=new lr(r.x,r.y,kn),B.map.depthTexture.name=U.name+".shadowMapDepth",B.map.depthTexture.format=Pi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Wt,B.map.depthTexture.magFilter=Wt}else U.isPointLight?(B.map=new dl(r.x),B.map.depthTexture=new Po(r.x,di)):(B.map=new Vn(r.x,r.y),B.map.depthTexture=new lr(r.x,r.y,di)),B.map.depthTexture.name=U.name+".shadowMap",B.map.depthTexture.format=Pi,this.type===fa?(B.map.depthTexture.compareFunction=F?fp:dp,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Wt,B.map.depthTexture.magFilter=Wt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();U.isPointLight!==!0&&B.updateMatrices(U,S);let ne=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let _e=0;_e<G;_e++){let pe=B.getCamera(_e);if(U.isPointLight){let q=B.camera,oe=B.matrix,Se=U.distance||q.far;Se!==q.far&&(q.far=Se,q.updateProjectionMatrix()),cl.setFromMatrixPosition(U.matrixWorld),q.position.copy(cl),Ap.copy(q.position),Ap.add(_C[_e]),q.up.copy(bC[_e]),q.lookAt(Ap),q.updateMatrixWorld(),oe.makeTranslation(-cl.x,-cl.y,-cl.z),Ry.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ry,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(B.map),n.clear());let q=B.getViewport(_e);s.set(a.x*q.x,a.y*q.y,a.x*q.z,a.y*q.w),W.viewport(s)}i=B.getFrustum(_e),b(x,S,pe,U,ne,this.type)}B.isPointLightShadow!==!0&&this.type===gs&&v(B,S),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,N)};function v(M,x){let S=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Vn(r.x,r.y,{format:Nr,type:fi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,S,d,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,S,p,_,null)}function y(M,x,S,D){let R=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=R.uuid,E=x.uuid,P=c[W];P===void 0&&(P={},c[W]=P);let A=P[E];A===void 0&&(A=R.clone(),P[E]=A,x.addEventListener("dispose",T)),R=A}if(R.visible=x.visible,R.wireframe=x.wireframe,D===gs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let W=n.properties.get(R);W.light=S}return R}function b(M,x,S,D,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===gs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let P=e.update(M),A=M.material;if(Array.isArray(A)){let U=P.groups;for(let B=0,O=U.length;B<O;B++){let F=U[B],G=A[F.materialIndex];if(G&&G.visible){let ne=y(M,G,D,N);M.onBeforeShadow(n,M,x,S,P,ne,F),n.renderBufferDirect(S,null,P,ne,M,F),M.onAfterShadow(n,M,x,S,P,ne,F)}}}else if(A.visible){let U=y(M,A,D,N);M.onBeforeShadow(n,M,x,S,P,U,null),n.renderBufferDirect(S,null,P,U,M,null),M.onAfterShadow(n,M,x,S,P,U,null)}}let E=M.children;for(let P=0,A=E.length;P<A;P++)b(E[P],x,S,D,R,N)}function T(M){M.target.removeEventListener("dispose",T);for(let S in c){let D=c[S],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function MC(n,e){function t(){let k=!1,Z=new Dt,K=null,le=new Dt(0,0,0,0);return{setMask:function(ge){K!==ge&&!k&&(n.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){k=ge},setClear:function(ge,be,Ve,ce,Ke){Ke===!0&&(ge*=ce,be*=ce,Ve*=ce),Z.set(ge,be,Ve,ce),le.equals(Z)===!1&&(n.clearColor(ge,be,Ve,ce),le.copy(Z))},reset:function(){k=!1,K=null,le.set(-1,0,0,0)}}}function i(){let k=!1,Z=!1,K=null,le=null,ge=null;return{setReversed:function(be){if(Z!==be){let Ve=e.get("EXT_clip_control");be?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Z=be;let ce=ge;ge=null,this.setClear(ce)}},getReversed:function(){return Z},setTest:function(be){be?Ae(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(be){K!==be&&!k&&(n.depthMask(be),K=be)},setFunc:function(be){if(Z&&(be=Kv[be]),le!==be){switch(be){case qc:n.depthFunc(n.NEVER);break;case Xc:n.depthFunc(n.ALWAYS);break;case Yc:n.depthFunc(n.LESS);break;case es:n.depthFunc(n.LEQUAL);break;case Zc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case $c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=be}},setLocked:function(be){k=be},setClear:function(be){ge!==be&&(ge=be,Z&&(be=1-be),n.clearDepth(be))},reset:function(){k=!1,K=null,le=null,ge=null,Z=!1}}}function r(){let k=!1,Z=null,K=null,le=null,ge=null,be=null,Ve=null,ce=null,Ke=null;return{setTest:function(Le){k||(Le?Ae(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Le){Z!==Le&&!k&&(n.stencilMask(Le),Z=Le)},setFunc:function(Le,ye,qe){(K!==Le||le!==ye||ge!==qe)&&(n.stencilFunc(Le,ye,qe),K=Le,le=ye,ge=qe)},setOp:function(Le,ye,qe){(be!==Le||Ve!==ye||ce!==qe)&&(n.stencilOp(Le,ye,qe),be=Le,Ve=ye,ce=qe)},setLocked:function(Le){k=Le},setClear:function(Le){Ke!==Le&&(n.clearStencil(Le),Ke=Le)},reset:function(){k=!1,Z=null,K=null,le=null,ge=null,be=null,Ve=null,ce=null,Ke=null}}}let a=new t,s=new i,o=new r,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,h=[],_=null,g=!1,m=null,v=null,y=null,b=null,T=null,M=null,x=null,S=new ut(0,0,0),D=0,R=!1,N=null,W=null,E=null,P=null,A=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,O=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=O>=2);let G=null,ne={},_e=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),q=new Dt().fromArray(_e),oe=new Dt().fromArray(pe);function Se(k,Z,K,le){let ge=new Uint8Array(4),be=n.createTexture();n.bindTexture(k,be),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<K;Ve++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(Z+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return be}let Fe={};Fe[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ae(n.DEPTH_TEST),s.setFunc(es),Ce(!1),Ze(Gh),Ae(n.CULL_FACE),he(ha);function Ae(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Ge(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function st(k,Z){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Z&&d[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),d[n.DRAW_FRAMEBUFFER]=Z,d[n.READ_FRAMEBUFFER]=Z,!0):d[k]===Z?!1:(n.bindFramebuffer(k,Z),d[k]=Z,!0)}function Xe(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function $e(k,Z){let K=h,le=!1;if(k){K=p.get(Z),K===void 0&&(K=[],p.set(Z,K));let ge=k.textures;if(K.length!==ge.length||K[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Ve=ge.length;be<Ve;be++)K[be]=n.COLOR_ATTACHMENT0+be;K.length=ge.length,le=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,le=!0);le&&n.drawBuffers(K)}function lt(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let ee={[pa]:n.FUNC_ADD,[_v]:n.FUNC_SUBTRACT,[bv]:n.FUNC_REVERSE_SUBTRACT};ee[Sv]=n.MIN,ee[Mv]=n.MAX;let Me={[wv]:n.ZERO,[Av]:n.ONE,[Tv]:n.SRC_COLOR,[Xh]:n.SRC_ALPHA,[Lv]:n.SRC_ALPHA_SATURATE,[Pv]:n.DST_COLOR,[Cv]:n.DST_ALPHA,[Ev]:n.ONE_MINUS_SRC_COLOR,[Yh]:n.ONE_MINUS_SRC_ALPHA,[Iv]:n.ONE_MINUS_DST_COLOR,[Rv]:n.ONE_MINUS_DST_ALPHA,[kv]:n.CONSTANT_COLOR,[Dv]:n.ONE_MINUS_CONSTANT_COLOR,[Nv]:n.CONSTANT_ALPHA,[Uv]:n.ONE_MINUS_CONSTANT_ALPHA};function he(k,Z,K,le,ge,be,Ve,ce,Ke,Le){if(k===ha){g===!0&&(Ge(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),k!==yv){if(k!==m||Le!==R){if((v!==pa||T!==pa)&&(n.blendEquation(n.FUNC_ADD),v=pa,T=pa),Le)switch(k){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",k);break}else switch(k){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",k);break}y=null,b=null,M=null,x=null,S.set(0,0,0),D=0,m=k,R=Le}return}ge=ge||Z,be=be||K,Ve=Ve||le,(Z!==v||ge!==T)&&(n.blendEquationSeparate(ee[Z],ee[ge]),v=Z,T=ge),(K!==y||le!==b||be!==M||Ve!==x)&&(n.blendFuncSeparate(Me[K],Me[le],Me[be],Me[Ve]),y=K,b=le,M=be,x=Ve),(ce.equals(S)===!1||Ke!==D)&&(n.blendColor(ce.r,ce.g,ce.b,Ke),S.copy(ce),D=Ke),m=k,R=!1}function ke(k,Z){k.side===ki?Ge(n.CULL_FACE):Ae(n.CULL_FACE);let K=k.side===En;Z&&(K=!K),Ce(K),k.blending===xs&&k.transparent===!1?he(ha):he(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);let le=k.stencilWrite;o.setTest(le),le&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function Ze(k){k!==gv?(Ae(n.CULL_FACE),k!==W&&(k===Gh?n.cullFace(n.BACK):k===xv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),W=k}function ze(k){k!==E&&(B&&n.lineWidth(k),E=k)}function et(k,Z,K){k?(Ae(n.POLYGON_OFFSET_FILL),(P!==Z||A!==K)&&(P=Z,A=K,s.getReversed()&&(Z=-Z,K=-K),n.polygonOffset(Z,K))):Ge(n.POLYGON_OFFSET_FILL)}function dt(k){k?Ae(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function X(k){k===void 0&&(k=n.TEXTURE0+U-1),G!==k&&(n.activeTexture(k),G=k)}function L(k,Z,K){K===void 0&&(G===null?K=n.TEXTURE0+U-1:K=G);let le=ne[K];le===void 0&&(le={type:void 0,texture:void 0},ne[K]=le),(le.type!==k||le.texture!==Z)&&(G!==K&&(n.activeTexture(K),G=K),n.bindTexture(k,Z||Fe[k]),le.type=k,le.texture=Z)}function se(){let k=ne[G];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function Ie(){try{n.compressedTexImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function re(){try{n.texSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function Re(){try{n.texSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function Te(){try{n.compressedTexSubImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function ve(){try{n.compressedTexSubImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function I(){try{n.texStorage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function Y(){try{n.texImage2D(...arguments)}catch(k){tt("WebGLState:",k)}}function de(){try{n.texImage3D(...arguments)}catch(k){tt("WebGLState:",k)}}function ae(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function we(k,Z){f[k]!==Z&&(n.pixelStorei(k,Z),f[k]=Z)}function Pe(k){q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),q.copy(k))}function te(k){oe.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),oe.copy(k))}function z(k,Z){let K=c.get(Z);K===void 0&&(K=new WeakMap,c.set(Z,K));let le=K.get(k);le===void 0&&(le=n.getUniformBlockIndex(Z,k.name),n.uniformBlockBinding(Z,le,le),K.set(k,le))}function $(k,Z,K){let ge=c.get(Z).get(k);l[ge]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,K),l[ge]=K)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},G=null,ne={},d={},l={},p=new WeakMap,h=[],_=null,g=!1,m=null,v=null,y=null,b=null,T=null,M=null,x=null,S=new ut(0,0,0),D=0,R=!1,N=null,W=null,E=null,P=null,A=null,q.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Ae,disable:Ge,bindFramebuffer:st,getBoundFramebuffer:Xe,drawBuffers:$e,useProgram:lt,setBlending:he,setMaterial:ke,setFlipSided:Ce,setCullFace:Ze,setLineWidth:ze,setPolygonOffset:et,setScissorTest:dt,activeTexture:X,bindTexture:L,unbindTexture:se,compressedTexImage2D:ie,compressedTexImage3D:Ie,texImage2D:Y,texImage3D:de,pixelStorei:we,getParameter:ae,updateUBOMapping:z,uniformBlockBinding:$,texStorage2D:I,texStorage3D:w,texSubImage2D:re,texSubImage3D:Re,compressedTexSubImage2D:Te,compressedTexSubImage3D:ve,scissor:Pe,viewport:te,reset:me}}function wC(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,u=new WeakMap,f=new Set,d,p=new WeakMap,h=new Set,_=new FinalizationRegistry(I=>h.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):ns("canvas")}function v(I,w,Y){let de=1,ae=ve(I);if((ae.width>Y||ae.height>Y)&&(de=Y/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(de*ae.width),Pe=Math.floor(de*ae.height);d===void 0&&(d=m(we,Pe));let te=w?m(we,Pe):d;return te.width=we,te.height=Pe,te.getContext("2d").drawImage(I,0,0,we,Pe),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+we+"x"+Pe+")."),te}else return"data"in I&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function y(I){return I.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){n.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,w,Y,de,ae,we=!1){if(I!==null){if(n[I]!==void 0)return n[I];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Pe;de&&(Pe=e.get("EXT_texture_norm16"),Pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(Y===n.FLOAT&&(te=n.R32F),Y===n.HALF_FLOAT&&(te=n.R16F),Y===n.UNSIGNED_BYTE&&(te=n.R8),Y===n.UNSIGNED_SHORT&&Pe&&(te=Pe.R16_EXT),Y===n.SHORT&&Pe&&(te=Pe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.R8UI),Y===n.UNSIGNED_SHORT&&(te=n.R16UI),Y===n.UNSIGNED_INT&&(te=n.R32UI),Y===n.BYTE&&(te=n.R8I),Y===n.SHORT&&(te=n.R16I),Y===n.INT&&(te=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(te=n.RG32F),Y===n.HALF_FLOAT&&(te=n.RG16F),Y===n.UNSIGNED_BYTE&&(te=n.RG8),Y===n.UNSIGNED_SHORT&&Pe&&(te=Pe.RG16_EXT),Y===n.SHORT&&Pe&&(te=Pe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RG8UI),Y===n.UNSIGNED_SHORT&&(te=n.RG16UI),Y===n.UNSIGNED_INT&&(te=n.RG32UI),Y===n.BYTE&&(te=n.RG8I),Y===n.SHORT&&(te=n.RG16I),Y===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGB16UI),Y===n.UNSIGNED_INT&&(te=n.RGB32UI),Y===n.BYTE&&(te=n.RGB8I),Y===n.SHORT&&(te=n.RGB16I),Y===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),Y===n.UNSIGNED_INT&&(te=n.RGBA32UI),Y===n.BYTE&&(te=n.RGBA8I),Y===n.SHORT&&(te=n.RGBA16I),Y===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(Y===n.UNSIGNED_SHORT&&Pe&&(te=Pe.RGB16_EXT),Y===n.SHORT&&Pe&&(te=Pe.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){let z=we?Mo:vt.getTransfer(ae);Y===n.FLOAT&&(te=n.RGBA32F),Y===n.HALF_FLOAT&&(te=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(te=z===It?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Pe&&(te=Pe.RGBA16_EXT),Y===n.SHORT&&Pe&&(te=Pe.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(I,w){let Y;return I?w===null||w===di||w===ga?Y=n.DEPTH24_STENCIL8:w===kn?Y=n.DEPTH32F_STENCIL8:w===vs&&(Y=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===ga?Y=n.DEPTH_COMPONENT24:w===kn?Y=n.DEPTH_COMPONENT32F:w===vs&&(Y=n.DEPTH_COMPONENT16),Y}function S(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wt&&I.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function D(I){let w=new WeakRef(I);i.get(I).__ref=w,h.add(w),_.register(I,w,w)}function R(I){let w=i.get(I).__ref;w!==void 0&&(h.delete(w),_.unregister(w))}function N(I){E(I.target)}function W(I){P(I.target)}function E(I){I.removeEventListener("dispose",N),R(I),U(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function P(I){I.removeEventListener("dispose",W),R(I),O(I)}function A(){for(let I of h){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):E(w))}h.clear(),f.clear()}function U(I){let w=i.get(I);if(w.__webglInit===void 0)return;let Y=I.source,de=p.get(Y);if(de){let ae=de[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&B(I),Object.keys(de).length===0&&p.delete(Y)}i.remove(I)}function B(I){let w=i.get(I);n.deleteTexture(w.__webglTexture);let Y=I.source,de=p.get(Y);delete de[w.__cacheKey],s.memory.textures--}function O(I){let w=i.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&E(Y),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let we=0;we<w.__webglFramebuffer[ae].length;we++)n.deleteFramebuffer(w.__webglFramebuffer[ae][we]);else n.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)n.deleteFramebuffer(w.__webglFramebuffer[ae]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=I.textures;for(let ae=0,we=de.length;ae<we;ae++){let Pe=i.get(de[ae]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),s.memory.textures--),i.remove(de[ae])}i.remove(I)}let F=0;function G(){F=0}function ne(){return F}function _e(I){F=I}function pe(){let I=F;return I>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,I}function q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function oe(I,w){let Y=i.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let de=I.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{he(Y,I,w);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function Se(I,w){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){he(Y,I,w);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function Fe(I,w){let Y=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){he(Y,I,w);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function Ae(I,w){let Y=i.get(I);if(I.version>0&&Y.__version!==I.version){ke(Y,I,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}let Ge={[Kc]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},st={[Wt]:n.NEAREST,[Iu]:n.NEAREST_MIPMAP_NEAREST,[ip]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ov]:n.LINEAR_MIPMAP_NEAREST,[ma]:n.LINEAR_MIPMAP_LINEAR},Xe={[Hv]:n.NEVER,[hp]:n.ALWAYS,[Wv]:n.LESS,[dp]:n.LEQUAL,[qv]:n.EQUAL,[fp]:n.GEQUAL,[Xv]:n.GREATER,[Yv]:n.NOTEQUAL};function $e(I,w){let Y=w.magFilter,de=w.minFilter;if(w.type===kn&&w.format!==Pi&&w.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((Y!==Wt||de!==Wt&&de!==Iu)&&Ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Wt,de=de!==Wt&&de!==An&&w.mipmaps.length>0?Iu:Wt),n.texParameteri(I,n.TEXTURE_WRAP_S,Ge[w.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ge[w.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ge[w.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,st[Y]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,st[de]),w.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Xe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wt||w.minFilter!==ip&&w.minFilter!==ma||w.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function lt(I,w){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",N),D(w));let de=w.source,ae=p.get(de);ae===void 0&&(ae={},p.set(de,ae));let we=q(w);if(we!==I.__cacheKey){ae[we]===void 0&&(ae[we]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),ae[we].usedTimes++;let Pe=ae[I.__cacheKey];Pe!==void 0&&(ae[I.__cacheKey].usedTimes--,Pe.usedTimes===0&&B(w)),I.__cacheKey=we,I.__webglTexture=ae[we].texture}return Y}function ee(I,w,Y){return Math.floor(Math.floor(I/Y)/w)}function Me(I,w,Y,de){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Y,de,w.data);else{we.sort((me,k)=>me.start-k.start);let Pe=0;for(let me=1;me<we.length;me++){let k=we[Pe],Z=we[me],K=k.start+k.count,le=ee(Z.start,w.width,4),ge=ee(k.start,w.width,4);Z.start<=K+1&&le===ge&&ee(Z.start+Z.count-1,w.width,4)===le?k.count=Math.max(k.count,Z.start+Z.count-k.start):(++Pe,we[Pe]=Z)}we.length=Pe+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),z=t.getParameter(n.UNPACK_SKIP_PIXELS),$=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let me=0,k=we.length;me<k;me++){let Z=we[me],K=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),ge=K%w.width,be=Math.floor(K/w.width),Ve=le,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,be),t.texSubImage2D(n.TEXTURE_2D,0,ge,be,Ve,ce,Y,de,w.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function he(I,w,Y){let de=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=n.TEXTURE_3D);let ae=lt(I,w),we=w.source;t.bindTexture(de,I.__webglTexture,n.TEXTURE0+Y);let Pe=i.get(we);if(we.version!==Pe.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ce=vt.getPrimaries(vt.workingColorSpace),Ke=w.colorSpace===ur?null:vt.getPrimaries(w.colorSpace),Le=w.colorSpace===ur||ce===Ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let z=v(w.image,!1,r.maxTextureSize);z=Te(w,z);let $=a.convert(w.format,w.colorSpace),me=a.convert(w.type),k=M(w.internalFormat,$,me,w.normalized,w.colorSpace,w.isVideoTexture);$e(de,w);let Z,K=w.mipmaps,le=w.isVideoTexture!==!0,ge=Pe.__version===void 0||ae===!0,be=we.dataReady,Ve=S(w,z);if(w.isDepthTexture)k=x(w.format===Ni,w.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,k,z.width,z.height):t.texImage2D(n.TEXTURE_2D,0,k,z.width,z.height,0,$,me,null));else if(w.isDataTexture)if(K.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,Ve,k,K[0].width,K[0].height);for(let ce=0,Ke=K.length;ce<Ke;ce++)Z=K[ce],le?be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,$,me,Z.data):t.texImage2D(n.TEXTURE_2D,ce,k,Z.width,Z.height,0,$,me,Z.data);w.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,Ve,k,z.width,z.height),be&&Me(w,z,$,me)):t.texImage2D(n.TEXTURE_2D,0,k,z.width,z.height,0,$,me,z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,k,K[0].width,K[0].height,z.depth);for(let ce=0,Ke=K.length;ce<Ke;ce++)if(Z=K[ce],w.format!==hi)if($!==null)if(le){if(be)if(w.layerUpdates.size>0){let Le=Sp(Z.width,Z.height,w.format,w.type);for(let ye of w.layerUpdates){let qe=Z.data.subarray(ye*Le/Z.data.BYTES_PER_ELEMENT,(ye+1)*Le/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,ye,Z.width,Z.height,1,$,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,z.depth,$,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,k,Z.width,Z.height,z.depth,0,Z.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Z.width,Z.height,z.depth,$,me,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,k,Z.width,Z.height,z.depth,0,$,me,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,Ve,k,K[0].width,K[0].height);for(let ce=0,Ke=K.length;ce<Ke;ce++)Z=K[ce],w.format!==hi?$!==null?le?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,$,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,k,Z.width,Z.height,0,Z.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Z.width,Z.height,$,me,Z.data):t.texImage2D(n.TEXTURE_2D,ce,k,Z.width,Z.height,0,$,me,Z.data)}else if(w.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,k,z.width,z.height,z.depth),be)if(w.layerUpdates.size>0){let ce=Sp(z.width,z.height,w.format,w.type);for(let Ke of w.layerUpdates){let Le=z.data.subarray(Ke*ce/z.data.BYTES_PER_ELEMENT,(Ke+1)*ce/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ke,z.width,z.height,1,$,me,Le)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,$,me,z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,z.width,z.height,z.depth,0,$,me,z.data);else if(w.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,Ve,k,z.width,z.height,z.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,$,me,z.data)):t.texImage3D(n.TEXTURE_3D,0,k,z.width,z.height,z.depth,0,$,me,z.data);else if(w.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,Ve,k,z.width,z.height);else{let ce=z.width,Ke=z.height;for(let Le=0;Le<Ve;Le++)t.texImage2D(n.TEXTURE_2D,Le,k,ce,Ke,0,$,me,null),ce>>=1,Ke>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ce){ce.appendChild(z),f.add(w),ce.onpaint=qe=>{let Qe=qe.changedElements;for(let St of f)Qe.includes(St.image)&&(St.needsUpdate=!0)},ce.requestPaint();return}let Ke;try{Ke=ce.getElementImageDefaultSize(z)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ce.requestPaint();return}let Le=Math.ceil(Ke.width),ye=Math.ceil(Ke.height);if(Le===0||ye===0)return;(ge||I.__width!==Le||I.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Le,I.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,z,{width:Le,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(le&&ge){let ce=ve(K[0]);t.texStorage2D(n.TEXTURE_2D,Ve,k,ce.width,ce.height)}for(let ce=0,Ke=K.length;ce<Ke;ce++)Z=K[ce],le?be&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,$,me,Z):t.texImage2D(n.TEXTURE_2D,ce,k,$,me,Z);w.generateMipmaps=!1}else if(le){if(ge){let ce=ve(z);t.texStorage2D(n.TEXTURE_2D,Ve,k,ce.width,ce.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$,me,z)}else t.texImage2D(n.TEXTURE_2D,0,k,$,me,z);y(w)&&w.mipmapsAutoUpdate===!0&&b(de),Pe.__version=we.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ke(I,w,Y){if(w.image.length!==6)return;let de=lt(I,w),ae=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Y);let we=i.get(ae);if(ae.version!==we.__version||de===!0){t.activeTexture(n.TEXTURE0+Y);let Pe=vt.getPrimaries(vt.workingColorSpace),te=w.colorSpace===ur?null:vt.getPrimaries(w.colorSpace),z=w.colorSpace===ur||Pe===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let $=w.isCompressedTexture||w.image[0].isCompressedTexture,me=w.image[0]&&w.image[0].isDataTexture,k=[];for(let ye=0;ye<6;ye++)!$&&!me?k[ye]=v(w.image[ye],!0,r.maxCubemapSize):k[ye]=me?w.image[ye].image:w.image[ye],k[ye]=Te(w,k[ye]);let Z=k[0],K=a.convert(w.format,w.colorSpace),le=a.convert(w.type),ge=M(w.internalFormat,K,le,w.normalized,w.colorSpace),be=w.isVideoTexture!==!0,Ve=we.__version===void 0||de===!0,ce=ae.dataReady,Ke=S(w,Z);$e(n.TEXTURE_CUBE_MAP,w);let Le;if(w.isDepthTexture){if(ge=x(w.format===Ni,w.type),Ve)if(be)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,Z.width,Z.height,0,K,le,null)}else if($){be&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,ge,Z.width,Z.height);for(let ye=0;ye<6;ye++){Le=k[ye].mipmaps;for(let qe=0;qe<Le.length;qe++){let Qe=Le[qe];w.format!==hi?K!==null?be?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,Qe.width,Qe.height,K,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,ge,Qe.width,Qe.height,0,Qe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,0,0,Qe.width,Qe.height,K,le,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe,ge,Qe.width,Qe.height,0,K,le,Qe.data)}}}else{if(Le=w.mipmaps,be&&Ve){Le.length>0&&Ke++;let ye=ve(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ke,ge,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(me){be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,k[ye].width,k[ye].height,K,le,k[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,k[ye].width,k[ye].height,0,K,le,k[ye].data);for(let qe=0;qe<Le.length;qe++){let St=Le[qe].image[ye].image;be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,St.width,St.height,K,le,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,ge,St.width,St.height,0,K,le,St.data)}}else{be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K,le,k[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ge,K,le,k[ye]);for(let qe=0;qe<Le.length;qe++){let Qe=Le[qe];be?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,0,0,K,le,Qe.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,qe+1,ge,K,le,Qe.image[ye])}}}y(w)&&w.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),we.__version=ae.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ce(I,w,Y,de,ae,we){let Pe=a.convert(Y.format,Y.colorSpace),te=a.convert(Y.type),z=M(Y.internalFormat,Pe,te,Y.normalized,Y.colorSpace),$=i.get(w),me=i.get(Y);if(me.__renderTarget=w,!$.__hasExternalTextures){let k=Math.max(1,w.width>>we),Z=Math.max(1,w.height>>we);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,we,z,k,Z,w.depth,0,Pe,te,null):t.texImage2D(ae,we,z,k,Z,0,Pe,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),re(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ae,me.__webglTexture,0,Ie(w)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,ae,me.__webglTexture,we),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,I),w.depthBuffer){let de=w.depthTexture,ae=de&&de.isDepthTexture?de.type:null,we=x(w.stencilBuffer,ae),Pe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(w),we,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(w),we,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,we,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,I)}else{let de=w.textures;for(let ae=0;ae<de.length;ae++){let we=de[ae],Pe=a.convert(we.format,we.colorSpace),te=a.convert(we.type),z=M(we.internalFormat,Pe,te,we.normalized,we.colorSpace);re(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(w),z,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(w),z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,z,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(I,w,Y){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(w.depthTexture);ae.__renderTarget=w;let we=de?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),de?Ae(w.depthTexture,0):oe(w.depthTexture,0);let Pe=ae.__webglTexture,te=Ie(w),z=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,$=w.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pi)re(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,z,Pe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,$,z,Pe,0);else if(w.depthTexture.format===Ni)re(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,z,Pe,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,$,z,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(I){let w=i.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=de}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)ze(w.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],I,0):ze(w.__webglFramebuffer,I,0);else if(Y){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=n.createRenderbuffer(),Ze(w.__webglDepthbuffer[de],I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ze(w.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,we),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,we)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(I,w,Y){let de=i.get(I);w!==void 0&&Ce(de.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&et(I)}function X(I){let w=I.texture,Y=i.get(I),de=i.get(w);I.addEventListener("dispose",W),D(I);let ae=I.textures,we=I.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=w.version,s.memory.textures++),we){Y.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){Y.__webglFramebuffer[te]=[];for(let z=0;z<w.mipmaps.length;z++)Y.__webglFramebuffer[te][z]=n.createFramebuffer()}else Y.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)Y.__webglFramebuffer[te]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let te=0,z=ae.length;te<z;te++){let $=i.get(ae[te]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),s.memory.textures++)}if(I.samples>0&&re(I)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let te=0;te<ae.length;te++){let z=ae[te];Y.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[te]);let $=a.convert(z.format,z.colorSpace),me=a.convert(z.type),k=M(z.internalFormat,$,me,z.normalized,z.colorSpace,I.isXRRenderTarget===!0),Z=Ie(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,k,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Y.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ze(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(we){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),$e(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)Ce(Y.__webglFramebuffer[te][z],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,z);else Ce(Y.__webglFramebuffer[te],I,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(w)?b(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let te=0,z=ae.length;te<z;te++){let $=ae[te],me=i.get($),k=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,me.__webglTexture),$e(k,$),Ce(Y.__webglFramebuffer,I,$,n.COLOR_ATTACHMENT0+te,k,0),y($)&&b(k)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(te=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),$e(te,w),w.mipmaps.length>0)for(let z=0;z<w.mipmaps.length;z++)Ce(Y.__webglFramebuffer[z],I,w,n.COLOR_ATTACHMENT0,te,z);else Ce(Y.__webglFramebuffer,I,w,n.COLOR_ATTACHMENT0,te,0);y(w)?b(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&et(I)}function L(I){let w=I.textures;for(let Y=0,de=w.length;Y<de;Y++){let ae=w[Y];if(y(ae)&&ae.mipmapsAutoUpdate===!0){let we=T(I),Pe=i.get(ae).__webglTexture;t.bindTexture(we,Pe),b(we),t.unbindTexture()}}}let se=[];function ie(I){if(I.samples>0){if(re(I)===!1){let w=I.textures,Y=I.width,de=I.height,ae=n.COLOR_BUFFER_BIT,we=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(I),te=w.length>1;if(te)for(let $=0;$<w.length;$++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $=0;$<w.length;$++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let me=i.get(w[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,Y,de,0,0,Y,de,ae,n.NEAREST),l===!0&&(se.length=0,se.push(n.COLOR_ATTACHMENT0+$),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&se.push(we),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let $=0;$<w.length;$++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[$]);let me=i.get(w[$]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ie(I){return Math.min(r.maxSamples,I.samples)}function re(I){let w=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(I){let w=s.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Te(I,w){let Y=I.colorSpace,de=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==So&&Y!==ur&&(vt.getTransfer(Y)===It?(de!==hi||ae!==Ln)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),w}function ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=pe,this.resetTextureUnits=G,this.getTextureUnits=ne,this.setTextureUnits=_e,this.setTexture2D=oe,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=Ae,this.rebindTextures=dt,this.setupRenderTarget=X,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=re,this.dispose=A}function AC(n,e){function t(i,r=ur){let a,s=vt.getTransfer(r);if(i===Ln)return n.UNSIGNED_BYTE;if(i===ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Du)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===op)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rp)return n.BYTE;if(i===ap)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===di)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===lp)return n.ALPHA;if(i===cp)return n.RGB;if(i===hi)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===up)return n.RED;if(i===Nu)return n.RED_INTEGER;if(i===Nr)return n.RG;if(i===Uu)return n.RG_INTEGER;if(i===Bu)return n.RGBA_INTEGER;if(i===nl||i===il||i===rl||i===al)if(s===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===nl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===il)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===nl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===il)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fu||i===Ou||i===zu||i===Vu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Fu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ou)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gu||i===Hu||i===Wu||i===qu||i===Xu||i===sl||i===Yu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Gu||i===Hu)return s===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Wu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===qu)return a.COMPRESSED_R11_EAC;if(i===Xu)return a.COMPRESSED_SIGNED_R11_EAC;if(i===sl)return a.COMPRESSED_RG11_EAC;if(i===Yu)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zu||i===ju||i===Ju||i===$u||i===Ku||i===Qu||i===ed||i===td||i===nd||i===id||i===rd||i===ad||i===sd||i===od)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Zu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ju)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ju)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$u)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ku)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qu)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ed)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===td)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nd)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===id)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rd)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sd)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===od)return s===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ld||i===cd||i===ud)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ld)return s===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ud)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===fd||i===ol||i===hd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===dd)return a.COMPRESSED_RED_RGTC1_EXT;if(i===fd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ol)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function RC(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,yp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,v,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),f(g,m)):m.isMeshPhongMaterial?(a(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(a(g,m),h(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),_(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(s(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===En&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===En&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),y=v.envMap,b=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(CC.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zy),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function s(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function h(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function PC(n,e,t,i){let r={},a={};function s(v,y){let b=y.program;i.uniformBlockBinding(v,b,r[v.id])}function o(v,y){let b=r[v.id];b===void 0&&(h(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(v,T);let M=e.render.frame;a[v.id]!==M&&(c(v),a[v.id]=M)}function l(v){let y=n.createBuffer(),b=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(v){let y=r[v.id],b=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,x=b.length;M<x;M++){let S=b[M];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)u(S[D],M,D,T);else u(S,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,y,b,T){if(d(v,y,b,T)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let D=0;D<x.length;D++){let R=x[D],N=_(R,!0);f(R,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,y,b){typeof v=="number"||typeof v=="boolean"?y[b]=v:v.isMatrix3?(y[b]=v.elements[0],y[b+1]=v.elements[1],y[b+2]=v.elements[2],y[b+3]=0,y[b+4]=v.elements[3],y[b+5]=v.elements[4],y[b+6]=v.elements[5],y[b+7]=0,y[b+8]=v.elements[6],y[b+9]=v.elements[7],y[b+10]=v.elements[8],y[b+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-b),b):v.toArray(y,b)}function d(v,y,b,T){let M=v.value,x=y+"_"+b;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let S=T[x],D=!1;for(let R=0;R<M.length;R++)p(M[R],S,R)===!0&&(D=!0);return D}return p(M,T,x)}function p(v,y,b){if(y[b]===void 0)return typeof v=="number"||typeof v=="boolean"?y[b]=v:ArrayBuffer.isView(v)?y[b]=v.slice():y[b]=v.clone(),!0;{let T=y[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function h(v){let y=v.uniforms,b=0,T=16;for(let x=0,S=y.length;x<S;x++){let D=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,N=D.length;R<N;R++){let W=D[R],E=Array.isArray(W.value)?W.value:[W.value],P=Array.isArray(y[x])||Array.isArray(W.value),A=b;for(let B=0,O=E.length;B<O;B++){let F=E[B],G=_(F,P),ne=b%T,_e=ne%G.boundary,pe=ne+_e;b+=_e,pe!==0&&T-pe<G.storage&&(b+=T-pe),B===0&&(A=b),b+=G.storage}let U=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new U((b-A)/Float32Array.BYTES_PER_ELEMENT),W.__offset=A}}let M=b%T;return M>0&&(b+=T-M),v.__size=b,v.__cache={},this}function _(v,y){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let y=v.target;y.removeEventListener("dispose",g),n.deleteBuffer(r[y.id]),delete r[y.id],delete a[y.id]}function m(){for(let v in r)n.deleteBuffer(r[v]);r={},a={}}return{bind:s,update:o,dispose:m}}function LC(){return Ui===null&&(Ui=new ru(IC,16,16,Nr,fi),Ui.name="DFG_LUT",Ui.minFilter=An,Ui.magFilter=An,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Xw,Yw,Zw,jw,Jw,$w,Kw,Qw,eA,tA,nA,iA,rA,aA,sA,oA,lA,cA,uA,dA,fA,hA,pA,mA,gA,xA,vA,yA,_A,bA,SA,MA,wA,AA,TA,EA,CA,RA,PA,IA,LA,kA,DA,NA,UA,BA,FA,OA,zA,VA,GA,HA,WA,qA,XA,YA,ZA,jA,JA,$A,KA,QA,eT,tT,nT,iT,rT,aT,sT,oT,lT,cT,uT,dT,fT,hT,pT,mT,gT,xT,vT,yT,_T,bT,ST,MT,wT,AT,TT,ET,CT,RT,PT,IT,LT,kT,DT,NT,UT,BT,FT,OT,zT,VT,GT,HT,WT,qT,XT,YT,ZT,jT,JT,$T,KT,QT,e2,t2,n2,i2,r2,a2,s2,o2,l2,c2,u2,d2,f2,h2,p2,m2,g2,x2,v2,y2,_2,b2,S2,M2,w2,ft,dl,vd,A2,dy,T2,Tp,Ue,Bi,gd,C2,Iy,fy,D2,N2,Ly,ky,U2,B2,F2,_d,j2,Dy,Ny,Uy,By,Fy,Oy,hy,py,my,gy,xy,Ep,Cp,Rp,wp,ys,FE,OE,_y,HE,xd,jE,$E,QE,tC,iC,sC,Ip,Lp,pC,vC,yC,_C,bC,Ry,cl,Ap,TC,EC,kp,Dp,CC,zy,IC,Ui,_s,fl=fe(()=>{Mp();Mp();Xw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yw=`#ifdef USE_ALPHAHASH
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
#endif`,Zw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$w=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kw=`#ifdef USE_AOMAP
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
#endif`,Qw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eA=`#ifdef USE_BATCHING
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
#endif`,tA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aA=`#ifdef USE_IRIDESCENCE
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
#endif`,sA=`#ifdef USE_BUMPMAP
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
#endif`,oA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mA=`#define PI 3.141592653589793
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
} // validated`,gA=`vec3 transformedNormal = objectNormal;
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
#endif`,xA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_A=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bA="gl_FragColor = linearToOutputTexel( gl_FragColor );",SA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,MA=`#ifdef USE_ENVMAP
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
#endif`,wA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,AA=`#ifdef USE_ENVMAP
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
#endif`,TA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,EA=`#ifdef USE_ENVMAP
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
#endif`,CA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LA=`#ifdef USE_GRADIENTMAP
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
}`,kA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,NA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,UA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BA=`#ifdef USE_ANISOTROPY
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
#endif`,FA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,OA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GA=`PhysicalMaterial material;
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
#endif`,HA=`uniform sampler2D dfgLUT;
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
}`,WA=`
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
#endif`,qA=`#if defined( RE_IndirectDiffuse )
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
#endif`,XA=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$A=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,KA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tT=`#if defined( USE_POINTS_UV )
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
#endif`,nT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aT=`#if defined( USE_MORPHCOLORS )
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
#endif`,sT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oT=`#ifdef USE_MORPHTARGETS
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
#endif`,lT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pT=`#ifdef USE_NORMALMAP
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
#endif`,mT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_T=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ST=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ET=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,PT=`float getShadowMask() {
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
}`,IT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LT=`#ifdef USE_SKINNING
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
#endif`,kT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DT=`#ifdef USE_SKINNING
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
#endif`,NT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,UT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OT=`#ifdef USE_TRANSMISSION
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
#endif`,zT=`#ifdef USE_TRANSMISSION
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
#endif`,VT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XT=`uniform sampler2D t2D;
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
}`,YT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZT=`uniform float backgroundBlurriness;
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
}`,jT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$T=`#include <common>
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
}`,KT=`#if DEPTH_PACKING == 3200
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
}`,QT=`#define DISTANCE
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
}`,e2=`#define DISTANCE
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`uniform float scale;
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
}`,r2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,s2=`uniform vec3 diffuse;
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
}`,o2=`#define LAMBERT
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,f2=`#define NORMAL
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
}`,h2=`#define PHONG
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
}`,p2=`#define PHONG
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
}`,m2=`#define STANDARD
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
}`,g2=`#define STANDARD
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
}`,x2=`#define TOON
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
}`,v2=`#define TOON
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
}`,y2=`uniform float size;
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
}`,_2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,S2=`uniform vec3 color;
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
}`,M2=`uniform float rotation;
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
}`,w2=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Xw,alphahash_pars_fragment:Yw,alphamap_fragment:Zw,alphamap_pars_fragment:jw,alphatest_fragment:Jw,alphatest_pars_fragment:$w,aomap_fragment:Kw,aomap_pars_fragment:Qw,batching_pars_vertex:eA,batching_vertex:tA,begin_vertex:nA,beginnormal_vertex:iA,bsdfs:rA,iridescence_fragment:aA,bumpmap_pars_fragment:sA,clipping_planes_fragment:oA,clipping_planes_pars_fragment:lA,clipping_planes_pars_vertex:cA,clipping_planes_vertex:uA,color_fragment:dA,color_pars_fragment:fA,color_pars_vertex:hA,color_vertex:pA,common:mA,defaultnormal_vertex:gA,displacementmap_pars_vertex:xA,displacementmap_vertex:vA,emissivemap_fragment:yA,emissivemap_pars_fragment:_A,colorspace_fragment:bA,colorspace_pars_fragment:SA,envmap_fragment:MA,envmap_common_pars_fragment:wA,envmap_pars_fragment:AA,envmap_pars_vertex:TA,envmap_physical_pars_fragment:BA,envmap_vertex:EA,fog_vertex:CA,fog_pars_vertex:RA,fog_fragment:PA,fog_pars_fragment:IA,gradientmap_pars_fragment:LA,lightmap_pars_fragment:kA,lights_lambert_fragment:DA,lights_lambert_pars_fragment:NA,lights_pars_begin:UA,lights_toon_fragment:FA,lights_toon_pars_fragment:OA,lights_phong_fragment:zA,lights_phong_pars_fragment:VA,lights_physical_fragment:GA,lights_physical_pars_fragment:HA,lights_fragment_begin:WA,lights_fragment_maps:qA,lights_fragment_end:XA,lightprobes_pars_fragment:YA,logdepthbuf_fragment:ZA,logdepthbuf_pars_fragment:jA,logdepthbuf_pars_vertex:JA,logdepthbuf_vertex:$A,map_fragment:KA,map_pars_fragment:QA,map_particle_fragment:eT,map_particle_pars_fragment:tT,metalnessmap_fragment:nT,metalnessmap_pars_fragment:iT,morphinstance_vertex:rT,morphcolor_vertex:aT,morphnormal_vertex:sT,morphtarget_pars_vertex:oT,morphtarget_vertex:lT,normal_fragment_begin:cT,normal_fragment_maps:uT,normal_pars_fragment:dT,normal_pars_vertex:fT,normal_vertex:hT,normalmap_pars_fragment:pT,clearcoat_normal_fragment_begin:mT,clearcoat_normal_fragment_maps:gT,clearcoat_pars_fragment:xT,iridescence_pars_fragment:vT,opaque_fragment:yT,packing:_T,premultiplied_alpha_fragment:bT,project_vertex:ST,dithering_fragment:MT,dithering_pars_fragment:wT,roughnessmap_fragment:AT,roughnessmap_pars_fragment:TT,shadowmap_pars_fragment:ET,shadowmap_pars_vertex:CT,shadowmap_vertex:RT,shadowmask_pars_fragment:PT,skinbase_vertex:IT,skinning_pars_vertex:LT,skinning_vertex:kT,skinnormal_vertex:DT,specularmap_fragment:NT,specularmap_pars_fragment:UT,tonemapping_fragment:BT,tonemapping_pars_fragment:FT,transmission_fragment:OT,transmission_pars_fragment:zT,uv_pars_fragment:VT,uv_pars_vertex:GT,uv_vertex:HT,worldpos_vertex:WT,background_vert:qT,background_frag:XT,backgroundCube_vert:YT,backgroundCube_frag:ZT,cube_vert:jT,cube_frag:JT,depth_vert:$T,depth_frag:KT,distance_vert:QT,distance_frag:e2,equirect_vert:t2,equirect_frag:n2,linedashed_vert:i2,linedashed_frag:r2,meshbasic_vert:a2,meshbasic_frag:s2,meshlambert_vert:o2,meshlambert_frag:l2,meshmatcap_vert:c2,meshmatcap_frag:u2,meshnormal_vert:d2,meshnormal_frag:f2,meshphong_vert:h2,meshphong_frag:p2,meshphysical_vert:m2,meshphysical_frag:g2,meshtoon_vert:x2,meshtoon_frag:v2,points_vert:y2,points_frag:_2,shadow_vert:b2,shadow_frag:S2,sprite_vert:M2,sprite_frag:w2},dl=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ro(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ii(5,5,5),a=new Qn({name:"CubemapFromEquirect",uniforms:va(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ha});a.uniforms.tEquirect.value=t;let s=new xn(r,a),o=t.minFilter;return t.minFilter===ma&&(t.minFilter=An),new ps(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},vd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ps(1,10,null),this._boxMesh=new xn(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===cr||e.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=uy(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cy(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uy(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};A2=256,dy=256,T2=512,Tp=class{constructor(e){this._cubeMapGenerator=new vd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(ll(6/a),16),A2),o=Math.min(2*s,dy),l=2/o,c=2/s,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=yd(s,!1,!1),i.texture.minFilter=An);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=E2());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=s>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===cr||e.mapping===Dr?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(ll(r),dy),T2);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yd(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ue={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Bi={basic:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:vn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:vn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:vn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ut(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:vn([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:vn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:vn([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:vn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:vn([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:vn([Ue.common,Ue.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:vn([Ue.lights,Ue.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Bi.physical={uniforms:vn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};gd={r:0,b:0,g:0},C2=new Ft,Iy=new at;Iy.set(-1,0,0,0,1,0,0,0,1);fy=256,D2=3,N2=20,Ly=256,ky=16,U2=3,B2=new V,F2=new ut,_d=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=B2}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,h=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(F2));let g=new ps(i,r,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=h,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fy,ll(e))}_fromTexture(e,t){e.mapping===cr||e.mapping===Dr?this._setSize(e.image.length===0?fy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=yd(e,!1,!1),i=Math.log2(e)-D2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=yd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O2(),this._integrationMaterial=z2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ky);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-U2)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ly*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V2());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};j2={[jh]:"LINEAR_TONE_MAPPING",[Jh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[ep]:"AGX_TONE_MAPPING",[tp]:"NEUTRAL_TONE_MAPPING",[Qh]:"CUSTOM_TONE_MAPPING"};Dy=new gn,Ny=new lr(1,1),Uy=new Po(1),By=new wo,Fy=new iu,Oy=new Ro,hy=[],py=[],my=new Float32Array(16),gy=new Float32Array(9),xy=new Float32Array(4);Ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gE(t.type)}},Cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UE(t.type)}},Rp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},wp=/(\w+)(\])?(\[|\.)?/g;ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);BE(o,l,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};FE=37297,OE=0;_y=new at;HE={[jh]:"Linear",[Jh]:"Reinhard",[$h]:"Cineon",[Kh]:"ACESFilmic",[ep]:"AgX",[tp]:"Neutral",[Qh]:"Custom"};xd=new V;jE=/^[ \t]*#include +<([\w\d./]+)>/gm;$E=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;QE={[fa]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};tC={[Dr]:"ENVMAP_MODE_REFRACTION"};iC={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Bv]:"ENVMAP_BLENDING_MIX",[Fv]:"ENVMAP_BLENDING_ADD"};sC=0,Ip=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Lp(e),t.set(e,i)),i}},Lp=class{constructor(e){this.id=sC++,this.code=e,this.usedTimes=0}};pC=0;vC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yC=`uniform sampler2D shadow_pass;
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
}`,_C=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],bC=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ry=new Ft,cl=new V,Ap=new V;TC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EC=`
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

}`,kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qn({vertexShader:TC,fragmentShader:EC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xn(new Er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dp=class extends ui{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,h=null,_=typeof XRWebGLBinding<"u",g=new kp,m={},v=t.getContextAttributes(),y=null,b=null,T=[],M=[],x=new xe,S=null,D=null,R=new mn;R.viewport=new Dt;let N=new mn;N.viewport=new Dt;let W=[R,N],E=new Pu,P=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let oe=T[q];return oe===void 0&&(oe=new ss,T[q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(q){let oe=T[q];return oe===void 0&&(oe=new ss,T[q]=oe),oe.getGripSpace()},this.getHand=function(q){let oe=T[q];return oe===void 0&&(oe=new ss,T[q]=oe),oe.getHandSpace()};function U(q){let oe=M.indexOf(q.inputSource);if(oe===-1)return;let Se=T[oe];Se!==void 0&&(Se.update(q.inputSource,q.frame,c||s),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",O);for(let q=0;q<T.length;q++){let oe=M[q];oe!==null&&(M[q]=null,T[q].disconnect(oe))}P=null,A=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(y),p=null,d=null,f=null,r=null,b=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Ni:Pi,Fe=v.stencil?ga:di);let Ge={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};f=this.getBinding(),d=f.createProjectionLayer(Ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vn(d.textureWidth,d.textureHeight,{format:hi,type:Ln,depthTexture:new lr(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Vn(p.framebufferWidth,p.framebufferHeight,{format:hi,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(q){for(let oe=0;oe<q.removed.length;oe++){let Se=q.removed[oe],Fe=M.indexOf(Se);Fe>=0&&(M[Fe]=null,T[Fe].disconnect(Se))}for(let oe=0;oe<q.added.length;oe++){let Se=q.added[oe],Fe=M.indexOf(Se);if(Fe===-1){for(let Ge=0;Ge<T.length;Ge++)if(Ge>=M.length){M.push(Se),Fe=Ge;break}else if(M[Ge]===null){M[Ge]=Se,Fe=Ge;break}if(Fe===-1)break}let Ae=T[Fe];Ae&&Ae.connect(Se)}}function F(q,oe){oe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(oe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let oe=q.near,Se=q.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),E.near=N.near=R.near=oe,E.far=N.far=R.far=Se,(P!==E.near||A!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,A=E.far),E.layers.mask=q.layers.mask|6,R.layers.mask=E.layers.mask&-5,N.layers.mask=E.layers.mask&-3;let Fe=q.parent,Ae=E.cameras;F(E,Fe);for(let Ge=0;Ge<Ae.length;Ge++)F(Ae[Ge],Fe);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),G(q,E,Fe)};function G(q,oe,Se){Se===null?q.matrix.copy(oe.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(oe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(oe.projectionMatrix),q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(q){return m[q]};let ne=null;function _e(q,oe){if(u=oe.getViewerPose(c||s),h=oe,u!==null){let Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Fe=!1;Se.length!==E.cameras.length&&(E.cameras.length=0,Fe=!0);for(let Xe=0;Xe<Se.length;Xe++){let $e=Se[Xe],lt=null;if(p!==null)lt=p.getViewport($e);else{let Me=f.getViewSubImage(d,$e);lt=Me.viewport,Xe===0&&(e.setRenderTargetTextures(b,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(b))}let ee=W[Xe];ee===void 0&&(ee=new mn,ee.layers.enable(Xe),ee.viewport=new Dt,W[Xe]=ee),ee.matrix.fromArray($e.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray($e.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(lt.x,lt.y,lt.width,lt.height),Xe===0&&(E.matrix.copy(ee.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Fe===!0&&E.cameras.push(ee)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Xe=f.getDepthInformation(Se[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,r.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Xe=0;Xe<Se.length;Xe++){let $e=Se[Xe].camera;if($e){let lt=m[$e];lt||(lt=new Io,m[$e]=lt);let ee=f.getCameraImage($e);lt.sourceTexture=ee}}}}for(let Se=0;Se<T.length;Se++){let Fe=M[Se],Ae=T[Se];Fe!==null&&Ae!==void 0&&Ae.update(Fe,oe,c||s)}ne&&ne(q,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),h=null}let pe=new Py;pe.setAnimationLoop(_e),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}},CC=new Ft,zy=new at;zy.set(-1,0,0,0,1,0,0,0,1);IC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;_s=class{constructor(e={}){let{canvas:t=jv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;let _=p,g=new Set([Bu,Uu,Nu]),m=new Set([Ln,di,vs,ga,ku,Du]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,W=null,E=null,P=null,A=null;this._outputColorSpace=wn;let U=0,B=0,O=null,F=-1,G=null,ne=new Dt,_e=new Dt,pe=null,q=new ut(0),oe=0,Se=t.width,Fe=t.height,Ae=1,Ge=null,st=null,Xe=new Dt(0,0,Se,Fe),$e=new Dt(0,0,Se,Fe),lt=!1,ee=new Tr,Me=new au,he=!1,ke=!1,Ce=new Ft,Ze=new V,ze=new Dt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function X(){return O===null?Ae:1}let L=i;function se(C,H){return t.getContext(C,H)}let ie,Ie,re,Re,Te,ve,I,w,Y,de,ae,we,Pe,te,z,$,me,k,Z,K,le,ge,be;try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ye,!1),L===null){let H="webgl2";if(L=se(H,C),L===null)throw se(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),tt("WebGLRenderer: "+C.message),C}function Ve(){ie=new H2(L),ie.init(),le=new AC(L,ie),Ie=new L2(L,ie,e,le),re=new MC(L,ie),Ie.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),E=L.createFramebuffer(),P=L.createFramebuffer(),A=L.createFramebuffer(),Re=new X2(L),Te=new cC,ve=new wC(L,ie,re,Te,Ie,le,Re),I=new G2(R),w=new qw(L),ge=new P2(L,w),Y=new W2(L,w,Re,ge),de=new Z2(L,Y,w,ge,Re),k=new Y2(L,Ie,ve),z=new k2(Te),ae=new lC(R,I,ie,Ie,ge,z),we=new RC(R,Te),Pe=new dC,te=new xC(ie),me=new R2(R,I,re,de,h,l),$=new SC(R,de,Ie),be=new PC(L,Re,Ie,re),Z=new I2(L,ie,Re),K=new q2(L,ie,Re),Re.programs=ae.programs,R.capabilities=Ie,R.extensions=ie,R.properties=Te,R.renderLists=Pe,R.shadowMap=$,R.state=re,R.info=Re}_!==Ln&&(D=new J2(_,t.width,t.height,o,r,a));let ce=new Dp(R,L);this.xr=ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(C){C===void 0||C===Ae||(Ae=C,this.setSize(Se,Fe,!1))},this.getSize=function(C){return C.set(Se,Fe)},this.setSize=function(C,H,Q=!0){if(ce.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=C,Fe=H,t.width=Math.floor(C*Ae),t.height=Math.floor(H*Ae),Q===!0&&(t.style.width=C+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Se*Ae,Fe*Ae).floor()},this.setDrawingBufferSize=function(C,H,Q){Se=C,Fe=H,Ae=Q,t.width=Math.floor(C*Q),t.height=Math.floor(H*Q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(_===Ln){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ne)},this.getViewport=function(C){return C.copy(Xe)},this.setViewport=function(C,H,Q,j){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,H,Q,j),re.viewport(ne.copy(Xe).multiplyScalar(X()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,H,Q,j){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,H,Q,j),re.scissor(_e.copy($e).multiplyScalar(X()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(C){re.setScissorTest(lt=C)},this.setOpaqueSort=function(C){Ge=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Q=!0){let j=0;if(C){let J=!1;if(O!==null){let De=O.texture.format;J=g.has(De)}if(J){let De=O.texture.type,He=m.has(De),Ne=me.getClearColor(),Be=me.getClearAlpha(),je=Ne.r,rt=Ne.g,gt=Ne.b;He?(v[0]=je,v[1]=rt,v[2]=gt,v[3]=Be,L.clearBufferuiv(L.COLOR,0,v)):(y[0]=je,y[1]=rt,y[2]=gt,y[3]=Be,L.clearBufferiv(L.COLOR,0,y))}else j|=L.COLOR_BUFFER_BIT}H&&(j|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),D!==null&&D.dispose(),me.dispose(),Pe.dispose(),te.dispose(),ve.dispose(),Te.dispose(),I.dispose(),de.dispose(),Y.dispose(),ge.dispose(),be.dispose(),ae.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Vr),ce.removeEventListener("sessionend",El),_i.stop()};function Ke(C){C.preventDefault(),mp("WebGLRenderer: Context Lost."),N=!0}function Le(){mp("WebGLRenderer: Context Restored."),N=!1;let C=Re.autoReset,H=$.enabled,Q=$.autoUpdate,j=$.needsUpdate,J=$.type;Ve(),Re.autoReset=C,$.enabled=H,$.autoUpdate=Q,$.needsUpdate=j,$.type=J}function ye(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qe(C){let H=C.target;H.removeEventListener("dispose",qe),Qe(H)}function Qe(C){St(C),Te.remove(C)}function St(C){let H=Te.get(C).programs;H!==void 0&&(H.forEach(function(Q){ae.releaseProgram(Q)}),(C.isShaderMaterial||C.isNodeMaterial)&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Q,j,J,De){H===null&&(H=et);let He=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ne=sb(C,H,Q,j,J);re.setMaterial(j,He);let Be=Q.index,je=1;if(j.wireframe===!0){if(Be=Y.getWireframeAttribute(Q),Be===void 0)return;je=2}let rt=Q.drawRange,gt=Q.attributes.position,Ye=rt.start*je,mt=(rt.start+rt.count)*je;De!==null&&(Ye=Math.max(Ye,De.start*je),mt=Math.min(mt,(De.start+De.count)*je)),Be!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Be.count)):gt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,gt.count));let Xt=mt-Ye;if(Xt<0||Xt===1/0)return;ge.setup(J,j,Ne,Q,Be);let Bt,kt=Z;if(Be!==null&&(Bt=w.get(Be),kt=K,kt.setIndex(Bt)),J.isMesh)j.wireframe===!0?(re.setLineWidth(j.wireframeLinewidth*X()),kt.setMode(L.LINES)):kt.setMode(L.TRIANGLES);else if(J.isLine){let cn=j.linewidth;cn===void 0&&(cn=1),re.setLineWidth(cn*X()),J.isLineSegments?kt.setMode(L.LINES):J.isLineLoop?kt.setMode(L.LINE_LOOP):kt.setMode(L.LINE_STRIP)}else J.isPoints?kt.setMode(L.POINTS):J.isSprite&&kt.setMode(L.TRIANGLES);if(J.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))kt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let cn=J._multiDrawStarts,We=J._multiDrawCounts,Sn=J._multiDrawCount,Tt=Be?w.get(Be).bytesPerElement:1,Gr=Te.get(j).currentProgram.getUniforms();for(let un=0;un<Sn;un++)Gr.setValue(L,"_gl_DrawID",un),kt.render(cn[un]/Tt,We[un])}else if(J.isInstancedMesh)kt.renderInstances(Ye,Xt,J.count);else if(Q.isInstancedBufferGeometry){let cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,cn);kt.renderInstances(Ye,Xt,We)}else kt.render(Ye,Xt)};function qt(C,H,Q,j){W!==null&&C.isNodeMaterial&&W.setObject(j,C),he===!0&&z.setState(C,Q,!1),C.transparent===!0&&C.side===ki&&C.forceSinglePass===!1?(C.side=En,C.needsUpdate=!0,Os(C,H,j),C.side=kr,C.needsUpdate=!0,Os(C,H,j),C.side=ki):Os(C,H,j)}this.compile=function(C,H,Q=null){Q===null&&(Q=C),W!==null&&W.renderStart(C,H,Q),M=te.get(Q),M.init(H),S.push(M),Q.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),C!==Q&&C.traverseVisible(function(J){J.isLight&&J.layers.test(H.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),W!==null&&W.updateLights(M.state.lightsArray),ke=this.localClippingEnabled,he=z.init(this.clippingPlanes,ke),he===!0&&z.setGlobalState(this.clippingPlanes,H),W!==null&&$.render(M.state.shadowsArray,Q,H);let j=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let De=J.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Ne=De[He];qt(Ne,Q,H,J),j.add(Ne)}else qt(De,Q,H,J),j.add(De)}),M=S.pop(),W!==null&&W.renderEnd(),j},this.compileAsync=function(C,H,Q=null){let j=this.compile(C,H,Q);return new Promise(J=>{function De(){if(j.forEach(function(He){let Be=Te.get(He).currentProgram;(Be===void 0||Be.isReady())&&j.delete(He)}),j.size===0){J(C);return}setTimeout(De,10)}ie.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ln=null;function Cn(C){ln&&ln(C)}function Vr(){_i.stop()}function El(){_i.start()}let _i=new Py;_i.setAnimationLoop(Cn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(C){ln=C,ce.setAnimationLoop(C),C===null?_i.stop():_i.start()},ce.addEventListener("sessionstart",Vr),ce.addEventListener("sessionend",El),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;W!==null&&W.renderStart(C,H);let Q=ce.enabled===!0&&ce.isPresenting===!0,j=D!==null&&(O===null||Q)&&D.begin(R,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,H,O),M=te.get(C,S.length),M.init(H),M.state.textureUnits=ve.getTextureUnits(),S.push(M),Ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Me.setFromArrayCamera(H):ee.setFromProjectionMatrix(Ce,$n,H.reversedDepth),ke=this.localClippingEnabled,he=z.init(this.clippingPlanes,ke),T=Pe.get(C,x.length),T.init(),x.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&Fs(He,H,-1/0,R.sortObjects)}Fs(C,H,0,R.sortObjects),T.finish(),W!==null&&W.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(Ge,st),dt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,dt&&me.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),he===!0&&z.beginShadows();let J=M.state.shadowsArray;if($.render(J,C,H),he===!0&&z.endShadows(),(j&&D.hasRenderPass())===!1){let He=T.opaque,Ne=T.transmissive;if(M.setupLights(),H.isArrayCamera){let Be=H.cameras;if(Ne.length>0)for(let je=0,rt=Be.length;je<rt;je++){let gt=Be[je];rg(He,Ne,C,gt)}dt&&me.render(C);for(let je=0,rt=Be.length;je<rt;je++){let gt=Be[je];ig(T,C,gt,gt.viewport)}}else Ne.length>0&&rg(He,Ne,C,H),dt&&me.render(C),ig(T,C,H)}O!==null&&B===0&&(ve.updateMultisampleRenderTarget(O),ve.updateRenderTargetMipmap(O)),j&&D.end(R),C.isScene===!0&&C.onAfterRender(R,C,H),ge.resetDefaultState(),F=-1,G=null,S.pop(),S.length>0?(M=S[S.length-1],ve.setTextureUnits(M.state.textureUnits),he===!0&&z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,W!==null&&W.renderEnd()};function Fs(C,H,Q,j){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let He=H.isArrayCamera?Me:ee;if(!C.frustumCulled||C.intersectsFrustum(He)){j&&ze.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ce);let Ne=de.update(C),Be=C.material;Be.visible&&T.push(C,Ne,Be,Q,ze.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let He=H.isArrayCamera?Me:ee;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ne=de.update(C),Be=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ze.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ze.copy(Ne.boundingSphere.center)),ze.applyMatrix4(C.matrixWorld).applyMatrix4(Ce)),Array.isArray(Be)){let je=Ne.groups;for(let rt=0,gt=je.length;rt<gt;rt++){let Ye=je[rt],mt=Be[Ye.materialIndex];mt&&mt.visible&&T.push(C,Ne,mt,Q,ze.z,Ye,H)}}else Be.visible&&T.push(C,Ne,Be,Q,ze.z,null,H)}}}let De=C.children;for(let He=0,Ne=De.length;He<Ne;He++)Fs(De[He],H,Q,j)}function ig(C,H,Q,j){let{opaque:J,transmissive:De,transparent:He}=C;M.setupLightsView(Q),he===!0&&z.setGlobalState(R.clippingPlanes,Q),j&&re.viewport(ne.copy(j)),J.length>0&&Cl(J,H,Q),De.length>0&&Cl(De,H,Q),He.length>0&&Cl(He,H,Q),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function rg(C,H,Q,j){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Ye=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Vn(1,1,{generateMipmaps:!0,type:Ye?fi:Ln,minFilter:ma,samples:Math.max(4,Ie.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let De=M.state.transmissionRenderTarget[j.id],He=j.viewport||ne;De.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Ne=R.getRenderTarget(),Be=R.getActiveCubeFace(),je=R.getActiveMipmapLevel();R.setRenderTarget(De),R.getClearColor(q),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),dt&&me.render(Q);let rt=R.toneMapping;R.toneMapping=Di;let gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),he===!0&&z.setGlobalState(R.clippingPlanes,j),Cl(C,Q,j),ve.updateMultisampleRenderTarget(De),ve.updateRenderTargetMipmap(De),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Xt=H.length;mt<Xt;mt++){let Bt=H[mt],{object:kt,geometry:cn,material:We,group:Sn}=Bt;if(We.side===ki&&kt.layers.test(j.layers)){let Tt=We.side;We.side=En,We.needsUpdate=!0,ag(kt,Q,j,cn,We,Sn),We.side=Tt,We.needsUpdate=!0,Ye=!0}}Ye===!0&&(ve.updateMultisampleRenderTarget(De),ve.updateRenderTargetMipmap(De))}R.setRenderTarget(Ne,Be,je),R.setClearColor(q,oe),gt!==void 0&&(j.viewport=gt),R.toneMapping=rt}function Cl(C,H,Q){let j=H.isScene===!0?H.overrideMaterial:null;for(let J=0,De=C.length;J<De;J++){let He=C[J],{object:Ne,geometry:Be,group:je}=He,rt=He.material;rt.allowOverride===!0&&j!==null&&(rt=j),Ne.layers.test(Q.layers)&&ag(Ne,H,Q,Be,rt,je)}}function ag(C,H,Q,j,J,De){W!==null&&J.isNodeMaterial&&W.setObject(C,J),C.onBeforeRender(R,H,Q,j,J,De),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(R,H,Q,j,C,De),J.transparent===!0&&J.side===ki&&J.forceSinglePass===!1?(J.side=En,J.needsUpdate=!0,R.renderBufferDirect(Q,H,j,J,C,De),J.side=kr,J.needsUpdate=!0,R.renderBufferDirect(Q,H,j,J,C,De),J.side=ki):R.renderBufferDirect(Q,H,j,J,C,De),C.onAfterRender(R,H,Q,j,J,De)}function sg(C){let H=0;for(let Q of C)Q.texture!==null&&H++;return H}function Os(C,H,Q){H.isScene!==!0&&(H=et);let j=Te.get(C),J=M.state.lights,De=M.state.shadowsArray,He=J.state.version,Ne=ae.getParameters(C,J.state,De,H,Q,M.state.lightProbeGridArray),Be=ae.getProgramCacheKey(Ne),je=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;let rt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=I.get(C.envMap||j.environment,rt),j.envMapRotation=j.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",qe),je=new Map,j.programs=je,j.programVariants=new Map);let gt=je.get(Be);if(gt!==void 0){if(j.currentProgram===gt&&j.lightsStateVersion===He)return lg(C,Ne),gt}else Ne.uniforms=ae.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,Q,Ne),C.onBeforeCompile(Ne,R),gt=ae.acquireProgram(Ne,Be),je.set(Be,gt),j.uniforms=Ne.uniforms;let Ye=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=z.uniform),lg(C,Ne),j.needsLights=lb(C),j.lightsStateVersion=He,j.needsLights&&(Ye.ambientLightColor.value=J.state.ambient,Ye.sunLights.value=J.state.sun,Ye.sunLightShadows.value=J.state.sunShadow,Ye.directionalLights.value=J.state.directional,Ye.directionalLightShadows.value=J.state.directionalShadow,Ye.spotLights.value=J.state.spot,Ye.spotLightShadows.value=J.state.spotShadow,Ye.rectAreaLights.value=J.state.rectArea,Ye.ltc_1.value=J.state.rectAreaLTC1,Ye.ltc_2.value=J.state.rectAreaLTC2,Ye.pointLights.value=J.state.point,Ye.pointLightShadows.value=J.state.pointShadow,Ye.hemisphereLights.value=J.state.hemi,Ye.sunShadowMatrix.value=J.state.sunShadowMatrix,Ye.sunShadowCascade.value=J.state.sunShadowCascade,Ye.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ye.spotLightMatrix.value=J.state.spotLightMatrix,Ye.spotLightMap.value=J.state.spotLightMap,Ye.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=sg(M.state.lightProbeGridArray),j.currentProgram=gt,j.uniformsList=null,gt}function ab(C,H,Q,j,J){let De=Te.get(C),He=De.currentProgram.id+","+j+","+J,Ne=De.programVariants.get(He);return Ne===void 0?(Ne=Os(C,H,Q),De.programVariants.set(He,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=j,De.toneMapping=J),Ne}function og(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=ys.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function lg(C,H){let Q=Te.get(C);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function sb(C,H,Q,j,J){H.isScene!==!0&&(H=et),ve.resetTextureUnits();let De=H.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,Ne=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:vt.workingColorSpace,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,je=I.get(j.envMap||He,Be),rt=j.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,gt=!!Q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ye=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,Xt=!!Q.morphAttributes.color,Bt=Di;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Bt=R.toneMapping);let kt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,cn=kt!==void 0?kt.length:0,We=Te.get(j),Sn=M.state.lights;if(he===!0&&(ke===!0||C!==G)){let Ot=C===G&&j.id===F;z.setState(j,C,Ot)}let Tt=!1,Gr=!1;j.version===We.__version?We.needsLights&&We.lightsStateVersion!==Sn.state.version||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==je||j.fog===!0&&We.fog!==De||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==z.numPlanes||We.numIntersection!==z.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==gt||We.morphTargets!==Ye||We.morphNormals!==mt||We.morphColors!==Xt||We.morphTargetsCount!==cn||We.numLightProbeGrids!==sg(M.state.lightProbeGridArray)?Tt=!0:(We.outputColorSpace!==Ne||We.toneMapping!==Bt)&&(Gr=!0):(Tt=!0,We.__version=j.version);let un=We.currentProgram;(Tt===!0||Gr===!0)&&(un=Gr===!0?ab(j,H,J,Ne,Bt):Os(j,H,J),W&&j.isNodeMaterial&&W.onUpdateProgram(j,un,We));let Rl=!1,mr=!1,Hr=!1,Mt=un.getUniforms(),rn=We.uniforms;if(re.useProgram(un.program)&&(Rl=!0,mr=!0,Hr=!0),j.id!==F&&(F=j.id,mr=!0),Rl||G!==C){re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(L,"projectionMatrix",C.projectionMatrix),Mt.setValue(L,"viewMatrix",C.matrixWorldInverse);let Kt=Mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(L,Ze.setFromMatrixPosition(C.matrixWorld)),Ie.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,mr=!0,Hr=!0)}if(We.needsLights&&(Sn.state.sunShadowMap.length>0&&Mt.setValue(L,"sunShadowMap",Sn.state.sunShadowMap,ve),Sn.state.directionalShadowMap.length>0&&Mt.setValue(L,"directionalShadowMap",Sn.state.directionalShadowMap,ve),Sn.state.spotShadowMap.length>0&&Mt.setValue(L,"spotShadowMap",Sn.state.spotShadowMap,ve),Sn.state.pointShadowMap.length>0&&Mt.setValue(L,"pointShadowMap",Sn.state.pointShadowMap,ve)),J.isSkinnedMesh){Mt.setOptional(L,J,"bindMatrix"),Mt.setOptional(L,J,"bindMatrixInverse");let Ot=J.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Mt.setValue(L,"boneTexture",Ot.boneTexture,ve))}J.isBatchedMesh&&(Mt.setOptional(L,J,"batchingTexture"),Mt.setValue(L,"batchingTexture",J._matricesTexture,ve),Mt.setOptional(L,J,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",J._indirectTexture,ve),Mt.setOptional(L,J,"batchingColorTexture"),J._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",J._colorsTexture,ve));let ri=Q.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&k.update(J,Q,un),(mr||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Mt.setValue(L,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(rn.envMapIntensity.value=H.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=LC()),mr){if(Mt.setValue(L,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&ob(rn,Hr),De&&j.fog===!0&&we.refreshFogUniforms(rn,De),we.refreshMaterialUniforms(rn,j,Ae,Fe,M.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){let Ot=b,Kt=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Ot.textures[Kt]=bi.texture,Ot.min[Kt]=bi.boundingBox.min,Ot.max[Kt]=bi.boundingBox.max,Ot.resolution[Kt]=bi.resolution,Ot.intensity[Kt]=bi.intensity,Kt++);for(let bi in Ot)Ot[bi].length=Kt;rn.probesSH.value=Ot.textures,rn.probesMin.value=Ot.min,rn.probesMax.value=Ot.max,rn.probesResolution.value=Ot.resolution,rn.probesIntensity.value=Ot.intensity}ys.upload(L,og(We),rn,ve)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ys.upload(L,og(We),rn,ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Mt.setValue(L,"center",J.center),Mt.setValue(L,"modelViewMatrix",J.modelViewMatrix),Mt.setValue(L,"normalMatrix",J.normalMatrix),Mt.setValue(L,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let Ot=j.uniformsGroups;for(let Kt=0,bi=Ot.length;Kt<bi;Kt++){let ug=Ot[Kt];be.update(ug,un),be.bind(ug,un)}}return un}function ob(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function lb(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,H,Q){let j=Te.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Te.get(C.texture).__webglTexture=H,Te.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let Q=Te.get(C);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,Q=0){O=C,U=H,B=Q;let j=null,J=!1,De=!1;if(C){let Ne=Te.get(C);if(Ne.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(L.FRAMEBUFFER,Ne.__webglFramebuffer),ne.copy(C.viewport),_e.copy(C.scissor),pe=C.scissorTest,re.viewport(ne),re.scissor(_e),re.setScissorTest(pe),F=-1;return}else if(Ne.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(Ne.__hasExternalTextures)ve.rebindTextures(C,Te.get(C.texture).__webglTexture,Te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let rt=C.depthTexture;if(Ne.__boundDepthTexture!==rt){if(rt!==null&&Te.has(rt)&&(C.width!==rt.image.width||C.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(De=!0);let je=Te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[H])?j=je[H][Q]:j=je[H],J=!0):C.samples>0&&ve.useMultisampledRTT(C)===!1?j=Te.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?j=je[Q]:j=je,ne.copy(C.viewport),_e.copy(C.scissor),pe=C.scissorTest}else ne.copy(Xe).multiplyScalar(Ae).round(),_e.copy($e).multiplyScalar(Ae).round(),pe=lt;if(Q!==0&&(j=E),re.bindFramebuffer(L.FRAMEBUFFER,j)&&re.drawBuffers(C,j),re.viewport(ne),re.scissor(_e),re.setScissorTest(pe),J){let Ne=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,Q)}else if(De){let Ne=H;for(let Be=0;Be<C.textures.length;Be++){let je=Te.get(C.textures[Be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Be,je.__webglTexture,Q,Ne)}}else if(C!==null&&Q!==0){let Ne=Te.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,Q)}F=-1};function cg(C){let H=Te.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=Ie.textureFormatReadable(C.format),H.__typeReadable=Ie.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,Q,j,J,De,He,Ne=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be){let je=re.getBoundFramebuffer(L.READ_FRAMEBUFFER);re.bindFramebuffer(L.READ_FRAMEBUFFER,Be);try{let rt=C.textures[Ne],gt=rt.format,Ye=rt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne);let mt=cg(rt);if(mt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-j&&Q>=0&&Q<=C.height-J&&L.readPixels(H,Q,j,J,le.convert(gt),le.convert(Ye),De)}finally{re.bindFramebuffer(L.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,H,Q,j,J,De,He,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Be=Be[He]),Array.isArray(Be)&&(Be=Be[0]),Be)if(H>=0&&H<=C.width-j&&Q>=0&&Q<=C.height-J){let je=re.getBoundFramebuffer(L.READ_FRAMEBUFFER);re.bindFramebuffer(L.READ_FRAMEBUFFER,Be);let rt=C.textures[Ne],gt=rt.format,Ye=rt.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ne);let mt=cg(rt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),L.readPixels(H,Q,j,J,le.convert(gt),le.convert(Ye),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(L.READ_FRAMEBUFFER,je);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $v(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Xt),L.deleteSync(Bt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Q=0){let j=Math.pow(2,-Q),J=Math.floor(C.image.width*j),De=Math.floor(C.image.height*j),He=H!==null?H.x:0,Ne=H!==null?H.y:0;ve.setTexture2D(C,0),re.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,He,Ne,J,De),re.unbindTexture()},this.copyTextureToTexture=function(C,H,Q=null,j=null,J=0,De=0){let He,Ne,Be,je,rt,gt,Ye,mt,Xt,Bt=C.isCompressedTexture?C.mipmaps[De]:C.image;if(Q!==null)He=Q.max.x-Q.min.x,Ne=Q.max.y-Q.min.y,Be=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,rt=Q.min.y,gt=Q.isBox3?Q.min.z:0;else{let Mt=Math.pow(2,-J);He=Math.floor(C.width*Mt),Ne=Math.floor(C.height*Mt),C.isDataArrayTexture?Be=Bt.depth:C.isData3DTexture?Be=Math.floor(Bt.depth*Mt):Be=1,je=0,rt=0,gt=0}j!==null?(Ye=j.x,mt=j.y,Xt=j.z):(Ye=0,mt=0,Xt=0);let kt=le.convert(H.format),cn=le.convert(H.type),We;H.isData3DTexture?(ve.setTexture3D(H,0),We=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ve.setTexture2DArray(H,0),We=L.TEXTURE_2D_ARRAY):(ve.setTexture2D(H,0),We=L.TEXTURE_2D),re.activeTexture(L.TEXTURE0),re.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),re.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),re.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let Sn=re.getParameter(L.UNPACK_ROW_LENGTH),Tt=re.getParameter(L.UNPACK_IMAGE_HEIGHT),Gr=re.getParameter(L.UNPACK_SKIP_PIXELS),un=re.getParameter(L.UNPACK_SKIP_ROWS),Rl=re.getParameter(L.UNPACK_SKIP_IMAGES);re.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),re.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),re.pixelStorei(L.UNPACK_SKIP_PIXELS,je),re.pixelStorei(L.UNPACK_SKIP_ROWS,rt),re.pixelStorei(L.UNPACK_SKIP_IMAGES,gt);let mr=C.isDataArrayTexture||C.isData3DTexture,Hr=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Mt=Te.get(C),rn=Te.get(H),ri=Te.get(Mt.__renderTarget),Ot=Te.get(rn.__renderTarget);re.bindFramebuffer(L.READ_FRAMEBUFFER,ri.__webglFramebuffer),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Kt=0;Kt<Be;Kt++)mr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(C).__webglTexture,J,gt+Kt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,De,Xt+Kt)),L.blitFramebuffer(je,rt,je+He,rt+Ne,Ye,mt,Ye+He,mt+Ne,L.DEPTH_BUFFER_BIT,L.NEAREST);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Te.has(C)){let Mt=Te.get(C),rn=Te.get(H);re.bindFramebuffer(L.READ_FRAMEBUFFER,P),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let ri=0;ri<Be;ri++)mr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.__webglTexture,J,gt+ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,J),Hr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rn.__webglTexture,De,Xt+ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rn.__webglTexture,De),J!==0?L.blitFramebuffer(je,rt,je+He,rt+Ne,Ye,mt,Ye+He,mt+Ne,L.COLOR_BUFFER_BIT,L.NEAREST):Hr?L.copyTexSubImage3D(We,De,Ye,mt,Xt+ri,je,rt,He,Ne):L.copyTexSubImage2D(We,De,Ye,mt,je,rt,He,Ne);re.bindFramebuffer(L.READ_FRAMEBUFFER,null),re.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Hr?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(We,De,Ye,mt,Xt,He,Ne,Be,kt,cn,Bt.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(We,De,Ye,mt,Xt,Bt.width,Bt.height,Be,kt,Bt.data):L.texSubImage3D(We,De,Ye,mt,Xt,He,Ne,Be,kt,cn,Bt):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,De,Ye,mt,He,Ne,kt,cn,Bt.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,De,Ye,mt,Bt.width,Bt.height,kt,Bt.data):L.texSubImage2D(L.TEXTURE_2D,De,Ye,mt,He,Ne,kt,cn,Bt);re.pixelStorei(L.UNPACK_ROW_LENGTH,Sn),re.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt),re.pixelStorei(L.UNPACK_SKIP_PIXELS,Gr),re.pixelStorei(L.UNPACK_SKIP_ROWS,un),re.pixelStorei(L.UNPACK_SKIP_IMAGES,Rl),De===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&L.generateMipmap(We),re.unbindTexture()},this.initRenderTarget=function(C){Te.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),re.unbindTexture()},this.resetState=function(){U=0,B=0,O=null,re.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}});function DC(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NC(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function UC(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wy),this.state=Ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function BC(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ir.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ct.DOLLY;break;case Ir.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}break;case Ir.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(Up)}function FC(n){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function OC(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(n.preventDefault(),this.dispatchEvent(Up),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wy))}function zC(n){this.enabled!==!1&&this._handleKeyDown(n)}function VC(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Lr.ROTATE:if(this.enableRotate===!1){this.state=Ct.NONE;break}this._handleTouchStartRotate(n),this.state=Ct.TOUCH_ROTATE;break;case Lr.PAN:if(this.enablePan===!1){this.state=Ct.NONE;break}this._handleTouchStartPan(n),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case Lr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ct.TOUCH_DOLLY_PAN;break;case Lr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(Up)}function GC(n){switch(this._trackPointer(n),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ct.NONE}}function HC(n){this.enabled!==!1&&n.preventDefault()}function WC(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qC(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gy,Up,Wy,Md,Hy,kC,nn,Dn,Ct,Np,wd,qy=fe(()=>{fl();Gy={type:"change"},Up={type:"start"},Wy={type:"end"},Md=new la,Hy=new On,kC=Math.cos(70*md.DEG2RAD),nn=new V,Dn=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Np=1e-6,wd=class extends Qo{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:Lr.ROTATE,TWO:Lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new zn,this._lastTargetPosition=new V,this._quat=new zn().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ms,this._sphericalDelta=new ms,this._scale=1,this._panOffset=new V,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new V,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NC.bind(this),this._onPointerDown=DC.bind(this),this._onPointerUp=UC.bind(this),this._onContextMenu=HC.bind(this),this._onMouseWheel=OC.bind(this),this._onKeyDown=zC.bind(this),this._onTouchStart=VC.bind(this),this._onTouchMove=GC.bind(this),this._onMouseDown=BC.bind(this),this._onMouseMove=FC.bind(this),this._interceptControlDown=WC.bind(this),this._interceptControlUp=qC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Gy),this.update(),this.state=Ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),r<-Math.PI?r+=Dn:r>Math.PI&&(r-=Dn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let o=nn.length();s=this._clampDistance(o*this._scale);let l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Md.origin.copy(this.object.position),Md.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Md.direction))<kC?this.object.lookAt(this.target):(Hy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Md.intersectPlane(Hy,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Np||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Np||this._lastTargetPosition.distanceToSquared(this.target)>Np?(this.dispatchEvent(Gy),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dn/60*this.autoRotateSpeed*e:Dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;nn.copy(r).sub(this.target);let a=nn.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});function Yy(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[h].length!==n[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.morphAttributes[h]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let h=0;h<p.count;++h)f.push(p.getX(h)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in a){let f=Xy(a[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in s){let f=s[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let _=0;_<s[u].length;++_)p.push(s[u][_][d]);let h=Xy(p);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}}return l}function Xy(n){let e,t,i,r=-1,a=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?kn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let s=new e(a),o=new Kn(s,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let h=0;h<t;h++){let _=u.getComponent(d,h);o.setComponent(d+f,h,_)}}else s.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}var XC,Ck,Zy=fe(()=>{fl();XC=new Float64Array(1),Ck=new Int32Array(XC.buffer)});function Bp(n,e){let t;try{t=new _s({alpha:!0,antialias:!0})}catch{return n.textContent="3D requires WebGL 2.",()=>{}}let i=Array.from(e).reduce((E,P)=>Math.imul(31,E)+P.codePointAt(0)>>>0,0),r=i%3,a=new sa,s=new mn(34,1,.1,100);t.setPixelRatio(Math.min(devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=fa,n.append(t.domElement);let o=new wd(s,t.domElement);o.enablePan=!1,o.minDistance=10,o.maxDistance=31,o.maxPolarAngle=1.55,o.minPolarAngle=.12,o.target.set(0,2.2,0),s.position.set(8.4,7.6,15.8),o.update(),o.saveState();let l=new Li({color:10473144,roughness:.63}),c=new Li({color:13172704,roughness:.51}),u=new Li({color:1256487,metalness:.4}),f=new Li({color:534816,metalness:.6,roughness:.15}),d=new or({color:4915097}),p=new Li({color:10007686,metalness:.45}),h=new or({color:3903604}),_=new or({color:16768931}),g=new Map;function m(E,P,A,U,B){g.has(P)||g.set(P,[]);let O=E.index?E.toNonIndexed():E;g.get(P).push(O.translate(A,U,B))}let v=(E,P,A,U,B,O,F)=>m(new Ii(P,A,U),E,B,O,F),y=(E,P,A,U,B,O,F,G=32)=>m(new Lo(P,A,U,G),E,B,O,F);v(u,10.7,.24,8.1,0,-.18,0),v(d,10.64,.026,8.04,0,-.05,0),v(u,10.5,.1,7.96,0,.01,0);for(let E=0;E<6;E++)v(E%2?l:c,8.6-E*.14,.105,6.8-E*.32,0,.11+E*.105,-.05-E*.08);v(l,7.56,3.27,4.04,0,2.32,-.53);for(let E=0;E<12;E++)v(p,7.58,.018,4.055,0,.82+E*.27,-.53);for(let E of[-1,1]){for(let P=0;P<4;P++){let A=-2.03+P*1.01;v(c,.17,2.51,.76,E*3.77,2.28,A),v(f,.21,2.32,.61,E*3.77,2.28,A);for(let U=0;U<5;U++)v(U%3?p:h,.23,.038,.6,E*3.77,1.5+U*.39,A);v(c,.26,2.92,.14,E*3.78,2.27,A-.48)}for(let P=1;P<=3;P++){let A=E*P*1.045;for(let U of[1.51,-2.57]){v(c,.93,2.44,.1,A,2.27,U),v(f,.78,2.29,.13,A,2.27,U),v(p,.035,2.3,.15,A,2.27,U);for(let B=0;B<4;B++)v(B===3?h:p,.78,.043,.16,A,1.44+B*.49,U)}}v(f,.53,2.16,.18,E*.28,1.8,1.59),v(p,.034,.7,.1,E*.09,1.7,1.71),v(c,.13,2.5,.34,E*.62,1.92,1.64)}if(v(u,1.49,.33,.5,0,3.06,1.65),v(d,1.46,.04,.5,0,2.9,1.66),r===2){for(let E=-6;E<=6;E++){let P=E*.57;v(f,.54,3.05,.07,P,2.24,2.13),v(p,.026,3.08,.08,P+.275,2.24,2.16);for(let A=0;A<3;A++)v(A===2&&E%2?_:h,.49,.77,.035,P,1.28+A*.94,2.18)}for(let E of[-1,1])v(c,.2,3.26,.4,E*3.78,2.31,2.08),v(u,.67,1.27,.15,E*.35,1.32,2.3),v(p,.024,.56,.03,E*.09,1.26,2.405),v(p,.09,1.65,.12,E*1,1.51,2.86);v(u,3.65,.12,1.1,0,2.28,2.77),v(d,3.65,.028,1.1,0,2.2,2.77)}else for(let E=0;E<6;E++){let P=(E-2.5)*1.36,A=2.04;v(c,.6,.17,.62,P,.79,A),y(l,.26,.31,.15,P,.94,A),y(c,.18,.225,2.44,P,2.21,A);for(let U=0;U<15;U++){let B=U*2*Math.PI/15;y(l,.014,.016,2.4,P+.195*Math.cos(B),2.23,A+.195*Math.sin(B),8)}for(let[U,B]of[[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])y(c,B,B,.085,P,U,A);v(l,.64,.17,.64,P,3.7,A)}for(let[E,P,A,U]of[[3.86,7.95,.2,c],[4.02,8.15,.12,p],[4.27,7.95,.43,u],[4.54,8.24,.14,c],[4.66,8.45,.12,l]])v(U,P,A,5.35,0,E,-.15);for(let E=-16;E<=16;E++)v(c,.14,.13,.15,E*.24,4.52,2.55);if(v(d,7.96,.031,.04,0,4.1,2.54),r){let E=5+i%5;o.target.y=3.9+(E-5)*.23,s.position.set(10,9.7,19+(E-5)*.8),o.update(),o.saveState();for(let P=0;P<E;P++){let A=r===1?Math.floor(P/3)*.68:P*.09,U=7.4-A*2,B=4.55-A*.84,O=5+P*.56;v(f,U,.55,B,0,O,-.15),v(r===1?c:u,U+.11,.08,B+.12,0,O+.265,-.15);for(let F of[-1,1]){for(let G=0;G<12;G++){let ne=(G-5.5)*U/12;v((i+13*P+G*G+F*G)%7<2?_:(G+P)%3?h:f,U/12-.085,.32,.02,ne,O,F*(B/2)-.15),v(r===1?l:u,.047,.55,.09,ne-U/24,O,F*B/2-.15)}for(let G=0;G<8;G++)v((i+7*G+P)%5?h:_,.02,.34,B/8-.064,F*U/2,O,(G-3.5)*B/8-.15)}(P===E-1||r===1&&P%3===2)&&v(d,U+.12,.035,B+.13,0,O+.32,-.15)}v(u,2.7,.52,1.8,0,5+E*.56,-.15),y(p,.02,.06,1.08,.96,5.74+E*.56,-.3),y(d,.05,.05,.1,.96,6.28+E*.56,-.3)}else{let E=(P,A,U,B,O,F)=>{let G=new us;G.moveTo(-P/2,0),G.lineTo(P/2,0),G.lineTo(0,A),G.closePath(),m(new Vo(G,{depth:U,bevelEnabled:!1}),F,0,B,O)};E(8.35,1.34,5.43,4.71,-2.86,l),E(7.37,1.12,.05,4.76,2.57,u),E(6.75,.97,.04,4.78,2.62,p),E(6.34,.86,.03,4.79,2.66,u);for(let P of[-1,1]){m(new Ii(4.55,.14,5.66).rotateZ(-P*.316),c,P*2.11,5.39,-.15),m(new Ii(4.48,.035,.05).rotateZ(-P*.316),d,P*2.11,5.39,2.69);for(let A=0;A<3;A++){let U=P*4.65,B=A*2.45-2.4;y(u,.33,.27,.22,U,.17,B),y(p,.05,.055,.6,U,.55,B);for(let O=0;O<3;O++)y(u,0,.43-O*.09,.82,U,.92+O*.32,B,9)}for(let A=0;A<4;A++){let U=P*(1.9+A*.87);y(u,.073,.085,.42,U,.28,3.62),y(d,.07,.07,.09,U,.5,3.62)}}m(new Wo(.27,.026,10,48),d,0,5.14,2.72);for(let P=-1;P<=1;P++)v(d,.044,P===0?.34:.21,.035,P*.106,5.14,2.73)}for(let E of[-1,1])for(let P of[-2.8,-1,.85,2.6]){let A=E*4.78;v(l,.54,.19,.56,A,.16,P),y(p,.045,.064,.48,A,.45,P,8),m(new Go(.375,1).scale(1,1.6,1),u,A,.98,P)}for(let E of[-1,1]){v(u,15,.09,2,0,-.25,E*5.11),v(u,2,.09,8.2,E*6.45,-.25,0);for(let P=-5;P<=5;P++)v(l,.56,.012,.036,P*1.35,-.198,E*5.11);for(let P=0;P<6;P++)v(c,.65,.01,.13,E*4.82,-.195,4.4+P*.28);for(let P=-1;P<=1;P++){let A=E*5.05,U=P*3.65;y(p,.023,.042,1.6,A,.8,U,8),v(_,.21,.11,.21,A,1.62,U),v(u,.25,.05,.25,A,1.71,U)}v(l,.95,.22,.41,E*2.9,-.07,E*5.54),v(f,.57,.17,.37,E*2.9,.12,E*5.54);for(let P of[-.12,.12])v(_,.03,.062,.09,E*3.38,-.02,E*5.54+P)}for(let[E,P]of g){let A=new xn(Yy(P),E);A.receiveShadow=!0,A.castShadow=!E.isMeshBasicMaterial,a.add(A),P.forEach(U=>U.dispose())}let b=document.createElement("canvas");b.width=1536,b.height=96;let T=b.getContext("2d");T.fillStyle="#daffdf",T.textAlign="center",T.font="bold 69px Georgia",T.fillText(e.toUpperCase(),768,73,1470);let M=new ca(b);M.colorSpace=wn;let x=new xn(new Er(6.8,.4),new or({map:M,transparent:!0}));x.position.set(0,4.29,2.56),a.add(x);let S=new Ko(42,70,2399587,1393202);S.position.y=-.33,a.add(S),a.fog=new To(200713,.026),a.add(new Yo(13303774,1389861,1.4));for(let[E,P,A,U,B]of[[-6,10,6,14155754,2.2],[5,3,-3,3276695,2.3]]){let O=new $o(U,B);O.position.set(E,P,A),E<0&&(O.castShadow=!0,O.shadow.mapSize.set(1024,1024),Object.assign(O.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40}),O.shadow.normalBias=.025),a.add(O)}let D=new xn(new Er(15,12.4),new Li({color:1257255,roughness:.85}));D.rotation.x=-Math.PI/2,D.position.y=-.31,D.receiveShadow=!0,a.add(D);for(let E of[-4.9,4.9]){let P=new Jo(16768416,4,4);P.position.set(E,1.52,3.5),a.add(P)}let R=()=>t.render(a,s);o.addEventListener("change",R);let N=new ResizeObserver(()=>{n.clientWidth&&(s.aspect=n.clientWidth/n.clientHeight,s.updateProjectionMatrix(),t.setSize(n.clientWidth,n.clientHeight),R())});N.observe(n);let W=E=>{if(E==="reset")return o.reset();let P=s.position.clone().sub(o.target);E==="left"||E==="right"?P.applyAxisAngle(new V(0,1,0),E==="left"?-.27:.27):P.multiplyScalar(E==="in"?.84:1.18),s.position.copy(P.add(o.target)),o.update()};return n.parentElement.querySelectorAll("[data-bank]").forEach(E=>E.onclick=()=>W(E.dataset.bank)),n.onkeydown=E=>{let P={ArrowLeft:"left",ArrowRight:"right","+":"in","-":"out",Home:"reset"}[E.key];P&&(E.preventDefault(),W(P))},()=>{N.disconnect(),o.dispose(),a.traverse(E=>{E.geometry?.dispose(),E.material?.dispose()}),M.dispose(),t.dispose(),t.forceContextLoss()}}var jy=fe(()=>{fl();qy();Zy()});async function Jy(n,e,t,i){let r=await fetch("/world.json").then(z=>z.json()),a=ro(r,r.objects.countries).features,s=matchMedia("(prefers-reduced-motion: reduce)"),o=s.matches,l=innerWidth<650?2048:4096,c=document.createElement("canvas");c.width=l,c.height=l/2;let u=c.getContext("2d",{willReadFrequently:!0}),f=no(U0().scale(l/(2*Math.PI)).translate([l/2,l/4]),u),d=Object.keys(e),p=Object.fromEntries(d.map(z=>[e[z][2],z])),h={};a.forEach(z=>{let $=p[z.id]||{Kosovo:"XK",France:"FR",Norway:"NO"}[z.properties.name];$&&(h[$]=z,u.fillStyle="rgb("+(d.indexOf($)+1)+",0,0)",u.beginPath(),f(z),u.fill())});let _=c.cloneNode(),g=_.getContext("2d"),m=no(f.projection(),g),v=new ca(_),y=!0,b="";function T(z,$={}){let me=[y,z,y?d.map(k=>Fp($[k])).join(""):""].join(":");if(me!==b){b=me,g.fillStyle="#000",g.fillRect(0,0,l,l/2);for(let[k,Z]of Object.entries(h)){let K=y?Math.round(255*Fp($[k])/4):k===z?128:0;g.beginPath(),m(Z),g.fillStyle="rgb(255,0,"+K+")",g.fill(),g.strokeStyle="rgb(255,153,"+(y?K:0)+")",g.lineWidth=l/5700,g.stroke()}h[z]&&(g.beginPath(),m(h[z]),g.lineWidth=3,g.strokeStyle=y?"rgb(255,255,"+Math.round(255*Fp($[z])/4)+")":"#ffffff",g.stroke()),v.needsUpdate=!0}}T("");let M;try{M=new _s({alpha:!0,antialias:!0})}catch{return n.innerHTML='<button id="fallback">Browse countries \xB7 3D unavailable</button>',n.firstChild.onclick=()=>t("list"),()=>{}}let x=new sa,S=new da(-1,1,1,-1,.01,30);S.position.z=10;let D=new Xo,R=new Set,N=0,W=[],E="",P={reveal:{value:1},sunDir:{value:new V(1,0,0)},night:{value:D.load("/night.jpg",()=>Se=!0)},land:{value:v},heightMap:{value:D.load("/height.jpg",()=>Se=!0)},photo:{value:D.load("/earth.jpg",()=>Se=!0)},mode:{value:hl}},A=new Qn({uniforms:P,vertexShader:`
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
 if(mode==4.){
  float level=clamp(4.*m.b/max(m.r,.001),0.,4.);
  vec3 tint=mix(vec3(.035,.145,.118),vec3(.045,.56,.35),min(level,1.));
  tint=mix(tint,vec3(.58,.85,.23),clamp(level-1.,0.,1.));
  tint=mix(tint,vec3(1.,.69,.15),clamp(level-2.,0.,1.));
  tint=mix(tint,vec3(1.,.23,.095),clamp(level-3.,0.,1.));
  float shade=clamp(.74+.29*lum+.16*h+.56*relief+.10*N.z,.58,1.08);
  col=mix(vec3(.006,.041,.044),tint*shade,m.r);
  col=mix(col,vec3(.49,.99,.77),m.g*.5);
  col=mix(col,vec3(.93,1.,.85),smoothstep(.62,.96,m.g));
 }
 vec2 lines=v*vec2(24.,12.);
 vec2 q=abs(fract(lines+.5)-.5)/max(fwidth(lines),vec2(.00001));
 float wire=1.-smoothstep(.15,1.,min(q.x,q.y));
 if(mode==0.)col+=vec3(.01,.048,.045)*wire;
 if(mode==3.)col=vec3(.001,.024,.018)+vec3(.08,.74,.38)*(dots*fade*m.r*.7+wire*.36+m.r*.10);
 if(mode<3.)col+=vec3(.19,.43,.46)*sheen*(1.-m.r);
 if(mode!=4.)col+=m.g*vec3(.15,.56,.37)*(mode==2.?.22:1.)+m.b*vec3(.33,.6,.18);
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
 }`}),U=new xn(new Ho(1,192,128).rotateY(-Math.PI/2),A);x.add(U);let B=document.createElement("canvas"),O=B.getContext("2d");n.append(M.domElement,B);let F,G,ne,_e=23,pe=24,q=1,oe=[23,24,1],Se=!0,Fe={},Ae=new Set,Ge=!1,st="",Xe=!1,$e=[],lt=0,ee=n.closest("#hero"),Me=n.previousElementSibling,he=!o&&!ee.inert&&!ee.classList.contains("war"),ke=0,Ce=0,Ze=document.createElement("span");Ze.className="sunrise",Ze.setAttribute("aria-hidden","true");function ze(){he&&(he=!1,Se=!0,P.reveal.value=1,ee.classList.remove("revealing"),ee.style.removeProperty("--arrival"),Ze.remove(),F&&G&&Re(),document.removeEventListener("pointerdown",ze,!0),document.removeEventListener("keydown",ze,!0),document.removeEventListener("wheel",ze,!0))}he&&(ee.classList.add("revealing"),n.append(Ze),document.addEventListener("pointerdown",ze,!0),document.addEventListener("keydown",ze,!0),document.addEventListener("wheel",ze,{capture:!0,passive:!0}));let et=new Map;function dt({only:z,pins:$,reports:me=new Map}){for(let[k,Z]of me)$.set("@"+k,Z);Ge=z;for(let[k,Z]of et)$.has(k)||(Z.remove(),et.delete(k));for(let[k,Z]of $){let K=et.get(k);if(!K){K=document.createElement("button"),K.className="bankPin",K.dataset.country=k,K.hidden=!0,K.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>';let ge=k.startsWith("@");ge&&(K.dataset.country=k.slice(1),K.classList.add("reportPin"),K.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="2" fill="currentColor"/><path d="M6 6a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M3.5 3.5a9 9 0 0 0 0 13m13-13a9 9 0 0 1 0 13"/></svg>'),K.onclick=be=>{be.stopPropagation(),i(),t(ge?k.slice(1):k,ge?"reports":!0)};for(let be of["pointerdown","pointermove","pointerup","keydown"])K.addEventListener(be,Ve=>{Ve.stopPropagation(),i()});n.append(K),et.set(k,K)}let le=Z.split(" \xB7 ")[0].split(/ +/).filter(ge=>/^[A-Z]/.test(ge)).slice(0,2).map(ge=>ge[0]).join("");K.dataset.monogram=le||k,K.classList.toggle("fresh",Ae.has(k)),K.classList.toggle("burst",R.has(k)),K.setAttribute("aria-label",Z),K.dataset.hint=Z}}function X(){let z=[],$=new Set,me=F<450?12:14,k=$e.filter(Z=>et.has(Z[2])).reverse();for(let Z of et.keys())if(Z.startsWith("@")){let K=w(Z.slice(1)).applyQuaternion(U.quaternion);K.z>=.04&&k.push([F/2+K.x*ne*q,G/2-K.y*ne*q,Z])}for(let[Z,K,le]of k){if(Z<0||Z>F||K<0||K>G)continue;let ge=et.get(le),be=1/0,Ve,ce;for(let Ke of Ge?[0,29,45,61]:[24,34,45,58,74]){for(let Le=0;Le<(Ke?16:1);Le++){let ye=(Le-4)*Math.PI/8,qe=Z+Ke*Math.cos(ye),Qe=K+Ke*Math.sin(ye);if(qe<me+2||qe>F-me-2||Qe<G*.04+me||Qe>G*.96-me||Qe<64&&Math.abs(qe-F/2)<Math.min(195,F*.38)&&F>460||qe>F*.96-52&&Qe>G*.89-235&&Qe<G*.89+20||E&&q>2&&Math.abs(qe-F/2)<90&&Math.abs(Qe-G/2+46)<18||z.some(([qt,ln])=>(qt-qe)**2+(ln-Qe)**2<(me*2+3)**2))continue;let St=Ke+Le*.05;if(!Ge)for(let[qt,ln]of $e){let Cn=(qe-qt)**2+(Qe-ln)**2;Cn<(me+6)**2?St+=60:Cn<(me+9)**2&&(St+=8)}St<be&&(be=St,Ve=qe,ce=Qe)}if(be<Ke+6)break}Ve!==void 0&&(z.push([Ve,ce]),$.add(le),ge.hidden=!1,ge.style.transform="translate3d("+Math.round(Ve)+"px,"+Math.round(ce)+"px,0) translate(-50%,-50%)",Math.hypot(Ve-Z,ce-K)>me&&(O.beginPath(),O.moveTo(Z,K),O.lineTo(Ve,ce),O.strokeStyle=le.startsWith("@")?"#ffc966a8":"#87ffb4b5",O.stroke()))}for(let[Z,K]of et)$.has(Z)||(K.hidden=!0)}let L=Math.min(devicePixelRatio,2),se,ie,Ie,re;function Re(){F=n.clientWidth,G=n.clientHeight,ne=Math.min(F*.463,G*.46),re=he&&innerWidth>940;let z=ee.getBoundingClientRect(),$=n.getBoundingClientRect();Ie=he&&!re?Math.min(48,Math.round($.top-z.top)):0,se=he?Math.ceil(z.right-$.left):F,ie=he?Math.ceil(Math.min(z.bottom-$.top,G+80))+Ie:G,M.domElement.style.top=-Ie+"px",M.setPixelRatio(L),M.setSize(se,ie),B.width=F*L,B.height=G*L,O.setTransform(L,0,0,L,0,0),Se=!0}new ResizeObserver(Re).observe(n);let Te=z=>z*z*(3-2*z),ve=Math.PI/180,I=(z,$,me)=>Math.min(me,Math.max($,z)),w=z=>new V().setFromSphericalCoords(1,(90-e[z][3])*ve,e[z][4]*ve);function Y(z){if(requestAnimationFrame(Y),!F||!G||document.hidden||((z-N>3e4||!N)&&(N=z,Se=!0),he&&(ee.inert||ee.classList.contains("war")||s.matches)&&ze(),Xe&&!ee.inert&&!de.size&&(oe[1]+=Math.min(60,z-lt)*.002,Se=!0),lt=z,!Se))return;let $=o?1:.097,me=((oe[1]-pe)%360+540)%360-180;_e+=(oe[0]-_e)*$,pe+=me*$,q+=(oe[2]-q)*$,Se=Math.abs(oe[0]-_e)+Math.abs(me)+Math.abs(oe[2]-q)>.001;let k=ke?I((z-ke)/2650,0,1):0;he&&k>=1&&ze();let Z=F/2,K=G/2,le=ne*(ee.inert?1:q),ge=_e,be=pe;if(he){let Le=Te(I((k-.04)/.96,0,1)),ye=k*(1.52-.52*k),qe=re?Math.min(.82*G,.49*ee.clientWidth):G*.73,Qe=Math.max(ne*1.48,Math.min(qe,F*.99)),St=re?F*.34:F*.15;le=Qe+(le-Qe)*Le,Z=(St+Qe)*(1-Le)+Z*Le,K=(Qe+G*.008-Ie)*(1-Le)+K*Le,be=pe-91*(1-ye),ge=_e+6*(1-ye),P.reveal.value=k;let qt=Te(I(k/.22,0,1))*(1-Te(I((k-.52)/.43,0,1)));Ze.style.left=Z-.66*le+"px",Ze.style.top=K-.7513*le+"px",Ze.style.opacity=String(1.12*qt+.18*(1-k)),ee.style.setProperty("--arrival",Te(I((k-.77)/.23,0,1))),Se=!0}U.rotation.set(ge*ve,-be*ve,0,"XYZ");let Ve=Date.now(),ce=Ve/864e5,Ke=23.44*Math.sin((Ve-Date.UTC(new Date(Ve).getUTCFullYear(),2,20))/864e5/365.2422*2*Math.PI);if(P.sunDir.value.setFromSphericalCoords(1,(90-Ke)*ve,(.5-ce%1)*Math.PI*2).applyQuaternion(U.quaternion),Me.style.width=Me.style.height=2*le+"px",Me.style.opacity=(he?Te(I((k-.78)/.22,0,1)):1)*Math.max(0,1-Math.abs(le/ne-1)*12),Object.assign(S,{left:-Z/le,right:(se-Z)/le,top:(K+Ie)/le,bottom:(K+Ie-ie)/le}),S.updateProjectionMatrix(),M.render(x,S),n.classList.add("painted"),O.clearRect(0,0,F,G),$e=[],he&&!ke&&P.photo.value.image&&P.night.value.image&&(ke=performance.now()),he&&!ke&&!Ce&&(Ce=performance.now()),he&&!ke&&z-Ce>400&&(ke=z),!(ee.inert||he)){O.save();for(let[Le,ye]of W){let qe=w(Le),Qe=w(ye);O.beginPath();let St=!1;for(let qt=0;qt<=48;qt++){let ln=qt/48,Cn=qe.clone().lerp(Qe,ln).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*ln)).applyQuaternion(U.quaternion);if(Cn.z<0){St=!1;continue}O[St?"lineTo":"moveTo"](F/2+Cn.x*le,G/2-Cn.y*le),St=!0}O.setLineDash([4,4]),O.strokeStyle="#ffcf81",O.lineWidth=1.6,O.stroke()}if(O.restore(),E&&jn[E]){let[Le,ye,qe]=jn[E],Qe=new V().setFromSphericalCoords(1,(90-ye)*ve,qe*ve).applyQuaternion(U.quaternion),St=F/2+Qe.x*le,qt=G/2-Qe.y*le;Qe.z>0&&q>2&&(O.save(),O.fillStyle="#ceffdc",O.fillRect(St-3,qt-3,6,6),O.font="bold 12px monospace",O.textAlign="center",O.shadowColor="#000",O.shadowBlur=4,O.fillText(Le+" \xB7 capital",St,qt-42),O.restore())}for(let[Le,ye]of Object.entries(Fe).sort((qe,Qe)=>qe[1]-Qe[1])){let Cn=function(El,_i,Fs){O.beginPath(),O.arc(Qe,St,El,0,Math.PI*2),Fs?(O.strokeStyle=_i,O.stroke()):(O.fillStyle=_i,O.fill())};if(!e[Le])continue;let qe=w(Le).applyQuaternion(U.quaternion);if(qe.z<.04)continue;let Qe=F/2+qe.x*le,St=G/2-qe.y*le;if(Qe<-30||Qe>F+30||St<-30||St>G+30)continue;$e.push([Qe,St,Le]);let qt=(ye>=25?5:ye>=10?3.7:ye>=4?2.7:1.8)*(F<450?.8:1);if(y){(Ae.has(Le)||st===Le)&&(O.beginPath(),O.arc(Qe,St,10,0,Math.PI*2),O.strokeStyle="#bcffdf",O.stroke());continue}let ln=ye>=25?"#ff7543":ye>=10?"#ffdc63":ye>=4?"#adff70":"#5de5b4",Vr=O.createRadialGradient(Qe,St,0,Qe,St,qt*5);Vr.addColorStop(0,ln+"ec"),Vr.addColorStop(.25,ln+"80"),Vr.addColorStop(1,ln+"00"),Cn(qt*5,Vr),(ye>=10||st===Le)&&Cn(qt*2.6,st===Le?"white":ln+"d0",!0),Ae.has(Le)&&Cn(Math.max(10,qt*3.5),"#a7ffcf",!0),Cn(qt,ln),Cn(qt*.51,"#fff6db")}X()}}let de=new Map;requestAnimationFrame(Y);function ae(z){let $=n.getBoundingClientRect(),me=z.clientX-$.left,k=z.clientY-$.top,Z=$e.map(([Ve,ce,Ke])=>[Math.hypot(Ve-me,ce-k),Ke]).sort((Ve,ce)=>Ve[0]-ce[0])[0];if(Z?.[0]<(Ge?12:7))return Z[1];let K=(me-F/2)/(ne*q),le=(G/2-k)/(ne*q),ge=1-K*K-le*le;if(ge<0)return;let be=new V(K,le,Math.sqrt(ge)).applyQuaternion(U.quaternion.clone().invert());return d[u.getImageData(l*(.5+Math.atan2(be.x,be.z)/(2*Math.PI)),l*(.25-Math.asin(be.y)/(2*Math.PI)),1,1).data[0]-1]}let we=!1,Pe=0,te=()=>{let[z,$]=[...de.values()];return Math.hypot(z.clientX-$.clientX,z.clientY-$.clientY)};return n.onpointerdown=z=>{n.setPointerCapture(z.pointerId),de.set(z.pointerId,z),we=de.size>1,we&&(Pe=te()),i()},n.onpointermove=z=>{let $=de.get(z.pointerId);if(!$){i(ae(z),z);return}if(de.set(z.pointerId,z),de.size===2){let me=te();oe[2]=I(oe[2]*me/(Pe||1),.7,20),Pe=me}else{let me=65/(ne*q);oe[1]-=(z.clientX-$.clientX)*me,oe[0]=I(oe[0]+(z.clientY-$.clientY)*me,-89,89),Math.hypot(z.clientX-$.clientX,z.clientY-$.clientY)>1&&(we=!0)}Se=!0},n.onpointerup=z=>{de.delete(z.pointerId),!we&&ae(z)&&t(ae(z))},n.onpointercancel=z=>de.delete(z.pointerId),n.onpointerleave=()=>i(),n.addEventListener("wheel",z=>{(z.ctrlKey||z.shiftKey||document.fullscreenElement)&&(z.preventDefault(),oe[2]=I(oe[2]*Math.exp(-z.deltaY*.003),.7,20),Se=!0)},{passive:!1}),n.onkeydown=z=>{let $=z.key;if($==="Enter")return z.preventDefault(),t("list");$.startsWith("Arrow")&&(z.preventDefault(),oe[1]+=$==="ArrowRight"?10:$==="ArrowLeft"?-10:0,oe[0]=I(oe[0]+($==="ArrowUp"?10:$==="ArrowDown"?-10:0),-89,89),Se=!0)},(z,$)=>{if(z==="links"&&(W=$),z==="fly"&&e[$]&&(E=jn[$]?$:"",oe=E?[jn[$][1],jn[$][2],4.25]:[e[$][3],e[$][4],2.15]),z==="capital"&&jn[$]&&(E=$,oe=[jn[$][1],jn[$][2],13]),(z==="focus"||z==="spin"&&$)&&(E=""),z==="mode"&&(y=$===hl,T(st,Fe)),z==="data"&&(Fe=$,y&&T(st,Fe)),z==="burst"){R=$;for(let[me,k]of et)k.classList.toggle("burst",R.has(me))}if(z==="recent"&&(Ae=$),z==="banks"&&dt($),z==="mode"&&(P.mode.value=$),z==="zoom"&&(oe[2]=I(oe[2]*$,.7,20)),z==="spin"&&(Xe=$),z==="focus"&&(st=$,T(st,Fe),oe=[23,24,1],e[st])){let me=3;if(h[st]){let[[k,Z],[K,le]]=x0(h[st]);me=Math.max(le-Z,(K-k+360)%360*Math.cos(e[st][3]*ve))}oe=[e[st][3],e[st][4],I(58/me,1.25,17)]}Se=!0}}var hl,Fp,$y=fe(()=>{ih();fl();zf();kf();hl=4,Fp=n=>n>=25?4:n>=10?3:n>=4?2:n>0?1:0});var Qy,Ky=fe(()=>{Qy=[{id:"B_wa",org:"Western Alliance Bank",c:["US"],cat:"Data breach",impact:"The bank disclosed exposure of customer information through a file transfer tool.",confidence:"Reported",aliases:[],records:"Nearly 22,000 customers",loss:"",articles:[{title:"Western Alliance Bank \xB7 Data breach",source:"The Record",date:"2025-03-18T18:00:03.000Z",link:"https://therecord.media/western-alliance-bank-data-breach"},{title:"Western Alliance Bank Discloses Data Breach Linked to Cleo Hack",source:"SecurityWeek",date:"2025-03-18T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimAFBVV95cUxNdVIyblBtX0ZIWDU1SEtucFk3ZWhoMXA4SnZfaGZndWN4Qm1ZU3I4QTlZdWFiNkNFMkhZanF6akVTU1VGQlVlVnRuSFBqUDB6a09weHZfWEVzU0ZPQ1hFM0JWV3BFcGZHT3k4clIwRmZFWXIzTEhkenNYSDA4M29SaTIzUmVYaFY1UElGMnhhSkJkNE5mcFRiQw"},{title:"Western Alliance Bank Discloses Data Breach Impacting Nearly 22,000 Customers",source:"Bitdefender",date:"2025-03-19T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPZVhWSG1vMWZFU2FYclZIUnBTTmlSMlFheS1TT3h6V1hEaXl3eUhNSmFMb085cUgzdDJYNHdHVGlYTlhYa1UyYWVGQXVlQnRlT2o3UEdKdkNnZXY4OUp6ZUEzeUZhR0FlS0VpeHNjY1JHczZvelZPMTY5SDZ1emRURWdwYU9lUHZGNXVIdm5sSEhpaE8zdGF5Q3V6NXJIMTJxVnFhQl9GNTE2VS0zb3VqUHVCOWswVkxDYldtVXpJMG9tc2J3UUhfdWU3VQ"}]},{id:"B_sepah",org:"Bank Sepah",c:["IR"],cat:"Disruption",impact:"Card payments and withdrawals were disrupted. Predatory Sparrow claimed responsibility.",confidence:"Reported",aliases:["sepah bank"],records:"",loss:"",articles:[{title:"Bank Sepah \xB7 Disruption",source:"The Record",date:"2025-06-17T11:49:44.000Z",link:"https://therecord.media/pro-israel-hackers-claim-attack-on-iranian-bank"}],group:"predatory sparrow"},{id:"B_iran",org:"Iranian banks",c:["IR"],cat:"Disruption",impact:"Iran says card-based banking hit by cyberattack on three lenders",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Iran says card-based banking hit by cyberattack on three lenders",source:"Reuters",date:"2026-06-23T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMitgFBVV95cUxNRHhTemlqM2FLbkZLRG9tYmpfMVBxREt3dGF3QUNuOE9xLWF5U1A4bXYyVmc1OW1VbmtvZld3d21VNG5wYkRXYzAtRVl5QkN3eDBuc3NDRE54RVpFNUlfRW5lWWYxTWhDRDYtMUtYR1FYYURuclhRZndvMlRlRkl3M0EzYXpjS1c3SVhrcHZaNzdqNjVvUktlUkFKV3d3czRTcWFuZ2VtLWQ0SV9OYUdMMmdMdnpVdw"}]},{id:"B_baroda",org:"Bank of Baroda",c:["IN"],cat:"Intrusion",impact:"Employee email was compromised. Access to core banking systems was not confirmed.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Bank of Baroda \xB7 Intrusion",source:"The Record",date:"2026-07-28T14:46:04.000Z",link:"https://therecord.media/india-bank-of-baroda-reports-cybersecurity-incident"}]},{id:"B_korea",org:"South Korean banks",c:["KR"],cat:"Intrusion",impact:"Officials investigated a campaign across multiple institutions.",confidence:"Reported",aliases:[],records:"At least 68,000 people",loss:"",articles:[{title:"South Korean banks \xB7 Intrusion",source:"The Record",date:"2026-10-06T15:33:03.000Z",link:"https://therecord.media/south-korean-bank-hacks-ai-agents"}],ai:"South Korean officials suspected AI agents in the campaign."},{id:"B_jan",org:"Janata Bank",c:["BD"],cat:"Disruption",impact:"Janata Bank website hit by cyberattack despite being taken offline",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Janata Bank website hit by cyberattack despite being taken offline",source:"Prothom Alo English",date:"2026-10-25T07:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiVEFVX3lxTE1UNkhuY2UxUHFoZVNwTi1rb0pmTzlqQXFJUjdnQjZaUFBnd2hqR2pDYTdJaE4wZVNoOW55YXJsSmlvY1JOX0Y5RTMyaDlEZzFZdTg2StIBYkFVX3lxTE1CVDdaRnltM1dmbTBKUEg1T0gySHNSV1dWNkRaVTJQTDZGTVlDenJMRk9ZY2tUTUVHU2IyekZ3dEVyc1JVZ1hFY2k0dUhKM1FCQVQxSWJtYmVwYmpXbGpBT0dR"}]},{id:"B_arkea",org:"Cr\xE9dit Mutuel Ark\xE9a",c:["FR"],cat:"Intrusion",impact:"Unauthorized transfers affected the bank\u2019s own account. The bank reported no access to customer accounts.",confidence:"Reported",aliases:["arkea"],records:"",loss:"\u20AC100 million reported missing initially. Final loss unknown.",articles:[{title:"Cr\xE9dit Mutuel Ark\xE9a \xB7 Intrusion",source:"The Record",date:"2026-11-04T19:01:55.000Z",link:"https://therecord.media/french-bank-confirms-cyber-heist"},{title:"French bank Credit Mutuel Arkea says \u20AC100 million missing after cyberattack",source:"Reuters",date:"2026-11-05T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMixgFBVV95cUxObnU2SlpvVWVvS09oNFhpM25OcnhQeDhHLVF5SC1HSjZSY2dUMVZ1eFlyX1J6OGxyQVctbVRGRnF6X2luaFhnZVlaTmRnaTl3MXd2YnVONS1fbFZhQ2xBUFZmR3JETFQwTWh6cjF1Ty0yMjFlTjRDN2QwVzFFekhPZTMwY19la3QxdldNUUhFbFVoRjNtOXdFSTNlMzBHRU1JRnlaWUxUY01RVHUyeTUtYjZDSDhPUjFlOXcwV3B5Nkkzakh0c1E"},{link:"https://gbhackers.com/french-bank-credit-mutuel-arkea-cyberattack/",source:"GBHackers News",title:"French Bank Cr\xE9dit Mutuel Ark\xE9a Cyberattack Losses Could Reach \u20AC220 Million",date:"2026-12-23T11:15:56.000Z",seen:"2026-12-24T01:07:49.485Z"}],money:["EUR",1e8]},{id:"B_ghana",org:"Ghanaian banks",c:["GH"],cat:"Disruption",impact:"The central bank reported disruptions across financial institutions.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Ghanaian banks \xB7 Disruption",source:"The Record",date:"2026-11-30T21:17:39.000Z",link:"https://therecord.media/ghana-cyberattack-financial-system"}]},{id:"B_bred",org:"BRED Banque Populaire",c:["FR"],cat:"Data breach",impact:"Customer identifiers and IBANs were exposed. The bank restricted online access.",confidence:"Reported",aliases:[],records:"Fewer than 3% of 1.7 million customers",loss:"",articles:[{title:"BRED Banque Populaire \xB7 Data breach",source:"The Record",date:"2026-12-03T16:14:20.000Z",link:"https://therecord.media/france-cyberattack-bred-breach"}]},{id:"B_nab",org:"National Australia Bank",c:["AU"],cat:"Disruption",impact:"National Australia Bank says cyberattack disrupts banking services",confidence:"Reported",aliases:["nab"],records:"",loss:"",articles:[{title:"National Australia Bank says cyberattack disrupts banking services",source:"Reuters",date:"2026-12-09T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiywFBVV95cUxPeUtYLUUxajZRWmZYSlRRcHUyd0tXbXpTUEQwSFJFc2FjRVFWZUdBd1NsNmNYYVhjQWxfQ2YyT3A4d3JKNUowd2lGUHhXNTM1ODZ1ZHF0UW9QQS1jUnpzZzZJUjliV0dWd3FXNXMyREtvNTJaWi1TckV3bWIzTkdzU0lSMmt4ajk5UUVZekdMVF9GZmtjeVQ4cFBtMUdxR3JYMm9uSVlyZU1sS2hhMEVxTWJLS0pOZUlKdXJ6YVlQRFpsRXZaaXplMXpRdw"}]},{id:"B_ibc",org:"International Bank of Commerce",c:["US"],cat:"Data theft",impact:"The bank reported theft of customer account details and Social Security numbers.",confidence:"Reported",aliases:["ibc bank"],records:"",loss:"",articles:[{title:"International Bank of Commerce \xB7 Data theft",source:"The Record",date:"2026-12-09T17:32:48.000Z",link:"https://therecord.media/texas-bank-cyberattack-ransomware"}]},{id:"B_hunt",org:"Huntington Bank",c:["US"],cat:"Intrusion",impact:"Huntington investigates claim that hackers breached systems",confidence:"Claim",aliases:["huntington"],records:"",loss:"",articles:[{title:"Huntington investigates claim that hackers breached systems",source:"American Banker",date:"2026-12-11T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMimwFBVV95cUxOQXdXbk1Sb3lTNjlTbjQyWmpVSUl5Q3BpRUNtMDhxMlB2eUpablBtOTlaSmRycFB2S1hCM3FhYUNXaW05eGJtMExINUFsWXJ5N0Z4WVpIVmdiS3RKUUVEeHlGNkxvTk9YbGEtVXNGVndzQ1dXMk9nMGRkQnR2cXBMRzVFYXMxc25La2tCYTRTRmd5WVp0SHNBNnlwcw"},{title:"Investigation into cyber \u2018incident\u2019 at Huntington is ongoing, bank says",source:"Crain's Cleveland Business",date:"2026-12-14T19:34:00.000Z",link:"https://news.google.com/rss/articles/CBMilwFBVV95cUxObWI1NEtYYWZWV0IwSEVVdGhpU3ZWdHVSWk9nT1hiNGF2bUlMV0d3N1MtbWVtZFk3UjVybUtTT0FEOWF6b0loMDhTbFNOTVBfN05YOVNldWNsS0tmMTdjUWNtM3ZkcmdhcGdqT015b0hQSHZLbVA2cTRkQjdsMU1CM2o1TVYtRHNJcFIzeWo4SWhnUW5keV9j"}]},{id:"B_art",org:"Artea Bank",c:["LT"],cat:"Data breach",impact:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",confidence:"Reported",aliases:[],records:"25,000 customers reported",loss:"",articles:[{title:"Lithuania probes data breach affecting 25,000 Artea Bank customers: Report",source:"Anadolu Ajans\u0131",date:"2026-12-14T08:00:00.000Z",link:"https://news.google.com/rss/articles/CBMiswFBVV95cUxQWmxrSko0RWFzSXZzMEt5MXlwQllmTWtjdEh4OWk0enROczFFeXdJZzhENGhNN2pYb1NjVHo0OG1rZlNDVjdfT3Q5bjNfMDRTMUVaM1JjbzY4aHRDb1I0em5qYTB4MnM1VkhJV0N1UEx5OUh2OEZJeWR4a2pzbno5TnlGOWttVV9rUVR2LWlxcFh1UFJiS0dRcWFyY1kwTjhCQXNsa240ZHNoQjYyallQd082aw"}]},{id:"B_buck",org:"Buckeye State Bank",c:["US"],cat:"Data breach",impact:"Buckeye State Bank Data Breach Exposes Social Security Numbers",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Buckeye State Bank Data Breach Exposes Social Security Numbers",source:"Claim Depot",date:"2026-12-18T18:37:54.000Z",link:"https://news.google.com/rss/articles/CBMic0FVX3lxTE5ETld6YlJKbFhTMWxVamFPNGgxWWpwcWtkSmZGUmpSZnR3ZWZraWtPcjZoNzFxWGpVWjc0N1FNUEdqbGMzM1JrUHhzRTRFMF93em83V1cydXhmQl9CdlJCS0NzaFNZWWVHQkhMLVRzX0d2MVU"}]},{id:"B_amp",org:"AMP Bank",c:["AU"],cat:"Data breach",impact:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Australian Shares Close Higher; AMP Bank Discloses Data Breach",source:"Yahoo Finance Australia",date:"2026-12-18T05:37:00.000Z",link:"https://news.google.com/rss/articles/CBMiiwFBVV95cUxPbTBkLWwyb0o5Z3BmcUVXZ3RfM1NmTDRtLTVyMFhxYS00cXMtYnF3VTI4cm5RMjlHc0g2YTdNdTVoVHd3LVRnMUdRMEdvOTlncmc4emYtYXIxUHpvRGkzWENrY1pMcnZBWWZIZjBjaGdyUF9YdW5OZFFlMlU0SHJ6aUVmYTcyYXZiU1pJ"}]},{id:"B_maha",org:"Bank of Maharashtra",c:["IN"],cat:"Intrusion",impact:"Investigators reported funds frozen and a partial return to the BCCI. Frozen funds do not establish the final recovery.",confidence:"Reported",aliases:[],records:"",loss:"\u20B992.54 crore alleged theft \xB7 \u20B917 crore frozen",articles:[{title:"Bank of Maharashtra \xB7 Intrusion",source:"The Indian Express",date:"2026-12-20T09:34:56.000Z",link:"https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/"},{title:"IP addresses used in Bank of Maharashtra cyberattack flagged a month ago: Probe",source:"The Indian Express",date:"2026-12-23T01:49:38.000Z",link:"https://news.google.com/rss/articles/CBMi1wFBVV95cUxOOUxkbUd4QzRNd1lQVkV6TW5sZHBzdW5Pdkk3WTc2RFcwQjh0YlkzQXhSWi14eW5neV9wTW92cTEwOENDVVpuMFh5QnVQa3FRYVBRcEs3enJlY0hJdkg0QzBHR1ZEcHFsTld2YzVxVjFEMHJ3OHhFRlo4TGhjWW1MNDRVbmtSS1NTb2R4TWlaWE85eGh0ZFFaUGd1YW1OVEczbVgzSWF0TWU1N19qeG5IYlNnOGpGUktwRkJxRDdYNC1sSHVtY1pJaDR0SzF1SV9wQnRHUjEtSdIB3gFBVV95cUxPSDF3dzRSUTdxUUF1aUF3N0U5QVpRaXJzNDgwR2JpalBuSEVBaDNfN1pwa1lub0Fuamp4Nm5uMU9TTExYZ20yUDdNc0QtMEt0VW5Rd1BQY2dhMkN0d1NsNWZBa0lYTkV5NENXWklzTlJab2JMU3BWa0xELVgwRFZnbUoyTkljNW5hMlRMbTJ2ZmJ3WEVVaGpCVEpLVmNhQmZtbFdOa01mdmRrSW02TmI2RGg3enRmcV90RUw3dUN4NnhMb1RpNFdPb0JGVUdMeUh1Qkt4UmdJUHctNmc4V0E"},{title:"Bank of Maharashtra files cyber incident disclosure",date:"2026-12-19T08:37:26.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/MAHABANK_19122026140726_LettertoSE_Cyber_breach_incident_19122026.pdf"}],money:["INR",9254e5]},{id:"B_cgd",org:"Caixa Geral de Dep\xF3sitos",c:["PT"],cat:"Disruption",impact:"Online access was disrupted. The bank reported no loss of customer data.",confidence:"Reported",aliases:["portugal largest bank","portuguese bank cgd","caixa geral","cgd"],records:"",loss:"",articles:[{title:"Portugal's largest bank targeted by cyberattack",source:"The Brussels Times",date:"2026-12-23T00:07:57.000Z",link:"https://www.brusselstimes.com/business/2461347/portugals-largest-bank-targeted-by-cyberattack"},{title:"Portugal\u2019s largest bank suspends online services after cyberattack",source:"Anadolu Ajans\u0131",date:"2026-12-21T14:48:17.000Z",link:"https://news.google.com/rss/articles/CBMiqgFBVV95cUxQQWNrUzUtYmdUYkJvNVRIdlR2ZHNkRTFoY0liWXR4VkxiQUNPSmJxOWpSZ09OTzlyODJKRWpVSVRFay12XzE2UWgyUHFsa3NfX19hLWtVSlhib1c4U00tZ0h4NFBiRzFGWnBQMDA0NzdvWWFySTJmQTczM0xEV1ZNSUQxc0dNY19maDJhbTgyYzZtdllYTE1JdllROWFkRXE5X0R3bUJSX29Hdw"},{title:"Portugal\u2019s largest bank Caixa Geral de Depositos targeted by cyberattack",source:"The Straits Times",date:"2026-12-22T00:05:00.000Z",link:"https://news.google.com/rss/articles/CBMizwFBVV95cUxNcjYyU3NXcjRNaWdkLWlZUEkyeTVuSHBSaVdqTWpHTEprM1VJRW1YR3gteWdwdjh1QTlUUlh3Z3AzX1ZJeDdnc3d1NEloR01XOURFQjA0OTdrMkt3NzFKTElVdGJxUDdOR2FWNC1RUXB1YXZXUXJRNUdKY1J1bXhrbmJScTB5elJsTEJrcm9YcUhsTjNNd19ONDNsZUFCdmRwb3NlSkd1WGQxZEpVaFdDcDNacUxSRHJ5ZjdQaGFFSUY4cjNtU1pfeVVDVGlXWTg"},{title:"Portugal\u2019s Largest Bank Hit by Cyberattack Ahead of Holidays",source:"Yahoo",date:"2026-12-23T19:24:45.000Z",link:"https://news.google.com/rss/articles/CBMimgFBVV95cUxNcTVFLUtXbWNFak5xTWFLVFE3amtMNlJ1d29JMHVvZTFSVFhsZlFvQXJjZ3pTeVMxYXphR2VfSkVUUHhFR1ZRSGstTFNzQUExdVVmSzVPUEw1c1lRa01LVDRDUVN3a0E0TWJ1T2FGYnNjWjY0TDlsQzJZUUlaZC1iYXREYU94Vm42Wk1NeDhnLTBXcmZrX0FueWhB"},{title:"International News: Portugal\u2019s largest bank suspends online services following cyberattack",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T20:27:57.000Z",link:"https://news.google.com/rss/articles/CBMi0AFBVV95cUxQUlVSREhXMk1ZY3hpWmtWSlpFelo5aXd6T0Vnc2ZIVWFha1lqUzJVWUhSR2VpdmlmN2VrX3ZMeHpUa3UxZlhuei04ZEtyQ2tYYVRVdHExejZTVm1sT1VlNGFXV0g5YTBzNkRKODNram9TTU5hTXJOZTlSMENNUDZJX01XNWJ1M0prSWF4ai0zaGxTUWlweHppNm91WFBxUF9HMmRsSnFrd2VlUVVreGgxNi02R2lCR2RrUmg1bUJGYjNNQmtQbzN2Uy1rVUlMQTZ0"}]},{id:"B_arg",org:"Argenta",c:["BE"],cat:"Data breach",impact:"Argenta hacked: Belgian bank victim of a data leak",confidence:"Claim",aliases:[],records:"",loss:"",articles:[{title:"Argenta hacked: Belgian bank victim of a data leak",source:"French Breaches",date:"2026-12-21T14:11:00.000Z",link:"https://news.google.com/rss/articles/CBMipwFBVV95cUxQZW1yQ3IyREUtLU41NTYyalNUTVAyTjFhMFh1V3UxTk54Q2J2bV9lU1pRVDgyVU5JWHV2S1hrWDFLZENsdWpXUU1hV1ptNEZhdFJFdEdsTURqQzN5Q3EtRktuVmhHVWJzQkRWZEo5OXhBT3Vqejg4Z05xWEVyRDFLZ0QzTnBwY1VCQUxibGxvM1dWQTZ4cTl5RmJTTWFMUjc4LUhKeWVDWQ"}]},{id:"B_tw",org:"Cathay United Bank",c:["TW"],cat:"Intrusion",impact:"The bank reported abnormal login attempts and no personal data leak.",confidence:"Reported",aliases:["cathay united"],records:"",loss:"",articles:[{title:"Cathay United Bank reports no personal data leaked after cyberattack in Taiwan",source:"Taiwan News",date:"2026-12-22T02:16:00.000Z",link:"https://www.taiwannews.com.tw/news/6491498"}]},{id:"B_bz",org:"Belize Bank",c:["BZ"],cat:"Disruption",impact:"Online services were taken offline following unauthorized activity.",confidence:"Reported",aliases:[],records:"",loss:"",articles:[{title:"Belize Bank \xB7 Disruption",source:"Greater Belize Media",date:"2026-12-22T18:20:28.000Z",link:"https://www.greaterbelize.com/belize-bank-digital-banking-stays-offline-after-unauthorized-activity-confirmed/"},{title:"PM Confirms Cyberattack on Belize Bank Ahead of Christmas",source:"Love FM Belize",date:"2026-12-23T03:18:24.000Z",link:"https://lovefm.com/pm-confirms-cyberattack-on-belize-bank-ahead-of-christmas/"},{title:"Belize Bank confirms cyberattack as online and mobile banking remain offline days before Christmas",source:"Belize News and Opinion on www.breakingbelizenews.com",date:"2026-12-23T17:23:33.000Z",link:"https://news.google.com/rss/articles/CBMi3gFBVV95cUxPSGlXZElzT2hUNTJORmxYbG1iS1ctUlhqS1ZoaDR1Tl8zX1d2T1cweTMwU3B1UE90ckgxN2JScFZmNVZNd09JUkxoUFpCc1RQRWt3NXFYUmJKRXFkbVo2LU9ieFlBSDZsY2JsT2NjdVQ0YzFCSjRZVnZkMEZudFR1S1pQenNZTHJ6a0l0bHR5Y2toMWREbUx1Rm5PRUFTUTR6RWlTUzJ0cEw3cFFGSmY3MXdZSTFtbEJkS1dkU3gzZ3I5b2VIZUYzNHhacG4tLUVVZU9ZNTNQYTlEWTVxS1E"}]},{id:"B_psb",org:"Punjab & Sind Bank",c:["IN"],cat:"Intrusion",impact:"The bank reported an attempted intrusion and no initial loss of customer funds.",confidence:"Reported",aliases:["punjab and sind bank"],records:"",loss:"No initial loss reported",articles:[{title:"Punjab & Sind Bank \xB7 Intrusion",source:"India Today",date:"2026-12-23T09:33:25.000Z",link:"https://www.indiatoday.in/technology/news/story/punjab-sind-bank-flags-cyber-attempt-says-customer-funds-and-services-safe-3067394-2026-12-23"},{title:"Punjab & Sind Bank reports attempted cyberattack with no financial loss",source:"TechGig",date:"2026-12-23T23:39:43.000Z",link:"https://news.google.com/rss/articles/CBMi7wFBVV95cUxPWjViYUxaeHdkcEpUYkdvOUJHbFBSeXM5UkZWQ1dDX0JxRXRSdTJ5ay1oSF9YYUtxdVFSbERIaGlneHRhM2Noc0NGZVNQejVON1VTWWl0c2ptLTlXQjNNcS1FdGpSblg1dEttTnJkNFJUbERTaHVEVjVHZ20zSDVYcU1qeFlEWjFPUU1ESnZBNnJwWGRYVlZ3VzJDSm9QcVJ6emlPUWYwSHNpazJqT1M2Sk9mVXZyNlVmNG9ULVVVUXIzQXhhelNocmhfenZUMGJ0eXBVOUdkSlI5R2QwN0VuV3MxQk01bHJxelRjenVzUdIBvwFBVV95cUxNVTN0b3NLRHRPOFllN0k5REt2eVJRdHU4TzNralB0R0pBX2Exa29Vd0JNVlF4UExWdHZmQ2otZFZhMW1kcFNQdlczUEZONXluLXhSbkRVdEUtRG1YWjAyUTdGLWNmNWF4c0xHa1NfamNjdTVrbUM5enNYRU42Q2lxQkI1QzVoUTFwQ3kxQVBKVDlUUVlpMkh4RW1GYnRQUzFlRFoyWUNyVHpkaG9PcEd5VzlhXzduRDU0YUIzRnE1RQ"},{title:"Punjab & Sind Bank discloses attempted intrusion",date:"2026-12-22T18:05:47.000Z",source:"NSE \xB7 Bank disclosure",link:"https://nsearchives.nseindia.com/corporate/PSB_22122026233547_bsense22122026.pdf"}]},{id:"B_finwise",org:"FinWise Bank",c:["US"],cat:"Data breach",impact:"An insider accessed data held for American First Finance. The reported customer count is specific to that partner.",aliases:[],confidence:"Reported",records:"689,000 partner customers",articles:[{title:"FinWise Bank \xB7 Data breach",source:"BleepingComputer",date:"2025-09-15T00:00:00.000Z",link:"https://www.bleepingcomputer.com/news/security/finwise-insider-breach-impacts-689k-american-first-finance-customers/"}]},{id:"B_postale",org:"La Banque Postale",c:["FR"],cat:"Disruption",impact:"A DDoS incident disrupted access to mobile and online banking. Card payments and ATM withdrawals continued.",aliases:[],confidence:"Reported",records:"",articles:[{title:"La Banque Postale \xB7 Disruption",source:"The Record",date:"2025-12-22T00:00:00.000Z",link:"https://therecord.media/la-poste-france-ddos-disruption-days-before-christmas"}]}]});function ei(n){let e=new URL(n);e.hash="";for(let t of[...e.searchParams.keys()])/^(utm_|fbclid|gclid|ref$|mc_)/i.test(t)&&e.searchParams.delete(t);return e.searchParams.sort(),e.href.replace(/\/$/,"")}function n_(n){let e=0;for(let t of n)e=Math.imul(e,31)+t.charCodeAt(0)>>>0;return e.toString(36)}function i_(n,e,t){let i=new Map,r=new Map,a=new Map;function s(c,u){if(!u)return;let f=[ya(u.org),...u.aliases||[],...e_[c]||[]];for(let d of f)d.length>2&&!["kansas","unknown","not available"].includes(d)&&i.set(d,c)}for(let[c,u]of n)(u.aliases||c.startsWith("L")||e_[c])&&s(c,u);for(let c of e)c.id&&n.has(c.id)&&r.set(c.title.normalize().toLowerCase().trim(),c.id);let o=[...Object.entries(t).flatMap(([c,u])=>[ya(u[0]),...ZC[c]||[]].map(f=>[f,c]))].sort((c,u)=>u[0].length-c[0].length);function l(c,u){let f=n.get(u);f&&(c.item=f,c.id=u,f.reports.push({normalized:c.normalized,lang:c.lang,link:c.link,source:c.source,title:c.title,date:c.date,seen:c.seen}),r.set(c.title.normalize().toLowerCase().trim(),u))}for(let c of[...e].reverse()){if(c.id||c.seeded||c.origin==="filing")continue;let u=c.normalized||c.title,f=ya(u),d=c.title.normalize().toLowerCase().trim();if(r.has(d)&&zs(n.get(r.get(d)),c)){l(c,r.get(d));continue}if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(f)||/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(f))continue;let p=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(f),h=u.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i),_=u.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0],g=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(_)&&h?h[1]:_).replace(/^(the |a |an )/i,"").trim();if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(f))continue;let m=[...i].filter(([E])=>Ms(f,E)).sort(([E],[P])=>f.indexOf(E)-f.indexOf(P)||P.length-E.length)[0],v=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(f);if(m&&!v){let E=a.get(t_(n.get(m[1]).org));if(E&&zs(E,c,p)){l(c,E.id);continue}let P=n.get(m[1]);if(!E&&zs(P,c,p)){l(c,P.id);continue}}if(c.origin==="search"&&!m&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(c.title)&&!Op.some(E=>E[2]==="Finance"&&E.slice(3).some(P=>f.startsWith(P+" "))))continue;if(p){let E=[...a].find(([P])=>P.length>=5&&Ms(f,P))?.[1];E&&l(c,E.id);continue}if(/\b(?:202[0-5]|201\d)\b/.test(f)&&!/dating back/.test(f))continue;let y=Op.find(E=>c.target&&E[0]===c.target)||Op.find(E=>E.slice(3).some(P=>Ms(ya(g),P)||Ms(f,P)&&/^(?:hackers?|data breach|ransomware)/.test(f))),b=y?.[0]||n.get(m?.[1])?.org||g;if(!y&&(b===c.title||b.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(b)||!/\p{Lu}/u.test(b)))continue;let T=ya(g),M=o.find(([E])=>E&&Ms(T,E)),x=c.country||y?.[1]||M?.[1]||(/^(?:US|U\.S\.)\s/.test(g)?"US":y?.[1]||n.get(m?.[1])?.c[0]),S=t_(y?b:M&&T.startsWith(M[0]+" ")?T.slice(M[0].length+1):b);if(!S||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(S))continue;let D=c.category||(/ransomware/.test(f)?"Ransomware":/ddos|disrupt|offline/.test(f)?"Disruption":/stole|theft|steal/.test(f)?"Data theft":/breach|leak|expos/.test(f)?"Data breach":"Intrusion"),R=a.get(S)||[...a].find(([E])=>E.length>=5&&Ms(f,E)&&!/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(E))?.[1];if(R&&(!x||!R.c.length||R.c.includes(x))&&!v&&zs(R,c)){!R.c.length&&x&&(R.c=[x]),l(c,R.id);continue}let N="A"+n_(S)+"-"+n_(c.link),W={id:N,title:c.title,date:c.date.slice(0,10),org:b,c:x?[x]:[],cat:D,sector:y?.[2]||jC(T),impact:"Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.",coverage:"Feed",confidence:"Automated",evidence:"Automatically grouped by named target and reporting window. "+(x?M?"Country named in the target description.":"Country from the organization directory or target label.":"Target location unresolved."),reports:[],links:[],actor:"Unknown",motive:"Unknown",ai:/\bai (assisted|driven|powered|enabled)\b/.test(f)?"Explicit AI involvement in publisher headline":void 0};n.set(N,W),a.set(S,W),l(c,N)}for(let c of n.values())c.reports.length&&(c.reports.sort((u,f)=>f.date.localeCompare(u.date)),hg(c))}var ya,Op,e_,ZC,Ms,jC,t_,r_=fe(()=>{Vs();ya=n=>String(n).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9]+/g," ").trim();Op=[...Wi.map(([n,e,...t])=>[n,e,"Finance",n,...t].map((i,r)=>r<3?i:ya(i)).filter(Boolean)),["OMEGA","CH","Business","omega"],["US Justice Department","US","Government","us justice department","department of justice","doj"],["Redis","US","Technology","redis"],["Booking.com","NL","Technology","booking com"],["1Password","CA","Technology","1password"],["Deloitte","","Business","deloitte"],["Polish energy companies","PL","Energy","polish energy"],["Quest Diagnostics","US","Health","quest diagnostics"],["Konami","JP","Technology","konami"],["Eurostar","GB","Transportation","eurostar"],["Coinbase","US","Finance","coinbase"],["Zenith Bank","NG","Finance","zenith bank"],["Access Bank","NG","Finance","access bank"],["First Bank of Nigeria","NG","Finance","first bank of nigeria"],["Guaranty Trust Bank","NG","Finance","gtbank","guaranty trust bank"],["United Bank for Africa","NG","Finance","united bank for africa"],["MoneyGram","US","Finance","moneygram"],["JPMorgan Chase","US","Finance","jpmorgan","jp morgan chase"],["Bank of America","US","Finance","bank of america"],["HSBC","GB","Finance","hsbc"],["Barclays","GB","Finance","barclays"],["Wells Fargo","US","Finance","wells fargo"],["Deutsche Bank","DE","Finance","deutsche bank"],["Santander","ES","Finance","santander"],["Microsoft","US","Technology","microsoft"],["Google","US","Technology","google"],["Apple","US","Technology","apple"],["Amazon","US","Technology","amazon"],["OpenAI","US","Technology","openai"],["Meta","US","Technology","meta platforms"],["PayPal","US","Finance","paypal"],["Equifax","US","Finance","equifax"],["Capital One","US","Finance","capital one"],["Bank of Canada","CA","Finance","bank of canada"],["Bank of England","GB","Finance","bank of england"]],e_={L27:["bangladesh bank finds","bb probes 12 banks","banking in bangladesh"],L1:["sompo"],L3:["voya"],L9:["nestle"],L10:["casio","yotpo"],L13:["digicert","barnes and noble"],L20:["dicker data"],L23:["usps","us postal service"],L36:["omaha"],L37:["fidelity uk"],E3830:["moneygram"]},ZC={US:["united states","american","u s","us based"],GB:["uk","british","united kingdom","england"],FR:["french"],AU:["australian"],DE:["german"],JP:["japanese"],BR:["brazilian"],CA:["canadian"],PL:["polish"],NL:["dutch"],IT:["italian"],ES:["spanish"],IN:["indian"],KR:["south korean"],UA:["ukrainian"],NG:["nigerian"],SG:["singaporean"],CH:["swiss"],ZA:["south african"]},Ms=(n,e)=>(" "+n+" ").includes(" "+e+" "),jC=n=>/bank|credit union|financial|insurance/.test(n)?"Finance":/hospital|clinic|health|pharma/.test(n)?"Health":/university|school|college/.test(n)?"Education":/government|ministry|city of|council/.test(n)?"Government":/rail|airport|airline/.test(n)?"Transportation":"Unknown",t_=n=>ya(n).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,"").replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,"")});function a_(n,e,t,i=[],r={}){let a=new Map(e.map(d=>[ei(d.link),d]));for(let d of t)a.has(ei(d.link))&&d.source.includes("Bluesky")||a.set(ei(d.link),{...d,date:new Date(d.date).toISOString()});let s={title:"BB probes 12 banks after cyberattack reports",source:"The Daily Star",date:"2026-12-23T18:34:07.000Z",link:"https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911"};i.includes(s.link)||a.set(ei(s.link),s);let o=new Map(e.map((d,p)=>[ei(d.link),p]));for(let d of i)a.delete(ei(d));let l=new Map(n.map(d=>[d.id,{...d,coverage:"Archive",reports:[]}]));for(let[d,p,h,_,g,m,v,y,b]of[["H1","Morris worm disrupts early internet research networks","1988-11-02","US universities and research centers",["US"],"Science","A rapidly spreading worm interrupted work on connected academic and government systems.","https://www.fbi.gov/history/cases-and-criminals/morris-worm"],["H2","Melissa virus overwhelms email systems","1999-03-26","Multiple organizations",["US"],"Business","The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.","https://www.fbi.gov/history/cases-and-criminals/melissa-virus"],["H3","Marks & Spencer reports service disruption","2025-04-23","Marks & Spencer",["GB"],"Business","The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.","https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update","2025-04-23"]])l.set(d,{id:d,title:p,date:h,org:_,c:g,sector:m,impact:v,links:[y],reports:[],published:b,coverage:"Archive",cat:"Disruption",actor:"Unknown",motive:"Unknown",confidence:b?"Disclosed":"Reviewed",evidence:b?"Company update":"FBI historical account"});let c=new Map;for(let{articles:d,...p}of Qy){let h=[...d].sort((_,g)=>_.date.localeCompare(g.date))[0];l.set(p.id,{...p,title:h.title,date:h.date.slice(0,10),coverage:"Feed",sector:"Finance",actor:"Unknown",motive:"Unknown",evidence:"Selected bank reporting. Dates reflect the earliest linked publication.",reports:[],links:[]});for(let _ of d){let g=ei(_.link);i.some(m=>ei(m)===g)||(a.set(g,{..._,seen:a.get(g)?.seen}),c.set(g,p.id))}}let u=new Set([...a.values()].filter(d=>!d.link.includes("news.google.com/")).map(d=>d.source+"|"+d.title.toLowerCase())),f=[];for(let d of[...a.values()].sort((p,h)=>h.date.localeCompare(p.date))){if(d.origin==="search"&&!c.has(ei(d.link))&&u.has(d.source+"|"+d.title.toLowerCase()))continue;let p=o.get(ei(d.link)),h=JC.find(m=>m[0].includes(p)),_=c.get(ei(d.link))||(p===35?"E3830":"");if(h){let[m,v,y,b,T,M,x="Reported",S,D]=h;_="L"+m[0],l.has(_)||l.set(_,{id:_,org:v,c:y?[y]:[],sector:b,cat:T,impact:M,confidence:x,ai:S,records:D,title:d.title,date:d.date.slice(0,10),coverage:"Feed",evidence:"Editorial classification from attributed reporting. Location refers to organization or named target.",reports:[],links:[],actor:"Unknown",motive:"Unknown"})}let g=l.get(_);g&&g.reports.push(d),f.push({...d,id:_,item:g,seeded:p!==void 0})}i_(l,f,r);for(let[d,p]of l)d.startsWith("B_")&&!p.reports.length&&l.delete(d);return{all:[...l.values()],news:f}}var JC,s_=fe(()=>{Ky();r_();JC=[[[0],"Aerospace and defense firms","US","Defence industry","Campaign","A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.","Reported","AI-assisted campaign in SecurityWeek headline"],[[1,19,30],"Sompo","JP","Finance","Data breach","A supplier breach may have put insurance customer information at risk.","Reported","","Up to 27.57 million at risk"],[[3,16],"Voya Financial","US","Finance","Data breach","The company disclosed a breach involving financial advisors.","Disclosed"],[[5],"Yazio","DE","Technology","Data breach","A nutrition app reportedly lost control of user information.","Reported","","26.5 million users"],[[9],"Nestl\xE9","CH","Business","Data breach","The report describes exposure of email addresses.","Reported","","1 million addresses"],[[10],"Casio","JP","Business","Data breach","Casio says a breach at its provider Yotpo exposed customer information.","Disclosed","","1.35 million records"],[[12],"W3C","","Technology","Data breach","The standards body reset account passwords after unauthorized access.","Disclosed"],[[13],"DigiCert and Barnes & Noble","US","Business","Data theft","Compromised websites put payment card information at risk. Theft totals remain unclear."],[[15],"itch.io","US","Technology","Data breach","The game marketplace disclosed exposure affecting early adopters.","Disclosed"],[[20],"Dicker Data","AU","Technology","Intrusion","A report describes unauthorized access to cloud partner environments."],[[23,34],"USPS","US","Transportation","Intrusion","USPS acknowledged an attack. The reported theft remains a separate claim.","Disclosed"],[[25],"Jacksonville University","US","Education","Data theft","Qilin reportedly published documents with personal information about students and families.","Claim"],[[26],"Total Waste Solutions","BE","Business","Intrusion","A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear."],[[27],"Banks in Bangladesh","BD","Finance","Disruption","Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank."],[[28],"Allstate","US","Finance","Intrusion","Reporting examines staffing changes preceding an incident. A causal connection is unproven."],[[29],"CloudSEK","IN","Technology","Data theft","WhiteArmor claims it took company data. Independent confirmation is pending.","Claim"],[[31],"Kansas","US","Government","Disruption","Kansas declared a disaster in response to a cyberattack."],[[32],"Ivanti","US","Technology","Disruption","The provider halted IT service management cloud services following an attack.","Reported","DataBreaches describes the attack as AI-driven"],[[36],"City of Omaha","US","Government","Ransomware","Omaha acknowledged a ransomware incident amid state emergency declarations.","Disclosed"],[[37],"Fidelity UK","GB","Finance","Data breach","A UK investment platform reported a breach.","Disclosed"],[[39],"French accounting software provider","FR","Technology","Intrusion","Bank account testing was reported after a provider was attacked."]]});var zp,o_=fe(()=>{zp=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]]});var Vp,l_=fe(()=>{Vp=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]});var Gp,c_=fe(()=>{Gp=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]});var Hp,u_=fe(()=>{Hp=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]});var Wp,d_=fe(()=>{Wp=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]]});var qp,f_=fe(()=>{qp=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}],["path",{d:"m9 10 2 2 4-4"}]]});var Xp,h_=fe(()=>{Xp=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]]});var Yp,p_=fe(()=>{Yp=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]});var Zp,m_=fe(()=>{Zp=[["path",{d:"M12 13h4"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1"}],["path",{d:"M12 8h8"}],["path",{d:"M12 9a4.17 4.17 0 0 1-3 4"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2"}],["path",{d:"M6 18a4 4 0 0 1-2-7.465"}],["path",{d:"M6.004 5.125a4 4 0 0 0-2.526 5.77"}],["path",{d:"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518"}],["circle",{cx:"16",cy:"13",r:".5",fill:"currentColor"}],["circle",{cx:"18",cy:"3",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"21",r:".5",fill:"currentColor"}],["circle",{cx:"20",cy:"8",r:".5",fill:"currentColor"}]]});var Ad,g_=fe(()=>{Ad=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]]});var jp,x_=fe(()=>{jp=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]]});var Jp,v_=fe(()=>{Jp=[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M16 2v3"}],["path",{d:"M3 9h18"}],["path",{d:"M8 2v3"}],["path",{d:"M17 13h-6"}],["path",{d:"M13 17H7"}],["path",{d:"M7 13h.01"}],["path",{d:"M17 17h.01"}]]});var $p,y_=fe(()=>{$p=[["path",{d:"M12 16v5"}],["path",{d:"M16 14.639V21"}],["path",{d:"M20 10.656V21"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18.463V21"}],["path",{d:"M8 14.656V21"}]]});var Kp,__=fe(()=>{Kp=[["path",{d:"M20 6 9 17l-5-5"}]]});var Qp,b_=fe(()=>{Qp=[["path",{d:"m6 9 6 6 6-6"}]]});var em,S_=fe(()=>{em=[["path",{d:"m9 18 6-6-6-6"}]]});var tm,M_=fe(()=>{tm=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]]});var nm,w_=fe(()=>{nm=[["path",{d:"m16 18 6-6-6-6"}],["path",{d:"m8 6-6 6 6 6"}]]});var im,A_=fe(()=>{im=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48"}],["path",{d:"M15 6h1v4"}],["path",{d:"m6.134 14.768.866-.5 2 3.464"}],["circle",{cx:"16",cy:"8",r:"6"}]]});var rm,T_=fe(()=>{rm=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]]});var am,E_=fe(()=>{am=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]]});var Td,C_=fe(()=>{Td=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]]});var sm,R_=fe(()=>{sm=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]});var Ed,P_=fe(()=>{Ed=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02"}],["path",{d:"M2 12a10 10 0 0 1 18-6"}],["path",{d:"M2 16h.01"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2"}]]});var om,I_=fe(()=>{om=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]]});var lm,L_=fe(()=>{lm=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]]});var pl,k_=fe(()=>{pl=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M3 15h18"}],["path",{d:"M9 3v18"}],["path",{d:"M15 3v18"}]]});var cm,D_=fe(()=>{cm=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8"}]]});var um,N_=fe(()=>{um=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]});var dm,U_=fe(()=>{dm=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]]});var Cd,B_=fe(()=>{Cd=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]});var fm,F_=fe(()=>{fm=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]]});var hm,O_=fe(()=>{hm=[["path",{d:"M12.75 7.09a3 3 0 0 1 2.16 2.16"}],["path",{d:"M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568"}],["path",{d:"m2 2 20 20"}],["path",{d:"M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533"}],["path",{d:"M9.13 9.13a3 3 0 0 0 3.74 3.74"}]]});var pm,z_=fe(()=>{pm=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]});var mm,V_=fe(()=>{mm=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]});var gm,G_=fe(()=>{gm=[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"}]]});var xm,H_=fe(()=>{xm=[["path",{d:"M5 12h14"}]]});var vm,W_=fe(()=>{vm=[["path",{d:"M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z"}],["path",{d:"M12 17v4"}],["path",{d:"M8 21h8"}],["rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}]]});var ym,q_=fe(()=>{ym=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]]});var _m,X_=fe(()=>{_m=[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]]});var bm,Y_=fe(()=>{bm=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]});var Sm,Z_=fe(()=>{Sm=[["path",{d:"M15 18h-5"}],["path",{d:"M18 14h-8"}],["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"}],["rect",{width:"8",height:"4",x:"10",y:"6",rx:"1"}]]});var Mm,j_=fe(()=>{Mm=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]]});var wm,J_=fe(()=>{wm=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]]});var Am,$_=fe(()=>{Am=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]});var Tm,K_=fe(()=>{Tm=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]]});var Em,Q_=fe(()=>{Em=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]]});var Rd,e1=fe(()=>{Rd=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]]});var Pd,t1=fe(()=>{Pd=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]});var Cm,n1=fe(()=>{Cm=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]});var Rm,i1=fe(()=>{Rm=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5"}],["path",{d:"M16.5 7.5 19 5"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5"}],["path",{d:"M9 21a6 6 0 0 0-6-6"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"}]]});var Pm,r1=fe(()=>{Pm=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]]});var Im,a1=fe(()=>{Im=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]]});var Lm,s1=fe(()=>{Lm=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]});var km,o1=fe(()=>{km=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}]]});var Dm,l1=fe(()=>{Dm=[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M3 20V4"}]]});var Nm,c1=fe(()=>{Nm=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]]});var Um,u1=fe(()=>{Um=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]]});var Id,d1=fe(()=>{Id=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]]});var Bm,f1=fe(()=>{Bm=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]]});var Fm,h1=fe(()=>{Fm=[["path",{d:"M12 19h8"}],["path",{d:"m4 17 6-6-6-6"}]]});var Om,p1=fe(()=>{Om=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]});var zm,m1=fe(()=>{zm=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]]});var Vm,g1=fe(()=>{Vm=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]});var x1=fe(()=>{o_();l_();c_();u_();d_();f_();h_();p_();m_();g_();x_();v_();y_();__();b_();S_();M_();w_();A_();T_();E_();C_();R_();P_();I_();L_();k_();D_();N_();U_();B_();F_();O_();z_();V_();G_();H_();W_();q_();X_();Y_();Z_();j_();J_();$_();K_();Q_();e1();t1();n1();i1();r1();a1();s1();o1();l1();c1();u1();d1();f1();h1();p1();m1();g1();});var LR=mb(()=>{Pg();tx();ix();yx();Zf();Cx();Px();$i();ih();Ix();Vs();jy();oo();$y();s_();x1();var $C={Search:Im,ChevronDown:Qp,CalendarDays:jp,Earth:Td,Globe:lm,SlidersHorizontal:Um,Download:am,Shield:km,Activity:zp,Radio:Tm,ArrowRight:Gp,ArrowUpRight:Hp,Plus:Am,Minus:xm,Maximize:mm,Rotate3d:Rd,Mountain:_m,Satellite:Rm,RotateCcw:Cm,Info:um,Layers:Cd,Building2:Ad,X:Vm,ChevronRight:em,Sparkles:Id,Share2:Lm,MapPin:pm,ChartNoAxesCombined:$p,Landmark:dm,Newspaper:Sm,Telescope:Bm,BrainCircuit:Zp,AllTime:cm,ArrowLeft:Vp,Clock:tm,CalendarRange:Jp,MapPinOff:hm,ScanEye:Pm,Box:Yp,Bell:Wp,History:Pd,Volume2:Om,VolumeX:zm,Play:wm,Pause:Mm,MessagesSquare:gm,Bookmark:Xp,BookmarkCheck:qp,Fingerprint:Ed,Coins:im,Terminal:Fm,Code:nm,MonitorPlay:vm,Command:rm,Rewind:Em,SkipBack:Dm,SkipForward:Nm,Grid3X3:pl,Flame:om,Moon:ym,LayoutDashboard:fm,Network:bm,FileText:sm,Check:Kp},Ee=n=>document.querySelector(n),Rt=(n,e)=>Ee(n).innerHTML=e,ue=n=>String(n??"").replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),it=(n,e=17)=>`<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${$C[n].map(([t,i])=>"<"+t+" "+Object.entries(i).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("")}</svg>`,nt=(n,e,t="",i="")=>`<button data-a="${ue(n)}" class="${t}" ${i?'title="'+ue(i)+'" aria-label="'+ue(i)+'"':""}>${e}</button>`,ot=(n,e,t,i="",r="")=>'<button data-a="'+ue(n)+'" class="tool '+i+'" aria-label="'+ue(t)+'" data-hint="'+ue(t)+'">'+it(e,20)+r+"</button>",Wm=["Overview","Workspace","Incidents","Analytics","Insights","News","Outlook"],qm="2022-11-30",gl=n=>new Date(n).toISOString().slice(0,10),Ur=()=>gl(Date.now()),Cs=n=>gl(Date.now()-864e5*n),Oe=Object.fromEntries(new URLSearchParams(location.search)),pt=Wm.includes(Oe.view)?Oe.view:Wm[0],ti=0,kd="Newest",Nd=hl,Vi=!1,_t=()=>{},yt={},sn=[],wl=[],Ut=[],Ud=[],vi={},$t="Incidents",Fi=!1;delete Oe.view;$t=Oe.metric==="Reports"?"Reports":"Incidents";delete Oe.metric;Oe.start&&!/^\d{4}-\d{2}-\d{2}$/.test(Oe.start)&&(Oe.start="");Oe.end&&!/^\d{4}-\d{2}-\d{2}$/.test(Oe.end)&&(Oe.end="");var Xn=n=>n.toLocaleString("en-US"),zr=n=>`<time tabindex="0" data-time="${ue(n)}" title="${ue(new Date(n).toString()+" \xB7 "+new Date(n).toUTCString())}">${T1(n)}</time>`;function T1(n){let e=Math.max(0,Math.floor((Date.now()-Date.parse(n))/6e4));return e<1?"Just now":e<60?e+" min ago":e<1440?Math.floor(e/60)+" hr ago":e<2880?"1 day ago":Math.floor(e/1440)+" days ago"}var pr={country:"Country",region:"Region",sector:"Sector",cat:"Attack type",actor:"Actor type",motive:"Motive",ai:"AI involvement",confidence:"Confidence",coverage:"Coverage"},Ma=n=>[...new Set(n)].sort(),KC=async n=>{let e=await fetch(n,{signal:AbortSignal.timeout(25e3)});if(!e.ok)throw Error();return e.json()},Vt=n=>on[n]?.[0]||"Unlocated",Bd=n=>on[n]?String.fromCodePoint(...[...n].map(e=>127397+e.charCodeAt(0))):"\u25CC",on,xl,E1,yi=n=>n.c.map(Vt).join(", ")||"Unlocated",Xm=n=>$t==="Reports"?n.reports.length:1,bl=n=>n.reduce((e,t)=>e+Xm(t),0);function Fd(n,e=Ut){let t={};for(let i of e)for(let r of n==="country"?i.c:[i[n]])Xm(i)&&(t[r]=(t[r]||0)+Xm(i));return t}var C1=n=>Object.entries(n).sort((e,t)=>t[1]-e[1]);function v1(n,e,t=!1){if(e.banks&&!Zt(n)||!t&&(e.start&&n.date<e.start||e.end&&(!n.date||n.date>e.end))||e.q&&!t&&!n.search.includes(e.q.toLowerCase()))return!1;for(let i in pr)if(e[i]){if(i==="country"){if(e[i]==="??"?n.c.length:!n.c.includes(e[i]))return!1}else if(i==="region"){if(!n.c.some(r=>on[r]?.[1]===e[i]))return!1}else if(i==="ai"){if(!!n.ai!=(e.ai==="Explicit"))return!1}else if(e[i]!==n[i])return!1}return!0}function Ym(n){pt==="Overview"&&(n={...n,banks:"1"});let e=new Set,t=new Map;return Ud=wl.filter(i=>n.start&&i.date.slice(0,10)<n.start||n.end&&i.date.slice(0,10)>n.end||n.q&&!(i.title+" "+i.source+" "+(i.item?.search||"")).toLowerCase().includes(n.q.toLowerCase())||(i.item?!v1(i.item,n,!0):n.banks||Object.keys(pr).some(r=>n[r]))?!1:(i.item&&(e.add(i.id),t.has(i.id)||t.set(i.id,[]),t.get(i.id).push(i)),!0)),sn.filter(i=>i.coverage==="Feed"||$t==="Reports"?e.has(i.id):v1(i,n)).map(i=>({...i,reports:t.get(i.id)||[]}))}function R1(){let n=sn.filter(d=>Zt(d)&&d.date),e=Ut.filter(Zt),t=nf(n),i={},r=new Map,a=0,s=0;for(let d of e){if(d.money){let[p,h]=d.money;i[p]=(i[p]||0)+h}d.recordCount>0&&(a+=d.recordCount,s++),At(d)&&r.set(At(d),(r.get(At(d))||0)+1)}let o=Object.entries(i).map(([d,p])=>ue(d)+" "+Xn(p)).join(" \xB7 "),l=(d,p,h)=>"<div><small>"+d+"</small><strong>"+p+"</strong><small>"+h+"</small></div>",c=t.periods.map(([d,p,h])=>l(d+" days",Xn(p),Xn(h)+" in prior "+d+" days")).join(""),u=t.warning?"Elevated reporting volume":"48-hour reporting volume",f=[...r].sort((d,p)=>p[1]-d[1]).slice(0,4).map(([d,p])=>ue(d)+" \xD7 "+p).join(" \xB7 ");return'<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+nt("go:Outlook",it("Telescope")+" Forecast","chip")+ot("method","Info","Calculation details")+'</div></div><div class="metrics">'+c+'</div><div class="signal '+(t.warning?"high":"")+'">'+it("Activity")+"<span><b>"+u+"</b> \xB7 "+t.recent+" distinct incidents \xB7 "+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+l("Reported amounts",o||"Unknown","Includes provisional amounts before recovery")+l("Exposed records",s?Xn(a):"Unknown",s+" incidents with exact record counts")+l("Explicit AI mentions",e.filter(d=>d.ai).length,"Linked bank incidents")+"</div><small>Named groups in reports \xB7 "+(f||"None identified")+"</small></section>"}function QC(n){let e=[...xl.map(r=>({...r,coverage:"Archive",reports:[]})),...n.history.map(r=>({...r,reports:[]})),...n.events.map(r=>({...r,reports:[]}))],t=new Map(e.map(r=>[r.id,r])),i=n.articles.map(r=>{let a=t.get(r.id);return a&&a.reports.push(r),{...r,item:a}});return{all:e,news:i}}function P1(){({all:sn,news:wl}=yt.intel?.version===2?QC(yt.intel):a_(xl,E1,yt.rows||[],yt.withdrawn,on));for(let n of sn)Zt(n)&&Object.assign(n,rx(n));qd();for(let n of sn)n.search=[n.title,n.org,...n.aliases||[],...Wi.find(e=>e[0]===n.org)?.slice(2)||[],n.impact,n.cat,n.sector,n.actor,yi(n),n.id,...n.reports.map(e=>e.title+" "+e.source)].join(" ").toLowerCase()}var Fr=!1,Jd=matchMedia("(prefers-reduced-motion: reduce)").matches,Sa=!1,ba,ws=!1,ml,y1,Rs,As,qn=[],Oi=0,Or=document.createElement("div");Or.id="arrival";Or.setAttribute("role","status");document.body.append(Or);function I1(){if(!(!ws||!ba))for(let[n,e]of[587,880].entries()){let t=ba.createOscillator(),i=ba.createGain(),r=ba.currentTime+n*.12;t.frequency.value=e,t.connect(i).connect(ba.destination),i.gain.setValueAtTime(.001,r),i.gain.exponentialRampToValueAtTime(.064,r+.025),i.gain.exponentialRampToValueAtTime(.001,r+.36),t.start(r),t.stop(r+.4)}}function eR(n){let e=n.filter(t=>t.date&&!ml?.has(t.id)&&Date.now()-Date.parse(t.date)<864e5);if(ml&&e.length){_t("burst",new Set(e.flatMap(i=>i.item.c))),clearTimeout(b1),b1=setTimeout(()=>_t("burst",new Set),45e3);let t=e.find(i=>Sl(i.item))||e[0];Or.innerHTML=nt("arrival:"+t.id,it("Bell")+"<span>"+(Sl(t.item)?"Watchlist alert":"New bank incident")+"<br><b>"+ue(t.item.org)+" \xB7 "+ue(yi(t.item))+"</b></span>"+it("ArrowRight"))+ot("dismiss","X","Dismiss"),clearTimeout(y1),y1=setTimeout(()=>Or.replaceChildren(),9e3),I1()}ml=new Set([...ml||[],...n.map(t=>t.id)])}function Ts(n,e=[]){if(n){if(clearTimeout(Rs),!Zt(n)||!on[n.c[0]]||Ee("#detail").open||(Gi(),(pt!=="Overview"||!Ut.some(t=>t.id===n.id))&&(pt="Overview",$t="Incidents",gi({},!0)),document.fullscreenElement||Ee("#middle").scrollIntoView({block:"center",behavior:"instant"}),Vi=!1,_t("spin",!1),Ea(),_t("fly",n.c[0]),Jd))return Br(n,e);Rs=setTimeout(()=>Br(n,e),780)}}function Gi(){clearInterval(As),As=null;let n=Ee('[data-a="replay"]');n&&(n.innerHTML=it("Play"),n.dataset.hint="Play timeline",n.setAttribute("aria-label",n.dataset.hint))}function L1(){return Fr=!1,qn=Ut.filter(n=>n.date&&on[n.c[0]]).sort((n,e)=>n.date.localeCompare(e.date)),Oi=0,qn.length?'<div class="replay"><div class="transport">'+ot("rewind","Rewind","Rewind")+ot("prevEvent","SkipBack","Previous incident")+ot("replay","Play","Play timeline")+ot("nextEvent","SkipForward","Next incident")+nt("speed",_a+"\xD7","pace","Playback speed")+'</div><input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(qn.length-1)+'" value="0"><button data-a="event" id="event">'+ue(qn[0].date+" \xB7 "+qn[0].org)+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay \xD7</button></div>':""}function Od(n){Oi=n,Fr=!0;let e=qn[n],t=qn.slice(0,n+1),i={};for(let r of t)for(let a of r.c)i[a]=(i[a]||0)+1;_t("data",i),_t("recent",new Set(e.c)),_t("banks",{only:!0,pins:new Map(Object.keys(i).map(r=>[r,Ds(t.filter(a=>a.c.includes(r)).at(-1))+" \xB7 "+Vt(r)]))}),Ee("#returnLive").hidden=!1,Ee("#scrub").value=n,Ee("#event").textContent=e.date+" \xB7 "+e.org,_t("fly",e.c[0]),_t("links",$1(e))}function tR(){let n=Ut.filter(e=>e.loss||e.records).sort((e,t)=>t.date.localeCompare(e.date));return n.length?'<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident \xB7 estimates may change</small>'+n.map(e=>nt("detail:"+e.id,"<b>"+ue(e.org)+"</b><span>"+ue([e.loss,e.records].filter(Boolean).join(" \xB7 "))+"</span>"+it("ChevronRight"))).join("")+"</section>":""}function nR(){if(Jd)return;let n=Ee("#hub .metrics strong");if(!n)return;let e=n.textContent,t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/640));n.textContent=e.replace(/[0-9,]+/g,s=>Xn(Math.round(Number(s.replaceAll(",",""))*(1-(1-a)**4)))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}function iR(){let n=Ee("#summary .big"),e=bl(Ut);if(Jd||!n||!e)return;let t=performance.now();function i(r){if(!n.isConnected)return;let a=Math.min(1,Math.max(0,(r-t)/550));n.textContent=Xn(Math.round(e*(1-(1-a)**3))),a<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var bn=()=>sn.filter(Zt).sort(Mn),$d=[["watchdesk","Radio","Service watch"],["analyst","MessagesSquare","Incident analyst"],["watch","Bookmark","Watchlist"],["groups","Fingerprint","Threat groups"],["finance","Coins","Financial impact"],["compare","CalendarRange","Compare periods"],["console","Terminal","Processing terminal"],["api","Code","Developer API"],["room","MonitorPlay","War room"],["palette","Command","Commands \xB7 \u2318 K"]],rR=$d.filter(([n])=>n!=="analyst").map(([n,e,t])=>ot("hub:"+n,e,t)).join(""),Nt=document.createElement("dialog");Nt.id="hub";document.body.append(Nt);var Ps="",yn=new Set,hr=[],Es=[],vl="",xi=!1,_a=1,yl,zd,_n=[],Vd=0,fr=!1;try{yn=new Set(JSON.parse(localStorage.watchBanks||"[]"))}catch{}var Sl=n=>yn.has("bank|"+n.org)||n.c.some(e=>yn.has("country|"+Vt(e)))||!!At(n)&&yn.has("group|"+At(n)),$m=n=>ot("follow:"+encodeURIComponent(n),yn.has(n)?"BookmarkCheck":"Bookmark",(yn.has(n)?"Unfollow ":"Follow ")+n.split("|")[1],yn.has(n)?"on":""),Ta=n=>n.period||Lt(n)?.slice(0,10)||"Undated",Km=n=>{let e=fc[n.id]||fc[bn().find(t=>t.org===n.org&&fc[t.id])?.id];return e?'<img width="30" height="30" class="insignia" src="/marks/'+ue(e[0])+'" alt="'+ue(n.org)+' site icon">':it("Landmark",21)},Kd=n=>nt("detail:"+n.id,Km(n)+"<span><b>"+ue(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b><small>"+ue(Ta(n)+" \xB7 "+n.cat+" \xB7 "+yi(n))+"</small></span>"+it("ChevronRight"),"case"),Al=n=>n.map(Kd).join("")||'<p class="muted">No incidents in this selection.</p>',k1=ex({banksNow:bn,esc:ue,icon:it,geo:Vt,locations:yi,launchRow:Gd,mark:Km}),ni=vx({banksNow:bn,esc:ue,btn:nt,icon:it,geo:Vt,external:(...n)=>jt(...n),chat:()=>yt.chatEnabled,signals:()=>yt.serviceSignals||[]});Nt.addEventListener("close",()=>{!Nt.open&&ni.has(location.hash.slice(1))&&history.replaceState(null,"",location.pathname+location.search)});var _1=Object.fromEntries([...$d,...ni.tabs].map(([n,,e])=>[n,e]));function D1(){let n=sc(bn());return nt("hub:index",'<span class="dial" style="--score:'+n.score+'%"><b>'+n.score+"</b></span><span><small>THREAT INDEX</small><strong>"+n.label+"</strong><small>7 days \xB7 Worldwide</small></span>"+it("ChevronRight"),"indexBadge","How the threat index works")}function aR(){let n=sc(bn());return D1()+"<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>"+["Frequency \xB7 4 per incident, up to 40","Reach \xB7 5 per country, up to 25","Severity \xB7 5 per disruption, theft or ransomware incident, up to 20","Impact \xB7 5 per quantified monetary or record loss, up to 15"].map((e,t)=>'<div class="split"><span>'+e+"</span><strong>+"+n.factors[t]+"</strong></div>").join("")+"<p>0\u201320 Minimal \xB7 21\u201340 Guarded \xB7 41\u201360 Elevated \xB7 61\u201380 Severe \xB7 81\u2013100 Critical</p><p>"+n.single+" of "+n.week.length+" incidents have only one linked report. Publication delays and missing figures can lower the score.</p>"+Al(n.week)}var Hi=Ex({state:()=>({data:yt,C:on,rows:bn()}),esc:ue,btn:nt,tool:ot,icon:it,geo:Vt,locations:yi,external:(...n)=>jt(...n),go:dr,matched:Sl,listRows:Al,launch:Gd}),b1;function sR(n){let e=bn().filter(a=>a.org===n.org&&n.org!=="Not available"&&a.c.some(s=>n.c.includes(s))),t=At(n),i={E2773:"China \u2194 United States \xB7 ICBC and its affected US operations",E752:"Vietnam \u2194 Philippines \xB7 banks named in the same campaign"}[n.id],r=e.length?e:[n];return'<section class="profile"><div class="line">'+Km(n)+"<b>"+ue(n.org==="Not available"?"Unnamed banking institution":n.org)+"</b>"+(n.org==="Not available"?"":$m("bank|"+n.org))+ot("ask:"+n.id,"MessagesSquare","Ask about this incident")+'</div><div class="tags">'+n.c.map(a=>nt("follow:"+encodeURIComponent("country|"+Vt(a)),it(yn.has("country|"+Vt(a))?"BookmarkCheck":"Bookmark",14)+" "+ue(Vt(a)),"chip")).join("")+(t?nt("group:"+encodeURIComponent(t),it("Fingerprint")+" "+ue(t),"chip"):"")+(jn[n.c[0]]?nt("city:"+n.c[0],it("MapPin")+" "+ue(jn[n.c[0]][0])+" \xB7 capital","chip"):"")+"</div>"+(i?"<small>"+ue(i)+"</small>":"")+"<p>"+ue(n.impact)+"</p>"+Hi.exposure(n,r)+"<details><summary>Incident history \xB7 "+r.length+" &nbsp; / &nbsp; Linked reports \xB7 "+r.reduce((a,s)=>a+s.reports.length,0)+"</summary>"+r.map(a=>Kd(a)+a.reports.map(s=>'<div class="ref">'+ue(s.date.slice(0,10))+" \xB7 "+jt(s.link,s.source)+"<br>"+ue(s.title)+"</div>").join("")).join("")+"</details></section>"}function oR(n){let e=bn().filter(r=>At(r)),t=Ma(e.map(At));if(!n)return"<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>"+t.map(r=>nt("group:"+encodeURIComponent(r),it("Fingerprint")+"<span><b>"+ue(r)+"</b><small>"+e.filter(a=>At(a)===r).length+" linked incidents</small></span>"+it("ChevronRight"),"case")).join("");let i=e.filter(r=>At(r)===n);return'<div class="line">'+ot("hub:groups","ArrowLeft","All groups")+"<h3>"+ue(n)+"</h3>"+$m("group|"+n)+"</div><p>"+ue(Vf[n]?"Also referenced as "+Vf[n]+" \xB7 ":"")+ue(Ma(i.flatMap(r=>r.c.map(Vt))).join(", "))+"</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>"+i.map(r=>Kd(r)+"<p>"+ue(r.title)+" \xB7 "+ue(r.confidence)+"</p>"+jt(Ji(r),"Evidence")).join("")}function lR(){let n=bn();return'<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+[...Ma(n.filter(t=>t.org!=="Not available").map(t=>"bank|"+t.org)),...Ma(n.flatMap(t=>t.c.map(i=>"country|"+Vt(i)))),...Ma(n.filter(At).map(t=>"group|"+At(t)))].filter(t=>!yn.has(t)).map(t=>'<option value="'+ue(t)+'">'+ue(t.replace("|"," \xB7 "))+"</option>").join("")+"</select>"+ot("addWatch","Plus","Follow selection")+'</div><div class="tags">'+[...yn].map(t=>nt("follow:"+encodeURIComponent(t),ue(t.split("|")[1])+" \xD7","chip")).join("")+"</div>"+Al(n.filter(Sl))}function N1(){let n=yt.runs||[];return'<div class="line"><div class="eyebrow">Cloudflare \xB7 UTC \xB7 Last 24 checks</div>'+ot("poll","RotateCcw","Refresh log")+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(n.map(e=>"<section><div><time>"+ue(e.at.slice(11,19))+"</time> IMPORT &nbsp; "+Number(e.count)+" read \xB7 "+Number(e.added)+" new"+(e.revised!=null?" \xB7 "+e.revised+" revised":"")+"</div>"+(e.events||[]).map(t=>nt("detail:"+t.id,"\u21B3 "+ue(t.kind+" \xB7 "+t.org+" \xB7 "+t.count),"link")).join("")+(e.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+ue(e.errors.join(" \xB7 "))+"</div>":"")+"</section>").join("")||"Waiting for an import log.")+"</div>"}function cR(){return'<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(n=>"<fieldset><legend>Period "+(n?"B":"A")+'</legend><input aria-label="Start '+n+'" type="date" value="'+Cs(29+30*n)+'"><input aria-label="End '+n+'" type="date" value="'+Cs(30*n)+'"><div></div></fieldset>').join("")+'</div><p id="delta"></p>'}function U1(){let n=[];for(let e of Nt.querySelectorAll("fieldset")){let[t,i]=[...e.querySelectorAll("input")].map(s=>s.value),r=t&&i&&t<=i,a=bn().filter(s=>Lt(s)&&Ta(s)>=t&&Ta(s)<=i);e.querySelector("div").innerHTML=r?"<strong>"+a.length+" incidents</strong><small>"+new Set(a.flatMap(s=>s.c)).size+" countries \xB7 "+a.filter(s=>s.ai).length+" AI mentions</small>"+Al(a):"Select a valid range.",n.push(r?a.length:null)}Ee("#delta").textContent=n.includes(null)?"":"A minus B \xB7 "+(n[0]-n[1])+" incidents"}function uR(){return'<input type="search" id="commands" placeholder="Find a command, bank or country\u2026" aria-label="Find a command"><div id="results"></div>'}function B1(n=""){let e=t=>t.toLowerCase().includes(n.toLowerCase());Rt("#results",[...$d.slice(0,-1),["index","Activity","Threat index"]].filter(t=>e(t[2])).map(([t,i,r])=>nt("hub:"+t,it(i)+" "+r,"case")).join("")+(n.trim()&&e("CSB Bank Catholic Syrian Bank India")&&Ua(bn())?nt("hub:watchdesk",it("Radio")+" CSB Bank \xB7 Service watch","case"):"")+bn().filter(t=>e(t.org+" "+yi(t))).map(Kd).join(""))}function zi(n,e=""){if(n==="room")return F1();Gi(),clearTimeout(Rs),Ee("#detail").open&&Ee("#detail").close(),Ns(),Ps=n,Nt.classList.toggle("rdWide",ni.has(n)),ni.has(n)&&history.replaceState(null,"","#"+n),Nt.classList.toggle("chatPanel",n==="analyst"),Nt.setAttribute("closedby",n==="analyst"?"any":"closerequest"),Nt.setAttribute("aria-label",_1[n]||"Bankrupt Threat Index");let t=document.fullscreenElement||document.body;Nt.parentElement!==t&&t.append(Nt),Nt.innerHTML='<div class="line"><h2>'+it([...$d,...ni.tabs].find(i=>i[0]===n)?.[1]||"Activity",20)+" "+ue(_1[n]||"Bankrupt Threat Index")+"</h2>"+ot("close","X","Close panel")+'</div><section class="inside">'+(ni.has(n)?ni.render(n):{index:aR,console:N1,groups:()=>oR(e),watch:lR,compare:cR,palette:uR,analyst:dR}[n]())+"</section>",Nt.open||Nt.showModal(),Ns(),Nt.scrollTop=0,n==="palette"&&(B1(),Ee("#commands").focus()),n==="compare"&&U1(),n==="finance"&&nR(),n==="analyst"&&Ml()}function S1(n,e){if(n){yn.has(n)?yn.delete(n):yn.add(n);try{localStorage.watchBanks=JSON.stringify([...yn])}catch{}if(Nt.open&&Ps==="watch")return zi("watch");e.classList.contains("chip")?e.querySelector("svg").outerHTML=it(yn.has(n)?"BookmarkCheck":"Bookmark",14):e.outerHTML=$m(n)}}var Dd=!1;function dR(){return Dd=!!yt.chatEnabled,`<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${["Daily forecast","Banks attacked this week","Reported losses","Which threat groups?"].map(n=>nt("prompt",n,"chip")).join("")}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident\u2026" aria-label="Incident question" ${Dd?"":'aria-describedby="chatOffline"'}>${ot("submitQuestion","ArrowRight","Send question")}</form>
 ${Dd?"":'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${nt("clearChat","Clear conversation","link")}`}function fR(){Ee("#discussion")&&(Ee("#discussion").scrollTop=Ee("#discussion").scrollHeight)}function Ml(){!Nt.open||Ps!=="analyst"||(Rt("#discussion",hr.join("")+(xi?"<small>Reading incident evidence\u2026</small>":"")),Ee("#starters").hidden=!!hr.length,Ee('[data-a="clearChat"]').hidden=!hr.length||xi,Ee("#ask button").disabled=xi,Ee("#question").disabled=xi,xi||Ee("#question").focus({preventScroll:!0}),fR())}async function Zm(n,e){if(xi||!n.trim())return;let t=Rx(n),i=t?ng():null,{intro:r,found:a}=t?{found:[]}:e?{intro:"Selected incident \xB7 "+Ta(e),found:[e]}:Z0(bn(),n,on,Es),s=a.slice(0,6);Es=s.map(u=>u.id),hr.push('<p class="question">'+ue(n)+"</p>"),xi=!0,Ee("#question").value="",Ml();let o="",l="";if(Dd&&yt.chatEnabled&&(s.length||t&&!i.reason))try{let u=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({q:n,previous:vl,ids:Es}),signal:AbortSignal.timeout(35e3)});if(u.ok){let f=await u.json();o=f.answer,t&&f.forecast&&(i=f.forecast)}else l=u.status===429?"Chat rate limit reached. Try again in a minute.":"AI unavailable. Showing linked evidence."}catch{l="AI unavailable. Showing linked evidence."}vl=o&&!t?n:"";let c=t?nt("showForecast","View forecast and data \u2197","link"):s.map((u,f)=>'<div class="source">'+nt("detail:"+u.id,"["+(f+1)+"] "+ue(u.org)+" \xB7 "+ue(Ta(u)),"link")+jt(Ji(u),"Source")+"</div>"+(o?"":"<small>"+ue([u.cat,At(u),u.impact,u.loss,u.records].filter(Boolean).join(" \xB7 "))+"</small>")).join("");hr.push('<div class="answer"><b>'+ue(t?_R(i):r)+"</b><p>"+ue(o||l)+"</p>"+c+"</div>"),hr=hr.slice(-16),xi=!1,Ml()}Nt.onkeydown=n=>{n.target.id==="commands"&&n.key==="Enter"&&(n.preventDefault(),Ee("#results button")?.click())};Nt.onsubmit=n=>{n.preventDefault(),n.target.id==="ask"&&Zm(Ee("#question").value)};function Qd(){if(!_n.length)return Is();if(fr)return;let n=_n[Vd++%_n.length];zd?.();let e=sc(bn());_t("spin",!1),_t("fly",n.c[0]),Rt("#roomPanel",'<div class="eyebrow">Monitoring \xB7 '+String((Vd-1)%_n.length+1).padStart(2,"0")+" / "+_n.length+"</div><h2>"+ue(n.org)+'</h2><div class="muted">'+ue(yi(n)+" \xB7 "+Ta(n))+'</div><section class="model"><div id="roomModel"></div></section><strong>'+ue(n.cat)+" \xB7 "+ue(n.confidence)+"</strong><p>"+ue(n.impact)+"</p>"+nt("roomCase:"+n.id,"Inspect report \u2197","link")),Rt("#roomStats","<strong>"+e.score+" / 100</strong> "+e.label+" \xB7 "+e.week.length+" incidents in 7 days \xB7 "+e.places+" countries"),zd=Bp(Ee("#roomModel"),Ds(n)),clearTimeout(yl),yl=setTimeout(()=>{_t("focus",""),_t("spin",!Jd),yl=setTimeout(Qd,5500)},8500)}function F1(){if(Nt.close(),Gi(),clearTimeout(Rs),pt!=="Overview"&&dr("Overview"),_n=Ut.filter(n=>n.date&&on[n.c[0]]).sort(Mn).slice(0,12),!_n.length)return ii("War room","<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>");Vd=0,fr=!1,Vi=!1,Fr=!1,ks(),Ee("#hero").classList.add("war"),document.body.classList.add("presenting"),Rt("#broadcast",'<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+ot("pauseRoom","Pause","Pause tour")+ot("nextRoom","ArrowRight","Next incident")+ot("endRoom","X","Exit war room")+'</div><aside id="roomPanel"></aside>'),Qd()}function Is(){clearTimeout(yl),zd?.(),zd=null,_n=[],Ee("#hero").classList.remove("war"),document.body.classList.remove("presenting"),Rt("#broadcast",""),_t("spin",!1),_t("focus",Oe.country),Ea()}function O1(){fr=!fr,clearTimeout(yl),_t("spin",!1),Ee('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom",fr?"Play":"Pause",fr?"Resume tour":"Pause tour"),fr||(Vd--,Qd())}function Gd(n){if(n)return Nt.open&&Nt.close(),_n.length&&Is(),Br(n)}function Gm(n){qn.length&&(Gi(),Vi=!1,_t("spin",!1),Ea(),Od(Math.max(0,Math.min(n,qn.length-1))))}document.addEventListener("keydown",n=>{if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k")return n.preventDefault(),_n.length&&Is(),Ee("#drawer").open&&Ee("#drawer").close(),zi("palette");if(n.key==="Escape"&&_n.length)return Is();if(n.target.id==="search"&&n.key==="Enter"&&!n.isComposing&&pt==="Overview"&&Oe.q?.trim()){let e=Ut.filter(Zt).sort(Mn),t=e.filter(r=>r.org.toLowerCase()===Oe.q.trim().toLowerCase()),i=t.length?t:e;if(i.length&&new Set(i.map(r=>r.org)).size===1)return n.preventDefault(),Ts(i[0],i)}if(!(n.target.matches("input,select,textarea,[contenteditable]")||document.querySelector("dialog[open]")||n.metaKey||n.ctrlKey||n.altKey)){if(_n.length){n.key===" "&&(n.preventDefault(),O1());return}n.key==="/"&&(n.preventDefault(),Ee("#search").focus()),n.key==="d"&&Hi.click("board"),n.key==="w"&&F1(),n.key==="t"&&zi("console"),n.key==="a"&&zi("analyst")}});var Wn=Ee("#notifications"),Hd=[],Wd=new Set;try{Wd=new Set(JSON.parse(localStorage.getItem("bankocalypse.seen")||"[]"))}catch{}function z1(){for(let n of Hd)Wd.add(n.id);try{localStorage.setItem("bankocalypse.seen",JSON.stringify([...Wd].slice(-200)))}catch{}V1()}function V1(){let n=Hd.filter(t=>!Wd.has(t.id)).length,e=Ee("#alertCount");e.hidden=!n,e.textContent=n||"",Ee("#bell").setAttribute("aria-label","Notifications"+(n?", "+n+" unread":""))}function hR(){Rt("#dock",rR),Rt("#clock",(location.hostname.startsWith("bankrupt-research-preview.")?"PREVIEW \xB7 ":"")+it("Radio",15)+"<time></time>");let n=()=>Ee("#clock time").textContent=new Date().toISOString().slice(11,19)+" UTC";n(),setInterval(n,1e3),Rt("#right",'<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+it("Bell",21)+'<span id="alertCount" hidden></span></button>'+ot("export","Download","Export CSV","export")),Rt("footer",nt("method","Data & methodology \xB7 EuRepoC / CC BY-NC 4.0","link")+ot("share","Share2","Copy view link")),Wn.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+it("X",18)+'</button></div><div id="alerts"></div>',Wn.addEventListener("beforetoggle",e=>{e.newState==="open"&&(Ns(),Sa=!1,qd(),z1())})}function qd(){let n=ax(sn,1/0),t=pg(sn.filter(Zt),on).map(a=>'<div class="signal high">'+it("Activity")+"<span>"+ue(a.region)+" \xB7 "+a.recent+" incidents in 48 hours \xB7 prior average "+a.baseline.toFixed(1)+" \xB7 leading type "+ue(a.top)+"</span></div>").join("");Wn.querySelector("#warnings")||Ee("#alerts").insertAdjacentHTML("beforebegin",'<div id="warnings"></div>'),Rt("#warnings",'<div class="missedNotice">'+Hi.missed()+"</div>"+t+(yn.size?nt("hub:watch",it("Bookmark",15)+" "+n.filter(a=>Sl(a.item)&&$r(a.item,7)).length+" watchlist incidents \xB7 7 days","watchLink"):"")),Hd=n.slice(0,3),eR(n),Rt("#noticeTools",ot("sound",ws?"Volume2":"VolumeX",ws?"Mute alerts":"Enable alert sound",ws?"on":"")+ot("history",Sa?"Bell":"History",Sa?"Latest three":"Incident history")),Wn.querySelector("small").textContent=Sa?"Bank incident history":"Latest 3 bank incidents worldwide";let i=document.activeElement?.dataset.a,r=Wn.contains(document.activeElement);Rt("#alerts",(Sa?n:Hd).map(a=>xR(a,a.date?void 0:"Archive \xB7 "+a.item.date,!0)).join("")||"<p>No bank reports available.</p>"),r&&i&&[...Wn.querySelectorAll("[data-a]")].find(a=>a.dataset.a===i)?.focus({preventScroll:!0}),Wn.matches(":popover-open")?z1():V1()}var Ld;function Us(){return Ld||(Ld=pR().finally(()=>{Ld=null})),Ld}async function pR(){try{let n=await fetch("/api",{headers:{"X-Intel":yt.intel?.created||"initial"},signal:AbortSignal.timeout(15e3)});if(!n.ok)return;let e=await n.json(),t=e?.forecast?.from!==yt.forecast?.from||e?.forecast?.reason!==yt.forecast?.reason,i=e?.edition?.date!==yt.edition?.date||e?.edition?.summary!==yt.edition?.summary||e?.reportAI!==yt.reportAI;if(e?.unchanged&&["updates","posts"].some(s=>Array.isArray(e[s])&&JSON.stringify(yt[s])!==JSON.stringify(e[s]))){let s=new Set([...document.querySelectorAll(".liveStory > details[open]")].map(o=>o.parentNode.querySelector("h2")?.textContent));for(let o of["updates","posts"])Array.isArray(e[o])&&(yt[o]=e[o]);if(pt==="Overview"&&tg(!0),pt==="News"){Aa();for(let o of document.querySelectorAll(".liveStory > details"))s.has(o.parentNode.querySelector("h2")?.textContent)&&(o.open=!0)}}if(e?.unchanged&&JSON.stringify(yt.serviceSignals||[])!==JSON.stringify(e.serviceSignals||[])&&(yt.serviceSignals=e.serviceSignals||[],pt==="Overview"&&Ee(".rdRibbon")&&(Ee(".rdRibbon").outerHTML=ni.ribbon()),Nt.open&&Ps==="watchdesk"&&Rt("#hub .inside",ni.render("watchdesk"))),e?.unchanged&&(yt.edition=e.edition,yt.reportAI=e.reportAI,yt.runs=e.runs,yt.chatEnabled=e.chatEnabled,yt.forecast=e.forecast),e?.unchanged&&(Hi.capture(),i&&pt==="Workspace"&&Aa()),e?.unchanged&&t&&pt==="Outlook"&&Aa(),e?.unchanged&&t&&pt==="Overview"&&Rt("#homeProjection",J1()),e?.runs&&Nt.open&&Ps==="console"&&(yt.runs=e.runs,Rt("#hub .inside",N1())),!e||e.unchanged){pt==="Overview"&&!As&&!_n.length&&!Fr&&ks();return}let r=i||t||e.intel?.created!==yt.intel?.created||["rows","posts","updates","withdrawn"].some(a=>JSON.stringify(e[a])!==JSON.stringify(yt[a]));yt=e;try{localStorage.desk=JSON.stringify(e)}catch{}r?(P1(),Hi.capture(),Tl(!1),_n.length&&(_n=Ut.filter(a=>a.date&&on[a.c[0]]).sort(Mn).slice(0,12))):(Hi.capture(),pt==="Overview"&&!Fr&&ks())}catch{}}function gi(n,e=!1){Oe=e?{...n}:{...Oe,...n},ti=0,Tl()}var _l;function Tl(n=!0){if(Gi(),clearTimeout(Rs),Ut=Ym(Oe),vi=Fd("country"),n){let s=new URLSearchParams(Object.entries(Oe).filter(([,o])=>o));pt!=="Overview"&&s.set("view",pt),$t!=="Incidents"&&s.set("metric",$t),history.replaceState(null,"",location.pathname+(s.size?"?"+s:""))}Rt("#nav",Wm.map((s,o)=>ot("go:"+s,["Landmark","LayoutDashboard","Shield","ChartNoAxesCombined","BrainCircuit","Newspaper","Telescope"][o],s,pt===s?"active":"")).join(""));let e=pt==="Overview",t=Oe.start===qm&&!Oe.end?"AI era":!Oe.start&&!Oe.end?"All time":Oe.start===Cs(6)&&!Oe.end?"Last 7 days":Oe.start===Cs(29)&&!Oe.end?"Last 30 days":"Custom dates",i=(s,o,l)=>ot(s,o,l,"pill"),r=Object.keys(pr).filter(s=>Oe[s]),a=r.length+ +!!(Oe.start||Oe.end)+ +(!!Oe.banks&&!e)+ +!!Oe.q;if((document.activeElement!==Ee("#search")||!Ee("#search"))&&Rt("#toolbar",`<label class="field">${it("Search",19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${e?"Search banks or countries\u2026":"Search incidents or countries\u2026"}" value="${ue(Oe.q)}"></label>`+i("dates","CalendarDays",t)+ot("alltime","AllTime",t==="All time"?"AI era":"All time",t==="All time"?"on":"")+i("country","Earth",Oe.country?Vt(Oe.country):"All locations")+i("cat","Layers",Oe.cat||"Attack types")+(e?ot("banklist","Landmark","Browse 3D banks"):ot("banks","Landmark",Oe.banks?"Show all sectors":"Banks only",Oe.banks?"on":""))+ot("filters","SlidersHorizontal","Filters","solid",a?'<b class="badge">'+a+"</b>":"")),Rt("#chips",(!e&&Oe.banks?nt("banks","Banks \xD7")+nt("banklist",it("Landmark")+" Browse 3D banks"):"")+[...r,...Oe.q?["q"]:[],...t!=="All time"?["dates"]:[]].map(s=>nt("remove:"+s,ue(s==="country"?Vt(Oe.country):s==="dates"?t==="Custom dates"?(Oe.start||"Any")+" \u2013 "+(Oe.end||Ur()):t:Oe[s])+" \xD7")).join("")+(a?nt("reset","Reset view"):"")),Ee("#toolbar").hidden=Ee("#chips").hidden=pt==="Workspace",Ee("#hero").classList.toggle("behind",!e),Ee("#hero").inert=!e,Ee("#below").hidden=!e,Ee("#page").hidden=e,e){ks();let o=(Oe.q?.trim()&&Object.keys(vi).length===1?Object.keys(vi)[0]:"")||Oe.country;_l!==o&&(_l=o,_t("focus",_l));let l=Oe.country?Vt(Oe.country):Oe.region||"Bank incidents";Rt("#summary",`<div class="eyebrow">${it("Activity",16)} Bank observatory</div><h1>${ue(l)}</h1><div class="big">${Xn(bl(Ut))}</div><div class="dim">${$t==="Reports"?"Linked reports":"Reported incidents"}</div><div class="stats">${nt("country","<b>"+Object.keys(vi).length+"</b>"+it("Earth",15)+"Countries")}${nt("banklist","<b>"+Object.keys(Fd("org")).length+"</b>"+it("Landmark",15)+"Targets")}</div>`+nt("method",it("Info",14)+" "+(t==="All time"?"All time \xB7 Since 2007":t==="AI era"?"Since 30 Nov 2022 \xB7 AI era":"Selected coverage")+"<br>Public reports \xB7 Coverage varies","note")+`<div class="legend"><div class="eyebrow">${$t} per country</div><div class="scale"></div><div class="line"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div></div>`),iR(),Rt(".legend",'<div id="heatScale" role="group"><span>1\u20133</span><span>4\u20139</span><span>10\u201324</span><span>25+</span></div><div id="homeProjection">'+J1()+"</div>"+D1()),tg(!n),Rt("#below",ni.ribbon()+(Ut.length?R1()+tR()+Z1():wa())),Ea(),Ee("#replaySlot").innerHTML=L1()}else Aa()}var pi="all",Bs=(n=!1)=>Rg(yt.updates||[],wl,Oe,on,pr,n),G1=n=>n?.verifiedSource?'<span class="wireBadge byline" title="Author matched by Bankrupt.exe. The report is assessed separately.">Verified source \xB7 @'+ue(n.verifiedSource)+"</span>":"",Xd=n=>n.unconfirmed?'<span class="wireBadge" title="Awaiting independent confirmation">Early report</span>':'<span class="wireBadge known">'+ue(n.label||n.item?.confidence||"Report")+"</span>",mR=n=>(n.references||[]).map(e=>jt(e.link,e.source)).join(" "),Qm=n=>gr(n.link)?nt("readx:"+gr(n.link),"Read post","link"):"";function ef(n){let e=(n.also||[]).map(t=>"<div>"+zr(t.date)+" "+jt(t.link,t.source)+" "+Qm(t)+"</div>").join("");return e?'<details class="moreSources"><summary>'+n.also.length+" more on this topic</summary>"+e+"</details>":""}function H1(n){return'<div class="storyLinks">'+jt(n.link,n.social?"Open on X":n.source||"Read source")+Qm(n)+mR(n)+"</div>"+ef(n)}function W1(n,e=!1){let t=[n,...n.collection];return'<details class="moreSources"'+(e?" open":"")+"><summary>"+t.length+" reports with this headline</summary><p>These reports may refer to different events.</p>"+t.map(i=>"<div>"+zr(i.date)+" "+jt(i.link,i.source)+" "+Qm(i)+ef(i)+"</div>").join("")+"</details>"}function eg(n){return n.collection?'<article class="story liveStory">'+Xd(n)+"<h2>"+(n.cc?Bd(n.cc)+" ":"")+ue(n.title)+"</h2>"+W1(n)+"</article>":'<article class="story liveStory"><div class="meta">'+ue(n.source)+" \xB7 "+zr(n.date)+" "+Xd(n)+" "+G1(n)+"</div><h2>"+(n.cc?Bd(n.cc)+" ":"")+ue(n.title)+"</h2>"+(n.detail?"<p>"+ue(n.detail)+"</p>":"")+H1(n)+"</article>"}function gR(n){if(!/^\d{1,22}$/.test(n))return;let e=Bs(!0).find(i=>[i,...i.also,...i.references||[]].some(r=>gr(r.link)===n));if(!e)return;let t=[e,...e.also,...e.references||[]].find(i=>gr(i.link)===n);ii(e.title,Xd(e)+" "+G1(t)+" "+jt(t.link,"Open original on X")+'<iframe title="Original X post" class="wireEmbed" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" src="https://platform.twitter.com/embed/Tweet.html?theme=dark&amp;dnt=true&amp;id='+n+'"></iframe>'+(e.detail?"<p>"+ue(e.detail)+"</p>":"")+H1(e))}var q1=new Map;function X1(){return Ut.filter(n=>n.coverage==="Feed"&&n.reports.length).map(n=>({...n.reports[0],label:n.reports[0].date!==sn.find(e=>e.id===n.id)?.reports.at(-1)?.date?"Update":n.confidence,item:n,id:n.id}))}function Y1(){return Gs(X1(),Bs()).filter(n=>!n.item)}function tg(n=!1){let e=Ee("#latest .streamList"),t=n&&e?.scrollTop||0,i=t>0?[...e.children].find(h=>h.getBoundingClientRect().bottom>e.getBoundingClientRect().top):null,r=i?i.getBoundingClientRect().top-e.getBoundingClientRect().top:0,a=document.activeElement,s=n&&e?.contains(a)?a.closest(".wireItem")?.dataset.key:null,o=X1(),l=Bs(),c=Dl((pi==="x"?of(l):pi==="cases"?o:Gs(o,l)).sort((h,_)=>Date.parse(_.date)-Date.parse(h.date)));if(q1=new Map(c.filter(h=>h.collection).map(h=>[h.link,h])),pi!=="x"&&c.length<4){let h=new Set(o.map(_=>_.id));for(let _ of[...Ut].filter(g=>!h.has(g.id)).sort((g,m)=>m.date.localeCompare(g.date)).slice(0,4-c.length))c.push({id:_.id,title:_.title,date:_.date,item:_})}let u=c.map(h=>{let _=h.cc||h.item?.c[0],g=gr(h.link),m=h.collection?"collection:"+encodeURIComponent(h.link):h.id?"detail:"+h.id:g?"readx:"+g:"wire:"+encodeURIComponent(h.link),v=(_?Bd(_)+" ":"")+ue(h.title),y=h.social?"X":h.source||"Source",b=(h.also?.length||0)+(h.references?.length||0);return'<article class="wireItem" data-key="'+ue(h.id||h.link)+'">'+nt(m,v,"wireTitle")+'<div class="wireMeta">'+Xd(h)+(h.link?jt(h.link,y):"")+(h.collection?nt(m,1+h.collection.length+" reports","extraSources","View reports"):b?nt(m,"+"+b,"extraSources","More sources"):"")+(h.date?zr(h.date):"")+"</div></article>"}).join(""),f=[["all","All"],["x","X posts"],["cases","Incidents"]].map(([h,_])=>'<button data-a="stream:'+h+'" aria-pressed="'+(pi===h)+'">'+_+"</button>").join(""),d='<div class="line"><h2>Latest reports</h2><div class="row">'+ot("banklist","Search","Find a bank")+ot("desk:brief","Newspaper","Daily briefing")+'</div></div><div class="streamTabs" role="group" aria-label="Report sources">'+f+"</div>"+(pi!=="cases"&&l.some(h=>h.cc)?'<div class="pinLegend">'+it("Radio",14)+" Amber markers open reports</div>":"")+'<div class="streamList" tabindex="0" role="region" aria-label="Latest reports, newest first">'+(u||(pi==="x"?"<p>No matching X reports in the last 24 hours.</p>":wa()))+"</div>"+nt(pi==="cases"?"allbanks":"fullfeed",(pi==="cases"?"All bank incidents":pi==="x"?"More social posts":"All news and sources")+" "+it("ArrowRight",16),"more");Rt("#latest",d);let p=Ee("#latest .streamList");if(p.scrollTop=t,i?.dataset.key){let h=[...p.children].find(_=>_.dataset.key===i.dataset.key);h&&(p.scrollTop+=h.getBoundingClientRect().top-p.getBoundingClientRect().top-r)}s&&!a.isConnected&&[...p.children].find(_=>_.dataset.key===s)?.querySelector(a.tagName==="A"?"a":a.matches(".extraSources")?".extraSources":".wireTitle")?.focus({preventScroll:!0})}function xR(n,e,t=!1){let i=!t&&Oe.country&&n.item?.c.includes(Oe.country)?Oe.country:n.item?.c[0];return nt(n.id?"detail:"+n.id:"news:"+wl.indexOf(n),"<strong>"+(n.item&&Zt(n.item)?it("Landmark",15)+" ":"")+ue(n.title)+'</strong><div class="meta">'+(i?Bd(i)+" "+ue(Vt(i)):n.item?"Unlocated":ue(n.source?.includes("Bluesky")?"Bluesky post":n.source||"Unlocated"))+" "+(n.update?'<span class="tag">Update</span>':Yd(n.item))+" "+(n.date?zr(n.date):"<small>"+ue(e||"Undated")+"</small>")+"</div>","report")}var Yd=n=>'<span class="tag '+(n?.confidence||"")+'">'+(n?.confidence||"News")+"</span>",wa=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+nt("clear","Show all time","pill")+"</div>";function Ea(){Rt("#tools",ot("world","Earth","World \xB7 reset camera and location")+ot("plus","Plus","Zoom in")+ot("minus","Minus","Zoom out")+ot("spin","Rotate3d","Toggle rotation",Vi?"on":"")+ot("full","Maximize","Full screen"));let n=Ee("#heatScale");n&&(n.hidden=Nd!==hl,n.setAttribute("aria-label",$t+" per country")),Rt("#modes",["Signals \xB7 solar lighting","Terrain","Satellite \xB7 solar lighting","Wireframe","Incident heatmap","Night lights"].map((e,t)=>ot("mode:"+t,["Activity","Mountain","Satellite","Grid3X3","Flame","Moon"][t],e,Nd===t?"on":"")).join(""))}function vR(n){let[e,t]=C1(Fd(n))[0]||[],i=bl(Ut);return t?nt("drill:"+n+"="+e,it("Sparkles",20)+'<span class="eyebrow">Key insight</span><span><b>'+ue(n==="country"?Vt(e):e)+"</b> accounts for "+Xn(t)+" of "+Xn(i)+" "+$t.toLowerCase()+" ("+Math.round(t/i*100)+"%) in this selection. "+(i<20?"Small sample.":n==="sector"?"Public reporting can favor regulated sectors.":"This reflects coverage, not risk.")+"</span>"+it("ArrowRight"),"strip"):""}function Z1(){let n=bl(Ut),e=(d,p)=>'<div class="card"><h2>'+d+"</h2><small>"+Xn(n)+" "+$t.toLowerCase()+" \xB7 "+ue(Oe.start||"All time")+" \u2013 "+ue(Oe.end||Ur())+"</small>"+p+"</div>";function t(d){let p=C1(Fd(d)).slice(0,6);return p.map(([h,_])=>{let g=d==="country"?Vt(h):h;return nt(d==="org"?"target:"+encodeURIComponent(h):"set:"+d+"="+h,"<span>"+ue(g)+'</span><div><i style="width:'+_/p[0][1]*100+'%"></i></div><small>'+Xn(_)+"</small>","bar",g+" \xB7 "+_+" / "+n)}).join("")||"<p>No country identified.</p>"}let i=Ut.flatMap(d=>$t==="Reports"?d.reports.map(p=>p.date.slice(0,10)):[d.date]).filter(Boolean).sort(),r=Oe.start||i[0]||Ur(),a=Oe.end||Ur(),s=(Date.parse(a)-Date.parse(r))/26298e5,o=s>60?4:s>1.5?7:10,l={};for(let d of i)l[d.slice(0,o)]=(l[d.slice(0,o)]||0)+1;let c=new Date(r.slice(0,o)),u="",f=Math.max(1,...Object.values(l));for(let d=0;d<80&&c<=new Date(a);d++){let p=gl(c).slice(0,o),h=gl(c),_=l[p];o===4?c.setUTCFullYear(c.getUTCFullYear()+1):o===7?c.setUTCMonth(c.getUTCMonth()+1):c.setUTCDate(c.getUTCDate()+1);let g=gl(+c-864e5);u+=_?nt("range:"+(h<r?r:h)+"="+(g>a?a:g),'<i style="height:'+Math.max(2,_/f*100)+'%"></i>',"column",p+" \xB7 "+_):'<button disabled class="column" title="'+p+' \xB7 No data"></button>'}return'<div class="grid">'+e($t+" over time",'<div class="chart">'+u+'</div><div class="line"><small>'+ue(r)+"</small><small>"+ue(a)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+e("Top countries",t("country"))+(pt==="Overview"?e("Top bank targets",t("org")):e("Top sectors",t("sector")))+e("Attack types",t("cat"))+e("Actor types",t("actor"))+e("Reported AI involvement",'<div class="big">'+bl(Ut.filter(d=>d.ai))+"</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>"+nt("set:ai=Explicit","See evidence \u2192","link"))+"</div>"}var jt=(n,e)=>{try{let t=new URL(n);if(t.protocol==="https:"&&!t.username&&!t.password)return'<a target="_blank" rel="noopener noreferrer" href="'+ue(t.href)+'">'+ue(e||t.hostname)+" \u2197</a>"}catch{}return""},Ls=n=>new Date(n+"T00:00:00Z").toLocaleDateString("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}),j1=n=>Ls(n.from)+" \u2013 "+Ls(n.through)+" "+n.through.slice(0,4)+" UTC",ng=()=>yt.forecast?.from===Ur()?yt.forecast:{reason:"Waiting for the latest worldwide data."};function J1(){let n=ng(),e=n.reason?'<span class="fcWait">'+ue(n.reason)+"</span>":'<span class="homeNumbers"><span>Today <b>'+n.daily.toFixed(1)+"</b></span><span>7 days <b>\u2248 "+n.estimate+"</b></span></span>";return nt("go:Outlook",'<span class="homeForecastTitle">'+it("Telescope",16)+" Daily forecast "+it("ChevronRight",15)+"</span>"+e+"<small>Worldwide \xB7 Provisional</small>","homeForecast")}var Hm={average:"seven-day average",recent:"exponentially weighted average of the last 14 days",fortnight:"14-day average",weekday:"blend of the last week and four matching weekdays"};function yR(n){let e=n.dayModel?.method||"average",t=n.weekModel?.method||"average";return e===t?"Both estimates use the "+Hm[e]+".":"Daily method \xB7 "+Hm[e]+". Weekly method \xB7 "+Hm[t]+"."}function _R(n){return n.reason?n.reason:"Worldwide \xB7 "+Ls(n.from)+" UTC \xB7 Today\u2019s projected pace is "+n.daily.toFixed(1)+" newly reported banking incidents per day. About "+n.estimate+" would be reported over seven days ("+j1(n)+"). Reporting volume only \xB7 provisional."}function M1(n){let e=n.history||[];return'<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(e.length?"<table><thead><tr><th>Day \xB7 UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>"+e.map(t=>"<tr><td>"+Ls(t.date)+"</td><td>"+t.estimate.toFixed(1)+"</td><td>"+(t.observed??"No coverage")+"</td></tr>").join("")+"</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>":"<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>")+"</details>"}function bR(){let n=ng();if(n.reason)return'<section class="card forecast"><div class="eyebrow">Worldwide \xB7 Daily forecast</div><p>'+ue(n.reason)+"</p>"+M1(n)+"</section>";let e=new Set(n.incidentIds),t=bn().filter(s=>s.coverage==="Feed"&&e.has(s.id)),i=Math.max(...n.days.map(s=>s.count)),r=n.days.map(s=>`<div title="${ue(s.date)} \xB7 ${s.count} first reports"><b>${s.count}</b><i style="height:${Math.max(2,86*s.count/i)}px"></i><small>${Ls(s.date)}${s.active?"":"*"}</small></div>`).join(""),a=n.meanAbsoluteError===null?"There are too few comparable weeks to measure typical error.":"Across "+n.comparisons+" historical comparisons, the average absolute error was "+n.meanAbsoluteError+" incidents per week. This uses today\u2019s snapshot and may include late reports.";return`<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${it("Telescope")} Worldwide \xB7 Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today \xB7 ${Ls(n.from)}</small><div class="fcNumber">${n.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">\u2248 ${n.estimate}</div></div></div>
 <small>${j1(n)} \xB7 Includes today</small>
 <p>${yR(n)} Reports can arrive late or in batches.</p>
 <div class="fcAction">${nt("explainForecast",it("MessagesSquare")+" Explain forecast","fcAsk")}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${r}</div>
 <small>${n.coverage} of 7 days with feed articles \xB7 UTC${n.coverage<7?" \xB7 * No new feed articles":""}</small></div></div>
 <div class="fcFoot"><div><strong>How sensitive is the seven-day average?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${n.omitBusiest}</b> without the busiest day and <b>${n.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${a} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 <details><summary>How the forecast model is chosen</summary><p>We test earlier dates using the data now available for preceding days. We compare a seven-day average with estimates that give more weight to recent days, combine matching weekdays or use a longer window. A switch requires at least 10% lower average absolute error over 14 daily or four weekly comparisons. Late publications can change these comparisons.</p><p>${n.dayModel?.error!=null?"Daily test \xB7 "+n.dayModel.comparisons+" days \xB7 "+n.dayModel.error+" reports average absolute error.":"Too few comparable days to assess daily accuracy."}</p></details>
 ${M1(n)}
 <details><summary>Review supporting incidents (${t.length})</summary>${Al(t)}</details>
 </section>`}var SR=`<div class="card bodycopy"><div class="eyebrow">Scenarios \xB7 outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`;function MR(n){if(n.origin==="filing")return"Regulatory disclosure. The filing alone does not establish a direct attack against the bank.";if(n.normalized)return"Automated summary \xB7 "+n.normalized+" \xB7 source language "+n.lang;if(n.id==="E3830")return"A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.";if(n.item)return n.item.impact;let e=n.title.toLowerCase();return/sentenc|prison|extradit|plead|convict/.test(e)?"A legal development is being tracked separately from the underlying activity. No additional incident is counted.":/patch|vulnerabilit|zero.day|flaw/.test(e)?"Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.":/breach|ransomware|cyberattack|attack|theft/.test(e)?"The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.":"Security news from "+n.source+". The newsroom has not linked this item to a distinct incident."}function Aa(){let n="",e="",t=Ut;if(pt==="Analytics"&&(e=["Incidents","Reports"].map(i=>ot("metric:"+i,i==="Incidents"?"Shield":"Newspaper",i,$t===i?"on":"")).join(""),n=R1()+"<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>"+(t.length?Z1():wa())),pt==="Insights"&&(n=ni.render("patterns")+(t.length?["country","sector","cat","actor"].map(i=>vR(i)+"<br>").join("")+"<p>Base period "+ue(Oe.start||"All time")+" through "+ue(Oe.end||Ur())+". See Analytics for worldwide bank activity over comparable time windows.</p>":wa())),pt==="Outlook"&&(n=bR()+SR),pt==="Workspace"&&(n=Hi.render(),e=ot("hub:watch","Bookmark","Manage watchlist")),pt==="Incidents"||pt==="News"){let i=pt==="News";if(i){e=ot("articles","Newspaper","Latest news",Fi?"":"on")+ot("posts","Radio","Social posts",Fi?"on":"");let r=Bs(!0),a=of(r),s=(yt.posts||[]).map(o=>({...o,article:Ud.find(l=>l.link===o.link)})).filter(o=>o.article);t=Dl((Fi?[...a,...s]:Gs(Ud,r)).sort((o,l)=>l.date.localeCompare(o.date))),n=nt("hub:watchdesk",it("Radio")+" Service watch \xB7 Bank notices and service updates","chip")+"<p>"+(Fi?"Selected X reports and publisher posts on Bluesky.":"Latest reporting and selected X updates.")+" Amber markers show early reports and context. Unconfirmed reports do not change incident totals.</p>"}else e='<select id="sort" aria-label="Sort incidents">'+["Newest","Oldest","Organization"].map(r=>"<option "+(kd===r?"selected":"")+">"+r+"</option>").join("")+"</select>",t=[...Ut].sort((r,a)=>kd==="Organization"?r.org.localeCompare(a.org):kd==="Newest"?a.date.localeCompare(r.date):r.date.localeCompare(a.date)),n="<p>Archive start dates \xB7 feed publication dates \xB7 "+Xn(t.length)+" incidents</p>";ti=Math.min(ti,Math.max(0,Math.ceil(t.length/12)-1)),n+='<div class="card" style="margin-top:18px">'+t.slice(ti*12,ti*12+12).map(r=>{if(!i)return nt("detail:"+r.id,"<small>"+ue(r.period||r.date||"Undated")+"</small><span>"+ue(r.title)+'</span><span class="dim">'+ue(r.c.length>1?r.c.length+" countries":yi(r))+"</span><span>"+Yd(r)+"</span>"+it("ChevronRight"),"listrow");if(r.social||r.supplement)return eg(r);let a=r.article||r;return'<article class="story"><div class="meta">'+ue(Fi?"@bleepingcomputer.com":a.source)+" \xB7 "+zr(r.date)+" "+Yd(a.item)+"</div><h2>"+ue(a.title)+"</h2><p>"+ue(MR(a))+"</p>"+jt(r.url||r.link,Fi?"View post":"Read source")+(Fi?jt(a.link,"Related article"):"")+(a.id?nt("detail:"+a.id,"Incident details","link"):"")+(a.item&&Zt(a.item)?lc(a.item,ue):"")+ef(a)+"</article>"}).join("")+(t.length?'<div class="line" style="margin-top:20px">'+(ti?ot("prev","ArrowLeft","Previous"):"<span></span>")+"<small>Page "+(ti+1)+" / "+Math.ceil(t.length/12)+"</small>"+(t.length>12*(ti+1)?ot("next","ArrowRight","Next"):"<span></span>")+"</div>":wa())+"</div>"}Rt("#page",'<div class="line sectionTitle"><h1>'+pt+'</h1><div class="controls">'+e+ot("go:Overview","X","Return to globe")+"</div></div>"+n),pt==="Workspace"&&Hi.animate()}function ii(n,e,t=!1){let i=Ee(t?"#drawer":"#detail");document.fullscreenElement&&!document.fullscreenElement.contains(i)&&document.fullscreenElement.append(i),i.innerHTML='<div class="line"><h2>'+ue(n)+"</h2>"+nt("close",it("X",22),"","Close")+"</div>"+e,i.open||i.showModal(),i.scrollTop=0}function $1(n){return{E2773:[["CN","US"]],E752:[["VN","PH"]]}[n.id]||[]}function ks(){if(pt!=="Overview")return;_t("data",vi),_t("links",Ut.flatMap($1)),_t("recent",new Set(Ut.filter(t=>t.coverage==="Feed"&&t.reports.length&&Date.now()-Date.parse(sn.find(i=>i.id===t.id)?.reports.at(-1)?.date)<864e5).flatMap(t=>t.c)));let n=new Map;for(let t of Ut.filter(Zt).sort((i,r)=>r.date.localeCompare(i.date)))for(let i of t.c)vi[i]&&(n.has(i)||n.set(i,[]),n.get(i).push(t));let e=new Map;for(let t of Y1())on[t.cc]&&e.set(t.cc,"Latest reports \xB7 "+Vt(t.cc));_t("banks",{only:!0,reports:e,pins:new Map([...n].map(([t,i])=>[t,Ds(i[0])+" \xB7 "+Vt(t)]))})}function wR(n){let e=Ut.filter(r=>Zt(r)&&(!n||r.c.includes(n))).sort((r,a)=>a.date.localeCompare(r.date));if(e.length===1)return Br(e[0]);ii(n?"Banks \xB7 "+Vt(n):"Bank incidents",e.length?'<input id="bankFind" type="search" aria-label="Find a bank or country" placeholder="Find a bank or country\u2026" enterkeyhint="search"><div class="options" id="bankMatches">'+e.map(r=>nt("detail:"+r.id,it("Landmark")+" "+ue(Ds(r))+"<br><small>"+ue(r.date)+" \xB7 "+ue(yi(r))+"</small>")).join("")+"</div>":wa());let t=Ee("#bankFind");if(!t)return;let i=[...document.querySelectorAll("#bankMatches button")];t.oninput=()=>{let r=t.value.trim().toLowerCase();i.forEach((s,o)=>{s.hidden=!e[o].search.includes(r)});let a=i.filter(s=>!s.hidden).length;t.setCustomValidity(a?"":"No bank in these filters matches your search.")},t.onkeydown=r=>{if(r.key==="Enter"&&!r.isComposing){let a=i.find(s=>!s.hidden);a?a.click():t.reportValidity()}},t.focus({preventScroll:!0})}function Ds(n){return n.org&&n.org!=="Not available"?n.org.replace(/ and other institutions$/i,""):n.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||"Bank"}var jm;function K1(){jm?.(),jm=null,Ee("#detail").classList.remove("bankDialog")}Ee("#detail").addEventListener("close",()=>{Ee("#detail").classList.contains("bankDialog")&&_t("focus",Oe.country),K1()});function Br(n,e=[]){if(!n)return;clearTimeout(Rs),K1();let t=n.coverage==="Archive",i=Zt(n)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[["left","ArrowLeft","Rotate left"],["right","ArrowRight","Rotate right"],["in","Plus","Zoom in"],["out","Minus","Zoom out"],["reset","RotateCcw","Reset view"]].map(([o,l,c])=>'<button data-bank="'+o+'" data-hint="'+c+'" aria-label="'+c+'" class="tool">'+it(l)+"</button>").join("")+"</div></section>":"",r=e.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+e.map(o=>'<option value="'+ue(o.id)+'" '+(o.id===n.id?"selected":"")+">"+ue(Ds(o))+" \xB7 "+ue(o.date)+"</option>").join("")+"</select></label>":"",a=i?'<aside class="hud"><div class="eyebrow">'+it("Landmark")+" "+ue(n.c[0]||"\u2014")+"</div><h3>"+ue(n.org==="Not available"?"Unnamed banking institution":n.org)+"</h3>"+[n.cat,n.period||n.date,n.confidence,n.loss,n.records].filter(Boolean).map(o=>"<div>"+ue(o)+"</div>").join("")+"</aside>":"",s=ef({also:Gs((n.reports||[]).map(o=>({...o,item:n})),Bs()).filter(o=>o.item===n).flatMap(o=>o.also||[]).filter(o=>o.item!==n)});ii(n.title,(i?'<div class="scene">'+i+a+"</div>":"")+r+s+(i?k1.actions(n)+sR(n)+lc(n,ue):"")+'<div class="bodycopy">'+Yd(n)+" <small>"+n.id+"</small>"+(i?"":"<p>"+ue(n.impact)+"</p>")+"<dl>"+Object.entries({Organization:n.org,Country:yi(n),Precision:n.c.length?"Country only":"Unknown",Sector:n.sector,Category:n.cat,Actor:n.actor,Motive:n.motive,[n.basis||"Start date"]:t&&!n.published?n.period||n.date:"",Reported:n.reports[0]?.date||n.published||"","Named group":At(n),Publishers:n.publishers,Assessment:n.evidence,"AI evidence":n.ai||"No explicit evidence coded","Loss / recovery":n.loss,"Affected customers":n.customers?.toLocaleString("en-US"),"Affected records":n.records,Retrieved:n.reports[0]?.seen}).map(([o,l])=>"<dt>"+o+"</dt><dd>"+ue(l||"Not established")+"</dd>").join("")+"</dl><h3>Sources</h3>"+n.reports.map(o=>"<p>"+jt(o.link,o.source)+" \xB7 "+zr(o.date)+"<br><small>"+ue(o.normalized?o.normalized+" \xB7 "+o.title:o.title)+"</small></p>").join("")+n.links.map(o=>"<p>"+jt(o)+"</p>").join("")+(n.id.startsWith("E")?jt("https://zenodo.org/records/14965395","EuRepoC \xB7 "+n.id):"")+"</div>"),r&&(Ee("#chooseBank").onchange=o=>Br(e.find(l=>l.id===o.target.value),e)),i&&(Ee("#detail").classList.add("bankDialog"),jm=Bp(Ee("#bank"),Ds(n)))}var AR=`<div class="bodycopy"><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker\u2019s location.</p><p>Bank models are illustrative. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or \u2318/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${jt("https://openai.com/index/chatgpt/","ChatGPT")}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates may reflect the incident, discovery or disclosure as indicated in the case. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. Some archive dates are approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${jt("https://zenodo.org/records/14965395","EuRepoC Global Dataset v1.3.2")} by Zettl-Schabath et al. covers politically relevant incidents in 2000\u20132024. Adapted, shortened and regrouped under ${jt("https://creativecommons.org/licenses/by-nc/4.0/","CC BY-NC 4.0")}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company\u2019s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat covers country polygons using the selected metric. Dark land has no matching reports. Bank symbols are country-level controls. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. New bank incidents require an explicit attack disclosure from a monitored bank account or matching reports from two distinct publishers within 72 hours. Corroborated reports can still share sources. The assessment and source links appear in each incident. Older automated entries used headline matching. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography \xB7 Natural Earth via world-atlas, ${jt("https://github.com/mledoze/countries","world-countries (ODbL)")}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`;function Q1(n){return n==="country"?["??",...Object.keys(on).sort((e,t)=>Vt(e).localeCompare(Vt(t)))]:n==="region"?Ma(Object.values(on).map(e=>e[1])):n==="ai"?["Explicit","No evidence coded"]:Ma((pt==="Overview"?sn.filter(Zt):sn).map(e=>e[n]))}var eb=(n,e)=>n==="country"?Vt(e):e;function tb(n){let e=Q1(n);ii(pr[n],'<input type="search" id="find" placeholder="Find '+pr[n].toLowerCase()+'" aria-label="Find option"><div class="options">'+nt("set:"+n+"=","All "+(n==="country"?"locations":pr[n].toLowerCase()+"s"))+e.map(t=>nt(n==="org"?"target:"+encodeURIComponent(t):"set:"+n+"="+t,ue(eb(n,t))+(n==="country"?" \xB7 "+(t==="??"?Ut.filter(i=>!i.c.length).length:vi[t]||0):""))).join("")+"</div>",!0),Ee("#find").oninput=t=>document.querySelectorAll(".options button").forEach(i=>i.hidden=!i.textContent.toLowerCase().includes(t.target.value.toLowerCase()))}function TR(){let n=Object.entries(pr).map(([i,r])=>"<label>"+r+'<select name="'+i+'"><option value="">All</option>'+Q1(i).map(a=>'<option value="'+ue(a)+'" '+(Oe[i]===a?"selected":"")+">"+ue(eb(i,a))+"</option>").join("")+"</select></label>");ii("Filters",'<form id="form"><div class="controls">'+[["all","All time"],["era","AI era"],["week","7 days"],["month","30 days"]].map(([i,r])=>'<button type="button" data-a="preset:'+i+'">'+r+"</button>").join("")+'</div><p class="note">AI era starts with ChatGPT\u2019s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+["start","end"].map(i=>"<label>"+i.toUpperCase()+' \xB7 UTC<input type="date" name="'+i+'" min="1900-01-01" max="'+Ur()+'" value="'+ue(Oe[i])+'"></label>').join("")+"</div>"+n.join("")+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',!0);let e=Ee("#form"),t=()=>({...Oe,...Object.fromEntries(new FormData(e))});e.oninput=()=>{let i=t(),r=i.start&&i.end&&i.start>i.end;Ee("#apply").disabled=!!r;let a=Ym(i);Ee("#apply").textContent=r?"Check dates":"Show "+Xn(pt==="News"?Ud.length:a.length)+" "+(pt==="News"?"stories":"incidents"),Ym(Oe)},e.onsubmit=i=>{i.preventDefault(),Ee("#drawer").close(),gi(t())},e.oninput()}function ER(){let n=Ut.flatMap(i=>($t==="Reports"?i.reports:[null]).map(r=>({id:i.id,title:r?.title||i.title,organization:i.org,countries:yi(i),sector:i.sector,category:i.cat,actor:i.actor,motive:i.motive,confidence:i.confidence,evidence:i.evidence,impact:i.impact,ai:i.ai,loss:i.loss,records:i.records,start:i.coverage==="Archive"&&!i.published?i.period||i.date:"",date_basis:i.basis||"",published:i.published||r?.date||i.reports.map(a=>a.date).join(" | "),retrieved:r?.seen||i.reports.map(a=>a.seen).join(" | "),references:r?.link||[...i.links,...i.reports.map(a=>a.link)].join(" | "),source:i.id.startsWith("H")?"Primary reference":i.coverage==="Archive"?"EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395":"Press"})));if(!n.length)return ii("Export",wa());let e=i=>'"'+String(i??"").replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"',t=document.createElement("a");t.href=URL.createObjectURL(new Blob(["\uFEFF"+[Object.keys(n[0]),...n.map(Object.values)].map(i=>i.map(e).join(",")).join(`\r
`)],{type:"text/csv"})),t.download="Bankrupt.exe-"+$t+"-"+Ur()+".csv",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}function CR(n,e=!1){if(Fr){let t=qn.slice(0,Oi+1).reverse().filter(i=>i.c.includes(n));return t.length?Ts(t[0],t):void 0}if(e==="reports"){let t=Dl(Y1().filter(i=>i.cc===n));t.length&&ii(Vt(n)+" \xB7 Latest reports","<p>Early reports and context. These markers do not change bank incident counts.</p>"+t.map(eg).join(""));return}if(e||n!=="list"&&vi[n]){let t=Ut.filter(i=>Zt(i)&&i.c.includes(n)).sort((i,r)=>r.date.localeCompare(i.date));if(t.length)return Ts(t[0],t)}return Jm(n)}function Jm(n){if(n==="list")return tb("country");Vi=!1,_t("spin",!1),gi({country:n,region:""})}function dr(n){pt=n,ti=0,Tl(),n==="News"&&Us(),window.scrollTo(0,0)}document.onclick=n=>{let e=n.target.closest("button");if(!e)return;if(e.dataset.go)return dr(e.dataset.go);if(!e.dataset.a)return;let[t,i]=e.dataset.a.split(":"),[r,a]=(i||"").split("=");if(t==="stream"){pi=i,tg(),Ee("#latest [aria-pressed=true]").focus({preventScroll:!0});return}if(t==="fullfeed")return Fi=pi==="x",dr("News");if(t==="readx")return gR(i);if(t==="collection"){let s=q1.get(decodeURIComponent(i));s&&ii(s.title,'<section class="liveStory">'+W1(s,!0)+"</section>");return}if(t==="wire"){let s=Bs().find(o=>o.link===decodeURIComponent(i));s&&ii("Source report",eg(s));return}if(t==="desk")return Hi.click(i,e);if(t==="showForecast")return Nt.close(),_n.length&&Is(),dr("Outlook");if(t==="explainForecast")return zi("analyst"),xi?void 0:Zm("Explain today\u2019s daily forecast");if(t==="hub")return Wn.matches(":popover-open")&&Wn.hidePopover(),zi(i);if(t==="follow")return S1(decodeURIComponent(i),e);if(t==="addWatch")return S1(Ee("#watchPick").value,e);if(t==="group")return zi("groups",decodeURIComponent(i));if(t==="poll")return Us().then(()=>{Nt.open&&Ps==="console"&&zi("console")});if(t==="detail"&&Nt.contains(e))return Gd(sn.find(s=>s.id===i));if(t==="prompt")return n.preventDefault(),xi?void 0:(vl="",Es=[],Zm(e.textContent));if(t==="clearChat"){xi||(hr=[],Es=[],vl="",Ml());return}if(t==="ask"){let s=sn.find(o=>o.id===i);zi("analyst"),Es=[i],vl="",Ee("#question").placeholder="Ask about "+s.org,hr.push("<small>Selected \xB7 "+ue(s.org)+" \xB7 "+ue(Ta(s))+"</small>"),Ml();return}if(t==="city"){Ee("#detail").close(),pt!=="Overview"&&dr("Overview"),Vi=!1,_t("spin",!1),Ee("#middle").scrollIntoView({block:"center"}),setTimeout(()=>_t("capital",i),120);return}if(t==="leaveReplay"){Gi(),Fr=!1,ks(),_t("focus",Oe.country),Ee("#replaySlot").innerHTML=L1();return}if(t==="prevEvent")return Gm(Oi-1);if(t==="nextEvent")return Gm(Oi+1);if(t==="rewind")return Gm(0);if(t==="speed"){let s=!!As;Gi(),_a=_a===1?2:_a===2?4:_a===4?.5:1,e.textContent=_a+"\xD7",s&&Ee('[data-a="replay"]').click();return}if(t==="pauseRoom")return O1();if(t==="nextRoom")return fr&&(fr=!1,Ee('[data-a="pauseRoom"]').outerHTML=ot("pauseRoom","Pause","Pause tour")),Qd();if(t==="endRoom")return Is();if(t==="roomCase")return Gd(sn.find(s=>s.id===i));if(t==="target")return Ee("#search").value=decodeURIComponent(i),gi({q:decodeURIComponent(i)});if(t==="history"){Sa=!Sa,qd(),Wn.scrollTop=0;return}if(t==="sound"){ba??=new AudioContext,ba.resume(),ws=!ws,I1(),qd();return}if(t==="dismiss")return Or.replaceChildren();if(t==="arrival")return Or.replaceChildren(),Ts(sn.find(s=>s.id===i));if(t==="event")return Ts(qn[Oi]);if(t==="replay"){if(As)return Gi();Vi=!1,_t("spin",!1),Ea(),Od(Oi===qn.length-1?0:Oi),e.innerHTML=it("Pause"),e.dataset.hint="Pause timeline",e.setAttribute("aria-label",e.dataset.hint),As=setInterval(()=>{if(Oi>=qn.length-1)return Gi();Od(Oi+1)},2300/_a);return}if(t==="banks")return gi({banks:Oe.banks?"":"1"});if(t==="allbanks")return Oe.banks="1",dr("Incidents");if(t==="banklist")return wR();if(t==="close")return e.closest("dialog").close();if(t==="go")return i==="News"&&(Fi=!1),dr(i);if(t==="set"||t==="drill"){Ee("#drawer").close(),t==="drill"&&(pt==="Overview"&&(Oe.banks="1"),pt="Incidents"),r==="country"?Jm(a):gi({[r]:a}),t==="drill"&&scrollTo(0,0);return}if(t==="range")return gi({start:r,end:a});if(t==="remove")return gi(i==="dates"?{start:"",end:""}:{[i]:""});if(t==="reset"||t==="clear")return document.querySelectorAll("dialog").forEach(s=>s.close()),$t="Incidents",gi({},!0);if(Wn.contains(e)&&Wn.hidePopover(),t==="detail")return(Wn.contains(e)||e.closest("#latest")?Ts:Br)(sn.find(s=>s.id===i));if(t==="news"){let s=wl[i];return ii(s.title,"<p>"+ue(s.source)+" \xB7 "+zr(s.date)+"</p><br>"+jt(s.link,"Open original report")+"<p>News only \xB7 no distinct incident identified</p>")}if(t==="alltime")return gi({start:Oe.start||Oe.end?"":qm,end:""});if(t==="filters"||t==="dates")return TR();if(t==="preset"){let s=Ee("#form");return s.elements.start.value={era:qm,all:"",week:Cs(6),month:Cs(29)}[i],s.elements.end.value="",s.oninput()}if(pr[t])return tb(t);if(t==="method")return ii("Coverage & methodology",AR);if(t==="share")return navigator.clipboard.writeText(location.href).then(()=>{Rt("#toast","View link copied"),setTimeout(()=>Rt("#toast",""),2200)});if(t==="export")return ER();if(t==="next"||t==="prev"){ti+=t==="next"?1:-1,Aa(),scrollTo(0,0);return}if(t==="articles"||t==="posts"){Fi=t==="posts",ti=0,Aa();return}if(t==="metric")return $t=i,Tl();if(t==="world"){Fr=!1,Jm(""),_t("focus","");return}if((t==="plus"||t==="minus")&&_t("zoom",t==="plus"?1.3:1/1.3),t==="spin"&&_t("spin",Vi=!Vi),t==="full")return Ee("#hero").requestFullscreen?document.fullscreenElement?document.exitFullscreen():Ee("#hero").requestFullscreen():Ee("#hero").classList.toggle("expanded");t==="mode"&&_t("mode",Nd=+i),["mode","spin"].includes(t)&&(Ea(),document.querySelector('[data-a="'+e.dataset.a+'"]')?.focus({preventScroll:!0}))};document.oninput=n=>{if(n.target.id==="commands")return B1(n.target.value);if(n.target.closest("#periods"))return U1();if(n.target.id==="scrub")return Gi(),Vi=!1,_t("spin",!1),Ea(),Od(+n.target.value);n.target.id==="search"&&gi({q:n.target.value})};document.onchange=n=>{Hi.change(n.target)||n.target.id==="sort"&&(kd=n.target.value,ti=0,Aa())};var w1;function RR(){clearInterval(w1);let n=Ee("#stars"),e=n.getContext("2d");if(n.width=n.clientWidth,n.height=n.clientHeight,!n.width)return;let t="01\u30E1\u30A2\u30B9\u30AB\u30CF\u30BF\u30DF\u30ED\u30E6\u30CB\u30C4\u30CA\u30C6\u30A2\u30A4\u30B5\u30F2\u30AD\u30E8\u30B7\u30EF\u30D5\u30E90123456789",i=Array.from({length:Math.floor(n.width/21)},(a,s)=>({x:s*21,y:Math.random()*(n.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}));e.font="12px monospace";function r(){if(!document.hidden){e.clearRect(0,0,n.width,n.height);for(let a of i){a.y=(a.y+a.v)%(n.height+500);for(let s=0;s<28;s++){let o=a.y-s*16;o<0||o>n.height||(e.globalAlpha=(s===0?1.45:1-s/28)*a.a,e.fillStyle=s?"#16fb76":"#94ffba",e.fillText(t[Math.abs((a.x*73+s*41+Math.floor(a.y/160)*53)%t.length)],a.x,o))}}}}r(),matchMedia("(prefers-reduced-motion: reduce)").matches||(w1=setInterval(r,42))}var Zd,jd=!1;function nb(n){let e=n.target;if(!(e instanceof HTMLDialogElement)||!e.open)return;let t=e.getBoundingClientRect();if(n.clientX<t.left||n.clientX>=t.right||n.clientY<t.top||n.clientY>=t.bottom)return e}function ib(n){if(pt==="Overview"||n.target!==Ee("#page"))return!1;let e=n.target.getBoundingClientRect(),t=parseFloat(getComputedStyle(n.target).paddingLeft);return n.clientX<e.left+t||n.clientX>e.right-t}document.addEventListener("pointerdown",n=>{Zd=n.isPrimary&&n.button===0?nb(n):null,jd=n.isPrimary&&n.button===0&&ib(n)},!0);document.addEventListener("pointercancel",()=>{Zd=null,jd=!1},!0);document.addEventListener("click",n=>{let e=Zd,t=jd&&ib(n);if(Zd=null,jd=!1,t)return n.stopPropagation(),dr("Overview");e&&e===nb(n)&&(n.preventDefault(),n.stopPropagation(),e.requestClose?e.requestClose():e.close())},!0);var mi=document.createElement("div");mi.id="hint";mi.hidden=!0;function Ns(){mi.hidden=!0}function rb(n){let e=n.target.closest("[data-hint]");if(!e||n.pointerType==="touch")return Ns();let t=e.closest("dialog")||document.fullscreenElement||document.body;mi.parentNode!==t&&t.append(mi),mi.textContent=e.dataset.hint,mi.hidden=!1;let i=e.getBoundingClientRect();mi.style.left=Math.max(6,Math.min(innerWidth-mi.offsetWidth-6,i.left+(i.width-mi.offsetWidth)/2))+"px",mi.style.top=(i.bottom+46<innerHeight?i.bottom+7:i.top-39)+"px"}document.addEventListener("pointerover",rb);document.addEventListener("focusin",rb);for(let n of["scroll","pointerout","focusout","pointerdown","keydown"])document.addEventListener(n,Ns,!0);async function PR(){[on,xl,E1]=await Promise.all(["countries","archive","seed"].map(t=>KC("/"+t+".json")));try{yt=JSON.parse(localStorage.desk||"{}")}catch{}xl=[...xl,...nx],hR(),P1(),Tl(!location.hash),!yt.intel?.created&&!yt.rows?.length&&(ml=void 0);let n=t=>{if(t){let i=bn().find(r=>encodeURIComponent(r.id)===t);i?Br(i):(Rt("#toast","This incident is no longer in the current feed."),setTimeout(()=>Rt("#toast",""),4e3))}},e=()=>{if(k1.route())return;if(location.hash.startsWith("#incident="))return n(location.hash.slice(10));let t=location.hash.slice(1);ni.has(t)&&zi(t)};Us().finally(e),window.addEventListener("hashchange",e),new ResizeObserver(RR).observe(Ee("#hero")),_t=await Jy(Ee("#globe"),on,CR,(t,i)=>{let r=Ee("#tip");r.hidden=!t,t&&(r.textContent=Vt(t)+" \xB7 "+(vi[t]||0)+" "+(vi[t]===1?$t.slice(0,-1):$t).toLowerCase()+(vi[t]?" \xB7 3D":""),r.style.left=Math.min(innerWidth-r.offsetWidth-6,i.clientX+12)+"px",r.style.top=i.clientY+16+"px")}),ks(),_t("mode",Nd),_l&&_t("focus",_l)}PR().catch(n=>{console.error(n),Rt("#toast","Some assets failed to load. Reconnect and refresh.")});var IR=0;setInterval(()=>{document.hidden||(document.querySelectorAll("[data-time]").forEach(n=>n.textContent=T1(n.dataset.time)),(++IR%3===0||pt==="News"||pt==="Overview")&&Us())},1e4);window.addEventListener("online",Us);document.addEventListener("visibilitychange",()=>{document.hidden||Us()});"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});document.addEventListener("fullscreenchange",()=>{if((document.fullscreenElement||document.body).append(Or,Ee("#chatBubble")),!document.fullscreenElement)for(let e of document.querySelectorAll("#hero dialog"))document.body.append(e)});var A1;Ee("#copyAddress").onclick=async()=>{let n=Ee("#address"),e=Ee("#copyAddress"),t=n.textContent,i=!1;try{await navigator.clipboard.writeText(t),i=!0}catch{e.classList.add("manual");let r=window.getSelection(),a=document.createRange();a.selectNodeContents(n),r.removeAllRanges(),r.addRange(a);try{i=document.execCommand("copy")}catch{}i&&r.removeAllRanges()}Ns(),e.classList.toggle("copied",i),i&&e.classList.remove("manual"),Ee("#toast").textContent=i?"Contract address copied":"Address selected \xB7 Use Copy",clearTimeout(A1),A1=setTimeout(()=>{e.classList.remove("copied"),Ee("#toast").textContent=""},2200)}});LR();})();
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
