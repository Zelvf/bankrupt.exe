const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const p=await b.newPage({viewport:{width:1366,height:900},reducedMotion:'reduce'})
await p.goto(process.env.URL||'http://localhost:8832')
await p.waitForSelector('#globe canvas')
await p.waitForTimeout(800)
for(const code of ['LY','BD']){
 const pin=p.locator('.bankPin[data-country='+code+']')
 await pin.click()
 await p.waitForSelector('#bank canvas')
 console.log(code,await p.locator('#detail h2').innerText())
 await p.keyboard.press('Escape')
}
assert.equal(await p.locator('.bankPin[data-country=IN]').count(),0)
await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
