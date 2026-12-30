import assert from 'node:assert/strict'
import {chromium} from 'playwright-core'
import {beat} from '../content/watch/mechanism.mjs'
import {labs,daylight,bench} from '../content/watch/labs.mjs'

for(let i=0;i<30;i++){
 const start=beat(i),end=beat(i+1)
 assert.equal(start.angle,12*i)
 assert.equal(start.balance,i%2?240:-240)
 assert.equal(start.lift,i%2)
 assert.equal(end.angle-start.angle,12)
 assert.equal(beat(i+.48).angle,start.angle-.2)
 assert(Math.abs(beat(i+.5).balance)<1e-8)
 let previous=start.angle
 for(let k=0;k<=1000;k++){
  const state=beat(i+k/1000)
  assert(state.lift>=0&&state.lift<=1)
  if(k<=465||k>=540)assert.equal(state.angle,k<=465?start.angle:end.angle)
  if(k<=480)assert(state.angle<=previous+1e-8)
  else assert(state.angle>=previous-1e-8)
  previous=state.angle
 }
}
assert.equal(beat(30).angle,360)
assert.equal(beat(0,true).balance,-25)
assert.match(labs.handSteps.draw(4)[1],/۰ قدم بزرگ/)
assert.match(labs.handSteps.draw(8)[1],/۱ قدم بزرگ/)
assert.match(labs.handSteps.draw(16)[1],/۲ قدم بزرگ/)
assert.deepEqual(bench(60),{beats:480,elapsed:60,escape:5760,hand:360})
assert.equal(bench(60,1).hand,180)
assert.equal(bench(60,2).hand,0)
assert.equal(daylight(69.65,23.44),24)
assert.equal(daylight(69.65,-23.44),0)
assert.equal(daylight(0,-23.44),12)
assert(Math.abs(daylight(35.7,23.44)-14.42)<.04)
for(const l of Object.values(labs)){
 for(let x=l.min||0;x<=(l.max??l.options.length-1);x+=l.step||1){
  assert.doesNotMatch(l.draw(x).join(''),/NaN|undefined|Infinity/)
 }
}
assert.match(labs.sun.draw(12)[0],/M160 143L160 31/)
assert.match(labs.motor.draw(2)[0],/direction="ltr">۱۰∶۰۰∶۰۰/)
assert.match(labs.hands.draw(30)[0],/rotate\(105\)/)
const browser=await chromium.launch({channel:'msedge',args:['--disable-webgl']})
try{
 for(const [width,js] of [[320,false],[375,true],[1280,true],[1280,false]]){
  const p=await browser.newPage({viewport:{width,height:820},javaScriptEnabled:js,reducedMotion:'reduce',colorScheme:width===375?'dark':'light'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(7500)
  await p.goto('http://127.0.0.1:4173/watch.html')
  assert.equal(await p.locator('.watchPath[open]').count(),0)
  assert.deepEqual(await p.locator('[data-clock]:visible').evaluateAll(nodes=>nodes.map(n=>n.id)),['ticks'])
  assert.deepEqual(await p.locator('#works,#experiment,#compareMechanism,#oneSecond,#quiz,.watchPaths').evaluateAll(nodes=>nodes.map(n=>n.id)),['works','experiment','compareMechanism','oneSecond','quiz',''])
  if(js){
   assert.match(await p.innerText('#cycleNote'),/هنوز سر جاشه/)
   await p.locator('#cycleSteps button').first().click()
   assert.match(await p.innerText('#cycleNote'),/^تیک!/)
   for(let i=1;i<=8;i++){
    await p.locator('#ticks [data-advance]').click()
    assert.equal(await p.locator('#ticks figcaption').first().innerText(),labs.ticks.draw(i)[1])
   }
   assert(await p.locator('#ticks [data-advance]').isDisabled())
   await p.click('#ticks [data-reset]')
  }
  await p.goto('http://127.0.0.1:4173/watch.html#sun')
  await p.locator('#sun').waitFor({state:'visible'})
  assert.equal(await p.locator('.watchPath[open]').count(),1)
  await p.evaluate(()=>document.querySelectorAll('.watchPath').forEach(el=>el.open=true))
  await p.evaluate(()=>document.fonts.ready)
  assert.equal(await p.locator('#history article svg:visible').count(),14)
  assert.equal(await p.locator('[data-clock] figure:visible').count(),Object.keys(labs).length*(js?1:2))
  assert(await p.evaluate(()=>[...document.querySelectorAll('main [id]')].every(el=>document.querySelectorAll('[id="'+el.id+'"]').length===1)))
  if(js){
   for(const [id,l] of Object.entries(labs)){
    const root=p.locator('#'+id+'[data-clock]')
    const reading=root.locator('figcaption').first()
    assert.equal(await reading.innerText(),l.draw(l.start)[1])
    if(l.options){
     for(const [i,button] of (await root.locator('[data-index]').all()).entries()){
      await button.click()
      assert.equal(await reading.innerText(),l.draw(i)[1])
     }
    }else{
     await root.locator('input').press('End')
     assert.equal(await reading.innerText(),l.draw(l.max)[1])
    }
    if(id==='bench'){
     await root.locator('[data-mode="1"]').click()
     assert.match(await reading.innerText(),/مادربزرگ ۳۰ ثانیه/)
     await root.locator('[data-mode="2"]').click()
     assert.match(await reading.innerText(),/مادربزرگ ۰ ثانیه/)
    }
    await root.locator('[data-reset]').click()
    assert.equal(await reading.innerText(),l.draw(l.start)[1])
   }
   await p.selectOption('#compareMechanism [data-select] select',{index:1})
   assert.match(await p.locator('#compareMechanism output').innerText(),/مهار گیر کرده/)
   await p.locator('#cycleTime').press('End')
   assert.match(await p.getAttribute('#wheel','transform'),/rotate\(48\)/)
   assert(await p.evaluate(()=>document.querySelector('#experiment svg').getBoundingClientRect().bottom<=document.querySelector('.cycleTools').getBoundingClientRect().top+1))
  }
  await p.evaluate(()=>document.querySelectorAll('details').forEach(e=>e.open=true))
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  console.log('watch',width,js?'interactive':'static','passed')
  await p.close()
 }
}finally{await browser.close()}
