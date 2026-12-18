import {readdirSync} from 'node:fs'

export const groupSize=12
export const routeFor=index=>index===0?'index':'library-'+(index+1)
export function registry(records){
 const topics=records.filter(topic=>topic.release===true).sort((left,right)=>left.order-right.order)
 const pages=new Map([['index',{kind:'home',seo:'چگونش | دانشنامهٔ تعاملی علوم برای کودکان و نوجوانان'}]])
 function register(id,page){
  if(!/^[a-z][a-z0-9-]*$/.test(id)||pages.has(id))throw Error('Invalid or duplicate route: '+id)
  pages.set(id,page)
 }
 for(const topic of topics){
  const {id,kind,title,name,cat,tags,order}=topic
  if(![title,name,cat,tags].every(value=>typeof value==='string'&&value.trim())||!Number.isFinite(order))throw Error('Incomplete topic: '+id)
  if(!['article','flight','short','workshop'].includes(kind))throw Error('Unknown renderer: '+kind)
  if(kind==='short'&&(!topic.visual||!topic.reference?.[1]||!topic.together||!topic.states?.length||topic.states.length!==topic.out?.length))throw Error('Incomplete experiment: '+id)
  if(kind!=='article'&&(!topic.quiz||!topic.options?.[topic.answer]||!topic.why))throw Error('Incomplete challenge: '+id)
  register(id,topic)
  for(const child of topic.support||[])register(child,{kind:'support',owner:id})
 }
 for(const topic of topics)if(topic.next&&!pages.has(topic.next))throw Error('Unreleased link: '+topic.next)
 for(let index=1;index*groupSize<topics.length;index++){
  register(routeFor(index),{kind:'home',index,seo:'دانشنامهٔ چگونش، صفحهٔ '+(index+1).toLocaleString('fa')})
 }
 return {topics,pages}
}

const root=new URL('../content/',import.meta.url)
const records=[]
for(const entry of readdirSync(root,{withFileTypes:true})){
 if(!entry.isDirectory()||entry.name.startsWith('.'))continue
 const {default:topic}=await import(new URL(entry.name+'/topic.mjs',root))
 if(topic.id!==entry.name)throw Error('Folder and ID differ: '+entry.name)
 records.push(topic)
}
export const {topics,pages}=registry(records)
