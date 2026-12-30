import {update} from './mechanism.mjs'
import {labs} from './labs.mjs'
window.watchBeat=update
for(const root of document.querySelectorAll('[data-clock]')){
 const model=labs[root.dataset.clock]
 const range=root.querySelector('input')
 const buttons=root.querySelectorAll('button[data-index]')
 let mode=0
 const modes=root.querySelectorAll('button[data-mode]')
 modes.forEach((b,i)=>b.onclick=()=>{mode=i;render(+range.value)})
 const image=root.querySelector('svg')
 const advance=root.querySelector('[data-advance]')
 if(advance)advance.onclick=()=>render(Math.min(+range.max,+range.value+1))
 const reading=root.querySelector('figcaption')
 function render(value){
  const [art,result]=model.draw(value,mode)
  image.innerHTML=art
  image.setAttribute('aria-label',model.title+' • '+result)
  reading.textContent=result
  if(advance)advance.disabled=value===model.max
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  if(range){
   range.value=value
   range.setAttribute('aria-valuetext',value.toLocaleString('fa')+' • '+result)
  }
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===value)))
 }
 buttons.forEach((b,i)=>b.onclick=()=>render(i))
 if(range)range.oninput=()=>render(+range.value)
 else reading.setAttribute('aria-live','polite')
 root.querySelector('[data-reset]').onclick=()=>{mode=0;render(model.start)}
 render(model.start)
 root.querySelector('.endView').hidden=true
 root.querySelector('.timeInputs').hidden=false
}

function revealChapter(){
 const target=document.getElementById(location.hash.slice(1))
 const path=target?.closest('.watchPath')
 if(!path)return
 for(let el=target;el;el=el.parentElement)if(el.matches('details'))el.open=true
 target.scrollIntoView({block:'start'})
}
window.addEventListener('hashchange',revealChapter)
revealChapter()
