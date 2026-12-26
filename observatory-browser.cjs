const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
const root='https://bankruptdotexe.xyz'
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',serviceWorkers:'block'})
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',e=>{if(e.type()==='error'&&/shader|webgl/i.test(e.text()))errors.push(e.text().slice(0,250))})
p.setDefaultTimeout(10000)
if(!process.env.LIVE){
 const data=await fetch(root+'/api',{headers:{'X-Intel':'initial'}}).then(r=>r.json())
 data.monitoring??={at:Date.now(),checks:10,reads:123,verified:1,feeds:6,samples:9,delay:70,headlines:14,social:4}
 await p.route(root+'/**',r=>{
  const path=new URL(r.request().url()).pathname
  if(path==='/api')return r.fulfill({json:data})
  const file='public'+(path==='/'?'/index.html':path)
  if(fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file})
  return r.abort()
 })
}
await p.goto(root+'/',{waitUntil:'domcontentloaded'})
await p.waitForSelector('.obFlow b')
const click=a=>p.locator('[data-a="'+a+'"]').first().click()
const close=async()=>{await p.keyboard.press('Escape');await p.waitForSelector('#detail[open]',{state:'hidden'})}
console.log('Activity',await p.innerText('#obPipeline'))
assert.equal(await p.locator('.obFlow b').count(),6)
assert.equal(await p.locator('#modes .tool').count(),7)
await click('tickerPause')
assert(!await p.locator('#ticker.stopped').count())
await click('tickerPause')
for(const period of [1,7,30,0]){
 await click('observePeriod:'+period)
 const sum=await p.locator('.mixKey b').evaluateAll(nodes=>nodes.reduce((a,b)=>a+Number(b.textContent),0))
 assert.equal(sum,Number(await p.locator('.obTile [data-value]').first().getAttribute('data-value')))
 assert.equal(await p.locator('#observatory [aria-pressed=true]').innerText(),period===0?'All':period===1?'24h':period+'d')
}
const slice=p.locator('.mixKey').first()
const sliceCases=Number(await slice.locator('b').innerText())
await slice.click()
assert.equal(await p.locator('#detail[open] .obCase').count(),sliceCases)
await close()
for(const id of ['rows','actors-0','countries-0','banks-0','financial','exposed','ai','service','method']){
 await click('observe:'+id)
 await p.waitForSelector('#detail[open]')
 assert((await p.innerText('#detail')).length>30)
 await close()
}
await p.locator('.obRiskRow').first().click()
assert.match(await p.innerText('#detail'),/confidence/)
await close()
await click('showRisk')
await p.waitForSelector('#riskCaption')
await click('mode:1');await click('mode:4')
for(const days of [1,7,30,0]){
 await p.selectOption('#replayDays',String(days))
 if(await p.locator('#scrub').count()){
  await click('replay');await p.waitForSelector('#returnLive')
  await click('leaveReplay')
 }
}
await click('hub:room')
await p.waitForSelector('#wallNumbers b')
await click('pauseRoom');await click('nextRoom')
await click('wallFull');await p.waitForFunction(()=>!!document.fullscreenElement)
await click('endRoom');await p.waitForFunction(()=>!document.fullscreenElement)
await click('go:Analytics');await p.waitForSelector('#page #observatory')
await click('go:Overview')
await p.waitForSelector('#below #observatory')
for(const width of [1920,1280,960,768,390,320]){
 await p.setViewportSize({width,height:880})
 await p.waitForTimeout(170)
 const stats=await p.evaluate(()=>[document.body.scrollWidth-innerWidth,...['#observatory','#replaySlot','#modes','#latest'].map(s=>{const a=document.querySelector(s);return a.scrollWidth-a.clientWidth})])
 console.log(width,stats)
 assert(stats.every(n=>n<=1))
}
assert.deepEqual(errors,[])
console.log('Dashboard details, wire controls, risk map, replay, fullscreen and six viewport sizes passed.')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
