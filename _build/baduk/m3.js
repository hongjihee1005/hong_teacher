/* 바둑 학습관 3마당 · 돌을 잡는 기술 (15걸음) — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 양단수 · 축(축머리) · 장문 · 환격(먹여치기) · 촉촉수 · 단수 방향 고르기 · 9줄 따먹기 바둑.
   정답은 모두 go.js로 계산: 잡는 수는 GO.attack(수읽기), 백의 대답은 '가장 오래 버티는 수'(활로를 늘리는 수·단수에 걸린 흑을 따내는 수 가운데 활로가 가장 많아지는 것).
   연습 국면은 gen(R)이 무늬(축·장문 모양, 환격·촉촉수 귀 모양)를 판의 여러 자리·방향에 놓고 돌을 흩어 새로 만들고, 그때마다 GO로 다시 확인함. */
(function () {
  'use strict';
  var GO = window.GO;

  /* ---------- 도우미 (m1.js와 같은 것) ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  function othersSafe(p, n, skip) { var sk = {}; (skip || []).forEach(function (i) { sk[i] = 1; }); return GO.groups(p, n).every(function (g) { return g.st.some(function (i) { return sk[i]; }) || g.lib.length >= 2; }); }
  function stones(p) { return p.filter(function (c) { return c !== '.'; }).length; }
  function far(n, i, list, d) { var x = i % n, y = (i - x) / n; return list.every(function (j) { var a = j % n, b = (j - a) / n; return Math.max(Math.abs(a - x), Math.abs(b - y)) >= d; }); }
  /* 멀리 돌 흩기(무늬를 건드리지 않게): keep 점들에서 d칸(가로·세로·대각 기준) 넘게 떨어진 곳에만 */
  function scatter(R, p, n, c, k, keep, d) {
    for (var t = 0, m = 0; m < k && t < 60; t++) { var i = R.int(n * n); if (p[i] !== '.' || !far(n, i, keep, d)) continue; p[i] = c; if (!othersSafe(p, n, [])) { p[i] = '.'; continue; } m++; }
  }
  function onBoard(p) { var o = []; p.forEach(function (c, i) { if (c !== '.') o.push(i); }); return o; }

  /* ---------- 수읽기 도우미 ---------- */
  /* 흑이 t 덩어리를 잡는 수(패로 못 두는 점은 뺌) */
  function atk(p, n, t, D, wide, ko) { return GO.attack(p, n, t, D, wide).filter(function (m) { return !GO.play(p, n, m, 'b', ko).err; }); }
  /* 백의 대답: t 덩어리의 활로에 늘기 + 덩어리 옆 단수에 걸린 흑 따내기 가운데 활로가 가장 많아지는 수 (없으면 -1) */
  function wReply(p, n, t, ko) {
    if (p[t] !== 'w') return -1;
    var mv = GO.libs(p, n, t).slice();
    GO.group(p, n, t).forEach(function (k) { GO.nb(k, n).forEach(function (j) { if (p[j] === 'b') { var L = GO.libs(p, n, j); if (L.length === 1 && mv.indexOf(L[0]) < 0) mv.push(L[0]); } }); });
    var best = -1, bs = -1;
    mv.forEach(function (m) { var r = GO.play(p, n, m, 'w', ko); if (r.err) return; var s = GO.libs(r.p, n, t).length; if (s > bs) { bs = s; best = m; } });
    return best;
  }
  /* 따내는 수들 */
  function capMoves(p, n, ko) { var o = []; for (var i = 0; i < p.length; i++) if (p[i] === '.') { var r = GO.play(p, n, i, 'b', ko); if (!r.err && r.cap.length) o.push(i); } return o; }
  function wAtari(p, n) { return GO.groups(p, n).filter(function (g) { return g.c === 'w' && g.lib.length === 1; }); }
  /* 양단수: 놓은 흑돌은 활로 2개 이상, 따내지 않고, 단수가 아니던 백 덩어리 2개 이상을 한꺼번에 단수로 */
  function dblMoves(p, n) {
    var before = {}; wAtari(p, n).forEach(function (g) { before[g.st[0]] = 1; });
    var o = [];
    for (var i = 0; i < p.length; i++) if (p[i] === '.') {
      var r = GO.play(p, n, i, 'b'); if (r.err || r.cap.length || GO.libs(r.p, n, i).length < 2) continue;
      var k = wAtari(r.p, n).filter(function (g) { return !before[g.st[0]]; }).length; if (k >= 2) o.push(i);
    }
    return o;
  }
  /* 양단수를 당한 백: 단수에 걸린 돌이 가장 적게 남도록(같으면 활로가 많아지게) */
  function wSave(p, n, ko) {
    var mv = [];
    wAtari(p, n).forEach(function (g) { if (mv.indexOf(g.lib[0]) < 0) mv.push(g.lib[0]); });
    GO.groups(p, n).forEach(function (g) { if (g.c === 'b' && g.lib.length === 1 && mv.indexOf(g.lib[0]) < 0) mv.push(g.lib[0]); });
    var best = -1, bs = -1e9;
    mv.forEach(function (m) { var r = GO.play(p, n, m, 'w', ko); if (r.err) return; var left = 0; wAtari(r.p, n).forEach(function (g) { left += g.st.length; }); var s = -left * 100 + GO.libs(r.p, n, m).length; if (s > bs) { bs = s; best = m; } });
    return best;
  }
  /* 좋은 수[0]과 백의 대답으로 끝까지 두어 본 수순 [[점, 'b'|'w', 따낸 수]] (first를 주면 흑 첫 수는 그것) */
  function simLine(p, n, t, D, wide, first) {
    var q = p.slice(), ko = -1, seq = [];
    for (var k = 0; k < 40; k++) {
      var g = k === 0 && first !== undefined ? [first] : atk(q, n, t, D, wide, ko); if (!g.length) return null;
      var r = GO.play(q, n, g[0], 'b', ko); if (r.err) return null; q = r.p; ko = r.ko; seq.push([g[0], 'b', r.cap.length]);
      if (q[t] !== 'w') return seq;
      var w = wReply(q, n, t, ko); if (w < 0) continue;
      r = GO.play(q, n, w, 'w', ko); q = r.p; ko = r.ko; seq.push([w, 'w', r.cap.length]);
    }
    return null;
  }
  /* 축으로 몰아 보기(되든 안 되든): 흑은 단수 치는 두 점 가운데 백이 늘어도 활로가 적은 쪽, 백은 wReply. 백 활로가 3개 넘으면 멈춤 */
  function simLadder(p, n, t) {
    var q = p.slice(), seq = [], ko = -1;
    for (var k = 0; k < 30; k++) {
      var L = GO.libs(q, n, t); if (L.length !== 2) break;
      var best = -1, bs = 99, bq = null;
      L.forEach(function (m) { var r = GO.play(q, n, m, 'b', ko); if (r.err || r.cap.length) return; var w = wReply(r.p, n, t, r.ko); var s = w < 0 ? 0 : GO.libs(GO.play(r.p, n, w, 'w', r.ko).p, n, t).length; if (s < bs) { bs = s; best = m; bq = r; } });
      if (best < 0) break;
      q = bq.p; ko = bq.ko; seq.push([best, 'b', 0]);
      var w = wReply(q, n, t, ko); if (w < 0) break;
      var rw = GO.play(q, n, w, 'w', ko); q = rw.p; ko = rw.ko; seq.push([w, 'w', rw.cap.length]);
    }
    return { seq: seq, p: q };
  }
  /* 수순을 예시 장면으로 */
  /* capW(s, k, 백이 둔 덩어리의 활로 수) */
  function framesOf(pos, seq, capB, capW, last) {
    var q = typeof pos === 'string' ? GO.parse(pos) : pos.slice(), n = GO.sizeOf(q);
    return seq.map(function (s, k) {
      q = GO.play(q, n, s[0], s[1]).p; var L = q[s[0]] === s[1] ? GO.libs(q, n, s[0]).length : 0;
      return { put: [nm(s[0], n), s[1]], cap: k === seq.length - 1 && last ? last : s[1] === 'b' ? capB(s, k) : capW(s, k, L) };
    });
  }

  /* ---------- 여러 줄 수읽기 문제(line) ---------- */
  function lineTask(p, n, t, D, wide, o) {
    return { type: 'line', q: o.q, board: { pos: p, marks: J(mk(n, [t], 'star'), o.marks || {}) },
      good: function (q, ko) { return names(n, atk(q, n, t, D, wide, ko)); },
      reply: function (q, ko) { return wReply(q, n, t, ko); },
      done: function (q) { return q[t] !== 'w'; },
      after: function (q) { var k = GO.libs(q, n, t).length; return '백이 두었어요. 별 백돌 덩어리의 활로는 <b>' + k + '개</b>예요. 이어서 흑돌을 놓아요.'; },
      why: function (s, q) { var i = GO.idx(s, n), L = GO.libs(q, n, t); return { text: o.why ? o.why(i, q) : '그 수로는 별 백돌이 도망가요. 다시 생각해 봐요.', marks: J(mk(n, [i], 'bad'), mk(n, L, 'lib')) }; },
      hint: o.hint, ok: o.ok };
  }

  /* ---------- 무늬 놓기: (u, v) 무늬 좌표 → 판의 점. v는 위쪽(+), su·sv는 방향, sw는 가로세로 바꾸기 ---------- */
  function placer(n, wx, wy, su, sv, sw) {
    return function (u, v) { var a = sw ? v : u, b = sw ? u : v, x = wx + su * a, y = wy - sv * b; return x >= 0 && y >= 0 && x < n && y < n ? y * n + x : -1; };
  }
  function pickDir(R) { return [R.pick([1, -1]), R.pick([1, -1]), R.int(2)]; }

  /* ===== 양단수 ===== */
  function dblSetup(R, n) {
    for (var t = 0; t < 400; t++) {
      var p = GO.empty(n), X = R.int(n * n), N = GO.nb(X, n); if (N.length < 3) continue;
      var ab = R.shuffle(N).slice(0, 2), ok = true;
      ab.forEach(function (a) { p[a] = 'w'; });
      ab.forEach(function (a) {
        var rest = R.shuffle(GO.nb(a, n).filter(function (j) { return j !== X && p[j] === '.'; }));
        if (!rest.length) { ok = false; return; }
        rest.slice(1).forEach(function (j) { if (ab.indexOf(j) < 0) p[j] = 'b'; });
      });
      if (!ok) continue;
      var keep = onBoard(p).concat([X]);
      scatter(R, p, n, 'b', R.int(3), keep, 2); scatter(R, p, n, 'w', R.int(3), keep, 2);
      if (!othersSafe(p, n, []) || GO.group(p, n, ab[0]).indexOf(ab[1]) >= 0) continue;
      var good = dblMoves(p, n); if (good.indexOf(X) < 0 || good.length > 3) continue;
      /* 백이 어느 쪽을 살려도 흑이 따낼 수 있어야 함 */
      var all = good.every(function (m) { var r = GO.play(p, n, m, 'b'), w = wSave(r.p, n, r.ko); if (w < 0) return true; var r2 = GO.play(r.p, n, w, 'w', r.ko); return capMoves(r2.p, n, r2.ko).length > 0; });
      if (!all) continue;
      return { p: p, n: n, good: good, X: X, ab: ab };
    }
    throw new Error('양단수 국면을 만들지 못함');
  }
  function dblWhy(p, n) {
    return function (x) {
      var i = GO.idx(x, n), r = GO.play(p, n, i, 'b');
      if (r.err) return { text: '그 점에는 놓을 수 없어요.', marks: mk(n, [i], 'bad') };
      if (GO.libs(r.p, n, i).length < 2) return { text: '거기에 놓으면 내 흑돌이 바로 단수가 돼요. 백이 먼저 따낼 수 있어요.', marks: mk(n, [i], 'bad') };
      var k = wAtari(r.p, n).length;
      return { text: k === 1 ? '백돌 한 덩어리만 단수가 돼요. 두 덩어리가 <b>함께</b> 단수가 되는 점을 찾아요.' : '그 점에 놓아도 단수가 되는 백돌이 없어요. 두 백돌의 활로가 겹치는 곳을 찾아요.', marks: mk(n, [i], 'bad') };
    };
  }
  function dblStoneTask(s, q) {
    var p = s.p, n = s.n, libs = [];
    GO.groups(p, n).forEach(function (g) { if (g.c === 'w') g.lib.forEach(function (j) { if (libs.indexOf(j) < 0) libs.push(j); }); });
    return { type: 'stone', q: q || '흑돌 하나로 백돌 <b>두 덩어리를 한꺼번에</b> 단수로 만들어요.', good: names(n, s.good), board: { pos: p },
      hint: ['백돌마다 활로를 세어 봐요. 활로가 2개인 백돌 둘이 <b>같이 쓰는 활로</b>가 있어요.', { text: '파란 점이 백돌들의 활로예요. 두 백돌과 모두 이웃한 점을 찾아요.', marks: mk(n, libs, 'lib') }],
      why: dblWhy(p, n), ok: '양단수! 백은 한쪽만 살릴 수 있어요.' };
  }
  function dblLineTask(s) {
    var p = s.p, n = s.n;
    return { type: 'line', q: '양단수를 쳐서 백돌을 따내요. (백이 한쪽을 살리면, 다른 쪽을 따내요)', board: { pos: p },
      good: function (q, ko) { return names(n, wAtari(q, n).length ? capMoves(q, n, ko) : dblMoves(q, n)); },
      reply: function (q, ko) { return wSave(q, n, ko); },
      done: function (q, cap) { return cap > 0; },
      after: function () { return '백이 한쪽을 살렸어요. 아직 단수인 백돌이 있나요? 이어서 흑돌을 놓아요.'; },
      why: function (x, q) { var i = GO.idx(x, n); return wAtari(q, n).length ? { text: '단수에 걸린 백돌의 마지막 활로에 놓아 따내요.', marks: J(mk(n, [i], 'bad'), mk(n, [].concat.apply([], wAtari(q, n).map(function (g) { return g.lib; })), 'lib')) } : dblWhy(q, n)(x); },
      hint: ['먼저 두 백돌을 한꺼번에 단수로 만들어요.', '백이 한쪽을 살리면 남은 쪽 백돌의 마지막 활로에 놓아요.'],
      ok: '양단수로 백돌을 따냈어요!' };
  }
  var DBL0 = '......./......./..b.b../.bw.wb./......./......./.......';
  var DBL1 = '......./......./...b.../..bw.../..w..../..b..../.......';

  /* ===== 축 ===== */
  var LAD = [[-1, 0], [0, -1], [1, -1]];          /* 백 (0,0) 둘레의 흑 — 축은 (+1,+1) 쪽으로 감 */
  function ladderSetup(R, n, minB, maxB) {
    for (var t = 0; t < 400; t++) {
      var d = pickDir(R), wx = R.int(n), wy = R.int(n), f = placer(n, wx, wy, d[0], d[1], d[2]), p = GO.empty(n), T = f(0, 0), ok = true;
      if (T < 0) continue; p[T] = 'w';
      LAD.forEach(function (a) { var i = f(a[0], a[1]); if (i < 0) ok = false; else p[i] = 'b'; });
      if (!ok || f(-1, -1) < 0 || f(-2, 0) < 0 || f(0, -2) < 0) continue;  /* 흑돌이 가장자리에 붙어 단수가 되지 않게 */
      if (!othersSafe(p, n, []) || GO.libs(p, n, T).length !== 2) continue;
      var sq = simLine(p, n, T, 20, false); if (!sq) continue;
      var nb = sq.filter(function (s) { return s[1] === 'b'; }).length; if (nb < minB || nb > maxB) continue;
      return { p: p, n: n, t: T, seq: sq, f: f };
    }
    throw new Error('축 국면을 만들지 못함');
  }
  function pathOf(seq) { return seq.map(function (s) { return s[0]; }); }
  function ladderLine(s, q) {
    var n = s.n;
    return lineTask(s.p, n, s.t, 20, false, { q: q || '별 백돌을 <b>축</b>으로 몰아 따내요. 단수를 계속 쳐요!',
      hint: ['백이 늘어 나갈 길을 막는 쪽에서 단수를 쳐요. 백돌을 흑돌 쪽(가장자리 쪽)으로 몰아요.', { text: '파란 점이 지금 백돌의 활로예요. 단수를 친 뒤 백이 늘어도 활로가 2개를 넘지 않는 쪽을 골라요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function (i, q2) { var L = GO.libs(q2, n, s.t); return L.indexOf(i) >= 0 ? '그쪽에서 단수를 치면 백이 반대쪽으로 늘어 활로가 3개가 돼요. 다른 쪽에서 쳐요.' : '단수를 계속 쳐야 해요. 백돌의 활로(파란 점) 가운데 하나에 놓아요.'; },
      ok: '축으로 몰아 따냈어요! 지그재그로 끝까지 단수를 쳤어요.' });
  }
  /* 축머리 고르기: 축 길에 백돌(축머리)·멀리 백돌·길에 흑돌 */
  function breakerTask(R) {
    var want = R.int(2) === 0;                      /* 답이 한쪽으로 몰리지 않게 먼저 정함 */
    for (var t = 0; t < 400; t++) {
      var s = ladderSetup(R, 9, 4, 12), p = s.p.slice(), n = 9, path = pathOf(s.seq), v = want ? R.int(3) : 0, extra = -1;
      if (v === 0 || v === 2) { var cand = path.slice(4, path.length - 1).filter(function (i) { return p[i] === '.'; }); if (!cand.length) continue; extra = R.pick(cand); p[extra] = v === 0 ? 'w' : 'b'; }
      else { for (var k = 0; k < 40 && extra < 0; k++) { var i = R.int(81); if (p[i] === '.' && far(n, i, path.concat([s.t]), 3)) extra = i; } if (extra < 0) continue; p[extra] = 'w'; }
      if (!othersSafe(p, n, [])) continue;
      var can = atk(p, n, s.t, 20, false, -1).length > 0, ans = can ? '잡을 수 있어요' : '잡을 수 없어요';
      if (can !== want) continue;
      var col = p[extra] === 'w' ? '백돌' : '흑돌';
      return { type: 'pick', q: '흑이 별 백돌에 단수를 계속 쳐서 <b>축</b>으로 몰면 잡을 수 있을까요? (세모 표시는 축 길 근처의 ' + col + ')', opts: ['잡을 수 있어요', '잡을 수 없어요'], ans: ans,
        board: { pos: p, marks: J(mk(n, [s.t], 'star'), mk(n, [extra], 'tri')) },
        hint: ['축은 대각선 쪽으로 지그재그로 가요. 그 길에 백돌이 있는지 봐요.', { text: '초록 점이 축이 가는 길이에요. 길 위나 바로 옆에 백돌이 있으면 백이 이어져 도망가요.', marks: mk(n, path, 'dot') }],
        ok: can ? (p[extra] === 'w' ? '그 백돌이 있어도 몰린 백이 그 돌과 이어지지 못해서 축이 돼요.' : '축 길의 흑돌은 흑을 도와줘요. 축이 돼요.') : '세모 백돌이 <b>축머리</b>예요. 몰린 백이 그 돌과 이어져 활로가 늘어나서 축이 안 돼요.' };
    }
    throw new Error('축머리 문제를 만들지 못함');
  }

  /* ===== 장문 ===== */
  var NETB = [[-1, 0], [0, -1], [1, -1], [-1, 1]];   /* 장문 자리 (1,1), 축머리 (k,k) */
  function netSetup(R, n) {
    for (var t = 0; t < 400; t++) {
      var d = pickDir(R), wx = 1 + R.int(n - 2), wy = 1 + R.int(n - 2), f = placer(n, wx, wy, d[0], d[1], d[2]), p = GO.empty(n), T = f(0, 0), ok = true;
      NETB.forEach(function (a) { var i = f(a[0], a[1]); if (i < 0) ok = false; else p[i] = 'b'; });
      if (!ok || f(3, 3) < 0 || f(-2, -1) < 0 || f(-1, -2) < 0) continue;
      p[T] = 'w';
      var k = 2 + R.int(2), B = f(k, k); if (B < 0) continue; p[B] = 'w';
      var keep = onBoard(p).concat([f(1, 1), f(2, 1), f(1, 2), f(0, 1), f(1, 0), f(0, 2), f(2, 0)]);
      scatter(R, p, n, 'b', R.int(2), keep, 2); scatter(R, p, n, 'w', R.int(2), keep, 2);
      if (!othersSafe(p, n, []) || GO.libs(p, n, T).length !== 2) continue;
      if (atk(p, n, T, 20, false, -1).length) continue;          /* 축은 안 됨 */
      var g = atk(p, n, T, 6, true, -1); if (g.indexOf(f(1, 1)) < 0) continue;
      return { p: p, n: n, t: T, net: f(1, 1), B: B, good: g };
    }
    throw new Error('장문 국면을 만들지 못함');
  }
  function netLine(s, q) {
    var n = s.n;
    return lineTask(s.p, n, s.t, 6, true, { q: q || '별 백돌을 <b>장문</b>으로 잡아요. 세모 백돌 때문에 축은 안 돼요.', marks: mk(n, [s.B], 'tri'),
      hint: ['백돌의 활로에 바로 두지 말고, 백이 도망갈 길 앞을 한 칸 떨어져 막아요.', { text: '파란 점이 백돌의 활로예요. 두 활로 앞을 한꺼번에 막는 비스듬한 점이 있어요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function (i, q2) { return GO.libs(q2, n, s.t).indexOf(i) >= 0 && GO.str(q2, n) === GO.str(s.p, n) ? '단수를 치면 축이 되는데, 세모 백돌(축머리) 쪽으로 도망가요.' : '그 수로는 백이 빠져나가요. 백이 나갈 길을 막아요.'; },
      ok: '장문으로 잡았어요! 그물에 걸린 백은 어디로 가도 못 나가요.' });
  }

  /* ===== 환격 · 촉촉수 (귀 무늬: 아래 왼쪽 귀 기준, 위 줄부터) ===== */
  var SNAP = [{ rows: ['bbb..', 'wwb..', '..ww.'], m: 'b1', t: 'b2' }, { rows: ['.bbb..', 'bwwb..', 'b..ww.'], m: 'c1', t: 'b2' }];
  var OIO = [{ rows: ['bb..b', 'bb..b', 'ww..b', 'w.w..'], m: 'c2', t: 'a1' }, { rows: ['.b...', '..bbb', 'w.wb.', 'w.wwb'], m: 'b2', t: 'c1' }, { rows: ['b....', 'b..b.', 'bw.wb', 'ww.wb'], m: 'c2', t: 'd1' }];
  function cornerSetup(R, list, n0) {
    for (var t = 0; t < 400; t++) {
      var T = R.pick(list), n = n0 || R.pick([7, 9]), p = GO.empty(n), k = R.int(8), h = T.rows.length;
      T.rows.forEach(function (r, j) { for (var x = 0; x < r.length; x++) p[(n - h + j) * n + x] = r[x]; });
      var mi = GO.idx(T.m, n), ti = GO.idx(T.t, n), keep = [];
      T.rows.forEach(function (r, j) { for (var x = 0; x < r.length; x++) keep.push((n - h + j) * n + x); });
      p = GO.xform(p, n, k); mi = GO.xpt(mi, n, k); ti = GO.xpt(ti, n, k); keep = keep.map(function (i) { return GO.xpt(i, n, k); });
      scatter(R, p, n, 'b', R.int(3), keep, 2); scatter(R, p, n, 'w', R.int(3), keep, 2);
      if (!othersSafe(p, n, [])) continue;
      var g = atk(p, n, ti, 3, false, -1); if (g.indexOf(mi) < 0) continue;
      return { p: p, n: n, t: ti, m: mi, good: g };
    }
    throw new Error('귀 무늬 국면을 만들지 못함');
  }
  function fixedCorner(T, n) { var p = GO.empty(n), h = T.rows.length; T.rows.forEach(function (r, j) { for (var x = 0; x < r.length; x++) p[(n - h + j) * n + x] = r[x]; }); return p; }
  function snapLine(s) {
    var n = s.n;
    return lineTask(s.p, n, s.t, 3, false, { q: '<b>먹여치기</b>로 별 백돌을 <b>환격</b>해요. (한 점을 일부러 내주고 되따내요)',
      hint: ['백돌 덩어리의 활로 2개 가운데, 흑돌을 놓으면 바로 단수가 되는 자리가 있어요. 그 자리에 일부러 들어가요.', { text: '파란 점이 백돌의 활로예요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function (i, q2) { return q2[i] === '.' && GO.libs(q2, n, s.t).indexOf(i) >= 0 ? '그쪽에 두면 백이 이어서 살아요. 다른 활로에 일부러 들어가 봐요.' : '백돌의 활로에 두어야 해요.'; },
      ok: '환격 성공! 한 점을 내주고 더 많이 되따냈어요.' });
  }
  function oioLine(s) {
    var n = s.n;
    return lineTask(s.p, n, s.t, 3, false, { q: '<b>촉촉수</b>로 별 백돌을 잡아요. (단수를 치면 백이 이어도 또 단수예요)',
      hint: ['백돌 덩어리에 단수를 쳐 봐요. 백이 이으면 활로가 몇 개가 되는지 생각해요.', { text: '파란 점이 별 백돌의 활로예요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function () { return '그쪽은 백이 이으면 활로가 늘어나요. 이어도 또 단수가 되는 쪽에서 쳐요.'; },
      ok: '촉촉수! 백이 이었지만 모두 따냈어요.' });
  }
  function firstStone(s, q, hint, okText, whyText) {
    var n = s.n;
    return { type: 'stone', q: q, good: names(n, s.good), board: { pos: s.p, marks: mk(n, [s.t], 'star') }, hint: hint(n),
      why: function (x) { return { text: whyText, marks: J(mk(n, [x], 'bad'), mk(n, GO.libs(s.p, n, s.t), 'lib')) }; }, ok: okText };
  }

  /* ===== 단수 방향 ===== */
  function dirSetup(R) {
    for (var t = 0; t < 400; t++) {
      var n = R.pick([7, 9]), p = GO.empty(n), T = R.int(n * n), N = GO.nb(T, n); if (N.length < 3) continue;
      p[T] = 'w'; R.shuffle(N).slice(2).forEach(function (j) { p[j] = 'b'; });
      var x = T % n, y = (T - x) / n;
      for (var j = 0, k = 1 + R.int(3); j < k; j++) { var i = R.int(n * n), d = Math.abs(i % n - x) + Math.abs(Math.floor(i / n) - y); if (p[i] === '.' && d >= 2 && d <= 4) p[i] = R.int(10) < 7 ? 'b' : 'w'; }
      if (!othersSafe(p, n, []) || GO.group(p, n, T).length !== 1) continue;
      var L = GO.libs(p, n, T); if (L.length !== 2) continue;
      var A = atk(p, n, T, 14, false, -1); if (A.length !== 1) continue;
      var o = L[0] === A[0] ? L[1] : L[0], r = GO.play(p, n, o, 'b'); if (r.err || r.cap.length || GO.libs(r.p, n, o).length < 2) continue;
      return { p: p, n: n, t: T, good: A, bad: o };
    }
    throw new Error('단수 방향 국면을 만들지 못함');
  }
  function dirStone(s) {
    var n = s.n;
    return { type: 'stone', q: '별 백돌에 단수를 쳐요. 두 쪽 가운데 <b>잡을 수 있는 쪽</b>에서 쳐요.', good: names(n, s.good), board: { pos: s.p, marks: mk(n, [s.t], 'star') },
      hint: ['단수를 친 뒤 백이 늘면 활로가 몇 개가 될지 양쪽을 다 생각해 봐요.', { text: '파란 점 두 곳이 단수 칠 자리예요. 백을 내 흑돌 쪽이나 가장자리 쪽으로 모는 쪽을 골라요.', marks: mk(n, [s.good[0], s.bad], 'lib') }],
      why: function (x) { var i = GO.idx(x, n); return i === s.bad ? { text: '그쪽에서 치면 백이 넓은 쪽으로 늘어 도망가요. 반대쪽에서 쳐요.', marks: mk(n, [i], 'bad') } : { text: '별 백돌의 활로(이웃한 빈 점)에 놓아야 단수예요.', marks: mk(n, [s.good[0], s.bad], 'lib') }; },
      ok: '맞는 방향이에요! 그쪽으로 몰면 백은 도망갈 수 없어요.' };
  }
  function dirLine(s) {
    var n = s.n;
    return lineTask(s.p, n, s.t, 14, false, { q: '방향을 잘 골라 단수를 치고, 별 백돌을 끝까지 몰아 따내요.',
      hint: ['백을 내 흑돌 쪽이나 가장자리 쪽으로 모는 방향에서 단수를 쳐요.', { text: '파란 점이 지금 백돌의 활로예요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function (i, q2) { return GO.libs(q2, n, s.t).indexOf(i) >= 0 ? '그쪽에서 치면 백이 넓은 쪽으로 도망가요. 반대쪽에서 쳐요.' : '단수를 쳐야 해요. 백돌의 활로(파란 점) 가운데 하나에 놓아요.'; },
      ok: '방향을 잘 골라 끝까지 몰아 따냈어요!' });
  }

  /* ---------- 손으로 쓴 국면(예시) ---------- */
  var LAD7 = '......./......./......./......./..bw.../...bb../.......';      /* 백 d3, 흑 c3·d2·e2 → 축은 오른쪽 위로 */
  var LAD9 = '........./........./........./........./........./........./..bw...../...bb..../.........';
  var LAD9B = '........./........./.......w./........./........./........./..bw...../...bb..../.........'; /* h7 축머리 */
  function seqLadder(pos, t) { var p = GO.parse(pos), n = GO.sizeOf(p); return simLine(p, n, GO.idx(t, n), 20, false); }
  var exLad7 = seqLadder(LAD7, 'd3');
  var exLad9 = seqLadder(LAD9, 'd3');
  var exLadB = simLadder(GO.parse(LAD9B), 9, GO.idx('d3', 9)).seq;
  function makeNet() { /* 백 e5, 흑 d5·e4·f4·d6, 축머리 g7 */ var p = GO.empty(9); ['d5', 'e4', 'f4', 'd6'].forEach(function (s) { p[GO.idx(s, 9)] = 'b'; }); p[GO.idx('e5', 9)] = 'w'; p[GO.idx('g7', 9)] = 'w'; return p; }
  var NETPOS = GO.str(makeNet(), 9);
  var exNetLad = simLadder(makeNet(), 9, GO.idx('e5', 9)).seq;
  var exNet = simLine(makeNet(), 9, GO.idx('e5', 9), 6, true, GO.idx('f6', 9));
  var SNAP7 = GO.str(fixedCorner(SNAP[0], 7), 7), SNAP7B = GO.str(fixedCorner(SNAP[1], 7), 7);
  var OIO7 = GO.str(fixedCorner(OIO[0], 7), 7);
  var exSnap = simLine(GO.parse(SNAP7), 7, GO.idx('b2', 7), 3, false);
  var exOio = simLine(GO.parse(OIO7), 7, GO.idx('a1', 7), 3, false);
  function cnt(seq) { return seq[seq.length - 1][2]; }
  function nB(seq) { return seq.filter(function (s) { return s[1] === 'b'; }).length; }

  /* ===== 1단원 양단수 ===== */
  var u1 = [
    { id: 'm3dbl', title: '양단수', kind: 'one',
      screens: [
        { t: 'say', text: '흑돌 하나로 백돌 <b>두 덩어리를 한꺼번에</b> 단수로 만드는 수를 <b>양단수</b>라고 해요. 백은 한 번에 한 수만 두니까 한쪽만 살릴 수 있어요.', board: { pos: DBL0, marks: mk(7, ['c3', 'd4', 'e3'], 'lib') } },
        { t: 'say', text: '두 백돌의 활로는 2개씩이에요. 그런데 가운데 점은 <b>두 백돌이 함께 쓰는 활로</b>예요. 여기가 양단수 자리예요.', board: { pos: DBL0, marks: J(mk(7, ['c3', 'e3'], 'lib'), mk(7, ['d4'], 'hi')) } },
        { t: 'ex', text: '흑이 양단수를 치는 모습을 봐요.', board: { pos: DBL0 },
          frames: [{ marks: mk(7, ['c3', 'd4', 'e3'], 'lib'), cap: '두 백돌 모두 활로가 2개예요.' }, { put: ['d4', 'b'], marks: mk(7, ['c3', 'e3'], 'lib'), cap: '양단수! 두 백돌이 모두 단수가 되었어요.' }, { put: ['c3', 'w'], cap: '백은 왼쪽 돌만 늘어서 살렸어요.' }, { put: ['e3', 'b'], cap: '흑은 오른쪽 백돌을 따냈어요!' }] },
        { t: 'do', task: function () { var p = GO.parse(DBL1); return dblStoneTask({ p: p, n: 7, good: dblMoves(p, 7) }); } }
      ],
      practice: { n: 6, gen: function (R) { return dblStoneTask(dblSetup(R, R.pick([7, 9]))); } },
      sum: '흑돌 하나로 두 덩어리를 한꺼번에 단수로 만드는 수가 <b>양단수</b>예요. 두 백돌이 <b>함께 쓰는 활로</b>를 찾으면 돼요.' },

    { id: 'm3dbltake', title: '양단수로 따내기', kind: 'deep',
      screens: [
        { t: 'say', text: '양단수를 치면 백은 한쪽을 살리느라 바빠요. 그러면 <b>다른 쪽</b>을 따내면 돼요. 이번에는 백이 대답도 해요.', board: { pos: DBL1 } },
        { t: 'ex', text: '끊어진 백돌 사이에 두어 양단수를 쳐요.', board: { pos: DBL1 },
          frames: [{ put: ['d3', 'b'], cap: '비스듬히 놓인 두 백돌 사이에 놓으니 둘 다 단수예요.' }, { put: ['e4', 'w'], cap: '백은 위쪽 돌을 늘려 살렸어요.' }, { put: ['b3', 'b'], cap: '흑은 아래쪽 백돌의 마지막 활로를 막아 따냈어요!' }] },
        { t: 'do', task: function () { var p = GO.parse(DBL0); return dblLineTask({ p: p, n: 7 }); } }
      ],
      practice: { n: 5, gen: function (R) { return dblLineTask(dblSetup(R, R.pick([7, 9]))); } },
      sum: '양단수를 치면 백은 한쪽만 살릴 수 있어요. 백이 살린 쪽 말고 <b>남은 쪽을 따내요</b>.' }
  ];

  /* ===== 2단원 축 ===== */
  var u2 = [
    { id: 'm3ladder', title: '축', kind: 'one',
      screens: [
        { t: 'say', text: '단수를 치고, 백이 늘면 또 단수를 치고 … 이렇게 <b>계속 단수로 몰아</b> 가장자리까지 가서 따내는 기술을 <b>축</b>이라고 해요.', board: { pos: LAD7, marks: mk(7, ['d4', 'e3'], 'lib') } },
        { t: 'say', text: '축으로 몰린 돌은 <b>지그재그(계단 모양)</b>로 도망가요. 늘어도 활로가 2개뿐이라서 또 단수를 맞아요.', board: { pos: LAD7, marks: mk(7, pathOf(exLad7), 'dot') } },
        { t: 'ex', text: '흑이 축으로 모는 모습을 봐요.', board: { pos: LAD7, marks: { d3: 'star' } },
          frames: framesOf(LAD7, exLad7, function (s, k) { return k === 0 ? '흑이 위에서 단수!' : '또 단수!'; }, function (s, k, L) { return L === 2 ? '백이 늘었지만 활로는 2개예요.' : '백이 늘었지만 가장자리라서 활로가 ' + L + '개뿐이에요.'; }, '가장자리에 닿아 백돌 ' + cnt(exLad7) + '개를 모두 따냈어요!') },
        { t: 'say', text: '단수를 칠 때는 <b>방향</b>이 중요해요. 반대쪽에서 치면 백이 넓은 쪽으로 늘어 활로가 3개가 되어 도망가요.', board: { pos: LAD7, marks: J(mk(7, ['d4'], 'ok'), mk(7, ['e3'], 'bad')) } },
        { t: 'do', task: function () { var p = GO.parse(LAD7); return ladderLine({ p: p, n: 7, t: GO.idx('d3', 7) }); } }
      ],
      practice: { n: 5, gen: function (R) { return ladderLine(ladderSetup(R, 7, 2, 8)); } },
      sum: '<b>축</b>은 계속 단수로 몰아 가장자리까지 가서 따내는 기술이에요. 백이 늘어도 활로가 2개뿐인 <b>방향</b>에서 단수를 쳐요.' },

    { id: 'm3ladder2', title: '축 끝까지 몰기', kind: 'deep',
      screens: [
        { t: 'say', text: '9줄 판에서는 축이 더 길어요. 판 끝까지 쉬지 않고 단수를 쳐야 해요. 한 번이라도 단수를 놓치면 백이 도망가요.', board: { pos: LAD9, marks: J({ d3: 'star' }, mk(9, pathOf(exLad9), 'dot')) } },
        { t: 'ex', text: '긴 축을 끝까지 따라가 봐요.', board: { pos: LAD9, marks: { d3: 'star' } },
          frames: framesOf(LAD9, exLad9, function () { return '단수!'; }, function (s, k, L) { return '백이 늘어요. (활로 ' + L + '개)'; }, '판 끝에서 백돌 ' + cnt(exLad9) + '개를 따냈어요! 흑은 ' + nB(exLad9) + '번 두었어요.') },
        { t: 'do', task: function (R) { return ladderLine(ladderSetup(R, 9, 5, 14)); } }
      ],
      practice: { n: 5, gen: function (R) { return ladderLine(ladderSetup(R, 9, 4, 14)); } },
      sum: '축은 판 끝까지 <b>쉬지 않고 단수</b>를 쳐야 해요. 몰리는 백돌은 계단 모양으로 움직여요.' },

    { id: 'm3breaker', title: '축머리', kind: 'one',
      screens: [
        { t: 'say', text: '축이 가는 길에 <b>상대 돌</b>이 있으면 어떻게 될까요? 몰리던 백이 그 돌과 <b>이어져서</b> 활로가 늘어나 도망가요. 이렇게 축을 막는 돌을 <b>축머리</b>라고 해요.', board: { pos: LAD9B, marks: J({ d3: 'star', h7: 'ring' }, mk(9, pathOf(exLad9), 'dot')) } },
        { t: 'ex', text: '축머리가 있을 때 축으로 몰아 보면 …', board: { pos: LAD9B, marks: { d3: 'star', h7: 'ring' } },
          frames: framesOf(LAD9B, exLadB, function () { return '단수!'; }, function (s, k, L) { return '백이 늘어요. (활로 ' + L + '개)'; }, '백이 축머리 쪽으로 늘어 활로가 3개가 되었어요. 단수를 칠 수 없으니 축이 안 돼요!') },
        { t: 'say', text: '그래서 축을 치기 전에는 <b>축 길을 미리 따라가 보고</b> 상대 돌이 있는지 확인해요. 축이 안 되면 단수를 치지 말고 다른 방법(장문)을 찾아요.', board: { pos: LAD9B, marks: J({ d3: 'star', h7: 'ring' }, mk(9, pathOf(exLad9), 'dot')) } },
        { t: 'do', task: function (R) { return breakerTask(R); } }
      ],
      practice: { n: 6, gen: function (R) { return breakerTask(R); } },
      sum: '축 길에 상대 돌(<b>축머리</b>)이 있으면 몰린 돌이 이어져 도망가서 축이 안 돼요. 축을 치기 전에 길을 먼저 따라가 봐요.' }
  ];

  /* ===== 3단원 장문 ===== */
  var u3 = [
    { id: 'm3net', title: '장문', kind: 'one',
      screens: [
        { t: 'say', text: '축머리 때문에 축이 안 될 때 쓰는 기술이 <b>장문</b>이에요. 활로에 바로 두지 않고, 한 칸 떨어진 곳에 <b>그물처럼 씌워</b> 백이 못 나가게 해요.', board: { pos: NETPOS, marks: J({ e5: 'star', g7: 'ring' }, mk(9, ['e6', 'f5'], 'lib'), mk(9, ['f6'], 'hi')) } },
        { t: 'ex', text: '먼저 단수를 쳐서 축으로 몰아 보면 …', board: { pos: NETPOS, marks: { e5: 'star', g7: 'ring' } },
          frames: framesOf(NETPOS, exNetLad, function () { return '단수!'; }, function (s, k, L) { return '백이 늘어요. (활로 ' + L + '개)'; }, '백이 축머리와 이어져 활로가 3개가 되었어요. 축은 안 돼요.') },
        { t: 'ex', text: '이번에는 장문을 씌워 봐요.', board: { pos: NETPOS, marks: { e5: 'star', g7: 'ring' } },
          frames: framesOf(NETPOS, exNet, function (s, k) { return k === 0 ? '장문! 두 활로 앞을 비스듬히 막았어요.' : '나가는 길을 막아요.'; }, function () { return '백이 밀고 나와요.'; }, '어디로 가도 막혀서 백돌 ' + cnt(exNet) + '개를 따냈어요!') },
        { t: 'do', task: function () { var p = makeNet(); return netLine({ p: p, n: 9, t: GO.idx('e5', 9), B: GO.idx('g7', 9) }); } }
      ],
      practice: { n: 5, gen: function (R) { return netLine(netSetup(R, 9)); } },
      sum: '<b>장문</b>은 활로에 바로 두지 않고 한 칸 떨어진 곳에 그물처럼 씌워 못 나가게 하는 기술이에요. 축이 안 될 때 써요.' },

    { id: 'm3netfirst', title: '장문 자리 찾기', kind: 'deep',
      screens: [
        { t: 'say', text: '장문 자리는 보통 백돌의 <b>두 활로 앞을 한꺼번에 막는 비스듬한 점</b>이에요. 백이 어느 쪽으로 밀고 나와도 흑이 막을 수 있어야 해요.', board: { pos: NETPOS, marks: J({ e5: 'star' }, mk(9, ['e6', 'f5'], 'lib'), mk(9, ['f6'], 'hi')) } },
        { t: 'do', task: function (R) { var s = netSetup(R, 9); return netFirst(s); } }
      ],
      practice: { n: 5, gen: function (R) { return netFirst(netSetup(R, 9)); } },
      sum: '축이 안 되면 단수 대신 <b>장문 자리</b>(두 활로 앞을 막는 비스듬한 점)에 씌워요.' }
  ];
  function netFirst(s) {
    var n = s.n;
    return { type: 'stone', q: '세모 백돌 때문에 축은 안 돼요. 별 백돌을 잡는 <b>첫 수</b>를 놓아요.', good: names(n, s.good), board: { pos: s.p, marks: J(mk(n, [s.t], 'star'), mk(n, [s.B], 'tri')) },
      hint: ['단수를 치면 축머리 쪽으로 도망가요. 활로에서 한 칸 떨어진 곳을 봐요.', { text: '파란 점이 백돌의 활로예요. 두 활로와 모두 이웃한 비스듬한 점을 찾아요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }],
      why: function (x) { var i = GO.idx(x, n); return { text: GO.libs(s.p, n, s.t).indexOf(i) >= 0 ? '단수를 치면 축이 되는데, 세모 백돌(축머리) 때문에 도망가요.' : '그 수로는 백이 빠져나가요. 두 활로 앞을 한꺼번에 막아요.', marks: J(mk(n, [i], 'bad'), mk(n, GO.libs(s.p, n, s.t), 'lib')) }; },
      ok: '장문 자리예요! 이제 백은 그물 안에 갇혔어요.' };
  }

  /* ===== 4단원 환격과 촉촉수 ===== */
  var u4 = [
    { id: 'm3snap', title: '환격(먹여치기)', kind: 'one',
      screens: [
        { t: 'say', text: '일부러 내 돌 한 점을 상대가 따낼 수 있는 곳에 넣는 것을 <b>먹여치기</b>라고 해요. 상대가 그 한 점을 따내면, 따낸 자리에 다시 두어 <b>더 많이 되따내요</b>. 이것을 <b>환격</b>이라고 해요.', board: { pos: SNAP7, marks: J({ b2: 'star' }, mk(7, ['a1', 'b1'], 'lib')) } },
        { t: 'ex', text: '환격을 봐요.', board: { pos: SNAP7, marks: { b2: 'star' } },
          frames: framesOf(SNAP7, exSnap, function (s, k) { return k === 0 ? '먹여치기! 흑돌은 바로 단수지만 백도 단수예요.' : '따낸 자리에 다시 놓아요.'; }, function () { return '백이 흑돌 한 점을 따냈어요. 그런데 백 덩어리의 활로가 1개뿐이에요.'; }, '환격! 백돌 ' + cnt(exSnap) + '개를 되따냈어요.') },
        { t: 'say', text: '반대쪽 활로에 두면 어떨까요? 그러면 백이 이어서 오른쪽 백돌과 한 덩어리가 되어 살아요. 그래서 <b>먹여칠 자리를 잘 골라야</b> 해요.', board: { pos: SNAP7, marks: J({ b2: 'star' }, mk(7, ['b1'], 'ok'), mk(7, ['a1'], 'bad')) } },
        { t: 'do', task: function () { var p = GO.parse(SNAP7B); return snapLine({ p: p, n: 7, t: GO.idx('b2', 7) }); } }
      ],
      practice: { n: 5, gen: function (R) { return snapLine(cornerSetup(R, SNAP)); } },
      sum: '<b>먹여치기</b>로 한 점을 일부러 내주고, 상대가 따내면 그 자리에 다시 두어 더 많이 되따내는 것이 <b>환격</b>이에요.' },

    { id: 'm3snapfind', title: '먹여칠 자리 찾기', kind: 'deep',
      screens: [
        { t: 'say', text: '먹여칠 자리는 흑돌을 놓으면 <b>바로 단수가 되는 곳</b>이에요. 겁내지 말고 들어가요. 백이 따내도 백 덩어리의 활로는 1개뿐이에요.', board: { pos: SNAP7B, marks: J({ b2: 'star' }, mk(7, ['c1'], 'hi')) } },
        { t: 'do', task: function (R) { return snapFirst(cornerSetup(R, SNAP)); } }
      ],
      practice: { n: 5, gen: function (R) { return snapFirst(cornerSetup(R, SNAP)); } },
      sum: '먹여칠 자리는 놓자마자 내 돌이 단수가 되는 곳이에요. 상대가 따내면 <b>되따내기</b>로 더 많이 잡아요.' },

    { id: 'm3oio', title: '촉촉수', kind: 'one',
      screens: [
        { t: 'say', text: '단수를 쳤을 때 상대가 이어도 <b>이은 덩어리가 또 단수</b>가 되어 모두 잡히는 수를 <b>촉촉수</b>라고 해요. 이을수록 더 많이 잡혀요.', board: { pos: OIO7, marks: J({ a1: 'star' }, mk(7, ['b1', 'c2'], 'lib')) } },
        { t: 'ex', text: '촉촉수를 봐요.', board: { pos: OIO7, marks: { a1: 'star' } },
          frames: framesOf(OIO7, exOio, function (s, k) { return k === 0 ? '흑이 단수!' : '또 단수인 덩어리의 마지막 활로를 막아요.'; }, function () { return '백이 이었어요. 그런데 이은 덩어리도 활로가 1개뿐이에요.'; }, '촉촉수! 백돌 ' + cnt(exOio) + '개를 한꺼번에 따냈어요.') },
        { t: 'do', task: function () { var p = fixedCorner(OIO[1], 7); return oioLine({ p: p, n: 7, t: GO.idx('c1', 7) }); } }
      ],
      practice: { n: 5, gen: function (R) { return oioLine(cornerSetup(R, OIO)); } },
      sum: '<b>촉촉수</b>는 상대가 이어도 다시 단수가 되어 잡히는 수예요. 단수를 치기 전에 <b>이으면 활로가 몇 개인지</b> 세어 봐요.' },

    { id: 'm3oiofind', title: '촉촉수 자리 찾기', kind: 'deep',
      screens: [
        { t: 'say', text: '촉촉수 자리를 찾을 때는 단수를 칠 수 있는 곳마다 <b>백이 이으면 활로가 몇 개가 될지</b> 세어 봐요. 이어도 1개라면 촉촉수예요.', board: { pos: OIO7, marks: J({ a1: 'star' }, mk(7, ['c2'], 'hi')) } },
        { t: 'do', task: function (R) { return oioFirst(cornerSetup(R, OIO)); } }
      ],
      practice: { n: 5, gen: function (R) { return oioFirst(cornerSetup(R, OIO)); } },
      sum: '단수를 치기 전에 상대가 <b>이은 뒤의 활로</b>를 세어 보면 촉촉수 자리를 찾을 수 있어요.' }
  ];
  function snapFirst(s) {
    return firstStone(s, '별 백돌을 <b>환격</b>으로 잡으려고 해요. <b>먹여칠 자리</b>에 흑돌을 놓아요.',
      function (n) { return ['백돌 덩어리의 활로 2개 가운데, 놓자마자 흑돌이 단수가 되는 곳이 있어요.', { text: '파란 점이 백돌의 활로예요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }]; },
      '먹여치기예요! 백이 따내면 그 자리에 다시 두어 되따내요.', '그 자리에 두면 백이 이어서 살아요. 백돌의 활로 가운데 다른 곳에 일부러 들어가요.');
  }
  function oioFirst(s) {
    return firstStone(s, '별 백돌을 <b>촉촉수</b>로 잡으려고 해요. 첫 수를 놓아요.',
      function (n) { return ['단수를 칠 수 있는 곳마다, 백이 이으면 활로가 몇 개인지 세어 봐요.', { text: '파란 점이 별 백돌의 활로예요.', marks: mk(n, GO.libs(s.p, n, s.t), 'lib') }]; },
      '촉촉수 자리예요! 백이 이어도 또 단수예요.', '그 수로는 백이 이어서 활로가 늘어나요. 이어도 또 단수가 되는 쪽에서 쳐요.');
  }

  /* ===== 5단원 방향과 실전 ===== */
  var DIR7 = LAD7;
  var MIX = [
    function (R) { return dblStoneTask(dblSetup(R, R.pick([7, 9]))); },
    function (R) { return breakerTask(R); },
    function (R) { return netFirst(netSetup(R, 9)); },
    function (R) { return snapFirst(cornerSetup(R, SNAP)); },
    function (R) { return oioFirst(cornerSetup(R, OIO)); },
    function (R) { return dirStone(dirSetup(R)); }
  ];
  var u5 = [
    { id: 'm3dir', title: '단수 방향 고르기', kind: 'one',
      screens: [
        { t: 'say', text: '단수를 칠 수 있는 곳이 두 군데라면 어느 쪽에서 칠까요? 상대를 <b>내 돌 쪽</b>이나 <b>가장자리 쪽</b>으로 모는 방향에서 쳐요. 넓은 쪽으로 몰면 도망가요.', board: { pos: DIR7, marks: J({ d3: 'star' }, mk(7, ['d4'], 'ok'), mk(7, ['e3'], 'bad')) } },
        { t: 'ex', text: '잘못된 방향과 바른 방향을 견주어 봐요.', board: { pos: DIR7, marks: { d3: 'star' } },
          frames: [{ put: ['e3', 'b'], cap: '오른쪽에서 단수를 치면 …' }, { put: ['d4', 'w'], marks: mk(7, ['c4', 'd5', 'e4'], 'lib'), cap: '백이 위로 늘어 활로가 3개! 도망갔어요.' },
            { pos: DIR7, cap: '처음으로 돌아가서 …' }, { put: ['d4', 'b'], cap: '위에서 단수를 치면 …' }, { put: ['e3', 'w'], marks: mk(7, ['f3', 'e4'], 'lib'), cap: '백이 늘어도 활로가 2개뿐이라 또 단수를 칠 수 있어요.' }] },
        { t: 'do', task: function (R) { return dirStone(dirSetup(R)); } }
      ],
      practice: { n: 6, gen: function (R) { return dirStone(dirSetup(R)); } },
      sum: '단수는 상대를 <b>내 돌 쪽·가장자리 쪽</b>으로 모는 방향에서 쳐요. 넓은 쪽으로 몰면 도망가요.' },

    { id: 'm3dirline', title: '몰아서 따내기', kind: 'deep',
      screens: [
        { t: 'say', text: '방향을 잘 골랐다면 끝까지 몰아 따내 봐요. 백이 늘 때마다 다시 <b>내 돌 쪽·가장자리 쪽</b>으로 모는 방향을 골라요.', board: { pos: DIR7, marks: { d3: 'star' } } },
        { t: 'do', task: function (R) { return dirLine(dirSetup(R)); } }
      ],
      practice: { n: 5, gen: function (R) { return dirLine(dirSetup(R)); } },
      sum: '단수를 칠 때마다 방향을 다시 골라요. 상대를 내 돌 쪽·가장자리 쪽으로 몰면 끝까지 잡을 수 있어요.' },

    { id: 'm3mix', title: '여러 기술 섞어 풀기', kind: 'deep',
      screens: [
        { t: 'say', text: '지금까지 배운 기술을 섞어서 풀어요. 양단수 · 축 · 축머리 · 장문 · 환격 · 촉촉수 · 단수 방향 — 문제를 잘 읽고 어떤 기술인지 먼저 생각해요.', board: { pos: NETPOS, marks: { e5: 'star' } } },
        { t: 'do', task: function (R) { return R.pick(MIX)(R); } }
      ],
      practice: { n: 6, gen: function (R) { return R.pick(MIX)(R); } },
      sum: '돌을 잡을 때는 먼저 <b>활로를 세고</b>, 양단수 · 축 · 장문 · 환격 · 촉촉수 가운데 맞는 기술을 골라요.' },

    { id: 'm3game', title: '따먹기 바둑 (9줄)', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '9줄 판 따먹기 바둑이에요. 이번에는 <b>먼저 3점</b>을 따내면 이겨요. 배운 기술을 써 봐요: 끊어진 돌에 양단수, 도망가는 돌은 축이나 장문, 이으면 또 단수인 돌은 촉촉수!', board: { n: 9 } },
        { t: 'do', task: function () { return gameTask(); } }
      ],
      practice: { n: 1, gen: function () { return gameTask(); } },
      sum: '실제 바둑에서도 <b>활로를 세고</b>, 양단수 · 축 · 장문으로 상대 돌을 잡아요. 내 돌은 이어서 튼튼하게 지켜요.' }
  ];
  function gameTask() {
    return { type: 'game', q: '9줄 판 따먹기 바둑 — 나는 흑, 먼저 3점을 따내면 이겨요!', game: { n: 9, goal: 3, lv: 2, max: 81 },
      hint: ['상대 돌 가운데 활로가 2개인 돌을 찾아요. 두 덩어리가 함께 쓰는 활로가 있으면 양단수예요.', '단수를 칠 때는 상대를 내 돌 쪽·가장자리 쪽으로 모는 방향에서 쳐요.'],
      winText: '이겼어요! 먼저 3점을 따냈어요.', loseTip: '내 돌이 끊어지지 않게 이어 두고, 단수를 칠 때는 방향을 골라요.' };
  }

  window.MADANG = { id: 'm3', no: 3, title: '돌을 잡는 기술', rank: '꽃', examN: 15,
    units: [{ title: '양단수', lessons: u1 }, { title: '축', lessons: u2 }, { title: '장문', lessons: u3 }, { title: '환격과 촉촉수', lessons: u4 }, { title: '방향과 실전', lessons: u5 }] };
})();
