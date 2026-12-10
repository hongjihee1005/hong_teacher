/* 바둑 학습관 4마당 · 집과 삶과 죽음 — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 연습 문제는 gen(R)이 할 때마다 새로 만들고, 답은 규칙(go.js)과 이 파일의 작은 수읽기(killable)로 계산함.
   사활 모양은 손으로 쓴 '빈 곳 모양'(곧은 셋·굽은 셋·곧은 넷·굽은 넷·네모 넷)을 판 가장자리·귀에 놓고, 둘레(안쪽 돌)와 그 바깥(상대 돌)을 규칙으로 채움 → GO.xpt로 여러 방향. */
(function () {
  'use strict';
  var GO = window.GO, jo = GO.jo;

  /* ---------- 도우미 (m1.js에서 가져옴) ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function at(n, x, y) { return y * n + x; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  function uniq(a) { var o = []; a.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function nOf(R) { return R.pick([7, 9]); }
  function CN(c) { return c === 'b' ? '흑' : '백'; }
  /* 모든 덩어리가 활로 1개 이상(둘 수 있는 국면) */
  function legalPos(p, n) { return GO.groups(p, n).every(function (g) { return g.lib.length >= 1; }); }

  /* ---------- 둘러싼 모양 만들기 ----------
     S(빈 곳)의 이웃·대각선 점 = 안쪽 돌(inC) 둘레, 그 둘레의 이웃 = 바깥 돌(상대). 둘레에 대각선까지 넣으므로 S의 한 점짜리 집은 모두 진짜 집. */
  function enclose(n, S, inC, noOuter) {
    var p = GO.empty(n), ring = [], outer = [];
    S.forEach(function (i) { GO.nb(i, n).concat(GO.diag(i, n)).forEach(function (j) { if (S.indexOf(j) < 0 && ring.indexOf(j) < 0) ring.push(j); }); });
    ring.forEach(function (i) { p[i] = inC; });
    if (!noOuter) ring.forEach(function (i) { GO.nb(i, n).forEach(function (j) { if (S.indexOf(j) < 0 && ring.indexOf(j) < 0 && outer.indexOf(j) < 0) outer.push(j); }); });
    outer.forEach(function (i) { p[i] = GO.other(inC); });
    return { p: p, n: n, S: S.slice(), ring: ring.sort(function (a, b) { return a - b; }), outer: outer, c: inC };
  }
  /* 손으로 쓴 모양(왼쪽 위 귀 기준 [x, y], y=0이 가장자리 줄)을 ox만큼 옮기고 k로 돌림 */
  function placeShape(n, local, ox, k) { return local.map(function (q) { return GO.xpt(at(n, q[0] + ox, q[1]), n, k); }); }
  function widthOf(local) { return Math.max.apply(null, local.map(function (q) { return q[0]; })) + 1; }
  function randShape(R, n, local, inC, noOuter) {
    var w = widthOf(local), ox = R.int(n - w + 1), k = R.int(8);
    return enclose(n, placeShape(n, local, ox, k), inC, noOuter);
  }

  /* ---------- 작은 수읽기: 둘러싸인 덩어리를 잡을 수 있나 ----------
     g: 지키는 쪽 덩어리의 돌 하나, area: 두 사람이 둘 수 있는 점(안쪽 빈 곳 + 둘레). 공격하는 쪽은 area 안에만 두고(쉬지 않음),
     지키는 쪽은 area 안에 두거나 쉴 수 있음. side 차례에서 공격하는 쪽이 g를 따낼 수 있으면 true. 패는 바로 되따내기만 막음. */
  function killable(p, n, g, area, side, depth) {
    var DEF = p[g], ATT = GO.other(DEF), M = {};
    function rec(q, s, ko, d) {
      if (q[g] !== DEF) return true;
      if (d <= 0) return false;
      var key = q.join('') + s + ko + ',' + d; if (key in M) return M[key];
      var res, k, m, r;
      if (s === ATT) {
        res = false;
        for (k = 0; k < area.length && !res; k++) { m = area[k]; if (q[m] !== '.') continue; r = GO.play(q, n, m, ATT, ko); if (!r.err && rec(r.p, DEF, r.ko, d - 1)) res = true; }
      } else {
        res = rec(q, ATT, -1, d - 1);
        for (k = 0; k < area.length && res; k++) { m = area[k]; if (q[m] !== '.') continue; r = GO.play(q, n, m, DEF, ko); if (!r.err && !rec(r.p, ATT, r.ko, d - 1)) res = false; }
      }
      M[key] = res; return res;
    }
    return rec(p, side, -1, depth || 22);
  }
  function areaOf(sh) { return sh.S.concat(sh.ring); }
  /* 백(공격)이 먼저 두어도 살아 있나 */
  /* 지키는 쪽의 큰 덩어리 돌 하나(둘레 가운데 상대 돌로 바꾼 점이 있을 수 있으므로) */
  function mainG(sh, p) { var b = -1, bs = 0; sh.ring.forEach(function (i) { if (p[i] !== sh.c) return; var k = GO.group(p, sh.n, i).length; if (k > bs) { bs = k; b = i; } }); return b; }
  function aliveW(sh, p) { p = p || sh.p; return !killable(p, sh.n, mainG(sh, p), areaOf(sh), GO.other(sh.c)); }
  /* 지키는 쪽(sh.c)이 m에 둔 뒤 상대 차례: 살아 있나 */
  function liveAfter(sh, p, m) { var r = GO.play(p, sh.n, m, sh.c); if (r.err) return false; return !killable(r.p, sh.n, sh.ring[0], areaOf(sh), GO.other(sh.c)); }
  /* 공격하는 쪽이 m에 둔 뒤 지키는 쪽 차례: 잡히나 */
  function deadAfter(sh, p, m) { var r = GO.play(p, sh.n, m, GO.other(sh.c)); if (r.err) return false; return killable(r.p, sh.n, sh.ring[0], areaOf(sh), sh.c); }
  /* 서로 떨어진 진짜 집(한 점) 수 — 진짜 집 한 점끼리는 이웃할 수 없으므로 그대로 셈 */
  function realEyes(p, n, c) { var o = []; p.forEach(function (v, i) { if (GO.eyeOf(p, n, i, c) === 2) o.push(i); }); return o; }
  function twoEyesAfter(p, n, m, c) { var r = GO.play(p, n, m, c); return !r.err && realEyes(r.p, n, c).length >= 2; }

  /* 빈 곳 모양 */
  var SH = {
    s3: { name: '곧은 세 집', pts: [[0, 0], [1, 0], [2, 0]] },
    b3: { name: '굽은 세 집', pts: [[0, 0], [1, 0], [1, 1]] },
    s4: { name: '곧은 네 집', pts: [[0, 0], [1, 0], [2, 0], [3, 0]] },
    b4: { name: '굽은 네 집', pts: [[0, 0], [1, 0], [2, 0], [2, 1]] },   /* 귀퉁이 점이 꺾인 곳이 되지 않게(귀의 굽은 넷은 따로 어려운 모양) */
    q4: { name: '네모 네 집', pts: [[0, 0], [1, 0], [0, 1], [1, 1]] }
  };
  function shapeBoard(R, key, inC) {
    for (var t = 0; t < 400; t++) {
      var n = nOf(R), sh = randShape(R, n, SH[key].pts, inC);
      if (!legalPos(sh.p, n)) continue;
      if (key === 'b4' && sh.S.some(function (i) { return GO.edge(i, n) === 2 && GO.nb(i, n).filter(function (j) { return sh.S.indexOf(j) >= 0; }).length === 2; })) continue; /* 귀의 굽은 넷(꺾인 곳이 귀퉁이)은 뺌 */
      if (GO.group(sh.p, n, sh.ring[0]).length !== sh.ring.length) continue;
      if (sh.ring.length + sh.outer.length > 22) continue;
      return sh;
    }
    throw new Error('모양을 만들지 못함 ' + key);
  }
  /* 급소: 지키는 쪽이 두면 두 집으로 살고, 공격하는 쪽이 두면 잡히는 점 */
  function vitalOf(sh) {
    return sh.S.filter(function (m) { return twoEyesAfter(sh.p, sh.n, m, sh.c) && liveAfter(sh, sh.p, m) && deadAfter(sh, sh.p, m); });
  }

  /* ---------- 집 판 만들기: 귀·변에 네모난 울타리 ---------- */
  function terrBoard(R, n, need) {
    for (var t = 0; t < 400; t++) {
      var p = GO.empty(n), ok = true, cols = ['b', 'w', R.pick(['b', 'w'])], cs = R.shuffle([0, 1, 2, 3]), m = 2 + R.int(2) + (n === 9 && R.int(2) ? 1 : 0);
      for (var a = 0; a < m && ok; a++) {
        var c = cols[a] || R.pick(['b', 'w']), inner = [], wall = [], w = 1 + R.int(3), h = 1 + R.int(3), x, y, k;
        if (a < 3) {
          k = cs[a];
          for (y = 0; y <= h; y++) for (x = 0; x <= w; x++) (x < w && y < h ? inner : wall).push(GO.xpt(at(n, x, y), n, k));
        } else {
          k = R.int(8); var x0 = 2 + R.int(n - 5 - w); w = Math.min(w, 2); h = Math.min(h, 2);
          for (y = 0; y <= h; y++) for (x = x0 - 1; x <= x0 + w; x++) (x >= x0 && x < x0 + w && y < h ? inner : wall).push(GO.xpt(at(n, x, y), n, k));
        }
        if (inner.concat(wall).some(function (i) { return p[i] !== '.'; })) { ok = false; break; }
        wall.forEach(function (i) { p[i] = c; });
        if (inner.length >= 3 && R.int(10) < 3) p[R.pick(inner)] = c;
      }
      if (!ok || !legalPos(p, n)) continue;
      var A = GO.area(p, n), rg = GO.regions(p, n);
      if (!A.b || !A.w || rg.some(function (r) { return r.by && r.pts.length > 9; })) continue;
      if (need && !need(A)) continue;
      return { p: p, n: n, A: A, R: rg };
    }
    throw new Error('집 판을 만들지 못함');
  }
  function ownerOf(rg, i) { for (var k = 0; k < rg.length; k++) if (rg[k].pts.indexOf(i) >= 0) return rg[k].by; return null; }
  function near(k) { var o = []; for (var j = Math.max(1, k - 4); j <= k + 4; j++) o.push(j + '집'); return o; }
  var JIP = ['1집', '2집', '3집', '4집', '5집', '6집', '7집', '8집', '9집', '10집', '11집', '12집', '13집', '14집', '15집', '16집', '17집', '18집'];

  /* ===== 1단원 집 ===== */
  var EXH = '..b.w../..b.w../bbb.w../....www/......./......./.......';
  var EXA = GO.area(GO.parse(EXH), 7);
  var u1 = [
    { id: 'm4house', title: '집이란', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑에서 <b>집</b>은 <b>내 돌로 빈틈없이 둘러싼 빈 점</b>이에요. 상대가 들어오기 어려운 내 땅이에요.', board: { pos: EXH } },
        { t: 'ex', text: '흑의 집과 백의 집을 찾아봐요.', board: { pos: EXH },
          frames: [{ marks: mk(7, EXA.tb, 'zone'), cap: '흑돌이 둘러싼 빈 점 ' + EXA.b + '개 — 흑의 집이에요.' }, { marks: mk(7, EXA.tw, 'zone'), cap: '백돌이 둘러싼 빈 점 ' + EXA.w + '개 — 백의 집이에요.' }, { marks: mk(7, EXA.dame, 'dot'), cap: '흑돌과 백돌에 모두 닿은 넓은 빈 곳은 아직 누구의 집도 아니에요.' }] },
        { t: 'say', text: '집은 <b>빈 점</b>만 세요. 돌이 놓인 점은 집이 아니에요. 판 가장자리는 울타리 구실을 해 줘요.', board: { pos: EXH, marks: mk(7, EXA.tb, 'zone') } },
        { t: 'do', task: { type: 'click', q: '흑의 집을 모두 눌러 보세요.', ans: names(7, EXA.tb), all: true, board: { pos: EXH }, hint: ['흑돌로 둘러싸인 빈 점을 찾아요. 왼쪽 위 귀를 봐요.', { text: '칠한 곳이 흑의 집이에요.', marks: mk(7, EXA.tb, 'zone') }],
          why: function (s) { return { text: '그 점은 흑돌로만 둘러싸인 빈 점이 아니에요.', marks: mk(7, [s], 'bad') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var T = terrBoard(R, nOf(R)), n = T.n, c = R.pick(['b', 'w']), pts = c === 'b' ? T.A.tb : T.A.tw;
        if (R.int(2)) return { type: 'click', q: CN(c) + '의 집을 모두 눌러요.', ans: names(n, pts), all: true, board: { pos: T.p },
          hint: [CN(c) + '돌로만 빈틈없이 둘러싸인 빈 점을 찾아요. 판 가장자리도 울타리예요.', { text: '칠한 곳이 ' + CN(c) + '의 집이에요.', marks: mk(n, pts, 'zone') }],
          why: function (s) { var o = ownerOf(T.R, GO.idx(s, n)); return { text: o === null ? '돌이 놓인 점은 집이 아니에요.' : o ? '그 점은 ' + CN(o) + '의 집이에요.' : '그 빈 곳은 흑돌과 백돌에 모두 닿아 있어서 누구의 집도 아니에요.', marks: mk(n, [s], 'bad') }; } };
        var pool = T.A.tb.concat(T.A.tw, T.A.dame), s = R.pick(R.int(3) ? T.A.tb.concat(T.A.tw) : pool), o = ownerOf(T.R, s), ans = o ? CN(o) + '의 집' : '누구의 집도 아니에요';
        return { type: 'pick', q: '별이 있는 빈 점은 누구의 집인가요?', opts: ['흑의 집', '백의 집', '누구의 집도 아니에요'], ans: ans, board: { pos: T.p, marks: mk(n, [s], 'star') },
          hint: ['별에서 빈 점을 따라 퍼져 나가 봐요. 닿는 돌이 한 가지 색뿐인가요?', { text: '별이 있는 빈 곳을 칠했어요. 둘레의 돌 색을 봐요.', marks: mk(n, T.R.filter(function (r) { return r.pts.indexOf(s) >= 0; })[0].pts, 'zone') }] };
      } },
      sum: '<b>집</b>은 내 돌로 빈틈없이 둘러싼 <b>빈 점</b>이에요. 흑돌과 백돌에 모두 닿은 빈 곳은 누구의 집도 아니에요.' },

    { id: 'm4count', title: '집 세기', kind: 'one',
      screens: [
        { t: 'say', text: '집은 둘러싼 빈 점 하나를 <b>한 집</b>으로 세요. 빈 점이 4개면 4집이에요.', board: { pos: EXH, marks: mk(7, EXA.tb, 'zone') } },
        { t: 'ex', text: '백의 집을 하나씩 세어 봐요.', board: { pos: EXH },
          frames: EXA.tw.map(function (i, k) { return { marks: mk(7, EXA.tw.slice(0, k + 1), 'zone'), cap: (k + 1) + '집' + (k === EXA.tw.length - 1 ? ' — 백은 ' + EXA.w + '집이에요.' : '') }; }) },
        { t: 'say', text: '집 안에 내 돌이 놓여 있으면 그 점은 빼고 세요. <b>빈 점만</b> 집이에요.', board: { pos: '.b..w../..b.w../bbb.w../....www/......./......./.......', marks: mk(7, GO.area(GO.parse('.b..w../..b.w../bbb.w../....www/......./......./.......'), 7).tb, 'zone') } },
        { t: 'do', task: { type: 'pick', q: '흑의 집은 모두 몇 집인가요?', opts: ['2집', '3집', '4집', '5집'], ans: GO.area(GO.parse('.b..w../..b.w../bbb.w../....www/......./......./.......'), 7).b + '집', board: { pos: '.b..w../..b.w../bbb.w../....www/......./......./.......' }, hint: ['흑돌로 둘러싸인 빈 점만 세요. 흑돌이 놓인 점은 빼요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var T = terrBoard(R, nOf(R)), n = T.n, c = R.pick(['b', 'w']), k = c === 'b' ? T.A.b : T.A.w, pts = c === 'b' ? T.A.tb : T.A.tw;
        return { type: 'pick', q: CN(c) + '의 집은 모두 몇 집인가요?', opts: R.opts(k + '집', near(k)), ans: k + '집', board: { pos: T.p },
          hint: [CN(c) + '돌로 둘러싸인 빈 점을 모두 찾아 하나씩 세요. 집이 여러 군데일 수도 있어요.', { text: '칠한 점을 세어 봐요.', marks: mk(n, pts, 'zone') }] };
      } },
      sum: '둘러싼 빈 점 하나가 <b>한 집</b>이에요. 집이 여러 군데면 모두 더해요. 돌이 놓인 점은 세지 않아요.' },

    { id: 'm4more', title: '누구 집이 많을까', kind: 'one',
      screens: [
        { t: 'say', text: '바둑이 끝나면 집을 세어 <b>집이 많은 쪽이 이겨요</b>. 흑과 백의 집을 따로 세어 견주어 봐요.', board: { pos: EXH, marks: J(mk(7, EXA.tb, 'zone'), mk(7, EXA.tw, 'zone')) } },
        { t: 'ex', text: '흑과 백의 집을 견주어 봐요.', board: { pos: EXH },
          frames: [{ marks: mk(7, EXA.tb, 'zone'), cap: '흑 ' + EXA.b + '집' }, { marks: mk(7, EXA.tw, 'zone'), cap: '백 ' + EXA.w + '집' }, { cap: (EXA.w > EXA.b ? '백이 ' + (EXA.w - EXA.b) + '집 더 많아요.' : EXA.b > EXA.w ? '흑이 ' + (EXA.b - EXA.w) + '집 더 많아요.' : '똑같아요.') }] },
        { t: 'do', task: { type: 'pick', q: '흑과 백 가운데 누구의 집이 더 많은가요?', opts: ['흑', '백', '똑같아요'], ans: EXA.b > EXA.w ? '흑' : EXA.w > EXA.b ? '백' : '똑같아요', board: { pos: EXH }, hint: ['흑의 집과 백의 집을 따로 세어 봐요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var T = terrBoard(R, nOf(R)), n = T.n, A = T.A, mz = J(mk(n, A.tb, 'zone'), mk(n, A.tw, 'zone'));
        if (A.b !== A.w && R.int(2)) {
          var big = A.b > A.w ? 'b' : 'w', d = Math.abs(A.b - A.w);
          return { type: 'pick', q: CN(big) + jo(CN(big), '은').slice(CN(big).length) + ' ' + CN(GO.other(big)) + '보다 몇 집 더 많은가요?', opts: R.opts(d + '집', JIP.slice(0, 8)), ans: d + '집', board: { pos: T.p },
            hint: ['흑의 집과 백의 집을 따로 센 뒤 큰 수에서 작은 수를 빼요.', { text: '흑 ' + A.b + '집, 백 ' + A.w + '집이에요.', marks: mz }] };
        }
        return { type: 'pick', q: '흑과 백 가운데 누구의 집이 더 많은가요?', opts: ['흑', '백', '똑같아요'], ans: A.b > A.w ? '흑' : A.w > A.b ? '백' : '똑같아요', board: { pos: T.p },
          hint: ['흑의 집과 백의 집을 따로 세어 봐요.', { text: '칠한 곳이 집이에요. 흑 쪽과 백 쪽을 따로 세요.', marks: mz }] };
      } },
      sum: '바둑이 끝나면 집을 세어 <b>집이 많은 쪽이 이겨요</b>.' }
  ];

  /* ===== 2단원 두 집과 한 집 ===== */
  /* 흑 덩어리: 가장자리의 한 점 집 두 개(또는 하나), 바깥은 백이 빈틈없이 둘러쌈 */
  function eyeGroup(R, c, two, noOuter) {
    for (var t = 0; t < 400; t++) {
      var n = nOf(R), local = two ? [[0, 0], [2 + R.int(2), 0]] : [[0, 0]], sh = randShape(R, n, local, c, noOuter);
      if (!legalPos(sh.p, n) || GO.group(sh.p, n, sh.ring[0]).length !== sh.ring.length) continue;
      return sh;
    }
    throw new Error('집 모양을 만들지 못함');
  }
  var EX2 = enclose(7, [at(7, 1, 6), at(7, 3, 6)], 'b'), EX2E = EX2.S;
  var EX1 = enclose(7, [at(7, 2, 6)], 'b');
  function suicidePts(p, n, c) { var o = []; p.forEach(function (v, i) { if (v === '.' && GO.play(p, n, i, c).err === 'suicide') o.push(i); }); return o; }
  function canCapture(sh) { return sh.p.some(function (v, i) { if (v !== '.') return false; var r = GO.play(sh.p, sh.n, i, GO.other(sh.c)); return !r.err && r.cap.indexOf(sh.ring[0]) >= 0; }); }
  /* 한 집 백 덩어리에 바깥 활로 몇 개 남기기 */
  function oneEyeWhite(R, gaps) {
    for (var t = 0; t < 400; t++) {
      var sh = eyeGroup(R, 'w', false), n = sh.n, p = sh.p.slice(), cand = sh.outer.filter(function (i) { return GO.nb(i, n).some(function (j) { return sh.ring.indexOf(j) >= 0; }); });
      var gp = R.shuffle(cand).slice(0, gaps); if (gp.length < gaps) continue;
      gp.forEach(function (i) { p[i] = '.'; });
      if (!legalPos(p, n)) continue;
      var L = GO.libs(p, n, sh.ring[0]); if (L.length !== gaps + 1) continue;
      if (gp.some(function (i) { return GO.play(p, n, i, 'b').err; })) continue;
      return { sh: sh, p: p, n: n, eye: sh.S[0], gaps: gp };
    }
    throw new Error('한 집 모양을 만들지 못함');
  }
  function oneEyeLine(o, q) {
    var n = o.n, g = o.sh.ring[0], eye = o.eye;
    return { type: 'line', q: q || '백 덩어리는 집이 하나뿐이에요. 흑돌을 이어 두어 백 덩어리를 따내요. (백은 다른 곳에 둬요)', board: { pos: o.p, marks: mk(n, [eye], 'star') },
      good: function (p, ko) {
        if (p[g] !== 'w') return [];
        var L = GO.libs(p, n, g), out = L.filter(function (i) { return i !== eye && !GO.play(p, n, i, 'b', ko).err; });
        if (!out.length) out = L.filter(function (i) { return !GO.play(p, n, i, 'b', ko).err; });
        return names(n, out);
      },
      reply: function () { return -1; }, done: function (p, cap) { return cap > 0 && p[g] !== 'w'; },
      after: function () { return '이어서 흑돌을 놓아요.'; },
      why: function (s, p) { var i = GO.idx(s, n); if (i === eye) return { text: '바깥 활로가 남아 있을 때 집 안에 두면 숨 쉴 곳이 없어 놓을 수 없어요. 바깥 활로부터 메워요.', marks: mk(n, GO.libs(p, n, g).filter(function (j) { return j !== eye; }), 'lib') }; return { text: '백 덩어리의 활로를 메워야 해요.', marks: mk(n, GO.libs(p, n, g), 'lib') }; },
      hint: ['백 덩어리의 활로를 찾아요. 집 안은 맨 마지막이에요.', { text: '파란 점이 처음 백 덩어리의 활로예요.', marks: mk(n, GO.libs(o.p, n, g), 'lib') }],
      ok: '바깥 활로를 다 메우고 마지막에 집 안에 두어 따냈어요. 집이 하나면 잡혀요!' };
  }
  var EXO = (function () { var s = enclose(7, [at(7, 3, 6)], 'w'), p = s.p.slice(); [at(7, 1, 5), at(7, 3, 4)].forEach(function (i) { p[i] = '.'; }); return { sh: s, p: p, n: 7, eye: s.S[0] }; })();
  var u2 = [
    { id: 'm4two', title: '두 집이면 삶', kind: 'one',
      screens: [
        { t: 'say', text: '흑 덩어리가 백에게 빈틈없이 둘러싸였어요. 그런데 흑 덩어리 안에 <b>따로 떨어진 집이 두 개</b> 있어요.', board: { pos: EX2.p, marks: mk(7, EX2E, 'zone') } },
        { t: 'say', text: '백이 집 안에 두면 그 백돌은 숨 쉴 곳(활로)이 없어요. 흑은 다른 집으로 아직 숨을 쉬니 따내지지도 않아요. 그래서 그 점은 <b>둘 수 없는 곳(착수금지)</b>이에요.', board: { pos: EX2.p, marks: mk(7, EX2E, 'x') } },
        { t: 'say', text: '백은 두 집 모두에 둘 수 없으니 흑 덩어리를 영영 따낼 수 없어요. <b>따로 떨어진 집이 두 개면 살아 있는 돌</b>이에요. 이것을 <b>두 집 내고 산다</b>고 해요.', board: { pos: EX2.p, marks: mk(7, EX2E, 'ok') } },
        { t: 'do', task: { type: 'click', q: '백이 둘 수 없는 점을 모두 눌러 보세요.', ans: names(7, suicidePts(EX2.p, 7, 'w')), all: true, board: { pos: EX2.p }, hint: ['흑 덩어리 안의 집을 찾아요.', { text: '칠한 곳이 흑의 집이에요.', marks: mk(7, EX2E, 'zone') }],
          why: function (s) { return { text: '그 점에는 백이 둘 수 있어요. 흑의 집 안을 찾아요.', marks: mk(7, [s], 'bad') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var k = R.int(3);
        if (k === 0) {
          var s0 = eyeGroup(R, 'b', true), n0 = s0.n, sp = suicidePts(s0.p, n0, 'w');
          if (sp.slice().sort().join() !== s0.S.slice().sort().join()) throw new Error('two-eye suicide');
          return { type: 'click', q: '백 차례라면, 백이 둘 수 없는 점을 모두 눌러요.', ans: names(n0, sp), all: true, board: { pos: s0.p },
            hint: ['흑 덩어리 안의 집에 백이 두면 그 백돌은 숨 쉴 곳이 없어요.', { text: '칠한 곳을 봐요.', marks: mk(n0, sp, 'zone') }], why: function (s) { return { text: '그 점에는 백이 둘 수 있어요.', marks: mk(n0, [s], 'bad') }; } };
        }
        var two = R.int(2) > 0, sh = eyeGroup(R, 'b', two), n = sh.n, can = canCapture(sh);
        if (can === two) throw new Error('two-eye judge');
        return { type: 'pick', q: '흑 덩어리는 백에게 빈틈없이 둘러싸였어요. 백이 이 흑 덩어리를 따낼 수 있나요?', opts: ['따낼 수 있어요', '따낼 수 없어요'], ans: can ? '따낼 수 있어요' : '따낼 수 없어요', board: { pos: sh.p },
          hint: ['흑 덩어리 안에 따로 떨어진 집이 몇 개인지 세어 봐요.', { text: '칠한 곳이 흑의 집이에요. 두 개면 백은 어느 쪽에도 둘 수 없어요.', marks: mk(n, sh.S, 'zone') }] };
      } },
      sum: '<b>따로 떨어진 집이 두 개</b> 있으면 상대가 어느 집에도 둘 수 없어서 잡히지 않아요. <b>두 집이면 삶</b>이에요.' },

    { id: 'm4one', title: '한 집은 잡혀요', kind: 'deep',
      screens: [
        { t: 'say', text: '집이 <b>하나뿐</b>이면 어떨까요? 상대는 바깥 활로를 하나씩 모두 메운 뒤, 마지막에 집 안에 두어 따낼 수 있어요.', board: { pos: EXO.p, marks: J(mk(7, [EXO.eye], 'zone'), mk(7, GO.libs(EXO.p, 7, EXO.sh.ring[0]).filter(function (i) { return i !== EXO.eye; }), 'lib')) } },
        { t: 'ex', text: '흑이 백 덩어리를 따내요. (백은 다른 곳에 둔다고 해요)', board: { pos: EXO.p },
          frames: [{ marks: mk(7, GO.libs(EXO.p, 7, EXO.sh.ring[0]), 'lib'), cap: '백 덩어리의 활로: 바깥 2개 + 집 1개' }, { put: [nm(at(7, 1, 5), 7), 'b'], cap: '바깥 활로 하나를 메웠어요.' }, { put: [nm(at(7, 3, 4), 7), 'b'], cap: '바깥 활로를 다 메웠어요. 이제 집 하나만 남았어요(단수).' }, { put: [nm(EXO.eye, 7), 'b'], cap: '마지막에 집 안에 두어 백 덩어리를 모두 따냈어요!' }] },
        { t: 'say', text: '바깥 활로가 남아 있을 때 집 안에 먼저 두면 그 돌은 숨 쉴 곳이 없어서 <b>놓을 수 없어요</b>. 꼭 <b>바깥부터</b> 메워요.', board: { pos: EXO.p, marks: mk(7, [EXO.eye], 'x') } },
        { t: 'do', task: function (R) { return oneEyeLine(oneEyeWhite(R, 1 + R.int(2))); } }
      ],
      practice: { n: 5, gen: function (R) {
        if (R.int(3) === 0) {
          var o = oneEyeWhite(R, 0), n = o.n, r = GO.play(o.p, n, o.eye, 'b');
          return { type: 'stone', q: '백 덩어리의 바깥 활로는 모두 메워졌어요. 흑돌을 놓아 백 덩어리를 따내요.', good: [nm(o.eye, n)], board: { pos: o.p }, hint: ['백 덩어리에 남은 활로는 어디인가요?', { text: '집 하나만 남았어요.', marks: mk(n, [o.eye], 'lib') }],
            why: function () { return { text: '백 덩어리의 마지막 활로는 집 안이에요.', marks: mk(n, [o.eye], 'lib') }; }, ok: '백돌 ' + r.cap.length + '개를 따냈어요! 집이 하나면 잡혀요.' };
        }
        return oneEyeLine(oneEyeWhite(R, 1 + R.int(3)));
      } },
      sum: '집이 <b>하나뿐</b>이면 상대가 바깥 활로를 다 메운 뒤 집 안에 두어 따낼 수 있어요. 바깥 활로부터 메우는 것이 차례예요.' }
  ];

  /* ===== 3단원 옥집 ===== */
  /* 한 점 집 하나를 c가 둘레(대각선 포함)로 둘러쌈, 대각선 몇 점은 상대 돌로 바꿈 */
  function eyeWith(R, c, opt) {
    for (var t = 0; t < 400; t++) {
      var n = nOf(R), e = R.int(n * n), ed = GO.edge(e, n);
      if (opt.where === 'edge' && ed !== 1) continue; if (opt.where === 'mid' && ed !== 0) continue;
      if (opt.where === 'mid' && GO.edge(e, n) === 0 && GO.nb(e, n).some(function (j) { return GO.edge(j, n) > 0; }) && R.int(2)) continue;
      var sh = enclose(n, [e], c, true), p = sh.p, D = GO.diag(e, n);
      return { n: n, p: p, e: e, D: D, sh: sh };
    }
    throw new Error('eyeWith');
  }
  var EXF = (function () { var s = enclose(7, [at(7, 1, 6), at(7, 3, 6)], 'b'), p = s.p.slice(); p[at(7, 0, 5)] = 'w'; return { p: p, sh: s }; })();
  var EXM = (function () { var s = enclose(7, [at(7, 3, 3)], 'b', true), p = s.p.slice(); p[at(7, 2, 2)] = 'w'; return p; })();
  var EXM2 = (function () { var p = EXM.slice(); p[at(7, 4, 4)] = 'w'; return p; })();
  function eyeName(v) { return v === 2 ? '진짜 집' : v === 1 ? '옥집' : '집이 아니에요'; }
  var u3 = [
    { id: 'm4false', title: '옥집 — 가짜 집', kind: 'one',
      screens: [
        { t: 'say', text: '흑돌로 둘러싼 빈 점인데도 <b>진짜 집이 아닌</b> 것이 있어요. 이것을 <b>옥집</b>(가짜 집)이라고 해요.', board: { pos: EXF.p, marks: mk(7, [EXF.sh.S[0]], 'star') } },
        { t: 'say', text: '별 점의 <b>대각선(비스듬한) 점</b>을 봐요. 백돌이 하나 박혀서 별 옆의 흑돌 하나가 덩어리와 <b>끊어져</b> 있어요. 백은 별 점에 두어 그 흑돌을 따낼 수 있어요.', board: { pos: EXF.p, marks: J(mk(7, [EXF.sh.S[0]], 'star'), mk(7, [at(7, 0, 5)], 'x'), mk(7, [at(7, 0, 6)], 'ring')) } },
        { t: 'ex', text: '백이 옥집에 두면 어떻게 될까요?', board: { pos: EXF.p },
          frames: [{ marks: mk(7, [at(7, 0, 6)], 'ring'), cap: '끊어진 흑돌의 활로는 별 점 하나뿐이에요.' }, { put: [nm(EXF.sh.S[0], 7), 'w'], cap: '백이 두어 흑돌 1개를 따냈어요. 집이 없어졌어요!' }] },
        { t: 'say', text: '옥집을 알아보는 방법: 집의 대각선 점을 봐요. <b>가장자리·귀</b>의 집은 대각선에 상대 돌이 <b>1개만</b> 있어도 옥집, <b>가운데</b> 집은 상대 돌이 <b>2개</b> 있으면 옥집이에요.', board: { pos: EXM2, marks: J(mk(7, [at(7, 3, 3)], 'star'), mk(7, [at(7, 2, 2), at(7, 4, 4)], 'x')) } },
        { t: 'do', task: { type: 'pick', q: '별 점은 흑의 진짜 집인가요, 옥집인가요?', opts: ['진짜 집', '옥집'], ans: eyeName(GO.eyeOf(EXM, 7, at(7, 3, 3), 'b')), board: { pos: EXM, marks: mk(7, [at(7, 3, 3)], 'star') }, hint: ['별 점은 가운데에 있어요. 대각선 점 네 개 가운데 백돌이 몇 개인가요?', '가운데 집은 대각선에 상대 돌이 2개 있어야 옥집이에요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        if (R.int(3) === 0) {
          for (var t = 0; t < 400; t++) {
            var s = eyeGroup(R, 'b', true), n = s.n, p = s.p.slice(), e = R.pick(s.S), d = R.pick(GO.diag(e, n).filter(function (j) { return p[j] === 'b'; }));
            p[d] = 'w'; if (!legalPos(p, n)) continue;
            var real = s.S.filter(function (i) { return GO.eyeOf(p, n, i, 'b') === 2; }); if (!real.length) continue;
            return { type: 'click', q: '흑의 진짜 집을 모두 눌러요. (옥집은 빼요)', ans: names(n, real), all: true, board: { pos: p },
              hint: ['흑 덩어리 안의 빈 점마다 대각선 점을 봐요. 가장자리·귀에서는 상대 돌이 하나만 있어도 옥집이에요.', { text: '빨간 X가 옥집을 만든 백돌이에요.', marks: mk(n, [d], 'x') }],
              why: function (x) { var v = GO.eyeOf(p, n, GO.idx(x, n), 'b'); return { text: v === 1 ? '그 점은 대각선에 백돌이 있어서 옥집이에요.' : '그 점은 흑의 집이 아니에요.', marks: mk(n, [x], 'bad') }; } };
          }
          throw new Error('false click');
        }
        var where = R.pick(['edge', 'mid', 'mid']), o = eyeWith(R, 'b', { where: where }), q = o.p.slice(), D = o.D, ed = GO.edge(o.e, o.n), k = ed ? R.int(2) : R.int(3);
        R.shuffle(D).slice(0, k).forEach(function (j) { q[j] = 'w'; });
        var v = GO.eyeOf(q, o.n, o.e, 'b');
        return { type: 'pick', q: '별 점은 흑의 진짜 집인가요, 옥집인가요?', opts: ['진짜 집', '옥집'], ans: eyeName(v), board: { pos: q, marks: mk(o.n, [o.e], 'star') },
          hint: ['별 점은 ' + (ed === 2 ? '귀' : ed === 1 ? '가장자리' : '가운데') + '에 있어요. 대각선 점에 백돌이 몇 개인지 세어 봐요.', ed ? '가장자리·귀의 집은 대각선에 상대 돌이 1개만 있어도 옥집이에요.' : '가운데 집은 대각선에 상대 돌이 2개 있어야 옥집이에요.'] };
      } },
      sum: '둘러싼 빈 점이라도 대각선 점을 상대가 차지하면 <b>옥집</b>(가짜 집)이 될 수 있어요. 가장자리·귀는 <b>1개</b>, 가운데는 <b>2개</b>면 옥집이에요.' },

    { id: 'm4fmake', title: '옥집으로 만들기', kind: 'one',
      screens: [
        { t: 'say', text: '상대의 집을 옥집으로 만들면 그 집은 집이 아니게 돼요. 집의 <b>대각선 빈 점</b>에 내 돌을 놓으면 돼요.', board: { pos: '......./......./......./......./......./ww...../w.w....', marks: mk(7, ['b1'], 'star') } },
        { t: 'ex', text: '흑이 대각선 점을 차지해요.', board: { pos: '......./......./......./......./......./ww...../w.w....' },
          frames: [{ marks: J(mk(7, ['b1'], 'star'), mk(7, ['c2'], 'dot')), cap: '별 점은 가장자리의 백 집이에요. 대각선 점 하나(초록 점)가 비어 있어요.' }, { put: ['c2', 'b'], cap: '흑이 대각선 점에 두니 별 점은 옥집이 되었어요!' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 별 점의 백 집을 옥집으로 만들어 보세요.', good: ['c2'], board: { pos: '......./......./......./......./......./ww...../w.w....', marks: mk(7, ['b1'], 'star') }, hint: ['별 점의 대각선 점을 봐요. 비어 있는 점이 있나요?', { text: '반짝이는 점이에요.', marks: { c2: 'hint' } }], ok: '대각선을 차지해서 백 집이 옥집이 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var o = eyeWith(R, 'w', { where: R.pick(['edge', 'mid', 'any']) }), n = o.n, p = o.p.slice(), ed = GO.edge(o.e, n), D = R.shuffle(o.D);
          if (ed === 2) continue;
          var nEmpty = 1 + R.int(2), nBlack = ed ? 0 : (nEmpty === 1 ? 1 : R.int(2));
          D.slice(0, nEmpty).forEach(function (j) { p[j] = '.'; }); D.slice(nEmpty, nEmpty + nBlack).forEach(function (j) { p[j] = 'b'; });
          if (!legalPos(p, n) || GO.eyeOf(p, n, o.e, 'w') !== 2) continue;
          var good = D.filter(function (j) { if (p[j] !== '.') return false; var r = GO.play(p, n, j, 'b'); return !r.err && GO.eyeOf(r.p, n, o.e, 'w') === 1; });
          if (!good.length || good.some(function (j) { return GO.libs(GO.play(p, n, j, 'b').p, n, j).length < 2; })) continue;
          return { type: 'stone', q: '흑돌을 놓아 별 점의 백 집을 옥집으로 만들어요.', good: names(n, good), board: { pos: p, marks: mk(n, [o.e], 'star') },
            hint: [ed ? '가장자리 집은 대각선에 상대 돌이 1개만 있어도 옥집이에요. 비어 있는 대각선 점을 찾아요.' : '가운데 집은 대각선에 상대 돌이 2개 있으면 옥집이에요. 이미 흑돌이 몇 개 있나요?', { text: '반짝이는 점이 별 점의 대각선이에요.', marks: mk(n, good, 'hint') }],
            why: function (s) { return { text: '별 점의 대각선 빈 점에 놓아요.', marks: mk(n, [s], 'bad') }; }, ok: '대각선을 차지해서 백 집이 옥집이 되었어요.' };
        }
        throw new Error('fmake');
      } },
      sum: '상대 집의 <b>대각선 점</b>을 차지하면 그 집을 <b>옥집</b>으로 만들 수 있어요.' },

    { id: 'm4fsave', title: '진짜 집 지키기', kind: 'one',
      screens: [
        { t: 'say', text: '거꾸로, 내 집의 대각선 점이 비어 있으면 상대가 거기에 두어 옥집으로 만들 수 있어요. 그 점에 <b>내가 먼저</b> 두면 진짜 집을 지켜요.', board: { pos: '......./......./......./......./......./bb...../b.b....', marks: J(mk(7, ['b1'], 'star'), mk(7, ['c2'], 'dot')) } },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 별 점의 흑 집을 진짜 집으로 지켜 보세요.', good: ['c2'], board: { pos: '......./......./......./......./......./bb...../b.b....', marks: mk(7, ['b1'], 'star') }, hint: ['백이 어디에 두면 별 점이 옥집이 될까요?', { text: '반짝이는 점이에요.', marks: { c2: 'hint' } }], ok: '대각선을 내 돌로 채워서 진짜 집이 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var o = eyeWith(R, 'b', { where: R.pick(['edge', 'mid']) }), n = o.n, p = o.p.slice(), ed = GO.edge(o.e, n), D = R.shuffle(o.D);
          if (ed === 2) continue;
          p[D[0]] = '.'; if (!ed) p[D[1]] = 'w';
          if (!legalPos(p, n) || GO.eyeOf(p, n, o.e, 'b') !== 2) continue;
          var good = o.D.filter(function (j) { if (p[j] !== '.') return false; var rw = GO.play(p, n, j, 'w'); return !rw.err && GO.eyeOf(rw.p, n, o.e, 'b') === 1 && !GO.play(p, n, j, 'b').err; });
          if (good.length !== 1) continue;
          return { type: 'stone', q: '흑돌을 놓아 별 점의 흑 집을 진짜 집으로 지켜요.', good: names(n, good), board: { pos: p, marks: mk(n, [o.e], 'star') },
            hint: ['별 점의 대각선 점 가운데 비어 있는 곳을 찾아요. 백이 거기에 두면 옥집이 돼요.', { text: '반짝이는 점이에요.', marks: mk(n, good, 'hint') }],
            why: function (s) { return { text: '백이 별 점의 대각선 빈 점에 두면 옥집이 돼요. 그 점을 먼저 차지해요.', marks: mk(n, [s], 'bad') }; }, ok: '대각선을 내 돌로 채워서 진짜 집이 되었어요.' };
        }
        throw new Error('fsave');
      } },
      sum: '내 집의 대각선 빈 점은 상대가 노리는 곳이에요. <b>먼저 채우면</b> 진짜 집을 지켜요.' },

    { id: 'm4judge', title: '살았을까 죽었을까', kind: 'deep',
      screens: [
        { t: 'say', text: '이제 배운 것을 모아 봐요. 흑 덩어리가 빈틈없이 둘러싸였을 때 <b>진짜 집이 두 개</b>면 살고, 집이 하나이거나 하나가 옥집이면 잡혀요.', board: { pos: EXF.p, marks: J(mk(7, [EXF.sh.S[0]], 'x'), mk(7, [EXF.sh.S[1]], 'ok')) } },
        { t: 'do', task: { type: 'pick', q: '백이 먼저 두어도 이 흑 덩어리는 살아 있나요?', opts: ['살아 있어요', '잡혀요'], ans: aliveW(EXF.sh, EXF.p) ? '살아 있어요' : '잡혀요', board: { pos: EXF.p }, hint: ['흑의 집 두 곳의 대각선 점을 봐요. 둘 다 진짜 집인가요?'] } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var k = R.int(3), sh = eyeGroup(R, 'b', k !== 1), n = sh.n, p = sh.p.slice();
          if (k === 2) { var e = R.pick(sh.S), ds = GO.diag(e, n).filter(function (j) { return p[j] === 'b' && GO.diag(j, n).length && sh.S.every(function (s) { return s === e || GO.diag(s, n).indexOf(j) < 0; }); }); if (!ds.length) continue; p[R.pick(ds)] = 'w'; if (!legalPos(p, n)) continue; }
          var al = aliveW(sh, p), real = realEyes(p, n, 'b');
          if (al !== (real.length >= 2)) continue;   /* 수읽기와 진짜 집 세기가 같은 판만 */
          return { type: 'pick', q: '흑 덩어리는 빈틈없이 둘러싸였어요. 백이 먼저 두어도 흑 덩어리는 살아 있나요?', opts: ['살아 있어요', '잡혀요'], ans: al ? '살아 있어요' : '잡혀요', board: { pos: p },
            hint: ['흑 덩어리 안의 빈 점을 찾고, 하나하나 진짜 집인지 대각선 점을 봐요.', { text: '초록은 진짜 집이에요. 진짜 집이 두 개인가요?', marks: mk(n, real, 'ok') }] };
        }
        throw new Error('judge');
      } },
      sum: '빈틈없이 둘러싸인 덩어리는 <b>진짜 집 두 개</b>가 있어야 살아요. 한 집이나 옥집은 잡혀요.' }
  ];

  /* ===== 4단원 사활 기초 ===== */
  var EXS3 = enclose(7, [at(7, 2, 6), at(7, 3, 6), at(7, 4, 6)], 'b');
  var EXB3 = enclose(7, [at(7, 0, 6), at(7, 1, 6), at(7, 1, 5)], 'b');
  function vitalTask(R, key) {
    for (var t = 0; t < 100; t++) {
      var sh = shapeBoard(R, key, 'b'), n = sh.n, v = vitalOf(sh); if (v.length !== 1) continue;
      return { type: 'stone', q: '흑 차례예요. 흑돌을 놓아 두 집을 내고 살아요.', good: names(n, v), board: { pos: sh.p, marks: mk(n, sh.S, 'zone') },
        hint: ['칠한 빈 곳(' + SH[key].name + ')의 급소를 찾아요. 어디에 두어야 집이 둘로 나뉠까요?', { text: '반짝이는 점이 급소예요.', marks: mk(n, v, 'hint') }],
        why: function (s) { return { text: '그 점에 두면 집이 하나뿐이거나 백이 급소에 두어 잡을 수 있어요. 집을 둘로 나누는 점을 찾아요.', marks: mk(n, [s], 'bad') }; },
        ok: '급소에 두어 두 집이 생겼어요. 살았어요!' };
    }
    throw new Error('vital ' + key);
  }
  function killTask(R, key) {
    for (var t = 0; t < 100; t++) {
      var sh = shapeBoard(R, key, 'w'), n = sh.n, v = vitalOf(sh); if (v.length !== 1) continue;
      var good = sh.S.filter(function (m) { return deadAfter(sh, sh.p, m); });
      if (good.join() !== v.join()) continue;
      return { type: 'stone', q: '흑 차례예요. 흑돌을 놓아 백이 두 집을 내지 못하게 해요.', good: names(n, good), board: { pos: sh.p, marks: mk(n, sh.S, 'zone') },
        hint: ['백의 빈 곳(' + SH[key].name + ')에서 백이 두면 두 집이 되는 점은 어디인가요? 거기를 먼저 차지해요.', { text: '반짝이는 점이 급소예요.', marks: mk(n, good, 'hint') }],
        why: function (s) { return { text: '거기에 두면 백이 급소에 두어 두 집을 내요. 급소를 먼저 차지해요.', marks: mk(n, [s], 'bad') }; },
        ok: '급소를 차지했어요. 백은 두 집을 낼 수 없어요.' };
    }
    throw new Error('kill ' + key);
  }
  function lifePick(R, key) {
    var sh = shapeBoard(R, key, 'b'), n = sh.n, al = aliveW(sh);
    var want = { s3: false, b3: false, s4: true, b4: true, q4: false }[key];
    if (al !== want) throw new Error('사활 수읽기가 알려진 답과 다름 ' + key + ' ' + GO.str(sh.p, n));
    return { type: 'pick', q: '칠한 곳은 흑의 ' + SH[key].name + '이에요. 백이 먼저 두어도 흑은 살 수 있나요?', opts: ['살 수 있어요', '잡혀요'], ans: al ? '살 수 있어요' : '잡혀요', board: { pos: sh.p, marks: mk(n, sh.S, 'zone') },
      hint: ['백이 어디에 두어도 흑이 받아서 두 집을 낼 수 있는지 생각해 봐요.', '곧은 넷·굽은 넷은 살고, 곧은 셋·굽은 셋은 백이 급소에 두면 잡히고, 네모 넷은 누가 먼저 두어도 잡혀요.'] };
  }
  var EXS4 = enclose(7, [at(7, 1, 6), at(7, 2, 6), at(7, 3, 6), at(7, 4, 6)], 'b');
  var EXQ4 = enclose(7, [at(7, 2, 6), at(7, 3, 6), at(7, 2, 5), at(7, 3, 5)], 'b');
  var EXS4W = (function () { var p = EXS4.p.slice(); p[at(7, 2, 6)] = 'w'; return p; })();
  var u4 = [
    { id: 'm4three', title: '곧은 세 집의 급소', kind: 'deep',
      screens: [
        { t: 'say', text: '집 자리(둘러싼 빈 곳)가 한 줄로 세 칸이면 <b>곧은 세 집</b>이라고 해요. 집 자리가 넓을수록 두 집을 내기 쉬워요.', board: { pos: EXS3.p, marks: mk(7, EXS3.S, 'zone') } },
        { t: 'ex', text: '흑이 가운데에 두면?', board: { pos: EXS3.p },
          frames: [{ marks: mk(7, EXS3.S, 'zone'), cap: '빈 곳 세 칸' }, { put: [nm(EXS3.S[1], 7), 'b'], marks: mk(7, [EXS3.S[0], EXS3.S[2]], 'ok'), cap: '가운데에 두니 집이 둘로 나뉘었어요. 두 집으로 살아요!' }] },
        { t: 'ex', text: '백이 먼저 가운데에 두면?', board: { pos: EXS3.p },
          frames: [{ put: [nm(EXS3.S[1], 7), 'w'], cap: '백이 가운데를 차지하니 흑은 집을 둘로 나눌 수 없어요. 흑은 잡혀요.' }] },
        { t: 'say', text: '이렇게 <b>누가 먼저 두느냐로 삶과 죽음이 갈리는 점</b>을 <b>급소</b>라고 해요. 곧은 세 집의 급소는 <b>가운데</b>예요.', board: { pos: EXS3.p, marks: mk(7, [EXS3.S[1]], 'star') } },
        { t: 'do', task: { type: 'stone', q: '흑 차례예요. 흑돌을 놓아 두 집을 내고 살아 보세요.', good: names(7, vitalOf(EXS3)), board: { pos: EXS3.p, marks: mk(7, EXS3.S, 'zone') }, hint: ['세 칸 가운데 어디에 두어야 집이 둘로 나뉠까요?', { text: '반짝이는 점이에요.', marks: mk(7, vitalOf(EXS3), 'hint') }], ok: '급소에 두어 두 집이 생겼어요. 살았어요!' } }
      ],
      practice: { n: 5, gen: function (R) { return R.int(4) ? vitalTask(R, 's3') : lifePick(R, 's3'); } },
      sum: '<b>곧은 세 집</b>은 <b>가운데가 급소</b>예요. 흑이 두면 두 집으로 살고, 백이 두면 흑은 잡혀요.' },

    { id: 'm4bent', title: '굽은 세 집의 급소', kind: 'deep',
      screens: [
        { t: 'say', text: '세 칸이 ㄱ자처럼 꺾이면 <b>굽은 세 집</b>이에요. 급소는 <b>꺾인 곳(가운데 칸)</b>이에요.', board: { pos: EXB3.p, marks: J(mk(7, EXB3.S, 'zone'), mk(7, vitalOf(EXB3), 'star')) } },
        { t: 'ex', text: '흑이 꺾인 곳에 두면?', board: { pos: EXB3.p },
          frames: [{ marks: mk(7, EXB3.S, 'zone'), cap: '꺾인 빈 곳 세 칸' }, { put: [nm(vitalOf(EXB3)[0], 7), 'b'], cap: '꺾인 곳에 두니 집이 둘로 나뉘었어요. 살았어요!' }] },
        { t: 'do', task: { type: 'stone', q: '흑 차례예요. 흑돌을 놓아 두 집을 내고 살아 보세요.', good: names(7, vitalOf(EXB3)), board: { pos: EXB3.p, marks: mk(7, EXB3.S, 'zone') }, hint: ['세 칸이 꺾인 곳을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(7, vitalOf(EXB3), 'hint') }], ok: '급소에 두어 두 집이 생겼어요. 살았어요!' } }
      ],
      practice: { n: 5, gen: function (R) { return R.int(4) ? vitalTask(R, 'b3') : lifePick(R, 'b3'); } },
      sum: '<b>굽은 세 집</b>은 <b>꺾인 곳이 급소</b>예요. 먼저 차지하는 쪽이 삶과 죽음을 정해요.' },

    { id: 'm4kill', title: '급소를 빼앗아 잡기', kind: 'deep',
      screens: [
        { t: 'say', text: '거꾸로 상대의 집 자리가 세 칸이면 내가 <b>급소를 먼저 차지</b>해서 잡을 수 있어요. 상대 집 자리를 <b>좁히고</b> 급소를 빼앗는 것이 잡는 방법이에요.', board: { pos: enclose(7, [at(7, 2, 6), at(7, 3, 6), at(7, 4, 6)], 'w').p, marks: mk(7, [at(7, 3, 6)], 'star') } },
        { t: 'ex', text: '흑이 백의 급소를 차지해요.', board: { pos: enclose(7, [at(7, 2, 6), at(7, 3, 6), at(7, 4, 6)], 'w').p },
          frames: [{ put: ['d1', 'b'], cap: '가운데를 흑이 차지했어요. 백은 집을 둘로 나눌 수 없어요.' }] },
        { t: 'do', task: function (R) { return killTask(R, R.pick(['s3', 'b3'])); } }
      ],
      practice: { n: 6, gen: function (R) { return killTask(R, R.pick(['s3', 'b3'])); } },
      sum: '상대의 곧은 세 집·굽은 세 집은 <b>급소를 먼저 차지</b>하면 잡을 수 있어요.' },

    { id: 'm4four', title: '넷은 살고 네모는 죽어요', kind: 'deep',
      screens: [
        { t: 'say', text: '한 줄로 네 칸인 <b>곧은 네 집</b>은 백이 안에 어디 두어도 흑이 받아서 두 집을 낼 수 있어요. 그래서 <b>살아 있는 모양</b>이에요. ㄱ자로 꺾인 <b>굽은 네 집</b>도 살아 있어요.', board: { pos: EXS4.p, marks: mk(7, EXS4.S, 'zone') } },
        { t: 'ex', text: '백이 안에 두면 흑은 바로 옆을 받아요.', board: { pos: EXS4W },
          frames: [{ marks: mk(7, ['c1'], 'ring'), cap: '백이 안에 들어왔어요.' }, { put: ['d1', 'b'], cap: '흑이 옆에 받으니 백돌은 더 들어올 수 없어요. 흑은 살아 있어요.' }] },
        { t: 'say', text: '네 칸이 네모로 뭉친 <b>네모 네 집</b>은 달라요. 누가 먼저 두어도 집을 둘로 나눌 수 없어서 <b>죽은 모양</b>이에요.', board: { pos: EXQ4.p, marks: mk(7, EXQ4.S, 'zone') } },
        { t: 'do', task: { type: 'stone', q: '백이 흑의 곧은 네 집 안에 두었어요. 흑돌을 놓아 받아서 살아 보세요.', good: names(7, EXS4.S.filter(function (m) { return EXS4W[m] === '.' && liveAfter(EXS4, EXS4W, m); })), board: { pos: EXS4W, marks: mk(7, EXS4.S, 'zone') },
          hint: ['백돌 바로 옆 빈 점에 두면 집이 어떻게 나뉘는지 봐요.', { text: '반짝이는 점이에요.', marks: mk(7, EXS4.S.filter(function (m) { return EXS4W[m] === '.' && liveAfter(EXS4, EXS4W, m); }), 'hint') }], ok: '잘 받았어요. 흑은 살아 있어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        if (R.int(3) === 0) {
          for (var t = 0; t < 100; t++) {
            var key = R.pick(['s4', 'b4']), sh = shapeBoard(R, key, 'b'), n = sh.n, w = R.pick(sh.S), p = sh.p.slice(); p[w] = 'w';
            if (!legalPos(p, n)) continue;
            var good = sh.S.filter(function (m) { return p[m] === '.' && liveAfter(sh, p, m); }), empt = sh.S.filter(function (m) { return p[m] === '.'; });
            if (!good.length || good.length === empt.length) continue;
            return { type: 'stone', q: '백이 흑의 ' + SH[key].name + ' 안에 두었어요. 흑돌을 놓아 받아서 살아요.', good: names(n, good), board: { pos: p, marks: mk(n, sh.S, 'zone') },
              hint: ['남은 빈 곳이 둘로 나뉘려면 어디에 두어야 할까요?', { text: '반짝이는 점이에요.', marks: mk(n, good, 'hint') }],
              why: function (s) { return { text: '거기에 두면 백이 남은 곳의 급소에 두어 흑을 잡을 수 있어요.', marks: mk(n, [s], 'bad') }; }, ok: '잘 받았어요. 흑은 살아 있어요.' };
          }
          throw new Error('four');
        }
        return lifePick(R, R.pick(['s4', 'b4', 'q4', 's3', 'b3']));
      } },
      sum: '<b>곧은 네 집·굽은 네 집</b>은 살아 있고, <b>네모 네 집</b>은 누가 먼저 두어도 죽은 모양이에요.' },

    { id: 'm4vital', title: '급소 찾기 연습', kind: 'deep',
      screens: [
        { t: 'say', text: '살리는 문제는 <b>내 집 자리의 급소</b>, 잡는 문제는 <b>상대 집 자리의 급소</b>를 찾아요. 급소는 같은 점이에요!', board: { pos: EXB3.p, marks: J(mk(7, EXB3.S, 'zone'), mk(7, vitalOf(EXB3), 'star')) } },
        { t: 'do', task: function (R) { return R.int(2) ? vitalTask(R, R.pick(['s3', 'b3'])) : killTask(R, R.pick(['s3', 'b3'])); } }
      ],
      practice: { n: 6, gen: function (R) { return R.int(2) ? vitalTask(R, R.pick(['s3', 'b3'])) : killTask(R, R.pick(['s3', 'b3'])); } },
      sum: '살리기도 잡기도 <b>급소</b>가 먼저예요. 곧은 세 집은 가운데, 굽은 세 집은 꺾인 곳이에요.' }
  ];

  /* ===== 5단원 세키 (소개) ===== */
  var SEKI = 'ox.ox../ox.ox../oxxox../oooxx../......./......./.......';
  var SK = { p: GO.parse(SEKI), n: 7, a: [at(7, 2, 0), at(7, 2, 1)], bg: at(7, 1, 0), wg: at(7, 3, 0) };
  function sekiBoard(R) {
    var n = nOf(R), k = R.int(8), p = GO.empty(n);
    SK.p.forEach(function (c, i) { if (c === '.') return; var x = i % 7, y = (i - x) / 7; p[GO.xpt(at(n, x, y), n, k)] = c; });
    function m(i) { var x = i % 7, y = (i - x) / 7; return GO.xpt(at(n, x, y), n, k); }
    return { p: p, n: n, a: SK.a.map(m), bg: m(SK.bg), wg: m(SK.wg) };
  }
  /* c가 공배 a에 두면: 자기 덩어리가 단수가 되고, 상대가 바로 따내는가 */
  function sekiFill(s, a, c) {
    var r = GO.play(s.p, s.n, a, c); if (r.err) return '놓을 수 없어요';
    var g = c === 'b' ? s.bg : s.wg, L = GO.libs(r.p, s.n, g); if (L.length !== 1) return '?';
    var r2 = GO.play(r.p, s.n, L[0], GO.other(c)); return !r2.err && r2.p[g] === '.' ? '내 덩어리가 단수가 되어 잡혀요' : '?';
  }
  var SKA = sekiFill(SK, SK.a[0], 'b');
  var u5 = [
    { id: 'm4seki', title: '세키 — 함께 사는 모양', kind: 'easy', noExam: true,
      screens: [
        { t: 'say', text: '흑 덩어리와 백 덩어리가 맞붙어 있어요. 둘 다 집이 없고, 활로는 가운데 빈 점 <b>두 개를 함께</b> 쓰고 있어요.', board: { pos: SEKI, marks: J(mk(7, SK.a, 'lib'), mk(7, [SK.bg, SK.wg], 'ring')) } },
        { t: 'ex', text: '흑이 먼저 빈 점에 두면 어떻게 될까요?', board: { pos: SEKI },
          frames: [{ put: [nm(SK.a[0], 7), 'b'], marks: mk(7, [SK.a[1]], 'lib'), cap: '흑 덩어리의 활로가 1개(단수)가 되었어요.' }, { put: [nm(SK.a[1], 7), 'w'], cap: '백이 두어 흑 덩어리를 따냈어요. 먼저 둔 쪽이 손해예요!' }] },
        { t: 'say', text: '백이 먼저 두어도 똑같이 백이 잡혀요. 그래서 둘 다 빈 점에 두지 않고, 흑도 백도 <b>함께 살아</b> 있어요. 이것을 <b>세키</b>라고 해요. 세키의 빈 점은 <b>누구의 집도 아니에요</b>.', board: { pos: SEKI, marks: mk(7, SK.a, 'x') } },
        { t: 'do', task: { type: 'pick', q: '흑이 파란 점에 먼저 두면 어떻게 될까요?', opts: ['백 덩어리를 따내요', '내 덩어리가 단수가 되어 잡혀요', '두 집이 생겨요'], ans: SKA, board: { pos: SEKI, marks: mk(7, [SK.a[0]], 'lib') }, hint: ['흑이 두면 흑 덩어리의 활로는 몇 개가 남나요?'] } }
      ],
      practice: { n: 5, gen: function (R) {
        var s = sekiBoard(R), n = s.n, k = R.int(3);
        if (k === 0) { var c = R.pick(['b', 'w']), a = R.pick(s.a), ans = sekiFill(s, a, c);
          if (ans === '?') throw new Error('seki');
          return { type: 'pick', q: CN(c) + jo(CN(c), '이').slice(CN(c).length) + ' 별 점에 먼저 두면 ' + CN(c) + ' 덩어리는 어떻게 될까요?', opts: ['상대 덩어리를 따내요', '내 덩어리가 단수가 되어 잡혀요', '두 집이 생겨요'], ans: ans, board: { pos: s.p, marks: J(mk(n, [a], 'star'), mk(n, [s.bg, s.wg], 'ring')) },
            hint: ['별 점에 두면 ' + CN(c) + ' 덩어리의 활로가 몇 개 남는지 세어 봐요.'] }; }
        if (k === 1) { var rg = GO.regions(s.p, n).filter(function (r) { return r.pts.indexOf(s.a[0]) >= 0; })[0];
          return { type: 'pick', q: '파란 빈 점 두 개는 누구의 집인가요?', opts: ['흑의 집', '백의 집', '누구의 집도 아니에요'], ans: rg.by ? CN(rg.by) + '의 집' : '누구의 집도 아니에요', board: { pos: s.p, marks: mk(n, s.a, 'lib') }, hint: ['빈 점이 흑돌과 백돌에 모두 닿아 있나요?'] }; }
        return { type: 'pick', q: '흑 덩어리와 백 덩어리가 빈 점 두 개를 함께 쓰며, 누구도 먼저 둘 수 없어 함께 사는 모양을 무엇이라고 하나요?', opts: ['세키', '옥집', '단수', '급소'], ans: '세키', board: { pos: s.p, marks: mk(n, s.a, 'lib') }, hint: ['함께 사는 모양이에요.'] };
      } },
      sum: '<b>세키</b>는 집 없는 두 덩어리가 빈 점을 함께 쓰며, 먼저 두는 쪽이 잡혀서 <b>둘 다 살아 있는</b> 모양이에요. 세키의 빈 점은 누구의 집도 아니에요.' }
  ];

  window.MADANG = { id: 'm4', no: 4, title: '집과 삶과 죽음', rank: '열매', examN: 15,
    units: [{ title: '집', lessons: u1 }, { title: '두 집과 한 집', lessons: u2 }, { title: '옥집', lessons: u3 }, { title: '사활 기초', lessons: u4 }, { title: '세키 맛보기', lessons: u5 }] };
})();
