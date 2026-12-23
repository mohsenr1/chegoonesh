import {workshopPage} from '../../workshops.mjs'
import {state,deck} from './motion.mjs'
import {history} from './stories.mjs'

const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,c='#ffd36d',w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`
const rect=(x,y,w,h,c='#40708c',extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" ${extra}/>`
const dot=(x,y,r,c='#ffbf5b')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const txt=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-size="16">${t}</text>`
const ice='#79dff2',hot='#ff875a',gold='#ffd36d',steel='#c7dce5',ink='#12273a'
const graphic=(caption,art,view='0 0 340 142')=>`<figure class="dArt"><svg role="img" aria-label="${caption}" viewBox="${view}">${art}</svg><figcaption>${caption}</figcaption></figure>`
const icon=i=>`<svg class="dIcon" aria-hidden="true" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="8" fill="#153448"/>${[
 path('M11 8V30H37V8M12 19H36M24 21L31 39',ice)+dot(31,39,4),
 dot(24,24,17,hot)+dot(24,24,12,ink)+path('M24 24l8-6'),
 path('M7 36V12H41V36M13 18H35M13 27H35M13 36H35',gold),
 path('M7 15l17-9 17 9v20l-17 8-17-8Z M7 15l17 9 17-9M24 24v19',ice,3),
 dot(17,19,12,ice)+dot(34,32,8)+dot(17,19,4,ink)+dot(34,32,3,ink),
 path('M6 38H42M10 36V17L24 7 38 17V36M19 36V24H29V36',gold,3),
 path('M6 39V20L18 26V15L29 21V6H38V39Z',ice,3)+rect(13,30,18,4,gold),
 path('M5 31H43L35 40H12ZM23 7V29M28 11L39 26H28Z',gold,3)
 ][i%8]}</svg>`
const heading=(i,t)=>`<h2>${icon(i)}${t}</h2>`
const start=state(90)
const diagram=`<defs>
 <linearGradient id="alloy"><stop stop-color="#7191aa"/><stop offset=".35" stop-color="#eef6f7"/><stop offset=".85" stop-color="#aec4cf"/><stop offset="1" stop-color="#7997a9"/></linearGradient>
 <radialGradient id="fireGlow"><stop stop-color="#fff5a8"/><stop offset="1" stop-color="#f87433"/></radialGradient>
 </defs>
 ${rect(169,50,142,137,'#386278')}${rect(185,65,110,126,ink)}
 ${repeat(6,i=>rect(163,78+i*17,17,6,'#578da2')+rect(300,78+i*17,17,6,'#578da2'))}
 <rect id="airMix" x="185" y="${deck}" width="110" height="${start.crown-deck}" fill="#54bee4"/>
 <path d="M66 31H211V66M269 66V31H414" fill="none" stroke="#69869d" stroke-width="32" stroke-linejoin="round"/>
 <path d="M66 31H211V66" stroke="#236a93" stroke-width="21" fill="none"/>
 <path d="M269 66V31H414" stroke="#8e4d41" stroke-width="21" fill="none"/>
 <g fill="none" stroke-dasharray="9 9" stroke-width="4">
 <path id="fresh" d="M66 31H211V64" stroke="#9de9ff"/>
 <path id="spent" d="M269 64V31H414" stroke="#ffba72" opacity="0"/></g>
 <g fill="url(#alloy)"><path id="inlet" transform="translate(0 8)" d="M208 6h6v51l12 6v3h-30v-3l12-6Z"/>
 <path id="outlet" d="M266 6h6v51l12 6v3h-30v-3l12-6Z"/></g>
 ${rect(233,12,14,49,gold)}${rect(236,57,8,11,steel)}
 <ellipse id="burn" cx="0" cy="10" rx="40" ry="10" fill="url(#fireGlow)" opacity="0"/>
 <path id="fuel" d="M240 68l-20 3m20-3-10 3m10-3 10 3m-10-3 20 3" stroke="#fff" stroke-width="1.8" opacity="0"/>
 <g id="fly" transform="rotate(90 240 224)">${dot(240,224,45,'#55768b')}${dot(240,224,39,ink)}
 ${repeat(6,i=>`<path d="M240 185v39" stroke="#55768b" stroke-width="7" transform="rotate(${60*i} 240 224)"/>`)}
 ${dot(240,182,4,'white')}</g>
 <path id="crank" stroke="#f6a539" stroke-width="17" stroke-linecap="round" d="M240 224H279"/>
 ${dot(240,224,7,steel)}
 <path id="rod" stroke="url(#alloy)" stroke-width="12" stroke-linecap="round" d="M240 ${start.wrist}L279 224"/>
 <g id="piston" transform="translate(0 ${start.crown})"><rect x="185" width="110" height="26" rx="2" fill="url(#alloy)"/>
 <path d="M185 5h110M185 9h110M185 18h110" stroke="#516578" stroke-width="2"/>${dot(240,13,7,'#35516b')}${dot(240,13,4,steel)}</g>
 ${txt(105,65,'ورود هوا')}${txt(376,65,'خروج گاز')}${txt(89,128,'پیستون')}${txt(380,141,'سیلندر')}${txt(390,227,'میل‌لنگ')}${txt(83,208,'شاتون')}
 ${path('M137 123h35M307 136h24M120 204h64M302 223h35','#90bbcb',2)}`

const cards=[
 ['سیلندر','یه لولهٔ محکم که پیستون توش بالا و پایین می‌ره.','دیوارهٔ داخلی باید صاف و گِرد باشه. در بعضی موتورها یک آستر چدنی در برابر ساییده شدن مقاومت می‌کنه.',path('M90 13V114M250 13V114',steel,17)+rect(99,43,142,34,ice)+path('M170 84v42m-9-9 9 9 9-9')],
 ['پیستون و حلقه‌ها','مثل تهِ متحرک یک سرنگ، جای هوا رو کوچیک و بزرگ می‌کنه.','حلقه‌های نازک دور پیستون راه فرار گاز رو تنگ می‌کنن. بعضی پیستون‌ها آلومینیومی‌ان و بعضی فولادی. گرما و فشار در انتخاب جنس اثر دارن.',rect(97,22,146,97,steel)+repeat(3,i=>rect(93,29+i*13,154,6,ink))+dot(170,88,17,ink)+dot(170,88,11,ice)],
 ['شاتون','این میله پیستون رو به قسمت بیرون از مرکز میل‌لنگ وصل می‌کنه.','دو سر این میلهٔ محکم می‌چرخن. شاتون فولادی باید هم فشار و هم کشش رو تحمل کنه. در مدل به طول ثابتش نگاه کن.',path('M92 95L249 44',steel,23)+dot(92,95,32,steel)+dot(92,95,18,ink)+dot(249,44,21,steel)+dot(249,44,11,ink)],
 ['میل‌لنگ','درست مثل رکاب دوچرخه، نقطهٔ اتصال دور مرکز می‌چرخه.','مرکز محور سر جاش می‌مونه. فاصلهٔ نقطهٔ زرد تا مرکز، نصف راهیه که پیستون از بالا تا پایین می‌ره. سطح تکیه‌گاه‌ها باید دقیق و صاف باشه.',dot(170,70,62,ice)+dot(170,70,59,ink)+path('M170 70L211 27',gold,17)+dot(170,70,10,'#fff')+dot(211,27,9,hot)+txt(105,125,'مرکز ثابت')],
 ['چرخ طیار','این چرخ سنگین بین دو بار سوختن، به ادامهٔ چرخش کمک می‌کنه.','بخشی از انرژی رو موقع تند شدن می‌گیره و موقع کند شدن پس می‌ده. خودش انرژی تازه تولید نمی‌کنه. توی تراکتور ما، اول یک موتور برقی به اسم «استارت» میل‌لنگ رو می‌چرخونه. بعضی دیزل‌های کوچیک با دستهٔ دستی راه می‌افتن.',dot(170,70,62,steel)+dot(170,70,45,ink)+repeat(6,i=>`<path d="M170 70v-46" transform="rotate(${60*i} 170 70)" stroke="#ffbd56" stroke-width="7"/>`)+dot(170,70,12,steel)],
 ['سوپاپ‌ها','دو دریچه، یکی برای ورود هوا و یکی برای بیرون رفتن گازهای سوخته.','سر پهن هر دریچه روی جای خودش می‌شینه تا راه بسته بشه. فنر کمک می‌کنه دریچه برگرده. دریچهٔ خروجی باید گرمای زیادی رو تحمل کنه.',repeat(2,i=>rect(89+i*151,18,10,53+i*22,steel)+rect(61+i*151,70+i*22,66,8,i?hot:ice)+path('M'+(34+i*151)+' 66h30m59 0h30',steel,9))+txt(95,124,'بسته')+txt(243,124,'باز')],
 ['سوخت‌پاش','گازوئیل رو به شکل قطره‌های ریز به هوای داغ می‌پاشه.','بهش «انژکتور» هم می‌گن. ریز بودن قطره‌ها به پخش شدن سوخت در هوا کمک می‌کنه. زمان پاشیدن و زمان شروع سوختن کمی با هم فرق دارن.',rect(149,9,42,49,gold)+rect(162,52,16,19,steel)+repeat(21,i=>dot(170+(i%7-3)*(8+Math.floor(i/7)*9),82+Math.floor(i/7)*19,3,gold))]
]

const scrub=`<div class="dBar" hidden data-dtools><input data-crank class="lessonTrack" aria-label="جای چرخهٔ موتور" dir="rtl" type="range" min="0" max="400" value="50"></div>`
const bench=`<section id="engineBench">
 ${heading(3,'داخل موتور رو از هر طرف ببین')}
 <p>نیکا دنبال راهی می‌گرده که حرکت بالا و پایین رو به چرخش تبدیل کنه. نقطهٔ اتصال شاتون به میل‌لنگ رو دنبال کن.</p>
 <div class="dPair"><div>
 <div id="engineStatic">${graphic('پایین شاتون دور مرکز می‌چرخه. سر بالاش همراه پیستون فقط بالا و پایین می‌ره.',diagram.replaceAll('id="','id="still-').replaceAll('url(#','url(#still-'),'0 0 480 274')}</div>
 <div hidden id="modelTools"><div class="motionView"><canvas id="dCanvas" role="img" aria-label="برش سه‌بعدی موتور تک‌سیلندر با پیستون، شاتون، دو سوپاپ و چرخ طیار" hidden></canvas><div class="cycleTools"><input data-crank data-cuts="[0.25,0.5,0.75]" aria-label="جای چرخهٔ موتور سه‌بعدی" dir="rtl" type="range" min="0" max="400" value="0"><div id="modelSteps"></div></div><button id="resetView">جمع کردن و نمای اول</button></div><div id="modelPhase"></div><label>فاصلهٔ قطعه‌ها <input id="explodeD" type="range" dir="ltr" min="0" max="100" value="0"></label>
 <p>سرعت پخش از موتور واقعی خیلی کمتره. برای مکث یا ادامه روی مدل بزن. برای چرخاندن بکش. برای دیدن داخل، جلوی سیلندر رو برداشتیم. وقتی قطعه‌ها از هم دورن، فقط جای هر کدوم رو بررسی کن.</p></div></div>
 <div><div class="dBar" hidden data-dtools><button data-component="-1" aria-pressed="true">همهٔ قطعه‌ها</button>${cards.map(([name],i)=>`<button data-component="${i}">${name}</button>`).join('')}</div>
 <p id="partHint" role="status">میلهٔ بین پیستون و میل‌لنگ، شاتون نام داره. میله کج می‌شه ولی طولش عوض نمی‌شه.</p></div></div>
 <div class="dGrid">${cards.map(([name,job,note,art],i)=>`<article id="piece-${i}"><h3>${name}</h3>${graphic(job,art)}<p>${note}</p></article>`).join('')}</div>
 </section>`


const dial=(x,id,angle)=>dot(x,63,51,steel)+dot(x,63,44,ink)+`<g id="${id}" transform="rotate(${angle} ${x} 63)">${path('M'+x+' 63v-38',gold,6)}${dot(x,25,6,hot)}</g>`
const labs=`<section id="heat">${heading(2,'چرا هوای فشرده داغ می‌شه؟')}
<p>وقتی پیستون به هوا فشار می‌آره، بهش انرژی می‌ده. اگه هوا فرصت نکنه گرما رو به دیواره پس بده، داغ‌تر می‌شه. پیش‌بینی کن اگه هوا توی جای کوچک‌تری جا بشه، عدد دما بالا می‌ره یا پایین؟</p>
${graphic('در هر دو ظرف همون مقدار هوا داریم. نوار زرد یا نارنجی جای هوا بعد از فشار دادنه.',rect(46,22,88,144,ice)+rect(208,22,88,144,ink)+rect(208,22,88,9,hot,'id="compressed"')+'<g id="pressPlate" transform="translate(0 31)">'+rect(208,0,88,16,steel)+rect(246,16,12,128,steel,'id="pressStem"')+'</g>'+txt(90,190,'پیش از فشار')+txt(252,190,'بعد از فشار'),'0 0 340 204')}
<div hidden data-dtools><label>هوا رو چقدر فشرده کنیم؟ <input type="range" dir="ltr" id="ratio" min="2" max="20" value="16"></label><button id="heatReset">حالت اول</button><output id="heatResult"></output></div>
<details><summary>این عدد دمای واقعی تراکتوره؟</summary>
${graphic('از ۱۶ خونه جا به یک خونه رسیدیم. هوا از ظرف بیرون نرفته.',repeat(16,i=>rect(20+i%8*22,40+Math.floor(i/8)*24,19,19,ice))+path('M210 60h46l-9-8m9 8-9 8')+rect(275,50,21,21,hot))}
<p>این یک حساب ساده برای هوای خشک با دمای شروع حدود ۲۰ درجه‌ست. در مدل، هوا با بیرون گرما رد و بدل نمی‌کنه. دمای شروع به کلوین رو در نسبت حجم‌ها به توان ۰٫۴ ضرب می‌کنیم. برای نسبت ۱۶، دما حدود ۶۱۵ درجهٔ سانتی‌گراد می‌شه. در موتور واقعی گرما از دیواره می‌گذره و ویژگی‌های هوا هم تغییر می‌کنن. این عدد زمان روشن شدن سوخت رو تعیین نمی‌کنه. این آزمایش فقط برای مقایسه‌ست و شکل موتور بالای صفحه ثابت می‌مونه.</p><a href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/isentrophic-compression/">حساب فشرده شدن هوا در ناسا ↗</a></details></section>
${ignition()}<section id="timing">${heading(4,'کی به دریچه‌ها می‌گه باز بشن؟')}
<p>یک میله با برآمدگی‌هایی شبیه تخم‌مرغ می‌چرخه. اسمش «میل‌سوپاپ»ه. هر برآمدگی سر وقت به دریچه فشار می‌آره. وقتی کنار می‌ره، فنر دریچه رو می‌بنده.</p>
${graphic('دو نشانه رو از بالا راه بنداز. وقتی سمت چپ دو دور بزنه، سمت راست تازه یک دور زده.',dial(83,'shaftMark',90)+dial(253,'camMark',45)+txt(83,135,'میل‌لنگ')+txt(253,135,'میل‌سوپاپ'))}
${scrub}<output id="turns"></output>
<p>این دو دایره عقربهٔ شمارش دور هستن، نه دو چرخ درگیر. در این نقشه هر دریچه در یک مرحله باز می‌شه. موتور واقعی ممکنه کمی زودتر بازش کنه یا دیرتر ببنده. گاهی هر دو برای مدت کوتاهی بازن.</p>
</section>
<section id="bank">${heading(0,'چرا بعضی تراکتورها چهار سیلندر دارن؟')}
<p>فرض کن چهار نفر به نوبت تابی رو هل می‌دن. اینجا هم هر نیم دور، یک سیلندر کار هل دادن رو به عهده می‌گیره. از مرحلهٔ توان سیلندر ۱ شروع کن. بعدی کدومه؟</p>
${graphic('در این نمونه ترتیب توان گرفتن ۱، ۳، ۴، ۲ است. دو پیستون هم‌ارتفاع می‌تونن کارهای متفاوتی بکنن.',repeat(4,i=>{
 const x=10+i*82,s=state([90,270,630,450][i]),y=43+56*s.travel
 return txt(x+34,20,(i+1).toLocaleString('fa'))+rect(x,27,69,105,ink)+rect(x+3,30,63,y-30,[ice,gold,steel,hot][i],'id="column'+i+'"')+`<g id="bank${i}" transform="translate(0 ${y})">${rect(x+3,0,63,15,steel)}${rect(x+30,15,9,20,steel)}</g><text id="stroke${i}" x="${x+34}" y="156" fill="white" text-anchor="middle" font-size="16">${['مکش','تراکم','تخلیه','توان'][i]}</text>`
}),'0 0 340 168')}
${scrub}<div class="dBar" hidden data-dtools><button data-seek="200">توان سیلندر ۱</button><button data-seek="300">نیم دور بعد</button></div>
<p>نارنجی یعنی گاز داغ پیستون رو هل می‌ده. این تصویر ترتیب حرکت رو نشون می‌ده. میله‌های زیر پیستون فقط نشونهٔ جابه‌جایی هستن.</p></section>`
const more=`<section id="drive">${heading(4,'از میل‌لنگ تا چرخ تراکتور')}
${graphic('مسیر رو از سمت چپ دنبال کن. حرکت چرخشی از موتور می‌آد، از جعبه‌دنده می‌گذره و به چرخ می‌رسه.',rect(12,33,78,59,steel)+dot(51,63,22,ink)+path('M51 63l12-12',gold,9)+path('M89 62H257',gold,7)+rect(115,20,90,83)+dot(138,48,15,ice)+dot(170,69,23,steel)+dot(138,48,5,ink)+dot(170,69,5,ink)+dot(267,62,47,'#091625')+dot(267,62,31,hot)+dot(267,62,12,steel)+txt(49,127,'موتور')+txt(157,127,'جعبه‌دنده')+txt(268,127,'چرخ'))}
<p>پدربزرگ گفت «یادته با دندهٔ سبک دوچرخه، سربالایی رو راحت‌تر می‌رفتی؟» توی تراکتور هم می‌تونیم سرعت چرخیدن چرخ‌ها رو کمتر کنیم و در عوض زور بیشتری برای چرخوندن اون‌ها داشته باشیم. این شکل فقط مسیر حرکت رو نشون می‌ده. کلاچ که راه انتقال نیرو رو قطع و وصل می‌کنه و چند قطعهٔ دیگه رو کنار گذاشتیم.</p>
<a href="gear.html#compareMechanism">با دو چرخ‌دنده امتحان کن ←</a></section>
<section id="factory">${heading(6,'از فلز تا موتور آماده')}
<div class="dGrid">${[
 ['قالب‌گیری','برای ساخت بدنهٔ بعضی موتورها، چدن داغ و روان رو توی قالب می‌ریزن. بعد از سرد شدن، جا برای سیلندر و راه‌های آب باقی می‌مونه.',rect(60,47,220,75,steel)+repeat(4,i=>rect(77+i*50,51,35,60,ink))+path('M74 9h70l18 37',hot,12)],
 ['تراش دقیق','ابزار چرخان دیوارهٔ استوانه رو به اندازهٔ لازم می‌رسونه. حلقهٔ پیستون باید خوب روی دیواره بشینه تا گاز کمتر نشت کنه.',path('M99 18v100h143V18',steel,15)+rect(159,5,21,68,gold)+rect(110,62,121,22,ice)],
 ['سرهم کردن','شاتون بین پیستون و میل‌لنگ قرار می‌گیره. اگه اتصال درست نباشه حرکت گیر می‌کنه.',rect(119,8,90,27,steel)+path('M164 24l42 85',gold,11)+dot(164,24,7,ink)+dot(206,109,14,ice)],
 ['آزمون','روی پایهٔ آزمون، دستگاه به چرخش موتور مقاومت نشون می‌ده. با اندازه‌گیری نیروی چرخوندن و سرعت، توان رو حساب می‌کنن. توان یعنی در یک زمان مشخص چقدر کار انجام می‌شه.',rect(31,35,95,85,steel)+path('M126 85H212',gold,13)+dot(242,71,53,ice)+dot(242,71,44,ink)+path('M242 71l23-26',hot)]
].map(([t,c,a])=>`<article><h3>${t}</h3>${graphic(c,a)}</article>`).join('')}</div>
</section>
<section id="origins">${heading(5,'پیش از دیزل، چه چیزی چرخ‌ها رو می‌گردوند؟')}
<p>پدربزرگ گفت «توی هر تصویر دنبال دو چیز بگرد. نیرو از کجا می‌آد؟ چی رو حرکت می‌ده؟» موتور انرژی رو به حرکت تبدیل می‌کنه. پمپ از حرکت استفاده می‌کنه تا آب رو جابه‌جا کنه.</p>
<p>بعضی از این داستان‌ها مربوط به مهندسان مسلمان و بعضی مربوط به ماشین‌های سرزمین‌های دیگه‌ان. شباهت دو دستگاه به تنهایی نشون نمی‌ده سازندهٔ یکی از دیگری یاد گرفته. تصویرها بازآفرینی هنری‌ان. بعضی دستگاه‌ها رو از روی نوشته‌ها می‌شناسیم.</p>
${history.replace('<article id="engine-era-5">',sixCams()+'<article id="engine-era-5">')}
</section>
${pump()}<section id="cold">${heading(1,'پس شمع گرم‌کن برای چیه؟')}
${graphic('سمت چپ جرقه از فاصلهٔ دو سر فلزی می‌پره. سمت راست فقط نوک گرم‌کن داغ می‌شه.',rect(69,12,18,55,steel)+path('M57 44v43h17',steel,6)+path('M78 67l-5 8h9l-8 12')+rect(230,12,22,50,steel)+rect(236,58,10,37,hot)+txt(76,125,'شمع جرقه‌زن')+txt(242,125,'گرم‌کن'))}
<p>صبح سرد، دیوارهٔ سرد سیلندر می‌تونه گرمای هوا رو بگیره. توی بعضی دیزل‌ها یک گرم‌کن برقی به روشن شدن موتور کمک می‌کنه. در یک موتور بنزینی معمولی، شمع جرقه می‌زنه تا مخلوط هوا و سوخت بسوزه.</p>
<p>گازهای خروجی موتور برای نفس کشیدن زیان دارن. نیکا و پدربزرگ قطعه‌ها رو فقط توی مدل نگاه می‌کنن.</p>
<p class="refs"><a href="https://www.cdc.gov/niosh/npg/npgd0207.html">دود دیزل</a> · <a href="https://www.energy.gov/cmei/vehicles/articles/internal-combustion-engine-basics">وزارت انرژی آمریکا</a> · <a href="https://dieselnet.com/tech/diesel_combustion.php">سوختن گازوئیل</a> · <a href="https://www.bosch-mobility.com/en/solutions/glow/ceramic-low-voltage-glow-plug/">گرم‌کن بوش</a> · <a href="https://www.us.mahle.com/en/products-and-services/passenger-cars/piston-systems/">ساخت پیستون</a></p></section>`
export function dieselPage(topic,question,study){
 const controls=`<div class="dBar" data-dtools hidden><label>سرعت <select id="speedFactor"><option value=".25">یک‌چهارم</option><option value="1" selected>عادی</option><option value="2">دو برابر</option></select></label><button data-seek="194">پاشش</button><button data-seek="201">سوختن</button><button data-seek="next">یک گام جلو</button></div>`
 const intro=`<div class="farm"><img src="engine-scene-0.webp" alt="نیکا و پدربزرگ کنار مزرعه به تراکتور قرمز نگاه می‌کنن"><p>نیکا به چرخ بزرگ تراکتور نگاه کرد. «اگه پیستون فقط بالا و پایین می‌ره، پس چرخ چطور می‌چرخه؟» پدربزرگ گفت «اول شاتون رو دنبال کن، بعد به بازوی زرد میل‌لنگ نگاه کن.»</p></div>
 <nav class="dBar"><a href="#engineBench">مدل سه‌بعدی</a><a href="#heat">آزمایش گرما</a><a href="#bank">چهار سیلندر</a><a href="#factory">کارخانه</a><a href="#origins">تاریخ موتور</a><a href="#pump">پمپ جزری</a><a href="#quiz">چالش</a></nav>`
 return workshopPage({...topic,diagram},question,study)
 .replace('<main class="cyclePage">','<link rel="stylesheet" href="diesel.css"><main class="cyclePage diesel">')
 .replace('480 270','480 274')
 .replace('<!--cycleExtras-->',controls)
 .replace('<div id="measurement"></div>','<div id="measurement"></div><strong id="valveState"></strong>')
 .replace(study,intro+bench+study+labs)
 .replace('<section class="mission"',more+'<section class="mission"')
 .replace('<script src="cycle.js">','<script src="diesel.js"></script><script src="cycle.js">')
}

function pump(){
 const art=path('M25 180V40H315V180M170 40V13',steel,10)+rect(19,80,113,49)+rect(208,80,113,49)+rect(23,84,48,41,ice,'id="waterL"')+rect(269,84,48,41,ice,'id="waterR"')+`<g id="pumpBar">${rect(71,100,198,9,gold)}${rect(71,83,10,43,steel)}${rect(259,83,10,43,steel)}</g>
 <g id="toRight">${path('M25 172v-40m-7 8 7-8 7 8M315 80V43H175m9-7-9 7 9 7M139 84h62l-8-7m8 7-8 7',gold,3)}</g>
 <g id="toLeft" opacity="0">${path('M315 172v-40m-7 8 7-8 7 8M25 80V43H165m-9-7 9 7-9 7M201 84h-62l8-7m-8 7 8 7',gold,3)}</g>${txt(230,23,'خروج آب')}${txt(170,170,'ورود آب از رود')}`
 return `<section id="pump">${heading(4,'معمای پمپ جزری')}
 <p>در پمپ جزری، چرخ آب می‌چرخید و با کمک چرخ‌دنده و اهرم، دو پیستون رو عقب و جلو می‌برد. اینجا فقط راه آب رو در دو لوله می‌بینی. وقتی میله به راست می‌ره، کدوم طرف جا برای آب بیشتر می‌شه؟</p>
 ${graphic('آبی یعنی آب. در حرکت به راست، سمت چپ آب می‌گیره و سمت راست پس می‌ده. دریچه‌های یک‌طرفه نمی‌ذارن آب راه رفته رو برگرده.',art,'0 0 340 194')}
 <div class="dBar" hidden data-dtools><input id="pumpTime" type="range" dir="ltr" aria-label="جای حرکت پمپ" min="0" max="360" value="0"></div><output id="pumpNote"></output>
 <a href="#experiment">حالا توی موتور ببین چی چرخ رو می‌گردونه ←</a></section>`
}

function sixCams(){
 const diagram=repeat(6,i=>{
  const x=59+i%3*111,y=58+Math.floor(i/3)*132
  return `<g transform="translate(${x} ${y})">
   <path d="M-7-51H7L0-44Z" fill="#ffb766"/>
   <g id="lobe${i}" transform="rotate(${-60*i})">
    <path d="M-24 0Q-24-11-8-36Q0-47 8-36Q24-11 24 0A24 24 0 0 1-24 0" fill="#75d9e6" stroke="#d5faff" stroke-width="2"/>
    ${dot(0,0,9,ink)}${dot(0,-32,4,hot)}
   </g>${txt(0,63,(i+1).toLocaleString('fa'))}</g>`
 })
 return `<article id="six-cams"><div>${graphic('شش برآمدگی روی یک میله، هر کدوم از روبه‌رو. نوک‌ها با هم به علامت بالا نمی‌رسن.',diagram,'0 0 340 265')}
 <div class="dBar" hidden data-dtools><button id="nextCam">یک‌ششم دور جلو</button><button id="firstCam">گام اول</button></div><output id="camRead"></output></div>
 <div><h3>سدهٔ شانزدهم • شش پیستون در پمپ تقی‌الدین</h3>
 <p>تقی‌الدین یک پمپ دیگه هم شرح داد. آب رود چرخ رو می‌گردوند. روی میلهٔ چرخ، شش برآمدگی به اسم «بادامک» بود. هر کدوم سر نوبت خودش یک اهرم رو تکون می‌داد تا پیستون مربوط به اون حرکت کنه.</p>
 <p>هر بار میله رو یک‌ششم دور بگردون. کدوم نوک به علامت بالا نزدیک‌تره؟ این نقشه فقط نوبت بادامک‌ها رو نشون می‌ده. توی موتور تراکتور، <a href="#timing">میل‌سوپاپ</a> هم با همین فکر، نوبت دریچه‌ها رو تعیین می‌کنه.</p>
 <a href="https://artsandculture.google.com/asset/animated-movement-of-taqi-al-din-s-16th-century-six-cylinder-pump/nwFK85wGb2hufA">بازسازی پمپ شش‌سیلندر ↗</a></div></article>`
}

function ignition(){
 const nozzle=rect(150,0,40,30,steel)+rect(162,24,16,15,ink)
 const warm=repeat(27,i=>dot(31+i%9*34,51+Math.floor(i/9)*24,4,'#ffa56b'))
 const spray=repeat(21,i=>dot(170+(i%7-3)*(8+Math.floor(i/7)*11),49+Math.floor(i/7)*20,3,'#ecfbff'))
 const burn=repeat(7,i=>dot(82+i*29,78+12*Math.sin(i),19,hot)+dot(82+i*29,78+12*Math.sin(i),10,gold))
 return `<section id="ignition">${heading(1,'بین پاشیدن و سوختن چه اتفاقی می‌افته؟')}
 <p>این سه تصویر، نمای خیلی نزدیک از بالای پیستونه. نقطه‌های نارنجی هوای داغ رو نشون می‌دن. ببین قطره‌های سفید کِی پیدا می‌شن.</p>
 <div class="dGrid">${[
 ['اول فقط هوا',190,'هوا فشرده و داغ شده. هنوز گازوئیلی توی این سیلندر نپاشیدیم.',warm],
 ['بعد قطره‌های ریز',194,'سوخت‌پاش گازوئیل رو می‌پاشه. بخشی از اون بخار می‌شه و با هوا مخلوط می‌شه. برای شروع سوختن کمی زمان لازمه.',warm+spray],
 ['حالا سوختن',201,'بخار سوخت در هوای داغ شروع به سوختن کرده. گاز پرفشار پیستون رو به پایین هل می‌ده. هنوز چند قطرهٔ تازه هم وارد می‌شن.',warm+burn+spray]
 ].map(([title,t,caption,art])=>`<article><h3>${title}</h3>${graphic(caption,nozzle+art+rect(15,113,310,22,steel))}<button hidden data-dtools data-look="${t}">همین لحظه در موتور ↑</button></article>`).join('')}</div>
 <p>با دکمهٔ «یک گام» از لحظهٔ پاشش جلو برو. قطره‌های سفید قبل از شروع سوختن ظاهر می‌شن. در این نمونه سوخت کمی پیش از رسیدن پیستون به بالاترین نقطه پاشیده می‌شه. رنگ‌ها و فاصلهٔ زمانی این شکل‌ها برای آموزش انتخاب شدن. توی موتورهای واقعی زمان پاشش تغییر می‌کنه و گاهی در یک چرخه چند بار سوخت می‌پاشن.</p></section>`
}
