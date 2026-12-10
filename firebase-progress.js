import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getFirestore, doc, getDocFromServer, runTransaction, onSnapshot, serverTimestamp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyAYu4teVOnU2Hzg_ImPRGxMIiCu7gMOwQg',authDomain:'maxbye-b0852.firebaseapp.com',projectId:'maxbye-b0852',storageBucket:'maxbye-b0852.firebasestorage.app',messagingSenderId:'57012876259',appId:'1:57012876259:web:c028eede6f0ddaa015a6d6'});
const auth=getAuth(app),db=getFirestore(app),target=doc(db,'calendar','calendar'),answersTarget=doc(db,'japanese','japan');
const main=document.querySelector('main'),link=document.querySelector('#owner-login'),status=document.querySelector('#owner-status');
const keys=Object.values(window.PracticeState.keys),memory=new Map(),confirmed=new Map(),pending=new Map(),owned=new Set();
let ready=false,booted=false,booting=false,saving=false,failed=false,generation=0,unsubscribe,timer,maxTimer,reloadNeeded=false,conflicted=false,reloading=false,errorText='',saveWaiters=[];
const owner=user=>user?.email?.toLowerCase()==='maxbye@gmail.com'&&user.emailVerified;
main.inert=true;
function render(){
 document.body.classList?.toggle('cloud-loading', !ready || !booted);
 main.inert=!ready||!booted||failed||reloadNeeded||!navigator.onLine;
 status.textContent=!owner(auth.currentUser)?'Sign in to load your progress.':failed?errorText||'Changes could not be saved. Click “I am max” to reload Firebase.':!navigator.onLine?'Offline — reconnect to continue.':!ready||!booted?'Loading your progress…':saving||pending.size?'Saving…':'Saved to Firebase.';
}
function fail(message){failed=true;errorText=message||'';render();}
window.PracticeSync={fail};
function backup(){
 try{const key='practice-unsaved-v1:'+auth.currentUser?.uid;if(pending.size)localStorage.setItem(key,JSON.stringify([...pending]));else localStorage.removeItem(key);}catch{/* Keep pending edits in memory; never fall back to stale device history. */}
}
function scheduleSave(){
 clearTimeout(timer);timer=setTimeout(flush,1500);
 // Continuous typing still checkpoints eventually; navigation flushes sooner.
 if(!maxTimer)maxTimer=setTimeout(flush,10000);
}
window.PracticeStorage={
 getItem:key=>memory.get(key)??null,
 setItem(key,value){
  if(!keys.includes(key))throw new Error('Unknown practice store');
  if(!ready||failed||!navigator.onLine){render();return;}
  value=String(value);if(memory.get(key)===value)return;
  const base=pending.get(key)?.base??confirmed.get(key)?.revision??null;
  memory.set(key,value);pending.set(key,{value,base,baseValue:pending.get(key)?.baseValue??confirmed.get(key)?.value??null});backup();render();
  scheduleSave();
 },
 removeItem(key){
  if(!ready||failed||!navigator.onLine){render();return;}
  if(!keys.includes(key))throw new Error('Unknown practice store');
  if(!memory.has(key)&&!pending.has(key))return;
  const base=pending.get(key)?.base??confirmed.get(key)?.revision??null;
  memory.delete(key);pending.set(key,{value:null,base,baseValue:pending.get(key)?.baseValue??confirmed.get(key)?.value??null});backup();render();
  scheduleSave();
 },
};
function observe(data){
 let foreign=false;
 for(const key of keys){
  const record=data.practiceState?.[key]||{value:null,revision:null};
  if(pending.has(key)){
   if((record.revision!==confirmed.get(key)?.revision||record.value!==confirmed.get(key)?.value)&&!owned.has(record.revision)){
    conflicted=true;fail('Progress changed on another device. Your pending work is kept on this device. Click “I am max” to load Firebase.');
   }
   continue;
  }
  if(booted&&memory.get(key)!== (record.value??undefined)&&!owned.has(record.revision))foreign=true;
  confirmed.set(key,record);if(record.value===null||record.value===undefined)memory.delete(key);else memory.set(key,record.value);
 }
 if(foreign){if(saving||pending.size)reloadNeeded=true;else location.reload();}
}
async function flush(){
 clearTimeout(timer);clearTimeout(maxTimer);maxTimer=undefined;
 if(saving)return new Promise(resolve=>saveWaiters.push(resolve));
 if(failed||!ready||!owner(auth.currentUser)||!navigator.onLine){render();return;}
 const token=generation,uid=auth.currentUser.uid;saving=true;render();
 try{
  while(pending.size&&token===generation){
   const batch=new Map(pending),revisions=new Map([...batch].map(([key])=>[key,crypto.randomUUID()]));
   for(const revision of revisions.values())owned.add(revision);
   await runTransaction(db,async transaction=>{
    const snapshot=await transaction.get(target),data=snapshot.data()||{};
    if(token!==generation||auth.currentUser?.uid!==uid||!owner(auth.currentUser))throw new Error('Account changed');
    const states={...data.practiceState};
    for(const [key,change]of batch){
     if((states[key]?.revision??null)!==change.base||(states[key]?.value??null)!==change.baseValue)throw new Error('Progress changed on another device');
     states[key]={value:change.value,revision:revisions.get(key)};
    }
    const projected=window.PracticeState.project(data,states);
    const patch={...projected,practiceState:states,updatedAt:serverTimestamp()};
    // Replace owned fields atomically without uploading journals or timer history.
    transaction.set(target,patch,{mergeFields:Object.keys(patch)});
   });
   if(token!==generation)return;
   for(const [key,change]of batch){
    const record={value:change.value,revision:revisions.get(key)};confirmed.set(key,record);
    const latest=pending.get(key);
    if(latest===change)pending.delete(key);else if(latest){latest.base=record.revision;latest.baseValue=record.value;}
   }
   backup();
  }
  if(reloadNeeded&&!pending.size){reloading=true;location.reload();}
 }catch(error){if(token===generation){backup();conflicted=error.message.includes('another device');fail(conflicted?'Progress changed on another device. Your pending work is kept here. Click “I am max” to load Firebase.':'Could not save to Firebase. Keep this page open and click “I am max” to retry.');}}
 finally{saving=false;for(const resolve of saveWaiters.splice(0))resolve();if(token===generation)render();}
}
async function boot(){
 booting=true;
 for(const source of document.querySelectorAll('script[data-practice-src]')){
  await new Promise((resolve,reject)=>{const script=document.createElement('script');script.src=source.dataset.practiceSrc;script.onload=resolve;script.onerror=reject;document.head.appendChild(script);});
 }
 booted=true;booting=false;
 if(document.body.dataset.practiceApp==='japanese')await import('./firebase-answers.js?v=save-health-1');
}
async function connect(user){
 const token=++generation;unsubscribe?.();ready=false;render();
 if(booted||booting){reloading=true;location.reload();return;}
 memory.clear();confirmed.clear();
 if(!owner(user)){if(user)status.textContent='Use your verified maxbye@gmail.com account.';return;}
 try{
  let snapshot=await getDocFromServer(target),data=snapshot.data()||{};
  if(!data.practiceState){
   const answers=await getDocFromServer(answersTarget);
   await runTransaction(db,async transaction=>{
    const latest=await transaction.get(target),current=latest.data()||{};
    if(token!==generation||!owner(auth.currentUser))throw new Error('Account changed');
    if(!current.practiceState){
     const values=window.PracticeState.seed(current,answers.data()?.correctAnswers||{});
     const states=Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value,revision:crypto.randomUUID()}]));
     transaction.set(target,{practiceState:states,updatedAt:serverTimestamp()},{merge:true});
    }
   });
   snapshot=await getDocFromServer(target);data=snapshot.data()||{};
  }
  // Atomically repair selection history from the existing Firebase answer archive once.
  const questKey=window.PracticeState.keys.quest;
  if(JSON.parse(data.practiceState?.[questKey]?.value||'{}').listeningNoRepeatVersion!==1){
   await runTransaction(db,async transaction=>{
    const latest=await transaction.get(target),archive=await transaction.get(answersTarget),current=latest.data()||{};
    if(token!==generation||!owner(auth.currentUser))throw new Error('Account changed');
    const record=current.practiceState?.[questKey];
    const quest=JSON.parse(record?.value||'{}');
    if(quest.listeningNoRepeatVersion===1)return;
    const value=window.PracticeState.migrateListening(quest,archive.data()?.correctAnswers||{});
    const states={...current.practiceState,[questKey]:{value:JSON.stringify(value),revision:crypto.randomUUID()}};
    const patch={...window.PracticeState.project(current,states),practiceState:states,updatedAt:serverTimestamp()};
    transaction.set(target,patch,{mergeFields:Object.keys(patch)});
   });
   snapshot=await getDocFromServer(target);data=snapshot.data()||{};
  }
  if(token!==generation)return;
  observe(data);ready=true;failed=false;render();
  await boot();render();
  if(token!==generation)return;
  unsubscribe=onSnapshot(target,{includeMetadataChanges:true},snapshot=>{
   if(token!==generation||snapshot.metadata.fromCache||snapshot.metadata.hasPendingWrites)return;
   observe(snapshot.data()||{});
  },error=>{if(token===generation)fail('Could not read Firebase. Click “I am max” to reconnect.');});
 }catch(error){if(token===generation)fail('Could not load Firebase. Check your connection and account permissions, then click “I am max” to retry.');}
}
link.addEventListener('click',async event=>{
 event.preventDefault();
 try{
  if(owner(auth.currentUser)){
   if(conflicted){backup();reloading=true;location.reload();return;}
   if(booted&&pending.size&&!reloadNeeded){failed=false;await flush();if(failed)return;}
   if(booted){if(!reloading){reloading=true;location.reload();}return;}
   await connect(auth.currentUser);return;
  }
  const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account',login_hint:'maxbye@gmail.com'});
  await signInWithPopup(auth,provider);
 }catch(error){fail('Sign-in was not completed. Click “I am max” to try again.');}
});
onAuthStateChanged(auth,connect,()=>fail('Sign-in is unavailable. Reload to retry.'));
window.addEventListener('offline',render);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pending.size)void flush();});
window.addEventListener('online',()=>{if(!booted){void connect(auth.currentUser);return;}reloadNeeded=true;render();if(!pending.size&&!saving){reloading=true;location.reload();}else if(!failed)void flush();});
window.addEventListener('beforeunload',event=>{if(!reloading&&(pending.size||saving)){event.preventDefault();event.returnValue='';}});
document.addEventListener('click',async event=>{
 const anchor=event.target.closest('a[href]');
 if(!anchor||!pending.size||!owner(auth.currentUser))return;
 const href=new URL(anchor.href,location.href);if(href.origin!==location.origin||href.hash&&href.pathname===location.pathname)return;
 event.preventDefault();await flush();if(!failed&&!pending.size)location.assign(href.href);
});
