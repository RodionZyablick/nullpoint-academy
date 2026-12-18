import {books,picks,goals} from './books.js'
import {visual} from './art.js'
import {tracks,labs,labNames} from './tracks.js'
import {privateMode,base,portal,courses,sources} from './data.js'
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),modal=$('#modal'),legacy=base+'classic.html#'
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths=[
'M12 2 3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6',
'M9 3h6v5H9z M2 16h7v5H2z M15 16h7v5h-7z M12 8v4M5 16v-4h14v4',
'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 5l9 5',
'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
'M8 2h8M10 2v7L3 20q0 2 2 2h14q2 0 2-2L14 9V2M7 14h10',
'M12 6q-4-3-10-2v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15',
'M5 3h14v19l-7-5-7 5z',
'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
'M5 3l15 9-15 9z',
'M3 12l6 6L21 5',
'M5 5l14 14M5 19 19 5',
'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20M12 6v6l4 2',
'M3 7h18M3 17h18M6 4v6M17 14v6',
'M4 4h16v16H4zM8 9h8M8 13h6M8 17h4',
'M12 12a5 5 0 1 0 0-10 5 5 0 1 0 0 10M3 22a9 8 0 0 1 18 0']
const ic=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('Браузер не сохранил изменения')}}
let active=0,tab='',state={},progress={},filter=0,stop,timeout,theme=read('np.font'),busy=false
function toast(s){$('output').textContent=s;clearTimeout(timeout);timeout=setTimeout(()=>$('output').textContent='',3200)}
function font(v){theme=Math.min(24,Math.max(16,Number(v)||18));document.documentElement.style.setProperty('--font',theme+'px');write('np.font',theme)}
font(theme)
const get=id=>state[id]||{},trackOf=id=>tracks.findIndex(t=>t[4].includes(id)),list=(n=active)=>tracks[n][4].map(id=>courses[id]),done=id=>get(id).done||(!privateMode&&progress.earned?.['lesson'+id]),count=n=>list(n).filter(x=>done(x.id)).length
const trackLinks=()=>`<div class="switch">${tracks.map(([label,name,c],i)=>`<a href="#track/${i}" class="${active===i?'active':''}" style="--tone:${c}" aria-label="${name}" ${active===i?'aria-current="page"':''}>${ic(i)}${label}</a>`).join('')}</div>`
const openModal=s=>{modal.innerHTML=s;if(!dialog.open)dialog.showModal()}
const head=t=>`<div class="row"><h2>${t}</h2><button class="icon" data-do="close" aria-label="Закрыть">${ic(14)}</button></div>`
const mark=id=>`<button class="mark" data-save="${id}" aria-label="Закладка для урока ${esc(courses[id].title)}" aria-pressed="${!!get(id).saved}">${ic(9)}</button>`
function card(l,i){return `<div class="lesson"><a href="#read/${l.id}"><span class="num ${done(l.id)?'ok':''}">${done(l.id)?ic(13):String(i+1).padStart(2,'0')}</span><div><b>${esc(l.title)}</b><div class="meta">${ic(15)}${l.min} мин · ${l.extra?'Разбор':l.tasks.length+' задания'}</div></div></a>${mark(l.id)}</div>`}
const grid=items=>`<div class="lessons">${items.map(card).join('')||'<div class="empty">Здесь пока пусто. <a class="main" href="#track/'+active+'">Выбрать урок</a></div>'}</div>`
function menu(){
$('nav').innerHTML=['Обучение','Практика','Справочник','Закладки','Книги'].map((t,i)=>`<a href="#${['track','labs','docs','saved','books'][i]}/${active}" class="${tab===i?'on':''}">${ic(i===4?8:i===2?16:6+i)}${t}</a>`).join('')
$('#find').innerHTML=ic(10)
$('#access').innerHTML=ic(privateMode||client?.uid?18:11)+(privateMode||client?.uid?'Профиль':'Войти')
}
const marks=read('np.books.1')
const bookKey=(i,j)=>i+'-'+j
const cover=i=>`<span class="cover" aria-hidden="true" style="--ink:${books[i][3]}"><strong>${i===3?'Rust':books[i][0]}</strong><svg viewBox="0 0 120 88" aria-hidden="true">${Array.from({length:17},(_,k)=>`<${i%2?'rect':'ellipse'} x="25" y="10" width="70" height="65" rx="${i%2?7:35}" ry="${i%2?7:23}" cx="60" cy="44" transform="rotate(${k*(4+i)} 60 44) translate(${Math.sin(k/5)*8} 0)"/>`).join('')}</svg><span>${books[i][2]}</span></span>`
const nextChapter=i=>marks[bookKey(i,0)]&&!marks[bookKey(i,1)]?1:0
const bookLink=(i,j=nextChapter(i))=>`#book/${active}/${i}/${j}`
function shelf(){
main.innerHTML=`<div class="titlebar"><h1>Книжная полка</h1></div><p>Читай главы в оригинале и выполняй задания на русском. Отметки хранятся в этом браузере.</p><div class="group"><button class="pill on" data-lang="all">Все книги</button><button class="pill" data-lang="RU">На русском</button><button class="pill" data-lang="EN">На английском</button></div><div class="shelf">${books.map(([t,a,l,c,url,chap],i)=>`<a class="volume" data-booklang="${l}" href="${bookLink(i)}">${cover(i)}<div><small>${l} · ${chap.filter((_,j)=>marks[bookKey(i,j)]).length} из 2 глав</small><h3>${t}</h3><p>${a}</p><b>${marks[bookKey(i,0)]?'Продолжить':'Читать'}</b></div></a>`).join('')}</div>`
main.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{
main.querySelector('[data-lang].on').classList.remove('on');b.classList.add('on')
main.querySelectorAll('.volume').forEach(v=>v.hidden=b.dataset.lang!=='all'&&b.dataset.lang!==v.dataset.booklang)})}
function book(i,j){
if(!Number.isInteger(i)||!books[i]||![0,1].includes(j))return shelf()
const [title,author,lang,color,origin,chap]=books[i],[name,path,task,q,answer]=chap[j],key=bookKey(i,j),url=origin+path
main.innerHTML=`<section class="book"><div class="row"><a class="accent" href="#books/${active}">${ic(8)} Все книги</a><a class="quiet" href="#track/${active}">К программе</a></div><h1>${title}</h1><p>${author} · ${lang}</p>
<div class="group">${chap.map(([t],k)=>`<a class="pill ${k===j?'on':''}" href="${bookLink(i,k)}">${marks[bookKey(i,k)]?'✓ ':''}${t}</a>`).join('')}</div>
<div class="spread"><div class="paper"><div class="row"><a class="quiet" href="${url}" target="_blank" rel="noopener noreferrer">${new URL(url).host}</a><button class="pill" id="focus">Во весь экран</button></div><iframe title="${name}" referrerpolicy="no-referrer" sandbox="allow-scripts" src="${url}"></iframe></div>
<div><section class="panel"><h3>Задание к главе</h3><p class="pad">${task}</p><details><summary>${q}</summary><p class="pad">${answer}</p></details><button class="main" id="checkpage" aria-pressed="${!!marks[key]}">${marks[key]?'Прочитано ✓':'Отметить прочитанным'}</button><a href="${j?'#sim/'+active:bookLink(i,1)}">${j?'К тренажёру':'Следующая глава'}</a></section><small>Встроенная версия с сайта издателя. Если глава не открылась, нажми на адрес над книгой.</small></div></div></section>`
$('#checkpage').onclick=e=>{marks[key]=!marks[key];write('np.books.1',marks);e.target.setAttribute('aria-pressed',String(!!marks[key]));e.target.textContent=marks[key]?'Прочитано ✓':'Отметить прочитанным';main.querySelectorAll('.group a')[j].textContent=(marks[key]?'✓ ':'')+name}
$('#focus').onclick=e=>{let full=$('.paper').classList.toggle('full');e.target.textContent=full?'Свернуть':'Во весь экран'}
}
function challenge(){
const [q,items,correct,reason]=goals[active]
openModal(head('Быстрая проверка')+`<p>${q}</p>${items.map((v,k)=>`<button class="choice" data-quick="${k}">${v}</button>`).join('')}<p id="feedback" role="status"></p><a class="btn" href="#sim/${active}">Открыть тренажёр</a>`)
modal.querySelectorAll('[data-quick]').forEach(b=>b.onclick=()=>{modal.querySelector('.selected')?.classList.remove('selected');b.classList.add('selected');$('#feedback').textContent=(+b.dataset.quick===correct?'Верно. ':'Попробуй ещё раз. ')+reason})}

const readingStep=(i,j=nextChapter(i))=>`<a class="readingStep" href="${bookLink(i,j)}">${cover(i)}<div><small>Чтение · ${books[i][2]}</small><h3>${books[i][0]}</h3><p>${books[i][5][j][0]}</p></div>${ic(8)}</a>`
function roadmap(filtered,all,next){
if(filter)return grid(filtered)
const chapters=[['Доступ и риски','Веб и данные','Криптография','Управление доступом','Работа аналитика','Расследование'],['Путь пакета','Транспорт и протоколы','Диагностика'],['Основы Python','Код и данные','Веб-разработка','Интерфейсы'],['Основы системы','Ресурсы и службы','Права и окружение','Автоматизация'],['Веб и HTTP','Ответы и кэш','Запросы SQL','Транзакции и защита','Ограничения API'],['Инфраструктура','Надёжность']][active]
const size=Math.ceil((all.length-(privateMode?4:0))/chapters.length)
if(privateMode)chapters.unshift('Инженерные разборы')
return chapters.map((title,k)=>{
let start=privateMode?4+(k-1)*size:k*size,units=privateMode&&!k?all.slice(0,4):all.slice(start,start+size),has=units.includes(next),idx=picks[active][k%picks[active].length]
if(!units.length)return ''
return `<details class="module" ${has?'open':''}><summary><span class="step">${String(k+1).padStart(2,'0')}</span><b>${title}</b><small>${units.filter(l=>done(l.id)).length}/${units.length}</small></summary>${grid(units)}${k<2*picks[active].length?readingStep(idx,Math.floor(k/picks[active].length)):''}</details>`}).join('')
}

function home(){
let [label,name,color,desc,ids,lab]=tracks[active],all=list(),num=count(active),last=all.filter(l=>get(l.id).touched&&!done(l.id)).sort((a,b)=>get(b.id).touched-get(a.id).touched)[0],next=last||all.find(l=>!done(l.id))||all[0]
const filtered=all.filter(l=>filter===0||filter===1&&!done(l.id)||filter===2&&done(l.id)||filter===3&&l.extra)
main.innerHTML=`<div class="campus"><div class="rail"><h3>Направления</h3>${trackLinks()}<a class="bookshelf" href="#books/${active}">${ic(8)}Книжная полка</a></div><div class="desk"><section class="hero"><canvas aria-hidden="true"></canvas><div class="copy"><div class="eyebrow">${ic(active)} ${ids.length} уроков · ${Math.round(all.reduce((s,l)=>s+l.min,0)/60*10)/10} ч</div><h1>${name}</h1><p>${desc}</p><div class="actions"><a class="main" href="#read/${next.id}">${ic(12)}${num===ids.length?'Повторить':num||last?'Продолжить':'Начать курс'}</a><a class="btn" href="#sim/${active}">${ic(7)}Тренажёр</a></div></div></section>
<div class="pulse"><button data-do="quick">${ic(12)}<span><b>Быстрая проверка</b><small>Один вопрос по теме</small></span></button><a href="#labs/${active}">${ic(7)}<span><b>Лаборатории</b><small>Практика в браузере</small></span></a><a href="${bookLink(picks[active][0])}">${ic(8)}<span><b>Читать по теме</b><small>${books[picks[active][0]][0]}</small></span></a></div><div class="split"><section><div class="titlebar"><h2>Мой маршрут<span class="counter">${filtered.length}</span></h2><button class="pill" data-do="filter">${ic(16)}${['Все уроки','Осталось','Пройдено','Разборы'][filter]}</button></div>${roadmap(filtered,all,next)}</section>
<aside><div class="panel"><div class="row"><h3>Мой прогресс</h3><b class="accent big">${Math.floor(100*num/ids.length)}%</b></div><div class="progress"><div style="width:${100*num/ids.length}%"></div></div><small>Пройдено ${num} из ${ids.length} уроков</small></div>
<div class="panel readnow"><h3>Книга курса</h3>${readingStep(picks[active][0])}<a class="btn" href="#books/${active}">Все книги</a></div><div class="panel"><h3>По теме курса</h3><a href="#labs/${active}">${ic(7)}Практические задания</a><a href="#docs/${active}">${ic(8)}Документация</a><a href="${legacy}lab/${lab}">${ic(3)}${labNames[lab]}</a></div>
<div class="panel"><h3>${privateMode||client?.write?'Мои записи':'Личный кабинет'}</h3><p class="hint">${privateMode||client?.write?'Записи сохраняются на сервере.':'Инженерные разборы, заметки и прогресс между устройствами.'}</p>${privateMode||client?.write?'<a class="main" href="#saved/'+active+'">Открыть записи</a>':'<button class="main" data-do="account">Войти в кабинет</button>'}</div>
</aside></div></div></div>`
stop=visual($('canvas'),active,color)
}
const optionRow=(type,n)=>`<div class="group">${tracks.map(([s],i)=>`<a class="pill ${n===i?'on':''}" href="#${type}/${i}">${s}</a>`).join('')}</div>`
function docs(){main.innerHTML=`<h1>Справочник</h1>${optionRow('docs',active)}<div class="grid">${sources.filter(a=>a[0]===active).map(([,title,url,desc])=>`<a class="ref" target="_blank" rel="noopener noreferrer" href="${esc(url)}"><small>${esc(new URL(url).host)}</small><h3>${esc(title)}</h3><p>${esc(desc)}</p></a>`).join('')}</div>`}
function practice(){main.innerHTML=`<h1>Практика</h1><p class="pad">Меняй условия и наблюдай результат. Все модели работают в браузере.</p><div class="grid">${labs.map(([t,d],i)=>`<a class="lab" href="#sim/${i}"><span class="tile" style="color:${tracks[i][2]}">${ic(i)}</span><h3>${t}</h3><p>${d}</p></a>`).join('')}</div><div class="titlebar" style="margin-top:32px"><h2>Лаборатории NULLPOINT</h2></div><div class="group">${labNames.map((n,i)=>`<a class="btn" href="${legacy}lab/${i}">${n}</a>`).join('')}<a class="btn" href="${legacy}project">Итоговый проект</a></div>`}
function simulate(){
let [title,desc,rule,fields,run]=labs[active],v=fields.map(f=>typeof f[1]==='number'?f[3]:0)
main.innerHTML=`<section class="reader"><div class="row"><a class="accent" href="#labs/${active}">Все тренажёры</a><a class="quiet" href="#track/${active}">К урокам</a></div><h1>${title}</h1><p>${desc}</p><section class="panel labscreen"><div id="controls"></div><div class="block" id="result" role="status"></div><button class="btn" data-do="reset">Сбросить</button></section>${active===2?'<pre>'+esc(rule)+'</pre>':'<p>'+rule+'</p>'}</section>`
let show=()=>{$('#result').textContent=run(v)}
$('#controls').innerHTML=fields.map(([name,...f],i)=>typeof f[0]==='number'?`<label for="i${i}">${name} · <b class="accent" id="v${i}">${v[i]}</b></label><input type="range" id="i${i}" min="${f[0]}" max="${f[1]}" value="${v[i]}">`:`<label>${name}</label><div class="group">${f.map((x,k)=>`<button class="pill ${k?'':'on'}" data-i="${i}" data-k="${k}">${x}</button>`).join('')}</div>`).join('')
$('#controls').oninput=e=>{let i=e.target.id.slice(1);$('#v'+i).textContent=e.target.value;v[i]=Number(e.target.value);show()}
$('#controls').onclick=e=>{let b=e.target.closest('[data-k]');if(!b)return;v[b.dataset.i]=+b.dataset.k;b.parentNode.querySelector('.on').classList.remove('on');b.classList.add('on');show()};show()
}
function saved(){let ids=courses.filter(l=>get(l.id).saved||get(l.id).memo)
main.innerHTML=`<h1>Закладки и заметки</h1><p class="pad">${privateMode||client?.write?'Привязаны к твоему аккаунту.':'Закладки сохраняются в этом браузере. Для личных заметок войди в кабинет.'}</p>${grid(ids)}`}
function search(){
openModal(head('Поиск по академии')+'<input type="search" aria-label="Поиск" placeholder="Например, Python или DNS"><div id="matches"></div>')
let input=$('#modal input');input.oninput=()=>{let q=input.value.trim().toLowerCase();let out=courses.filter(l=>[l.title,l.goal,l.tech,l.plain,l.code].join(' ').toLowerCase().includes(q)).sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)))
$('#matches').innerHTML=out.map(l=>`<a href="#read/${l.id}">${esc(l.title)}<small class="hint">${tracks[trackOf(l.id)][1]}</small></a>`).join('')||'<p>Совпадений нет. Попробуй другое слово.</p>'};input.oninput();input.focus()}
let client=null
function cloudAccount(){
 const fail=()=>{let msg=$('#autherror');if(msg)msg.textContent='Не удалось выполнить действие. Проверь вход, сеть и разрешения.'}
 const action=(el,fn)=>{if(el)el.onclick=async()=>{el.disabled=true;try{await fn()}catch{fail()}finally{el.disabled=false}}}
 modal.insertAdjacentHTML('afterbegin','<div id="autherror" role="status"></div>')
 if(!client.uid){
 $('#autherror').insertAdjacentHTML('afterend','<p>Ученикам доступна синхронизация после одобрения владельцем. Для входа используется Google. Заявка отправляется отдельно.</p><button id="google" class="main">Войти через Google</button>')
 action($('#google'),client.login);return
 }
 const roles={owner:'Владелец',student:'Ученик',pending:'Заявка на рассмотрении',guest:'Гость',blocked:'Доступ к синхронизации закрыт',error:'Ошибка подключения к базе'}
 openModal(head('Профиль')+`<p>${esc(client.email)} · ${roles[client.role]}</p><div id="autherror" role="status"></div>${client.apply?'<p>Администратор увидит твою почту и статус заявки. После одобрения в Firestore будут сохраняться личные заметки, закладки и прогресс уроков.</p><button id="apply" class="main">Запросить доступ</button>':''}${client.write?'<p>Прогресс и записи синхронизируются отдельно от гостевых данных.</p>':''}<div class="group"><button class="btn" id="leave">Выйти</button><button class="btn" id="refresh">Обновить</button>${client.page?'<button class="main" id="manage">Управление доступом</button>':''}</div><section id="requests"></section><a class="quiet" href="${portal}" rel="noreferrer">Кабинет владельца · ChatGPT</a>`)
 action($('#apply'),client.apply);action($('#leave'),client.logout);action($('#refresh'),()=>location.reload())
 async function page(after){
 const {rows,cursor}=await client.page(after),out=$('#requests')
 if(!out)return
 out.innerHTML=rows.length?'':'Заявок нет'
 for(const row of rows){
 const item=document.createElement('div')
 item.innerHTML=`<p>${esc(row.email)} · ${roles[row.role]}</p><div class="group"><button class="btn" data-role="student">Одобрить</button><button class="btn" data-role="blocked">Заблокировать</button></div>`
 out.append(item)
 item.querySelectorAll('button').forEach(b=>{b.disabled=b.dataset.role===row.role;action(b,async()=>{await row.change(b.dataset.role);await page(after)})})
 }
 if(rows.length===50){const b=document.createElement('button');b.textContent='Ещё заявки';out.append(b);action(b,()=>page(cursor))}
 }
 action($('#manage'),()=>page())
}


function account(){
let total=courses.filter(l=>done(l.id)).length
openModal(head(privateMode?'Личный кабинет':'Вход в академию')+(privateMode?`<p>Пройдено ${total} из ${courses.length} уроков. ${portal?'Доступ через твой аккаунт ChatGPT.':'Личный сервер.'}</p><div class="actions"><a href="#saved/${active}" class="main">Мои записи</a><a class="btn" href="${base}">Открытый курс</a><a class="btn" target="_top" href="${portal?'/signout-with-chatgpt?return_to=/':'/logout'}">Выйти</a></div>`:`<p>Отдельный кабинет владельца с инженерными разборами и личными записями.</p><a class="main" target="_top" rel="noreferrer" href="${portal}#track/${active}">${ic(11)}Войти через ChatGPT</a><p class="hint">В гостевом режиме прогресс хранится в этом браузере.</p><a class="quiet" href="${legacy}home">Открыть классическую версию</a>`))
if(client)cloudAccount()}

function lesson(id){
let l=courses[id],ids=tracks[active][4],pos=ids.indexOf(id),next=ids[pos+1],solved=new Set()
main.innerHTML=`<article class="reader"><div class="row bar2"><a href="#track/${active}">${ic(active)}${tracks[active][0]}</a><button class="icon" data-do="less" aria-label="Мельче">A−</button><button class="icon" data-do="more" aria-label="Крупнее">A+</button>${mark(id)}</div>
<div class="meta">Урок ${pos+1} из ${ids.length} · ${l.min} мин</div><h1>${esc(l.title)}</h1><p class="lead">${esc(l.goal)}</p><p>${esc(l.plain)}</p>${l.analogy?'<div class="block"><b>Пример</b><p>'+esc(l.analogy)+'</p></div>':''}<h2>Как это работает</h2><p>${esc(l.tech)}</p>
${l.code?'<pre>'+esc(l.code)+'</pre>':''}<h2>Разбор по шагам</h2><ol>${l.steps.map(([a,b])=>'<li><b>'+esc(a)+'</b>. '+esc(b)+'</li>').join('')}</ol>
<div class="panel quiz"><h3>Проверь себя</h3>${l.tasks.map((t,i)=>`<form class="question" data-index="${i}"><b>${esc(t.q)}</b>${t.choices.length?t.choices.map(v=>`<button class="choice" type="submit">${esc(v)}</button>`).join(''):'<input name="answer" placeholder="Твой ответ" required aria-label="Твой ответ"><button class="btn">Проверить</button>'}<div class="result" role="status"></div></form>`).join('')}</div>
${privateMode||client?.write?`<label for="memo">Моя заметка</label><textarea id="memo" maxlength="4000" placeholder="Что стоит запомнить?">${esc(get(id).memo)}</textarea><button class="btn" id="saveMemo">Сохранить заметку</button>`:''}
${readingStep(picks[active][Math.floor(pos/4)%picks[active].length])}<div class="actions pad"><button id="finish" class="main">${ic(13)}${done(id)?'Пройдено':'Завершить урок'}</button><a class="btn" href="${next===undefined?'#track/'+active:'#read/'+next}">${next===undefined?'К программе':'Следующий урок'}</a><a class="btn" href="#sim/${active}">Тренажёр</a></div>${!l.extra?'<a class="quiet" href="'+legacy+'lesson/'+id+'">Урок в классической версии</a>':''}</article>`
let norm=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase().replaceAll('ё','е')
document.querySelectorAll('form').forEach((f,i)=>f.onsubmit=e=>{
e.preventDefault();let task=l.tasks[i],b=e.submitter,ok=norm(f.elements.answer?.value??b?.textContent)===norm(task.answer)
f.querySelectorAll('.choice').forEach(x=>x.classList.toggle('selected',x===b))
f.querySelector('.result').textContent=(ok?'Верно. ':'Попробуй ещё раз. ')+task.why
if(ok)solved.add(i);else solved.delete(i)
})
if(privateMode||client?.write)$('#saveMemo').onclick=async()=>{if(await save(id,'memo',$('#memo').value))toast('Заметка сохранена')}
$('#finish').onclick=async()=>{if(done(id))return toast('Урок уже пройден')
if(solved.size<l.tasks.length){toast('Ответь на все вопросы урока');document.querySelectorAll('.question')[l.tasks.findIndex((_,i)=>!solved.has(i))].scrollIntoView({block:'center'});return}
if(await save(id,'done',true)){if($('#finish'))$('#finish').textContent='Пройдено';toast('Урок завершён')}}
if(!done(id))save(id,'visit',true)
}
async function save(id,key,value){
if(client?.write){
try{await client.write(id,key,value)}catch{toast('Запись не сохранена. Проверь сеть и доступ.');return false}
} else 
if(privateMode){
try{let r=await fetch('./api/state',{method:'POST',headers:{'Content-Type':'application/json','X-Nullpoint':'1'},body:JSON.stringify({id,key,value})});if(!r.ok)throw Error()}catch{toast('Не удалось сохранить. Проверь соединение и вход.');return false}}
state[id]={...get(id),...(key==='visit'?{}:{[key]:value}),touched:Date.now()};if(!privateMode&&!client?.write)write('np.academy.v2',state);return true}
function render(){
stop?.();dialog.close()
let [route,arg]=location.hash.slice(1).split('/'),id=Number(arg)||0
if(!privateMode&&/^(home|map|lab|lesson|project|settings|review|library|badges|notes|stats|challenges|exam)$/.test(route)){location.replace(legacy+location.hash.slice(1));return}
active=route==='read'&&courses[id]?trackOf(id):tracks[id]?id:0
document.documentElement.style.setProperty('--a',tracks[active][2])
filter=0;tab=['books','book'].includes(route)?4:route==='docs'?2:route==='saved'?3:['labs','sim'].includes(route)?1:0;menu()
if(route==='read'&&courses[id])lesson(id)
else if(route==='sim')simulate()
else if(route==='book'){let [,,i,j]=location.hash.split('/');book(Number(i),Number(j))}
else if(tab===4)shelf()
else if(tab===2)docs()
else if(tab===3)saved()
else if(tab===1)practice()
else home()
document.title=(document.querySelector('h1')?.textContent||'Академия')+' · NULLPOINT'
window.scrollTo(0,0)
}
document.addEventListener('click',async e=>{
let b=e.target.closest('button,a');if(!b)return
if(b.matches('dialog a'))dialog.close()
if(b.dataset.save!==undefined){
let id=Number(b.dataset.save),value=!get(id).saved;b.disabled=true
if(await save(id,'saved',value)){b.setAttribute('aria-pressed',String(value));toast(value?'В закладках':'Закладка удалена');if(tab===3)saved()}
b.disabled=false}
if(b.dataset.do==='quick')challenge()
if(b.id==='find')search()
if(b.id==='access'||b.dataset.do==='account')account()
if(b.dataset.do==='close')dialog.close()
if(b.dataset.do==='more')font(theme+1)
if(b.dataset.do==='less')font(theme-1)
if(b.dataset.do==='reset')simulate()
if(b.dataset.do==='filter')openModal(head('Показывать')+['Все уроки','Осталось','Пройдено',...(privateMode?['Разборы']:[])].map((s,i)=>'<button data-filter="'+i+'" class="choice">'+s+'</button>').join(''))
if(b.dataset.filter!==undefined){filter=Number(b.dataset.filter);dialog.close();stop?.();home()}
})
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){e.preventDefault();search()}})
async function init(){
if(privateMode){
try{let response=await fetch('./api/state',{cache:'no-store'});if(!response.ok)throw Error();state=await response.json()}catch{main.innerHTML='<p>Личный кабинет недоступен. Проверь вход и соединение.</p><a class="btn" href="./">Повторить</a>';return}
}else{state=read('np.academy.v2');progress=read('nullpoint.v1');if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{})}
if(!privateMode){
try{
const {config}=await import('./settings.js')
if(config){
 client=await (await import('./cloud.js')).connect(config)
 if(client.lessons){state=client.lessons;progress={}}
}
}catch{toast('Синхронизация недоступна. Работает гостевой режим.')}
}
render();window.onhashchange=render
}
init()
