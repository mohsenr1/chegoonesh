import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [1280,375,320]){
 const page=await browser.newPage({viewport:{width,height:820},colorScheme:'light'})
 page.setDefaultTimeout(7500)
 const base='http://127.0.0.1:4173/'
 for(const [name,url] of [['camera',base+'camera.html'],['lens',base+'lens.html'],['admin','http://127.0.0.1:4174/']]){
  await page.goto(url)
  if(name==='admin')await page.waitForSelector('#gate')
  if(name==='camera')await page.waitForSelector('.viewer canvas')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' overflow '+width)
  if(width<800&&name!=='admin'){
   await page.click('#menu')
   assert(await page.isVisible('#links'))
   await page.keyboard.press('Escape')
   assert(!await page.isVisible('#links'))
  }
  await page.click('#mode')
  const theme=await page.getAttribute('html','data-theme')
  await page.screenshot({path:join(tmpdir(),name+width+'-'+theme+'.jpg')})
  await page.reload()
  assert.equal(await page.getAttribute('html','data-theme'),theme)
  assert(await page.isVisible('.foot'))
  console.log(name,width,theme)
 }
 await page.close()
}
}finally{await browser.close()}
