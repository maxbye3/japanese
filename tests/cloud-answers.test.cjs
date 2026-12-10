const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {launch}=require('./browser-fixture.cjs');
const words=require('./katakana-bank.cjs');
function environment(saved=new Map()) {
 const listeners={};const elements={};
 const context={Date,Math,Event:class{constructor(type){this.type=type}},navigator:{onLine:true},
  localStorage:{getItem:key=>saved.get(key)||null,setItem:(key,value)=>saved.set(key,value)},
  document:{querySelector:selector=>elements[selector]||=( {hidden:false,textContent:''})},
  addEventListener:(type,cb)=>{(listeners[type]||=[]).push(cb)},
  dispatchEvent:event=>{for(const cb of listeners[event.type]||[])cb(event)},setInterval(){},
 };
 context.window=context;vm.createContext(context);
 vm.runInContext(fs.readFileSync('cloud-answers.js','utf8'),context);
 return {context,saved,elements};
}
function connect(env) {
 let authChanged,fail=false;let data={untouched:'keep',correctAnswers:{listening:{old:{correct:true}}}};let writes=0;
 const auth={currentUser:null};
 Object.assign(env.context,{getApp:()=>({}),initializeApp:()=>({}),getAuth:()=>auth,getFirestore:()=>({}),
  doc:(_db,...path)=>{assert.deepEqual(path,['japanese','japan']);return path},GoogleAuthProvider:class{},
  signInWithPopup:async()=>{},signOut:async()=>{},serverTimestamp:()=> 'server-time',
  onAuthStateChanged:(_auth,cb)=>{authChanged=cb},
  runTransaction:async(_db,cb)=>{
   if(fail)throw {code:'permission-denied'};
   await cb({get:async()=>({data:()=>data}),set:(_ref,patch,options)=>{
    assert.equal(options.merge,true);writes++;
    for(const [category,items] of Object.entries(patch.correctAnswers))data.correctAnswers[category]={...data.correctAnswers[category],...items};
   }});
  },
 });
 env.context.PracticeSync={fail:message=>{env.context.document.querySelector('#cloud-status-text').textContent=message;}};
 vm.runInContext(fs.readFileSync('firebase-answers.js','utf8').replace(/^import .*;\n/gm,''),env.context);
 return {signIn(email='maxbye@gmail.com'){auth.currentUser={email,emailVerified:true};authChanged(auth.currentUser)},reject(value){fail=value},get data(){return data},get writes(){return writes}};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
test('only correct grades enter the durable outbox; matching corrections update that attempt',()=>{
 const env=environment(),q=env.context.JapaneseCloud;
 const answer={givenAnswer:'ice cream'};
 q.record('katakana',words[0],{},false);assert.equal(q.pending().length,0);
 q.record('katakana',words[0],answer,true);const id=answer.cloudAttemptId;
 assert.equal(q.pending()[0].japanese,words[0].kana);assert.equal(q.pending()[0].correct,true);
 q.record('katakana',words[0],answer,false);assert.equal(q.pending()[0].attemptId,id);assert.equal(q.pending()[0].correct,false);
 const restored=environment(env.saved);assert.equal(restored.context.JapaneseCloud.pending().length,1);
});
test('acknowledging an earlier save cannot discard a newer correction',()=>{
 const {context}=environment(),q=context.JapaneseCloud,answer={};
 q.record('katakana',words[0],answer,true);const first=q.pending()[0];
 q.record('katakana',words[0],answer,false);q.acknowledge(first);
 assert.equal(q.pending().length,1);assert.equal(q.pending()[0].correct,false);
 q.acknowledge(q.pending()[0]);assert.equal(q.pending().length,0);
});
test('owner authentication flushes correct answers to japanese/japan and preserves other fields',async()=>{
 const env=environment(),q=env.context.JapaneseCloud;
 q.record('katakana',words[0],{},true);const firebase=connect(env);
 await settle();assert.equal(firebase.writes,0);
 firebase.signIn('someone@example.com');await settle();assert.equal(firebase.writes,0);
 firebase.signIn();await settle();
 assert.equal(firebase.data.correctAnswers.katakana[words[0].id].correct,true);
 assert.equal(firebase.data.correctAnswers.listening.old.correct,true);assert.equal(firebase.data.untouched,'keep');
 assert.equal(q.pending().length,0);
});
test('write failures retain the queue across reload and retry successfully',async()=>{
 const env=environment();const firebase=connect(env);firebase.reject(true);firebase.signIn();
 env.context.JapaneseCloud.record('kanji',{id:'入口',text:'入口',meaning:'entrance',reading:'いりぐち'}, {},true);
 await settle();assert.equal(env.context.JapaneseCloud.pending().length,1);
 assert.match(env.elements['#cloud-status-text'].textContent,/permission-denied/);
 const reload=environment(env.saved);const recovered=connect(reload);recovered.signIn();await settle();
 assert.equal(reload.context.JapaneseCloud.pending().length,0);assert.equal(recovered.data.correctAnswers.kanji['入口'].meaning,'entrance');
});
test('real katakana grading and corrections send the word that was graded',()=>{
 const records=[];const app=launch({random:0,cloud:{record:(...args)=>records.push(structuredClone(args))}});
 const word=words.find(word=>word.kana===app.els['kana-word'].textContent);
 app.els['answer-input'].value=word.answers[0];app.els['answer-form'].listeners.submit({preventDefault(){}});
 assert.equal(records[0][0],'katakana');assert.equal(records[0][1].kana,word.kana);assert.equal(records[0][3],true);
 app.els['katakana-grade-override'].listeners.click();assert.equal(records.at(-1)[3],false);
});
test('real listening grades and corrections save the exercise with its Japanese and meaning',()=>{
 const records=[];const app=launch({cloud:{record:(...args)=>records.push(structuredClone(args))}});
 app.els['listening-input'].value='my translation';app.els['listening-form'].listeners.submit({preventDefault(){}});app.marks[0].listeners.click();
 const [category,phrase,answer,correct]=records[0];assert.equal(category,'listening');assert.ok(phrase.japanese);assert.ok(phrase.meaning);assert.equal(answer.translation,'my translation');assert.equal(correct,true);
 app.els['listening-grade-override'].listeners.click();assert.equal(records.at(-1)[3],false);
});
test('real new kanji and review grading both call the cloud recorder',()=>{
 const records=[];const app=launch({random:0,cloud:{record:(...args)=>records.push(structuredClone(args))}});
 app.tabs[2].listeners.click();app.els['kanji-input'].value='wrong';app.els['kanji-form'].listeners.submit({preventDefault(){}});
 assert.equal(records[0][0],'kanji');const sign=records[0][1];assert.equal(records[0][3],false);
 app.els['kanji-grade-override'].listeners.click();assert.equal(records.at(-1)[1].id,sign.id);assert.equal(records.at(-1)[3],true);
 app.els['kanji-grade-override'].listeners.click();app.tabs[0].listeners.click();app.tabs[2].listeners.click();
 app.els['kanji-input'].value=sign.answers[0];app.els['kanji-form'].listeners.submit({preventDefault(){}});
 assert.equal(records.at(-1)[0],'kanji');assert.equal(records.at(-1)[1].id,sign.id);assert.equal(records.at(-1)[3],true);
});
test('unavailable browser storage keeps answers in memory without interrupting practice',()=>{
 const env=environment();env.context.localStorage.setItem=()=>{throw Error('blocked')};
 assert.doesNotThrow(()=>env.context.JapaneseCloud.record('katakana',words[0],{},true));
 assert.equal(env.context.JapaneseCloud.pending().length,1);assert.equal(env.context.JapaneseCloud.storageError,true);
});
test('a delayed record does not replace a newer device result',async()=>{
 const env=environment(),q=env.context.JapaneseCloud;
 q.record('katakana',words[0],{},true);const firebase=connect(env);
 firebase.data.correctAnswers.katakana={[words[0].id]:{correct:true,attemptId:'newer-device',updatedAt:'2999-01-01T00:00:00.000Z'}};
 firebase.signIn();await settle();
 assert.equal(firebase.data.correctAnswers.katakana[words[0].id].attemptId,'newer-device');assert.equal(firebase.writes,0);assert.equal(q.pending().length,0);
});

test('an already saved answer revision is acknowledged without another write',async()=>{
 const env=environment(),q=env.context.JapaneseCloud;q.record('katakana',words[0],{},true);const record=q.pending()[0],firebase=connect(env);
 firebase.data.correctAnswers.katakana={[record.id]:structuredClone(record)};firebase.signIn();await settle();
 assert.equal(firebase.writes,0);assert.equal(q.pending().length,0);
});
test('offline grading waits for reconnection and keeps existing progress and stamp keys untouched',async()=>{
 const saved=new Map([['katakana-quest-progress-v1','existing-progress'],['practice-checkins-v1','existing-stamps']]);
 const env=environment(saved),firebase=connect(env);env.context.navigator.onLine=false;firebase.signIn();
 env.context.JapaneseCloud.record('listening',{id:'phrase',japanese:'日本語',meaning:'Japanese'}, {translation:'Japanese'},true);
 await settle();assert.equal(firebase.writes,0);assert.equal(env.context.JapaneseCloud.pending().length,1);
 env.context.navigator.onLine=true;env.context.dispatchEvent({type:'online'});await settle();
 assert.equal(firebase.data.correctAnswers.listening.phrase.correct,true);assert.equal(env.context.JapaneseCloud.pending().length,0);
 assert.equal(saved.get('katakana-quest-progress-v1'),'existing-progress');assert.equal(saved.get('practice-checkins-v1'),'existing-stamps');
});
