import {chromium} from 'playwright-core'
import {randomBytes} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import {readdirSync,readFileSync,renameSync,unlinkSync} from 'node:fs'
import {accountService} from '../accounts.mjs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const base='http://127.0.0.1:4173/'
const other='user'+randomBytes(8).toString('hex')
const handle='demo'+randomBytes(10).toString('hex')
const password=randomBytes(18).toString('hex')
let approved
const browser=await chromium.launch({channel:'msedge'})
try{
 let page=await browser.newPage({viewport:{width:320,height:840}})
 page.setDefaultTimeout(7000)
 const errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 const enter=async(name,create,secret=password)=>{
   await page.click('#account')
   if(create)await page.click('#toggleAccount')
   await page.fill('[name=handle]',name)
   await page.fill('[name=password]',secret)
   if(create)await page.fill('[name=repeat]',secret)
   await page.click('#enterAccount')
 }
 const active=async(label)=>{
   await page.locator('#account:visible').filter({hasText:label}).waitFor()
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 const logout=async()=>{
   await page.click('#account')
   await page.click('#leaveAccount')
   await active('ورود')
   assert.equal(await page.innerText('#count'),'۰')
 }
 await page.goto(base)
 await enter(handle,true)
 await active('حساب من')
 const first=await page.evaluate(()=>window.accountReady.then(({current,contributor})=>({current,contributor})))
 const cookie=(await page.context().cookies()).find(c=>c.name==='chegooneshSession')
 assert(cookie.httpOnly)
 const req={headers:{cookie:cookie.name+'='+cookie.value}}
 const restarted=accountService('.accounts',base.slice(0,-1))
 assert.equal((await restarted.identify(req)).id,first.current)
 const heading=await page.locator('main h1').first().evaluate(h=>({title:h.textContent.trim().replace(/\s+/g,' '),section:h.closest('[id]')?.id||'intro'}))
 const message='پیشنهاد آزمایشی '+randomBytes(10).toString('hex').replace(/\d/g,'x')
 const headers={Origin:base.slice(0,-1)}
 const result=await page.request.post(base+'suggestions',{headers,data:{...heading,page:'index.html',kind:'addition',message,current:first.current}})
 assert.equal(result.status(),201)
 const file=readdirSync('.review').find(f=>f.endsWith('.pending.json')&&JSON.parse(readFileSync(join('.review',f))).message===message)
 assert(file)
 approved=join('.review',file.replace('.pending.','.approved.'))
 renameSync(join('.review',file),approved)
 await page.click('#showShop')
 await page.click('[data-item=bird]')
 await page.click('#take')
 await page.getByText('۶۵ سکه',{exact:true}).waitFor()
 await page.goto(base+'diesel.html')
 await active('حساب من')
 await page.click('.responses button:first-child')
 await page.waitForFunction(()=>document.getElementById('count').textContent==='۱')
 await page.click('#account')
 assert.equal(await page.innerText('#accountLabel'),handle)
 assert.equal(await page.innerText('#myLeaves'),'۱ برگ')
 await page.locator('#myPoints').filter({hasText:'۱۰ امتیاز'}).waitFor()
 await page.locator('#accountPanel').screenshot({path:join(tmpdir(),'account320.jpg')})
 await page.click('#dismissAccount')
 await logout()
 assert.equal(await restarted.identify(req),undefined)
 await enter(other,true,password+'b')
 await active('حساب من')
 assert.equal(await page.innerText('#count'),'۰')
 const second=await page.evaluate(()=>window.accountReady.then(({current,contributor})=>({current,contributor})))
 assert.equal(first.contributor,undefined)
 assert.equal(second.contributor,undefined)
 assert.notEqual(first.current,second.current)
 assert.equal((await page.request.post(base+'rewards',{headers,data:{current:first.current}})).status(),409)
 await page.locator('#contributor strong').filter({hasText:'• ۰ امتیاز'}).waitFor()
 await page.goto(base+'camera.html#quiz')
 await page.click('#answers button:last-child')
 await page.waitForFunction(()=>document.getElementById('count').textContent==='۱')
 await page.goto(base)
 await active('حساب من')
 assert.equal(await page.locator('.topic.known').getAttribute('data-topic'),'camera')
 await page.click('#showShop')
 assert.equal(await page.innerText('#coins'),'۱۰۰ سکه')
 await logout()
 await enter(handle,false,password+'b')
 await page.waitForSelector('#accountError:not(:empty)')
 await page.click('#dismissAccount')
 await page.close()
 page=await browser.newPage({viewport:{width:375,height:840}})
 await page.addInitScript(()=>{
   for(const key of ['localStorage','sessionStorage'])Object.defineProperty(window,key,{get(){throw Error('disabled')}})
 })
 await page.goto(base)
 await enter(handle,false)
 await active('حساب من')
 await page.locator('#contributor strong').filter({hasText:'۱۰ امتیاز'}).waitFor()
 assert.equal(await page.locator('.topic.known').getAttribute('data-topic'),'diesel')
 await page.click('#showShop')
 assert.equal(await page.innerText('#coins'),'۶۵ سکه')
 await logout()
 assert.deepEqual(errors,[])
 console.log('Individual sign-up, separate trees, private contribution keys, logout and cross-browser sign-in without Web Storage passed')
}finally{
 if(approved)unlinkSync(approved)
 await browser.close()
 const db=new DatabaseSync('.accounts/accounts.sqlite',{enableForeignKeyConstraints:true})
 db.prepare('DELETE FROM account WHERE handle IN (?,?)').run(handle,other)
 db.close()
}
