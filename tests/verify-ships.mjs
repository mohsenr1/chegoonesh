import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {floating,capacity,sailing,courses,flooding,speed,routes,project,view,viewHeight} from '../content/ships/model.mjs'
import {crossings,figureEight} from '../content/ships/art.mjs'
const near=(a,b,gap=1e-6)=>assert(Math.abs(a-b)<gap,a+' ≠ '+b)

// Physics and geometry behind the pictures.
near(capacity,3600)
for(let load=0;load<=3600;load+=200){
 const state=floating(load)
 assert.equal(state.floats,600+load<=3600)
 if(state.floats){near(state.displaced,state.mass);near(state.draft*45,state.mass)}
 else assert(state.displaced<state.mass)
 const block=floating(load,'solid')
 assert(!block.floats&&block.displaced<block.mass/7)
}
near(sailing(0,0).ratio,1);near(sailing(1,0).ratio,1);near(sailing(2,0).ratio,Math.SQRT2)
for(const [course] of courses.entries())for(const [progress,index] of [[0,0],[1,-1]]){
 const now=sailing(course,progress),end=courses[course].points.at(index)
 near(now.x,end[0]);near(now.y,end[1])
}
// Close-hauled legs never point closer than 45° to the wind from the top.
for(let k=0;k<=1;k+=.05){
 const {heading}=sailing(2,k)
 assert(Math.abs(heading+Math.PI/2)>=Math.PI/4-1e-9)
}
for(let count=0;count<=6;count++)assert.equal(flooding(count).overflow,count>=5)
near(speed(20).kmh,37.04);near(speed(1).ms*3600,1852)
for(const {points} of routes)for(const point of points){
 const [x,y]=project(point)
 assert(x>0&&x<view.width&&y>0&&y<viewHeight)
}
// Winter wind blows toward the southwest, summer wind back again.
assert.deepEqual(routes.map(route=>route.wind),[0,1,-1,0])
assert.deepEqual(routes[2].points,[...routes[1].points].reverse())
assert.equal(crossings(figureEight).meets.length/2,4)

const url='http://127.0.0.1:4173/ships'
const browser=await chromium.launch({channel:'msedge'})
try{
 for(const [width,javaScriptEnabled] of [[320,true],[375,true],[1280,true],[320,false],[1280,false]]){
  const page=await browser.newPage({viewport:{width,height:840},javaScriptEnabled,reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(7500)
  await page.goto(url)
  await page.evaluate(()=>document.fonts.ready)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'closed overflow '+width)
  if(javaScriptEnabled){
   const slide=(id,value)=>page.locator('#'+id).evaluate((input,next)=>{input.value=next;input.dispatchEvent(new Event('input'))},value)
   await slide('shipLoad',3000)
   assert.equal(await page.getAttribute('#floatLab','data-floats'),'true')
   await slide('shipLoad',3200)
   assert.match(await page.innerText('#floatState'),/غرق/)
   await page.selectOption('#shipShape','solid')
   assert.match(await page.innerText('#floatState'),/توپر/)
   await page.click('#floatReset')
   assert.equal(await page.getAttribute('#floatLab','data-floats'),'true')
   assert.equal(await page.inputValue('#shipLoad'),'800')
   for(const value of ['0','1','2']){
    await page.selectOption('#windCourse',value)
    const before=await page.innerHTML('#windLab .live')
    await page.press('#sailProgress','End')
    assert.notEqual(await page.innerHTML('#windLab .live'),before)
   }
   await slide('floodCount',4)
   assert.match(await page.innerText('#floodState'),/شناور می‌مونه/)
   await page.press('#floodCount','ArrowRight')
   assert.match(await page.innerText('#floodState'),/غرق می‌شه/)
   await page.click('#floodReset')
   assert.equal(await page.inputValue('#floodCount'),'0')
   await slide('knots',10)
   assert.match(await page.innerText('#knotState'),/۱۸٫۵ کیلومتر/)
   const maps=new Set()
   for(const value of ['0','1','2','3']){
    await page.selectOption('#routeChoice',value)
    maps.add(await page.innerHTML('#mapLab .live')+await page.innerText('#routeState'))
   }
   assert.equal(maps.size,4)
   await page.click('#quiz .responses button:first-child')
   assert.equal((await page.innerText('#count')).trim(),'۰')
   await page.goto(url+'#gps')
   assert(await page.locator('#gps').evaluate(node=>node.open))
   await page.goto(url+'#selandia')
   assert(await page.locator('#steam').evaluate(node=>node.open))
  }else{
   assert.equal(await page.locator('.shipLabControls:visible').count(),0)
   assert.equal(await page.locator('.shipLab noscript figure:visible').count(),8)
  }
  const problems=await page.evaluate(async()=>{
   const all=selector=>[...document.querySelectorAll('main '+selector)]
   const failures=[]
   all('details').forEach(node=>node.open=true)
   for(const image of all('img')){image.loading='eager';await image.decode();if(!image.alt.trim()||!image.naturalWidth)failures.push(image.src)}
   for(const details of all('details'))if(!details.querySelector(':scope > .shipPlate,:scope > .shipStory')||!details.querySelector('summary .shipCue'))failures.push('No picture: '+details.id)
   const stories=all('.shipStory img').map(image=>image.src)
   if(stories.length<14||new Set(stories).size!==stories.length)failures.push('Repeated history art')
   for(const svg of all('.shipPlate>svg,.shipLab>svg')){
    const frame=svg.getBoundingClientRect()
    if(frame.width<210||!svg.getAttribute('aria-label'))failures.push('Small or unnamed: '+svg.closest('figure,.shipLab').textContent.slice(0,40))
    for(const text of svg.querySelectorAll('text')){
     const {left,right,width}=text.getBoundingClientRect()
     if(width&&(left<frame.left-1||right>frame.right+1))failures.push('Clipped label: '+text.textContent)
    }
   }
   if(document.documentElement.scrollWidth>innerWidth)failures.push('open overflow')
   return failures
  })
  assert.deepEqual(problems,[],width+' '+javaScriptEnabled)
  assert.deepEqual(errors,[])
  await page.close()
  console.log(width,javaScriptEnabled?'interactive':'static','passed')
 }
}finally{await browser.close()}
