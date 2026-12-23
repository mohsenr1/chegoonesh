import {frame} from './shell.mjs'
import {createServer} from 'node:http'
import {readFile,readdir,writeFile,mkdir,rename} from 'node:fs/promises'
import {randomBytes,createHash,scryptSync,timingSafeEqual} from 'node:crypto'
import {parseHTML} from 'linkedom'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url))
export const folder=join(root,'.review')
export const digest=value=>createHash('sha256').update(value).digest('hex')
const clean=node=>node.textContent.replace(/\s+/g,' ').trim()
export async function passage({page,section,title}){
 if(!/^[a-z0-9-]+\.html$/.test(page))return ''
 const {document}=parseHTML(await readFile(join(root,'dist',page),'utf8'))
 const headings=[...document.querySelectorAll('main h1,main h2,main h3,main summary')]
 const h=headings.find(node=>clean(node)===title&&(node.closest('[id]')?.id||'intro')===section)
 if(!h)return ''
 const container=h.closest('article')||(h.matches('summary')?h.closest('details'):h.closest('section')||h.closest('main'))
 const lines=[]
 let active=false
 for(const n of container.querySelectorAll('h1,h2,h3,summary,p,strong,legend')){
   if(n===h){active=true;continue}
   if(!active)continue
   if(h.matches('h3')&&n.matches('h2,h3'))break
   if(h.matches('h1')&&n.matches('h2'))break
   if(n.closest('p')&&!n.matches('p'))continue
   if(clean(n))lines.push(clean(n))
 }
 if(!lines.length&&container.matches('article,details')){
   return title+'\n\n'+clean(container).split(title).slice(1).join(title).trim()
 }
 if(!lines.length&&section==='quiz')return title+'\n\n'+[...container.querySelectorAll('button')].map(clean).join(' • ')
 if(!lines.length&&h.matches('h1'))return title+'\n\n'+(document.querySelector('meta[name="description"]')?.getAttribute('content')||'')
 return [title,...lines].join('\n\n')
}
async function records(dir){
 await mkdir(dir,{recursive:true})
 const rows=[]
 for(const file of await readdir(dir)){
   const match=file.match(/^([a-f0-9-]{36})\.(pending|approved|rejected)\.json$/)
   if(!match)continue
   try{
    const row=JSON.parse(await readFile(join(dir,file),'utf8'))
    rows.push({...row,id:match[1],status:match[2]})
   }catch(error){if(error.code!=='ENOENT')throw error}
 }
 return rows.sort((a,b)=>b.created.localeCompare(a.created))
}
export async function rewards(key,dir=folder,pool){
 const owner=digest(key)
 const count=pool
   ?(await pool.query("SELECT count(*)::int AS n FROM suggestion WHERE body->>'owner'=$1 AND status='approved'",[owner])).rows[0].n
   :(await records(dir)).filter(row=>row.owner===owner&&row.status==='approved').length
 const points=count*10
 return {points,level:1+Math.floor(points/30),count,remaining:30-points%30}
}
export function adminServer(dir=folder,port=4174,pool){
 const credentials=join(dir,'owner.json')
 let session='',expires=0,failures=0,blockedUntil=0,writing=false
 return createServer(async(req,res)=>{
   const send=(status,body={})=>res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'}).end(JSON.stringify(body))
   res.setHeader('Cache-Control','no-store')
   res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
   res.setHeader('X-Content-Type-Options','nosniff')
   if(req.headers.host!=='127.0.0.1:'+port)return send(403)
   try{
     if(req.method==='GET'){
       const assets={'/theme.js':['dist/theme.js','text/javascript'],'/shell.css':['dist/shell.css','text/css'],'/':['admin.html','text/html; charset=utf-8'],'/admin.js':['admin.js','text/javascript'],'/admin.css':['admin.css','text/css'],'/font.woff2':['dist/font.woff2','font/woff2']}
       if(!Object.hasOwn(assets,req.url))return send(404)
       const [name,type]=assets[req.url]
       const file=await readFile(join(root,name.startsWith('admin.')?'admin':'',name))
       return res.writeHead(200,{'Content-Type':type}).end(name==='admin.html'?frame(file.toString(),name):file)
     }
     if(req.method!=='POST'||req.headers.origin!=='http://127.0.0.1:'+port||req.headers['content-type']!=='application/json')return send(403)
     let size=0;const chunks=[]
     for await(const chunk of req){size+=chunk.length;if(size>32768)return send(413);chunks.push(chunk)}
     const data=JSON.parse(Buffer.concat(chunks).toString())
     await mkdir(dir,{recursive:true})
     const setup=!(await readdir(dir)).includes('owner.json')
     if(req.url==='/state')return send(200,{setup})
     if(req.url==='/login'){
       if(blockedUntil>Date.now())return send(429)
       if(typeof data.password!=='string'||data.password.length>200||data.password.trim().length<12)return send(400)
       if(setup){
         if(!data.setup)return send(409)
         const salt=randomBytes(16).toString('hex')
         await writeFile(credentials,JSON.stringify({salt,hash:scryptSync(data.password,salt,32).toString('hex')}),{flag:'wx',mode:0o600})
       }else{
         const {salt,hash}=JSON.parse(await readFile(credentials,'utf8'))
         if(!timingSafeEqual(scryptSync(data.password,salt,32),Buffer.from(hash,'hex'))){
          if(++failures>=5){blockedUntil=Date.now()+60000;failures=0}
          return send(401)
         }
       }
       failures=0;session=randomBytes(32).toString('hex');expires=Date.now()+3600000
       return send(200,{session})
     }
     if(!session||Date.now()>expires||req.headers.authorization!=='Bearer '+session)return send(401)
     if(req.url==='/logout'){session='';return send(200)}
     if(req.url==='/list'){
       const rows=pool?(await pool.query("SELECT body,status FROM suggestion ORDER BY body->>'created' DESC")).rows.map(({body,status})=>({...body,status})):await records(dir)
       return send(200,await Promise.all(rows.map(async({owner,...r})=>({...r,eligible:!!owner,current:await passage(r).catch(()=> '')}))))
     }
     if(req.url!=='/review')return send(404)
     const {id,status,draft,revision}=data
     if(!/^[a-f0-9-]{36}$/.test(id)||!['pending','approved','rejected'].includes(status)||typeof draft!=='string'||draft.length>5000||(status==='approved'&&!draft.trim()))return send(400)
     if(pool){
       if(!Number.isSafeInteger(revision)||revision<0)return send(400)
       const update={draft,revision:revision+1,reviewed:new Date().toISOString()}
       const result=await pool.query(`UPDATE suggestion SET body=body || $1::jsonb,status=$2
         WHERE id=$3 AND status='pending' AND coalesce((body->>'revision')::int,0)=$4`,[update,status,id,revision])
       return send(result.rowCount?200:409)
     }
     if(writing)return send(409)
     writing=true
     try{
       const src=join(dir,id+'.pending.json')
       const r=JSON.parse(await readFile(src,'utf8'))
       if((r.revision||0)!==revision)return send(409)
       const tmp=join(dir,id+'.tmp')
       await writeFile(tmp,JSON.stringify({...r,draft,revision:revision+1,reviewed:new Date().toISOString()},null,2))
       await rename(tmp,src)
       if(status!=='pending')await rename(src,join(dir,id+'.'+status+'.json'))
       return send(200)
     }finally{writing=false}
   }catch(e){return send(e.code==='ENOENT'||e.code==='EEXIST'?409:e instanceof SyntaxError?400:500)}
 })
}
