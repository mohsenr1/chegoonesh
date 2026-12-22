import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {pump} from './content/fridge/pump.mjs'
import {roomState} from './content/fridge/room.mjs'
for(let minute=0;minute<=60;minute++){
 for(const on of [true,false])for(const outside of [true,false])for(const closed of [true,false]){
  const state=roomState(minute,on,outside,closed)
  assert.equal(state.returned,state.absorbed+state.input)
  assert.equal(state.net,outside?0-state.absorbed:state.input)
  assert.ok(Math.abs((state.temperature-24)*360000-state.net*minute*60)<1e-8)
  assert.equal(roomState(minute,on,outside,closed,true).temperature,roomState(minute,on,outside).temperature)
 }
}
const stages=[]
for(let angle=0;angle<=360;angle++){
 const {offset,pin,wrist,gap,pressure,stage}=pump(angle)
 assert(Math.abs(Math.hypot(offset,pin-wrist)-112)<1e-8)
 assert(Math.abs(Math.hypot(offset,pin-226)-36)<1e-8)
 assert(gap>=8&&gap<=80&&pressure>=1&&pressure<=3)
 if(stages.at(-1)!==stage)stages.push(stage)
 if(stage===1)assert.equal(pressure,1)
 if(stage===3)assert.equal(pressure,3)
}
assert.deepEqual(stages,[0,1,2,3,0])
const browser=await chromium.launch({channel:'msedge',args:['--disable-webgl']})
try{
 for(const width of [320,375,1280]){
  const page=await browser.newPage({viewport:{width,height:850},javaScriptEnabled:width!==320,colorScheme:width===375?'dark':'light',hasTouch:width===375})
  page.setDefaultTimeout(6000)
  await page.goto('http://127.0.0.1:4173/fridge.html#yak')
  await page.evaluate(()=>document.fonts.ready)
  assert.equal(await page.locator('#history article figure svg:visible').count(),width===320?8:6)
  if(width===320)assert.equal(await page.locator('#contactLab figure:visible').count(),3)
  const reading=page.locator('#roomReading')
  if(width===320)assert.match(await reading.innerText(),/۲۵ درجه/)
  if(width!==320){
   const time=page.locator('#roomControls input')
   assert.match(await reading.innerText(),/۲۴ درجه/)
   for(let step=0;step<5;step++)await time.press('ArrowRight')
   assert.match(await reading.innerText(),/۲۴٫۵ درجه/)
   await time.press('End')
   assert.match(await reading.innerText(),/۲۵ درجه/)
   await page.click('#doorChoices button:last-of-type')
   assert.match(await reading.innerText(),/۲۴٫۵ درجه/)
   assert.match(await page.innerText('#acReading'),/۲۱ درجه/)
   await page.check('#matchPower input')
   assert.match(await reading.innerText(),/۲۵ درجه/)
   assert.match(await page.innerText('#heatCount'),/۳۰۰ وات.*۴۰۰ وات.*۱۰۰ وات/)
   await page.uncheck('#matchPower input')
   assert.match(await reading.innerText(),/۲۴٫۵ درجه/)
   await page.click('#doorChoices button:first-of-type')
   assert.equal(await page.isVisible('#matchPower'),false)
   assert.match(await reading.innerText(),/۲۵ درجه/)
   await page.click('#roomControls button:nth-child(2)')
   assert.match(await reading.innerText(),/۶۰ دقیقه.*۲۴ درجه/)
   await page.click('#roomControls button:last-child')
   assert.equal(await time.inputValue(),'0')
   for(const [index,pattern] of [/هوا به لوله/,/تعادل گرمایی/,/لوله به هوا/].entries()){
    await page.locator('#contactLab button').nth(index).click()
    assert.match(await page.innerText('#contactLab figure:visible'),pattern)
    const direction=await page.locator('#contactLab figure:visible path:last-of-type').evaluate(path=>{
     const start=path.getPointAtLength(0)
     const tip=path.getPointAtLength(108)
     return path.getTotalLength()<108?0:Math.sign(tip.x-start.x)
    })
    assert.equal(direction,index-1)
   }
   for(const button of await page.locator('#iceLab button').all()){
    await button.click()
    assert.equal(await button.getAttribute('aria-pressed'),'true')
   }
   await page.locator('#crank svg').scrollIntoViewIfNeeded()
   if(width===375)await page.locator('#crank svg').tap()
   else await page.locator('#crank svg').hover()
   for(const button of await page.locator('#pumpStops button').all()){
    await button.click()
    assert.equal(await button.getAttribute('aria-pressed'),'true')
   }
   await page.press('#crank input','Home')
   await page.press('#crank input','Space')
   await page.waitForFunction(()=>+document.querySelector('#crank input').value>6)
   await page.press('#crank input','Space')
   await page.locator('#crank input').press('End')
   assert.equal(await page.inputValue('#crank input'),'360')
   assert(await page.evaluate(()=>[0,1,2,3].every(index=>{
    const path=document.getElementById('pipe'+index)
    const end=path.getPointAtLength(path.getTotalLength())
    const start=document.getElementById('pipe'+((index+1)%4)).getPointAtLength(0)
    return Math.hypot(end.x-start.x,end.y-start.y)<0.01
   })))
  }
  await page.evaluate(()=>document.querySelectorAll('details').forEach(panel=>panel.open=true))
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.close()
 }
 console.log('Refrigerator geometry, phases, pipe continuity, seasons and static views passed')
}finally{await browser.close()}
