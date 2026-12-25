// Keep the text, links, corrections and deletion state in X's own widget.
const frames=new Map()
let observer
function detach(slot){
 const f=slot.querySelector('iframe')
 if(!f)return
 clearTimeout(frames.get(f.contentWindow)?.timer)
 frames.delete(f.contentWindow)
 f.remove()
 slot.classList.remove('loaded')
}
function failed(slot){
 slot.classList.add('failed')
 slot.querySelector('span').textContent='Preview unavailable. Open the original on X.'
}
function mount(slot){
 if(slot.querySelector('iframe')||slot.classList.contains('failed'))return
 const id=slot.dataset.post
 if(!/^\d{1,22}$/.test(id))return
 const frame=document.createElement('iframe')
 frame.className='inlinePost'
 frame.title='Original X post'
 frame.referrerPolicy='no-referrer'
 frame.sandbox='allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox'
 frame.src='https://platform.twitter.com/embed/Tweet.html?theme=dark&dnt=true&hideCard=true&hideThread=true&frameId=post'+id+'&id='+id
 slot.append(frame)
 frames.set(frame.contentWindow,{slot,id,frame,timer:setTimeout(()=>failed(slot),15000)})
}
window.addEventListener('message',e=>{
 if(!['https://platform.twitter.com','https://platform.x.com'].includes(e.origin))return
 const record=frames.get(e.source)
 if(!record||record.frame.contentWindow!==e.source)return
 let data=e.data
 if(typeof data==='string'){try{data=JSON.parse(data)}catch{return}}
 const msg=data?.['twttr.embed'],params=msg?.params?.[0]
 if(!msg||params?.data?.tweet_id&&String(params.data.tweet_id)!==record.id)return
 const {slot,timer}=record
 if(msg.method==='twttr.private.noTweet'){clearTimeout(timer);failed(slot);return}
 const height=Number(params?.height)
 if(msg.method!=='twttr.private.resize'||!Number.isFinite(height)||height<90)return
 clearTimeout(timer)
 slot.style.height=Math.min(2400,Math.ceil(height)+2)+'px'
 slot.classList.remove('failed')
 slot.classList.add('loaded')
})
export function watchPosts(list){
 observer?.disconnect()
 for(const [source,r] of frames)if(!list.contains(r.slot)){clearTimeout(r.timer);frames.delete(source)}
 observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(!list.contains(e.target)||!list.isConnected)continue
   if(e.isIntersecting)mount(e.target)
   else if(!e.target.contains(document.activeElement))detach(e.target)
  }
 },{root:list,rootMargin:'220px 0px'})
 for(const slot of list.querySelectorAll('.xSlot'))observer.observe(slot)
}
// Insert new rows in place so an open post doesn't reload on polling.
export function refreshList(before,markup){
 const tpl=document.createElement('template')
 tpl.innerHTML=markup
 const next=tpl.content.querySelector('.streamList')
 const existing=new Map([...before.children].map(row=>[row.dataset.key,row]))
 const keep=new Set([...next.children].map(row=>row.dataset.key))
 for(const row of [...before.children])if(!row.dataset.key||!keep.has(row.dataset.key))row.remove()
 let cursor=before.firstElementChild
 for(const fresh of [...next.children]){
  const old=existing.get(fresh.dataset.key)
  if(old&&old===cursor&&old.querySelector('.xSlot')&&fresh.querySelector('.xSlot')){
   const meta=old.querySelector('.wireMeta'),updated=fresh.querySelector('.wireMeta')
   if(meta.innerHTML!==updated.innerHTML)meta.replaceWith(updated)
   cursor=old.nextElementSibling
  }else{
   if(old===cursor)cursor=cursor.nextElementSibling
   old?.remove()
   before.insertBefore(fresh,cursor)
  }
 }
 const legend=tpl.content.querySelector('.pinLegend'),prior=before.parentNode.querySelector('.pinLegend')
 if(legend&&!prior)before.before(legend)
 if(!legend)prior?.remove()
}
