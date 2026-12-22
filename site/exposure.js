(()=>{
 const id=name=>document.getElementById(name)
 const shutters=[...document.querySelectorAll('[data-n]')]
 const apertures=[...id('stops').children]
 const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:3})
 const time=id('curtainTime')

 const clamp=n=>Math.min(1,Math.max(0,n))
 function render(){
  const aperture=id('pupilChoice').selectedIndex
  const speed=id('timeChoice').selectedIndex
  const duration=1000/[30,125,1000][speed],travel=4
  const elapsed=time.value/1000*(duration+travel)
  const open=clamp(elapsed/travel),close=clamp((elapsed-duration)/travel)
  const radius=1/(2**aperture),dose=radius**2*duration*30/1000
  id('opening').setAttribute('y',38+136*open)
  id('opening').setAttribute('height',136*(1-open))
  id('closing').setAttribute('height',136*close)
  id('pupil').setAttribute('r',38*radius)
  id('dose').setAttribute('width',142*dose)
  id('rowState').textContent=open<.5?'هنوز بسته‌ست':close<.5?'ردیف میانی نور می‌گیره':'نورگیری ردیف تموم شد'
  time.setAttribute('aria-valuetext',fa(elapsed)+' میلی‌ثانیه، '+id('rowState').textContent)
  const report='نسبت به f/2 و ۱/۳۰ ثانیه، نور هر ردیف '+fa(100*dose)+'٪ و طول رد دوچرخه '+fa(3*duration)+'٪ شده. '+(duration<travel?'دو پرده با هم حرکت می‌کنن. به شکاف نگاه کن.':'برای مدتی تمام حسگر بازه.')
  if(id('doseResult').textContent!==report)id('doseResult').textContent=report
  window.dispatchEvent(new CustomEvent('cameraExposure',{detail:{open,close,radius}}))
 }
 const diagram=id('opening').closest('svg')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)time.value=0
 const stage=window.timelineStage(diagram,time)
 const timeline=window.lessonTimeline(time,value=>{
  time.value=Math.round(value)
  render()
 },()=>6,stage)
 function refresh(){timeline.seek(500)}
 for(const [select,buttons] of [[id('pupilChoice'),apertures],[id('timeChoice'),shutters]]){
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{select.selectedIndex=i;refresh()}))
  select.onchange=()=>buttons[select.selectedIndex].click()
 }
 id('curtainReset').onclick=()=>{apertures[0].click();shutters[0].click();time.value=0;render()}
 id('curtainTools').hidden=false
 window.addEventListener('cameraReady',render)
 window.addEventListener('shutterPosition',event=>timeline.seek(event.detail))
 render()
})()
