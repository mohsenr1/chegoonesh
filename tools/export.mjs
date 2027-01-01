import {existsSync,readFileSync,readdirSync,renameSync,rmSync,mkdtempSync} from 'node:fs'
import {parseHTML} from 'linkedom'

export function verify(directory,pages){
 const files=new Set(readdirSync(directory))
 const anchors=new Map()
 const links=[]
 for(const name of files){
  if(!/^[\w-]+\.(?:html|css|js|json|webp|png|ico|woff2|txt|xml)$/.test(name))throw Error('Unexpected export: '+name)
  if(!name.endsWith('.html')||/^google[a-f0-9]+\.html$/.test(name))continue
  if(!pages.has(name.slice(0,-5)))throw Error('Unregistered page: '+name)
  const markup=readFileSync(directory+'/'+name,'utf8')
  const {document}=parseHTML(markup)
  if(!document.querySelector('link[rel=canonical]')||document.querySelectorAll('h1').length!==1||markup.includes('�'))throw Error('Invalid HTML metadata: '+name)
  anchors.set(name,new Set([...document.querySelectorAll('[id]')].map(node=>node.id)))
  for(const node of document.querySelectorAll('[href],[src]')){
   const link=node.getAttribute('href')||node.getAttribute('src')
   if(link&&!/^(?:https?:|data:|mailto:)/.test(link))links.push([name,link])
  }
 }
 for(const id of pages.keys())if(!anchors.has(id+'.html'))throw Error('Missing page: '+id)
 for(const [source,link] of links){
  const [target,hash]=link.split('#')
  const [href]=target.split('?')
  const path=href.startsWith('/')?(href.slice(1)||'index')+'.html':href
  if((path&&!files.has(path))||(hash&&!anchors.get(path||source)?.has(hash)))throw Error(source+' → '+link)
 }
}

export async function stage(render,target='dist'){
 const directory=mkdtempSync('.build-')
 const backup=directory+'-previous'
 try{
  await render(directory)
  if(existsSync(target))renameSync(target,backup)
  try{renameSync(directory,target)}
  catch(error){
   if(existsSync(backup))renameSync(backup,target)
   throw error
  }
  rmSync(backup,{recursive:true,force:true})
 }finally{rmSync(directory,{recursive:true,force:true})}
}
