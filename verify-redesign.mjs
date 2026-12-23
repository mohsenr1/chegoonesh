import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [320,1280]){
 const page=await browser.newPage({viewport:{width,height:840},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(6000)
 const open=async id=>{
  await page.goto('http://127.0.0.1:4173/'+id+'.html')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id+' overflow '+width)
 }
 await open('camera')
 await page.locator('#pieces button').nth(3).click()
 await page.selectOption('#description + .eBar select',{index:2})
 await page.selectOption('#timeChoice',{index:2})
 assert.equal(await page.getAttribute('#pupil','r'),'9.5')
 for(const id of ['opening','closing'])assert.equal(await page.getAttribute('#'+id,'height'),'51')
 assert(Math.abs(Number(await page.getAttribute('#dose','width'))-142*.03/16)<.00001)
 await page.click('#curtainReset')
 assert.equal(await page.getAttribute('#opening','height'),'136')
 await open('lens')
 await page.click('#focusExample')
 assert.equal(await page.getAttribute('#spot','r'),'3')
 const spot=async d=>page.locator('#sensorDistance').evaluate((input,value)=>{
  input.value=value
  input.dispatchEvent(new Event('input'))
  return +document.querySelector('#spot').getAttribute('r')
 },d)
 assert(Math.abs(await spot(200)-await spot(300))<1e-8)
 await page.press('#sensorDistance','End')
 assert(Number(await page.getAttribute('#spot','r'))>3)
 for(const id of ['gear','train','wind','watch','diesel','light','fridge']){
  await open(id)
  const root=page.locator('[data-study]')
  const menu=root.locator('[data-select] select'),time=root.locator('[data-time] input')
  const count=await menu.locator('option').count()
  assert(count>1)
  for(let i=0;i<count;i++){
   await menu.selectOption(String(i))
   assert.equal(await root.locator('figure:visible').count(),1)
   if(!await time.isVisible())continue
   const fig=root.locator('figure:visible svg')
   const initial=await fig.innerHTML()
   await time.press('End')
   assert.notEqual(await fig.innerHTML(),initial,id)
   const output=await root.locator('output').innerText()
   if(id==='gear'&&i===1)assert.match(output,/۱٫۵/)
   if(id==='train')assert(output.includes(i?'۱۰۰ متر':'۲۰۰ متر'))
   if(id==='wind'&&i===1)assert(output.endsWith('۰'))
   if(id==='watch')assert(output.startsWith('۴'))
   if(id==='diesel')assert(output.includes(i?'۵۴۰':'۱۸۰'))
   if(id==='fridge')assert(output.startsWith('۴'))
   await time.press('Home')
   assert.equal(await time.inputValue(),'0')
  }
 }
 assert.deepEqual(errors,[])
 await page.close()
}
const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:375,height:800}})
for(const id of ['camera','lens','gear','train','wind','watch','diesel','light','fridge']){
 await page.goto('http://127.0.0.1:4173/'+id+'.html')
 if(id==='camera'||id==='lens')assert(await page.locator(id==='camera'?'#exposure':'#design').isVisible())
 else assert(await page.locator('[data-study] figure:visible').count()>=2,id)
}
console.log('Exposure, focus, seven comparisons and static alternatives passed')
}finally{await browser.close()}
