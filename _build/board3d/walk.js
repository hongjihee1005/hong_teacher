/* 말판 놀이를 처음부터 끝까지 저절로 해 보기(혼자, 가끔 틀리면서): 저장소 루트에서 python3 -m http.server 8765 뒤 node _build/board3d/walk.js <korea|world|timetrip|body|forest|trip|market> [묶음 1~3] */
const { chromium } = require('playwright'); const [g, lv = '0'] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 900, height: 640 }, reducedMotion: 'reduce' }), E = [];
  p.on('pageerror', e => E.push(e.message)); await p.addInitScript(() => { const C = WebGL2RenderingContext.prototype; ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'].forEach(f => C[f] = () => { }) });
  await p.goto('http://127.0.0.1:8765/project/' + g + '/index.html'); await p.waitForFunction('window.TR', null, { timeout: 40000 }); await p.waitForTimeout(500);
  await p.evaluate(l => { const T = window.TR; T.db.n = 1; T.db.m = 0; if (l) T.db.g = l; T.start() }, +lv);
  const seen = {}, qs = new Set(); let last = '', same = 0, t0 = Date.now(), k = 0;
  while (Date.now() - t0 < 85000) {
    const r = await p.evaluate(k => {
      const T = window.TR, m = T.mode(), P = document.querySelector('#shPanel'), t = P.innerText, B = [...P.querySelectorAll('button[data-a]')].filter(x => !x.disabled && x.offsetParent), go = B.find(x => /^(nx|go|ok|here|roll|mk)$/.test(x.dataset.a)); if (m === 'end') return ['end', t];
      if (T.busy()) return [m, 'busy'];
      if ((m === 'quiz' || m === 'where') && T.right && !go && B.length) { const j = T.right(); if (typeof j === 'number' && j < 0) return ['잘못', '답이 보기에 없음 ' + t]; const n = m === 'quiz' && k % 5 === 4 ? (j + 1) % 2 : j; T.ans(n); return [m, t] }
      if (m === 'act' && T.auto && !go) { T.auto(k % 7 === 3); return [m, t] }
      if (T.step && m === 'calc') { T.step(); return [m, t] } if (go) { go.click(); return [m, t] } const c = B.filter(x => !/^(home|bk|tf|say)$/.test(x.dataset.a)); if (c.length) c[k % c.length].click(); return [m, t] }, k++);
    seen[r[0]] = 1; if (r[0] === '잘못') { E.push(r[1]); break } if (r[0] === 'end') { console.log(g, lv, '끝까지 감, 물음', qs.size, '가지', Object.keys(seen).join(' '), E.length ? 'X ' + [...new Set(E)] : 'OK'); await b.close(); return }
    if ((r[0] === 'quiz' || r[0] === 'where') && r[1] !== 'busy') qs.add(r[1].slice(0, 80)); const s = r.join(); if (s === last) { if (++same > 260) { E.push('멈춤 ' + s.slice(0, 200)); break } } else same = 0; last = s; await p.waitForTimeout(60)
  }
  console.log(g, lv, '못 끝냄', Object.keys(seen).join(' '), '|', last.slice(0, 200).replace(/\n/g, ' '), 'X', [...new Set(E)].join(' | ')); await b.close()
})().catch(e => { console.log(g, '멈춤', e.message.slice(0, 200)); process.exit(1) });
