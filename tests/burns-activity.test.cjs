const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const core = require('../haggis/core.js');
const root = path.resolve(__dirname,'..');
const html = fs.readFileSync(path.join(root,'haggis/index.html'),'utf8');
function launch(saved = new Map()) {
 const clock={now:new Date(2026,10,8,12).getTime()};
 const listeners={};
 const target=(name)=>({addEventListener(type,fn){(listeners[name+':'+type] ||= []).push(fn);}});
 const els=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>[id,{
  ...target(id),style:{},value:'',hidden:false,textContent:'',disabled:false,
  classList:{toggle(){},add(){},remove(){}},setAttribute(){},focus(){},scrollIntoView(){},
 }]));
 const document={...target('document'),hidden:false,getElementById:id=>els[id],querySelector:s=>s==='#answer-win'?null:els[s.slice(1)]};
 const window={...target('window'),BurnsCore:core,matchMedia:()=>({matches:true}),confirm:()=>true,setTimeout(){},clearTimeout(){}};
 class ClockDate extends Date {constructor(...args){super(...(args.length?args:[clock.now]));}}
 const context=vm.createContext({window,document,Date:ClockDate,localStorage:{getItem:k=>saved.get(k)??null,setItem:(k,v)=>saved.set(k,v)},crypto:require('node:crypto').webcrypto,requestAnimationFrame:fn=>fn()});
 for(const file of ['practice-ui.js','haggis/poem.js','haggis/core.js','haggis/haggis.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context);
 return {clock,saved,els,document,emit(name,type,event={}){for(const fn of listeners[name+':'+type]||[])fn(event);},days:()=>JSON.parse(saved.get('burns-activity-v1') || '{}')};
}
test('Burns has native links to the sole shared calendar and no separate calendar markup',()=>{
 assert.doesNotMatch(html,/id="(?:calendar-view|calendar-grid|previous-month|next-month)"/);
 assert.match(html,/<a id="calendar-tab"[^>]+href="\/cal\/"/);
 assert.match(html,/<a id="see-calendar"[^>]+href="\/cal\/"/);
});
test('opening or browsing Burns does not earn a stamp',()=>{
 const app=launch();
 app.emit('window','focus');
 app.emit('piece-tab','click');
 app.emit('document','click');
 assert.deepEqual(app.days(),{});
});

test('manual practice earns one stamp per local day without changing poem progress',()=>{
 const app=launch();
 app.els.recitation.value='Fair fa';
 app.emit('recitation','input');
 const draft=app.saved.get('burns-practice-v1');
 app.emit('mark-burns-practice','click');
 app.emit('mark-burns-practice','click');
 assert.deepEqual(app.days(),{'2026-11-08':true});
 assert.match(app.els['burns-stamp-status'].textContent,/already recorded/);
 assert.equal(app.saved.get('burns-practice-v1'),draft);
 assert.equal(words(app,'2026-11-08'),0);
 app.clock.now+=86400000;
 app.emit('mark-burns-practice','click');
 assert.deepEqual(app.days(),{'2026-11-08':true,'2026-11-09':true});
});

test('checking remembered words still earns a stamp',()=>{
 const app=launch();
 check(app,'');
 assert.deepEqual(app.days(),{});
 check(app,'Fair fa');
 assert.deepEqual(app.days(),{'2026-11-08':true});
});

test('old Gettysburg bookmarks move to Burns while historical progress stays untouched',()=>{
 const old=fs.readFileSync(path.join(root,'gettysburg/index.html'),'utf8');
 assert.match(old,/location.replace\('..\/haggis\/'\)/);
 const saved=new Map([['gettysburg-practice-v1','{"completions":[{"id":"old","date":"2026-12-05"}]}'],['gettysburg-activity-v1','{"2026-12-04":true}']]);
 const before=new Map(saved);launch(saved);for(const [key,value] of before)assert.equal(saved.get(key),value);
});
function check(app,text) {
 app.els.recitation.value=text;app.emit('recitation-form','submit',{preventDefault(){}});
}
function words(app,date) {return Object.values(JSON.parse(app.saved.get('burns-daily-words-v1')||'{}')[date]||{}).reduce((a,b)=>a+b,0);}
test('finished piece toggle preserves the draft and never awards checked words',()=>{
 const app=launch();app.els.recitation.value='Fair fa';app.emit('recitation','input');
 app.emit('piece-tab','click');assert.equal(app.els['practice-view'].hidden,true);assert.equal(app.els['piece-view'].hidden,false);
 assert.equal(app.els['finished-poem'].textContent,core.text);assert.equal(words(app,'2026-11-08'),0);
 app.emit('practice-tab','click');assert.equal(app.els['practice-view'].hidden,false);assert.equal(app.els.recitation.value,'Fair fa');
 assert.equal(launch(app.saved).els.recitation.value,'Fair fa');
});
test('checked words accumulate once per attempt, with only new words counted after midnight',()=>{
 const app=launch();check(app,'Fair fa your honest');check(app,'Fair fa your honest');assert.equal(words(app,'2026-11-08'),4);
 check(app,'Fair fa your honest wrong');assert.equal(words(app,'2026-11-08'),4);
 app.clock.now+=86400000;check(app,'Fair fa your honest sonsie face');assert.equal(words(app,'2026-11-09'),2);
 const restored=launch(app.saved);restored.clock.now=app.clock.now;check(restored,'Fair fa your honest sonsie face');assert.equal(words(restored,'2026-11-09'),2);
 check(restored,core.text);assert.equal(words(restored,'2026-11-09'),96);assert.equal(restored.els.recitation.disabled,true);
 restored.emit('write-again','click');check(restored,'Fair fa');assert.equal(words(restored,'2026-11-09'),98);
});
test('Scots apostrophes and capitals are accepted; wrong words still reveal only two words',()=>{
 assert.equal(core.words.length,100);assert.equal(core.inspect(core.text.replace(/[’‘]/g,"'").toUpperCase()).complete,true);
 const result=core.inspect('Fair fa your wrong');assert.equal(result.matched,3);assert.deepEqual(result.next,['honest','sonsie']);
});
