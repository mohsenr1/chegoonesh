import {workshops,workshopPage} from './workshops.mjs'
export const topics=[
 {id:'camera',name:'دوربین عکاسی',cat:'نور و تصویر',tags:'خانواده یلدا فوکوس کادر رنگ عکس لنز حسگر شاتر دیافراگم CCD CMOS دوربین عکاسی',title:'دوربین چطور عکس می‌گیره؟',icon:4},
 ...workshops,
 {id:'wind',name:'توربین بادی',cat:'انرژی',tags:'باد برق پره توربین نیروگاه',title:'باد چطور برق می‌سازه؟',tile:0,
 lead:'باد به پره‌ها نیرو وارد می‌کنه و محور رو می‌چرخونه. مولد، انرژی این چرخش رو به برق تبدیل می‌کنه.',
 control:'شدت باد',states:['بدون باد','نسیم','باد یکنواخت'],out:['محور ایستاده و مولد برق نمی‌سازه.','پره‌ها به‌آرامی می‌چرخن و چراغ کم‌نوره.','در این مدل، با چرخش سریع‌تر پره‌ها چراغ روشن‌تر می‌شه.'],
 note:'اینجا یک توربین کوچک رو به چراغ وصل کردیم. توربین‌های واقعی برای محافظت از خودشون در باد خیلی شدید ممکنه متوقف بشن.',
 quiz:'اگر محور از مولد جدا بشه ولی پره‌ها بچرخن، چراغ چی می‌شه؟',options:['روشن‌تر می‌شه','خاموش می‌شه'],answer:1,why:'برای تولید برق باید چرخش به مولد برسه.'},
 {id:'gear',name:'چرخ‌دنده',cat:'مکانیک',tags:'ساعت چرخ دنده چرخدنده حرکت دندانه',title:'چرا یکی تندتر می‌چرخه؟',tile:2,
 lead:'چرخ بزرگ ۲۴ دندانه داره و چرخ کوچیک ۱۲ تا. هر دندانه از چرخ بزرگ، یک دندانه از چرخ کوچیک رو در جهت مخالف هل می‌ده.',
 control:'چرخش چرخ بزرگ',states:['صفر','یک‌چهارم دور','نیم دور','یک دور'],out:['به علامت سفید روی چرخ‌ها نگاه کن.','۶ دندانه گذشت. چرخ کوچیک نیم دور زده.','۱۲ دندانه گذشت. چرخ کوچیک یک دور کامل زده.','چرخ بزرگ یک دور و چرخ کوچیک دو دور زده.'],
 note:'وقتی دو چرخ‌دندهٔ بیرونی درگیرن، هر دو در یک زمان تعداد یکسانی دندانه رد می‌کنن.',
 quiz:'اگر چرخ بزرگ دو دور بزنه، چرخ کوچیک چند دور می‌زنه؟',options:['چهار دور','یک دور'],answer:0,why:'تعداد دندانه‌های چرخ کوچیک نصفه، پس دو برابر دور می‌زنه.'},
 {id:'flight',name:'هواپیما',cat:'حمل‌ونقل',tags:'پرواز بال ملخ هواپیما هوا پیما موتور آیرودینامیک شهپر فلپ برادران رایت',title:'هواپیما چطور توی هوا می‌مونه؟',
 lead:'در پرواز مستقیم و هم‌سطح، بال‌ها نیرویی رو به بالا ایجاد می‌کنن که بهش «بَرا» می‌گیم. وزن رو به پایینه. موتور هم با ایجاد رانش، مقاومت هوا رو جبران می‌کنه.',
 control:'نیروی رو به بالای بال‌ها',states:['کمتر از وزن','برابر وزن','بیشتر از وزن'],out:['وزن بیشتره. هواپیما به سمت پایین شتاب می‌گیره.','دو نیروی عمودی برابرن. ارتفاع پرواز هم‌سطح ثابت می‌مونه.','نیروی برا بیشتره. هواپیما به سمت بالا شتاب می‌گیره.'],
 note:'فلش آبی برا و فلش نارنجی وزنه. اینجا فقط لحظه‌ای از پرواز مستقیم رو بررسی می‌کنیم. رانش و مقاومت هوا برابر فرض شدن.',
 quiz:'اگر یک هواپیما در مسیر افقی مستقیم با سرعت ثابت پرواز کنه، برا و وزن چه نسبتی دارن؟',options:['برا بیشتره','برابرن'],answer:1,why:'وقتی سرعت و جهت ثابتن، نیروها همدیگه رو خنثی می‌کنن.'},
 {id:'train',name:'قطار',cat:'حمل‌ونقل',tags:'قطار ریل ترمز راه آهن سرعت مسافت',title:'چرا قطار زود ترمز می‌گیره؟',tile:1,
 lead:'ترمز سرعت قطار رو کم می‌کنه، ولی قطار همون لحظه نمی‌ایسته. با سرعت بیشتر، هم زمان توقف بیشتره و هم قطار توی این مدت راه بیشتری می‌ره.',
 control:'سرعت اولیه',states:['۱۰ متر بر ثانیه','۲۰ متر بر ثانیه','۳۰ متر بر ثانیه'],out:['۱۰ ثانیه تا توقف • ۵۰ متر','۲۰ ثانیه تا توقف • ۲۰۰ متر','۳۰ ثانیه تا توقف • ۴۵۰ متر'],
 note:'در این مدل هر ثانیه یک متر بر ثانیه از سرعت کم می‌شه. خط‌ها جای توقف رو نشون می‌دن. در دنیای واقعی شیب و شرایط ریل هم مهمن.',
 quiz:'در این مدل اگر سرعت دو برابر بشه، مسافت ترمز چند برابر می‌شه؟',options:['دو برابر','چهار برابر'],answer:1,why:'هم زمان توقف و هم سرعت متوسط دو برابر می‌شن.'},
 {id:'light',name:'چراغ‌قوه',cat:'انرژی',tags:'برق چراغ قوه باتری کلید مدار نور',title:'کلید چراغ‌قوه چه کار می‌کنه؟',tile:3,
 lead:'وقتی کلید رو می‌بندی، مسیر پیوسته‌ای از یک سر باتری به لامپ و از لامپ به سر دیگهٔ باتری درست می‌شه. حالا جریان از لامپ می‌گذره.',
 control:'وضعیت کلید',states:['باز','بسته'],out:['مسیر قطع شده و لامپ خاموشه.','مسیر کامله و لامپ روشن می‌شه.'],
 note:'این یک نقشهٔ ساده از مدار باتری و لامپه. به فاصلهٔ بین دو سر کلید نگاه کن.',
 quiz:'اگه کلید بسته باشه ولی یکی از سیم‌ها قطع بشه، لامپ روشن می‌مونه؟',options:['نه','بله'],answer:0,why:'جریان به یک مسیر کامل نیاز داره.'},
 {id:'lens',name:'لنز',cat:'نور و تصویر',tags:'شیشه عدسی ساخت لنز نور تصویر کارگاه',title:'لنز چطور ساخته می‌شه؟',icon:3}
]
const fa=n=>n.toLocaleString('fa')
const art=t=>t.icon!==undefined?'<span class="pic" style="background-position:'+t.icon%4*100/3+'% '+Math.floor(t.icon/4)*100/3+'%"></span>':''
const picture=t=>'<div class="picture '+t.id+'" aria-hidden="true">'+art(t)+'</div>'
const garden=`
<aside id="tree" aria-labelledby="gardenTitle">
 <div class="gardenScene"><div class="gardenHeader"><h2 id="gardenTitle">درخت دانایی من</h2><span id="stat">با حل هر چالش یک برگ بگیر.</span></div>
 <noscript><p>فهرست «همهٔ برگ‌ها» رو باز کن تا یک درس انتخاب کنی.</p><style>#orchard,.gardenGuide,#device,#growth{display:none}.gardenScene{min-height:210px;padding:64px 16px;text-align:center}</style></noscript>
 <div id="orchard" class="plant">
 <canvas id="boughs" aria-hidden="true"></canvas><canvas id="lights" aria-hidden="true"></canvas>
 ${topics.map(topic=>'<a hidden class="bud" data-leaf="'+topic.id+'" href="'+topic.id+'.html" aria-label="'+topic.name+'" title="'+topic.name+'">'+picture(topic)+'<span>'+topic.name+'</span></a>').join('')}
 </div>
 <div class="gardenTools" hidden><button id="turnRight" aria-label="چرخاندن به راست">↷</button><span>بکش و بچرخون</span><button id="turnLeft" aria-label="چرخاندن به چپ">↶</button><button id="stopGarden" aria-label="توقف حرکت">Ⅱ</button></div>
 </div>
 <div class="gardenDesk">
 <div id="gardenTabs" hidden><button aria-pressed="true" id="showTree">درخت من</button><button id="showShop" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10L5 4H19L21 10Q19 15 15 11Q12 15 9 11Q5 15 3 10M5 12V21H19V12M10 21V16H14V21"/></svg>فروشگاه</button></div>
 <div id="treeDesk">
 <div class="gardenGuide"><img src="guide.webp" alt=""><div><strong id="gardenGreeting">باغت منتظر اولین برگه!</strong><p>روی یکی از آویزها بزن و معماش رو حل کن تا شاخه‌اش شکوفه بده.</p></div></div>
 <progress id="growth" max="${topics.length}" value="0" aria-label="برگ‌های درخت"></progress>
 <a id="nextLeaf" class="cta" href="camera.html#quiz">چالش دوربین ←</a>
 <details><summary>همهٔ برگ‌ها</summary>${topics.map(topic=>'<a data-achievement="'+topic.id+'" href="'+topic.id+'.html#quiz">'+topic.name+'<span>کشف کن</span></a>').join('')}</details>
 <a class="gardenGift" href="#gift">برای دوستم کارت تشویق بسازم ←</a>
 <small id="device">برگ‌ها در همین مرورگر می‌مونن و با پاک کردن داده‌ها از بین می‌رن.</small></div>
 <div id="gardenShop" hidden><div class="shopTitle"><strong>باغت رو بچین</strong><span id="coins"></span></div>
 <div id="stock"></div><div id="shopPreview" hidden><p id="price"></p><button class="primary" id="take"></button> <button id="cancelTree">بی‌خیال</button></div>
 <p id="notice" role="status"></p><small>۱۰۰ سکهٔ بازی داری. هرچی رو پس بدی، همهٔ سکه‌هاش برمی‌گرده. برگ‌های دانایی خرج نمی‌شن.</small></div>
 </div>
</aside>`
const activities=`
<nav class="activities" id="club" aria-label="با هم کشف کنیم">
 <a href="camera.html#yalda"><span class="pic" style="background-position:0 33.333%" aria-hidden="true"></span><span>عکس خانوادگی<small>شب یلدا</small></span></a>
 <a href="#duel"><span class="pic" style="background-position:100% 100%" aria-hidden="true"></span><span>مسابقهٔ دونفره<small>یک دستگاه، دو رقیب</small></span></a>
 <a href="#gift"><img src="guide.webp" alt=""><span>هدیه بساز<small>کارت تشویق</small></span></a>
 <button hidden data-suggest="explore"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="9" width="42" height="50" rx="6" fill="#3c84cf"/><rect x="12" y="6" width="39" height="49" rx="5" fill="#fff9e5" stroke="#dcac61" stroke-width="2"/><path d="M19 19H42M19 26H38M19 33H29" stroke="#7da6ca" stroke-width="3"/><path d="M52 15L26 44L24 54L34 51L60 22" fill="#ff9b23" stroke="#9c541a" stroke-width="2"/><path d="M52 15L57 10L64 17L60 22" fill="#fd655d"/><path d="M24 54L26 44L34 51Z" fill="#303956"/></svg><span>همیار شو<small>پیشنهاد برای دانشنامه</small></span></button>
</nav>
<section id="duel" class="activityPanel" aria-labelledby="matchTitle">
 <div class="panelHead"><h2 id="matchTitle"><span class="pic" style="background-position:100% 100%" aria-hidden="true"></span>مسابقهٔ دونفره</h2><a href="#club" aria-label="بستن مسابقه">×</a></div>
 <p>سه دور، هر دور یک سؤال برای هر دو نفر. هرکس دور از چشم دوستش جواب بده و دستگاه رو به نفر بعدی بده. هر جواب درست یک امتیاز داره. نتیجه فقط برای همین بازیه.</p>
 <noscript>یکی از درس‌ها رو انتخاب کنین. هر دو جوابتون رو روی کاغذ بنویسین، بعد دلیل‌ها رو مقایسه کنین.</noscript>
 <div id="arena" hidden><div class="scores"><b>تیم آبی　<span id="blue">۰</span></b><b>تیم نارنجی　<span id="orange">۰</span></b></div>
 <div id="round" tabindex="-1" role="status"></div><div id="choices"></div><button class="primary" id="playRound">شروع مسابقه</button></div>
</section>
<section id="gift" class="activityPanel" aria-labelledby="giftTitle">
 <div class="panelHead"><h2 id="giftTitle"><img src="guide.webp" alt="">کارت تشویق بساز</h2><a href="#club" aria-label="بستن کارت">×</a></div>
 <div class="giftLayout"><div><p>یک پیام انتخاب کن. کارت رو به دوستت نشون بده یا چاپش کن و بهش هدیه بده.</p>
 <div id="wishes" hidden><button aria-pressed="true">کنجکاوی</button><button aria-pressed="false">همکاری</button><button aria-pressed="false">پشتکار</button></div>
 <button id="printGift" class="primary" hidden>چاپ کارت</button></div>
 <div id="postcard"><img src="guide.webp" alt="ربات دوربین‌دار با یک هدیه"><div><small>از طرف یک دوست　·　چگونش</small><strong role="status">چه سؤال خوبی پرسیدی!</strong><span>بیا با هم یک چیز تازه کشف کنیم.</span></div></div></div>
</section>`
const family=`
<section id="families"><h2><img src="guide.webp" alt="" loading="lazy">با خانواده، مدرسه یا کارگاه</h2>
<div class="paths">
<details><summary><span class="pic" aria-hidden="true" style="background-position:0 33.333%"></span>در خانه · عکاس و راهنما</summary>
<p>یکی از اعضای خانواده بی‌صدا به انار یا چهره‌ها اشاره کنه. عکاس فوکوس رو عوض کنه تا همون قسمت واضح بشه. بعد جای عکاس و راهنما رو عوض کنین.</p><a href="camera.html#yalda">عکاسی شب یلدا ←</a></details>
<details><summary><span class="pic" aria-hidden="true" style="background-position:100% 100%"></span>در کلاس · دو گروه</summary>
<p>کلاس رو به دو تیم تقسیم کنین. قبل از هر پاسخ، هر دو تیم دلیلشون رو روی کاغذ بنویسن. بعد از نمایش جواب، یک نفر از هر تیم با مدل نشون بده چرا این اتفاق افتاد.</p><a href="#duel">شروع سه دور مسابقه ←</a></details>
<details><summary><span class="pic" aria-hidden="true" style="background-position:66.667% 100%"></span>برای مربی‌های کارگاه</summary>
<p>سه ایستگاه بسازین: ساخت عدسی، پیدا کردن حسگر و ترکیب رنگ‌ها. هر گروه با یک نقاشی نشون بده نور از کجا می‌آد و به کجا می‌رسه.</p>
<a href="lens.html#factory">ساخت عدسی</a> · <a href="camera.html#inside">حسگر</a> · <a href="camera.html#studio">رنگ تصویر</a></details>
</div>
<details id="familyDemo" hidden><summary><img src="guide.webp" alt="">ویژهٔ بزرگ‌ترها · تمرین خرید و هدیه با اعتبار فرضی</summary>
<p>این یک نمونهٔ آموزشی برای خانواده‌ها و مراکز آموزشیه. پول، بلیت و گیرنده واقعی نیستن. با بارگذاری دوباره، همه چیز از نو شروع می‌شه. اعتبار از برگ‌ها و امتیاز همیاری جداست.</p>
<strong id="balance">اعتبار فرضی خانواده: ۰ واحد</strong>
<div id="offers"><button data-cost="-100">خرید ۱۰۰ واحد فرضی</button><button data-cost="40">کارگاه عکاسی · ۴۰ واحد</button><button data-cost="60">هدیهٔ کارگاه لنز · ۶۰ واحد</button></div>
<p role="status" id="receipt"></p><div id="confirmDemo" hidden><button class="primary">تأیید آزمایشی</button> <button>انصراف</button></div>
<ol id="transactions"></ol><button hidden id="undoDemo">برگشت آخرین تراکنش</button></details></section>`
export function homepage(){
 const rounds=[{id:'camera',quiz:'نور از صورت اعضای خانواده به دوربین می‌رسه. کدوم قطعه نور رو به پیام الکتریکی تبدیل می‌کنه؟',options:['حسگر','نمایشگر'],answer:0,why:'حسگر نور رو به پیام الکتریکی تبدیل می‌کنه و نمایشگر عکس رو نشون می‌ده.'},...topics.filter(topic=>topic.quiz),lens]
 const categories=['همه','نور و تصویر','انرژی','مکانیک','حمل‌ونقل']
 return `<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>چگونش | دانشنامهٔ تعاملی کودکان، دنیا چطور کار می‌کنه؟</title>
 <meta name="description" content="با مدل سه‌بعدی، آزمایش و چالش، طرز کار هواپیما، دوربین، قطار و ماشین‌های روزمره رو کشف کن."><meta name="robots" content="noindex">
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><link rel="stylesheet" href="garden.css"><header></header>
 <main id="home">
 <div class="welcome">
 <div class="welcomeText"><small>دانشنامهٔ تعاملی چگونش</small>
 <h1>دنیا چطور <em>کار می‌کنه؟</em></h1>
 <p>روی علامت‌های عکس بزن، آزمایش کن یا با دوستت مسابقه بده.</p>
 <form id="lookup" hidden><input type="search" aria-label="جست‌وجو در دانشنامه" placeholder="دنبال چی می‌گردی؟ مثلاً چرخ‌دنده..." id="search"><button class="primary" aria-label="جست‌وجو"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg></button></form>
 <button id="surprise" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5h4c5 0 7 14 12 14h4m-4-4 4 4-4 4M2 19h4c5 0 7-14 12-14h4m-4-4 4 4-4 4"/></svg>یه کشف اتفاقی</button></div>
 <div class="sky"><img src="sky.webp" width="1536" height="1024" alt="هواپیمای نارنجی بالای قطار و توربین‌های بادی"><a class="hot air" href="flight.html" aria-label="هواپیما"><span>هواپیما</span></a><a class="hot rail" href="train.html" aria-label="قطار"><span>قطار</span></a><a class="hot fan" href="wind.html" aria-label="توربین بادی"><span>توربین بادی</span></a></div>
 </div>
 ${activities}
 ${garden}
 <div class="discovery" id="explore">
 <div class="library"><div class="libraryTop"><h2>چی رو کشف کنیم؟</h2><div id="filters" hidden>${categories.map((name,i)=>'<button aria-pressed="'+(i===0)+'">'+name+'</button>').join('')}</div></div>
 <div id="matches" role="status"></div><button hidden id="clearSearch">نمایش همهٔ موضوع‌ها</button>
 <div class="shelf">${topics.map(t=>`<a class="topic" data-topic="${t.id}" data-cat="${t.cat}" data-terms="${t.tags}" href="${t.id}.html">${picture(t)}<div class="summary"><small>${t.cat}　·　${t.steps?'کارگاه تازه':t.quiz&&t.id!=='flight'?'آزمایش کوتاه':'درس سه‌بعدی'}</small><h3>${t.title}</h3></div></a>`).join('')}</div></div>
 </div>${family}</main>
 <script id="rounds" type="application/json">${JSON.stringify(rounds.map(({id,quiz,options,answer,why})=>({id,quiz,options,answer,why})))}</script>
 <script src="club.js"></script><script src="discover.js"></script></html>`
}

function gear(x,r,n,fill,id,offset){
 return `<g id="${id}" transform="translate(${x} 135)"><g transform="rotate(${offset})">${Array.from({length:n},(_,i)=>'<rect x="-6" y="'+(-r-7)+'" width="12" height="16" rx="2" fill="'+fill+'" transform="rotate('+i*360/n+')"/>').join('')}<circle r="${r-6}" fill="${fill}"/><circle r="${r*.55}" fill="#17344a"/><circle r="13" fill="#cad6e7"/><circle cy="-${r*.74}" r="6" fill="white"/></g></g>`
}
const visuals={
 gear:gear(180,96,24,'#ed933e','big',0)+gear(324,48,12,'#50c0d5','little',15),
 wind:'<path d="M225 245L232 126H244L252 245" fill="#d0dfed"/><g id="rotor" transform="translate(238 118)">'+[0,120,240].map(a=>'<path d="M0 0Q-25 -50 0 -105Q9 -96 7 -12Z" fill="#e1edff" transform="rotate('+a+')"/>').join('')+'<circle r="15" fill="#ff8648"/></g><path d="M250 237H405V154" stroke="#88acbd" stroke-width="4" fill="none"/><circle id="lamp" cx="405" cy="128" r="26" fill="#ffcc5e"/>',
 light:'<path d="M152 190H80V70H180M280 70H394V190H181" fill="none" stroke="#cad6e7" stroke-width="7"/><path d="M152 161V219M181 175V205" stroke="#ff9a42" stroke-width="9"/><circle cx="394" cy="131" r="37" fill="#62748c" id="lamp"/><path d="M371 108L417 154M417 108L371 154" stroke="#182d42" stroke-width="5"/><path id="switchArm" d="M180 70L267 20" stroke="#ff9940" stroke-width="8"/><circle cx="180" cy="70" r="9" fill="#fff"/><circle cx="280" cy="70" r="9" fill="#fff"/>',
 train:'<path d="M24 175H466" stroke="#98b9cc" stroke-width="6"/>'+[50,200,450].map(n=>'<path d="M'+(60+n*.82)+' 100v90" stroke="#fd9c42" stroke-width="3" stroke-dasharray="6 6"/><text y="217" x="'+(60+n*.82)+'" text-anchor="middle" fill="#fff">'+fa(n)+'</text>').join('')+'<g id="carriage"><path d="M-50 155v-55h52q33 0 42 55Z" fill="#3ba5ec"/><path d="M-43 110h51l10 17h-61z" fill="#cfefff"/><circle cx="-31" cy="162" r="10" fill="#9eaab6"/><circle cx="21" cy="162" r="10" fill="#9eaab6"/></g>',
 flight:'<g id="plane"><path d="M100 121L71 77H95L139 110H315Q369 110 390 136L354 149H111Z" fill="#ff873b"/><path d="M204 129L150 169H190L275 129M325 117L351 128H323" fill="#fff"/><path id="lift" d="M240 110V40" stroke="#5ac6ff" stroke-width="8"/><path id="tip" d="M225 50L240 26L255 50" fill="#5ac6ff"/><path d="M240 150V219" stroke="#ff9b47" stroke-width="8"/><path d="M225 211L240 235L255 211" fill="#ff9b47"/></g>'
}
const lens={id:'lens',quiz:'اگر پرتوها هنوز روی حسگر به هم نرسیده باشن، در مدل عدسی نازک چه تغییری کمک می‌کنه؟',options:['انحنا رو کمتر کنیم','انحنا رو بیشتر کنیم'],answer:1,why:'با بیشتر شدن انحنا در این مدل، پرتوها زودتر به هم می‌رسن.'}
export function question(t=lens){
 return `<section class="mission" id="quiz" data-challenge="${t.id}" data-solution="${t.answer}" data-hint="${t.hint||''}"><small>چالش برگ دانایی</small><h2>${t.steps?'<img class="workIcon" src="'+t.id+'.webp" alt="">':''}${t.quiz}</h2><div hidden class="responses">${t.options.map(o=>'<button>'+o+'</button>').join(' ')}</div><p role="status"></p><p class="reason" hidden>${t.why}</p><a href="index.html#tree">درخت من ←</a><noscript>${t.why}</noscript></section>`
}
const references={
 flight:['مرکز پژوهشی گلن ناسا، چهار نیروی پرواز','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/'],
 wind:['وزارت انرژی آمریکا، سازوکار توربین بادی','https://www.energy.gov/cmei/systems/how-do-wind-turbines-work'],
 gear:['مؤسسهٔ مهندسی و فناوری، نسبت چرخ‌دنده‌ها','https://education.theiet.org/media/vadakx0z/maths-for-dt-lr.pdf'],
 train:['کلاس فیزیک، رابطهٔ سرعت و فاصلهٔ توقف','https://www.physicsclassroom.com/mmedia/energy/cs.cfm'],
 light:['ساینس بادیز، کلید و مدار روشنایی','https://www.sciencebuddies.org/science-fair-projects/project-ideas/Elec_p077/electricity-electronics/led-dance-glove']
}
const together={
 gear:'یک نفر نقش چرخ بزرگ رو بازی کنه و یک دور انگشتش رو بچرخونه. نفر دوم انگشتش رو در جهت مخالف چند دور بچرخونه؟ با مدل بررسی کنین.',
 light:'با هم یک مدار روی کاغذ بکشین. یک نفر جایی از مسیر رو پاک کنه. نفر دوم از باتری شروع کنه و با انگشت راه برگشت رو پیدا کنه. کجا گیر افتاد؟',
 wind:'یکی از شما باد، یکی پره و یکی مولد باشه. اگر باد قطع بشه، چه کسی اول تغییر رو حس می‌کنه؟ توی مدل هم امتحان کنین.',
 train:'یک نفر برای سرعت ۱۰ متر بر ثانیه، ۵۰ متر توقف رو با یک کاشی نشون بده. نفر دوم حدس بزنه برای سرعت دو برابر چند کاشی لازمه. حالا مدل رو ببینین.'
}
export function shortLesson(t){
 if(t.steps)return workshopPage(t,question)
 return `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title} | چگونش</title><meta name="description" content="${t.lead}"><meta name="robots" content="noindex"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><header></header>
 <main class="mini"><a href="index.html#explore">دانشنامه</a>　 /　${t.cat}
 <h1>${t.title}</h1>
 <div class="experimentIntro">${picture(t)}<p>${t.lead}</p></div>
 <section id="experiment" data-machine="${t.id}"><h2>${t.control}</h2>
 <svg viewBox="0 0 480 270" role="img" aria-label="${t.control}، ${t.name}">${visuals[t.id]}</svg>
 <div hidden class="controls">${t.states.map((v,i)=>'<button data-out="'+t.out[i]+'">'+v+'</button>').join(' ')}</div><p role="status"></p><p>${t.note}</p>
 <noscript>${t.out.join(' • ')}</noscript></section><details id="together"><summary><img class="workIcon" src="household.webp" alt="">با خانواده امتحان کن</summary><p>${together[t.id]}</p></details>${question(t)}
 <p class="refs">منبع　<a href="${references[t.id][1]}">${references[t.id][0]} ↗</a></p><a href="index.html#explore">کشف موضوع بعدی ←</a></main></html>`
}
