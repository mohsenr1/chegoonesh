import * as Three from 'three'
import {makePlane} from './flight-fleet.mjs'
import {aircraft as fleet} from './fleet-data.mjs'

const tau=Math.PI*2, gold=0xffa339, aqua=0x52e6ee, pearl=0xf5f5e7, ink=0x224567
const sphere=new Three.SphereGeometry(1,20,12), cube=new Three.BoxGeometry()
const paints=new Map()
function put(parent,node,left=0,up=0,depth=0){
 parent.add(node)
 node.position.set(left,up,depth)
 return node
}
function shape(parent,geometry,color,left,up,depth){
 if(!paints.has(color))paints.set(color,new Three.MeshStandardMaterial({color,side:Three.DoubleSide,roughness:.48,metalness:.14}))
 if(geometry!==sphere&&geometry!==cube)geometry.userData.local=true
 return put(parent,new Three.Mesh(geometry,paints.get(color)),left,up,depth)
}
function scaled(parent,geometry,color,left,up,depth,width,height,length){
 const mesh=shape(parent,geometry,color,left,up,depth)
 mesh.scale.set(width,height,length)
 return mesh
}
const ball=(...args)=>scaled(args[0],sphere,...args.slice(1))
const box=(...args)=>scaled(args[0],cube,...args.slice(1))
function disc(parent,color,left,radius,length){
 const cylinder=shape(parent,new Three.CylinderGeometry(radius,radius,length,36),color,left,0,0)
 cylinder.rotation.z=Math.PI/2
 return cylinder
}
function ring(parent,color,radius,thickness){
 return shape(parent,new Three.TorusGeometry(radius,thickness,8,64),color,0,0,0)
}
function aircraft(source,parent,size){
 const clone=put(parent,source.model.clone())
 const copies=new Map()
 function pair(base,copy){
  copies.set(base,copy)
  base.children.forEach((child,index)=>pair(child,copy.children[index]))
 }
 pair(source.model,clone)
 clone.scale.setScalar(size)
 clone.rotation.set(0,0,0)
 clone.position.set(0,0,0)
 clone.children.forEach(part=>{part.visible=true;part.position.set(0,0,0)})
 const spinner=copies.get(source.spinner)
 const rudder=copies.get(source.rudder)
 return (time,mode)=>{
  const amount=Math.sin(Math.PI*time)
  spinner.rotation.x=time*tau*5
  const bank=mode===1||mode===5?amount*.52:0
  clone.rotation.set(bank,mode===3?-amount*.52:0,mode===2?amount*.32:0)
  rudder.rotation.y=mode===3?.42*amount:0
  for(const surface of source.moving){
   copies.get(surface.a).rotation.z=-surface.side*bank
   copies.get(surface.elevator).rotation.z=mode===2?-.55*amount:0
   copies.get(surface.flap).rotation.z=mode===4?.8*amount:0
  }
 }
}

export function startLabs(source){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let renderer
 for(const panel of document.querySelectorAll('.airExperiment')){
  const id=panel.closest('section').id
  const tabs=[...panel.querySelectorAll('[role=group] button')]
  const deck=document.createElement('div')
  deck.className='flightDeck'
  deck.hidden=true
  deck.innerHTML='<canvas tabindex="0" role="img"></canvas><div class="flightBar"><button>پخش</button><input type="range" min="0" max="1000" dir="ltr" aria-label="زمان آزمایش"><button>از اول</button><button>نمای شکل</button></div><small>برای چرخاندن مدل، روی تصویر بکش یا از کلیدهای جهت‌دار استفاده کن.</small>'
  panel.firstElementChild.after(deck)
  const speed=document.createElement('select')
  speed.setAttribute('aria-label','سرعت نمایش')
  speed.add(new Option('آهسته','0.35'))
  speed.add(new Option('عادی','1',true,true))
  speed.add(new Option('تند','1.6'))
  deck.querySelector('.flightBar').append(speed)
  const canvas=deck.querySelector('canvas')
  const context=canvas.getContext('2d')
  const [play,reset,toggle]=deck.querySelectorAll('button')
  const slider=deck.querySelector('input')
  const scene=new Three.Scene()
  scene.add(new Three.HemisphereLight(0xfffaff,0x9dc2fa,1.8))
  put(scene,new Three.DirectionalLight(0xffedc9,2.3),-4,8,5)
  put(scene,new Three.DirectionalLight(0x78ddff,2),4,2,-6)
  const camera=new Three.OrthographicCamera(-6,6,3.2,-3.2,.1,80)
  camera.position.z=25
  let mode=0,view,update,visible=false,flat=false,running=!reduced.matches
  let yaw=0,pitch=0,time=.5,frame,previous
  function rebuild(){
   if(view){
    scene.remove(view)
    view.traverse(node=>{if(node.geometry?.userData.local)node.geometry.dispose()})
   }
   view=put(scene,new Three.Group())
   update=makeScene(id,mode,view,source)
   canvas.setAttribute('aria-label',tabs[mode].textContent+'، نمای سه‌بعدی قابل چرخش')
  }
  function draw(){
   if(!visible||flat)return
   if(!renderer){
    renderer=new Three.WebGLRenderer({alpha:true,antialias:true})
    renderer.setSize(900,480,false)
   }
   if(!view)rebuild()
   view.rotation.set(pitch,yaw,0)
   update(time)
   renderer.render(scene,camera)
   context.clearRect(0,0,900,480)
   context.drawImage(renderer.domElement,0,0)
   slider.value=Math.round(time*1000)
   deck.hidden=false
   panel.classList.add('inFlight')
  }
  function loop(now){
   if(previous)time=(time+Number(speed.value)*Math.min(now-previous,100)/6500)%1
   previous=now
   draw()
   frame=requestAnimationFrame(loop)
  }
  function refresh(){
   cancelAnimationFrame(frame)
   previous=0
   play.textContent=running?'مکث':'پخش'
   if(!visible||flat)return
   draw()
   if(running)frame=requestAnimationFrame(loop)
  }
  canvas.width=900
  canvas.height=480
  tabs.forEach((button,index)=>button.addEventListener('click',()=>{
   mode=index
   time=reduced.matches?.5:.08
   yaw=pitch=0
   if(view)rebuild()
   refresh()
  }))
  play.onclick=()=>{running=!running;refresh()}
  reset.onclick=()=>{yaw=pitch=time=0;speed.value='1';running=false;refresh()}
  slider.oninput=()=>{time=slider.value/1000;running=false;refresh()}
  toggle.onclick=()=>{
   flat=!flat
   speed.hidden=flat
   deck.classList.toggle('flat',flat)
   panel.classList.toggle('inFlight',!flat)
   toggle.textContent=flat?'نمای سه‌بعدی':'نمای شکل'
   refresh()
  }
  function rotate(horizontal,vertical){
   yaw+=horizontal
   pitch=Three.MathUtils.clamp(pitch+vertical,-1.45,1.45)
   draw()
  }
  canvas.onpointerdown=event=>canvas.setPointerCapture(event.pointerId)
  canvas.onpointermove=event=>{
   if(canvas.hasPointerCapture(event.pointerId))rotate(event.movementX*.012,event.movementY*.012)
  }
  canvas.onkeydown=event=>{
   const offset={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]}[event.key]
   if(offset){event.preventDefault();rotate(...offset)}
  }
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   refresh()
  }).observe(panel)
 }
}

function makeScene(id,mode,view,source){
 const root=put(view,new Three.Group())
 const cycle=time=>Math.sin(Math.PI*time)
 if(id==='controls'){
  root.rotation.y=mode===2?-.28:mode===3?-.7:1.43
  root.rotation.x=mode===3?1.12:.26
  const pose=aircraft(source,root,.82)
  box(view,aqua,0,-.1,-6,11,.025,.03)
  return time=>pose(time,mode)
 }
 if(id==='power'){
  root.rotation.set(.15,.48,0)
  const rotor=put(root,new Three.Group(),-2.6)
  const blades=mode===2?18:3
  for(let index=0;index<blades;index++){
   const arm=put(rotor,new Three.Group())
   arm.rotation.x=index*tau/blades
   const blade=ball(arm,index%2?0x77c8e0:pearl,0,1.08,0,.16,.94,mode===2?.18:.23)
   blade.rotation.y=.54
   if(mode!==2)ball(arm,gold,0,1.86,0,.14,.19,.13)
  }
  disc(rotor,ink,0,.44,.61)
  ball(rotor,gold,-.34,0,0,.45,.39,.39)
  disc(root,gold,0,.12,5.8)
  if(mode===2){
   const lip=ring(root,0x82b6d1,2.12,.15)
   lip.rotation.y=Math.PI/2
   lip.position.x=-2.63
  }
  const pistons=[]
  const wheels=[]
  if(!mode){
   box(root,ink,.68,-.54,0,4.25,.92,1.3)
   for(let index=0;index<4;index++){
    const left=index-.85
    const piston=put(root,new Three.Group(),left)
    const rod=box(root,pearl,left,0,.42,.115,.85,.13)
    const crank=ball(root,gold,left,0,.42,.148,.148,.13)
    const web=box(root,0x658da6,left,0,.32,.18,.29,.16)
    pistons.push({piston,rod,crank,web})
    for(let rib=0;rib<5;rib++)box(root,0x507c9b,left,.56+rib*.21,-.32,.92,.1,.81)
    box(piston,gold,0,.35,.29,.68,.42,.69)
    ball(piston,ink,0,.32,.65,.076,.076,.04)
   }
  }else{
   for(let index=0;index<9;index++){
    const radius=index<5?1.08-index*.1:.7+(index-5)*.09
    const wheel=disc(root,index<5?0x3383ae:0xec6631,index*.43-1.65,radius*.69,.32)
    for(let blade=0;blade<12;blade++){
     const angle=tau*blade/12
     const fin=box(wheel,index<5?0xb6e6f4:gold,radius*.81*Math.cos(angle),0,radius*.81*Math.sin(angle),radius*.55,.13,.09)
     fin.rotation.y=-angle
    }
    wheels.push(wheel)
   }
   disc(root,ink,2.65,.69,1)
  }
  const flow=Array.from({length:34},(_,index)=>ball(root,aqua,0,1.39*Math.cos(index*2.4),1.39*Math.sin(index*2.4),.22,.036,.036))
  return time=>{
   rotor.rotation.x=time*tau*3
   wheels.forEach(wheel=>wheel.rotation.y=time*tau*3)
   pistons.forEach(({piston,rod,crank,web},index)=>{
    const angle=time*tau*3+([1,2].includes(index)?Math.PI:0)
    const height=.29*Math.cos(angle),depth=.29*Math.sin(angle)
    const rise=Math.sqrt(.85**2-depth**2)
    crank.position.set(index-.85,height,depth+.38)
    web.position.set(index-.85,height/2,depth/2+.38)
    web.rotation.x=angle
    piston.position.y=height+rise-.32
    rod.position.set(index-.85,height+rise/2,.38+depth/2)
    rod.rotation.x=Math.atan2(-depth,rise)
   })
   flow.forEach((dot,index)=>dot.position.x=((time*2+index/34)%1-.5)*10)
  }
 }
 if(id==='paper-flight'){
  const dart=put(root,new Three.Group())
  for(const side of [-1,1]){
   for(const [edge,color] of [[1.8,pearl],[0,gold]]){
    const geometry=new Three.BufferGeometry()
    geometry.userData.local=true
    geometry.setAttribute('position',new Three.Float32BufferAttribute([2,0,0,-1.35,0,side*.18,-1.65,edge?.24:-.65,edge*side],3))
    geometry.computeVertexNormals()
    shape(dart,geometry,color,0,0,0)
   }
  }
  for(let index=0;index<25;index++)ball(root,aqua,index*.4-4.8,1.8-index*.15,-.2,.044,.044,.044)
  for(let index=0;index<10;index++)box(root,ink,index-4.5,-2.97,-1,.9,.15+(index*7%5)*.23,1)
  return time=>{
   const step=(mode+time)/3
   dart.position.set(step*7-3.5,1.31-step*2.62,0)
   dart.rotation.set(.48+.19*cycle(time),-.28,-.25)
  }
 }
 if(id==='temperature'){
  root.rotation.set(.19,-.39,0)
  const wing=put(root,new Three.Group(),0,-.36)
  const profile=new Three.Shape()
  profile.moveTo(-2.25,0)
  profile.bezierCurveTo(-2.21,.64,-.14,.49,2.25,-.08)
  profile.bezierCurveTo(.28,-.05,-2.17,-.43,-2.25,0)
  shape(wing,new Three.ExtrudeGeometry(profile,{depth:3.36,bevelEnabled:false}),pearl,0,0,-1.68)
  if(mode===4)for(let index=0;index<26;index++)ball(wing,0x97ecff,-2.15,.21,index/10-1.3,.22,.15+.14*Math.sin(index*12),.16)
  const lift=put(root,new Three.Group(),0,.03)
  box(lift,gold,0,.9,0,.11,1.8,.11)
  const head=shape(lift,new Three.ConeGeometry(.25,.48,16),gold,0,1.96,0)
  head.geometry.userData.local=true
  lift.scale.y=[1,.935,1,1.075,0][mode]
  const particles=Array.from({length:[108,101,101,116,116][mode]},()=>ball(root,aqua,0,0,0,.122,.032,.032))
  return time=>particles.forEach((dot,index)=>{
   const left=((time*(mode===2?1.034:1)+index*.618)%1-.5)*10
   const upper=index%2===0
   const height=(upper?.29:-1.04)+(index%7)*.13*(upper?1:-1)
   const ripple=mode===4&&upper&&left>-2?.36*Math.sin(4*left-time*tau*4)+.36:0
   dot.position.set(left,height+ripple-.23*Math.tanh(left)+(upper?.18:-.18)*Math.exp(-left*left),index%5*.62-1.24)
  })
 }

 if(id==='fleet'){
  const pair=mode===2?[0,3]:[1,2]
  const unit=4.75/fleet[pair[1]][2]
  const propellers=[]
  pair.forEach((type,index)=>{
   const [,length,span]=fleet[type]
   const {body,props}=makePlane(type)
   propellers.push(...props)
   const plane=put(root,new Three.Group(),index?2.77:-2.77)
   plane.scale.setScalar(unit)
   plane.add(body)
   if(mode===0)box(plane,gold,-span*.54,0,0,.045/unit,.045/unit,length)
   else box(plane,gold,0,0,-length*.55,span,.045/unit,.045/unit)
  })
  box(root,aqua,-2.77,0,2.63,10*unit,.05,.05)
  return time=>{
   root.rotation.x=.92+(Math.PI/2-.92)*cycle(time)
   propellers.forEach(prop=>prop.rotation.z=time*tau*4)
  }
 }
 if(id==='radar'){
  root.rotation.x=.65
  const station=put(root,new Three.Group(),-4,0,0)
  box(station,pearl,0,-.44,0,.36,.86,.36)
  ball(station,gold,0,0,0,.21,.73,.73)
  const target=mode===1?4:0
  const pulse=ring(root,aqua,.73,.052)
  pulse.rotation.y=Math.PI/2
  if(mode<4){
   const mount=put(root,new Three.Group(),target,0,0)
   aircraft(source,mount,.29)(0,0)
  }else{
   for(let index=0;index<13;index++){
    ball(root,index%3?gold:0xe55331,-.9+Math.sin(index*3)*.57,Math.sin(index)*.38,Math.cos(index)*1.09,.66,.62,.68)
    if(mode===5)ball(root,gold,3+Math.sin(index*3)*.52,Math.sin(index)*.36,Math.cos(index),.52,.6,.55)
   }
   if(mode===4)for(let index=0;index<9;index++)box(root,0x7f9eaf,1+index*.46,0,0,.04,.03,3.2).rotation.y=.32
   else station.position.set(1,0,3)
  }
  return time=>{
   pulse.material=paints.get(time>.5&&mode===2?gold:aqua)
   const travel=mode===0?time*2%1:time
   pulse.position.x=mode===5?1:mode===3?-4*time:-4+(mode===4?3:target+4)*(1-Math.abs(2*travel-1))
   if(mode===5){pulse.rotation.y=0;pulse.position.z=3-4*time;pulse.scale.setScalar(1+time*3)}
   if(mode===3)pulse.scale.setScalar(.3+time*2)
  }
 }
 const mount=put(root,new Three.Group())
 const pose=aircraft(source,mount,.48)
 root.rotation.set(.17,-.34,0)
 const streaks=Array.from({length:48},(_,index)=>ball(root,mode===3?pearl:aqua,0,index%9*.58-2.3,Math.sin(index*15)*3,mode===4?.023:.32,mode===4?.21:.032,.033))
 for(let index=0;index<10;index++)box(root,pearl,index-4.5,-2,0,.44,.04,.12)
 box(root,ink,0,-2.09,0,11,.12,2.4)
 if(mode===5||mode===3)for(let index=0;index<18;index++)ball(root,mode===5?0x60839e:0xc0d7dd,Math.sin(index*2)*3,mode===5?1.83:Math.sin(index),Math.cos(index*3),1.1,.6,.74)
 return time=>{
  pose(time,0)
  mount.position.x=(time-.5)*5
  mount.position.z=mode===1?(time-.5)*4:0
  mount.position.y=mode===6?.29*Math.sin(time*39):mode===2?-.6*cycle(time):mode===5?.45*Math.sin(time*tau*2):0
  streaks.forEach((drop,index)=>{
   const phase=(time*2+index*.618)%1
   drop.position.x=(.5-phase)*10*(mode===2&&drop.position.y<0?-1:1)
   if(mode===4||mode===5){
    drop.position.x=index*7%11-5
    drop.position.y=2.5-phase*5
    drop.rotation.z=mode===5?Math.PI/2:0
   }
   if(mode===1){drop.position.x=index*7%11-5;drop.position.z=phase*6-3;drop.rotation.y=Math.PI/2}
  })
 }
}
