// Only the static runtime, the exercise fixtures, and the editor text enter the sandbox.
// A new opaque-origin frame and worker are disposed of after every run.
const cache=new Map()
async function engine(lang) {
  if(cache.has(lang))return cache.get(lang)
  const basename=lang==='py'?'micropython':'sql-wasm'
  const results=await Promise.all([lang==='py'?'.mjs':'.js','.wasm'].map(async(ext,i)=>{
    const res=await fetch(new URL('./engines/'+basename+ext,import.meta.url))
    if(!res.ok)throw new Error('Не удалось загрузить среду. Проверь интернет и попробуй ещё раз.')
    return i?res.arrayBuffer():res.text()
  }))
  cache.set(lang,results)
  return results
}
function workerMain(){
  self.onmessage=async({data:{lang,code,wasm,tests,schema}})=>{
    const report=self.postMessage.bind(self)
    let output=''
    function print(s){
      if(output.length<2048)output+=(s+'\n').slice(0,2048-output.length)
    }
    try{
      const results=[]
      if(lang==='py'){
        const address=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}))
        const vm=await loadMicroPython({url:address,stdout:print,stderr:print,stdin:()=>null})
        URL.revokeObjectURL(address)
        vm.runPython('import json as _np_json')
        vm.runPython(code)
        for(const args of tests){
           vm.runPython('_np_result = _np_json.dumps(solve(*'+JSON.stringify(args)+'))')
          const raw=vm.globals.get('_np_result')
          if(typeof raw!=='string'||raw.length>4000)throw new Error('Функция вернула слишком много данных.')
          results.push(JSON.parse(raw))
        }
      }else{
        const SQL=await initSqlJs({wasmBinary:new Uint8Array(wasm)})
        for(const rows of tests){
          const db=new SQL.Database()
          try{
            db.run(schema)
            for(const [name,values] of Object.entries(rows)){
              for(const row of values)db.run('INSERT INTO '+name+' VALUES ('+row.map(()=>'?').join(',')+')',row)
            }
            db.run('PRAGMA query_only = ON')
            const statements=db.iterateStatements(code)
            const stmt=statements.next().value
            if(!stmt)throw new Error('Напиши один запрос SELECT.')
            const table=[]
            while(stmt.step()){
              const row=stmt.get()
              if(table.length>40||JSON.stringify(row).length>2000)throw new Error('Слишком большой результат. Проверь выборку.')
              table.push(row)
            }
            if(!statements.next().done)throw new Error('Оставь один запрос SELECT.')
            results.push(table)
          }finally{db.close()}
        }
      }
      report({results,output})
    }catch(error){report({error:String(error?.message||error).slice(-800),output})}
  }
}
const frameHTML=`<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:; worker-src blob:; connect-src blob:; base-uri 'none'; form-action 'none'"><script>
addEventListener('message',e=>{
 if(e.source!==parent||!e.ports.length)return
 const port=e.ports[0],{source,payload}=e.data
 const u=URL.createObjectURL(new Blob([source],{type:'text/javascript'}))
 const worker=new Worker(u)
 const end=value=>{worker.terminate();URL.revokeObjectURL(u);port.postMessage(value)}
 worker.onmessage=e=>end(e.data)
 worker.onerror=e=>end({error:'Среда не запустилась. '+(e.message||'Проверь поддержку WebAssembly.')})
 port.onmessage=()=>worker.terminate()
 worker.postMessage(payload,[payload.wasm])
},{once:true})
</script>`
export async function evaluateCode(task,code,all,signal){
  const [runtime,wasm]=await engine(task.lang)
  if(signal?.aborted)throw new Error('Запуск остановлен.')
  const count=all?task.tests.length:1
  const tests=task.tests.slice(0,count).map(([input])=>input)
  return new Promise((resolve,reject)=>{
    const frame=document.createElement('iframe')
    frame.setAttribute('sandbox','allow-scripts')
    frame.hidden=true
    const channel=new MessageChannel()
    const abort=()=>finish(null,'Запуск остановлен.')
    const timer=setTimeout(()=>finish(null,'Время вышло. Проверь условие выхода из цикла или объём результата.'),4500)
    function finish(result,err){
      clearTimeout(timer)
      signal?.removeEventListener('abort',abort)
      channel.port1.postMessage('stop')
      channel.port1.close()
      frame.remove()
      if(err)reject(new Error(err))
      else resolve(result)
    }
    signal?.addEventListener('abort',abort,{once:true})
    channel.port1.onmessage=({data})=>{
      if(data&&typeof data.error==='string')return finish({error:data.error.slice(0,850),output:String(data.output||'').slice(0,2048)})
      if(!Array.isArray(data?.results)||data.results.length!==count)return finish(null,'Не удалось прочитать результат программы.')
      try{
        const rows=data.results.map((actual,i)=>({actual,ok:JSON.stringify(actual)===JSON.stringify(task.tests[i][1])}))
        finish({rows,output:String(data.output||'').slice(0,2048)})
      }catch{finish(null,'Нужны простые числа, строки или списки.')}
    }
    frame.onload=()=>{
      const source=runtime.replaceAll('import.meta.url','self.location.href').replace('export default _createMicroPythonModule;','').replace('export async function loadMicroPython','async function loadMicroPython')+'\n;('+workerMain.toString()+')()'
      frame.contentWindow.postMessage({source,payload:{lang:task.lang,wasm,tests,code,schema:task.schema}},'*',[channel.port2])
    }
    frame.srcdoc=frameHTML
    document.body.append(frame)
  })
}
