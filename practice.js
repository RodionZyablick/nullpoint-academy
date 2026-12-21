// A private, in-memory revision session. Only public course questions appear here.
export function startPractice({lessons, open, head, escape, color, course}){
 const shuffled = items => {
  const a = [...items]
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
 }
 const pool = shuffled(lessons.filter(l=>!l.extra)).flatMap(l=>{
  const q=shuffled(l.tasks.filter(x=>x.choices.length>1&&x.choices.includes(x.answer)))[0]
  return q?[{lesson:l,...q}]:[]
 })
 let questions=pool.slice(0,5),at=0,missed=[]
 const dialog=document.querySelector('#modal')
 const find=s=>dialog.querySelector(s)
 function draw(){
  const total=questions.length,q=questions[at]
  const top=head('Мини-тест')+'<div class="recap" style="--a:'+color+'"><small>'+escape(course)+'</small>'
  if(!q){
   open(top+`<h3>${total-missed.length} из ${total} верно</h3>`+
    (missed.length?`<p>Повтори эти темы</p>${missed.map(q=>`<a class="choice" href="#read/${q.lesson.id}">${escape(q.lesson.title)} ↗</a>`).join('')}<button class="main" id="again">Повторить ошибки</button>`:'<p>Все ответы верны. Можно перейти к практике.</p><button class="main" data-do="close">Готово</button>')+'</div>')
   if(missed.length)find('#again').onclick=()=>{questions=shuffled(missed);at=0;missed=[];draw()}
   return
  }
  open(top+`<div class="dots" aria-label="Вопрос ${at+1} из ${total}">${questions.map((v,i)=>'<i class="'+(i<at?(missed.includes(v)?'wrong':'passed'):i===at?'current':'')+'"></i>').join('')}</div>
   <strong>${escape(q.q)}</strong><div id="answers"></div><div role="status" id="reason"></div><button id="advance" class="main" hidden>${at+1===total?'Показать результат':'Следующий вопрос'}</button></div>`)
  const choices=shuffled(q.choices), next=find('#advance')
  choices.forEach((val,i)=>{
   const b=document.createElement('button')
   b.className='choice'
   b.innerHTML='<span>'+(i+1)+'</span>'+escape(val)
   b.onclick=()=>{
    if(!next.hidden)return
    const ok=val===q.answer
    if(!ok)missed.push(q)
    find('#answers').querySelectorAll('button').forEach((el,j)=>{el.disabled=true;if(choices[j]===q.answer)el.classList.add('right')})
    if(!ok)b.classList.add('wrong')
    find('#reason').textContent=(ok?'Верно. ':'Правильный ответ — '+q.answer+'. ')+q.why
    next.hidden=false
    next.focus()
   }
   find('#answers').append(b)
  })
  next.onclick=()=>{at++;draw()}
  find('#answers button')?.focus({preventScroll:true})
  dialog.parentElement.scrollTop=0
 }
 draw()
}
