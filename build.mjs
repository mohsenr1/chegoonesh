import {dieselPage} from './content/diesel/page.mjs'
import {illustrateShort,illustrateFlight,illustrateCamera} from './components/lesson-art.mjs'
import {illustrateShips} from './content/ships/art.mjs'
import {comparison} from './experiments.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {flight,wing} from './content/flight/flight-pages.mjs'
import {homepage,topics,shortLesson,question} from './catalog.mjs'
import {pages} from './knowledge/registry.mjs'
import {workshopPage} from './workshops.mjs'
import {frame} from './shell.mjs'
import {optimize,discovery} from './search.mjs'
import {assets,versionAssets} from './tools/assets.mjs'
import {stage,verify} from './tools/export.mjs'

const renderers={
 home:homepage,
 short:topic=>illustrateShort(topic.id,shortLesson(topic,comparison(topic.id))),
 workshop:topic=>illustrateShort(topic.id,topic.id==='diesel'?dieselPage(topic,question,comparison(topic.id)):workshopPage(topic,question,comparison(topic.id))),
 flight:()=>illustrateFlight(flight()),
 support:page=>({wing})[page.id](),
 article:topic=>{
  const html=readFileSync('content/'+topic.id+'/article.html','utf8')
  if(topic.id==='camera')return illustrateCamera(html)
  const page=topic.challenge?html.replace('</main>',()=>question(topic.challenge)+'</main>'):html
  return topic.id==='ships'?illustrateShips(page):page
 }
}
await stage(async directory=>{
 await assets(directory)
 const ids=topics.map(topic=>topic.id)
 writeFileSync(directory+'/topics.json',JSON.stringify(ids))
 writeFileSync(directory+'/topic-ids.js','window.chegooneshTopics='+JSON.stringify(ids))
 const index=topics.map(({id,cat,title,tags})=>({id,cat,title,tags}))
 writeFileSync(directory+'/library-index.js','window.chegooneshIndex='+JSON.stringify(index))
 const version=versionAssets(directory)
 for(const [id,page] of pages){
  const file=id+'.html'
  const source=renderers[page.kind]({...page,id})
  const html=optimize(frame(source,file),file).replace('<main ',page.kind==='home'?'<main ':'<link rel="stylesheet" href="lesson-art.css"><main ')
  const scripts=['topic-ids','account','growth','contribute']
  if(page.kind==='home')scripts.push('garden')
  const shared='<link rel="stylesheet" href="contribute.css">'+scripts.map(name=>'<script defer src="'+name+'.js"></script>').join('')
  writeFileSync(directory+'/'+file,version(html.replace('</html>',shared+'</html>')))
 }
 discovery(directory)
 verify(directory,pages)
})
