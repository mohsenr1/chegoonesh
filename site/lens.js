const curve=document.getElementById('curve')
document.getElementById('curveControl').hidden=false
curve.oninput=()=>{
 const power=+curve.value
 const sag=16*power
 const f=1250/power
 document.getElementById('curvature').setAttribute('d','M208 22 Q'+(208-sag)+' 150 208 278 Q'+(208+sag)+' 150 208 22')
 document.getElementById('lines').setAttribute('d',[-95,-48,0,48,95].map(y=>'M10 '+(150+y)+'H208L618 '+(150+y*(1-410/f))).join(' '))
 document.getElementById('focus').textContent=power===5?'درسته! روی حسگر به هم رسیدن.':power<5?'پرتوها هنوز به هم نرسیدن. انحنا رو بیشتر کن.':'پرتوها قبل از حسگر همدیگه رو قطع کردن. انحنا رو کمتر کن.'
}
curve.oninput()
