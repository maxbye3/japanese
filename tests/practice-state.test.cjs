const test=require('node:test'),assert=require('node:assert/strict');
const model=require('../practice-state.js');
function records(values){return Object.fromEntries(Object.entries(values).map(([key,value])=>[key,{value,revision:'r'}]));}
test('initial practice state is derived solely from Firebase data, retaining cloud counts, stamps and known words',()=>{
 const calendar={stamps:{katakana:{'2026-12-05':true},burns:{'2026-12-04':true}},dailyCounts:{'2026-12-05':{katakana:10,listening:4,burns:12,katakanaAccuracy:{correct:10,attempted:12,partial:false}}},kanjiStats:{'2026-12-05':{answered:14,correct:12}}};
 const values=model.seed(calendar,{katakana:{word:{id:'word',correct:true}}}),states=records(values),projection=model.project(calendar,states);
 assert.equal(projection.dailyCounts['2026-12-05'].katakana,10);assert.equal(projection.dailyCounts['2026-12-05'].listening,4);assert.equal(projection.dailyCounts['2026-12-05'].burns,12);assert.equal(projection.kanjiStats['2026-12-05'].correct,12);
 assert.deepEqual(JSON.parse(values[model.keys.quest]).usedWords,['word']);assert.equal(projection.stamps.burns['2026-12-04'],true);
});
test('projection preserves check-ins, completion milestones and unrelated server fields while applying a practice reset',()=>{
 const calendar={stamps:{exercised:{'2026-12-05':true},gettysburgComplete:{'2026-12-05':true},katakana:{'2026-12-05':true}},dailyCounts:{'2026-12-05':{katakana:10,burns:4}}};
 const values=model.seed(calendar);values[model.keys.quest]='{}';const projection=model.project(calendar,records(values));
 assert.equal(projection.stamps.exercised['2026-12-05'],true);assert.equal(projection.stamps.gettysburgComplete['2026-12-05'],true);assert.deepEqual(projection.stamps.katakana,{});assert.equal(projection.dailyCounts['2026-12-05'].katakana,null);
});
test('historical stamp-only days do not invent precise exercise counts',()=>{const data={stamps:{katakana:{'2026-12-05':true}}};assert.equal(model.project(data,records(model.seed(data))).dailyCounts['2026-12-05'].katakana,null);});

test('the dated Gettysburg completion migration runs once and respects explicit database removals',()=>{
 const states=records(model.seed({}));const first=model.project({},states);assert.equal(first.stamps.gettysburgComplete['2026-12-05'],true);
 delete first.stamps.gettysburgComplete['2026-12-05'];assert.equal(model.project(first,states).stamps.gettysburgComplete['2026-12-05'],undefined);
 assert.equal(model.project({stamps:{gettysburgComplete:{'2026-12-05':false}}},states).stamps.gettysburgComplete['2026-12-05'],false);
});

test('Firebase answer records restore known failed and assisted exercises to review without repeating them as new words',()=>{
 const values=model.seed({}, {katakana:{a:{correct:false,givenAnswer:'wrong'}},kanji:{b:{correct:true,assisted:true}}});
 const quest=JSON.parse(values[model.keys.quest]),kanji=JSON.parse(values[model.keys.kanji]);assert.deepEqual(quest.usedWords,['a']);assert.equal(quest.wrongAnswers[0].wordId,'a');assert.equal(kanji.review[0].assisted,true);assert.deepEqual(kanji.usedIds,['b']);
});
