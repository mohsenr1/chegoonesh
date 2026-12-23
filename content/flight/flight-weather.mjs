// Original schematic illustrations. Coordinates stay fixed across comparisons.
const label=(x,y,text,color='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="12">${text}</text>`
const jet='<path fill="#fff" stroke="#1b4357" d="M17 0Q15-3 5-3L-4-15H-8L-4-3H-12L-16-8H-18L-16 0L-18 8H-16L-12 3H-4L-8 15H-4L5 3Q15 3 17 0Z"/><path fill="#f88538" d="M-16-2H8V2H-16Z"/>'
const sun=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="10" fill="#ffcf60"/>${Array.from({length:8},(_,i)=>`<path transform="rotate(${i*45})" d="M0-13v-5" stroke="#ffce65" stroke-width="2"/>`).join('')}</g>`
function map(detour){
 const route=detour?'M32 98L137 35H223L328 98':'M32 98H328'
 return `<path fill="#235163" d="M0 0H360V122Q310 109 268 141T163 152T47 174H0Z"/>
 <path stroke="#397087" stroke-width="5" fill="none" d="M75-5Q52 32 99 68T84 169"/>
 <path fill="#487780" d="M98 143L142 84 162 106 187 68 244 143Z"/><path fill="#c7e1df" d="M123 109L142 84 155 99 140 94 134 104ZM165 101L187 68 211 100 188 85 180 96Z"/>
 ${sun(320,35)}
 ${detour?'<path fill="#f67b4c" stroke="#ffb355" fill-opacity=".72" d="M137 99Q133 64 163 70Q194 48 207 75Q236 81 215 111Q171 145 137 99Z"/><path fill="#ffdc74" d="M185 70L164 99H180L172 118 201 87H183Z"/>':''}
 <path d="M32 98H328" stroke="#fff" stroke-dasharray="4 5" stroke-width="2"/>
 <path data-route d="${route}" stroke="#61f0e2" fill="none" stroke-width="3"/>
 <g transform="translate(180 ${detour?35:98})">${jet}</g>
 ${[32,328].map(x=>`<circle cx="${x}" cy="98" r="6" fill="#ffb252" stroke="#fff" stroke-width="2"/>`).join('')}
 ${label(32,123,'مبدأ')}${label(328,123,'مقصد')}${label(180,161,detour?'مسیر امروز • حدود ۳۳۱ کیلومتر':'مسیر معمول • ۲۹۶ کیلومتر','#95fff1')}`
}
function runway(fog){
 return `<rect width="360" height="174" fill="#6ba6c6"/>
 <path fill="#668795" d="M0 74L49 39 82 56 135 14 178 59 243 24 360 73V95H0Z"/>
 <path fill="#d2e8ee" d="M102 39L135 14 154 33 130 27Z"/>
 <path fill="#46626b" d="M0 77H360V174H0Z"/><path fill="#243847" d="M168 77H192L318 174H42Z"/>
 <path fill="#334650" d="M265 77V42H277V77ZM258 42L253 27H289L284 42Z"/><path fill="#a2e8ff" d="M260 38L258 31H284L282 38Z"/>
 ${[0,1,2,3,4,5,6,7].map(i=>{
 const y=79+i*i*1.72,d=12+(y-77)*1.3
 return `<path stroke="#fff" stroke-width="${1+i*.7}" d="M180 ${y}v${1+i*1.5}"/>${[-1,1].map(side=>`<circle cx="${180+side*d}" cy="${y}" r="${1+i*.4}" fill="#ffdb7b"/>`).join('')}`
 }).join('')}
 ${fog?'<defs><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#d4e5e9" stop-opacity=".91"/><stop offset=".46" stop-color="#d4e5e9" stop-opacity=".98"/><stop offset="1" stop-color="#d4e5e9" stop-opacity=".06"/></linearGradient></defs><rect width="360" height="174" fill="url(#mist)"/>':''}`
}
const storm=`<defs><linearGradient id="tower" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#a8c3d6"/><stop offset="1" stop-color="#49627f"/></linearGradient></defs>
<path fill="url(#tower)" d="M47 109Q27 81 71 76Q62 50 103 51Q93 32 131 28Q117 9 170 12Q220 4 315 14Q303 27 259 32Q213 37 214 61Q253 51 262 82Q301 75 304 109Z"/>
<path fill="#627893" d="M49 109Q98 85 127 101Q171 76 211 96Q274 87 304 109Z"/>
${Array.from({length:18},(_,i)=>`<path stroke="#90d5ff" d="M${148+i*7} 111l-9 ${26+i%5*7}"/>`).join('')}
<path stroke="#ffb252" stroke-width="4" fill="none" d="M105 149Q143 91 135 43l-9 13m9-13 9 13"/><path stroke="#54f3ff" stroke-width="4" fill="none" d="M192 60Q182 111 214 152l-15-6m15 6-1-15"/>
${label(57,156,'هوای بالارونده','#ffd797')}${label(303,156,'هوای پایین‌رونده','#88faff')}`
const wind=cross=>`<path stroke="#668d9a" stroke-dasharray="5 6" d="M27 117H307"/><path stroke="#65e8df" stroke-width="3" fill="none" d="${cross?'M27 117L307 47':'M27 117H265'}"/>
<path stroke="#ffc366" stroke-width="3" fill="none" d="${cross?'M307 117V47l-6 10m6-10 6 10':'M307 72H265l9-6m-9 6 9 6'}"/>
<g transform="translate(${cross?'270 56':'265 117'})">${jet}</g>
${label(176,27,cross?'باد از پهلو • دماغه رو به راست':'باد روبه‌رو • ۳۰ کیلومتر در ساعت','#ffd59b')}${label(166,154,cross?'خط روشن مسیر روی زمینه':'سرعت زمینی • ۱۷۰ کیلومتر در ساعت')}`
const rain=`<path fill="#4689aa" d="M0 126Q64 111 108 126T210 126T360 126V143H0Z"/><path stroke="#90d9ff" stroke-width="4" d="M0 144H360"/>
<circle cx="170" cy="78" r="56" fill="#0c1e2e" stroke="#647886" stroke-width="5"/><circle cx="170" cy="78" r="28" fill="#c0d0d6"/><circle cx="170" cy="78" r="11" fill="#49647c"/>
<path stroke="#7eeaff" fill="none" stroke-width="4" d="M206 141Q226 94 304 119M131 141Q102 115 56 126"/>
${label(283,74,'آب روی باند')}${label(170,165,'سطح باند')}`
export const weatherFrames=[
 ['مسیر معمول',map(false),'نیکا فقط آسمون مقصد رو می‌بینه. به نظرت از این پنجره می‌شه فهمید وسط راه هم هوا صافه؟'],
 ['مسیر امروز',map(true),'خط‌چین، راه همیشگیه. پرواز خاله برای دور زدن توفان حدود ۳۵ کیلومتر بیشتر راه رفته. با سرعت زمینی یکسان، این مسیر بیشتر طول می‌کشه. فاصله‌ها در این داستان فرضی‌ان.'],
 ['داخل ابر توفانی',storm,'این بار از پهلو نگاه کن. در این ابر بلند، هوا در بخشی بالا می‌ره و در بخش دیگه پایین میاد. بارش شدید و تگرگ هم ممکنه رخ بده. روی نقشه ببین هواپیما از کجا گذشته.'],
 ['باند در هوای صاف',runway(false),'از این نقطه برج سمت راست، کوه و چراغ‌های دور باند رو پیدا کن. حدس بزن در مه کدوم زودتر از دید پنهان می‌شه.'],
 ['همون باند در مه',runway(true),'جای ما عوض نشده. قطره‌های ریز مه نور رو پراکنده می‌کنن. چراغ‌های نزدیک هنوز پیدان، ولی انتهای باند به‌سختی دیده می‌شه.'],
 ['باد روبه‌رو',wind(false),'هواپیما نسبت به هوا با سرعت ۲۰۰ کیلومتر در ساعت جلو می‌ره. باد از روبه‌رو ۳۰ تا از سرعتش نسبت به زمین کم می‌کنه.'],
 ['باد جانبی',wind(true),'در این مثال جهت دماغه ثابته. باد از پایین نقشه می‌وزه و مسیر واقعی از خط‌چین دور می‌شه.'],
 ['باند خیس',rain,'از نزدیک به چرخ نگاه کن. آب جمع‌شده می‌تونه تماس لاستیک با باند رو کمتر کنه و ترمز گرفتن سخت‌تر بشه، حتی اگه بارون بند اومده باشه.']
]
