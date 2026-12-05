const test=require('node:test');
const assert=require('node:assert/strict');
const {launch,localDay}=require('./browser-fixture.cjs');
function grade(app,correct=true){app.els['listening-input'].value='translation';app.els['listening-form'].listeners.submit({preventDefault(){}});app.marks[correct?0:1].listeners.click();}
test('daily listening successes survive restarts, reloads, corrections and midnight',()=>{
 let app=launch();const date=app.state().listeningSession.date;
 for(let i=0;i<10;i++)grade(app,i!==0);
 assert.equal(app.state().listeningDailyStats[date].correct,9);
 app.els['listening-restart'].listeners.click();grade(app);grade(app);
 assert.equal(app.state().listeningDailyStats[date].correct,11);
 app.els['listening-grade-override'].listeners.click();assert.equal(app.state().listeningDailyStats[date].correct,10);
 app=launch({saved:app.saved,clock:app.clock});assert.equal(app.state().listeningDailyStats[date].correct,10);
 app.clock.now=localDay(1);app.windowEvents.focus();assert.equal(app.state().listeningDailyStats[date].correct,10);
 grade(app);assert.equal(app.state().listeningDailyStats[app.state().listeningSession.date].correct,1);
});
