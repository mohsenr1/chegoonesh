(()=>{
 const oldSections=['yalda','stories','sensor','parts','history','materials','world','lab','iris','studio','questions','quiz','ccd']
 if(oldSections.includes(location.hash.slice(1))||/^#material\d+$/.test(location.hash)){
   location.replace(window.lessonURL('camera')+location.hash)
   return
 }
 const q=s=>document.querySelector(s)
 const cards=[...document.querySelectorAll('.topic')]
 const search=q('#search'),buttons=[...document.querySelectorAll('#filters button')]
 const normalized=t=>t.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u064b-\u065f]/g,'')
 let chosen=0
 const extra=q('#otherResults')
 let catalog
 function otherPages(term){
   extra.replaceChildren()
   extra.hidden=true
   if(!term&&!chosen)return 0
   if(!catalog){
     if(!document.getElementById('libraryIndex')){
       const script=document.createElement('script')
       script.id='libraryIndex'
       script.src='library-index.js'
       script.onload=()=>{catalog=window.chegooneshIndex;filter()}
       document.head.append(script)
     }
     return 0
   }
   const current=new Set(cards.map(card=>card.dataset.topic))
   const matches=catalog.filter(item=>!current.has(item.id)&&(!chosen||item.cat===buttons[chosen].textContent)&&normalized(item.tags+item.cat+item.title).includes(term))
   extra.hidden=!matches.length
   let shown=0
   const more=document.createElement('button')
   more.textContent='نتیجه‌های بیشتر'
   function show(){
     for(const item of matches.slice(shown,shown+12)){
       const link=document.createElement('a')
       link.href=window.lessonURL(item.id)
       link.textContent=item.title
       extra.append(link)
       shown++
     }
     if(shown<matches.length)extra.append(more)
     else more.remove()
   }
   more.onclick=show
   show()
   return matches.length
 }
 function filter(){
   const term=normalized(search.value)
   let n=0
   for(const c of cards){
     c.hidden=!!((chosen&&buttons[chosen].textContent!==c.dataset.cat)||!normalized(c.dataset.terms+c.dataset.cat+c.querySelector('h3').textContent).includes(term))
     if(!c.hidden)n++
   }
   n+=otherPages(term)
   q('#matches').textContent=n?(term?n.toLocaleString('fa')+' نتیجه':''):'چیزی پیدا نشد. یک کلمهٔ دیگه رو امتحان کن.'
   q('#clearSearch').hidden=!!n
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',chosen===i))
   q('#surprise').disabled=!n
 }
 buttons.forEach((b,i)=>b.onclick=()=>{chosen=i;filter()})
 q('#clearSearch').onclick=()=>{search.value='';chosen=0;filter();search.focus()}
 search.oninput=filter
 q('#lookup').onsubmit=e=>{e.preventDefault();q('#explore').scrollIntoView();(q('.topic:not([hidden])')||extra.querySelector('a')||q('#clearSearch')).focus({preventScroll:true})}
 q('#surprise').onclick=()=>{
   const visible=[...cards.filter(c=>!c.hidden),...extra.querySelectorAll('a')]
   const unearned=visible.filter(c=>!c.classList.contains('known'))
   const pool=unearned.length?unearned:visible
   pool[Math.floor(Math.random()*pool.length)]?.click()
 }
 for(const s of ['#lookup','#filters','#surprise'])q(s).hidden=false
 filter()
})()
