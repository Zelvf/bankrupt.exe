const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 for(const width of [1366,390]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',hasTouch:width===390})
 p.setDefaultTimeout(8500)
 p.on('pageerror',err=>{throw err})
 const local=!process.env.URL
 const d=require('./tests/feed.json')
 let phase=0
 const added=['Zenith Bank confirms ransomware attack','Hackers breach Zenith Bank customer records'].map((title,i)=>({title,date:new Date(Date.now()-30000+i*10000).toISOString(),source:'Test publisher '+i,link:'https://example.org/test/'+i}))
 if(local)await p.route('**/api',r=>r.fulfill({json:{...d,rows:d.rows.concat(added.slice(0,phase))}}))
 const load=p.waitForResponse(r=>r.url().endsWith('/api'))
 await p.goto(process.env.URL||'http://localhost:8832')
 await load;await p.waitForSelector('#globe canvas');await p.waitForTimeout(500)
 assert.equal(await p.locator('[data-a=status]').count(),0)
 assert.equal(await p.locator('#alertCount').innerText(),'3')
 const open=async()=>{if(width===390)await p.tap('#bell');else await p.click('#bell');await p.waitForSelector('#notifications:popover-open')}
 await open()
 const a=p.locator('#alerts .report')
 const ids=await a.evaluateAll(nodes=>nodes.map(b=>b.dataset.a))
 console.log(width,ids)
 assert.equal(ids.length,3);assert.equal(new Set(ids).size,3)
 const dates=await a.evaluateAll(nodes=>nodes.map(n=>n.querySelector('time')?.dataset.time||n.querySelector('small').textContent.split(' · ').at(-1)));assert.deepEqual(dates,[...dates].sort().reverse())
 assert.ok(await p.locator('#alertCount').isHidden())
 await p.screenshot({path:'tests/notifications'+width+'.png'})
 await a.first().click();await p.waitForSelector('#detail[open]');assert.ok(await p.locator('#notifications').isHidden())
 await p.keyboard.press('Escape')
 await p.fill('#search','Casio');await open()
 assert.deepEqual(await a.evaluateAll(nodes=>nodes.map(b=>b.dataset.a)),ids)
 await p.keyboard.press('Escape')
 await p.reload();await p.waitForSelector('#bell')
 assert.ok(await p.locator('#alertCount').isHidden())
 if(local){
 phase=2;await p.evaluate(()=>window.dispatchEvent(new Event('online')))
 await p.waitForFunction(()=>document.querySelector('#alertCount').textContent==='1')
 await open();assert.equal(await a.count(),3);assert.match(await a.first().innerText(),/Zenith/)
 }
 await p.close()
 }
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
