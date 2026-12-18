import {flight,wing} from './flight-pages.mjs'
import {homepage,topics,shortLesson,question} from './catalog.mjs'
import sharp from 'sharp'
import {frame} from './shell.mjs'
import {cpSync,rmSync,readdirSync,readFileSync,writeFileSync} from 'node:fs'
import {build} from 'esbuild'
import {optimize,discovery} from './search.mjs'
rmSync('dist/family.js',{force:true})
cpSync('site','dist',{recursive:true,filter:path=>!/(sky|machines|history)\.png$/.test(path)})
await sharp('garden.png').webp({quality:86}).toFile('dist/garden.webp')
await sharp('site/history.png').webp({quality:87}).toFile('dist/history.webp')
await sharp('yalda.png').resize(1120).webp({quality:86}).toFile('dist/yalda.webp')
await sharp('park.png').webp({quality:85}).toFile('dist/park.webp')
for(const [name,size] of [['rider',480],['guide',240]]){
 const {data,info}=await sharp(name+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 for(let offset=0;offset<data.length;offset+=4){
   const red=data[offset],green=data[offset+1],blue=data[offset+2]
   const spill=Math.min(red,blue)-green
   if(spill<=35)continue
   data[offset+3]=Math.max(0,255-(spill-35)*1.32)
   if(red>blue)data[offset+2]=green+35
   else data[offset]=green+35
 }
 await sharp(data,{raw:info}).resize(size).webp({quality:88}).toFile('dist/'+name+'.webp')
}
for(const pic of ['flight-history','flight-icons'])await sharp(pic+'.png').webp({quality:89}).toFile('dist/'+pic+'.webp')
for(const pic of ['sky','machines'])await sharp('site/'+pic+'.png').webp({quality:86}).toFile('dist/'+pic+'.webp')
writeFileSync('dist/index.html',homepage())
for(const topic of topics.filter(t=>t.quiz&&t.id!=='flight'))writeFileSync('dist/'+topic.id+'.html',shortLesson(topic))
writeFileSync('dist/flight.html',flight())
writeFileSync('dist/wing.html',wing())
await build({entryPoints:['site/garden.js'],outfile:'dist/garden.js',bundle:true,minify:true})
await build({entryPoints:['aircraft.js'],outfile:'dist/aircraft.js',bundle:true,minify:true})
for(const [index,name] of ['diesel','fridge','watch','household'].entries()){
 await sharp('workshops.png').extract({left:2+627*(index%2),top:2+627*Math.floor(index/2),width:623,height:623}).resize(name==='household'?320:540).webp({quality:82}).toFile('dist/'+name+'.webp')
}
const font='node_modules/@fontsource-variable/vazirmatn/'
cpSync(font+'files/vazirmatn-arabic-wght-normal.woff2','dist/font.woff2')
cpSync(font+'files/vazirmatn-latin-wght-normal.woff2','dist/latin.woff2')
cpSync(font+'LICENSE','dist/font-license.txt')
cpSync('node_modules/three/LICENSE','dist/three-license.txt')
await build({entryPoints:['model.js'],outfile:'dist/model.js',bundle:true,minify:true})
await build({entryPoints:['scenes.js'],outfile:'dist/scenes.js',bundle:true,minify:true})
for(const lib of ['world-atlas','topojson-client'])cpSync('node_modules/'+lib+'/LICENSE','dist/'+lib+'-license.txt')
writeFileSync('dist/icons.css','.pic{background-image:url(data:image/webp;base64,'+(await sharp('icons.png').webp({quality:86}).toBuffer()).toString('base64')+')}')
for(const file of readdirSync('dist').filter(name=>name.endsWith('.html'))){
 if(/^google[a-f0-9]+\.html$/.test(file))continue
 const path='dist/'+file
 let html=optimize(frame(readFileSync(path,'utf8'),file),file)
 if(file==='lens.html')html=html.replace('</main>',question()+'</main>')
 writeFileSync(path,html.replace('</html>','<link rel="stylesheet" href="contribute.css"><script defer src="account.js"></script><script defer src="growth.js"></script><script defer src="contribute.js"></script>'+(file==='index.html'?'<script defer src="garden.js"></script>':'')+'</html>'))
}
discovery()
