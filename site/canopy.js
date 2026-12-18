import * as Three from 'three'
import {batch,polar,turn} from './railway.js'

export function grow(world,buds){
 let seed=13037
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const bark=new Three.MeshStandardMaterial({vertexColors:true,roughness:1})
 const wood=new Three.Group()
 const crown=new Three.Group()
 world.add(wood,crown)
 const positions=[],tones=[],autumn=[],faces=[]
 const clusters=[],anchors=[],blooms=[]
 const branch=(points,widths)=>{
   const path=new Three.CatmullRomCurve3(points)
   const sides=14,segments=(points.length-1)*6
   const geometry=new Three.TubeGeometry(path,segments,1,sides)
   const coords=geometry.getAttribute('position'),colors=[]
   const grain=Array.from({length:sides},()=>random())
   for(let ring=0;ring<=segments;ring++){
     const fraction=ring/segments
     const center=path.getPointAt(fraction)
     const value=path.getUtoTmapping(fraction)*(widths.length-1)
     const segment=Math.min(widths.length-2,Math.floor(value))
     const radius=Three.MathUtils.lerp(widths[segment],widths[segment+1],value-segment)
     for(let side=0;side<=sides;side++){
       const index=ring*(sides+1)+side
       const streak=grain[side%sides]
       const distance=radius*(.91+streak*.16+.04*Math.sin(ring*.45+side%sides))
       const vertex=new Three.Vector3().fromBufferAttribute(coords,index).sub(center).multiplyScalar(distance).add(center)
       coords.setXYZ(index,vertex.x,vertex.y,vertex.z)
       const tint=new Three.Color(0x693029).lerp(new Three.Color(0xd88048),streak*.78+.14)
       tint.multiplyScalar(.63+.37*Math.min(1,center.y/.5)).toArray(colors,index*3)
     }
   }
   geometry.setAttribute('color',new Three.Float32BufferAttribute(colors,3))
   geometry.computeVertexNormals()
   wood.add(new Three.Mesh(geometry,bark))
 }
 const trunk=[new Three.Vector3(0,-.12,0),new Three.Vector3(-.05,.38,.04),new Three.Vector3(.07,.87,0),new Three.Vector3(-.1,1.52,-.08),new Three.Vector3(.11,2.29,0),new Three.Vector3(-.1,3.16,.05),new Three.Vector3(.05,4.02,0)]
 branch(trunk,[.53,.35,.295,.25,.19,.113,.022])
 for(let index=0;index<11;index++){
   const direction=turn*index/11
   branch([trunk[2],polar(.28,.37,direction),polar(.57,.13,direction+.11),polar(.9+random()*.53,-.02,direction+.29)],[.16,.185,.124,.016])
 }
 function cluster(center,size,owner){
   clusters.push({center,size,owner})
   const mass=new Three.Mesh(new Three.IcosahedronGeometry(1,1),core)
   mass.position.copy(center)
   mass.scale.set(size*.81,size*.62,size*.81)
   mass.rotation.y=random()*turn
   crown.add(mass)
   for(let index=0;index<216;index++){
     const direction=random()*turn
     const elevation=random()*2-1
     const vector=polar(Math.sqrt(1-elevation*elevation),elevation,direction)
     const base=vector.clone().multiplyScalar(size*(.53+random()*.41))
     base.y*=.74
     base.add(center)
     const length=.13+random()*.145
     const towards=vector.clone()
     towards.y+=random()*.8-.05
     towards.normalize().multiplyScalar(length)
     const across=polar(length*(.19+random()*.11),length*(random()-.5)*.22,direction+Math.PI/2)
     const middle=base.clone().addScaledVector(towards,.49)
     const fold=middle.clone()
     fold.y+=length*.14
     const tip=base.clone().add(towards)
     tip.y-=length*.15
     const vertices=[base,middle.clone().sub(across),fold,middle.clone().add(across),tip]
     const start=positions.length/3
     const tint=random()*.37+.32+.28*vector.y
     const green=new Three.Color(0x06443d).lerp(new Three.Color(0x6eca59),tint*tint)
     const orange=new Three.Color(0xb02712).lerp(new Three.Color(0xffc638),tint)
     for(const [corner,vertex] of vertices.entries()){
       const factor=[.43,.81,.99,.62,1.12][corner]
       positions.push(...vertex.toArray())
       tones.push(...green.clone().multiplyScalar(factor).toArray())
       autumn.push(...orange.clone().multiplyScalar(factor).toArray())
     }
     faces.push(start,start+1,start+2,start+2,start+1,start+4,start,start+2,start+3,start+3,start+2,start+4)
   }
 }
 const core=new Three.MeshLambertMaterial({color:0x215c40})
 const string=new Three.MeshBasicMaterial({color:0xffce69})
 const knots=new Three.Group()
 world.add(knots)
 for(let index=0;index<buds.length;index++){
   const direction=index*turn/buds.length
   const upper=index%2===1
   const height=(upper?3.23:2.14)+.09*Math.sin(index*7)
   const reach=upper?1.41:1.98
   const elbow=polar(reach*.54,height-.54,direction+.16)
   const tip=polar(reach,height+.16,direction)
   const origin=trunk[upper?3:2]
   branch([origin,polar(.48,origin.y+.34,direction-.18),elbow,polar(reach*.84,height-.29,direction-.07),tip],[upper?.15:.185,.142,.105,.078,.02])
   for(const side of [-1,1]){
     const spray=polar(reach*(.78+random()*.13),height+.42+random()*.27,direction+side*.33)
     branch([elbow,polar(reach*.72,height+.03,direction+side*.15),spray],[.079,.056,.014])
     cluster(spray,.52+random()*.23,index)
   }
   cluster(tip,.48+random()*.13,index)
   const anchor=polar(reach+.265,height-.33,direction)
   anchors.push(anchor)
   const cord=new Three.Mesh(new Three.CylinderGeometry(.009,.009,.53,6),string)
   cord.position.copy(anchor)
   cord.position.y+=.49
   knots.add(cord)
 }
 for(let index=0;index<5;index++)cluster(polar(.48,3.98+random()*.19,index*turn/5),.65,-1)
 cluster(new Three.Vector3(-.08,4.31,0),.52,-1)
 batch(wood)
 batch(crown)
 batch(knots)
 const geometry=new Three.BufferGeometry()
 const summer=new Three.Float32BufferAttribute(tones,3)
 const fall=new Three.Float32BufferAttribute(autumn,3)
 geometry.setAttribute('position',new Three.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',summer)
 geometry.setIndex(faces)
 geometry.computeVertexNormals()
 crown.add(new Three.Mesh(geometry,new Three.MeshLambertMaterial({vertexColors:true,side:Three.DoubleSide})))
 const fruit=new Three.Group()
 world.add(fruit)
 const ruby=new Three.MeshPhongMaterial({color:0xe52333,shininess:38})
 const berry=new Three.SphereGeometry(.084,14,10)
 const gold=new Three.MeshLambertMaterial({color:0xffb12f})
 const petal=new Three.MeshLambertMaterial({color:0xff8caa,emissive:0x53111d})
 const petalGeometry=new Three.SphereGeometry(1,6,4)
 for(const {center,size,owner} of clusters){
   const flowers=new Three.Group()
   for(let index=0;index<7;index++){
     const direction=turn*random()
     const location=polar(size*.92,-.15+random()*.29,direction).add(center)
     if(index===0){
       const apple=new Three.Mesh(berry,ruby)
       apple.position.copy(location)
       fruit.add(apple)
       const blossom=new Three.Mesh(new Three.CylinderGeometry(.026,.041,.047,6),gold)
       blossom.position.copy(location)
       blossom.position.y-=.073
       fruit.add(blossom)
       continue
     }
     for(let side=0;side<5;side++){
       const angle=turn*side/5
       const part=new Three.Mesh(petalGeometry,petal)
       part.scale.set(.033,.035,.032)
       part.position.copy(location).add(new Three.Vector3(.038*Math.cos(angle),.038*Math.sin(angle),0))
       flowers.add(part)
     }
     const centerDot=new Three.Mesh(petalGeometry,gold)
     centerDot.scale.setScalar(.031)
     centerDot.position.copy(location)
     flowers.add(centerDot)
   }
   batch(flowers)
   blooms.push({flowers,owner})
   world.add(flowers)
 }
 batch(fruit)
 const bed=new Three.Group()
 const grass=new Three.MeshLambertMaterial({color:0x267142})
 const moss=new Three.MeshLambertMaterial({color:0x83b937})
 for(let index=0;index<150;index++){
   const angle=index*2.4
   const tuft=new Three.Mesh(petalGeometry,index%4?grass:moss)
   tuft.position.copy(polar(.52+random()*1.45,.022,angle))
   tuft.scale.set(.13+random()*.16,.08+random()*.14,.17)
   tuft.rotation.y=angle
   bed.add(tuft)
   if(index%3===0){
     const dot=new Three.Mesh(petalGeometry,index%2?gold:petal)
     dot.position.copy(tuft.position)
     dot.position.y+=tuft.scale.y
     dot.scale.setScalar(.036)
     for(let petalIndex=0;petalIndex<5;petalIndex++){
       const bloom=new Three.Mesh(petalGeometry,index%2?petal:gold)
       bloom.position.copy(dot.position).add(polar(.044,-.007,turn*petalIndex/5))
       bloom.scale.set(.029,.021,.033)
       bed.add(bloom)
     }
     bed.add(dot)
   }
 }
 batch(bed)
 world.add(bed)
 return {anchors,decorate(items){
   const warm=items.includes('autumn')
   core.color.set(warm?0x973811:0x215c40)
   geometry.setAttribute('color',warm?fall:summer)
   for(const {flowers,owner} of blooms)flowers.visible=items.includes('rose')||!!buds[owner]?.classList.contains('earned')
 }}
}
