const fa=value=>value.toLocaleString('fa',{maximumFractionDigits:2})
export function roomState(minutes,on,outside=false,closed=false){
 const input=on?(closed&&!outside?50:100):0
 const absorbed=3*input
 const returned=absorbed+input
 const net=(outside?0:returned)-absorbed
 const temperature=24+net*minutes*60/360000
 const summary=fa(minutes)+' دقیقه • '+fa(temperature)+' درجهٔ سلسیوس'
 const hot=outside?213:121
 const title=outside?'کولر گازی':closed?'یخچالِ دربسته':'یخچالِ درباز'
 return {summary,temperature,input,net,absorbed,returned,art:`<svg class="coldArt" viewBox="0 0 300 264" role="img" aria-label="${title}، ${summary}" text-anchor="middle" fill="white" style="font-size:19px">
 <rect width="201" height="132" fill="#264961"/><path d="M201 0V132" stroke="#dad6b9" stroke-width="6"/>
 <text x="94" y="24">اتاق</text><text x="250" y="24">بیرون</text>
 ${outside?'<rect x="65" y="44" width="68" height="46" rx="7" fill="#cdeaff"/><path d="M72 74H125M72 82H125M132 58H218M132 69H218" stroke="#76c6df" stroke-width="4"/>':'<rect x="66" y="33" width="55" height="90" rx="5" fill="#cdeaff"/><path d="M66 33L44 50V130L66 123Z" fill="#9cbad0"/><path d="M74 62H114M74 92H114" stroke="#426882" stroke-width="5"/>'}
 ${closed&&!outside?'<rect x="41" y="30" width="79" height="96" rx="6" fill="#aec9d9"/><path stroke="#375266" stroke-width="4" d="M41 62H120M55 73V95"/>':''}
 <path d="M${hot} 42h14v16h-14v16h14v16h-14" stroke="${on?'#ff9365':'#aaa'}" stroke-width="6" fill="none"/>
 <g visibility="${on?'visible':'hidden'}" stroke-width="6" fill="none">
 <path d="M5 69H${closed?43:85}l-12-10m12 10-12 10" stroke="#5bdfff"/>
 <path d="M${hot+19} 68h50l-12-10m12 10-12 10" stroke="#ff9667"/></g>
 <text x="27" y="109">${fa(absorbed)}</text><text x="${hot+46}" y="112">${fa(returned)}</text>
 <path d="M42 154H280M42 173H280M42 230H280" stroke="#86aabc" stroke-dasharray="4 4"/>
 <text x="19" y="157">۲۵</text><text x="19" y="179">۲۴</text><text x="19" y="236">۲۱</text>
 <path d="M42 173L${42+minutes*238/60} ${173-(temperature-24)*19}" stroke="#ffda75" stroke-width="4"/>
 <circle cx="${42+minutes*238/60}" cy="${173-(temperature-24)*19}" r="5" fill="#ffda75"/>
 <text x="42" y="256">شروع</text><text x="247" y="256">۶۰ دقیقه</text></svg>`}
}
export function roomLab(){
 const fridge=roomState(60,true),ac=roomState(60,true,true)
 return `<section id="openDoor" class="cold"><h2>${fridge.art}اگه درِ یخچال باز بمونه، اتاق خنک می‌شه؟</h2>
 <p>رها جلوی یخچال خنکی حس می‌کنه. اما دماسنج وسط اتاق یک ساعت بعد چی نشون می‌ده؟ از ۲۴ درجه شروع کن. در هر دو، فلش آبی گرمای گرفته‌شده از اتاق رو نشون می‌ده. نوک فلش نارنجی کدوم طرف دیوار سفید قرار گرفته؟ حدس بزن کدوم خط زرد بالا می‌ره.</p>
 <div id="doorChoices" hidden><button aria-pressed="true">درِ یخچال باز</button> <button aria-pressed="false">درِ یخچال بسته</button></div><div class="roomPair"><figure><strong id="doorTitle">یخچالِ درباز</strong><div id="roomPlot">${fridge.art}</div><output id="roomReading">${fridge.summary}</output></figure>
 <figure><strong>کولر گازی</strong><div id="acPlot">${ac.art}</div><output id="acReading">${ac.summary}</output></figure></div>
 <div hidden id="roomControls"><button aria-pressed="true">هر دو روشن</button> <button aria-pressed="false">هر دو خاموش</button>
 <label>زمان رو جلو ببر تا دما عوض بشه<input type="range" min="0" max="60" step="6" value="0" dir="ltr" aria-label="زمان به دقیقه" style="width:100%"></label><button>از اول</button></div>
 <output id="roomBalance">بعد از یک ساعت، اتاق یخچالِ درباز یک درجه گرم‌تر می‌شه.</output>
 <p>با درِ باز، خنکی رو نزدیک یخچال حس می‌کنی. ولی پشت یخچال هم گرما به همین اتاق برمی‌گرده. کولر گازی راه دیگه‌ای داره. گرما رو از دیوار رد می‌کنه و بیرون می‌ده.</p>
 <h3>قانون اول ترمودینامیک • انرژی گم نمی‌شه</h3>
 <figure><svg class="coldArt" viewBox="0 0 320 128" role="img" aria-label="سه سهم گرمای گرفته‌شده و یک سهم برق، چهار سهم گرمای برگشتی" fill="white" text-anchor="middle" font-size="15">
 <path d="M108 60H199l-12-10m12 10-12 10" stroke="white" stroke-width="4" fill="none"/>
 <g fill="#72dcef">${[0,1,2].map(i=>'<rect x="'+(18+i*24)+'" y="47" width="20" height="26" rx="3"/><rect x="'+(210+i*24)+'" y="47" width="20" height="26" rx="3"/>').join('')}</g>
 <path fill="#ffc15c" d="M140 47h20v26h-20ZM282 47h20v26h-20Z"/>
 <text x="54" y="28">از اتاق</text><text x="150" y="28">از برق</text><text x="256" y="28">به اتاق</text>
 <text x="160" y="106">یک سهم بیشتر به اتاق برگشت</text></svg>
 <figcaption>وقتی موتور کار می‌کنه، یخچالِ مدل ما ۳ سهم گرما می‌گیره و ۱ سهم انرژی از برق می‌گیره. پس ۴ سهم گرما پس می‌ده. هر سهم اینجا ۱۰۰ واته. وات یعنی در هر ثانیه چند واحد انرژی جابه‌جا می‌شه.</figcaption></figure>
 <h3>قانون دوم ترمودینامیک • چرا برق لازمه؟</h3>
 <figure><svg class="coldArt" viewBox="0 0 320 128" role="img" aria-label="گرما خودش از گرم به سرد می‌رود. برای انتقال برعکس، کمپرسور کار می‌کند." fill="white" font-size="16" text-anchor="middle">
 <rect x="8" y="20" width="62" height="90" rx="6" fill="#25628e"/><rect x="250" y="20" width="62" height="90" rx="6" fill="#a74422"/>
 <text x="39" y="70">سرد</text><text x="281" y="70">گرم</text>
 <path d="M248 41H73l12-9m-12 9 12 9" stroke="#ff9764" stroke-width="4" fill="none"/>
 <path d="M72 99H248l-12-9m12 9-12 9" stroke="#6de5ff" stroke-width="4" fill="none"/>
 <text x="160" y="25">خودبه‌خود</text><text x="160" y="82">با کارِ کمپرسور</text></svg>
 <figcaption>وقتی یخ توی آب گرمه، گرما از آب به یخ می‌رسه. برای بردن گرما در جهت برعکس، از بخش سرد یخچال به پشت گرمش، دستگاه باید کمک بگیره. اینجا برق پمپ یخچال یا همون کمپرسور رو به کار می‌اندازه.</figcaption></figure>
 <p>در مدل ما با درِ باز موتور پیوسته کار می‌کنه. با درِ بسته فرض کردیم فقط نصف زمان روشنه. پس بعد از یک ساعت، اتاق با درِ بسته نیم درجه و با درِ باز یک درجه گرم‌تر می‌شه. اگه مصرف برق یکسان باشه، در این مدل گرمای اضافه هم یکسانه.</p>
 <p>این آزمایش رو فقط توی مدل انجام بده. زمان رو برای هر حالت از شروع حساب می‌کنیم. هوا و وسایل اتاق رو یک‌دما گرفتیم. برای یک درجه گرم شدنشون ۳۶۰ هزار ژول انرژی لازمه. گرما از دیوار رد نمی‌شه، تغییر انرژی ذخیره‌شده در یخچال و اثر خوراکی‌های سرد رو حساب نکردیم. دمای آشپزخونهٔ واقعی می‌تونه فرق کنه.</p></section>`
}
