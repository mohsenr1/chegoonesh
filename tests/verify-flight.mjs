import {chromium} from 'playwright-core'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {makeScene} from '../content/flight/flight-3d.js'
import {Box3,Vector3,Group} from 'three'
import {makePlane} from '../content/flight/flight-fleet.mjs'
import {aircraft} from '../content/flight/fleet-data.mjs'
for(const [index,[name,length,span,count]] of aircraft.entries()){
 const {body,props}=makePlane(index)
 const bounds=new Box3().setFromObject(body,true).getSize(new Vector3())
 assert(Math.abs(bounds.x-span)<.001&&Math.abs(bounds.z-length)<.001,name)
 assert.equal(body.children.filter(part=>part.name==='nacelle').length,count,name)
 for(const prop of props){
  const reach=angle=>{
   prop.rotation.z=angle
   return prop.children[0].getWorldPosition(new Vector3()).distanceTo(prop.getWorldPosition(new Vector3()))
  }
  assert(Math.abs(reach(0)-reach(Math.PI/2))<1e-8)
 }
 assert.deepEqual(props.map(prop=>prop.children.length),[[2],[],[6,6],[]][index])
}
// Inspect actual moving geometry, including the cylinder axis in parent space.
const engine=new Group()
const drive=makeScene('power',1,engine)
for(const time of [0,.08,.25,.5,.75,1]){
 drive(time)
 engine.updateMatrixWorld(true)
 const rotor=engine.getObjectByName('propeller')
 const [first,turbine]=engine.getObjectsByProperty('name','turbine')
 assert.equal(first.rotation.x,engine.getObjectByName('compressor').rotation.x)
 assert.equal(first.rotation.x,engine.getObjectByName('compressorShaft').rotation.x)
 assert.equal(turbine.rotation.x,engine.getObjectByName('powerShaft').rotation.x)
 if(time>0)assert.notEqual(first.rotation.x,turbine.rotation.x)
 const gear=engine.getObjectByName('outputGear')
 assert.equal(turbine.rotation.x,engine.getObjectByName('pinion').rotation.x)
 assert(Math.abs(turbine.rotation.x+3*rotor.rotation.x)<1e-8)
 assert(Math.abs(gear.rotation.x-rotor.rotation.x-Math.PI/30)<1e-8)
 const axis=new Vector3(0,1,0).applyQuaternion(turbine.children[0].quaternion).applyQuaternion(turbine.quaternion)
 assert(Math.abs(axis.x)>.99999)
}
const engineBlock=new Group()
const pistonDrive=makeScene('power',0,engineBlock)
const getParts=name=>engineBlock.getObjectsByProperty('name',name)
const pins=getParts('crankPin'),rods=getParts('connectingRod'),pistons=getParts('piston')
assert.equal(pins.length,4)
for(let frame=0;frame<=48;frame++){
 pistonDrive(frame/48)
 pins.forEach((pin,i)=>{
  const wrist=pistons[i].position.clone().add(new Vector3(0,.32,0))
  const half=new Vector3(0,.425,0).applyQuaternion(rods[i].quaternion)
  assert(rods[i].position.clone().add(half).distanceTo(wrist)<1e-6)
  assert(rods[i].position.clone().sub(half).distanceTo(pin.position)<1e-6)
 })
}
const fanView=new Group()
const fanDrive=makeScene('power',2,fanView)
fanDrive(.25)
const spools=fanView.getObjectsByProperty('name','turbine')
assert.equal(spools.length,2)
assert.equal(spools[1].rotation.x,fanView.getObjectByName('propeller').rotation.x)
assert(spools[1].rotation.x<spools[0].rotation.x)
for(const assembly of [fanView,engine]){
 const stators=assembly.getObjectsByProperty('name','stator')
 assert.equal(stators.length,5)
 for(const row of stators)assert.equal(row.rotation.x,0)
}
const lip=fanView.getObjectByName('fixedInlet').geometry.parameters
for(const blade of fanView.getObjectsByProperty('name','blade')){
 const points=blade.geometry.attributes.position
 for(let i=0;i<points.count;i++)assert(Math.hypot(points.getY(i),points.getZ(i))<lip.radius-lip.tube)
}
const glideEnds=[0,1,2].map(mode=>{
 const view=new Group(),step=makeScene('paper-flight',mode,view)
 const dart=view.children[0].children[0]
 step(0)
 const start=dart.position.clone()
 step(1)
 assert(dart.position.y<start.y)
 return [start,dart.position.clone()]
})
for(const i of [1,2])assert(glideEnds[i][0].distanceTo(glideEnds[i-1][1])<.00001)
function targets(mode){
 const view=new Group()
 makeScene('radar',mode,view)(.5)
 const cells=view.getObjectsByProperty('name','precipitation')
 assert.deepEqual(cells.map(cell=>cell.visible),[true,mode===5])
 return cells.map(cell=>cell.position.toArray())
}
assert.equal(targets(4).length,2)
assert.deepEqual(targets(4),targets(5))
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
const base='http://127.0.0.1:4173/'
try{
 for(const width of [1280,375]){
 const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',colorScheme:width===375?'dark':'light'})
 const errors=[]
 p.on('pageerror',err=>{errors.push(err.message);console.log(err.message)})
 p.setDefaultTimeout(7500)
 const shot=async(name,sel)=>{const opt={path:join(tmpdir(),name+width+'.jpg')};if(sel)await p.locator(sel).screenshot(opt);else await p.screenshot(opt)}
 await p.goto(base+'flight.html')
 await p.waitForSelector('#airCanvas canvas')
 await p.evaluate(()=>document.fonts.ready)
 await shot('fly')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.click('#split')
 await p.waitForFunction(()=>document.querySelector('#spread').value==='100')
 await shot('exploded','.viewer')
 for(let i=1;i<=12;i++){
 const button=p.locator('#pieces button').nth(i)
 await button.click()
 assert.equal(await button.getAttribute('aria-pressed'),'true')
 assert.equal(await p.getAttribute('#description a','href'),'#part-'+(i-1))
 }
 await p.click('#reset')
 assert.equal(await p.locator('#motion select option').count(),7)
 for(let i=0;i<6;i++){
 await p.selectOption('#motion select',String(i))
 assert.equal(await p.inputValue('#airTime'),'500')
 }
 await p.locator('#airCanvas').scrollIntoViewIfNeeded()
 await p.press('#airTime','Space')
 await p.waitForFunction(()=>+document.querySelector('#airTime').value>500)
 await p.press('#airTime','Space')
 assert(+await p.inputValue('#airTime')>500)
 await p.click('#reset')
 await p.click('#slowWing')
 assert.match(await p.innerText('#liftRead'),/۶۴٪/)
 assert.match(await p.innerText('#linkResult'),/پایین/)
 await p.click('#restoreFlight')
 assert.match(await p.innerText('#linkResult'),/افقی/)
 await p.locator('#cargo').locator('..').locator('summary').first().click()
 await p.locator('#cargo>button').last().click()
 await p.locator('#cargo div button').last().click()
 assert.match(await p.innerText('#cargo p'),/آفرین/)
 const routes=await p.locator('[data-route]').evaluateAll(nodes=>nodes.map(path=>{
 const length=path.getTotalLength(),end=path.getPointAtLength(length)
 return [length,end.x,end.y]
 }))
 assert(routes[1][0]>routes[0][0])
 assert.deepEqual(routes[1].slice(1),routes[0].slice(1))
 await p.locator('#angleAir').press('End')
 assert.match(await p.innerText('#liftRead'),/جدا/)
 await p.click('#resetAir')
 await p.selectOption('#vertical',{index:1});await p.selectOption('#horizontal',{index:1})
 assert.match(await p.innerText('#checkForces'),/صفر/)
 await p.locator('a[href="#power"]').first().click()
 assert(await p.isVisible('#power h2'))
 await p.evaluate(()=>document.querySelectorAll('.flightPath').forEach(path=>path.open=true))
 await p.locator('#world h2').scrollIntoViewIfNeeded()
 await p.locator('#world .strip button').last().click()
 await shot('airworld','#world .screen')
 await p.locator('#glider h2').scrollIntoViewIfNeeded()
 const glider=p.locator('#glider canvas')
 await glider.waitFor({state:'visible'})
 const level=await glider.screenshot()
 await p.locator('#glider .strip button').nth(2).click()
 assert(!level.equals(await glider.screenshot()))
 await shot('early','#glider')
 await p.locator('#glider a[href="#motion"]').click()
 await p.waitForURL(base+'flight#motion')
 assert(await p.isVisible('#motion'))
 await shot('airlab','#tunnel')
 assert.equal(await p.getByRole('link',{name:'آزمایش بال',exact:true}).count(),1)
 for(const panel of await p.locator('.airExperiment').all()){
 const buttons=panel.locator('[role=group] button')
 for(const button of await buttons.all()){
 await button.click()
 assert.equal((await panel.locator('figure:visible b').innerText()).trim(),await button.innerText()+' •')
 }
 await buttons.first().click()
 if(await panel.evaluate(node=>node.closest('section').id==='weather')){
  assert.equal(await panel.locator('figure').count(),8)
  await shot('weather','#weather')
  continue
 }
 const deck=panel.locator('.flightDeck')
 await deck.locator('canvas').waitFor({state:'visible'})
 const snapshot=()=>deck.locator('canvas').evaluate(canvas=>canvas.toDataURL())
 const firstView=await snapshot()
 await deck.locator('canvas').press('ArrowRight')
 assert.notEqual(firstView===await snapshot(),true)
 await deck.locator('.drawingMode').selectOption({index:1})
 assert(await panel.locator('figure:visible .airDrawing').isVisible())
 await deck.locator('.drawingMode').selectOption({index:0})
 await shot('study-'+await panel.evaluate(node=>node.closest('section').id), '#' + await panel.evaluate(node=>node.closest('section').id)+' .flightDeck')
 }
 await p.locator('#power .flightDeck canvas').scrollIntoViewIfNeeded()
 await p.press('#power .flightBar input','Space')
 await p.waitForFunction(()=>Number(document.querySelector('#power .flightBar input').value)!==500)
 await p.press('#power .flightBar input','Space')
 await p.locator('#power [role=group] button').nth(1).click()
 const gearTime=p.locator('#power .flightBar input')
 await gearTime.press('End')
 await gearTime.press('ArrowRight')
 await p.press('#power .flightBar input','Space')
 await p.waitForFunction(()=>Number(document.querySelector('#power .flightBar input').value)<500)
 await gearTime.press('Space')
 const stopped=await gearTime.inputValue()
 await p.waitForTimeout(150)
 assert.equal(await gearTime.inputValue(),stopped)
 await shot('turboprop','#power .flightDeck')
 assert.equal(await p.locator('#fleet figure:visible [data-engine]').count(),5)
 await shot('fleet','#fleet')
 await p.click('#temperature .airExperiment button:nth-child(2)')
 assert.match(await p.innerText('#temperature figure:visible'),/۶٫۵/)
 await p.click('#temperature .airExperiment button:nth-child(3)')
 assert.match(await p.innerText('#temperature figure:visible'),/۳٫۴/)
 await p.click('#airGuess button:first-child')
 assert.match(await p.innerText('#airGuess p'),/کم/)
 await p.click('#airGuess button:last-of-type')
 assert.match(await p.innerText('#airGuess p'),/درسته/)
 await p.click('#radar button:nth-child(5)')
 assert.match(await p.innerText('#radar figure:visible'),/کافی/)
 await shot('airradar','#radar')
 await shot('airstories','#stories')
 for(const img of await p.locator('#stories img').all()){
 await img.scrollIntoViewIfNeeded();await img.evaluate(i=>i.decode())
 }
 await p.click('#quiz button:last-child')
 assert.equal(await p.innerText('#count'),'۱')
 await p.goto(base+'wing.html')
 await p.waitForSelector('#wingShop canvas')
 await p.locator('#wingShop .strip button').nth(1).click()
 await shot('ribs','#wingShop .screen')
 await p.locator('#wingShop .strip button').last().click()
 await shot('bend','#wingShop .screen')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log(width,'passed')
 await p.close()
 }
 const direct=await browser.newPage({viewport:{width:320,height:780}})
 await direct.goto(base+'flight.html#power')
 const engine=direct.locator('#power .flightDeck canvas')
 const track=direct.locator('#power .flightBar input')
 await direct.waitForFunction(()=>+document.querySelector('#power .flightBar input')?.value>0)
 await engine.click()
 const paused=await track.inputValue()
 const box=await engine.boundingBox()
 await direct.mouse.move(box.x+50,box.y+55)
 await direct.mouse.down()
 await direct.mouse.move(box.x+120,box.y+75,{steps:5})
 await direct.mouse.up()
 await direct.waitForTimeout(200)
 assert.equal(await track.inputValue(),paused)
 assert.equal(await engine.getAttribute('data-running'),null)
 await direct.close()
 console.log('Direct engine link, autoplay, tap and drag passed')
 const basic=await browser.newPage({viewport:{width:320,height:740}})
 const errors=[]
 basic.on('pageerror',err=>errors.push(err.message))
 await basic.addInitScript(()=>{
  const get=HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext=function(type,...args){
   return type.startsWith('webgl')?null:get.call(this,type,...args)
  }
 })
 await basic.goto(base+'flight.html#turboprop')
 assert(await basic.isVisible('#poster'))
 assert(await basic.isVisible('#turboprop svg'))
 await basic.click('#slowWing')
 assert.match(await basic.innerText('#liftRead'),/۶۴٪/)
 assert.deepEqual(errors,[])
 await basic.close()
 console.log('320 without WebGL passed')
 const p=await browser.newPage({javaScriptEnabled:false})
 await p.goto(base+'flight.html')
 assert(await p.isVisible('#poster'))
 assert.equal(await p.locator('.airExperiment figure:visible').count(),34)
 assert.equal(await p.locator('.catalog article').count(),12)
 console.log('static passed')
}finally{await browser.close()}
