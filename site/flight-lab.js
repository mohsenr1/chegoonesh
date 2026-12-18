(()=>{
 const el=id=>document.getElementById(id)
 const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2})
 const flow=el('flow')
 function air(){
   const a=+el('angleAir').value,v=+el('speedAir').value/100
   const coefficient=a<=12?.4+a*.1:1.6-(a-12)*.115
   const ratio=v*v*coefficient
   el('aRead').textContent=fa(a)+'°'
   el('vRead').textContent=fa(v*100)+'٪'
   el('foil').setAttribute('transform','rotate('+a+' 257 135)')
   el('forceUp').setAttribute('d','M257 94V'+(94-18*ratio))
   el('liftRead').textContent='برا نسبت به حالت شروع: '+fa(ratio)+' برابر. '+(a>12?'جریان بالای بال جدا شده.':'زاویه یا سرعت رو عوض کن.')
   flow.style.animationDuration=1.8/v+'s'
   ;[...flow.children].forEach((line,i)=>{
     const upper=i<4,y=[32,51,70,89,177,200,224,246][i]
     const drop=coefficient*14
     const near=upper?y-(i+1)*6:y+3
     const end=upper&&a>12?y-20:y+drop*(i===7?.2:1)
     line.setAttribute('d','M0 '+y+' C105 '+y+' 122 '+near+' 213 '+near+' S405 '+(upper?end-10:end+5)+' 540 '+end)
     line.setAttribute('stroke',upper&&a>12?'#ffc18a':'#88d5ff')
   })
 }
 function balance(){
   const v=el('vertical').selectedIndex,h=el('horizontal').selectedIndex
   el('upArrow').setAttribute('d','M260 102V'+(62-16*v))
   el('engineArrow').setAttribute('d','M415 121H'+(449+24*h))
   el('checkForces').textContent=v===1&&h===1?'آفرین! شتاب خالص صفر شد.':(['شتاب رو به پایین','تعادل عمودی','شتاب رو به بالا'][v]+' • '+['سرعت کم می‌شه','تعادل افقی','سرعت زیاد می‌شه'][h])
 }
 el('speedAir').oninput=el('angleAir').oninput=air
 el('resetAir').onclick=()=>{el('speedAir').value=100;el('angleAir').value=6;air()}
 el('vertical').onchange=el('horizontal').onchange=balance
 el('stopAir').onclick=()=>{el('stopAir').textContent=flow.classList.toggle('paused')?'حرکت جریان':'مکث جریان'}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)el('stopAir').click()
 el('windInputs').hidden=el('balanceInputs').hidden=false
 air();balance()
})()
