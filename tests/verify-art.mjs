import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 for(const [width,javaScriptEnabled] of [[320,false],[1280,false],[375,true],[1280,true]]){
  const page=await browser.newPage({viewport:{width,height:840},javaScriptEnabled,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(err.message))
  page.setDefaultTimeout(7500)
  for(const id of ['wing','flight','camera','gear','light','wind','train','fridge','watch','diesel','ships']){
   await page.goto('http://127.0.0.1:4173/'+id+'.html')
   await page.evaluate(()=>document.fonts.ready)
   if(javaScriptEnabled&&id==='wing'){
    await page.locator('#wingShop h2').scrollIntoViewIfNeeded()
    for(const [index,button] of (await page.locator('[data-wing-stage]').all()).entries()){
     await button.click()
     assert.equal(await page.locator('#wingShop .strip button').nth(index).getAttribute('aria-pressed'),'true')
    }
   }
   const result=await page.evaluate(()=>{
    const main=document.querySelector('main')
    const all=selector=>[...main.querySelectorAll(selector)]
    const failures=[]
    if(document.documentElement.scrollWidth>innerWidth+1)failures.push('closed overflow')
    all('details').forEach(el=>el.open=true)
    const visual='svg, canvas, img:not(.workIcon),.portrait,.birthday'
    for(const unit of all('section,details,article,#sequence li')){
     if(unit.hidden)continue
     const found=[...unit.querySelectorAll(visual)].some(v=>{
      if(v.closest('summary'))return false
      if(unit.matches('details')&&v.closest('details')!==unit&&!unit.matches('.flightPath'))return false
      if(unit.matches('article')&&unit.contains(v.closest('details')))return false
      const {width,height}=v.getBoundingClientRect()
      return width>100&&height>40
     })
     if(!found)failures.push(unit.id||unit.textContent.trim().slice(0,30))
    }
    for(const fig of all('.lessonArt')){
     if(fig.closest('[hidden]'))continue
     const svg=fig.querySelector('svg')
     const r=svg.getBoundingClientRect()
     if(!svg.getAttribute('aria-label')||!fig.querySelector('figcaption').textContent.trim()||r.width<155||r.height<65||r.left< -2||r.right>innerWidth+2)
      failures.push([fig.textContent.slice(-25),Math.round(r.width),Math.round(r.height)])
    }
    if(document.documentElement.scrollWidth>innerWidth+1)failures.push('open overflow')
    return failures
   })
   if(result.length)errors.push([id,result])
  }
  console.log(width,javaScriptEnabled,JSON.stringify(errors))
  if(errors.length)process.exitCode=1
  await page.close()
 }
}finally{await browser.close()}
