const test=require('node:test');
const assert=require('node:assert/strict');
const {launch,localDay}=require('./browser-fixture.cjs');
const words=require('./katakana-bank.cjs');
function submit(app,right){const word=words.find(w=>w.kana===app.els['kana-word'].textContent);app.els['answer-input'].value=right?word.answers[0]:'wrong';app.els['answer-form'].listeners.submit({preventDefault(){}});}
const score=app=>app.state().days[Object.keys(app.state().days).at(-1)].accuracy;
test('accuracy counts successes, failures and unknown answers, survives reload and resets daily',()=>{
 let app=launch();submit(app,false);submit(app,true);app.els['katakana-dont-know'].listeners.click({preventDefault(){}});
 assert.deepEqual(score(app),{correct:1,attempted:3,partial:false});
 app.els['katakana-grade-override'].listeners.click();assert.equal(score(app).correct,2);assert.equal(score(app).attempted,3);
 app.els['katakana-grade-override'].listeners.click();assert.equal(score(app).correct,1);
 app=launch({saved:app.saved,clock:app.clock});assert.equal(score(app).attempted,3);
 app.clock.now=localDay(1);app.windowEvents.focus();submit(app,true);assert.deepEqual(score(app),{correct:1,attempted:1,partial:false});
});
test('old correct totals remain intact and newly measured accuracy is identified as partial',()=>{
 const date='2026-10-16';const app=launch({saved:new Map([['katakana-quest-progress-v1',JSON.stringify({days:{[date]:{correct:5,completed:false}}})]])});
 submit(app,false);assert.deepEqual(score(app),{correct:0,attempted:1,partial:true});assert.equal(app.state().days[date].correct,5);
});
