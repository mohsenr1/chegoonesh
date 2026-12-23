(async()=>{
 const user=await window.accountReady
 const headings=[...document.querySelectorAll('main h1,main h2,main h3,main summary')]
 if(!headings.length)return
 const page=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'')+'.html'
 const local=!user.offline&&['http://127.0.0.1:4173','https://chegoonesh.ir'].includes(location.origin)
 let key
 if(local){
   try{
     key=user.contributor||localStorage.getItem('chegoonesh.contributor')
     if(!/^[a-f0-9]{64}$/.test(key)){
       const created=Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('')
       localStorage.setItem('chegoonesh.contributor',created)
       key=created
     }
   }catch{key=undefined}
   const reward=document.createElement('div')
   reward.id='contributor'
   const host=document.getElementById('tree')||document.querySelector('main')
   host.append(reward)
   async function refresh(){
     if(!key){reward.textContent='ذخیره‌سازی مرورگر بسته است. امتیاز مشارکت قابل ثبت نیست.';return}
     try{
       const res=await fetch('/rewards',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})})
       if(!res.ok)return
       const {points,level,count,remaining}=await res.json()
       const fa=n=>n.toLocaleString('fa-IR')
       reward.innerHTML='<span class="pic" aria-hidden="true"></span><div><strong></strong><p></p><progress max="30" aria-label="پیشرفت تا سطح بعدی"></progress><small></small></div>'
       reward.querySelector('strong').textContent='همیار چگونش • سطح '+fa(level)+' • '+fa(points)+' امتیاز'
       reward.querySelector('p').textContent=count?fa(count)+' پیشنهادت تأیید شده. ممنون که به بهتر شدن درس‌ها کمک کردی!':'هر پیشنهاد تأییدشده ۱۰ امتیاز داره.'
       reward.querySelector('progress').value=points%30
       reward.querySelector('small').textContent=fa(remaining)+' امتیاز تا سطح بعدی • '+(user.current?'حساب من':'مخصوص همین مرورگر')
     }catch{}
   }
   refresh()
   window.addEventListener('focus',refresh)
   document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 }
 const items=headings.map(h=>{
   const title=h.textContent.trim().replace(/\s+/g,' ')
   const section=h.closest('[id]')?.id||'intro'
   return {h,title,section}
 })
 const launcher=document.createElement('button')
 launcher.id='suggest'
 launcher.setAttribute('aria-label','پیشنهاد من');launcher.title='پیشنهاد من'
 launcher.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 21 5-1L21 7l-4-4L4 16zM14 6l4 4M4 16l4 4"/></svg> پیشنهاد من'
 const dlg=document.createElement('dialog')
 dlg.id='contribute'
 dlg.dir='rtl'
 dlg.setAttribute('aria-labelledby','contribTitle')
 dlg.innerHTML=`
 <div class="feedbackTop"><h2 id="contribTitle">کمک کن بهترش کنیم</h2><button id="dismiss" aria-label="بستن">×</button></div>
 <form id="suggestForm">
 <div id="compose">
 <label for="topicPart">کدوم قسمت؟</label>
 <select id="topicPart"></select>
 <button type="button" id="pickOnPage">انتخاب روی صفحه</button>
 <fieldset><legend>چی می‌خوای بگی؟</legend>
 <label><input type="radio" name="kind" value="correction" checked> اصلاح مطلب</label>
 <label><input type="radio" name="kind" value="addition"> نکتهٔ تازه</label>
 <label><input type="radio" name="kind" value="experience"> تجربهٔ من</label></fieldset>
 <label for="suggestText" id="prompt"></label>
 <textarea dir="auto" id="suggestText" rows="4" required maxlength="800"></textarea>
 <small>اسم، شماره، نشانی، نام مدرسه یا اطلاعات شخصی ننویس.</small>
 </div>
 <div id="confirmSuggestion" hidden><strong id="summaryPart"></strong><p id="quote" dir="auto"></p>
 <p>${local?'این پیام فقط در صف بررسی چگونش ذخیره می‌شه. بدون بررسی منتشر نمی‌شه.'+(key?' برای هر پیشنهاد تأییدشده ۱۰ امتیاز می‌گیری.':' ذخیره‌سازی بسته است و امتیازی ثبت نمی‌شه.'):'این نسخه به صندوق بررسی وصل نیست. می‌تونی پیشنهادت رو روی دستگاه ذخیره کنی. چیزی ارسال نمی‌شه.'}</p>
 <button type="button" id="revise">ویرایش پیشنهاد</button></div>
 <p id="notice" role="alert"></p>
 <button id="advance">بازبینی پیشنهاد</button>
 </form>
 <div id="received" hidden role="status"><p></p><button id="finish">برگشت به درس</button></div>`
 const bar=document.createElement('div')
 bar.id='pickBar';bar.hidden=true
 bar.innerHTML='<span>عنوان بخش رو انتخاب کن</span><button>بازگشت</button>'
 document.body.append(launcher,dlg,bar)
 const narrow=matchMedia('(max-width:1240px)')
 function positionLauncher(){
   const tools=document.querySelector('.barTools')
   if(tools&&(narrow.matches||page==='index.html'))tools.insertBefore(launcher,document.getElementById('mode'))
   else document.body.append(launcher)
 }
 positionLauncher()
 narrow.addEventListener('change',positionLauncher)
 const get=id=>dlg.querySelector('#'+id)
 const form=get('suggestForm'),select=get('topicPart'),input=get('suggestText'),submit=get('advance')
 const prompts={correction:'کجا اشتباهه؟ به نظرت درستش چیه؟',addition:'چی رو اضافه کنیم؟ اگر منبعی داری، اسمش رو هم بگو.',experience:'چی رو امتحان کردی و چه اتفاقی افتاد؟'}
 const prompt=()=>get('prompt').textContent=prompts[form.elements.kind.value]
 form.onchange=prompt;prompt()
 items.forEach(({title},i)=>select.add(new Option(title,i)))
 let reviewing=false,busy=false,picking=false
 function stage(preview){
   reviewing=preview
   get('compose').hidden=preview
   get('confirmSuggestion').hidden=!preview
   submit.textContent=preview?(local?'ثبت برای بررسی':'ذخیرهٔ فایل پیشنهاد'):'بازبینی پیشنهاد'
   get('notice').textContent=''
   if(preview){
     get('summaryPart').textContent=select.selectedOptions[0].text+' · '+form.querySelector('input:checked').parentNode.textContent
     get('quote').textContent=input.value.trim()
   }
 }
 function resume(){
   picking=false
   bar.hidden=true;launcher.hidden=false
   for(const b of document.querySelectorAll('.pickSection'))b.remove()
   dlg.showModal()
   select.focus()
 }
 get('pickOnPage').onclick=()=>{
   picking=true
   dlg.close();bar.hidden=false;launcher.hidden=true
   items.forEach(({h,title},i)=>{
     const b=document.createElement('button')
     b.className='pickSection';b.textContent='انتخاب این بخش'
     b.setAttribute('aria-label','انتخاب '+title)
     b.onclick=e=>{e.preventDefault();e.stopPropagation();select.value=i;resume();input.focus()}
     h.append(b)
   })
   bar.querySelector('button').focus({preventScroll:true})
 }
 bar.querySelector('button').onclick=resume
 document.addEventListener('keydown',e=>{if(picking&&e.key==='Escape'){e.preventDefault();resume()}})
 launcher.onclick=()=>{
   if(!input.value){
     let nearest=Infinity
     items.forEach(({h},i)=>{
       const r=h.getBoundingClientRect()
       if(!r.height||r.top>innerHeight)return
       const distance=Math.abs(r.top-innerHeight*.22)
       if(distance<nearest){select.value=i;nearest=distance}
     })
   }
   dlg.showModal()
 }
 for(const action of document.querySelectorAll('[data-suggest]')){
   action.hidden=false
   action.onclick=()=>{
     if(!input.value){
       const index=items.findIndex(item=>item.section===action.dataset.suggest)
       if(index>=0)select.value=index
       form.elements.kind.value=action.dataset.suggest==='yalda'?'experience':'addition'
       prompt()
     }
     dlg.showModal()
     if(!reviewing)input.focus()
   }
 }
 get('revise').onclick=()=>{stage(false);input.focus()}
 get('dismiss').onclick=()=>{if(!busy)dlg.close()}
 dlg.oncancel=e=>{if(busy)e.preventDefault()}
 get('finish').onclick=()=>dlg.close()
 dlg.onclose=()=>{
   if(!get('received').hidden){get('received').hidden=true;form.hidden=false;stage(false)}
 }
 form.onsubmit=async e=>{
   e.preventDefault()
   if(busy)return
   const message=input.value.trim()
   if(message.length<4||/@|(?:[0-9۰-۹٠-٩][ .+()-]*){8}/.test(message)){
     get('notice').textContent='پیشنهادت رو در چند کلمه و بدون شماره یا نشانی ایمیل بنویس.'
     return
   }
   if(!reviewing){stage(true);submit.focus();return}
   const {title,section}=items[+select.value]
   const payload={page,section,title,kind:form.elements.kind.value,message}
   busy=true;submit.disabled=true;get('revise').disabled=true
   try{
     if(local){
       const res=await fetch('/suggestions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,key}),signal:AbortSignal.timeout(8000)})
       if(res.status!==201)throw Error()
     }else{
       const a=document.createElement('a')
       a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}))
       a.download='chegoonesh-suggestion.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
     }
     form.hidden=true;get('received').hidden=false
     get('received').querySelector('p').textContent=local?'ممنون! پیشنهادت برای بررسی ثبت شد.':'دانلود پیشنهاد شروع شد. چیزی برای سایت ارسال نشده.'
     form.reset();prompt();get('finish').focus()
   }catch{
     get('notice').textContent='ثبت پیشنهاد تأیید نشد. متن هنوز اینجاست. اتصال به پیش‌نمایش رو بررسی کن.'
   }finally{busy=false;submit.disabled=false;get('revise').disabled=false}
 }
})()
