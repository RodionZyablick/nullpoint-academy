// Private drafts live in this tab's memory only. Never put their contents into guest storage.
export function createNotes({get, client, toast, onSaved}) {
  const drafts = new Map()
  let editor
  const message = d => d.remote !== undefined ? 'На другом устройстве появилась другая версия.'
    : d.failed ? 'Не удалось сохранить. Черновик остаётся в этой вкладке.'
    : d.saving ? 'Сохраняю…' : 'Есть изменения'
  function render(id) {
    if (!editor || editor.id !== id || !editor.input.isConnected) return
    const d = drafts.get(id), {status, button, conflict, remote, count, input} = editor
    status.textContent = d ? message(d) : get(id).memo ? 'Сохранено в аккаунте' : 'Автосохранение включено'
    status.classList.toggle('warn', !!d?.failed || d?.remote !== undefined)
    count.textContent = input.value.length + ' / 4000'
    button.disabled = !d || d.saving || d.remote !== undefined
    conflict.hidden = d?.remote === undefined
    remote.textContent = conflict.hidden ? '' : d.remote || 'Текст удалён'
  }
  async function save(id) {
    const d = drafts.get(id)
    if (!d || d.saving || d.remote !== undefined) return
    clearTimeout(d.timer)
    d.saving = true
    d.failed = false
    const value = d.text
    render(id)
    try {
      if (!navigator.onLine) throw Error('offline')
      const result = await client.saveMemo(id, d.base, value)
      if (result.conflict) {
        d.remote = result.value
        if (editor?.id !== id) toast('Версии заметки различаются. Открой «Закладки».')
      } else {
        d.base = value
        if (d.text === value) drafts.delete(id)
        onSaved(id, value)
      }
    } catch {
      d.failed = true
      if (editor?.id !== id) toast('Заметка не сохранена. Открой черновик в «Закладках».')
    } finally {
      d.saving = false
      render(id)
      if (drafts.has(id) && !d.failed && d.remote === undefined) save(id)
    }
  }
  function flush() { for (const id of drafts.keys()) save(id) }
  addEventListener('online', flush)
  addEventListener('beforeunload', e => {
    if (drafts.size) { e.preventDefault(); e.returnValue = true }
  })
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush() })
  function attach(id, box) {
    box.innerHTML = `<div class="memoTitle"><label for="memo">Моя заметка</label><small></small></div>
      <textarea id="memo" maxlength="4000" placeholder="Что стоит запомнить?" autocomplete="off"></textarea>
      <div class="memoSave"><span role="status"></span><button class="btn" id="saveMemo">Сохранить</button></div>
      <div class="conflict" hidden><strong>Версия из аккаунта</strong><p></p>
      <div class="group"><button class="btn" id="useRemote">Взять из аккаунта</button>
      <button class="btn" id="useLocal">Заменить моим текстом</button></div></div>`
    const el = s => box.querySelector(s)
    const input = el('textarea'), button = el('#saveMemo')
    editor = {id, input, button, status:el('[role=status]'), conflict:el('.conflict'), remote:el('p'), count:el('small')}
    input.value = drafts.get(id)?.text ?? get(id).memo ?? ''
    input.oninput = () => {
      const d = drafts.get(id) || {base:get(id).memo ?? ''}
      clearTimeout(d.timer)
      d.text = input.value
      d.failed = false
      drafts.set(id,d)
      if (!d.saving && d.remote === undefined && d.text === d.base) drafts.delete(id)
      else d.timer = setTimeout(() => save(id), 1400)
      render(id)
    }
    input.onkeydown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {e.preventDefault(); save(id)}
    }
    button.onclick = () => save(id)
    el('#useRemote').onclick = () => {
      const d = drafts.get(id)
      if (d?.remote === undefined) return
      clearTimeout(d.timer)
      input.value = d.remote
      drafts.delete(id)
      onSaved(id, d.remote)
      render(id)
    }
    el('#useLocal').onclick = () => {
      const d = drafts.get(id)
      if (d?.remote === undefined) return
      d.base = d.remote
      delete d.remote
      save(id)
    }
    render(id)
  }
  return {attach, flush, draft:id => drafts.get(id)?.text, detach(){editor = null; flush()}}
}

export function savedView({main, courses, tracks, trackOf, get, notes, library, active, escape, icon, mark}) {
  const normalize = str => str.toLowerCase().replaceAll('ё','е').trim()
  const items = library.pins()
  for (const lesson of courses) {
    const id = lesson.id, row = get(id), draft = notes?.draft(id)
    const memo = notes ? (draft ?? row.memo ?? '') : ''
    const hasNote = !!memo || draft !== undefined
    if (!row.saved && !hasNote) continue
    const track = trackOf(id)
    items.push({id, saved:row.saved, hasNote, memo, draft:draft !== undefined,
      title:lesson.title, label:tracks[track][1], color:tracks[track][2],
      symbol:track, href:'#read/'+id+(hasNote?'?memo':''), time:row.touched || 0})
  }
  items.sort((a,b) => Number(!!b.draft)-Number(!!a.draft) || b.time-a.time)
  const filters = [['Все',()=>true],['Уроки',i=>i.saved],['Книги',i=>i.book]]
  if (notes) filters.push(['Заметки',i=>i.hasNote])
  const oldSearch = main.querySelector('.noteTools input')
  const focused = oldSearch && document.activeElement === oldSearch
  const selected = main.querySelector('.noteTabs [aria-pressed=true]')?.dataset.tab
  main.innerHTML = `<section class="notebook">
    <h1>Закладки и заметки</h1>
    <p class="shelfIntro">${notes?'Здесь собраны твои заметки, уроки и абзацы из книг.':'Закладки хранятся в этом браузере. Для личных заметок нужен одобренный аккаунт.'}</p>
    <div class="noteTools"><label>${icon(10)}<input type="search" aria-label="Поиск по закладкам" placeholder="${notes?'Название или текст заметки':'Название урока или главы'}" autocomplete="off"></label>
    <div class="noteTabs">${filters.map(([name,test],i)=>`<button class="pill" aria-pressed="${!i}" data-tab="${i}">${name} <b>${items.filter(test).length}</b></button>`).join('')}</div></div>
    <div class="noteGrid"></div></section>`
  const input = main.querySelector('input'), grid = main.querySelector('.noteGrid')
  if(oldSearch){
    input.value = oldSearch.value
    if(focused){input.focus({preventScroll:true});input.setSelectionRange(oldSearch.selectionStart,oldSearch.selectionEnd)}
  }
  let tab = filters[selected] ? Number(selected) : 0
  function draw() {
    const query = normalize(input.value)
    const results = items.filter(i=>filters[tab][1](i) && normalize([i.title,i.label,i.memo].join(' ')).includes(query))
    grid.innerHTML = results.map(i=>`<article style="--accent:${i.color}">
      <a href="${i.href}"><small>${icon(i.symbol)}${escape(i.label)}</small>
      <h3>${escape(i.title)}</h3>
      ${i.hasNote?`<p>${escape(i.memo || 'Пустой черновик')}</p>`:''}
      <span>${i.book?'К абзацу '+(i.pin+1):i.draft?'Открыть черновик':i.hasNote?'К заметке':'К уроку'} →</span></a>
      ${i.book?'':mark(i.id)}</article>`).join('')
    if (results.length) return
    grid.innerHTML = query ? '<div class="empty">Совпадений нет. Попробуй другое слово.</div>'
      : `<div class="empty"><h3>${tab===2?'Запомни абзац в книге':tab===3?'Добавь первую заметку':'Сохрани материал на потом'}</h3>
      <p>${tab===3?'Открой урок и запиши свою мысль под заданиями.':'Нажми на значок закладки в уроке или выбери «Запомнить этот абзац» в читалке.'}</p>
      <div class="group"><a class="btn" href="#track/${active}">К урокам</a><a class="btn" href="#books/${active}">К книгам</a></div></div>`
  }
  input.oninput = draw
  const tabs = main.querySelectorAll('[data-tab]')
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(+t.dataset.tab===tab)))
  tabs.forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));draw()})
  draw()
}
