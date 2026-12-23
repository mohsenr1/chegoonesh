import * as T from 'three'
import {feature} from 'topojson-client'
import atlas from 'world-atlas/countries-110m.json'
const V=T.Vector3, pi=Math.PI, clamp=v=>Math.max(0,Math.min(1,v))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const dark=0x14384a, gold=0xffbc53, green=0x087873, coral=0xff7442, blue=0x6edaef
function group(p,x=0,y=0,z=0){
 const g=new T.Group();p.add(g);g.position.set(x,y,z);return g
}
function obj(p,geometry,color,x,y,z,shine=false){
 const material=shine?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.43,metalness:.16})
 const m=new T.Mesh(geometry,material);p.add(m);m.position.set(x,y,z);return m
}
const box=(p,c,x,y,z,w,h,d)=>obj(p,new T.BoxGeometry(w,h,d),c,x,y,z)
const tube=(p,c,x,y,z,r,h)=>obj(p,new T.CylinderGeometry(r,r,h,48),c,x,y,z)
const ball=(p,c,x,y,z,r)=>obj(p,new T.SphereGeometry(r,20,14),c,x,y,z,true)
function rod(p,c,a,b,r=.025){
 const v=b.clone().sub(a),center=a.clone().lerp(b,.5)
 const m=tube(p,c,...center.toArray(),r,v.length())
 m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 return m
}
function chip(root){
 root.rotation.x=.74
 box(root,dark,0,-.45,0,7.5,.57,5.75)
 box(root,green,0,-.15,0,7.3,.13,5.55)
 for(let i=-6;i<=6;i++)for(let d of [-1,1])box(root,gold,i*.52,-.4,d*3,.23,.18,.58)
 const pixels=[]
 for(let r=0;r<3;r++)for(let i=0;i<4;i++)pixels.push(box(root,0x263344,-3.39+i*.28,.14,.81-r*.29,.24,.14,.25))
 const dots=[],values=[2,5,1,4,3,1,4,2,5,2,3,5]
 for(let r=0;r<4;r++)for(let i=0;i<4;i++){
 const x=i*1.35-1.6,z=r*1.27-2
 box(root,r===3?gold:0x5caad0,x,0,z,1.26,.15,1.16)
 box(root,dark,x,.08,z,1.11,.1,1.01)
 if(r===3)continue
 const n=values[r*4+i]
 for(let j=0;j<n;j++){
 const dx=(j%3-1)*.27,dz=(Math.floor(j/3)-.5)*.32
 dots.push({r,i,x:x+dx,z:z+dz,m:ball(root,blue,0,0,0,.108),photon:ball(root,0xffdb58,0,0,0,.082)})
 }
 }
 box(root,coral,-3,.12,1.81,1.03,.31,1.03)
 for(let i=0;i<4;i++)box(root,gold,-3.4+i*.22,.29,1.81,.1,.07,.63)
 return {width:9,height:6.9,update(t){
 const phase=clamp((t-.21)/.79)*15
 for(const d of dots){
 const arrival=.035+(d.i+d.r)*.022
 d.photon.position.set(d.x,.24+1.8*clamp((arrival-t)/.14),d.z)
 d.photon.visible=t<arrival
 const start=(2-d.r)*5,local=phase-start
 const rows=Math.min(3-d.r,Math.floor(phase/5)+clamp(phase%5))
 d.m.position.set(d.x-1.35*clamp((local-1)/(d.i+1))*(d.i+1),.26,d.z+rows*1.27)
 d.m.visible=t>=arrival&&local<d.i+2
 }
 const n=Math.min(12,Math.floor(phase/5)*4+Math.max(0,Math.floor(phase%5)-1))
 const ordered=values.slice(8).concat(values.slice(4,8),values.slice(0,4))
 pixels.forEach((m,i)=>m.material.color.setScalar(i<n?(ordered[i]/5)**2:.017))
 return 'خروجی به ترتیب خواندن: '+(ordered.slice(0,n).map(x=>x.toLocaleString('fa')).join('، ')||'هنوز خالیه')
 }}
}
function darkroom(root){
 root.rotation.set(.13,.41,0)
 const wood=0x99512c,brass=0xe6a348
 box(root,wood,1.85,-1.7,0,4,.2,2.7)
 box(root,wood,1.85,0,-1.28,4,3.4,.15)
 for(const x of [0,3.72])for(const z of [-1.23,1.23])box(root,brass,x,0,z,.17,3.6,.18)
 for(const z of [-1.22,1.22])box(root,wood,1.9,1.69,z,4,.17,.19)
 for(const s of [-1,1]){
 box(root,wood,0,.86*s,0,.16,1.58,2.48)
 box(root,wood,0,0,.66*s,.16,.15,1.16)
 }
 const brassRing=obj(root,new T.TorusGeometry(.17,.067,12,32),brass,-.1,0,0)
 brassRing.rotation.y=pi/2
 const plate=box(root,0xffedcd,3.72,0,0,.08,3.15,2.36)
 function tree(x){
 const tree=group(root,x,0,0)
 tube(tree,wood,0,-.75,0,.13,1.33)
 for(let i=0;i<3;i++)obj(tree,new T.ConeGeometry(.77-i*.13,1.03,16),[0x09956e,0x39c184,0x9aea75][i],0,.04+i*.46,0)
 ball(tree,coral,0,1.49,0,.12)
 return tree
 }
 tree(-3.64)
 const projection=tree(3.64)
 projection.rotation.z=pi;projection.scale.x=.05
 projection.scale.z=.82
 const lid=box(root,dark,-.2,0,0,.08,.51,.51)
 const rays=[]
 for(const y of [1.49,.62,-1.38]){
 const a=new V(-3.64,y,0),b=new V(3.64,-y,0),c=y<0?blue:y>1?coral:gold
 const line=rod(root,c,a,b,.018)
 const point=ball(root,c,0,0,0,.073)
 rays.push({a,b,line,point})
 }
 return {width:9.5,height:4.9,update(t){
 lid.position.y=clamp(t*9)*.74*(1-clamp((t-.93)*15))
 const record=clamp((t-.8)*7)
 plate.material.color.set(0xffedcd).lerp(new T.Color(0xbc9c75),record)
 projection.traverse(m=>{if(m.material){
 m.userData.original??=m.material.color.clone()
 m.material.color.copy(m.userData.original).lerp(new T.Color(0x513824),record)
 }})
 projection.visible=t>.48
 projection.traverse(m=>{if(m.material){m.material.transparent=true;m.material.opacity=clamp((t-.48)*3)}})
 for(const {a,b,line,point} of rays){
 const k=clamp((t-.1)/.4)
 line.visible=point.visible=k>0&&t<.96
 line.position.lerpVectors(a,b,k/2);line.scale.y=k
 point.position.lerpVectors(a,b,t<.5?k:((t-.5)*4)%1)
 }
 }}
}
function workshop(root){
 root.rotation.set(.35,-.3,0)
 const steel=0x94afb5
 box(root,dark,0,-1.56,0,7,.38,3)
 for(let x=-3;x<=3;x++)box(root,gold,x,-1.35,1.26,.05,.03,.35)
 const furnace=group(root,-2.35,0,0)
 box(furnace,0x954129,0,-.14,0,1.82,2.44,1.85)
 box(furnace,dark,0,-.16,.94,1.57,1.61,.12)
 const fire=box(furnace,coral,0,-.16,1.02,1.35,1.35,.08)
 fire.material.emissive.set(0xff4900)
 for(let i=0;i<6;i++)box(furnace,0xffaa68,0,i*.21-.72,1.1,1.22,.07,.1)
 tube(furnace,steel,0,1.3,0,.35,.55)
 tube(root,green,.48,-1,0,1.36,.74)
 const chuck=group(root,.48,-.5,0)
 tube(chuck,steel,0,0,0,1.29,.29)
 for(let i=0;i<16;i++)box(chuck,gold,1.24*Math.cos(i*pi/8),0,1.24*Math.sin(i*pi/8),.1,.2,.1)
 const glass=group(root,.48,-.15,0)
 const blank=tube(glass,blue,0,0,0,1.13,.37)
 const dome=obj(glass,new T.SphereGeometry(1.13,64,32,0,2*pi,0,pi/2),blue,0,.18,0)
 const tool=group(root,.48,1.65,0)
 box(root,green,2.52,.04,0,.74,2.8,.89)
 box(root,green,1.52,1.61,0,2.81,.45,.9)
 tube(tool,steel,0,.6,0,.21,1.35)
 tube(tool,green,0,0,0,.54,.27)
 const pad=tube(tool,gold,0,-.19,0,.48,.14)
 const spray=Array.from({length:15},(_,i)=>ball(root,blue,0,0,0,.042))
 const beam=box(root,coral,.48,.87,0,.04,1.13,.04)
 return {width:8.7,height:5.1,update(t){
 const grinding=t>.29&&t<.71,coating=t>=.71&&t<.89
 glass.position.set(.48-2.82*(1-clamp((t-.12)/.15)),t<.27?.1-.25*clamp((t-.12)/.15)+.47*Math.sin(clamp((t-.12)/.15)*pi):-.15,t<.27?1.31*(1-clamp((t-.12)/.15)):0)
 glass.scale.setScalar(.52+.48*clamp((t-.07)/.2))
 const cut=clamp((t-.29)/.22)
 const extra=.3955*(1-cut)
 blank.scale.y=1+extra/.37
 blank.position.y=extra/2
 dome.position.y=.185+extra
 dome.scale.y=.001+.35*cut
 for(const m of [blank,dome]){
 m.material.color.set(t<.15?0xff9a32:t<.51?0x9eb8b6:t<.79?0x89eafd:0x8384ef)
 m.material.transparent=true;m.material.opacity=1-.39*clamp((t-.51)/.2)
 }
 chuck.rotation.y=t*55
 fire.material.emissiveIntensity=.9+.26*Math.sin(t*90)
 tool.visible=t<.71
 tool.position.x=.48+(grinding?.57*Math.sin(t*47):0)
 tool.position.y=grinding?.295+extra+dome.scale.y*1.13:1.26
 pad.material.color.set(t<.51?0x545e68:0xffe6be)
 beam.visible=t>=.89;beam.position.x=.48+.83*Math.sin(t*81)
 spray.forEach((s,i)=>{
 const f=(t*10+i/15)%1
 s.visible=grinding||coating
 s.position.set(.48+Math.cos(i*2.4)*(coating?.87:f*1.23),coating?1.45-f:.21+Math.sin(f*pi)*.43,Math.sin(i*2.4)*(coating?.86:f))
 })
 }}
}

function wingWorkshop(root){
 root.rotation.set(.45,-.23,-.04)
 const layers=Array.from({length:4},()=>group(root))
 // Skin and ribs share a profile from the rounded nose to the trailing edge.
 const profile=(u,sign)=>.04*Math.sin(pi*u)+sign*.50*Math.sqrt(u)*(1-u**1.5)
 const stations=18
 const sections=[]
 for(let i=0;i<stations;i++){
  const x=(i/(stations-1)-.5)*7.1
  const p=group(root,x,0,0)
  sections.push(p)
  for(const z of [-.61,.43])box(p,gold,0,.03,z,.42,z<0?.35:.30,.09)
 }
 const ribs=[]
 for(let i=0;i<9;i++){
   const s=new T.Shape()
   s.moveTo(-1.35,0)
   for(const sign of [1,-1])for(let j=0;j<=48;j++){
    const u=sign>0?j/48:1-j/48
    s.lineTo(2.7*u-1.35,.91*profile(u,sign))
   }
   s.closePath()
   for(const [x,r] of [[-.88,.09],[-.3,.14],[.12,.1],[.68,.06]]){
    const hole=new T.Path();hole.absarc(x,.03,r,0,2*pi,true);s.holes.push(hole)
   }
   const rib=obj(layers[0],new T.ExtrudeGeometry(s,{depth:.085,bevelEnabled:false}),0xeaf7ff,-3.52+i*.87,0,0)
   rib.rotation.set(0,-pi/2,0,'ZYX');ribs.push(rib)
 }
 const panels=[]
 for(const sign of [1,-1]){
   const g=new T.PlaneGeometry(7.58,2.7,34,48)
   g.rotateX(-pi/2)
   const pos=g.attributes.position
   for(let j=0;j<pos.count;j++){
     const z=pos.getZ(j)
     pos.setY(j,profile(clamp((z+1.35)/2.7),sign))
   }
   g.computeVertexNormals()
   const sheet=obj(layers[1],g,0x7ec5df,0,0,0)
   sheet.material.side=T.DoubleSide;panels.push(sheet)
 }
 for(let i=0;i<2;i++){
   const hinge=group(layers[2],i?1.84:-1.84,0,1.37)
   box(hinge,i?coral:gold,0,0,.37,3.55,.14,.7)
   for(const x of [-1.4,0,1.4])box(hinge,dark,x,.09,.08,.13,.06,.24)
 }
 box(root,dark,-3.93,0,0,.25,1.1,3.4)
 for(let i=0;i<5;i++){
   const arrow=new T.ArrowHelper(new V(0,1,0),new V(-2.6+i*1.5,-2.05,1.3),1.2,0xffcb50,.26,.18)
   layers[3].add(arrow)
 }
 return {width:9.6,height:5.2,update(t){
  const bend=clamp((t-.8)*5)
  const deflect=x=>bend*((x+3.8)/7.6)**2*.97
  sections.forEach(p=>{p.position.y=deflect(p.position.x);p.rotation.z=bend*(p.position.x+3.8)*.033})
  ribs.forEach((r,i)=>{r.visible=t>=.15;r.rotation.z=bend*(r.position.x+3.8)*.033;r.position.y=(1-clamp((t-.15)*5-i*.035))*1.6+deflect(r.position.x)})
  panels.forEach((p,i)=>{
    p.visible=t>=.43
    p.position.y=(i?-1:1)*1.13*(1-clamp((t-.43)/.15))
    const a=p.geometry.attributes.position
    if(!p.userData.base)p.userData.base=a.array.slice()
    for(let j=0;j<a.count;j++)a.setY(j,p.userData.base[3*j+1]+deflect(a.getX(j)))
    a.needsUpdate=true;p.geometry.computeVertexNormals()
  })
  layers[2].visible=t>=.62
  layers[2].children.forEach(h=>{
    h.position.y=deflect(h.position.x)
    h.rotation.z=bend*(h.position.x+3.8)*.033
    h.rotation.x=.71*Math.sin(clamp((t-.62)/.18)*pi)
  })
  layers[3].visible=t>.8
  layers[3].children.forEach(a=>{
    a.position.y=-2.05+deflect(a.position.x)
    a.setLength(1.5,.32,.27)
   })
 }}
}
const isFlight=!!document.getElementById('aviation')
const sites=isFlight?[
 ['بوکسیت • گینه',10.94,-14.3,'منطقهٔ بوکه در گینه یکی از نواحی تولید بوکسیته. از بوکسیت آلومینا به دست می‌آد.'],
 ['بوکسیت • استرالیا',-32.8,116.5,'در غرب استرالیا هم بوکسیت استخراج می‌شه. آلومینا مادهٔ اولیه برای تولید فلز آلومینیومه.'],
 ['بال • ولز',53.18,-2.97,'بروتون در ولز • ایرباس ساخت اولین مجموعهٔ بال A350F رو در اینجا اعلام کرد.'],
 ['تجهیز • آلمان',53.05,8.79,'برمن در آلمان • مرحلهٔ تجهیز بال‌ها در برنامهٔ ایرباس.'],
 ['مونتاژ • فرانسه',43.62,1.36,'تولوز در فرانسه • محل برنامه‌ریزی‌شده برای پیوستن بال‌ها به بدنه.']
]:[
 ['مس • شیلی',-23,-69,'مس برای مسیرهای رسانای برد استفاده می‌شه. نقطهٔ نارنجی شمال شیلی رو نشون می‌ده.'],
 ['مس • پرو',-15,-72,'پرو هم مس تولید می‌کنه. بعد از پالایش، مس می‌تونه به فویل نازک مدار تبدیل بشه.'],
 ['لیتیوم • شیلی',-23.5,-68.3,'در نمکزار آتاکاما لیتیوم از شورابه به دست می‌آد. ترکیباتش در باتری کاربرد دارن.'],
 ['لیتیوم • استرالیا',-33.86,116.06,'اینجا در غرب استرالیا لیتیوم از سنگ استخراج می‌شه. مقصد کاربردی ما باتریه.'],
 ['دوربین • ژاپن',33.24,131.61,'اوئیتا از مراکز تولید دوربین‌های EOS کانن بوده.'],
 ['لنز • ژاپن',36.38,139.73,'توچیگی در ژاپن یکی از مراکز ساخت لنز نیکونه.'],
 ['مونتاژ • تایوان',24.15,120.69,'کانن در تایوان دوربین و لنز تولید می‌کنه.']
]
function globe(root){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#146494';ctx.fillRect(0,0,2048,1024)
 const countries=feature(atlas,atlas.objects.countries).features
 for(const country of countries){
 const geo=country.geometry
 if(!geo)continue
 ctx.fillStyle=(isFlight?['324','036','826','276','250']:['152','604','036','392','158']).includes(country.id)?'#ffcd72':'#6bcfa4'
 ctx.strokeStyle='#205e66';ctx.lineWidth=1.1
 for(const poly of geo.type==='Polygon'?[geo.coordinates]:geo.coordinates){
 ctx.beginPath()
 for(const ring of poly){
 ring.forEach(([lon,lat],i)=>ctx[i?'lineTo':'moveTo']((lon+180)*2048/360,(90-lat)*1024/180))
 ctx.closePath()
 }
 ctx.fill('evenodd');ctx.stroke()
 }
 }
 ctx.strokeStyle='#ffffff33'
 for(let i=0;i<24;i++){ctx.beginPath();ctx.moveTo(i*2048/24,0);ctx.lineTo(i*2048/24,1024);ctx.moveTo(0,i*1024/12);ctx.lineTo(2048,i*1024/12);ctx.stroke()}
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
 const earth=group(root)
 earth.add(new T.Mesh(new T.SphereGeometry(2.1,96,64),new T.MeshBasicMaterial({map:texture})))
 const pin=group(earth)
 const marker=ball(pin,0xff522d,0,0,0,.097)
 const halo=obj(pin,new T.TorusGeometry(.18,.022,10,40),0xffffff,0,0,.02,true)
 let previous=-1,from=new T.Quaternion(),target=new T.Quaternion()
 return {width:5.15,height:5.12,update(t,i){
 const [,lat,lon]=sites[i]
 if(previous!==i){
 from.copy(earth.quaternion)
 target.setFromEuler(new T.Euler(lat*pi/180,-(lon+90)*pi/180,0,'XYZ'))
 pin.position.set(0,0,2.14).applyQuaternion(target.clone().invert())
 pin.quaternion.copy(target).invert()
 previous=i
 }
 earth.quaternion.slerpQuaternions(from,target,t)
 halo.scale.setScalar(1+Math.sin(pi*t)*.6)
 marker.scale.setScalar(1+.25*Math.sin(t*pi))
 }}
}
function earlyGlider(parent){
 parent.rotation.set(.37,-.5,0)
 const body=group(parent),wood=0xb06a36,silk=0xffe6aa
 const ribs=[],cloth=[]
 for(const h of [-.57,.57]){
   const fabric=new T.PlaneGeometry(7.85,1.52,40,8)
   fabric.rotateX(-pi/2)
   const m=obj(body,fabric,silk,0,h,0)
   m.material.side=T.DoubleSide
   cloth.push(fabric)
   for(let i=-12;i<=12;i++){
     const x=i*.32
     const rib=group(body,x,h,0)
     for(let j=0;j<4;j++){
       const z=-.76+j*.38
       const y=v=>.145*(1-(v/.76)**2)
       rod(rib,wood,new V(0,y(z),z),new V(0,y(z+.38),z+.38),.017)
     }
     ribs.push(rib)
   }
 }
 for(const s of [-1,1]){
   for(const z of [-.45,.45]){
     for(let i=0;i<4;i++){
       const x=s*(.4+i*.78)
       rod(body,wood,new V(x,-.51,z),new V(x,.65,z),.034)
       if(i<3)rod(body,0xc0ad75,new V(x,-.48,z),new V(x+s*.78,.64,z),.009)
     }
   }
   for(const h of [-.5,.62]){
     rod(body,wood,new V(s*.4,h,.4),new V(s*.44,-.13,2.29),.032)
     rod(body,wood,new V(s*.4,h,-.4),new V(s*.1,.04,-2.36),.032)
   }
   box(body,silk,s*.16,.02,-2.25,.04,1.09,.57)
 }
 box(body,silk,0,-.12,2.23,2.36,.06,.47)
 const arrows=[-1,1].map(s=>{
   const vector=new T.ArrowHelper(new V(0,1,0),new V(s*3,.83,0),.7,0x68f7f6,.25,.19)
   body.add(vector);return vector
 })
 return {width:9.6,height:6,update(t){
  const twist=clamp((t-.12)*4)*(1-clamp((t-.55)*4))
  const bank=clamp((t-.4)*3.5)
  body.rotation.z=.24*bank
  const angle=x=>twist*.42*Math.sign(x)*clamp((Math.abs(x)-2.15)/1.77)
  for(const rib of ribs)rib.rotation.x=-angle(rib.position.x)
  for(const fabric of cloth){
   const a=fabric.attributes.position
   if(!fabric.userData.initial)fabric.userData.initial=a.array.slice()
   for(let i=0;i<a.count;i++){
    const x=a.getX(i),z=fabric.userData.initial[i*3+2],h=.12*(1-(z/.76)**2),v=angle(x)
    a.setY(i,h*Math.cos(v)+z*Math.sin(v));a.setZ(i,z*Math.cos(v)-h*Math.sin(v))
   }
   a.needsUpdate=true;fabric.computeVertexNormals()
  }
  arrows.forEach((v,i)=>v.setLength(.79+(i?1:-1)*twist*.45,.24,.21))
 }}
}
const scripts={
 glider:[earlyGlider,[
 ['بال‌های هم‌زاویه',0,'به فلش‌های آبی نگاه کن. در این حالت دو نوک بال نیروی برابر دارن.'],
 ['پیچاندن',.39,'سیم‌ها زاویهٔ دو نوک بال رو در جهت مخالف عوض می‌کنن. اندازهٔ فلش‌ها رو مقایسه کن.'],
 ['غلتیدن',.66,'سمتی که برا بیشتره بالا می‌ره. هواپیما دور محور طولی می‌چرخه.'],
 ['مقایسه',1,'حالا حرکت شهپرها رو در هواپیمای بالای صفحه ببین. وظیفه شبیهه ولی بخش کوچک‌تری حرکت می‌کنه.']]],
 wingShop:[wingWorkshop,[
 ['تیرها',0,'دو تیر طولی، از ریشه تا نوک بال کشیده می‌شن.'],
 ['دنده‌ها',.41,'دنده‌های سفید بین دو تیر زرد قرار می‌گیرن. از بغل نگاه کن تا گردی جلوی هر دنده رو ببینی.'],
 ['پوسته',.58,'پوستهٔ بالا و پایین به تیرها و دنده‌ها متصل می‌شه.'],
 ['لولاها',.71,'فلپ زرد و شهپر نارنجی رو روی لبهٔ عقب ببین.'],
 ['آزمون بار',1,'فلش‌ها نیروی رو به بالا رو نشون می‌دن. برای اینکه خم شدن بال رو راحت ببینی، اون رو بیشتر از اندازهٔ واقعی نشون دادیم.']]],
 sensor:[chip,[
 ['نور',0,'نقطه‌های زرد نورن. خانه‌های حسگر با گرفتن نور، بار الکتریکی جمع می‌کنن.'],
 ['بار',.19,'گوی‌های آبی بسته‌های بار رو نشون می‌دن. تعداد بیشتر یعنی نور بیشتر.'],
 ['انتقال',.264,'ردیف نزدیک به نوار طلایی وارد اون می‌شه. بقیه هم یک ردیف جلو می‌رن.'],
 ['خواندن',.47,'بسته‌ها به سمت خروجی نارنجی می‌رن. هر بسته به یک عدد تبدیل می‌شه.'],
 ['تصویر',1,'۱۲ عدد رو روی شبکهٔ کوچک سمت چپ چیدیم. هر چی عدد بزرگ‌تره، اون نقطه روشن‌تره.']]],
 history:[darkroom,[
 ['اتاق تاریک',0,'این جعبه رو از بغل برش زدیم. در واقعیت داخلش باید تاریک باشه.'],
 ['روزنه',.26,'نور هر قسمت درخت در مسیر مستقیم از روزنه رد می‌شه.'],
 ['تصویر وارونه',.73,'نور قرمز از نوک درخت به پایین پرده می‌رسه. این تصویر روی پرده با بستن روزنه محو می‌شه.'],
 ['ثبت عکس',1,'روزنه بسته شد ولی عکس موند! اینجا ثبت روی صفحهٔ حساس نیپس رو خیلی سریع نشون دادیم. نوردهی واقعی طولانی بود و صفحه باید شسته می‌شد.']]],
 factory:[workshop,[
 ['کوره',.06,'توی کوره، مواد اون‌قدر داغ می‌شن که مثل عسل روان می‌شن. شیشه رو آروم سرد می‌کنیم تا بخش‌هاش به هم فشار نیارن.'],
 ['شیشهٔ خام',.275,'این تکهٔ شیشه هنوز عدسی نشده. بهش می‌گن «لقمه». محکم نگهش می‌داریم تا وقت تراش تکون نخوره.'],
 ['تراش',.41,'به لبه‌های شیشه نگاه کن. ابزار از لبه‌ها بیشتر می‌سابه تا وسط شیشه برجسته بمونه.'],
 ['پرداخت',.61,'با یک بالشتک نرم و مایعی که ذره‌های ریز توش داره، خراش‌های روی شیشه رو کمتر می‌کنیم. به این کار می‌گیم «پرداخت».'],
 ['پوشش',.81,'روی شیشه چند لایهٔ نازک می‌ذاریم تا نور کمتری برگرده. توی مدل، این پوشش رو بنفش نشون دادیم.'],
 ['آزمون',1,'در ایستگاه آزمون، شکل سطح رو با نور بررسی می‌کنیم. این مدل چند دستگاه جدا رو در یک نما خلاصه کرده.']]],
 world:[globe,sites.map(([name,,,detail])=>[name,1,detail])]
}
function init(node){
 const [make,stages]=scripts[node.id],isMap=make===globe
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio))
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-5,5,3,-3,.1,80)
 camera.position.z=20
 const turn=group(scene),model=make(group(turn))
 scene.add(new T.HemisphereLight(0xfffcf6,0xb6ccf6,1.9))
 const sun=new T.DirectionalLight(0xfff8d6,2.1);sun.position.set(-5,8,4);scene.add(sun)
 const panel=document.createElement('div')
 panel.className='theatre'
 panel.innerHTML='<div class="scenePlayer"><div class="screen"></div><div class="deck"><input type="range" dir="rtl" min="0" max="1000" aria-label="زمان پویانمایی"></div><div class="strip"></div></div><div class="caption"><strong></strong><p></p><output></output></div><button class="home">نمای اول</button><small>برای مکث یا ادامه روی مدل بزن. برای چرخاندن بکش. اندازه‌ها واقعی نیستن.</small>'
 const icon=node.querySelector('h2 .pic').cloneNode(true)
 panel.querySelector('.caption').prepend(icon)
 const q=s=>panel.querySelector(s),screen=q('.screen'),slider=q('input')
 const canvas=renderer.domElement
 canvas.setAttribute('role','img');canvas.setAttribute('aria-label',node.querySelector('h2').textContent)
 screen.append(canvas)
 const buttons=stages.map(([label],i)=>{
 const b=document.createElement('button');b.textContent=label;b.onclick=()=>jump(i);q('.strip').append(b);return b
 })
 let index=0,progress=isMap?1:0,frame,start,timeline
 const paint=()=>{
 const output=model.update(progress,index)
 renderer.render(scene,camera)
 if(output)q('output').textContent=output
 slider.value=progress*1000
 slider.setAttribute("aria-valuetext",stages[index][0])
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
 q('.caption strong').textContent=stages[index][0]
 q('.caption p').textContent=stages[index][2]
 }
 function stop(){cancelAnimationFrame(frame);timeline?.stop()}
 function tick(now){
 progress=clamp((now-start)/850)
 paint()
 if(progress<1)frame=requestAnimationFrame(tick);else stop()
 }
 function jump(i){
 stop();index=i;progress=stages[i][1]
 turn.rotation.set(0,0,0)
 if(isMap&&!reduced.matches){progress=0;start=performance.now();frame=requestAnimationFrame(tick)}
 paint()
 }
 if(!isMap){
  const overlay=document.createElement('div')
  overlay.className='sceneOverlay'
  q('.scenePlayer').append(overlay)
  overlay.append(q('.deck'),q('.strip'))
  slider.dataset.endHold='1800'
  timeline=window.lessonTimeline(slider,value=>{
   progress=value/1000
   index=Math.max(0,stages.findLastIndex(([,at])=>at<=progress))
   paint()
  },()=>15.5,screen,canvas)
  const cuts=stages.slice(1).map(([,at])=>at).filter(at=>at>0&&at<1)
  slider.style.setProperty('--track',window.chapterTrack(cuts))
 }else{q('.deck').hidden=true;q('small').textContent='کره رو بچرخون • مکان‌ها تقریبی‌اند و مسیر تأمین یک محصول مشخص نیستن.'}
 const reset=q('.home')
 window.lessonReset(reset)
 q('.scenePlayer').append(reset)
 reset.onclick=()=>jump(0)
 let prev
 canvas.onpointerdown=e=>{prev=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
 if(!prev||!canvas.hasPointerCapture(e.pointerId))return
 turn.rotation.y+=(e.clientX-prev[0])*.012
 turn.rotation.x=Math.max(-1.5,Math.min(1.5,turn.rotation.x+(e.clientY-prev[1])*.012))
 prev=[e.clientX,e.clientY];paint()
 }
 function resize(){
 const w=screen.clientWidth,h=screen.clientHeight
 if(!w||!h)return
 renderer.setSize(w,h)
 const half=Math.max(model.width*h/w,model.height)/2
 Object.assign(camera,{left:-half*w/h,right:half*w/h,top:half,bottom:-half});camera.updateProjectionMatrix();paint()
 }
 node.querySelector('h2').after(panel)
 node.querySelectorAll('[data-wing-stage]').forEach(button=>{
  button.hidden=false
  button.onclick=()=>{
   jump(+button.dataset.wingStage)
   panel.scrollIntoView({block:'center'})
   q('.strip').children[+button.dataset.wingStage].focus({preventScroll:true})
  }
 })
 resize()
 new ResizeObserver(resize).observe(screen)
 if(isMap)new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop()}).observe(panel)
}
for(const id in scripts){
 const node=document.getElementById(id)
 if(!node)continue
 const observer=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return
 observer.disconnect()
 try{init(node)}catch{node.querySelector('.theatre')?.remove();node.querySelector('details')?.setAttribute('open','')}
 },{rootMargin:'500px'})
 observer.observe(node.querySelector('h2'))
}
