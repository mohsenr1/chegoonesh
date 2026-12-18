import * as Three from 'three'
import {aircraft} from './fleet-data.mjs'

export function makePlane(index){
 const [,length,span,count]=aircraft[index]
 const body=new Three.Group()
 const props=[]
 const paints=new Map()
 const white=0xfaf7eb, blue=0x147697, glass=0x163750, orange=0xff9134
 const [radius,wingHeight,sweep,tailHeight]=[
  [.071,.056,.015,.014],[.059,-.036,.128,.045],[.051,.055,.014,.178],[.05,-.037,.222,.046]
 ][index]
 function mesh(parent,geometry,color,left,up,fore){
  if(!paints.has(color))paints.set(color,new Three.MeshStandardMaterial({color,roughness:.42,metalness:.16,side:Three.DoubleSide}))
  geometry.userData.local=true
  const part=new Three.Mesh(geometry,paints.get(color))
  part.position.set(left,up,fore)
  parent.add(part)
  return part
 }
 function oval(color,left,up,fore,width,height,depth){
  const part=mesh(body,new Three.SphereGeometry(1,24,16),color,left,up,fore)
  part.scale.set(width,height,depth)
  return part
 }
 function panel(points,color,up,thickness){
  const outline=new Three.Shape(points.map(([across,along])=>new Three.Vector2(across,-along)))
  const surface=mesh(body,new Three.ExtrudeGeometry(outline,{depth:thickness,bevelEnabled:false}),color,0,up-thickness/2,0)
  surface.rotation.x=-Math.PI/2
  return surface
 }
 const profile=[[-.5,0],[-.492,.34],[-.473,.62],[-.44,.84],[-.385,1],[.21,1],[.3,.9],[.418,.44],[.49,.13],[.5,0]]
 const hull=mesh(body,new Three.LatheGeometry(profile.map(([position,scale])=>new Three.Vector2(radius*scale,position)),32),white,0,0,0)
 hull.rotation.x=Math.PI/2
 if(index===0){hull.scale.y=.948;hull.position.z=.026}
 oval(glass,0,radius*.56,index===0?-.26:-.43,radius*.8,radius*.39,index===0?.107:.032)
 const windows=[2,8,18,38][index]
 for(const side of [-1,1]){
  const tip=side*.5
  const chord=[.12,.06,.09,.055][index]
  const lead=[-.195,-.132,-.156,-.224][index]
  const tipFront=lead+sweep
  panel([[0,lead],[tip*.94,tipFront],[tip,tipFront+.012],[tip,tipFront+chord],[tip*.37,lead+.204],[0,lead+(index===3?.322:.214)]],0xc2dfeb,wingHeight,.016)
  panel([[tip*.95,tipFront],[tip,tipFront+.012],[tip,tipFront+chord],[tip*.95,tipFront+chord]],blue,wingHeight+.001,.018)
  if(index===1||index===3)oval(blue,tip*.995,wingHeight+.018,tipFront+.034,.0025,.033,.022)
  const tailSpan=[.154,.212,.148,.19][index]
  panel([[0,.314],[side*tailSpan,.408],[side*tailSpan,.454],[0,.468]],blue,tailHeight,.012)
  for(let row=0;row<(index===3?2:1);row++){
   for(let seat=0;seat<windows;seat++){
    const along=index===0?-.18+seat*.102:-.353+.57*seat/windows
    oval(glass,side*radius*(row?.84:.978),radius*(row?.55:.13),along,.004,index===0?.027:.007,index===0?.036:.0048)
   }
  }
 }
 const fin=new Three.Shape([new Three.Vector2(.285,0),new Three.Vector2(.407,.195),new Three.Vector2(.462,.195),new Three.Vector2(.47,0)])
 const vertical=mesh(body,new Three.ExtrudeGeometry(fin,{depth:.014,bevelEnabled:false}),blue,.007,0,0)
 vertical.rotation.y=-Math.PI/2
 const mounts=[
  [[0,0,-.409,.045]],
  [[-.097,.036,.29,.033],[0,.104,.318,.033],[.097,.036,.29,.033]],
  [[-.193,.021,-.121,.036],[.193,.021,-.121,.036]],
  [-.331,-.183,.183,.331].map(across=>[across,-.101,-.204+Math.abs(across)*.46,.049])
 ][index]
 for(const [across,up,along,size] of mounts){
  if(index===1&&across)oval(white,across*.59,up,along,.052,.009,.045)
  if(index===3)oval(white,across,-.064,along+.039,.01,.052,.072)
  const pod=mesh(body,new Three.CylinderGeometry(size,size*.76,.135,28),orange,across,up,along)
  pod.name='nacelle'
  pod.rotation.x=-Math.PI/2
  oval(glass,across,up,along-.068,size*.91,size*.91,.004)
  oval(white,across,up,along-.075,size*.31,size*.31,.016)
  if(count===1||count===2){
   const hub=new Three.Group()
   // Undo the body's unequal X/Y scale before spinning a rigid propeller.
   const bearing=new Three.Group()
   body.add(bearing)
   bearing.position.set(across,up,along-.08)
   bearing.scale.x=length/span
   bearing.add(hub)
   props.push(hub)
   const blades=index===0?2:6
   for(let blade=0;blade<blades;blade++){
    const angle=blade*Math.PI*2/blades
    const reach=index===0?.052:.036
    const part=mesh(hub,new Three.SphereGeometry(1,12,8),glass,-reach*Math.sin(angle),reach*Math.cos(angle),0)
    part.scale.set(.008,reach,.005)
    part.rotation.z=angle
   }
  }
 }
 body.scale.set(span,length,length)
 return {body,props}
}
