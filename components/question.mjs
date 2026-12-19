export function question(t){
 return `<section class="mission" id="quiz" data-challenge="${t.id}" data-solution="${t.answer}" data-hint="${t.hint||''}"><small>چالش برگ دانایی</small><h2>${t.steps?'<img class="workIcon" src="'+t.id+'.webp" alt="">':''}${t.quiz}</h2>${t.illustration||''}<div hidden class="responses">${t.options.map(o=>'<button>'+o+'</button>').join(' ')}</div><p role="status"></p><p class="reason" hidden>${t.why}</p><a href="index.html#tree">درخت من ←</a><noscript>${t.why}</noscript></section>`
}
