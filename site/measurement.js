// Optional, tab-scoped measurement. No Google request before opt-in.
;(()=>{
 if(location.origin!=='https://chegoonesh.ir')return
 const canonical=document.querySelector('link[rel=canonical]')?.href
 const footer=document.querySelector('.footInner')
 if(!canonical||!footer)return
 const id='G-MTWNNXB3FS',key='chegoonesh.analytics'
 const panel=document.createElement('details')
 panel.className='privacy'
 panel.id='analytics'
 panel.innerHTML=`<summary>حریم خصوصی و آمار بازدید</summary>
 <p>ویژهٔ بزرگ‌ترها · با اجازهٔ شما، گوگل آنالیتیکس از کوکی برای شمارش بازدید استفاده می‌کند و نشانی عمومی صفحه و اطلاعات فنی مرورگر و دستگاه را دریافت می‌کند. نام کاربری، متن جست‌وجو و پیشنهادها را نمی‌فرستیم. همهٔ درس‌ها بدون این گزینه هم در دسترس‌اند.</p>
 <p>این انتخاب فقط برای همین برگه است. هر وقت بخواهید می‌توانید از همین‌جا آن را خاموش کنید. <a href="https://policies.google.com/technologies/partner-sites?hl=fa" rel="noreferrer">نحوهٔ استفادهٔ گوگل از داده‌ها</a></p>
 <label><input type="checkbox"> بزرگسال هستم و با ثبت آمار بازدید موافقم</label>
 <span role="status"></span>`
 footer.append(panel)
 const summary=panel.querySelector('summary')
 const title=summary.textContent
 function state(text){summary.textContent=title+' · '+text}
 state('خاموش')
 if(location.hash==='#analytics'){panel.open=true;panel.scrollIntoView()}
 const box=panel.querySelector('input'),status=panel.querySelector('[role=status]')
 function unavailable(){
   box.checked=false
   box.disabled=true
   state('غیرفعال')
   status.textContent=' ثبت آمار در این مرورگر غیرفعال است.'
 }
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return unavailable()
 try{box.checked=sessionStorage.getItem(key)==='yes'}catch{return unavailable()}
 box.onchange=()=>{
   if(!box.checked){
     window['ga-disable-'+id]=true
     for(const name of ['_ga','_ga_'+id.slice(2)])
       document.cookie=name+'=; Path=/; Max-Age=0; Secure; SameSite=Lax'
     try{sessionStorage.removeItem(key)}catch{return unavailable()}
     location.reload()
     return
   }
   try{sessionStorage.setItem(key,'yes')}catch{return unavailable()}
   start()
 }
 if(!box.checked)status.textContent=' آمار این برگه خاموش است.'
 function start(){
   state('در حال اتصال')
   status.textContent=' در حال اتصال به سرویس آمار…'
   window.dataLayer=window.dataLayer||[]
   function gtag(){window.dataLayer.push(arguments)}
   gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
   gtag('js',new Date())
   gtag('config',id,{page_location:canonical,page_referrer:'',page_title:document.title,
     cookie_domain:'none',cookie_expires:0,cookie_flags:'SameSite=Lax;Secure',
     allow_google_signals:false,allow_ad_personalization_signals:false})
   const tag=document.createElement('script')
   tag.async=true
   tag.referrerPolicy='no-referrer'
   tag.src='https://www.googletagmanager.com/gtag/js?id='+id
   tag.onload=()=>{state('روشن در این برگه');status.textContent=' ابزار آمار در این برگه بارگذاری شد.'}
   tag.onerror=()=>{state('خطای اتصال');status.textContent=' ارتباط با سرویس آمار برقرار نشد.'}
   document.head.append(tag)
 }
 if(box.checked)start()
})()
