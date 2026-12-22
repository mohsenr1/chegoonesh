import * as Three from 'three'
import {railway,polar,turn} from './railway.js'
import {grow} from './canopy.js'

export function orchard(art,recent){
 const get=id=>document.getElementById(id)
 const host=get('orchard')
 const buds=[...host.querySelectorAll('.bud')]
 const canvas=get('boughs')
 const circle=turn/buds.length
 const focus=buds.findIndex(bud=>bud.dataset.leaf===recent&&bud.classList.contains('earned'))
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let angle=-Math.max(focus,0)*circle,target=angle,paused=reduced
 let visible=false,frame,last=0,time=0,drag,dragged=false,items=[]
 const scene=new Three.Scene()
 const world=new Three.Group()
 scene.add(world)
 const camera=new Three.PerspectiveCamera(24,1,.2,42)
 camera.position.set(0,5.1,15.46)
 camera.lookAt(0,1.86,0)
 camera.updateMatrixWorld()
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!context){
   host.classList.add('stillGarden')
   host.parentNode.querySelector('.gardenTools').remove()
   buds.forEach(bud=>bud.hidden=false)
   return selection=>{host.dataset.decorations=selection.join(' ')}
 }
 const renderer=new Three.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 const light=new Three.HemisphereLight(0xfff7e4,0xa899bc,1.64)
 scene.add(light)
 function daylight(tint,power,position){
   const sun=new Three.DirectionalLight(tint,power)
   sun.position.set(...position)
   scene.add(sun)
   return sun
 }
 const sunlight=daylight(0xffe1ad,2.25,[-4,7,4])
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=Three.PCFShadowMap
 sunlight.castShadow=true
 sunlight.shadow.mapSize.set(1024,1024)
 Object.assign(sunlight.shadow.camera,{left:-3.8,right:3.8,bottom:-3.8,top:4.8,near:1,far:15})
 sunlight.shadow.camera.updateProjectionMatrix()
 sunlight.shadow.normalBias=.016
 sunlight.shadow.bias=-.00025
 sunlight.shadow.intensity=.56
 daylight(0xa0d6ff,2.6,[3,5,-4])
 daylight(0xffb064,.6,[3,.5,2])
 const glow=document.createElement('canvas')
 glow.width=glow.height=64
 const brush=glow.getContext('2d')
 const gradient=brush.createRadialGradient(32,32,0,32,32,32)
 for(const [offset,color] of [[0,'#fff'],[.12,'#ffffffa0'],[.45,'#ffffff40'],[1,'#ffffff00']])gradient.addColorStop(offset,color)
 brush.fillStyle=gradient
 brush.fillRect(0,0,64,64)
 const map=new Three.CanvasTexture(glow)
 function halo(parent,diameter,color,opacity){
   const sprite=new Three.Sprite(new Three.SpriteMaterial({map,depthWrite:false,transparent:true,color,opacity,blending:Three.AdditiveBlending}))
   sprite.scale.setScalar(diameter)
   parent.add(sprite)
   return sprite
 }
 const {anchors,decorate}=grow(world,buds)
 const drive=railway(world,halo)
 const shadow=new Three.Mesh(new Three.PlaneGeometry(6.3,6.3),new Three.MeshBasicMaterial({map,color:0x001222,transparent:true,opacity:.88,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2
 shadow.position.y=-.02
 scene.add(shadow)
 const ground=new Three.Mesh(new Three.CylinderGeometry(2.65,2.56,.082,96),new Three.MeshLambertMaterial({color:0x236644}))
 ground.position.y=-.05
 world.add(ground)
 const bank=new Three.Mesh(new Three.TorusGeometry(2.61,.044,8,128),new Three.MeshPhongMaterial({color:0xb97435}))
 bank.rotation.x=Math.PI/2
 world.add(bank)
 const pebble=new Three.Mesh(new Three.TorusGeometry(2.43,.22,6,128),new Three.MeshLambertMaterial({color:0x594343}))
 pebble.scale.z=.055
 pebble.rotation.x=Math.PI/2
 world.add(pebble)
 world.traverse(part=>{
   if(!part.isMesh||part.material.transparent)return
   part.castShadow=part!==ground
   part.receiveShadow=true
 })
 const lamps=new Three.Group()
 world.add(lamps)
 for(let index=0;index<5&&index*2<anchors.length;index++){
   const lantern=new Three.Group()
   const anchor=anchors[index*2]
   lantern.position.copy(anchor)
   lantern.position.y-=.71
   lamps.add(lantern)
   const frameMaterial=new Three.MeshPhongMaterial({color:0xe59426})
   const globe=new Three.Mesh(new Three.OctahedronGeometry(.15),new Three.MeshBasicMaterial({color:0xffde70}))
   globe.scale.y=1.32
   lantern.add(globe)
   for(const side of [-1,1]){
     const cap=new Three.Mesh(new Three.CylinderGeometry(.078,.094,.056,6),frameMaterial)
     cap.position.y=side*.135
     lantern.add(cap)
   }
   const cord=new Three.Mesh(new Three.CylinderGeometry(.008,.008,.57,5),frameMaterial)
   cord.position.y=.43
   lantern.add(cord)
   halo(lantern,.85,0xffbd4a,.95).position.z=.13
 }
 const sparkles=Array.from({length:46},(_,index)=>{
   const spark=halo(world,.15,0xffda68,1)
   spark.position.copy(polar(1.45+(index*17%13)/12,.49+(index*29%40)*.091,index*2.4))
   return spark
 })
 const overlay=get('lights')
 overlay.width=overlay.height=900
 const ink=overlay.getContext('2d')
 ink.scale(1.5,1.5)
 function stamp(name,left,top,size){
   const image=art[name]
   if(image.complete&&image.naturalWidth)ink.drawImage(image,left-size/2,top-size/2,size,size)
 }
 function effects(){
   ink.clearRect(0,0,600,600)
   if(items.includes('kite'))stamp('kite',508+20*Math.sin(time*.6),95+10*Math.cos(time),86)
   if(items.includes('bird'))stamp('bird',195+9*Math.sin(time),409+4*Math.cos(time*1.3),65)
   if(items.includes('stars'))for(let index=0;index<7;index++){
     const orbit=index*turn/7+time*.28
     stamp('stars',300+230*Math.cos(orbit),255+187*Math.sin(orbit),30+6*Math.sin(orbit+time))
   }
 }
 function locate(){
   world.rotation.y=angle
   anchors.forEach((anchor,index)=>{
     const location=anchor.clone().applyQuaternion(world.quaternion)
     const facing=location.z/Math.hypot(location.x,location.z)
     const bud=buds[index]
     bud.hidden=facing<.025
     if(bud.hidden)return
     const size=host.clientWidth<420 ? .87 : 1
     bud.style.opacity=Math.min(1,facing*4.5)
     bud.style.setProperty('--depth',size*(.81+.24*facing))
     location.project(camera)
     bud.style.left=(50+location.x*50)+'%'
     bud.style.top=(50-location.y*50)+'%'
   })
 }
 function render(){
   locate()
   drive(time)
   sparkles.forEach((spark,index)=>{
     spark.scale.setScalar(.14+.065*Math.sin(time*1.76+index*2))
   })
   renderer.render(scene,camera)
   effects()
 }
 function loop(now){
   frame=0
   if(!visible)return
   const elapsed=Math.min(.08,(now-last)/1000)
   const moving=Math.abs(target-angle)>.0008
   if(moving||!paused){
     if(moving||elapsed>=1/34){
       if(!paused)time+=elapsed
       last=now
       angle=drag||reduced||Math.abs(target-angle)<.003?target:Three.MathUtils.lerp(angle,target,1-Math.exp(-elapsed*13))
       render()
     }
     frame=requestAnimationFrame(loop)
   }
 }
 function wake(){
   if(visible&&!frame)frame=requestAnimationFrame(loop)
 }
 function rotate(delta){
   target+=delta
   if(reduced){angle=target;render()}
   else wake()
 }
 host.ondragstart=()=>false
 host.onpointerdown=event=>{
   if(!event.isPrimary)return
   dragged=false
   target=angle
   drag={across:event.clientX,angle}
 }
 host.onpointermove=event=>{
   if(!drag||!event.isPrimary)return
   const offset=event.clientX-drag.across
   if(!dragged&&Math.abs(offset)<5)return
   host.setPointerCapture(event.pointerId)
   dragged=true
   target=drag.angle+offset*turn/host.clientWidth
   wake()
 }
 host.onpointerup=host.onpointercancel=()=>{drag=null}
 host.addEventListener('click',event=>{if(dragged&&event.detail)event.preventDefault()},true)
 get('turnRight').onclick=()=>rotate(circle)
 get('turnLeft').onclick=()=>rotate(-circle)
 host.tabIndex=0
 host.setAttribute('role','group')
 host.setAttribute('aria-label','درخت من، با کلید فاصله حرکت رو نگه دار یا ادامه بده.')
 function toggleMotion(){paused=!paused;wake()}
 host.addEventListener('click',event=>{if(!dragged&&event.target===host)toggleMotion()})
 host.onkeydown=event=>{
  if(event.target===host&&event.key===' '){event.preventDefault();if(!event.repeat)toggleMotion()}
 }
 new IntersectionObserver(entries=>{
   visible=entries.at(-1).isIntersecting
   if(visible){render();wake()}
 }).observe(host)
 new ResizeObserver(()=>{
   const pixels=Math.round(Math.min(host.clientWidth*devicePixelRatio,1100))
   renderer.setSize(pixels,pixels,false)
   render()
 }).observe(host)
 host.parentNode.querySelector('.gardenTools').hidden=false
 for(const image of Object.values(art))image.onload=effects
 return selection=>{
   items=selection
   decorate(items)
   lamps.visible=items.includes('lamp')
   if(visible)render()
 }
}
