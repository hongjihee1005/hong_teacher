// 차근차근 과학 사회 모음 표지: 묶음마다 배움 하나의 그림을 480x300으로 찍음. 저장소 루트에서 python3 -m http.server 8765 뒤 node steps_covers.js <저장 폴더> → webp로 바꿔 cover/step-<폴더>-<묶음>.webp
const { chromium } = require('playwright'), out = process.argv[2];
const P = { sky: 's1:1 s2:4 s3:3', force: 'f1:1 f2:1', light: 'l1:1 l2:1', life: 'b1:1 b2:1 b3:1 b4:1', land: 'd1:1 d2:1 d3:1', matter: 'm1:1 m2:1 m3:1', solution: 's1:1 s2:1 s3:1' };
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  for (const [k, v] of Object.entries(P)) for (const x of v.split(' ')) { const [q, n] = x.split(':');
    await p.goto('about:blank'); await p.goto(`http://127.0.0.1:8765/grade6/science/${k}/index.html#${q}`); await p.waitForTimeout(700);
    await p.evaluate(n => { const c = document.querySelector(`#ls button[data-n="${n}"] .cv`).cloneNode(true); const d = document.createElement('div'); d.id = 'shot'; d.style.cssText = 'position:fixed;left:0;top:0;width:480px;height:300px;z-index:999;overflow:hidden;background:#fff';
      const o = document.querySelector(`#ls button[data-n="${n}"]`); d.style.cssText += o.style.cssText; c.style.cssText += ';position:absolute;inset:0;width:100%;height:100%;border-radius:0;margin:0'; d.append(c); document.querySelector('#ls').append(d); document.body.style.transform = 'none'; }, +n);
    await p.waitForTimeout(250); await p.locator('#shot').screenshot({ path: `${out}/step-${k}-${q}.png` }); }
  // 지도는 차례에 그림이 없어 장면에서 지도 부분만 오려 냄: [묶음, 배움, 장면, x, y, 너비]
  const q2 = await b.newPage({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 2 });
  for (const [q, n, k, x, y, w] of [['m1', 1, 4, 100, 142, 540], ['m2', 4, 3, 186, 190, 262], ['m3', 1, 3, 250, 166, 550]]) {
    await q2.goto('about:blank'); await q2.goto('http://127.0.0.1:8765/grade4/social/map/index.html#' + q); await q2.waitForTimeout(500); await q2.click(`#ls button[data-n="${n}"]`); await q2.evaluate(k => goScene(k), k); await q2.waitForTimeout(600);
    await q2.evaluate(() => document.querySelectorAll('[data-k]').forEach(e => e.classList.add('on'))); await q2.waitForTimeout(700); await q2.screenshot({ path: `${out}/step-map-${q}.png`, clip: { x, y, width: w, height: w * .625 } }); }
  await b.close(); })();
