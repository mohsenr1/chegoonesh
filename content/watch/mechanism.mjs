export const gold='#ffc35e',mint='#60e2cf',red='#ff846a',blue='#8ed2ff',ink='#11283e',white='#fff5db',slate='#48657d'
export const series=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2})
export const path=(d,c=white,w=3,fill='none')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`
export const rect=(x,y,w,h,c=blue,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
export const dot=(x,y,r,c=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
export const text=(x,y,t,c=white,size=15)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle" direction="${String(t).includes('∶')?'ltr':'rtl'}">${t}</text>`
export const group=(x,y,art,a=0,id='')=>`<g ${id?'id="'+id+'"':''} transform="translate(${x} ${y}) rotate(${a})">${art}</g>`
export const svg=(art,alt,h=176)=>`<svg class="timeArt" viewBox="0 0 320 ${h}" role="img" aria-label="${alt}">${art}</svg>`
export const rad=Math.PI/180
export function coil(r,turns,start=0){
 return series(181,i=>{
  const u=i/180,a=start*(1-u)*rad+turns*2*Math.PI*u
  return (i?'L':'M')+((4+u*(r-4))*Math.cos(a)).toFixed(2)+' '+((4+u*(r-4))*Math.sin(a)).toFixed(2)
 })
}
export function dial(seconds=0){
 return dot(0,0,60,gold)+dot(0,0,56,white)+series(60,i=>group(0,0,path('M0 -53v'+(i%5?3:7),ink,i%5?1:2),6*i))+
 [12,3,6,9].map((n,i)=>text([0,38,0,-38][i],[ -33,5,43,5][i],fa(n),ink,13)).join('')+
 group(0,0,path('M0 4V-28',ink,5),seconds/120)+group(0,0,path('M0 6V-40',slate,3),seconds/10)+group(0,0,path('M0 9V-49','#bc302a',2),seconds*6)+dot(0,0,4,ink)
}
// The fork pivots through 10 degrees. Only the short central arc of each swing drives it.
// Idealised symmetric half-pitches, including a small geometric recoil on unlocking.
export function beat(t,jammed=false){
 const b=Math.floor(t),u=t-b
 const ease=(a,z)=>{const x=Math.min(1,Math.max(0,(u-a)/(z-a)));return x*x*(3-2*x)}
 const unlock=ease(.465,.48),impulse=ease(.48,.53),drop=ease(.53,.54)
 const swap=.2*unlock+.8*impulse
 const angle=12*b-.2*unlock+10.7*impulse+1.5*drop
 return {steps:b+Number(u>=.54),angle,balance:jammed?-25:-240*Math.cos(Math.PI*t),lift:b%2?1-swap:swap,
  label:jammed?'مهار گیر کرده':u<.465||u>=.54?'قفل':u<.48?'باز شدن قفل':u<.53?'تلنگر به چرخ تعادل':'رسیدن به قفل بعدی'}
}
export function escapement(t=0,live=false,jammed=false){
 const s=beat(t,jammed),id=k=>live?k:''
 const bearing=dot(0,0,13,slate)+dot(0,0,10,gold)+dot(0,0,7,'#83284a')+dot(0,0,4,white)+dot(-2,-2,1.8,'#fff')
 const wheel=series(15,i=>group(0,0,path('M-5 -54L-2 -67H3.51L2.83 -54Z',gold,0,gold),i*24))+
 dot(0,0,56,gold)+dot(0,0,49,ink)+series(5,i=>group(0,0,path('M0 0V-50',gold,6),72*i))+series(15,i=>group(0,0,dot(0,-52,1.5,'#bd7628'),24*i))+bearing+dot(0,-52,5,'white')
 // The pallet faces stop successive teeth 84 degrees apart. Both stones belong to one rigid lever.
 const stone=rect(0,-78,7,12.5,red,1)
 const entry=group(0,0,stone,-45)
 const exit=group(0,-92,group(0,92,group(0,0,stone,39)),-10)
 const arms=path('M-51 -58L-42 -81L0 -92L49 -88L57 -64',white,6)
 const fork=group(103,104,group(0,-92,group(0,92,arms+entry+exit),s.lift*10,id('fork'))+dot(0,-92,7,gold)+dot(0,-92,3,ink))
 const rim=dot(0,0,64,mint)+dot(0,0,58,ink)+series(3,i=>group(0,0,path('M0 0V-59',slate,7),120*i))+series(12,i=>group(0,0,dot(0,-61,2.4,ink)+path('M-1 -62L1 -60',gold,1),30*i))+dot(0,-61,5,white)
 const plate=series(2,i=>group(103+i*192,104,dot(0,0,81,'#294860')+dot(0,0,78,'#14283c')+series(60,k=>group(0,0,path('M0 -76v'+(k%5?2:5),k%5?slate:white,1),6*k))))
 return plate+group(103,104,wheel,s.angle,id('wheel'))+fork+
 group(295,104,rim,s.balance,id('balanceWheel'))+
 `<path ${live?'id="hair"':''} transform="translate(295 104)" fill="none" stroke="${blue}" stroke-width="2" d="${coil(49,4,s.balance)}"/>`+
 dot(344,104,4,gold)+group(295,104,bearing)+text(103,202,'چرخ دنگ',gold,19)+text(295,202,'چرخ تعادل',mint,19)
}
export function update(root,t,jammed=false){
 const s=beat(t,jammed),by=k=>root.querySelector('[data-part="'+k+'"],#'+k)
 const move=(k,tr)=>by(k).setAttribute('transform',tr)
 move('wheel','translate(103 104) rotate('+s.angle+')')
 move('fork','translate(0 -92) rotate('+s.lift*10+')')
 move('balanceWheel','translate(295 104) rotate('+s.balance+')')
 by('hair').setAttribute('d',coil(49,4,s.balance))
 return fa(s.steps)+' قدم کامل • '+s.label
}
