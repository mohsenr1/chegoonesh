(()=>{
 const get=id=>document.getElementById(id)
 const lab=document.querySelector('[data-cycle]')
 const steps=[...get('cycleSteps').children]
 const modelSteps=get('modelSteps')
 const groups=[steps]
 if(modelSteps){
  modelSteps.append(...steps.map(button=>button.cloneNode(true)))
  groups.push([...modelSteps.children])
 }
 const notes=[...get('sequence').querySelectorAll('li')]
 const slider=get('cycleTime')
 const move=(id,transform)=>get(id).setAttribute('transform',transform)
 let previous=-1
 function draw(value){
   const phase=window.dieselLab?window.dieselLab.state(value*1.8).phase:Math.min(3,Math.floor(value/100)),part=value/100-phase
   slider.value=value
   if(previous!==phase){
     previous=phase
     for(const group of groups)group.forEach((button,index)=>button.setAttribute('aria-pressed',index===phase))
     get('cycleNote').textContent=notes[phase].textContent
     slider.setAttribute('aria-valuetext',steps[phase].textContent)
   }
   const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:1})
   const measure=get('measurement')
   if(lab.dataset.cycle==='diesel'){
     window.dieselLab.draw(value)
     document.querySelectorAll('[data-crank]').forEach(input=>input.value=value)
   }else if(lab.dataset.cycle==='fridge'){
     measure.textContent=['گرفتن گرما • مایع به بخار تبدیل می‌شه','فشردن بخار • فشار و دما بالا می‌رن','پس دادن گرما • بخار به مایع تبدیل می‌شه','افت فشار • مخلوط مایع و بخار'][phase]
     const path=get('pipe'+phase)
     const point=path.getPointAtLength(part*path.getTotalLength())
     get('packet').setAttribute('cx',point.x)
     get('packet').setAttribute('cy',point.y)
   }else{
     const ticks=phase+Math.min(1,part*4)
     measure.textContent=fa(Math.floor(ticks))+' گام کامل • '+(part<.25?'رها شدن چرخ':'قفل تا ضربهٔ بعد')
     move('fork','rotate('+13*Math.cos(Math.PI*ticks)+' 217 123)')
     move('wheel','translate(154 123) rotate('+ticks*30+')')
     move('balanceWheel','translate(263 107) rotate('+Math.sin(value*Math.PI/100)*65+')')
     move('hand','rotate('+ticks*12+' 390 124)')
   }
 }
 const {seek,changeRate,attach}=lessonTimeline(slider,draw,()=>28/(window.dieselLab?.rate()||1))
 if(get('speedFactor'))get('speedFactor').onchange=changeRate
 if(modelSteps){
  const canvas=get('dCanvas')
  attach(document.querySelector('#modelTools [data-crank]'),canvas,canvas)
  for(const scrub of document.querySelectorAll('.dBar [data-crank]')){
   const bar=scrub.parentElement
   const stage=window.timelineStage(bar.previousElementSibling.querySelector('svg'),bar)
   attach(scrub,stage)
  }
 }
 for(const group of groups)group.forEach((button,index)=>button.onclick=()=>seek(index*100+50))
 const find=get('findStep')
 const answers=[...find.querySelectorAll('button')]
 answers.forEach((button,index)=>button.onclick=()=>{
   seek(index*100+50)
   answers.forEach(choice=>choice.setAttribute('aria-pressed',choice===button))
   const result=find.querySelector('[role=status]')
   result.textContent=(index===Number(find.dataset.target)?'درست پیداش کردی! ':'دوباره به مدل نگاه کن. ')+notes[index].textContent
 })
 find.hidden=false
 document.querySelector('.cycleTools').hidden=false
 draw(0)
})()
