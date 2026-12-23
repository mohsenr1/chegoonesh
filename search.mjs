import {pages} from './knowledge/registry.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const measurementVersion=createHash('sha256').update(readFileSync(new URL('./site/measurement.js',import.meta.url),'utf8').replaceAll('\r\n','\n')).digest('hex').slice(0,12)
const base='https://chegoonesh.ir/'
const releases=Object.fromEntries([...pages].map(([id,page])=>[id,page.seo]))
const url=id=>base+(id==='index'?'':id)
const published=new Set()
export function optimize(html,file){
 const id=file.slice(0,-5)
 if(!Object.hasOwn(releases,id))return html
 html=html.replace(/href="([a-z0-9-]+)\.html(?=["?#])/g,(link,target)=>{
  if(!pages.has(target))throw Error('Unknown link target: '+target)
  return 'href="/'+(target==='index'?'':target)
 })
 const home=id==='index',canonical=url(id)
 if(releases[id])html=html.replace(/<title>.*?<\/title>/,'<title>'+releases[id]+(home?'':' | چگونش')+'</title>')
 const title=html.match(/<title>(.*?)<\/title>/)[1]
 const description=html.match(/<meta name="description" content="([^"]+)"/)[1]
 const image=base+({camera:'yalda',lens:'yalda',flight:'sky',wing:'sky',watch:'watch',diesel:'diesel',fridge:'fridge'}[id]||'park')+'.webp'
 const schema={'@context':'https://schema.org','@type':home?'WebSite':'LearningResource',url:canonical,
   name:home?'چگونش':title,description,inLanguage:'fa',image}
 const meta=[
  '<link rel="canonical" href="'+canonical+'">',
  '<meta name="robots" content="max-image-preview:large">',
  ...Object.entries({title,description,url:canonical,image,type:home?'website':'article',site_name:'چگونش',locale:'fa_IR'})
    .map(([key,value])=>'<meta property="og:'+key+'" content="'+value+'">'),
  '<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>',
  ...(home?[]:['<script src="lesson-controls.js"></script>']),
  `<script defer src="measurement.js?v=${measurementVersion}"></script>`
 ].join('\n')
 if(!html.includes('<meta name="robots" content="noindex">'))throw Error('Check robots tag in '+file)
 published.add(id)
 return html.replace('<meta name="robots" content="noindex">',meta)
}
export function discovery(directory){
 if(published.size!==Object.keys(releases).length)throw Error('Missing public page')
 writeFileSync(directory+'/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
 writeFileSync(directory+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  [...published].sort().map(id=>'  <url><loc>'+url(id)+'</loc></url>').join('\n')+'\n</urlset>\n')
}
