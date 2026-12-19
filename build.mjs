import {comparison} from './experiments.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import {flight,wing} from './flight-pages.mjs'
import {homepage,topics,shortLesson,question} from './catalog.mjs'
import {pages} from './knowledge/registry.mjs'
import {workshopPage} from './workshops.mjs'
import {frame} from './shell.mjs'
import {optimize,discovery} from './search.mjs'
import {assets} from './tools/assets.mjs'
import {stage,verify} from './tools/export.mjs'

const renderers={
 home:homepage,
 short:topic=>shortLesson(topic,comparison(topic.id)),
 workshop:topic=>workshopPage(topic,question,comparison(topic.id)),
 flight,
 support:page=>({wing})[page.id](),
 article:topic=>{
  const html=readFileSync('content/'+topic.id+'/article.html','utf8')
  return topic.challenge?html.replace('</main>',question(topic.challenge)+'</main>'):html
 }
}
await stage(async directory=>{
 await assets(directory)
 const ids=topics.map(topic=>topic.id)
 writeFileSync(directory+'/topics.json',JSON.stringify(ids))
 writeFileSync(directory+'/topic-ids.js','window.chegooneshTopics='+JSON.stringify(ids))
 const index=topics.map(({id,cat,title,tags})=>({id,cat,title,tags}))
 writeFileSync(directory+'/library-index.js','window.chegooneshIndex='+JSON.stringify(index))
 for(const [id,page] of pages){
  const file=id+'.html'
  const source=renderers[page.kind]({...page,id})
  const html=optimize(frame(source,file),file)
  const scripts=['topic-ids','account','growth','contribute']
  if(page.kind==='home')scripts.push('garden')
  const shared='<link rel="stylesheet" href="contribute.css">'+scripts.map(name=>'<script defer src="'+name+'.js"></script>').join('')
  writeFileSync(directory+'/'+file,html.replace('</html>',shared+'</html>'))
 }
 discovery(directory)
 verify(directory,pages)
})
