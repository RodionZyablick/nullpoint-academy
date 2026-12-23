// A fictional shift. Each step contributes one decision to the end-of-shift debrief.
const steps=[
 {track:1,id:50,title:'Покупатели долго ждут',
 brief:'В 14:05 магазин получил первые жалобы. Страница подтверждения заказа открывается около двух секунд. Вот замер одного и того же запроса до и после обновления.',
 rows:[['Этап','13:55','14:05'],['Поиск DNS','9 мс','10 мс'],['Соединение и TLS','54 мс','56 мс'],['Ожидание ответа','180 мс','1 930 мс'],['Загрузка данных','12 мс','10 мс']],
 question:'Какой этап объясняет почти всю прибавку времени?',
 picks:['Соединение и TLS','Ожидание первого байта ответа','Получение тела ответа'],answer:1,
 why:'Ожидание выросло на 1 750 мс. Суммарное время остальных этапов изменилось всего на 1 мс. Теперь стоит сравнить измерение из браузера с журналами сервера.'},
 {track:3,id:9,title:'Один заказ, три записи',
 brief:'На сервере одна покупка получила номер запроса Q7. В том же журнале есть события других покупателей. Время указано в одной зоне.',
 rows:[['Время','ID','Событие'],['14:05:01.000','Q7','Принят заказ'],['14:05:01.090','Q8','Принят заказ'],['14:05:01.110','Q7','В очереди'],['14:05:02.810','Q7','В работе'],['14:05:02.930','Q7','Ответ отправлен']],
 question:'Сколько заказ Q7 ждал свободного обработчика?',
 picks:['1 930 мс','120 мс','1 700 мс'],answer:2,
 why:'От 01.110 до 02.810 прошло 1,700 секунды. Общие 1 930 мс включают ещё 110 мс до очереди и 120 мс обработки. Строка Q8 к этому заказу не относится.'},
 {track:2,id:84,title:'Проверь счётчик',
 brief:'Отчёт утверждает, что за минуту в очередь попал только один заказ. Проверим логику на маленькой выборке. Каждая строка относится к отдельному заказу.',
 code:'counts = {}\nfor event in ["wait", "ok", "wait"]:\n    counts[event] = 1',
 question:'Какую строку поставить внутри цикла, чтобы получить два wait и один ok?',
 picks:['counts[event] = counts.get(event, 0) + 1','counts[event] = len(event)','counts[event] = counts.get(event, 1) + 1'],answer:0,
 why:'Прямое присваивание единицы стирало старое значение. Для первого появления берём ноль и прибавляем единицу. Старт с единицы завысит каждый счётчик на один.'},
 {track:4,id:55,title:'Повторные заказы',
 brief:'Клиент ждёт не дольше полутора секунд. Если ответа нет, он повторяет отправку. В журнале две попытки одной покупки с одинаковым идентификатором операции.',
 rows:[['Время','Операция','Результат'],['14:05:01.000','A17','Отправлено'],['14:05:02.500','A17','Повтор'],['14:05:02.930','A17','Создано № 81'],['14:05:04.410','A17','Создано № 82']],
 question:'Что предотвратит создание второго заказа при повторе той же покупки?',
 picks:['Запретить одному клиенту покупать дважды в день','Атомарно сохранять уникальный ключ операции в рамках клиента и возвращать прежний результат при повторе','Удвоить время ожидания на телефоне'],answer:1,
 why:'Первый запрос успел создать заказ, хотя клиент уже отправил повтор. Серверу нужен устойчивый ключ покупки. Нужна и проверка, что повтор с тем же ключом содержит те же данные.'},
 {track:0,id:29,title:'Передай данные коллеге',
 brief:'Инженер проверяет работу очереди. Ему нужны номер операции, интервалы и статус. В исходной выгрузке ещё есть телефон, адрес, имя и сессионный идентификатор.',
 rows:[['Поле','Пример'],['operation','A17'],['queue_ms','1700'],['result','created'],['контактные данные','скрыты']],
 question:'Какую выборку передать для разбора времени ожидания?',
 picks:['Все поля за сутки, удалив только имя','Снимок экрана с полной карточкой заказа','Только нужные события, технические интервалы, статус и обезличенный номер операции'],answer:2,
 why:'Для сравнения повторов достаточно связать события одной операции. Контакты и данные входа в отчёт не входят. Доступ к отчёту ограничивают участниками разбора.'},
 {track:5,id:99,title:'Проверь восстановление',
 brief:'Команда вернула прежнее число обработчиков и выпустила исправление повторной отправки. Критерии приёмки за 15 минут при прежней нагрузке — 95% ответов быстрее 400 мс, отсутствие новых дублей и очередь меньше десяти заказов в конце окна.',
 rows:[['Показатель','До','После'],['Запросов/с','80','80'],['95-й процентиль','2 150 мс','320 мс'],['Очередь в конце','113','4'],['Новых дублей','17','1']],
 question:'Можно ли завершить разбор по этим критериям?',
 picks:['Пока нет. Найти причину оставшегося дубля и повторить проверку','Да, задержка уложилась в порог','Да, объём очереди стал меньше десяти'],answer:0,
 why:'Скорость и очередь укладываются в нормативы. Один новый дубль всё ещё нарушает условие приёмки. Отдельно нужно сверить уже созданные заказы и убедиться, что с покупателей не списали деньги дважды.'}
]
function readCase(client){
 try{
   const value=JSON.parse(client?.progress?client.lessons[99]?.a3:client?.uid?null:localStorage.getItem('np.shift'))
   if(value?.v===1&&Array.isArray(value.picks)&&value.picks.every(n=>Number.isInteger(n)&&n>=0&&n<=2)&&Number.isInteger(value.at)&&value.at>=0&&value.at<=6&&[value.at,value.at+1].includes(value.picks.length)&&value.picks.length<=6)return value
 }catch{}
 return {v:1,picks:[],at:0}
}
export function incidentLink(client,track){
 const state=readCase(client)
 const label=state.at===6?'Мой разбор':state.picks.length?'Продолжить · '+(state.at+1)+'/6':'Начать · 6 этапов'
 return `<a class="incidentLink" href="#shift/${track}"><div><small>Сквозная задача</small><b>Почему заказы дублируются?</b></div><span>${label} →</span></a>`
}
export function incident({root,track,tracks,client,lessons,esc}){
 const state=readCase(client)
 const save=()=>{
   state.time=Date.now()
   const a3=JSON.stringify(state)
   if(client?.progress){
      const row=client.lessons[99]??={}
      row.a3=a3
      client.progress('l99',{a3}).catch(()=>{})
   }else if(!client?.uid)try{localStorage.setItem('np.shift',a3)}catch{}
 }
 const chart=`<figure class="delayGraph"><figcaption>Ожидание ответа <span>мс</span></figcaption><svg viewBox="0 0 340 104" role="img" aria-label="Ожидание ответа выросло с 180 до 1930 миллисекунд">
 <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".27"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
 <path d="M4 14H336 M4 49H336 M4 83H336" stroke="#344456" stroke-dasharray="3 5"/>
 <path d="M4 77L37 78L70 76L103 77L136 74L168 55L201 35L234 27L267 28L300 19L336 15V84H4Z" fill="url(#areaFill)"/>
 <path d="M4 77L37 78L70 76L103 77L136 74L168 55L201 35L234 27L267 28L300 19L336 15" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" fill="none"/>
 <g fill="currentColor" font-size="11" font-weight="bold"><circle cx="4" cy="77" r="3"/><circle cx="336" cy="15" r="3"/><text x="4" y="65">180</text><text x="298" y="11">1 930</text></g>
 <g fill="#aab8c9" font-size="11"><text x="4" y="101">13:55</text><text x="152" y="101">14:00</text><text x="305" y="101">14:05</text></g></svg></figure>`
 function draw(){
  const i=state.at,s=steps[i],answered=state.picks[i]!==undefined
  const header=`<div class="studioHeader"><a class="trail" href="#labs/${track}">← Практика</a>${client?.progress?'<small data-sync></small>':'<small>Учебный магазин</small>'}</div>
   <div class="shiftLine">${steps.map((v,j)=>`<span class="${i===j?'stepHere':state.picks[j]===undefined?'':state.picks[j]===v.answer?'correct':'mistake'}"></span>`).join('')}</div>`
  if(!s){
   const failed=steps.filter((v,n)=>v.answer!==state.picks[n])
   root.innerHTML=`<section class="shift">${header}<small>Итог дежурства</small><h1>${6-failed.length} из 6 решений верны</h1>
    <p>Заказ ждал обработчика 1,7 секунды. Клиент уже через 1,5 секунды отправил повтор. Сервер создал два заказа. После исправления задержка снизилась, но в контрольном окне остался один дубль.</p>
    <h3>${failed.length?'Что повторить':'Закрепи результат'}</h3>
    ${failed.length?failed.map(v=>`<a class="unitLesson" href="#read/${v.id}"><span>${tracks[v.track][0]}</span>${esc(lessons[v.id].title)}<small>→</small></a>`).join(''):'<a class="unitLesson" href="#studio/5/3">Проверь метрики восстановления с помощью SQL →</a>'}
    <h3>Твои решения</h3>${steps.map((v,n)=>`<details class="hintCode"><summary>${v.answer===state.picks[n]?'✓':'×'} ${v.title}</summary><p>${esc(v.picks[state.picks[n]])}</p><p>${v.why}</p></details>`).join('')}
    <button class="btn" id="restartCase">Пройти заново</button></section>`
    element('restartCase').onclick=()=>{state.at=0;state.picks=[];save();draw();scrollTo(0,0)}
  }else{
   root.innerHTML=`<section class="shift" style="--a:${tracks[s.track][2]}">${header}<small>Этап ${i+1} из 6 · ${tracks[s.track][1]}</small>
     <h1>${s.title}</h1><p>${s.brief}</p>${i===0?chart:''}
     ${s.code?'<pre>'+esc(s.code)+'</pre>':'<div class="dataScroll"><table>'+s.rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table></div>'}
     <h3>${s.question}</h3>
     ${s.picks.map((a,n)=>`<button class="choice" data-pick="${n}" ${answered?'disabled':''}>${answered&&n===s.answer?'✓ ':answered&&n===state.picks[i]?'× ':''}${esc(a)}</button>`).join('')}
     ${answered?`<section class="decision" role="status"><b>${s.answer===state.picks[i]?'Верно':'Разберём ошибку'}</b><p>${s.why}</p><button id="nextDecision" class="main">${i===5?'Мой разбор':'Следующий этап'} →</button></section>`:''}
    </section>`
   root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
     if(answered)return
     state.picks[i]=Number(b.dataset.pick);save();draw()
     element('nextDecision').focus({preventScroll:true})
     root.querySelector('.decision').scrollIntoView({block:'center'})
   })
   if(answered)element('nextDecision').onclick=()=>{state.at++;save();draw();scrollTo(0,0)}
  }
  window.dispatchEvent(new Event('np-sync'))
 }
 const element=id=>document.getElementById(id)
 draw()
}
