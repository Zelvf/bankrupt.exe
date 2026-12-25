// Reviewed December survey brief. Only the active owner grant at the time
// of the request can publish this entry, once, within the release window.
// https://www.moneyweb.co.za/news/markets/cyberattacks-top-market-risks-in-2027-deutsche-bank/
export function marketBrief(since,now){
 const stamp=Date.parse('2026-12-25T00:54:00.221Z')
 if(since!==1798153111435||now<stamp||now>stamp+6*3600000)return
 const plain='🚨 MARKET WATCH\n\nA major cyberattack topped the list of risks to markets in Deutsche Bank’s 2027 survey.\n\n55% of respondents flagged digital security threats, up from 7% in the 2026 survey.'
 return {incident:'survey:deutsche-markets-2027',source:'post:2136264159797162292',stamp,
  subject:'deutsche-markets-2027',phase:'outlook',kind:'insight',plain,text:plain,original:plain,
  art:{label:'Market watch',headline:'Cyberattacks top investors’ list of market risks for 2027',
   stamp:new Date(now).toISOString().slice(0,16).replace('T',' '),layout:2,
   factLabel:'Digital security concerns',facts:[['2026 outlook','7%'],['2027 outlook','55%'],['Change','+48 points']]}}
}
