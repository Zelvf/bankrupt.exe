const kinds=['Login failure','Transfer issue','Card payment','ATM outage','Data breach','Suspicious activity','Other']
const statuses={pending:'Under review · Unverified',multiple:'Multiple reports · Unverified',verified:'Verified',rejected:'Rejected'}
const tabs=[['reports','Radio','Reports'],['chat','MessagesSquare','Chat'],['submit','Plus','Report issue'],['alerts','Bell','Alerts'],['profile','Users','Profile']]
const number=n=>Number.isSafeInteger(n)?n.toLocaleString('en-US'):'–'
const time=ms=>{
 const d=new Date(ms),minutes=Math.floor((Date.now()-ms)/60000)
 if(!Number.isFinite(d.getTime()))return ''
 const stamp=minutes<1?'Just now':minutes<60?minutes+'m ago':minutes<1440?Math.floor(minutes/60)+'h ago':d.toLocaleDateString('en',{month:'short',day:'numeric'})
 return '<time title="'+d.toUTCString()+'" datetime="'+d.toISOString()+'">'+stamp+'</time>'
}

// Only this dialog's scrollable result lists change on a poll. In particular,
// never replace an editor, open picker or draft under someone's hands.
export function createCommunity({request,esc,icon,geo,flag,banks,locate,onChange}){
 const panel=document.createElement('dialog')
 panel.id='communityPanel'
 panel.setAttribute('aria-labelledby','communityTitle')
 const $=s=>panel.querySelector(s)
 const button=(action,label,ic='',value='',cls='',attrs='')=>
  '<button type="button" data-cp="'+action+'" data-value="'+esc(value)+'" class="'+cls+'" '+attrs+'>'+(ic?icon(ic,16):'')+esc(label)+'</button>'
 const option=(value,title,selected)=>'<option value="'+esc(value)+'"'+(selected===value?' selected':'')+'>'+esc(title)+'</option>'
 const heading=(label,extra='')=>'<div class="cpLine"><h3>'+esc(label)+'</h3>'+extra+'</div>'
 const empty=(ic,title,copy,action='')=>'<div class="cpEmpty"><div class="cpOrb">'+icon(ic,34)+'</div><h3>'+esc(title)+'</h3><p>'+esc(copy)+'</p>'+action+'</div>'
 const followButton=()=>{const on=state.following.some(f=>f.room===room)
  return button('follow',on?'Following':'Follow',on?'Check':'Bell','','cpSmall','aria-pressed="'+on+'" title="'+(on?'Stop following this discussion':'Get alerts for new activity')+'"')}
 const avatar=name=>'<span class="cpAvatar" aria-hidden="true">'+esc(name.trim().split(/\s+/).slice(0,2).map(w=>[...w][0]).join('').toUpperCase())+'</span>'
 const initials=()=>avatar(state.me.name)
 let tab='reports',bank='',country='',room='global',state=null,version=0,loading=false,saving=false,reportDraft=null,editing=null,drafts=new Map()
 const context=()=>({bank,room,activeTab:tab})
 const isOpen=()=>panel.open
 const close=()=>panel.close()

 panel.innerHTML='<div class="cpHead"><div class="cpBadge">'+icon('Users',23)+'</div><h2 id="communityTitle">Community</h2>'+
  '<span id="cpOnline"></span>'+button('close','', 'X','','cpClose','aria-label="Close community" title="Close community" autofocus')+'</div>'+
  '<div class="cpTabs" role="group" aria-label="Community views">'+tabs.map(([key,ic,label])=>
   '<button type="button" data-community-tab="'+key+'">'+icon(ic,17)+'<span>'+label+'</span>'+(key==='alerts'?'<b id="cpUnread" hidden></b>':'')+'</button>').join('')+'</div>'+
  '<div id="cpStatus" role="status" aria-live="polite" hidden></div><div id="cpView"></div>'
 const view=$('#cpView')
 function notify(msg='',error=false){
  const el=$('#cpStatus')
  el.textContent=msg
  el.hidden=!msg
  el.classList.toggle('cpError',error)
 }
 function top(){
  for(const b of panel.querySelectorAll('[data-community-tab]'))b.setAttribute('aria-pressed',String(b.dataset.communityTab===tab))
  $('#cpOnline').textContent=state?number(state.watching)+' watching':''
  $('#cpUnread').hidden=!state?.unread
  $('#cpUnread').textContent=state?.unread||''
 }
 function bankOptions(selected,prefix='',filter=''){
  return banks().filter(b=>!filter||b.countries.includes(filter)).map(b=>option(prefix+b.name,b.name,selected)).join('')
 }
 function countryOptions(name,cc){
  const options=banks().find(b=>b.name===name)?.countries||[]
  return options.length?options.map(k=>option(k,flag(k)+' '+geo(k),cc)).join(''):option('','Select a bank first','')
 }
 function source(s){
  try{
   const u=new URL(s.link)
   if(u.protocol!=='https:'||u.username||u.password)return ''
   return '<a href="'+esc(u.href)+'" referrerpolicy="no-referrer" target="_blank" rel="noopener noreferrer nofollow">'+icon('ArrowUpRight',14)+esc(s.title||u.hostname)+'</a>'
  }catch{return ''}
 }
 function retainNote(r){
  return r.count>1||r.status==='verified'?' Other reports and verified public sources stay visible.':''
 }
 function card(r,compact=false){
  const active=r.status!=='rejected',sources=(r.sources||[]).map(source).filter(Boolean)
  const pending=r.status==='pending'||r.status==='multiple'
  const actions=[]
  if(active){
   if(!r.contributed&&pending&&Date.now()-r.at<86400000)actions.push(button('affected',r.affected?'Affected · Undo':'I’m affected too',r.affected?'Check':'Plus',r.id,'cpAccent','aria-pressed="'+!!r.affected+'"'))
   if(!compact)actions.push(button('discuss','Discuss','MessageCircle','report:'+r.id))
   if(Date.now()-r.at<86400000)actions.push(button('locate','Map','Globe',r.id))
  }
  if(r.contributed){
   actions.push(button('edit','Edit','',r.id,'cpSmall'),button('withdraw','Delete','',r.id,'cpQuiet'))
  }
  return '<article class="cpCard" data-report-id="'+esc(r.id)+'">'+
    '<div class="cpLine"><div class="cpState cp-'+esc(r.status)+'">'+esc(statuses[r.status]||'Under review')+'</div>'+time(r.at)+'</div>'+
    '<h3>'+esc(r.bank)+'</h3><div class="cpMeta">'+esc(flag(r.country)+' '+geo(r.country))+'<i></i>'+esc(r.kind)+'</div>'+
    '<div class="cpCount">'+icon('Users',15)+number(r.count)+' reporting'+(r.contributed?' · Your report':'')+'</div>'+
    (sources.length?'<div class="cpSources"><small>'+(r.status==='verified'?'Verification sources':'Related coverage · Unconfirmed')+'</small>'+sources.join('')+'</div>':'')+
    (actions.length?'<div class="cpActions">'+actions.join('')+'</div>':'')+'</article>'
 }
 function reportList(){
  const filtered=state.reports.filter(r=>Date.now()-r.at<86400000&&(r.status!=='rejected'||r.contributed)&&(!bank||r.bank===bank)&&(!country||r.country===country))
  const selection=[bank,country&&geo(country)].filter(Boolean).join(' · ')
  const openForm=button('submit','Report an incident','Plus','','cpPrimary')
  return (selection?'<div class="cpLine cpFilter"><b>'+esc(selection)+'</b>'+button('clear','Clear filter','X','','cpQuiet')+'</div>':'')+
   (filtered.length?heading('Community reports',openForm)+'<p class="cpNote">Blue pins show community activity. Multiple reports alone cannot verify an incident.</p>'+
    filtered.map(r=>card(r)).join(''):
    empty('Globe',selection?'No reports for this selection':'No community reports yet','Having trouble with your bank? Report it here so others can compare what they’re seeing.',openForm)+
     '<div class="cpInfo">'+icon('Shield',18)+'<p>We check reports against news and Kratos updates. A matching trusted source is required for verification.</p></div>')
 }
 function reportForm(){
  const d=editing||reportDraft||{bank,country}
  const filter=!d.bank&&d.country&&banks().some(b=>b.countries.includes(d.country))?d.country:''
  const title=editing?heading('Edit report',button('cancelEdit','Cancel','X','','cpSmall'))+
   '<p class="cpNote cpNotice">Your update will be checked again.'+retainNote(editing)+'</p>':heading('Report an incident')
  return '<form id="communityReportForm" class="cpScroll">'+title+
   '<p class="cpNote">The bank, country and issue type appear on the globe for 24 hours. Your notes stay private. Only a matching trusted source can verify a report.</p>'+
   '<label>Bank or institution<select id="communityBank" required>'+option('','Select a bank',d.bank)+bankOptions(d.bank,'',filter)+'</select></label>'+
   (filter?'<div class="cpLine cpLimit">'+esc(geo(filter))+' '+button('allBanks','Show all banks','','','cpQuiet')+'</div>':'')+
   '<div class="cpPair"><label>Country<select id="communityCountry" required>'+countryOptions(d.bank,d.country)+'</select></label>'+
   '<label>Issue type<select id="communityKind" required>'+option('','Choose an issue',d.kind)+kinds.map(k=>option(k,k,d.kind)).join('')+'</select></label></div>'+
   '<label>What happened?<textarea id="communityText" rows="4" required minlength="10" maxlength="500" placeholder="Describe the problem and when it started." aria-describedby="cpPrivacy">'+esc(d.text||'')+'</textarea></label>'+
   '<div class="cpLine cpNote"><span id="cpPrivacy">Leave out account details, names, contact information and passwords.</span><span id="cpLength">'+(d.text||'').length+'/500</span></div>'+
   '<label>Public source link <small>Optional</small><input id="communityLink" type="url" maxlength="500" autocomplete="off" value="'+esc(d.link||'')+'" placeholder="https://…" pattern="https://.+" title="Use an HTTPS link to a public source"></label>'+
   '<button class="cpPrimary cpWide" type="submit">'+icon('ArrowRight',17)+(editing?'Save changes':'Submit for review')+'</button></form>'
 }
 function profile(){
  return '<div class="cpScroll"><div id="cpPerson"></div><form id="communityProfileForm">'+
   '<label>Display name<input id="communityName" autocomplete="off" type="text" required maxlength="24" minlength="2" placeholder="Choose a public name" value="'+esc(/^Observer [A-F0-9]{6}$/.test(state.me.name)?'':state.me.name)+'"></label>'+
   '<p class="cpNote">Use 2–24 characters. This name appears in public chats.</p><button class="cpPrimary cpWide" type="submit">'+icon('Check')+'Save name</button></form>'+
   '<div class="cpInfo">'+icon('Info')+'<p>Your profile, reports, follows and alerts are tied to this browser. Clearing site cookies removes your access to them.</p></div>'+
   '<div id="cpMyReports"></div><div id="cpFollows"></div></div>'
 }
 function myReports(){
  const mine=state.reports.filter(r=>r.contributed)
  return heading('My reports · '+number(mine.length))+
   '<p class="cpNote">Your submissions from the past seven days, including reports grouped with others.</p>'+
   (mine.length?mine.map(r=>card(r)).join(''):button('submit','Report an incident','Plus','','cpWide'))
 }
 function person(){
  const {name,reputation,verified}=state.me
  return '<div class="cpIdentity">'+initials()+'<div><small>PUBLIC PROFILE</small><h3>'+esc(name)+'</h3></div></div>'+
   '<div class="cpPair cpStats"><div><strong>'+number(reputation)+'</strong>Reputation</div><div><strong>'+number(verified)+'</strong>Verified contributions</div></div>'+
   '<p class="cpNote">Each verified contribution earns 10 reputation points.</p>'
 }
 function threadLink(t,alert=false){
  return '<button type="button" class="cpThread'+(alert&&!t.read?' cpNew':'')+'" data-cp="discuss" data-value="'+esc(t.room)+'">'+icon(alert?'Bell':'MessagesSquare',17)+
   '<span><b>'+esc(t.title)+'</b>'+(alert?'<span>'+esc(t.text)+'</span>'+time(t.at):'')+'</span>'+icon('ChevronRight',17)+'</button>'
 }
 function following(){
  return heading('Following · '+number(state.following.length))+(state.following.length?state.following.map(f=>threadLink(f)).join(''):'<p class="cpNote">Follow a discussion to receive alerts here.</p>')
 }
 function inbox(){
  return heading('Your alerts',state.unread?button('read','Mark all read','Check','','cpSmall'):'')+
   (state.alerts.length?state.alerts.map(t=>threadLink(t,true)).join(''):
    empty('Bell','You’re all caught up','Follow a discussion to see new messages and report updates here.',button('discuss','Explore chats','MessagesSquare','global','cpPrimary')))+
   '<div class="cpFollowing">'+following()+'</div>'
 }
 function message(m){
  const author=m.author
  return '<div class="cpMessage'+(m.mine?' cpMine':'')+'" data-message-id="'+esc(m.id)+'">'+avatar(author.name)+
   '<div><div class="cpBy"><b>'+esc(author.name)+'</b>'+(m.mine?'<small>You</small>':'')+
   (author.reputation?'<small title="Reputation">'+number(author.reputation)+' pts</small>':'')+time(m.at)+'</div>'+
   '<p dir="auto">'+esc(m.text)+'</p>'+(m.flagged?'<small>Flagged</small>':button(m.mine?'remove':'flag',m.mine?'Remove':'Flag','',''+m.id,'cpQuiet'))+'</div></div>'
 }
 function chat(){
  const custom=room.startsWith('report:')||room.startsWith('incident:')
  return '<div class="cpRoomBar"><select aria-label="Choose chat" id="communityRoom">'+option('global','Global chat',room)+
    (custom?option(room,state.title,room):'')+'<optgroup label="Bank chats">'+bankOptions(room,'bank:')+'</optgroup></select><div id="cpFollow"></div></div>'+
    '<div id="cpAudience"></div><div class="cpScroll" id="cpChatScroll" tabindex="0" aria-label="Discussion">'+
    '<div id="cpTopic"></div><div id="cpMessages" role="log" aria-live="polite" aria-relevant="additions"></div></div>'+
    '<form id="communityChatForm"><div><textarea id="communityMessage" rows="1" maxlength="400" required aria-label="Public message" placeholder="Write a public message…" aria-describedby="cpChatPrivacy">'+esc(drafts.get(room)||'')+'</textarea>'+
    '<button type="submit" class="cpPrimary">'+icon('ArrowRight')+'Send</button></div>'+
    '<p class="cpNote" id="cpChatPrivacy">Public chat · Keep links and personal information out of messages.</p></form>'
 }
 // Keep keyboard focus on a surviving action when an incoming item changes a list.
 function patch(el,markup){
  if(el._last===markup)return
  const active=el.contains(document.activeElement)?document.activeElement:null,scroll=el.scrollTop
  el.innerHTML=markup;el._last=markup
  if(active?.dataset.cp)Array.from(el.querySelectorAll('[data-cp]')).find(b=>b.dataset.cp===active.dataset.cp&&b.dataset.value===active.dataset.value)?.focus({preventScroll:true})
  el.scrollTop=scroll
 }
 function render(reset=false,sent=false){
  top()
  if(reset){
   view.dataset.view=tab
   view.innerHTML=tab==='submit'?reportForm():tab==='chat'?chat():tab==='profile'?profile():'<div class="cpScroll" id="cpResults"></div>'
  }
  if(tab==='reports'||tab==='alerts')patch($('#cpResults'),tab==='reports'?reportList():inbox())
  if(tab==='profile'){patch($('#cpPerson'),person());patch($('#cpMyReports'),myReports());patch($('#cpFollows'),following())}
  if(tab==='chat'){
   const holder=$('#cpChatScroll')
   const nearEnd=holder.scrollHeight-holder.scrollTop-holder.clientHeight<42
   const report=room.startsWith('report:')&&state.reports.find(r=>r.id===room.slice(7))
   patch($('#cpFollow'),followButton())
   patch($('#cpAudience'),(room.startsWith('bank:')?number(state.bankWatching)+' watching this bank · ':'')+number(state.roomWatching)+' in this chat')
   patch($('#cpTopic'),report?card(report,true):room.startsWith('incident:')?heading(state.title):'')
   patch($('#cpMessages'),state.messages.length?state.messages.map(message).join(''):empty('MessagesSquare','Start the conversation','Share what you’re seeing or ask a question.'))
   if((reset&&!report)||sent||(!reset&&nearEnd))holder.scrollTop=holder.scrollHeight
  }
 }
 function snapshotDraft(){
  if($('#communityMessage'))drafts.set(room,$('#communityMessage').value)
  if($('#communityReportForm')&&!editing)reportDraft=readReport()
 }
 function readReport(){
  return {bank:$('#communityBank').value,country:$('#communityCountry').value,kind:$('#communityKind').value,
   text:$('#communityText').value,link:$('#communityLink').value}
 }
 async function refresh(){
  if(!isOpen()||loading||saving)return
  const serial=++version
  loading=true
  try{
   const result=await request({action:'state',...context()})
   if(serial!==version||!isOpen())return
   const first=!state
   state=result
   if(first||view.dataset.offline){notify();delete view.dataset.offline}
   render(first)
  }catch(e){
   if(serial!==version||!isOpen())return
   view.dataset.offline='1'
   $('#cpOnline').textContent='Offline'
   notify(e.message,true)
   if(!state)view.innerHTML=empty('Radio','Unable to load this view','Try reconnecting or open global chat.',button('retry','Try again','RotateCcw')+button('discuss','Global chat','MessagesSquare','global'))
  }finally{if(serial===version)loading=false}
 }
 function navigate(next,options={}){
  snapshotDraft()
  editing=options.editing||null
  tab=next
  if(options.room)room=options.room
  if(next==='chat'){
   bank=room.startsWith('bank:')?room.slice(5):''
   country=''
  }
  if(next!=='chat')room='global'
  if(next==='profile'||next==='alerts'){bank='';country=''}
  state=null;loading=false;notify();top()
  view.dataset.view='loading'
  view.innerHTML='<div class="cpLoading" role="status">Connecting…</div>'
  return refresh()
 }
 function open(options={}){
  if(saving)return
  bank=options.bank||'';country=options.country||''
  const mount=document.fullscreenElement||document.body
  if(panel.parentElement!==mount)mount.append(panel)
  if(!panel.open)panel.showModal()
  return navigate(options.tab||'reports',{room:options.room||'global'})
 }
 panel.addEventListener('close',()=>{
  if(panel.open)return
  version++;state=null;saving=loading=false
  reportDraft=editing=null;drafts.clear()
  view.replaceChildren()
  panel.removeAttribute('aria-busy')
  onChange?.()
 })
 function busy(on){
  saving=on
  panel.setAttribute('aria-busy',String(on))
  for(const el of panel.querySelectorAll('button[type=submit]'))el.disabled=on
  for(const el of panel.querySelectorAll('textarea,input'))el.readOnly=on
 }
 async function save(payload,success=''){
  if(saving||!state)return
  const serial=++version
  loading=false;busy(true);notify()
  try{
   const result=await request({...context(),...payload})
   if(serial!==version||!isOpen())return
   state=result
   if(payload.action==='report'||payload.action==='edit'){
    if(editing)editing=null
    else reportDraft=null
    bank=payload.bank;country=payload.country;tab='reports'
    render(true)
   }else if(payload.action==='withdraw'&&room.startsWith('report:')){
    busy(false)
    return navigate('reports')
   }else{
    if(payload.action==='message'){
     const box=$('#communityMessage')
     box.value='';box.style.height='';drafts.delete(room)
     box.focus({preventScroll:true})
    }
    if(payload.action==='profile')$('#communityName').value=state.me.name
    render(false,payload.action==='message')
   }
   notify(success)
  }catch(e){if(serial===version&&isOpen())notify(e.message,true)}
  finally{if(serial===version)busy(false)}
 }
 panel.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='communityReportForm'){
   if(editing)save({action:'edit',id:editing.id,...readReport()},'Changes saved. Your update will be checked again.')
   else save({action:'report',...readReport()},'Report received. Matching reports are grouped for 24 hours.')
  }
  if(e.target.id==='communityChatForm')save({action:'message',text:$('#communityMessage').value.trim()})
  if(e.target.id==='communityProfileForm')save({action:'profile',name:$('#communityName').value.trim()},'Display name saved.')
 })
 panel.addEventListener('keydown',e=>{
  e.stopPropagation()
  if(e.target.id==='communityMessage'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
   e.preventDefault();e.target.form.requestSubmit()
  }
 })
 panel.addEventListener('input',e=>{
  if(e.target.id==='communityText')$('#cpLength').textContent=e.target.value.length+'/500'
  if(e.target.id==='communityMessage'){e.target.style.height='auto';e.target.style.height=Math.min(116,e.target.scrollHeight+2)+'px'}
 })
 panel.addEventListener('change',e=>{
  if(e.target.id==='communityBank')$('#communityCountry').innerHTML=countryOptions(e.target.value,$('#communityCountry').value||country)
  if(e.target.id==='communityRoom'){
   if(!saving)navigate('chat',{room:e.target.value})
   else e.target.value=room
  }
 })
 panel.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const {cp,communityTab,value}=b.dataset
  if(cp==='close')return close()
  if(saving)return
  if(communityTab&&communityTab!==tab)return navigate(communityTab)
  if(cp==='retry')return refresh()
  if(cp==='discuss')return navigate('chat',{room:value})
  if(cp==='clear'){bank='';country='';return navigate('reports')}
  if(cp==='allBanks'){
   country='';$('#communityBank').innerHTML=option('','Select a bank','')+bankOptions('')
   b.closest('.cpLimit').remove()
   return $('#communityBank').focus()
  }
  if(cp==='submit')return navigate('submit')
  if(cp==='cancelEdit'&&editing){
   const {origin}=editing
   return navigate(origin.tab,{room:origin.room}).then(()=>{
    const scroller=$('.cpScroll')
    if(scroller&&tab===origin.tab)scroller.scrollTop=origin.top
   })
  }
  if(!state)return
  if(cp==='follow')return save({action:'follow',on:!state.following.some(f=>f.room===room)})
  if(cp==='read')return save({action:'read'})
  if(cp==='flag')return save({action:'flag',id:value},'Message hidden and flagged for review.')
  const r=state.reports.find(r=>r.id===value)
  if(cp==='edit'&&r?.contributed){
   const origin={room,tab,top:$('.cpScroll')?.scrollTop||0}
   return navigate('submit',{editing:{...r,origin}})
  }
  if(cp==='cancelDelete'){
   const remove=b.closest('.cpActions').querySelector('[data-cp=withdraw]')
   delete remove.dataset.confirm
   remove.textContent='Delete'
   remove.focus()
   b.remove()
   return notify()
  }
  if(cp==='remove'||cp==='withdraw'){
   if(!b.dataset.confirm){
    b.dataset.confirm='1'
    b.textContent=cp==='remove'?'Confirm removal':'Confirm delete'
    if(cp==='withdraw'){
     notify('Delete your submission?'+retainNote(r),true)
     b.insertAdjacentHTML('afterend',button('cancelDelete','Cancel','','','cpSmall'))
    }
    return
   }
   return save({action:cp,id:value},cp==='remove'?'Message removed.':'Your submission was deleted.')
  }
  if(cp==='locate'&&r)locate(r)
  if(cp==='affected'&&r)save({action:'affected',id:r.id,on:!r.affected})
 })
 return {open,close,refresh,isOpen,context}
}
