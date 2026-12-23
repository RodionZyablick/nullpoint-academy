// Only public question IDs and choice indexes are synced.
export function startPractice({client,track,lessons, open, head, escape, color, course}){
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
 const key='q'+track
 let picks=[],restoring=false
 const remember=()=>{
   if(!client?.record||restoring)return
   const ids=questions.map(q=>[q.lesson.id,q.lesson.tasks.findIndex(t=>t.q===q.q)])
   client.record(key,{ids,picks:[...picks],at}).catch(()=>{})
 }
 const recovered=client?.sessions?.[key]?.value
 if(recovered&&Array.isArray(recovered.ids)&&recovered.ids.length>0&&recovered.ids.length<=5&&Array.isArray(recovered.picks)&&Number.isInteger(recovered.at)&&recovered.at>=0&&recovered.at<=recovered.ids.length){
   const group=recovered.ids.map(pair=>{
     if(!Array.isArray(pair))return
     const lesson=lessons.find(l=>!l.extra&&l.id===pair[0])
     const task=lesson?.tasks[pair[1]]
     return task?.choices?.length?{lesson,...task}:null
   })
   if(group.every(Boolean)){
     questions=group;at=recovered.at;picks=recovered.picks.slice(0,group.length)
     missed=questions.slice(0,at).filter((q,i)=>q.choices[picks[i]]!==q.answer)
   }
 }
 const dialog=document.querySelector('#modal')
 const indicate=()=>{
   if(!client?.progress)return
   find('.recap').insertAdjacentHTML('beforeend','<small data-sync role="status"></small>')
   window.dispatchEvent(new Event('np-sync'))
 }
 const find=s=>dialog.querySelector(s)
 function draw(){
  const total=questions.length,q=questions[at]
  const top=head('Мини-тест')+'<div class="recap" style="--a:'+color+'"><small>'+escape(course)+'</small>'
  if(!q){
   open(top+`<h3>${total-missed.length} из ${total} верно</h3>`+
    (missed.length?`<p>Повтори эти темы</p>${missed.map(q=>`<a class="choice" href="#read/${q.lesson.id}?question=${q.lesson.tasks.findIndex(t=>t.q===q.q)}">${escape(q.lesson.title)} ↗</a>`).join('')}<button class="main" id="again">Повторить ошибки</button>`:'<p>Все ответы верны. Можно перейти к практике.</p><button class="main" data-do="close">Готово</button>')+'<button class="btn" id="fresh">Новый тест</button></div>')
   indicate()
   find('#fresh').onclick=()=>{questions=pool.slice(0,5);picks=[];at=0;missed=[];remember();draw()}
   if(missed.length)find('#again').onclick=()=>{questions=shuffled(missed);picks=[];at=0;missed=[];remember();draw()}
   return
  }
  open(top+`<div class="dots" aria-label="Вопрос ${at+1} из ${total}">${questions.map((v,i)=>'<i class="'+(i<at?(missed.includes(v)?'wrong':'passed'):i===at?'current':'')+'"></i>').join('')}</div>
   <strong>${escape(q.q)}</strong><div id="answers"></div><div role="status" id="reason"></div><button id="advance" class="main" hidden>${at+1===total?'Показать результат':'Следующий вопрос'}</button></div>`)
  indicate()
  const choices=shuffled(q.choices), next=find('#advance')
  choices.forEach((val,i)=>{
   const b=document.createElement('button')
   b.className='choice'
   b.innerHTML='<span>'+(i+1)+'</span>'+escape(val)
   b.onclick=()=>{
    if(!next.hidden)return
    const ok=val===q.answer
    picks[at]=q.choices.indexOf(val)
    remember()
    if(!ok)missed.push(q)
    find('#answers').querySelectorAll('button').forEach((el,j)=>{el.disabled=true;if(choices[j]===q.answer)el.classList.add('right')})
    if(!ok)b.classList.add('wrong')
    find('#reason').textContent=(ok?'Верно. ':'Правильный ответ — '+q.answer+'. ')+q.why
    next.hidden=false
    if(!restoring)next.focus()
   }
   find('#answers').append(b)
  })
  next.onclick=()=>{at++;remember();draw()}
  if(Number.isInteger(picks[at])&&q.choices[picks[at]]!==undefined){
   restoring=true
   find('#answers').children[choices.indexOf(q.choices[picks[at]])]?.click()
   restoring=false
  }
  find('#answers button')?.focus({preventScroll:true})
  dialog.parentElement.scrollTop=0
 }
 draw()
}
