import {watchOpening,watchRhythm,watchLabs,watchHistory} from './content/watch/article.mjs'
import {studies,history} from './content/fridge/studies.mjs'
export function workshopPage(topic,question,study=''){
 const {id,title,lead,steps,out}=topic
 const icon='<img class="workIcon" alt="" src="'+id+'.webp">'
 return `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | چگونش</title><meta name="description" content="${lead}"><meta name="robots" content="noindex"><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="discover.css"><link rel="stylesheet" href="icons.css"><header></header>
 <link rel="stylesheet" href="experiments.css"><main class="cyclePage"><a href="index.html#explore">دانشنامه</a>　 /　${topic.cat}
 <h1>${icon}${title}</h1>
 ${id==='watch'?watchOpening(lead):''}
 <section class="cycleLab" id="experiment" data-cycle="${id}">
 <div class="cycleView"><div class="motionView"><svg role="img" aria-label="${topic.alt}" viewBox="0 0 480 270" font-size="16" fill="white" text-anchor="middle">${topic.diagram}</svg>
 <div class="cycleTools" hidden><input aria-label="جای چرخه" id="cycleTime" data-cuts="[0.25,0.5,0.75]" type="range" min="0" max="400" value="50" dir="rtl"><div id="cycleSteps">${steps.map(step=>'<button>'+step+'</button>').join('')}</div></div></div><!--cycleExtras--></div>
 <div class="cycleText"><p>${id==='watch'?'چرخ سبز مثل تاب می‌ره و برمی‌گرده. اسمش «چرخ تعادل»ه. هر بار که از وسط رد می‌شه، بازوی سفید رو تکون می‌ده. توی ساعت این دو به هم می‌رسن. اینجا جدا کشیدیمشون تا هر دو رو ببینی.':lead}</p><strong>${topic.prompt}</strong>

 <p role="status" id="cycleNote">${id==='watch'?'با هر رفت یا برگشت چرخ سبز، چرخ زرد فقط یک قدم جلو می‌ره.':out[0]}</p><div id="measurement"></div><small>نمای ساده‌شده · زمان و اندازه‌ها واقعی نیستن.</small></div></section>
 ${id==='fridge'?studies():''}
 ${id==='watch'?watchRhythm():study}
 <section id="findStep" hidden data-target="${topic.target}"><h2><span class="pic" aria-hidden="true" style="background-position:100% 100%"></span>${id==='watch'?'هر صدا چند قدمه؟':'پیداش کن!'}</h2>
 <p>${topic.find}</p><div>${steps.map((step,index)=>'<button>'+(id==='watch'?(index+1).toLocaleString('fa')+' قدم':step)+'</button>').join(' ')}</div><p role="status"></p></section>
 ${id==='watch'?study+watchLabs():''}
 <section id="sequence"><details><summary>${icon}${topic.deep}</summary><p>${topic.note}</p><ol>${out.map(text=>'<li>'+text+'</li>').join('')}</ol></details>
 <details><summary><img class="workIcon" src="household.webp" alt="">با خانواده امتحان کن</summary><p>${topic.together}</p></details></section>
 ${question(topic)}
 ${id==='fridge'?history()+'<script defer src="fridge.js"></script>':''}
 ${id==='watch'?watchHistory()+'<script src="watch.js"></script>':''}
 <section id="continue"><a href="${topic.next}.html">${topic.link} ←</a></section></main>
 <script src="timeline.js"></script><script src="cycle.js"></script></html>`
}
