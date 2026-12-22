import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [1000,375]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(7500)
 for(const id of ['sensor','history','world','factory']){
 if(id==='sensor'||id==='factory')await p.goto('http://127.0.0.1:4173/'+(id==='factory'?'lens.html':'camera.html'))
 const node=p.locator('#'+id)
 await node.locator('h2').scrollIntoViewIfNeeded()
 const panel=node.locator('.theatre')
 await panel.waitFor()
 const buttons=panel.locator('.strip button')
 await buttons.nth({sensor:2,history:2,world:3,factory:3}[id]).click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await panel.screenshot({path:process.env.TEMP+'/'+id+width+'.jpg'})
 await buttons.last().click()
 if(id==='sensor')assert.match(await panel.locator('output').innerText(),/۵، ۲، ۳، ۵/)
 if(id!=='world'){
 const track=panel.locator('input')
 await track.press('Home')
 await panel.locator('canvas').click()
 await p.waitForFunction(id=>document.querySelector('#'+id+' .screen').hasAttribute('data-running'),id)
 await p.waitForTimeout(300)
 await panel.locator('input').press('Space')
 assert(+await panel.locator('input').inputValue()>0)
 }
 await panel.locator('.home').click()
 console.log(width,id,'passed')
 }
 assert.deepEqual(errors,[])
 await p.close()
}
}finally{await browser.close()}
