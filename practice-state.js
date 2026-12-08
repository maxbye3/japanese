// Canonical practice state lives in calendar/calendar; these functions never read browser storage.
(function(root){
'use strict';
const keys={quest:'katakana-quest-progress-v1',kanji:'katakana-quest-kanji-v1',burns:'burns-practice-v1',activity:'burns-activity-v1',words:'burns-daily-words-v1'};
const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
const decode=(states,key)=>JSON.parse(states?.[key]?.value||'{}');
const dates=map=>Object.keys(map||{}).filter(day=>map[day]===true);
function seed(calendar,answers={}){
 const days={},listeningDailyStats={};
 for(const [date,counts]of Object.entries(calendar.dailyCounts||{})){
  if(Number.isSafeInteger(counts.katakana))days[date]={correct:counts.katakana,completed:calendar.stamps?.katakana?.[date]===true,...(counts.katakanaAccuracy?{accuracy:counts.katakanaAccuracy}:{})};
  if(Number.isSafeInteger(counts.listening))listeningDailyStats[date]={correct:counts.listening,previous:counts.listening};
 }
 for(const day of dates(calendar.stamps?.katakana))days[day]||={correct:10,completed:true,historyUnknown:true};
 const records=category=>Object.entries(answers[category]||{}).map(([id,value])=>({...value,id:String(value.id??id)}));
 const known=category=>records(category).map(a=>a.id);
 const missed=category=>records(category).filter(a=>!a.correct||a.assisted);
 const quest={days,usedWords:known('katakana'),wrongAnswers:missed('katakana').map(a=>({wordId:a.id,givenAnswer:a.givenAnswer||''})),listeningReview:missed('listening').map(a=>({id:a.id,translation:a.givenAnswer||''})),listeningDailyStats,listeningCompletedDays:dates(calendar.stamps?.listening),usedListeningPhrases:known('listening')};
 const kanji={usedIds:known('kanji'),review:missed('kanji').map(a=>({id:a.id,translation:a.givenAnswer||'',correct:Boolean(a.correct),assisted:Boolean(a.assisted)})),completedDays:dates(calendar.stamps?.kanji),dailyStats:calendar.kanjiStats||{},day:null};
 const words=Object.fromEntries(Object.entries(calendar.dailyCounts||{}).filter(([,v])=>number(v.burns)>0).map(([date,v])=>[date,{'firebase-history':v.burns}]));
 return {[keys.quest]:JSON.stringify(quest),[keys.kanji]:JSON.stringify(kanji),[keys.burns]:'{}',[keys.activity]:JSON.stringify(calendar.stamps?.burns||{}),[keys.words]:JSON.stringify(words)};
}
// Recover correct history even when the old selector has already recycled its used IDs.
function migrateListening(quest,answers={}){
 if(quest.listeningNoRepeatVersion===1)return quest;
 const completed=new Set(quest.completedListeningPhrases||[]),used=new Set(quest.usedListeningPhrases||[]);
 for(const [id,record]of Object.entries(answers.listening||{})){
  const phraseId=String(record.id??id);used.add(phraseId);
  if(record.correct&&!record.assisted)completed.add(phraseId);
 }
 for(const answer of quest.listeningSession?.answers||[]){
  used.add(answer.id);
  if(answer.gotIt)completed.add(answer.id);else completed.delete(answer.id);
 }
 return {...quest,usedListeningPhrases:[...used],completedListeningPhrases:[...completed],
  listeningReview:(quest.listeningReview||[]).filter(answer=>answer&&!completed.has(answer.id)),listeningNoRepeatVersion:1};
}
function project(calendar,states){
 const quest=decode(states,keys.quest),kanji=decode(states,keys.kanji),activity=decode(states,keys.activity),words=decode(states,keys.words);
 const stamps={...calendar.stamps},migrations={...calendar.migrations},counts=JSON.parse(JSON.stringify(calendar.dailyCounts||{}));
 // Preserve the user's previously requested completion as a one-time database migration.
 if(!migrations.gettysburgCompleted20261205){
  const completed={...stamps.gettysburgComplete};
  if(!Object.hasOwn(completed,'2026-12-05'))completed['2026-12-05']=true;
  stamps.gettysburgComplete=completed;migrations.gettysburgCompleted20261205=true;
 }
 // Each practice owns only its categories; manual check-ins and milestone stamps stay intact.
 stamps.katakana=Object.fromEntries(Object.entries(quest.days||{}).filter(([,v])=>v.completed).map(([date])=>[date,true]));
 stamps.listening=Object.fromEntries((quest.listeningCompletedDays||[]).map(date=>[date,true]));
 stamps.kanji=Object.fromEntries((kanji.completedDays||[]).map(date=>[date,true]));
 stamps.burns=Object.fromEntries(Object.entries(activity).filter(([,v])=>v===true));
 for(const day of Object.values(counts)){day.katakana=null;day.listening=null;day.kanji=null;day.burns=0;delete day.katakanaAccuracy;}
 const day=date=>counts[date]||=( {katakana:null,listening:null,kanji:null,burns:0} );
 for(const [date,value]of Object.entries(quest.days||{})){
  day(date).katakana=value.historyUnknown?null:number(value.correct);
  const a=value.accuracy;
  if(Number.isSafeInteger(a?.attempted)&&a.attempted>0&&Number.isSafeInteger(a.correct)&&a.correct>=0&&a.correct<=a.attempted)day(date).katakanaAccuracy={correct:a.correct,attempted:a.attempted,partial:a.partial===true};
 }
 for(const [date,value]of Object.entries(quest.listeningDailyStats||{}))day(date).listening=number(value.correct);
 for(const [date,value]of Object.entries(kanji.dailyStats||{}))day(date).kanji=number(value.correct);
 for(const [date,attempts]of Object.entries(words))day(date).burns=Object.values(attempts||{}).reduce((sum,n)=>sum+number(n),0);
 return {stamps,migrations,dailyCounts:counts,kanjiStats:kanji.dailyStats||{}};
}
const api={keys,seed,project,migrateListening};if(typeof module==='object'&&module.exports)module.exports=api;else root.PracticeState=api;
})(typeof window==='object'?window:globalThis);
