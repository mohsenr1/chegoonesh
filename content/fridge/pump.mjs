export function pump(angle){
 const radians=angle*Math.PI/180
 const offset=36*Math.sin(radians)
 const pin=226-36*Math.cos(radians)
 const wrist=pin-Math.sqrt(112**2-offset**2)
 const gap=wrist-70
 const down=angle<180
 const pressure=down?Math.max(1,3*(8/gap)**1.2):Math.min(3,(80/gap)**1.2)
 const intake=down&&pressure===1
 const exhaust=!down&&pressure===3&&angle<360
 const stage=intake?1:exhaust?3:down||angle===360?0:2
 const color=['#d6adc6','#66d5f4','#ffb270','#ff815c'][stage]
 const label=['بخار باقی‌مونده جا باز می‌کنه','ورود بخار کم‌فشار','فشردن با دو شیر بسته','خروج بخار پرفشار'][stage]
 const fa=value=>value.toLocaleString('fa-IR',{maximumFractionDigits:2})
 return {stage,gap,pressure,offset,pin,wrist,label,art:`
 <path d="M18 28H128V60M192 60V28H302" fill="none" stroke="#7292ab" stroke-width="16"/>
 <path d="M18 28H128V60M192 60V28H302" fill="none" stroke="#182f47" stroke-width="10"/>
 <path d="M106 166V56H119M137 56H183M201 56H214V166" stroke="#a9bbcd" stroke-width="8" fill="none"/>
 <rect x="110" y="60" width="100" height="${gap}" fill="${color}"/>
 <path d="M117 60l22 ${intake?12:0}M203 54l-22 ${exhaust?-12:0}" stroke="#ffe475" stroke-width="5"/>
 <path d="${intake?'M64 21l14 7-14 7Z':exhaust?'M247 21l14 7-14 7Z':''}" fill="white"/>
 <circle cx="160" cy="226" r="45" fill="#365671" stroke="#6a8ea9" stroke-width="4"/>
 <path d="M160 226L${160+offset} ${pin}" stroke="#ffa638" stroke-width="21" stroke-linecap="round"/>
 <rect x="110" y="${wrist-10}" width="100" height="24" rx="3" fill="#c8dae8"/>
 <path d="M160 ${wrist}L${160+offset} ${pin}" stroke="#7295af" stroke-width="14" stroke-linecap="round"/>
 <circle cx="160" cy="${wrist}" r="6"/><circle cx="${160+offset}" cy="${pin}" r="6"/>
 <rect x="40" y="83" width="22" height="96" fill="#405974"/>
 <rect x="40" y="${179-pressure*32}" width="22" height="${pressure*32}" fill="${color}"/>
 <text x="51" y="201">${fa(pressure)}×</text><text x="51" y="222">فشار</text>
 <text x="53" y="58">ورود</text><text x="268" y="58">خروج</text>
 <text x="264" y="${wrist+6}">پیستون</text><text x="264" y="232">محور</text>
 <text x="160" y="297">${label}</text>`}
}
