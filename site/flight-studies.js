// Static exports show every path. Keep direct links to lessons and part cards usable.
const paths=document.querySelectorAll('.flightPath')
function revealPath(){
 const target=document.getElementById(location.hash.slice(1))
 const path=target?.closest('.flightPath')
 if(path){
  path.open=true
  if(target.id==='turboprop'){
   const study=target.closest('section')
   study.querySelector('[role=group] button:nth-child(2)').click()
   study.scrollIntoView()
  }else target.scrollIntoView()
 }
}
for(const path of paths)path.open=false
addEventListener('hashchange',revealPath)
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]')
 if(!link)return
 const path=document.getElementById(link.hash.slice(1))?.closest('.flightPath')
 if(path)path.open=true
})
for(const panel of document.querySelectorAll('.airExperiment')){
 const group=panel.firstElementChild
 const buttons=group.querySelectorAll('button')
 const frames=panel.querySelectorAll('figure')
 function show(index){
  frames.forEach((frame,position)=>{
   frame.hidden=position!==index
   buttons[position].setAttribute('aria-pressed',String(position===index))
  })
 }
 buttons.forEach((button,index)=>button.addEventListener('click',()=>show(index)))
 show(0)
 group.hidden=false
}
const airGuess=document.getElementById('airGuess')
const explanations=['سرعت کمتر هم بَرا رو کم می‌کنه. پیکان ظهر رو با صبح مقایسه کن.','تعداد نقطه‌ها در ظهر کمتر شده. با همون سرعت بَرا کمتر می‌شه.','درسته! سرعت بیشتر افت چگالی هوا رو جبران می‌کنه.']
airGuess.querySelectorAll('button').forEach((button,index)=>button.addEventListener('click',()=>{
 airGuess.querySelector('p').textContent=explanations[index]
}))
airGuess.hidden=false

addEventListener('DOMContentLoaded',revealPath)
