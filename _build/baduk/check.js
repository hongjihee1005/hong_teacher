/* 바둑 학습관 점검: node _build/baduk/check.js [m1 …]
   ① 규칙(따내기·자충·패·활로) 몇 가지 국면 ② 마당마다 차시 짜임 ③ 따라 하기·연습 문제를 차시마다 여러 번 만들어
   점 이름이 판 안에 있는지, 고르기 정답이 보기에 있는지, 돌 놓기 정답이 빈 점이고 놓을 수 있는지,
   '따냈어요' 문장의 개수가 실제로 따낸 수와 같은지, 활로 누르기 정답이 실제 활로와 같은지 ④ 예시의 돌 놓기가 빈 점인지
   ⑤ 따먹기 바둑: 힌트(가장 좋은 수)를 따라 두면 인공지능에게 대부분 이기는지 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const HERE = __dirname;
global.window = globalThis;
vm.runInThisContext(fs.readFileSync(path.join(HERE, 'go.js'), 'utf8'), { filename: 'go.js' });
const GO = globalThis.GO;
const errs = [];
function bad(where, msg) { errs.push(where + ': ' + msg); }

/* ① 규칙 */
(function () {
  let p = GO.parse('.b.../bwb../.b.../...../.....'), r = GO.play(p, 5, GO.idx('b3', 5), 'b');
  if (!r.err) bad('규칙', '돌이 있는 점에 놓아짐');
  p = GO.parse('.b.../b.b../.b.../...../.....'); r = GO.play(p, 5, GO.idx('b4', 5), 'w');
  if (r.err !== 'suicide') bad('규칙', '자충(활로 없는 점)을 막지 못함');
  p = GO.parse('.bw../bw.w./.bw../...../.....'); r = GO.play(p, 5, GO.idx('c4', 5), 'b');
  if (r.err || r.cap.length !== 1) bad('규칙', '따내면 둘 수 있는 점을 못 둠');
  else if (r.ko !== GO.idx('b4', 5)) bad('규칙', '패를 알아보지 못함');
  else if (GO.play(r.p, 5, GO.idx('b4', 5), 'w', r.ko).err !== 'ko') bad('규칙', '패 되따내기를 막지 못함');
  p = GO.parse('..../.bb./.b../....');
  if (GO.libs(p, 4, GO.idx('b3', 4)).length !== 7) bad('규칙', '덩어리 활로 수가 틀림 ' + GO.libs(p, 4, GO.idx('b3', 4)).length);
  if (GO.stars(9).length !== 5 || GO.stars(19).length !== 9) bad('규칙', '화점 수');
})();

/* ②~⑤ */
const R = {
  int: n => Math.floor(Math.random() * n), pick: a => a[Math.floor(Math.random() * a.length)],
  shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  opts(ans, pool, n) { const o = [ans]; R.shuffle(pool).forEach(x => { if (o.length < (n || 4) && o.indexOf(x) < 0) o.push(x); }); return R.shuffle(o); }
};
function boardOf(b) { b = b || {}; return b.pos !== undefined ? (typeof b.pos === 'string' ? GO.parse(b.pos) : b.pos.slice()) : GO.empty(b.n || 9); }
function okName(s, n) { if (!/^[a-hj-t]\d{1,2}$/.test(s)) return false; const i = GO.idx(s, n); return i >= 0 && i < n * n && GO.name(i, n) === s; }
function checkMarks(where, m, n) { Object.keys(m || {}).forEach(k => { if (!/^\d+$/.test(k) && !okName(k, n)) bad(where, '표시 점 이름이 판 밖 ' + k + ' (' + n + '줄)'); }); }
function checkTask(where, T) {
  if (!T || !/^(click|pick|stone|game|line)$/.test(T.type)) return bad(where, '문제 종류가 없음');
  if (!T.q) bad(where, '질문 글이 없음');
  if (T.type === 'game') return;
  const p = boardOf(T.board), n = GO.sizeOf(p);
  if (n * n !== p.length || [5, 7, 9, 13, 19].indexOf(n) < 0) return bad(where, '판 크기가 이상함 ' + p.length);
  checkMarks(where, T.board && T.board.marks, n);
  (T.hint || []).forEach(hh => { if (hh && hh.marks) checkMarks(where + ' 힌트', hh.marks, n); });
  if (T.type === 'click') {
    const a = Array.isArray(T.ans) ? T.ans : [T.ans];
    if (!a.length) bad(where, '정답 점이 없음 ' + T.q);
    a.forEach(s => { if (!okName(s, n)) bad(where, '정답 점 이름이 이상함 ' + s); });
    if (new Set(a).size !== a.length) bad(where, '정답 점이 겹침');
    if (/활로를 모두/.test(T.q)) { /* 별 돌(없으면 판의 유일한 돌·덩어리)의 활로와 같아야 함 */
      const st = Object.keys(T.board.marks || {}).filter(k => [].concat(T.board.marks[k]).indexOf('star') >= 0).map(k => GO.idx(k, n));
      const src = st.length ? st[0] : p.findIndex(c => c !== '.');
      const L = GO.libs(p, n, src).map(i => GO.name(i, n)).sort(), A = a.slice().sort();
      if (L.join() !== A.join()) bad(where, '활로 정답이 실제와 다름 ' + A.join() + ' / ' + L.join());
    }
  } else if (T.type === 'pick') {
    if (!Array.isArray(T.opts) || T.opts.length < 2) bad(where, '보기가 모자람');
    else { if (new Set(T.opts).size !== T.opts.length) bad(where, '보기가 겹침 ' + T.opts.join('/')); if (T.opts.indexOf(T.ans) < 0) bad(where, '정답이 보기에 없음: ' + T.ans + ' / ' + T.opts.join(',') + ' — ' + T.q); }
  } else if (T.type === 'line') {
    if (typeof T.good !== 'function' || typeof T.reply !== 'function' || typeof T.done !== 'function') return bad(where, 'line 함수가 없음');
    /* 첫 좋은 수만이 아니라 좋은 수 아무거나 골라 끝까지 따라가 봄 */
    for (let rep = 0; rep < 3; rep++) {
      let q = p.slice(), ko = T.ko ? GO.idx(T.ko, n) : -1, cap = 0, ok = false;
      for (let k = 0; k < 40; k++) {
        const g = T.good(q, ko); if (!g.length) { bad(where, 'line: 좋은 수가 없음 ' + GO.str(q, n) + ' — ' + T.q); break; }
        const s = g[Math.floor(Math.random() * g.length)];
        if (!okName(s, n)) { bad(where, 'line: 점 이름 ' + s); break; }
        const r = GO.play(q, n, GO.idx(s, n), 'b', ko); if (r.err) { bad(where, 'line: 좋은 수에 놓을 수 없음 ' + s + ' ' + r.err + ' ' + GO.str(q, n)); break; }
        q = r.p; ko = r.ko; cap += r.cap.length;
        if (T.done(q, cap)) { ok = true; break; }
        const w = T.reply(q, ko, GO.idx(s, n)); if (w < 0) continue;
        const rw = GO.play(q, n, w, 'w', ko); if (rw.err) { bad(where, 'line: 백 대답을 둘 수 없음 ' + GO.name(w, n)); break; }
        q = rw.p; ko = rw.ko;
      }
      if (!ok) { bad(where, 'line: 끝나지 않음 ' + T.q + ' ' + GO.str(p, n)); break; }
    }
  } else if (T.type === 'stone') {
    if (!T.good || !T.good.length) return bad(where, '좋은 점이 없음');
    T.good.forEach(s => {
      if (!okName(s, n)) return bad(where, '좋은 점 이름이 이상함 ' + s);
      const r = GO.play(p, n, GO.idx(s, n), 'b', T.ko ? GO.idx(T.ko, n) : undefined);
      if (r.err) return bad(where, '좋은 점에 놓을 수 없음 ' + s + ' (' + r.err + ') — ' + T.q);
      const m = /(\d+)개를 따냈어요/.exec(T.ok || '');
      if (m && r.cap.length !== +m[1]) bad(where, '따낸 수가 다름: 글 ' + m[1] + ' · 실제 ' + r.cap.length + ' — ' + GO.str(p, n));
      if (!m && /따내/.test(T.q) && !r.cap.length) bad(where, '따내라는 문제인데 따내지 못함 ' + s);
      if (/활로를 하나 줄여/.test(T.q) && r.cap.length) bad(where, '활로 줄이기인데 따내짐');
    });
  }
}
function simGame(G, games) { /* 흑: 힌트 수(lv 9), 백: 단계 lv */
  let win = 0, lose = 0, draw = 0;
  for (let g = 0; g < games; g++) {
    let p = GO.empty(G.n), n = G.n, cap = { b: 0, w: 0 }, mv = 0, res = '';
    while (!res) {
      for (const c of ['b', 'w']) {
        const i = GO.ai(p, n, c, c === 'b' ? 9 : G.lv);
        if (i < 0) { res = 'd'; break; }
        const r = GO.play(p, n, i, c); if (r.err) { bad('대국', '인공지능이 둘 수 없는 수를 둠'); res = 'd'; break; }
        p = r.p; cap[c] += r.cap.length; mv++;
        if (cap[c] >= G.goal) { res = c; break; }
        if (mv >= (G.max || 80)) { res = 'd'; break; }
      }
    }
    if (res === 'b') win++; else if (res === 'w') lose++; else draw++;
  }
  return { win, lose, draw };
}

const only = process.argv.slice(2);
const files = fs.readdirSync(HERE).filter(f => /^m\d\.js$/.test(f) && (!only.length || only.indexOf(f.replace('.js', '')) >= 0)).sort();
let nLes = 0, nTask = 0;
files.forEach(f => {
  delete globalThis.MADANG;
  vm.runInThisContext(fs.readFileSync(path.join(HERE, f), 'utf8'), { filename: f });
  const MD = globalThis.MADANG; if (!MD) return bad(f, 'MADANG이 없음');
  const ids = {};
  MD.units.forEach((u, ui) => u.lessons.forEach(l => {
    nLes++; const W = f + ' ' + (ui + 1) + '단원 ' + l.id;
    if (ids[l.id]) bad(W, '차시 id가 겹침'); ids[l.id] = 1;
    if (!l.title || !l.sum || !l.screens || !l.screens.length) bad(W, '제목·마무리·화면이 없음');
    const kinds = l.screens.map(s => s.t);
    ['say', 'do'].forEach(k => { if (kinds.indexOf(k) < 0) bad(W, k + ' 화면이 없음'); });
    l.screens.forEach((s, si) => {
      const w = W + ' 화면' + (si + 1);
      if (s.board) { const p = boardOf(s.board), n = GO.sizeOf(p); checkMarks(w, s.board.marks, n);
        if (s.frames) { let cp = p.slice(), cn = n; s.frames.forEach((fr, k) => {
          if (fr.pos !== undefined) { cp = boardOf({ pos: fr.pos }); cn = GO.sizeOf(cp); }
          checkMarks(w + ' 장면' + (k + 1), fr.marks, cn);
          if (fr.put) { const i = GO.idx(fr.put[0], cn); if (!okName(fr.put[0], cn) || cp[i] !== '.') bad(w, '예시 돌 놓기가 빈 점이 아님 ' + fr.put[0]); const r = GO.play(cp, cn, i, fr.put[1]); if (r.err) bad(w, '예시 돌을 놓을 수 없음 ' + fr.put[0]); else cp = r.p; }
        }); } }
      if (s.t === 'do') { for (let k = 0; k < (typeof s.task === 'function' ? 20 : 1); k++) { checkTask(w, typeof s.task === 'function' ? s.task(R) : s.task); nTask++; } }
    });
    if (l.practice) {
      let game = null;
      for (let k = 0; k < 300; k++) { let T; try { T = l.practice.gen(R); } catch (e) { bad(W, '연습 문제를 만들다 멈춤: ' + e.message); break; } checkTask(W + ' 연습', T); nTask++; if (T.type === 'game') { game = T.game; break; } }
      if (game) { const s = simGame(game, 60); if (s.win < 45) bad(W, '힌트대로 두어도 잘 이기지 못함 ' + JSON.stringify(s)); else console.log('  ' + W + ' 따먹기 바둑(힌트 수 vs ' + game.lv + '단계) ' + JSON.stringify(s)); }
    }
  }));
});
if (errs.length) { console.log(errs.slice(0, 40).join('\n')); console.log('문제 ' + errs.length + '개'); process.exit(1); }
console.log('바둑 학습관 점검 통과: 마당 ' + files.length + ' · 차시 ' + nLes + ' · 문제 ' + nTask + '개');
