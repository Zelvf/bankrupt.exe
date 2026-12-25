const {chromium}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs')
const root='https://bankruptdotexe.xyz'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:1556,height:900},serviceWorkers:'block',reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(12000)
 const live=!!process.env.LIVE
 if(!live){
  const s=await fetch(root+'/api',{headers:{'X-Intel':'initial'}}).then(r=>r.json())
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
 if(live||process.env.EMBED){
  const first=p.locator('.xSlot.loaded').first()
  await first.waitFor({timeout:16000})
  assert.ok(await p.locator('.inlinePost').count()<=5)
  const post=first.frameLocator('iframe').locator('article').first()
  assert.ok((await post.innerText()).length>40)
  assert.ok((await first.boundingBox()).height>130)
  if(process.env.SHOT)await p.locator('#latest').screenshot({path:process.env.SHOT+'auto.png'})
  console.log('Original post displayed without a click')
 }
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
 assert.match(await mario.innerText(),/Verified source · @MarioNawfal/)
 if(live||process.env.EMBED){
  await mario.locator('.xSlot.loaded').waitFor({timeout:16000})
  await mario.frameLocator('.inlinePost').getByText(/GREECE|DIAS/i).first().waitFor()
  if(process.env.SHOT)await p.locator('#latest').screenshot({path:process.env.SHOT+'mario.png'})
 }
 await p.click('[data-a="readx:2136227929348620729"]')
 assert.equal(await p.locator('#detail a[href*="MarioNawfal"]').count()>0,true)
 assert.match(await p.innerText('#detail'),/Kathimerini/)
 if(live||process.env.EMBED){
  const embed=p.frameLocator('.wireEmbed').locator('body')
  const loaded=await embed.getByText(/DIAS|GREECE/i).first().waitFor({timeout:8000}).then(()=>true).catch(()=>false)
  console.log('X preview',loaded)
  if(!loaded)console.log('Frame',p.frames().map(f=>f.url().slice(0,80)),(await embed.innerText({timeout:1000}).catch(()=>'' )).slice(0,65))
 }
 await outside('#detail')
 await p.click('[data-a="stream:cases"]')
 assert.equal(await p.locator('.wireItem .wireBadge:not(.known)').count(),0)
 await p.locator('#latest .wireTitle').first().click()
 await outside('#detail')
 await p.click('[data-a="stream:all"]')
 if(!live){
  await p.evaluate(()=>window.dispatchEvent(new Event('online')))
  await p.waitForSelector('[data-a="readx:12345678"]')
  assert.match(await p.innerText('.wireItem:first-child'),/Early report/)
  assert.equal(await p.innerText('#summary .big'),total)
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
