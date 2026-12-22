import {roomState} from './room.mjs'
import {pump} from './pump.mjs'
const panel=document.querySelector('#crank')
const [play,reset]=panel.querySelectorAll('button')
const slider=panel.querySelector('input')
const buttons=document.querySelectorAll('[data-angle]')
let frame
function draw(angle){
 const state=pump(angle)
 slider.value=angle
 slider.setAttribute('aria-valuetext',angle.toLocaleString('fa')+' درجه، '+state.label)
 panel.querySelector('svg').innerHTML=state.art
 buttons.forEach((button,index)=>button.setAttribute('aria-pressed',state.stage===index))
 document.querySelector('#pumpNote').textContent=slider.getAttribute('aria-valuetext')
}
function stop(){
 cancelAnimationFrame(frame)
 frame=null
 play.textContent=+slider.value===360?'دوباره':'پخش'
}
function seek(angle){draw(angle);stop()}
buttons.forEach(button=>button.onclick=()=>seek(+button.dataset.angle))
slider.oninput=()=>seek(+slider.value)
reset.onclick=()=>seek(0)
play.onclick=()=>{
 if(frame)return stop()
 const start=performance.now(),offset=+slider.value%360
 play.textContent='مکث'
 function advance(now){
  const angle=Math.min(360,offset+Math.max(0,Math.floor((now-start)/40)))
  if(angle!==+slider.value)draw(angle)
  if(angle===360)stop()
  else frame=requestAnimationFrame(advance)
 }
 frame=requestAnimationFrame(advance)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(panel)
panel.querySelector('.cycleTools').hidden=document.querySelector('#pumpStops').hidden=false
seek(0)
for(const lab of document.querySelectorAll('#iceLab, #contactLab')){
 const views=lab.querySelectorAll('figure')
 const choices=lab.querySelectorAll('button')
 function show(index){
  views.forEach((figure,item)=>figure.hidden=item!==index)
  choices.forEach((button,item)=>button.setAttribute('aria-pressed',item===index))
 }
 choices.forEach((button,index)=>button.onclick=()=>show(index))
 choices[0].parentElement.hidden=false
 show(0)
}
const controls=document.querySelector('#roomControls')
const [running,off,rewind]=controls.querySelectorAll('button')
const time=controls.querySelector('input')
const doors=[...document.querySelectorAll('#doorChoices button')]
const match=document.querySelector('#matchPower input')
match.onchange=()=>compareRoom(true)
let closed=false
document.querySelector('#doorChoices').hidden=false
doors.forEach((b,i)=>b.onclick=()=>{closed=i===1;match.checked=false;compareRoom(running.getAttribute('aria-pressed')==='true')})
function compareRoom(on){
 match.parentElement.hidden=!closed||!on
 if(!on)match.checked=false
 const state=roomState(+time.value,on,false,closed,match.checked)
 doors.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(closed))))
 document.querySelector('#doorTitle').textContent=closed?'یخچالِ دربسته':'یخچالِ درباز'
 const fa=x=>x.toLocaleString('fa',{maximumFractionDigits:2})
 const duty=match.checked?'برای مقایسه فرض کن از دیوارهٔ یخچال دو برابر گرما وارد می‌شه و موتور یکسره کار می‌کنه.':closed?'با درِ بسته موتور نصف زمان کار می‌کنه.':'با درِ باز موتور یکسره کار می‌کنه.'
 const gain=+time.value?'اتاق یخچال '+fa(state.temperature-24)+' درجه گرم‌تر شد. اتاق کولر '+fa(24-roomState(+time.value,true,true).temperature)+' درجه خنک‌تر شد.':'هنوز زمانی نگذشته. هر دو اتاق ۲۴ درجه‌ان.'
 document.querySelector('#roomBalance').textContent=on?duty+' '+gain:'هر دو خاموشن. چون توی مدل هیچ گرمای دیگه‌ای وارد یا خارج نمی‌شه، دمای هر دو اتاق همون ۲۴ درجه می‌مونه.'
 document.querySelector('#heatCount').textContent=on?'یخچال به‌طور میانگین '+fa(state.absorbed)+' وات گرما از اتاق می‌گیره و '+fa(state.returned)+' وات پس می‌ده. فرقشون '+fa(state.net)+' واته، درست به اندازهٔ برق مصرفی موتور.':''
 running.setAttribute('aria-pressed',on)
 off.setAttribute('aria-pressed',!on)
 const ac=roomState(+time.value,on,true)
 document.querySelector('#acPlot').innerHTML=ac.art
 document.querySelector('#acReading').textContent=ac.summary
 time.setAttribute('aria-valuetext','یخچال '+state.summary+'، کولر '+ac.summary)
 document.querySelector('#roomPlot').innerHTML=state.art
 document.querySelector('#roomReading').textContent=state.summary
}
running.onclick=()=>compareRoom(true)
off.onclick=()=>compareRoom(false)
time.oninput=()=>compareRoom(running.getAttribute('aria-pressed')==='true')
rewind.onclick=()=>{closed=false;match.checked=false;time.value=0;compareRoom(true)}
controls.hidden=false
rewind.onclick()
