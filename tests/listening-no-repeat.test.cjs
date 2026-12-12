const test = require('node:test');
const assert = require('node:assert/strict');
const {launch, key, localDay} = require('./browser-fixture.cjs');
const model = require('../practice-state.js');
const event = {preventDefault(){}};
function grade(app, correct) {
 app.els['listening-input'].value = 'translation';
 app.els['listening-form'].listeners.submit(event);
 app.marks[correct ? 0 : 1].listeners.click();
}
test('correct phrases never return after exhaustion, reload or continuation; misses remain until corrected',()=>{
 const saved=new Map(),seen=new Set();let app;
 for(let day=0;day<12;day++){
  app=launch({saved,clock:{now:localDay(day)}});
  for(const id of app.state().listeningSession.phraseIds){assert(!seen.has(id));seen.add(id);}
  for(let i=0;i<10;i++)grade(app,true);
 }
 // Correct the last grade to wrong: only this phrase may reappear.
 app.els['listening-grade-override'].listeners.click();
 app=launch({saved,clock:{now:localDay(12)}});
 assert.equal(app.state().listeningSession.phraseIds.length,1);
 assert.equal(app.els['listening-step'].textContent,'Phrase 1 of 1');
 grade(app,true);
 assert.equal(app.els['listening-done'].hidden,false);
 assert.equal(app.els['listening-restart'].hidden,true);
 app.els['listening-grade-override'].listeners.click();
 assert.equal(app.state().listeningReview.length,1);
 assert.equal(app.els['listening-restart'].hidden,false);
 app.els['listening-restart'].listeners.click();
 assert.equal(app.state().listeningSession.phraseIds.length,1);
 grade(app,true);
 app=launch({saved,clock:{now:localDay(13)}});
 assert.deepEqual(app.state().listeningSession.phraseIds,[]);
 assert.equal(app.els['listening-form'].hidden,true);
 assert.equal(app.els['listening-restart'].hidden,true);
 assert.equal(seen.size,120);
});
test('Firebase archive migration restores previously cycled correct IDs and removes them from an active repeat set',()=>{
 const original=launch({random:0}).state();const ids=original.listeningSession.phraseIds;
 const migrated=model.migrateListening({...original,usedListeningPhrases:[],listeningReview:[{id:ids[0]}]},
  {listening:{[ids[0]]:{correct:true},[ids[1]]:{correct:false}}});
 assert(migrated.completedListeningPhrases.includes(ids[0]));
 assert(!migrated.completedListeningPhrases.includes(ids[1]));
 const app=launch({saved:new Map([[key,JSON.stringify(migrated)]])});
 assert(!app.state().listeningSession.phraseIds.includes(ids[0]));
 assert(app.state().listeningSession.phraseIds.includes(ids[1]));
 assert.equal(app.state().listeningReview.length,0);
 assert.equal(app.state().listeningNoRepeatVersion,1);
 assert.strictEqual(model.migrateListening(migrated,{}),migrated);
});
test('a grade corrected to wrong before archive sync stays eligible during migration',()=>{
 const quest={listeningSession:{answers:[{id:'n5-hard-01',gotIt:false}]},listeningReview:[{id:'n5-hard-01'}]};
 const migrated=model.migrateListening(quest,{listening:{'n5-hard-01':{correct:true}}});
 assert.deepEqual(migrated.completedListeningPhrases,[]);
 assert.equal(migrated.listeningReview.length,1);
});
