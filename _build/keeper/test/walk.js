// 끝까지 눌러 보기(8765 서버). node _build/keeper/test/walk.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), er = [];
  let bad = 0;
  const OK = (n, c, x = '') => { if (!c) bad++; console.log((c ? '  ok ' : '✗ 안 됨 ') + n + (x ? ' — ' + x : '')); };
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await c.newPage();
  p.setDefaultTimeout(4000);
  p.on('pageerror', e => er.push(e.message));
  await p.addInitScript(() => {
    window.SP = []; if (!localStorage['hj-keeper-v1']) localStorage['hj-keeper-v1'] = JSON.stringify({ vo: 'pc' }); // 말한 글을 보려고 컴퓨터 목소리로(녹음은 voice.js)
    speechSynthesis.speak = u => { SP.push(u.text); if (!window.DEAD) setTimeout(() => u.onstart && u.onstart(), 5); };
    window.RC = []; const bs = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { if (this.buffer.duration > .2) { const d = this.buffer.getChannelData(0); let e = 0; for (const v of d) e += v * v; RC.push([+this.buffer.duration.toFixed(2), +Math.sqrt(e / d.length).toFixed(3)]); } return bs.apply(this, arguments); };
    speechSynthesis.getVoices = () => window.NK ? [{ lang: 'en', name: 'E' }] : [{ lang: 'ko-KR', name: '가', voiceURI: '가' }, { lang: 'ko-KR', name: '나', voiceURI: '나' }];
    Object.defineProperty(SpeechSynthesisUtterance.prototype, 'voice', { configurable: true, get() { return this._v; }, set(x) { this._v = x; } });
    const r = Date.now.bind(Date);
    let o = +(sessionStorage.o || 0);
    Date.now = () => r() + o;
    window.skip = m => { o += m; sessionStorage.o = o; };
    window.OSC = 0;
    const s = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function () { OSC++; return s.apply(this, arguments); };
  });
  await p.goto('http://127.0.0.1:8765/lesson-tools/keeper.html');
  const L = () => p.evaluate(() => SP.at(-1)), T = s => p.innerText(s), ph = t => p.click(`#ph [data-t="${t}"]`), wn = n => p.click(`#wn [data-n="${n}"]`);

  await ph('화장실 다녀오세요');
  OK('지금 할 일', (await T('#say')) == '화장실 다녀오세요' && (await L()) == '화장실 다녀오세요');
  await wn(5); await ph('줄을 서세요');
  OK('5분 뒤', (await L()) == '5분 뒤에 줄을 서세요' && /5:00|4:59/.test(await T('#lt')), await T('#lt'));
  OK('벽 글자는 그대로', (await T('#say')) == '화장실 다녀오세요');
  OK('다시 지금으로', (await p.getAttribute('#wn [data-n="0"]', 'aria-pressed')) == 'true');
  await p.evaluate(() => skip(4 * 6e4 + 1000)); await p.waitForTimeout(900);
  OK('1분 전 알림', (await L()) == '1분 뒤에 줄을 서세요', await L());
  await p.evaluate(() => { OSC = 0; skip(6e4); }); await p.waitForTimeout(2600);
  OK('시간이 되면 종과 말', (await T('#say')) == '줄을 서세요' && (await L()) == '줄을 서세요' && await p.evaluate(() => OSC > 0) && !(await T('#lt')));

  for (const [n, t] of [[1, '두 줄로 서세요'], [3, '불을 끄고 나가요'], [10, '조용히 이동해요']]) { await wn(n); await ph(t); }
  OK('세 가지, 이른 차례', (await p.$$eval('.lt span', a => a.map(x => x.textContent) + '')) == '뒤에 두 줄로 서세요,뒤에 불을 끄고 나가요,뒤에 조용히 이동해요');
  await p.click('.lt [data-i="1"]'); OK('지우기', (await p.$$('.lt')).length == 2);
  await p.click('#msg button'); OK('되돌리기', (await p.$$('.lt')).length == 3);
  await p.reload(); await p.waitForTimeout(300);
  OK('새로 열어도 이어짐', (await p.$$('.lt')).length == 3 && (await T('#say')) == '줄을 서세요');

  let small = [];
  for (const k of await p.$$eval('#mo button', a => a.map(x => x.dataset.k))) {
    await p.click(`#mo [data-k="${k}"]`);
    for (const t of await p.$$eval('#ph [data-t]', a => a.map(x => x.dataset.t))) {
      await ph(t);
      if (await p.evaluate(() => { const q = document.querySelector('#say p'), s = document.querySelector('#say'); return q.offsetHeight > s.clientHeight + 2 || q.scrollWidth > s.clientWidth + 2 || parseFloat(q.style.fontSize) < 50; })) small.push(t);
    }
  }
  OK('모든 말이 벽에 맞음', !small.length, small + '');

  await p.click('#to [data-a="new"]'); await p.fill('#tx', '음악실로 가요'); await p.keyboard.press('Enter');
  OK('쓴 말', (await L()) == '음악실로 가요');
  await p.click('#ins'); OK('넣기', !!(await p.$('#ph [data-t="음악실로 가요"]')));
  await p.click('#fx'); await p.click('#to [data-a="ed"]'); await ph('음악실로 가요'); await ph('내일 만나요');
  OK('빼기', !(await p.$('#ph [data-t="음악실로 가요"]')) && !(await p.$('#ph [data-t="내일 만나요"]')));
  await p.click('#to [data-a="all"]'); await p.click('#to [data-a="ok"]');
  OK('뺀 말 다시', !!(await p.$('#ph [data-t="내일 만나요"]')));
  for (const k of ['bell', 'xyl']) { await p.evaluate(() => { OSC = 0; }); await p.click(`#sg [data-k="${k}"]`); OK('신호 ' + k, await p.evaluate(() => OSC > 0)); }
  await p.click('#sg [data-k="clap"]');

  await p.click('#bigb'); OK('크게 보기', !(await p.isVisible('#pn')));
  await p.keyboard.press('Escape'); OK('Esc로 돌아옴', await p.isVisible('#pn'));
  await p.click('#seb'); await p.click('#se [data-m="1"]');
  const n = await p.evaluate(() => SP.length);
  await p.mouse.click(300, 300); await ph('가방을 싸세요');
  OK('글자만', (await p.evaluate(() => SP.length)) == n);
  await p.click('#seb'); await p.click('#se [data-c="pc"]'); await p.click('#se [data-v]');
  OK('다른 목소리', (await T('#se')).includes('나'));
  await p.mouse.click(300, 300); await p.click('#to [data-a="clr"]'); OK('벽 지우기', (await T('#say')).includes('아래에서'));
  console.log('안 됨', bad, '오류', er);
  await b.close();
})();
