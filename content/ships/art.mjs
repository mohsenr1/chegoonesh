// Original inline diagrams and illustrated scenes for the ship lesson.
// article.html marks each place with [[cue name]], [[fig name|caption]],
// [[lab name|label]] or [[scene a0|alternative|caption]].
import {createRequire} from 'node:module'
import {feature} from 'topojson-client'
import {drawFloat,drawSail,drawFlood,drawSpeed,drawRoute,project,view,viewHeight,fa} from './model.mjs'

const gold='#ffd36d',ice='#80e1f4',hot='#ff9165',white='#eaf7ff',green='#74dfbc',dark='#132d42'
const sea='#1d5578',wood='#a4683a',grey='#8fa5b7',red='#ec5b5b',steel='#33526b'
const path=(d,c=gold,w=3,f='none',extra='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" ${extra}/>`
const solid=(d,c)=>`<path d="${d}" fill="${c}"/>`
const box=(x,y,w,h,c=sea,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const label=(x,y,s,c='#fff',size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}">${s}</text>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const at=(x,y,art,a=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${art}</g>`
const arrow=(x,y,n,a=0,c=gold,w=5)=>at(x,y,path(`M0 0H${n-9}`,c,w)+solid(`M${n} 0l-12-8v16z`,c),a)
const water=(y,x=0,w=320)=>box(x,y,w,160-y,sea,0)+path(`M${x} ${y}h${w}`,ice,3)
const star=(x,y)=>dot(x,y,4)+many(4,i=>at(x,y,path('M-9 0H9',gold,2),i*45))
const hull=(w,h,c='#e07a3f')=>path(`M${-w/2} 0H${w/2}L${w/2-h*.45} ${h}H${-w/2+h*.35}Z`,'#ffd9b8',2,c)
const sideProp=`<ellipse rx="6" ry="20" fill="${gold}" stroke="#a8762a"/>`+box(-6,-4,14,8,white)
const frontProp=many(4,i=>`<ellipse cy="-15" rx="6" ry="14" fill="${gold}" stroke="#a8762a" transform="rotate(${i*90+20})"/>`)+dot(0,0,6,hot)
const satellite=box(-9,-8,18,16,white)+box(-32,-6,20,12,'#4c83c9',1)+box(12,-6,20,12,'#4c83c9',1)
// Bow on the left with the bulb below the waterline.
const merchant=path('M22 97Q5 98 2 90Q0 80 12 78L22 76Q14 60 20 50H300L290 97Z',white,2,steel)
// A rope with dark edges. Later stretches pass over earlier ones.
const strand=(d,c=gold)=>path(d,'#122c40',17)+path(d,c,11)
// Smooth a rope through its points, find where it meets itself and alternate
// over and under along its length, as a tied alternating knot does.
export function crossings(points){
 const curve=[]
 for(let i=0;i<points.length-1;i++){
  const [a,b,c,d]=[points[i-1]||points[i],points[i],points[i+1],points[i+2]||points[i+1]]
  for(let k=0;k<24;k++){
   const t=k/24
   curve.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))
  }
 }
 curve.push(points.at(-1))
 const side=(p,q,s)=>(q[0]-p[0])*(s[1]-p[1])-(q[1]-p[1])*(s[0]-p[0])
 const meets=[]
 for(let i=0;i<curve.length-1;i++)for(let j=i+2;j<curve.length-1;j++){
  const [a,b,c,d]=[curve[i],curve[i+1],curve[j],curve[j+1]]
  if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0)meets.push(i,j)
 }
 return {curve,meets:meets.sort((a,b)=>a-b)}
}
function knot(points){
 const {curve,meets}=crossings(points)
 const d=part=>'M'+part.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L')
 return strand(d(curve))+meets.filter((_,i)=>i%2===0).map(i=>{
  const part=d(curve.slice(Math.max(0,i-9),i+11))
  return `<g stroke-linecap="butt">${path(part,'#122c40',17)}${path(d(curve.slice(Math.max(0,i-10),i+12)),gold,11)}</g>`
 }).join('')
}
export const figureEight=[[10,84],[60,84],[112,86],[160,104],[206,120],[244,100],[244,62],[206,42],[160,58],[112,112],[76,120],[50,98],[56,60],[90,40],[132,50],[176,78],[220,86],[262,82],[310,80]]
const half=fn=>many(2,fn)

const figs={
 hollow:water(66)+box(38,120,38,38,grey)+label(58,26,'توپر',white,17)+path('M168 40H176V82H276V40H284V90H168Z',white,2,grey)+label(226,26,'توخالی',white,17)+label(226,60,'هوا',ice)+arrow(100,84,40,90,hot)+arrow(226,140,42,-90,ice),
 balance:water(84)+at(92,56,hull(120,48))+box(67,34,50,22,gold)+arrow(92,60,40,90,hot)+arrow(92,150,40,-90,ice)+label(186,112,'وزن قایق',hot)+label(186,142,'نیروی آب',ice)+label(272,56,'مساوی',gold,17)+box(234,104,76,10,hot)+box(234,132,76,10,ice),
 crown:half(i=>at(22+i*154,0,box(2,i?62:80,118,i?70:52,sea,0)+path(`M2 ${i?62:80}h118`,ice,3)+path('M0 36V134H122V36',white,4)))+box(62,102,42,28,gold)+path('M212 130V98l15 13 11-19 11 19 15-13v32z','#a8762a',2,gold)+path('M146 80H298',hot,2,'none','stroke-dasharray="4 4"')+label(83,26,'طلای خالص')+label(238,26,'طلا و نقره')+label(160,154,'وزن هر دو یکیه'),
 salt:half(i=>at(20+i*150,0,box(0,32,130,88,i?'#1b7a92':sea)+many(i?20:0,j=>dot(14+j%5*25,44+Math.floor(j/5)*21,4,white))))+label(85,20,'یک لیتر آب شیرین')+label(235,20,'یک لیتر آب دریا')+label(85,146,'۱۰۰۰ گرم',gold,17)+label(235,146,'حدود ۱۰۲۵ گرم',gold,17),
 oar:water(92)+at(160,72,hull(210,36,wood))+path('M84 26L232 136',gold,7)+`<ellipse cx="236" cy="139" rx="20" ry="8" transform="rotate(37 236 139)" fill="${gold}"/>`+dot(153,77,8,white)+arrow(76,24,46,180,hot)+arrow(254,128,46,0,ice)+label(54,52,'دست می‌کشه',hot)+label(174,58,'تکیه‌گاه')+label(286,112,'آب',ice),
 wingSail:at(170,100,path('M108 0Q40-32-62-24V24Q40 32 108 0Z','#ffd9b8',2,wood))+[[136,70,96],[160,64,112],[184,58,128]].map(([x,b,y])=>path(`M${x} 8Q${x-2} ${y-14} ${b-20} ${y+14}`,ice,3)+at(b-20,y+14,solid('M-9 3l12-9 2 14z',ice))).join('')+path('M204 98Q170 142 112 134',white,7)+dot(204,98,5,hot)+arrow(216,100,84,0,gold,6)+label(262,70,'کشتی به جلو',gold)+label(108,30,'باد',ice,17)+label(222,152,'بادبان از بالا'),
 keel:half(i=>at(80+i*160,0,box(-72,70,144,90,sea,0)+path('M-72 70h144',ice,3)+path('M-34 52H34Q30 96 0 96Q-30 96-34 52Z','#ffd9b8',2,wood)+path('M0 52V10',white,4)+solid('M0 12Q26 30 0 48Z',white)+(i?box(-4,96,8,34,gold,1)+arrow(48,112,38,180,ice):'')+arrow(-68,28,40,0,hot)))+label(80,150,'بدون تیغه')+label(240,150,'با تیغه',gold),
 chart:box(8,8,304,144,'#d8eef5')+path('M8 8H112Q96 40 122 62T92 152H8Z','#8a7440',2,'#e9d9a6')+path('M150 8Q132 46 158 70T128 152M205 8Q190 60 214 84T190 152','#6aa6c0',2)+[[134,34,'۳'],[136,104,'۵'],[180,40,'۱۲'],[184,98,'۱۸'],[250,32,'۴۰'],[290,96,'۶۵']].map(([x,y,s])=>label(x,y,s,'#1f4f68',17)).join('')+path('M146 142L236 82L300 58','#c03a3a',3,'none','stroke-dasharray="7 4"')+at(56,70,solid('M0-30L6 0L0 30L-6 0Z','#c03a3a')+solid('M-26 0L0-6L26 0L0 6Z','#40566a'))+label(56,32,'شمال','#40566a')+label(50,132,'خشکی','#5b4a1e')+label(240,134,'مسیر امن','#a32a2a'),
 compass:dot(160,80,70,white)+dot(160,80,63,dark)+many(24,i=>at(160,80,path(`M0-60v${i%6?6:13}`,white,2),i*15))+solid('M160 32L170 80H150Z',red)+solid('M160 128L170 80H150Z',white)+dot(160,80,5)+label(44,36,'شمال',red,17)+arrow(72,32,74,4,red,3)+label(276,130,'جنوب',white,17)+arrow(248,126,74,180,white,3),
 polaris:[[66,25,'نزدیک مسقط'],[214,55,'شمال اروپا']].map(([x,latitude,name])=>{
  const a=latitude*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
  return path(`M${x-54} 116H${x+84}`,ice,3)+at(x-14,107,hull(34,10))+path(`M${x} 112l${78*c} ${-92*s}`,gold,3,'none','stroke-dasharray="5 5"')+star(x+84*c,112-99*s)+path(`M${x+36} 114A36 36 0 0 0 ${x+34*c} ${112-40*s}`,hot,4)+label(x+68,latitude<30?106:88,fa(latitude)+' درجه',hot)+label(x+6,146,name)
 }).join(''),
 longitude:half(i=>at(84+i*152,68,dot(0,0,54,white)+dot(0,0,48,dark)+many(12,j=>at(0,0,path('M0-45v8',white,3),j*30))+at(0,0,path('M0 0V-27',hot,7),i?0:90)+path('M0 0V-39',gold,4)+dot(0,0,5,white)))+label(84,146,'بندر: ساعت ۳',gold,17)+label(236,146,'این‌جا: ظهر',ice,17),
 gps:path('M0 160Q160 92 320 160Z',ice,3,sea)+[[42,58],[116,26],[206,26],[280,58]].map(([x,y])=>path(`M${x} ${y}L160 112`,gold,2.5,'none','stroke-dasharray="6 5"')+at(x,y,satellite,0,.85)).join('')+at(160,112,hull(46,14))+label(160,150,'چهار فاصله، یک جا'),
 radar:dot(92,80,70,'#0c3b33')+[24,46,68].map(r=>`<circle cx="92" cy="80" r="${r}" fill="none" stroke="${green}" stroke-width="1.5"/>`).join('')+`<path d="M92 80V12A68 68 0 0 1 151 46Z" fill="${green}" opacity=".45"/>`+dot(124,52,5)+dot(60,104,5)+box(178,12,134,136,'#17415a')+at(216,46,solid('M0-15L9 12H-9Z',gold),40)+at(272,112,solid('M0-15L9 12H-9Z',hot),-70)+label(272,46,'نفتکش',gold)+label(272,66,'۱۲ گره')+label(218,110,'ماهیگیری',hot)+label(218,130,'۴ گره'),
 drive:water(56)+merchant+box(56,62,50,26,gold)+label(81,80,'سوخت',dark)+arrow(110,75,34,0,gold,4)+box(150,58,58,32,hot)+label(179,79,'موتور',dark)+path('M208 82H300',white,6)+at(306,82,sideProp,0,.8)+label(252,72,'محور')+label(290,132,'پروانه',gold)+label(48,132,'جلو')+arrow(178,127,92,180,white,4),
 thrust:water(16)+box(212,68,108,14,white)+at(200,75,sideProp,0,1.9)+many(3,i=>arrow(172,47+i*28,92-Math.abs(1-i)*16,180,ice))+arrow(232,46,70,0,hot,7)+label(92,140,'آب به عقب',ice,17)+label(258,140,'کشتی به جلو',hot,17),
 enginePower:box(0,146,320,14,'#35526a',0)+path('M92 146V28H212V146Z',white,2,grey)+many(4,i=>box(101+i*27,10,20,28,hot)+box(101+i*27,48,20,46,dark)+box(107+i*27,60,8,50,white,1))+box(92,116,164,12,white)+at(274,122,frontProp)+dot(66,131,3.5)+box(63,134,6,12,gold)+path('M80 146V10M75 10h10M75 146h10',ice,2)+label(38,70,'۱۳٫۵ متر',ice)+label(34,142,'آدم',gold),
 nuclear:box(12,36,74,78,'#37566d')+many(4,i=>box(24+i*14,48,7,54,green))+arrow(90,58,38,0,hot)+path('M190 104H88',ice,4)+path('M132 46L196 30V94L132 78Z',white,2,grey)+many(4,i=>path(`M${142+i*14} ${46-i*3}V${80+i*3}`,white,3))+box(196,56,66,10,white)+at(278,61,frontProp)+label(50,138,'گرمای اتمی',green)+label(162,138,'توربین بخار')+label(278,138,'پروانه',gold),
 cutaway:water(62)+merchant+path('M70 50V88M116 50V88M162 50V88M208 50V88M250 50V88',gold,4)+path('M24 88H292',ice,3)+box(256,26,28,24,white)+at(304,84,sideProp,0,.7)+box(309,70,7,26,hot)+[[8,88,34,'دماغهٔ توپی',white],[116,70,122,'دیوار آب‌بند',gold],[190,93,206,'کف دولایه',ice],[312,92,290,'سکان',hot]].map(([x,y,a,s,c])=>path(`M${x} ${y}L${a} 120`,c,1.5)+label(a+(a<40?10:0),138,s,c)).join(''),
 bulb:[['موج بدنه',34,-24,ice],['موج توپ',80,18,hot],['جمع هر دو',128,-6,gold]].map(([s,y,h,c])=>path(`M16 ${y}q22 ${h} 44 0t44 0t44 0t44 0`,c,4)+label(264,y+6,s,c,17)).join(''),
 stability:half(i=>at(82+i*156,0,box(-74,72,148,88,sea,0)+path('M-74 72h148',ice,3)+at(0,72,path('M-46-34H46V24Q46 32 38 32H-38Q-46 32-46 24Z','#ffd9b8',2,'#b9602d'),i?16:0)+arrow(0,60,38,90,hot,4)+dot(0,60,6,hot)+arrow(i?18:0,136,42,-90,ice,4)+dot(i?18:0,94,6,ice)+(i?path('M50 22A62 62 0 0 0 4 10',gold,4)+solid('M-8 10l15-8 1 16z',gold):'')))+label(82,24,'صاف',white,17)+label(186,24,'کج',gold,17),
 plimsoll:box(0,0,320,86,steel,0)+box(0,86,320,74,'#a34b3d',0)+`<circle cx="84" cy="84" r="36" fill="none" stroke="#fff" stroke-width="6"/>`+path('M34 84H134','#fff',6)+path('M190 34V124','#fff',5)+[['آب شیرین',34],['تابستون',84],['زمستون',124]].map(([s,y])=>path(`M190 ${y}h28`,'#fff',5)+label(264,y+5,s,'#fff',17)).join(''),
 overflow:water(62)+at(164,86,path('M-150-44H150L138 40H-138Z',white,3,'#33465a')+solid('M-138 38V-20L18-6V38Z',ice)+many(6,i=>path(`M${-99+i*40} 38V-12`,gold,4))+path('M10-12q20-10 26 8v38',hot,5),-6)+label(160,24,'دیوارها به سقف نمی‌رسن',gold,17),
 doubleHull:water(46)+path('M58 22V116Q58 142 84 142H236Q262 142 262 116V22',white,6,'#1b3a50')+path('M88 22V106Q88 118 100 118H220Q232 118 232 106V22',gold,5,'#6b4a2f')+label(160,78,'بار نفت',white,17)+solid('M34 72L68 88L34 104Z',hot)+many(4,i=>dot(74,96+i*9,4,ice))+label(292,90,'دو لایه',gold),
 sides:at(160,84,path('M132 0Q80-48-104-42Q-116-40-116 0Q-116 40-104 42Q80 48 132 0Z','#ffd9b8',3,wood))+path('M46 84H290',white,2,'none','stroke-dasharray="6 5"')+dot(214,56,9,red)+dot(214,112,9,'#39c46b')+label(126,66,'چپ، پورت',white,17)+label(126,114,'راست، استاربورد',white,17)+label(302,66,'جلو',gold)+label(24,90,'عقب',gold),
 morse:box(24,28,272,56,'#17415a')+many(3,i=>dot(50+i*20,56,6)+box(116+i*30,51,22,10,gold)+dot(222+i*20,56,6))+label(70,108,'سه نقطه')+label(157,108,'سه خط')+label(242,108,'سه نقطه')+label(160,144,'SOS',gold,24),
 anchor:water(24)+box(0,148,320,12,'#8a7440',0)+at(66,8,hull(92,28))+path('M106 22Q122 144 196 144H262',grey,6,'none','stroke-dasharray="9 5"')+at(272,138,path('M-8 0H22M22-13Q34 0 22 13M10-10V10',white,5))+arrow(66,64,52,180,hot)+label(222,112,'زنجیر روی کف دریا',white,16),
 figure8:knot(figureEight)+label(30,58,'طناب')+label(286,56,'سر آزاد'),
 clove:box(140,4,40,152,wood,4)+strand('M10 118H184')+strand('M136 60H310',ice)+strand('M134 142C150 128 166 60 186 32')+label(62,60,'دور دوم',ice)+label(62,96,'دور اول',gold)+label(246,36,'سر آزاد',ice),
 foil:water(76)+at(82,60,hull(70,32,'#c4d3df'))+many(3,i=>dot(66+i*17,56,8))+at(236,60,hull(140,26,'#c4d3df'))+many(9,i=>dot(192+i%5*21+(i>4?10:0),56-(i>4?15:0),8))+label(80,138,'قایق باریک',white,17)+label(236,138,'قایق پهن',white,17),
 dna:half(i=>at(60+i*200,52,dot(0,0,18,i?ice:green)+solid('M-28 58Q-28 24 0 24T28 58Z',i?ice:green)))+label(60,20,'مادرها',green)+label(260,20,'پدرها',ice)+label(60,132,'بیشتر آفریقا',green)+label(260,132,'از ایران هم',ice)+arrow(100,76,34,0,green)+arrow(220,76,34,180,ice)+many(9,i=>{const x=15*Math.cos(i*Math.PI/4);return Math.abs(x)<4?'':path(`M${160-x} ${30+i*12}H${160+x}`,i%2?ice:green,4)})+half(s=>path('M'+Array.from({length:49},(_,i)=>(160+(s?-15:15)*Math.cos(i*Math.PI/24)).toFixed(1)+' '+(30+i*2)).join('L'),s?ice:green,4)),
 length488:[['سی‌وایز جاینت، ۴۵۸ متر',458,54,gold],['پرلود، ۴۸۸ متر',488,116,green]].map(([s,m,y,c])=>solid(`M${312-m*.61} ${y}H312L306 ${y+18}H${320-m*.61}Z`,c)+label(160,y-10,s,'#fff',17)).join('')+path(`M${312-458*.61} 40V146`,white,1.5,'none','stroke-dasharray="4 4"'),
 stopping:water(70)+at(282,54,hull(52,18,hot))+at(40,54,hull(52,18,'#6d7f8d'))+path('M66 98H282',white,2)+many(4,i=>path(`M${66+i*72} 86v24`,gold,5))+arrow(240,46,164,180,hot,4)+label(262,138,'موتور خاموش')+label(50,138,'ایستاد'),
 sources:box(30,34,74,96,white)+many(5,i=>box(42,50+i*15,i%2?38:50,5,'#7da6ca',1))+arrow(116,82,48)+path('M186 44Q216 32 240 48Q264 32 294 44V126Q264 114 240 130Q216 114 186 126Z',white,3,sea)+path('M240 48V130',white,3)+many(3,i=>path(`M198 ${62+i*18}q16-6 30 2M252 ${64+i*18}q16-8 30-2`,ice,3))+label(67,24,'درس')+label(240,24,'منبع'),
 quiz:water(88)+box(166,88,154,72,'#3b8f86',0)+path('M166 88H320',green,3)+at(80,56,hull(118,48))+many(3,i=>box(46+i*24,36,22,20,gold))+arrow(150,60,46,0,white)+label(56,138,'دریا، شور',ice,17)+label(244,138,'رود، شیرین',green,17)+label(250,74,'؟',gold,36)
}

export const coast=(()=>{
 const atlas=createRequire(import.meta.url)('world-atlas/land-50m.json')
 const edges=[[0,view.west-1,1],[0,view.east+1,-1],[1,view.south-1,1],[1,view.north+1,-1]]
 const clip=ring=>edges.reduce((points,[axis,limit,sign])=>points.flatMap((point,i)=>{
  const previous=points.at(i-1),inside=p=>(p[axis]-limit)*sign>=0
  const cross=()=>{const k=(limit-previous[axis])/(point[axis]-previous[axis]);return previous.map((v,j)=>v+(point[j]-v)*k)}
  return inside(point)?(inside(previous)?[point]:[cross(),point]):inside(previous)?[cross()]:[]
 }),ring)
 const shapes=feature(atlas,atlas.objects.land).features.flatMap(({geometry})=>geometry.type==='Polygon'?[geometry.coordinates]:geometry.coordinates)
 return shapes.flat().map(ring=>clip(ring.slice(0,-1)).map(project).reduce((kept,p)=>(!kept.length||Math.hypot(p[0]-kept.at(-1)[0],p[1]-kept.at(-1)[1])>.55)?[...kept,p]:kept,[]).map(p=>p.join(' '))).filter(ring=>ring.length>3).map(ring=>'M'+ring.join('L')+'Z').join('')
})()
figs.upsideDown=half(i=>`<svg x="${i?166:4}" y="28" width="150" height="100" viewBox="50 20 180 120"><rect width="480" height="${viewHeight}" fill="${sea}"/><g${i?' transform="rotate(180 140 80)"':''}><use href="#shipLand"/><circle cx="124" cy="53" r="5" fill="${hot}"/></g></svg>`)+label(79,19,'شمال بالا',white,17)+label(241,19,'جنوب بالا',gold,17)+label(160,150,'نقطهٔ نارنجی همون سیرافه')
figs.lengths=[['تایتانیک',269,hot],['آیکون آو د سیز',365,green],['اور گیون',400,ice],['سی‌وایز جاینت',458,gold]].map(([name,metres,color],i)=>{
 const width=metres*.64,y=26+i*38
 return solid(`M${308-width} ${y}H308L304 ${y+12}H${314-width}Z`,color)+box(284,y-8,14,8,white,1)+label(296-width/2,y-5,name+'، '+fa(metres)+' متر')
}).join('')+box(308-105*.64,176,105*.64,10,'#3f9b57',1)+label(152,187,'زمین فوتبال، ۱۰۵ متر',green)

const wide=`0 0 480 ${viewHeight}`
const labs={
 float:{size:'0 0 480 270',draw:()=>drawFloat(800),stills:[['قایق توخالی با ۴۰۰۰ کیلوگرم وزن. از ۳۶۰۰ بیشتر شده و غرق می‌شه.',()=>drawFloat(3400)],['آهن توپر با وزن قایق خالی. خیلی کم آب کنار می‌زنه و می‌ره ته.',()=>drawFloat(0,'solid')]]},
 wind:{size:'0 0 480 262',draw:()=>drawSail(2,.25),stills:[['باد از پشت می‌آد و مسیر مستقیمه.',()=>drawSail(0,.5)],['باد از پهلو می‌آد و بادبان نیمه‌بازه.',()=>drawSail(1,.5)]]},
 flood:{size:'0 0 480 216',draw:()=>drawFlood(0,'live'),stills:[['چهار بخش جلو پر شده. آب پشت دیوارها مونده.',()=>drawFlood(4,'still4')],['پنج بخش جلو پر شده. آب از بالای دیوار رد می‌شه.',()=>drawFlood(5,'still5')]]},
 knot:{size:'0 0 480 232',draw:()=>drawSpeed(20),stills:[]},
 map:{size:wide,draw:()=>drawRoute(0),stills:[['زمستون باد لنج‌ها رو به طرف آفریقا می‌بره.',()=>drawRoute(1)],['تابستون باد برعکس می‌شه و راه خونه بازه.',()=>drawRoute(2)]]}
}
const ground=`<rect width="480" height="${viewHeight}" fill="#17415a"/><use href="#shipLand"/><text x="318" y="236" text-anchor="middle" fill="#b9e6f5" font-size="17">اقیانوس هند</text>`
function lab(name,title){
 const {size,draw,stills}=labs[name],under=name==='map'?ground:''
 const picture=(alt,art)=>`<svg viewBox="${size}" role="img" aria-label="${alt}">${under}${art}</svg>`
 const still=stills.map(([caption,art])=>`<figure class="shipPlate">${picture(caption,art())}<figcaption>${caption}</figcaption></figure>`).join('')
 return picture(title,`<g class="live">${draw()}</g>`)+(still&&`<noscript>${still}</noscript>`)
}

const icon=(d,extra='')=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>${extra}`
const cues={
 ship:icon('M3 14h18l-3 6H6zM6 14V9h9v5M9 9V5h3v4'),
 anchor:icon('M12 7v14M5 13H3c0 5 4 8 9 8s9-3 9-8h-2M8 10h8M14 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0'),
 sail:icon('M12 3v14M3 17h18l-3 4H6zM12 4l7 10h-7M10 7l-5 7h5'),
 compass:icon('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0','<path d="M16 8l-2.500 6L8 16l2.500-6z" fill="currentColor"/>'),
 map:icon('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14'),
 crown:icon('M4 18L3 8l5 4 4-7 4 7 5-4-1 10z'),
 wave:icon('M2 8c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 16c3-3 5 3 8 0s5 3 8 0 3 0 4 0'),
 engine:icon('M3 9h3V6h9v3h3v3h3v5h-3v2H6v-4H3zM9 6V3h3v3'),
 shield:icon('M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6'),
 star:icon('M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z'),
 globe:icon('M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18'),
 knot:icon('M2 15c8 0 6-9 11-9 6 0 6 9 0 9S8 6 4 6M16 15h6'),
 drop:icon('M12 3c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12z'),
 hand:icon('M4 21v-6l4-4 4 2h6a2 2 0 0 1 0 4h-5M8 11V5M12 8V3M16 9V5')
}
const symbols=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${Object.entries(cues).map(([name,art])=>`<symbol id="cue-${name}" viewBox="0 0 24 24">${art}</symbol>`).join('')}<g id="shipLand"><path d="${coast}" fill="#4d7a5f" stroke="#a8d3b4" stroke-width=".8" fill-rule="evenodd"/></g></defs></svg>`

export function illustrateShips(html){
 return html.replace('[[symbols]]',symbols).replace(/\[\[(\w+) (\w+)(?:\|([^\]|]*))?(?:\|([^\]]*))?\]\]/g,(_,kind,name,first,second)=>{
  if(kind==='cue'&&cues[name])return `<svg class="shipCue" viewBox="0 0 24 24" aria-hidden="true"><use href="#cue-${name}"/></svg>`
  if(kind==='lab'&&labs[name])return lab(name,first)
  if(kind==='scene'&&/^[abcd][0-8]$/.test(name)&&first)return `<figure class="shipPlate shipScene"><img src="ship-${name}.webp" width="408" height="408" loading="lazy" alt="${first}">${second?`<figcaption>${second}</figcaption>`:''}</figure>`
  if(kind==='fig'&&figs[name]&&first)return `<figure class="shipPlate" data-plate="${name}"><svg viewBox="0 0 320 ${name==='lengths'?196:160}" role="img" aria-label="${first}" stroke-linecap="round" stroke-linejoin="round">${figs[name]}</svg><figcaption>${first}</figcaption></figure>`
  throw Error('Unknown ship picture: '+kind+' '+name)
 })
}
