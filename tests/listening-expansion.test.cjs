const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{createHash}=require('node:crypto');
const {launch,key}=require('./browser-fixture.cjs');
const source=fs.readFileSync(path.join(__dirname,'../katakana.js'),'utf8');
const phrases=JSON.parse(JSON.stringify(vm.runInNewContext(source.slice(source.indexOf('  const PHRASES ='),source.indexOf('  const STORAGE_KEY'))+'\nPHRASES')));
test('new prompts contain no repeated full exercises or individual sentences from earlier banks',()=>{
 assert.equal(phrases.length,220);assert.equal(new Set(phrases.map(p=>p.id)).size,220);assert.equal(new Set(phrases.map(p=>p.japanese)).size,220);
 for (const [start, end] of [[60, 120], [120, 220]]) {
  const priorSentences = new Set(phrases.slice(0, start).flatMap(p => p.japanese.split('。').filter(Boolean)));
  for (const p of phrases.slice(start, end)) {
   for (const sentence of p.japanese.split('。').filter(Boolean)) {
    assert.ok(!priorSentences.has(sentence), p.id + ': ' + sentence);
    priorSentences.add(sentence);
   }
  }
 }
});
test('original IDs, Japanese sentences and English meanings are unchanged',()=>{
 assert.equal(createHash('sha256').update(JSON.stringify(phrases.slice(0,60))).digest('hex'),'281486ccdfb777fc2b7d16fb020ba5834f6dc060ebcb41d7ace02ce277617c8f');
});
test('all original audio files are byte-for-byte unchanged and generator keeps the same Nanami voice and speed',()=>{
 const hash=createHash('sha256');for(let i=1;i<=60;i++){const name=`n5-hard-${String(i).padStart(2,'0')}.mp3`;hash.update(name);hash.update(fs.readFileSync(path.join(__dirname,'../assets/listening',name)));}
 assert.equal(hash.digest('hex'),'997af5dd229f751fe817fff97a8514317111f46d1682ef2853e24a3d55750aa9');
 const generator=fs.readFileSync(path.join(__dirname,'../scripts/generate-listening-audio.cjs'),'utf8');assert.match(generator,/ja-JP-NanamiNeural/);assert.match(generator,/--rate=-10%/);
});
test('an exhausted 120-exercise save can continue into new audio without replaying any completed phrase',()=>{
 const ids=phrases.slice(0,120).map(p=>p.id),last=ids.at(-1);
 const app=launch({random:0,saved:new Map([[key,JSON.stringify({usedListeningPhrases:ids,completedListeningPhrases:ids,listeningNoRepeatVersion:1,listeningCompletedDays:['2026-10-15'],listeningSession:{date:'2026-10-16',phraseIds:[last],answers:[{id:last,gotIt:true,translation:'old'}]}})]])});
 assert.equal(app.els['listening-restart'].hidden,false);app.els['listening-restart'].listeners.click();
 assert.equal(app.state().listeningSession.phraseIds.length,10);assert.equal(app.state().listeningSession.phraseIds[0],'n5-hard-121');assert.ok(app.state().listeningSession.phraseIds.every(id=>!ids.includes(id)));
 app.els['listening-play'].listeners.click();assert.match(app.audioClips.at(-1).src,/n5-hard-121\.mp3/);
 assert.ok(ids.every(id=>app.state().completedListeningPhrases.includes(id)));assert.ok(app.state().listeningCompletedDays.includes('2026-10-15'));
});
