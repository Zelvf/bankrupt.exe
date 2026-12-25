const {chromium}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs')
const root='https://bankruptdotexe.xyz'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const errors=[]
  const data=await fetch(root+'/api',{headers:{'X-Intel':'initial'}}).then(r=>r.json())
  async function open(width,height,reducedMotion){
   const p=await browser.newPage({viewport:{width,height},reducedMotion,serviceWorkers:'block'})
   p.setDefaultTimeout(18000)
   p.on('pageerror',e=>errors.push(e.message))
   if(!process.env.LIVE)await p.route(root+'/**',r=>{
    const path=new URL(r.request().url()).pathname
    if(path==='/api')return r.fulfill({json:{...data,intel:{...data.intel,created:new Date().toISOString()}}})
    const file='public'+(path==='/'?'/index.html':path)
    return fs.existsSync(file)&&fs.statSync(file).isFile()?r.fulfill({path:file}):r.abort()
   })
   await p.goto(root,{waitUntil:'domcontentloaded'})
   await p.waitForSelector('.bankPin:visible')
   await p.waitForSelector('.obFlow')
   return p
  }
  const testMobile=async()=>{
   const p=await open(320,810,'reduce')
   const result=await p.evaluate(async()=>{
    const $=s=>document.querySelector(s)
    const card=$('#replayCard'),slider=$('#scrub'),count=+slider.max+1
    const fail=[]
    for(let i=0;i<count;i++){
     slider.value=i
     slider.dispatchEvent(new Event('input',{bubbles:true}))
     await new Promise(requestAnimationFrame)
     if(i===0)await new Promise(requestAnimationFrame)
     const pin=$('.bankPin.replayTarget')
     const box=card.getBoundingClientRect(),marker=pin?.getBoundingClientRect()
     const label=$('#event').textContent
     if(card.hidden||pin?.hidden||!marker||!$('.rpTyped').textContent||$('.rpRest').textContent||
        label!==card.querySelector('time').textContent+' · '+card.querySelector('strong').textContent||
        box.top<$('#returnLive').getBoundingClientRect().bottom||box.bottom>marker.top||
        box.left<0||box.right>innerWidth||box.bottom>$('#tools').getBoundingClientRect().top||
        Math.abs((marker.x+marker.width/2)-(box.x+box.width/2))>2)
      fail.push([i,label,Math.round(box.top),Math.round(box.bottom),Math.round(marker?.top)])
    }
    return {count,fail}
   })
   console.log('Mobile replay',result.count,'stops',result.fail.length,'issues',result.fail.slice(0,4))
   assert.equal(result.fail.length,0)
   await p.click('#returnLive')
   assert.equal(await p.locator('.replayTarget').count(),0)
   await p.close()
  }
  if(!process.env.SKIP_MOBILE)await testMobile()
  const p=await open(1440,920,'no-preference')
  const click=a=>p.click('[data-a="'+a+'"]')
  const text=()=>p.textContent('.rpTyped')
  const typing=()=>p.waitForFunction(()=>document.querySelector('#replayCard.writing:not([hidden]) .rpTyped')?.textContent.length>=3)
  await click('replay')
  await typing()
  await click('replay')
  const paused=await text()
  assert(paused.length>0)
  if(!process.env.LIVE)await p.evaluate(()=>window.dispatchEvent(new Event('online')))
  await p.waitForTimeout(500)
  assert.equal(await text(),paused)
  assert(await p.isVisible('#replayCard'))
  await click('speed')
  await click('replay')
  await p.waitForFunction(()=>!document.querySelector('#replayCard.writing'))
  assert((await text()).startsWith(paused))
  assert.equal(await p.inputValue('#scrub'),'0')
  await p.waitForFunction(()=>document.querySelector('#scrub').value==='1')
  await typing()
  await click('replay')
  const name=await p.textContent('#replayCard strong')
  await p.click('#replayCard')
  await p.waitForSelector('#detail[open] .hud')
  assert.equal(await p.textContent('#detail .hud h3'),name)
  await p.keyboard.press('Escape')
  await p.waitForSelector('#replayCard:visible')
  await click('nextEvent')
  await p.waitForSelector('#replayCard:visible')
  assert.equal(await p.inputValue('#scrub'),'2')
  assert.equal(await p.textContent('.rpRest'),'')
  await p.selectOption('#replayDays','7')
  assert(!await p.isVisible('#replayCard'))
  await click('replay')
  await typing()
  await p.click('#returnLive')
  assert(!await p.isVisible('#replayCard'))
  assert.equal(await p.locator('.replayTarget').count(),0)
  assert.deepEqual(errors,[])
  console.log('Typewriter, reading hold, pause, resume, speed, advance, detail, seek, period and exit passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,750));process.exitCode=1})
