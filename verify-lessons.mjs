import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
async function verifyLensArt(page,interactive){
 const sections=page.locator('main.reader > section')
 assert.equal(await sections.count(),8)
 for(const section of await sections.all()){
  assert(await section.locator(':scope > .lensPlate svg,:scope > .optic svg').first().isVisible(),await section.getAttribute('id'))
 }
 if(interactive){
  const controls=page.locator('.lensPlate .eBar')
  assert.equal(await controls.count(),5)
  for(const bar of await controls.all()){
   const plate=bar.locator('..')
   const caption=plate.locator('figcaption')
   const before=await caption.innerText()
   await bar.locator('button').last().click()
   assert.notEqual(await caption.innerText(),before)
   assert(await plate.locator('.clear,.slide').evaluate(node=>{
    // A horizontal SVG ray has a zero-height geometric bounding box.
    return getComputedStyle(node).display!=='none'&&node.getBBox().width>0
   }))
   await bar.locator('button').first().click()
   assert.equal(await caption.innerText(),before)
  }
 }
 const problems=await page.evaluate(()=>{
  const root=document.querySelector('main.reader')
  const failures=[]
  for(const el of root.querySelectorAll('details'))el.open=true
  for(const el of root.querySelectorAll('details,h3')){
   const figure=el.matches('details')?el.querySelector(':scope > .lensPlate,:scope > .timeline > .lensPlate'):el.nextElementSibling
   if(!figure?.matches('.lensPlate'))failures.push(el.innerText.slice(0,40))
  }
  const seen=new Set()
  for(const el of root.querySelectorAll('.lensPlate')){
   const svg=el.querySelector('svg')
   const rect=svg.getBoundingClientRect()
   if(rect.width<210||rect.height<80||!svg.getAttribute('aria-label')||!el.querySelector('figcaption')?.innerText||seen.has(svg.innerHTML))failures.push(el.dataset.plate)
   seen.add(svg.innerHTML)
  }
  if(seen.size<31||document.documentElement.scrollWidth>innerWidth)failures.push('coverage or overflow')
  return failures
 })
 assert.deepEqual(problems,[])
}
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [320,1280]){
 const page=await browser.newPage({viewport:{width,height:800},javaScriptEnabled:false})
 await page.goto('http://127.0.0.1:4173/lens.html')
 await verifyLensArt(page,false)
 await page.close()
}
for(const width of [375,1280]){
 const page=await browser.newPage({viewport:{width,height:855}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(6000)
 const base='http://127.0.0.1:4173/'
 for(const path of ['','lens.html']){
 await page.goto(base+(path||'camera.html'))
 await page.evaluate(()=>document.fonts.ready)
 const stats=await page.evaluate(()=>({width:document.documentElement.scrollWidth,words:document.body.innerText.split(/\s+/).length,broken:[...document.links].filter(a=>a.hash&&a.pathname===location.pathname&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)}))
 console.log(width,path,stats)
 assert(stats.width<=width)
 assert(!stats.broken.length)
 if(!path){
 await page.goto(base+'camera.html#stories')
 const stories=page.locator('#stories .story')
 const count=await page.locator('#stories h3').count()
 assert(count>=9)
 assert.equal(await stories.count(),count)
 assert(await page.locator('#stories').evaluate(node=>node.open))
 const seen=new Set()
 for(let n=0;n<count;n++){
 const story=stories.nth(n)
 const img=story.locator('img')
 await story.scrollIntoViewIfNeeded()
 const key=await img.evaluate(async img=>{
 await img.decode()
 if(!img.alt.trim()||!img.naturalWidth)throw Error('Missing story art')
 return img.src+img.style.backgroundPosition+img.style.left+img.style.top
 })
 assert(!seen.has(key))
 seen.add(key)
 if(n===1)await story.screenshot({path:process.env.TEMP+'/niepce'+width+'.jpg'})
 }
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await page.goto(base+'camera.html')
 assert.equal(await page.locator('.catalog article').count(),11)
 await page.locator('#pieces button').nth(8).click()
 await page.click('.materialLink')
 assert(page.url().endsWith('#material7'))
 for(let i=0;i<5;i++)await page.click('#shift')
 assert(await page.isDisabled('#shift'))
 assert.match(await page.innerText('#output'),/۲، ۸، ۴، ۹، ۳/)
 await page.click('#again')
 assert(await page.isEnabled('#shift'))
 await page.click('.chapters a[href="lens.html"]')
 await page.waitForURL(base+'lens.html')
 }else{
 await verifyLensArt(page,true)
 await page.locator('#curve').press('Home')
 for(let i=0;i<4;i++)await page.locator('#curve').press('ArrowRight')
 assert.match(await page.innerText('#focus'),/درسته/)
 await page.click('.cta')
 await page.waitForURL(base+'camera.html#sensor')
 }
 assert.deepEqual(errors,[])
 }
 await page.close()
}
}finally{await browser.close()}
