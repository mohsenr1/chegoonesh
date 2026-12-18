import {chromium} from 'playwright-core'
import {randomBytes} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import assert from 'node:assert/strict'
const base='http://127.0.0.1:4173/'
const other='user'+randomBytes(8).toString('hex')
const handle='demo'+randomBytes(10).toString('hex')
const password=randomBytes(18).toString('hex')
const browser=await chromium.launch({channel:'msedge'})
try{
 const page=await browser.newPage({viewport:{width:320,height:840}})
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
 await page.locator('#accountPanel').screenshot({path:join(tmpdir(),'account320.jpg')})
 await page.click('#dismissAccount')
 await logout()
 await enter(other,true,password+'b')
 await active('حساب من')
 assert.equal(await page.innerText('#count'),'۰')
 const second=await page.evaluate(()=>window.accountReady.then(({current,contributor})=>({current,contributor})))
 assert(first.contributor&&second.contributor&&first.contributor!==second.contributor)
 assert.notEqual(first.current,second.current)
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
 await enter(handle,false)
 await active('حساب من')
 assert.equal(await page.locator('.topic.known').getAttribute('data-topic'),'diesel')
 await page.click('#showShop')
 assert.equal(await page.innerText('#coins'),'۶۵ سکه')
 await logout()
 assert.deepEqual(errors,[])
 console.log('Individual sign-up, separate trees and contribution keys, wrong password, logout and re-login passed')
}finally{
 await browser.close()
 const db=new DatabaseSync('.accounts/accounts.sqlite',{enableForeignKeyConstraints:true})
 db.prepare('DELETE FROM account WHERE handle IN (?,?)').run(handle,other)
 db.close()
}
