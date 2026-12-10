const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../practice-ui.js'), 'utf8');

function setup(viewport) {
  const styles = {}, viewportEvents = {}, windowEvents = {};
  const banner = {
    hidden: true, style: { setProperty: (key, value) => { styles[key] = value; } },
    classList: { toggle() {}, remove() {}, add() {} }, replaceChildren() {},
  };
  const window = {
    innerHeight: 844,
    visualViewport: viewport && Object.assign(viewport, {
      addEventListener: (type, listener) => { viewportEvents[type] = listener; },
    }),
    addEventListener: (type, listener) => { windowEvents[type] = listener; },
    setTimeout() {}, clearTimeout() {},
  };
  vm.runInNewContext(source, {
    window,
    document: {
      querySelector: () => banner,
      createElement: () => ({ append() {}, setAttribute() {} }),
    },
  });
  return { window, banner, styles, viewportEvents, windowEvents };
}

test('a correction appears above an already-open keyboard without waiting for a viewport event', () => {
  const app = setup({ width: 390, height: 444, offsetTop: 0, offsetLeft: 0 });
  app.window.PracticeUI.notice('雨 = rain');
  assert.equal(app.banner.hidden, false);
  assert.equal(app.styles['--answer-viewport-bottom'], '400px');
  assert.equal(app.styles['--answer-viewport-width'], '390px');
});

test('feedback follows keyboard resize and viewport pan, then returns when the keyboard closes', () => {
  const viewport = { width: 390, height: 844, offsetTop: 0, offsetLeft: 0 };
  const app = setup(viewport);
  app.window.PracticeUI.win();
  assert.equal(app.styles['--answer-viewport-bottom'], '0px');
  viewport.height = 400;
  app.viewportEvents.resize();
  assert.equal(app.styles['--answer-viewport-bottom'], '444px');
  viewport.offsetTop = 120;
  app.viewportEvents.scroll();
  assert.equal(app.styles['--answer-viewport-bottom'], '324px');
  viewport.height = 844;
  viewport.offsetTop = 0;
  app.viewportEvents.resize();
  assert.equal(app.styles['--answer-viewport-bottom'], '0px');
});

test('orientation changes and zoom keep feedback within the visible viewport', () => {
  const viewport = { width: 320, height: 240, offsetTop: 90, offsetLeft: 60 };
  const app = setup(viewport);
  app.window.innerHeight = 390;
  app.windowEvents.resize();
  assert.equal(app.styles['--answer-viewport-bottom'], '60px');
  assert.equal(app.styles['--answer-viewport-center'], '220px');
  assert.equal(app.styles['--answer-viewport-width'], '320px');
  assert.equal(app.styles['--answer-viewport-height'], '240px');
  viewport.offsetTop = 200;
  app.viewportEvents.scroll();
  assert.equal(app.styles['--answer-viewport-bottom'], '0px');
});

test('browsers without Visual Viewport retain the ordinary feedback fallback', () => {
  const app = setup();
  app.window.PracticeUI.notice('アイスクリーム = ice cream');
  assert.equal(app.banner.hidden, false);
  assert.deepEqual(app.styles, {});
});
