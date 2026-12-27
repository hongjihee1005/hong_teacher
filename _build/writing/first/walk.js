// 글감 24가지를 처음부터 끝까지 써 봄(소리 켠 채 녹음이 모두 열리는지도). 8765 서버. node walk.js [너비x높이]
const { chromium } = require('playwright'), [w, h] = (process.argv[2] || '1366x768').split('x').map(Number); (async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: w, height: h } }); let bad = 0, snd = new Set(); const no = (...x) => { bad++; console.log(...x) };
  const p0 = await c.newPage(); await p0.goto('http://localhost:8765/project/writing/first.html'); const ids = await p0.evaluate(() => T.map(t => t.id)); await p0.close();
  const one = async id => {
    const p = await c.newPage(); p.on('pageerror', e => no(id, e.message)); p.on('console', m => /녹음 없음/.test(m.text()) && no(id, m.text())); p.on('response', r => { if (/\.mp3/.test(r.url())) { snd.add(r.url()); r.status() < 400 || no(id, r.url()) } }); await p.route(x => !/localhost/.test(x.href), r => r.abort());
    await p.addInitScript(() => { const s = setTimeout; window.setTimeout = (f, t, ...a) => s(f, (t || 0) / 10, ...a); window.Audio = function () { const o = { pause() { }, play() { fetch(o.src).then(() => s(() => o.onended && o.onended(), 5)); return Promise.resolve() } }; return o }; window.print = () => { window.PR = 1 } });
    await p.goto('http://localhost:8765/project/writing/first.html#' + id); const t0 = Date.now(); let own = 0, ex = 0;
    while (Date.now() - t0 < 40000) {
      const r = await p.evaluate(([own, ex]) => {
        const q = x => document.querySelector(x), g = x => { const e = q(x); if (e && e.offsetWidth && !e.disabled) { e.click(); return 1 } }; const over = document.documentElement.scrollWidth > innerWidth ? '넘침' : '';
        if (q('[data-pr]')) return 'end' + over; if (g('.dot') || g('.tr [data-next]') || g('.dr [data-next]')) return over; const hot = [...document.querySelectorAll('.hot:not(.ok):not(:disabled)')][0]; if (hot && !q('.hot.on')) { hot.click(); return over }
        const ip = q('#ip'); if (ip && ip.offsetWidth) { if (ex % 3 === 0) { ip.value = '내가 생각한 긴 말을 써 보았다'; ip.oninput() } else if (ex % 3 === 1) { g('[data-pa]'); return over + 'x' } else { g('[data-ex]'); q('.op button').click() } g('.wr .go'); return over + 'x' }
        const B = [...document.querySelectorAll('.op button:not(:disabled):not(.ok),.sky button')].filter(e => e.offsetWidth && e.getAttribute('aria-pressed') !== 'true'); if (B.length) { const o = B.find(e => 'own' in e.dataset); if (o && own < 1) { o.click(); return over + 'o' } B[Math.random() * B.length | 0].click() } return over
      }, [own, ex]); if (/넘침/.test(r)) no(id, '가로 넘침'); if (/o$/.test(r)) own++; if (/x$/.test(r)) ex++; if (/^end/.test(r)) break; await p.waitForTimeout(45)
    }
    if (!await p.$('[data-pr]')) no(id, '끝까지 못 감'); else { const s = await p.evaluate(() => { const a = WR.J(WR.W); document.querySelector('[data-pr="1"]').click(); return [a, window.PR] }); if (/undefined|  /.test(s[0]) || !s[1]) no(id, s[0]); if (/^(e4|i2|d3|s5)$/.test(id)) console.log(s[0]); const f = await p.$('[data-fix]'); if (f) { await f.click(); if (!await p.$('.op,.wr')) no(id, '고치기 안 열림') } } await p.close()
  }; for (let i = 0; i < ids.length; i += 8) await Promise.all(ids.slice(i, i + 8).map(one)); console.log(w, '글감', ids.length, '소리', snd.size, '문제', bad); await b.close()
})();
