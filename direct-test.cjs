const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:900},reducedMotion:'reduce',hasTouch:width===390})
 p.setDefaultTimeout(8000)
 p.on('pageerror',e=>{throw e})
 if(!process.env.URL)await p.route('**/api',r=>r.fulfill({path:'tests/feed.json',contentType:'application/json'}))
 await p.goto(process.env.URL||'http://localhost:8832')
 await p.waitForSelector('.bankPin:visible')
 await p.waitForTimeout(700)
 assert.equal(await p.locator('#modes .on').getAttribute('aria-label'),'Incident heatmap')
 const pins=p.locator('.bankPin:visible')
 console.log(width,await pins.count(),await pins.evaluateAll(nodes=>nodes.map(n=>n.dataset.country)))
 await p.screenshot({path:'tests/direct'+width+'.png'})
 for(const k of ['BD','FR']){
 const pin=p.locator('.bankPin[data-country='+k+']')
 if(width===390)await pin.tap();else await pin.click()
 await p.waitForSelector('#detail[open] #bank canvas')
 assert.ok(!/3D illustration|No branch location implied/i.test(await p.locator('#detail').innerText()))
 assert.equal(new URL(p.url()).searchParams.get('banks'),null)
 if(k==='BD'){
 await p.waitForTimeout(270)
 await p.screenshot({path:'tests/direct-model'+width+'.png'})
 if(await p.locator('#chooseBank').count()){
 const old=await p.locator('#detail h2').innerText()
 await p.selectOption('#chooseBank',{index:1})
 assert.notEqual(await p.locator('#detail h2').innerText(),old)
 await p.waitForSelector('#bank canvas')
 }}
 await p.keyboard.press('Escape')
 }
 await p.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
