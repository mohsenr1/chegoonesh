window.accountReady=(async()=>{
 const online=location.origin==='https://chegoonesh.ir'
 if(!online&&location.origin!=='http://127.0.0.1:4173')return {}
 const get=id=>document.getElementById(id)
 const account=get('account')
 async function request(action,fields={}){
   const response=await fetch('/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...fields}),signal:AbortSignal.timeout(5000),keepalive:action==='earn'})
   const result=await response.json()
   if(!response.ok)throw new Error(result.error)
   return result
 }
 let state
 try{state=await request('status')}catch{
   account.hidden=false
   account.onclick=()=>location.reload()
   account.querySelector('span').textContent='تلاش دوباره'
   account.title='اتصال به حساب ممکن نیست؛ پیشرفت موقته.'
   return {offline:true}
 }
 const signIn=get('treeSignIn')
 if(signIn&&!state.current){
   signIn.hidden=false
   signIn.onclick=()=>account.click()
 }
 const dialog=document.createElement('dialog')
 dialog.id='accountPanel'
 dialog.setAttribute('aria-labelledby','accountTitle')
 dialog.innerHTML=`<div class="accountHead"><h2 id="accountTitle">ورود به چگونش</h2><button aria-label="بستن" id="dismissAccount">×</button></div>
 <form id="accountForm" method="post">
 <label>نام کاربری<input name="handle" required minlength="3" maxlength="28" autocomplete="username" dir="auto" placeholder="مثلاً آسمان۱۲"></label>
 <label>رمز عبور<input name="password" required type="password" maxlength="128" minlength="12" autocomplete="current-password" placeholder="دست‌کم ۱۲ نویسه"></label>
 <div id="creating" hidden><label>تکرار رمز عبور<input type="password" name="repeat" maxlength="128" autocomplete="new-password"></label>
 <small>یک نام مستعار انتخاب کن. اسم واقعی یا اطلاعات تماس ننویس. ${online?'حساب و پیشرفتت روی سرور چگونش ذخیره می‌شن.':'حسابت روی همین رایانه ذخیره می‌شه.'} امکان بازیابی رمز وجود نداره.</small></div>
 <button id="enterAccount" class="primary">ورود</button>
 <button type="button" id="toggleAccount">ثبت‌نام</button>
 <small>بدون حساب هم می‌تونی همهٔ درس‌ها رو ببینی. برای ذخیرهٔ برگ‌ها، چیدمان و امتیازها وارد حسابت شو.</small></form>
 <div id="myAccount" hidden><strong id="accountLabel" dir="auto"></strong>
 <p><a href="${window.lessonURL('index')}#tree">درخت من</a> · <span id="myLeaves"></span></p>
 <p id="myPoints"></p>
 <button id="leaveAccount">خروج از حساب</button></div>
 <p role="alert" id="accountError"></p>`
 document.body.append(dialog)
 account.hidden=false
 account.onclick=()=>{
   if(state.current)get('myLeaves').textContent=get('count').textContent+' برگ'
   dialog.showModal()
 }
 get('dismissAccount').onclick=()=>dialog.close()
 const form=get('accountForm')
 dialog.onclose=()=>{form.reset();get('accountError').textContent=''}
 let busy=false
 async function change(action,details){
   if(busy)return
   busy=true
   get('accountError').textContent=''
   try{
     const changed=await request(action,{current:state.current,...details})
     if(action!=='logout'&&(await request('status')).current!==changed.current)throw new Error('برای ورود، ذخیرهٔ کوکی باید فعال باشه.')
     if('BroadcastChannel' in window)new BroadcastChannel('account-change').postMessage('reload')
     location.reload()
   }catch(error){
     get('accountError').textContent=/[آ-ی]/.test(error.message)?error.message:'ارتباط برقرار نشد. دوباره امتحان کن.'
     busy=false
   }
 }
 if('BroadcastChannel' in window){
   const sync=new BroadcastChannel('account-change')
   sync.onmessage=()=>{if(!busy)location.reload()}
 }
 if(state.current){
   account.querySelector('span').textContent='حساب من'
   account.title='حساب من · '+state.handle
   get('accountTitle').textContent='حساب من'
   form.hidden=true
   get('myAccount').hidden=false
   get('accountLabel').textContent=state.handle
   get('myAccount').querySelector('a').onclick=()=>dialog.close()
   get('leaveAccount').onclick=()=>change('logout')
 }else{
   get('toggleAccount').onclick=()=>{
     const create=get('creating').hidden
     get('creating').hidden=!create
     get('accountTitle').textContent=create?'ثبت‌نام در چگونش':'ورود به چگونش'
     form.elements.repeat.required=create
     form.elements.password.autocomplete=create?'new-password':'current-password'
     get('enterAccount').textContent=create?'ساخت حساب':'ورود'
     get('toggleAccount').textContent=create?'قبلاً ثبت‌نام کردم':'ثبت‌نام'
     get('accountError').textContent=''
   }
   form.onsubmit=event=>{
     event.preventDefault()
     const create=!get('creating').hidden
     const password=form.elements.password.value
     if(create&&password!==form.elements.repeat.value){
       get('accountError').textContent='دو رمز یکسان نیستن.'
       return
     }
     change(create?'register':'login',{handle:form.elements.handle.value,password})
   }
 }
 window.addEventListener('pageshow',async event=>{
   if(event.persisted)location.reload()
 })
 return {...state,decorate:(items,before)=>request('decorate',{items,before,current:state.current}),earn:topic=>request('earn',{topic,current:state.current})}
})()
