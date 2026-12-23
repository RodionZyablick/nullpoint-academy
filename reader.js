import {resumeCode} from './studio.js'
import {editions,outlines,mountPDF} from './editions.js'
import {topicFor} from './topics.js'
import {books} from './books.js'
for(const [i,x] of Object.entries(editions))books[i]=[x.title,x.author,'EN',x.color,x.source,[]]
export function createLibrary({docs,summaries,ic,read,write,esc,openModal,head,toast,courses,trackOf,get,done,client,oldMarks,syncMark}) {
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),modal=$('#modal')
let active=0,stop
let marks={}
const bookKey=(i,j)=>i+'-'+j
const cover=i=>`<span class="cover" aria-hidden="true" style="--ink:${books[i][3]}"><strong>${editions[i]?.name||(i===3?'Rust':books[i][0])}</strong><svg viewBox="0 0 120 88" aria-hidden="true">${Array.from({length:17},(_,k)=>`<${i%2?'rect':'ellipse'} x="25" y="10" width="70" height="65" rx="${i%2?7:35}" ry="${i%2?7:23}" cx="60" cy="44" transform="rotate(${k*(4+i)} 60 44) translate(${Math.sin(k/5)*8} 0)"/>`).join('')}</svg><span>${books[i][2]}</span></span>`
let catalogue=[[["18. Introduction to the Web", 10], ["25. Introduction to Networking", 9]], [["Сокет и адрес", 1], ["Клиент и сервер", 1]], [["Chapter 1 The way of the program", 15], ["Chapter 2 Variables, expressions and statements", 11], ["Chapter 3 Functions", 19], ["Chapter 4 Case study: interface design", 16], ["Chapter 5 Conditionals and recursion", 17], ["Chapter 6 Fruitful functions", 20], ["Chapter 7 Iteration", 13], ["Chapter 8 Strings", 16], ["Chapter 9 Case study: word play", 11], ["Chapter 10 Lists", 19], ["Chapter 11 Dictionaries", 18], ["Chapter 12 Tuples", 15], ["Chapter 13 Case study: data structure selection", 20], ["Chapter 14 Files", 17], ["Chapter 15 Classes and objects", 12], ["Chapter 16 Classes and functions", 11], ["Chapter 17 Classes and methods", 17], ["Chapter 18 Inheritance", 21], ["Chapter 19 The Goodies", 15]], [["Язык программирования Rust", 1], ["Предисловие", 2], ["Введение", 9], ["Начало работы", 21], ["Программируем игру в загадки", 39], ["Общие концепции программирования", 53], ["Понимание Владения", 50], ["Использование структур для структурирования связанных данных", 36], ["Перечисления и сопоставление с образцом", 36], ["Управление растущими проектами с помощью пакетов, крейтов и модулей", 49], ["Общие коллекции", 42], ["Обработка ошибок", 47], ["Обобщённые типы, типажи и время жизни", 76], ["Написание автоматизированных тестов", 59], ["Проект с вводом/выводом (I/O): создание консольного приложения", 71], ["Функциональные возможности языка: итераторы и замыкания", 53], ["Больше о Cargo и Crates.io", 34], ["Умные указатели", 88], ["Многопоточность без страха", 47], ["Возможности объектно-ориентированного программирования в Rust", 44], ["Шаблоны и сопоставление", 39], ["Расширенные возможности", 80], ["Финальный проект: создание многопоточного веб-сервера", 58], ["Дополнительная информация", 37]], [["Introduction", 16], ["Values, Types, and Operators", 19], ["Program Structure", 25], ["Functions", 27], ["Data Structures: Objects and Arrays", 39], ["Higher-Order Functions", 21], ["The Secret Life of Objects", 30], ["Project: A Robot", 17], ["Bugs and Errors", 25], ["Regular Expressions", 35], ["Modules", 23], ["Asynchronous Programming", 36], ["Project: A Programming Language", 20], ["JavaScript and the Browser", 15], ["The Document Object Model", 29], ["Handling Events", 28], ["Project: A Platform Game", 35], ["Drawing on Canvas", 35], ["HTTP and Forms", 37], ["Project: A Pixel Art Editor", 31], ["Node.js", 30], ["Project: Skill-Sharing Website", 27]], [["Введение", 27], ["Основы Git", 66], ["Ветвление в Git", 53], ["Git на сервере", 43], ["Распределённый Git", 63], ["GitHub", 67], ["Инструменты Git", 184], ["Настройка Git", 59], ["Git и другие системы контроля версий", 94], ["Git изнутри", 72], ["Приложение A: Git в других окружениях", 20], ["Приложение B: Встраивание Git в ваши приложения", 22], ["Приложение C: Команды Git", 30], ["Лицензия", 1], ["Участники", 3]]],lastPlace={},readerId=0,reading={},outstanding=new Map()
for(const [i,chapters] of Object.entries(outlines))catalogue[i]=chapters
function libraryState(){
 const local=read(markStore())
 marks={...oldMarks,...local.marks};lastPlace=local.lastPlace||{};reading=local.reading||{}
 receive()
 for(const [key,r] of Object.entries(reading))if(r.pending&&client?.setReading)uploadReading(key)
}
function receive(){
 for(let [key,r] of Object.entries(client?.readings||{})){
  const [i,j]=key.split('-').map(Number)
  if(!catalogue[i]?.[j])continue
  if(reading[key]?.pending||outstanding.has(key))continue
  reading[key]=r
  const value=reading[key]
  marks[key]=value.done
  if(!lastPlace[i]||lastPlace[i].j===j||value.time>=lastPlace[i].time)lastPlace[i]={...value,j}
 }
}
function remember(){write(markStore(),{lastPlace,marks,reading})}
async function uploadReading(key){
 let r=reading[key]
 if(!client?.setReading||!r?.pending||outstanding.has(key))return
 outstanding.set(key,r)
 const {at,percent,pin,done}=r
 try{
  await client.setReading(key,{at,percent,pin,done})
  if(reading[key]===r){r.pending=false;client.readings[key]={...r};remember()}
 }catch{toast('Место сохранено на устройстве. Синхронизация пока недоступна.')}
 finally{outstanding.delete(key);if(reading[key]!==r)uploadReading(key)}
}
window.addEventListener('online',()=>Object.keys(reading).forEach(uploadReading))
const credits=[['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],['Практикум NULLPOINT',''],['CC BY-NC 3.0','https://creativecommons.org/licenses/by-nc/3.0/'],['MIT · Rust Project Developers','./library/Rust-MIT.txt'],['CC BY-NC 3.0','https://creativecommons.org/licenses/by-nc/3.0/'],['CC BY-NC-SA 3.0','https://creativecommons.org/licenses/by-nc-sa/3.0/']]
const markStore=()=> 'np.library.3.'+(client?.uid||'guest')
const nextChapter=i=>lastPlace[i]?.j??0
const bookLink=(i,j=nextChapter(i))=>`#book/${active}/${i}/${j}`
const toc=(i,j)=>catalogue[i]?.[j]?.[0]||books[i][5][j]?.[0]||'Читать'
function historyCard(withLessons=false){
 const indices=Object.keys(lastPlace).map(Number).filter(i=>catalogue[i]?.[lastPlace[i].j])
 const latest=indices.sort((a,b)=>lastPlace[b].time-lastPlace[a].time)[0]
 const lesson=withLessons&&courses.filter(l=>!done(l.id)&&get(l.id).touched&&(!(get(l.id).a4||get(l.id).a3)||get(l.id).paragraph!==undefined||get(l.id).a0)).sort((a,b)=>get(b.id).touched-get(a.id).touched)[0]
 const place=lastPlace[latest]
 const exercise=withLessons&&resumeCode(client)
 const quick=withLessons&&Object.entries(client?.sessions||{}).filter(([key,r])=>key[0]==='q'&&Array.isArray(r.value?.ids)&&Number.isInteger(r.value?.at)&&r.value.at<r.value.ids.length).sort((a,b)=>b[1].time-a[1].time)[0]
 if(exercise&&exercise.time>=Math.max(place?.time||0,quick?.[1]?.time||0,lesson?get(lesson.id).touched-1500:0)){
   return `<a class="readingNow resumeLesson" href="${exercise.href}"><span class="tile">${ic(2)}</span><div><small>Продолжить задачу · ${exercise.lang}</small><h3>${esc(exercise.title)}</h3></div>${ic(12)}</a>`
 }
 if(quick&&quick[1].time>Math.max(place?.time||0,lesson?get(lesson.id).touched:0)){
   const n=+quick[0][1],q=quick[1].value
   return `<button class="readingNow resumeTest" data-resume-test="${n}"><span class="tile">${ic(n)}</span><div><small>Продолжить мини-тест</small><h3>Вопрос ${esc(q.at+1)} из ${q.ids.length}</h3></div>${ic(12)}</button>`
 }
 if(lesson&&(!place||place.time<get(lesson.id).touched)){
 return `<a class="readingNow resumeLesson" href="#read/${lesson.id}"><span class="tile">${ic(trackOf(lesson.id))}</span><div><small>Вернуться к уроку · ${lesson.min} мин</small><h3>${esc(lesson.title)}</h3></div>${ic(12)}</a>`
 }
 if(!place)return ''
 if(editions[latest])return `<a class="readingNow" href="${bookLink(latest)}" style="--ink:${books[latest][3]}">${cover(latest)}<div><small>Продолжить чтение · PDF</small><h3>${books[latest][0]}</h3><p>Страница ${Number(place.at)} из ${editions[latest].pages}</p></div>${ic(12)}</a>`
 const pct=Math.min(100,Math.max(0,Number(place.percent)||0))
 return `<a class="readingNow" href="${bookLink(latest)}" style="--ink:${books[latest][3]}">${cover(latest)}<div><small>Продолжить чтение · ${pct}% главы</small><h3>${books[latest][0]}</h3><p>${esc(toc(latest,place.j))}</p><div class="meter"><span style="width:${pct}%"></span></div></div>${ic(12)}</a>`
}
const validPart=file=>/^[0-5]-[0-9]{1,2}-part[0-9]+\.json$/.test(file)
async function fetchSection(file){
 const res=await fetch('./library/'+file)
 if(!res.ok)throw Error()
 return res.json()
}
async function chapter(key){
 const rows=await fetchSection(key+'.json')
 const sections=rows.filter(r=>r[0]==='part'&&validPart(r[1]))
 if(!sections.length)return rows
 const extra=await Promise.all(sections.map(r=>fetchSection(r[1])))
 return rows.filter(r=>r[0]!=='part').concat(...extra)
}
async function prepareBook(i,btn){
 if(!navigator.serviceWorker?.controller||!window.caches){toast('Обнови страницу при подключённом интернете, чтобы включить загрузку');return}
 const cache=await caches.open('np-books-v4')
 const flag='./library/book-'+i+'.ready'
 btn.disabled=true
 try{
  if(await cache.match(flag)){
   const data=await (await cache.match(flag)).json()
   await cache.delete(flag)
   await Promise.all(data.filter(url=>!url.endsWith('.mjs')).map(url=>cache.delete(url)))
   btn.textContent='Скачать для чтения';toast('Загруженная копия удалена');return
  }
  const all=new Set()
  let queue=catalogue[i].map((_,n)=>'./library/'+bookKey(i,n)+'.json')
  if(editions[i])queue=[editions[i].file,'pdf.min.mjs','pdf.worker.min.mjs'].map(f=>'./library/editions/'+f)
  const save=async url=>{
   const res=await fetch(url,{cache:'reload'})
   if(!res.ok)throw Error()
   await cache.put(url,res.clone());all.add(url)
   if(url.endsWith('.json'))for(let [type,file] of await res.json())if(type==='part'&&validPart(file)||type==='img'&&/^[a-z0-9]+\.(jpg|jpeg|png|svg|gif|webp)$/.test(file))queue.push('./library/'+file)
  }
  while(queue.length){
   btn.textContent='Сохранено файлов · '+all.size
   await Promise.all(queue.splice(0,4).map(save))
  }
  await cache.put(flag,new Response(JSON.stringify([...all])))
  btn.textContent='Удалить загрузку';toast('Книга доступна без интернета на этом устройстве')
 }catch{toast('Не удалось сохранить книгу. Проверь сеть и свободное место.');btn.textContent='Повторить загрузку'}
 finally{btn.disabled=false}
}
function shelf(){
const shelfIndex=readerId
main.innerHTML=`<div class="libtop"><h1>Библиотека</h1><input id="shelfquery" type="search" placeholder="Книга, автор или глава" aria-label="Поиск по библиотеке"></div>
${historyCard()}
<div class="group libfilters"><button class="pill on" data-lang="all">Все издания</button><button class="pill" data-lang="RU">На русском</button><button class="pill" data-lang="EN">На английском</button><button class="pill" data-lang="started">Начатые</button><button class="pill" data-lang="local">Загруженные</button></div>
<div class="shelf">${[6,7,8,2,5,3,4,1,0].map(i=>{
const [title,author,lang,ink]=books[i],n=catalogue[i]?.length||0,done=Object.keys(marks).filter(k=>k.startsWith(i+'-')&&marks[k]).length
return `<section class="entry" style="--ink:${ink}"><a class="volume" data-i="${i}" href="${bookLink(i)}">${cover(i)}<div><small>${lang} · ${editions[i]?editions[i].pages+' стр. · PDF':i===0?'Избранные главы':i===1?'Практикум':n+' разд.'}</small><h3>${title}</h3><p>${author}</p><b>${lastPlace[i]?'Продолжить':'Читать'} →</b>${done?'<small class="readCount">Прочитано '+done+' из '+n+'</small>':''}</div></a><div class="row shelfstatus"><button data-browse="${i}" aria-label="Оглавление · ${esc(title)}">${ic(17)} Оглавление</button><button data-download="${i}">Скачать для чтения</button></div></section>`}).join('')}</div><p id="nomatch" hidden>Здесь пока нет книг. Попробуй другой фильтр.</p>`
main.querySelectorAll('[data-browse]').forEach(button=>button.onclick=()=>{
 const i=Number(button.dataset.browse),book=books[i]
 openModal(head(esc(book[0]))+`<div class="chapterList"><input id="chapterSearch" type="search" aria-label="Найти главу" placeholder="Найти главу" autocomplete="off"><div id="chapterResults"></div></div>`)
 const input=$('#chapterSearch'),results=$('#chapterResults')
 const draw=()=>{
  const query=input.value.toLowerCase().trim()
  results.innerHTML=catalogue[i].map(([title,mins],j)=>{
   if(query&&!title.toLowerCase().includes(query))return ''
   if(editions[i])return `<a href="${bookLink(i,j)}?page=${mins}"><span>${mins}</span><div>${esc(title)}<small>Страница ${mins}</small></div></a>`
   const key=bookKey(i,j),row=reading[key],active=j===lastPlace[i]?.j
   return `<a href="${bookLink(i,j)}" ${active?'aria-current="location"':''}><span>${marks[key]?'✓':String(j+1).padStart(2,'0')}</span><div>${esc(title)}<small>${mins} мин${marks[key]?' · Прочитано':active?' · Продолжить чтение':row?.percent?' · '+row.percent+'%':''}${row?.pin>=0?' · Есть закладка':''}</small></div></a>`
  }).join('')||'<p role="status">Глав с таким названием нет.</p>'
 }
 const query=$('#shelfquery').value.trim()
 if(catalogue[i].some(([name])=>name.toLowerCase().includes(query.toLowerCase())))input.value=query
 draw()
 input.oninput=draw
})
const apply=()=>{let q=$('#shelfquery').value.toLowerCase().trim(),lang=$('[data-lang].on').dataset.lang,hits=0
for(let a of main.querySelectorAll('.volume')){
let i=+a.dataset.i,pos=catalogue[i]?.findIndex(x=>x[0].toLowerCase().includes(q))??-1
const fits=lang==='all'||lang===books[i][2]||lang==='started'&&lastPlace[i]||lang==='local'&&a.parentElement.dataset.local==='1'
a.parentElement.hidden=a.hidden=!fits||!!q&&!books[i].slice(0,2).join(' ').toLowerCase().includes(q)&&pos<0
a.href=bookLink(i,q&&pos>=0?pos:nextChapter(i))+(editions[i]&&q&&pos>=0?'?page='+catalogue[i][pos][1]:'');if(!a.hidden)hits++
const matches=q?catalogue[i].filter(([name])=>name.toLowerCase().includes(q)).length:0
const browse=a.parentElement.querySelector('[data-browse]')
browse.innerHTML=ic(17)+(matches?'Главы · '+matches:'Оглавление')
if(matches>0){
 a.querySelector('b').textContent=toc(i,pos)+' →'
}else a.querySelector('b').textContent=(lastPlace[i]?editions[i]?'Стр. '+Number(lastPlace[i].at):'Продолжить':'Читать')+' →'
}
$('#nomatch').hidden=!!hits
 const recent=main.querySelector('.readingNow')
 if(recent)recent.hidden=!!q||lang!=='all'
 main.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===lang)))
}
$('#shelfquery').oninput=apply;apply()
main.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{$('[data-lang].on').classList.remove('on');b.classList.add('on');apply()})
main.querySelectorAll('[data-download]').forEach(b=>{
 let i=Number(b.dataset.download)
 const status=async()=>{
 if(shelfIndex!==readerId||!b.isConnected)return
 if(!window.caches){b.disabled=true;b.textContent="Нужен HTTPS";return}
 try{let ok=await (await caches.open('np-books-v4')).match('./library/book-'+i+'.ready')
 if(!b.isConnected||shelfIndex!==readerId)return
 b.closest('.entry').dataset.local=ok?'1':'0';b.textContent=ok?'Удалить загрузку':'Скачать для чтения';apply()}catch{b.disabled=true}}
 status();b.onclick=async()=>{await prepareBook(i,b);await status()}
})
}

function renderBlocks(prose,blocks){
for(let [type,text,alt,w,h] of blocks){
let el=document.createElement(['pre','h2','h3','h4','img','blockquote','figcaption'].includes(type)?type:'p')
if(type==='img'){el.alt=alt||'Иллюстрация';if(/^data:image\/(png|jpeg|svg\+xml);base64,/.test(text))el.src=text;else if(!/^[a-z0-9]+\.(jpg|jpeg|png|svg|gif|webp)$/.test(text))continue;else el.src='./library/'+text;el.loading='lazy';if(w&&h)el.style.aspectRatio=w+' / '+h}
else el.textContent=(type==='li'?'• ':'')+text
prose.append(el)
}
}
function topicCard(id,compact=false){
 const item=topicFor(id,courses,docs,books)
 if(!item)return ''
 const label=item.kind==='book'?'Из книги':item.kind==='doc'?'Справка':'По теме'
 const body=compact
  ? ic(8)+'<span><b>'+label+'</b><small>'+esc(item.title)+'</small></span>'
  : ic(item.kind==='book'?8:17)+'<span><small>'+esc(item.source)+'</small><strong>'+esc(item.title)+'</strong></span><span aria-hidden="true">›</span>'
 return `<button class="${compact?'topicShort':'topicLink'}" type="button" data-topic="${id}" aria-haspopup="dialog">${body}</button>`
}
async function showTopic(id){
 const item=topicFor(id,courses,docs,books)
 if(!item)return
 const back=main.querySelector('.reader')?'К уроку':'К программе'
 openModal(`<div class="topicPanel">${head(esc(item.source))}<h3>${esc(item.title)}</h3><div class="topicText"></div><div class="topicFoot"><button class="btn" data-do="close">${back}</button></div></div>`)
 dialog.scrollTop=0
 const body=modal.querySelector('.topicText'),foot=modal.querySelector('.topicFoot')
 const link=(label,href,external=false)=>{
   const a=document.createElement('a')
   a.href=href
   a.textContent=label
   if(external){a.target='_blank';a.rel='noopener noreferrer'}
   foot.append(a)
 }
 if(item.kind==='lesson'){
   const lesson=item.lesson
   renderBlocks(body,[['p',lesson.plain],['p',lesson.tech]])
   link('Весь урок →','#read/'+lesson.id)
   return
 }
 if(item.kind==='doc'){
   renderBlocks(body,[['p',summaries[item.index]],['h3','Задание'],['p',item.task]])
   link('Открыть источник ↗',item.url,true)
   return
 }
 const {key,heading,i,j}=item
 const [title,author,lang,,origin]=books[i]
 const [license,notice]=credits[i]
 body.setAttribute('role','status')
 body.textContent='Открываю раздел…'
 try{
   const rows=await chapter(key)
   if(!body.isConnected||!dialog.open)return
   const isTitle=row=>row[0]==='h2'||row[0]==='h3'
   const start=rows.findIndex(row=>isTitle(row)&&row[1]===heading)
   if(start<0)throw Error()
   const end=rows.findIndex((row,n)=>n>start&&isTitle(row))
   body.removeAttribute('role')
   body.lang=lang.toLowerCase()
   body.replaceChildren()
   renderBlocks(body,[['h3',heading],...rows.slice(start+1,end<0?undefined:end)])
   const credit=document.createElement('footer')
   credit.innerHTML=`${esc(author)} · <a href="${esc(origin)}" target="_blank" rel="noreferrer">${esc(title)}</a> · ${notice?`<a href="${esc(notice)}" target="_blank" rel="noreferrer">${esc(license)}</a>`:esc(license)}`
   body.append(credit)
   link('Вся глава →',bookLink(i,j)+'?lesson='+id)
 }catch{
   if(!body.isConnected)return
   body.textContent='Раздел не загрузился. Проверь соединение или скачай книгу в библиотеке для чтения без сети.'
   const retry=document.createElement('button')
   retry.textContent='Попробовать ещё раз'
   retry.onclick=()=>showTopic(id)
   foot.append(retry)
 }
}
async function book(i,j){
if(!Number.isInteger(i)||!Number.isInteger(j)||!catalogue[i]?.[j])return shelf()
if(editions[i]){
 const key=i+'-0',stored=reading[key],query=new URLSearchParams(location.hash.split('?')[1]||'')
 const start=query.has('pin')?stored?.pin:Number(query.get('page'))||(j?outlines[i][j][1]:stored?.at)
 stop=mountPDF({i,active,root:main,start,pin:stored?.pin??-1,head,open:openModal,ic,esc,account:!!client?.progress,
  save(at,pin){
    const time=Date.now(),percent=Math.round(100*at/editions[i].pages)
    reading[key]={at,pin,percent,done:at===editions[i].pages,time,pending:!!client?.setReading}
    lastPlace[i]={j:0,at,time,percent};marks[key]=reading[key].done
    remember();uploadReading(key);window.dispatchEvent(new Event('np-sync'))
  }
 })
 return
}
const token=readerId,chapters=catalogue[i],[title,author,lang,color,origin,tasks]=books[i],key=bookKey(i,j),pos=reading[key]||(lastPlace[i]?.j===j?lastPlace[i]:null),link=credits[i]
const task=tasks[i===4?j-1:i===3?j-3:j]
main.innerHTML=`<section class="folio"><div class="readerbar"><a aria-label="Вернуться к книгам" href="#books/${active}">${ic(8)}<span>Книги</span></a><button id="contents" class="pill">Главы · ${j+1}/${chapters.length}</button><button class="icon" id="locate" aria-label="Найти в тексте">${ic(10)}</button><button class="icon" id="typeset" aria-label="Вид страницы">Аа</button><button id="pin" class="icon" aria-label="Запомнить абзац">${ic(9)}</button><small id="readpct">0%</small><div id="readbar"></div></div><article id="sheet" class="sheet"><p>Открываю главу…</p></article></section>`
let blocks
try{blocks=await chapter(key)}catch{if(token===readerId)$('#sheet').innerHTML='Не удалось загрузить главу. <a href="'+origin+'" target="_blank" rel="noreferrer">Источник</a>';return}
if(token!==readerId)return
const sheet=$('#sheet'),panel=$('.folio'),pref=read('np.layout')
const format=()=>{panel.dataset.theme=pref.theme||'dark';panel.style.setProperty('--lineheight',pref.spacing==='wide'?1.97:1.72);panel.classList.toggle('serif',!!pref.serif)}
format()
sheet.innerHTML=`${client?.progress?'<small data-sync role="status"></small>':''}<div class="byline">${title} · ${chapters[j][1]} мин</div><h1>${esc(toc(i,j))}</h1><div id="prose"></div>
${task?`<section class="exercise"><h3>Практика</h3><p>${esc(task[2])}</p><details><summary>${esc(task[3])}</summary><p>${esc(task[4])}</p></details></section>`:''}
<div class="actions"><button class="main" id="checkpage">${marks[key]?'Прочитано ✓':'Отметить прочитанным'}</button>${j?`<a class="btn" href="${bookLink(i,j-1)}">Назад</a>`:''}<a class="btn" href="${j+1<chapters.length?bookLink(i,j+1):'#track/'+active}">${j+1<chapters.length?'Дальше':'К урокам'}</a></div>
<footer>${author} · <a target="_blank" rel="noreferrer" href="${origin}">${i===1?'Дополнительное чтение':'Оригинал'}</a> · ${link[1]?`<a target="_blank" rel="noreferrer" href="${link[1]}">${link[0]}</a>`:link[0]}<br>${i===1?'Самостоятельный материал академии.':'Адаптация вёрстки для чтения. Часть иллюстраций и ссылок опущена. Текст распространяется по указанной лицензии.'}</footer>`
const prose=$('#prose')
renderBlocks(prose,blocks.slice(1))
const nodes=Array.from(prose.children)
const jump=k=>{dialog.close();nodes[k]?.scrollIntoView({block:'start'})}
const position=()=>{
 let a=0,b=nodes.length
 while(a<b){const mid=(a+b)>>1;if(nodes[mid].getBoundingClientRect().bottom<=88)a=mid+1;else b=mid}
 return Math.max(0,Math.min(nodes.length-1,a))
}
let pin=pos?.pin??read(markStore()+'.pin.'+key).k??-1
let delay,sendLater
const percent=()=>Math.min(100,Math.round(100*window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))||0
const update=()=>{let n=percent();$('#readbar').style.width=n+'%';$('#readpct').textContent=n+'%'}
const savePlace=(flush=false)=>{
 const at=position(),r=reading[key],done=!!marks[key],n=percent()
 if(!r||r.at!==at||r.percent!==n||r.done!==done||r.pin!==pin||lastPlace[i]?.j!==j){
   const time=Date.now()
   reading[key]={at,percent:n,pin,done,time,pending:!!client?.setReading}
   lastPlace[i]={j,at,time,percent:n}
   remember()
   if(!sendLater)sendLater=setTimeout(()=>{sendLater=null;uploadReading(key)},1500)
 }
 if(flush){clearTimeout(sendLater);sendLater=null;uploadReading(key)}
}
const scroll=()=>{update();clearTimeout(delay);delay=setTimeout(()=>{delay=null;savePlace()},300)}
const flush=()=>{if(delay){clearTimeout(delay);delay=null;savePlace(true)}else{clearTimeout(sendLater);sendLater=null;uploadReading(key)}}
const visible=()=>{if(document.hidden)flush()}
window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('pagehide',flush);window.addEventListener('np-flush',flush);document.addEventListener('visibilitychange',visible)
stop=()=>{flush();window.removeEventListener('scroll',scroll);window.removeEventListener('pagehide',flush);window.removeEventListener('np-flush',flush);document.removeEventListener('visibilitychange',visible)}
$('#contents').onclick=()=>{
const headings=nodes.map((node,k)=>({node,k})).filter(x=>x.node.matches('h2,h3'))
const outline=headings.length?'<details class="inside" open><summary>В этой главе</summary>'+headings.map(({node,k})=>'<button class="toc sub'+node.tagName+'" data-jump="'+k+'">'+esc(node.textContent)+'</button>').join('')+'</details><h3>Все главы</h3>':''
openModal(head(title)+outline+chapters.map(([t],k)=>`<a class="toc" href="${bookLink(i,k)}"><small>${marks[bookKey(i,k)]?'✓':k+1}</small>${esc(t)}</a>`).join(''))
modal.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jump(+b.dataset.jump));modal.querySelectorAll('a')[j].onclick=()=>window.scrollTo(0,0)}
$('#locate').onclick=()=>{openModal(head('Поиск по главе')+'<input type="search" id="term" placeholder="Введите слово"><div id="found"></div>')
$('#term').oninput=e=>{const s=e.target.value.trim().toLowerCase(),out=$('#found');out.textContent=''
if(!s)return
nodes.forEach((el,k)=>{let str=el.textContent,at=str.toLowerCase().indexOf(s);if(at<0||out.childElementCount>=60)return
let b=document.createElement('button');b.className='choice';b.textContent=str.slice(Math.max(0,at-35),at+100);b.onclick=()=>{jump(k);el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),2300)};out.append(b)})
if(!out.children.length)out.textContent='Нет совпадений'};$('#term').focus()}
$('#typeset').onclick=()=>{
 openModal(head('Вид страницы')+`
 <div class="pageSettings">
  <div class="fontControl"><span>Размер текста</span><button class="btn" data-do="less" aria-label="Уменьшить текст">А−</button><b id="typeSize"></b><button class="btn" data-do="more" aria-label="Увеличить текст">А+</button></div>
  <div class="themeOptions"><button data-theme="dark">Ночь</button><button data-theme="paper">Бумага</button><button data-theme="day">День</button></div>
  <button class="choice" id="family">Шрифт с засечками</button>
  <button class="choice" id="lines">Увеличенный интервал</button>
  <div id="sampleText" class="fontSample"></div>
 </div>`)
 const refresh=()=>{
  const size=parseInt(getComputedStyle(panel).getPropertyValue('--font'))||18
  $('#typeSize').textContent=size
  modal.querySelector('[data-do=less]').disabled=size<=16
  modal.querySelector('[data-do=more]').disabled=size>=24
  $('#family').setAttribute('aria-pressed',String(!!pref.serif))
  $('#lines').setAttribute('aria-pressed',String(pref.spacing==='wide'))
  modal.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.theme===panel.dataset.theme)))
  const sample=$('#sampleText')
  sample.textContent=nodes.find(el=>el.matches('p')&&el.textContent.length>36)?.textContent.slice(0,150)||title
  sample.style.fontFamily=pref.serif?'Georgia, serif':'inherit'
  sample.style.lineHeight=panel.style.getPropertyValue('--lineheight')
  sample.style.backgroundColor=getComputedStyle(panel).backgroundColor
  sample.style.color=getComputedStyle(panel).color
 }
 refresh()
 modal.querySelectorAll('.pageSettings button').forEach(b=>b.onclick=()=>{
  const anchor=nodes[position()],top=anchor?.getBoundingClientRect().top
  if(b.dataset.theme)pref.theme=b.dataset.theme
  if(b.id==='family')pref.serif=!pref.serif
  if(b.id==='lines')pref.spacing=pref.spacing==='wide'?'regular':'wide'
  write('np.layout',pref);format()
  requestAnimationFrame(()=>{
    if(!panel.isConnected)return
    if(anchor&&scrollY>64)scrollBy(0,anchor.getBoundingClientRect().top-top)
    if($('#sampleText'))refresh()
  })
 })
}
$('#pin').setAttribute('aria-pressed',String(pin>=0));$('#pin').onclick=()=>{let k=position(),was={k:pin}
openModal(head('Закладка главы')+`<p>${esc(nodes[k]?.textContent.slice(0,140))}</p><button class="main" id="pinnew">Запомнить этот абзац</button>${Number.isInteger(was.k)&&was.k>=0?'<button class="choice" id="goto">К сохранённому абзацу</button><button class="choice" id="unpin">Убрать закладку</button>':''}`);$('#pinnew').onclick=()=>{pin=k;$('#pin').setAttribute('aria-pressed','true');savePlace(true);dialog.close();toast('Закладка сохранена')};if($('#goto')){
 $('#goto').onclick=()=>jump(was.k)
 $('#unpin').onclick=()=>{pin=-1;$('#pin').setAttribute('aria-pressed','false');savePlace(true);dialog.close();toast('Закладка удалена')}
}}
$('#checkpage').onclick=e=>{marks[key]=!marks[key];if(!client?.uid)syncMark(key,marks[key]);e.target.textContent=marks[key]?'Прочитано ✓':'Отметить прочитанным';savePlace(true)}
document.title=title+' · '+toc(i,j)
const from=topicFor(Number(location.hash.split('?lesson=')[1]),courses,docs,books)
const section=from?.key===key ? nodes.findIndex(el=>el.matches('h2,h3')&&el.textContent===from.heading) : -1
const destination=section>=0?section:location.hash.endsWith('?pin')&&pin>=0?pin:pos?.at
if(destination>0)jump(Math.min(destination,nodes.length-1))
if(location.hash.endsWith('?pin')&&nodes[pin]){
 const target=nodes[pin]
 target.classList.add('flash');setTimeout(()=>target.classList.remove('flash'),2300)
}
update();savePlace(true);window.dispatchEvent(new Event("np-sync"))
}

function close(){readerId++;stop?.();stop=null}
function search(needle){
 if(!needle)return ''
 return catalogue.flatMap((chapters,i)=>chapters.map(([name],j)=>({name,i,j})))
 .filter(({name,i})=>(name+' '+books[i][0]).toLowerCase().includes(needle)).slice(0,4)
 .map(({name,i,j})=>`<a href="${bookLink(i,j)}">${esc(name)}<small class="hint">${esc(books[i][0])}</small></a>`).join('')
}
function pins(){
 return Object.entries(reading).flatMap(([key,r])=>{
   const [i,j]=key.split('-').map(Number)
   if(!catalogue[i]?.[j]||!Number.isInteger(r?.pin)||r.pin<0)return []
   return [{book:true,label:books[i][0],title:editions[i]?'Страница '+Number(r.pin):toc(i,j),symbol:8,color:books[i][3],
     href:bookLink(i,j)+'?pin',time:r.time,pin:r.pin}]
 })
}
libraryState()
return {close,receive,pins,search,historyCard,shelf,book,bookLink,toc,nextChapter,topicCard,showTopic,select:n=>active=n,counts:()=>[Object.values(marks).filter(Boolean).length,catalogue.slice(0,6).flat().length+Object.keys(editions).length]}
}
