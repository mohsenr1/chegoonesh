import {chromium} from 'playwright-core'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
import {Box3,Vector3} from 'three'
import {makePlane} from './flight-fleet.mjs'
import {aircraft} from './fleet-data.mjs'
for(const [index,[name,length,span,count]] of aircraft.entries()){
 const {body,props}=makePlane(index)
 const bounds=new Box3().setFromObject(body,true).getSize(new Vector3())
 assert(Math.abs(bounds.x-span)<.001&&Math.abs(bounds.z-length)<.001,name)
 assert.equal(body.children.filter(part=>part.name==='nacelle').length,count,name)
 assert.deepEqual(props.map(prop=>prop.children.length),[[2],[],[6,6],[]][index])
}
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
 for(const button of await p.locator('#motion button').all()){
 await button.click()
 assert.equal(await p.inputValue('#airTime'),'500')
 }
 await p.click('#runFlight');await p.waitForTimeout(300);await p.click('#runFlight')
 assert(+await p.inputValue('#airTime')>500)
 await p.click('#reset')
 await p.locator('#angleAir').press('End')
 assert.match(await p.innerText('#liftRead'),/جدا/)
 await p.click('#resetAir')
 await p.selectOption('#vertical',{index:1});await p.selectOption('#horizontal',{index:1})
 assert.match(await p.innerText('#checkForces'),/صفر/)
 await p.locator('#world h2').scrollIntoViewIfNeeded()
 await p.locator('#world .strip button').last().click()
 await shot('airworld','#world .screen')
 await p.locator('#glider h2').scrollIntoViewIfNeeded()
 await shot('early','#glider')
 await p.locator('#glider a[href="#motion"]').click()
 await p.waitForURL(base+'flight.html#motion')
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
 const deck=panel.locator('.flightDeck')
 await deck.locator('canvas').waitFor({state:'visible'})
 const snapshot=()=>deck.locator('canvas').evaluate(canvas=>canvas.toDataURL())
 const firstView=await snapshot()
 await deck.locator('canvas').press('ArrowRight')
 assert.notEqual(firstView===await snapshot(),true)
 await deck.locator('button').last().click()
 assert(await panel.locator('figure:visible .airDrawing').isVisible())
 await deck.locator('button').last().click()
 await shot('study-'+await panel.evaluate(node=>node.closest('section').id), '#' + await panel.evaluate(node=>node.closest('section').id)+' .flightDeck')
 }
 await p.locator('#power .flightBar button').first().click()
 await p.waitForFunction(()=>Number(document.querySelector('#power .flightBar input').value)!==500)
 await p.locator('#power .flightBar button').first().click()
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
 const p=await browser.newPage({javaScriptEnabled:false})
 await p.goto(base+'flight.html')
 assert(await p.isVisible('#poster'))
 assert.equal(await p.locator('.airExperiment figure:visible').count(),33)
 assert.equal(await p.locator('.catalog article').count(),12)
 console.log('static passed')
}finally{await browser.close()}
