import {prices,balance} from './decorations.js'
import {orchard} from './orchard.js'

const labels={lamp:'فانوس',bird:'پرندهٔ آبی',rose:'گل‌باران',stars:'ستاره‌ها',kite:'بادبادک',autumn:'پاییز'}
const drawings={
 lamp:'<path fill="#ffdc68" d="M32 2l5 9 11 6-3 6 4 21-14 9-3 9-3-9-14-9 4-21-3-6 11-6Z"/><path fill="#ea7826" d="M18 21h28l-4 5H22ZM15 43h34l-7 6H22Z"/><path fill="#fffedd" d="M32 19Q49 39 32 46Q15 39 32 19"/>',
 bird:'<path d="M9 46L4 24l16 9Q20 15 38 16Q57 16 53 39Q43 59 21 51Z" fill="#44c4fe"/><circle cx="44" cy="26" r="5" fill="white"/><circle cx="46" cy="26" r="3" fill="#172848"/><path d="M52 28l11 5-11 4" fill="#ffb137"/><path d="M40 37Q18 58 8 17Q32 25 40 37" fill="#1569b8"/><path d="M30 16Q16 3 38 13Q40 0 44 17" fill="#82ebff"/>',
 rose:Array.from({length:6},(_,index)=>'<ellipse fill="#ff5282" stroke="#ffacd2" cx="32" cy="18" rx="10" ry="14" transform="rotate('+index*60+' 32 32)"/>').join('')+'<circle cx="32" cy="32" r="11" fill="#ffd361"/>',
 stars:'<path fill="#ffbf39" stroke="#fff1a3" stroke-width="2" d="M32 4L41 23L60 25L46 39L50 58L32 49L14 58L18 39L4 25L23 23Z"/><path fill="#fff5b2" d="M32 7V34L8 26L25 25Z"/>',
 kite:'<path stroke="#ffcd53" stroke-width="2" fill="none" d="M23 40Q29 49 15 50T5 60"/><path d="M42 3L60 26L23 43L12 10Z" fill="#ff536d"/><path d="M42 3L34 18L12 10ZM34 18L60 26L23 43Z" fill="#ffce3d"/><path d="M12 10L60 26M42 3L23 43" stroke="white" stroke-width="2"/>',
 autumn:'<path d="M10 53Q1 12 55 6Q60 57 10 53" fill="#ffa429"/><path d="M10 53L55 6Q60 57 10 53" fill="#ef6526"/><path d="M5 60L46 16M21 42V27M32 30H47" stroke="#fff2be" stroke-width="3"/>'
}
const get=id=>document.getElementById(id)
async function openGarden(){
const user=await window.accountReady
const format=number=>number.toLocaleString('fa')
const storage='chegoonesh.garden.v1'
let items=user.decorations||[],choice,working=false
if(!user.current&&!user.offline){
 try{
   const saved=JSON.parse(localStorage.getItem(storage))
   if(balance(saved)>=0)items=saved
 }catch{}
}
const art={}
for(const [item,cost] of Object.entries(prices)){
 const button=document.createElement('button')
 button.dataset.item=item
 button.innerHTML='<img alt=""><b>'+labels[item]+'</b><small></small>'
 const image=button.querySelector('img')
 image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="-3 -3 70 70">'+drawings[item]+'</svg>')
 art[item]=image
 get('stock').append(button)
 button.onclick=()=>{if(!working){choice=item;render()}}
}
const bloomKey='chegoonesh.bloom.'+(user.current||'guest')
let recent
try{recent=sessionStorage.getItem(bloomKey);sessionStorage.removeItem(bloomKey)}catch{}
const paint=orchard(art,recent)
if(recent){
 const bud=[...document.querySelectorAll('.bud.earned')].find(node=>node.dataset.leaf===recent)
 if(bud)get('gardenGreeting').textContent='شاخهٔ '+bud.title+' شکوفه داد!'
}
const selection=()=>!choice?items:items.includes(choice)?items.filter(item=>item!==choice):[...items,choice]
function render(message=''){
 const preview=selection()
 paint(preview)
 get('coins').textContent=format(balance(items))+' سکه'
 for(const button of get('stock').children){
   const item=button.dataset.item
   button.setAttribute('aria-pressed',item===choice)
   button.querySelector('small').textContent=items.includes(item)?'روی درخت ✓':format(prices[item])+' سکه'
 }
 get('shopPreview').hidden=!choice
 get('notice').textContent=message
 if(!choice)return
 const after=balance(preview)
 const returning=items.includes(choice)
 get('price').textContent=after<0?'سکه کم داری. اول یک وسیله رو پس بده.':(returning?'پس دادن ':'پیش‌نمایش ')+labels[choice]+' · باقی‌مانده: '+format(after)+' سکه'
 get('take').textContent=(returning?'پس بده · ':'بخر · ')+format(prices[choice])+' سکه'
 get('take').disabled=after<0
}
function openShop(open){
 if(working)return
 choice=null
 get('treeDesk').hidden=open
 get('gardenShop').hidden=!open
 get('showShop').setAttribute('aria-pressed',open)
 get('showTree').setAttribute('aria-pressed',!open)
 render()
}
get('showShop').onclick=()=>openShop(true)
get('showTree').onclick=()=>openShop(false)
get('cancelTree').onclick=()=>{if(!working){choice=null;render()}}
get('take').onclick=async()=>{
 if(working||!choice)return
 const preview=selection()
 if(balance(preview)<0)return
 working=true
 try{
   if(user.current)await user.decorate(preview,items)
   else if(!user.offline)localStorage.setItem(storage,JSON.stringify(preview))
   const message=items.includes(choice)?'سکه‌هات برگشت!':labels[choice]+' به باغت اضافه شد!'
   items=preview
   choice=null
   render(user.offline?'این چیدمان فقط تا وقتی صفحه بازه می‌مونه.':message)
 }catch{render('چیدمان ذخیره نشد. صفحه رو تازه کن و دوباره امتحان کن.')}
 finally{working=false}
}
get('gardenTabs').hidden=false
new MutationObserver(()=>paint(selection())).observe(get('orchard'),{subtree:true,attributes:true,attributeFilter:['class']})
render()
}
openGarden()
