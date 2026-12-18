import {startLabs} from './flight-3d.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const V=T.Vector3,pi=Math.PI,orange=0xff6317,white=0xffeed3,navy=0x142c4c,rubber=0x202935,metal=0xa9bbc9,glass=0x11608a
const $=id=>document.getElementById(id)
const mount=$('airCanvas')
const surface=document.createElement('canvas')
const gl=surface.getContext('webgl2',{antialias:true,alpha:true})
if(gl)startAircraft()

function startAircraft(){
const renderer=new T.WebGLRenderer({canvas:surface,context:gl,antialias:true,alpha:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-8,8,4,-4,.1,90)
camera.position.z=32
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
function group(p,x=0,y=0,z=0){
 const m=new T.Group();p.add(m);m.position.set(x,y,z);return m
}
const orbit=group(scene),model=group(orbit),partList=[]
function part(x,y,z){
 const m=group(model);m.userData.offset=new V(x,y,z)
 partList.push(m);return m
}
const materials=new Map()
function mesh(p,c,geometry,x,y,z){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:c===glass?.15:.37,metalness:c===metal?.55:.14,side:T.DoubleSide}))
 const m=new T.Mesh(geometry,materials.get(c));p.add(m);m.position.set(x,y,z);return m
}
function box(p,c,x,y,z,w,h,d,r=.02){
 return mesh(p,c,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),x,y,z)
}
function ball(p,c,x,y,z,w,h=w,d=w){
 const m=mesh(p,c,new T.SphereGeometry(1,28,18),x,y,z);m.scale.set(w,h,d);return m
}
function rod(p,c,a,b,r){
 const v=new V(...b).sub(new V(...a))
 const m=mesh(p,c,new T.CylinderGeometry(r,r,v.length(),24),...new V(...a).lerp(new V(...b),.5).toArray())
 m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 return m
}
function shaft(p,c,x,y,z,len,r){
 return rod(p,c,[x-len/2,y,z],[x+len/2,y,z],r)
}
function loft(p,c,sections,start=0,end=2*pi){
 const points=[],indices=[],n=48
 sections.forEach(([x,y,ry,rz],j)=>{
 for(let i=0;i<=n;i++){
  const a=start+(end-start)*i/n
  points.push(x,y+ry*Math.sin(a),rz*Math.cos(a))
  const k=j*(n+1)+i
  if(j&&i)indices.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 })
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(indices);g.computeVertexNormals()
 return mesh(p,c,g,0,0,0)
}
const hull=part(0,0,0),wing=part(0,1.35,0),prop=part(3.55,0,0),motor=part(1.76,0,0)
const cabin=part(0,2.1,0),gear=part(0,-1.62,0),fin=part(-1.6,1.36,0),tail=part(-1.85,-.68,0)
const roll=part(-1.12,1.25,0),frame=part(0,.35,0),panel=part(1.22,1.52,0),flaps=part(-.6,-.97,0)
const profile=[[-4.7,.16,.01,.01],[-4.55,.16,.19,.16],[-3.4,.15,.29,.26],[-2,.1,.45,.43],[-1.24,.04,.57,.59],[-.3,0,.65,.7],[1,0,.67,.73],[1.84,0,.63,.66],[2.25,0,.52,.56],[2.25,0,0,0]]
loft(hull,orange,profile)
for(const [a,b,c] of [[-.27,.01,white],[-.36,-.31,navy]]){
 const larger=profile.map(([x,y,h,w])=>[x,y,h+.01,w+.01])
 loft(hull,c,larger,a,b);loft(hull,c,larger,pi-b,pi-a)
}
for(const side of [-1,1]){
 for(let i=0;i<15;i++)ball(hull,metal,-1+i*.18,.022,side*(.636+.009*i-.00026*i*i),.017)
 rod(hull,navy,[-4,.36,0],[-4,.77,0],.022)
}
shaft(hull,white,2.18,0,0,.14,.56)
shaft(hull,navy,2.26,0,0,.035,.507)
for(const z of [-.24,.24])ball(hull,navy,2.285,-.13,z,.022,.14,.12)
const canopy=[[-1.39,.39,.01,.08],[-.8,.4,.45,.55],[-.45,.42,.71,.64],[.25,.42,.74,.66],[.82,.42,.67,.61],[1.36,.41,.035,.47]]
const windows=loft(cabin,glass,canopy,0,pi)
windows.material.transparent=true;windows.material.opacity=.83
for(const i of [1,2,3,4]){
 const [x,y,h,w]=canopy[i]
 loft(cabin,white,[[x-.034,y,h+.014,w+.014],[x+.034,y,h+.014,w+.014]],0,pi)
}
for(const s of [-1,1]){
 rod(cabin,orange,[-.91,.4,s*.56],[1.28,.4,s*.55],.048)
 box(cabin,navy,-.18,.59,s*.28,.14,.62,.44,.07)
 box(cabin,0xa36a41,-.08,.64,s*.28,.08,.42,.34)
 rod(cabin,white,[1.34,.43,s*.45],[.81,.94,s*.36],.045)
}
box(panel,navy,.88,.61,0,.12,.42,1.03,.055)
for(let i=-2;i<=2;i++){
 shaft(panel,white,.808,.65,i*.18,.045,.077);shaft(panel,navy,.78,.65,i*.18,.016,.06)
 rod(panel,orange,[.765,.65,i*.18],[.765,.69,i*.18+.022],.008)
}
shaft(panel,metal,.56,.52,0,.49,.032)
box(panel,navy,.32,.55,0,.07,.07,.52)
for(const z of [-.24,.24])box(panel,navy,.32,.62,z,.07,.19,.07)
shaft(motor,metal,1.94,0,0,1.24,.125)
shaft(motor,navy,1.76,0,0,.74,.29)
for(let i=0;i<7;i++){
 const cylinder=group(motor,1.81)
 cylinder.rotation.x=i*pi*2/7
 for(let j=0;j<6;j++)box(cylinder,j%2?metal:navy,0,.3+j*.041,0,.42,.035,.21)
 box(cylinder,metal,0,.56,0,.38,.09,.19)
 rod(cylinder,metal,[.21,.22,0],[.24,.56,0],.025)
}
const spinner=group(prop,2.51)
shaft(spinner,metal,0,0,0,.22,.21)
ball(spinner,orange,.15,0,0,.34,.23,.23)
for(let i=0;i<3;i++){
 const blade=group(spinner)
 blade.rotation.x=i*2*pi/3
 ball(blade,navy,0,.85,0,.055,.82,.138).rotation.y=.38
 ball(blade,0xffbf43,0,1.54,0,.035,.13,.076).rotation.y=.38
}
function plate(p,c,points,z,depth,bevel=.024){
 const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
 return mesh(p,c,new T.ExtrudeGeometry(shape,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2}),0,0,z)
}
plate(fin,orange,[[-4.21,.24],[-4.26,1.62],[-3.88,1.6],[-2.77,.27]],-.06,.12)
for(const s of [-1,1])plate(fin,white,[[-4.23,1.19],[-3.58,1.19],[-3.74,1.39],[-4.23,1.39]],s*.09,.008,.003)
const rudder=group(fin,-4.28,.25)
plate(rudder,navy,[[0,0],[-.48,0],[-.49,1.16],[-.27,1.36],[0,1.36]],-.05,.1)
const moving=[]
for(const side of [-1,1]){
 const wheel=group(gear,.94,-1.47,side*1.13)
 mesh(wheel,rubber,new T.TorusGeometry(.24,.103,16,36),0,0,0)
 rod(wheel,metal,[0,0,-.08],[0,0,.08],.166)
 rod(wheel,orange,[0,0,-.105],[0,0,.105],.081)
 rod(gear,metal,[.94,-1.47,side*1.01],[.46,-.3,side*.44],.057)
 rod(gear,navy,[.94,-1.47,side*1.01],[1.46,-.33,side*.36],.045)
 const w=group(wing,0,-.16,side*.36)
 w.rotation.x=-side*.053
 const outer=side*4.86
 // A rounded leading edge and a tapered tip. Hinge lines are separate.
 const skin=plate(w,white,[[-.55,0],[1.44,0],[1.1,.94],[.81,.96],[-.48,.96]],-.086,.172,.037)
 skin.position.z=0;skin.geometry.translate(0,0,-.086);skin.scale.y=4.98
 skin.rotation.x=side*pi/2
 const edge=rod(w,orange,[1.44,0,0],[1.1,0,outer],.119)
 ball(w,orange,.31,0,outer,1.04,.111,.27)
 ball(w,side===1?0x09ad85:0xe32d23,.32,0,side*5.11,.1,.075,.085)
 for(const d of [4.23,4.52])box(w,orange,.29,0,d*side,1.69,.258,.115)
 for(let i=1;i<8;i++)box(w,0xd7d8ca,.32,0,i*.512*side,1.68,.251,.012,0)
 const support=group(frame,0,-.16,side*.36)
 support.rotation.x=w.rotation.x
 box(support,metal,.56,0,side*2.39,.11,.21,4.76)
 box(support,navy,-.32,0,side*2.39,.072,.16,4.78)
 for(let i=1;i<11;i++)box(support,orange,.31,0,side*i*.433,1.64,.18,.043)
 const a=group(roll,-.56,.024,side*3.93)
 a.rotation.x=w.rotation.x
 box(a,orange,-.23,0,0,.45,.125,2.11,.045)
 const flap=group(flaps,-.56,-.075,side*1.74)
 flap.rotation.x=w.rotation.x
 box(flap,0xeee1bc,-.29,0,0,.55,.13,2.12,.036)
 for(let j=-1;j<2;j++)box(flap,metal,-.13,-.069,j*.8,.25,.045,.048)
 box(tail,white,-3.69,.15,side*1.02,1.02,.108,1.97,.05)
 ball(tail,orange,-3.68,.15,side*2,.52,.058,.17)
 const elevator=group(tail,-4.23,.15,side*1.03)
 box(elevator,orange,-.2,0,0,.39,.095,1.92,.034)
 moving.push({side,a,flap,elevator})
}
rod(gear,metal,[-3.97,.04,0],[-4.29,-.53,0],.045)
mesh(gear,rubber,new T.TorusGeometry(.126,.052,12,24),-4.29,-.57,0)
rod(gear,metal,[-4.29,-.57,-.06],[-4.29,-.57,.06],.08)
scene.add(new T.HemisphereLight(0xfffcf6,0xc0d4f1,1.85))
const sun=new T.DirectionalLight(0xfff0d7,2.36);sun.position.set(6,10,5);scene.add(sun)
const rim=new T.DirectionalLight(0xc0f4ff,1.67);rim.position.set(-5,5,-4);scene.add(rim)

const buttons=Array.from($('pieces').children),modes=Array.from($('motion').querySelectorAll('button'))
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),canvas=renderer.domElement
let yaw=-.74,pitch=.38,zoom=1,selected=-1,split=0,mode=0,progress=0,raf,playing=false,transition
const captions=[
 'پیکان‌های آبی جهت بَرای بال‌ها رو نشون می‌دن و پیکان طلایی جهت رانش ملخ رو. برای دیدن هر قطعه روش بزن.',
 'موتور محور رو می‌چرخونه. ملخ هوا رو به عقب می‌رونه و هواپیما به جلو رانده می‌شه.',
 'شهپر راست بالا می‌ره و بَرای بال راست کمتر می‌شه. بال راست پایین میاد. در پایان، شهپرها به وسط برمی‌گردن ولی بال‌ها هنوز کج‌ان.',
 'سکان افقی بالا می‌ره. در این طرح، نیروی رو به پایینِ دم بیشتر می‌شه و دماغه بالا می‌آد.',
 'سکان عمودی جریان هوا رو به یک طرف می‌فرسته. دم به طرف مقابل می‌ره و جهت دماغه عوض می‌شه.',
 'بالچه‌های نزدیک بدنه با هم پایین می‌رن. در یک سرعت و زاویهٔ مناسب، برا و پسا هر دو بیشتر می‌شن.',
 'قطعات به ترتیب نمونه‌ای سر جاشون می‌رن. برای دیدن هر مرحله، نوار زمان رو بکش.'
]
const centers=partList.map(p=>new T.Box3().setFromObject(p).getCenter(new V()))
startLabs({model,spinner,rudder,moving})
// Keep force cues outside the cloned aircraft used by the other studies.
const cues=group(orbit)
function cue(origin,direction,color,length){
 const arrow=new T.ArrowHelper(new V(...direction),new V(...origin),length,color,.38,.28)
 cues.add(arrow)
 const stem=new T.Mesh(new T.CylinderGeometry(.037,.037,length-.32,10),new T.MeshBasicMaterial({color}))
 stem.position.y=(length-.32)/2
 arrow.add(stem)
}
for(const side of [-1,1])cue([.96,.14,side*3.1],[0,1,0],0x40e9ff,1.66)
cue([3.8,0,0],[1,0,0],0xffb03a,1.62)

function render(){
 const w=mount.clientWidth,h=mount.clientHeight
 if(!w||!h)return
 const f=Math.min(1,progress*1.6)
 const k=f*f*(3-2*f),rollAngle=mode===2?k*.43:0
 const spread=mode===6?1-progress:split
 cues.visible=selected<0&&!spread&&(mode===0||mode===1)
 orbit.rotation.set(pitch,yaw,0,'XYZ')
 model.rotation.set(rollAngle,mode===4?-.5*k:0,mode===3?.24*k:0)
 model.position.set(0,0,0)
 spinner.rotation.x=.39+(mode===1?progress*14*pi:0)
 rudder.rotation.y=mode===4?.42*k:0
 for(const {a,side,flap,elevator} of moving){
   a.rotation.z=mode===2?-side*.52*Math.sin(f*pi):0
   elevator.rotation.z=mode===3?-.52*k:0
   flap.rotation.z=mode===5?.73*k:0
 }
 const order=[0,3,5,4,2,2,1,1,3,1,2,3]
 partList.forEach((g,i)=>{
   const phase=mode===6?Math.max(0,Math.min(1,progress*6-order[i])):1
   g.visible=selected<0?mode!==6||phase>0:selected===i
   g.position.copy(g.userData.offset).multiplyScalar(selected>=0?0:mode===6?1-phase:spread)
 })
 if(selected>=0)model.position.copy(centers[selected]).negate()
 else model.position.set(.9-1.24*spread,0,0)
 let half=Math.max(3.12+spread*1.72,(5.6+spread*1.9)*h/w)
 if(selected>=0){
   const bounds=new T.Box3().setFromObject(partList[selected],true)
   const size=bounds.getSize(new V())
   half=Math.max(size.y,size.x*h/w,.2)*.66
 }
 if(mode===2||mode===5)half=Math.max(half,3.8,6.35*h/w)
 if(mode===4)half=Math.max(half,5.25,5.8*h/w)
 if(cues.visible)half=Math.max(half,6.1*h/w)
 half/=zoom
 Object.assign(camera,{top:half,bottom:-half,left:-half*w/h,right:half*w/h})
 camera.updateProjectionMatrix();renderer.render(scene,camera)
}
function resize(){renderer.setSize(mount.clientWidth,mount.clientHeight);render()}
function stop(){
 cancelAnimationFrame(raf);cancelAnimationFrame(transition);playing=false
 $('runFlight').textContent='پخش'
}
function update(){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===selected+1))
 modes.forEach((b,j)=>b.setAttribute('aria-pressed',j+1===mode))
 $('airTime').value=Math.round(progress*1000)
 $('airDeck').hidden=mode===0
 $('spread').value=Math.round(split*100)
 $('split').textContent=selected>=0?'همهٔ قطعات':split?'بستن قطعات':'نمای بازشده'
 $('description').textContent=captions[mode]
 if(selected>=0){
  const card=$('part-'+selected)
  $('description').textContent=card.querySelector('p').textContent
  const link=document.createElement('a');link.className='materialLink';link.textContent=card.querySelector('strong').textContent+' ←';link.href='#'+card.id
  $('description').append(link)
  const target=['materials','tunnel','power','power','materials','weather','controls','controls','controls','materials','radar','controls'][selected]
  if(target!=='materials'){
   const learn=document.createElement('a')
   learn.href='#'+target
   learn.className='materialLink'
   learn.textContent='آزمایش مرتبط ←'
   $('description').append(learn)
  }
 }
 render()
}
function select(i){
 stop();selected=i;mode=0;progress=0;zoom=1
 yaw=i===10?1.05:i===2?-1.28:-.74;pitch=[1,7,8,9,11].includes(i)?.81:.38
 update()
}
buttons.forEach((b,i)=>b.onclick=()=>select(i-1))
function play(){
 if(playing){stop();return}
 playing=true
 if(progress>=1)progress=0
 const duration=mode===6?8700:mode===1?5400:4200
 const start=performance.now()-duration*progress
 $('runFlight').textContent='مکث'
 function tick(now){
   progress=Math.min(1,Math.max(0,(now-start)/duration))
   $('airTime').value=progress*1000
   render()
   if(progress<1)raf=requestAnimationFrame(tick);else stop()
 }
 raf=requestAnimationFrame(tick)
}
modes.forEach((b,i)=>b.onclick=()=>{
 stop();selected=-1;split=0;mode=i+1;zoom=1
 pitch=mode===2?.14:mode===4?pi/2:.28
 yaw=mode===2||mode===4?pi/2:mode===1?-.61:mode===3?0:mode===5?1.83:-.55
 progress=reduce.matches?.5:0
 update()
 if(!reduce.matches)play()
})
$('runFlight').onclick=play
$('airTime').oninput=e=>{stop();progress=e.target.value/1000;render()}
$('spread').oninput=e=>{stop();selected=-1;mode=0;split=e.target.value/100;zoom=1;update()}
$('split').onclick=()=>{
 if(selected>=0){select(-1);return}
 stop();mode=0;zoom=1
 const from=split,to=from>0?0:1,start=performance.now()
 function step(now){
  const t=reduce.matches?1:Math.min(1,(now-start)/640)
  split=from+(to-from)*t*t*(3-2*t);update()
  if(t<1)transition=requestAnimationFrame(step)
 }
 transition=requestAnimationFrame(step)
}
$('reset').onclick=()=>{split=0;select(-1)}
$('more').onclick=()=>{zoom=Math.min(3,zoom*1.25);render()}
$('less').onclick=()=>{zoom=Math.max(.56,zoom/1.25);render()}
$('rotate').onclick=()=>{yaw+=pi/4;render()}
$('topView').onclick=()=>{pitch=pi/2;yaw=0;render()}
let drag
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,0];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!drag||!canvas.hasPointerCapture(e.pointerId))return
 const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
 drag=[e.clientX,e.clientY,drag[2]+Math.abs(dx)+Math.abs(dy)]
 pitch=Math.max(-pi/2,Math.min(pi/2,pitch+dy*.01));yaw+=dx*.012;render()
}
canvas.onpointerup=e=>{
 if(!drag||drag[2]>5||selected>=0)return
 const r=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
 let hit=ray.intersectObjects(partList.filter(p=>p.visible),true)[0]?.object
 if(hit){while(hit.parent!==model)hit=hit.parent;select(partList.indexOf(hit))}
}
mount.append(canvas)
canvas.setAttribute('aria-label','هواپیمای ملخی سه‌بعدی با قطعات جداشدنی')
canvas.setAttribute('role','img')
$('explorer').hidden=false
$('airControls').hidden=false
$('tools').hidden=false
resize();update()
$('poster').hidden=true
new ResizeObserver(resize).observe(mount)
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(mount)
document.querySelectorAll('.findPart').forEach((b,i)=>{
 b.hidden=false
 b.onclick=()=>{select(i);mount.scrollIntoView({block:'center'});buttons[i+1].focus({preventScroll:true})}
})

}
