/* 방탈출을 실제로 눌러 처음부터 탈출까지: node _build/escape/walkflow.js <방 …> (SUF= 이면 2D). 자물쇠마다 틀린 답을 한 번 넣어 안내를 보고, 열린 뒤 풀이가 나오는지 봄. 서버 8765 */
const { chromium } = require('playwright'), SF = process.env.SUF === undefined ? '-3d' : process.env.SUF;
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const g of process.argv.slice(2)) {
    const p = await b.newPage({ viewport: { width: 800, height: 560 }, reducedMotion: 'reduce' }), E = [], T0 = Date.now(); p.on('pageerror', e => E.push(e.message)); let at = '';
    await p.addInitScript(() => { try { localStorage.setItem('hj-escape-snd', '0') } catch (e) { } const C = WebGL2RenderingContext.prototype;['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced'].forEach(f => C[f] = () => { }) });
    const until = async (f, a, m, t = 12000) => { const z = Date.now(); while (Date.now() - z < t) { if (await p.evaluate(f, a)) return 1; await p.waitForTimeout(40) } throw Error('기다림 ' + at + ' ' + m) }, click = async (s, m) => { await until(s => { const e = document.querySelector(s); if (!e || e.disabled) return 0; e.click(); return 1 }, s, m || s) };
    try {
      await p.goto('http://127.0.0.1:8765/project/escape/' + g + SF + '.html', { timeout: 60000 }); await p.waitForFunction('window.ESD', null, { timeout: 60000 });
      await click('.es-go'); for (let i = 0; i < 80 && !await p.evaluate(() => !!document.querySelector('.es-main')); i++) { await p.evaluate(() => { const e = document.querySelector('[data-a=skip]') || document.querySelector('[data-a=next]') || document.querySelector('.es-strow button'); e && e.click() }); await p.waitForTimeout(80) } if (!await p.evaluate(() => !!document.querySelector('.es-main'))) throw Error('시작 안 됨');
      const F = await p.evaluate(() => { const O = {}; ER.scenes.forEach(s => s.objs.forEach(o => O[o.id] = { id: o.id, sc: s.id, in: o.in, need: o.need, go: o.go, L: o.lock && { t: o.lock.t, c: o.lock.code, sol: !!o.lock.sol } })); return ER.flow.map(f => O[f] || f) });
      const P = await p.evaluate(() => Object.fromEntries(ER.scenes.flatMap(s => s.objs).map(o => [o.id, o.in])));
      const close = async () => { await p.evaluate(() => { const x = document.querySelector('.es-modal:not([hidden]) .es-x'); x && x.click() }); await until(() => !ESD.st().open, null, '닫기') };
      const open = async id => { await until(id => { if (ESD.st().open === id && document.querySelector('.es-modal:not([hidden]) .es-card')) return 1; const o = [...document.querySelectorAll('[data-o="' + id + '"]')].pop(); if (o && !(window.V3 && V3.wait)) o.dispatchEvent(new MouseEvent('click', { bubbles: true })); return 0 }, id, '열기 ' + id) };
      for (const f of F) {
        at = f.id || f; if (typeof f === 'string') { const [a, c] = f.split('+'); await close(); await click(`.es-it[data-it="${a}"]`); await click(`.es-it[data-it="${c}"]`); await until(() => !!document.querySelector('.es-comb'), null, '합치기'); await close(); continue }
        await close(); const cur = await p.evaluate(() => ESD.st().scene); if (cur !== f.sc) { await click(`[data-sc="${f.sc}"]`); await until(s => ESD.st().scene === s && !(window.V3 && V3.wait), f.sc, '장면') }
        const up = []; for (let q = f.in; q; q = (F.find(z => z.id === q) || {}).in || P[q]) up.unshift(q); for (const q of up) await open(q); await open(f.id);
        if (f.need && !await p.evaluate(i => ESD.st().used[i], f.id)) { await click(`[data-use="${f.need}"]`); await until(i => ESD.st().used[i] && document.querySelector('.es-modal:not([hidden]) .es-card'), f.id, '물건 쓰기') }
        if (f.L) {
          const put = async c => { if (f.L.t === 'num') await p.evaluate(c => { const o = ER.scenes.flatMap(s => s.objs).find(o => o.id === ESD.st().open); const e = ESD.st().entry[o.id]; [...c].forEach((v, i) => e[i] = +v) }, c); else for (const v of c) await click(`[data-put="${v}"]`, '넣기 ' + v) };
          const bad = f.L.t === 'num' ? [...f.L.c].map((v, i) => i ? v : (+v + 1) % 10).join('') : f.L.c.map(() => f.L.c[0]); const same = f.L.t !== 'num' && bad.join() === f.L.c.join();
          if (!same) { await put(bad); await click('[data-a=try]'); const m = await p.evaluate(() => (document.querySelector('.es-msg') || {}).textContent || ''); if (!/열리지 않아요/.test(m) || /undefined/.test(m)) E.push(at + ' 틀림 안내 ' + m) }
          await until(() => !!document.querySelector('[data-a=try]'), null, '다시 넣기'); await put(f.L.c); await click('[data-a=try]'); await until(i => ESD.st().solved[i] && document.querySelector('.es-modal:not([hidden]) .es-card'), f.id, '열림'); if (f.L.sol && !await p.evaluate(() => !!document.querySelector('.es-sol'))) E.push(at + ' 풀이 없음'); const so = await p.evaluate(() => { const b = document.querySelector('.es-sol[data-so]'); if (!b) return ''; let k = 1; while (b.querySelector('.on') && k < 9) { b.querySelector('.on').click(); k++ } const c = document.querySelector('.es-modal .es-card').getBoundingClientRect(), q = b.getBoundingClientRect(); return /undefined|NaN/.test(b.innerHTML) || q.right > c.right + 1 || !b.textContent.includes(k + ' / ' + k) ? 'x' : '' }); if (so) E.push(at + ' 단계 풀이')
        }
        if (f.go === 'exit') { await click('[data-a=exit]'); await until(() => !!document.querySelector('.es-win'), null, '탈출') } else if (f.go) { await click(`[data-go="${f.go}"]`); await until(s => ESD.st().scene === s, f.go, '가기') }
      }
      await click('.es-nt'); const k = await p.evaluate(() => document.querySelector('.es-rvk') && document.querySelector('.es-rvq').textContent.length > 10); if (!k) E.push('새 문제')
    } catch (e) { E.push(e.message.slice(0, 200)) }
    console.log(E.length ? '문제' : 'OK', g, Math.round((Date.now() - T0) / 1000) + '초', [...new Set(E)].slice(0, 5).join(' / ')); await p.close()
  } await b.close()
})();
