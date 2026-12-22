(()=>{
 const el=id=>document.getElementById(id)
 const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:2})
 const flow=el('flow')
 const flowTime=el('flowTime')
 const timeline=lessonTimeline(flowTime,value=>{
  flowTime.value=value
  flow.setAttribute('stroke-dashoffset',-114*value/1000)
 },()=>1.8*100/+el('speedAir').value,flow.closest('svg'))
 flowTime.hidden=false
 function air(){
   const a=+el('angleAir').value,v=+el('speedAir').value/100
   const coefficient=a<=12?.4+a*.1:1.6-(a-12)*.115
   const ratio=v*v*coefficient
   el('aRead').textContent=fa(a)+'°'
   el('vRead').textContent=fa(v*100)+'٪'
   el('foil').setAttribute('transform','rotate('+a+' 257 135)')
   el('forceUp').setAttribute('d','M257 98V'+(98-28*ratio))
   el('liftRead').textContent='برا نسبت به حالت شروع: '+fa(ratio*100)+'٪. '+(a>12?'جریان بالای بال جدا شده.':'زاویه یا سرعت رو عوض کن.')
   el('wake').setAttribute('opacity',Math.max(0,(a-12)/8))
   const delta=ratio-1
   el('netArrow').setAttribute('d',Math.abs(delta)<.00001?'':('M135 66v'+(-Math.sign(delta)*(10+15*Math.abs(delta)))))
   el('linkedLift').setAttribute('d','M56 57v'+(-14*ratio))
   el('trajectory').setAttribute('d','M98 66Q222 66 346 '+(66-21*delta))
   el('linkResult').textContent='سرعت '+fa(v*100)+'٪، زاویه '+fa(a)+' درجه، بَرا '+fa(ratio*100)+'٪ وزن. '+(Math.abs(delta)<.00001?'مسیر افقی می‌مونه.':'مسیر کم‌کم به '+(delta>0?'بالا':'پایین')+' خم می‌شه. سرعت عمودی یک‌دفعه تغییر نمی‌کنه.')
   timeline.changeRate()
   ;[...flow.children].forEach((line,i)=>{
     const upper=i<4,y=[32,51,70,89,177,200,224,246][i]
     const drop=coefficient*14
     const near=upper?y-(i+1)*6-a*.56:y+3+a*.37
     const end=upper&&a>12?y-20:y+drop*(i===7?.2:1)
     const tail=upper?end-10:end+5+Math.max(0,a-9)*2
     line.setAttribute('d','M0 '+y+' C105 '+y+' 122 '+near+' 213 '+near+' S405 '+tail+' 540 '+end)
     line.setAttribute('stroke',upper&&a>12?'#ffc18a':'#88d5ff')
   })
 }
 function balance(){
   const v=el('vertical').selectedIndex,h=el('horizontal').selectedIndex
   el('upArrow').setAttribute('d','M260 102V'+(62-16*v))
   el('engineArrow').setAttribute('d','M415 121H'+(449+24*h))
   el('checkForces').textContent=v===1&&h===1?'آفرین! شتاب خالص صفر شد.':(['شتاب رو به پایین','تعادل عمودی','شتاب رو به بالا'][v]+' • '+['سرعت کم می‌شه','تعادل افقی','سرعت زیاد می‌شه'][h])
 }
 el('linkedLab').hidden=el('cargo').hidden=false
 el('slowWing').onclick=el('compareSlow').onclick=()=>{el('speedAir').value=80;el('angleAir').value=6;air()}
 el('restoreFlight').onclick=()=>el('resetAir').click()
 const cargo=el('cargo')
 cargo.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
   cargo.querySelector('div').hidden=i<2
   cargo.querySelector('p').textContent=['برای حرکت از مسیر افقی به بالا، کدوم نیرو باید بزرگ‌تر باشه؟','برای ادامهٔ مسیر مستقیم، بَرا و وزن باید برابر باشن. وزن بسته رو هم حساب کن.','درسته! حالا دلیلش رو انتخاب کن.','این بار بَرا ثابت مونده. کدوم نیرو عوض شده؟','آفرین! وزن بیشتر شده و نیروی خالص رو به پایینه.'][i]
 })
 el('speedAir').oninput=el('angleAir').oninput=air
 el('resetAir').onclick=()=>{el('speedAir').value=100;el('angleAir').value=6;air()}
 el('vertical').onchange=el('horizontal').onchange=balance
 el('windInputs').hidden=el('balanceInputs').hidden=false
 air();balance()
})()
