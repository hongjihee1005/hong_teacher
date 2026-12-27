// 새로 짠 수학 방들의 표지 : 방 메뉴에 그려 둔 그 물건 그림을 480×300 두 배로 찍음 (저장소 루트에서 python3 -m http.server 8765 뒤에)
//   node menu_covers.js <저장 폴더>  → python3 -B menu_pack.py <저장 폴더>
const { chromium } = require('playwright'), out = process.argv[2], U = process.env.U || 'http://127.0.0.1:8765';
const ROOMS = ['creative', 'mathtools', 'thinking', 'magic'];   // 물건 하나씩 놓인 메뉴 : 링크 안의 그림만 옮겨 찍음
const CLIP = { mathart: { mirror: [94, 148, 354], mandala: [890, 100, 560], tile: [20, 600, 400], string: [930, 545, 420] },   // 한 장으로 이어진 메뉴 : 자리[x, y, 너비]
  mathplay: { bingo: [435, 157, 236], bignum: [831, 145, 300], fracwar: [31, 538, 246], area: [297, 538, 246], race: [589, 535, 230], pairs: [845, 512, 230], domino: [1102, 512, 230] },
  coding: { missions: [55, 282, 208], free: [1162, 597, 190] } };
(async () => { const b = await chromium.launch();
  const open = async d => { const p = await b.newPage({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 2 }); await p.route(/^https?:\/\/(?!127)/, r => r.abort()); await p.goto(`${U}/project/${d}/index.html`); await p.waitForTimeout(1100); return p };
  await Promise.all([...ROOMS.map(async d => { const p = await open(d);
    const ids = await p.evaluate(() => { const M = {}; for (const e of document.querySelectorAll('a[href]')) { const m = e.getAttribute('href').match(/^([\w-]+)\.html/), r = e.getBoundingClientRect(); if (m && m[1] !== 'index' && r.width > 100 && r.height > 90) { e.dataset.cv = m[1]; M[m[1]] = 1 } } return Object.keys(M) });
    for (const i of ids) { await p.evaluate(i => { const a = document.querySelector(`[data-cv="${i}"]`); let m, k = 0; for (const e of a.querySelectorAll('svg, img')) { const r = e.getBoundingClientRect(); if (r.width * r.height > k) { k = r.width * r.height; m = e } }
        let bg = a; while (bg && /rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(bg).backgroundColor)) bg = bg.parentElement; const c = bg ? getComputedStyle(bg).backgroundColor : '#fff';
        const r = m.getBoundingClientRect(), s = Math.min(440 / r.width, 276 / r.height), o = document.createElement('div'); o.id = 'cvbox'; o.style.cssText = `position:fixed;left:0;top:0;width:480px;height:300px;z-index:99999;overflow:hidden;background:${c}`;
        const x = m.cloneNode(true); x.style.cssText = `position:absolute;left:${240 - r.width / 2}px;top:${150 - r.height / 2}px;width:${r.width}px;height:${r.height}px;margin:0;transform:scale(${s});max-width:none`; const T0 = m.querySelectorAll('text'); x.querySelectorAll('text').forEach((t, n) => { t.style.fontFamily = getComputedStyle(T0[n]).fontFamily }); o.appendChild(x); document.body.appendChild(o) }, i);
      await p.screenshot({ path: `${out}/${d}-${i}.png`, clip: { x: 0, y: 0, width: 480, height: 300 } }); await p.evaluate(() => document.getElementById('cvbox').remove()) } }),
  ...Object.keys(CLIP).map(async d => { const p = await open(d); await p.addStyleTag({ content: 'a:not(:has(svg)),button,a :not(svg):not(svg *):not(:has(svg)),h1,.CV{visibility:hidden!important}' });
    for (const i in CLIP[d]) { const [x, y, w] = CLIP[d][i]; await p.screenshot({ path: `${out}/${d}-${i}.png`, clip: { x, y, width: w, height: w * .625 } }) } })]);
  await b.close() })();
