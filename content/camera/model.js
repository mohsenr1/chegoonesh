import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const surface=document.createElement('canvas')
const context=surface.getContext('webgl2',{alpha:true,antialias:true})
if(context){
const view=document.querySelector('.viewer'), renderer=new T.WebGLRenderer({canvas:surface,context,alpha:true,antialias:true})
const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,80),body=new T.Group()
camera.position.z=15
scene.add(body);
const ink=0x202c33,silver=0xdde1d6,orange=0xff631e
let current
const parts=[]
function part(title,info,dx,dy,dz){
 current=new T.Group();body.add(current);current.userData={title,info,delta:new T.Vector3(dx,dy,dz)};parts.push(current)
}
function mesh(g,c,x,y,z,parent=current){
 const obj=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.36,metalness:.18}))
 obj.position.set(x,y,z);parent.add(obj);return obj
}
const box=(x,y,z,w,h,d,c,r=.08)=>mesh(new RoundedBoxGeometry(w,h,d,2,r),c,x,y,z)
function disc(x,y,z,r,h,c,parent=current,vertical=false){
 const m=mesh(new T.CylinderGeometry(r,r,h,72),c,x,y,z,parent)
 if(!vertical)m.rotation.x=Math.PI/2
 return m
}

const gold=0xffbc54
function ring(z,r,width,depth,c){
 const shape=new T.Shape()
 shape.absarc(0,0,r,0,Math.PI*2,false)
 const hole=new T.Path()
 hole.absarc(0,0,r-width,0,Math.PI*2,true)
 shape.holes.push(hole)
 return mesh(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:48}),c,0,0,z-depth/2)
}
function screw(x,y,z){
 disc(x,y,z,.057,.032,silver)
 box(x,y,z+.02,.08,.012,.01,ink)
}
function glass(z,r,c){
 const m=mesh(new T.SphereGeometry(r,48,24),c,0,0,z)
 m.scale.z=.22
 Object.assign(m.material,{transparent:true,opacity:.73,roughness:.09,metalness:.27})
 disc(-r*.36,r*.42,z+r*.21,r*.11,.01,0xb7f3ff)
}
part('عدسی جلو','نور از این شیشهٔ خمیده وارد لنز می‌شه. عدسی‌های جلو و عقب با هم تصویر رو روی حسگر می‌سازن.',0,0,6.15)
ring(2.12,1.08,.24,.17,ink);ring(2.22,1,.04,.025,silver)
ring(2.22,.88,.045,.02,0x457489);glass(2.09,.86,0x075788)
for(let i=0;i<6;i++)screw(.95*Math.cos(i*Math.PI/3),.95*Math.sin(i*Math.PI/3),2.21)
part('حلقهٔ فوکوس','با چرخوندن این حلقه، فاصله‌ای رو انتخاب می‌کنی که اجسام اونجا واضح دیده می‌شن.',0,0,4.55)
ring(1.75,1.09,.16,.53,ink);ring(1.98,1.13,.13,.07,orange)
for(let i=0;i<72;i++){const a=i*Math.PI/36;disc(1.09*Math.cos(a),1.09*Math.sin(a),1.73,.031,.39,0x47535c)}
part('دیافراگم','تیغه‌های روی هم، اندازهٔ سوراخ وسط رو تغییر می‌دن. توی آزمایش نور می‌تونی اثرش رو ببینی.',0,0,2.95)
ring(1.41,1.06,.17,.11,silver)
const leaves=[]
for(let i=0;i<9;i++){
 const shape=new T.Shape()
 shape.moveTo(.6,-.24);shape.lineTo(.92,-.36);shape.lineTo(.92,.36);shape.lineTo(.6,.24)
 const blade=mesh(new T.ShapeGeometry(shape),i%2?0x31404c:0x566974,0,0,1.37+i*.002)
 blade.rotation.z=i*Math.PI*2/9
 blade.material.side=T.DoubleSide
 leaves.push(blade)
}
part('عدسی عقب','این گروه عدسی به تمرکز پرتوها روی حسگر کمک می‌کنه. فاصله‌ها در این مدل آموزشی بزرگ‌نمایی شدن.',0,0,1.65)
ring(1.09,1.1,.38,.38,ink);ring(.93,1.13,.14,.07,silver);glass(1.12,.75,0x2ba6ae)
for(let i=0;i<9;i++)disc(.88*Math.cos(i*.16),.88*Math.sin(i*.16),.89,.044,.08,gold)
part('بدنه','بدنه جای قطعات رو ثابت نگه می‌داره و نمی‌ذاره نور از کنار وارد بشه. حلقهٔ فلزی محل نصب لنزه.',0,0,0)
const panel=new T.Shape()
panel.moveTo(-2.3,-1.34);panel.lineTo(2.3,-1.34);panel.lineTo(2.3,1.34);panel.lineTo(-2.3,1.34)
const aperture=new T.Path();aperture.absarc(0,0,1.04,0,Math.PI*2,true);panel.holes.push(aperture)
mesh(new T.ExtrudeGeometry(panel,{depth:.11,bevelSize:.045,bevelThickness:.045,curveSegments:48}),orange,0,0,.49)
ring(.72,1.24,.2,.17,silver);ring(.81,1.14,.10,.045,ink)
for(let i=0;i<6;i++)screw(1.19*Math.cos(i*Math.PI/3),1.19*Math.sin(i*Math.PI/3),.81)
for(const side of [-1,1]){
 box(side*2.19,0,.04,.32,2.8,1.29,orange)
 box(side*2.38,.67,.06,.24,.34,.23,silver)
}
box(0,-1.32,.04,4.59,.18,1.26,ink)
for(let i=0;i<6;i++)box(-2.1+i*.11,-.16,.68,.054,1.7,.1,0x963c1e)
disc(1.82,.64,.68,.13,.1,ink)
part('کنترل‌ها و فلاش','دکمهٔ نارنجی برای گرفتن عکسه. فلاش می‌تونه برای یک لحظه سوژه رو روشن کنه.',0,1.65,0)
box(0,1.36,0,4.65,.53,1.42,silver,.16)
box(0,1.64,0,1.48,.65,1.26,ink,.17)
box(0,1.66,.64,.98,.3,.06,silver)
box(0,1.66,.68,.77,.21,.05,0x346878)
box(-1.51,1.35,.74,.98,.36,.1,ink)
for(let i=0;i<9;i++)box(-1.88+i*.09,1.35,.81,.072,.22,.07,0xfff5dc)
disc(-1.54,1.68,0,.4,.18,ink,current,true)
disc(-1.54,1.81,0,.29,.12,orange,current,true)
disc(1.59,1.73,0,.44,.2,ink,current,true)
disc(1.59,1.84,0,.38,.04,silver,current,true)
for(let i=0;i<12;i++)disc(1.59+.3*Math.cos(i*Math.PI/6),1.87,.3*Math.sin(i*Math.PI/6),.024,.02,ink,current,true)
part('شاتر','این پرده‌های نازک جلوی حسگر حرکت می‌کنن و زمان نورگیری رو تعیین می‌کنن.',0,1.35,-2.55)
for(const sign of [-1,1]){
 box(sign*1.03,0,.33,.23,1.68,.16,ink)
 box(0,sign*.77,.33,2,.16,.16,ink)
 screw(sign*1.03,.7,.43);screw(sign*1.03,-.7,.43)
}
const curtains=[box(0,0,.32,1.88,1.36,.025,0x354854,.005),box(0,0,.36,1.88,1.36,.025,0x506273,.005)]
part('حسگر','میلیون‌ها نقطهٔ حساس به نور روی این تراشه قرار دارن. هر نقطه مقدار نور رسیده رو به سیگنال تبدیل می‌کنه.',0,0,-3.9)
box(0,0,.06,2.13,1.6,.18,ink);box(0,0,.17,1.82,1.3,.07,gold)
box(0,0,.22,1.71,1.19,.04,0x128299)
for(let i=0;i<17;i++)box(-.8+i*.1,0,.245,.008,1.12,.006,0x67bbc2)
for(let i=0;i<11;i++)box(0,-.5+i*.1,.245,1.63,.008,.006,0x67bbc2)
part('برد پردازش','پردازنده داده‌های حسگر رو می‌خونه و رنگ و روشنایی تصویر رو محاسبه می‌کنه. مسیرهای روی برد قطعات رو به هم وصل می‌کنن.',0,0,-5.7)
box(.34,0,-.17,3.3,2.25,.13,0x14725c)
for(let i=0;i<14;i++){
 box(.27,-.96+i*.14,-.095,2.95,.016,.01,0x95bd68)
 box(1.63,-.96+i*.14,-.05,.31,.072,.065,gold)
}
box(0,0,-.03,1.08,1.08,.11,ink)
for(let i=0;i<13;i++)for(const d of [-1,1]){
 box(d*.6,-.46+i*.076,-.055,.16,.032,.05,silver)
 box(-.46+i*.076,d*.6,-.055,.032,.16,.05,silver)
}
for(let i=0;i<4;i++)box(.99,-.75+i*.5,-.03,.49,.33,.11,ink)
part('باتری','باتری انرژی لازم برای حسگر، نمایشگر و پردازنده رو فراهم می‌کنه.',-1.6,-2.45,-1.4)
box(-1.69,0,-.04,.67,2.14,.85,ink)
box(-1.69,0,.395,.57,1.5,.025,0x647780)
for(let i=0;i<3;i++)box(-1.87+i*.18,1.08,0,.12,.04,.38,gold)
part('نمایشگر','دوربین رو بچرخون تا صفحهٔ پشتش رو ببینی. اینجا می‌تونی کادر و عکس ثبت‌شده رو بررسی کنی.',0,0,-7.85)
box(0,0,-.56,4.56,2.71,.29,ink,.14)
box(.24,0,-.73,3.56,2.23,.09,silver)
box(.24,0,-.79,3.43,2.13,.05,0x184665)
for(let i=0;i<4;i++)disc(-1.88,.9-i*.53,-.73,.16,.12,i===0?orange:0x697980)
for(const g of parts)g.userData.center=new T.Box3().setFromObject(g).getCenter(new T.Vector3())
scene.add(new T.HemisphereLight(0xfffcf4,0xc2dddd,1.9))
const light=new T.DirectionalLight(0xfff7eb,2.3);light.position.set(-4,7,4);scene.add(light)
const get=id=>document.getElementById(id)
const canvas=renderer.domElement,spread=get('spread')
let angle=-.98,tilt=.27,zoom=1,selected=-1,amount=1,animation
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
const buttons=['همهٔ قطعات',...parts.map(p=>p.userData.title)].map((name,i)=>{
 const b=document.createElement('button')
 const icon=i?get('material'+(i-1)).querySelector('.pic').cloneNode(true):document.createElement('span')
 if(!i){icon.className='allParts';icon.setAttribute('aria-hidden','true')}
 b.append(icon,document.createTextNode(name))
 b.onclick=()=>select(i-1);get('pieces').append(b);return b
})
function draw(){
 const w=view.clientWidth,h=view.clientHeight
 const small=w<560
 const aspect=w/h
 const full=selected===-1
 const height=full?Math.max(3.1+amount*1.9,(3.4+amount*5.65)/aspect):Math.max(1.55,parts[selected].userData.radius)*1.25*Math.max(1,1/aspect)
 const size=height/zoom*(small?1.07:1)
 Object.assign(camera,{left:-size*aspect,right:size*aspect,top:size,bottom:-size})
 camera.updateProjectionMatrix()
 if(canvas.clientWidth!==w||canvas.clientHeight!==h||!canvas.isConnected)renderer.setSize(w,h)
 body.rotation.set(tilt,angle,small&&full?amount*.59:0,'ZXY')
 body.position.set(0,0,0)
 parts.forEach((g,i)=>{
 g.visible=full||selected===i
 g.position.copy(full?g.userData.delta:g.userData.center).multiplyScalar(full?amount:-1)
 })
 if(full)body.position.copy(new T.Vector3(0,-.17,-.55+amount*.48).applyEuler(body.rotation))
 renderer.render(scene,camera)
}
for(const g of parts)g.userData.radius=new T.Box3().setFromObject(g).getBoundingSphere(new T.Sphere()).radius
const demo=document.createElement('div')
demo.className='eBar'
get('description').after(demo)
const shutter=get('curtainTime').cloneNode()
shutter.id='modelTime'
shutter.hidden=true
view.append(shutter)
const shutterTimeline=window.lessonTimeline(shutter,value=>{
 shutter.value=Math.round(value)
 window.dispatchEvent(new CustomEvent('shutterPosition',{detail:value}))
 shutter.setAttribute('aria-valuetext',get('curtainTime').getAttribute('aria-valuetext'))
},()=>6,view,canvas)
function select(i){
 shutter.hidden=i!==6
 if(i===6)shutterTimeline.restart()
 else shutterTimeline.stop()
 demo.replaceChildren()
 demo.hidden=i!==2&&i!==6
 if(!demo.hidden){
   const choice=get(i===2?'pupilChoice':'timeChoice')
   const label=document.createElement('label')
   label.className='lessonChoice'
   const menu=choice.cloneNode(true)
   menu.removeAttribute('id')
   menu.dataset.setting=choice.id
   menu.selectedIndex=choice.selectedIndex
   menu.onchange=()=>{
    choice.selectedIndex=menu.selectedIndex
    choice.dispatchEvent(new Event('change'))
    if(i===6)shutterTimeline.restart()
   }
   label.append(i===2?'دریچه':'زمان شاتر به ثانیه',menu)
   demo.append(label)
 }
 selected=i;zoom=1;angle=i<0?(amount?-.98:-.48):i===10?Math.PI-.4:-.39;tilt=.24
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i+1))
 get('description').textContent=i<0?'برای دیدن جزئیات، یک قطعه رو از مدل یا فهرست انتخاب کن. این مدل ساده‌شده‌ست و اندازه‌ها دقیق نیستن.':parts[i].userData.info
 if(i>=0){
 const target=get('material'+i)
 const link=document.createElement('a')
 link.href='#material'+i
 link.textContent=' جنس قطعه: '+target.querySelector('strong').textContent+' ←'
 link.className='materialLink'
 get('description').append(link)
 }
 get('label').textContent=(i<0?'مدل سه‌بعدی':parts[i].userData.title)+' • برای چرخاندن بکش'
 get('split').textContent=i>=0?'همهٔ قطعات':Number(spread.value)>0?'بستن دوربین':'باز کردن دوربین'
 draw()
}
select(-1)
view.querySelector('svg').style.display='none'
view.append(canvas);get('tools').hidden=false;get('explorer').hidden=false
get('rotate').onclick=()=>{angle+=.55;draw()}
get('more').onclick=()=>{zoom=Math.min(3,zoom*1.23);draw()}
get('less').onclick=()=>{zoom=Math.max(.6,zoom/1.23);draw()}
function expand(target){
 cancelAnimationFrame(animation)
 const start=performance.now(),from=amount
 spread.value=target*100
 select(-1)
 angle=target?-.98:-.48
 function step(t){
 const k=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,(t-start)/700)
 amount=from+(target-from)*k*k*(3-2*k)
 draw()
 if(k<1)animation=requestAnimationFrame(step)
 }
 animation=requestAnimationFrame(step)
}
get('split').onclick=()=>expand(selected>=0||+spread.value===0?1:0)
get('reset').onclick=()=>expand(1)
spread.oninput=()=>{
 cancelAnimationFrame(animation);amount=+spread.value/100
 if(selected>=0)select(-1)
 angle=-.48-.5*amount;zoom=1;get('split').textContent=amount?'بستن دوربین':'باز کردن دوربین';draw()
}
const ray=new T.Raycaster()
let last
canvas.onpointerdown=e=>{last={x:e.clientX,y:e.clientY,moved:0};canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!last||!canvas.hasPointerCapture(e.pointerId))return
 const dx=e.clientX-last.x,dy=e.clientY-last.y
 last.moved+=Math.abs(dx)+Math.abs(dy);last.x=e.clientX;last.y=e.clientY
 angle+=dx*.012;tilt=Math.max(-1.5,Math.min(1.5,tilt+dy*.01));draw()
}
canvas.onpointerup=e=>{
 if(!last||last.moved>6||selected>=0)return
 const r=canvas.getBoundingClientRect()
 ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},camera)
 const hit=ray.intersectObjects(parts,true)[0]
 if(hit)select(parts.indexOf(hit.object.parent))
}
new ResizeObserver(()=>{renderer.setSize(view.clientWidth,view.clientHeight);draw()}).observe(view)


let radiusBefore
window.addEventListener('cameraExposure',({detail:{open,close,radius}})=>{
 if(radiusBefore!==radius){
  for(const blade of leaves){
   const pos=blade.geometry.attributes.position
   for(let j=0;j<pos.count;j++)if(pos.getX(j)<.8){
    pos.setXY(j,.6*radius,Math.sign(pos.getY(j))*.24*radius)
   }
   pos.needsUpdate=true
  }
  radiusBefore=radius
 }
 curtains[0].scale.y=1-open
 curtains[0].position.y=-.68*open
 curtains[1].scale.y=close
 curtains[1].position.y=.68*(1-close)
 curtains.forEach(c=>c.visible=c.scale.y>.00001)
 draw()
})
get('shutterModel').hidden=false
get('shutterModel').onclick=()=>select(6)
window.dispatchEvent(new Event('cameraReady'))
}
