/* 바둑 학습관 — 바둑 규칙(window.GO)
   판 = 길이 n×n 배열, 값 '.' 빈 점 · 'b' 흑돌 · 'w' 백돌. 점 번호 i = y*n + x (y는 위에서부터, x는 왼쪽부터)
   점 이름 'c3' = 왼쪽에서 셋째 세로줄(a b c …, i는 빼고 j부터), 아래에서 셋째 가로줄 — 화면에는 거의 쓰지 않고 문제·표시의 열쇠로 씀
   판 글 'b..../...w./' — 위 줄부터 '/'로 나눔 */
(function (G) {
  'use strict';
  var COL = 'abcdefghjklmnopqrst';
  function name(i, n) { return COL[i % n] + (n - Math.floor(i / n)); }
  function idx(s, n) { return (n - +s.slice(1)) * n + COL.indexOf(s[0]); }
  function empty(n) { var a = []; for (var i = 0; i < n * n; i++) a.push('.'); return a; }
  function parse(t) { var r = t.split('/'), n = r.length, a = []; r.forEach(function (row) { if (row.length !== n) throw new Error('판 글의 줄 길이가 다름: ' + t); for (var k = 0; k < n; k++) a.push(row[k] === 'x' ? 'b' : row[k] === 'o' ? 'w' : row[k]); }); return a; }
  function str(p, n) { var o = []; for (var y = 0; y < n; y++) o.push(p.slice(y * n, y * n + n).join('')); return o.join('/'); }
  function sizeOf(p) { return Math.round(Math.sqrt(p.length)); }
  function nb(i, n) { var x = i % n, y = (i - x) / n, o = []; if (y > 0) o.push(i - n); if (y < n - 1) o.push(i + n); if (x > 0) o.push(i - 1); if (x < n - 1) o.push(i + 1); return o; }
  function diag(i, n) { var x = i % n, y = (i - x) / n, o = []; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (d) { var a = x + d[0], b = y + d[1]; if (a >= 0 && b >= 0 && a < n && b < n) o.push(b * n + a); }); return o; }
  /* 이어진 돌 덩어리(선을 따라 이웃한 같은 색 돌) */
  function group(p, n, i) {
    var c = p[i]; if (c === '.') return [];
    var seen = {}, st = [i], out = []; seen[i] = 1;
    while (st.length) { var k = st.pop(); out.push(k); nb(k, n).forEach(function (j) { if (!seen[j] && p[j] === c) { seen[j] = 1; st.push(j); } }); }
    return out.sort(function (a, b) { return a - b; });
  }
  /* 덩어리의 활로(이웃한 빈 점, 겹치지 않게) */
  function libs(p, n, i) {
    var o = {}; group(p, n, i).forEach(function (k) { nb(k, n).forEach(function (j) { if (p[j] === '.') o[j] = 1; }); });
    return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
  }
  /* 판의 덩어리 모두: [{c, st:[…], lib:[…]}] */
  function groups(p, n) {
    var seen = {}, out = [];
    for (var i = 0; i < p.length; i++) if (p[i] !== '.' && !seen[i]) { var g = group(p, n, i); g.forEach(function (k) { seen[k] = 1; }); out.push({ c: p[i], st: g, lib: libs(p, n, i) }); }
    return out;
  }
  function other(c) { return c === 'b' ? 'w' : 'b'; }
  /* 돌 놓기: 따낸 돌을 들어냄. 결과 {p, cap:[따낸 점]} 또는 {err:'occ'|'suicide'|'ko'} (ko: 바로 되따내기, koPt를 주면 막음) */
  function play(p, n, i, c, koPt) {
    if (p[i] !== '.') return { err: 'occ' };
    if (koPt === i) return { err: 'ko' };
    var q = p.slice(), cap = [], o = other(c); q[i] = c;
    nb(i, n).forEach(function (j) { if (q[j] === o && !libs(q, n, j).length) group(q, n, j).forEach(function (k) { q[k] = '.'; cap.push(k); }); });
    if (!libs(q, n, i).length) return { err: 'suicide' };
    var ko = -1; if (cap.length === 1 && group(q, n, i).length === 1 && libs(q, n, i).length === 1) ko = cap[0]; /* 한 점을 따내고 단수인 한 점 → 상대가 곧바로 되따낼 수 없음 */
    return { p: q, cap: cap.sort(function (a, b) { return a - b; }), ko: ko };
  }
  function legal(p, n, c, koPt) { var o = []; for (var i = 0; i < p.length; i++) if (p[i] === '.' && !play(p, n, i, c, koPt).err) o.push(i); return o; }
  function stars(n) { /* 화점 */
    var a = n >= 13 ? [3, (n - 1) / 2, n - 4] : n === 9 ? [2, 4, 6] : n === 7 ? [3] : n === 5 ? [2] : [];
    if (n === 9) return [2 * 9 + 2, 2 * 9 + 6, 4 * 9 + 4, 6 * 9 + 2, 6 * 9 + 6];
    var o = []; a.forEach(function (y) { a.forEach(function (x) { o.push(y * n + x); }); }); return o;
  }
  function edge(i, n) { var x = i % n, y = (i - x) / n, e = (x === 0 || x === n - 1 ? 1 : 0) + (y === 0 || y === n - 1 ? 1 : 0); return e; } /* 0 중앙 쪽 · 1 변 · 2 귀 끝 */

  /* ---------- 따먹기 바둑 인공지능 ----------
     점수: 따내기 > 내 단수 덩어리 살리기(늘면 활로 2개 이상) > 상대 단수 치기(활로 2개 → 1개, 그 덩어리가 늘어도 살 수 없으면 더 좋음) > 내 덩어리 활로 늘리기
     스스로 단수가 되는 수(활로 1개)는 크게 뺌. 단계(lv)가 낮으면 일부러 실수(err 확률로 아무 수, 따내기를 놓침) */
  function score(p, n, i, c) {
    var r = play(p, n, i, c); if (r.err) return null;
    var q = r.p, o = other(c), s = 0;
    s += r.cap.length * 1000;
    var my = libs(q, n, i).length, gsz = group(q, n, i).length;
    nb(i, n).forEach(function (j) { if (p[j] === c && libs(p, n, j).length === 1) s += my >= 2 ? 500 * group(p, n, j).length : 0; }); /* 단수에서 늘어 살림 */
    if (my === 1 && !r.cap.length) s -= 800 * gsz; /* 스스로 단수 */
    else if (my === 2) s -= 30;
    var hit = {};
    nb(i, n).forEach(function (j) {
      if (q[j] !== o) return; var g = group(q, n, j), key = g[0]; if (hit[key]) return; hit[key] = 1;
      var L = libs(q, n, j);
      if (L.length === 1) { /* 단수 침: 상대가 늘어도 못 사는가 */
        var esc = play(q, n, L[0], o), dead = esc.err || libs(esc.p, n, L[0]).length <= 1;
        s += dead ? 400 * g.length : 120 * g.length;
      } else s += (4 - Math.min(4, L.length)) * 15;
    });
    s += Math.min(my, 4) * 6;
    var x = i % n, y = (i - x) / n, e = Math.min(x, y, n - 1 - x, n - 1 - y); s += Math.min(e, 2) * 4; /* 가장자리 1선은 조금 덜 */
    return s;
  }
  /* 단계별 실수: [아무 수 확률, 따내기·살리기를 놓칠 확률] */
  var LV = { 1: [.45, .5], 2: [.25, .25], 3: [.1, .05], 9: [0, 0] };
  function ai(p, n, c, lv, rnd) {
    rnd = rnd || Math.random; var L = LV[lv] || LV[2];
    var ms = legal(p, n, c), best = [], bs = -1e9, all = [];
    ms.forEach(function (i) { var s = score(p, n, i, c); if (s === null) return; s += rnd() * 3; all.push([i, s]); if (s > bs) { bs = s; best = [i]; } });
    if (!all.length) return -1;
    if (lv < 9) {
      var safe = all.filter(function (a) { return a[1] > -200; });
      if (rnd() < L[0] && safe.length) return safe[Math.floor(rnd() * safe.length)][0];
      if (bs >= 400 && rnd() < L[1] && safe.length > 1) { var low = safe.filter(function (a) { return a[1] < 400; }); if (low.length) return low[Math.floor(rnd() * low.length)][0]; }
    }
    return best[0];
  }

  /* 받침에 맞는 조사: jo('흑돌', '이') → '흑돌이' */
  var PAIR = { '을': ['을', '를'], '은': ['은', '는'], '이': ['이', '가'], '이에요': ['이에요', '예요'], '과': ['과', '와'], '으로': ['으로', '로'] };
  function batchim(w) {
    var c = String(w).replace(/<[^>]*>/g, '').replace(/[\s)\]’'"]+$/, '').slice(-1), k = c.charCodeAt(0);
    if (k >= 0xAC00 && k <= 0xD7A3) return (k - 0xAC00) % 28;
    if (/[0-9]/.test(c)) return '013678'.indexOf(c) >= 0 ? (c === '8' || c === '1' || c === '7' ? 8 : 1) : 0;
    return 0;
  }
  function jo(w, t) { var b = batchim(w), pr = PAIR[t]; if (!pr) return w + t; if (t === '으로') return w + (b && b !== 8 ? '으로' : '로'); return w + (b ? pr[0] : pr[1]); }

  G.GO = { COL: COL, name: name, idx: idx, empty: empty, parse: parse, str: str, sizeOf: sizeOf, nb: nb, diag: diag, group: group, libs: libs, groups: groups, other: other,
    play: play, legal: legal, stars: stars, edge: edge, score: score, ai: ai, jo: jo, CNAME: { b: '흑', w: '백' } };
})(typeof window !== 'undefined' ? window : globalThis);
