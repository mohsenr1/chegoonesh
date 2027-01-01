import {pages} from './knowledge/registry.mjs'
import {writeFileSync} from 'node:fs'
const base='https://chegoonesh.ir/'
const releases=Object.fromEntries([...pages].map(([id,page])=>[id,page.seo]))
const url=id=>base+(id==='index'?'':id)
const published=new Set()
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const json=value=>JSON.stringify(value).replaceAll('<','\\u003c')
export function optimize(html,file){
 const id=file.slice(0,-5)
 if(!Object.hasOwn(releases,id))return html
 html=html.replace(/href="([a-z0-9-]+)\.html(?=["?#])/g,(link,target)=>{
  if(!pages.has(target))throw Error('Unknown link target: '+target)
  return 'href="/'+(target==='index'?'':target)
 })
 const home=pages.get(id).kind==='home',canonical=url(id)
 if(releases[id])html=html.replace(/<title>.*?<\/title>/,'<title>'+releases[id]+(home?'':' | چگونش')+'</title>')
 const title=html.match(/<title>(.*?)<\/title>/)[1]
 const description=html.match(/<meta name="description" content="([^"]+)"/)[1]
 const image=base+({index:'sky',camera:'yalda',lens:'yalda',flight:'sky',wing:'sky',watch:'watch',diesel:'diesel',fridge:'fridge',ships:'ships-hero',train:'sky',wind:'sky',gear:'machines',light:'machines'}[id]||'sky')+'.webp'
 const schema={'@context':'https://schema.org','@type':home?'WebSite':'LearningResource',url:canonical,
   name:home?'چگونش':title,description,inLanguage:'fa',image}
 schema['@id']=canonical+(home?'#website':'#lesson')
 if(!home){
  schema.learningResourceType='درس تعاملی'
  schema.isAccessibleForFree=true
  schema.isPartOf={'@type':'WebSite','@id':base+'#website',name:'چگونش',url:base}
 }
 schema.publisher={'@type':'Organization',name:'چگونش',url:base,logo:base+'apple-touch-icon.png'}
 const label=pages.get(id).name||html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()||title
 const breadcrumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
  {'@type':'ListItem',position:1,name:'چگونش',item:base},
  {'@type':'ListItem',position:2,name:label,item:canonical}
 ]}
 if(!home)html=html.replace(/(<main\b[^>]*>)/,'$1<nav class="breadcrumbs" aria-label="مسیر صفحه"><a href="/">چگونش</a> / <span aria-current="page">'+escape(label)+'</span></nav>')
 const meta=[
  '<link rel="icon" type="image/png" sizes="96x96" href="favicon.png">',
  '<link rel="icon" type="image/x-icon" sizes="48x48" href="favicon.ico">',
  '<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">',
  '<link rel="canonical" href="'+canonical+'">',
  '<meta name="robots" content="max-image-preview:large">',
  ...Object.entries({title,description,url:canonical,image,type:home?'website':'article',site_name:'چگونش',locale:'fa_IR'})
    .map(([key,value])=>'<meta property="og:'+key+'" content="'+escape(value)+'">'),
  ...Object.entries({card:'summary_large_image',title,description,image}).map(([key,value])=>'<meta name="twitter:'+key+'" content="'+escape(value)+'">'),
  '<meta property="og:image:alt" content="'+escape(home?'دانشنامهٔ تعاملی چگونش':label)+'">',
  '<script type="application/ld+json">'+json(schema)+'</script>',
  ...(home?[]:['<script type="application/ld+json">'+json(breadcrumbs)+'</script>']),
  ...(home?[]:['<script src="lesson-controls.js"></script>']),
  '<script defer src="measurement.js"></script>'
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
