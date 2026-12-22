// Visibility suspends the clock without overriding a learner’s pause or seek.
window.lessonTimeline=function(slider,draw,msPerUnit,view=slider.closest('.motionView'),canvas=null){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const max=Number(slider.max)
 const visible=new Set()
 const players=new Map()
 function running(view,on){
  view.toggleAttribute('data-running',on)
  players.get(view).toggleAttribute('data-timeline-playing',on)
 }
 let frame,mode='auto'
 function pause(){
  cancelAnimationFrame(frame)
  frame=null
  for(const player of visible)running(player,false)
 }
 function seek(value){
  mode='manual'
  pause()
  draw(value)
 }
 function start(){
  pause()
  const offset=Number(slider.value)%max
  // Some lessons show their final result only at exactly 100%.
  const unit=msPerUnit()
  const period=max*unit+Number(slider.dataset.endHold||0)
  const startTime=performance.now()-offset*unit
  for(const player of visible)running(player,true)
  function advance(now){
   const value=Math.min(max,(Math.max(0,now-startTime)%period)/unit)
   draw(value)
   frame=requestAnimationFrame(advance)
  }
  frame=requestAnimationFrame(advance)
 }
 function toggle(){
  mode=frame?'manual':'requested'
  sync()
 }
 function sync(){
  if(!visible.size||document.hidden||mode==='manual'||(reduced.matches&&mode!=='requested'))pause()
  else if(!frame)start()
 }
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',sync)
 function attach(slider,view,canvas){
  // The drawing and its track can be siblings, including the two Diesel views.
  let player=view
  while(!player.contains(slider))player=player.parentElement
  players.set(view,player)
  const controls=slider.closest('.cycleTools,.sceneOverlay')||slider
  controls.classList.add('timelineChrome')
  let hideTimer,touch
  player.addEventListener('pointerdown',event=>{
   touch=event.pointerType==='touch'&&event.isPrimary?[event.clientX,event.clientY]:null
  })
  player.addEventListener('pointermove',event=>{
   if(touch&&Math.hypot(event.clientX-touch[0],event.clientY-touch[1])>5)touch=null
  })
  player.addEventListener('pointercancel',()=>{touch=null})
  player.addEventListener('pointerup',event=>{
   if(!touch||!event.isPrimary)return
   touch=null
   clearTimeout(hideTimer)
   player.setAttribute('data-timeline-peek','')
   hideTimer=setTimeout(()=>player.removeAttribute('data-timeline-peek'),1800)
  })
  slider.classList.add('lessonTrack')
  slider.dir='rtl'
  if(slider.dataset.cuts)slider.style.setProperty('--track',window.chapterTrack(JSON.parse(slider.dataset.cuts)))
  slider.oninput=()=>seek(+slider.value)
  slider.onpointerdown=()=>{mode='manual';pause()}
  slider.onkeydown=e=>{
   if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)toggle()}
  }
  slider.setAttribute('aria-description','برای مکث یا ادامه، کلید فاصله رو بزن یا روی شکل بزن.')
  if(canvas){
   let tap
   canvas.addEventListener('pointerdown',e=>{tap=e.isPrimary&&!slider.closest('[hidden]')?[e.clientX,e.clientY]:null})
   canvas.addEventListener('pointermove',e=>{
    if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>5)tap=null
   })
   canvas.addEventListener('pointercancel',()=>{tap=null})
   canvas.addEventListener('pointerup',e=>{
    if(tap&&e.isPrimary&&!slider.closest('[hidden]'))toggle()
    tap=null
   })
  }else view.addEventListener('click',event=>{
   if(event.target.closest('svg')&&!slider.closest('[hidden]'))toggle()
  })
  new IntersectionObserver(entries=>{
   if(entries.at(-1).intersectionRatio>=.55){
    visible.add(view)
    if(frame)running(view,true)
   }else{
    visible.delete(view)
    running(view,false)
   }
   sync()
  },{threshold:.55}).observe(view)
 }
 attach(slider,view,canvas)
 return {
  seek,attach,
  stop(){mode='manual';pause()},
  restart(){
   pause()
   draw(canvas&&reduced.matches?max/2:0)
   mode='auto'
   sync()
  },
  changeRate(){if(frame)start()}
 }
}

window.chapterTrack=function(cuts){
 const stops=cuts.map(at=>{
  const left='calc('+at*100+'% - 2px)',right='calc('+at*100+'% + 2px)'
  return '#79d8ec '+left+',transparent '+left+' '+right+',#79d8ec '+right
 })
 return 'linear-gradient(to left,'+['#79d8ec',...stops,'#79d8ec'].join(',')+')'
}

// Keep captions and experiment settings outside the drawing's coordinate space.
window.timelineStage=function(art,controls){
 const stage=document.createElement('div')
 stage.className='timelineStage'
 art.before(stage)
 stage.append(art)
 if(controls)stage.append(controls)
 return stage
}
