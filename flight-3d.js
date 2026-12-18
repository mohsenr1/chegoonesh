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
// Airfoil-like blade sections around the local span. Pitch eases toward the tip.
function bladeGeometry(fan,hand){
 const positions=[],indices=[],steps=18,edges=10
 for(let j=0;j<=steps;j++){
  const f=j/steps,r=.29+1.71*f
  const chord=fan?.065+.103*f:.075+.146*Math.sin(Math.PI*f)**.68
  const pitch=-hand*(.84-.58*f)
  for(let k=0;k<edges;k++){
   const a=tau*k/edges,u=chord*Math.cos(a),v=.22*chord*Math.sin(a)
   positions.push(u*Math.sin(pitch)+v*Math.cos(pitch),r,hand*.12*f*f+u*Math.cos(pitch)-v*Math.sin(pitch))
   const i=j*edges+k,next=j*edges+(k+1)%edges
   if(j)indices.push(i-edges,i,next,next,next-edges,i-edges)
  }
 }
 for(let k=1;k<edges-1;k++)indices.push(steps*edges,steps*edges+k,steps*edges+k+1)
 const g=new Three.BufferGeometry()
 g.setAttribute('position',new Three.Float32BufferAttribute(positions,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}
const ease=x=>{const f=Three.MathUtils.clamp(x,0,1);return f*f*(3-2*f)}
const bankAt=t=>.47*ease(t*2)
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
  const amount=ease(time*2)
  spinner.rotation.x=time*tau*5
  const bank=mode===5||mode===1?bankAt(time):0
  clone.rotation.set(bank,mode===3?-amount*.52:0,mode===2?amount*.32:0)
  rudder.rotation.y=mode===3?.42*amount:0
  for(const surface of source.moving){
   copies.get(surface.a).rotation.z=-surface.side*(bank ? .55*Math.sin(Math.PI*Math.min(1,time*2)):0)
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
  if(id==='weather')continue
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
   annotate(context,id,mode,time,yaw,pitch)
   slider.value=Math.round(time*1000)
   deck.hidden=false
   panel.classList.add('inFlight')
  }
  function loop(now){
   const continuous=id==='temperature'||(id==='power'&&mode!==1)
   const rate=id==='temperature'&&mode===2?Math.sqrt(308.15/288.15):1
   if(previous)time+=rate*Number(speed.value)*Math.min(now-previous,100)/6500
   if(time>=1){
    if(continuous)time%=1
    else{time=1;running=false;play.textContent='پخش دوباره';draw();return}
   }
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
   time=reduced.matches?.5:0
   running=!reduced.matches
   yaw=pitch=0
   if(view)rebuild()
   refresh()
  }))
  play.onclick=()=>{if(time>=1)time=0;running=!running;refresh()}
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

export function makeScene(id,mode,view,source){
 const root=put(view,new Three.Group())
 if(id==='controls'){
  root.rotation.set(mode===3?Math.PI/2:mode===2?0:.1,mode===2?0:Math.PI/2,0)
  const pose=aircraft(source,root,mode===3?.56:mode===2?1.02:mode===5?.69:.80)
  if(mode===5)root.position.x=-1.42
  if(mode!==3)box(view,aqua,0,-.1,-6,11,.019,.03)
  return time=>pose(time,mode)
 }
 if(id==='power'){
  root.rotation.set(.12,mode===1?.64:.42,0)
  const rotor=put(root,new Three.Group(),-2.6)
  rotor.name="propeller"
  const geared=mode===1
  const core=put(root,new Three.Group(),0,geared?-.57:0)
  rotor.position.y=geared?.63:0
  rotor.position.x=geared?-3.6:-2.6
  const blades=mode===2?18:geared?6:3
  const foil=bladeGeometry(mode===2,geared?-1:1)
  for(let index=0;index<blades;index++){
   const arm=put(rotor,new Three.Group())
   arm.rotation.x=index*tau/blades
   shape(arm,foil,index===0?gold:pearl,0,0,0).name="blade"
  }
  disc(rotor,ink,0,.44,.61)
  ball(rotor,gold,-.34,0,0,.45,.39,.39)
  const output=put(core,new Three.Group()),gasGenerator=put(core,new Three.Group())
  output.name='powerShaft'
  gasGenerator.name='compressorShaft'
  // Crank and bearings share the propeller axis, including in an end-on view.
  if(!mode){
   disc(core,ink,-1.92,.1,1.48)
   for(let j=0;j<5;j++)disc(core,ink,j-1.35,.105,.69)
  }else{
   // The aft turbine drives the inner shaft through the hollow compressor shaft.
   const start=geared?-2.27:-2.6
   disc(output,gold,(start+1.93)/2,.087,1.93-start)
   const tube=shape(gasGenerator,new Three.CylinderGeometry(.17,.17,2.86,32,1,true),0x4583a6,-.04)
   tube.rotation.z=Math.PI/2
   box(gasGenerator,pearl,-.04,.17,0,2.84,.012,.033)
   box(output,gold,(start-1.5)/2,.087,0,-1.5-start,.01,.025)
  }
  const gears=[]
  if(geared){
   disc(root,pearl,-2.87,.115,1.46).position.y=.63
   // Two parallel shafts. Pitch radii and tooth counts set the same 3:1 ratio.
   for(const [radius,teeth,y,color] of [[.3,10,-.57,aqua],[.9,30,.63,gold]]){
    const gear=put(root,new Three.Group(),-2.27,y)
    gear.name=teeth===10?"pinion":"outputGear"
    gears.push(gear)
    disc(gear,color,0,radius-.066,.22)
    disc(gear,ink,0,radius*.65,.24)
    disc(gear,pearl,0,.14,.27)
    for(let i=0;i<teeth;i++){
     const arm=put(gear,new Three.Group())
     arm.rotation.x=tau*i/teeth
     box(arm,color,0,radius-.01,0,.2,.122,.069)
    }
    box(gear,pearl,0,radius*.47,0,.26,radius*.62,.07)
   }
  }
  if(mode===2){
   const lip=ring(root,0x82b6d1,2.19,.115)
   lip.name="fixedInlet"
   lip.rotation.y=Math.PI/2
   lip.position.x=-2.94
  }
  const pistons=[]
  const wheels=[]
  if(!mode){
   box(root,ink,.68,-.52,-.17,4.25,.18,1.02)
   for(let index=0;index<4;index++){
    const left=index-.85
    const piston=put(root,new Three.Group(),left)
    const rod=box(root,pearl,left,0,0,.115,.85,.13)
    piston.name='piston'
    rod.name='connectingRod'
    const crank=ball(root,gold,left,0,0,.148,.148,.13)
    crank.name='crankPin'
    const web=box(root,0x658da6,left-.15,0,0,.11,.34,.16)
    const second=box(root,0x658da6,left+.15,0,0,.11,.34,.16)
    const pin=disc(root,gold,left,.09,.38)
    pistons.push({piston,rod,crank,web,second,pin})
    for(let rib=0;rib<5;rib++)box(root,0x507c9b,left,.56+rib*.21,-.32,.92,.1,.81)
    box(piston,gold,0,.35,0,.68,.42,.69)
    ball(piston,ink,0,.32,.35,.076,.076,.04)
   }
  }else{
   // Rotate a carrier about X. The disc's fixed Z alignment must never be animated.
   for(const [x,r,hot] of [[-1.42,.97,false],[-.89,.83,false],[-.36,.71,false],[1.35,.76,true],[1.93,.89,true]]){
    const carrier=put(core,new Three.Group(),x)
    carrier.name=hot?"turbine":"compressor"
    carrier.userData.lowSpool=x>1.8
    wheels.push(carrier)
    disc(carrier,hot?0xe46731:0x287fa6,0,r*.47,.21)
    for(let i=0;i<12;i++){
     const arm=put(carrier,new Three.Group())
     arm.rotation.x=tau*i/12
     box(arm,i===0?pearl:hot?gold:0x85d4ed,0,r*.71,0,.19,r*.57,.095).rotation.y=hot?-.44:.44
    }
   }
   // Casing-mounted guide vanes alternate with rotating rows. Cut away
   // the near half with the casing so the rotor tips remain visible.
   for(const [x,r] of [[-1.155,.96],[-.625,.86],[-.105,.77],[1.105,.79],[1.64,.88]]){
    const row=put(core,new Three.Group(),x)
    row.name='stator'
    for(let i=0;i<8;i++){
     const arm=put(row,new Three.Group())
     arm.rotation.x=Math.PI+(i+.5)*Math.PI/8
     box(arm,0x9caab5,0,r*.71,0,.105,r*.61,.044).rotation.y=x<0?-.52:.52
    }
   }
   for(let i=0;i<8;i++){
    const chamber=put(core,new Three.Group(),.5)
    chamber.rotation.x=tau*i/8
    ball(chamber,0xef582c,0,.48,0,.57,.15,.15)
    ball(chamber,0xffcb59,.1,.51,0,.32,.14,.14)
   }
   // Half shells leave the near half open for a longitudinal cutaway.
   for(const [x1,x2,r1,r2] of [[-1.7,.04,1.09,.8],[.04,1,.8,.85],[1,2.28,.85,1],[2.28,3.25,1,.78]]){
    const skin=shape(core,new Three.CylinderGeometry(r1,r2,x2-x1,36,1,true,Math.PI/2,Math.PI),0x526d83,(x1+x2)/2)
    skin.rotation.z=Math.PI/2
   }
   for(const [x,r] of [[-1.7,1.09],[.04,.8],[1,.85],[2.28,1],[3.25,.78]]){
    const hoop=ring(core,0x829fb3,r,.04)
    hoop.rotation.y=Math.PI/2
    hoop.position.x=x
   }
   if(mode===2){
    const sleeve=shape(root,new Three.CylinderGeometry(1.82,2.125,6.11,48,1,true,Math.PI/2,Math.PI),0x466387,.115)
    sleeve.rotation.z=-Math.PI/2
   }
  }
  const flow=Array.from({length:44},(_,index)=>ball(root,aqua,0,0,0,.15,.034,.034))
  return time=>{
   const angle=time*tau*3
   rotor.rotation.x=geared?-angle/3:mode===2?angle*2/3:angle
   output.rotation.x=mode===2?rotor.rotation.x:angle
   gasGenerator.rotation.x=geared?time*tau*5:angle
   wheels.forEach(wheel=>wheel.rotation.x=wheel.userData.lowSpool?output.rotation.x:gasGenerator.rotation.x)
   if(geared){
    gears[0].rotation.x=angle
    gears[1].rotation.x=Math.PI/30-angle/3
   }
   pistons.forEach(({piston,rod,crank,web,second,pin},index)=>{
    const angle=time*tau*3+([1,2].includes(index)?Math.PI:0)
    const height=.29*Math.cos(angle),depth=.29*Math.sin(angle)
    const rise=Math.sqrt(.85**2-depth**2)
    crank.position.set(index-.85,height,depth)
    pin.position.copy(crank.position)
    for(const arm of [web,second]){
     arm.position.y=height/2;arm.position.z=depth/2;arm.rotation.x=angle
    }
    piston.position.y=height+rise-.32
    rod.position.set(index-.85,height+rise/2,depth/2)
    rod.rotation.x=Math.atan2(-depth,rise)
   })
   flow.forEach((dot,i)=>{
    const inner=mode!==0&&i%3===0
    const phase=(time*2+i/44)%1
    // Intake of the offset core starts behind the gears. Outer slipstream
    // accelerates downstream and stays outside the casing.
    const transit=(rotor.position.x+5)/10
    const throughProp=phase<transit*1.35?phase/1.35:transit+(phase-transit*1.35)*(1-transit)/(1-transit*1.35)
    const x=inner&&geared?-1.77+phase*6.57:-5+10*(inner||mode===2?phase:throughProp)
    const radius=inner?.65-.14*Math.exp(-x*x):mode===2?1.54:1.72-.28*Math.min(1,Math.max(0,(x-rotor.position.x)*.58))
    const a=geared&&!inner?(i%2?1:-1)*(.25+1.95*(i%11)/10):i*2.4
    dot.position.set(x,(inner?core:rotor).position.y+radius*Math.cos(a),radius*Math.sin(a))
    dot.scale.x=inner?(x>1?.21:.105):x>rotor.position.x?.21:.115
    dot.material=paints.get(inner&&x>.1?gold:aqua)
   })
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
  dart.scale.setScalar(.68)
  for(let index=0;index<25;index++)ball(root,aqua,index*7/24-3.5,1.31-index*2.62/24,-.2,.044,.044,.044)
  for(let index=0;index<10;index++)box(root,ink,index-4.5,-2.97,-1,.9,.15+(index*7%5)*.23,1)
  return time=>{
   const step=(mode+time)/3
   dart.position.set(step*7-3.5,1.31-step*2.62,0)
   dart.rotation.set(.38,-.18,-.25)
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
  lift.visible=mode!==4
  lift.scale.y=[1,288.15/308.15,1,288.15/268.15,1][mode]
  const particles=Array.from({length:[108,101,101,116,116][mode]},()=>ball(root,aqua,0,0,0,.122,.032,.032))
  return time=>particles.forEach((dot,index)=>{
   const left=((time+index*.618)%1-.5)*10
   const upper=index%2===0
   const height=(upper?.29:-1.04)+(index%7)*.13*(upper?1:-1)
   const ripple=mode===4&&upper&&left>-2?.36*Math.sin(4*left-time*tau*4)+.36:0
   dot.position.set(left,height+ripple-.23*Math.tanh(left)+(upper?.18:-.18)*Math.exp(-left*left),index%5*.62-1.24)
  })
 }

 if(id==='fleet'){
  const pair=mode===2?[0,3]:[1,2]
  const unit=4.35/fleet[pair[1]][2]
  const rulers=[]
  pair.forEach((type,index)=>{
   const [,length,span]=fleet[type]
   const {body}=makePlane(type)
   const plane=put(root,new Three.Group(),index?2.77:-2.77)
   plane.scale.setScalar(unit)
   plane.add(body)
   const lengthwise=mode===0
   const extent=lengthwise?length:span
   const ruler=box(plane,gold,lengthwise?-span*.54:0,0,lengthwise?0:-length*.54,.045/unit,.045/unit,.045/unit)
   rulers.push({ruler,extent,axis:lengthwise?'z':'x'})
   for(const end of [-1,1])box(plane,gold,lengthwise?-span*.54:end*span/2,0,lengthwise?end*length/2:-length*.54,(lengthwise?.21:.045)/unit,.04/unit,(lengthwise?.045:.21)/unit)
  })
  box(root,aqua,-2.77,0,2.63,10*unit,.05,.05)
  return time=>{
   root.rotation.x=Math.PI/2
   for(const {ruler,extent,axis} of rulers){
    const fraction=Math.min(1,time*1.35)
    ruler.scale[axis]=Math.max(.001,extent*fraction)
    ruler.position[axis]=extent*(fraction-1)/2
   }
  }
 }
 if(id==='radar'){
  root.rotation.x=mode>=4?Math.PI/2:.65
  const station=put(root,new Three.Group(),-4,0,0)
  box(station,pearl,0,-.44,0,.36,.86,.36)
  ball(station,gold,0,0,0,.21,.73,.73)
  const target=mode===1?4:0
  const pulse=ring(root,aqua,.73,.052)
  pulse.name='radioPulse'
  const center=ball(root,aqua,0,0,0,.137,.137,.137)
  pulse.rotation.y=mode===3?0:Math.PI/2
  if(mode<4){
   const mount=put(root,new Three.Group(),target,0,0)
   aircraft(source,mount,.29)(0,0)
  }else{
   // Filled nested reflectivity contours, fixed world coordinates for both views.
   for(const [x,radius] of [[-.9,1.35],[3,1.08]]){
    const patch=put(root,new Three.Group(),x)
    patch.name='precipitation'
    patch.visible=mode===5||x<0
    patch.rotation.x=-Math.PI/2
    const colors=x<0?[0x28a998,0xe3bc3a,0xe34530]:[0x219783,0xaeca49,0xffad39]
    colors.forEach((color,band)=>{
     const outline=new Three.Shape()
     for(let i=0;i<=72;i++){
      const a=i*tau/72,r=radius*(1-band*.28)*(1+.12*Math.sin(a*3+x)+.06*Math.cos(a*7))
      outline[i?'lineTo':'moveTo'](r*Math.cos(a),r*1.22*Math.sin(a))
     }
     shape(patch,new Three.ShapeGeometry(outline),color,0,0,.03*band)
    })
   }
   if(mode===4)for(let index=0;index<9;index++)box(root,0x7f9eaf,1+index*.46,0,0,.04,.03,3.2).rotation.y=.32
   else station.position.set(1,0,2.7)
  }
  return time=>{
   pulse.material=paints.get(time>.5&&mode===2?gold:aqua)
   const travel=mode===0?time*2%1:time
   pulse.position.x=mode===5?1:mode===3?target:-4+(mode===4?3:target+4)*(1-Math.abs(2*travel-1))
   if(mode===5){pulse.rotation.y=0;pulse.position.z=2.7-3*time;pulse.scale.set(1+time*2.7,1,1)}
   if(mode===3){
    // Expanding front centred on the transmitter. Compress depth to keep
    // the oblique projection in frame while the front reaches the receiver.
    pulse.rotation.x=-Math.PI/2
    pulse.scale.set(4*time/.73,4*time/.73,1)
    center.visible=false
   }
   center.material=pulse.material
   center.position.copy(pulse.position)
   if(mode>=4)center.position.y=.2
  }
 }
}

// Fixed-view teaching marks follow the scrubber. Hide them during free orbit.
function annotate(ctx,id,mode,t,yaw,pitch){
 if(yaw||pitch)return
 ctx.save()
 ctx.font='bold 30px Vazirmatn, sans-serif'
 ctx.direction='rtl'
 ctx.textAlign='center'
 const cyan='#7af6ff',yellow='#ffd27b'
 function label(x,y,text,color='#fff'){
  ctx.lineWidth=7
  ctx.strokeStyle='#102841'
  ctx.strokeText(text,x,y)
  ctx.fillStyle=color
  ctx.fillText(text,x,y)
 }
 function line(x,y,u,v,color,dashed=false){
  ctx.strokeStyle=color
  ctx.lineWidth=4
  ctx.setLineDash(dashed?[8,8]:[])
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
  ctx.setLineDash([])
 }
 function arrow(x,y,u,v,color){
  line(x,y,u,v,color)
  const angle=Math.atan2(v-y,u-x)
  for(const a of [-.5,.5])line(u,v,u-17*Math.cos(angle+a),v-17*Math.sin(angle+a),color)
 }
 if(id==='power'){
  if(mode===1){
   // End-on detail of the same tooth counts and phase as the two shaft groups.
   for(const [y,n,r,angle,color] of [[170,30,57,Math.PI/30-t*tau,yellow],[246,10,19,t*tau*3,cyan]]){
    ctx.save();ctx.translate(803,y);ctx.rotate(angle+Math.PI)
    ctx.fillStyle='#15364b';ctx.strokeStyle=color;ctx.lineWidth=5
    ctx.beginPath();ctx.arc(0,0,r-3,0,tau);ctx.fill();ctx.stroke()
    for(let i=0;i<n;i++){
     line(0,r-4,0,r+3,color)
     ctx.rotate(tau/n)
    }
    line(0,0,0,r-6,'white')
    ctx.restore()
   }
   label(162,458,'ملخ • '+t.toLocaleString('fa-IR',{maximumFractionDigits:1})+' دور',yellow)
   label(433,458,'کاهنده')
   label(716,458,'محور توان • '+(t*3).toLocaleString('fa-IR',{maximumFractionDigits:1})+' دور',cyan)
   line(427,423,311,257,'#e1f3ff',true)
  }else label(450,455,mode?'جریان بیرونی و جریان هسته':'پیستون ← شاتون ← میل‌لنگ',yellow)
  label(585,43,mode?'کمپرسور  •  احتراق  •  توربین‌ها':'هوا به عقب رانده می‌شه',cyan)
  arrow(435,62,727,62,cyan)
 }
 if(id==='controls'){
  if(mode===3){
   line(450,42,450,439,'#d7e5ef',true)
   const a=.52*ease(t*2)
   arrow(450,240,450+190*Math.sin(a),240-190*Math.cos(a),yellow)
   label(149,60,'جهت اولیه')
   line(236,53,446,53,'#d7e5ef',true)
   label(727,442,'سکان عمودی',yellow)
   line(625,421,450-193*Math.sin(a),240+193*Math.cos(a),yellow,true)
  }else if(mode===5){
   const b=bankAt(t),x=343,y=240,u=x+151*Math.tan(b)
   line(x,y,x,89,cyan,true);line(x,89,u,89,cyan,true)
   arrow(x,y,u,89,yellow)
   label(380,58,'بَرای کل',yellow)
   label(767,67,'مسیر از بالا')
   line(704,383,704,112,'#accddd',true)
   // At constant speed the heading rate is proportional to tan(bank).
   let last=[704,383],heading=0
   const dt=t/60
   for(let i=1;i<=60;i++){
    heading+=2.9*Math.tan(bankAt((i-.5)*dt))*dt
    const next=[last[0]+264*dt*Math.sin(heading),last[1]-264*dt*Math.cos(heading)]
    line(...last,...next,cyan);last=next
   }
   ctx.fillStyle=yellow;ctx.beginPath();ctx.arc(...last,9,0,tau);ctx.fill()
   label(759,439,'داخل پیچ',cyan)
  }else if(mode===2){
   label(163,58,'سکان افقی',yellow)
   arrow(760,234,760,121,cyan)
  }else{
   label(116,51,'چپ هواپیما');label(778,51,'راست هواپیما')
   if(mode===1){
    const bank=bankAt(t)
    const imbalance=Math.sin(Math.PI*Math.min(1,t*2))
    for(const side of [-1,1]){
     const x=450+side*222*Math.cos(bank),y=240+side*222*Math.sin(bank)
     const length=77-side*32*imbalance
     arrow(x,y,x+length*Math.sin(bank),y-length*Math.cos(bank),cyan)
    }
    label(450,451,t<.5?'اختلاف بَرا • شروع غلت':'شهپرها به وسط برگشتن',yellow)
   }
   if(mode===4)for(const x of [342,558])arrow(x,320,x,360+48*ease(t*2),yellow)
  }
 }
 if(id==='paper-flight'){
  label(243,54,'رها شدن');label(694,449,'ارتفاع کمتر')
  const f=(mode+t)/3,x=188+524*f,y=142+196*f
  line(188,142,188,387,cyan,true)
  line(x,y,x,387,cyan,true)
  if(f>.04)arrow(188,387,x,387,cyan)
  if(f>.09)arrow(98,142,98,y,yellow)
  label(418,435,'پیشروی',cyan)
 }
 if(id==='fleet'){
  const pair=mode===2?[0,3]:[1,2]
  pair.forEach((type,i)=>{
   const [name,length,span,count]=fleet[type]
   const fa=n=>n.toLocaleString('fa-IR')
   label(i?658:242,41,name)
   label(i?658:242,458,fa(mode?span:length)+' متر • '+fa(count)+' موتور',yellow)
  })
 }
 if(id==='radar'){
  label(450,50,['بازتاب • دو رفت‌وبرگشت','دو برابر فاصله و زمان','پرسش آبی • پاسخ طلایی','پخش از هواپیما','ناحیهٔ نامطمئن پشت بارش','همون دو ناحیه از زاویهٔ دیگه'][mode])
  if(mode===4)label(672,417,'اطلاعات ناکافی',yellow)
  if(mode<3){
   const phase=mode===0&&t<1?2*t%1:t
   const returning=phase>.5
   const end=mode===1?750:450
   const x=150+(end-150)*(1-Math.abs(2*phase-1))
   line(150,345,end,345,'#6698b4',true)
   arrow(x,345,x+(returning?-36:36),345,returning?yellow:cyan)
   label(450,433,returning?(mode===2?'پاسخ دستگاه':'برگشت موج'):'ارسال موج',returning?yellow:cyan)
  }
 }
 if(id==='temperature'){
  ctx.fillStyle='rgba(12,35,55,.88)'
  ctx.fillRect(130,343,670,137)
  label(450,451,['بَرای شروع • ۱۰۰٪','هوای گرم‌تر • ۹۳٫۵٪','با افزایش سرعت • ۱۰۰٪','هوای سرد و خشک • ۱۰۷٫۵٪','یخ روی لبه • مقدار بَرا نامشخصه'][mode],yellow)
  if(mode===4)arrow(158,90,267,204,cyan)
  else{
   const ratio=[1,288.15/308.15,1,288.15/268.15][mode]
   line(190,384,710,384,'white',true)
   line(190,370,190+520*ratio,370,yellow)
   line(710,352,710,397,'white')
  }
 }
 ctx.restore()
}
