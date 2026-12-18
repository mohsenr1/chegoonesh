import {pages} from './knowledge/registry.mjs'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseHTML} from 'linkedom'
import {chromium} from 'playwright-core'
const origin='https://chegoonesh.ir'
const base=process.argv.includes('--live')?origin:'http://127.0.0.1:4173'
async function check(path){
 const result=await fetch(base+path,{redirect:'error'})
 assert.equal(result.status,200,path)
 assert.doesNotMatch(result.headers.get('x-robots-tag')||'',/noindex/i)
 const body=await result.text()
 assert.equal(body,readFileSync('dist'+(path==='/'?'/index.html':path),'utf8'),path)
 return body
}
assert.ok((await check('/robots.txt')).includes('Sitemap: '+origin+'/sitemap.xml'))
const urls=[...(await check('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set()
for(const url of urls){
 assert.equal(new URL(url).origin,origin)
 const {document:d}=parseHTML(await check(new URL(url).pathname))
 assert.equal(d.querySelector('link[rel=canonical]').href,url)
 assert.doesNotMatch(d.querySelector('meta[name=robots]').content,/noindex/)
 assert.equal(JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent).url,url)
 assert.ok(d.querySelector('meta[property="og:image"]').content.startsWith(origin))
 titles.add(d.querySelector('title').textContent)
}
assert.equal(titles.size,urls.length)
assert.deepEqual(urls.slice().sort(),[...pages.keys()].map(id=>origin+'/'+(id==='index'?'':id+'.html')).sort())
await check('/measurement.js')
await check('/google9bdd87789698d499.html')
console.log(base,urls.length,'canonical pages match dist')
// Run a synthetic production origin with no outbound requests or real events.
const browser=await chromium.launch({channel:'msedge'})
try{
 for(const width of [375,1280]){
   const page=await browser.newPage({viewport:{width,height:800}})
   let scripts=0
   await page.route('**/*',route=>{
     const url=new URL(route.request().url())
     if(url.hostname==='www.googletagmanager.com'){
       scripts++
       return route.fulfill({contentType:'text/javascript',body:''})
     }
     if(url.origin!==origin||route.request().method()!=='GET')return route.abort()
     return route.fulfill({path:'dist'+(url.pathname==='/'?'/index.html':url.pathname)})
   })
   await page.goto(origin+'/?q=private#test')
   assert.equal(scripts,0)
   await page.click('.privacy summary')
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   await page.check('.privacy input')
   const config=await page.evaluate(()=>Array.from(window.dataLayer.find(x=>x[0]==='config')))
   assert.equal(config[1],'G-MTWNNXB3FS')
   assert.equal(config[2].page_location,origin+'/')
   await page.goto(origin+'/camera.html')
   assert.equal(scripts,2)
   await page.click('.privacy summary')
   await Promise.all([page.waitForNavigation(),page.uncheck('.privacy input')])
   assert.equal(scripts,2)
   console.log(width,'opt-in and withdrawal passed')
 }
}finally{await browser.close()}

