import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [1280,375]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:4173/camera.html')
 await p.waitForSelector('canvas',{timeout:5000})
 await p.screenshot({path:process.env.TEMP+'/parts'+width+'.jpg'})
 const buttons=p.locator('#pieces button')
 assert.equal(await buttons.count(),12)
 for(let i=1;i<=11;i++){
 await buttons.nth(i).click()
 assert.equal(await buttons.nth(i).getAttribute('aria-pressed'),'true')
 }
 await p.click('#split')
 await p.click('#split')
 assert.equal(await p.inputValue('#spread'),'0')
 await p.click('#reset')
 assert.equal(await p.inputValue('#spread'),'100')
 console.log(width,'passed')
}
}finally{await browser.close()}
