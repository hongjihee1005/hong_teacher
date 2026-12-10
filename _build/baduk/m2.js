/* 바둑 학습관 2마당 · 둘 수 없는 곳과 패 (13걸음) — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 연습 문제는 gen(R)이 할 때마다 새로 만들고, 답은 규칙(go.js)으로 계산함(check.js가 여러 번 만들어 점검).
   걸음 id는 다른 마당과 겹치지 않게 m2로 시작. */
(function () {
  'use strict';
  var GO = window.GO, jo = GO.jo;

  /* ---------- 도우미 ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  function at(n, x, y) { return y * n + x; }
  function nOf(R) { return R.pick([5, 7, 7]); }
  function empties(p) { var o = []; p.forEach(function (c, i) { if (c === '.') o.push(i); }); return o; }
  /* 모든 덩어리의 활로가 2개 이상인지(skip 점이 든 덩어리는 빼고) */
  function othersSafe(p, n, skip) { var sk = {}; (skip || []).forEach(function (i) { sk[i] = 1; }); return GO.groups(p, n).every(function (g) { return g.st.some(function (i) { return sk[i]; }) || g.lib.length >= 2; }); }
  function sprinkle(R, p, n, c, k, keep) {
    for (var t = 0, m = 0; m < k && t < 60; t++) { var i = R.int(n * n); if (p[i] !== '.' || (keep && keep.indexOf(i) >= 0)) continue; p[i] = c; if (!othersSafe(p, n, [])) { p[i] = '.'; continue; } m++; }
  }
  /* 흑이 그 점에 놓으면: 'occ' | 'suicide' | 'ko' | 'cap'(따냄) | 'ok' */
  function what(p, n, i, c, ko) { var r = GO.play(p, n, i, c || 'b', ko); return r.err ? r.err : r.cap.length ? 'cap' : 'ok'; }
  function noPts(p, n) { return empties(p).filter(function (i) { return what(p, n, i) === 'suicide'; }); }
  /* 손으로 그린 작은 모양(7줄 판 글)을 k(0~7) 방향으로 돌려 씀 → 점 번호도 같이 옮김 */
  function turn(rows, k, pts) { var p = GO.parse(rows), n = GO.sizeOf(p); return { p: GO.xform(p, n, k), n: n, pt: (pts || []).map(function (i) { return GO.xpt(i, n, k); }) }; }

  /* ===== 1단원 둘 수 없는 곳 ===== */
  /* 백돌로 둘러싼 빈 점(눈) 1~2개 + 흩은 돌 → 흑이 둘 수 없는 점이 있는 국면 */
  function eyeBoard(R) {
    for (var t = 0; t < 400; t++) {
      var n = nOf(R), p = GO.empty(n), k = 1 + R.int(n === 5 ? 1 : 2), eyes = [];
      for (var e = 0; e < k; e++) { var i = R.int(n * n); if (p[i] !== '.' || GO.nb(i, n).some(function (j) { return p[j] !== '.' || eyes.indexOf(j) >= 0; })) continue; GO.nb(i, n).forEach(function (j) { p[j] = 'w'; }); eyes.push(i); }
      if (!eyes.length) continue;
      sprinkle(R, p, n, 'b', R.int(3), eyes); sprinkle(R, p, n, 'w', R.int(2), eyes);
      if (!othersSafe(p, n, [])) continue;
      var no = noPts(p, n); if (!no.length || no.length > 3) continue;
      return { p: p, n: n, no: no };
    }
    throw new Error('eyeBoard');
  }
  /* 흑 덩어리 하나가 백에 둘러싸여 마지막 활로에 이어 놓아도 숨 쉴 곳이 없음 */
  function selfAtari(R) {
    for (var t = 0; t < 600; t++) {
      var n = nOf(R), p = GO.empty(n), st = [R.int(n * n)]; p[st[0]] = 'b';
      if (R.int(2)) { var c = GO.nb(st[0], n).filter(function (j) { return p[j] === '.'; }); if (c.length) { var j = R.pick(c); p[j] = 'b'; st.push(j); } }
      var L = GO.libs(p, n, st[0]); if (L.length < 2) continue;
      var last = R.pick(L);
      L.forEach(function (j) { if (j !== last) p[j] = 'w'; });
      GO.nb(last, n).forEach(function (j) { if (p[j] === '.') p[j] = 'w'; });
      if (!othersSafe(p, n, st)) continue;
      if (what(p, n, last) !== 'suicide') continue;
      return { p: p, n: n, st: GO.group(p, n, st[0]), last: last };
    }
    throw new Error('selfAtari');
  }
  /* 사방이 백돌인 빈 점인데, 이웃한 백 덩어리가 단수라서 흑이 놓으면 따냄 */
  function capEye(R) {
    for (var t = 0; t < 800; t++) {
      var n = nOf(R), p = GO.empty(n), x = R.int(n * n);
      GO.nb(x, n).forEach(function (j) { p[j] = 'w'; });
      var vict = R.pick(GO.nb(x, n));
      if (R.int(2)) { var ex = GO.nb(vict, n).filter(function (j) { return p[j] === '.' && j !== x && GO.nb(j, n).indexOf(x) < 0; }); if (ex.length) p[R.pick(ex)] = 'w'; }
      GO.libs(p, n, vict).forEach(function (j) { if (j !== x) p[j] = 'b'; });
      if (GO.libs(p, n, vict).length !== 1) continue;
      if (!othersSafe(p, n, GO.group(p, n, vict))) continue;
      var r = GO.play(p, n, x, 'b'); if (r.err || !r.cap.length || r.ko >= 0) continue;
      return { p: p, n: n, x: x, cap: r.cap };
    }
    throw new Error('capEye');
  }
  var WHY3 = { ok: '놓을 수 있어요', cap: '따낼 수 있어서 놓을 수 있어요', suicide: '숨 쉴 곳이 없어서 놓을 수 없어요' };

  var EYE7 = '......./......./...w.../..w.w../...w.../......./.......';
  var u1 = [
    { id: 'm2nopt', title: '숨 쉴 곳이 없는 점', kind: 'one',
      screens: [
        { t: 'say', text: '백돌 네 개가 빈 점 하나를 사방에서 둘러쌌어요. 흑이 가운데에 놓으면 그 흑돌은 <b>활로가 하나도 없어요</b>.', board: { pos: EYE7, marks: { d4: 'x' } } },
        { t: 'say', text: '활로가 없는 점에는 돌을 놓을 수 없어요. 이런 곳을 <b>착수 금지</b>(돌을 놓을 수 없는 곳)라고 해요. 스스로 숨을 막는 수라서 <b>자충</b>이라고도 해요.', board: { pos: EYE7, marks: { d4: 'x' } } },
        { t: 'ex', text: '가장자리와 귀퉁이는 더 적은 돌로 막혀요.', board: { pos: '......./......./......./......./......./w....../.w.....' },
          frames: [{ marks: { a1: 'x' }, cap: '귀퉁이: 백돌 두 개로 막혀서 흑은 a1에 놓을 수 없어요.' }, { pos: '......./......./......./w....../.w...../w....../.......', marks: { a3: 'x' }, cap: '가장자리: 백돌 세 개로 막혀요.' }] },
        { t: 'do', task: { type: 'click', q: '흑이 돌을 놓을 수 없는 점을 모두 눌러 보세요.', ans: ['d4', 'a1'], all: true, board: { pos: '......./......./...w.../..w.w../...w.../w....../.w.....' },
          hint: ['사방(이웃한 점)이 모두 백돌로 막힌 빈 점을 찾아요.', { text: '두 곳이에요.', marks: { d4: 'hint', a1: 'hint' } }],
          why: function (s) { var p = GO.parse('......./......./...w.../..w.w../...w.../w....../.w.....'), i = GO.idx(s, 7); return p[i] !== '.' ? { text: '돌이 없는 빈 점을 눌러요.' } : { text: '그 점에는 이웃한 빈 점(활로)이 있어서 놓을 수 있어요.', marks: J(mk(7, [i], 'bad'), mk(7, GO.nb(i, 7).filter(function (j) { return p[j] === '.'; }), 'lib')) }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var b = eyeBoard(R), n = b.n, p = b.p;
        return { type: 'click', q: '흑이 돌을 놓을 수 없는 점을 모두 눌러요.', ans: names(n, b.no), all: true, board: { pos: p },
          hint: ['이웃한 점이 모두 백돌로 막힌 빈 점을 찾아요. 가장자리·귀퉁이도 살펴요.', { text: '반짝이는 곳이에요.', marks: mk(n, b.no, 'hint') }],
          why: function (s) { var i = GO.idx(s, n); return p[i] !== '.' ? { text: '돌이 없는 빈 점을 눌러요.' } : { text: '그 점에 놓으면 활로가 있어서 놓을 수 있어요.', marks: J(mk(n, [i], 'bad'), mk(n, GO.nb(i, n).filter(function (j) { return p[j] === '.'; }), 'lib')) }; } };
      } },
      sum: '사방이 상대 돌로 막혀 <b>활로가 하나도 없는 점</b>에는 돌을 놓을 수 없어요(<b>착수 금지</b>).' },

    { id: 'm2nogrp', title: '이어 놓아도 숨 쉴 곳이 없으면', kind: 'one',
      screens: [
        { t: 'say', text: '내 돌에 이어 놓을 때는 <b>이어진 덩어리 전체</b>의 활로를 세어요. 이어 놓아도 덩어리의 활로가 하나도 없으면 놓을 수 없어요.', board: { pos: '......./......./..w..../.wbw.../.w.w.../..w..../.......', marks: { c3: 'x' } } },
        { t: 'ex', text: '흑돌 아래 빈 점을 살펴봐요.', board: { pos: '......./......./..w..../.wbw.../.w.w.../..w..../.......' },
          frames: [{ marks: mk(7, ['c3'], 'lib'), cap: '흑돌의 활로는 아래 점 하나뿐이에요.' }, { marks: { c3: 'x' }, cap: '여기에 이어 놓으면 두 흑돌 모두 숨 쉴 곳이 없어요. 그래서 놓을 수 없어요.' }] },
        { t: 'do', task: { type: 'pick', q: '흑이 별 점에 돌을 놓을 수 있나요?', opts: [WHY3.ok, WHY3.cap, WHY3.suicide], ans: WHY3.suicide, board: { pos: '......./......./..w..../.wbw.../.w.w.../..w..../.......', marks: { c3: 'star' } },
          hint: ['별 점에 놓으면 위의 흑돌과 이어져요. 이어진 두 흑돌의 활로를 세어 봐요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = selfAtari(R), n = s.n;
        if (R.int(2)) return { type: 'pick', q: '흑이 별 점에 돌을 놓을 수 있나요?', opts: [WHY3.ok, WHY3.cap, WHY3.suicide], ans: WHY3.suicide, board: { pos: s.p, marks: mk(n, [s.last], 'star') },
          hint: ['별 점에 놓으면 이웃한 흑돌과 이어져요. 덩어리 전체의 활로를 세어 봐요.', { text: '이어진 뒤에도 빈 이웃 점이 하나도 없어요.', marks: mk(n, s.st, 'ring') }] };
        var no = noPts(s.p, n);
        return { type: 'click', q: '흑이 돌을 놓을 수 없는 점을 하나 눌러요.', ans: names(n, no), board: { pos: s.p },
          hint: ['놓았을 때 그 돌(이어진 덩어리)의 활로가 하나도 없는 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, no, 'hint') }],
          why: function (x) { var i = GO.idx(x, n); return s.p[i] !== '.' ? { text: '빈 점을 눌러요.' } : { text: '그 점에 놓으면 ' + (what(s.p, n, i) === 'cap' ? '백돌을 따내서 놓을 수 있어요.' : '활로가 남아서 놓을 수 있어요.'), marks: mk(n, [i], 'bad') }; } };
      } },
      sum: '이어 놓을 때는 <b>덩어리 전체의 활로</b>를 세요. 그래도 활로가 없으면 놓을 수 없어요.' },

    { id: 'm2capok', title: '따내면 놓을 수 있어요', kind: 'one',
      screens: [
        { t: 'say', text: '사방이 막힌 점이라도 <b>그 수로 상대 돌을 따낼 수 있으면</b> 놓을 수 있어요. 따낸 돌이 빠지면서 숨 쉴 곳이 생기기 때문이에요.', board: { pos: '...b.../..bwb../..bwb../..w.w../...w.../......./.......', marks: { d4: 'star' } } },
        { t: 'ex', text: '흑이 별 점에 놓아 봐요.', board: { pos: '...b.../..bwb../..bwb../..w.w../...w.../......./.......' },
          frames: [{ marks: mk(7, ['d4'], 'lib'), cap: '위쪽 백돌 두 개는 활로가 이 점 하나뿐이에요(단수).' }, { put: ['d4', 'b'], cap: '흑이 놓으면서 백돌 두 개를 따냈어요. 빈 곳이 생겨 흑돌도 숨을 쉬어요.' }] },
        { t: 'do', task: { type: 'stone', q: '사방이 백돌로 막힌 점이에요. 흑돌을 놓아 백돌을 따내 보세요.', good: ['d4'], board: { pos: '......./......./...w.../..w.w../..bwb../..bwb../...b...' },
          hint: ['백돌 가운데 활로가 하나뿐인 돌을 찾아요.', { text: '그 백돌의 마지막 활로가 바로 막힌 점이에요.', marks: { d4: 'lib' } }], why: function () { return { text: '단수에 걸린 백돌의 마지막 활로에 놓아요. 따낼 수 있으면 막힌 점에도 놓을 수 있어요.', marks: { d4: 'lib' } }; }, ok: '백돌 2개를 따냈어요!' } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = capEye(R), n = s.n;
        return { type: 'stone', q: '흑돌을 놓아 백돌을 따내요. (사방이 막힌 점이어도 따낼 수 있으면 놓을 수 있어요)', good: [nm(s.x, n)], board: { pos: s.p },
          hint: ['백돌마다 활로를 세어 봐요. 단수인 백돌이 있어요.', { text: '파란 점이 그 백돌의 마지막 활로예요.', marks: mk(n, [s.x], 'lib') }],
          why: function (x) { return { text: '그 점으로는 백돌을 따낼 수 없어요. 단수인 백돌의 마지막 활로를 찾아요.', marks: mk(n, [GO.idx(x, n)], 'bad') }; },
          ok: '백돌 ' + s.cap.length + '개를 따냈어요!', okMarks: mk(n, s.cap, 'x') };
      } },
      sum: '사방이 막힌 점이라도 <b>상대 돌을 따낼 수 있으면</b> 놓을 수 있어요.' },

    { id: 'm2canplay', title: '놓을 수 있을까? 연습', kind: 'deep',
      screens: [
        { t: 'say', text: '빈 점에 돌을 놓기 전에 차례대로 생각해요. ① 놓은 돌(이어진 덩어리)에 활로가 있나요? 있으면 놓을 수 있어요. ② 없다면 그 수로 상대 돌을 따내나요? 따내면 놓을 수 있어요. ③ 둘 다 아니면 놓을 수 없어요.', board: { pos: '......./......./...w.../..w.w../...w.../......./.......' } },
        { t: 'do', task: { type: 'pick', q: '흑이 별 점에 돌을 놓을 수 있나요?', opts: [WHY3.ok, WHY3.cap, WHY3.suicide], ans: WHY3.cap, board: { pos: '......./..b..../.bwb.../.w.w.../..w..../......./.......', marks: { c4: 'star' } },
          hint: ['별 점의 이웃은 모두 백돌이에요. 그 백돌 가운데 단수인 돌이 있나요?'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var k = R.int(3), b, n, p, x;
        if (k === 0) { b = eyeBoard(R); n = b.n; p = b.p; x = R.pick(b.no); }
        else if (k === 1) { b = capEye(R); n = b.n; p = b.p; x = b.x; }
        else { b = eyeBoard(R); n = b.n; p = b.p; var ok = empties(p).filter(function (i) { return what(p, n, i) === 'ok' && GO.nb(i, n).some(function (j) { return p[j] !== '.'; }); }); if (!ok.length) return this.gen(R); x = R.pick(ok); }
        var a = WHY3[what(p, n, x)];
        return { type: 'pick', q: '흑이 별 점에 돌을 놓을 수 있나요?', opts: [WHY3.ok, WHY3.cap, WHY3.suicide], ans: a, board: { pos: p, marks: mk(n, [x], 'star') },
          hint: ['① 놓은 돌에 활로가 있나요? ② 없다면 상대 돌을 따내나요?', { text: '별 점의 이웃 점을 살펴봐요.', marks: mk(n, GO.nb(x, n), 'ring') }] };
      } },
      sum: '활로가 있으면 놓을 수 있고, 활로가 없어도 <b>따낼 수 있으면</b> 놓을 수 있어요. 둘 다 아니면 착수 금지예요.' }
  ];

  /* ===== 2단원 패 ===== */
  /* 기본 패 모양(7줄): 흑 c6 b5 c4, 백 d6 e5 d4, 백 c5(흑 입 안) → 흑이 d5에 놓아 따내면 패 */
  var KO0 = '......./..bw.../.bw.w../..bw.../......./......./.......';
  var KOX = at(7, 3, 2), KOIN = at(7, 2, 2);
  function koShape(R, swap) { /* swap: 백이 방금 따낸 모양(흑 차례, 패 점 = KOIN) */
    var k = R.int(8), rows = KO0;
    if (swap) rows = '......./..wb.../.w.wb../..wb.../......./......./.......';
    var s = turn(rows, k, [KOX, KOIN]);
    return { p: s.p, n: s.n, x: s.pt[0], inn: s.pt[1] };
  }
  /* 다른 곳에 단수에 걸린 백돌(흑이 따낼 수 있음)을 하나 더함 */
  function addAtari(R, p, n, avoid) {
    for (var t = 0; t < 300; t++) {
      var q = p.slice(), v = R.int(n * n); if (q[v] !== '.' || avoid.some(function (a) { return Math.abs(a % n - v % n) + Math.abs(Math.floor(a / n) - Math.floor(v / n)) < 3; })) continue;
      q[v] = 'w'; var L = GO.libs(q, n, v); if (L.length < 2) continue;
      var last = R.pick(L); L.forEach(function (j) { if (j !== last) q[j] = 'b'; });
      if (!othersSafe(q, n, [v].concat(avoid))) continue;
      var r = GO.play(q, n, last, 'b'); if (r.err || r.cap.length !== 1) continue;
      return { p: q, last: last, v: v };
    }
    return null;
  }
  var u2 = [
    { id: 'm2ko', title: '패 — 서로 따내는 모양', kind: 'one',
      screens: [
        { t: 'say', text: '흑과 백이 한 점씩 서로 따낼 수 있는 모양이 있어요. 흑이 별 점에 놓으면 백 한 점을 따내요.', board: { pos: KO0, marks: { d5: 'star' } } },
        { t: 'ex', text: '흑이 따낸 다음을 살펴봐요.', board: { pos: KO0 },
          frames: [{ marks: mk(7, ['d5'], 'lib'), cap: '백 c5는 활로가 하나뿐이에요.' }, { put: ['d5', 'b'], cap: '흑이 백 한 점을 따냈어요.' }, { marks: J({ c5: 'x' }, mk(7, ['c5'], 'lib')), cap: '그런데 이번엔 흑 d5가 단수예요. 백이 c5에 놓으면 곧바로 되따낼 수 있을 것 같아요.' }, { cap: '이렇게 하면 끝없이 서로 따내기만 해요. 그래서 바로 되따내는 것은 <b>금지</b>예요. 이런 모양을 <b>패</b>라고 해요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 백 한 점을 따내 보세요. (이 모양이 패예요)', good: ['d5'], board: { pos: KO0 }, hint: ['흑돌에 둘러싸인 백 한 점의 활로를 찾아요.', { text: '파란 점이 마지막 활로예요.', marks: { d5: 'lib' } }], why: function () { return { text: '백 c5의 마지막 활로에 놓아요.', marks: { d5: 'lib' } }; }, ok: '백돌 1개를 따냈어요! 이제 백은 바로 되따낼 수 없어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = koShape(R, false), n = s.n, r = GO.play(s.p, n, s.x, 'b');
        if (R.int(2)) return { type: 'stone', q: '흑돌을 놓아 백 한 점을 따내요.', good: [nm(s.x, n)], board: { pos: s.p },
          hint: ['흑돌 세 개에 둘러싸인 백 한 점을 찾아요.', { text: '파란 점이 마지막 활로예요.', marks: mk(n, [s.x], 'lib') }], why: function (x) { return { text: '흑돌에 둘러싸인 백 한 점의 마지막 활로에 놓아요.', marks: mk(n, [GO.idx(x, n)], 'bad') }; }, ok: '백돌 1개를 따냈어요! 이 모양이 패예요.' };
        var wait = R.int(2), q = r.p, extra = '';
        if (wait) { var e = GO.empty(n); q = q.slice(); var ok = 0; for (var t = 0; t < 80 && ok < 2; t++) { var i = R.int(n * n), c = ok ? 'b' : 'w'; if (q[i] !== '.' || Math.abs(i % n - s.x % n) + Math.abs(Math.floor(i / n) - Math.floor(s.x / n)) < 3) continue; q[i] = c; if (!othersSafe(q, n, [s.x])) { q[i] = '.'; continue; } ok++; } extra = ' 그 뒤 백이 다른 곳에 한 번, 흑도 다른 곳에 한 번 두었어요.'; if (ok < 2) return this.gen(R); }
        var can = !GO.play(q, n, s.inn, 'w', wait ? -1 : r.ko).err;
        return { type: 'pick', q: '흑이 패에서 백 한 점을 따냈어요.' + extra + ' 지금 백이 별 점에 놓아 되따낼 수 있나요?', opts: ['바로는 되따낼 수 없어요', '되따낼 수 있어요'], ans: can ? '되따낼 수 있어요' : '바로는 되따낼 수 없어요', board: { pos: q, marks: mk(n, [s.inn], 'star') },
          hint: ['패에서는 상대가 따낸 <b>바로 다음</b>에 되따낼 수 없어요.', '다른 곳에 한 수씩 둔 뒤라면 되따낼 수 있어요.'] };
      } },
      sum: '한 점씩 서로 따낼 수 있는 모양이 <b>패</b>예요. 상대가 패를 따내면 <b>바로 되따낼 수 없어요</b>.' },

    { id: 'm2koban', title: '패를 바로 되따내지 않기', kind: 'one',
      screens: [
        { t: 'say', text: '이번엔 백이 방금 패에서 흑 한 점을 따냈어요. 별 점에 놓으면 백 한 점을 따낼 수 있을 것 같지만, <b>바로 되따내기</b>라서 지금은 놓을 수 없어요.', board: { pos: '......./..wb.../.w.wb../..wb.../......./......./.......', marks: { c5: 'x' } } },
        { t: 'say', text: '하지만 판의 다른 곳에서 백돌을 따내는 것은 괜찮아요. 금지된 것은 패를 바로 되따내는 것 하나뿐이에요.', board: { pos: '......./..wb.../.w.wb../..wb.../......./......./.......' } },
        { t: 'do', task: { type: 'stone', ko: 'c5', q: '백이 방금 패에서 따냈어요. 흑돌을 놓아 <b>다른 곳의</b> 백돌을 따내 보세요.', good: ['e2'], board: { pos: '......./..wb.../.w.wb../..wb.../......./......./...bwb.' },
          hint: ['패 자리(c5)는 지금 놓을 수 없어요. 다른 곳에 단수인 백돌이 있어요.', { text: '아래쪽 백돌의 마지막 활로예요.', marks: { e2: 'lib' } }],
          why: function (s) { return s === 'c5' ? { text: '패라서 바로 되따낼 수 없어요. 다른 곳의 백돌을 따내요.', marks: { c5: 'x' } } : { text: '그 점으로는 백돌을 따낼 수 없어요.', marks: J(mk(7, [GO.idx(s, 7)], 'bad'), { e2: 'lib' }) }; }, ok: '백돌 1개를 따냈어요!' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 50; t++) {
          var s = koShape(R, true), n = s.n, a = addAtari(R, s.p, n, [s.x, s.inn]); if (!a) continue;
          if (GO.play(a.p, n, s.inn, 'b', s.inn).err !== 'ko') continue;
          if (R.int(3) === 0) return { type: 'click', q: '백이 방금 패에서 흑 한 점을 따냈어요. 흑이 <b>지금 바로</b> 놓을 수 없는 패 자리를 눌러요.', ans: [nm(s.inn, n)], board: { pos: a.p },
            hint: ['백돌에 둘러싸인 빈 점 가운데, 놓으면 백 한 점을 되따내는 곳이에요.', { text: '반짝이는 점이에요.', marks: mk(n, [s.inn], 'hint') }], why: function (x) { return { text: '그 점이 아니에요. 방금 흑돌이 따내진 자리를 찾아요.', marks: mk(n, [GO.idx(x, n)], 'bad') }; } };
          return { type: 'stone', ko: nm(s.inn, n), q: '백이 방금 패에서 따냈어요. 흑돌을 놓아 <b>다른 곳의</b> 백돌을 따내요.', good: [nm(a.last, n)], board: { pos: a.p },
            hint: ['패 자리는 지금 놓을 수 없어요. 다른 곳에 단수인 백돌을 찾아요.', { text: '파란 점이 그 백돌의 마지막 활로예요.', marks: mk(n, [a.last], 'lib') }],
            why: function (x) { var i = GO.idx(x, n); return i === s.inn ? { text: '패라서 바로 되따낼 수 없어요. 다른 곳의 백돌을 따내요.', marks: mk(n, [i], 'x') } : { text: '그 점으로는 백돌을 따낼 수 없어요.', marks: mk(n, [i], 'bad') }; }, ok: '백돌 1개를 따냈어요!' };
        }
        throw new Error('koban');
      } },
      sum: '상대가 패를 따낸 <b>바로 다음</b>에는 그 패를 되따낼 수 없어요. 판의 다른 곳에는 둘 수 있어요.' },

    { id: 'm2threat', title: '팻감 맛보기', kind: 'deep',
      screens: [
        { t: 'say', text: '패를 다시 따내고 싶으면 먼저 <b>다른 곳에 한 번</b> 둬야 해요. 이때 상대가 꼭 받아야 하는 수(예: 단수)를 두면 좋아요. 이런 수를 <b>팻감</b>이라고 해요.', board: { pos: '......./..wb.../.w.wb../..wb.../......./......./...bw..' } },
        { t: 'ex', text: '팻감을 쓰고 패를 되따내는 차례를 봐요.', board: { pos: '......./..wb.../.w.wb../..wb.../......./......./...bw..' },
          frames: [{ marks: { c5: 'x' }, cap: '백이 방금 패를 따냈어요. 흑은 c5에 바로 놓을 수 없어요.' }, { put: ['f1', 'b'], cap: '흑이 다른 곳에서 단수를 쳤어요(팻감). 백 e1이 단수예요.' }, { put: ['e2', 'w'], cap: '백은 따내지지 않으려고 이어서 받았어요.' }, { put: ['c5', 'b'], cap: '이제 흑이 패를 되따낼 수 있어요!' }] },
        { t: 'do', task: function () { return threatTask(GO.parse('......./..wb.../.w.wb../..wb.../......./......./...bw..'), 7, GO.idx('c5', 7), GO.idx('d5', 7)); } }
      ],
      practice: { n: 5, gen: function (R) {
        for (var t = 0; t < 200; t++) {
          var s = koShape(R, true), n = s.n, p = s.p.slice(), v = R.int(n * n);
          if (p[v] !== '.' || Math.abs(s.inn % n - v % n) + Math.abs(Math.floor(s.inn / n) - Math.floor(v / n)) < 3) continue;
          p[v] = 'w'; var L = GO.libs(p, n, v); if (L.length < 3) continue;
          var keep = R.shuffle(L).slice(0, 2); L.forEach(function (j) { if (keep.indexOf(j) < 0) p[j] = 'b'; });
          if (!othersSafe(p, n, [s.x])) continue;
          var T = threatTask(p, n, s.inn, s.x); if (!T.good(p, s.inn).length) continue;
          var ok = true; T.good(p, s.inn).forEach(function (m) { var q = GO.play(p, n, GO.idx(m, n), 'b', s.inn).p, w = T.reply(q, -1, GO.idx(m, n)); if (w < 0) { ok = false; return; } var q2 = GO.play(q, n, w, 'w'); if (q2.err || GO.play(q2.p, n, s.inn, 'b', q2.ko).err) ok = false; });
          if (ok) return T;
        }
        throw new Error('threat');
      } },
      sum: '패를 되따내려면 먼저 상대가 꼭 받아야 하는 곳(<b>팻감</b>)에 두고, 상대가 받으면 그때 패를 따내요.' }
  ];
  /* 팻감 문제(line): 패가 막혀 있으면 단수를 치는 수(팻감) → 백이 받음 → 흑이 패를 되따냄 */
  function threatTask(p0, n, inn, wst) {
    function threats(p) {
      return GO.legal(p, n, 'b', inn).filter(function (m) {
        var r = GO.play(p, n, m, 'b', inn); if (r.cap.length || GO.libs(r.p, n, m).length < 2) return false;
        return GO.nb(m, n).some(function (j) { return r.p[j] === 'w' && GO.group(r.p, n, j).indexOf(wst) < 0 && GO.libs(r.p, n, j).length === 1; });
      });
    }
    return { type: 'line', ko: nm(inn, n), q: '백이 방금 패를 따냈어요. 팻감(백이 꼭 받아야 하는 단수)을 먼저 쓰고, 백이 받으면 패를 되따내 보세요.', board: { pos: p0 },
      good: function (p, ko) { return ko === inn ? names(n, threats(p)) : p[wst] === 'w' && !GO.play(p, n, inn, 'b', ko).err ? [nm(inn, n)] : []; },
      reply: function (p, ko, i) { if (i === inn) return -1; var w = -1; GO.groups(p, n).forEach(function (g) { if (g.c === 'w' && g.lib.length === 1 && g.st.indexOf(wst) < 0) w = g.lib[0]; }); return w; },
      done: function (p, cap) { return cap > 0; },
      after: function () { return '백이 이어서 받았어요. 이제 패를 되따낼 수 있어요!'; },
      hint: ['패 자리는 지금 놓을 수 없어요. 먼저 다른 곳의 백돌에 단수를 쳐요.', { text: '백돌에 단수를 치는 곳이 팻감이에요. 백이 받으면 패 자리에 놓아요.', marks: mk(n, threats(p0), 'lib') }],
      why: function (s, p) { var i = GO.idx(s, n); return i === inn ? { text: '패라서 아직 되따낼 수 없어요. 먼저 팻감(단수)을 써요.', marks: mk(n, [i], 'x') } : { text: '그 수는 백이 꼭 받아야 하는 수가 아니에요. 백돌에 단수를 쳐요.', marks: mk(n, [i], 'bad') }; },
      ok: '패를 되따냈어요! 팻감 → 상대가 받음 → 패 따내기 차례예요.' };
  }

  /* ===== 3단원 잇기와 끊기 ===== */
  /* 같은 색 두 돌(덩어리 둘): 비스듬히 또는 한 칸 뜀 */
  function pair(R, c) {
    for (var t = 0; t < 400; t++) {
      var n = R.pick([5, 7, 7]), p = GO.empty(n), x = 1 + R.int(n - 2), y = 1 + R.int(n - 2), a = at(n, x, y), d = R.pick([[1, 1], [1, -1], [2, 0], [0, 2]]);
      var bx = x + d[0], by = y + d[1]; if (bx < 0 || by < 0 || bx >= n || by >= n) continue;
      var b = at(n, bx, by); p[a] = c; p[b] = c;
      var com = GO.nb(a, n).filter(function (j) { return GO.nb(b, n).indexOf(j) >= 0; });
      if (!com.length) continue;
      return { p: p, n: n, a: a, b: b, com: com };
    }
    throw new Error('pair');
  }
  function joins(p, n, a, b, c) { return GO.legal(p, n, c).filter(function (m) { var r = GO.play(p, n, m, c); return GO.group(r.p, n, a).indexOf(b) >= 0 && GO.libs(r.p, n, a).length >= 2; }); }
  var u3 = [
    { id: 'm2connect', title: '잇기', kind: 'one',
      screens: [
        { t: 'say', text: '선으로 바로 붙은 같은 색 돌은 한 덩어리예요. 떨어진 내 돌 사이에 돌을 놓아 한 덩어리로 만드는 것을 <b>잇기</b>라고 해요.', board: { pos: '......./......./......./..b.b../......./......./.......', marks: { d4: 'lib' } } },
        { t: 'ex', text: '이으면 활로가 많아져 튼튼해요.', board: { pos: '......./......./...w.../..b.b../......./......./.......' },
          frames: [{ marks: mk(7, GO.libs(GO.parse('......./......./...w.../..b.b../......./......./.......'), 7, GO.idx('c4', 7)), 'lib'), cap: '왼쪽 흑돌의 활로는 4개예요.' }, { put: ['d4', 'b'], cap: '가운데에 이었어요.' }, { marks: mk(7, ['c5', 'b4', 'c3', 'd3', 'e3', 'f4', 'e5'], 'lib'), cap: '세 흑돌이 한 덩어리가 되어 활로가 7개예요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 두 흑돌을 한 덩어리로 이어 보세요.', good: ['d4'], board: { pos: '......./......./...w.../..b.b../......./......./.......' }, hint: ['두 흑돌에 모두 이웃한 빈 점을 찾아요.'], why: function () { return { text: '그 점에 놓아도 두 흑돌이 선으로 이어지지 않아요.', marks: { d4: 'lib' } }; }, ok: '세 흑돌이 한 덩어리가 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = pair(R, 'b'), n = s.n; sprinkle(R, s.p, n, 'w', R.int(3), s.com);
        var g = joins(s.p, n, s.a, s.b, 'b'); if (!g.length || !othersSafe(s.p, n, [])) return this.gen(R);
        return { type: 'stone', q: '흑돌 하나를 놓아 두 흑돌을 한 덩어리로 이어요.', good: names(n, g), board: { pos: s.p, marks: mk(n, [s.a, s.b], 'ring') },
          hint: ['두 흑돌에 모두 이웃한(선으로 바로 붙은) 빈 점을 찾아요.', { text: '반짝이는 곳이에요.', marks: mk(n, g, 'hint') }],
          why: function (x) { return { text: '그 점에 놓아도 두 흑돌이 선으로 이어지지 않아요.', marks: mk(n, [GO.idx(x, n)], 'bad') }; }, ok: '두 흑돌이 한 덩어리가 되었어요.' };
      } },
      sum: '내 돌 사이를 이어 <b>한 덩어리</b>로 만들면 활로가 많아져 튼튼해요.' },

    { id: 'm2cut', title: '끊기', kind: 'one',
      screens: [
        { t: 'say', text: '상대 돌이 이어지지 못하게 그 사이에 내 돌을 놓는 것을 <b>끊기</b>라고 해요. 끊어진 돌은 따로따로 활로가 적어 약해져요.', board: { pos: '......./......./...w.../..w..../......./......./.......', marks: { c5: 'lib', d4: 'lib' } } },
        { t: 'ex', text: '흑이 끊는 모습을 봐요.', board: { pos: '......./......./...w.../..w.b../......./......./.......' },
          frames: [{ marks: mk(7, ['c5', 'd4'], 'lib'), cap: '백 두 돌은 이 두 점 가운데 하나로 이어질 수 있어요.' }, { put: ['d4', 'b'], cap: '흑이 한쪽을 막았어요. 백이 c5로 이으려 해요.' }, { put: ['c5', 'w'], cap: '백이 이었어요. 그래서 끊으려면 이어지는 점을 먼저 차지해야 해요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 두 백돌이 이어지지 못하게 끊어 보세요.', good: ['d4'], board: { pos: '......./......./..bw.../..w..../......./......./.......' }, hint: ['두 백돌에 모두 이웃한 빈 점을 찾아요. 그곳이 이어지는 점이에요.', { text: '반짝이는 점이에요.', marks: { d4: 'hint' } }], why: function () { return { text: '두 백돌이 이어질 수 있는 점에 놓아야 끊을 수 있어요.', marks: { d4: 'lib' } }; }, ok: '백돌이 끊어졌어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var s = pair(R, 'w'), n = s.n;
          if (s.com.length === 2) { var blk = R.pick(s.com); s.p[blk] = 'b'; }
          sprinkle(R, s.p, n, 'b', R.int(2), s.com); sprinkle(R, s.p, n, 'w', R.int(2), s.com);
          if (!othersSafe(s.p, n, [])) continue;
          var g = s.com.filter(function (m) { if (s.p[m] !== '.') return false; var r = GO.play(s.p, n, m, 'b'); return !r.err && !r.cap.length && GO.libs(r.p, n, m).length >= 2 && GO.group(r.p, n, s.a).indexOf(s.b) < 0; });
          if (g.length !== 1) continue;
          return { type: 'stone', q: '흑돌을 놓아 두 백돌이 이어지지 못하게 끊어요.', good: names(n, g), board: { pos: s.p, marks: mk(n, [s.a, s.b], 'ring') },
            hint: ['두 백돌에 모두 이웃한 빈 점이 이어지는 점이에요.', { text: '반짝이는 점이에요.', marks: mk(n, g, 'hint') }],
            why: function (x) { return { text: '그 점으로는 끊어지지 않아요. 백이 이어질 수 있는 점을 막아요.', marks: J(mk(n, [GO.idx(x, n)], 'bad'), mk(n, g, 'lib')) }; }, ok: '백돌이 끊어졌어요.' };
        }
        throw new Error('cut');
      } },
      sum: '상대 돌이 <b>이어지는 점</b>에 내 돌을 놓아 <b>끊어요</b>. 끊어진 돌은 약해져요.' },

    { id: 'm2cutpt', title: '끊기는 점 지키기', kind: 'deep',
      screens: [
        { t: 'say', text: '내 돌 사이에 상대가 놓으면 끊어지는 점이 있어요. 이 점을 <b>끊는 점</b>이라고 해요. 상대가 끊기 전에 먼저 이어 두면 안전해요.', board: { pos: '......./......./..w..../..b.b../...w.../......./.......', marks: { d4: 'x' } } },
        { t: 'do', task: { type: 'click', q: '백이 놓으면 두 흑돌이 끊어지는 점을 눌러 보세요.', ans: ['d4'], board: { pos: '......./......./..w..../..b.b../...w.../......./.......' }, hint: ['두 흑돌에 모두 이웃한 빈 점을 찾아요.'], why: function () { return { text: '그 점에 백이 놓아도 흑돌은 끊어지지 않아요.', marks: { d4: 'lib' } }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var s = pair(R, 'b'), n = s.n;
          if (s.com.length === 2) s.p[R.pick(s.com)] = 'w';
          sprinkle(R, s.p, n, 'w', R.int(2), s.com);
          if (!othersSafe(s.p, n, [])) continue;
          var cp = s.com.filter(function (m) { return s.p[m] === '.'; }); if (cp.length !== 1) continue;
          if (R.int(2)) return { type: 'click', q: '백이 놓으면 두 흑돌이 끊어지는 점(끊는 점)을 눌러요.', ans: names(n, cp), board: { pos: s.p, marks: mk(n, [s.a, s.b], 'ring') },
            hint: ['두 흑돌에 모두 이웃한 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, cp, 'hint') }], why: function (x) { return { text: '그 점에 백이 놓아도 두 흑돌은 끊어지지 않아요.', marks: mk(n, [GO.idx(x, n)], 'bad') }; } };
          var g = joins(s.p, n, s.a, s.b, 'b'); if (!g.length) continue;
          return { type: 'stone', q: '백이 끊기 전에 흑돌을 놓아 두 흑돌을 이어 지켜요.', good: names(n, g), board: { pos: s.p, marks: mk(n, [s.a, s.b], 'ring') },
            hint: ['끊는 점(두 흑돌에 모두 이웃한 빈 점)을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, g, 'hint') }], why: function (x) { return { text: '그 점으로는 두 흑돌이 이어지지 않아요.', marks: J(mk(n, [GO.idx(x, n)], 'bad'), mk(n, g, 'lib')) }; }, ok: '이어서 끊기지 않게 되었어요.' };
        }
        throw new Error('cutpt');
      } },
      sum: '상대가 놓으면 끊어지는 <b>끊는 점</b>을 알아보고, 먼저 이어 지켜요.' }
  ];

  /* ===== 4단원 호구 ===== */
  /* 백이 x에 놓으면 곧바로 단수가 되고 흑이 따낼 수 있는가 */
  function hoguPt(p, n, x) {
    var r = GO.play(p, n, x, 'w'); if (r.err || r.cap.length) return false;
    var L = GO.libs(r.p, n, x); if (L.length !== 1 || GO.group(r.p, n, x).length !== 1) return false;
    var r2 = GO.play(r.p, n, L[0], 'b'); return !r2.err && r2.cap.indexOf(x) >= 0;
  }
  function hoguPts(p, n) { return empties(p).filter(function (x) { return hoguPt(p, n, x); }); }
  function hoguBoard(R) {
    for (var t = 0; t < 600; t++) {
      var n = nOf(R), p = GO.empty(n), x = R.int(n * n), nbs = GO.nb(x, n); if (nbs.length < 3) continue;
      var open = R.pick(nbs); nbs.forEach(function (j) { if (j !== open) p[j] = 'b'; });
      sprinkle(R, p, n, 'w', R.int(3), [x, open]); sprinkle(R, p, n, 'b', R.int(2), [x, open]);
      if (!othersSafe(p, n, [])) continue;
      var h = hoguPts(p, n); if (!h.length || h.length > 3 || h.indexOf(x) < 0) continue;
      return { p: p, n: n, x: x, h: h };
    }
    throw new Error('hogu');
  }
  /* 흑 두 돌 사이 끊는 점이 '지켜졌나'(이어졌거나 호구) */
  function guarded(p, n, a, b) {
    if (GO.group(p, n, a).indexOf(b) >= 0) return true;
    var cps = empties(p).filter(function (m) { var ga = GO.group(p, n, a), gb = GO.group(p, n, b); return GO.nb(m, n).some(function (j) { return ga.indexOf(j) >= 0; }) && GO.nb(m, n).some(function (j) { return gb.indexOf(j) >= 0; }); });
    return cps.every(function (m) { return GO.play(p, n, m, 'w').err || hoguPt(p, n, m); });
  }
  var HOGU = '......./......./..b..../.b.b.../......./......./.......';
  var u4 = [
    { id: 'm2hogu', title: '호구 모양', kind: 'one',
      screens: [
        { t: 'say', text: '내 돌 세 개가 빈 점 하나를 세 방향에서 둘러싼 모양을 <b>호구</b>라고 해요. 호랑이 입처럼 생겼다는 뜻이에요.', board: { pos: HOGU, marks: { c4: 'star' } } },
        { t: 'ex', text: '백이 호구 안에 들어오면 어떻게 될까요?', board: { pos: HOGU },
          frames: [{ put: ['c4', 'w'], cap: '백이 호구 안에 놓았어요.' }, { marks: mk(7, ['c3'], 'lib'), cap: '백돌의 활로는 하나뿐이에요. 곧바로 단수예요.' }, { put: ['c3', 'b'], cap: '흑이 바로 따냈어요! 그래서 호구 안에는 상대가 들어오기 어려워요.' }] },
        { t: 'do', task: { type: 'click', q: '흑의 호구 자리(백이 들어오면 바로 따내지는 점)를 눌러 보세요.', ans: ['e3'], board: { pos: '......./......./......./....b../...b.b./......./.......' }, hint: ['흑돌 세 개가 둘러싼 빈 점을 찾아요.'], why: function () { return { text: '그 점에 백이 들어와도 곧바로 따내지지 않아요.', marks: { e3: 'ring' } }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = hoguBoard(R), n = s.n;
        if (R.int(2)) return { type: 'click', q: '흑의 호구 자리(백이 들어오면 바로 따내지는 점)를 하나 눌러요.', ans: names(n, s.h), board: { pos: s.p },
          hint: ['흑돌이 세 방향(가장자리면 두 방향)에서 둘러싼 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, s.h, 'hint') }],
          why: function (x) { var i = GO.idx(x, n); return { text: s.p[i] !== '.' ? '빈 점을 눌러요.' : GO.play(s.p, n, i, 'w').err ? '그 점은 백이 아예 놓을 수 없는 곳이에요(착수 금지). 호구는 들어올 수는 있지만 바로 따내지는 곳이에요.' : '그 점에 백이 놓아도 곧바로 따내지지 않아요.', marks: mk(n, [i], 'bad') }; } };
        var cand = empties(s.p).filter(function (i) { var r = GO.play(s.p, n, i, 'w'); return !(r.cap && r.cap.length) && GO.nb(i, n).some(function (j) { return s.p[j] === 'b'; }); }), x = R.int(2) ? s.x : R.pick(cand);
        var a = GO.play(s.p, n, x, 'w').err ? '백은 놓을 수 없어요(숨 쉴 곳이 없어요)' : hoguPt(s.p, n, x) ? '흑이 바로 따낼 수 있어요' : '곧바로 따내지지 않아요';
        return { type: 'pick', q: '백이 별 점에 놓으면 어떻게 되나요?', opts: ['흑이 바로 따낼 수 있어요', '곧바로 따내지지 않아요', '백은 놓을 수 없어요(숨 쉴 곳이 없어요)'], ans: a, board: { pos: s.p, marks: mk(n, [x], 'star') },
          hint: ['별 점에 백돌을 놓았다고 생각하고 그 백돌의 활로를 세어 봐요.', '활로가 1개이고 흑이 그 활로에 놓을 수 있으면 바로 따내요.'] };
      } },
      sum: '내 돌 세 개가 둘러싼 빈 점이 <b>호구</b>예요. 상대가 들어오면 곧바로 단수가 되어 따낼 수 있어요.' },

    { id: 'm2hoguuse', title: '호구로 지키기', kind: 'deep',
      screens: [
        { t: 'say', text: '한 칸 떨어진 내 두 돌은 가운데 점이 끊는 점이에요. 가운데에 직접 이어도 되고, 옆에 놓아 가운데를 <b>호구</b>로 만들어도 지킬 수 있어요.', board: { pos: '......./......./......./.b.b.../......./......./.......', marks: { c4: 'x' } } },
        { t: 'ex', text: '호구로 지키는 모습을 봐요.', board: { pos: '......./......./......./.b.b.../......./......./.......' },
          frames: [{ marks: { c4: 'x' }, cap: '백이 c4에 놓으면 두 흑돌이 끊어질 수 있어요.' }, { put: ['c3', 'b'], cap: '흑이 c3에 놓아 c4를 호구로 만들었어요.' }, { put: ['c4', 'w'], marks: mk(7, ['c5'], 'lib'), cap: '이제 백이 c4에 들어오면 곧바로 단수예요.' }, { put: ['c5', 'b'], cap: '흑이 따내요. 그래서 끊기지 않아요!' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌 하나를 놓아 두 흑돌 사이를 지켜 보세요. (직접 잇기나 호구, 어느 쪽이든 돼요)', good: ['c4', 'c3'], board: { pos: '......./......./..w..../.b.b.../......./......./.......' }, hint: ['가운데 끊는 점에 바로 잇거나, 그 점을 호구로 만드는 곳에 놓아요.', { text: '반짝이는 두 곳 가운데 하나예요.', marks: { c4: 'hint', c3: 'hint' } }], why: function () { return { text: '그 수로는 백이 가운데에 들어와 끊을 수 있어요.', marks: { c4: 'x' } }; }, ok: '두 흑돌이 끊기지 않게 지켰어요.' } }
      ],
      practice: { n: 5, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var n = 7, p = GO.empty(n), x = 1 + R.int(3), y = 1 + R.int(5), v = R.int(2), a, b;
          if (v) { a = at(n, x, y); b = at(n, x + 2, y); } else { a = at(n, y, x); b = at(n, y, x + 2); }
          p[a] = 'b'; p[b] = 'b'; sprinkle(R, p, n, 'w', 1 + R.int(2), [a, b]);
          if (!othersSafe(p, n, []) || guarded(p, n, a, b)) continue;
          var g = GO.legal(p, n, 'b').filter(function (m) { var r = GO.play(p, n, m, 'b'); return !r.cap.length && GO.libs(r.p, n, m).length >= 2 && guarded(r.p, n, a, b); });
          if (!g.length || g.length > 3) continue;
          var hasHogu = g.some(function (m) { return GO.play(p, n, m, 'b').p && GO.group(GO.play(p, n, m, 'b').p, n, a).indexOf(b) < 0; });
          if (!hasHogu && R.int(2)) continue;
          return { type: 'stone', q: '흑돌 하나를 놓아 두 흑돌 사이를 지켜요. (직접 잇기나 호구)', good: names(n, g), board: { pos: p, marks: mk(n, [a, b], 'ring') },
            hint: ['두 흑돌 사이의 끊는 점을 찾아요. 바로 잇거나 그 점을 호구로 만들어요.', { text: '반짝이는 곳 가운데 하나예요.', marks: mk(n, g, 'hint') }],
            why: function (s) { return { text: '그 수로는 백이 끊는 점에 들어와 끊을 수 있어요(또는 곧바로 따내지지 않아요).', marks: mk(n, [GO.idx(s, n)], 'bad') }; }, ok: '두 흑돌이 끊기지 않게 지켰어요.' };
        }
        throw new Error('hoguuse');
      } },
      sum: '끊는 점은 <b>바로 잇거나</b>, 옆에 놓아 <b>호구</b>로 만들어 지켜요. 호구에 들어온 상대 돌은 따낼 수 있어요.' }
  ];

  /* ===== 5단원 따먹기 바둑 ===== */
  function gameTask(n, lv, goal) {
    return { type: 'game', q: n + '줄 판 따먹기 바둑 — 나는 흑, 먼저 ' + goal + '점을 따내면 이겨요! (패 규칙도 지켜요)', game: { n: n, goal: goal, lv: lv, max: n * n * 2 },
      hint: ['상대 돌의 끊는 점을 찾아 끊고, 내 돌은 이어서 튼튼하게 해요.', '상대 돌이 단수라면 마지막 활로에 놓아 따내요!'],
      winText: '이겼어요! 먼저 ' + goal + '점을 따냈어요.', loseTip: '내 돌의 끊는 점을 먼저 이어 두고, 착수 금지·패 자리에는 놓지 않아요.' };
  }
  var u5 = [
    { id: 'm2game7', title: '따먹기 바둑 (7줄, 2점)', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '이번 따먹기 바둑은 <b>먼저 2점</b>을 따내면 이겨요. 착수 금지 점에는 놓을 수 없고, 패는 바로 되따낼 수 없어요. 잇기와 끊기를 써 봐요.', board: { n: 7 } },
        { t: 'do', task: function () { return gameTask(7, 2, 2); } }
      ],
      practice: { n: 1, gen: function () { return gameTask(7, 2, 2); } },
      sum: '내 돌은 <b>이어서</b> 튼튼하게, 상대 돌은 <b>끊어서</b> 약하게 만들어 따내요.' }
  ];

  window.MADANG = { id: 'm2', no: 2, title: '둘 수 없는 곳과 패', rank: '잎새', examN: 15,
    units: [{ title: '둘 수 없는 곳', lessons: u1 }, { title: '패', lessons: u2 }, { title: '잇기와 끊기', lessons: u3 }, { title: '호구', lessons: u4 }, { title: '따먹기 바둑', lessons: u5 }] };
})();
