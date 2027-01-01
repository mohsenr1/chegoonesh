import sharp from 'sharp'
import {build} from 'esbuild'
import {cpSync,writeFileSync,readdirSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'

// Hash the finished export, including versions of dependencies loaded later.
export function versionAssets(directory){
 const files=new Set(readdirSync(directory).filter(name=>!name.endsWith('.html')&&!/^(favicon\.|apple-touch-icon\.)/.test(name)))
 const versions=new Map(),pending=new Set()
 function rewrite(text){
  // Local quoted URLs (including SVG and metadata) and unquoted CSS url().
  return text.replace(/(["'`]|url\(\s*)((?:\.\/|\/|https:\/\/chegoonesh\.ir\/)?)([\w-]+\.\w+)(?=["'`]|\s*\))/g,
   (match,start,prefix,child)=>files.has(child)?start+prefix+version(child):match)
 }
 function version(name){
  if(versions.has(name))return versions.get(name)
  if(pending.has(name))throw Error('Circular asset reference: '+name)
  pending.add(name)
  const path=directory+'/'+name
  let source=readFileSync(path)
  if(/\.(js|css)$/.test(name)){
   const original=source.toString('utf8')
   source=rewrite(original.replaceAll('\r\n','\n'))
   if(source!==original)writeFileSync(path,source)
  }
  const hash=createHash('sha256').update(source).digest('hex').slice(0,12)
  pending.delete(name)
  versions.set(name,name+'?v='+hash)
  return versions.get(name)
 }
 for(const name of files)version(name)
 return rewrite
}
export async function assets(directory){
// Keep discovery icon URLs stable across releases, as required by Google Search.
await sharp('assets/favicon.svg').resize(96,96).png().toFile(directory+'/favicon.png')
await sharp('assets/favicon.svg').resize(180,180).png().toFile(directory+'/apple-touch-icon.png')
// ICO supports PNG frames; provide a conventional fallback for browsers requesting /favicon.ico.
const icon=await sharp('assets/favicon.svg').resize(48,48).png().toBuffer()
const header=Buffer.alloc(22)
header.writeUInt16LE(1,2);header.writeUInt16LE(1,4)
header[6]=48;header[7]=48;header.writeUInt16LE(1,10);header.writeUInt16LE(32,12)
header.writeUInt32LE(icon.length,14);header.writeUInt32LE(22,18)
writeFileSync(directory+'/favicon.ico',Buffer.concat([header,icon]))
for(const file of readdirSync('site')){
 if(/\.(css|js)$/.test(file)||/^google[a-f0-9]+\.html$/.test(file))cpSync('site/'+file,directory+'/'+file)
}
await sharp('assets/garden.png').webp({quality:86}).toFile(directory+'/garden.webp')
await sharp('assets/history.png').webp({quality:87}).toFile(directory+'/history.webp')
await sharp('assets/yalda.png').resize(1120).webp({quality:86}).toFile(directory+'/yalda.webp')
await sharp('assets/park.png').webp({quality:85}).toFile(directory+'/park.webp')
for(const [name,size] of [['rider',480],['guide',240]]){
 const {data,info}=await sharp('assets/'+name+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 for(let offset=0;offset<data.length;offset+=4){
   const red=data[offset],green=data[offset+1],blue=data[offset+2]
   const spill=Math.min(red,blue)-green
   if(spill<=35)continue
   data[offset+3]=Math.max(0,255-(spill-35)*1.32)
   if(red>blue)data[offset+2]=green+35
   else data[offset]=green+35
 }
 await sharp(data,{raw:info}).resize(size).webp({quality:88}).toFile(directory+'/'+name+'.webp')
}
for(const pic of ['flight-history','flight-icons'])await sharp('assets/'+pic+'.png').webp({quality:89}).toFile(directory+'/'+pic+'.webp')
for(const entry of ['diesel','diesel-model'])await build({entryPoints:['content/diesel/'+entry+'.js'],outfile:directory+'/'+entry+'.js',bundle:true,minify:true})
for(let i=0;i<9;i++){
 await sharp('assets/diesel-stories.png').extract({left:i%3*418+5,top:Math.floor(i/3)*418+5,width:408,height:408}).webp({quality:89}).toFile(directory+'/engine-scene-'+i+'.webp')
}
for(const [set,name] of ['kinds','history','people','modern'].entries())for(let i=0;i<9;i++){
 await sharp('assets/ships-'+name+'.png').extract({left:i%3*418+5,top:Math.floor(i/3)*418+5,width:408,height:408}).webp({quality:82}).toFile(directory+'/ship-'+'abcd'[set]+i+'.webp')
}
await sharp('assets/ships-hero.png').resize(1200).webp({quality:82}).toFile(directory+'/ships-hero.webp')
await build({entryPoints:['content/ships/ships.js'],outfile:directory+'/ships.js',bundle:true,minify:true})
for(const pic of ['sky','machines'])await sharp('assets/'+pic+'.png').webp({quality:86}).toFile(directory+'/'+pic+'.webp')
await build({entryPoints:['content/watch/player.mjs'],outfile:directory+'/watch.js',bundle:true,minify:true})
await build({entryPoints:['content/fridge/player.mjs'],outfile:directory+'/fridge.js',bundle:true,minify:true})
await build({entryPoints:['site/garden.js'],outfile:directory+'/garden.js',bundle:true,minify:true})
await build({entryPoints:['content/flight/aircraft.js'],outfile:directory+'/aircraft.js',bundle:true,minify:true})
for(const [index,name] of ['diesel','fridge','watch','household'].entries()){
 await sharp('assets/workshops.png').extract({left:2+627*(index%2),top:2+627*Math.floor(index/2),width:623,height:623}).resize(name==='household'?320:540).webp({quality:82}).toFile(directory+'/'+name+'.webp')
}
const font='node_modules/@fontsource-variable/vazirmatn/'
cpSync(font+'files/vazirmatn-arabic-wght-normal.woff2',directory+'/font.woff2')
cpSync(font+'files/vazirmatn-latin-wght-normal.woff2',directory+'/latin.woff2')
cpSync(font+'LICENSE',directory+'/font-license.txt')
cpSync('node_modules/three/LICENSE',directory+'/three-license.txt')
await build({entryPoints:['content/camera/model.js'],outfile:directory+'/model.js',bundle:true,minify:true})
await build({entryPoints:['components/scenes.js'],outfile:directory+'/scenes.js',bundle:true,minify:true})
for(const lib of ['world-atlas','topojson-client'])cpSync('node_modules/'+lib+'/LICENSE',directory+'/'+lib+'-license.txt')
writeFileSync(directory+'/icons.css','.pic{background-image:url(data:image/webp;base64,'+(await sharp('assets/icons.png').webp({quality:86}).toBuffer()).toString('base64')+')}')
}
