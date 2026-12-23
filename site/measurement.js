;(()=>{
 if(location.origin!=='https://chegoonesh.ir')return
 const canonical=document.querySelector('link[rel=canonical]')?.href
 const footer=document.querySelector('.footInner')
 if(!canonical)return
 const id='G-MTWNNXB3FS'
 const panel=document.createElement('details')
 panel.className='privacy'
 panel.id='analytics'
 panel.innerHTML=`<summary>حریم خصوصی و آمار بازدید</summary>
 <p>برای شمارش بازدیدها از گوگل آنالیتیکس و کوکی‌های موقت استفاده می‌کنیم. گوگل نشانی عمومی صفحه و اطلاعات فنی مرورگر و دستگاه را دریافت می‌کند. نام کاربری، متن جست‌وجو و پیشنهادها را نمی‌فرستیم. <a href="https://policies.google.com/technologies/partner-sites?hl=fa" rel="noreferrer">نحوهٔ استفادهٔ گوگل از داده‌ها</a></p>
 <span role="status"></span>`
 footer?.append(panel)
 const summary=panel.querySelector('summary')
 const title=summary.textContent
 function state(text){summary.textContent=title+' · '+text}
 state('خاموش')
 if(location.hash==='#analytics'){panel.open=true;panel.scrollIntoView()}
 const status=panel.querySelector('[role=status]')
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'){
   state('خاموش')
   status.textContent=' ثبت آمار در این مرورگر غیرفعال است.'
   return
 }
 state('در حال اتصال')
 status.textContent=' در حال اتصال به سرویس آمار…'
 window.dataLayer=window.dataLayer||[]
 function gtag(){window.dataLayer.push(arguments)}
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 gtag('js',new Date())
 gtag('config',id,{page_location:canonical,page_referrer:'',page_title:document.title,
   cookie_domain:'none',cookie_expires:0,cookie_flags:'SameSite=Lax;Secure',
   allow_google_signals:false,allow_ad_personalization_signals:false})
 const tag=document.createElement('script')
 tag.async=true
 tag.referrerPolicy='no-referrer'
 tag.src='https://www.googletagmanager.com/gtag/js?id='+id
 tag.onload=()=>{state('روشن');status.textContent=' ابزار آمار در این برگه بارگذاری شد.'}
 tag.onerror=()=>{state('خطای اتصال');status.textContent=' ارتباط با سرویس آمار برقرار نشد.'}
 document.head.append(tag)
})()
