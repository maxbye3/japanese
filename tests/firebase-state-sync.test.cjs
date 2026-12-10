const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),model=require('../practice-state.js');
function setup(){
 let user=null,authCallback,listener,writes=0,denied=false,reloads=0,gate;
 const data={stamps:{},dailyCounts:{},practiceState:Object.fromEntries(Object.entries(model.seed({})).map(([key,value])=>[key,{value,revision:'initial'}]))};
 const timers=[],events={},patches=[],main={inert:true},link={addEventListener(_,fn){this.click=fn;}},status={textContent:''};
 const auth={get currentUser(){return user;}},snapshot=()=>({data:()=>structuredClone(data),metadata:{fromCache:false,hasPendingWrites:false}});
 const ctx={Date,JSON,Object,Map,Set,Promise,Error,URL,console,crypto:require('node:crypto').webcrypto,navigator:{onLine:true},PracticeState:model,
  document:{body:{dataset:{practiceApp:'burns'}},querySelector:key=>key==='main'?main:key==='#owner-login'?link:status,querySelectorAll:()=>[],addEventListener(){}},
  location:{reload(){reloads++;},href:'https://maxbye.co/japanese/haggis/'},localStorage:{getItem:()=>null,setItem(){},removeItem(){}},
  setTimeout:(fn,delay)=>{timers.push({fn,delay});return timers.length;},clearTimeout(id){if(timers[id-1])timers[id-1].cancelled=true;},addEventListener:(type,fn)=>{events[type]=fn;},
  initializeApp:()=>({}),getAuth:()=>auth,getFirestore:()=>({}),doc:(_,a,b)=>a+'/'+b,
  GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>{},onAuthStateChanged:(_,fn)=>{authCallback=fn;},
  getDocFromServer:async()=>snapshot(),onSnapshot:(_,opts,fn)=>{listener=fn;return()=>{listener=null;};},serverTimestamp:()=> 'now',
  runTransaction:async(_,fn)=>{if(gate)await gate;await fn({get:async()=>snapshot(),set:(_,patch,options)=>{if(denied)throw Error('Denied');patches.push({patch,options});Object.assign(data,patch);writes++;}});},
 };ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../firebase-progress.js'),'utf8').replace(/^import .*;\n/gm,''),ctx);
 return {ctx,data,main,status,link,timers,patches,get writes(){return writes;},get reloads(){return reloads;},pause(){let release;gate=new Promise(resolve=>release=resolve);return release;},deny(){denied=true;},async login(){user={uid:'max',email:'maxbye@gmail.com',emailVerified:true};await authCallback(user);},async flush(){await timers.at(-1)?.fn();},publish(){listener?.(snapshot());}};
}
test('practice reads cloud state and commits state plus calendar projection together',async()=>{
 const app=setup();await app.login();assert.equal(app.main.inert,false);
 const key=model.keys.quest;const value=JSON.parse(app.ctx.PracticeStorage.getItem(key));value.days={'2026-12-05':{correct:2,accuracy:{correct:2,attempted:3,partial:false}}};
 app.ctx.PracticeStorage.setItem(key,JSON.stringify(value));await app.flush();assert.equal(app.data.dailyCounts['2026-12-05'].katakana,2);assert.equal(app.data.dailyCounts['2026-12-05'].katakanaAccuracy.attempted,3);assert.equal(app.status.textContent,'Saved to Firebase.');
});
test('a stale device cannot overwrite a server change, even if a console edit keeps the old revision',async()=>{
 const app=setup();await app.login();const before=app.writes,key=model.keys.burns;
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"my draft"}}');app.data.practiceState[key].value='{"draft":{"text":"newer server draft"}}';
 await app.flush();assert.equal(app.writes,before);assert.match(app.status.textContent,/another device/);assert.match(app.data.practiceState[key].value,/newer server draft/);assert.equal(app.main.inert,true);
 await app.link.click({preventDefault(){}});assert.equal(app.reloads,1);
});
test('rejected writes leave Firebase unchanged and disable editing; offline reads never become successful writes',async()=>{
 const app=setup();await app.login();const key=model.keys.burns;app.deny();app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"pending"}}');await app.flush();assert.equal(app.data.practiceState[key].value,'{}');assert.equal(app.main.inert,true);assert.match(app.status.textContent,/Could not save/);
});
test('a remote confirmed state change causes a fresh load rather than keeping a stale in-memory draft',async()=>{
 const app=setup();await app.login();app.data.practiceState[model.keys.burns]={value:'{"draft":{"text":"remote"}}',revision:'remote'};app.publish();assert.equal(app.reloads,1);
});

test('navigation waits for an in-flight save, including changes typed while that save was pending',async()=>{
 const app=setup();await app.login();const release=app.pause(),key=model.keys.burns;
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"first"}}');const first=app.flush();
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"latest"}}');let finished=false;const waiting=app.flush().then(()=>{finished=true;});
 await new Promise(resolve=>setImmediate(resolve));assert.equal(finished,false);release();await Promise.all([first,waiting]);assert.equal(finished,true);assert.match(app.data.practiceState[key].value,/latest/);assert.equal(app.status.textContent,'Saved to Firebase.');
});

test('rapid draft edits batch once, with bounded checkpoints and no writes for unchanged data',async()=>{
 const app=setup();await app.login();const before=app.writes,key=model.keys.burns;
 const initial=app.ctx.PracticeStorage.getItem(key);app.ctx.PracticeStorage.setItem(key,initial);assert.equal(app.timers.length,0);
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"one"}}');
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"one two"}}');
 app.ctx.PracticeStorage.setItem(key,'{"draft":{"text":"one two three"}}');
 assert.equal(app.writes,before);assert.deepEqual(app.timers.filter(timer=>!timer.cancelled).map(timer=>timer.delay).sort((a,b)=>a-b),[1500,10000]);
 await app.flush();assert.equal(app.writes,before+1);assert.match(app.data.practiceState[key].value,/one two three/);
 app.ctx.PracticeStorage.setItem(key,app.ctx.PracticeStorage.getItem(key));await app.flush();assert.equal(app.writes,before+1);
});

test('practice patches exclude journals and replace owned maps so resets remove old stamps',async()=>{
 const app=setup();app.data.journalEntries={'2026-12-10':'Private journal'};app.data.pomodoroSessions={keep:{workMinutes:45}};
 await app.login();app.ctx.PracticeStorage.setItem(model.keys.quest,'{"days":{}}');await app.flush();
 const {patch,options}=app.patches.at(-1);assert.equal(patch.journalEntries,undefined);assert.equal(patch.pomodoroSessions,undefined);
 assert.deepEqual([...options.mergeFields].sort(),Object.keys(patch).sort());assert.equal(options.merge,undefined);
 assert.equal(app.data.journalEntries['2026-12-10'],'Private journal');assert.equal(app.data.pomodoroSessions.keep.workMinutes,45);
 assert.deepEqual(Object.keys(app.data.stamps.katakana),[]);
});
