const $=id=>document.getElementById(id)
const labels={pending:'در انتظار',approved:'تأییدشده',rejected:'ردشده',all:'همه'}
const types={correction:'اصلاح مطلب',experience:'تجربه',addition:'نکتهٔ تازه'}
const main=document.querySelector('main'),dialog=document.querySelector('dialog')
let token='',rows=[],selected,filter='pending',setup=false,decision,locked=false
const fa=n=>n.toLocaleString('fa-IR')
const text=(id,value)=>$(id).textContent=value
function dirty(){return selected?.status==='pending'&&$('draft').value!==(selected.draft??selected.message)}
function leave(){return !dirty()||confirm('تغییرات ذخیره‌نشده کنار گذاشته بشن؟')}
window.onbeforeunload=e=>{if(dirty()){e.preventDefault();e.returnValue=true}}
async function api(url,data={}){
 const res=await fetch('/'+url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify(data)})
 if(!res.ok){
   if(res.status===401&&token){token='';main.hidden=true;$('gate').hidden=false;$('logout').hidden=true}
   throw Error(({401:'رمز درست نیست یا زمان ورود تموم شده.',409:'این پیشنهاد تغییر کرده. صندوق رو به‌روزرسانی کن.',429:'یک دقیقه صبر کن و دوباره وارد شو.'})[res.status]||'درخواست انجام نشد. دوباره امتحان کن.')
 }
 return res.json()
}
async function run(task){
 if(locked)return
 locked=true;text('alert','')
 try{await task()}catch(e){text('alert',e.message);$('alert').scrollIntoView()}finally{locked=false}
}
function gate(){
 text('gateTitle',setup?'ساخت رمز مدیریت':'ورود مدیر')
 text('intro',setup?'اولین بار یک رمز شخصی با حداقل ۱۲ نویسه بساز و در جای امنی نگه دار. این رمز فقط برای همین رایانه است.':'برای بررسی پیشنهادها رمز مدیریت رو وارد کن.')
 $('repeat').hidden=!setup;$('gate').hidden=false
 $('pass').autocomplete=setup?'new-password':'current-password'
 text('enter',setup?'ساخت رمز و ورود':'ورود')
}
$('gate').onsubmit=e=>{
 e.preventDefault()
 run(async()=>{
  if(setup&&$('pass').value!==$('second').value)throw Error('دو رمز یکسان نیستن.')
  token=(await api('login',{setup,password:$('pass').value})).session
  setup=false;$('gate').reset();gate();$('gate').hidden=true
  $('logout').hidden=false;main.hidden=false
  await refresh()
 })
}
function render(){
 const nav=document.querySelector('nav')
 nav.replaceChildren()
 for(const [key,label] of Object.entries(labels)){
  const b=document.createElement('button')
  b.textContent=label+' · '+fa(rows.filter(r=>key==='all'||r.status===key).length)
  b.setAttribute('aria-pressed',filter===key)
  b.onclick=()=>{if(!locked&&leave()){filter=key;selected=null;render()}}
  nav.append(b)
 }
 const list=rows.filter(r=>(filter==='all'||filter===r.status)&&[r.title,r.page,r.message,r.draft,r.original].join(' ').includes($('query').value.trim()))
 if(!list.includes(selected))selected=list[0]
 $('rows').replaceChildren()
 for(const row of list){
  const b=document.createElement('button')
  b.textContent=row.title
  const subtitle=document.createElement('small')
  subtitle.textContent=types[row.kind]+' · '+labels[row.status]+' · '+new Date(row.created).toLocaleDateString('fa-IR')
  b.append(subtitle)
  b.setAttribute('aria-pressed',row===selected)
  b.onclick=()=>{if(!locked&&leave()){selected=row;render();if(innerWidth<820)$('card').scrollIntoView()}}
  $('rows').append(b)
 }
 $('empty').hidden=!!selected;$('card').hidden=!selected
 if(!selected)return
 const r=selected
 text('meta',(r.page==='index.html'?'خانه':r.page==='camera.html'?'دوربین':r.page==='lens.html'?'ساخت لنز':r.page)+' · '+types[r.kind]+' · '+labels[r.status])
 text('title',r.title);text('original',r.original||'نسخهٔ زمان ثبت در دسترس نیست.')
 text('message',r.message);text('current',r.current||'این بخش دیگه در درس نیست.')
 $('changed').hidden=r.original===r.current
 $('source').href='http://127.0.0.1:4173/'+encodeURIComponent(r.page)+'#'+encodeURIComponent(r.section)
 $('draft').value=r.draft??r.message
 $('actions').hidden=$('draft').readOnly=r.status!=='pending'
 text('help',r.status==='pending'?'پیش از تأیید، صحت مطلب رو بررسی کن و اطلاعات شخصی رو بردار. تأیید متن درس رو تغییر نمی‌ده.':r.status==='approved'&&r.eligible?'۱۰ امتیاز مشارکت ثبت شد.':'تصمیم ثبت شد.')
 text('approve',r.eligible?'تأیید و اعطای ۱۰ امتیاز':'تأیید بدون امتیاز')
}
async function refresh(id=selected?.id){
 rows=await api('list');selected=rows.find(r=>r.id===id);render()
}
$('refresh').onclick=()=>{if(leave())run(()=>refresh())}
$('query').oninput=()=>{if(!locked&&leave())render()}
$('logout').onclick=()=>{if(leave())run(async()=>{await api('logout');selected=null;location.reload()})}
function save(status){
 run(async()=>{
   await api('review',{id:selected.id,draft:$('draft').value,status,revision:selected.revision||0})
   await refresh()
   text('alert',status==='pending'?'پیش‌نویس ذخیره شد.':'تصمیم ثبت شد. متن عمومی درس تغییر نکرد.')
 })
}
$('save').onclick=()=>save('pending')
for(const action of ['approve','reject'])$(action).onclick=()=>{
 if(locked)return
 const approving=action==='approve'
 if(approving&&!$('draft').value.trim()){text('alert','متن پیشنهادی رو بنویس.');$('draft').focus();return}
 decision=approving?'approved':'rejected'
 text('decision',approving?'پیشنهاد تأیید بشه؟':'پیشنهاد رد بشه؟')
 text('effects',(approving&&selected.eligible?'۱۰ امتیاز به مشارکت‌کننده می‌رسه. ':'امتیازی ثبت نمی‌شه. ')+'این تصمیم نهاییه. انتشار مطلب جداگانه انجام می‌شه.')
 dialog.showModal()
}
$('back').onclick=()=>dialog.close()
$('commit').onclick=()=>{dialog.close();save(decision)}
run(async()=>{setup=(await api('state')).setup;gate()})
