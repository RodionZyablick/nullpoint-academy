import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,GoogleAuthProvider,signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'
import {getFirestore,runTransaction,doc,getDocFromServer,getDocsFromServer,setDoc,updateDoc,collection,query,limit,startAfter,serverTimestamp,onSnapshot,orderBy,documentId} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js'

export async function connect(config){
 const app=initializeApp(config,'academy')
 const auth=initializeAuth(app,{persistence:browserSessionPersistence,popupRedirectResolver:browserPopupRedirectResolver})
 const db=getFirestore(app)
 await auth.authStateReady()
 const user=auth.currentUser
 const login=async()=>{const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await signInWithPopup(auth,provider);location.reload()}
 const logout=async()=>{await signOut(auth);location.replace(location.pathname)}
 if(!user)return {login}
 const {uid,email}=user
 const request=doc(db,'requests',uid)
 const owner=doc(db,'owners',uid)
 const session={email,logout,uid,role:'error'}
 try{
 const admin=(await getDocFromServer(owner)).data()?.enabled===true
 const role=admin?'owner':(await getDocFromServer(request)).data()?.role||'guest'
 if(role==='guest')session.apply=async()=>{await setDoc(request,{email,role:'pending'});location.reload()}
 if(admin){
   const vault=doc(db,'vault','lessons')
   const valid=rows=>Array.isArray(rows)&&rows.length===24&&rows.every((x,i)=>x.id===i+102&&x.track===Math.floor(i/4)&&x.extra===true&&typeof x.title==='string'&&Array.isArray(x.tasks)&&x.tasks.every(t=>Array.isArray(t.choices))&&Array.isArray(x.steps))
   const file=await getDocFromServer(vault)
   if(file.exists()){const rows=JSON.parse(file.data().payload);if(valid(rows))session.vault=rows}
   else session.install=async rows=>{if(!valid(rows))throw Error();await setDoc(vault,{payload:JSON.stringify(rows)})}
 }
 if(admin)session.page=async(after)=>{
 const cursor=after?[startAfter(after)]:[]
 const result=await getDocsFromServer(query(collection(db,'requests'),orderBy(documentId()),...cursor,limit(50)))
 return {rows:result.docs.map(d=>({...d.data(),change:role=>updateDoc(d.ref,{role})})),cursor:result.docs.at(-1)}
 }
 if(admin||role==='student'){
 const reading=collection(db,'users',uid,'reading')
 const docs=await getDocsFromServer(reading)
 session.readings=Object.fromEntries(docs.docs.map(item=>[item.id,{...item.data(),time:item.data().touched.toMillis()}]))

 const ref=collection(db,'users',uid,'lessons')
 const rows=await getDocsFromServer(ref)
 session.lessons=Object.fromEntries(rows.docs.map(d=>[d.id,{...d.data(),touched:d.data().touched?.toMillis()||0}]))
 // Compare the last seen text within the same transaction as the write.
 session.saveMemo=(id,base,memo)=>runTransaction(db,async tx=>{
   const target=doc(ref,String(id))
   const value=(await tx.get(target)).data()?.memo??''
   if(value!==base && value!==memo)return {conflict:true,value}
   if(value!==memo)tx.set(target,{memo,touched:serverTimestamp()},{merge:true})
   return {conflict:false}
 })
 session.write=(id,key,v)=>session.progress("l"+id,key==="visit"?{}:{[key]:v})
 onSnapshot(admin?owner:request,d=>{if(!d.metadata.fromCache&&(admin?d.data()?.enabled!==true:d.data()?.role!=='student'))location.reload()},()=>{document.body.replaceChildren('Доступ изменился. Обнови страницу.')})
 }
 if(role!=='blocked'){
   const progress=collection(db,'users',uid,'progress')
   const checkpoints=await getDocsFromServer(progress)
   session.readings??={}
   session.lessons??={}
   session.sessions={}
   const apply=(key,data)=>{
     const time=data.touched?.toMillis()||0
     if(key.startsWith('b')){
       session.readings[key.slice(1)]={...data,time}
     }else if(key.startsWith('l')){
       const id=key.slice(1)
       session.lessons[id]={...session.lessons[id],...data,touched:time}
     }else{
       try{session.sessions[key]={value:JSON.parse(data.state),time}}catch{}
     }
   }
   for(const d of checkpoints.docs)apply(d.id,d.data())
   const failed=new Map()
   let pending=0,watching=false,watchError=false
   const status=()=>{
     session.sync=watchError||failed.size?'error':pending?'writing':'ok'
     window.dispatchEvent(new Event('np-sync'))
   }
   session.progress=async(key,fields)=>{
     const patch={...failed.get(key),...fields}
     failed.delete(key)
     pending++;status()
     try{
       await setDoc(doc(progress,key),{...patch,touched:serverTimestamp()},{merge:true})
     }catch(error){
       failed.set(key,{...patch,...failed.get(key)})
       throw error
     }finally{pending--;status()}
   }
   session.retry=()=>{if(watchError){watchError=false;watching=false;session.listen();status()}for(const [k,d] of Array.from(failed))session.progress(k,d).catch(()=>{})}
   addEventListener('online',session.retry)
   session.setReading=(key,row)=>session.progress('b'+key,row)
   session.record=(key,value)=>{
     session.sessions[key]={value,time:Date.now()}
     return session.progress(key,{state:JSON.stringify(value)})
   }
   session.listen=()=>{
     if(watching)return
     watching=true
     onSnapshot(progress,snapshot=>{
       if(snapshot.metadata.fromCache)return
       let changed=false
       for(const change of snapshot.docChanges()){
         const d=change.doc
         if(change.type==='removed'||d.metadata.hasPendingWrites)continue
         apply(d.id,d.data())
         changed=true
       }
       if(changed)window.dispatchEvent(new Event('np-progress'))
     },()=>{watchError=true;status()})
   }
   status()
 }
 session.role=role
 }catch{return {uid,email,role:'error',logout}}
 return session
}
