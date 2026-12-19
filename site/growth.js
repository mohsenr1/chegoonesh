(async()=>{
 const user=await window.accountReady
 const signed=!!user.current
 const ids=window.chegooneshTopics
 const key=id=>id==='camera'?'chegoonesh.camera.focus.v1':'chegoonesh.'+id+'.v1'
 const session=new Set(user.leaves||[])
 const el=id=>document.getElementById(id)
 let unavailable=!!user.offline
 function has(id){
   if(signed||user.offline)return session.has(id)
   try{return session.has(id)||localStorage.getItem(key(id))==='leaf'||(id==='camera'&&localStorage.getItem('chegoonesh.camera.motion.v1')==='leaf')}catch{unavailable=true;return session.has(id)}
 }
 function refresh(){
   const count=ids.filter(has).length
   el('count').textContent=count.toLocaleString('fa')
   if(!el('growth'))return
   let next
   for(const link of document.querySelectorAll("[data-achievement]")){
     const id=link.dataset.achievement
     const known=has(id)
     document.querySelector('[data-leaf="'+id+'"]').classList.toggle('earned',known)
     document.querySelector('[data-topic="'+id+'"]').classList.toggle('known',known)
     link.querySelector('span').textContent=known?'برگ گرفتی ✓':'کشف کن'
     if(!known&&!next)next=link
   }
   el('growth').value=count
   el('gardenGreeting').textContent=count===ids.length?'همهٔ شاخه‌ها شکوفه دادن!':count?'باغت داره شکوفه می‌ده!':'باغت منتظر اولین برگه!'
   el('stat').textContent=count.toLocaleString('fa')+' برگ از '+ids.length.toLocaleString('fa')
   const remaining=ids.find(id=>!has(id))
   el('nextLeaf').href=next?.href||(remaining?remaining+'.html#quiz':'#explore')
   el('nextLeaf').textContent=next?'چالش '+next.firstChild.textContent+' ←':remaining?'چالش بعدی':'همهٔ برگ‌ها رو گرفتی! مرور درس‌ها'
   if(signed)el('device').textContent='پیشرفتت توی حساب خودت ذخیره می‌شه.'
   if(unavailable)el('device').textContent='مرورگر اجازهٔ ذخیرهٔ پیشرفت رو نداده.'
 }
 function earn(id,feedback){
   if(!has(id))try{sessionStorage.setItem('chegoonesh.bloom.'+(user.current||'guest'),id)}catch{}
   session.add(id)
   refresh()
   const warn=()=>{feedback.textContent='پاسخ درسته! برگ فقط تا وقتی این صفحه بازه می‌مونه. اتصال یا حساب رو بررسی کن.'}
   if(signed){
     user.earn(id).catch(warn)
   }else if(user.offline)warn()
   else try{localStorage.setItem(key(id),'leaf')}catch{unavailable=true;warn()}
 }
 const challenge=document.querySelector('[data-challenge]')
 if(challenge){
   const id=challenge.dataset.challenge
   const feedback=challenge.querySelector('[role=status]')
   if(has(id))feedback.textContent='برگ این درس رو گرفتی!'
   challenge.querySelector('.responses').hidden=false
   challenge.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
     const correct=i===Number(challenge.dataset.solution)
     challenge.querySelector('.reason').hidden=!correct
     if(!correct){feedback.textContent=challenge.dataset.hint||'یک بار دیگه آزمایش کن و جواب دیگه رو امتحان کن.';return}
     feedback.textContent='آفرین! برگ این درس رو گرفتی.'
     earn(id,feedback)
   })
 }
 window.addEventListener('storage',refresh)
 window.addEventListener('pageshow',refresh)
 if(el('answers')){
   const show=()=>{
     el('tree').classList.add('done')
     el('myLeaf').hidden=false
     el('progress').textContent='برگ دوربین • چالش عکاسی رو حل کردم.'
   }
   if(has('camera'))show()
   if(signed)el('save').textContent='ذخیره در حساب من'
   window.addEventListener('leaf',()=>{show();earn('camera',el('save'))})
   el('answers').hidden=false
 }
 refresh()
 const lab=document.querySelector('[data-machine]')
 if(!lab)return
 const btns=[...lab.querySelectorAll('button')]
 const attr=(name,param,val)=>el(name).setAttribute(param,val)
 const move=(name,val)=>attr(name,'transform',val)
 let last=0,frame,angle=0
 const pause=document.createElement('button')
 if(lab.dataset.machine==='wind'){
   lab.querySelector('.controls').after(pause)
   pause.onclick=()=>{if(frame){cancelAnimationFrame(frame);frame=null;pause.textContent='ادامه'}else animate(last,true)}
 }
 function animate(i,resume=false){
   cancelAnimationFrame(frame)
   const name=lab.dataset.machine
   const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:name==='wind'?2800:name==='train'?900*(i+1):950
   const start=performance.now(),from=last,origin=angle
   if(name==='wind'){
     pause.hidden=!i
     pause.textContent='مکث'
     last=i
   }
   function step(now){
     const k=duration?Math.min(1,Math.max(0,(now-start)/duration)):1
     const v=from+(i-from)*k
     if(name==='gear'){
       angle=origin*(1-k)+[0,90,180,360][i]*k
       move('big','translate(180 135) rotate('+angle+')')
       move('little','translate(324 135) rotate('+(-angle*2)+')')
     }
     if(name==='wind'){
       angle=(origin+i*(now-start)*.12)%360
       move('rotor','translate(238 118) rotate('+angle+')')
       attr('lamp','fill',['#56697f','#d69c48','#ffef73'][i])
     }
     if(name==='train'){
       const distance=[50,200,450][i]*(2*k-k*k)
       move('carriage','translate('+(60+distance*.82)+' 0)')
       const fa=n=>n.toLocaleString('fa',{maximumFractionDigits:1})
       document.getElementById('braking').textContent=fa(10*(i+1)*(1-k))+' متر بر ثانیه • '+fa(distance)+' متر'
     }
     if(name==='flight'){
       move('plane','translate(0 '+(1-v)*15+')')
       attr('lift','d','M240 110V'+(70-v*30))
       move('tip','translate(0 '+(1-v)*30+')')
     }
     if(name==='light'){
       attr('switchArm','d','M180 70L'+(267+v*13)+' '+(20+50*v))
       attr('lamp','fill',v>.99?'#ffe777':'#62748c')
     }
     if(name==='wind'?i&&(duration||resume):k<1)frame=requestAnimationFrame(step)
     else{frame=null;pause.textContent='پخش'}
   }
   step(start);last=i
 }
 lab.querySelector('.controls').hidden=false
 btns.forEach((b,i)=>b.onclick=()=>{
   btns.forEach(x=>x.setAttribute('aria-pressed',x===b))
   lab.querySelector('[role=status]').textContent=b.dataset.out
   animate(i)
 })
 btns[0].click()
})()
