export default {
 order:80, kind:'short', release:true, seo:'چرا قطار برای توقف به مسافت زیادی نیاز دارد؟',
 id:'train',name:'قطار',cat:'حمل‌ونقل',tags:'قطار ریل ترمز راه آهن سرعت مسافت',title:'چرا قطار زود ترمز می‌گیره؟',tile:1,
 lead:'ترمز سرعت قطار رو کم می‌کنه، ولی قطار همون لحظه نمی‌ایسته. با سرعت بیشتر، هم زمان توقف بیشتره و هم قطار توی این مدت راه بیشتری می‌ره.',
 control:'سرعت اولیه',states:['۱۰ متر بر ثانیه','۲۰ متر بر ثانیه','۳۰ متر بر ثانیه'],out:['۱۰ ثانیه تا توقف • ۵۰ متر','۲۰ ثانیه تا توقف • ۲۰۰ متر','۳۰ ثانیه تا توقف • ۴۵۰ متر'],
 note:'در این مدل هر ثانیه یک متر بر ثانیه از سرعت کم می‌شه. خط‌ها جای توقف رو نشون می‌دن. در دنیای واقعی شیب و شرایط ریل هم مهمن.',
 quiz:'در این مدل اگر سرعت دو برابر بشه، مسافت ترمز چند برابر می‌شه؟',options:['دو برابر','چهار برابر'],answer:1,why:'هم زمان توقف و هم سرعت متوسط دو برابر می‌شن.',
 visual:'<path d="M24 175H466" stroke="#98b9cc" stroke-width="6"/>'+[50,200,450].map(n=>'<path d="M'+(60+n*.82)+' 100v90" stroke="#fd9c42" stroke-width="3" stroke-dasharray="6 6"/><text y="217" x="'+(60+n*.82)+'" text-anchor="middle" fill="#fff">'+n.toLocaleString('fa')+'</text>').join('')+'<text id="braking" x="240" y="52" text-anchor="middle" fill="#fff" font-size="19">مسافت از شروع ترمز (متر)</text><g id="carriage" transform="translate(60 0)"><path d="M-7 81H7L0 96Z" fill="#fff"/><path d="M-54 155v-55h30q22 0 24 55Z" fill="#3ba5ec"/><path d="M-48 110h25l11 17h-36z" fill="#cfefff"/><circle cx="-42" cy="162" r="10" fill="#9eaab6"/><circle cx="-12" cy="162" r="10" fill="#9eaab6"/></g>',
 reference:['کلاس فیزیک، رابطهٔ سرعت و فاصلهٔ توقف','https://www.physicsclassroom.com/mmedia/energy/cs.cfm'],
 together:'یک نفر برای سرعت ۱۰ متر بر ثانیه، ۵۰ متر توقف رو با یک کاشی نشون بده. نفر دوم حدس بزنه برای سرعت دو برابر چند کاشی لازمه. حالا مدل رو ببینین.'
}
