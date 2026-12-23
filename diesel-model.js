import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {centerY,deck,rodLength,radius} from './content/diesel/motion.mjs'
const get=id=>document.getElementById(id)
window.mountDiesel=()=>{
 const canvas=get('dCanvas'),context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!context)return
 const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 renderer.setPixelRatio(Math.min(2,devicePixelRatio))
 renderer.outputColorSpace=T.SRGBColorSpace
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-150,150,150,-150,.1,1800)
 const controls=new OrbitControls(camera,canvas)
 controls.enablePan=false
 controls.minZoom=.65;controls.maxZoom=3
 controls.target.set(0,63,0)
 camera.position.set(145,131,540)
 controls.update()
 controls.saveState()
 scene.add(new T.HemisphereLight(0xfffaff,0x829eba,1.9))
 for(const [x,y,z,v] of [[4,7,5,2.4],[-5,1,2,1.5],[1,2,-3,2]]){
  const light=new T.DirectionalLight(0xffffff,v);light.position.set(x,y,z);scene.add(light)
 }
 const group=parent=>{const g=new T.Group();parent.add(g);return g}
 const parts=Array.from({length:7},()=>group(scene))
 const [block,piston,rod,crank,fly,head,injector]=parts
 const steel=0xb3cad7,ink=0x20384c,gold=0xf5a333,teal=0x269da6,blue=0x3da8fb,red=0xf15f38
 function mesh(parent,geometry,color,x,y,z){
  const mat=new T.MeshStandardMaterial({color,roughness:.43,metalness:.36,side:T.DoubleSide})
  const m=new T.Mesh(geometry,mat);parent.add(m);m.position.set(x,y,z);return m
 }
 const box=(g,x,y,z,w,h,d,c)=>mesh(g,new T.BoxGeometry(w,h,d),c,x,y,z)
 const tube=(g,x,y,z,r,h,c,axial=false)=>{
  const m=mesh(g,new T.CylinderGeometry(r,r,h,56),c,x,y,z)
  if(axial)m.rotation.x=Math.PI/2
  return m
 }
 const ring=(g,x,y,z,r,t,c)=>mesh(g,new T.TorusGeometry(r,t,12,56),c,x,y,z)
 const ceiling=centerY-deck
 // Rear half of the liner. Front is open so the mechanism remains visible.
 for(const [r,color] of [[38,steel],[46,teal]]){
  mesh(block,new T.CylinderGeometry(r,r,116,64,1,true,Math.PI/2,Math.PI),color,0,ceiling-58,0)
 }
 for(const x of [-42,42]){
  box(block,x,ceiling-58,0,8,116,3,steel)
  box(block,x,ceiling-58,-13,13,116,22,teal)
 }
 for(const y of [ceiling,ceiling-116]){
  const lip=mesh(block,new T.RingGeometry(38,46,48,1,0,Math.PI),steel,0,y,0)
  lip.rotation.x=-Math.PI/2
 }
 const moving=group(piston)
 tube(moving,0,-1,0,37.4,28,steel)
 for(const y of [10,6,2])tube(moving,0,y,0,37.65,1.7,ink)
 tube(moving,0,0,0,5,76,ink,true);tube(moving,0,0,0,3.8,77,gold,true)
 const link=group(rod)
 box(link,0,rodLength/2,0,11,rodLength,8,steel)
 box(link,0,rodLength/2,4,5,rodLength-20,1,ink)
 for(const [y,r] of [[0,11],[rodLength,8]]){
  tube(link,0,y,0,r,13,steel,true);ring(link,0,y,6,r-2,1.8,ink)
 }
 const rotating=group(crank)
 for(const z of [-12,12]){
  box(rotating,0,14,z,19,55,8,gold)
  tube(rotating,0,radius,z,10,8,gold,true)
  tube(rotating,0,0,z,15,8,gold,true)
  box(rotating,0,-16,z,34,17,8,ink)
 }
 tube(rotating,0,radius,0,6,34,teal,true)
 for(const z of [-29,29])tube(rotating,0,0,z,8,26,steel,true)
 tube(rotating,0,0,-49,8,17,steel,true)
 tube(rotating,0,0,43,6,3,ink,true)
 const wheel=group(fly)
 ring(wheel,0,0,-58,53,6,teal)
 ring(wheel,0,0,-58,47,3,steel)
 tube(wheel,0,0,-58,15,14,ink,true)
 for(let i=0;i<8;i++){
  const spoke=group(wheel);spoke.rotation.z=i*Math.PI/4
  box(spoke,0,29,-58,7,37,8,teal)
 }
 tube(wheel,0,53,-51,3,3,gold,true)
 const valves=[-20,20].map((x,i)=>{
  const v=group(head),c=i?red:blue
  tube(v,x,-1,0,10,2,c)
  tube(v,x,15,0,2.3,32,steel)
  tube(v,x,31,0,8,3,c)
  const spring=group(head)
  for(let j=0;j<7;j++){
   const coil=ring(spring,x,10+j*3,0,6,1,steel);coil.rotation.x=Math.PI/2
  }
  spring.position.y=ceiling
  return {v,spring}
 })
 box(head,0,ceiling+5,-20,96,10,20,teal)
 for(const x of [-38,38])box(head,x,ceiling+5,0,16,10,23,teal)
 tube(injector,0,ceiling+17,0,6,30,gold)
 tube(injector,0,ceiling+2,0,2.6,6,ink)
 tube(injector,0,ceiling+33,0,4,5,steel)
 const drops=Array.from({length:9},(_,i)=>mesh(injector,new T.SphereGeometry(.7,10,8),0xffffff,(i-4)*2,ceiling-3,0))
 const flame=mesh(injector,new T.SphereGeometry(1,32,16),0xff8a30,0,0,0)
 flame.material.emissive.setHex(0xc14b07)
 const offsets=[[-92,0,-8],[0,13,40],[70,0,0],[4,-34,33],[-72,-20,-35],[0,34,0],[55,38,0]]
 let pose
 const paint=()=>renderer.render(scene,camera)
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const d=+get('explodeD').value/100
  const size=Math.max(152+50*d,(125+57*d)*h/w)
  camera.top=size;camera.bottom=-size;camera.right=size*w/h;camera.left=-camera.right
  camera.updateProjectionMatrix();renderer.setSize(w,h,false);paint()
 }
 function animate(s){
  if(!s)return
  pose=s
  moving.position.y=centerY-s.wrist
  link.position.set(s.dx,centerY-s.pinY,0)
  link.rotation.z=Math.asin(s.dx/rodLength)
  rotating.rotation.z=wheel.rotation.z=-s.angle
  valves.forEach(({v,spring},i)=>{
   const lift=i?s.exhaust:s.intake
   v.position.y=ceiling-lift
   spring.scale.y=1-lift/20
   spring.position.y=ceiling+10*(1-spring.scale.y)
  })
  const gap=s.crown-deck
  const assembled=+get('explodeD').value===0
  flame.visible=s.fire&&assembled
  flame.position.y=ceiling-gap*.55
  flame.scale.set(29,gap*.38,7)
  drops.forEach((m,i)=>{
   m.visible=s.spray&&assembled
   const age=((s.degrees-348)/8+i*.37)%1
   m.position.set((i-4)*(1+age*5),ceiling-1.6-age*(gap-2.5),age*20)
  })
  paint()
 }
 function spread(){
  const d=+get('explodeD').value/100
  parts.forEach((g,i)=>g.position.fromArray(offsets[i]).multiplyScalar(d))
  animate(pose)
  resize()
 }
 get('explodeD').oninput=spread
 window.showDieselPart=i=>{
  parts.forEach((g,j)=>g.traverse(m=>{
   if(!m.material)return
   m.material.emissive.setHex(i===j?0x804419:0)
   m.material.transparent=i>=0&&i!==j
   m.material.depthWrite=!m.material.transparent
   m.material.opacity=m.material.transparent?.14:1
  }))
  paint()
 }
 controls.addEventListener('change',paint)
 get('resetView').onclick=()=>{
  controls.reset();get('explodeD').value=0;spread()
  get('partSelect').selectedIndex=0;get('partSelect').dispatchEvent(new Event('change'))
  animate(pose)
 }
 new ResizeObserver(resize).observe(canvas)
 return animate
}
