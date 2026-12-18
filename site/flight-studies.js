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
