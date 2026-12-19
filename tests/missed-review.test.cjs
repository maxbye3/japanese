const assert = require('node:assert/strict');
const test = require('node:test');
const { kanjiKey, launch } = require('./browser-fixture.cjs');

test('listening misses show the original phrase and support repeat playback without grading again', () => {
  const app = launch();
  const e = app.els;
  app.tabs[1].listeners.click();
  e['listening-play'].listeners.click();
  const originalClip = app.audioClips.at(-1).src;
  e['listening-input'].value = 'My translation';
  e['listening-form'].listeners.submit({ preventDefault() {} });
  const transcript = e['listening-japanese'].textContent;
  app.marks[1].listeners.click();

  const dialog = e['listening-miss'];
  assert.equal(dialog.open, true);
  assert.equal(e['listening-miss-japanese'].textContent, transcript);
  assert.equal(app.audioClips.length, 1);
  for (let index = 0; index < 2; index += 1) {
    e['listening-miss-replay'].listeners.click();
    assert.equal(app.audioClips.at(-1).src, originalClip);
  }
  dialog.close();
  assert.equal(app.audioClips.at(-1).paused, true);
  assert.equal(app.state().listeningSession.answers.length, 1);
  e['listening-play'].listeners.click();
  assert.notEqual(app.audioClips.at(-1).src, originalClip);
});

test('listening skips and corrections to wrong also open review, while correct marks advance directly', () => {
  const app = launch();
  const e = app.els;
  e['listening-input'].value = 'A translation';
  e['listening-form'].listeners.submit({ preventDefault() {} });
  app.marks[0].listeners.click();
  assert.equal(e['listening-miss'].open, false);
  e['listening-grade-override'].listeners.click();
  assert.equal(e['listening-miss'].open, true);
  e['listening-miss'].close();
  e['listening-not-sure'].listeners.click({ preventDefault() {} });
  assert.equal(e['listening-miss'].open, true);
  assert.equal(app.state().listeningSession.answers.length, 2);
});

test('kanji misses show the sign, clue, and each character meaning on first attempts and retests', () => {
  const saved = new Map([[kanjiKey, JSON.stringify({
    day: { date: '2026-10-16', currentId: '入口', answers: [] },
    usedIds: ['入口'],
  })]]);
  const app = launch({ saved });
  const e = app.els;
  app.tabs[2].listeners.click();
  for (let round = 0; round < 2; round += 1) {
    e['kanji-dont-know'].listeners.click({ preventDefault() {} });
    assert.equal(e['kanji-miss'].open, true);
    assert.equal(e['kanji-miss-sign'].textContent, '入口');
    assert.equal(e['kanji-miss-meaning'].textContent, 'entrance');
    assert.match(e['kanji-miss-hint'].textContent, /go into a building/i);
    const [first, firstMeaning, second, secondMeaning] = e['kanji-miss-characters'].children;
    assert.equal(first.textContent, '入');
    assert.match(firstMeaning.textContent, /enter/i);
    assert.equal(second.textContent, '口');
    assert.match(secondMeaning.textContent, /mouth/i);
    e['kanji-miss'].close();
    app.tabs[0].listeners.click();
    app.tabs[2].listeners.click();
  }
  assert.equal(app.kanjiState().review.length, 1);
});
