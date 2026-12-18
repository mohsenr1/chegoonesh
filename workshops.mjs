export const workshops=[
 {id:'diesel',name:'موتور دیزلی',cat:'مکانیک',tags:'موتور دیزل تراکتور گازوئیل پیستون میل لنگ سیلندر احتراق موتور چهار زمانه',
 title:'تراکتور چطور بدون جرقه راه می‌افته؟',
 lead:'صبح توی مزرعه، نیکا از پدربزرگش پرسید: «چی توی موتور تراکتور، گازوئیل رو روشن می‌کنه؟» راز این موتور توی هواییه که پیستون فشرده می‌کنه.',
 find:'کدوم مرحله پیستون رو با نیروی گازهای داغ پایین می‌بره؟',target:2,
 prompt:'وقتی پیستون بالا می‌ره و هر دو دریچه بسته‌ان، هوا چی می‌شه؟',
 steps:['مکش','تراکم','توان','تخلیه'],
 out:['پیستون پایین می‌ره. از دریچهٔ آبی هوا وارد سیلندر می‌شه.','هر دو دریچه بسته‌ان. پیستون بالا می‌آد، هوا رو فشرده می‌کنه و دمای هوا بالا می‌ره.','نزدیک پایان تراکم، سوخت به هوای داغ پاشیده می‌شه و می‌سوزه. گازهای داغ منبسط می‌شن و پیستون رو پایین می‌برن.','دریچهٔ خروجی باز می‌شه. پیستون گازهای سوخته رو به بیرون می‌رونه.'],
 alt:'برش یک سیلندر با دو دریچه، پیستون، میلهٔ رابط و میل‌لنگ',
 deep:'چرا پیستون دو بار پایین می‌ره؟',
 note:'در مکش، چرخش میل‌لنگ پیستون رو پایین می‌کشه. در مرحلهٔ توان، فشار گازها پیستون رو هل می‌ده و میلهٔ رابط، میل‌لنگ رو می‌چرخونه. در یک چرخهٔ چهارزمانه میل‌لنگ دو دور می‌زنه. زمان باز شدن دریچه‌ها و پاشش سوخت رو ساده کردیم.',
 together:'یکی با دستش حرکت پیستون رو نشون بده و دیگری بگه کدوم دریچه بازه. برای پایین رفتن دست، دو جواب متفاوت پیدا کنین!',
 quiz:'در موتور دیزلی یک اتوبوس اگر هوا به اندازهٔ کافی فشرده نشه، چرا روشن شدن سخت‌تر می‌شه؟',
 options:['هوا شاید به دمای لازم نرسه','چون شمع جرقه نمی‌زنه'],answer:0,
 hint:'مرحلهٔ تراکم رو ببین. چی هوای سیلندر رو داغ می‌کنه؟',why:'در این موتور، سوخت با گرمای هوای فشرده مشتعل می‌شه. برای شروع سوختن به جرقهٔ شمع نیاز نداره.',
 next:'fridge',link:'توی یخچال هم گاز فشرده می‌شه. پس چرا داخلش سرده؟'},
 {id:'fridge',name:'یخچال',cat:'انرژی',tags:'یخچال فریزر سرما گرما کمپرسور مبرد سردخانه تبخیر',
 title:'گرمای هندوانه کجا می‌ره؟',
 lead:'برای شب یلدا، بابا هندوانه رو توی یخچال گذاشت. رها گفت: «پس گرماش چی می‌شه؟» یخچال با کمک برق، گرما رو از داخل به آشپزخونه می‌بره.',
 find:'در کدوم بخش، مبرد گرمای هندوانه رو از داخل یخچال می‌گیره؟',target:0,
 prompt:'نقطهٔ سفید رو دنبال کن. کجای مسیر، گرما از یخچال بیرون می‌ره؟',
 steps:['گرفتن گرما','فشرده شدن','پس دادن گرما','افت فشار'],
 out:['در لولهٔ سرد، ماده‌ای به اسم مُبرّد از داخل یخچال گرما می‌گیره و تبخیر می‌شه.','کمپرسور با نیروی برق، بخار رو فشرده می‌کنه. فشار و دمای بخار بالا می‌ره.','در لولهٔ گرم بیرونی، مبرد به هوای اتاق گرما می‌ده و دوباره مایع می‌شه.','مبرد از لوله‌ای باریک می‌گذره. فشارش افت می‌کنه و مخلوط سردی از مایع و بخار به بخش داخلی برمی‌گرده.'],
 alt:'مسیر بستهٔ مبرد از لولهٔ سرد در کنار هندوانه به کمپرسور، لولهٔ گرم بیرونی و لولهٔ باریک',
 deep:'چرا پشت بعضی یخچال‌ها گرمه؟',
 note:'لولهٔ بیرونی باید از هوای اطراف گرم‌تر باشه تا گرما به اتاق منتقل بشه. گرمایی که به اتاق می‌رسه هم از داخل یخچال می‌آد و هم از انرژی‌ای که کمپرسور مصرف می‌کنه. نقطهٔ سفید نمایندهٔ کمی مبرده، نه خود گرما.',
 together:'با هم مسیر رو روی کاغذ بکشین. یک نفر نقش مبرد رو بازی کنه و نفر دوم با فلش نشون بده کجا گرما می‌گیره و کجا پس می‌ده.',
 quiz:'اگر درِ یخچال توی یک آشپزخونهٔ بسته باز بمونه و موتور کار کنه، می‌تونه کل آشپزخونه رو خنک کنه؟',
 options:['بله، چون هوا از داخلش سرد بیرون می‌آد','نه، گرما دوباره به اتاق برمی‌گرده'],answer:1,
 hint:'لولهٔ گرم رو دنبال کن. گرما وارد کدوم اتاق می‌شه؟',why:'یخچال گرما رو به همون آشپزخونه پس می‌ده. انرژی برقی که مصرف می‌کنه هم در نهایت اتاق رو گرم‌تر می‌کنه.',
 next:'diesel',link:'فشرده شدن هوا چطور به موتور تراکتور کمک می‌کنه؟'},
 {id:'watch',name:'ساعت مکانیکی',cat:'مکانیک',tags:'ساعت مچی کوکی فنر عقربه زمان تیک تاک رقاصک',
 title:'ساعت بدون باتری چطور تیک‌تاک می‌کنه؟',
 lead:'مادربزرگ ساعتی داره که باتری نداره. وقتی کوکش می‌کنه، توی یک فنر انرژی ذخیره می‌شه. اما چی نمی‌ذاره فنر یک‌دفعه باز بشه؟',
 find:'نقطهٔ سفید از بالای چرخ زرد راه می‌افته. بعد از چند گام به سمت راست چرخ می‌رسه؟',target:2,
 prompt:'پخش رو بزن و نقطهٔ سفید روی چرخ زرد رو ببین. چرخ پیوسته می‌چرخه یا پله‌پله؟',
 steps:['تیک اول','تاک اول','تیک بعدی','تاک بعدی'],
 out:['فنر اصلی از راه چرخ‌ها نیرو می‌رسونه. قطعه‌ای به نام مهار، چرخ رو برای یک گام آزاد می‌کنه.','چرخ تعادل برمی‌گرده. مهار دوباره چرخ رو یک گام آزاد می‌کنه و بعد جلوش رو می‌گیره.','چرخ تعادل به سمت اول تاب می‌خوره. حالا نقطهٔ سفید از بالای چرخ زرد به سمت راستش رسیده؛ یعنی یک‌چهارم دور چرخیده.','با برگشت چرخ تعادل، نوبت گام بعدیه. عقربه با هر گام کمی پیش می‌ره.'],
 alt:'فنر کوک، چرخ زرد پله‌ای، چرخ تعادل نوسانی و صفحهٔ عقربه‌دار',
 deep:'فنر اصلی و فنر تعادل چه فرقی دارن؟',
 note:'فنر اصلی انرژی می‌ده. چرخ تعادل با کمک فنر ظریف خودش رفت‌وبرگشت می‌کنه. سازوکاری به نام چرخ‌دنگ حرکت چرخ‌ها رو گام‌به‌گام آزاد می‌کنه و به چرخ تعادل هم تلنگر می‌زنه. این شکل فقط آهنگ حرکت رو نشون می‌ده. اندازهٔ هر گام بزرگ شده و هر تیک لزوماً یک ثانیه نیست.',
 together:'یک نفر با ضربه‌های آروم و منظم روی میز نقش چرخ تعادل رو بازی کنه. نفر دوم با هر صدا، مداد رو یک خونه روی کاغذ شطرنجی جلو ببره.',
 quiz:'اگر راه حرکت چرخ‌ها در یک ساعت کوک‌شده بسته بشه، عقربه چه می‌کنه؟',
 options:['می‌ایسته','سریع‌تر می‌چرخه'],answer:0,hint:'مسیر انرژی رو از فنر تا عقربه دنبال کن.',why:'انرژی در فنر هست، اما تا چرخ‌ها حرکت نکنن، عقربه هم جلو نمی‌ره.',
 next:'gear',link:'چرا دو چرخ با اندازه‌های متفاوت با یک سرعت نمی‌چرخن؟'}
]
const diagrams={
 diesel:`<path d="M155 49H325V176H155Z" fill="#213c5b" stroke="#b0c2d7" stroke-width="9"/>
 <rect id="airMix" x="160" y="54" width="160" height="50" fill="#58c5ed"/>
 <path d="M87 26H194V50M286 50V26H393" fill="none" stroke="#73cfee" stroke-width="17"/>
 <path d="M286 50V26H393" stroke="#ff9365" stroke-width="17" fill="none"/>
 <g stroke="white" stroke-width="6"><path id="inlet" d="M194 9V51m-17 0h34"/><path id="outlet" d="M286 9V51m-17 0h34"/></g>
 <path d="M234 20H246V58H234Z" fill="#ffb048"/><path id="fuel" d="M240 56l-17 15h34Z" fill="#ffe762" opacity="0"/>
 <circle cx="240" cy="224" r="41" fill="#253b55" stroke="#59748f" stroke-width="4"/>
 <path id="crank" stroke="#fca54a" stroke-width="14" stroke-linecap="round" d="M240 224H279"/>
 <path id="rod" stroke="#cdddeb" stroke-width="12" stroke-linecap="round" d="M240 118L279 224"/>
 <g id="piston" transform="translate(0 105)"><rect x="160" width="160" height="26" rx="4" fill="#e8edf5"/><path d="M161 8H319M161 15H319" stroke="#8697ab" stroke-width="3"/><circle cx="240" cy="13" r="7" fill="#36526a"/></g>
 <text x="85" y="58">ورود هوا</text><text x="393" y="58">خروج گاز</text><text x="336" y="234">میل‌لنگ</text><text x="92" y="133">پیستون</text>`,
 fridge:`<rect x="30" y="16" width="206" height="231" rx="14" fill="#d8f7ff" stroke="#78bbda" stroke-width="6"/>
 <path d="M51 144Q98 236 145 144Z" fill="#f3585d" stroke="#289862" stroke-width="10"/>
 <path d="M71 144H125" stroke="#fc6367" stroke-width="5" stroke-dasharray="7 4"/>
 <g fill="none" stroke-linejoin="round" stroke-width="9"><path id="pipe0" d="M205 44H158V77H209V112H158V145H210V210H269" stroke="#1ca3da"/>
 <path id="pipe1" d="M269 210H372V173" stroke="#f5a24d"/>
 <path id="pipe2" d="M372 173H317V140H373V107H317V74H373V44H275" stroke="#f8754f"/>
 <path id="pipe3" d="M275 44H205" stroke="#78d7ee" stroke-width="5"/></g>
 <rect x="261" y="187" width="75" height="44" rx="11" fill="#69829c"/>
 <path d="M253 34L276 54V34L253 54Z" fill="#ffe88b"/>
 <text x="299" y="254">کمپرسور</text><text x="267" y="21">لولهٔ باریک</text><text x="87" y="72" fill="#133758">داخل</text><text x="426" y="72">اتاق</text>
 <path d="M94 105H138l-10 -10m10 10-10 10M392 105H447l-10 -10m10 10-10 10" fill="none" stroke="#ff9c38" stroke-width="6"/>
 <circle id="packet" cx="186" cy="44" r="8" fill="#fff" stroke="#16263b" stroke-width="3"/>`,
 watch:`<path d="M57 90a28 28 0 1 1 -25 33a22 22 0 1 1 21 21a15 15 0 1 1 14 -15a9 9 0 1 1 -9 -9" fill="none" stroke="#cddae6" stroke-width="5"/>
 <path d="M146 51H162L154 62Z" fill="#fff"/><circle cx="217" cy="123" r="6" fill="none" stroke="white" stroke-width="2"/>
 <g id="wheel" transform="translate(154 123)">${Array.from({length:12},(_,index)=>'<rect x="-6" y="-56" width="12" height="20" rx="3" fill="#ffad3d" transform="rotate('+index*30+')"/>').join('')}
 <circle r="40" stroke="#ffad3d" stroke-width="11" fill="none"/><path d="M-40 0H40M0 -40V40" stroke="#ffad3d" stroke-width="8"/><circle cy="-40" r="6" fill="white"/></g>
 <g id="balanceWheel" transform="translate(263 107)"><circle r="37" stroke="#60dfce" fill="none" stroke-width="6"/><path d="M0 -37V37" stroke="#60dfce" stroke-width="6"/><circle cy="-36" r="6" fill="white"/></g>
 <circle cx="390" cy="124" r="64" fill="#fdf0cd" stroke="#ec9847" stroke-width="7"/>
 ${Array.from({length:12},(_,index)=>'<path d="M390 68v8" stroke="#233857" stroke-width="4" transform="rotate('+index*30+' 390 124)"/>').join('')}
 <path id="hand" d="M390 124V82" stroke="#c63d30" stroke-linecap="round" stroke-width="6"/><circle cx="390" cy="124" r="6" fill="#213751"/>
 <text x="60" y="184">فنر</text><text x="154" y="211">چرخ</text><text x="265" y="43">چرخ تعادل</text><text x="390" y="221">عقربه</text>`
}
export function workshopPage(topic,question){
 const {id,title,lead,steps,out}=topic
 const icon='<img class="workIcon" alt="" src="'+id+'.webp">'
 return `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | چگونش</title><meta name="description" content="${lead}"><meta name="robots" content="noindex"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><header></header>
 <main class="cyclePage"><a href="index.html#explore">دانشنامه</a>　 /　${topic.cat}
 <h1>${icon}${title}</h1>
 <section class="cycleLab" id="experiment" data-cycle="${id}">
 <div class="cycleView"><svg role="img" aria-label="${topic.alt}" viewBox="0 0 480 270" font-size="16" fill="white" text-anchor="middle">${diagrams[id]}</svg>
 <div class="cycleTools" hidden><button class="primary" id="cyclePlay">پخش</button><input aria-label="جای چرخه" id="cycleTime" type="range" min="0" max="400" value="50" dir="ltr"><button id="cycleReset">از اول</button></div></div>
 <div class="cycleText"><p>${lead}</p><strong>${topic.prompt}</strong>
 <div hidden id="cycleSteps">${steps.map((step,index)=>'<button>'+ (index+1).toLocaleString('fa')+' · '+step+'</button>').join('')}</div>
 <p role="status" id="cycleNote">${out[0]}</p><small>نمای ساده‌شده · زمان و اندازه‌ها واقعی نیستن.</small></div></section>
 <section id="findStep" hidden data-target="${topic.target}"><h2><span class="pic" aria-hidden="true" style="background-position:100% 100%"></span>پیداش کن!</h2>
 <p>${topic.find}</p><div>${steps.map((step,index)=>'<button>'+(id==='watch'?(index+1).toLocaleString('fa')+' گام':step)+'</button>').join(' ')}</div><p role="status"></p></section>
 <section id="sequence"><details><summary>${icon}${topic.deep}</summary><p>${topic.note}</p><ol>${out.map(text=>'<li>'+text+'</li>').join('')}</ol></details>
 <details><summary><img class="workIcon" src="household.webp" alt="">با خانواده امتحان کن</summary><p>${topic.together}</p></details></section>
 ${question(topic)}
 <section id="continue"><a href="${topic.next}.html">${topic.link} ←</a></section></main>
 <script src="cycle.js"></script></html>`
}
