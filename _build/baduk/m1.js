/* 바둑 학습관 1마당 · 바둑판과 돌, 따내기 (23걸음) — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 연습 문제는 gen(R)이 할 때마다 새로 만들고, 답은 규칙(go.js)으로 계산함(check.js가 여러 번 만들어 점검). */
(function () {
  'use strict';
  var GO = window.GO, jo = GO.jo;

  /* ---------- 도우미 ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function lab(n, i, t) { var o = {}; o[typeof i === 'number' ? nm(i, n) : i] = { t: 'label', s: t }; return o; }
  function P(rows) { return GO.parse(rows); }
  function at(n, x, y) { return y * n + x; }           /* x: 왼쪽에서(0부터), y: 위에서(0부터) */
  function all(n) { var o = []; for (var i = 0; i < n * n; i++) o.push(i); return o; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  function empties(p) { var o = []; p.forEach(function (c, i) { if (c === '.') o.push(i); }); return o; }
  var DIR = [[0, -1, '위'], [0, 1, '아래'], [-1, 0, '왼쪽'], [1, 0, '오른쪽']];
  function step(n, i, d) { var x = i % n + d[0], y = Math.floor(i / n) + d[1]; return x >= 0 && y >= 0 && x < n && y < n ? at(n, x, y) : -1; }
  function where(n, i) { var e = GO.edge(i, n); return e === 2 ? '귀퉁이' : e === 1 ? '가장자리' : '가운데'; }
  /* 9줄 판의 귀·변·중앙(선 3줄씩): 귀 = 두 가장자리에서 3줄 안, 변 = 한 가장자리에서만 3줄 안, 중앙 = 나머지 */
  function zoneOf(i) { var x = i % 9, y = Math.floor(i / 9), a = (x <= 2 || x >= 6 ? 1 : 0) + (y <= 2 || y >= 6 ? 1 : 0); return a === 2 ? '귀' : a === 1 ? '변' : '중앙'; }
  function zone(z) { return all(9).filter(function (i) { return zoneOf(i) === z; }); }
  function nOf(R) { return R.pick([7, 9]); }
  /* 다른 덩어리는 모두 활로가 2개 이상인지(target 덩어리만 빼고) */
  function othersSafe(p, n, skip) { var sk = {}; (skip || []).forEach(function (i) { sk[i] = 1; }); return GO.groups(p, n).every(function (g) { return g.st.some(function (i) { return sk[i]; }) || g.lib.length >= 2; }); }
  /* 같은 색 돌을 이어 붙여 덩어리 하나를 만듦(size개) */
  function grow(R, p, n, c, size, from) {
    var st = [from === undefined ? R.int(n * n) : from]; if (p[st[0]] !== '.') return null; p[st[0]] = c;
    for (var k = 1; k < size; k++) {
      var cand = []; st.forEach(function (i) { GO.nb(i, n).forEach(function (j) { if (p[j] === '.' && cand.indexOf(j) < 0) cand.push(j); }); });
      if (!cand.length) return null; var j = R.pick(cand); p[j] = c; st.push(j);
    }
    return st;
  }
  /* 아무 데나 돌 몇 개 흩어 놓기(덩어리가 단수가 되지 않게) */
  function sprinkle(R, p, n, c, k, keep) {
    for (var t = 0, m = 0; m < k && t < 60; t++) { var i = R.int(n * n); if (p[i] !== '.' || (keep && keep.indexOf(i) >= 0)) continue; p[i] = c; if (!othersSafe(p, n, [])) { p[i] = '.'; continue; } m++; }
  }
  /* 상대(att)가 둘러싸 덩어리(c)를 단수로: 활로 하나만 남김 → {p, n, st, last} */
  function atariSetup(R, n, c, size, extra) {
    for (var t = 0; t < 400; t++) {
      var p = GO.empty(n), st = grow(R, p, n, c, size); if (!st) continue;
      var L = GO.libs(p, n, st[0]); if (L.length < 2) continue;
      var last = R.pick(L), att = GO.other(c);
      L.forEach(function (j) { if (j !== last) p[j] = att; });
      if (GO.libs(p, n, st[0]).length !== 1) continue;
      if (extra) { sprinkle(R, p, n, 'b', R.int(3), [last]); sprinkle(R, p, n, 'w', R.int(3), [last]); }
      if (GO.libs(p, n, st[0]).length !== 1 || !othersSafe(p, n, st)) continue;
      if (GO.play(p, n, last, att).err) continue;
      return { p: p, n: n, st: GO.group(p, n, st[0]), last: last };
    }
    throw new Error('단수 국면을 만들지 못함');
  }
  var STONE = '흑돌(검은 돌)', WSTONE = '백돌(흰 돌)';

  /* ===== 1단원 바둑판 ===== */
  var u1 = [
    { id: 'point', title: '바둑판과 점', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑은 두 사람이 검은 돌과 흰 돌을 번갈아 놓는 놀이예요. 돌을 놓는 판을 <b>바둑판</b>이라고 해요.', board: { n: 9 } },
        { t: 'say', text: '바둑판에는 가로줄과 세로줄이 그어져 있어요. 파란 줄이 가로줄 하나, 세로줄 하나예요.', board: { n: 9, lines: [['r', 5], ['c', 3]] } },
        { t: 'say', text: '가로줄과 세로줄이 만나는 곳을 <b>점</b>이라고 해요. 바둑돌은 네모 칸 안이 아니라 <b>선이 만나는 점 위</b>에 놓아요.', board: { n: 9, lines: [['r', 5], ['c', 3]], marks: { c5: 'hi' } } },
        { t: 'ex', text: '돌을 점 위에 놓는 모습을 봐요.', board: { n: 9 },
          frames: [{ put: ['e5', 'b'], cap: '가운데 점에 흑돌을 놓았어요.' }, { put: ['c3', 'w'], cap: '다른 점에 백돌을 놓았어요.' }, { put: ['a9', 'b'], cap: '맨 가장자리 선이 만나는 점에도 놓을 수 있어요.' }] },
        { t: 'do', task: { type: 'click', q: '바둑판의 점 하나를 아무거나 눌러 보세요.', ans: names(9, all(9)), board: { n: 9 }, hint: ['가로줄과 세로줄이 만나는 곳을 톡 눌러요.'] } },
        { t: 'do', task: { type: 'click', q: '별이 있는 점 바로 오른쪽 점을 눌러 보세요.', ans: ['f5'], board: { n: 9, marks: { e5: 'star' } }, hint: ['별에서 선을 따라 오른쪽으로 한 칸 가요.', { text: '별 옆 점이에요.', marks: { f5: 'hint' } }] } }
      ],
      practice: { n: 6, gen: function (R) {
        var k = R.int(3), n = nOf(R);
        if (k === 0) return { type: 'pick', q: '바둑돌은 어디에 놓나요?', opts: R.shuffle(['선이 만나는 점', '네모 칸 안', '줄과 줄 사이', '판 바깥']), ans: '선이 만나는 점', board: { n: n, marks: { c3: 'hi' } }, hint: ['바둑판의 노란 곳을 봐요.'] };
        var d = R.pick(DIR), s, t; do { s = R.int(n * n); t = step(n, s, d); } while (t < 0);
        if (k === 1) return { type: 'click', q: '별이 있는 점 바로 ' + d[2] + ' 점을 눌러요.', ans: [nm(t, n)], board: { n: n, marks: mk(n, [s], 'star') }, hint: ['별에서 선을 따라 ' + d[2] + (d[2] === '위' || d[2] === '아래' ? '로' : '으로') + ' 한 칸만 가요.', { text: '별 바로 옆 점이에요.', marks: mk(n, [t], 'hint') }],
          why: function () { return { text: '별에서 선을 따라 ' + d[2] + '에 바로 붙은 점이에요.' }; } };
        var c = R.int(n * n), row = all(n).filter(function (i) { return Math.floor(i / n) === Math.floor(c / n) && i !== c; });
        return { type: 'click', q: '흑돌이 놓인 가로줄(옆으로 그은 선) 위의 빈 점을 하나 눌러요.', ans: names(n, row), board: { pos: (function () { var p = GO.empty(n); p[c] = 'b'; return p; })() },
          hint: ['흑돌에서 왼쪽·오른쪽으로 그어진 선을 따라가 봐요.', { text: '반짝이는 점 가운데 하나예요.', marks: mk(n, row, 'hint') }], why: function () { return { text: '흑돌에서 옆(왼쪽·오른쪽)으로 그은 선 위에 있는 점을 찾아요.' }; } };
      } },
      sum: '바둑돌은 <b>가로줄과 세로줄이 만나는 점 위</b>에 놓아요. 맨 가장자리 선 위의 점에도 놓을 수 있어요.' },

    { id: 'lines', title: '줄 세기와 점 세기', kind: 'easy',
      screens: [
        { t: 'say', text: '이 바둑판의 가로줄을 세어 봐요. 위에서 아래까지 <b>9줄</b>이에요. 세로줄도 9줄이라서 <b>9줄 바둑판</b>이라고 불러요.', board: { n: 9, lines: [['r', 9], ['r', 8], ['r', 7], ['r', 6], ['r', 5], ['r', 4], ['r', 3], ['r', 2], ['r', 1]] } },
        { t: 'ex', text: '9줄 바둑판의 점은 모두 몇 개일까요? 한 줄씩 세어 봐요.', board: { n: 9 },
          frames: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (r) { var l = []; for (var k = 1; k <= r; k++) l.push(['r', k]); return { lines: l, cap: r + '줄 → 점 ' + (9 * r) + '개' + (r === 9 ? '! 9줄 바둑판의 점은 81개예요.' : '') }; }) },
        { t: 'say', text: '처음 배울 때는 작은 판을 써요. <b>5줄 판</b>은 점이 25개, <b>7줄 판</b>은 점이 49개예요.', board: { n: 5 } },
        { t: 'say', text: '어른들이 정식으로 두는 바둑판은 <b>19줄</b>이에요. 점이 361개나 돼요. 우리는 작은 판에서 규칙을 익히고 나중에 큰 판으로 가요.', board: { n: 7 } },
        { t: 'do', task: { type: 'pick', q: '이 바둑판은 몇 줄 바둑판인가요?', opts: ['5줄', '7줄', '9줄', '19줄'], ans: '7줄', board: { n: 7 }, hint: ['가로줄을 위에서부터 하나씩 세어 봐요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var n = R.pick([5, 7, 9]), k = R.int(3);
        if (k === 0) return { type: 'pick', q: '이 바둑판의 ' + R.pick(['가로줄', '세로줄']) + '은 몇 줄인가요?', opts: ['5줄', '7줄', '9줄', '19줄'], ans: n + '줄', board: { n: n }, hint: ['선을 하나씩 손가락으로 짚으며 세어 봐요.'] };
        if (k === 1) return { type: 'pick', q: '이 바둑판의 점은 모두 몇 개인가요?', opts: ['25개', '49개', '81개', '361개'], ans: n * n + '개', board: { n: n }, hint: ['한 줄에 점이 ' + n + '개, 그런 줄이 ' + n + '줄 있어요.', n + '개씩 ' + n + '줄을 모두 더해 봐요.'] };
        var r = R.int(n) + 1, cnt = n;
        return { type: 'pick', q: '파란 가로줄 위에는 점이 몇 개 있나요?', opts: R.opts(cnt + '개', ['4개', '5개', '6개', '7개', '8개', '9개', '10개']), ans: cnt + '개', board: { n: n, lines: [['r', r]] }, hint: ['파란 줄 위에서 세로줄과 만나는 곳을 세어 봐요.'] };
      } },
      sum: '9줄 바둑판은 가로·세로 9줄, 점이 <b>81개</b>예요. 5줄 판은 25개, 7줄 판은 49개, 정식 19줄 판은 361개예요.' },

    { id: 'hoshi', title: '화점', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑판을 잘 보면 굵은 점이 몇 개 찍혀 있어요. 이 점을 <b>화점</b>이라고 해요. 자리를 쉽게 찾으라고 찍어 둔 표시예요.', board: { n: 9, marks: mk(9, GO.stars(9), 'ring') } },
        { t: 'ex', text: '9줄 바둑판의 화점을 하나씩 세어 봐요.', board: { n: 9 },
          frames: GO.stars(9).map(function (s, k, a) { return { marks: mk(9, a.slice(0, k + 1), 'ring'), cap: (k + 1) + '개' + (k === 4 ? ' — 9줄 판의 화점은 5개예요. 한가운데 화점은 천원이라고도 해요.' : '') }; }) },
        { t: 'say', text: '7줄 판은 한가운데에 화점이 하나 있어요. 19줄 판에는 화점이 9개 있어요.', board: { n: 7, marks: mk(7, GO.stars(7), 'ring') } },
        { t: 'do', task: { type: 'click', q: '9줄 바둑판의 화점을 모두 눌러 보세요.', ans: names(9, GO.stars(9)), all: true, board: { n: 9 }, hint: ['굵게 찍힌 점을 찾아요. 모두 5개예요.', { text: '반짝이는 곳을 봐요.', marks: mk(9, GO.stars(9), 'hint') }] } }
      ],
      practice: { n: 5, gen: function (R) {
        var k = R.int(3), S = GO.stars(9);
        if (k === 0) { var s = R.pick(S); return { type: 'click', q: '화점 하나를 눌러요.', ans: names(9, S), board: { pos: (function () { var p = GO.empty(9); sprinkle(R, p, 9, 'b', 2, S); sprinkle(R, p, 9, 'w', 2, S); return p; })() }, hint: ['바둑판에 굵게 찍힌 점이에요.', { text: '반짝이는 점 가운데 하나예요.', marks: mk(9, S, 'hint') }], why: function () { return { text: '굵게 찍힌 점이 화점이에요.' }; } }; }
        if (k === 1) return { type: 'pick', q: '9줄 바둑판에는 화점이 몇 개 있나요?', opts: ['1개', '4개', '5개', '9개'], ans: '5개', board: { n: 9 }, hint: ['굵은 점을 세어 봐요.'] };
        return { type: 'click', q: '한가운데 화점(천원)을 눌러요.', ans: ['e5'], board: { n: 9 }, hint: ['가로로도 가운데, 세로로도 가운데인 점이에요.', { text: '반짝이는 점이에요.', marks: { e5: 'hint' } }] };
      } },
      sum: '바둑판에 굵게 찍힌 점이 <b>화점</b>이에요. 9줄 판은 5개, 19줄 판은 9개예요. 한가운데 화점은 <b>천원</b>이에요.' },

    { id: 'zone', title: '귀·변·중앙', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑판의 자리는 셋으로 나누어 불러요. 네 모서리 쪽을 <b>귀</b>라고 해요.', board: { n: 9, marks: mk(9, zone('귀'), 'zone') } },
        { t: 'say', text: '귀와 귀 사이, 가장자리 쪽을 <b>변</b>이라고 해요.', board: { n: 9, marks: mk(9, zone('변'), 'zone') } },
        { t: 'say', text: '판의 가운데 쪽을 <b>중앙</b>이라고 해요. 9줄 판에서는 가장자리에서 세 줄씩을 귀와 변으로 보면 쉬워요.', board: { n: 9, marks: mk(9, zone('중앙'), 'zone') } },
        { t: 'ex', text: '귀·변·중앙을 차례로 칠해 봐요.', board: { n: 9 },
          frames: [{ marks: mk(9, zone('귀'), 'zone'), cap: '귀 — 네 곳' }, { marks: mk(9, zone('변'), 'zone'), cap: '변 — 네 곳' }, { marks: mk(9, zone('중앙'), 'zone'), cap: '중앙 — 한 곳' }] },
        { t: 'do', task: { type: 'click', q: '귀에 있는 점을 하나 눌러 보세요.', ans: names(9, zone('귀')), board: { n: 9 }, hint: ['바둑판의 네 모서리 쪽이에요.', { text: '칠한 곳 가운데 아무 점이나 돼요.', marks: mk(9, zone('귀'), 'zone') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        var z = R.pick(['귀', '변', '중앙']), k = R.int(2);
        var tip = { '귀': '네 모서리 쪽이에요.', '변': '귀와 귀 사이의 가장자리 쪽이에요.', '중앙': '판의 가운데 쪽이에요.' };
        if (k === 0) return { type: 'click', q: z + jo(z, '에').slice(z.length) + ' 있는 점을 하나 눌러요.', ans: names(9, zone(z)), board: { n: 9 }, hint: [z + jo(z, '은').slice(z.length) + ' ' + tip[z], { text: '칠한 곳 가운데 아무 점이나 돼요.', marks: mk(9, zone(z), 'zone') }],
          why: function (s) { var zz = zoneOf(GO.idx(s, 9)); return { text: '그 점은 ' + zz + jo(zz, '이에요').slice(zz.length) + '. ' + z + jo(z, '은').slice(z.length) + ' ' + tip[z], marks: mk(9, [s], 'bad') }; } };
        var s = R.int(81), a = zoneOf(s);
        return { type: 'pick', q: '별이 있는 점은 어디에 있나요?', opts: ['귀', '변', '중앙'], ans: a, board: { n: 9, marks: mk(9, [s], 'star') }, hint: ['모서리 쪽이면 귀, 가장자리 쪽이면 변, 가운데 쪽이면 중앙이에요.', { text: '칠한 곳이 별이 있는 자리예요.', marks: mk(9, zone(a), 'zone') }] };
      } },
      sum: '바둑판의 네 모서리 쪽은 <b>귀</b>, 귀와 귀 사이 가장자리 쪽은 <b>변</b>, 가운데 쪽은 <b>중앙</b>이에요.' },

    { id: 'nb', title: '이웃한 점', kind: 'easy',
      screens: [
        { t: 'say', text: '한 점에서 선을 따라 바로 갈 수 있는 점을 <b>이웃한 점</b>이라고 해요. 위·아래·왼쪽·오른쪽, 모두 4개예요.', board: { n: 7, marks: J({ d4: 'star' }, mk(7, ['d5', 'd3', 'c4', 'e4'], 'dot')) } },
        { t: 'say', text: '비스듬한(대각선) 점은 선으로 이어져 있지 않아서 <b>이웃한 점이 아니에요</b>.', board: { n: 7, marks: J({ d4: 'star' }, mk(7, ['c5', 'e5', 'c3', 'e3'], 'x')) } },
        { t: 'ex', text: '가장자리와 귀퉁이에서는 이웃한 점이 줄어들어요.', board: { n: 7 },
          frames: [{ marks: J({ d4: 'star' }, mk(7, ['d5', 'd3', 'c4', 'e4'], 'dot')), cap: '가운데: 이웃한 점 4개' }, { marks: J({ d1: 'star' }, mk(7, ['c1', 'e1', 'd2'], 'dot')), cap: '가장자리: 아래쪽 선이 없어서 3개' }, { marks: J({ a1: 'star' }, mk(7, ['b1', 'a2'], 'dot')), cap: '귀퉁이: 2개뿐이에요.' }] },
        { t: 'do', task: { type: 'click', q: '별이 있는 점의 이웃한 점을 모두 눌러 보세요.', ans: ['c3', 'c5', 'b4', 'd4'], all: true, board: { n: 7, marks: { c4: 'star' } }, hint: ['별에서 위·아래·왼쪽·오른쪽으로 한 칸씩이에요.', { text: '반짝이는 네 점이에요.', marks: mk(7, ['c3', 'c5', 'b4', 'd4'], 'hint') }],
          why: function () { return { text: '비스듬한 점은 이웃한 점이 아니에요. 선을 따라 바로 옆 점만이에요.' }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var n = nOf(R), s = R.int(n * n), N = GO.nb(s, n);
        if (R.int(2)) return { type: 'click', q: '별이 있는 점의 이웃한 점을 모두 눌러요.', ans: names(n, N), all: true, board: { n: n, marks: mk(n, [s], 'star') }, hint: ['위·아래·왼쪽·오른쪽으로 한 칸씩이에요. 가장자리라면 판 밖으로는 못 가요.', { text: '반짝이는 점들이에요.', marks: mk(n, N, 'hint') }],
          why: function (t) { var d = GO.diag(s, n).indexOf(GO.idx(t, n)) >= 0; return { text: d ? '비스듬한 점은 이웃한 점이 아니에요.' : '별에서 선을 따라 바로 붙은 점만 이웃한 점이에요.', marks: mk(n, [t], 'bad') }; } };
        return { type: 'pick', q: '별이 있는 점의 이웃한 점은 몇 개인가요?', opts: ['2개', '3개', '4개', '8개'], ans: N.length + '개', board: { n: n, marks: mk(n, [s], 'star') }, hint: ['별은 ' + where(n, s) + '에 있어요. 위·아래·왼쪽·오른쪽 가운데 판 안에 있는 것만 세요.', { text: '이웃한 점에 초록 점을 찍었어요.', marks: mk(n, N, 'dot') }] };
      } },
      sum: '이웃한 점은 선을 따라 바로 옆인 위·아래·왼쪽·오른쪽 점이에요. 가운데는 <b>4개</b>, 가장자리는 <b>3개</b>, 귀퉁이는 <b>2개</b>이고, 비스듬한 점은 이웃이 아니에요.' }
  ];

  /* ===== 2단원 돌 놓기 ===== */
  var OX = [['흑이 먼저 둔다.', 'O'], ['백이 먼저 둔다.', 'X'], ['돌은 네모 칸 안에 놓는다.', 'X'], ['돌은 선이 만나는 점 위에 놓는다.', 'O'], ['한 번에 돌을 두 개 놓을 수 있다.', 'X'],
    ['놓은 돌은 다른 점으로 옮길 수 있다.', 'X'], ['놓은 돌은 따내지지 않으면 끝까지 그 자리에 있다.', 'O'], ['돌이 놓인 점에 또 돌을 놓을 수 있다.', 'X'], ['흑과 백은 한 번씩 번갈아 둔다.', 'O'], ['맨 가장자리 선이 만나는 점에도 돌을 놓을 수 있다.', 'O']];
  function numbered(R, n, k) { var p = GO.empty(n), lb = {}, used = []; for (var j = 1; j <= k; j++) { var i; do { i = R.int(n * n); } while (p[i] !== '.'); p[i] = j % 2 ? 'b' : 'w'; lb[nm(i, n)] = { t: 'label', s: String(j) }; used.push(i); } return { p: p, lb: lb }; }
  /* 빈 점이 모두 놓을 수 있는 점이 되게 돌을 흩어 놓은 판 */
  function crowd(R, n, nb, nw) { for (var t = 0; t < 200; t++) { var p = GO.empty(n); sprinkle(R, p, n, 'b', nb); sprinkle(R, p, n, 'w', nw); if (empties(p).every(function (i) { return !GO.play(p, n, i, 'b').err; })) return p; } throw new Error('crowd'); }
  var u2 = [
    { id: 'turn', title: '흑이 먼저, 번갈아 두기', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑돌은 검은 돌과 흰 돌이 있어요. 검은 돌을 <b>흑</b>, 흰 돌을 <b>백</b>이라고 해요.', board: { pos: '...../.b.w./...../...../.....' } },
        { t: 'say', text: '바둑은 <b>흑이 먼저</b> 둬요. 그다음부터는 백, 흑, 백 … 한 번에 한 개씩 <b>번갈아</b> 놓아요.', board: { n: 5 } },
        { t: 'ex', text: '두는 차례를 봐요. 돌에 쓴 숫자가 놓은 차례예요.', board: { n: 7 },
          frames: [['d4', 'b'], ['c3', 'w'], ['e3', 'b'], ['d5', 'w'], ['c5', 'b']].map(function (m, k) { return { put: m, cap: (k + 1) + '번째: ' + (m[1] === 'b' ? '흑' : '백') + (k === 4 ? ' — 홀수 번째는 흑, 짝수 번째는 백이에요.' : '') }; }) },
        { t: 'do', task: { type: 'pick', q: '흑이 한 번, 백이 한 번 두었어요. 이제 누구 차례인가요?', opts: ['흑', '백'], ans: '흑', board: { pos: '......./......./...b.../....w../......./......./.......', marks: { d5: { t: 'label', s: '1' }, e4: { t: 'label', s: '2' } } }, hint: ['흑과 백은 번갈아 둬요. 마지막에 둔 돌은 백이에요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        if (R.int(3) === 0) { var n0 = nOf(R), p0 = crowd(R, n0, 2, 2); return { type: 'stone', q: '흑 차례예요. 빈 점 아무 데나 흑돌을 놓아 보세요.', good: names(n0, empties(p0)), board: { pos: p0 }, hint: ['돌이 없는 점을 눌러요.'], ok: '흑돌을 놓았어요. 이제 백 차례예요.' }; }
        var n = 7, k = R.int(6) + 1, s = numbered(R, n, k), a = k % 2 ? '백' : '흑';
        return { type: 'pick', q: '숫자는 돌을 놓은 차례예요. 이제 누구 차례인가요?', opts: ['흑', '백'], ans: a, board: { pos: s.p, marks: s.lb }, hint: ['마지막 번호의 돌을 찾아요. 그 돌과 다른 색이 다음 차례예요.', '흑이 1번, 백이 2번, 흑이 3번 … 홀수는 흑, 짝수는 백이에요.'] };
      } },
      sum: '<b>흑이 먼저</b> 두고, 흑과 백이 <b>한 번에 하나씩 번갈아</b> 놓아요.' },

    { id: 'empty', title: '빈 점에 하나씩', kind: 'easy',
      screens: [
        { t: 'say', text: '돌은 <b>빈 점</b>에만 놓을 수 있어요. 이미 돌이 있는 점에는 놓을 수 없어요.', board: { pos: '......./......./..bw.../...b.../......./......./.......', marks: { c5: 'x', d5: 'x', d4: 'x', e4: 'ok' } } },
        { t: 'say', text: '한 점에는 돌이 <b>하나만</b> 들어가요. 한 번에 놓는 돌도 하나예요.', board: { pos: '......./......./..bw.../...b.../......./......./.......' } },
        { t: 'do', task: { type: 'stone', q: '빈 점 가운데 별이 있는 점에 흑돌을 놓아 보세요.', good: ['e4'], board: { pos: '......./......./..bw.../...b.../......./......./.......', marks: { e4: 'star' } }, hint: ['별을 찾아요.'], why: function () { return { text: '별이 있는 빈 점에 놓아요.' }; }, ok: '빈 점에 돌을 하나 놓았어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        var n = nOf(R), p = crowd(R, n, 3 + R.int(4), 3 + R.int(4));
        if (R.int(2)) { var e = empties(p), s = R.pick(e); return { type: 'stone', q: '별이 있는 점에 흑돌을 놓아요.', good: [nm(s, n)], board: { pos: p, marks: mk(n, [s], 'star') }, hint: ['별을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(n, [s], 'hint') }], why: function (t) { return { text: '별이 있는 점에 놓아요.', marks: mk(n, [t], 'bad') }; }, ok: '잘 놓았어요.' }; }
        var bs = p.map(function (c, i) { return c !== '.' ? i : -1; }).filter(function (i) { return i >= 0; }), s2 = R.pick(bs);
        return { type: 'pick', q: '표시한 점에 흑돌을 놓을 수 있나요?', opts: ['놓을 수 있어요', '놓을 수 없어요'], ans: '놓을 수 없어요', board: { pos: p, marks: mk(n, [s2], 'sel') }, hint: ['표시한 점에 무엇이 있는지 봐요.', '돌이 있는 점에는 또 놓을 수 없어요.'] };
      } },
      sum: '돌은 <b>빈 점</b>에만, 한 점에 <b>하나씩</b> 놓아요.' },

    { id: 'stay', title: '놓은 돌은 그 자리에', kind: 'easy',
      screens: [
        { t: 'say', text: '한 번 놓은 돌은 <b>다른 점으로 옮기지 않아요</b>. 체스 말처럼 움직이지 않고 그 자리에 있어요.', board: { pos: '...../.b.../..w../...b./.....' } },
        { t: 'say', text: '돌이 판에서 없어지는 때는 딱 하나, 상대에게 <b>따내질 때</b>뿐이에요. 따내기는 3·4단원에서 배워요.', board: { pos: '...../.b.../..w../...b./.....' } },
        { t: 'do', task: { type: 'pick', q: '놓은 돌을 다른 점으로 옮길 수 있나요?', opts: ['옮길 수 있어요', '옮길 수 없어요'], ans: '옮길 수 없어요', board: { pos: '...../.b.../..w../...b./.....' }, hint: ['바둑돌은 체스 말과 달라요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = R.pick(OX);
        return { type: 'pick', q: '맞으면 O, 틀리면 X를 골라요. — ' + s[0], opts: ['O', 'X'], ans: s[1], board: { n: 5 }, hint: ['지금까지 배운 바둑의 약속을 떠올려 봐요.'] };
      } },
      sum: '놓은 돌은 옮기지 않고 그 자리에 있어요. 판에서 없어지는 것은 <b>따내질 때</b>뿐이에요.' },

    { id: 'chain', title: '이어진 돌', kind: 'easy',
      screens: [
        { t: 'say', text: '같은 색 돌이 <b>선을 따라 바로 이웃</b>해 있으면 서로 <b>이어진 돌</b>이에요. 이어진 돌은 한 덩어리처럼 함께 움직여요.', board: { pos: '......./......./..bbb../....b../......./......./.......', marks: mk(7, ['c5', 'd5', 'e5', 'e4'], 'ring') } },
        { t: 'say', text: '비스듬히(대각선으로) 붙은 돌은 <b>이어진 돌이 아니에요</b>. 선으로 이어져 있지 않거든요.', board: { pos: '......./......./..b..../...b.../......./......./.......', marks: { c5: 'ring', d4: 'x' } } },
        { t: 'ex', text: '이어진 돌을 찾아봐요.', board: { pos: '......./.bb..../..b..../....b../....b../.b...../.......' },
          frames: [{ marks: mk(7, ['b6', 'c6', 'c5'], 'ring'), cap: '이 세 돌은 선으로 이어져 한 덩어리예요.' }, { marks: mk(7, ['e4', 'e3'], 'ring'), cap: '이 두 돌도 한 덩어리예요.' }, { marks: mk(7, ['b2'], 'ring'), cap: '이 돌은 혼자예요. 흑돌은 모두 세 덩어리예요.' }] },
        { t: 'do', task: { type: 'click', q: '별 돌과 이어진 흑돌을 모두 눌러 보세요.', ans: ['d4', 'd3'], all: true, board: { pos: '......./......./....b../..bb.../...b.../......./.......', marks: { c4: 'star' } },
          hint: ['별 돌에서 선을 따라 바로 옆에 있는 흑돌부터 찾아요. 그 돌과 이어진 돌도 한 덩어리예요.', { text: '반짝이는 돌이에요.', marks: { d4: 'hint', d3: 'hint' } }], why: function (s) { return { text: s === 'e5' ? '그 돌은 비스듬히 붙어 있어서 이어진 돌이 아니에요.' : '그 점은 별 돌과 선으로 이어진 흑돌이 아니에요.', marks: mk(7, [s], 'bad') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var n = nOf(R), p = GO.empty(n), st = grow(R, p, n, 'b', 2 + R.int(3)); if (!st) continue;
          sprinkle(R, p, n, 'b', 2 + R.int(3)); sprinkle(R, p, n, 'w', 2);
          var g = GO.group(p, n, st[0]), s = R.pick(g), rest = g.filter(function (i) { return i !== s; });
          if (R.int(2)) {
            if (!rest.length) continue;
            return { type: 'click', q: '별 돌과 이어진 흑돌을 모두 눌러요.', ans: names(n, rest), all: true, board: { pos: p, marks: mk(n, [s], 'star') },
              hint: ['별 돌에서 선을 따라 바로 옆의 흑돌, 또 그 옆의 흑돌을 따라가요. 비스듬한 돌은 아니에요.', { text: '반짝이는 돌이에요.', marks: mk(n, rest, 'hint') }],
              why: function (x) { var i = GO.idx(x, n); return { text: i === s ? '그 돌은 별 돌 자신이에요. 이어진 다른 돌을 찾아요.' : p[i] === '.' ? '빈 점이 아니라 흑돌을 눌러요.' : p[i] === 'w' ? '백돌은 흑돌과 이어지지 않아요.' : '그 돌은 별 돌과 선으로 이어져 있지 않아요.', marks: mk(n, [i], 'bad') }; } };
          }
          var cnt = GO.groups(p, n).filter(function (x) { return x.c === 'b'; }).length; if (cnt < 2 || cnt > 6) continue;
          return { type: 'pick', q: '흑돌은 모두 몇 덩어리인가요?', opts: R.opts(cnt + '덩어리', ['1덩어리', '2덩어리', '3덩어리', '4덩어리', '5덩어리', '6덩어리', '7덩어리']), ans: cnt + '덩어리', board: { pos: p },
            hint: ['선으로 이어진 흑돌끼리 묶어서 세요. 비스듬히 붙은 돌은 따로예요.', { text: '덩어리마다 첫 돌에 번호를 붙였어요.', marks: (function () { var m = {}, k = 0; GO.groups(p, n).forEach(function (x) { if (x.c === 'b') m[nm(x.st[0], n)] = { t: 'label', s: String(++k) }; }); return m; })() }] };
        }
        throw new Error('chain');
      } },
      sum: '같은 색 돌이 선을 따라 바로 이웃하면 <b>이어진 돌</b>(한 덩어리)이에요. 비스듬히 붙은 돌은 이어진 돌이 아니에요.' }
  ];

  /* ===== 3단원 활로 ===== */
  function libQ(R, n, p, st, all) {
    var L = GO.libs(p, n, st[0]), c = p[st[0]], who = c === 'b' ? '흑돌' : '백돌';
    return all ? { type: 'click', q: '별 ' + who + (st.length > 1 ? ' 덩어리' : '') + '의 활로를 모두 눌러요.', ans: names(n, L), all: true, board: { pos: p, marks: mk(n, [st[0]], 'star') },
      hint: [(st.length > 1 ? '덩어리의 돌 하나하나에서 ' : '돌에서 ') + '위·아래·왼쪽·오른쪽의 빈 점을 찾아요. 돌이 있는 점은 활로가 아니에요.', { text: '반짝이는 점이 활로예요.', marks: mk(n, L, 'hint') }],
      why: function (x) { var i = GO.idx(x, n); return { text: p[i] !== '.' ? '돌이 놓인 점은 활로가 아니에요. 빈 점만 활로예요.' : GO.diag(st[0], n).indexOf(i) >= 0 && st.length === 1 ? '비스듬한 점은 활로가 아니에요.' : '그 빈 점은 ' + (st.length > 1 ? '덩어리의 어느 돌과도' : '별 돌과') + ' 이웃하지 않아요.', marks: mk(n, [i], 'bad') }; } }
      : { type: 'pick', q: '별 ' + who + (st.length > 1 ? ' 덩어리' : '') + '의 활로는 몇 개인가요?', opts: R.opts(L.length + '개', ['1개', '2개', '3개', '4개', '5개', '6개', '7개', '8개']), ans: L.length + '개', board: { pos: p, marks: mk(n, [st[0]], 'star') },
        hint: ['돌과 이웃한 빈 점을 하나씩 세어요. 같은 점을 두 번 세지 않아요.', { text: '활로에 파란 점을 찍었어요. 세어 봐요.', marks: mk(n, L, 'lib') }] };
  }
  var u3 = [
    { id: 'lib', title: '활로 — 돌이 숨 쉬는 길', kind: 'one',
      screens: [
        { t: 'say', text: '돌과 <b>이웃한 빈 점</b>을 그 돌의 <b>활로</b>라고 해요. 활로는 돌이 숨 쉬는 길이라고 생각하면 쉬워요.', board: { pos: '......./......./......./...b.../......./......./.......', marks: mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib') } },
        { t: 'say', text: '가운데에 혼자 있는 돌은 위·아래·왼쪽·오른쪽, 활로가 <b>4개</b>예요. 비스듬한 점은 활로가 아니에요.', board: { pos: '......./......./......./...b.../......./......./.......', marks: J(mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib'), mk(7, ['c5', 'e5', 'c3', 'e3'], 'x')) } },
        { t: 'ex', text: '흑돌의 활로를 하나씩 세어 봐요.', board: { pos: '......./......./......./...b.../......./......./.......' },
          frames: [['d5', '위'], ['e4', '오른쪽'], ['d3', '아래'], ['c4', '왼쪽']].map(function (x, k, a) { return { marks: mk(7, a.slice(0, k + 1).map(function (y) { return y[0]; }), 'lib'), cap: (k + 1) + '개 — ' + x[1] + (k === 3 ? '. 활로는 4개예요.' : '') }; }) },
        { t: 'do', task: { type: 'click', q: '흑돌의 활로를 모두 눌러 보세요.', ans: ['c4', 'c2', 'b3', 'd3'], all: true, board: { pos: '......./......./......./......./..b..../......./.......' }, hint: ['흑돌의 위·아래·왼쪽·오른쪽 빈 점이에요.', { text: '반짝이는 점이에요.', marks: mk(7, ['c4', 'c2', 'b3', 'd3'], 'hint') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        var n = nOf(R), p = GO.empty(n), s; do { s = R.int(n * n); } while (GO.edge(s, n)); p[s] = R.pick(['b', 'w']);
        return libQ(R, n, p, [s], R.int(3) > 0);
      } },
      sum: '돌과 이웃한 <b>빈 점</b>이 그 돌의 <b>활로</b>예요. 가운데에 혼자 있는 돌의 활로는 4개예요.' },

    { id: 'libedge', title: '가장자리의 활로', kind: 'one',
      screens: [
        { t: 'say', text: '가장자리에 있는 돌은 바깥쪽에 선이 없어서 활로가 <b>3개</b>예요.', board: { pos: '......./......./......./......./......./......./...b...', marks: mk(7, ['c1', 'e1', 'd2'], 'lib') } },
        { t: 'say', text: '귀퉁이에 있는 돌은 활로가 <b>2개</b>뿐이에요. 활로가 적을수록 돌이 숨 쉬기 힘들어요.', board: { pos: '......./......./......./......./......./......./b......', marks: mk(7, ['b1', 'a2'], 'lib') } },
        { t: 'ex', text: '같은 돌이라도 자리에 따라 활로 수가 달라요.', board: { n: 7 },
          frames: [{ pos: '......./......./......./...b.../......./......./.......', marks: mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib'), cap: '가운데: 4개' }, { pos: '......./......./......./b....../......./......./.......', marks: mk(7, ['a5', 'a3', 'b4'], 'lib'), cap: '가장자리: 3개' }, { pos: 'b....../......./......./......./......./......./.......', marks: mk(7, ['b7', 'a6'], 'lib'), cap: '귀퉁이: 2개' }] },
        { t: 'do', task: { type: 'click', q: '흑돌의 활로를 모두 눌러 보세요.', ans: ['f7', 'g6'], all: true, board: { pos: '......b/......./......./......./......./......./.......' }, hint: ['귀퉁이 돌이에요. 판 안쪽으로만 숨 쉴 수 있어요.', { text: '반짝이는 점이에요.', marks: mk(7, ['f7', 'g6'], 'hint') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        var n = nOf(R), p = GO.empty(n), s; do { s = R.int(n * n); } while (!GO.edge(s, n) && R.int(3)); p[s] = R.pick(['b', 'w']);
        return libQ(R, n, p, [s], R.int(2) > 0);
      } },
      sum: '활로는 가운데 <b>4개</b>, 가장자리 <b>3개</b>, 귀퉁이 <b>2개</b>예요.' },

    { id: 'libblock', title: '상대 돌이 막으면', kind: 'one',
      screens: [
        { t: 'say', text: '돌 옆에 <b>상대 돌</b>이 놓이면 그 점은 빈 점이 아니라서 <b>활로가 하나 줄어요</b>.', board: { pos: '......./......./...w.../...b.../......./......./.......', marks: J(mk(7, ['d5'], 'x'), mk(7, ['c4', 'e4', 'd3'], 'lib')) } },
        { t: 'ex', text: '백돌이 하나씩 놓일 때마다 흑돌의 활로가 줄어들어요.', board: { pos: '......./......./......./...b.../......./......./.......' },
          frames: [{ marks: mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib'), cap: '처음엔 활로 4개' }, { put: ['d5', 'w'], marks: mk(7, ['d3', 'c4', 'e4'], 'lib'), cap: '백돌 하나 → 3개' }, { put: ['e4', 'w'], marks: mk(7, ['d3', 'c4'], 'lib'), cap: '백돌 둘 → 2개' }, { put: ['c4', 'w'], marks: mk(7, ['d3'], 'lib'), cap: '백돌 셋 → 1개만 남았어요!' }] },
        { t: 'do', task: { type: 'pick', q: '흑돌의 활로는 몇 개인가요?', opts: ['1개', '2개', '3개', '4개'], ans: '2개', board: { pos: '......./......./...w.../..wb.../......./......./.......' }, hint: ['흑돌의 위·아래·왼쪽·오른쪽 가운데 빈 점만 세요.', { text: '파란 점이 활로예요.', marks: mk(7, ['e4', 'd3'], 'lib') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 200; t++) {
          var n = nOf(R), p = GO.empty(n), s = R.int(n * n), c = R.pick(['b', 'w']); p[s] = c;
          var N = R.shuffle(GO.nb(s, n)), k = 1 + R.int(Math.min(3, N.length - 1)); N.slice(0, k).forEach(function (j) { p[j] = GO.other(c); });
          if (R.int(2)) sprinkle(R, p, n, c, 1);
          if (!othersSafe(p, n, [s]) || GO.libs(p, n, s).length < 1 || GO.group(p, n, s).length > 1) continue;
          return libQ(R, n, p, [s], R.int(2) > 0);
        }
        throw new Error('libblock');
      } },
      sum: '돌 옆에 상대 돌이 놓이면 그 점은 활로가 아니에요. 상대 돌이 막을 때마다 <b>활로가 하나씩 줄어요</b>.' },

    { id: 'libgroup', title: '이어진 돌의 활로', kind: 'one',
      screens: [
        { t: 'say', text: '이어진 돌은 활로를 <b>함께</b> 써요. 덩어리의 돌 하나하나와 이웃한 빈 점을 모두 모은 것이 덩어리의 활로예요.', board: { pos: '......./......./......./..bb.../......./......./.......', marks: mk(7, ['c5', 'd5', 'b4', 'e4', 'c3', 'd3'], 'lib') } },
        { t: 'say', text: '돌 두 개가 이어지면 활로가 <b>6개</b>로 늘어나요. 이어지면 더 튼튼해져요.', board: { pos: '......./......./......./..bb.../......./......./.......', marks: mk(7, ['c5', 'd5', 'b4', 'e4', 'c3', 'd3'], 'lib') } },
        { t: 'ex', text: '같은 빈 점이 두 돌 모두와 이웃해도 <b>한 번만</b> 세요.', board: { pos: '......./......./..b..../..bb.../......./......./.......' },
          frames: [{ marks: mk(7, ['c6', 'b5', 'd5', 'b4', 'e4', 'c3', 'd3'], 'lib'), cap: '활로 7개' }, { marks: J(mk(7, ['d5'], 'hi'), mk(7, ['c6', 'b5', 'd5', 'b4', 'e4', 'c3', 'd3'], 'lib')), cap: '노란 점은 위 돌과도, 오른쪽 돌과도 이웃하지만 한 개로 세요.' }] },
        { t: 'do', task: { type: 'click', q: '흑돌 덩어리의 활로를 모두 눌러 보세요.', ans: ['b5', 'c5', 'd5', 'a4', 'e4', 'b3', 'c3', 'd3'], all: true, board: { pos: '......./......./......./.bbb.../......./......./.......' }, hint: ['돌 하나씩 위·아래·왼쪽·오른쪽 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(7, ['b5', 'c5', 'd5', 'a4', 'e4', 'b3', 'c3', 'd3'], 'hint') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 200; t++) {
          var n = nOf(R), p = GO.empty(n), c = R.pick(['b', 'w']), st = grow(R, p, n, c, 2 + R.int(3)); if (!st) continue;
          if (R.int(2)) sprinkle(R, p, n, GO.other(c), 1 + R.int(2));
          st = GO.group(p, n, st[0]); if (!othersSafe(p, n, []) || GO.libs(p, n, st[0]).length > 9) continue;
          return libQ(R, n, p, st, R.int(2) > 0);
        }
        throw new Error('libgroup');
      } },
      sum: '이어진 돌은 활로를 함께 써요. 덩어리와 이웃한 빈 점을 <b>겹치지 않게</b> 모두 세면 덩어리의 활로예요.' },

    { id: 'libcount', title: '활로 세기 연습', kind: 'deep',
      screens: [
        { t: 'say', text: '여러 돌이 섞여 있어도 차례대로 세면 돼요. ① 덩어리를 찾고 ② 돌마다 이웃한 점을 보고 ③ 빈 점만 ④ 겹치지 않게 세요.', board: { pos: '......./......./..w..../.bbw.../..b..../......./.......', marks: mk(7, ['b5', 'a4', 'b3', 'd3', 'c2'], 'lib') } },
        { t: 'do', task: { type: 'pick', q: '흑돌 덩어리의 활로는 몇 개인가요?', opts: ['3개', '4개', '5개', '6개'], ans: '5개', board: { pos: '......./......./..w..../.bbw.../..b..../......./.......' }, hint: ['흑돌 세 개가 한 덩어리예요. 돌마다 빈 이웃을 찾아요.', { text: '파란 점이 활로예요.', marks: mk(7, ['b5', 'a4', 'b3', 'd3', 'c2'], 'lib') }] } }
      ],
      practice: { n: 8, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var n = nOf(R), p = GO.empty(n), c = R.pick(['b', 'w']), st = grow(R, p, n, c, 1 + R.int(4)); if (!st) continue;
          var L = GO.libs(p, n, st[0]); R.shuffle(L).slice(0, R.int(Math.max(1, L.length - 1))).forEach(function (j) { p[j] = GO.other(c); });
          sprinkle(R, p, n, 'b', 1 + R.int(2)); sprinkle(R, p, n, 'w', 1 + R.int(2));
          st = GO.group(p, n, st[0]); var k = GO.libs(p, n, st[0]).length;
          if (k < 1 || k > 8 || !othersSafe(p, n, st)) continue;
          return libQ(R, n, p, st, R.int(3) === 0);
        }
        throw new Error('libcount');
      } },
      sum: '덩어리를 찾고, 돌마다 이웃한 <b>빈 점</b>을, <b>겹치지 않게</b> 세면 활로를 정확히 셀 수 있어요.' },

    { id: 'block', title: '활로 막기', kind: 'one',
      screens: [
        { t: 'say', text: '상대 돌의 활로에 내 돌을 놓으면 상대 돌의 활로를 <b>줄일</b> 수 있어요.', board: { pos: '......./......./......./...w.../......./......./.......', marks: mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib') } },
        { t: 'ex', text: '흑이 백돌의 활로를 하나 막아요.', board: { pos: '......./......./......./...w.../......./......./.......' },
          frames: [{ marks: mk(7, ['d5', 'd3', 'c4', 'e4'], 'lib'), cap: '백돌의 활로 4개' }, { put: ['c4', 'b'], marks: mk(7, ['d5', 'd3', 'e4'], 'lib'), cap: '흑이 왼쪽 활로에 놓으니 3개가 되었어요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 백돌의 활로를 하나 줄여 보세요.', good: ['c5', 'c3', 'b4', 'd4'], board: { pos: '......./......./......./..w..../......./......./.......' }, hint: ['백돌의 활로(이웃한 빈 점) 가운데 하나에 놓아요.', { text: '파란 점이 백돌의 활로예요.', marks: mk(7, ['c5', 'c3', 'b4', 'd4'], 'lib') }], why: function () { return { text: '백돌과 이웃한 점이 아니면 백돌의 활로는 그대로예요.', marks: mk(7, ['c5', 'c3', 'b4', 'd4'], 'lib') }; }, ok: '백돌의 활로가 하나 줄었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var n = nOf(R), p = GO.empty(n), st = grow(R, p, n, 'w', 1 + R.int(3)); if (!st) continue;
          sprinkle(R, p, n, 'b', R.int(3)); sprinkle(R, p, n, 'w', R.int(2));
          st = GO.group(p, n, st[0]); var L = GO.libs(p, n, st[0]);
          if (L.length < 3 || !othersSafe(p, n, [])) continue;
          var good = L.filter(function (j) { var r = GO.play(p, n, j, 'b'); return !r.err && !r.cap.length; }); if (!good.length) continue;
          return { type: 'stone', q: '흑돌을 놓아 별 백돌' + (st.length > 1 ? ' 덩어리' : '') + '의 활로를 하나 줄여요.', good: names(n, good), board: { pos: p, marks: mk(n, [st[0]], 'star') },
            hint: ['별 백돌과 이웃한 빈 점을 찾아요.', { text: '파란 점이 백돌의 활로예요.', marks: mk(n, L, 'lib') }], why: function () { return { text: '그 점은 백돌의 활로가 아니에요. 백돌과 이웃한 빈 점에 놓아야 해요.', marks: mk(n, L, 'lib') }; }, ok: '백돌의 활로가 ' + (L.length - 1) + '개로 줄었어요.' };
        }
        throw new Error('block');
      } },
      sum: '상대 돌의 활로에 내 돌을 놓으면 상대의 활로가 줄어요.' }
  ];

  /* ===== 4단원 따내기 ===== */
  function capTask(R, size, extra) {
    var n = nOf(R), s = atariSetup(R, n, 'w', size, extra), L = GO.libs(s.p, n, s.st[0]);
    return { type: 'stone', q: '백돌' + (size > 1 ? ' 덩어리' : '') + '을 따내는 점에 흑돌을 놓아요.', good: [nm(s.last, n)], board: { pos: s.p },
      hint: ['백돌' + (size > 1 ? ' 덩어리' : '') + '의 활로가 몇 개 남았는지 세어 봐요.', { text: '파란 점이 마지막 활로예요.', marks: mk(n, L, 'lib') }],
      why: function (x) { return { text: '그 점에 놓아도 백돌의 활로가 아직 남아요. 마지막 활로를 막아야 따낼 수 있어요.', marks: mk(n, [x], 'bad') }; },
      ok: '백돌 ' + s.st.length + '개를 따냈어요!', okMarks: mk(n, s.st, 'x') };
  }
  var u4 = [
    { id: 'atari', title: '단수', kind: 'one',
      screens: [
        { t: 'say', text: '활로가 <b>딱 하나</b> 남은 돌을 <b>단수</b>에 걸렸다고 해요. 숨 쉴 곳이 하나뿐이라 아주 위험해요.', board: { pos: '......./......./...b.../..bw.../...b.../......./.......', marks: mk(7, ['e4'], 'lib') } },
        { t: 'say', text: '상대 돌을 단수로 만드는 것을 <b>단수를 친다</b>고 해요. 단수에 걸린 돌은 다음 차례에 따내질 수 있어요.', board: { pos: '......./......./...b.../..bw.../...b.../......./.......', marks: mk(7, ['e4'], 'lib') } },
        { t: 'do', task: { type: 'click', q: '단수에 걸린 돌을 눌러 보세요.', ans: ['e2'], board: { pos: '......./......./......./wbw..../......./...bwb./....b..' }, hint: ['돌마다 활로를 세어 봐요. 활로가 1개인 돌이 단수예요.', { text: '반짝이는 돌이에요.', marks: { e2: 'hint' } }],
          why: function (s) { var p = GO.parse('......./......./......./wbw..../......./...bwb./....b..'), i = GO.idx(s, 7); return { text: p[i] === '.' ? '빈 점이 아니라 돌을 눌러요.' : '그 돌의 활로는 ' + GO.libs(p, 7, i).length + '개예요. 단수는 활로가 1개예요.', marks: J(mk(7, [i], 'bad'), p[i] === '.' ? {} : mk(7, GO.libs(p, 7, i), 'lib')) }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = atariSetup(R, nOf(R), R.pick(['b', 'w']), 1 + R.int(3), true), n = s.n, p = s.p;
        if (R.int(3)) return { type: 'click', q: '단수에 걸린 돌을 하나 눌러요.', ans: names(n, s.st), board: { pos: p }, hint: ['돌마다 활로를 세어 봐요. 활로가 1개뿐인 돌(덩어리)이 단수예요.', { text: '반짝이는 돌이에요.', marks: mk(n, s.st, 'hint') }],
          why: function (x) { var i = GO.idx(x, n); return { text: p[i] === '.' ? '빈 점이 아니라 돌을 눌러요.' : '그 돌' + (GO.group(p, n, i).length > 1 ? '(덩어리)' : '') + '의 활로는 ' + GO.libs(p, n, i).length + '개라서 단수가 아니에요.', marks: J(mk(n, [i], 'bad'), p[i] === '.' ? {} : mk(n, GO.libs(p, n, i), 'lib')) }; } };
        var g = R.pick(GO.groups(p, n)), a = g.lib.length === 1 ? '단수예요' : '단수가 아니에요';
        return { type: 'pick', q: '별 돌' + (g.st.length > 1 ? ' 덩어리' : '') + '은 단수인가요?', opts: ['단수예요', '단수가 아니에요'], ans: a, board: { pos: p, marks: mk(n, [g.st[0]], 'star') }, hint: ['별 돌의 활로를 세어 봐요. 1개면 단수예요.', { text: '파란 점이 활로예요.', marks: mk(n, g.lib, 'lib') }] };
      } },
      sum: '활로가 하나만 남은 상태가 <b>단수</b>예요. 상대 돌을 단수로 만드는 것을 <b>단수를 친다</b>고 해요.' },

    { id: 'cap1', title: '한 점 따내기', kind: 'one',
      screens: [
        { t: 'say', text: '상대 돌의 <b>마지막 활로</b>에 내 돌을 놓으면, 숨 쉴 곳이 없어진 상대 돌을 판에서 들어내요. 이것을 <b>따낸다</b>고 해요.', board: { pos: '......./......./...b.../..bw.../...b.../......./.......', marks: mk(7, ['e4'], 'lib') } },
        { t: 'ex', text: '흑이 백돌을 따내는 모습을 봐요.', board: { pos: '......./......./...b.../..bw.../...b.../......./.......' },
          frames: [{ marks: mk(7, ['e4'], 'lib'), cap: '백돌은 활로가 1개, 단수예요.' }, { put: ['e4', 'b'], cap: '흑이 마지막 활로를 막자 백돌이 판에서 나갔어요!' }, { cap: '따낸 돌은 판 밖에 두고, 나중에 셀 때 써요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 백돌을 따내 보세요.', good: ['c2'], board: { pos: '......./......./......./..b..../.bwb.../......./.......' }, hint: ['백돌의 활로는 몇 개 남았나요?', { text: '파란 점이 마지막 활로예요.', marks: { c2: 'lib' } }], why: function () { return { text: '백돌의 마지막 활로를 막아야 따낼 수 있어요.', marks: { c2: 'lib' } }; }, ok: '백돌 1개를 따냈어요!' } }
      ],
      practice: { n: 6, gen: function (R) { return capTask(R, 1, R.int(2) > 0); } },
      sum: '상대 돌의 <b>마지막 활로</b>에 놓으면 그 돌을 <b>따내요</b>. 따낸 돌은 판에서 들어내요.' },

    { id: 'capmany', title: '여러 점 따내기', kind: 'one',
      screens: [
        { t: 'say', text: '이어진 덩어리도 활로가 하나 남으면 단수예요. 마지막 활로를 막으면 덩어리의 돌을 <b>한꺼번에</b> 따내요.', board: { pos: '......./......./..bb.../.bwwb../..bb.../......./.......', marks: {} } },
        { t: 'ex', text: '백돌 두 개를 한꺼번에 따내요.', board: { pos: '......./......./..bb.../.bww.../..bb.../......./.......' },
          frames: [{ marks: mk(7, ['e4'], 'lib'), cap: '백 덩어리의 활로는 1개' }, { put: ['e4', 'b'], cap: '두 개를 한꺼번에 따냈어요!' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 백돌 덩어리를 따내 보세요.', good: ['d4'], board: { pos: '......./......./.bb..../bww..../.bb..../......./.......' }, hint: ['백 덩어리의 활로를 찾아요. 하나만 남았어요.', { text: '파란 점이 마지막 활로예요.', marks: { d4: 'lib' } }], why: function () { return { text: '백 덩어리의 마지막 활로를 막아요.', marks: { d4: 'lib' } }; }, ok: '백돌 2개를 따냈어요!' } }
      ],
      practice: { n: 6, gen: function (R) { return capTask(R, 2 + R.int(3), R.int(2) > 0); } },
      sum: '덩어리의 마지막 활로를 막으면 덩어리의 돌을 <b>모두 한꺼번에</b> 따내요.' },

    { id: 'prisoner', title: '따낸 돌 세기', kind: 'one',
      screens: [
        { t: 'say', text: '따낸 돌은 판 밖으로 들어내 내 쪽에 모아 둬요. 따먹기 바둑에서는 따낸 돌의 수로 이기고 져요.', board: { pos: '......./......./..bb.../.bwwb../..b..../......./.......', marks: { d3: 'lib' } } },
        { t: 'do', task: { type: 'pick', q: '흑이 파란 점에 놓으면 백돌을 몇 개 따내나요?', opts: ['1개', '2개', '3개', '4개'], ans: '2개', board: { pos: '......./......./..bb.../.bwwb../..b..../......./.......', marks: { d3: 'lib' } }, hint: ['파란 점에 놓으면 활로가 없어지는 백 덩어리를 찾아요. 그 덩어리의 돌을 세어요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var s = atariSetup(R, nOf(R), 'w', 1 + R.int(4), R.int(2) > 0), n = s.n, k = s.st.length;
        return { type: 'pick', q: '흑이 별 점에 놓으면 백돌을 몇 개 따내나요?', opts: R.opts(k + '개', ['0개', '1개', '2개', '3개', '4개', '5개', '6개']), ans: k + '개', board: { pos: s.p, marks: mk(n, [s.last], 'star') },
          hint: ['별 점에 놓으면 활로가 하나도 없어지는 백 덩어리를 찾아요.', { text: '따내지는 백돌에 표시했어요. 세어 봐요.', marks: mk(n, s.st, 'ring') }] };
      } },
      sum: '따낸 돌은 판 밖으로 들어내 모아 둬요. 덩어리를 따내면 그 덩어리의 돌을 모두 가져와요.' },

    { id: 'run', title: '단수에서 도망가기', kind: 'one',
      screens: [
        { t: 'say', text: '내 돌이 단수에 걸리면 어떻게 할까요? 마지막 활로 쪽으로 돌을 <b>이어 놓으면</b> 활로가 늘어나서 살 수 있어요. 이것을 <b>늘기</b>라고 해요.', board: { pos: '......./......./...w.../..wb.../...w.../......./.......', marks: mk(7, ['e4'], 'lib') } },
        { t: 'ex', text: '흑이 늘어서 도망가요.', board: { pos: '......./......./...w.../..wb.../...w.../......./.......' },
          frames: [{ marks: mk(7, ['e4'], 'lib'), cap: '흑돌은 단수예요(활로 1개).' }, { put: ['e4', 'b'], marks: mk(7, ['e5', 'f4', 'e3'], 'lib'), cap: '이어 놓으니 덩어리의 활로가 3개로 늘었어요!' }] },
        { t: 'do', task: { type: 'stone', q: '단수에 걸린 흑돌을 살려 보세요.', good: ['c2'], board: { pos: '......./......./......./..w..../.wbw.../......./.......' }, hint: ['흑돌의 마지막 활로는 어디인가요?', { text: '그 점에 이어 놓아요.', marks: { c2: 'lib' } }], why: function () { return { text: '흑돌의 마지막 활로에 이어 놓아야 활로가 늘어나요.', marks: { c2: 'lib' } }; }, ok: '늘어서 활로가 3개가 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 300; t++) {
          var s = atariSetup(R, nOf(R), 'b', 1 + R.int(2), R.int(2) > 0), n = s.n, r = GO.play(s.p, n, s.last, 'b');
          if (r.err || r.cap.length || GO.libs(r.p, n, s.last).length < 2) continue;
          if (GO.groups(s.p, n).some(function (g) { return g.c === 'w' && g.lib.length === 1; })) continue;
          return { type: 'stone', q: '흑돌' + (s.st.length > 1 ? ' 덩어리' : '') + '이 단수예요. 늘어서 살려요.', good: [nm(s.last, n)], board: { pos: s.p, marks: mk(n, [s.st[0]], 'star') },
            hint: ['별 흑돌의 마지막 활로는 어디인가요?', { text: '파란 점에 이어 놓아요.', marks: mk(n, [s.last], 'lib') }],
            why: function () { return { text: '그 점에 놓아도 별 흑돌은 그대로 단수예요. 마지막 활로에 이어 놓아요.', marks: mk(n, [s.last], 'lib') }; },
            ok: '늘어서 활로가 ' + GO.libs(r.p, n, s.last).length + '개가 되었어요.' };
        }
        throw new Error('run');
      } },
      sum: '내 돌이 단수에 걸리면 마지막 활로에 이어 놓아(<b>늘어</b>) 활로를 늘려요.' },

    { id: 'hit', title: '단수 치기', kind: 'deep',
      screens: [
        { t: 'say', text: '활로가 2개인 상대 돌의 활로 하나를 막으면 <b>단수</b>가 돼요. 이때 내 돌이 곧바로 단수가 되지 않는 쪽에서 치면 더 좋아요.', board: { pos: '......./......./......./..bw.../...b.../......./.......', marks: mk(7, ['d5', 'e4'], 'lib') } },
        { t: 'ex', text: '흑이 단수를 쳐요.', board: { pos: '......./......./......./..bw.../...b.../......./.......' },
          frames: [{ marks: mk(7, ['d5', 'e4'], 'lib'), cap: '백돌의 활로는 2개' }, { put: ['d5', 'b'], marks: mk(7, ['e4'], 'lib'), cap: '흑이 막으니 백돌은 단수가 되었어요!' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌을 놓아 백돌을 단수로 만들어 보세요.', good: ['c5', 'd4'], board: { pos: '......./......./......./.bw..../.bb..../......./.......' }, hint: ['백돌의 활로를 세어 봐요. 2개 가운데 하나를 막아요.', { text: '파란 점이 백돌의 활로예요.', marks: mk(7, ['c5', 'd4'], 'lib') }], why: function () { return { text: '백돌의 활로를 막아야 단수가 돼요.', marks: mk(7, ['c5', 'd4'], 'lib') }; }, ok: '백돌이 단수가 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var n = nOf(R), p = GO.empty(n), st = grow(R, p, n, 'w', 1 + R.int(2)); if (!st) continue;
          var L = GO.libs(p, n, st[0]); if (L.length < 3) continue;
          var keep = R.shuffle(L).slice(0, 2); L.forEach(function (j) { if (keep.indexOf(j) < 0) p[j] = 'b'; });
          if (R.int(2)) sprinkle(R, p, n, 'w', 1, keep);
          if (GO.libs(p, n, st[0]).length !== 2 || !othersSafe(p, n, [])) continue;
          var good = keep.filter(function (j) { var r = GO.play(p, n, j, 'b'); return !r.err && !r.cap.length && GO.libs(r.p, n, j).length >= 2 && GO.libs(r.p, n, st[0]).length === 1; });
          if (!good.length) continue;
          return { type: 'stone', q: '흑돌을 놓아 별 백돌' + (st.length > 1 ? ' 덩어리' : '') + '을 단수로 만들어요. (내 돌이 곧바로 단수가 되지 않게)', good: names(n, good), board: { pos: p, marks: mk(n, [st[0]], 'star') },
            hint: ['별 백돌의 활로 2개 가운데 하나를 막아요.', { text: '파란 점이 백돌의 활로예요.' + (good.length < 2 ? ' 한쪽은 놓자마자 내 돌이 단수가 돼요.' : ''), marks: mk(n, keep, 'lib') }],
            why: function (x) { var i = GO.idx(x, n); if (keep.indexOf(i) >= 0) return { text: '거기에 놓으면 내 흑돌의 활로가 1개라서 곧바로 단수가 돼요. 다른 쪽에서 쳐요.', marks: mk(n, [i], 'bad') }; return { text: '그 점은 백돌의 활로가 아니에요.', marks: mk(n, keep, 'lib') }; },
            ok: '백돌이 단수가 되었어요.' };
        }
        throw new Error('hit');
      } },
      sum: '활로가 2개인 상대 돌의 활로 하나를 막으면 <b>단수</b>예요. 내 돌이 곧바로 단수가 되지 않는 쪽에서 치면 더 좋아요.' }
  ];

  /* ===== 5단원 따먹기 바둑 ===== */
  function gameTask(n, lv, goal) {
    return { type: 'game', q: n + '줄 판 따먹기 바둑 — 나는 흑, 먼저 ' + goal + '점을 따내면 이겨요!', game: { n: n, goal: goal, lv: lv, max: n * n },
      hint: ['상대 돌 가운데 활로가 적은 돌을 찾아 단수를 쳐요. 내 돌이 단수가 되면 늘어서 도망가요.', '상대 돌이 단수라면 마지막 활로에 놓아 따내요!'],
      winText: '이겼어요! 먼저 따냈어요.', loseTip: '내 돌의 활로를 늘 세어 보고, 단수가 되면 바로 늘어요.' };
  }
  var u5 = [
    { id: 'game5', title: '따먹기 바둑 (5줄)', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '<b>따먹기 바둑</b>은 상대 돌을 <b>먼저 따내는 사람이 이기는</b> 놀이예요. 지금까지 배운 활로·단수·따내기를 모두 써요.', board: { n: 5 } },
        { t: 'say', text: '나는 흑이라 먼저 둬요. 인공지능은 백이에요. 상대 돌의 활로를 막고, 내 돌이 단수가 되면 늘어서 도망가요. 마지막에 둔 돌에는 세모 표시가 있어요.', board: { n: 5 } },
        { t: 'do', task: function () { return gameTask(5, 1, 1); } }
      ],
      practice: { n: 1, gen: function () { return gameTask(5, 1, 1); } },
      sum: '따먹기 바둑에서는 상대의 <b>활로를 막아 단수</b>를 치고, 내 돌이 단수가 되면 <b>늘어서</b> 지켜요.' },
    { id: 'game7', title: '따먹기 바둑 (7줄)', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '이번에는 7줄 판이에요. 판이 넓어서 돌을 이어 두면 튼튼해요. 끊어진 돌은 활로가 적어 잡히기 쉬워요.', board: { n: 7 } },
        { t: 'do', task: function () { return gameTask(7, 2, 1); } }
      ],
      practice: { n: 1, gen: function () { return gameTask(7, 2, 1); } },
      sum: '내 돌은 <b>이어서</b> 튼튼하게, 상대의 <b>끊어진 돌</b>은 단수를 쳐서 따내요.' }
  ];

  window.MADANG = { id: 'm1', no: 1, title: '바둑판과 돌, 따내기', rank: '새싹', examN: 15,
    units: [{ title: '바둑판', lessons: u1 }, { title: '돌 놓기', lessons: u2 }, { title: '활로', lessons: u3 }, { title: '따내기', lessons: u4 }, { title: '따먹기 바둑', lessons: u5 }] };
})();
