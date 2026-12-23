// Guest answers stay in this tab. Account answers are saved separately per question.
const answers = new Map()
export function responses(client,id,row){
  const stored=answers.get((client?.uid||'guest')+':'+id)||[]
  if(!client?.progress)return stored
  return [0,1,2].map(i=>{try{return JSON.parse(row['a'+i])}catch{return stored[i]}})
}
const $ = selector => document.querySelector(selector)
const listIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/></svg>'

export function courseControls({tracks,active,completed,icon,open,head}) {
  const strip=$('.switch'), hero=$('.hero')
  const select=strip.querySelector('.active')
  const all=document.createElement('button')
  all.type='button'
  all.className='allTracks icon'
  all.setAttribute('aria-label','Все направления')
  all.innerHTML=icon(6)
  strip.after(all)
  strip.scrollLeft=select.offsetLeft-(strip.clientWidth-select.offsetWidth)/2
  all.onclick=()=>{
    open(head('Направления')+'<div class="courseList">'+tracks.map(([,name,color,,ids],i)=>{
      const count=completed(i)
      return `<a href="#track/${i}" style="--tone:${color}" ${active===i?'aria-current="page"':''}>${icon(i)}<span>${name}<i><u style="width:${100*count/ids.length}%"></u></i></span><small>${count}/${ids.length}</small></a>`
    }).join('')+'</div>')
  }
  let touch
  hero.addEventListener('touchstart',e=>{
    const point=e.touches[0]
    touch=e.touches.length===1 && point.clientX>28 && point.clientX<innerWidth-28 && !e.target.closest('a,button') ? point : null
  },{passive:true})
  hero.addEventListener('touchmove',e=>{
    if(e.touches.length!==1||touch && Math.abs(e.touches[0].clientY-touch.clientY)>52)touch=null
    if(!touch)return
    const dx=Math.abs(e.touches[0].clientX-touch.clientX),dy=Math.abs(e.touches[0].clientY-touch.clientY)
    if(e.cancelable&&dx>12&&dx>2*dy)e.preventDefault()
  },{passive:false})
  hero.addEventListener('touchcancel',()=>{touch=null})
  hero.addEventListener('touchend',e=>{
    if(!touch)return
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
    touch=null
    if(Math.abs(dx)<56||Math.abs(dx)<2*Math.abs(dy)||window.getSelection()?.toString())return
    if(e.cancelable)e.preventDefault()
    location.hash='track/'+(active+(dx<0?1:-1)+tracks.length)%tracks.length
  },{passive:false})
}

export function lessonControls({id,client,record,uid,passed,total,open,head,icon,getFont,setFont}) {
  const root=$('article.reader'), bar=root.querySelector('.bar2')
  const forms=[...root.querySelectorAll('form.question')]
  const key=(uid || 'guest')+':'+id
  const stored=answers.get(key)||[]
  let restoring=true,delay
  const dirty=new Set()
  if(client?.progress)forms.forEach((_,i)=>{
    try{
      const a=JSON.parse(record['a'+i])
      if(a && typeof a==='object')stored[i]=a
    }catch{}
  })
  function upload(){
    clearTimeout(delay)
    if(!client?.progress||!dirty.size)return
    const patch={}
    for(const i of dirty)patch['a'+i]=JSON.stringify(stored[i])
    dirty.clear()
    Object.assign(client.lessons[id]??={},patch)
    client.progress('l'+id,patch).catch(()=>{})
  }
  function changed(i,now){
    answers.set(key,stored)
    if(restoring||!client?.progress)return
    dirty.add(i)
    clearTimeout(delay)
    if(now)upload()
    else delay=setTimeout(upload,450)
  }
  const hidden=()=>{if(document.hidden)upload()}
  document.addEventListener('visibilitychange',hidden)
  window.addEventListener('np-flush',upload)
  window.addEventListener('pagehide',upload)
  const counter=document.createElement('span')
  counter.className='quizCount'
  counter.setAttribute('role','status')
  root.querySelector('.quiz h3').append(counter)
  const count=()=>{counter.textContent=passed.size+' из '+total}
  count()
  forms.forEach((form,i)=>{
    const input=form.querySelector('input'),choices=[...form.querySelectorAll('.choice')]
    const next=document.createElement('button')
    next.type='button'
    next.className='nextTask'
    next.hidden=true
    form.append(next)
    function refresh(){
      const missing=forms.findIndex((_,n)=>!passed.has(n))
      next.textContent=missing<0?'К завершению ↓':'К вопросу '+(missing+1)+' →'
      next.hidden=!passed.has(i)
    }
    next.onclick=()=>{
      const missing=forms.findIndex((_,n)=>!passed.has(n))
      const target=forms[missing]||$('#finish')
      target.scrollIntoView({block:'center'})
      target.tabIndex=-1
      target.focus({preventScroll:true})
    }
    form.addEventListener('submit',e=>{
      const ok=passed.has(i)
      stored[i]={value:input?.value,index:choices.indexOf(e.submitter),submitted:true}
      changed(i,true)
      form.dataset.answer=ok?'yes':'no'
      count()
      forms.forEach(f=>f.updateButton())
    })
    form.updateButton=refresh
    if(input)input.maxLength=90
    if(input)input.addEventListener('input',()=>{
      stored[i]={value:input.value}
      changed(i,false)
      passed.delete(i)
      form.querySelector('.result').textContent=''
      delete form.dataset.answer
      count()
      forms.forEach(f=>f.updateButton())
    })
  })
  forms.forEach((form,i)=>{
    const saved=stored[i]
    if(!saved)return
    const input=form.querySelector('input')
    if(input)input.value=saved.value??''
    if(saved.submitted){
      const btn=input?form.querySelector('.btn'):form.querySelectorAll('.choice')[saved.index]
      if(btn)form.requestSubmit(btn)
    }
  })
  restoring=false
  if(client?.progress)root.querySelector('.quiz h3').insertAdjacentHTML('afterend','<small data-sync role="status"></small>')
  const contents=$('#lessonIndex')
  contents.innerHTML=listIcon+'<span>Разделы</span>'
  const sections=[
    ['Начало урока','h1'],['Пример','.block'],['Как это работает','h2'],['Код',':scope > pre'],
    ['Разбор по шагам','ol'],['Материал по теме','.topicLink'],['Проверка знаний','.quiz'],
    ['Практика кода','.codeFromLesson'],['Моя заметка','.memoEditor'],['Завершение','#finish']
  ].map(([name,selector])=>[name,root.querySelector(selector)]).filter(([,el])=>el)
  contents.onclick=()=>{
    const current=sections.reduce((value,[,el],i)=>el.getBoundingClientRect().top<140?i:value,0)
    open(head('В этом уроке')+'<div class="lessonNav">'+sections.map(([name,el],i)=>
      `<button data-part="${i}" ${i===current?'aria-current="location"':''}><small>${String(i+1).padStart(2,'0')}</small>${name}${el.matches('.quiz')?'<small>'+counter.textContent+'</small>':''}</button>`
    ).join('')+'</div>')
    document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{
      const el=sections[+b.dataset.part][1]
      $('dialog').close()
      el.scrollIntoView({block:'start'})
      el.tabIndex=-1
      el.focus({preventScroll:true})
    })
  }
  $('#lessonStyle').onclick=()=>{
    open(head('Чтение')+`<div class="fontControl"><span>Размер текста</span><button class="btn" id="smaller" aria-label="Уменьшить текст">А−</button><b id="fontSize"></b><button class="btn" id="larger" aria-label="Увеличить текст">А+</button></div><p class="fontSample">Так выглядит текст урока.</p><button class="choice focusSwitch" aria-pressed="${document.body.classList.contains('focused')}">${icon(16)} Скрыть нижнее меню</button>`)
    const update=delta=>{
      const anchor=[...root.querySelectorAll('h1,h2,p,li,form,pre')].find(el=>el.getBoundingClientRect().bottom>78)
      const top=anchor?.getBoundingClientRect().top
      setFont(getFont()+delta)
      $('#fontSize').textContent=getFont()
      $('#smaller').disabled=getFont()<=16
      $('#larger').disabled=getFont()>=24
      if(anchor&&scrollY>70)scrollBy(0,anchor.getBoundingClientRect().top-top)
    }
    $('#smaller').onclick=()=>update(-1)
    $('#larger').onclick=()=>update(1)
    $('.focusSwitch').onclick=e=>e.currentTarget.setAttribute('aria-pressed',document.body.classList.toggle('focused'))
    update(0)
  }
  const meter=document.createElement('div')
  meter.className='lessonMeter'
  bar.append(meter)
  const progress=()=>{
    const rect=root.getBoundingClientRect()
    const ratio=Math.min(1,Math.max(0,(bar.offsetHeight-rect.top)/Math.max(1,rect.height-innerHeight+bar.offsetHeight+70)))
    meter.style.transform='scaleX('+ratio+')'
  }
  const observer=new ResizeObserver(progress)
  observer.observe(root)
  addEventListener('scroll',progress,{passive:true})
  addEventListener('resize',progress)
  progress()
  return ()=>{
    upload()
    document.removeEventListener('visibilitychange',hidden)
    window.removeEventListener('np-flush',upload)
    window.removeEventListener('pagehide',upload)
    observer.disconnect()
    removeEventListener('scroll',progress)
    removeEventListener('resize',progress)
    document.body.classList.remove('focused')
  }
}
