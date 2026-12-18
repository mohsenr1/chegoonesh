import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,rmSync,existsSync} from 'node:fs'
import {parseHTML} from 'linkedom'
import {registry,topics,pages,groupSize} from '../knowledge/registry.mjs'
import {homepage} from '../catalog.mjs'
import {stage} from '../tools/export.mjs'

const original=['camera','diesel','fridge','watch','wind','gear','flight','train','light','lens']
const ids=JSON.parse(readFileSync('dist/topics.json','utf8'))
assert.deepEqual(ids,topics.map(topic=>topic.id))
for(const id of original)assert(ids.includes(id)&&pages.has(id),id)
assert(!ids.includes('wing')&&pages.get('wing').owner==='flight')
assert(pages.has('index'))
const example=topics.find(topic=>topic.id==='wind')
assert.throws(()=>registry([...topics,example]),/duplicate/)
assert.throws(()=>registry([{...example,next:'missing'}]),/Unreleased/)
assert.equal(registry([{...example,release:false}]).topics.length,0)
const sample=Array.from({length:1000},(_,index)=>({...example,id:'sample-'+index,cat:'آزمایشی'}))
const large=registry(sample)
for(const index of [0,1,Math.floor((sample.length-1)/groupSize)]){
 const {document}=parseHTML(homepage({index},large.topics))
 assert(document.querySelector('#filters').textContent.includes('آزمایشی'))
 assert.equal(document.querySelectorAll('.bud').length,Math.min(groupSize,sample.length-index*groupSize))
 assert.equal(document.querySelectorAll('.topic').length,document.querySelectorAll('.bud').length)
}
const target=mkdtempSync('.build-test-')
try{
 writeFileSync(target+'/old.html','old')
 await assert.rejects(stage(async()=>{throw Error('deliberate failure')},target),/deliberate/)
 assert(existsSync(target+'/old.html'))
 await stage(async directory=>writeFileSync(directory+'/new.html','new'),target)
 assert(!existsSync(target+'/old.html')&&existsSync(target+'/new.html'))
}finally{rmSync(target,{recursive:true,force:true})}
console.log('Compatibility, 1000 topics, draft isolation and rollback passed')
