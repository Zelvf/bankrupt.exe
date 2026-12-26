const {chromium}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs')
const root='https://bankruptdotexe.xyz'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:[process.platform==='darwin'?'--use-angle=metal':'--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:1556,height:900},serviceWorkers:'block',reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 const live=!!process.env.LIVE
 if(!live){
  const s=process.env.FEED_FIXTURE?JSON.parse(fs.readFileSync(process.env.FEED_FIXTURE,'utf8')):await fetch(root+'/api',{headers:{'X-Intel':'initial'}}).then(r=>r.json())
  // Test an early report before it becomes part of a verified record.
  // Keep the scenario stable as the live feed ages and gains new cases.
  const {diasReport}=await import('./reports.mjs')
  s.intel.events=s.intel.events.filter(r=>r.id!=='F_dias_20261224')
  s.intel.articles=s.intel.articles.filter(r=>r.id!=='F_dias_20261224'&&r.link!==diasReport.link)
  s.updates=[{...diasReport,date:new Date(Date.now()-5000).toISOString()},...s.updates.filter(r=>r.cc!=='GR')]
  let count=0
  await p.route(root+'/**',route=>{
   const path=new URL(route.request().url()).pathname
   if(path==='/api'){
    if(count++)return route.fulfill({json:{...s,unchanged:true,updates:[{social:true,link:'https://x.com/i/status/12345678',title:'Simulated bank update',source:'X',date:new Date().toISOString()},...s.updates]}})
    return route.fulfill({json:s})
   }
   const file='public'+(path==='/'?'/index.html':path)
   if(fs.existsSync(file)&&fs.statSync(file).isFile())return route.fulfill({path:file})
   return route.abort()
  })
 }
 await p.goto(root+'/',{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#latest .wireBadge:not(.known)')
 await p.waitForSelector('.reportPin[data-country="GR"]',{state:'attached'})
 const total=await p.innerText('#summary .big')
 console.log('Counts',total,await p.locator('.reportPin').count(),await p.locator('.wireItem').count(),(await p.innerText('#latest')).slice(0,310))
 const compact=async()=>{
  const rows=p.locator('#latest .wireItem')
  assert.ok(await rows.count()>0)
  assert.equal(await rows.locator('.wireTitle').count(),await rows.count())
  assert.equal(await p.locator('#latest iframe,#latest .xSlot,#latest [data-post]').count(),0)
 }
 await compact()
 const links=await p.locator('.wireMeta a').evaluateAll(el=>el.map(a=>a.href))
 assert.equal(links.length,new Set(links).size)
 assert.ok(links.every(x=>x.startsWith('https://')))
 const dates=await p.locator('.wireMeta time').evaluateAll(el=>el.map(e=>Date.parse(e.dataset.time)))
 assert.ok(dates.every((v,i)=>!i||dates[i-1]>=v))
 const outside=async id=>{
  await p.waitForSelector(id+'[open]')
  await p.mouse.click(3,3)
  await p.waitForSelector(id+'[open]',{state:'hidden'})
 }
 const folder=p.locator('#latest .extraSources[data-a^="collection:"]').first()
 if(await folder.count()){
  const count=parseInt(await folder.innerText())
  await folder.click()
  const links=p.locator('#detail[open] .liveStory > .moreSources > div > a')
  await links.first().waitFor()
  assert.equal(await links.count(),count)
  assert.equal(new Set(await links.evaluateAll(a=>a.map(x=>x.href))).size,count)
  await outside('#detail')
  console.log('Grouped headline opened',count,'separate reports')
 }
 const bankRow=p.locator('.wireItem[data-key="B_boi_20261224"]')
 if(await bankRow.locator('.extraSources').count()){
  const count=Number((await bankRow.locator('.extraSources').innerText()).slice(1))
  await bankRow.locator('.extraSources').click()
  const links=p.locator('#detail[open] .moreSources > div > a')
  await p.waitForSelector('#detail[open] .moreSources',{state:'attached'})
  assert.equal(await links.count(),count)
  assert.equal(new Set(await links.evaluateAll(a=>a.map(x=>x.href))).size,count)
  await outside('#detail')
  console.log('Bank of India grouped',count,'additional links')
 }
 const alertIds=await p.locator('#alerts .report').evaluateAll(nodes=>nodes.map(n=>n.dataset.a))
 assert.equal(new Set(alertIds).size,3)
 await p.click('[data-a="filters"]')
 await p.locator('#drawer h2').first().click()
 assert.ok(await p.isVisible('#drawer[open]'))
 await p.mouse.move(...await p.locator('#drawer h2').first().evaluate(h=>{const b=h.getBoundingClientRect();return [b.x+8,b.y+6]}))
 await p.mouse.down();await p.mouse.move(3,3);await p.mouse.up()
 assert.ok(await p.isVisible('#drawer[open]'))
 await outside('#drawer')
 await p.click('#chatBubble')
 await outside('#hub')
 await p.locator('.reportPin[data-country="GR"]').click()
 assert.match(await p.innerText('#detail'),/DIAS/)
 await outside('#detail')
 await p.click('[data-a="stream:x"]')
 const mario=p.locator('.wireItem[data-key*="2136227929348620729"]')
 await mario.scrollIntoViewIfNeeded()
 await compact()
 assert.match(await mario.locator('.wireTitle').innerText(),/DIAS/)
 assert.equal(await mario.locator('a[href*="MarioNawfal"]').count(),1)
 if(process.env.SHOT)await p.locator('#latest').screenshot({path:process.env.SHOT+'list.png'})
 await mario.locator('.wireTitle').click()
 await p.waitForSelector('#detail[open] .wireEmbed',{state:'attached'})
 assert.match(await p.innerText('#detail'),/Verified source · @MarioNawfal/)
 assert.equal(await p.locator('#detail a[href*="MarioNawfal"]').count()>0,true)
 assert.match(await p.innerText('#detail'),/Kathimerini/)
 await outside('#detail')
 await p.click('[data-a="stream:cases"]')
 assert.equal(await p.locator('.wireItem .wireBadge:not(.known)').count(),0)
 await p.locator('#latest .wireTitle').first().click()
 await outside('#detail')
 await p.click('[data-a="stream:all"]')
 if(!live){
  const second=p.locator('.wireToggle').nth(1)
  await second.click()
  assert.equal(await second.getAttribute('aria-expanded'),'true')
  const expanded=p.locator('.wireItem.isOpen')
  assert.equal(await expanded.count(),1)
  const selected=await expanded.getAttribute('data-key')
  await p.evaluate(()=>window.dispatchEvent(new Event('online')))
  await p.waitForSelector('[data-a="readx:12345678"]')
  await compact()
  assert.match(await p.innerText('.wireItem:first-child'),/Simulated bank update/)
  assert.equal(await p.innerText('#summary .big'),total)
  assert.equal(await expanded.getAttribute('data-key'),selected)
  assert.ok(await expanded.locator('.wireToggle').evaluate(el=>el===document.activeElement))
  await expanded.locator('.wireToggle').press('Enter')
  assert.equal(await expanded.count(),0)
 }
 for(const width of [1556,1280,960,768,390,320]){
  await p.setViewportSize({width,height:900})
  const stats=await p.evaluate(()=>{
   const card=document.querySelector('#latest'),r=card.getBoundingClientRect()
   return [document.body.scrollWidth-innerWidth,card.scrollWidth-card.clientWidth,Math.round(r.width),Math.round(r.height)]
  })
  console.log(width,stats)
  assert.ok(stats[0]<=0&&stats[1]<=1)
  if(process.env.SHOT&&[1556,960,390].includes(width))await p.locator('#latest').screenshot({path:process.env.SHOT+width+'.png'})
 }
 await p.click('[data-a="fullfeed"]')
 await p.waitForSelector('#page .liveStory')
 const side=await p.locator('#page').boundingBox()
 await p.mouse.click(side.x+3,side.y+30)
 await p.waitForSelector('#latest .wireTitle')
 await p.goto(root+'/?view=News&q=DIAS',{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#page a[href*="MarioNawfal"]')
 assert.equal(await p.locator('#page a[href*="2136221894336459144"]').count(),1)
 assert.deepEqual(errors,[])
 console.log('Report links, map, filters, background dismissal, count isolation and search passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
