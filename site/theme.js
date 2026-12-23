// Public routes stay extensionless. Local file copies use their sibling HTML files.
window.lessonURL=id=>location.protocol==='file:'?id+'.html':'/'+(id==='index'?'':id)
if(location.protocol==='file:')document.addEventListener('DOMContentLoaded',()=>{
 for(const a of document.querySelectorAll('a[href^="/"]')){
  const match=a.getAttribute('href').match(/^\/([a-z0-9-]*)([?#].*)?$/)
  if(match)a.setAttribute('href',window.lessonURL(match[1]||'index')+(match[2]||''))
 }
})
;(()=>{
 const dark=matchMedia('(prefers-color-scheme: dark)')
 const root=document.documentElement
 function preference(){
   try{
    const shared=location.hostname==='127.0.0.1'&&document.cookie.match(/(?:^|; )chegooneshTheme=(dark|light)/)
    return shared?.[1]||localStorage.getItem('chegooneshTheme')
   }catch{return null}
 }
 function apply(mode=preference()){
   root.dataset.theme=mode==='dark'||(!mode&&dark.matches)?'dark':'light'
   const button=document.getElementById('mode')
   if(button){
     button.title=root.dataset.theme==='dark'?'تغییر به حالت روشن':'تغییر به حالت تیره'
     button.setAttribute('aria-label',button.title)
   }
 }
 apply()
 dark.addEventListener('change',()=>apply())
 window.addEventListener('focus',()=>apply())
 window.addEventListener('storage',e=>{if(e.key==='chegooneshTheme')apply()})
 document.addEventListener('DOMContentLoaded',()=>{
   apply()
   document.getElementById('mode').onclick=()=>{
     const mode=root.dataset.theme==='dark'?'light':'dark'
     apply(mode)
     try{
       localStorage.setItem('chegooneshTheme',mode)
       if(location.hostname==='127.0.0.1')document.cookie='chegooneshTheme='+mode+'; Path=/; Max-Age=31536000; SameSite=Strict'
     }catch{}
   }
   const menu=document.getElementById('menu')
   if(!menu)return
   const links=document.getElementById('links')
   function show(open){menu.setAttribute('aria-expanded',open);links.classList.toggle('open',open)}
   menu.onclick=()=>show(!links.classList.contains('open'))
   document.addEventListener('click',e=>{if(!menu.contains(e.target))show(false)})
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){show(false);menu.focus()}})
 })
})()
