/* 바둑 학습관 5마당 · 수상전과 끝내기 (15걸음) — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 국면은 손으로 쓰지 않고 규칙으로 만듦(수상전 raceT·끝내기 yoseGen, 예시는 씨앗을 정해 늘 같은 판),
   정답은 go.js로 계산: 수상전은 둘 다 가장 좋은 수(상대 단수면 따냄 → 상대 바깥 활로 → 내가 단수가 되지 않는 함께 쓰는 활로)로 끝까지 메워 봄,
   끝내기는 GO.area(판의 돌은 모두 산 것으로 봄)로 흑이 두었을 때·백이 두었을 때 집이 얼마나 바뀌는지 셈. */
(function () {
  'use strict';
  var GO = window.GO, jo = GO.jo;

  /* ---------- 도우미 ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  var LBL = ['가', '나', '다', '라', '마'];
  function labs(n, list) { var o = {}; list.forEach(function (i, k) { o[nm(i, n)] = { t: 'label', s: LBL[k] }; }); return o; }
  function minus(a, b) { return a.filter(function (i) { return b.indexOf(i) < 0; }); }
  function inter(a, b) { return a.filter(function (i) { return b.indexOf(i) >= 0; }); }
  function safeAll(p, n) { return GO.groups(p, n).every(function (g) { return g.lib.length >= 2; }); }

  /* ---------- 수상전 국면 ----------
     아래 가장자리에 붙은 모양(줄 1이 맨 아랫줄). 왼쪽부터 백 벽 · 흑 덩어리의 바깥 활로 줄 · 흑 덩어리 X · 백 덩어리 Y · 백 덩어리의 바깥 활로 줄 · 흑 벽.
     o = {n, x0, h(높이 2~4), lx(흑 바깥 활로 수), ly(백 바깥 활로 수), sh(함께 쓰는 활로 0~2), k(돌리기 0~7), pick(R 있으면 빈 칸을 무작위로)}
     → {p, n, xi(흑 덩어리 돌 하나), yi(백 덩어리 돌 하나)} — 벽은 활로가 넉넉해 수상전 동안 잡히지 않음 */
  function raceT(o, R) {
    var n = o.n, x0 = o.x0, h = o.h, sh = o.sh || 0, p = GO.empty(n), line, w = sh ? 7 : 6, B = x0 + w - 1;
    function c(x, l) { return (n - l) * n + x; }
    if (B >= n || h + 2 > n) return null;
    for (line = 1; line <= h + 1; line++) { p[c(x0, line)] = 'w'; p[c(B, line)] = 'b'; }
    for (var x = x0; x <= B; x++) p[c(x, h + 1)] = x <= x0 + 2 ? 'w' : 'b';
    for (line = 1; line <= h; line++) { p[c(x0 + 2, line)] = 'b'; p[c(x0 + 3, line)] = 'w'; }
    var ax = [], ay = [];
    for (line = 1; line <= h; line++) ax.push(c(x0 + 1, line));
    if (!sh) for (line = 1; line <= h; line++) ay.push(c(x0 + 4, line));
    else { /* 함께 쓰는 활로 하나: 맨 아랫줄 (x0+3) 자리. 백 덩어리는 (x0+4)의 1·2줄로 꺾여 내려옴 */
      p[c(x0 + 3, 1)] = '.'; p[c(x0 + 4, 1)] = 'w'; p[c(x0 + 4, 2)] = 'w';
      ay.push(c(x0 + 5, 1), c(x0 + 5, 2));
      for (line = 3; line <= h; line++) { ay.push(c(x0 + 4, line)); p[c(x0 + 5, line)] = 'b'; }
    }
    if (o.lx > ax.length || o.ly > ay.length) return null;
    var ex = R ? R.shuffle(ax).slice(0, o.lx) : ax.slice(0, o.lx), ey = R ? R.shuffle(ay).slice(0, o.ly) : ay.slice(0, o.ly);
    ax.forEach(function (i) { p[i] = ex.indexOf(i) >= 0 ? '.' : 'w'; });
    ay.forEach(function (i) { p[i] = ey.indexOf(i) >= 0 ? '.' : 'b'; });
    var k = o.k || 0;
    return { p: GO.xform(p, n, k), n: n, xi: GO.xpt(c(x0 + 2, 1), n, k), yi: GO.xpt(c(x0 + 3, 2), n, k) };
  }
  /* 수상전 정보: 흑·백 덩어리의 활로, 바깥 활로, 함께 쓰는 활로 */
  function raceInfo(p, n, xi, yi) {
    var Lx = GO.libs(p, n, xi), Ly = GO.libs(p, n, yi), S = inter(Lx, Ly);
    return { Lx: Lx, Ly: Ly, S: S, Ox: minus(Lx, S), Oy: minus(Ly, S) };
  }
  /* 한 수(가장 좋은 수): 상대 단수면 따냄 → 상대 바깥 활로 → 내가 단수가 되지 않는 함께 쓰는 활로 → 없으면 -1(쉼) */
  function raceMove(p, n, xi, yi, c) {
    var me = c === 'b' ? xi : yi, op = c === 'b' ? yi : xi, Lo = GO.libs(p, n, op), Lm = GO.libs(p, n, me);
    if (!Lo.length) return -1;
    if (Lo.length === 1) return Lo[0];
    var out = minus(Lo, Lm); if (out.length) return out[0];
    var s = Lo.filter(function (i) { var r = GO.play(p, n, i, c); return !r.err && GO.libs(r.p, n, i).length >= 2; });
    return s.length ? s[0] : -1;
  }
  /* 둘 다 가장 좋은 수로 끝까지 → 'b' | 'w' | 'seki'(둘 다 둘 수 없음), moves:[[점, 색]] */
  function race(p, n, xi, yi, c) {
    p = p.slice(); var pass = 0, mv = [];
    for (var t = 0; t < 40; t++) {
      if (p[xi] !== 'b') return { win: 'w', moves: mv }; if (p[yi] !== 'w') return { win: 'b', moves: mv };
      var m = raceMove(p, n, xi, yi, c);
      if (m < 0) { if (++pass >= 2) return { win: 'seki', moves: mv }; }
      else { var r = GO.play(p, n, m, c); if (r.err) { if (++pass >= 2) return { win: 'seki', moves: mv }; } else { pass = 0; p = r.p; mv.push([m, c]); } }
      c = c === 'b' ? 'w' : 'b';
    }
    return { win: 'seki', moves: mv };
  }
  /* 무작위 수상전 국면: want(정보, 국면) 이 참인 것 */
  function raceGen(R, opt, want) {
    for (var t = 0; t < 400; t++) {
      var n = opt.n || R.pick([7, 9]), sh = opt.sh !== undefined ? (typeof opt.sh === 'number' ? opt.sh : R.pick(opt.sh)) : 0;
      var h = opt.h || (2 + R.int(sh ? 2 : n === 9 ? 3 : 2)), w = sh ? 7 : 6;
      if (w > n) continue;
      var mx = h, my = h;
      var o = { n: n, x0: R.int(n - w + 1), h: h, sh: sh, lx: 1 + R.int(mx), ly: 1 + R.int(my), k: R.int(8) };
      var s = raceT(o, R); if (!s) continue;
      var I = raceInfo(s.p, n, s.xi, s.yi);
      if (I.Lx.length < 2 || I.Ly.length < 2 || I.S.length !== sh) continue;
      var rel = I.Lx.concat(I.Ly), gx = GO.group(s.p, n, s.xi).concat(GO.group(s.p, n, s.yi));
      if (!GO.groups(s.p, n).every(function (g) { return gx.indexOf(g.st[0]) >= 0 || minus(g.lib, rel).length >= 2; })) continue; /* 벽은 수상전 밖 활로가 2개 이상 */
      s.I = I;
      if (want && !want(s)) continue;
      return s;
    }
    throw new Error('수상전 국면을 만들지 못함');
  }

  /* ---------- 끝내기 국면 ----------
     왼쪽은 흑 땅, 오른쪽은 백 땅(경계는 들쭉날쭉). 경계에 닿은 칸은 돌, 안쪽은 집.
     주머니: 경계의 돌 s를 비우고 그 뒤 빈 칸 m개(P)를 같은 색 돌로 둘러쌈 → s에 그 색이 두면 P가 집이 됨(m집), 상대가 두면 아직 아무의 집도 아님.
     공배: 이웃이 모두 돌인 경계 돌을 비움 */
  function terrBase(R, n) {
    for (var t = 0; t < 50; t++) {
      var cs = [], v = 2 + R.int(n - 4), run = 0, p = GO.empty(n), y;
      for (y = 0; y < n; y++) { cs.push(v); run++; if (run >= 2 && R.int(3) === 0) { var nv = Math.max(2, Math.min(n - 3, v + R.pick([-1, 1]))); if (nv !== v) { v = nv; run = 0; } } }
      var own = function (i) { return i % n <= cs[Math.floor(i / n)] ? 'b' : 'w'; };
      for (var i = 0; i < n * n; i++) if (GO.nb(i, n).some(function (j) { return own(j) !== own(i); })) p[i] = own(i);
      if (safeAll(p, n)) return p;
    }
    return null;
  }
  function gains(p, n, i) {
    var a0 = GO.area(p, n), rb = GO.play(p, n, i, 'b'), rw = GO.play(p, n, i, 'w');
    if (rb.err || rw.err || rb.cap.length || rw.cap.length) return null;
    var ab = GO.area(rb.p, n), aw = GO.area(rw.p, n);
    return { b: (ab.b - ab.w) - (a0.b - a0.w), w: (aw.w - aw.b) - (a0.w - a0.b), pb: rb.p };
  }
  /* spec = {pb:[크기…], pw:[크기…], dame:개수} → {p, n, C:[{i, kind, m, b, w}]} */
  function yoseGen(R, n, spec, maxSt) {
    for (var t = 0; t < 400; t++) {
      var p = terrBase(R, n), used = {}, C = [], ok = !!p;
      if (!p) continue;
      var jobs = [];
      (spec.pb || []).forEach(function (m) { jobs.push(['b', m]); });
      (spec.pw || []).forEach(function (m) { jobs.push(['w', m]); });
      for (var d = 0; d < (spec.dame || 0); d++) jobs.push(['d', 0]);
      jobs = R.shuffle(jobs);
      for (var q = 0; q < jobs.length && ok; q++) {
        var col = jobs[q][0], m = jobs[q][1];
        if (col === 'd') { col = R.pick(['b', 'w']); m = 0; }
        var cand = []; for (var i2 = 0; i2 < n * n; i2++) if (p[i2] === col && !used[i2] && GO.nb(i2, n).some(function (j) { return p[j] === GO.other(col); }) && (!m || GO.nb(i2, n).some(function (j) { return p[j] === '.' && !used[j]; }))) cand.push(i2);
        if (!cand.length) { ok = false; break; }
        var best = null;
        for (var tr = 0; tr < 10; tr++) { /* 새로 놓을 둘레 돌이 가장 적은 주머니를 고름 */
          var s1 = R.pick(cand), P1 = m ? [R.pick(GO.nb(s1, n).filter(function (j) { return p[j] === '.' && !used[j]; }))] : [];
          if (col === 'w') P1 = R.shuffle(GO.nb(s1, n).filter(function (j) { return p[j] === '.' && !used[j]; })).slice(0, m); /* 백 주머니는 모두 s에 붙은 칸: 흑이 s를 막으면 백이 더 둘 곳이 없음 */
          while (col === 'b' && P1.length < m) {
            var fr = []; P1.forEach(function (a) { GO.nb(a, n).forEach(function (j) { if (p[j] === '.' && !used[j] && j !== s1 && P1.indexOf(j) < 0 && fr.indexOf(j) < 0) fr.push(j); }); });
            if (!fr.length) break; P1.push(R.pick(fr));
          }
          if (P1.length < m) continue;
          var wl = {}; P1.concat([s1]).forEach(function (a) { GO.nb(a, n).forEach(function (j) { if (p[j] === '.' && j !== s1 && P1.indexOf(j) < 0) wl[j] = 1; }); });
          var cost = Object.keys(wl).length;
          if (!best || cost < best.cost) best = { s: s1, P: P1, cost: cost };
        }
        if (!best) { ok = false; break; }
        var s = best.s, P = best.P;
        p[s] = '.';
        P.concat([s]).forEach(function (a) { GO.nb(a, n).forEach(function (j) { if (p[j] === '.' && j !== s && P.indexOf(j) < 0) p[j] = col; }); });
        P.concat([s]).forEach(function (a) { used[a] = 1; GO.nb(a, n).forEach(function (j) { used[j] = 1; }); });
        C.push({ i: s, kind: m ? 'p' + col : 'dame', m: m });
      }
      if (!ok || !safeAll(p, n)) continue;
      if (p.filter(function (c) { return c !== '.'; }).length > (maxSt || (n === 9 ? 30 : 22))) continue;
      /* 확인: 아무의 집도 아닌 빈 곳은 만든 곳뿐, 값이 설계대로 */
      var dame = GO.area(p, n).dame, want = 0;
      C.forEach(function (c) { want += c.kind === 'dame' ? 1 : c.m + 1; });
      if (dame.length !== want) continue;
      for (var z = 0; z < C.length && ok; z++) {
        var g = gains(p, n, C[z].i); if (!g || !safeAll(g.pb, n)) { ok = false; break; }
        C[z].b = g.b; C[z].w = g.w;
        if (C[z].kind === 'pb' && (g.b !== C[z].m || g.w !== 0)) ok = false;
        if (C[z].kind === 'pw' && (g.w !== C[z].m || g.b !== 0)) ok = false;
        if (C[z].kind === 'dame' && (g.b || g.w)) ok = false;
      }
      if (!ok) continue;
      return { p: p, n: n, C: C };
    }
    throw new Error('끝내기 국면을 만들지 못함');
  }

  /* ---------- 선수 끝내기(단수가 되는 끝내기) 손 모양 ---------- 7줄, 흑 땅 위·백 땅 아래 */
  var SENTE = [
    '......./......./xxxxxxx/xo.oooo/o.o..../......./.......',
    '......./......./xxxxxxx/xxo.ooo/oo.o.../......./.......',
    '......./......./xxxxxxx/o.ooooo/.o...../......./.......'
  ];
  /* 공배 가운데 흑이 두면 백 덩어리가 단수가 되는 곳(흑돌은 활로 2개 이상, 따내지 않음) → [{i, g(단수된 백 돌 하나), e(백이 이을 점)}] */
  function senteMoves(p, n) {
    var out = [];
    GO.area(p, n).dame.forEach(function (i) {
      var r = GO.play(p, n, i, 'b'); if (r.err || r.cap.length || GO.libs(r.p, n, i).length < 2) return;
      GO.nb(i, n).forEach(function (j) { if (r.p[j] === 'w' && GO.libs(r.p, n, j).length === 1 && !out.some(function (o) { return o.i === i; })) out.push({ i: i, g: j, e: GO.libs(r.p, n, j)[0], pb: r.p }); });
    });
    return out;
  }
  function senteGen(R) {
    for (var t = 0; t < 100; t++) {
      var k = R.int(8), p = GO.xform(GO.parse(R.pick(SENTE)), 7, k);
      if (!safeAll(p, 7)) continue;
      var s = senteMoves(p, 7); if (s.length !== 1) continue;
      var e = s[0].e, rw = GO.play(s[0].pb, 7, e, 'w'); if (rw.err || GO.libs(rw.p, 7, e).length < 2) continue;
      return { p: p, n: 7, s: s[0] };
    }
    throw new Error('선수 끝내기 국면을 만들지 못함');
  }

  /* ---------- 정해진 예시용 무작위(씨앗) ---------- */
  function seedR(seed) {
    var s = seed >>> 0;
    function rnd() { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    var R = { int: function (k) { return Math.floor(rnd() * k); }, pick: function (a) { return a[Math.floor(rnd() * a.length)]; },
      shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; } };
    return R;
  }

  /* ---------- 수상전 글·표시 ---------- */
  var CN = { b: '흑', w: '백' };
  function rinfo(s, p) { return raceInfo(p || s.p, s.n, s.xi, s.yi); }
  function libTxt(I) { return '흑 활로 ' + I.Lx.length + '개 · 백 활로 ' + I.Ly.length + '개'; }
  function stars2(s) { return mk(s.n, [s.xi, s.yi], 'star'); }
  function libMarks(s, I) { return J(mk(s.n, I.Ox, 'lib'), mk(s.n, I.Oy, 'dot'), mk(s.n, I.S, 'hi')); }
  /* 수상전 예시 장면: first(먼저 둘 색), force(처음 한 수를 정해 둠) */
  function raceFrames(s, first, force, endCap) {
    var p = s.p.slice(), n = s.n, fr = [], c = first, mv = [];
    if (force !== undefined) { mv.push([force, c]); var r0 = GO.play(p, n, force, c); var rr = race(r0.p, n, s.xi, s.yi, GO.other(c)); mv = mv.concat(rr.moves); }
    else mv = race(p, n, s.xi, s.yi, c).moves;
    mv.forEach(function (m, k) {
      var I0 = raceInfo(p, n, s.xi, s.yi), r = GO.play(p, n, m[0], m[1]), sh = I0.S.indexOf(m[0]) >= 0, cap;
      p = r.p;
      if (r.cap.length) cap = CN[m[1]] + jo(CN[m[1]], '이').slice(1) + ' 마지막 활로를 막아 ' + CN[GO.other(m[1])] + ' 덩어리를 따냈어요!' + (endCap ? ' ' + endCap : '');
      else cap = CN[m[1]] + jo(CN[m[1]], '이').slice(1) + ' ' + (sh ? '<b>함께 쓰는 활로</b>' : CN[GO.other(m[1])] + '의 바깥 활로') + '를 막았어요. → ' + libTxt(raceInfo(p, n, s.xi, s.yi));
      fr.push({ put: [nm(m[0], n), m[1]], cap: cap });
    });
    return fr;
  }
  function winTxt(w) { return w === 'b' ? '흑이 이겨요' : '백이 이겨요'; }

  /* 정해 둔 수상전 예시(손으로 쓰지 않고 raceT로 만듦) */
  var E1 = raceT({ n: 7, x0: 0, h: 3, lx: 3, ly: 2, sh: 0, k: 0 });   /* 흑 3 · 백 2 */
  var E2 = raceT({ n: 7, x0: 1, h: 2, lx: 2, ly: 2, sh: 0, k: 2 });   /* 2 · 2 */
  var E4 = raceT({ n: 9, x0: 2, h: 3, lx: 2, ly: 3, sh: 0, k: 0 });   /* 2 · 3 */
  var E5 = raceT({ n: 7, x0: 0, h: 2, lx: 2, ly: 2, sh: 1, k: 0 });   /* 바깥 2 · 2, 함께 1 */
  var E6 = raceT({ n: 9, x0: 1, h: 3, lx: 2, ly: 2, sh: 1, k: 6 });
  var E7 = raceT({ n: 9, x0: 2, h: 3, lx: 3, ly: 2, sh: 0, k: 3 });
  var E8 = raceT({ n: 9, x0: 0, h: 3, lx: 3, ly: 3, sh: 1, k: 1 });
  var E9 = raceT({ n: 9, x0: 1, h: 3, lx: 1, ly: 3, sh: 1, k: 5 });

  /* ---------- 수상전 문제 ---------- */
  function libClick(s, c) {
    var n = s.n, g = c === 'b' ? s.xi : s.yi, L = GO.libs(s.p, n, g), w = c === 'b' ? '흑' : '백';
    return { type: 'click', q: '별이 있는 ' + w + ' 덩어리의 활로를 모두 눌러요.', ans: names(n, L), all: true, board: { pos: s.p, marks: mk(n, [g], 'star') },
      hint: ['별 돌과 이어진 ' + w + '돌을 모두 찾고, 그 둘레의 빈 점을 세어요.', { text: '반짝이는 점이 활로예요.', marks: mk(n, L, 'hint') }],
      why: function (x) { return { text: '그 점은 별 ' + w + ' 덩어리에 붙은 빈 점이 아니에요.', marks: mk(n, [x], 'bad') }; },
      ok: w + ' 덩어리의 활로는 ' + L.length + '개예요.' };
  }
  function libCount(R, s, c) {
    var n = s.n, g = c === 'b' ? s.xi : s.yi, L = GO.libs(s.p, n, g), w = c === 'b' ? '흑' : '백';
    return { type: 'pick', q: '별이 있는 ' + w + ' 덩어리의 활로는 몇 개인가요?', opts: R.opts(L.length + '개', ['1개', '2개', '3개', '4개', '5개', '6개']), ans: L.length + '개', board: { pos: s.p, marks: mk(n, [g], 'star') },
      hint: ['덩어리 둘레의 빈 점을 하나씩 세어요. 같은 점은 한 번만 세요.', { text: '파란 점을 세어 봐요.', marks: mk(n, L, 'lib') }] };
  }
  function morePick(R, s) {
    var I = s.I || rinfo(s), a = I.Lx.length, b = I.Ly.length, ans = a > b ? '흑 덩어리' : a < b ? '백 덩어리' : '똑같아요';
    return { type: 'pick', q: '별이 있는 두 덩어리 가운데 어느 쪽의 활로가 더 많나요?', opts: ['흑 덩어리', '백 덩어리', '똑같아요'], ans: ans, board: { pos: s.p, marks: stars2(s) },
      hint: ['흑 덩어리의 활로와 백 덩어리의 활로를 따로 세어요.', { text: '파란 점은 흑 덩어리의 활로, 초록 점은 백 덩어리의 활로예요.', marks: J(mk(s.n, I.Lx, 'lib'), mk(s.n, I.Ly, 'dot')) }],
      ok: libTxt(I) + '예요.' };
  }
  function whoPick(s, first, shared) {
    var I = s.I || rinfo(s), w = race(s.p, s.n, s.xi, s.yi, first).win;
    var h1 = shared ? '함께 쓰는 활로는 맨 나중에 막는다고 생각하고, 번갈아 상대의 바깥 활로를 하나씩 막아 봐요.' : '흑 덩어리와 백 덩어리의 활로를 세어 견줘요. 같으면 먼저 두는 쪽이 이겨요.';
    return { type: 'pick', q: CN[first] + jo(CN[first], '이').slice(1) + ' 먼저 둬요. 별이 있는 두 덩어리의 수상전에서 누가 이길까요?', opts: ['흑이 이겨요', '백이 이겨요'], ans: winTxt(w), board: { pos: s.p, marks: stars2(s) },
      hint: [h1, { text: '파란 점은 흑의 바깥 활로, 초록 점은 백의 바깥 활로' + (I.S.length ? ', 노란 점은 함께 쓰는 활로' : '') + '예요.', marks: libMarks(s, I) }],
      ok: libTxt(I) + (I.S.length ? '(함께 쓰는 활로 ' + I.S.length + '개 포함)' : '') + ', ' + CN[first] + ' 먼저 — ' + winTxt(w) + '.' };
  }
  function clickKind(R, s) {
    var n = s.n, I = s.I || rinfo(s), k = I.S.length ? R.int(3) : 1 + R.int(2);
    if (k === 0) return { type: 'click', q: '두 덩어리가 함께 쓰는 활로를 눌러요.', ans: names(n, I.S), all: true, board: { pos: s.p, marks: stars2(s) },
      hint: ['흑 덩어리에도 붙어 있고 백 덩어리에도 붙어 있는 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, I.S, 'hint') }],
      why: function (x) { var i = GO.idx(x, n); return { text: I.Ox.indexOf(i) >= 0 ? '그 점은 흑 덩어리만 쓰는 바깥 활로예요.' : I.Oy.indexOf(i) >= 0 ? '그 점은 백 덩어리만 쓰는 바깥 활로예요.' : '그 점은 두 덩어리의 활로가 아니에요.', marks: mk(n, [i], 'bad') }; },
      ok: '함께 쓰는 활로는 흑의 활로이면서 백의 활로이기도 해요.' };
    var c = k === 1 ? 'w' : 'b', O = c === 'b' ? I.Ox : I.Oy, w = CN[c];
    return { type: 'click', q: w + ' 덩어리의 <b>바깥 활로</b>를 빠짐없이 눌러요.' + (I.S.length ? ' (함께 쓰는 활로는 빼고)' : ''), ans: names(n, O), all: true, board: { pos: s.p, marks: stars2(s) },
      hint: [w + ' 덩어리만 쓰는 활로를 찾아요.' + (I.S.length ? ' 두 덩어리에 함께 붙은 점은 빼요.' : ''), { text: '반짝이는 점이에요.', marks: mk(n, O, 'hint') }],
      why: function (x) { var i = GO.idx(x, n); return { text: I.S.indexOf(i) >= 0 ? '그 점은 두 덩어리가 함께 쓰는 활로예요. 바깥 활로가 아니에요.' : '그 점은 ' + w + ' 덩어리의 바깥 활로가 아니에요.', marks: mk(n, [i], 'bad') }; },
      ok: w + ' 덩어리의 바깥 활로는 ' + O.length + '개예요.' };
  }
  /* 흑이 이기는 첫 수(백의 바깥 활로 가운데, 둔 뒤 백이 먼저 두어도 흑이 이김) */
  function winFirst(s, p) {
    p = p || s.p; var n = s.n, I = raceInfo(p, n, s.xi, s.yi);
    if (I.Ly.length === 1) return I.Ly;
    var cand = I.Oy.length ? I.Oy : I.S.filter(function (i) { var r = GO.play(p, n, i, 'b'); return !r.err && GO.libs(r.p, n, s.xi).length >= 2; });
    return cand.filter(function (i) { var r = GO.play(p, n, i, 'b'); return !r.err && (r.p[s.yi] !== 'w' || race(r.p, n, s.xi, s.yi, 'w').win === 'b'); });
  }
  function sharedLoses(s) { var n = s.n, I = s.I || rinfo(s); return I.S.length && I.S.every(function (i) { var r = GO.play(s.p, n, i, 'b'); return r.err || race(r.p, n, s.xi, s.yi, 'w').win !== 'b'; }); }
  function firstTask(s, q) {
    var n = s.n, I = s.I || rinfo(s), g = winFirst(s);
    return { type: 'stone', q: q || '흑 차례예요. 수상전에서 이기는 첫 수를 두어 보세요.', good: names(n, g), board: { pos: s.p, marks: stars2(s) },
      hint: ['백 덩어리의 활로 가운데 흑 덩어리와 함께 쓰지 않는 <b>바깥 활로</b>를 먼저 막아요.', { text: '초록 점이 백의 바깥 활로예요.', marks: mk(n, I.Oy, 'dot') }],
      why: function (x) { var i = GO.idx(x, n);
        if (I.S.indexOf(i) >= 0) return { text: '함께 쓰는 활로를 먼저 막으면 흑 활로도 하나 줄어서 수상전에서 져요. 백의 바깥 활로부터 막아요.', marks: J(mk(n, [i], 'bad'), mk(n, I.Oy, 'dot')) };
        if (I.Ox.indexOf(i) >= 0) return { text: '그 점은 흑 덩어리의 활로예요. 내 활로를 스스로 막으면 안 돼요.', marks: mk(n, [i], 'bad') };
        return { text: '그 점은 백 덩어리의 활로가 아니에요.', marks: J(mk(n, [i], 'bad'), mk(n, I.Oy, 'dot')) }; },
      ok: '백의 바깥 활로를 막았어요. 이렇게 바깥부터 막으면 흑이 이겨요.' };
  }
  /* 수상전 끝까지 두기(line) */
  function lineTask(s, q) {
    var n = s.n;
    return { type: 'line', q: q || '흑 차례예요. 백이 흑의 활로를 막으며 버텨요. 수상전에서 이겨 백 덩어리를 따내 보세요.', board: { pos: s.p, marks: stars2(s) },
      good: function (p) { return p[s.yi] !== 'w' ? [] : names(n, winFirst(s, p)); },
      reply: function (p) { if (p[s.xi] !== 'b' || p[s.yi] !== 'w') return -1; return raceMove(p, n, s.xi, s.yi, 'w'); },
      done: function (p) { return p[s.yi] !== 'w'; },
      after: function (p) { return '백이 흑의 활로를 막았어요. ' + libTxt(raceInfo(p, n, s.xi, s.yi)) + '. 이어서 흑돌을 놓아요.'; },
      hint: ['백 덩어리의 바깥 활로부터 하나씩 막아요. 함께 쓰는 활로는 맨 나중이에요.', { text: '초록 점이 백의 바깥 활로예요.', marks: mk(n, (s.I || rinfo(s)).Oy, 'dot') }],
      why: function (x, p) { var I = raceInfo(p, n, s.xi, s.yi), i = GO.idx(x, n);
        if (I.S.indexOf(i) >= 0) return { text: '함께 쓰는 활로는 맨 나중에 막아요. 지금 막으면 흑 활로도 줄어요.', marks: J(mk(n, [i], 'bad'), mk(n, I.Oy, 'dot')) };
        if (I.Ox.indexOf(i) >= 0) return { text: '그 점은 흑 덩어리의 활로예요. 백 덩어리의 활로를 막아요.', marks: mk(n, [i], 'bad') };
        return { text: '그 점은 백 덩어리의 활로가 아니에요.', marks: J(mk(n, [i], 'bad'), mk(n, I.Ly, 'dot')) }; },
      ok: '백 덩어리를 따냈어요! 바깥 활로부터 막아 수상전에서 이겼어요.' };
  }
  function bWins(s) { return race(s.p, s.n, s.xi, s.yi, 'b').win === 'b'; }

  /* ---------- 끝내기 글·표시 ---------- */
  function newTerr(p, n, i, c) { var r = GO.play(p, n, i, c), a0 = GO.area(p, n), a1 = GO.area(r.p, n); return minus(c === 'b' ? a1.tb : a1.tw, c === 'b' ? a0.tb : a0.tw); }
  function valOf(c, mode) { return mode === 'b' ? c.b : mode === 'w' ? c.w : c.b + c.w; }
  function cTxt(c) { return c.kind === 'pb' ? '흑이 두면 흑 집이 ' + c.m + '집 늘어요' : c.kind === 'pw' ? '백이 두면 백 집이 ' + c.m + '집 생겨요. 흑이 먼저 막으면 생기지 않아요' : '공배라서 누가 두어도 집이 늘지 않아요'; }
  /* 표시한 곳 가운데 가장 큰 곳 고르기: mode 'b' 흑 집 늘리기 · 'w' 백 집 막기 · 'm' 둘 다 */
  function yoseTask(R, Y, mode) {
    var n = Y.n, C = R.shuffle(Y.C), L = C.map(function (c) { return c.i; }), lb = labs(n, L);
    var best = Math.max.apply(null, C.map(function (c) { return valOf(c, mode); })), good = C.filter(function (c) { return valOf(c, mode) === best; });
    var wd = LBL.slice(0, C.length).join('·'), bc = good[0], bl = LBL[C.indexOf(bc)];
    var q = mode === 'b' ? wd + ' 가운데 흑이 두면 <b>흑 집이 가장 많이 늘어나는 곳</b>에 두어요.' : mode === 'w' ? wd + ' 가운데 백이 두면 <b>백 집이 가장 많이 생기는 곳</b>을 흑이 먼저 막아요.' : wd + ' 가운데 <b>가장 큰 끝내기</b>에 두어요.';
    return { type: 'stone', q: q, good: names(n, good.map(function (c) { return c.i; })), board: { pos: Y.p, marks: lb },
      hint: [mode === 'b' ? '흑이 그곳에 두면 흑돌로만 둘러싸이는 빈 점이 몇 개 생기는지 세어 봐요.' : mode === 'w' ? '백이 그곳에 두면 백돌로만 둘러싸이는 빈 점이 몇 개 생기는지 세어 봐요.' : '흑이 두면 늘어나는 흑 집, 백이 두면 생기는 백 집을 곳마다 세어 견줘요.',
        { text: bl + ' — ' + cTxt(bc) + '.', marks: J(lb, mk(n, newTerr(Y.p, n, bc.i, bc.kind === 'pw' ? 'w' : 'b'), 'zone')) }],
      why: function (x) { var i = GO.idx(x, n), k = L.indexOf(i);
        if (k < 0) return { text: wd + ' 가운데에서 골라요.', marks: mk(n, [i], 'bad') };
        return { text: LBL[k] + ' — ' + cTxt(C[k]) + '. 더 큰 곳이 있어요.', marks: J(mk(n, [i], 'bad'), mk(n, newTerr(Y.p, n, i, C[k].kind === 'pw' ? 'w' : 'b'), 'zone')) }; },
      ok: bl + jo(bl, '이').slice(bl.length) + ' 가장 커요. ' + cTxt(bc) + '.' };
  }
  function distinct(R, from, k) { return R.shuffle(from).slice(0, k); }
  var Y1 = yoseGen(seedR(11), 7, { dame: 2 });
  var Y2 = yoseGen(seedR(23), 7, { pb: [3], dame: 1 });
  var Y2b = yoseGen(seedR(29), 7, { pb: [2, 1], dame: 1 });
  var Y3 = yoseGen(seedR(37), 7, { pw: [2], dame: 1 });
  var Y3b = yoseGen(seedR(41), 7, { pw: [1, 2], dame: 1 });
  var Y4 = yoseGen(seedR(53), 7, { pb: [2], pw: [1] });
  var Y4b = yoseGen(seedR(59), 9, { pb: [1, 3], pw: [2], dame: 1 });
  function ofKind(Y, k) { return Y.C.filter(function (c) { return c.kind === k; })[0]; }
  var S1 = (function () { var p = GO.parse(SENTE[0]); return { p: p, n: 7, s: senteMoves(p, 7)[0] }; })();
  var S2 = (function () { var p = GO.xform(GO.parse(SENTE[1]), 7, 4); return { p: p, n: 7, s: senteMoves(p, 7)[0] }; })();

  /* ===== 1단원 수상전 ===== */
  var u1 = [
    { id: 'm5race', title: '수상전이란', kind: 'easy',
      screens: [
        { t: 'say', text: '별이 있는 흑 덩어리와 백 덩어리가 서로 맞닿아 있어요. 둘 다 안쪽에 빈 점(<b>집</b>)이 없어서, 활로가 모두 막히면 잡혀요. 이렇게 맞닿은 두 덩어리가 <b>누가 먼저 상대 활로를 모두 막는지</b> 겨루는 것을 <b>수상전</b>이라고 해요.', board: { pos: E1.p, marks: stars2(E1) } },
        { t: 'say', text: '둘레를 감싼 돌(벽)은 활로가 넉넉해서 잡히지 않아요. 별 두 덩어리의 활로만 보면 돼요. 파란 점은 흑 덩어리의 활로, 초록 점은 백 덩어리의 활로예요. 수상전은 <b>활로 세기 경주</b>예요.', board: { pos: E1.p, marks: J(stars2(E1), mk(7, rinfo(E1).Lx, 'lib'), mk(7, rinfo(E1).Ly, 'dot')) } },
        { t: 'ex', text: '흑부터 번갈아 상대 덩어리의 활로를 하나씩 막아요.', board: { pos: E1.p, marks: stars2(E1) },
          frames: [{ marks: J(stars2(E1), mk(7, rinfo(E1).Lx, 'lib'), mk(7, rinfo(E1).Ly, 'dot')), cap: libTxt(rinfo(E1)) + '로 시작해요.' }].concat(raceFrames(E1, 'b', undefined, '활로가 더 많았던 흑이 이겼어요.')) },
        { t: 'do', task: libClick(E1, 'b') }
      ],
      practice: { n: 6, gen: function (R) { var s = raceGen(R, { sh: [0, 1] }), c = R.pick(['b', 'w']); return R.int(2) ? libClick(s, c) : libCount(R, s, c); } },
      sum: '맞닿은 두 덩어리가 둘 다 집이 없을 때, 먼저 상대 덩어리의 활로를 모두 막는 쪽이 이겨요. 이것이 <b>수상전</b>(활로 세기 경주)이에요.' },

    { id: 'm5count', title: '활로 세어 견주기', kind: 'one',
      screens: [
        { t: 'say', text: '수상전을 만나면 먼저 두 덩어리의 활로를 <b>따로따로</b> 세어 견줘요. 덩어리 둘레의 빈 점을 하나씩, 같은 점은 한 번만 세어요.', board: { pos: E7.p, marks: stars2(E7) } },
        { t: 'ex', text: '두 덩어리의 활로를 세어 봐요.', board: { pos: E7.p, marks: stars2(E7) },
          frames: [{ marks: J(stars2(E7), mk(9, rinfo(E7).Lx, 'lib')), cap: '흑 덩어리의 활로 ' + rinfo(E7).Lx.length + '개' }, { marks: J(stars2(E7), mk(9, rinfo(E7).Ly, 'dot')), cap: '백 덩어리의 활로 ' + rinfo(E7).Ly.length + '개' },
            { marks: J(stars2(E7), mk(9, rinfo(E7).Lx, 'lib'), mk(9, rinfo(E7).Ly, 'dot')), cap: '흑 덩어리의 활로가 ' + (rinfo(E7).Lx.length - rinfo(E7).Ly.length) + '개 더 많아요.' }] },
        { t: 'do', task: function (R) { return morePick(R, E2); } }
      ],
      practice: { n: 6, gen: function (R) { var s = raceGen(R, { sh: 0 }); return R.int(3) ? morePick(R, s) : libCount(R, s, R.pick(['b', 'w'])); } },
      sum: '수상전에서는 두 덩어리의 활로를 따로따로 세어 <b>견줘요</b>.' },

    { id: 'm5who', title: '누가 이길까', kind: 'one',
      screens: [
        { t: 'say', text: '두 덩어리가 <b>함께 쓰는 활로가 없을 때</b>는 이렇게 알 수 있어요. ① 활로가 더 많은 쪽이 이겨요. ② 활로 수가 같으면 <b>먼저 두는 쪽</b>이 이겨요.', board: { pos: E2.p, marks: J(stars2(E2), mk(7, rinfo(E2).Lx, 'lib'), mk(7, rinfo(E2).Ly, 'dot')) } },
        { t: 'ex', text: '활로가 2개씩 같아요. 흑이 먼저 두면 어떻게 될까요?', board: { pos: E2.p, marks: stars2(E2) },
          frames: [{ marks: J(stars2(E2), mk(7, rinfo(E2).Lx, 'lib'), mk(7, rinfo(E2).Ly, 'dot')), cap: libTxt(rinfo(E2)) + ', 흑이 먼저 둬요.' }].concat(raceFrames(E2, 'b', undefined, '활로가 같을 때는 먼저 둔 쪽이 이겨요.')) },
        { t: 'ex', text: '이번에는 흑 활로 3개, 백 활로 2개예요. 백이 먼저 두면 어떻게 될까요?', board: { pos: E1.p, marks: stars2(E1) },
          frames: [{ marks: J(stars2(E1), mk(7, rinfo(E1).Lx, 'lib'), mk(7, rinfo(E1).Ly, 'dot')), cap: libTxt(rinfo(E1)) + ', 백이 먼저 둬요.' }].concat(raceFrames(E1, 'w', undefined, '백이 먼저 두어도 활로가 더 많은 흑이 이겼어요.')) },
        { t: 'do', task: whoPick(E4, 'b', false) }
      ],
      practice: { n: 6, gen: function (R) { var s = raceGen(R, { sh: 0 }); return whoPick(s, R.pick(['b', 'w']), false); } },
      sum: '함께 쓰는 활로가 없으면 <b>활로가 많은 쪽</b>이 이기고, 같으면 <b>먼저 두는 쪽</b>이 이겨요.' }
  ];

  /* ===== 2단원 수상전 이기기 ===== */
  var I5 = rinfo(E5);
  var u2 = [
    { id: 'm5outside', title: '바깥 활로와 함께 쓰는 활로', kind: 'one',
      screens: [
        { t: 'say', text: '수상전의 활로에는 두 가지가 있어요. 한 덩어리만 쓰는 <b>바깥 활로</b>, 그리고 흑 덩어리와 백 덩어리 사이에서 <b>함께 쓰는 활로</b>예요. 함께 쓰는 활로는 누구의 집도 아닌 빈 점이라서 <b>공배</b>라고도 불러요.', board: { pos: E5.p, marks: J(stars2(E5), libMarks(E5, I5)) } },
        { t: 'ex', text: '세 가지 활로를 차례로 봐요.', board: { pos: E5.p, marks: stars2(E5) },
          frames: [{ marks: J(stars2(E5), mk(7, I5.Ox, 'lib')), cap: '흑 덩어리의 바깥 활로 ' + I5.Ox.length + '개(파란 점)' }, { marks: J(stars2(E5), mk(7, I5.Oy, 'dot')), cap: '백 덩어리의 바깥 활로 ' + I5.Oy.length + '개(초록 점)' },
            { marks: J(stars2(E5), mk(7, I5.S, 'hi')), cap: '함께 쓰는 활로 ' + I5.S.length + '개(노란 점) — 흑의 활로이면서 백의 활로예요. 그래서 ' + libTxt(I5) + '예요.' }] },
        { t: 'do', task: { type: 'click', q: '두 덩어리가 함께 쓰는 활로를 눌러 보세요.', ans: names(9, rinfo(E6).S), all: true, board: { pos: E6.p, marks: stars2(E6) },
          hint: ['흑 덩어리에도 붙어 있고 백 덩어리에도 붙어 있는 빈 점이에요.', { text: '반짝이는 점이에요.', marks: mk(9, rinfo(E6).S, 'hint') }], ok: '그 점은 흑의 활로이면서 백의 활로예요.' } }
      ],
      practice: { n: 6, gen: function (R) { return clickKind(R, raceGen(R, { sh: R.int(3) ? 1 : 0 })); } },
      sum: '한 덩어리만 쓰는 <b>바깥 활로</b>와, 두 덩어리가 <b>함께 쓰는 활로</b>(공배)가 있어요.' },

    { id: 'm5first', title: '바깥 활로부터 막기', kind: 'deep',
      screens: [
        { t: 'say', text: '함께 쓰는 활로에 흑이 두면 백 활로가 하나 줄지만, <b>흑 활로도 하나 줄어요</b>. 그래서 수상전에서는 <b>상대의 바깥 활로부터</b> 막고, 함께 쓰는 활로는 <b>맨 나중에</b> 막아요.', board: { pos: E5.p, marks: J(stars2(E5), libMarks(E5, I5)) } },
        { t: 'ex', text: '잘못 둔 예: 흑이 함께 쓰는 활로부터 막아요.', board: { pos: E5.p, marks: stars2(E5) },
          frames: [{ marks: J(stars2(E5), libMarks(E5, I5)), cap: libTxt(I5) + '로 시작해요.' }].concat(raceFrames(E5, 'b', I5.S[0], '흑 활로도 같이 줄어서 흑이 졌어요.')) },
        { t: 'ex', text: '바르게 둔 예: 흑이 백의 바깥 활로부터 막아요.', board: { pos: E5.p, marks: stars2(E5) },
          frames: [{ marks: J(stars2(E5), libMarks(E5, I5)), cap: libTxt(I5) + '로 시작해요.' }].concat(raceFrames(E5, 'b', undefined, '바깥부터 막아서 흑이 이겼어요.')) },
        { t: 'do', task: firstTask(E6) }
      ],
      practice: { n: 6, gen: function (R) { return firstTask(raceGen(R, { sh: 1 }, function (s) { return bWins(s) && sharedLoses(s) && winFirst(s).length > 0; })); } },
      sum: '수상전에서는 <b>상대의 바깥 활로부터</b> 막아요. 함께 쓰는 활로(공배)는 내 활로도 줄이니 <b>맨 나중에</b> 막아요.' },

    { id: 'm5play', title: '수상전 끝까지 두기', kind: 'deep',
      screens: [
        { t: 'say', text: '이제 백과 번갈아 두며 수상전을 끝까지 해 봐요. 백도 흑의 활로를 막으며 버텨요. 백 덩어리의 활로를 하나씩 막아 따내면 성공이에요.', board: { pos: E7.p, marks: J(stars2(E7), mk(9, rinfo(E7).Lx, 'lib'), mk(9, rinfo(E7).Ly, 'dot')) } },
        { t: 'do', task: lineTask(E7) }
      ],
      practice: { n: 5, gen: function (R) { return lineTask(raceGen(R, { sh: 0 }, bWins)); } },
      sum: '수상전은 상대 덩어리의 활로를 하나씩 막아 <b>먼저 따내는 쪽</b>이 이겨요.' },

    { id: 'm5play2', title: '공배가 있는 수상전', kind: 'deep',
      screens: [
        { t: 'say', text: '함께 쓰는 활로(공배)가 있는 수상전이에요. 백의 <b>바깥 활로부터</b> 막고, 공배는 맨 나중에 막아 따내요.', board: { pos: E8.p, marks: J(stars2(E8), libMarks(E8, rinfo(E8))) } },
        { t: 'do', task: lineTask(E8) }
      ],
      practice: { n: 5, gen: function (R) { return lineTask(raceGen(R, { sh: 1 }, bWins)); } },
      sum: '공배가 있는 수상전도 <b>바깥 활로 먼저, 공배는 나중</b>이에요.' },

    { id: 'm5who2', title: '메워 보며 이길 쪽 찾기', kind: 'deep',
      screens: [
        { t: 'say', text: '함께 쓰는 활로(공배)가 있을 때는 앞에서 배운 ①·② 규칙에 기대지 말고, 머릿속으로 <b>번갈아 바깥 활로부터 메워 보며</b> 누가 먼저 따내는지 세어 봐요. 공배는 맨 나중에 메워요.', board: { pos: E5.p, marks: J(stars2(E5), libMarks(E5, I5)) } },
        { t: 'ex', text: '흑 활로 3개, 백 활로 3개(공배 1개 포함)예요. 이번에는 백이 먼저 둬요.', board: { pos: E5.p, marks: stars2(E5) },
          frames: [{ marks: J(stars2(E5), libMarks(E5, I5)), cap: libTxt(I5) + ', 백이 먼저 둬요.' }].concat(raceFrames(E5, 'w', undefined, '먼저 둔 백이 이겼어요.')) },
        { t: 'do', task: whoPick(E9, 'b', true) }
      ],
      practice: { n: 6, gen: function (R) { var s = raceGen(R, { sh: 1 }); return whoPick(s, R.pick(['b', 'w']), true); } },
      sum: '공배가 있는 수상전은 <b>바깥 활로부터 번갈아 메워 보며</b> 누가 이기는지 세어요.' }
  ];

  /* ===== 3단원 공배와 집 ===== */
  function damePractice(R) {
    var Y = yoseGen(R, R.pick([7, 9]), { dame: 1 + R.int(3) }), n = Y.n, D = GO.area(Y.p, n).dame;
    if (R.int(3)) return { type: 'click', q: '공배를 모두 눌러요.', ans: names(n, D), all: true, board: { pos: Y.p },
      hint: ['흑돌과 백돌 사이에 끼어 있어 누구의 집도 아닌 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, D, 'hint') }],
      why: function (x) { var i = GO.idx(x, n), a = GO.area(Y.p, n); return { text: Y.p[i] !== '.' ? '돌이 놓인 점은 공배가 아니에요.' : a.tb.indexOf(i) >= 0 ? '그 점은 흑돌로만 둘러싸인 흑 집이에요.' : '그 점은 백돌로만 둘러싸인 백 집이에요.', marks: mk(n, [i], 'bad') }; },
      ok: '공배는 ' + D.length + '개예요.' };
    return { type: 'pick', q: '이 판에 공배는 몇 개 있나요?', opts: R.opts(D.length + '개', ['0개', '1개', '2개', '3개', '4개']), ans: D.length + '개', board: { pos: Y.p },
      hint: ['흑 집도 백 집도 아닌 빈 점을 찾아 세어요.', { text: '반짝이는 점을 세어 봐요.', marks: mk(n, D, 'hint') }] };
  }
  function terrPractice(R) {
    for (var t = 0; t < 400; t++) {
      var Y = yoseGen(R, 7, { dame: R.int(3) }), n = Y.n, a = GO.area(Y.p, n), k = R.int(3);
      if (k < 2) { var c = k ? 'w' : 'b', T = c === 'b' ? a.tb : a.tw, v = T.length;
        if (v > 16) continue;
        return { type: 'pick', q: (c === 'b' ? '흑' : '백') + ' 집은 몇 집인가요?', opts: R.opts(v + '집', [v - 2, v - 1, v + 1, v + 2, v + 3].filter(function (x) { return x > 0; }).map(function (x) { return x + '집'; })), ans: v + '집', board: { pos: Y.p },
          hint: [(c === 'b' ? '흑' : '백') + '돌로만 둘러싸인 빈 점을 하나씩 세어요. 공배는 세지 않아요.', { text: '칠한 곳의 빈 점을 세어 봐요.', marks: mk(n, T, 'zone') }] }; }
      if (Math.abs(a.b - a.w) < 2) continue;
      var ans = a.b > a.w ? '흑 집' : '백 집';
      return { type: 'pick', q: '흑 집과 백 집 가운데 어느 쪽이 더 많나요?', opts: ['흑 집', '백 집'], ans: ans, board: { pos: Y.p },
        hint: ['흑 집과 백 집을 따로 세어 견줘요.', { text: '칠한 곳이 ' + ans + jo(ans, '이에요').slice(ans.length) + '. 세어 봐요.', marks: mk(n, a.b > a.w ? a.tb : a.tw, 'zone') }], ok: '흑 집 ' + a.b + '집, 백 집 ' + a.w + '집이에요.' };
    }
    throw new Error('집 세기 국면');
  }
  var A1 = GO.area(Y1.p, 7);
  var u3 = [
    { id: 'm5dame', title: '공배', kind: 'one',
      screens: [
        { t: 'say', text: '바둑이 거의 끝난 판이에요. 흑돌로만 둘러싸인 빈 점은 <b>흑 집</b>, 백돌로만 둘러싸인 빈 점은 <b>백 집</b>이에요.', board: { pos: Y1.p } },
        { t: 'ex', text: '흑 집, 백 집, 그리고 누구의 집도 아닌 곳을 차례로 봐요.', board: { pos: Y1.p },
          frames: [{ marks: mk(7, A1.tb, 'zone'), cap: '흑 집 ' + A1.b + '집' }, { marks: mk(7, A1.tw, 'zone'), cap: '백 집 ' + A1.w + '집' },
            { marks: mk(7, A1.dame, 'hi'), cap: '흑돌과 백돌 사이에 끼어 <b>누구의 집도 아닌 빈 점</b> — 이것이 <b>공배</b>예요.' }] },
        { t: 'say', text: '공배에는 흑이 두어도, 백이 두어도 집이 늘지 않아요. 수상전에서 두 덩어리가 함께 쓰는 활로도 누구의 집도 아니라서 공배라고 불렀지요.', board: { pos: Y1.p, marks: mk(7, A1.dame, 'hi') } },
        { t: 'do', task: { type: 'click', q: '공배를 모두 눌러 보세요.', ans: names(7, A1.dame), all: true, board: { pos: Y1.p }, hint: ['흑돌과 백돌 사이에 끼어 있는 빈 점이에요.', { text: '반짝이는 점이에요.', marks: mk(7, A1.dame, 'hint') }], ok: '공배는 누구의 집도 아니에요.' } }
      ],
      practice: { n: 6, gen: damePractice },
      sum: '흑돌과 백돌 사이에 끼어 <b>누구의 집도 아닌 빈 점</b>이 <b>공배</b>예요. 공배에 두어도 집은 늘지 않아요.' },

    { id: 'm5terr', title: '집 세기', kind: 'one',
      screens: [
        { t: 'say', text: '집은 빈 점 하나가 <b>1집</b>이에요. 흑 집과 백 집을 따로 세어 견줘요. 공배는 아무의 집도 아니라서 세지 않아요. (집으로 승부를 가리는 <b>계가</b>는 6마당에서 자세히 배워요.)', board: { pos: Y1.p } },
        { t: 'ex', text: '흑 집을 세어 봐요.', board: { pos: Y1.p },
          frames: [{ marks: mk(7, A1.tb, 'zone'), cap: '칠한 빈 점이 흑 집이에요. 하나씩 세면 ' + A1.b + '집이에요.' }, { marks: mk(7, A1.tw, 'zone'), cap: '백 집은 ' + A1.w + '집이에요.' }] },
        { t: 'do', task: { type: 'pick', q: '백 집은 몇 집인가요?', opts: [A1.w - 1, A1.w, A1.w + 1, A1.w + 2].map(function (x) { return x + '집'; }), ans: A1.w + '집', board: { pos: Y1.p }, ok: '백돌로만 둘러싸인 빈 점이 ' + A1.w + '개라서 백 집은 ' + A1.w + '집이에요.', hint: ['백돌로만 둘러싸인 빈 점을 세어요.', { text: '칠한 곳의 빈 점을 세어요.', marks: mk(7, A1.tw, 'zone') }] } }
      ],
      practice: { n: 6, gen: terrPractice },
      sum: '빈 점 하나가 <b>1집</b>이에요. 흑 집과 백 집을 따로 세고, 공배는 세지 않아요.' }
  ];

  /* ===== 4단원 끝내기 ===== */
  var c2 = ofKind(Y2, 'pb'), d2 = ofKind(Y2, 'dame'), c3 = ofKind(Y3, 'pw');
  var u4 = [
    { id: 'm5yose', title: '끝내기: 집을 늘리는 곳', kind: 'one',
      screens: [
        { t: 'say', text: '집의 경계가 거의 정해졌을 때, 남은 곳을 마무리하는 수를 <b>끝내기</b>라고 해요. 남은 곳마다 크기가 달라서 <b>집이 많이 늘어나는 곳</b>부터 두어야 해요.', board: { pos: Y2.p, marks: labs(7, [c2.i, d2.i]) } },
        { t: 'ex', text: '가와 나에 흑이 두면 흑 집이 얼마나 늘어날까요?', board: { pos: Y2.p, marks: labs(7, [c2.i, d2.i]) },
          frames: [{ put: [nm(c2.i, 7), 'b'], marks: labs(7, [c2.i, d2.i]), cap: '가에 두니 칠한 곳이 흑돌로만 둘러싸였어요. 흑 집이 ' + c2.b + '집 늘었어요.' }, { marks: J(labs(7, [c2.i, d2.i]), mk(7, newTerr(Y2.p, 7, c2.i, 'b'), 'zone')), cap: '칠한 곳 ' + c2.b + '집이 흑 집이 되었어요.' },
            { pos: Y2.p, put: [nm(d2.i, 7), 'b'], marks: labs(7, [c2.i, d2.i]), cap: '나는 공배라서 두어도 흑 집이 늘지 않아요(0집). 가가 더 커요.' }] },
        { t: 'do', task: function (R) { return yoseTask(R, Y2b, 'b'); } }
      ],
      practice: { n: 6, gen: function (R) { return yoseTask(R, yoseGen(R, R.pick([7, 9]), { pb: distinct(R, [1, 2, 3, 4], 2), dame: R.int(2) }), 'b'); } },
      sum: '경계를 마무리하는 수가 <b>끝내기</b>예요. 집이 <b>많이 늘어나는 곳</b>부터 둬요. 공배는 두어도 집이 늘지 않아요.' },

    { id: 'm5block', title: '끝내기: 상대 집 막기', kind: 'one',
      screens: [
        { t: 'say', text: '백이 두면 백 집이 생기는 곳도 있어요. 그곳에 흑이 <b>먼저 두어 막으면</b> 백 집이 생기지 않아요. 상대 집을 줄이는 끝내기예요.', board: { pos: Y3.p, marks: labs(7, [c3.i]) } },
        { t: 'ex', text: '가에 백이 둘 때와 흑이 둘 때를 견줘 봐요.', board: { pos: Y3.p, marks: labs(7, [c3.i]) },
          frames: [{ put: [nm(c3.i, 7), 'w'], marks: labs(7, [c3.i]), cap: '백이 가에 두면' }, { marks: J(labs(7, [c3.i]), mk(7, newTerr(Y3.p, 7, c3.i, 'w'), 'zone')), cap: '칠한 곳이 백돌로만 둘러싸여 백 집이 ' + c3.w + '집 생겨요.' },
            { pos: Y3.p, put: [nm(c3.i, 7), 'b'], marks: labs(7, [c3.i]), cap: '흑이 먼저 가에 두면 그 안쪽 빈 점은 흑돌과 백돌 사이에 끼어 공배가 돼요. 백 집이 생기지 않아요.' }] },
        { t: 'do', task: function (R) { return yoseTask(R, Y3b, 'w'); } }
      ],
      practice: { n: 6, gen: function (R) { return yoseTask(R, yoseGen(R, R.pick([7, 9]), { pw: [1, 2], dame: R.int(2) }), 'w'); } },
      sum: '상대가 두면 상대 집이 생기는 곳을 <b>먼저 막으면</b> 상대 집이 줄어요.' },

    { id: 'm5big', title: '큰 곳 고르기', kind: 'deep',
      screens: [
        { t: 'say', text: '<b>내 집을 늘리는 곳</b>과 <b>상대 집을 막는 곳</b>이 함께 있으면 어디가 더 클까요? 흑이 두면 늘어나는 흑 집, 백이 두면 생기는 백 집을 곳마다 세어 <b>더 큰 곳</b>부터 둬요.', board: { pos: Y4.p, marks: labs(7, [ofKind(Y4, 'pb').i, ofKind(Y4, 'pw').i]) } },
        { t: 'ex', text: '가와 나의 크기를 세어 봐요.', board: { pos: Y4.p, marks: labs(7, [ofKind(Y4, 'pb').i, ofKind(Y4, 'pw').i]) },
          frames: [{ marks: J(labs(7, [ofKind(Y4, 'pb').i, ofKind(Y4, 'pw').i]), mk(7, newTerr(Y4.p, 7, ofKind(Y4, 'pb').i, 'b'), 'zone')), cap: '가 — 흑이 두면 흑 집이 ' + ofKind(Y4, 'pb').m + '집 늘어요.' },
            { marks: J(labs(7, [ofKind(Y4, 'pb').i, ofKind(Y4, 'pw').i]), mk(7, newTerr(Y4.p, 7, ofKind(Y4, 'pw').i, 'w'), 'zone')), cap: '나 — 백이 두면 백 집이 ' + ofKind(Y4, 'pw').m + '집 생겨요.' },
            { marks: labs(7, [ofKind(Y4, 'pb').i, ofKind(Y4, 'pw').i]), cap: ofKind(Y4, 'pb').m + '집과 ' + ofKind(Y4, 'pw').m + '집 — ' + (ofKind(Y4, 'pb').m > ofKind(Y4, 'pw').m ? '가' : '나') + jo(ofKind(Y4, 'pb').m > ofKind(Y4, 'pw').m ? '가' : '나', '이').slice(1) + ' 더 커요.' }] },
        { t: 'do', task: function (R) { return yoseTask(R, Y4b, 'm'); } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 50; t++) { var b = R.pick([1, 2, 3, 4]), w = R.pick([1, 2]); if (b === w) continue;
          return yoseTask(R, yoseGen(R, R.pick([7, 9]), { pb: R.int(2) ? [b] : distinct(R, [1, 2, 3, 4].filter(function (x) { return x !== w; }), 2), pw: [w], dame: R.int(2) }), 'm'); }
        throw new Error('큰 곳');
      } },
      sum: '내 집을 늘리는 곳과 상대 집을 막는 곳의 크기를 세어 <b>더 큰 곳</b>부터 둬요.' },

    { id: 'm5sente', title: '선수 끝내기', kind: 'one',
      screens: [
        { t: 'say', text: '끝내기를 두었을 때 상대가 <b>꼭 받아야 하는</b> 수가 있어요. 받지 않으면 돌을 잃기 때문이에요. 이런 수를 <b>선수</b>라고 해요. 선수 끝내기를 두면 상대가 받고 나서 <b>다시 내 차례</b>가 와요.', board: { pos: S1.p, marks: mk(7, [S1.s.i], 'star') } },
        { t: 'ex', text: '흑이 별 점에 두면 어떻게 될까요?', board: { pos: S1.p, marks: mk(7, [S1.s.i], 'star') },
          frames: [{ put: [nm(S1.s.i, 7), 'b'], cap: '흑이 두니 백돌이 <b>단수</b>가 되었어요(활로 1개).' }, { marks: mk(7, [S1.s.e], 'lib'), cap: '백이 받지 않으면 흑이 파란 점에 두어 백돌을 따내요.' },
            { put: [nm(S1.s.e, 7), 'w'], cap: '그래서 백은 이어서 받아야 해요. 그리고 <b>다시 흑 차례</b>예요. 이것이 선수 끝내기예요.' }] },
        { t: 'say', text: '반대로 두어도 상대가 받지 않아도 되는 끝내기는 <b>후수</b>라고 해요. 크기가 비슷하면 선수 끝내기를 먼저 두는 것이 좋아요.', board: { pos: S1.p } },
        { t: 'do', task: senteTask(S2, 0) }
      ],
      practice: { n: 5, gen: function (R) { return senteTask(senteGen(R), R.int(3)); } },
      sum: '상대가 <b>꼭 받아야 하는</b> 끝내기가 <b>선수</b>예요. 두고 나서도 다시 내 차례가 와요.' }
  ];
  function senteTask(S, k) {
    var n = S.n, s = S.s;
    if (k === 0) return { type: 'stone', q: '공배 가운데 흑이 두면 백돌이 단수가 되는 곳(선수 끝내기)에 두어 보세요.', good: [nm(s.i, n)], board: { pos: S.p },
      hint: ['활로가 2개뿐인 백돌을 찾아요. 그 활로 가운데 공배인 곳이에요.', { text: '반짝이는 백돌의 활로를 봐요.', marks: J(mk(n, GO.group(S.p, n, s.g), 'ring'), mk(n, GO.libs(S.p, n, s.g), 'lib')) }],
      why: function (x) { return { text: '그곳에 두어도 백돌이 단수가 되지 않아요.', marks: J(mk(n, [x], 'bad'), mk(n, GO.group(S.p, n, s.g), 'ring')) }; },
      ok: '백돌이 단수가 되었어요. 백은 꼭 받아야 해요.' };
    if (k === 1) return { type: 'click', q: '흑이 별 점에 두어 백돌이 단수가 되었어요. 백은 어디에 이어 받아야 할까요? 그 점을 눌러요.', ans: [nm(s.e, n)], board: { pos: s.pb, marks: mk(n, [s.i], 'star') },
      hint: ['단수가 된 백돌의 마지막 활로를 찾아요.', { text: '반짝이는 백돌의 활로는 하나뿐이에요.', marks: mk(n, GO.group(s.pb, n, s.g), 'ring') }],
      why: function (x) { return { text: '단수가 된 백돌의 마지막 활로에 이어야 살아요.', marks: mk(n, [x], 'bad') }; },
      ok: '백이 그 점에 이으면 살아요. 그리고 다시 흑 차례예요.' };
    return { type: 'pick', q: '흑이 별 점에 두면 백은 어떻게 해야 하나요?', opts: ['꼭 받아야 해요', '받지 않아도 돼요'], ans: '꼭 받아야 해요', board: { pos: S.p, marks: mk(n, [s.i], 'star') },
      hint: ['흑이 별 점에 두면 백돌의 활로가 몇 개가 되는지 세어 봐요.', { text: '테를 두른 백돌의 활로예요.', marks: J(mk(n, GO.group(S.p, n, s.g), 'ring'), mk(n, GO.libs(S.p, n, s.g), 'lib')) }],
      ok: '백돌이 단수가 되니 백은 꼭 받아야 해요. 선수 끝내기예요.' };
  }

  /* ===== 5단원 따먹기 바둑 ===== */
  function gameTask() {
    return { type: 'game', q: '9줄 판 따먹기 바둑 — 나는 흑, 먼저 5점을 따내면 이겨요!', game: { n: 9, goal: 5, lv: 2, max: 120 },
      hint: ['맞닿은 덩어리끼리 활로를 세어 봐요. 내 활로가 더 많으면 상대의 바깥 활로부터 막아요.', '상대 돌이 단수라면 마지막 활로에 놓아 따내요! 내 돌이 단수면 늘어서 도망가요.'],
      winText: '이겼어요! 먼저 5점을 따냈어요.', loseTip: '맞닿은 덩어리의 활로를 늘 세어 보고, 내 활로가 적으면 먼저 늘거나 이어서 활로를 늘려요.' };
  }
  var u5 = [
    { id: 'm5game', title: '9줄 따먹기 바둑 (5점)', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '9줄 판에서 인공지능(3단계)과 따먹기 바둑을 둬요. 이번에는 <b>먼저 5점</b>을 따내야 이겨요. 맞닿은 덩어리가 생기면 수상전처럼 활로를 세어 보세요.', board: { n: 9 } },
        { t: 'do', task: gameTask }
      ],
      practice: { n: 1, gen: gameTask },
      sum: '맞닿은 덩어리는 <b>활로를 세어</b> 수상전을 하고, 내 돌은 이어서 튼튼하게 둬요.' }
  ];

  window.MADANG = { id: 'm5', no: 5, title: '수상전과 끝내기', rank: '나무', examN: 15,
    units: [{ title: '수상전', lessons: u1 }, { title: '수상전 이기기', lessons: u2 }, { title: '공배와 집', lessons: u3 }, { title: '끝내기', lessons: u4 }, { title: '따먹기 바둑', lessons: u5 }] };
})();
