import {topics,groupSize,routeFor} from './knowledge/registry.mjs'
import {question as renderQuestion} from './components/question.mjs'
export {topics}
const lens=topics.find(topic=>topic.id==='lens').challenge
export const question=(topic=lens)=>renderQuestion(topic)
const fa=n=>n.toLocaleString('fa')
const art=t=>t.icon!==undefined?'<span class="pic" style="background-position:'+t.icon%4*100/3+'% '+Math.floor(t.icon/4)*100/3+'%"></span>':''
const picture=t=>'<div class="picture '+t.id+'" aria-hidden="true">'+art(t)+'</div>'
const garden=group=>`
<aside id="tree" aria-labelledby="gardenTitle">
 <div class="gardenScene"><div class="gardenHeader"><h2 id="gardenTitle">درخت دانایی من</h2><span id="stat">با حل هر چالش یک برگ بگیر.</span></div>
 <noscript><p>فهرست «برگ‌های این صفحه» رو باز کن تا یک درس انتخاب کنی.</p><style>#orchard,.gardenGuide,#device,#growth{display:none}.gardenScene{min-height:210px;padding:64px 16px;text-align:center}</style></noscript>
 <div id="orchard" class="plant">
 <canvas id="boughs" aria-hidden="true"></canvas><canvas id="lights" aria-hidden="true"></canvas>
 ${group.map(topic=>'<a hidden class="bud" data-leaf="'+topic.id+'" href="'+topic.id+'.html" aria-label="'+topic.name+'" title="'+topic.name+'">'+picture(topic)+'<span>'+topic.name+'</span></a>').join('')}
 </div>
 <div class="gardenTools" hidden><button id="turnRight" aria-label="چرخاندن به راست">↷</button><span>برای چرخاندن بکش، برای مکث بزن</span><button id="turnLeft" aria-label="چرخاندن به چپ">↶</button></div>
 </div>
 <div class="gardenDesk">
 <div id="gardenTabs" hidden><button aria-pressed="true" id="showTree">درخت من</button><button id="showShop" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 10L5 4H19L21 10Q19 15 15 11Q12 15 9 11Q5 15 3 10M5 12V21H19V12M10 21V16H14V21"/></svg>فروشگاه</button></div>
 <div id="treeDesk">
 <div class="gardenGuide"><img src="guide.webp" alt=""><div><strong id="gardenGreeting">باغت منتظر اولین برگه!</strong><p>روی یکی از آویزها بزن و معماش رو حل کن تا شاخه‌اش شکوفه بده.</p></div></div>
 <progress id="growth" max="${topics.length}" value="0" aria-label="برگ‌های درخت"></progress>
 <a id="nextLeaf" class="cta" href="camera.html#quiz">چالش دوربین ←</a>
 <details><summary>همهٔ برگ‌ها</summary>${group.map(topic=>'<a data-achievement="'+topic.id+'" href="'+topic.id+'.html#quiz">'+topic.name+'<span>کشف کن</span></a>').join('')}</details>
 <a class="gardenGift" href="#gift">برای دوستم کارت تشویق بسازم ←</a>
 <small id="device">در حالت مهمان، برگ‌ها و چیدمان فقط تا وقتی همین صفحه بازه می‌مونن.</small><button type="button" id="treeSignIn" hidden>ورود برای ذخیرهٔ پیشرفت</button></div>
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
export function homepage({index=0}={},collection=topics){
 const group=collection.slice(index*groupSize,(index+1)*groupSize)
 const navigation=collection.length<=groupSize?'':'<nav class="libraryPages" aria-label="صفحه‌های دانشنامه">'+
  (index?'<a href="'+routeFor(index-1)+'.html#explore">صفحهٔ قبل</a>':'')+
  '<span>صفحهٔ '+(index+1).toLocaleString('fa')+' از '+Math.ceil(collection.length/groupSize).toLocaleString('fa')+'</span>'+
  ((index+1)*groupSize<collection.length?'<a href="'+routeFor(index+1)+'.html#explore">صفحهٔ بعد</a>':'')+'</nav>'
 const rounds=[{id:'camera',quiz:'نور از صورت اعضای خانواده به دوربین می‌رسه. کدوم قطعه نور رو به پیام الکتریکی تبدیل می‌کنه؟',options:['حسگر','نمایشگر'],answer:0,why:'حسگر نور رو به پیام الکتریکی تبدیل می‌کنه و نمایشگر عکس رو نشون می‌ده.'},...group.filter(topic=>topic.quiz),lens]
 const categories=['همه',...new Set(collection.map(topic=>topic.cat))]
 return `<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>چگونش | دانشنامهٔ تعاملی کودکان، دنیا چطور کار می‌کنه؟</title>
 <meta name="description" content="چگونش، دانشنامهٔ فارسی علوم برای کودکان و نوجوانان؛ طرز کار دوربین، هواپیما، یخچال و موتور را با تصویر، مدل سه‌بعدی و آزمایش‌های تعاملی کشف کن."><meta name="robots" content="noindex">
 <link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><link rel="stylesheet" href="garden.css"><header></header>
 <main id="home">
 <div class="welcome">
 <div class="welcomeText"><small>دانشنامهٔ تعاملی چگونش</small>
 <h1>دنیا چطور <em>کار می‌کنه؟</em></h1>
 <p>توی دانشنامهٔ فارسی چگونش، طرز کار وسایل و پدیده‌های علمی رو با تصویر و آزمایش کشف کن. روی علامت‌های عکس بزن، یک چیز رو تغییر بده و ببین چه اتفاقی می‌افته.</p>
 <form id="lookup" hidden><input type="search" aria-label="جست‌وجو در دانشنامه" placeholder="دنبال چی می‌گردی؟ مثلاً چرخ‌دنده..." id="search"><button class="primary" aria-label="جست‌وجو"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15L22 22"/></svg></button></form>
 <button id="surprise" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5h4c5 0 7 14 12 14h4m-4-4 4 4-4 4M2 19h4c5 0 7-14 12-14h4m-4-4 4 4-4 4"/></svg>یه کشف اتفاقی</button></div>
 <div class="sky"><img src="sky.webp" width="1536" height="1024" alt="هواپیمای نارنجی بالای قطار و توربین‌های بادی"><a class="hot air" href="flight.html" aria-label="هواپیما"><span>هواپیما</span></a><a class="hot rail" href="train.html" aria-label="قطار"><span>قطار</span></a><a class="hot fan" href="wind.html" aria-label="توربین بادی"><span>توربین بادی</span></a></div>
 </div>
 ${activities}
 ${garden(group)}
 <div class="discovery" id="explore">
 <div class="library"><div class="libraryTop"><h2>چی رو کشف کنیم؟</h2><div id="filters" hidden>${categories.map((name,i)=>'<button aria-pressed="'+(i===0)+'">'+name+'</button>').join('')}</div></div>
 <div id="matches" role="status"></div><button hidden id="clearSearch">نمایش همهٔ موضوع‌ها</button>
 ${navigation}<div id="otherResults" hidden></div><div class="shelf">${group.map(t=>`<a class="topic" data-topic="${t.id}" data-cat="${t.cat}" data-terms="${t.tags}" href="${t.id}.html">${picture(t)}<div class="summary"><small>${t.cat}　·　${t.steps?'کارگاه تازه':t.kind==='short'?'آزمایش کوتاه':t.format||'درس سه‌بعدی'}</small><h3>${t.title}</h3></div></a>`).join('')}</div></div>
 </div>${family}</main>
 <script id="rounds" type="application/json">${JSON.stringify(rounds.map(({id,quiz,options,answer,why})=>({id,quiz,options,answer,why})))}</script>
 <script src="club.js"></script><script src="discover.js"></script></html>`
}

export function shortLesson(t,study=''){
 return `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title} | چگونش</title><meta name="description" content="${t.lead}"><meta name="robots" content="noindex"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><header></header>
 <link rel="stylesheet" href="experiments.css"><main class="mini"><a href="index.html#explore">دانشنامه</a>　 /　${t.cat}
 <h1>${t.title}</h1>
 <div class="experimentIntro">${picture(t)}<p>${t.lead}</p></div>
 <section id="experiment" data-machine="${t.id}"><h2>${t.control}</h2>
 <svg viewBox="0 0 480 270" role="img" aria-label="${t.control}، ${t.name}">${t.visual}</svg>
 <input hidden class="machineTime" type="range" dir="rtl" min="0" max="1000" value="0" aria-label="زمان آزمایش"><div hidden class="controls">${t.states.map((v,i)=>'<button data-out="'+t.out[i]+'">'+v+'</button>').join(' ')}</div><p role="status"></p><p>${t.note}</p>
 <noscript>${t.out.join(' • ')}</noscript></section>${study}<details id="together"><summary><img class="workIcon" src="household.webp" alt="">با خانواده امتحان کن</summary><p>${t.together}</p></details>${question(t)}
 <p class="refs">منبع　<a href="${t.reference[1]}">${t.reference[0]} ↗</a></p><a href="index.html#explore">کشف موضوع بعدی ←</a></main></html>`
}
