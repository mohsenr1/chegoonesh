import {state,deck,compressedK} from './content/diesel/motion.mjs'
const el=id=>document.getElementById(id)
const n=x=>Math.round(x).toLocaleString('fa')
const attr=(id,key,v)=>el(id).setAttribute(key,v)
const shift=(id,y)=>attr(id,'transform','translate(0 '+y+')')
let current,renderModel
function draw(value){
 const s=current=state(value*1.8)
 const {phase,dx,pinY,wrist,crown,degrees,travel}=s
 shift('piston',crown)
 shift('inlet',s.intake)
 shift('outlet',s.exhaust)
 attr('crank','d','M240 224L'+(240+dx)+' '+pinY)
 attr('rod','d','M240 '+wrist+'L'+(240+dx)+' '+pinY)
 attr('fly','transform','rotate('+degrees+' 240 224)')
 attr('airMix','height',crown-deck)
 attr('airMix','fill',s.fire?'#ff8b38':['#54bee4','hsl('+(194-163*(1-travel))+' 85% 58%)','#ef8454','#98aabd'][phase])
 attr('fuel','opacity',s.spray?1:0)
 attr('burn','opacity',s.fire?1:0)
 attr('burn','transform','translate(240 68) scale(1 '+Math.min(.9,(crown-68)/21)+')')
 for(const [id,lift] of [['fresh',s.intake],['spent',s.exhaust]]){
  attr(id,'opacity',lift>.35?1:0)
  attr(id,'stroke-dashoffset',-degrees*.6)
 }
 const status=degrees===720?'دو دور کامل • آمادهٔ مکش بعدی':s.fire?(s.spray?'پاشش و سوختن':'سوختن'):s.spray?'پاشش سوخت':['ورود هوا','فشردن هوا','فشار گاز داغ','خروج گاز'][phase]
 el('measurement').textContent='میل‌لنگ '+n(degrees)+'° از ۷۲۰° • '+status
 el('cycleTime').setAttribute('aria-valuetext',el('measurement').textContent)
 el('valveState').textContent=s.intake>.001?'ورودی بازه':s.exhaust>.001?'خروجی بازه':'هر دو دریچه بسته‌ان'
 attr('shaftMark','transform','rotate('+degrees+' 83 63)')
 attr('camMark','transform','rotate('+degrees/2+' 253 63)')
 el('turns').textContent='میل‌لنگ '+(degrees/360).toLocaleString('fa',{maximumFractionDigits:2})+' دور • میل‌سوپاپ '+(degrees/720).toLocaleString('fa',{maximumFractionDigits:2})+' دور'
 for(const [i,offset] of [0,180,540,360].entries()){
  const cylinder=state((degrees+offset)%720)
  const y=43+56*cylinder.travel
  shift('bank'+i,y)
  attr('column'+i,'height',y-30)
  attr('column'+i,'fill',['#59c4ec','#f8ca67','#f57b49','#94aabb'][cylinder.phase])
  el('stroke'+i).textContent=['مکش','تراکم','توان','تخلیه'][cylinder.phase]
 }
 el('modelPhase').textContent=status+' • '+el('valveState').textContent
 renderModel?.(s)
}
window.dieselLab={draw,state,rate:()=>+el('speedFactor').value}
function compression(){
 const ratio=+el('ratio').value
 const h=144/ratio
 attr('compressed','height',h)
 shift('pressPlate',22+h)
 attr('pressStem','height',128-h)
 attr('compressed','fill','hsl('+(58-2.1*ratio)+' 90% 60%)')
 el('heatResult').textContent='حجم آخر، یک قسمت از '+n(ratio)+' قسمت اول • دمای پایانی حدود '+n(compressedK(ratio)-273.15)+' درجهٔ سانتی‌گراد'
 el('ratio').setAttribute('aria-valuetext',n(ratio)+' به یک')
}
el('ratio').oninput=compression
el('heatReset').onclick=()=>{el('ratio').value=16;compression()}
compression()
document.querySelectorAll('[data-dtools]').forEach(node=>node.hidden=false)
const seek=value=>{
 el('cycleTime').value=value
 el('cycleTime').dispatchEvent(new Event('input'))
}
document.querySelectorAll('[data-seek]').forEach(b=>b.onclick=()=>seek(+b.dataset.seek))
el('stepFrame').onclick=()=>seek(+el('cycleTime').value===400?0:+el('cycleTime').value+1)
el('speedFactor').onchange=()=>{if(el('cyclePlay').textContent==='مکث'){el('cyclePlay').click();el('cyclePlay').click()}}
for(const b of document.querySelectorAll('[data-replay]'))b.onclick=()=>{
 const play=el('cyclePlay')
 if(play.textContent==='مکث')play.click()
 else{if(+el('cycleTime').value===400)seek(0);play.click()}
}
new MutationObserver(()=>document.querySelectorAll('[data-replay]').forEach(b=>b.textContent=el('cyclePlay').textContent)).observe(el('cyclePlay'),{childList:true})
for(const scrub of document.querySelectorAll('[data-crank]'))scrub.oninput=()=>seek(+scrub.value)
const parts=[...document.querySelectorAll('[data-component]')]
for(const b of parts)b.onclick=()=>{
 parts.forEach(item=>item.setAttribute('aria-pressed',String(item===b)))
 el('partHint').textContent=b.dataset.component==='-1'?'حرکت پیستون رو تا چرخ طیار دنبال کن.':el('piece-'+b.dataset.component).querySelector('figcaption').textContent
 window.showDieselPart?.(+b.dataset.component)
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return
  observer.disconnect()
  const script=document.createElement('script')
  script.src='diesel-model.js'
  script.onload=()=>{
   renderModel=window.mountDiesel?.()
   if(renderModel){
    renderModel(current)
    el('engineStatic').hidden=true
    el('modelTools').hidden=false
    el('dCanvas').hidden=false
    window.dispatchEvent(new Event('resize'))
   }
  }
  document.head.append(script)
 },{rootMargin:'400px'})
 observer.observe(el('engineBench'))
}

let pumpFrame
function pumpDraw(t){
 const angle=t*Math.PI/180,dx=36*Math.sin(angle)
 attr('pumpBar','transform','translate('+dx+' 0)')
 attr('waterL','width',48+dx)
 attr('waterR','x',269+dx)
 attr('waterR','width',48-dx)
 const v=Math.cos(angle)
 attr('toLeft','opacity',v<-.001?1:0)
 attr('toRight','opacity',v>.001?1:0)
 el('pumpTime').value=t
 const text=v<-.001?'راست آب می‌گیره، چپ پس می‌ده.':v>.001?'چپ آب می‌گیره، راست پس می‌ده.':'میله جهتش رو عوض می‌کنه.'
 if(el('pumpNote').textContent!==text)el('pumpNote').textContent=text
}
function halt(){cancelAnimationFrame(pumpFrame);pumpFrame=null;el('pumpPlay').textContent='پخش پمپ'}
el('pumpPlay').onclick=()=>{
 if(pumpFrame)return halt()
 const start=performance.now()-(+el('pumpTime').value%360)*20
 el('pumpPlay').textContent='مکث'
 function tick(now){
  const t=Math.min(360,(now-start)/20)
  pumpDraw(t)
  if(t===360)halt()
  else pumpFrame=requestAnimationFrame(tick)
 }
 pumpFrame=requestAnimationFrame(tick)
}
el('pumpTime').oninput=e=>{halt();pumpDraw(+e.target.value)}
el('pumpBack').onclick=()=>{halt();pumpDraw(0)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()})
pumpDraw(0)

let camIndex=0
function showCam(index){
 camIndex=index
 for(let i=0;i<6;i++)attr('lobe'+i,'transform','rotate('+(index-i)*60+')')
 el('camRead').textContent='نوبت بادامک '+n(index%6+1)
}
el('nextCam').onclick=()=>showCam(camIndex+1)
el('firstCam').onclick=()=>showCam(0)
showCam(0)


document.querySelectorAll('[data-look]').forEach(button=>button.onclick=()=>{
 seek(+button.dataset.look)
 el('cycleTime').focus({preventScroll:true})
 el('experiment').scrollIntoView({block:'center'})
})
