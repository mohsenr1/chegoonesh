import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {state,deck,rodLength,compressedK} from '../content/diesel/motion.mjs'
for(let degree=0;degree<=720;degree++){
 const s=state(degree)
 assert(Math.abs(Math.hypot(s.dx,s.pinY-s.wrist)-rodLength)<1e-8)
 assert(s.crown>deck+Math.max(s.intake,s.exhaust)+2)
 assert(!(s.intake&&s.exhaust))
 assert(s.travel>=0&&s.travel<=1)
 assert.equal(s.spray,degree>=348&&degree<370)
 assert.equal(s.fire,degree>=356&&degree<406)
}
assert.equal(state(0).phase,state(720).phase)
assert.equal(state(0).crown,state(720).crown)
assert.equal(state(90).crown,state(450).crown)
assert(compressedK(16)>compressedK(8))
const b=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [375,1280]){
 const page=await b.newPage({viewport:{width,height:840}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(7500)
 await page.goto('http://127.0.0.1:4173/diesel.html')
 await page.locator('#engineBench').scrollIntoViewIfNeeded()
 await page.waitForSelector('#dCanvas:visible')
 await page.locator('#dCanvas').scrollIntoViewIfNeeded()
 await page.waitForSelector('#dCanvas[data-running]')
 await page.locator('#modelSteps button').nth(2).click()
 assert.equal(await page.inputValue('#cycleTime'),'250')
 assert.equal(await page.inputValue('#modelTools [data-crank]'),'250')
 await page.press('#explodeD','End')
 await page.selectOption('#partSelect','3')
 await page.click('#resetView')
 assert.equal(await page.inputValue('#explodeD'),'0')
 await page.click('[data-look="194"]')
 assert.equal(await page.getAttribute('#fuel','opacity'),'1')
 assert.equal(await page.getAttribute('#burn','opacity'),'0')
 await page.selectOption('#strokeMoment','2')
 assert.equal(await page.inputValue('#cycleTime'),'195')
 await page.selectOption('#strokeMoment','1')
 assert.equal(await page.getAttribute('#burn','opacity'),'1')
 await page.press('#ratio','Home')
 const low=await page.innerText('#heatResult')
 await page.press('#ratio','End')
 assert.notEqual(await page.innerText('#heatResult'),low)
 for(const [value,index] of [[200,0],[300,2],[0,3],[100,1]]){
  await page.locator('#cycleTime').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},value)
  assert.equal(await page.textContent('#stroke'+index),'توان')
 }
 assert.equal(await page.locator('#origins article').count(),9)
 {
  const first=await page.textContent('#camRead')
  await page.click('#nextCam')
  assert.notEqual(await page.textContent('#camRead'),first)
  for(let i=1;i<6;i++)await page.click('#nextCam')
  assert.equal(await page.textContent('#camRead'),first)
 }
 await page.press('#cycleTime','End')
 assert.equal(await page.textContent('#stroke0'),'مکش')
 assert.equal(await page.getAttribute('#cycleSteps button:first-child','aria-pressed'),'true')
 await page.selectOption('[data-select] select','0')
 await page.press('[data-time] input','End')
 assert.equal(await page.locator('figure:visible [data-part=flowArrow]').getAttribute('opacity'),'0')
 await page.locator('#pumpTime').scrollIntoViewIfNeeded()
 await page.waitForFunction(()=>+document.getElementById('pumpTime').value>100)
 await page.press('#pumpTime','ArrowRight')
 assert.equal(await page.getAttribute('#toLeft','opacity'),'1')
 const stories=page.locator('#origins article img')
 assert.equal(await stories.count(),8)
 for(const image of await stories.all()){
  await image.scrollIntoViewIfNeeded()
  await image.evaluate(e=>e.decode())
 }
 assert.equal(await page.evaluate(()=>document.querySelectorAll('[id]').length-new Set([...document.querySelectorAll('[id]')].map(e=>e.id)).size),0)
 assert.deepEqual(errors,[])
 await page.close()
}
console.log('Diesel motion, valves, compression, 3D controls, history and pump passed')
}finally{await b.close()}
