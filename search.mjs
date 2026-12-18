import {writeFileSync} from 'node:fs'
const base='https://chegoonesh.ir/'
// Explicit release list. Future drafts retain their source noindex directive.
const releases={
 index:'چگونش | دانشنامهٔ تعاملی علوم برای کودکان و نوجوانان',
 camera:null,lens:null,flight:null,wing:null,
 fridge:'یخچال چگونه کار می‌کند؟ مسیر گرما و چرخهٔ سرمایش',
 diesel:'موتور دیزل تراکتور چگونه کار می‌کند؟ اشتعال بدون شمع',
 gear:'چرخ‌دنده چگونه کار می‌کند؟ آزمایش سرعت و جهت چرخش',
 light:'مدار الکتریکی ساده چگونه کار می‌کند؟ آزمایش چراغ‌قوه',
 train:'چرا قطار برای توقف به مسافت زیادی نیاز دارد؟',
 watch:'ساعت مکانیکی چگونه کار می‌کند؟ از کوک تا تیک‌تاک',
 wind:'توربین بادی چگونه برق تولید می‌کند؟'
}
const url=id=>base+(id==='index'?'':id+'.html')
const published=new Set()
export function optimize(html,file){
 const id=file.slice(0,-5)
 if(!Object.hasOwn(releases,id))return html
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
  '<script defer src="measurement.js"></script>'
 ].join('\n')
 if(!html.includes('<meta name="robots" content="noindex">'))throw Error('Check robots tag in '+file)
 published.add(id)
 return html.replace('<meta name="robots" content="noindex">',meta)
}
export function discovery(){
 if(published.size!==Object.keys(releases).length)throw Error('Missing public page')
 writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
 writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  [...published].sort().map(id=>'  <url><loc>'+url(id)+'</loc></url>').join('\n')+'\n</urlset>\n')
}
