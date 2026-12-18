import {topics} from './catalog.mjs'
const icon=(path,cls='')=>'<svg aria-hidden="true" class="'+cls+'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
const mark='<svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor">'+[0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 16 16)" d="M9 2h13l-6 10H3z"/>').join('')+'</svg>'
const mode='<button id="mode" aria-label="تغییر روشنایی">'+icon('M20.7 14.2A9 9 0 0 1 9.8 3.3 9 9 0 1 0 20.7 14.2Z','moon')+icon('M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5','sun')+'</button>'
export function frame(html,file){
 const admin=file==='admin.html',landing=file==='index.html'
 const home=admin?'http://127.0.0.1:4173/':'index.html'
 const brand='<a class="brand" href="'+home+'">'+mark+'چگونش</a>'
 const links=admin?'<span class="barTag">مدیریت محتوا</span>':'<nav id="links" class="barLinks" aria-label="منوی اصلی"><a href="index.html" '+(landing?'aria-current="page"':'')+'>خانه</a><a href="index.html#explore">دانشنامه</a><a href="camera.html#inside" '+(file==='camera.html'?'aria-current="page"':'')+'>دوربین سه‌بعدی</a><a href="lens.html" '+(file==='lens.html'?'aria-current="page"':'')+'>کارگاه لنز</a><a href="index.html#families">خانواده و مدرسه</a></nav>'
 const tools=admin?'<a href="'+home+'" target="_blank" rel="noopener">دیدن سایت ↗</a>'+mode+'<button id="logout" hidden>خروج</button>':'<a href="index.html#tree">'+icon('M12 22v-8C12 6 16 4 22 4c0 6-3 10-10 10M12 17C5 17 2 14 2 8c6 0 10 2 10 9')+'درخت من'+'<b id="count" data-ids=\''+JSON.stringify(topics.map(t=>t.id))+'\'>۰</b>'+'</a>'+mode+'<button id="menu" aria-label="فهرست" aria-expanded="false" aria-controls="links">'+icon('M3 6h18M3 12h18M3 18h18')+'</button>'
 const account=admin?'':'<button hidden id="account" aria-haspopup="dialog">'+icon('M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0M5 21v-2a7 5 0 0 1 14 0v2Z')+'<span>ورود</span></button>'
 const header='<header class="bar" id="top"><div class="barInner">'+brand+links+'<div class="barTools">'+account+tools+'</div></div></header>'
 const footer='<footer class="foot"><div class="footInner">'+brand+'<div class="footLinks">'+(admin?'<a href="'+home+'" target="_blank" rel="noopener">بازگشت به دانشنامه ↗</a>':'<a href="camera.html#stories">تاریخ عکاسی</a><a href="camera.html#world">نقشهٔ مواد</a><a href="lens.html#factory">کارگاه لنز</a>')+'<a href="#top">بالای صفحه ↑</a></div><small>'+(admin?'پنل محلی · بررسی پیشنهادها':'دانشنامهٔ تعاملی چگونش')+'</small></div></footer>'
 return html.replace('<title>','<script src="theme.js"></script><link rel="stylesheet" href="shell.css"><title>').replace(/<header>.*?<\/header>/,header).replace('</html>',footer+'</html>')
}
