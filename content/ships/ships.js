import {fa,floating,drawFloat,explainFloat,sailing,courses,drawSail,drawFlood,explainFlood,speed,drawSpeed,routes,drawRoute} from './model.mjs'
const get=id=>document.getElementById(id)
const scene=id=>get(id).querySelector('svg .live')
for(const controls of document.querySelectorAll('.shipLabControls'))controls.hidden=false

function float(){
 const load=+get('shipLoad').value,shape=get('shipShape').value
 scene('floatLab').innerHTML=drawFloat(load,shape)
 get('loadOut').textContent=fa(load)+' کیلوگرم'
 get('floatState').textContent=explainFloat(load,shape)
 get('floatLab').dataset.floats=floating(load,shape).floats
}
get('shipLoad').oninput=get('shipShape').onchange=float
get('floatReset').onclick=()=>{get('shipLoad').value=800;get('shipShape').value='hull';float()}

function sail(){
 const course=+get('windCourse').value
 scene('windLab').innerHTML=drawSail(course,get('sailProgress').value/100)
 get('windOut').textContent=courses[course].note+(course===2?' راه حدود '+fa(sailing(2,0).ratio,1)+' برابر خط مستقیم می‌شه.':'')
}
get('windCourse').onchange=()=>{get('sailProgress').value=25;sail()}
get('sailProgress').oninput=sail

function water(){
 const count=+get('floodCount').value
 scene('floodLab').innerHTML=drawFlood(count,'live')
 get('floodOut').textContent=fa(count)
 get('floodState').textContent=explainFlood(count)
}
get('floodCount').oninput=water
get('floodReset').onclick=()=>{get('floodCount').value=0;water()}

function knots(){
 const value=+get('knots').value,{kmh,ms,day}=speed(value)
 scene('knotLab').innerHTML=drawSpeed(value)
 get('knotsOut').textContent=fa(value)+' گره'
 get('knotState').textContent=`${fa(value)} گره یعنی ${fa(kmh,1)} کیلومتر در ساعت، یا ${fa(ms,1)} متر در هر ثانیه. با همین سرعت، کشتی توی یک شبانه‌روز ${fa(day)} مایل دریایی می‌ره.`
}
get('knots').oninput=knots

function route(){
 const index=+get('routeChoice').value
 scene('mapLab').innerHTML=drawRoute(index)
 get('routeState').textContent=routes[index].note
}
get('routeChoice').onchange=route
for(const update of [float,sail,water,knots,route])update()

// Links into collapsed panels open everything around their target.
function reveal(){
 const target=get(decodeURIComponent(location.hash.slice(1)))
 if(!target?.closest('main'))return
 let inside=false
 for(let node=target;node;node=node.parentElement)if(node.matches('details')){node.open=true;inside=true}
 if(inside)target.scrollIntoView()
}
addEventListener('hashchange',reveal)
reveal()
