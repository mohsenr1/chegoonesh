import {accountService} from './accounts.mjs'
import {adminServer} from './moderation.mjs'
import {createServer} from 'node:http'
import {receive} from './suggestions.mjs'
import {readFile} from 'node:fs/promises'
const mime={webp:'image/webp',png:'image/png',ico:'image/x-icon',html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',txt:'text/plain'}
const account=accountService('.accounts','http://127.0.0.1:4173')
createServer(async(req,res)=>{
 if(req.url==='/account')return account(req,res)
 const path=req.url.split('?')[0]
 if(req.url==='/suggestions'||req.url==='/rewards')return receive(req,res,account.identify)
 const route=path.match(/^\/([a-z0-9-]+)(\.html|\/)?$/)
 const verification=/^\/google[a-f0-9]+\.html$/.test(path)
 const id=route?.[1]||'index'
 const file=path==='/'||route&&!verification?id+'.html':path.slice(1)
 if(file==='sitemap.xml')mime.xml='application/xml; charset=utf-8'
 else if(!/^[a-z0-9-]+\.(html|webp|css|js|woff2|png|ico|txt)$/.test(file))return res.writeHead(404).end()
 try{
 const data=await readFile(new URL('./dist/'+file,import.meta.url))
 if(route&&!verification&&(route[2]||id==='index')){
  const target='/'+(id==='index'?'':id)+req.url.slice(path.length)
  return res.writeHead(308,{Location:target}).end()
 }
 res.writeHead(200,{'Content-Type':mime[file.split('.')[1]],'Cache-Control':'no-store'}).end(data)
 }catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1')
adminServer().listen(4174,'127.0.0.1')
