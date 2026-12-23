(async()=>{
 const user=await window.accountReady
 const signed=!!user.current
 const ids=window.chegooneshTopics
 const session=new Set(user.leaves||[])
 const el=id=>document.getElementById(id)
 const has=id=>session.has(id)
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
   el('nextLeaf').href=next?.href||(remaining?window.lessonURL(remaining)+'#quiz':'#explore')
   el('nextLeaf').textContent=next?'چالش '+next.firstChild.textContent+' ←':remaining?'چالش بعدی':'همهٔ برگ‌ها رو گرفتی! مرور درس‌ها'
   if(signed)el('device').textContent='پیشرفتت توی حساب خودت ذخیره می‌شه.'
   if(user.offline)el('device').textContent='ارتباط با حساب قطع شده. پیشرفتت ذخیره نمی‌شه.'
 }
 const pending=new Set()
 async function earn(id,feedback){
   if(pending.has(id))return
   if(signed&&!has(id)){
     pending.add(id)
     feedback.textContent='در حال ثبت برگ…'
     try{await user.earn(id)}
     catch{feedback.textContent='پاسخ درسته، ولی برگ ذخیره نشد. ورود و اتصال رو بررسی کن و دوباره پاسخ بده.';return}
     finally{pending.delete(id)}
   }
   session.add(id)
   refresh()
   feedback.textContent=signed?'آفرین! برگ این درس توی حسابت ثبت شد.':user.earn?'پاسخ درسته! برای ذخیرهٔ برگ وارد حسابت شو و دوباره پاسخ بده.':'پاسخ درسته! این برگ فقط تا وقتی صفحه بازه می‌مونه.'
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
     earn(id,feedback)
   })
 }
 window.addEventListener('pageshow',refresh)
 if(el('answers')){
   const show=()=>{
     el('tree').classList.add('done')
     el('myLeaf').hidden=false
     el('progress').textContent='برگ دوربین • چالش عکاسی رو حل کردم.'
   }
   if(has('camera'))show()
   if(signed)el('save').textContent=has('camera')?'برگ توی حسابت ثبت شده.':'با پاسخ درست، برگ توی حسابت ثبت می‌شه.'
   window.addEventListener('leaf',async()=>{
     await earn('camera',el('save'))
     if(has('camera'))show()
   })
   el('answers').hidden=false
 }
 refresh()
 const lab=document.querySelector('[data-machine]')
 if(!lab)return
 const btns=[...lab.querySelectorAll('button')]
 const attr=(name,param,val)=>el(name).setAttribute(param,val)
 const move=(name,val)=>attr(name,'transform',val)
 const name=lab.dataset.machine
 const time=lab.querySelector('.machineTime')
 const status=lab.querySelector('[role=status]')
 const fa=n=>n.toLocaleString('fa',{maximumFractionDigits:1})
 const positions=name==='gear'?[0,250,500,1000]:[0,500]
 let selected=-1
 function select(i){
   if(selected===i)return
   selected=i
   choice.value=String(i)
   status.textContent=btns[i].dataset.out
 }
 function draw(value){
   time.value=Math.round(value)
   const t=value/1000
   if(name==='gear'){
     const angle=t*360
     move('big','translate(180 135) rotate('+angle+')')
     move('little','translate(324 135) rotate('+(-angle*2)+')')
     const label=fa(angle)+' درجه • '+fa(2*angle)+' درجه در جهت مخالف'
     time.setAttribute('aria-valuetext',label)
     const mark=positions.indexOf(+time.value)
     if(mark>=0)select(mark)
     else if(selected!==-1){
       selected=-1
       choice.value=''
       status.textContent='چرخ کوچیک دو برابر چرخ بزرگ می‌چرخه و جهت چرخشش برعکسه.'
     }
   }else if(name==='wind'){
     move('rotor','translate(238 118) rotate('+360*t+')')
     attr('lamp','fill',['#56697f','#d69c48','#ffef73'][selected])
     time.setAttribute('aria-valuetext',fa(360*t)+' درجه')
   }else if(name==='train'){
     // Hold the final distance for one second before the next braking run.
     const duration=1.8*(selected+1)
     const k=Math.min(1,t*(duration+1)/duration)
     const distance=[50,200,450][selected]*(2*k-k*k)
     move('carriage','translate('+(60+distance*.82)+' 0)')
     const label=fa(10*(selected+1)*(1-k))+' متر بر ثانیه • '+fa(distance)+' متر'
     el('braking').textContent=label
     time.setAttribute('aria-valuetext',label)
   }else if(name==='light'){
     const closed=t>=.5&&t<1
     select(closed?1:0)
     attr('switchArm','d',closed?'M180 70L280 70':'M180 70L267 20')
     attr('lamp','fill',closed?'#ffe777':'#62748c')
     time.setAttribute('aria-valuetext',btns[selected].textContent)
   }
 }
 const duration=()=>name==='wind'?3/Math.max(1,selected):name==='train'?1.8*(selected+1)+1:8
 if(name==='gear'){time.dataset.cuts='[0.25,0.5]';time.dataset.endHold='1200'}
 if(name==='light')time.dataset.cuts='[0.5]'
 const diagram=lab.querySelector('svg')
 window.timelineStage(diagram,time)
 const clock=window.lessonTimeline(time,draw,duration,diagram)
 time.hidden=lab.querySelector('.controls').hidden=false
 const choice=window.lessonChoice(btns,'حالت',i=>{
   if(i<0)return clock.restart()
   if(name==='gear'||name==='light')return clock.seek(positions[i])
   select(i)
   time.hidden=name==='wind'&&i===0
   if(time.hidden)clock.seek(0)
   else clock.restart()
 },name==='gear'?'چرخش پیوسته':null)
 select(name==='wind'?1:0)
 draw(0)
})()
