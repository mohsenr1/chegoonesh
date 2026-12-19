// Run from the repository root. Read only the local preview. Write outside dist.
import {chromium} from 'playwright-core'
import sharp from 'sharp'
import {mkdtemp, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {performance} from 'node:perf_hooks'

const [route,scope,visual,play,slider,widthArg='375',countArg='12',setup]=process.argv.slice(2)
const width=Number(widthArg),count=Number(countArg)
const origin='http://127.0.0.1:4173'
const url=new URL(route||'/',origin)
if(!slider||url.origin!==origin||url.username||url.password||!Number.isInteger(width)||width<300||width>1920||!Number.isInteger(count)||count<3||count>32){
 throw Error('Expected local route, scope, visual, play, time slider, optional width, frame count and setup selector')
}
const out=await mkdtemp(join(tmpdir(),'chegoonesh-motion-'))
console.log(out)
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
try{
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'})
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.setDefaultTimeout(10000)
 await page.goto(url.href)
 await page.evaluate(()=>document.fonts.ready)
 if(setup)await page.locator(setup).click()
 const root=page.locator(scope)
 const image=root.locator(visual),range=root.locator(slider)
 // Lazy renderers can hide their canvas until the surrounding study intersects.
 await root.evaluate(el=>{
  while(el&&!el.getClientRects().length)el=el.parentElement
  el?.scrollIntoView({block:'center'})
 })
 await image.waitFor({state:'visible'})
 await image.scrollIntoViewIfNeeded()
 const bounds=await range.evaluate(el=>[Number(el.min||0),Number(el.max||100)])
 const progress=async()=>((Number(await range.inputValue())-bounds[0])/(bounds[1]-bounds[0]))
 await range.press('Home')
 if(await progress()>.01)throw Error('Could not rewind with Home')
 const samples=[],tiles=[]
 async function capture(){
  const before=await progress()
  const file='frame-'+String(samples.length).padStart(2,'0')+'.png'
  const frame=await image.screenshot({path:join(out,file),animations:'allow'})
  const after=await progress()
  samples.push({file,before,after})
  tiles.push(await sharp(frame).resize(320,180,{fit:'contain',background:'#14293c'}).png().toBuffer())
 }
 await capture()
 await root.locator(play).click()
 const limit=performance.now()+45000
 let previous=0
 while(performance.now()<limit&&samples.length<count){
  const at=await progress()
  if(at<previous-.4)break
  previous=at
  if(at>=samples.length*.94/(count-1))await capture()
  else await page.waitForTimeout(25)
 }
 const columns=Math.min(3,tiles.length)
 await sharp({create:{width:320*columns,height:180*Math.ceil(tiles.length/columns),channels:3,background:'#14293c'}})
  .composite(tiles.map((input,i)=>({input,left:i%columns*320,top:Math.floor(i/columns)*180})))
  .png().toFile(join(out,'sequence.png'))
 await writeFile(join(out,'review.json'),JSON.stringify({route,width,samples,errors},null,2))
 const positions=new Set(samples.map(s=>s.before))
 if(errors.length||positions.size<count||samples.at(-1).before<.9)throw Error('Incomplete or errored playback. Inspect review.json and use fewer samples for fast scenes.')
 console.log('Captured',samples.length,'frames. Inspect sequence.png and full-size frames for correctness.')
}finally{await browser.close()}
