import {chromium} from 'playwright-core'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge'})
const base='http://127.0.0.1:4173/'
try{
 for(const width of [1280,320]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'})
   page.setDefaultTimeout(6000)
   const errors=[]
   page.on('pageerror',error=>errors.push(error.message))
   for(const id of ['diesel','fridge','watch']){
     await page.goto(base+id+'.html')
     await page.waitForSelector('#account:visible')
     await page.evaluate(()=>document.fonts.ready)
     await page.screenshot({path:join(tmpdir(),id+width+'.jpg')})
     await page.locator('#cycleTime').scrollIntoViewIfNeeded()
     if(width===1280)await page.waitForFunction(()=>+document.querySelector('#cycleTime').value>0)
     else assert.equal(await page.inputValue('#cycleTime'),'0')
     if(id==='watch'&&width===320)assert.match(await page.getAttribute('#wheel','transform'),/rotate\(0\)/)
     for(const button of await page.locator('#cycleSteps button').all()){
       await button.click()
       assert.equal(await button.getAttribute('aria-pressed'),'true')
       assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
     }
     await page.click('#findStep button:last-child')
     assert.match(await page.innerText('#findStep [role=status]'),/دوباره/)
     await page.locator('#findStep button').nth(id==='fridge'?0:2).click()
     assert.match(await page.innerText('#findStep [role=status]'),/درست/)
     if(id==='watch')assert.match(await page.getAttribute('#wheel','transform'),/rotate\(90\)/)
     await page.press('#cycleTime','Home')
     assert.equal(await page.inputValue('#cycleTime'),'0')
     if(id==='diesel'){
       const top=await page.getAttribute('#piston','transform')
       await page.locator('#cycleTime').press('End')
       assert.equal(await page.getAttribute('#piston','transform'),top)
       await page.press('#cycleTime','Home')
     }
     await page.locator('.cycleView .motionView').scrollIntoViewIfNeeded()
     assert.equal(await page.locator('#cyclePlay').count(),0)
     await page.press('#cycleTime','Space')
     await page.waitForFunction(()=>Number(document.querySelector('#cycleTime').value)>0)
     await page.press('#cycleTime','Space')
     assert.equal(await page.locator('.cycleView [data-running]').count(),0)
   }
   assert.deepEqual(errors,[])
   await page.close()
 }
 const plain=await browser.newPage({javaScriptEnabled:false})
 for(const id of ['diesel','fridge','watch']){
   await plain.goto(base+id+'.html')
   await plain.click('#sequence summary')
   assert.equal(await plain.locator('#sequence li:visible').count(),4)
   assert(await plain.isVisible('#experiment svg'))
 }
 console.log('Workshop cycles, controls, narrow screens and static alternatives passed')
}finally{await browser.close()}
