// 목소리가 꼭 나오는지(8765 서버). node _build/keeper/test/voice.js [소리를 담을 폴더]
const { chromium } = require('playwright'), fs = require('fs'), OUT = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }); let bad = 0; const er = [];
  const OK = (n, c, x = '') => { if (!c) bad++; console.log((c ? '  ok ' : '✗ 안 됨 ') + n + (x ? ' — ' + x : '')); };
  // 어떤 컴퓨터인지: ok 잘 됨 · dead 시작하지 않음 · err 오류 · none 한국어 없음 · empty 목록이 빔 · gone 기능이 없음
  const go = async (kind, f) => {
    const c = await b.newContext({ viewport: { width: 1366, height: 768 } }), p = await c.newPage(); p.setDefaultTimeout(4000); p.on('pageerror', e => er.push(kind + ' ' + e.message));
    await p.addInitScript(k => {
      window.SP = []; window.RC = [];
      const ss = k == 'gone' ? undefined : { speaking: false, pending: false, cancel() {}, getVoices: () => k == 'empty' ? [] : [k == 'none' ? { lang: 'en-US', name: 'E', voiceURI: 'E' } : { lang: 'ko-KR', name: '가', voiceURI: '가' }], speak(u) { SP.push(u.text); if (k == 'ok') setTimeout(() => u.onstart(), 30); if (k == 'err') setTimeout(() => u.onerror({ error: 'synthesis-failed' }), 30); } };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, get: () => ss });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      const s = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (at) { const d = this.buffer.getChannelData(0); let e = 0; for (const v of d) e += v * v; if (d.length > 6000) RC.push({ s: d.length / this.buffer.sampleRate, v: Math.sqrt(e / d.length), at, d: Array.from(d), r: this.buffer.sampleRate }); return s.apply(this, arguments); };
    }, kind);
    await p.goto('http://127.0.0.1:8765/lesson-tools/keeper.html');
    const q = { p, tap: t => p.click(`#ph [data-t="${t}"]`), n: () => p.evaluate(() => [SP.length, RC.length, RC.every(x => x.v > .05)]), w: m => p.waitForTimeout(m) };
    await f(q); await c.close();
  };
  await Promise.all([
    go('ok', async q => { await q.tap('화장실 다녀오세요'); await q.w(3000); const n = await q.n(); OK('컴퓨터 목소리가 되면 그것만', n[0] == 1 && !n[1], n + ''); await q.p.click('#seb'); await q.p.click('#se [data-c="1"]'); await q.w(600); OK('녹음으로 바꾸기', (await q.n())[1] == 1); await q.p.click('#se [data-c="0"]'); await q.w(300); OK('컴퓨터로 되돌리기', (await q.n())[0] == 2); }),
    go('dead', async q => { await q.tap('화장실 다녀오세요'); await q.w(3200); let n = await q.n(); OK('시작하지 않으면 녹음', n[0] == 1 && n[1] == 1 && n[2], n + ''); await q.tap('줄을 서세요'); await q.w(500); n = await q.n(); OK('그 뒤로는 바로 녹음', n[0] == 1 && n[1] == 2, n + ''); await q.p.reload(); await q.tap('불을 끄고 나가요'); await q.w(700); n = await q.n(); OK('다시 열어도 녹음', !n[0] && n[1] == 1, n + ''); }),
    go('err', async q => { await q.tap('화장실 다녀오세요'); await q.w(700); const n = await q.n(); OK('오류가 나면 녹음', n[1] == 1 && n[2], n + ''); }),
    go('none', async q => { await q.p.click('#wn [data-n="5"]'); await q.tap('줄을 서세요'); await q.w(700); let n = await q.n(); OK('한국어가 없으면 녹음(5분 뒤에 + 줄을 서세요)', !n[0] && n[1] == 2 && n[2], n + ''); await q.p.click('#to [data-a="new"]'); await q.p.fill('#tx', '음악실로 가요'); await q.p.keyboard.press('Enter'); OK('직접 쓴 말은 알림', (await q.p.innerText('#msg')).includes('직접 쓴 말'));
      for (const r of ['0.8', '1.08']) { await q.p.click('#seb'); await q.p.click(`#se [data-r="${r}"]`); await q.p.mouse.click(300, 300); await q.w(300); await q.tap('두 줄로 서세요'); await q.w(500); }
      const d = await q.p.evaluate(() => RC.map(x => [x.s, x.r, x.d])); OK('빠르기', d[3][0] > d.at(-1)[0] * 1.25, d.map(x => x[0].toFixed(2)) + ''); if (OUT) d.forEach((x, i) => { const f = new Float32Array(x[2]); fs.writeFileSync(OUT + '/' + i + '_' + x[1] + '.f32', Buffer.from(f.buffer)); }); }),
    go('empty', async q => { await q.tap('화장실 다녀오세요'); await q.w(1500); const n = await q.n(); OK('목록이 비면 녹음', !n[0] && n[1] == 1, n + ''); }),
    go('gone', async q => { await q.tap('화장실 다녀오세요'); await q.w(900); const n = await q.n(); OK('말하기 기능이 없어도 녹음', n[1] == 1, n + ''); await q.p.click('#seb'); await q.p.screenshot({ path: (OUT || '/tmp') + '/se.png' }); }),
  ]);
  console.log('안 됨', bad, '오류', er); await b.close();
})();
