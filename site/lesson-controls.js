// Each group changes one setting. Preserve the original lesson order and labels.
window.lessonChoice=function(buttons,name,change,initial){
 const items=Array.from(buttons)
 const label=document.createElement('label')
 label.className='lessonChoice'
 const menu=document.createElement('select')
 menu.setAttribute('aria-label',name)
 label.append(name,menu)
 if(initial)menu.add(new Option(initial,''))
 items.forEach((button,index)=>menu.add(new Option(button.textContent.trim(),String(index))))
 items[0].before(label)
 items.forEach(button=>button.remove())
 menu.onchange=()=>change(menu.value===''?-1:Number(menu.value))
 return menu
}
window.lessonReset=function(button){
 const label=button.textContent.trim()
 button.title=label
 button.setAttribute('aria-label',label)
 button.classList.add('lessonReset')
 button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1 7"/></svg>'
}
document.addEventListener('DOMContentLoaded',()=>{
 for(const button of document.querySelectorAll('#heatReset,#resetView,#firstCam,#restart,#focusReset,#resetAir,#restoreColor,#again,#reset')){
  window.lessonReset(button)
 }
})
