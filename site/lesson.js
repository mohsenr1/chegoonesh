const el=id=>document.getElementById(id)
const speeds=[...document.querySelectorAll('[data-n]')]
const finder=document.querySelector('.finder')
function copyScene(filter,blur){
 const scene=finder.querySelector('svg').cloneNode(true)
 scene.querySelector('filter').id=filter
 scene.querySelector('[filter]').setAttribute('filter','url(#'+filter+')')
 scene.querySelector('#blur').id=blur
 return scene
}
const first=document.createElement('div')
first.className='firstFrame'
first.append(copyScene('originalTrail','originalBlur'),el('shutterTag').cloneNode(false))
first.lastChild.removeAttribute('id')
first.lastChild.textContent='۱/۳۰'
first.hidden=true
finder.append(first)
el('compare').hidden=false
el('compare').onclick=()=>{
 if(speeds[0].getAttribute('aria-pressed')==='true'&&first.hidden)speeds[2].click()
 first.hidden=!first.hidden
 el('compare').setAttribute('aria-pressed',!first.hidden)
 el('compare').textContent=first.hidden?'مقایسه با عکس اول':'فقط عکس من'
}
speeds.forEach((b,i)=>b.onclick=()=>{
 speeds.forEach(x=>x.setAttribute('aria-pressed',x===b))
 el('shutterTag').textContent=b.firstChild.textContent
 el('blur').setAttribute('stdDeviation',[8,1.92,0][i]+' 0')
 el('result').textContent=['شاتر بیشتر باز مونده و رد چرخ‌ها کشیده شده.','زمان کمتر شده و رد چرخ‌ها کوتاه‌تره.','چرخ‌ها واضح‌تر شدن! دوچرخه هنوز همون‌قدر تند می‌ره.'][i]
})
speeds[0].click()
el('speed').hidden=false
const answers=[...el('answers').children]
answers.forEach((button,index)=>button.onclick=()=>{
 answers.forEach(choice=>choice.setAttribute('aria-pressed',choice===button))
 document.querySelector('.birthday').classList.toggle('faceFocus',index===1)
 if(!index){
   el('feedback').textContent='کیک نزدیک‌تره. برای واضح شدن لبخند، باید روی چیزی در فاصلهٔ صورت مادربزرگ فوکوس کنی.'
   return
 }
 el('feedback').textContent='درسته! حالا صورت مادربزرگ واضحه، حتی اگه کیک کمی تار بشه. برگ دوربین مال توئه!'
 window.dispatchEvent(new Event('leaf'))
})
const stops=[...el('stops').children]
stops.forEach((b,i)=>b.onclick=()=>{
 const radius=80/(2**i)
 stops.forEach(x=>x.setAttribute('aria-pressed',x===b))
 el('rays').innerHTML=[-1,-.5,0,.5,1].map(t=>'<path d="M66 99L320 '+(170+t*radius)+'L518 225"/>').join('')
 el('gate').setAttribute('d','M320 54V'+(170-radius)+'M320 286V'+(170+radius))
 el('imageArrow').style.opacity=[1,.55,.23][i]
 el('light').textContent=['دریچه کاملاً بازه و بیشترین نور رد می‌شه.','حالا نسبت به حالت اول یک‌چهارم نور رد می‌شه.','دریچه کوچک شده و فقط یک‌شانزدهم نور حالت اول رد می‌شه.'][i]
})
el('stops').hidden=false
stops[0].click()
const portrait=el('portrait')
const focusChoices=[...el('distance').querySelectorAll('button')]
const cropChoices=[...el('framing').querySelectorAll('button')]
const targets=[...portrait.querySelectorAll('button')]
let near=false,cropped=false
function showPortrait(taken=false){
 portrait.classList.toggle('near',near)
 portrait.classList.toggle('cropped',cropped)
 for(const [buttons,choice] of [[focusChoices,near],[targets,near],[cropChoices,cropped]]){
   buttons.forEach((button,index)=>button.setAttribute('aria-pressed',index===Number(choice)))
 }
 const hint=near?'انارهای نزدیک واضح‌تر شدن. برای دیدن لبخندها روی چهره‌ها بزن.':cropped?'چهره‌ها واضح شدن ولی دو نفر از کادر بیرون موندن. کادر رو بازتر کن.':'همه توی کادرن و لبخندها واضح شدن!'
 el('focusHint').textContent=taken&&!near&&!cropped?'آفرین! عکس یادگاری آماده‌ست. حالا با خانواده جای عکاس رو عوض کنین.':(taken?'دوباره امتحان کن! ':'')+hint
}
focusChoices.forEach((button,index)=>button.onclick=targets[index].onclick=()=>{near=Boolean(index);showPortrait()})
cropChoices.forEach((button,index)=>button.onclick=()=>{cropped=Boolean(index);showPortrait()})
el('shoot').onclick=()=>showPortrait(true)
el('restart').onclick=()=>{near=false;cropped=false;showPortrait()}
el('photoControls').hidden=portrait.querySelector('.targetBoxes').hidden=false
showPortrait()
const channels=[...el('channels').querySelectorAll('feComponentTransfer > *')]
const switches=[...el('colors').querySelectorAll('button[aria-pressed]')]
function mix(){
 const active=[]
 switches.forEach((button,index)=>{
   const on=button.getAttribute('aria-pressed')==='true'
   channels[index].setAttribute('slope',on?'1':'0')
   if(on)active.push(button.textContent)
 })
 el('colorResult').textContent=active.length===3?'هر سه رنگ روشنن. اول قرمز رو خاموش کن و به انار نگاه کن.':!active.length?'هیچ نوری از این سه رنگ نداریم، پس تصویر سیاهه.':'رنگ‌های روشن: '+active.join(' و ')+(active.includes('قرمز')?'؛ به تغییر رنگ شال نگاه کن.':'؛ بدون قرمز، دونه‌های انار تیره‌تر شدن.')
}
switches.forEach(button=>button.onclick=()=>{button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true');mix()})
el('restoreColor').onclick=()=>{switches.forEach(button=>button.setAttribute('aria-pressed','true'));mix()}
el('colors').hidden=false
mix()
let row,readings
function displayCharge(){
 el('cells').replaceChildren(...row.map(value=>{
 const cell=document.createElement('span')
 cell.style.setProperty('--charge',value*10+'%')
 cell.textContent=value?value.toLocaleString('fa-IR'):'–'
 return cell
 }))
 el('output').textContent=readings.length?'به ترتیب خروج از سمت چپ: '+readings.map(n=>n.toLocaleString('fa-IR')).join('، '):'اولین بسته از سمت چپ خارج می‌شه.'
 el('shift').disabled=readings.length===5
}
el('shift').onclick=()=>{readings.push(row.shift());row.push(0);displayCharge()}
el('again').onclick=()=>{row=[2,8,4,9,3];readings=[];displayCharge()}
el('again').click()
el('ccd').hidden=false
function showStories(){
 if(location.hash!=='#stories')return
 el('stories').open=true
 window.addEventListener('load',()=>el('stories').scrollIntoView(),{once:true})
}
window.addEventListener('hashchange',showStories)
showStories()
