import {chromium} from 'playwright-core'
import {randomUUID} from 'node:crypto'
import {readdir,readFile} from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'msedge',args:['--enable-unsafe-swiftshader']})
const base='http://127.0.0.1:4173/'
try{
 for(const width of [375,1280]){
 const page=await browser.newPage({viewport:{width,height:800}})
 page.setDefaultTimeout(5000)
 const lens=width===1280
 await page.goto(base+(lens?'lens.html':'camera.html#stories'))
 await page.click('#suggest')
 await page.click('#pickOnPage')
 await page.locator(lens?'#glass h2 .pickSection':'#stories .story:nth-of-type(1) .pickSection').first().click()
 const expected=await page.locator('#topicPart option:checked').innerText()
 await page.check('[value=experience]')
 const unique='آزمایش فرضی '+randomUUID().replace(/[0-9]/g,'z')
 await page.fill('#suggestText',unique)
 await page.locator('#contribute').screenshot({path:process.env.TEMP+'/suggest'+width+'.jpg'})
 await page.click('#advance')
 assert((await page.innerText('#summaryPart')).includes(expected))
 await page.click('#revise')
 assert.equal(await page.inputValue('#suggestText'),unique)
 await page.click('#advance')
 await page.click('#advance')
 await page.waitForSelector('#received:not([hidden])')
 const row=(await Promise.all((await readdir('.review')).filter(x=>x.endsWith('.pending.json')).map(async x=>JSON.parse(await readFile('.review/'+x,'utf8'))))).find(r=>r.message===unique)
 assert(row)
 try{
 assert.equal(row.title,expected)
 assert.equal(row.kind,'experience')
 assert.equal(row.page,lens?'lens.html':'camera.html')
 assert.equal((await page.request.get(base+'.review/'+row.id+'.pending.json')).status(),404)
 execFileSync(process.execPath,['suggestions.mjs',lens?'approve':'reject',row.id])
 }finally{execFileSync(process.execPath,['suggestions.mjs','remove',row.id])}
 await page.goto(pathToFileURL('dist/camera.html').href)
 await page.click('#suggest')
 await page.fill('#suggestText','آزمایش فرضی')
 await page.click('#advance')
 const downloading=page.waitForEvent('download')
 await page.click('#advance')
 assert.equal((await downloading).suggestedFilename(),'chegoonesh-suggestion.json')
 await page.close()
 console.log(width,'passed')
 }
}finally{await browser.close()}
