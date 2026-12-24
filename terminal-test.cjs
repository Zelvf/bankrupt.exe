const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 const base=process.env.URL||'https://bankrupt.test'
 const live=!!process.env.URL
 const out=process.env.SHOTS||'tests'
 fs.mkdirSync(out,{recursive:true})
 for(const width of [1440,390,1024]){
 const p=await b.newPage({viewport:{width,height:width===390?895:920},serviceWorkers:'block',reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)})
 p.on('console',e=>{if(e.type()==='error'){console.error(e.text().slice(0,480));errors.push(e.text())}})
 p.setDefaultTimeout(9000)
 let calls=0
 await p.route('**/*',async r=>{
 const url=new URL(r.request().url())
 if(url.pathname==='/api/chat'){
 calls++
 return r.fulfill({json:{answer:'A simulated response [1].'}})
 }
 if(live)return r.continue()
 if(url.pathname==='/api')return r.fulfill({json:{...require('./tests/feed.json'),chatEnabled:true}})
 return r.fulfill({path:'public'+(url.pathname==='/'?'/index.html':url.pathname)})
 })
 await p.goto(base);await p.waitForSelector('.bankPin:visible');await p.waitForTimeout(500)
 const shot=async key=>p.screenshot({path:out+'/'+key+width+'.png'})
 await shot('home')
 console.log(width,await p.title(),await p.evaluate(()=>document.body.scrollWidth),await p.locator('#summary').innerText())
 assert.ok(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 assert.equal(await p.title(),'Bankrupt.exe')
 assert.equal(await p.innerText('#address'),'AbBkpmV3W7LdADZuAb5wMAps4kp2jNJJSzW4t1eZpump')
 const click=a=>p.locator('[data-a="'+a+'"]:visible').first().click()
 const close=()=>p.keyboard.press('Escape')
 if(width===1024){await p.close();continue}
 await click('hub:watch');await click('addWatch');await close()
 await click('hub:watch');assert.ok(await p.locator('#hub .chip').count());await close()
 await click('hub:index');await close()
 await click('hub:groups');await p.locator('#hub .case').first().click();await p.waitForSelector('#hub .case');await close()
 await click('hub:console');await p.waitForSelector('#runs');await close()
 await click('hub:compare');await p.fill('#periods input','2026-11-01',{strict:false});await close()
 await click('hub:api');await close()
 await click('hub:finance');await close()
 await p.keyboard.press('Control+k');await p.fill('#commands','Belize');await p.locator('#results .case').first().click()
 await p.waitForSelector('#bank canvas');await p.waitForTimeout(400);await shot('bank')
 await p.locator('.profile [data-a^="ask:"]').click();await p.fill('#question','What happened?');await p.press('#question','Enter');await p.waitForSelector('#discussion .source')
 console.log('mocked chat',calls)
 assert.ok(calls>0);await shot('chat');await close()
 for(let n=1;n<=5;n++)await click('mode:'+n)
 await click('speed');await click('nextEvent');await click('rewind')
 await click('hub:room');await p.waitForSelector('#roomModel canvas');await p.waitForTimeout(500);await shot('war')
 await click('pauseRoom');await click('nextRoom');await click('endRoom')
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 await p.close()
 }
 await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
