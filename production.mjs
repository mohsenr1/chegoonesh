import {createServer} from 'node:http'
import pg from 'pg'
import {accountService} from './accounts.mjs'
import {receive} from './suggestions.mjs'
import {adminServer} from './moderation.mjs'

const pool=new pg.Pool({host:'/var/run/postgresql',database:'chegoonesh',user:'chegoonesh',connectionTimeoutMillis:3000,statement_timeout:5000})
pool.on('error',error=>console.error('Database connection',error.code))
await pool.query('SELECT 1 FROM login_session LIMIT 1')
const account=accountService(null,'https://chegoonesh.ir',pool)
createServer((req,res)=>{
 if(req.url==='/account')return account(req,res)
 if(req.url==='/suggestions'||req.url==='/rewards')return receive(req,res,account.identify,pool)
 res.writeHead(404).end()
}).listen(14173,'127.0.0.1')
adminServer('/var/lib/chegoonesh',4174,pool).listen(4174,'127.0.0.1')
