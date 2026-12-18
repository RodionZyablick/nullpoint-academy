import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,signInWithPopup,GoogleAuthProvider,signOut} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'
import {getFirestore,doc,getDocFromServer,getDocsFromServer,setDoc,updateDoc,collection,query,limit,startAfter,serverTimestamp,onSnapshot,orderBy,documentId} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js'

export async function connect(config){
 const app=initializeApp(config,'academy')
 const auth=initializeAuth(app,{persistence:browserSessionPersistence,popupRedirectResolver:browserPopupRedirectResolver})
 const db=getFirestore(app)
 await auth.authStateReady()
 const user=auth.currentUser
 const login=async()=>{await signInWithPopup(auth,new GoogleAuthProvider());location.reload()}
 const logout=async()=>{await signOut(auth);location.reload()}
 if(!user)return {login}
 const {uid,email}=user
 const request=doc(db,'requests',uid)
 const owner=doc(db,'owners',uid)
 const session={email,logout,uid,role:'error'}
 try{
 const admin=(await getDocFromServer(owner)).exists()
 const role=admin?'owner':(await getDocFromServer(request)).data()?.role||'guest'
 if(role==='guest')session.apply=async()=>{await setDoc(request,{email,role:'pending'});location.reload()}
 if(admin)session.page=async(after)=>{
 const cursor=after?[startAfter(after)]:[]
 const result=await getDocsFromServer(query(collection(db,'requests'),orderBy(documentId()),...cursor,limit(50)))
 return {rows:result.docs.map(d=>({...d.data(),change:role=>updateDoc(d.ref,{role})})),cursor:result.docs.at(-1)}
 }
 if(admin||role==='student'){
 const ref=collection(db,'users',uid,'lessons')
 const rows=await getDocsFromServer(ref)
 session.lessons=Object.fromEntries(rows.docs.map(d=>[d.id,{...d.data(),touched:d.data().touched?.toMillis()||0}]))
 session.write=(id,key,v)=>setDoc(doc(ref,String(id)),{...(key==='visit'?{}:{[key]:v}),touched:serverTimestamp()},{merge:true})
 onSnapshot(admin?owner:request,d=>{if(!d.metadata.fromCache&&(admin?!d.exists():d.data()?.role!=='student'))location.reload()},()=>{document.body.replaceChildren('Доступ изменился. Обнови страницу.')})
 }
 session.role=role
 }catch{session.role='error'}
 return session
}
