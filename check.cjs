const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const p=await b.newPage({reducedMotion:'reduce'})
p.on('pageerror',e=>console.error(e));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,600))})
if(!process.env.URL)await p.route('**/api',r=>r.fulfill({path:'tests/feed.json',contentType:'application/json'}))
for(const width of [1366,390,768,1920]){
 await p.setViewportSize({width,height:width>1500?1080:900})
 await p.goto(process.env.URL||'http://localhost:8832')
 await p.waitForSelector('#globe canvas'); await p.waitForTimeout(950)
 if(await p.locator('#toolbar .tool svg:visible').count()!==6)throw Error('Missing toolbar icons');console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('.big')?.innerText,document.querySelector('#globe').innerText]))
 await p.screenshot({path:'tests/'+width+'.png'})
}
await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
