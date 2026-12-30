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
 const reading=root.querySelector('figcaption')
 function render(value){
  const [art,result]=model.draw(value,mode)
  image.innerHTML=art
  image.setAttribute('aria-label',model.title+' • '+result)
  reading.textContent=result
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
