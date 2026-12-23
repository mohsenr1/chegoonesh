import {passage,digest,rewards} from './moderation.mjs'
import {mkdir,writeFile,readdir,readFile,rename,unlink} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const dir=fileURLToPath(new URL('./.review/',import.meta.url))
const actions=['pending','approved','rejected']
const validId=/^[a-f0-9-]{36}$/
const file=(id,status)=>dir+id+'.'+status+'.json'
export async function receive(req,res,identify,pool){
 const origin=pool?'https://chegoonesh.ir':'http://127.0.0.1:4173'
 const end=code=>res.writeHead(code,{'Cache-Control':'no-store'}).end()
 if(req.method!=='POST'||req.headers.host!==new URL(origin).host||req.headers.origin!==origin||req.headers['content-type']!=='application/json')return end(403)
 try{
   const chunks=[]
   let size=0
   for await(const chunk of req){
     size+=chunk.length
     if(size>16000)return end(413)
     chunks.push(chunk)
   }
   const {page,section,title,kind,message,current}=JSON.parse(Buffer.concat(chunks).toString())
   const user=await identify(req)
   if(current!==user?.id)return end(409)
   const key=user?.contributor
   if(req.url==='/rewards'){
     if(!key)return end(401)
     return res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'}).end(JSON.stringify(await rewards(key,undefined,pool)))
   }
   if(![page,section,title,kind,message].every(v=>typeof v==='string'&&!/[\x00-\x09\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/.test(v)))return end(400)
   if(!/^[a-z0-9-]+\.html$/.test(page)||!/^[-\w]{1,90}$/.test(section)||!title.trim()||title.length>300||
      !['correction','addition','experience'].includes(kind)||message.trim().length<4||message.length>800||/@|(?:[0-9۰-۹٠-٩][ .+()-]*){8}/.test(message))return end(400)
   if(!((await readdir(new URL('./dist/',import.meta.url))).includes(page)))return end(400)
   if(!pool)await mkdir(dir,{recursive:true})
   const original=await passage({page,section,title})
   if(!original)return end(400)
   const owner=key?digest(key):null
   const id=randomUUID()
   const row={id,owner,original,created:new Date().toISOString(),page,section,title,kind,message}
   if(pool)await pool.query('INSERT INTO suggestion(id,body) VALUES($1,$2)',[id,row])
   else await writeFile(file(id,'pending'),JSON.stringify(row,null,2),{flag:'wx'})
   return end(201)
 }catch(e){return end(e instanceof SyntaxError?400:500)}
}
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [cmd='list',id]=process.argv.slice(2)
 await mkdir(dir,{recursive:true})
 if(cmd==='list'){
   for(const name of await readdir(dir)){
     const [key,status]=name.split('.')
     if(!validId.test(key)||!actions.includes(status))continue
     console.log(status,await readFile(file(key,status),'utf8'))
   }
 }else if(validId.test(id)&&['approve','reject','remove'].includes(cmd)){
   if(cmd==='remove'){
     for(const status of actions)await unlink(file(id,status)).catch(e=>{if(e.code!=='ENOENT')throw e})
   }else await rename(file(id,'pending'),file(id,cmd==='approve'?'approved':'rejected'))
   console.log('Review queue updated. No website content changed.')
 }else throw Error('Use list, approve ID, reject ID or remove ID')
}
