// Keep short, self-contained descriptions from the record. Never infer a
// successful breach from a category, a service interruption or a claim.
const captions={
 E442:'Anonymous published personal data belonging to about 4,000 Federal Reserve employees.',
 E502:'A denial-of-service campaign targeted the National Bank of Egypt’s website and several government sites.',
 E576:'RedHack disrupted the Turkish central bank’s website in protest over the decline of the lira.',
 E752:'Symantec researchers linked attacks on banks in Vietnam and the Philippines to the Lazarus group.',
 E769:'The Monte Melkonian Cyber Army reportedly breached Azerbaijan’s central bank and leaked personal data.',
 E770:'TurkHackTeam reportedly took the Russian central bank’s website offline.',
 E842:'Attackers stole $81 million from Bangladesh Bank in a cyber heist linked to Lazarus.',
 E902:'Hackers published data they claimed came from Azerbaijani banks and government systems.',
 E906:'A denial-of-service attack overloaded the Austrian central bank’s website.',
 E911:'Researchers linked attacks on Polish banks to a wider campaign targeting financial institutions worldwide.',
 E923:'An attacker claimed to have taken several Russian banks’ websites offline in a denial-of-service attack.',
 E1056:'An attempt to steal $500,000 from the bank was attributed to suspected Lazarus activity.',
 E1134:'The bank reported that hackers diverted $10 million. It said customer accounts were unaffected.',
 E1503:'Anonymous reportedly took the Iranian central bank’s website offline during a wider protest campaign.',
 E2019:'Metabase Q reported that attackers targeted Mexican banks with ATM malware called FiXS.',
 H_jp:'The bank estimated that a contact data breach affected 76 million households and seven million small businesses.',
 H_mal:'The bank suspended operations after unauthorized transfers. The Times of Malta reported €13 million in transfers overseas.',
 H_cay:'The bank reported data theft affecting its banking and trust operations on the Isle of Man.',
 H_bmo1:'Canada’s privacy commissioner documented a breach of online banking between June and November 2017.',
 H_bmo2:'Canada’s privacy commissioner documented a second online banking breach in late December 2017.',
 B_amp:'AMP Bank disclosed a data breach.',
 B_csb_20261224:'The bank detected unauthorized transactions, temporarily suspended several digital services and later restored them.',
 H_est:'Online banking at both banks was interrupted during the May 2007 attacks in Estonia.',
 H_boi:'The bank’s public website distributed malware. The report did not establish access to customer accounts.',
 E177:'After a breach affecting about 200,000 accounts, Citigroup planned to replace roughly 100,000 credit cards.',
 E200:'An attack disrupted banking services for almost a week and deleted transaction data.',
 E3989:'Investigators reported that Equalize accessed databases at the Bank of Italy and other Italian institutions.',
 E2440:'An unidentified actor accessed a public sector bank and two other organizations in Pakistan.',
 E3134:'Turk Hack Team claimed responsibility for a denial-of-service attack on Crédit Agricole and La Poste.',
 E2151:'A denial-of-service attack disrupted the websites of several Israeli banks and the postal service.',
 E1835:'A denial-of-service attack targeted Denmark’s central bank and seven other banks.',
 E1575:'Denial-of-service attacks targeted Ukrainian banks and government institutions.'
}
const unnamed={
 E200:'South Korean bank',E752:'Banks in Vietnam and the Philippines',E769:'Central Bank of Azerbaijan',
 E770:'Bank of Russia',E902:'Azerbaijani banks',E906:'Austrian central bank',E923:'Russian banks'
}
export const replayName=r=>r.org&&r.org!=='Not available'?r.org:unnamed[r.id]||'Unnamed bank'

export function replayText(r){
 if(captions[r.id])return captions[r.id]
 const clean=s=>String(s||'').replace(/\s+/g,' ').trim()
 const impact=clean(r.impact),title=clean(r.title)
 if(/distinct publishers|automated corroboration|corroborating sources/i.test(impact)){
  const article=r.reports?.map(p=>clean(p.title)).find(t=>t&&t.length<=150&&!t.includes(' · '))
  return article||title||r.cat
 }
 const sentence=impact.split(/(?<=[.!?])\s+(?=[A-Z])/)[0]
 if(impact && impact.length<=150 && !r.id.startsWith('H_'))return impact
 if(sentence.length>=40 && sentence.length<=150 && !/^(?:It|This|The report)\b/.test(sentence))return sentence
 if(title && title.length<=160 && !title.includes(' · '))return title
 const text=impact||title||r.cat
 return text.length<=160?text:text.slice(0,157).replace(/\s+\S*$/,'')+'…'
}

export function replayGuide(parent,icon,advance,pace){
 const card=document.createElement('button')
 card.id='replayCard'
 card.hidden=true
 card.dataset.a='replayDetail'
 card.innerHTML='<span class="rpMeta"><span class="rpCountry"></span><time></time><span class="rpOpen">Open '+icon('ArrowUpRight',13)+'</span></span>'+
  '<strong></strong><span class="rpCopy" aria-hidden="true"><span class="rpTyped"></span><span class="rpRest"></span></span>'+
  '<span class="rpFoot"><span class="rpTrack"><i></i></span><span class="rpIndex"></span></span>'
 const node=s=>card.querySelector(s)
 const typed=node('.rpTyped'),rest=node('.rpRest'),bar=node('i')
 const status=document.createElement('span')
 status.className='rpStatus'
 status.setAttribute('role','status')
 parent.append(card,status)
 let frame=0,elapsed=0,last=0,duration=0,letters=[],shown=-1,arrived=false
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 function paint(){
  const n=motion.matches?letters.length:Math.min(letters.length,Math.floor(elapsed/32))
  if(shown!==n){
   shown=n
   typed.textContent=letters.slice(0,n).join('')
   rest.textContent=letters.slice(n).join('')
   card.classList.toggle('writing',n<letters.length)
  }
  bar.style.transform='scaleX('+Math.min(1,elapsed/duration)+')'
 }
 function tick(t){
  if(!card.hidden&&!document.hidden&&last)elapsed+=Math.min(150,t-last)*pace()
  last=card.hidden||document.hidden?0:t
  paint()
  if(elapsed>=duration){frame=0;advance();return}
  frame=requestAnimationFrame(tick)
 }
 function pause(){
  cancelAnimationFrame(frame);frame=last=0
  card.classList.remove('running')
 }
 function play(){
  pause()
  card.classList.add('running')
  frame=requestAnimationFrame(tick)
 }
 function clear(){
  pause()
  card.hidden=true
  status.textContent=''
  parent.classList.remove('replaying')
 }
 function show(r,name,date,location,index,total,manual){
  pause()
  parent.classList.add('replaying')
  card.hidden=true
  arrived=false
  const summary=replayText(r)
  letters=Array.from(summary)
  const typing=letters.length*32
  duration=typing+Math.max(2200,letters.length*20)
  elapsed=manual?typing:0
  shown=-1
  node('strong').textContent=name
  node('time').textContent=date
  node('.rpCountry').textContent=location
  node('.rpIndex').textContent=String(index+1).padStart(2,'0')+' / '+total
  const label=[name,location,date,summary].join('. ')
  card.setAttribute('aria-label','Open incident. '+label)
  status.textContent=label
  paint()
 }
 function place(x,y,w,h,ready){
  if(ready)arrived=true
  card.hidden=!arrived||x==null||x<w*.12||x>w*.88||y<h*.45||y>h-20
  if(card.hidden)return
  const pad=card.offsetWidth/2+4
  const center=Math.max(pad,Math.min(x,w-pad))
  card.style.setProperty('--stem-x',(x-center)+'px')
  card.style.transform='translate3d('+center+'px,'+y+'px,0) translate(-50%,calc(-100% - var(--rise)))'
 }
 return {play,pause,show,clear,place}
}
