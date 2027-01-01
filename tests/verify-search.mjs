import {pages} from '../knowledge/registry.mjs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseHTML} from 'linkedom'
import {chromium} from 'playwright-core'
import sharp from 'sharp'
const origin='https://chegoonesh.ir'
const base=process.argv.includes('--live')?origin:'http://127.0.0.1:4173'
const diskPath=path=>path==='/'?'/index.html':/^\/[a-z0-9-]+$/.test(path)?path+'.html':path
async function check(path){
 const result=await fetch(base+path,{redirect:'error'})
 assert.equal(result.status,200,path)
 assert.doesNotMatch(result.headers.get('x-robots-tag')||'',/noindex/i)
 const body=await result.text()
 assert.equal(body,readFileSync('dist'+diskPath(path),'utf8'),path)
 return body
}
assert.ok((await check('/robots.txt')).includes('Sitemap: '+origin+'/sitemap.xml'))
const urls=[...(await check('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
const titles=new Set()
const descriptions=new Set()
for(const [name,size] of [['favicon.png',96],['apple-touch-icon.png',180]]){
 const response=await fetch(base+'/'+name,{redirect:'error'})
 assert.equal(response.status,200,name)
 assert.match(response.headers.get('content-type'),/image\/png/)
 const metadata=await sharp(Buffer.from(await response.arrayBuffer())).metadata()
 assert.equal(metadata.width,size,name);assert.equal(metadata.height,size,name)
}
const ico=await fetch(base+'/favicon.ico',{redirect:'error'})
assert.equal(ico.status,200)
const icoBytes=Buffer.from(await ico.arrayBuffer())
assert.equal(icoBytes.readUInt16LE(2),1)
assert.equal(icoBytes.readUInt32LE(18),22)
const assets=new Set()
function checkAsset(src){
 if(assets.has(src))return
 const name=src.split('?')[0]
 const body=readFileSync('dist/'+name)
 assert.equal(src,name+'?v='+createHash('sha256').update(body).digest('hex').slice(0,12))
 assets.add(src)
 if(name.endsWith('.css')){
  for(const [,url] of body.toString().matchAll(/url\(\s*["']?([\w-]+\.\w+(?:\?v=\w+)?)["']?\s*\)/g))checkAsset(url)
 }
}
for(const url of urls){
 assert.equal(new URL(url).origin,origin)
 const {document:d}=parseHTML(await check(new URL(url).pathname))
 assert.equal(d.querySelector('link[rel=canonical]').href,url)
 assert.equal(d.documentElement.lang,'fa')
 assert.equal(d.documentElement.dir,'rtl')
 assert.equal(d.querySelectorAll('h1').length,1)
 assert.equal(d.querySelector('link[rel=icon][type="image/png"]').href,'favicon.png')
 assert.equal(d.querySelector('link[rel=apple-touch-icon]').href,'apple-touch-icon.png')
 const description=d.querySelector('meta[name=description]').content
 assert.ok(description.length>40)
 descriptions.add(description)
 assert.equal(d.querySelector('meta[name="twitter:description"]').content,description)
 if(url!==origin+'/'){
  const breadcrumb=JSON.parse(d.querySelectorAll('script[type="application/ld+json"]')[1].textContent)
  assert.equal(breadcrumb['@type'],'BreadcrumbList')
  assert.equal(breadcrumb.itemListElement[1].item,url)
  assert.equal(d.querySelector('.breadcrumbs [aria-current=page]').textContent,breadcrumb.itemListElement[1].name)
 }
 assert.ok(d.querySelector('script[src^="measurement.js"]'))
 for(const node of d.querySelectorAll('script[src],link[rel=stylesheet],img[src],image[href]')){
  const src=node.getAttribute('src')||node.getAttribute('href')
  if(!/^(https?:|data:|#)/.test(src))checkAsset(src)
 }
 assert.doesNotMatch(d.querySelector('meta[name=robots]').content,/noindex/)
 assert.equal(JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent).url,url)
 const image=d.querySelector('meta[property="og:image"]').content
 assert.ok(image.startsWith(origin+'/'))
 assert.equal(JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent).image,image)
 checkAsset(image.slice(origin.length+1))
 for(const a of d.querySelectorAll('a[href]'))assert.doesNotMatch(a.getAttribute('href'),/^\/?[a-z0-9-]+\.html(?:[?#]|$)/)
 const legacy=url===origin+'/'?'/index.html':new URL(url).pathname+'.html'
 const redirect=await fetch(base+legacy+'?source=test',{redirect:'manual'})
 assert.equal(redirect.status,308)
 assert.equal(new URL(redirect.headers.get('location'),base).href,base+new URL(url).pathname+'?source=test')
 titles.add(d.querySelector('title').textContent)
}
assert.equal(titles.size,urls.length)
assert.equal(descriptions.size,urls.length)
assert.deepEqual(urls.slice().sort(),[...pages.keys()].map(id=>origin+'/'+(id==='index'?'':id)).sort())
checkAsset(readFileSync('dist/discover.js','utf8').match(/script\.src='([^']+)'/)[1])
for(const src of assets){
 const response=await fetch(base+'/'+src,{redirect:'error'})
 assert.equal(response.status,200,src)
 if(base===origin)assert.equal(response.headers.get('cache-control'),'public, max-age=31536000, immutable',src)
 assert.equal(createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex').slice(0,12),src.split('?v=')[1],src)
}
console.log(assets.size,'versioned assets verified')
if(base===origin){
 for(const path of ['/','/camera','/style.css','/theme.js?v=old','/font.woff2','/sky.webp','/sitemap.xml','/topics.json']){
  const response=await fetch(base+path,{method:'HEAD',redirect:'error'})
  assert.equal(response.status,200,path)
  assert.equal(response.headers.get('cache-control'),'no-cache',path)
 }
}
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
     return route.fulfill({path:'dist'+diskPath(url.pathname)})
   })
   await page.goto(origin+'/?q=private#test')
   assert.equal(scripts,1)
   assert.equal(await page.locator('.privacy input').count(),0)
   await page.click('.privacy summary')
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   const config=await page.evaluate(()=>Array.from(window.dataLayer.find(x=>x[0]==='config')))
   await page.waitForFunction(()=>document.querySelector('.privacy [role=status]').textContent.includes('بارگذاری شد'))
   assert.match(await page.innerText('.privacy summary'),/روشن/)
   assert.equal(config[1],'G-MTWNNXB3FS')
   assert.equal(config[2].page_location,origin+'/')
   await page.goto(origin+'/camera')
   assert.equal(scripts,2)
   assert.equal(await page.evaluate(()=>window.dataLayer.find(x=>x[0]==='config')[2].page_location),origin+'/camera')
   await page.click('.privacy summary')
   for(const [key,value] of [['doNotTrack','1'],['globalPrivacyControl',true]]){
     await page.addInitScript(([key,value])=>Object.defineProperty(navigator,key,{value}),[key,value])
     await page.reload()
     assert.match(await page.innerText('.privacy summary'),/خاموش/)
     assert.equal(scripts,2)
   }
   console.log(width,'automatic loading and browser opt-outs passed')
 }
}finally{await browser.close()}

