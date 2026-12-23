import {incidentLink} from './incident.js'
import {courses} from './challenges.js'
import {evaluateCode} from './run-code.js'

const element=id=>document.getElementById(id)
const language=t=>t.lang==='py'?'Python':'SQL'
const tag=i=>String(i+1).padStart(2,'0')
const render=value=>JSON.stringify(value)
const memory=new Map()
export const unitOf=(track,id)=>courses[track].findIndex(t=>t.ids.includes(id))
const anchor=t=>t.ids.at(-1)
const slot=(client,t)=>(client?.uid||'guest')+':'+anchor(t)
function read(client,t){
  try{
    const data=JSON.parse(client?.progress?client.lessons[anchor(t)]?.a4:client?.uid?null:localStorage.getItem('np.exercise.'+anchor(t)))
    return data?.v===1?data:{}
  }catch{return {}}
}
const solved=(client,t)=>read(client,t).ok===true
export const suggested=(client,track)=>Math.max(0,courses[track].findIndex(t=>!solved(client,t)))
export function resumeCode(client){
  let recent=null
  courses.forEach((list,track)=>list.forEach((t,index)=>{
    const r=read(client,t)
    if(!r.ok&&Number.isFinite(r.time)&&(!recent||recent.time<r.time)){
      recent={time:r.time,title:t.title,href:'#studio/'+track+'/'+index,lang:language(t)}
    }
  }))
  return recent
}
const book=(track,[id,page,label])=>`<a class="unitBook" href="#book/${track}/${id}/${id===2?page:'0?page='+page}"><span>${['','','Think Python','','','','Linux','Сети','Java'][id]} · ${id===2?'гл. '+(page+1):'стр. '+page}</span>${label} ↗</a>`
export function studioCard(client,track,icon){
  const i=suggested(client,track),t=courses[track][i]
  return `<div class="codeLaunch"><a href="#studio/${track}/${i}">${icon(2)}<div><small>${language(t)} · Проверка в браузере</small><b>${t.title}</b></div><strong>→</strong></a><a href="#path/${track}">Все задачи</a></div>`
}
function wrong(lessons,get,track,answers){
  const missed=[]
  for(const t of courses[track])for(const id of t.ids){
    const stored=answers(id,get(id))
    lessons[id].tasks.forEach((q,i)=>{
      const a=stored[i]
      if(!a?.submitted)return
      const norm=s=>String(s??'').toLowerCase().trim().replaceAll('ё','е')
      if(norm(q.choices.length?q.choices[a.index]:a.value)!==norm(q.answer))missed.push({id,i,q:q.q})
    })
  }
  return missed
}
export function pathView({root,track,tracks,lessons,get,done,esc,client,icon,answers}){
  const list=courses[track], count=list.filter(t=>solved(client,t)).length
  const missed=wrong(lessons,get,track,answers)
  const i=list.findIndex(t=>!t.ids.every(done)||!solved(client,t))
  const here=list[i],first=here?.ids.find(n=>!done(n))
  const action=!here?'#labs/'+track:first!==undefined?'#read/'+first:'#studio/'+track+'/'+i
  const label=!here?'Дополнительная практика':first!==undefined?lessons[first].title:here.title
  const skill=list.flatMap(t=>t.ids)
  root.innerHTML=`<section class="journey">
    <a class="trail" href="#track/${track}">← ${tracks[track][1]}</a>
    <h1>План курса</h1>
    <div class="trackTabs">${tracks.map(([name,,color],n)=>`<a href="#path/${n}" style="--tone:${color}" ${track===n?'aria-current="page"':''}>${icon(n)}${name}</a>`).join('')}</div>
    <div class="overview">
      <div class="scorePair"><span><b>${skill.filter(done).length}</b> / ${skill.length} уроков</span><span><b>${count}</b> / 4 задачи</span></div>
      <div class="milestones">${list.map(t=>`<i><u style="width:${100*(t.ids.filter(done).length+Number(solved(client,t)))/(t.ids.length+1)}%"></u></i>`).join('')}</div>
      <a class="nextUnit" href="${action}"><div><small>${!here?'Курс пройден':first!==undefined?'Следующий урок':'Задача по теме'}</small><strong>${esc(label)}</strong></div>${icon(12)}</a>
    </div>
    ${missed.length?`<details class="fixList" open><summary>Разобрать ошибки · ${missed.length}</summary>${missed.map(({id,i,q})=>`<a href="#read/${id}?question=${i}"><small>${esc(lessons[id].title)}</small>${esc(q)} →</a>`).join('')}</details>`:''}
    <div class="syllabus">${list.map((t,n)=>{
      const completed=t.ids.filter(done).length,ok=solved(client,t)
      return `<details class="unit" ${i===n?'open':''}><summary><span class="uNo">${tag(n)}</span><span>${t.title}<small>${language(t)} · ${completed}/${t.ids.length} уроков · ${ok?'Задача решена':t.tests.length+' проверки'}</small></span></summary>
        <div class="unitBody"><p>${t.concept}</p>
        ${t.ids.map(id=>`<a class="unitLesson" href="#read/${id}"><span>${done(id)?'✓':'○'}</span>${esc(lessons[id].title)}<small>${lessons[id].min} мин</small></a>`).join('')}
        ${book(track,t.reading)}
        <a class="main" href="#studio/${track}/${n}">${icon(2)} ${ok?'Повторить решение':'Решить задачу'}</a></div></details>`
    }).join('')}</div>
    ${incidentLink(client,track)}<div class="group"><button class="btn" data-do="quick">Мини-тест</button><a class="btn" href="#labs/${track}">Лаборатории</a><a class="btn" href="#sim/${track}">Тренажёр</a></div>
   </section>`
}

function guide(message){
 const hints=[
  [/IndentationError/,'Проверь отступы. Тело функции должно быть сдвинуто вправо на четыре пробела.'],
  [/SyntaxError/,'Проверь двоеточия, парные скобки и кавычки в отмеченной строке.'],
  [/NameError/,'Сверь имя переменной с параметрами функции. Не переименовывай solve.'],
  [/TypeError/,'Проверь типы аргументов. Для чисел в виде текста пригодится int().'],
  [/IndexError/,'Программа обратилась к элементу за границей списка. Проверь пустой список и последний индекс.'],
  [/ZeroDivisionError/,'Делитель равен нулю. Проверь его до деления.'],
  [/no such table|no such column/,'Сверь название таблицы или столбца со схемой. Строковые значения пиши в одинарных кавычках.'],
  [/syntax error|incomplete input/,'Проверь запятые и порядок частей запроса. Сначала SELECT и FROM, затем фильтр, группировка и сортировка.'],
  [/readonly/,'В упражнении можно только читать данные. Напиши SELECT.']
 ]
 return hints.find(([rx])=>rx.test(message))?.[1]||'Проверка остановлена. Исправь ошибку и запусти ещё раз.'
}
function table(rows,esc){
 if(!rows.length)return '<small>Нет строк</small>'
 return '<div class="dataScroll"><table>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v===null?'NULL':v)+'</td>').join('')+'</tr>').join('')+'</table></div>'
}
function example(t,i,esc){
 const [input,expected]=t.tests[i]
 const py=t.lang==='py'
 return `<div class="sampleData">${py?`<small>Вызов функции</small><code>solve(${input.map(x=>esc(render(x))).join(', ')})</code>`:Object.entries(input).map(([name,rows])=>{
   const cols=t.schema.split('TABLE '+name+' (')[1].split(')')[0].split(', ').map(c=>c.split(' ')[0])
   return '<small>'+name+'</small>'+table([cols,...rows],esc)
 }).join('')}<small>Ожидается</small>${py?'<code>'+esc(render(expected))+'</code>':table(expected,esc)}</div>`
}

export function studioView({root,track,index,tracks,lessons,done,esc,client,icon,toast}){
 const list=courses[track],t=list[index],py=t.lang==='py',saved=read(client,t)
 const key=slot(client,t),first=t.ids.find(id=>!done(id))??t.ids[0]
 const next=index<list.length-1?'#studio/'+track+'/'+(index+1):'#path/'+track
 let controller=null,disposed=false
 root.innerHTML=`<section class="studio">
   <div class="studioHeader"><a class="trail" href="#path/${track}">← План курса</a>
   <div class="unitTabs" aria-label="Задачи курса">${list.map((v,i)=>`<a href="#studio/${track}/${i}" aria-label="${v.title}" ${index===i?'aria-current="page"':''}>${solved(client,v)?'✓':tag(i)}</a>`).join('')}</div></div>
   <div class="studioGrid"><section class="brief">
     <small class="eyebrow">${tracks[track][0]} · ${language(t)} · ${index+1} из 4</small><h1>${t.title}</h1><p>${t.goal}</p>
     <details class="whyCode"><summary>Как это работает</summary><p>${t.concept}</p><a href="#read/${first}" class="accent">${esc(lessons[first].title)} →</a>${book(track,t.reading)}</details>
     ${py?'':'<code class="schema">'+esc(t.schema)+'</code>'}
     ${example(t,0,esc)}
   </section>
   <section class="bench">
     <div class="editorPanel">
       <div class="editorTitle"><b>${icon(2)} ${py?'solve.py':'query.sql'}</b><button id="undoCode">Сбросить</button></div>
       <textarea id="sourceCode" aria-label="Редактор кода" rows="${py?6:5}" maxlength="3500" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea>
       <div class="symbols">${(py?['    ',':','()','[]','""','==','+','-','*','/']:['SELECT ','FROM ','WHERE ','ORDER BY ','COUNT(*)','()',"''"]).map((s,i)=>`<button type="button" class="insertKey" data-ch="${esc(s)}">${py&&!i?'Отступ':esc(s)}</button>`).join('')}</div>
     </div>
     <div class="runRow"><button class="btn" id="execute">Пример</button><button class="main" id="verify">${icon(12)} Проверить все</button><button class="btn" hidden id="cancelRun">Остановить</button></div>
     <div id="checks" role="status" aria-live="polite"></div>
     <div class="storeCode"><button id="keepCode">Сохранить код</button><small id="codeSaved"></small></div>
     <small class="policy">${client?.progress?'Кнопки «Сохранить код» и «Проверить все» отправляют решение в твой аккаунт. Не вставляй ключи или личные данные.':client?.uid?'Синхронизация недоступна. Код останется в этой вкладке.':'Гостевые решения хранятся в этом браузере.'} ${py?'Здесь работает MicroPython. Верни результат через return.':'Здесь работает SQLite. У каждого теста своя временная база.'}</small>
     <details class="hintCode"><summary>Подсказка</summary><p>${t.hint}</p></details>
     <details class="hintCode" id="solution"><summary>Разобрать решение</summary><pre>${esc(t.solution)}</pre><p>${t.concept}</p><button class="btn" id="trySolution">Запустить разбор</button></details>
     <a class="trail nextExercise" href="${next}">${index<3?'Следующая задача':'Вернуться к плану'} →</a>
   </section></div></section>`
 const src=element('sourceCode'),result=element('checks'),state=element('codeSaved')
 src.value=memory.get(key)??(typeof saved.code==='string'?saved.code:t.starter)
 src.rows=Math.min(14,Math.max(5,src.value.split('\n').length+1))
 state.textContent=saved.ok?'Задача решена':saved.code?'Решение восстановлено':''
 function update(){
    memory.set(key,src.value)
    result.replaceChildren()
    state.textContent='Есть изменения'
    const lines=src.value.split('\n').length
    src.rows=Math.min(14,Math.max(5,lines+1))
 }
 src.oninput=update
 function insert(s){
   const start=src.selectionStart,end=src.selectionEnd
   src.setRangeText(s,start,end,'end')
   if(['()','[]','""',"''"].includes(s))src.setSelectionRange(start+1,start+1)
   src.focus({preventScroll:true});update()
 }
 root.querySelectorAll('.insertKey').forEach(b=>{
    b.onpointerdown=e=>e.preventDefault()
    b.onclick=()=>insert(b.dataset.ch)
 })
 src.onkeydown=e=>{
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();execute(true);return}
  if(e.key==='Tab'&&!e.shiftKey&&py&&!src.readOnly){e.preventDefault();insert('    ')}
  if(e.key==='Enter'&&py&&!src.readOnly){
    const line=src.value.slice(0,src.selectionStart).split('\n').at(-1)
    e.preventDefault();insert('\n'+line.match(/^ */)[0]+(line.trimEnd().endsWith(':')?'    ':''))
  }
 }
 let prior
 element('undoCode').onclick=()=>{
   const b=element('undoCode')
   if(prior!==undefined&&src.value===t.starter){src.value=prior;prior=undefined;b.textContent='Сбросить'}
   else{prior=src.value;src.value=t.starter;b.textContent='Отменить сброс'}
   update()
 }
 async function keep(ok=false){
    const code=src.value
    const data={v:1,ok:ok||saved.ok===true,time:Date.now(),code}
    memory.set(key,code)
    let tooLong=false
    try{
      if(client?.progress){
        if(JSON.stringify(data).length>600){
          if(!ok){state.textContent='Сократи код для сохранения в аккаунте.';return}
          delete data.code;tooLong=true
        }
        const id=anchor(t),a4=JSON.stringify(data)
        state.textContent='Сохраняю…'
        await client.progress('l'+id,{a4})
        const entry=client.lessons[id]??={}
        entry.a4=a4
        entry.touched=Date.now()
      }else if(!client?.uid)localStorage.setItem('np.exercise.'+anchor(t),JSON.stringify(data))
      else return
      Object.assign(saved,data)
      if(!tooLong&&memory.get(key)===code)memory.delete(key)
      if(disposed)return
      if(data.ok)root.querySelector('.unitTabs [aria-current]').textContent='✓'
      if(src.value===code)state.textContent=tooLong?'Сохранён только результат. Код слишком длинный.':client?.progress?'Сохранено в аккаунте':'Сохранено в браузере'
    }catch{if(!disposed)state.textContent='Не удалось сохранить. Повтори позже.'}
 }
 element('keepCode').onclick=()=>keep()
 if(client?.uid&&!client.progress)element('keepCode').disabled=true
 function busy(active){
   src.readOnly=active
   for(const id of ['execute','verify','trySolution','undoCode'])element(id).disabled=active
   for(const k of root.querySelectorAll('.insertKey'))k.disabled=active
   element('cancelRun').hidden=!active
   element('execute').hidden=active
 }
 function display(html,kind){
   result.dataset.kind=kind
   result.innerHTML=html
   if(innerWidth<=760&&result.getBoundingClientRect().bottom>innerHeight-94)result.scrollIntoView({block:'center'})
 }
 async function execute(all,solution=false){
   if(controller||disposed)return
   controller=new AbortController()
   busy(true)
   result.textContent='Запускаю '+language(t)+'…'
   try{
     const r=await evaluateCode(t,solution?t.solution:src.value,all,controller.signal)
     if(disposed)return
     const printed=r.output?'<small>Вывод программы</small><pre>'+esc(r.output)+'</pre>':''
     const label=solution?'Разбор · ':''
     if(r.error){
       display('<b>'+guide(r.error)+'</b><pre>'+esc(r.error)+'</pre>'+printed,'bad')
     }else{
       const fail=r.rows.findIndex(x=>!x.ok)
       const count=r.rows.filter(x=>x.ok).length
       const dots='<div class="testMarks">'+r.rows.map((x,i)=>'<span class="'+(x.ok?'ok':'wrong')+'">'+(i+1)+(x.ok?' ✓':' ×')+'</span>').join('')+'</div>'
       const idx=fail===-1?0:fail
       const output=py?'<code>'+esc(render(r.rows[idx].actual))+'</code>':table(r.rows[idx].actual,esc)
       if(fail!==-1){
          display('<b>'+label+'Пройдено '+count+' из '+r.rows.length+'</b>'+dots+'<p>Проверка '+(idx+1)+'. Сравни результат с образцом.</p>'+example(t,idx,esc)+'<small>Получилось</small>'+output+printed,'bad')
       }else if(!all)display('<b>Пример совпал</b>'+output+printed+'<p>Проверь решение на остальных данных.</p>','good')
       else display('<b>'+label+count+' из '+count+' пройдено</b>'+dots+printed+(solution?'<p>Теперь реши самостоятельно. Код в редакторе не изменился.</p>':'<a class="accent" href="'+next+'">'+(index===3?'К плану курса':'Следующая задача')+' →</a>'),'good')
       if(all&&!solution)void keep(fail===-1)
     }
     if(solution)result.scrollIntoView({block:'center'})
   }catch(e){if(!disposed)display(esc(e.message),'bad')}
   finally{controller=null;if(!disposed)busy(false)}
 }
 element('execute').onclick=()=>execute(false)
 element('verify').onclick=()=>execute(true)
 element('trySolution').onclick=()=>execute(true,true)
 element('cancelRun').onclick=()=>controller?.abort()
 return ()=>{disposed=true;controller?.abort()}
}
