/* 수학 보드게임 점검: 그림의 누르는 곳(data-k)만 눌러 수백 판을 끝까지 — 규칙이 정한 수만 두어지는지, 그림에 NaN·undefined가 없는지 */
const fs = require('fs'), vm = require('vm'), rd = f => fs.readFileSync(__dirname + '/' + f, 'utf8'); let bad = 0, n = 0, mv = 0;
const no = m => { bad++; if (bad < 20) console.log('[문제] ' + m) };
for (const [id, make, O] of [['product', 'makeProduct', [{}]], ['fifteen', 'makeFifteen', [{}]], ['dots', 'makeDots', [{ n: 3 }, { n: 4 }, { n: 5 }]]]) {
  const w = {}, c = vm.createContext({ window: w, Math, Map, Date }); vm.runInContext(rd(id + '_engine.js') + rd('art.js') + rd(id + '_view.js') + ';window.E=' + make + '();', c); const V = w.VIEW, E = w.E;
  for (const o of O) for (let g = 0; g < (o.n ? 25 : 150); g++) {
    let st = E.init(o), over, guard = 0; if (V.init) V.init(); n++;
    while (!(over = E.over(st)) && guard++ < 300) {
      const L = E.moves(st); if (!L.length) { st = E.play(st, -1); continue }
      const ui = { sel: null, human: true, legal: L }, h = V.draw(st, ui, E); if (/NaN|undefined/.test(h)) no(id + ' 그림');
      const K = [...h.matchAll(/data-k="(\w+)"/g)].map(a => a[1]), got = new Set(); if (new Set(K).size !== K.length) no(id + ' 같은 자리 둘');
      const sels = id === 'product' && st.c[1] ? [null, 0, 1] : [null];
      for (const s of sels) for (const k of K) { if ('ab'.includes(k[0])) continue; const r = V.hit(k, st, { ...ui, sel: s }, E); if (r && 'mv' in r) { if (L.includes(r.mv)) got.add(r.mv); else no(id + ' 못 두는 수 ' + k) } else if (!r || !(r.msg || 'sel' in r)) no(id + ' 답 없음 ' + k); if (r && r.msg && /undefined|NaN/.test(r.msg)) no(r.msg) }
      if (got.size !== L.length) no(id + ' 누를 수 없는 수 ' + (L.length - got.size));
      const m = g % 5 ? L[Math.random() * L.length | 0] : E.ai(st, 1 + g % 4); const a = st; st = E.play(a, m); if (V.keep) V.keep(a, st); mv++;
    }
    if (!over) no(id + ' 안 끝남'); if (/NaN|undefined/.test(V.draw(st, { human: false, legal: [], over, secret: 1 }, E) + V.why(over, st, E) + V.score(st, E) + V.how(st) + V.big(st) + V.icon(1))) no(id + ' 끝 그림');
    const sc = V.score(st, E); if (o.n && sc[0] + sc[1] !== o.n * o.n) no('양 수');
  }
}
console.log('수학 보드게임 점검: ' + n + '판 ' + mv + '수, 문제 ' + bad); process.exit(bad ? 1 : 0);
