// One source of truth for the ship experiments. The build renders the still
// pictures from these functions and ships.js redraws them live.
export const fa=(n,digits=0)=>n.toLocaleString('fa-IR',{maximumFractionDigits:digits})
const text=(x,y,s,c='#fff',size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}">${s}</text>`
const line=(d,c,w=3,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`
const gold='#ffd36d',ice='#80e1f4',hot='#ff9165',white='#eaf7ff',green='#74dfbc',sea='#1d5578'
function arrow(x,y,length,angle,color,width=6){
 if(length<1)return ''
 return `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M0 0H${Math.max(0,length-10)}" stroke="${color}" stroke-width="${width}"/><path d="M${length} 0l-13-8v16z" fill="${color}"/></g>`
}

// 1. Floating. A box hull, 4.5 m² at the waterline and 80 cm deep, in fresh water.
export const boat={empty:600,area:4.5,depth:.8,steel:7800}
export const capacity=boat.area*boat.depth*1000
export function floating(load,shape='hull'){
 const mass=boat.empty+load
 if(shape==='solid')return {mass,displaced:mass/boat.steel*1000,draft:null,floats:false}
 const floats=mass<=capacity
 return {mass,displaced:Math.min(mass,capacity),draft:floats?mass/boat.area/10:null,floats}
}
export function drawFloat(load,shape='hull'){
 const state=floating(load,shape),surface=150,deep=100
 let vessel
 if(shape==='solid'){
  const side=Math.sqrt(state.displaced)*2.1
  vessel=`<rect x="${165-side/2}" y="${262-side}" width="${side}" height="${side}" rx="3" fill="#9fb2c2" stroke="${white}" stroke-width="2"/>`
 }else{
  const top=state.floats?surface-deep+state.draft/80*deep:158
  const cargo=Array.from({length:Math.round(load/400)},(_,i)=>`<rect x="${91+i%5*30}" y="${deep-38-Math.floor(i/5)*28}" width="28" height="26" rx="2" fill="${gold}" stroke="#a8762a"/>`).join('')
  vessel=`<g transform="translate(0 ${top})${state.floats?'':' rotate(4 165 50)'}"><path d="M65 0H75V90H255V0H265V${deep}H65Z" fill="#e07a3f" stroke="#ffd9b8" stroke-width="2"/>${state.floats?'<rect x="76" y="0" width="178" height="89" fill="#132d42"/>':''}${cargo}</g>`
 }
 const scale=78/4000,level=state.displaced/4000*92
 return `<rect x="8" y="${surface}" width="304" height="114" fill="${sea}"/><path d="M8 ${surface}H312" stroke="${ice}" stroke-width="3"/>${vessel}
 <path d="M326 162H380" stroke="${white}" stroke-width="2"/>${arrow(353,164,state.mass*scale,90,hot,9)}${arrow(353,160,state.displaced*scale,-90,ice,9)}
 ${text(353,262,'وزن',hot,18)}${text(353,72,'نیروی آب',ice,18)}
 <path d="M398 118V214H464V118" fill="none" stroke="${white}" stroke-width="3"/><rect x="400" y="${212-level}" width="62" height="${level}" fill="${ice}" opacity=".75"/>
 ${text(428,104,'آب کنار رفته',white,16)}${text(431,240,fa(state.displaced)+' لیتر',ice,18)}
 ${text(165,26,'جمع وزن '+fa(state.mass)+' کیلوگرم',gold,19)}`
}
export function explainFloat(load,shape='hull'){
 const state=floating(load,shape)
 if(shape==='solid')return `همون ${fa(state.mass)} کیلوگرم، ولی این بار یه تکه آهن توپره. فقط ${fa(state.displaced)} لیتر آب رو کنار می‌زنه. آب نمی‌تونه نگهش داره و می‌ره ته.`
 if(!state.floats)return `جمع وزن از ${fa(capacity)} کیلوگرم رد شد. حتی اگه آب تا لبهٔ قایق بالا بیاد، باز هم کافی نیست. آب می‌ریزه تو و قایق غرق می‌شه.`
 return `قایق ${fa(state.draft,1)} سانتی‌متر توی آب نشسته و ${fa(state.displaced)} لیتر آب رو کنار زده. وزن این آب با وزن قایق و بارش یکیه. تا لبه هنوز ${fa(capacity-state.mass)} کیلوگرم جا داره.`
}

// 2. Sailing seen from above. Wind blows down the picture. Upwind legs hold 45°.
export const courses=[
 {points:[[150,40],[150,220]],note:'باد از پشت می‌آد. بادبان رو باز می‌کنیم تا باد هلش بده. مسیر مستقیمه.'},
 {points:[[50,130],[250,130]],note:'باد از پهلو می‌آد. بادبان نیمه‌بازه و باد رو به عقب خم می‌کنه. خیلی از قایق‌ها این‌طوری از همیشه تندتر می‌رن!'},
 {points:[[150,220],[195,175],[105,85],[150,40]],note:'مقصد درست همون‌جاییه که باد ازش می‌آد. پس کج می‌ریم، می‌چرخیم و از طرف دیگه کج می‌ریم.'}
]
const span=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
export function sailing(course,progress){
 const points=courses[course].points
 const legs=points.slice(1).map((point,i)=>span(points[i],point))
 const total=legs.reduce((sum,n)=>sum+n,0)
 let left=total*progress,i=0
 while(i<legs.length-1&&left>legs[i])left-=legs[i++]
 const a=points[i],b=points[i+1],k=left/legs[i]
 return {x:a[0]+(b[0]-a[0])*k,y:a[1]+(b[1]-a[1])*k,heading:Math.atan2(b[1]-a[1],b[0]-a[0]),ratio:total/span(points[0],points.at(-1))}
}
export function drawSail(course,progress){
 const {points}=courses[course],now=sailing(course,progress)
 const degrees=now.heading*180/Math.PI
 // The boom lies between straight aft and straight downwind.
 const swing=((90-degrees-180+540)%360+360)%360-180
 const [start,end]=[points[0],points.at(-1)],beam=course===1
 return `<rect x="8" y="8" width="464" height="246" rx="6" fill="${sea}"/>
 ${[330,375,420].map(x=>arrow(x,64,58,90,ice,5)).join('')}${text(375,46,'جهت باد',ice,17)}
 ${line('M'+points.map(p=>p.join(' ')).join('L'),gold,3,'stroke-dasharray="7 6"')}
 <circle cx="${start[0]}" cy="${start[1]}" r="7" fill="${green}"/><circle cx="${end[0]}" cy="${end[1]}" r="9" fill="${hot}"/>
 ${text(start[0]+(beam?0:-48),start[1]+(beam?36:6),'شروع',green,16)}${text(end[0]+(beam?0:-48),end[1]+(beam?36:6),'مقصد',hot,16)}
 <g transform="translate(${now.x} ${now.y}) rotate(${degrees})"><path d="M27 0Q8-15-21-10V10Q8 15 27 0Z" fill="#a4683a" stroke="#ffd9b8" stroke-width="2"/>
 <g transform="translate(6 0) rotate(${180+swing*.47})"><path d="M0 0Q18 ${swing>0?9:-9} 38 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></g>
 ${text(375,176,'طول راه',white,16)}${text(375,204,course===2?'حدود '+fa(now.ratio,1)+' برابر':'همون‌قدرِ',gold,20)}${text(375,230,'خط مستقیم',white,16)}`
}

// 3. Flooding, side view, bow on the left. Illustrative trim: water passes the
// bulkhead tops from the fifth compartment onward.
export const flood={cells:16,length:400,depth:62,wall:40,draft:28}
export function flooding(count){
 const sink=count<5?count:6+2*(count-5),slope=count<5?.015*count:.1+.05*(count-5)
 const x=-flood.length/2+count*flood.length/flood.cells
 const level=flood.draft+sink-x*slope
 return {sink,slope,level,overflow:level>flood.wall}
}
export function drawFlood(count,id='flood'){
 const state=flooding(count),surface=112,cell=flood.length/flood.cells
 const move=`translate(240 ${surface+flood.draft+state.sink}) rotate(${-Math.atan(state.slope)*180/Math.PI})`
 const walls=Array.from({length:15},(_,i)=>`M${-200+(i+1)*cell} 0V${-flood.wall}`).join('')
 return `<rect x="8" y="${surface}" width="464" height="100" fill="${sea}"/><path d="M8 ${surface}H472" stroke="${ice}" stroke-width="3"/>
 <defs><clipPath id="${id}Clip"><path transform="${move}" d="M-200 0H${-200+count*cell}V${-flood.wall}H-200Z"/></clipPath></defs>
 <g transform="${move}"><path d="M-214 ${-flood.depth}H206L200 0H-200Z" fill="#33465a" stroke="${white}" stroke-width="3"/><path d="M-70 ${-flood.depth}v-14H105v14zM-40 -76v-22h16v22zM5 -76v-22h16v22zM50 -76v-22h16v22z" fill="${white}"/></g>
 <rect x="8" y="${surface}" width="464" height="100" fill="${ice}" opacity=".85" clip-path="url(#${id}Clip)"/>
 <g transform="${move}">${line(walls,gold,2.5)}${state.overflow?`<path d="M${-206+count*cell} ${-flood.wall-3}q10-8 15 6v32" fill="none" stroke="${hot}" stroke-width="4"/>`:''}</g>
 ${text(72,30,'جلوی کشتی')}${text(410,30,'عقب کشتی')}${text(240,204,!count?'دیوارهای زرد کشتی رو ۱۶ بخش کردن':state.overflow?'آب از بالای دیوار رد شد':'آب پشت دیوار زرد مونده',state.overflow?hot:gold,17)}`
}
export function explainFlood(count){
 if(!count)return 'همهٔ بخش‌ها خشکن و کشتی صاف روی آبه.'
 if(!flooding(count).overflow)return `${fa(count)} بخش جلو پر از آب شده. جلوی کشتی پایین‌تر رفته، ولی آب هنوز به بالای دیوار نرسیده. کشتی شناور می‌مونه.`
 return `${fa(count)} بخش جلو پر شده و جلوی کشتی خیلی پایین رفته. حالا آب از بالای دیوار می‌ریزه توی بخش بعدی. اون هم پر می‌شه و نوبت بعدیه. این کشتی دیگه غرق می‌شه.`
}

// 4. Speed. One nautical mile is exactly 1852 m.
export const speed=knots=>({kmh:knots*1.852,ms:knots*1852/3600,day:knots*24})
export function drawSpeed(knots){
 const rows=[['آدم پیاده',5,green],['دوچرخه',15,gold],['کشتی تو',speed(knots).kmh,hot]]
 return rows.map(([name,kmh,color],i)=>`${text(425,49+i*56,name,color,17)}<path d="M370 ${43+i*56}H22" stroke="#4d7590" stroke-width="2" stroke-dasharray="3 7"/><rect x="${370-kmh*4.4}" y="${31+i*56}" width="${kmh*4.4}" height="24" rx="4" fill="${color}"/>`).join('')+
 `${[0,20,40,60].map(n=>text(370-n*4.4,196,fa(n),white,15)).join('')}${text(200,222,'کیلومتر در یک ساعت',white,16)}`
}

// 5. Indian Ocean. Equirectangular, equal degrees both ways.
export const view={west:28,east:122,south:-14,north:38,width:480}
const unit=view.width/(view.east-view.west)
export const viewHeight=Math.round((view.north-view.south)*unit)
export const project=([lon,lat])=>[+((lon-view.west)*unit).toFixed(1),+((view.north-lat)*unit).toFixed(1)]
const siraf=[52.3,27.6],kilwa=[39.8,-8.9]
const out=[siraf,[54.5,26.1],[56.5,26.6],[57.8,25],[60.3,22.5]]
const africa=[...out,[59.5,19.3],[56.5,15.5],[55.5,11.5],[51.8,6],[47,1],[42,-4],[39.9,-6.5],kilwa]
const africaPorts=[['سیراف',siraf,-26,-8],['زنگبار',[39.3,-6.1],-34,2],['کیلوا',[39.6,-9],-30,13]]
export const routes=[
 {name:'سیراف تا چین',points:[...out,[68,15],[76,7.6],[80.5,5.3],[88,5.8],[95,6.2],[98.4,5.2],[101,2.6],[103.7,1.1],[105.2,2.5],[109.8,8],[111.5,15],[113.8,21.6]],
  ports:[['سیراف',siraf,-26,-8],['مسقط',[58.6,23.6],-30,10],['جنوب هند',[76.6,8.9],2,-46],['گوانگژو',[113.6,22.4],-6,-14]],wind:0,
  note:'از سیراف راه می‌افتیم، از کنار هند و تنگهٔ مالاکا رد می‌شیم و به گوانگژو در چین می‌رسیم. توی راه باید چند بار صبر کنیم تا باد عوض بشه.'},
 {name:'زمستون، به طرف آفریقا',points:africa,ports:africaPorts,wind:1,
  note:'زمستون باد از شمال شرقی می‌آد و لنج‌ها رو از خلیج فارس به طرف زنگبار و کیلوا هل می‌ده.'},
 {name:'تابستون، راه خونه',points:[...africa].reverse(),ports:africaPorts,wind:-1,
  note:'تابستون باد برعکس می‌شه! از جنوب غربی می‌آد و راه خونه باز می‌شه. ملوان‌ها توی بندر منتظر می‌موندن تا این باد برسه.'},
 {name:'از نیل تا پارس',points:[[31.5,30.6],[32.4,30.4],[32.6,29.7],[33.6,28],[36,24.5],[38.5,20],[41.5,15.5],[43.3,12.5],[47,12.5],[52,14],[57,17],[60.3,21.5],[60,23.8],[57.5,25.5],[56.5,26.5],[54.5,26.1],[51.5,27.4],[50.6,28.7]],
  ports:[['نیل',[31.5,30.6],2,-12],['پارس',[51,29],8,-12]],wind:0,
  note:'در زمان داریوش، آبراهی رود نیل رو به دریای سرخ وصل می‌کرد. روی سنگ‌نوشته‌هاش اومده که کشتی‌ها از مصر به پارس رفتن. خط زرد، مسیر احتمالیه.'}
]
export function drawRoute(index){
 const route=routes[index],points=route.points.map(project)
 const [x,y]=points.at(-1),[px,py]=points.at(-2)
 const side=route.wind*18
 const winds=route.wind?[[66,17],[73,12],[63,8],[70,3]].map(point=>{
  const [wx,wy]=project(point)
  return arrow(wx+side,wy-side,46,route.wind>0?135:-45,ice,5)
 }).join('')+text(222,212,'جهت باد',ice,16):''
 return winds+line('M'+points.map(p=>p.join(' ')).join('L'),gold,3.5,'stroke-dasharray="8 5" stroke-linejoin="round"')+
 `<g transform="translate(${x} ${y}) rotate(${Math.atan2(y-py,x-px)*180/Math.PI})"><path d="M9 0l-15-8v16z" fill="${gold}"/></g>`+
 route.ports.map(([name,point,dx,dy])=>{
  const [cx,cy]=project(point)
  return `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${hot}" stroke="#fff" stroke-width="1.5"/><text x="${cx+dx}" y="${cy+dy}" text-anchor="middle" fill="#fff" stroke="#0d2a3d" stroke-width="4" paint-order="stroke" font-size="16" font-weight="700">${name}</text>`
 }).join('')
}
