(()=>{
 const root=document.querySelector('[data-study]')
 const select=root.querySelector('[data-select]'),bar=root.querySelector('[data-time]')
 const buttons=[...select.children],figures=[...root.querySelectorAll('figure:not(.lessonArt)')]
 const [play,slider,reset]=bar.children,report=root.querySelector('output')
 const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2})
 const id=root.dataset.study
 let index=0,frame
 function draw(t){
  slider.value=Math.round(t*1000)
  const part=name=>figures[index].querySelector('[data-part="'+name+'"]')
  const attr=(name,key,v)=>part(name).setAttribute(key,v)
  const turn=(name,degrees,center='')=>attr(name,'transform','rotate('+degrees+' '+center+')')
  let value=''
  if(id==='gear'){
   const teeth=[12,16,24][index],output=t*24/teeth
   turn('driveGear',360*t)
   turn('drivenGear',180/teeth-output*360)
   value='ورودی '+fa(t)+' دور • خروجی '+fa(output)+' دور در جهت مخالف'
  }else if(id==='train'){
   const seconds=t*(index?10:20),speed=20*(1-t)
   attr('brakePoint','cx',55+t*(index?150:300))
   attr('brakePoint','cy',50+120*t)
   value=fa(seconds)+' ثانیه • سرعت '+fa(speed)+' متر بر ثانیه • مسافت '+fa(seconds*(20+speed)/2)+' متر'
  }else if(id==='wind'){
   turn('windFan',720*t)
   turn('magnet',index?0:720*t)
   value='دور پره‌ها '+fa(2*t)+' • دور آهنربا '+fa(index?0:2*t)
  }else if(id==='light'){
   if(!index)attr('currentTrace','stroke-dashoffset',-23*14*t)
   value=index?'مدار بازه • جریان پایدار نداریم':'مدار بسته‌ست • از مثبت به منفی در مسیر بیرونی'
  }else if(id==='diesel'){
   const motion=window.dieselLab.state((index?360:0)+t*180),y=motion.crown
   attr('crossHead','transform','translate(0 '+y+')')
   attr('flowArrow','opacity',index||motion.intake>.35?1:0)
   attr('gasHeight','height',y-46)
   attr('valve','transform','translate(0 '+(motion.intake)+')')
   value='زاویهٔ میل‌لنگ از شروع چرخه '+fa((index?360:0)+180*t)+' درجه'
  }else if(id==='fridge'){
   figures[index].querySelectorAll('[data-energy]').forEach(n=>n.setAttribute('opacity',t>=[0,.33,.66][n.dataset.energy]?1:.14))
   value=t<.33?(index?'۳ واحد گرما از اتاق':'۳ واحد گرما از خوراکی‌ها'):t<.66?'۳ واحد گرما و ۱ واحد کار':index?'۴ واحد برگشت به اتاق • افزایش خالص ۱ واحد':'۴ واحد گرمای خروجی'
  }else if(id==='watch'){
   const beat=index?0:4*t,phase=beat%1
   const ticks=Math.floor(beat)+Math.min(1,phase*4)
   turn('escape',30*ticks)
   turn('beat',65*Math.sin(Math.PI*beat),'312 95')
   turn('pallet',index?0:13*Math.cos(Math.PI*ticks),'208 95')
   value=fa(Math.floor(ticks))+' گام کامل • '+(phase<.25&&!index&&t<1?'رها':'قفل')
  }
  slider.setAttribute('aria-valuetext',value)
  report.textContent=value
 }
 function stop(){cancelAnimationFrame(frame);frame=null;play.textContent='پخش'}
 function choose(i){
  stop()
  index=i
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);figures[j].hidden=j!==i})
  draw(0)
  bar.hidden=id==='watch'&&i===1||id==='light'&&i!==0
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i))
 slider.oninput=()=>{stop();draw(+slider.value/1000)}
 reset.onclick=()=>{stop();draw(0)}
 play.onclick=()=>{
  if(frame){stop();return}
  const elapsed=+slider.value===1000?0:+slider.value/1000
  const start=performance.now()
  play.textContent='مکث'
  function tick(now){
   const t=Math.min(1,elapsed+(now-start)/6500)
   draw(t)
   if(t<1)frame=requestAnimationFrame(tick)
   else stop()
  }
  frame=requestAnimationFrame(tick)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 choose(0)
 select.hidden=false
})()
