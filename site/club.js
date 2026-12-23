(()=>{
 const get=id=>document.getElementById(id)
 const fa=value=>value.toLocaleString('fa')
 const rounds=JSON.parse(get('rounds').textContent)
 const play=get('playRound'),round=get('round'),choices=get('choices')
 const names=['آبی','نارنجی']
 let deck,points,number,firstPick
 function score(){
   get('blue').textContent=fa(points[0])
   get('orange').textContent=fa(points[1])
 }
 function next(label,action){
   play.hidden=false
   play.textContent=label
   play.onclick=action
 }
 function start(){
   points=[0,0]
   number=0
   const pool=rounds.slice(1)
   deck=[rounds[0]]
   while(deck.length<3)deck.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
   score()
   ask(0)
 }
 function ask(team){
   const card=deck[number]
   play.hidden=true
   const art=document.querySelector('[data-topic="'+card.id+'"] .picture').cloneNode(true)
   round.replaceChildren(art,'دور '+fa(number+1)+' از ۳ · نوبت تیم '+names[team]+' — '+card.quiz)
   choices.replaceChildren(...card.options.map((label,index)=>{
     const choice=document.createElement('button')
     choice.textContent=label
     choice.onclick=()=>{
       choices.replaceChildren()
       if(team===0){
         firstPick=index
         round.textContent='نوبت تیم نارنجیه. دستگاه رو به نفر بعدی بده.'
         next('آماده‌ام',()=>ask(1))
       }else reveal(index)
       round.focus()
     }
     return choice
   }))
   round.focus()
 }
 function reveal(secondPick){
   const card=deck[number]
   const results=[firstPick,secondPick].map((pick,index)=>{
     const correct=pick===card.answer
     if(correct)points[index]++
     return names[index]+(correct?' ✓':' ✗')
   })
   score()
   const link=document.createElement('a')
   link.href=window.lessonURL(card.id)
   link.textContent='آزمایش این سؤال ←'
   round.replaceChildren(results.join('　')+'؛ پاسخ: '+card.options[card.answer]+'؛ '+card.why+' ',link)
   number++
   if(number<deck.length)next('دور بعد',()=>ask(0))
   else{
     const verdict=document.createElement('strong')
     verdict.textContent=points[0]===points[1]?'بازی مساوی شد!':'تیم '+names[Number(points[1]>points[0])]+' برنده شد!'
     round.append(verdict)
     next('دوباره بازی کنیم',start)
   }
 }
 get('arena').hidden=false
 play.onclick=start

 const messages=['چه سؤال خوبی پرسیدی!','کنار تو یاد گرفتن شیرین‌تره!','دوباره امتحان کردی و تسلیم نشدی!']
 const wishes=[...get('wishes').children]
 wishes.forEach((button,index)=>button.onclick=()=>{
   wishes.forEach(item=>item.setAttribute('aria-pressed',item===button))
   document.querySelector('#postcard strong').textContent=messages[index]
 })
 get('wishes').hidden=get('printGift').hidden=false
 get('printGift').onclick=()=>window.print()

 const offers=get('offers'),confirm=get('confirmDemo'),undo=get('undoDemo')
 const ledger=[]
 let balance=0,pending
 function render(note){
   pending=null
   confirm.hidden=true
   offers.hidden=false
   undo.hidden=!ledger.length
   get('balance').textContent='اعتبار فرضی خانواده: '+fa(balance)+' واحد'
   get('receipt').textContent=note
   get('transactions').replaceChildren(...ledger.map(entry=>{
     const item=document.createElement('li')
     item.textContent=entry.title+' · مانده: '+fa(entry.after)
     return item
   }))
 }
 for(const button of offers.children)button.onclick=()=>{
   const after=balance-Number(button.dataset.cost)
   if(after<0){render('اعتبار کافی نیست. اول اعتبار فرضی بخرین.');return}
   pending={title:button.textContent,before:balance,after}
   offers.hidden=undo.hidden=true
   confirm.hidden=false
   get('receipt').textContent=pending.title+'؛ مانده پس از تأیید: '+fa(after)+' واحد'
   confirm.lastElementChild.focus()
 }
 confirm.firstElementChild.onclick=()=>{
   if(!pending)return
   ledger.push(pending)
   balance=pending.after
   render('تراکنش فرضی ثبت شد.')
   undo.focus()
 }
 confirm.lastElementChild.onclick=()=>{
   render('تراکنش لغو شد.')
   offers.firstElementChild.focus()
 }
 undo.onclick=()=>{
   balance=ledger.pop().before
   render('ماندهٔ قبلی برگشت.')
   if(undo.hidden)offers.firstElementChild.focus()
 }
 get('familyDemo').hidden=false
})()
