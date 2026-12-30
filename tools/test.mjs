import {spawn} from 'node:child_process'
import {setTimeout as delay} from 'node:timers/promises'
import {readFileSync} from 'node:fs'
function run(file){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[file+'.mjs'],{stdio:'inherit'})
  child.on('error',reject)
  child.on('exit',code=>code===0?resolve():reject(Error(file+' failed: '+code)))
 })
}
async function online(){
 try{
  const result=await fetch('http://127.0.0.1:4173/index.html',{signal:AbortSignal.timeout(2000)})
  return await result.text()===readFileSync('dist/index.html','utf8')
 }catch{return false}
}
await run('build')
await run('tests/architecture')
let preview
try{
 if(!await online()){
  preview=spawn(process.execPath,['preview.mjs'],{stdio:'inherit'})
  for(let attempt=0;attempt<40&&!await online();attempt++)await delay(250)
  if(!await online())throw Error('Preview unavailable or stale')
 }
 for(const test of ['check','inspect','verify-home','verify-flight','verify-scenes','verify-lessons','verify-redesign','verify-art','verify-contributions','verify-admin','verify-theme','verify-workshops','verify-diesel','verify-fridge','verify-watch','verify-ships','verify-account','verify-search','verify-playback']){
  console.log(test)
  await run(test.startsWith('verify-')?'tests/'+test:test)
 }
}finally{preview?.kill()}
