import {balance} from './site/decorations.js'
import {DatabaseSync} from 'node:sqlite'
import {mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto'
import {promisify} from 'node:util'
import {topicIds} from './services/topics.mjs'

const derive=promisify(scrypt)
const token=()=>randomBytes(32).toString('hex')
const ttl=8*60*60*1000
const hash=value=>createHash('sha256').update(value).digest('hex')
function sessionKey(req){
 const value=req.headers.cookie?.match(/(?:^|; *)chegooneshSession=([a-f0-9]{64})(?:;|$)/)?.[1]
 return value?hash(value):null
}

export function accountService(dir,origin,pool){
 let query
 if(pool){
   query=async(sql,...values)=>(await pool.query(sql,values)).rows
 }else{
 mkdirSync(dir,{recursive:true})
 const db=new DatabaseSync(join(dir,'accounts.sqlite'))
 db.exec(`CREATE TABLE IF NOT EXISTS account(
   id TEXT PRIMARY KEY,handle TEXT NOT NULL UNIQUE,salt TEXT NOT NULL,
   digest BLOB NOT NULL,contributor TEXT NOT NULL UNIQUE);
 CREATE TABLE IF NOT EXISTS login_session(
   token_hash TEXT PRIMARY KEY,owner TEXT NOT NULL REFERENCES account(id) ON DELETE CASCADE,
   expires_at INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS login_expiry ON login_session(expires_at);
 CREATE TABLE IF NOT EXISTS garden(
   owner TEXT PRIMARY KEY REFERENCES account(id) ON DELETE CASCADE,
   items TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS leaf(
   owner TEXT NOT NULL REFERENCES account(id) ON DELETE CASCADE,
   topic TEXT NOT NULL,PRIMARY KEY(owner,topic));`)
 query=(sql,...values)=>db.prepare(sql.replace(/\$\d+/g,'?')).all(...values)
 }
 async function identify(req){
   const key=sessionKey(req)
   if(!key)return
   return (await query(`SELECT a.id,a.handle,a.contributor FROM login_session s
     JOIN account a ON a.id=s.owner WHERE s.token_hash=$1 AND s.expires_at>$2`,key,Date.now()))[0]
 }
 const attempts=new Map()
 async function handleRequest(req,res){
   res.setHeader('Cache-Control','no-store')
   res.setHeader('Content-Type','application/json; charset=utf-8')
   const send=(status,body={})=>{res.writeHead(status);res.end(JSON.stringify(body))}
   const fail=(status,error)=>send(status,{error})
   const now=Date.now()
   if(req.method!=='POST'||req.headers.origin!==origin||req.headers.host!==new URL(origin).host||req.headers['content-type']!=='application/json')return fail(403,'درخواست پذیرفته نشد.')
   let data
   try{
     let body=''
     req.setEncoding('utf8')
     for await(const chunk of req){
       body+=chunk
       if(body.length>4096)return fail(413,'پیام بیش از حد بلنده.')
     }
     data=JSON.parse(body)
     if(!data||typeof data!=='object')throw Error()
   }catch{return fail(400,'درخواست نامعتبره.')}
   const sessionId=sessionKey(req)
   let active=await identify(req)
   const setCookie=value=>res.setHeader('Set-Cookie','chegooneshSession='+value+(pool?'; Secure':'')+'; HttpOnly; SameSite=Strict; Path=/; Max-Age='+(value?ttl/1000:0))
   const {action,password}=data
   if(action==='logout'){
     await query('DELETE FROM login_session WHERE token_hash=$1',sessionId)
     setCookie('')
     return send(200)
   }
   if(action==='login'||action==='register'){
     const handle=typeof data.handle==='string'?data.handle.trim().normalize('NFKC').toLowerCase():''
     if(!/^[\p{L}\p{N}_-]{3,28}$/u.test(handle)||typeof password!=='string'||password.length<12||password.length>128)return fail(400,'نام کاربری باید ۳ تا ۲۸ نویسه و رمز عبور دست‌کم ۱۲ نویسه باشه.')
     const ip=pool?req.headers['x-real-ip']:req.socket.remoteAddress
     for(const [key,times] of attempts)if(times.at(-1)<=now-60000)attempts.delete(key)
     const recent=(attempts.get(ip)||[]).filter(time=>time>now-60000)
     if(recent.length>=15)return fail(429,'یک دقیقه صبر کن و دوباره امتحان کن.')
     attempts.set(ip,[...recent,now])
     let record=(await query('SELECT * FROM account WHERE handle=$1',handle))[0]
     const salt=record?.salt||token()
     const digest=await derive(password,salt,64,{N:32768,maxmem:64*1024*1024})
     if(action==='register'){
       record=(await query('INSERT INTO account(id,handle,salt,digest,contributor) VALUES($1,$2,$3,$4,$5) ON CONFLICT(handle) DO NOTHING RETURNING id',token(),handle,salt,digest,token()))[0]
       if(!record)return fail(409,'این نام کاربری قبلاً انتخاب شده.')
     }else if(!record||!timingSafeEqual(record.digest,digest))return fail(401,'شناسه یا رمز درست نیست.')
     await query('DELETE FROM login_session WHERE token_hash=$1 OR expires_at<=$2',sessionId,now)
     const fresh=token()
     active={id:record.id,handle}
     await query('INSERT INTO login_session(token_hash,owner,expires_at) VALUES($1,$2,$3)',hash(fresh),active.id,Date.now()+ttl)
     setCookie(fresh)
   }
   if(!active)return action==='status'?send(200):fail(401,'دوباره وارد حسابت شو.')
   const decorations=JSON.parse((await query('SELECT items FROM garden WHERE owner=$1',active.id))[0]?.items||'[]')
   if(action==='decorate'){
     if(data.current!==active.id||JSON.stringify(data.before)!==JSON.stringify(decorations))return fail(409,'چیدمان تغییر کرده. صفحه رو تازه کن.')
     if(balance(data.items)<0)return fail(400,'چیدمان پذیرفته نشد.')
     const saved=await query(`INSERT INTO garden(owner,items) VALUES($1,$2)
       ON CONFLICT(owner) DO UPDATE SET items=excluded.items WHERE garden.items=$3 RETURNING owner`,
       active.id,JSON.stringify(data.items),JSON.stringify(decorations))
     if(!saved.length)return fail(409,'چیدمان تغییر کرده. صفحه رو تازه کن.')
     return send(200)
   }
   if(action==='earn'){
     if(data.current!==active.id)return fail(409,'حساب تغییر کرده. صفحه رو تازه کن.')
     if(!topicIds.has(data.topic))return fail(400,'درس ناشناخته است.')
     await query('INSERT INTO leaf(owner,topic) VALUES($1,$2) ON CONFLICT DO NOTHING',active.id,data.topic)
     return send(200)
   }
   if(!['register','login','status'].includes(action))return fail(400,'درخواست نامعتبره.')
   const leaves=(await query('SELECT topic FROM leaf WHERE owner=$1',active.id)).map(row=>row.topic)
   send(200,{current:active.id,leaves,decorations,handle:active.handle})
 }
 const handler=(req,res)=>handleRequest(req,res).catch(()=>{res.writeHead(500);res.end()})
 handler.identify=identify
 return handler
}
