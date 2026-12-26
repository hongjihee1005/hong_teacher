// 글쓰기 공방 표지(학년마다): node writing_covers.js <저장 폴더> → 480x300 webp로 바꿔 cover/writing-g<학년>.webp
const { chromium } = require('playwright'), path = require('path'), out = process.argv[2];
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 960, height: 600 } });
  for (const [g, k, n] of [[3, 'op', [0, 1, 4]], [4, 'pro', [0, 2, 4]], [5, 'exp', [0, 1, 5]], [6, 'med', [1, 2, 4]]]) {
    await p.goto('about:blank'); await p.goto('file://' + path.join(__dirname, '../../../project/writing/index.html') + '#' + k); await p.evaluate(() => document.fonts.ready);
    await p.evaluate(n => { const v = [...document.querySelectorAll('.tops svg')], h = document.querySelector('h1'), m = document.querySelector('#main'); const q = n.map(i => v[i]); m.innerHTML = ''; m.style.cssText = 'width:960px;height:600px;max-width:none;padding:52px 0 0;display:block';
      document.querySelectorAll('.bar,.ft').forEach(e => e.remove()); h.style.cssText = 'font-size:92px;width:max-content;margin:0 auto 34px;background:#fff'; m.append(h); const d = document.createElement('div'); d.style.cssText = 'display:flex;justify-content:center;gap:0'; q.forEach((s, i) => { s.style.cssText = `width:310px;height:310px;overflow:visible;transform:rotate(${[-3, 2, -2][i]}deg)`; d.append(s) }); m.append(d) }, n);
    await p.screenshot({ path: `${out}/writing-g${g}.png` }) } await b.close() })();
