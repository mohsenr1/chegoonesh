import {adminServer,digest,passage,rewards} from '../moderation.mjs'
import {chromium} from 'playwright-core'
import {mkdtemp,writeFile,readFile,rm} from 'node:fs/promises'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {randomUUID,randomBytes} from 'node:crypto'
import assert from 'node:assert/strict'
const dir=await mkdtemp(join(tmpdir(),'chegoonesh-review-'))
const server=adminServer(dir,4186)
server.listen(4186,'127.0.0.1')
const browser=await chromium.launch({channel:'msedge'})
try{
 const key=randomBytes(32).toString('hex')
 const fixture={page:'camera.html',title:'اتاق تاریک، قرن‌ها پیش از اختراع فیلم',section:'stories',kind:'addition',message:'پیشنهاد آزمایشی برای اتاق تاریک',owner:digest(key)}
 fixture.original=await passage(fixture)
 assert(fixture.original.includes('درخت'))
 for(let i=0;i<4;i++){
   const id=randomUUID()
   await writeFile(join(dir,id+'.pending.json'),JSON.stringify({...fixture,id,created:new Date().toISOString()}))
 }
 const p=await browser.newPage({viewport:{width:1280,height:840}})
 const base='http://127.0.0.1:4186'
 p.setDefaultTimeout(5000)
 await p.goto(base)
 assert.equal((await p.request.post(base+'/list',{data:{},headers:{Origin:base}})).status(),401)
 const password=randomUUID()
 await p.fill('#pass',password);await p.fill('#second',password);await p.click('#enter')
 await p.waitForSelector('#original')
 await p.screenshot({path:join(tmpdir(),'review-screen.jpg')})
 await p.fill('#draft','متن جدید آزمایشی')
 await p.click('#save')
 await p.waitForFunction(()=>document.querySelector('#alert').textContent.includes('ذخیره'))
 await p.click('#refresh')
 await p.waitForTimeout(200)
 assert.equal(await p.inputValue('#draft'),'متن جدید آزمایشی')
 for(let i=0;i<4;i++){
   await p.click(i===3?'#reject':'#approve')
   await p.click('#commit')
   await p.waitForFunction(n=>document.querySelectorAll('#rows button').length===n,3-i)
 }
 const result=await rewards(key,dir)
 assert.equal(result.level,2);assert.equal(result.points,30)
 assert.equal((await rewards('another',dir)).points,0)
 await p.click('nav button:nth-child(2)')
 assert.equal(await p.locator('#rows button').count(),3)
 assert(await p.isHidden('#approve'))
 await p.setViewportSize({width:375,height:820})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.click('#logout')
 await p.waitForSelector('#pass')
 assert(await p.isHidden('#second'))
 console.log('Isolated admin setup, access, save, decisions, rewards, mobile layout and sign-out passed')
}finally{
 await browser.close();server.close()
 await rm(dir,{recursive:true})
}
