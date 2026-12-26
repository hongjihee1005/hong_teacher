/* '다시 풀기' 점검: node _build/board3d/walk4.js <trip|korea|world|timetrip|body|market> [찍을 폴더] — 낼 수 있는 모든 문제로 보기가 겹치지 않는지, 틀리면 뒤로 돌아오는지, 창이 넘치지 않는지(서버 8765) */
const { chromium } = require('playwright'), [g, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }), E = []; p.on('pageerror', e => E.push(e.message));
  if (!out) await p.addInitScript(() => { const C = WebGL2RenderingContext.prototype; ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'].forEach(f => C[f] = () => { }) });
  await p.goto('http://127.0.0.1:8765/project/' + g + '/index.html'); await p.waitForFunction('window.TR', null, { timeout: 40000 }); await p.waitForTimeout(400); let N = 0;
  for (const lv of g === 'trip' ? [1, 2, 3] : [0]) for (const [w, h] of [[1280, 720], [390, 760]]) {
    await p.setViewportSize({ width: w, height: h });
    const r = await p.evaluate(async ([g, lv]) => {
      const T = TR, o = []; T.db.n = 1; T.db.m = 0; if (lv) T.db.g = lv; T.start(); await new Promise(z => setTimeout(z, 700)); let L;
      if (g === 'trip') { while (!T.gm()) await new Promise(z => setTimeout(z, 100)); L = T.Q[lv].map((_, i) => i) } if (g === 'korea') L = T.P.flatMap((x, i) => x.q.map((_, j) => i + '-' + j)); if (g === 'world') L = T.NA.flatMap((x, i) => [...'abf', ...(x.cap ? 'c' : ''), ...(x.hi ? 'h' : '')].map(k => i + '_' + k)); if (g === 'timetrip') L = T.CARD.map(c => c.i); if (g === 'body') L = [...T.WY.map((_, i) => 'w' + i), ...Object.keys(T.OG).flatMap(k => ['n' + k, 'f' + k])]; if (g === 'market') { L = ['3 + 4', '12 − 5', '6 × 7', '0 + 1', '2 × 3 + 5']; const v = [7, 7, 42, 1, 11]; L.forEach((k, i) => T.db.bad[k] = v[i]) }
      const P = document.querySelector('#shPanel'), Q = s => [...P.querySelectorAll(s)], see = m => { const c = P; if (c.scrollWidth > c.clientWidth + 1) o.push('넘침 ' + m + ' ' + P.innerText.slice(0, 60)) }; T.again(L); let n = 0, wrong = 0, guard = L.length * 6 + 20, back = 0; const first = P.innerText;
      while (guard--) { const B = Q('[data-a=rp]'); if (!B.length) { const e = P.innerText; if (!/다시 풀었어요/.test(e)) o.push('끝 화면 ' + e.slice(0, 80)); break }
        const t = B.map(x => x.textContent.trim()); if (new Set(t).size !== t.length || t.length < 2 || t.some(x => !x || /undefined|null|NaN/.test(x))) o.push('보기 ' + t + ' | ' + P.innerText.slice(0, 80)); if (/undefined|NaN|\[object/.test(P.innerText)) o.push('글 ' + P.innerText.slice(0, 120)); see('물음'); n++;
        /* 답은 화면에서 알 수 없어 차례로 눌러 봄 → 틀리면 다시 나옴 */ for (const i of B.keys()) { const c = P.querySelector('[data-a=rp][data-i="' + i + '"]'); if (!c || c.disabled) continue; c.click(); if (P.querySelector('[data-a=rn]')) { if (i) wrong++; break } } see('풀이'); const go = P.querySelector('[data-a=rn]'); if (!go) { o.push('이어서 없음'); break } go.click(); if (n % 40 === 0) await new Promise(z => setTimeout(z, 0)) }
      if (guard < 0) o.push('안 끝남'); return [L.length, n, wrong, [...new Set(o)].slice(0, 8)]
    }, [g, lv]); N += r[1]; r[3].forEach(x => E.push(w + ' ' + x)); if (!lv || w > 1000) console.log(g, lv, w, '문제', r[0], '풀이', r[1], '틀림', r[2]);
    if (out) { await p.evaluate(g => { const T = TR; T.start(); if (g === 'trip') T.db.g = 2; if (g === 'market') T.db.bad['6 × 7'] = 42; setTimeout(() => T.again({ trip: [3, 60], korea: ['3-1', '2-0'], world: ['3_f', '2_a'], timetrip: [9, 4], body: ['w2', 'f위'], market: ['6 × 7'] }[g]), 600) }, g); await p.waitForTimeout(1500); await p.screenshot({ path: out + '/re-' + g + '-' + w + '.png' }) }
  }
  console.log(g, E.length ? '문제 ' + [...new Set(E)].slice(0, 8).join(' / ') : 'OK'); await b.close()
})().catch(e => { console.log(g, '멈춤', e.message.slice(0, 300)); process.exit(1) });
