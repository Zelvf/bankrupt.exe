const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const output=process.env.SHOTS||'tests',base=process.env.URL||'https://bankrupt.test'
 const live=!!process.env.URL
 try{for(const width of [1440,390]){
  const p=await b.newPage({viewport:{width,height:width===390?844:930},reducedMotion:'reduce',serviceWorkers:'block',permissions:['clipboard-read','clipboard-write']})
  const errors=[]
  p.setDefaultTimeout(9000)
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
  p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('cloudflareinsights'))console.log(m.text().slice(0,200))})
  let ai=0,nextFeed
  await p.route('**/*',route=>{
   const u=new URL(route.request().url())
   if(u.pathname==='/api/report'){
    ai++
    assert.deepEqual(Object.keys(route.request().postDataJSON()),['ids'])
    return route.fulfill({json:{answer:'Simulated summary of reported incidents [1].'}})
   }
   if(u.pathname==='/api/chat')return route.abort()
   if(live)return route.continue()
   if(u.pathname==='/api')return route.fulfill({json:nextFeed||{...require('./tests/feed.json'),reportAI:process.env.TEXT_ONLY!=='1'}})
   return route.fulfill({path:'public'+(u.pathname==='/'?'/index.html':u.pathname)})
  })
  const shot=async k=>{
   await p.waitForTimeout(180)
   assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),'overflow '+k)
   await p.screenshot({path:output+'/'+k+width+'.png'})
  }
  const click=a=>p.locator('[data-a="'+a+'"]:visible').first().click()
  const desk=k=>click('desk:'+k)
  const pick=(key,value)=>p.locator('[data-desk-input="'+key+'"]').selectOption(value)
  const download=async(button,name)=>{
   const [d]=await Promise.all([p.waitForEvent('download',{timeout:14000}),button()])
   await d.saveAs(output+'/'+width+name)
   assert.ok(fs.statSync(output+'/'+width+name).size>1500)
  }
  await p.goto(base);await p.waitForSelector('.bankPin:visible')
  await p.waitForTimeout(650)
  await shot('globe')
  assert.equal(await p.locator('#globe.scanning,[data-a="radar"]').count(),0)
  assert.equal(await p.locator('#globe').evaluate(el=>getComputedStyle(el,'::after').animationName),'none')
  await p.locator('[data-a="world"]:visible').first().waitFor()
  await click('go:Workspace');await shot('desk')
  await pick('personalCountry','IN')
  await desk('network');await shot('network')
  await p.locator('.dxPoint').last().click()
  await desk('inspect');await p.waitForSelector('#bank canvas')
  await p.waitForSelector('.dxTrail')
  await desk('share')
  await p.getByText('Download PNG',{exact:true}).waitFor()
  await shot('share')
  await download(()=>p.getByText('Download PNG',{exact:true}).click(),'-card.png')
  await p.getByText('Copy incident link',{exact:true}).click()
  const url=await p.evaluate(()=>navigator.clipboard.readText())
  assert.ok(url.startsWith(base+'/#incident='))
  await desk('bankPdf');await shot('reports')
  await download(()=>desk('pdf'),'-bank.pdf')
  await desk('clear')
  await pick('country','IN')
  if(await p.locator('[data-a="desk:aiPdf"]').count()){
   const paid=await p.locator('[data-a="desk:aiPdf"]').innerText()
   await download(()=>desk('aiPdf'),'-demo.pdf');assert.equal(ai,paid.includes('AI report')?1:0)
  }
  await desk('countries');await pick('left','FR');await shot('countries')
  await pick('duration','30');assert.equal(await p.locator('.dxSequence > div').count(),30)
  await desk('brief');await shot('brief')
  if(await p.locator('.dxNews').count())await download(()=>desk('briefPdf'),'-brief.pdf')
  await desk('board');assert.equal(await p.inputValue('[data-desk-input="personalCountry"]'),'IN')
  await p.evaluate(()=>localStorage.setItem('bexe.visit',JSON.stringify({items:{},at:Date.now()-100000})))
  await p.reload();await p.waitForSelector('[data-a="desk:read"]');await desk('read')
  assert.equal(await p.locator('[data-a="desk:read"]').count(),0)
  await p.goto(url);await p.waitForSelector('#bank canvas')
  if(!live&&width===1440){
   await p.goto(base);await p.waitForSelector('.bankPin:visible')
   await p.waitForFunction(()=>localStorage.desk)
   assert.equal(await p.locator('.bankPin.burst').count(),0)
   const now=new Date().toISOString()
   const simulated={id:'B_newReport',org:'Example Bank',title:'Example Bank discloses disruption',cat:'Disruption',c:['FR'],coverage:'Feed',date:now.slice(0,10),confidence:'Reported',links:[]}
   const article={id:simulated.id,title:simulated.title,date:now,source:'Fixture',link:'https://example.org/news'}
   nextFeed={intel:{version:2,created:now,events:[simulated],history:[],articles:[article]}}
   await p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')))
   await p.waitForSelector('.bankPin.burst[data-country="FR"]',{state:'attached'})
   assert.match(await p.textContent('#arrival'),/Example Bank/)
   console.log('A new bank report highlighted the marker and triggered an alert.')
  }
  assert.deepEqual(errors,[]);console.log(width,'workspace, persistence, deep links, network, share card, PDF and comparison passed. Mocked AI calls',ai)
  await p.close()
 }}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
