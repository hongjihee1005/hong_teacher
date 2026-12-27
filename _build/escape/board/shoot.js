// 점수판의 닫힌 문·열린 문 사진: 저장소 루트에서 python3 -m http.server 8765 를 켜고  node _build/escape/board/shoot.js <폴더> <방 …>
// 같은 자리에서 두 장(<방>_0.png 닫힘 · <방>_1.png 열림)을 찍음 → python3 _build/escape/board/pack.py <폴더> 가 project/escape/door/<방>_0|1.webp로. PORT=8774처럼 바꿀 수 있음
const { chromium } = require('playwright'), [, , out, ...G] = process.argv, B = 'http://127.0.0.1:' + (process.env.PORT || 8765) + '/project/escape/';
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const g of G) { const p = await b.newPage({ viewport: { width: 1240, height: 900 } }); let ok = 0;
    await p.route('**/' + g + '-3d.html', async r => { let t = require('fs').readFileSync('project/escape/' + g + '-3d.html', 'utf8');
      const i = t.indexOf('.tori.at(-2.05,-1.9,.25)') - 120;   // 그림 글자가 길어 앞뒤 조금만 떼어 바꿈
      t = t.slice(0, i) + t.slice(i, i + 500).replace(/([\w$]+)\.exit\.anim\(1\),\1\.exit\.k=1,([\w$]+)\.tori\.at\(-2\.05,-1\.9,\.25\),\2\.momo\.at\(2\.05,-1\.9,-\.25\)(,.{0,90}?),([\w$]+)\(\)\)/, (m, o, c, s, f) => { ok = 1; return `(window.__C?(${o}.exit.anim(0),${o}.exit.k=0,${c}.tori.at(-90,-90,0),${c}.momo.at(-90,-90,0)):(${o}.exit.anim(1),${o}.exit.k=1,${c}.tori.at(-2.05,-1.9,.25),${c}.momo.at(2.05,-1.9,-.25)))${s},window.__C||${f}())` }) + t.slice(i + 500);
      await r.fulfill({ contentType: 'text/html; charset=utf-8', body: t }) });
    await p.goto(B + g + '-3d.html'); await p.waitForSelector('canvas', { timeout: 40000 }); await p.waitForTimeout(2200); if (!ok) { console.log(g, '문 여는 곳을 못 찾음'); continue }
    for (const k of [0, 1]) { await p.evaluate(k => { window.__C = !k; let d = document.getElementById('zz'); if (d) d.remove(); d = document.createElement('div'); d.id = 'zz'; d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000'; document.documentElement.append(d); V3.attach(d, 'win') }, k); await p.waitForTimeout(k ? 1700 : 1200);
      await p.screenshot({ path: `${out}/${g}_${k}.png`, clip: { x: 170, y: 0, width: 900, height: 900 }, timeout: 60000 }) }
    console.log(g); await p.close() } await b.close() })();
