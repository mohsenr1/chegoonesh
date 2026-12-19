(()=>{
 const get=id=>document.getElementById(id)
 const lab=document.querySelector('[data-cycle]')
 const steps=[...get('cycleSteps').children]
 const notes=[...get('sequence').querySelectorAll('li')]
 const slider=get('cycleTime'),play=get('cyclePlay')
 const move=(id,transform)=>get(id).setAttribute('transform',transform)
 let frame,previous=-1
 function draw(value){
   const phase=Math.min(3,Math.floor(value/100)),part=value/100-phase
   slider.value=value
   if(previous!==phase){
     previous=phase
     steps.forEach((button,index)=>button.setAttribute('aria-pressed',index===phase))
     get('cycleNote').textContent=notes[phase].textContent
     slider.setAttribute('aria-valuetext',steps[phase].textContent)
   }
   const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:1})
   const measure=get('measurement')
   if(lab.dataset.cycle==='diesel'){
     measure.textContent='میل‌لنگ '+fa(value*1.8)+' درجه از ۷۲۰ درجه • '+['ورود هوا','فشرده شدن هوا','انبساط گاز داغ','خروج گاز'][phase]
     const angle=value*Math.PI/100
     const pinX=240+39*Math.sin(angle),pinY=224-39*Math.cos(angle)
     const piston=pinY-Math.sqrt(100**2-(pinX-240)**2)-13
     move('piston','translate(0 '+piston+')')
     get('crank').setAttribute('d','M240 224L'+pinX+' '+pinY)
     get('rod').setAttribute('d','M240 '+(piston+13)+'L'+pinX+' '+pinY)
     get('airMix').setAttribute('height',piston-54)
     get('airMix').setAttribute('fill',['#54bee4','hsl('+(192-160*part)+' 80% 60%)','#fc792e','#8f9cab'][phase])
     move('inlet','translate(0 '+(phase===0?12*Math.sin(part*Math.PI):0)+')')
     move('outlet','translate(0 '+(phase===3?12*Math.sin(part*Math.PI):0)+')')
     get('fuel').setAttribute('opacity',value>=192&&value<=218?1:0)
   }else if(lab.dataset.cycle==='fridge'){
     measure.textContent=['جذب گرما • تبخیر در فشار کم','ورود کار • افزایش فشار بخار','دفع گرما • تبدیل بخار به مایع','افت فشار • مخلوط مایع و بخار'][phase]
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
 function stop(){
   cancelAnimationFrame(frame)
   frame=null
   play.textContent=+slider.value===400?'پخش دوباره':'پخش'
 }
 function seek(value){draw(value);stop()}
 steps.forEach((button,index)=>button.onclick=()=>seek(index*100+50))
 slider.oninput=()=>seek(+slider.value)
 get('cycleReset').onclick=()=>seek(0)
 play.onclick=()=>{
   if(frame)return stop()
   const start=performance.now(),offset=+slider.value===400?0:+slider.value
   const still=matchMedia('(prefers-reduced-motion: reduce)').matches
   function advance(now){
     const value=Math.min(400,offset+Math.max(0,now-start)/28)
     draw(still&&value<400?Math.floor(value/100)*100+50:value)
     if(value<400)frame=requestAnimationFrame(advance)
     else stop()
   }
   advance(start)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 const find=get('findStep')
 const answers=[...find.querySelectorAll('button')]
 answers.forEach((button,index)=>button.onclick=()=>{
   seek(index*100+50)
   answers.forEach(choice=>choice.setAttribute('aria-pressed',choice===button))
   const result=find.querySelector('[role=status]')
   result.textContent=(index===Number(find.dataset.target)?'درست پیداش کردی! ':'دوباره به مدل نگاه کن. ')+notes[index].textContent
 })
 find.hidden=false
 get('cycleSteps').hidden=document.querySelector('.cycleTools').hidden=false
 draw(lab.dataset.cycle==='watch'?0:50)
})()
