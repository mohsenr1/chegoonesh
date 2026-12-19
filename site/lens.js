const get=id=>document.getElementById(id)
const curve=get('curve'),distance=get('sensorDistance')
get('curveControl').hidden=get('focusTools').hidden=false
function focusLens(){
 const power=+curve.value,d=+distance.value,x=208+d
 const sag=16*power,f=1250/power
 const error=1-d/f
 const rays=[-60,-30,0,30,60]
 get('curvature').setAttribute('d','M208 22 Q'+(208-sag)+' 150 208 278 Q'+(208+sag)+' 150 208 22')
 get('lines').setAttribute('d',rays.map(y=>'M10 '+(150+y)+'H208L'+x+' '+(150+y*error)).join(' '))
 get('extension').setAttribute('d',rays.map(y=>'M'+x+' '+(150+y*error)+'L618 '+(150+y*(1-410/f))).join(' '))
 get('sensorPlane').setAttribute('d','M'+x+' 28V272')
 get('sensorName').setAttribute('x',x)
 get('spot').setAttribute('r',Math.max(3,24*Math.abs(error)))
 get('spot').setAttribute('opacity',1/(1+Math.abs(error)*3))
 get('spacing').textContent=d.toLocaleString('fa-IR')+' واحد فرضی'
 const nearest=Math.round(f/5)*5
 get('focus').textContent=f>+distance.max?'کانون از آخرین جای حسگر هم دورتره. خمیدگی رو بیشتر کن تا کانون نزدیک‌تر بیاد.':d===nearest&&Math.abs(error)>.00001?'با این گام‌های پنج‌واحدی، به نزدیک‌ترین جای ممکن رسیدی. کانون حدود '+f.toLocaleString('fa-IR',{maximumFractionDigits:1})+' واحد از عدسی فاصله داره.':Math.abs(error)<.00001?'درسته! روی حسگر به هم رسیدن.':error>0?'پرتوها هنوز به هم نرسیدن. حسگر رو دورتر ببر یا خمیدگی رو بیشتر کن.':'پرتوها قبل از حسگر به هم رسیدن. حسگر رو نزدیک‌تر ببر یا خمیدگی رو کمتر کن.'
}
curve.oninput=distance.oninput=focusLens
get('focusExample').onclick=()=>{curve.value=5;distance.value=250;focusLens()}
get('focusReset').onclick=()=>{curve.value=2;distance.value=250;focusLens()}
focusLens()

for(const bar of document.querySelectorAll('.lensPlate .eBar')){
 const plate=bar.closest('figure')
 const buttons=[...bar.children]
 const caption=plate.querySelector('figcaption')
 const question=caption.textContent
 const second={
  bubble:'حالا خط وسط هم مثل دو خط دیگه راست می‌ره. مانعی سر راهش نیست.',
  surface:'شیارهای ریز کم‌عمق‌تر شدن. حالا نور کمتر به اطراف پخش می‌شه.',
  reflection:'خط برگشتی باریک‌تر شده. توی این شکل باریکی خط یعنی نور کمتری برگشته.',
  group:'عدسی وسط به حسگر نزدیک‌تر شد. با این جابه‌جایی، جای جمع شدن نور عوض می‌شه.',
  chart:'خط‌های باریک سخت‌تر از خط‌های پهن دیده می‌شن. توی عکس هم جزئیات ریز زودتر محو می‌شن.'
 }
 caption.setAttribute('aria-live','polite')
 function show(index){
  plate.classList.toggle('second',index===1)
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
  caption.textContent=index?second[plate.dataset.plate]:question
  plate.querySelector('svg').setAttribute('aria-label',caption.textContent)
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 show(0)
 bar.hidden=false
}
