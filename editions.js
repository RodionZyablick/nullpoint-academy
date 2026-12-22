export const outlines={"6": [["Обложка", 1], ["Introduction", 18], ["Part 1 – Learning the Shell", 25], ["1 – What Is the Shell?", 26], ["2 – Navigation", 31], ["3 – Exploring the System", 37], ["4 – Manipulating Files and Directories", 50], ["5 – Working with Commands", 68], ["6 – Redirection", 80], ["7 – Seeing the World as the Shell Sees It", 95], ["8 – Advanced Keyboard Tricks", 108], ["9 – Permissions", 117], ["10 – Processes", 137], ["Part 2 – Configuration and the Environment", 157], ["11 – The Environment", 158], ["12 – A Gentle Introduction to vi(m)", 174], ["13 – Customizing the Prompt", 195], ["Part 3 – Common Tasks and Essential Tools", 205], ["14 – Package Management", 206], ["15 – Storage Media", 217], ["16 – Networking", 240], ["17 – Searching for Files", 256], ["18 – Archiving and Backup", 273], ["19 – Regular Expressions", 291], ["20 – Text Processing", 313], ["21 – Formatting Output", 357], ["22 – Printing", 379], ["23 – Compiling Programs", 392], ["Part 4 – Writing Shell Scripts", 405], ["24 – Writing Your First Script", 406], ["25 – Starting a Project", 413], ["26 – Top-Down Design", 425], ["27 – Flow Control: Branching with if", 436], ["28 – Reading Keyboard Input", 453], ["29 – Flow Control: Looping with while / until", 466], ["30 – Troubleshooting", 477], ["31 – Flow Control: Branching with case", 493], ["32 – Positional Parameters", 500], ["33 – Flow Control: Looping with for", 517], ["34 – Strings and Numbers", 524], ["35 – Arrays", 547], ["36 – Exotica", 562], ["Index", 584], ["Colophon", 597]], "7": [["Обложка", 1], ["Preface", 15], ["1 An Overview of Networks", 25], ["2 Ethernet Basics", 59], ["3 Advanced Ethernet", 81], ["4 Wireless LANs", 105], ["5 Other LANs", 147], ["6 Links", 161], ["7 Packets", 173], ["8 Abstract Sliding Windows", 191], ["9 IP version 4", 213], ["10 IPv4 Companion Protocols", 241], ["11 IPv6", 265], ["12 IPv6 Additional Features", 285], ["13 Routing-Update Algorithms", 303], ["14 Large-Scale IP Routing", 331], ["15 Border Gateway Protocol (BGP)", 345], ["16 UDP Transport", 373], ["17 TCP Transport Basics", 405], ["18 TCP Issues and Alternatives", 431], ["19 TCP Reno and Congestion Management", 455], ["20 Dynamics of TCP", 483], ["21 Further Dynamics of TCP", 505], ["22 Newer TCP Implementations", 527], ["23 Queuing and Scheduling", 565], ["24 Token Bucket Rate Limiting", 597], ["25 Quality of Service", 615], ["26 Network Management and SNMP", 645], ["27 SNMP versions 2 and 3", 681], ["28 Security", 713], ["29 Public-Key Encryption", 751], ["30 Mininet", 793], ["31 Network Simulations: ns-2", 839], ["32 The ns-3 Network Simulator", 889], ["33 Bibliography", 907], ["Exercise-Numbering Conversion Tables", 909], ["34 Selected Solutions", 921], ["Indices and tables", 935], ["Bibliography", 937], ["Index", 947]], "8": [["Обложка", 1], ["Preface", 13], ["1 The Mental Landscape", 16], ["2 Names and Things", 34], ["3 Control", 89], ["4 Subroutines", 160], ["5 Objects and Classes", 220], ["6 Introduction to GUI Programming", 287], ["7 Arrays, ArrayLists, and Records", 355], ["8 Correctness, Robustness, Efficiency", 413], ["9 Linked Data Structures and Recursion", 457], ["10 Generic Programming and Collection Classes", 515], ["11 I/O Streams, Files, and Networking", 576], ["12 Threads and Multiprocessing", 630], ["13 GUI Programming Continued", 697], ["Appendix: Source Files", 752], ["Glossary", 761]]}
export const editions={
 8:{title:'Introduction to Programming Using Java',name:'Java',author:'David J. Eck',edition:'9.0 · JavaFX',color:'#ffc19f',pages:773,source:'https://math.hws.edu/javanotes/',file:'java.pdf',license:'4.0'},
 6:{title:'The Linux Command Line',name:'Linux',author:'William Shotts',edition:'Seventh Internet Edition · 25.12A',color:'#a2e3ad',pages:597,source:'https://linuxcommand.org/tlcl.php',file:'linux.pdf',license:'3.0/us',start:26},
 7:{title:'An Introduction to Computer Networks',name:'Networks',author:'Peter L. Dordal',edition:'Second Edition · 2.0.11',color:'#98ceff',pages:967,source:'https://intronetworks.cs.luc.edu/',file:'network.pdf',license:'3.0',start:25}
}
export function mountPDF({i,active,root,start,pin,save,head,open,ic,esc,account}){
 const spec=editions[i],src='./library/editions/'+spec.file
 const $=sel=>root.querySelector(sel)
 let textMode=false,paragraphSize=18
 let position=0,zoom=1,loading,doc,task,revision=0,closed=false,resize
 const initial=Math.max(1,Math.min(spec.pages,start||1))
 root.innerHTML=`<section class="folio pdfBook" style="--a:${spec.color}">
 <div class="readerbar"><a href="#books/${active}" aria-label="Книги">${ic(8)}<span>Книги</span></a><button id="contents" class="pill">Главы</button>
 <button id="pdfZoomOut" class="icon" aria-label="Уменьшить">−</button><button id="pdfZoomIn" class="icon" aria-label="Увеличить">+</button>
 <button id="pin" class="icon" aria-label="Закладка">${ic(9)}</button><div id="readbar"></div></div>
 <div class="pdfName"><span>${spec.title}</span><button class="pill" id="pdfText" aria-pressed="false">Текст</button></div>
 <div class="paperWindow" tabindex="0"><div class="pdfStatus" role="status">Открываю PDF…</div><canvas hidden></canvas><article class="extract" hidden></article></div>
 <form class="pdfTurn"><button type="button" id="prevPage" aria-label="Предыдущая страница">←</button>
 <label><input id="pageNum" value="${initial}" inputmode="numeric" type="number" min="1" max="${spec.pages}" required aria-label="Страница"> / ${spec.pages}</label>
 <button type="submit" class="btn">Перейти</button><button type="button" id="nextPage" aria-label="Следующая страница">→</button></form>
 <footer>${account?'<small data-sync></small> · ':''}<a href="${src}" download>Скачать PDF</a><br>${spec.author} · ${spec.edition} · <a target="_blank" rel="noreferrer" href="${spec.source}">${new URL(spec.source).hostname}</a> · <a href="https://creativecommons.org/licenses/${i===8?'by-nc-sa':'by-nc-nd'}/${spec.license}/" target="_blank" rel="noreferrer">CC BY-NC-${i===8?'SA':'ND'} ${spec.license}</a> · Оригинал без изменений</footer></section>`
 document.title=spec.title+' · NULLPOINT'
 const box=$('.paperWindow'),canvas=$('canvas'),input=$('#pageNum'),msg=$('.pdfStatus')
 const controls=(n)=>{
   $('#prevPage').disabled=n<=1
   $('#nextPage').disabled=n>=spec.pages
   $('#pdfZoomIn').disabled=textMode?paragraphSize>=26:zoom>=3
   $('#pdfZoomOut').disabled=textMode?paragraphSize<=16:zoom<=1
   $('#pin').setAttribute('aria-pressed',String(pin===n))
   $('#readbar').style.width=n/spec.pages*100+'%'
 }
 function problem(){
   if(closed)return
   msg.hidden=false;msg.textContent='Не удалось отобразить страницу. Открой оригинал по ссылке «Скачать PDF» ниже.'
 }
 async function show(n,change=true){
   if(!doc||closed)return
   n=Math.max(1,Math.min(spec.pages,n))
   const token=++revision
   task?.cancel()
   try{
    const page=await doc.getPage(n)
    if(token!==revision||closed)return
    if(textMode){
      const content=await page.getTextContent()
      if(token!==revision||closed)return
      const out=$('.extract')
      const lines=[]
      let last=null
      for(const item of content.items){
        if(!item.str?.trim())continue
        const y=item.transform[5],size=Math.max(1,item.height)
        const prev=lines.at(-1)
        if(last&&Math.abs(y-last.y)<size*.45)prev.text+=(item.transform[4]-last.right>size*.1?' ':'')+item.str
        else lines.push({y,size,text:item.str.trim()})
        last={y,right:item.transform[4]+item.width}
      }
      out.replaceChildren()
      let prev
      for(const line of lines){
        const paragraph=!prev||prev.y-line.y>line.size*1.65||prev.y<line.y||Math.abs(prev.size-line.size)>1.5
        if(paragraph)out.append(document.createElement('p'))
        const p=out.lastChild
        if(p.textContent.endsWith('-')&&/^[a-z]/.test(line.text))p.textContent=p.textContent.slice(0,-1)+line.text
        else p.textContent+=(p.textContent?' ':'')+line.text
        prev=line
      }
      if(!lines.length)out.textContent='На странице нет текстового слоя. Открой PDF, чтобы увидеть иллюстрации.'
      out.style.fontSize=paragraphSize+'px'
      out.hidden=false;canvas.hidden=true
    }else{
    const width=Math.round(box.clientWidth*zoom)
    const scale=width/page.getViewport({scale:1}).width
    const viewport=page.getViewport({scale:scale*Math.min(2.5,2400/width)})
    const tmp=document.createElement('canvas')
    tmp.width=Math.ceil(viewport.width);tmp.height=Math.ceil(viewport.height)
    task=page.render({canvasContext:tmp.getContext('2d'),viewport})
    await task.promise
    if(closed||token!==revision)return
    canvas.width=tmp.width;canvas.height=tmp.height;canvas.style.width=width+'px'
    canvas.getContext('2d').drawImage(tmp,0,0)
    canvas.setAttribute('aria-label',spec.title+' · страница '+n)
    canvas.hidden=false;$('.extract').hidden=true
    }
    msg.hidden=true
    position=n;input.value=n;controls(n)
    if(change){
      box.scrollTop=box.scrollLeft=0
      if(root.getBoundingClientRect().top<0)window.scrollTo(0,0)
      save(n,pin)
    }
   }catch(e){if(e.name!=='RenderingCancelledException'&&token===revision)problem()}
 }
 controls(initial)
 $('#prevPage').onclick=()=>show(position-1)
 $('#nextPage').onclick=()=>show(position+1)
 $('.pdfTurn').onsubmit=e=>{e.preventDefault();input.blur();show(+input.value)}
 $('#pdfText').onclick=e=>{
   if(!position)return
   textMode=!textMode
   e.currentTarget.textContent=textMode?'PDF':'Текст'
   e.currentTarget.setAttribute('aria-pressed',String(textMode))
   show(position,false)
 }
 const resizeType=delta=>{paragraphSize=Math.max(16,Math.min(26,paragraphSize+delta));$('.extract').style.fontSize=paragraphSize+'px';controls(position)}
 $('#pdfZoomOut').onclick=()=>{if(textMode)return resizeType(-2);zoom=Math.max(1,zoom-.5);show(position,false)}
 $('#pdfZoomIn').onclick=()=>{if(textMode)return resizeType(2);zoom=Math.min(3,zoom+.5);show(position,false)}
 $('#contents').onclick=()=>{
   open(head('Оглавление')+'<div class="chapterList"><input id="pdfSearch" type="search" placeholder="Найти главу" aria-label="Найти главу"><div id="chapterResults"></div></div>')
   const query=document.querySelector('#pdfSearch'),results=document.querySelector('#chapterResults')
   const draw=()=>{
     results.innerHTML=outlines[i].filter(([title])=>title.toLowerCase().includes(query.value.toLowerCase().trim())).map(([t,n])=>`<button class="choice" data-page="${n}">${esc(t)} · ${n}</button>`).join('')||'Нет совпадений'
   }
   draw();query.oninput=draw
   results.onclick=e=>{const b=e.target.closest('[data-page]');if(b){document.querySelector('dialog').close();show(+b.dataset.page)}}
 }
 $('#pin').onclick=()=>{
   if(!position)return
   open(head('Закладка')+`<button class="main" id="pdfMark">Запомнить страницу ${position}</button>`+(pin>0?`<button class="choice" id="pdfJump">Открыть страницу ${pin}</button><button class="choice" id="pdfDelete">Удалить закладку</button>`:''))
   const mark=n=>{pin=n;save(position,pin);controls(position);document.querySelector('dialog').close()}
   document.querySelector('#pdfMark').onclick=()=>mark(position)
   if(pin>0){
     document.querySelector('#pdfJump').onclick=()=>{document.querySelector('dialog').close();show(pin)}
     document.querySelector('#pdfDelete').onclick=()=>mark(-1)
   }
 }
 const fit=()=>{clearTimeout(resize);resize=setTimeout(()=>{if(position)show(position,false)},200)}
 window.addEventListener('resize',fit)
 const key=e=>{
   if(e.target.matches('input,button')||document.querySelector('dialog[open]'))return
   if(['ArrowLeft','ArrowRight'].includes(e.key)&&zoom===1){e.preventDefault();show(position+(e.key==='ArrowRight'?1:-1))}
 }
 window.addEventListener('keydown',key)
 let touch
 box.ontouchstart=e=>{touch=e.touches.length===1&&zoom===1?e.touches[0]:null}
 box.ontouchend=e=>{if(!touch||!position)return;const p=e.changedTouches[0],x=p.clientX-touch.clientX;if(Math.abs(x)>65&&Math.abs(p.clientY-touch.clientY)<36)show(position+(x>0?-1:1));touch=null}
 async function load(){
   const pdf=await import('./library/editions/pdf.min.mjs')
   if(closed)return
   pdf.GlobalWorkerOptions.workerSrc=new URL('./library/editions/pdf.worker.min.mjs',import.meta.url).href
   loading=pdf.getDocument({url:src,isEvalSupported:false,useWasm:false,useSystemFonts:true,disableAutoFetch:true,disableStream:true,rangeChunkSize:262144})
   doc=await loading.promise
   if(!closed)document.title=spec.title+' · NULLPOINT'
   if(!closed)await show(initial)
 }
 load().catch(problem)
 return ()=>{closed=true;clearTimeout(resize);task?.cancel();loading?.destroy().catch(()=>{});window.removeEventListener('keydown',key);window.removeEventListener('resize',fit)}
}
