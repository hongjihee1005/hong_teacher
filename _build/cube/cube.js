/* 루빅스 큐브 학습관 — 큐브 모형(window.CUBE)
   스티커 54개: 면 차례 U R F D L B, 면마다 펼친 그림(전개도)에서 읽는 차례(왼쪽 위 → 오른쪽 아래).
   좌표: x 오른쪽, y 위, z 앞(보는 사람 쪽). 맞춘 상태는 위 노랑·아래 흰색·앞 초록·오른쪽 주황·왼쪽 빨강·뒤 파랑
   (흰 면 위·초록 앞이면 오른쪽이 빨강인 흔한 색 배치를 거꾸로 든 것 — 흰 면을 아래로 드는 처음 맞추기 방법에 맞춤).
   상태 = 길이 54 문자열(색 글자 Y W G O R B). 돌리기 = 54칸 자리 바꿈(perm[i] = 돌린 뒤 i 칸에 오는 옛 칸). */
(function (G) {
  'use strict';
  var FACES = 'URFDLB';
  var NORM = { U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1] };
  var SOLVED_COLOR = { U: 'Y', R: 'O', F: 'G', D: 'W', L: 'R', B: 'B' };
  /* 면마다 9칸 좌표(전개도 읽는 차례) */
  function faceCells(f) {
    var o = [], r, c, a = [1, 0, -1], b = [-1, 0, 1];
    for (r = 0; r < 3; r++) for (c = 0; c < 3; c++) {
      if (f === 'U') o.push([b[c], 1, b[r]]);
      if (f === 'D') o.push([b[c], -1, a[r]]);
      if (f === 'F') o.push([b[c], a[r], 1]);
      if (f === 'B') o.push([a[c], a[r], -1]);
      if (f === 'R') o.push([1, a[r], a[c]]);
      if (f === 'L') o.push([-1, a[r], b[c]]);
    }
    return o;
  }
  var ST = []; /* {f, p:[x,y,z], n:[..]} */
  FACES.split('').forEach(function (f) { faceCells(f).forEach(function (p) { ST.push({ f: f, p: p, n: NORM[f].slice() }); }); });
  function key(p, n) { return p.join(',') + '|' + n.join(','); }
  var IDX = {}; ST.forEach(function (s, i) { IDX[key(s.p, s.n)] = i; });
  /* 축 둘레로 -90°(그 축 + 쪽에서 볼 때 시계 방향) */
  function rot(v, ax, k) { /* k: 시계 방향 횟수(1,2,3), 축 + 쪽에서 봄 */
    var x = v[0], y = v[1], z = v[2], t;
    for (var i = 0; i < k; i++) {
      if (ax === 0) { t = y; y = z; z = -t; }
      else if (ax === 1) { t = x; x = -z; z = t; }
      else { t = x; x = y; y = -t; }
    }
    return [x, y, z];
  }
  /* 기본 돌리기: 축, 층 고르기, 시계 방향 횟수(+ 쪽에서 볼 때) */
  var BASE = {
    R: [0, function (p) { return p[0] === 1; }, 1], L: [0, function (p) { return p[0] === -1; }, 3],
    M: [0, function (p) { return p[0] === 0; }, 3],
    U: [1, function (p) { return p[1] === 1; }, 1], D: [1, function (p) { return p[1] === -1; }, 3],
    E: [1, function (p) { return p[1] === 0; }, 3],
    F: [2, function (p) { return p[2] === 1; }, 1], B: [2, function (p) { return p[2] === -1; }, 3],
    S: [2, function (p) { return p[2] === 0; }, 1],
    x: [0, function () { return true; }, 1], y: [1, function () { return true; }, 1], z: [2, function () { return true; }, 1]
  };
  var PERM = {};
  function makePerm(m, k) {
    var b = BASE[m], perm = new Array(54);
    for (var i = 0; i < 54; i++) {
      var s = ST[i];
      if (b[1](s.p)) { var j = IDX[key(rot(s.p, b[0], (b[2] * k) % 4), rot(s.n, b[0], (b[2] * k) % 4))]; perm[j] = i; }
      else perm[i] = i;
    }
    return perm;
  }
  Object.keys(BASE).forEach(function (m) { PERM[m] = makePerm(m, 1); PERM[m + '2'] = makePerm(m, 2); PERM[m + "'"] = makePerm(m, 3); });
  function solved() { return ST.map(function (s) { return SOLVED_COLOR[s.f]; }).join(''); }
  /* 기호 글 → 낱말 목록. ’ ′ ‘ 도 ' 로, (R U R' U') ×3 같은 묶음 되풀이도 읽음 */
  function parse(str) {
    str = String(str || '').replace(/[’′‘`]/g, "'").replace(/[×xX]\s*(\d)/g, function (a, n, o, s) { return '*' + n; });
    var out = [], stack = [[]], re = /\(|\)\s*\*?\s*(\d*)|([RLUDFBMESxyz])(2'|'2|2|')?|\*\s*(\d)/g, m;
    while ((m = re.exec(str))) {
      if (m[0] === '(') { stack.push([]); continue; }
      if (m[0][0] === ')') { var inner = stack.pop(), n = +(m[1] || 1); for (var i = 0; i < n; i++) stack[stack.length - 1].push.apply(stack[stack.length - 1], inner); continue; }
      if (m[2]) { var suf = m[3] || ''; if (suf === "2'" || suf === "'2") suf = '2'; stack[stack.length - 1].push(m[2] + suf); }
    }
    while (stack.length > 1) { var t = stack.pop(); stack[stack.length - 1].push.apply(stack[stack.length - 1], t); }
    return stack[0];
  }
  function apply1(state, mv) { var p = PERM[mv], o = new Array(54); for (var i = 0; i < 54; i++) o[i] = state[p[i]]; return o.join(''); }
  function apply(state, alg) { var a = typeof alg === 'string' ? parse(alg) : alg; for (var i = 0; i < a.length; i++) state = apply1(state, a[i]); return state; }
  function compose(alg) { /* 여러 돌리기를 한 자리 바꿈으로 */
    var a = typeof alg === 'string' ? parse(alg) : alg, p = []; for (var i = 0; i < 54; i++) p.push(i);
    a.forEach(function (mv) { var q = PERM[mv], np = new Array(54); for (var i = 0; i < 54; i++) np[i] = p[q[i]]; p = np; });
    return p;
  }
  function applyP(state, p) { var o = new Array(54); for (var i = 0; i < 54; i++) o[i] = state[p[i]]; return o.join(''); }
  function inv(mv) { return mv.slice(-1) === "'" ? mv[0] : mv.slice(-1) === '2' ? mv : mv + "'"; }
  function invert(alg) { var a = typeof alg === 'string' ? parse(alg) : alg.slice(); return a.reverse().map(inv); }
  function str(a) { return (typeof a === 'string' ? parse(a) : a).join(' '); }
  /* 같은 면 겹친 돌리기를 합침(R R → R2, R R' → 없음) */
  function simplify(a) {
    a = (typeof a === 'string' ? parse(a) : a).slice(); var out = [];
    function amt(m) { return m.slice(-1) === "'" ? 3 : m.slice(-1) === '2' ? 2 : 1; }
    a.forEach(function (m) {
      var last = out[out.length - 1];
      if (last && last[0] === m[0]) { var k = (amt(last) + amt(m)) % 4; out.pop(); if (k) out.push(m[0] + (k === 1 ? '' : k === 2 ? '2' : "'")); }
      else out.push(m);
    });
    return out;
  }
  /* 칸 번호 도우미 */
  function at(f, i) { return FACES.indexOf(f) * 9 + i; }
  var CENTER = {}; FACES.split('').forEach(function (f) { CENTER[f] = at(f, 4); });
  /* 조각: 같은 큐비(위치)를 이루는 스티커 묶음 */
  var PIECES = { corner: [], edge: [] };
  (function () {
    var by = {};
    ST.forEach(function (s, i) { var k = s.p.join(','); (by[k] = by[k] || []).push(i); });
    Object.keys(by).forEach(function (k) {
      var g = by[k];
      /* U/D 스티커를 먼저, 그다음 F/B, R/L 차례 */
      var ord = 'UDFBRL'; g.sort(function (a, b) { return ord.indexOf(ST[a].f) - ord.indexOf(ST[b].f); });
      if (g.length === 3) PIECES.corner.push(g); else if (g.length === 2) PIECES.edge.push(g);
    });
  })();
  function cen(st, f) { return st[CENTER[f]]; }
  function pieceOk(st, g) { for (var i = 0; i < g.length; i++) if (st[g[i]] !== cen(st, ST[g[i]].f)) return false; return true; }
  function piecesAt(cond) { return function (g) { return cond(ST[g[0]].p); }; }
  var E_D = PIECES.edge.filter(piecesAt(function (p) { return p[1] === -1; }));
  var E_M = PIECES.edge.filter(piecesAt(function (p) { return p[1] === 0; }));
  var E_U = PIECES.edge.filter(piecesAt(function (p) { return p[1] === 1; }));
  var C_D = PIECES.corner.filter(piecesAt(function (p) { return p[1] === -1; }));
  var C_U = PIECES.corner.filter(piecesAt(function (p) { return p[1] === 1; }));
  function count(st, list) { var n = 0; list.forEach(function (g) { if (pieceOk(st, g)) n++; }); return n; }
  var DCOL = function (st) { return cen(st, 'D'); }, UCOL = function (st) { return cen(st, 'U'); };
  /* 단계 알아보기(흰 면 아래·노란 면 위로 든다고 봄) */
  var CHK = {
    petals: function (st) { var w = DCOL(st), n = 0; E_U.forEach(function (g) { if (st[g[0]] === w) n++; }); return n; },
    cross: function (st) { return count(st, E_D); },
    c1: function (st) { return count(st, C_D); },
    mid: function (st) { return count(st, E_M); },
    ycross: function (st) { var y = UCOL(st), n = 0; E_U.forEach(function (g) { if (st[g[0]] === y) n++; }); return n; },
    yface: function (st) { var y = UCOL(st), n = 0; for (var i = 0; i < 9; i++) if (st[at('U', i)] === y) n++; return n; },
    ucorn: function (st) { return count(st, C_U); },
    uedge: function (st) { return count(st, E_U); }
  };
  function isSolved(st) { for (var f = 0; f < 6; f++) for (var i = 0; i < 9; i++) if (st[f * 9 + i] !== st[f * 9 + 4]) return false; return true; }
  /* 위층 꼭짓점이 제자리(색이 맞는지는 보지 않고 세 색 묶음만) */
  function cornerPlaced(st, g) {
    var want = g.map(function (i) { return cen(st, ST[i].f); }).sort().join(''), have = g.map(function (i) { return st[i]; }).sort().join('');
    return want === have;
  }
  function uCornersPlaced(st) { var n = 0; C_U.forEach(function (g) { if (cornerPlaced(st, g)) n++; }); return n; }

  G.CUBE = {
    FACES: FACES, ST: ST, PERM: PERM, SOLVED: solved(), at: at, parse: parse, apply: apply, apply1: apply1, compose: compose, applyP: applyP,
    invert: invert, inv: inv, str: str, simplify: simplify, PIECES: PIECES, E_D: E_D, E_M: E_M, E_U: E_U, C_D: C_D, C_U: C_U,
    pieceOk: pieceOk, count: count, CHK: CHK, isSolved: isSolved, cornerPlaced: cornerPlaced, uCornersPlaced: uCornersPlaced, cen: cen,
    COLORS: { Y: '#F2CD4B', W: '#FAF8F2', G: '#3E9E6E', O: '#EF9548', R: '#CC4B4B', B: '#3F72B8' },
    CNAME: { Y: '노랑', W: '흰색', G: '초록', O: '주황', R: '빨강', B: '파랑' },
    SOLVED_COLOR: SOLVED_COLOR
  };
})(typeof window !== 'undefined' ? window : globalThis);
