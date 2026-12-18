import * as Three from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const turn=Math.PI*2
export const polar=(radius,height,angle)=>new Three.Vector3(radius*Math.sin(angle),height,radius*Math.cos(angle))
export function batch(parent){
 const buckets=new Map()
 for(const mesh of [...parent.children]){
   if(!mesh.isMesh||mesh.material.transparent)continue
   mesh.updateMatrix()
   const geometry=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone()
   geometry.applyMatrix4(mesh.matrix)
   geometry.deleteAttribute('uv')
   if(!buckets.has(mesh.material))buckets.set(mesh.material,[])
   buckets.get(mesh.material).push(geometry)
   parent.remove(mesh)
 }
 for(const [material,list] of buckets)parent.add(new Three.Mesh(mergeGeometries(list),material))
}
const enamel=(color,shine=32)=>new Three.MeshPhongMaterial({color,shininess:shine,specular:0x665644})
const brass=enamel(0xffbf4f,68),steel=enamel(0x263454),red=enamel(0xd73330)
const glass=new Three.MeshBasicMaterial({color:0xffec9f})
const sleeper=enamel(0x7f4231),rim=enamel(0xc3b291)
function add(parent,shape,finish,position){
 const mesh=new Three.Mesh(shape,finish)
 mesh.position.set(...position)
 parent.add(mesh)
 return mesh
}
const block=(parent,material,size,position,edge=.008)=>add(parent,new RoundedBoxGeometry(...size,1,edge),material,position)
function cylinder(parent,material,radius,length,position,axis='y',top=radius){
 const mesh=add(parent,new Three.CylinderGeometry(top,radius,length,20),material,position)
 if(axis==='x')mesh.rotation.z=-Math.PI/2
 if(axis==='z')mesh.rotation.x=Math.PI/2
 return mesh
}

export function railway(world,halo){
 const radius=2.44,track=new Three.Group()
 world.add(track)
 for(const gauge of [-.104,.104]){
   add(track,new Three.TorusGeometry(radius+gauge,.018,8,144),rim,[0,.056,0]).rotation.x=Math.PI/2
 }
 const ties=new Three.InstancedMesh(new Three.BoxGeometry(.074,.044,.37),sleeper,96)
 const placement=new Three.Object3D()
 for(let index=0;index<ties.count;index++){
   const angle=index*turn/ties.count
   placement.position.copy(polar(radius,.022,angle))
   placement.rotation.y=angle
   placement.updateMatrix()
   ties.setMatrixAt(index,placement.matrix)
 }
 world.add(ties)
 const vehicles=[],axles=[],rods=[]
 for(const [index,paint] of [red,enamel(0x10a9aa),enamel(0xf29519),enamel(0x7855be)].entries()){
   const car=new Three.Group()
   world.add(car)
   vehicles.push(car)
   const length=index ? .574 : .75
   block(car,steel,[length,.062,.294],[0,.225,0])
   block(car,brass,[length,.023,.307],[0,.26,0])
   block(car,steel,[length+.124,.047,.068],[0,.18,0])
   if(index){
     block(car,paint,[length-.02,.265,.275],[0,.393,0],.022)
     for(const side of [-1,1]){
       for(const offset of [-.177,0,.177]){
         block(car,brass,[.149,.15,.017],[offset,.414,side*.14],.008)
         block(car,glass,[.12,.119,.019],[offset,.414,side*.146],.009)
       }
       block(car,brass,[.01,.163,.128],[side*.278,.382,0])
       block(car,steel,[.01,.14,.11],[side*.284,.382,0])
     }
     block(car,steel,[length+.02,.069,.34],[0,.552,0],.028)
     block(car,brass,[length+.02,.017,.349],[0,.532,0])
   }else{
     block(car,paint,[.294,.355,.29],[-.215,.435,0],.022)
     block(car,brass,[.358,.024,.366],[-.215,.611,0])
     block(car,steel,[.373,.076,.376],[-.215,.654,0],.036)
     for(const side of [-1,1]){
       block(car,brass,[.195,.187,.021],[-.215,.477,side*.15])
       block(car,glass,[.161,.151,.023],[-.215,.477,side*.16])
       block(car,brass,[.011,.151,.025],[-.215,.477,side*.17])
       block(car,glass,[.02,.142,.068],[-.36,.475,side*.068])
     }
     cylinder(car,paint,.135,.416,[.128,.389,0],'x')
     for(const offset of [-.025,.144,.313])cylinder(car,brass,.139,.022,[offset,.389,0],'x')
     cylinder(car,steel,.129,.05,[.35,.389,0],'x')
     cylinder(car,brass,.087,.024,[.378,.389,0],'x')
     cylinder(car,glass,.062,.029,[.393,.389,0],'x')
     cylinder(car,steel,.049,.173,[.227,.583,0],'y',.087)
     cylinder(car,brass,.092,.026,[.227,.671,0])
     cylinder(car,brass,.055,.08,[.033,.53,0])
     block(car,red,[.095,.069,.354],[.388,.203,0])
     for(const side of [-1,1])cylinder(car,brass,.034,.043,[.45,.211,side*.118],'x')
   }
   batch(car)
   if(!index){
     for(const side of [-1,1]){
       const rod=new Three.Group()
       block(rod,brass,[.466,.019,.012],[0,0,0])
       for(const end of [-1,1])cylinder(rod,steel,.018,.02,[end*.232,0,0],'z')
       rod.position.z=side*.17
       rods.push(rod)
       car.add(rod)
     }
   }
   for(const offset of [-1,1]){
     const axle=new Three.Group()
     axle.position.set(offset*(index ? .171 : .232),.151,0)
     for(const side of [-1,1]){
       cylinder(axle,steel,.083,.046,[0,0,side*.108],'z')
       cylinder(axle,brass,.064,.009,[0,0,side*.133],'z')
       cylinder(axle,paint,.05,.012,[0,0,side*.14],'z')
       block(axle,brass,[.099,.012,.009],[0,0,side*.149])
       cylinder(axle,brass,.018,.02,[0,0,side*.154],'z')
     }
     batch(axle)
     car.add(axle)
     axles.push(axle)
   }
 }
 const lamp=halo(vehicles[0],.46,0xffbf53,.76)
 lamp.position.set(.435,.389,0)
 const smoke=Array.from({length:6},()=>add(world,new Three.SphereGeometry(1,9,6),new Three.MeshBasicMaterial({color:0xf8f3ea,transparent:true,depthWrite:false}),[0,0,0]))
 return time=>{
   const phase=.43+time*.32
   vehicles.forEach((car,index)=>{
     const angle=phase-(index ? .322+(index-1)*.272 : 0)
     car.position.copy(polar(radius-.009,0,angle))
     car.rotation.y=angle
   })
   const rolling=-time*.32*radius/.083
   for(const axle of axles)axle.rotation.z=rolling
   for(const rod of rods){
     rod.position.x=.04*Math.cos(rolling)
     rod.position.y=.151+.04*Math.sin(rolling)
   }
   smoke.forEach((puff,index)=>{
     const age=(time*.85+index/smoke.length)%1
     puff.position.copy(polar(radius,.703+age*.59,phase+.094-age*.34))
     puff.scale.setScalar(.04+age*.11)
     puff.material.opacity=.56*(1-age)**1.5
   })
 }
}
