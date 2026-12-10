/* 바둑 학습관 6마당 · 9줄 판 대국 (15걸음) — window.MADANG
   걸음 짜임은 learn.js 맨 위 설명. 연습 문제는 gen(R)이 할 때마다 새로 만들고, 답은 규칙(go.js)으로 계산함(check.js가 여러 번 만들어 점검).
   집 세기(계가) 문제: 끝난 국면을 규칙으로 만들고(경계가 분명한 흑 벽·백 벽, 공배 0~2개) GO.area로 흑 집·백 집을 셈.
   점수 = 판에서 센 집 + 문제에 적은 따낸 돌(우리나라식: 따낸 돌로 상대 집을 메우므로 따낸 돌 1개 = 1집). 덤은 백에게 6.5집. */
(function () {
  'use strict';
  var GO = window.GO, jo = GO.jo;

  /* ---------- 도우미 ---------- */
  function nm(i, n) { return GO.name(i, n); }
  function mk(n, list, v) { var o = {}; list.forEach(function (i) { o[typeof i === 'number' ? nm(i, n) : i] = v; }); return o; }
  function J() { var o = {}; [].forEach.call(arguments, function (m) { Object.keys(m || {}).forEach(function (k) { o[k] = (o[k] || []).concat(Array.isArray(m[k]) ? m[k] : [m[k]]); }); }); return o; }
  function lab(n, i, t) { var o = {}; o[typeof i === 'number' ? nm(i, n) : i] = { t: 'label', s: t }; return o; }
  function at(n, x, y) { return y * n + x; }           /* x: 왼쪽에서(0부터), y: 위에서(0부터) */
  function all(n) { var o = []; for (var i = 0; i < n * n; i++) o.push(i); return o; }
  function names(n, list) { return list.map(function (i) { return nm(i, n); }); }
  /* 9줄 판의 귀·변·중앙(1마당과 같이 가장자리에서 세 줄씩) */
  function zoneOf(i) { var x = i % 9, y = Math.floor(i / 9), a = (x <= 2 || x >= 6 ? 1 : 0) + (y <= 2 || y >= 6 ? 1 : 0); return a === 2 ? '귀' : a === 1 ? '변' : '중앙'; }
  function zone(z) { return all(9).filter(function (i) { return zoneOf(i) === z; }); }
  /* 가장 가까운 가장자리까지 거리: 0이면 1선(맨 가장자리 줄), 1이면 2선 … */
  function dist(i) { var x = i % 9, y = Math.floor(i / 9); return Math.min(x, y, 8 - x, 8 - y); }
  function lineName(d) { return (d + 1) + '선'; }
  function countOpts(R, a, unit) { var pool = []; for (var d = -3; d <= 3; d++) if (a + d >= 0) pool.push((a + d) + unit); return R.opts(a + unit, pool); }
  function fix1(v) { return String(Math.round(v * 10) / 10); }
  var KOMI = 6.5;

  /* 둘러싼 집 모양: type 'corner'|'side'|'center', 가로 w·세로 h 칸을 흑 울타리로 둘러쌈, k로 돌리기 → {p, inner, stones} */
  function encl(type, w, h, k, s) {
    var n = 9, p = GO.empty(n), inner = [], x, y, x0 = 0, y0 = 0;
    if (type === 'side') { x0 = s === undefined ? 3 : s; }
    if (type === 'center') { x0 = s === undefined ? 3 : s; y0 = 3; }
    for (y = y0; y < y0 + h; y++) for (x = x0; x < x0 + w; x++) inner.push(at(n, x, y));
    for (y = y0; y < y0 + h; y++) { if (x0 > 0) p[at(n, x0 - 1, y)] = 'b'; p[at(n, x0 + w, y)] = 'b'; }
    for (x = x0; x < x0 + w; x++) { if (y0 > 0) p[at(n, x, y0 - 1)] = 'b'; p[at(n, x, y0 + h)] = 'b'; }
    k = k || 0;
    var q = GO.xform(p, n, k), inn = inner.map(function (i) { return GO.xpt(i, n, k); });
    var reg = GO.regions(q, n).filter(function (r) { return r.pts.indexOf(inn[0]) >= 0; })[0];
    if (!reg || reg.pts.length !== w * h) throw new Error('encl: 울타리가 닫히지 않음');
    return { p: q, inner: inn, stones: q.filter(function (c) { return c === 'b'; }).length };
  }
  var ZT = { corner: '귀', side: '변', center: '중앙' };

  /* 끝난 국면(9줄): 세로줄 x마다 경계 t[x] — 위쪽 y<t 흑 집, y=t 흑돌, y=t+1 백돌, 아래 백 집.
     이웃한 줄의 t 차이를 1 이하로 두면 벽에 틈이 없음. dame개의 줄에서는 흑돌과 백돌 사이에 빈 점(공배)을 하나 둠. */
  function endBoard(R, dame, tt, k) {
    var n = 9;
    for (var tr = 0; tr < 400; tr++) {
      var t = tt ? tt.slice() : [], x, y;
      if (!tt) { t[0] = 2 + R.int(4); for (x = 1; x < n; x++) t[x] = Math.max(2, Math.min(5, t[x - 1] + R.int(3) - 1)); }
      var p = GO.empty(n), gap = {};
      var cand = []; for (x = 0; x < n; x++) if ((x === 0 || t[x - 1] === t[x]) && (x === n - 1 || t[x + 1] === t[x])) cand.push(x);
      if (cand.length < (dame || 0)) { if (tt) throw new Error('endBoard: 공배 자리 없음'); continue; }
      (R ? R.shuffle(cand) : cand).slice(0, dame || 0).forEach(function (c) { gap[c] = 1; });
      for (x = 0; x < n; x++) {
        p[at(n, x, t[x])] = 'b';
        if (gap[x]) p[at(n, x, t[x] + 2)] = 'w'; else p[at(n, x, t[x] + 1)] = 'w';
      }
      if (k === undefined) k = R ? R.int(8) : 0;
      var q = GO.xform(p, n, k), A = GO.area(q, n);
      if (!tt && Math.abs(A.b - A.w) > 10) continue;
      if (A.dame.length !== (dame || 0) || A.b + A.w + A.sb + A.sw + A.dame.length !== n * n) { if (tt) throw new Error('endBoard: 국면이 이상함'); continue; }
      return { p: q, A: A };
    }
    throw new Error('endBoard: 국면을 만들지 못함');
  }
  function terrMarks(A) { return J(mk(9, A.tb, 'zone'), mk(9, A.tw, 'dot')); }

  /* ===== 1단원 포석 ===== */
  var E33 = encl('corner', 3, 3, 0), S33 = encl('side', 3, 3, 0), C33 = encl('center', 3, 3, 0);
  var CORN = [at(9, 2, 2), at(9, 6, 2), at(9, 2, 6), at(9, 6, 6)];
  var FIRST = CORN.concat(zone('중앙'));                     /* 첫 수로 좋은 점: 귀의 화점(3-3)과 중앙 9점 */
  function spot(R, z, used) { /* 그 자리(귀·변·중앙)에서 셋째 줄 이상인 빈 점 하나 */
    var c = zone(z).filter(function (i) { return dist(i) >= 2 && (!used || used.indexOf(i) < 0); }); return R.pick(c);
  }
  var u1 = [
    { id: 'm6corner', title: '귀가 집 짓기 쉬워요', kind: 'one',
      screens: [
        { t: 'say', text: '판이 비어 있을 때 처음에 돌을 놓아 자리를 잡는 것을 <b>포석</b>이라고 해요. 포석은 보통 <b>귀 → 변 → 중앙</b> 차례로 해요.', board: { n: 9, marks: mk(9, zone('귀'), 'zone') } },
        { t: 'say', text: '왜 귀부터일까요? 귀는 판의 가장자리 두 쪽이 벽이 되어 줘요. 그래서 <b>적은 돌로 집을 지을 수 있어요</b>. <b>집</b>은 내 돌로 둘러싼 빈 점이에요.', board: { pos: E33.p, marks: mk(9, E33.inner, 'zone') } },
        { t: 'ex', text: '똑같이 집 9개를 둘러싸려면 돌이 몇 개 필요한지 견주어 봐요.', board: { n: 9 },
          frames: [{ pos: E33.p, marks: mk(9, E33.inner, 'zone'), cap: '귀: 돌 ' + E33.stones + '개로 집 9개' }, { pos: S33.p, marks: mk(9, S33.inner, 'zone'), cap: '변: 돌 ' + S33.stones + '개로 집 9개' }, { pos: C33.p, marks: mk(9, C33.inner, 'zone'), cap: '중앙: 돌 ' + C33.stones + '개로 집 9개 — 귀가 돌이 가장 적게 들어요!' }] },
        { t: 'do', task: { type: 'pick', q: '흑돌 몇 개로 귀에 집 9개를 둘러쌌나요?', opts: ['6개', '8개', '9개', '12개'], ans: E33.stones + '개', board: { pos: E33.p, marks: mk(9, E33.inner, 'zone') }, hint: ['칠한 곳 둘레의 흑돌을 하나씩 세어 봐요.', { text: '세어 볼 흑돌이에요.', marks: mk(9, all(9).filter(function (i) { return E33.p[i] === 'b'; }), 'ring') }] } }
      ],
      practice: { n: 6, gen: function (R) {
        var type = R.pick(['corner', 'side', 'center']), w = 2 + R.int(2), h = 2 + R.int(2);
        var e = encl(type, w, h, R.int(8), type === 'corner' ? 0 : 3 + R.int(4 - w)), z = ZT[type], k = R.int(3);
        var stoneM = mk(9, all(9).filter(function (i) { return e.p[i] === 'b'; }), 'ring');
        if (k === 0) return { type: 'pick', q: z + jo(z, '에').slice(z.length) + ' 지은 흑 집은 몇 개인가요?', opts: countOpts(R, w * h, '개'), ans: w * h + '개', board: { pos: e.p },
          hint: ['흑돌로 둘러싸인 빈 점을 세어요.', { text: '칠한 곳이 흑 집이에요. 세어 봐요.', marks: mk(9, e.inner, 'zone') }] };
        if (k === 1) return { type: 'pick', q: '흑돌 몇 개로 이 집을 둘러쌌나요?', opts: countOpts(R, e.stones, '개'), ans: e.stones + '개', board: { pos: e.p, marks: mk(9, e.inner, 'zone') },
          hint: ['칠한 곳 둘레의 흑돌을 세어요.', { text: '세어 볼 흑돌이에요.', marks: stoneM }] };
        return { type: 'pick', q: '집 ' + w * h + '개를 둘러쌀 때 흑돌이 가장 적게 드는 곳은 어디인가요?', opts: ['귀', '변', '중앙'], ans: '귀', board: { pos: e.p, marks: mk(9, e.inner, 'zone') },
          hint: ['판의 가장자리는 벽이 되어 줘요. 가장자리가 두 쪽이나 있는 곳은 어디인가요?', { text: '귀는 두 쪽, 변은 한 쪽이 판의 가장자리예요.', marks: mk(9, zone('귀'), 'zone') }] };
      } },
      sum: '<b>포석</b>은 판이 비어 있을 때 자리를 잡는 거예요. <b>귀</b>는 가장자리 두 쪽이 벽이 되어 줘서 <b>적은 돌로 집</b>을 지을 수 있어요.' },

    { id: 'm6order', title: '귀 → 변 → 중앙', kind: 'one',
      screens: [
        { t: 'say', text: '집 짓기가 쉬운 차례대로 자리를 잡아요. 먼저 <b>귀</b>, 귀가 다 차면 <b>변</b>, 마지막으로 <b>중앙</b>이에요.', board: { n: 9, marks: J(mk(9, zone('귀'), 'zone'), lab(9, 'a9', '1'), lab(9, 'e9', '2'), lab(9, 'e5', '3')) } },
        { t: 'ex', text: '두 사람이 포석하는 모습을 예로 봐요.', board: { n: 9 },
          frames: [{ put: ['g7', 'b'], cap: '흑: 귀' }, { put: ['c3', 'w'], cap: '백: 귀' }, { put: ['c7', 'b'], cap: '흑: 귀' }, { put: ['g3', 'w'], cap: '백: 귀 — 귀 네 곳이 모두 찼어요.' }, { put: ['e7', 'b'], cap: '흑: 변 — 흑돌 둘 사이를 넓혀요.' }, { put: ['e3', 'w'], cap: '백: 변' }, { put: ['e5', 'b'], cap: '흑: 중앙' }] },
        { t: 'do', task: { type: 'click', q: '귀가 모두 찼어요. 귀 → 변 → 중앙 차례라면 흑은 별 두 개 가운데 어디에 둘까요?', ans: ['e7'], board: { pos: '........./........./..b...b../........./........./........./..w...w../........./.........', marks: mk(9, ['e7', 'e5'], 'star') },
          hint: ['귀가 다 찼으니 이어서 변이에요.', { text: '판의 가장자리 쪽 별이에요.', marks: { e7: 'hint' } }], why: function () { return { text: '귀가 다 찼으면 이어서 변이에요. 중앙은 그 뒤예요.', marks: mk(9, zone('변'), 'zone') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var k = R.int(3);
        if (k === 0) return { type: 'pick', q: '포석은 보통 어떤 차례로 자리를 잡나요?', opts: R.shuffle(['귀 → 변 → 중앙', '중앙 → 변 → 귀', '변 → 귀 → 중앙', '중앙 → 귀 → 변']), ans: '귀 → 변 → 중앙', board: { n: 9 },
          hint: ['돌이 가장 적게 들어 집 짓기가 쉬운 곳부터예요.', { text: '가장 먼저는 칠한 곳이에요.', marks: mk(9, zone('귀'), 'zone') }] };
        var p = GO.empty(9), used = [], c = R.int(2) ? 'b' : 'w';
        if (k === 1) {
          var a = spot(R, '귀'), b = spot(R, '변'), m = spot(R, '중앙'), S = R.shuffle([a, b, m]);
          return { type: 'click', q: '빈 판이에요. 귀 → 변 → 중앙 차례라면 흑은 별 세 개 가운데 어디에 둘까요?', ans: [nm(a, 9)], board: { pos: p, marks: mk(9, S, 'star') },
            hint: ['가장 먼저 자리 잡는 곳은 귀예요.', { text: '반짝이는 별이에요.', marks: mk(9, [a], 'hint') }], why: function (s) { var z = zoneOf(GO.idx(s, 9)); return { text: '그 점은 ' + z + jo(z, '이에요').slice(z.length) + '. 빈 판에서는 귀부터 자리 잡아요.', marks: mk(9, zone('귀'), 'zone') }; } };
        }
        /* 네 귀에 돌이 하나씩 있음 → 변 */
        [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (q) {
          var c2 = zone('귀').filter(function (i) { var x = i % 9, y = Math.floor(i / 9); return dist(i) >= 2 && (x > 4) === !!q[0] && (y > 4) === !!q[1]; });
          var i = R.pick(c2); p[i] = c; c = GO.other(c); used.push(i);
        });
        var sb = R.pick(zone('변').filter(function (i) { return dist(i) === 2 && GO.nb(i, 9).concat(GO.diag(i, 9)).every(function (j) { return p[j] === '.'; }); }));
        var sm = R.pick(zone('중앙'));
        return { type: 'click', q: '네 귀에 돌이 하나씩 있어요. 귀 → 변 → 중앙 차례라면 흑은 별 두 개 가운데 어디에 둘까요?', ans: [nm(sb, 9)], board: { pos: p, marks: mk(9, R.shuffle([sb, sm]), 'star') },
          hint: ['귀가 다 찼으면 이어서 어디일까요?', { text: '반짝이는 별이에요.', marks: mk(9, [sb], 'hint') }], why: function () { return { text: '귀가 찬 뒤에는 변 차례예요. 칠한 곳이 변이에요.', marks: mk(9, zone('변'), 'zone') }; } };
      } },
      sum: '포석은 <b>귀 → 변 → 중앙</b> 차례로 해요. 집을 짓기 쉬운 곳부터 자리를 잡는 거예요.' },

    { id: 'm6first', title: '첫 수는 어디에', kind: 'one',
      screens: [
        { t: 'say', text: '가장자리에서부터 줄을 세어 <b>1선</b>(맨 가장자리 줄), <b>2선</b>, <b>3선</b>…이라고 불러요.', board: { n: 9, marks: J(lab(9, 'e1', '1'), lab(9, 'e2', '2'), lab(9, 'e3', '3'), lab(9, 'e4', '4'), lab(9, 'e5', '5')) } },
        { t: 'say', text: '9줄 판의 첫 수는 <b>귀의 화점</b>(3선과 3선이 만나는 점이라 <b>3-3</b>이라고도 해요)이나 <b>천원</b>(한가운데) 근처처럼 귀나 가운데 쪽에 많이 둬요.', board: { n: 9, marks: mk(9, FIRST, 'zone') } },
        { t: 'say', text: '<b>1선</b>(맨 가장자리)은 처음에 두지 않아요. 가장자리 바깥에는 집을 지을 땅이 없어서, 1선 돌로는 집을 거의 지을 수 없어요.', board: { pos: '........./........./........./........./........./........./........./........./....b....', marks: mk(9, ['e1'], 'bad') } },
        { t: 'do', task: { type: 'click', q: '첫 수로 좋은 점(귀의 화점이나 가운데 쪽)을 하나 눌러 보세요.', ans: names(9, FIRST), board: { n: 9 },
          hint: ['가장자리에서 셋째 줄 안쪽이에요. 1선·2선은 아니에요.', { text: '칠한 곳 가운데 아무 점이나 돼요.', marks: mk(9, FIRST, 'zone') }], why: function (s) { var d = dist(GO.idx(s, 9)); return { text: '그 점은 ' + lineName(d) + '이에요. 귀의 화점이나 가운데 쪽을 골라요.', marks: mk(9, FIRST, 'zone') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var k = R.int(3);
        if (k === 0) { var s = R.int(81), d = dist(s);
          return { type: 'pick', q: '별이 있는 점은 가장 가까운 가장자리에서 몇째 줄인가요?', opts: ['1선', '2선', '3선', '4선', '5선'], ans: lineName(d), board: { n: 9, marks: mk(9, [s], 'star') },
            hint: ['맨 가장자리 줄이 1선이에요. 별에서 가장 가까운 가장자리까지 줄을 세어 봐요.'] }; }
        if (k === 1) { var good = R.int(2), t = good ? R.pick(FIRST) : R.pick(all(9).filter(function (i) { return dist(i) === 0; }));
          return { type: 'pick', q: '첫 수로 별 점은 어떤가요?', opts: ['좋아요', '처음에는 두지 않아요'], ans: good ? '좋아요' : '처음에는 두지 않아요', board: { n: 9, marks: mk(9, [t], 'star') },
            hint: ['맨 가장자리(1선)인지 살펴봐요.', { text: '첫 수로 좋은 곳을 칠했어요.', marks: mk(9, FIRST, 'zone') }] }; }
        var p = GO.empty(9), cnt = 1 + R.int(3);
        for (var a = 0; a < cnt; a++) { var j = R.pick(all(9).filter(function (i) { return p[i] === '.' && dist(i) <= 1; })); p[j] = 'w'; }
        var ans = FIRST.filter(function (i) { return p[i] === '.'; });
        return { type: 'click', q: '흑의 첫 수예요. 귀의 화점이나 가운데 쪽의 빈 점을 하나 눌러요.', ans: names(9, ans), board: { pos: p },
          hint: ['1선·2선은 아니에요. 귀의 화점(3-3)이나 천원 근처예요.', { text: '칠한 곳 가운데 아무 점이나 돼요.', marks: mk(9, ans, 'zone') }], why: function (s) { var i = GO.idx(s, 9); return { text: p[i] !== '.' ? '빈 점을 골라요.' : '그 점은 ' + lineName(dist(i)) + '이에요. 귀의 화점이나 가운데 쪽을 골라요.', marks: mk(9, ans, 'zone') }; } };
      } },
      sum: '9줄 판의 첫 수는 <b>귀의 화점(3-3)</b>이나 <b>천원</b> 근처에 둬요. <b>1선</b>(맨 가장자리)은 처음에 두지 않아요.' }
  ];

  /* ===== 2단원 집 짓기 ===== */
  function lineWall(k, kk) { /* 아래 가장자리에서 k선에 흑 벽, k+1선에 백 벽(판 가로 전체) → 돌리기 kk */
    var p = GO.empty(9); for (var x = 0; x < 9; x++) { p[at(9, x, 9 - k)] = 'b'; p[at(9, x, 8 - k)] = 'w'; }
    var q = GO.xform(p, 9, kk || 0); return { p: q, A: GO.area(q, 9) };
  }
  var LW = [1, 2, 3].map(function (k) { return lineWall(k, 0); });
  function gapName(g) { return ['', '한 칸', '두 칸', '세 칸'][g] + ' 벌림'; }
  var u2 = [
    { id: 'm6fence', title: '울타리에 틈이 없어야 집', kind: 'one',
      screens: [
        { t: 'say', text: '<b>집</b>은 내 돌로 빈틈없이 둘러싼 빈 점이에요. 울타리에 <b>틈</b>이 있으면 바깥과 이어져서 아직 집이 아니에요.', board: { pos: E33.p, marks: mk(9, E33.inner, 'zone') } },
        { t: 'ex', text: '울타리에서 돌 하나가 빠지면 어떻게 될까요?', board: { n: 9 },
          frames: [{ pos: E33.p, marks: mk(9, E33.inner, 'zone'), cap: '빈틈없이 둘러쌌어요: 집 9개' }, { pos: (function () { var p = E33.p.slice(); p[at(9, 3, 1)] = '.'; return p; })(), marks: mk(9, [at(9, 3, 1)], 'bad'), cap: '틈이 생겼어요. 바깥과 이어져서 아직 집이 아니에요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑 울타리의 틈을 막아 집을 완성해 보세요.', good: ['d8'], board: { pos: (function () { var p = E33.p.slice(); p[at(9, 3, 1)] = '.'; return p; })() },
          hint: ['흑돌 울타리에서 돌이 빠진 곳을 찾아요.', { text: '반짝이는 점이에요.', marks: { d8: 'hint' } }], why: function () { return { text: '울타리에 빈 곳이 있어요. 거기를 막아야 해요.', marks: { d8: 'lib' } }; }, ok: '빈틈없이 둘러싸서 집 9개가 되었어요.' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var type = R.pick(['corner', 'side', 'center']), w = 1 + R.int(3), h = 1 + R.int(3);
          var e = encl(type, w, h, R.int(8), type === 'corner' ? 0 : 3 + R.int(4 - Math.min(w, 3))), p = e.p.slice();
          var wall = all(9).filter(function (i) { return p[i] === 'b'; }), hole = R.int(2) ? R.pick(wall) : -1;
          if (hole >= 0) p[hole] = '.';
          /* 바깥에 백돌 두세 개(울타리와 붙지 않게) */
          var far = all(9).filter(function (i) { return p[i] === '.' && e.inner.indexOf(i) < 0 && GO.nb(i, 9).concat(GO.diag(i, 9)).every(function (j) { return p[j] === '.' && e.inner.indexOf(j) < 0; }); });
          if (far.length < 3) continue;
          R.shuffle(far).slice(0, 2 + R.int(2)).forEach(function (i) { p[i] = 'w'; });
          var reg = GO.regions(p, 9).filter(function (r) { return r.pts.indexOf(e.inner[0]) >= 0; })[0], closed = reg.by === 'b';
          if (closed !== (hole < 0)) continue;
          if (R.int(2)) return { type: 'pick', q: '칠한 곳은 흑의 집인가요?', opts: ['집이에요', '아직 집이 아니에요'], ans: closed ? '집이에요' : '아직 집이 아니에요', board: { pos: p, marks: mk(9, e.inner, 'zone') },
            hint: ['흑돌 울타리를 한 바퀴 따라가 봐요. 틈이 있나요?', closed ? { text: '틈이 없어요. 칠한 곳은 흑돌로만 둘러싸여 있어요.', marks: mk(9, wall, 'ring') } : { text: '반짝이는 곳에 틈이 있어요.', marks: mk(9, [hole], 'hint') }] };
          if (closed) continue;
          return { type: 'stone', q: '흑 울타리의 틈을 막아 칠한 곳을 흑 집으로 만들어요.', good: [nm(hole, 9)], board: { pos: p, marks: mk(9, e.inner, 'zone') },
            hint: ['흑돌 울타리에서 돌이 빠진 곳을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(9, [hole], 'hint') }], why: function () { return { text: '울타리의 틈은 다른 곳이에요.', marks: mk(9, [hole], 'lib') }; }, ok: '빈틈없이 둘러싸서 집 ' + e.inner.length + '개가 되었어요.' };
        }
        throw new Error('m6fence');
      } },
      sum: '<b>집</b>은 내 돌로 <b>빈틈없이</b> 둘러싼 빈 점이에요. 울타리에 틈이 있으면 아직 집이 아니에요.' },

    { id: 'm6line', title: '3선은 집, 4선은 세력', kind: 'one',
      screens: [
        { t: 'say', text: '변에서 돌을 몇째 줄에 놓느냐에 따라 지을 수 있는 집의 크기가 달라져요.', board: { pos: LW[2].p, marks: mk(9, LW[2].A.tb, 'zone') } },
        { t: 'ex', text: '흑이 아래 가장자리를 따라 벽을 쌓았어요. 흑 집을 견주어 봐요.', board: { n: 9 },
          frames: [{ pos: LW[0].p, cap: '1선 벽: 흑 집 ' + LW[0].A.b + '개 — 바깥에 땅이 없어요.' }, { pos: LW[1].p, marks: mk(9, LW[1].A.tb, 'zone'), cap: '2선 벽: 흑 집 ' + LW[1].A.b + '개' }, { pos: LW[2].p, marks: mk(9, LW[2].A.tb, 'zone'), cap: '3선 벽: 흑 집 ' + LW[2].A.b + '개' }] },
        { t: 'say', text: '그래서 <b>3선</b>은 집을 짓기 좋은 줄이에요. <b>4선</b>은 집은 덜 단단하지만 가운데로 뻗어 나가기 좋아요. 이렇게 바깥으로 힘을 떨치는 것을 <b>세력</b>이라고 해요.', board: { n: 9, lines: [['r', 3], ['r', 4, 'rgba(46,170,90,.75)']] } },
        { t: 'do', task: { type: 'pick', q: '흑이 2선에 벽을 쌓았어요. 흑 집은 몇 개인가요?', opts: ['0개', '9개', '18개', '27개'], ans: LW[1].A.b + '개', board: { pos: LW[1].p }, hint: ['흑 벽과 아래 가장자리 사이의 빈 점을 세어요.', { text: '칠한 곳이 흑 집이에요. 한 줄에 9개예요.', marks: mk(9, LW[1].A.tb, 'zone') }] } }
      ],
      practice: { n: 5, gen: function (R) {
        var k = 1 + R.int(4), w = lineWall(k, R.int(8)), q = R.int(2);
        if (q === 0) return { type: 'pick', q: '흑 벽은 가장 가까운 가장자리에서 몇째 줄에 있나요?', opts: ['1선', '2선', '3선', '4선'], ans: k + '선', board: { pos: w.p },
          hint: ['흑돌 줄과 판의 가장자리 사이를 세어요. 맨 가장자리 줄이 1선이에요.'] };
        return { type: 'pick', q: '흑이 ' + k + '선에 벽을 쌓았어요. 흑 집은 몇 개인가요?', opts: R.opts(w.A.b + '개', ['0개', '9개', '18개', '27개', '36개']), ans: w.A.b + '개', board: { pos: w.p },
          hint: ['흑 벽과 가장자리 사이의 빈 점을 세요. 한 줄에 9개예요.', { text: '칠한 곳이 흑 집이에요.', marks: mk(9, w.A.tb, 'zone') }] };
      } },
      sum: '1선 벽은 집이 없고, 줄이 올라갈수록 집이 커져요. <b>3선</b>은 집 짓기 좋고, <b>4선</b>은 가운데로 뻗는 <b>세력</b>에 좋아요.' },

    { id: 'm6extend', title: '두 칸 벌림', kind: 'one',
      screens: [
        { t: 'say', text: '변에서 내 돌과 같은 줄을 따라, 사이에 빈 점 두 개를 두고 돌을 놓는 것을 <b>두 칸 벌림</b>이라고 해요.', board: { pos: '........./........./........./........./........./........./..b..b.../........./.........', marks: mk(9, ['d3', 'e3'], 'lib') } },
        { t: 'say', text: '너무 붙여 두면 집이 작고, 너무 멀리 떨어지면 상대가 사이에 들어오기 쉬워요. 3선에서 <b>두 칸 벌림</b>은 집 터를 넓히면서도 서로 도와주기 좋은 거리예요. 이렇게 하면 좋아요!', board: { pos: '........./........./........./........./........./........./..b..b.../........./.........', marks: mk(9, ['c2', 'd2', 'e2', 'f2', 'c1', 'd1', 'e1', 'f1', 'd3', 'e3'], 'zone') } },
        { t: 'ex', text: '한 칸, 두 칸, 세 칸 벌림을 견주어 봐요.', board: { n: 9 },
          frames: [{ pos: '........./........./........./........./........./........./..bb...../........./.........', cap: '붙여 두기: 단단하지만 집 터가 좁아요.' }, { pos: '........./........./........./........./........./........./..b.b..../........./.........', marks: mk(9, ['d3'], 'lib'), cap: '한 칸 벌림: 빈 점 1개' }, { pos: '........./........./........./........./........./........./..b..b.../........./.........', marks: mk(9, ['d3', 'e3'], 'lib'), cap: '두 칸 벌림: 빈 점 2개' }, { pos: '........./........./........./........./........./........./..b...b../........./.........', marks: mk(9, ['d3', 'e3', 'f3'], 'lib'), cap: '세 칸 벌림: 빈 점 3개 — 9줄 판에서는 사이가 좀 멀어요.' }] },
        { t: 'do', task: { type: 'stone', q: '흑돌에서 3선을 따라 오른쪽으로 두 칸 벌려 보세요.', good: ['f3'], board: { pos: '........./........./........./........./........./........./..b....../........./.........' },
          hint: ['흑돌과 같은 줄에서, 사이에 빈 점 두 개를 남겨요.', { text: '반짝이는 점이에요.', marks: { f3: 'hint' } }], why: function (s) { return { text: '흑돌과 같은 줄에서 빈 점 두 개를 건너뛴 점이에요.', marks: { d3: 'lib', e3: 'lib' } }; }, ok: '두 칸 벌림이에요!' } }
      ],
      practice: { n: 6, gen: function (R) {
        for (var t = 0; t < 400; t++) {
          var kk = R.int(8), p = GO.empty(9), x = R.int(9), y = 6, s = at(9, x, y);
          if (R.int(2)) { /* 몇 칸 벌림인가 */
            var g = 1 + R.int(3), x2 = x + g + 1; if (x2 > 8) continue;
            p[s] = 'b'; p[at(9, x2, y)] = 'b';
            var q = GO.xform(p, 9, kk), mid = []; for (var m = x + 1; m < x2; m++) mid.push(GO.xpt(at(9, m, y), 9, kk));
            return { type: 'pick', q: '두 흑돌은 몇 칸 벌림인가요?', opts: ['한 칸 벌림', '두 칸 벌림', '세 칸 벌림'], ans: gapName(g), board: { pos: q },
              hint: ['두 흑돌 사이에 빈 점이 몇 개인지 세어요.', { text: '사이의 빈 점이에요.', marks: mk(9, mid, 'lib') }] };
          }
          p[s] = 'b';
          var good = [-3, 3].map(function (d) { return x + d; }).filter(function (a) { return a >= 0 && a <= 8; }).map(function (a) { return at(9, a, y); });
          if (x === 2 || x === 6) [-3, 3].forEach(function (d) { var b = y + d; if (b >= 0 && b <= 8) good.push(at(9, x, b)); }); /* 귀의 3-3 돌이면 다른 변의 3선도 됨 */
          var q2 = GO.xform(p, 9, kk), gd = good.map(function (i) { return GO.xpt(i, 9, kk); }), s2 = GO.xpt(s, 9, kk);
          if (!gd.length) continue;
          return { type: 'stone', q: '흑돌에서 3선을 따라 두 칸 벌려 보세요.', good: names(9, gd), board: { pos: q2, marks: mk(9, [s2], 'star') },
            hint: ['흑돌과 같은 줄(3선)을 따라, 사이에 빈 점 두 개를 남기고 놓아요.', { text: '반짝이는 점 가운데 하나예요.', marks: mk(9, gd, 'hint') }],
            why: function () { return { text: '흑돌과 같은 3선 위에서, 빈 점 두 개를 건너뛴 점이에요.', marks: mk(9, gd, 'lib') }; }, ok: '두 칸 벌림이에요!' };
        }
        throw new Error('m6extend');
      } },
      sum: '3선에서 사이에 빈 점 두 개를 두고 놓는 <b>두 칸 벌림</b>은 집 터를 넓히면서 서로 도와주기 좋은 모양이에요.' }
  ];

  /* ===== 3단원 계가 ===== */
  var EB = endBoard(null, 0, [3, 3, 4, 4, 4, 3, 3, 3, 4], 0), EBD = endBoard(null, 2, [4, 4, 4, 3, 3, 3, 3, 4, 4], 0);
  function capPhrase(cb, cw) { return '흑이 따낸 돌 ' + cb + '개, 백이 따낸 돌 ' + cw + '개'; }
  function resultText(d) { return d > 0 ? '흑이 ' + fix1(d) + '집 이겨요' : d < 0 ? '백이 ' + fix1(-d) + '집 이겨요' : '비겼어요'; }
  function resultOpts(R, d) { /* 정답 + 다른 결과 */
    var pool = []; [-3, -2, -1, 1, 2, 3].forEach(function (e) { pool.push(resultText(d + e)); pool.push(resultText(-(d + e))); });
    pool.push(resultText(-d)); return R.opts(resultText(d), pool.filter(function (s, i, a) { return a.indexOf(s) === i; }));
  }
  var u3 = [
    { id: 'm6count', title: '끝난 판의 집 세기', kind: 'deep',
      screens: [
        { t: 'say', text: '더 둘 곳이 없으면 대국이 끝나요. 끝난 판에서 집을 세어 승부를 가리는 것을 <b>계가</b>라고 해요.', board: { pos: EB.p } },
        { t: 'say', text: '흑돌로만 둘러싸인 빈 점이 <b>흑 집</b>, 백돌로만 둘러싸인 빈 점이 <b>백 집</b>이에요. 이 학습관 문제에서는 판의 돌을 모두 산 돌로 보고 세요.', board: { pos: EB.p, marks: terrMarks(EB.A) } },
        { t: 'ex', text: '가로줄마다 세어 더하면 쉬워요.', board: { pos: EB.p },
          frames: [{ cap: '끝난 판이에요.' }, { marks: mk(9, EB.A.tb, 'zone'), cap: '파랗게 칠한 곳: 흑 집 ' + EB.A.b + '개' }, { marks: mk(9, EB.A.tw, 'dot'), cap: '초록 점: 백 집 ' + EB.A.w + '개' }] },
        { t: 'do', task: { type: 'pick', q: '이 판에서 백 집은 몇 개인가요?', opts: [EB.A.w - 2, EB.A.w - 1, EB.A.w, EB.A.w + 1].map(function (v) { return v + '개'; }), ans: EB.A.w + '개', board: { pos: EB.p },
          hint: ['백돌로 둘러싸인 빈 점을 가로줄마다 세어 더해요.', { text: '초록 점이 백 집이에요.', marks: mk(9, EB.A.tw, 'dot') }] } }
      ],
      practice: { n: 5, gen: function (R) {
        var e = endBoard(R, 0), c = R.pick(['b', 'w']), v = c === 'b' ? e.A.b : e.A.w, who = c === 'b' ? '흑' : '백';
        return { type: 'pick', q: '끝난 판이에요. ' + who + ' 집은 몇 개인가요?', opts: countOpts(R, v, '개'), ans: v + '개', board: { pos: e.p },
          hint: [who + '돌로만 둘러싸인 빈 점을 가로줄마다 세어 더해요.', { text: '표시한 곳이 ' + who + ' 집이에요.', marks: mk(9, c === 'b' ? e.A.tb : e.A.tw, c === 'b' ? 'zone' : 'dot') }] };
      } },
      sum: '끝난 판에서 집을 세어 승부를 가리는 것이 <b>계가</b>예요. 흑돌로만 둘러싸인 빈 점은 흑 집, 백돌로만 둘러싸인 빈 점은 백 집이에요.' },

    { id: 'm6dame', title: '공배는 누구의 집도 아니에요', kind: 'one',
      screens: [
        { t: 'say', text: '흑돌과 백돌 사이에 남은 빈 점은 <b>공배</b>라고 해요. 공배는 양쪽 돌에 모두 닿아 있어서 <b>누구의 집도 아니에요</b>.', board: { pos: EBD.p, marks: mk(9, EBD.A.dame, 'hi') } },
        { t: 'ex', text: '공배는 집을 셀 때 빼요.', board: { pos: EBD.p },
          frames: [{ marks: mk(9, EBD.A.dame, 'hi'), cap: '노란 점: 공배 ' + EBD.A.dame.length + '개 — 세지 않아요.' }, { marks: J(terrMarks(EBD.A), mk(9, EBD.A.dame, 'hi')), cap: '흑 집 ' + EBD.A.b + '개, 백 집 ' + EBD.A.w + '개' }] },
        { t: 'do', task: { type: 'click', q: '이 판의 공배를 모두 눌러 보세요.', ans: names(9, EBD.A.dame), all: true, board: { pos: EBD.p },
          hint: ['흑돌과 백돌 사이에 끼어 있는 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(9, EBD.A.dame, 'hint') }],
          why: function (s) { var i = GO.idx(s, 9); return { text: EBD.p[i] !== '.' ? '빈 점을 눌러요.' : EBD.A.tb.indexOf(i) >= 0 ? '그 점은 흑돌로만 둘러싸인 흑 집이에요.' : '그 점은 백돌로만 둘러싸인 백 집이에요.', marks: mk(9, [i], 'bad') }; } } }
      ],
      practice: { n: 6, gen: function (R) {
        var d = 1 + R.int(2), e = endBoard(R, d), k = R.int(3);
        if (k === 0) return { type: 'click', q: '이 판의 공배를 모두 눌러요.', ans: names(9, e.A.dame), all: true, board: { pos: e.p },
          hint: ['흑돌과 백돌 사이에 끼어 있는 빈 점을 찾아요.', { text: '반짝이는 점이에요.', marks: mk(9, e.A.dame, 'hint') }],
          why: function (s) { var i = GO.idx(s, 9); return { text: e.p[i] !== '.' ? '빈 점을 눌러요.' : e.A.tb.indexOf(i) >= 0 ? '그 점은 흑돌로만 둘러싸인 흑 집이에요.' : '그 점은 백돌로만 둘러싸인 백 집이에요.', marks: mk(9, [i], 'bad') }; } };
        if (k === 1) return { type: 'pick', q: '이 판에 공배는 몇 개인가요?', opts: ['0개', '1개', '2개', '3개'], ans: e.A.dame.length + '개', board: { pos: e.p },
          hint: ['흑돌과 백돌 사이에 끼어 있는 빈 점을 세어요.', { text: '반짝이는 점이 공배예요.', marks: mk(9, e.A.dame, 'hint') }] };
        var c = R.pick(['b', 'w']), v = c === 'b' ? e.A.b : e.A.w, who = c === 'b' ? '흑' : '백';
        return { type: 'pick', q: '공배는 빼고 세어요. ' + who + ' 집은 몇 개인가요?', opts: countOpts(R, v, '개'), ans: v + '개', board: { pos: e.p, marks: mk(9, e.A.dame, 'hi') },
          hint: ['노란 점은 공배라서 세지 않아요. ' + who + '돌로만 둘러싸인 빈 점을 세어요.', { text: '표시한 곳이 ' + who + ' 집이에요.', marks: mk(9, c === 'b' ? e.A.tb : e.A.tw, c === 'b' ? 'zone' : 'dot') }] };
      } },
      sum: '흑돌과 백돌 사이에 남은 빈 점이 <b>공배</b>예요. 공배는 누구의 집도 아니라서 세지 않아요.' },

    { id: 'm6score', title: '집과 따낸 돌로 승부', kind: 'deep',
      screens: [
        { t: 'say', text: '우리나라에서는 대국이 끝나면 <b>따낸 돌</b>을 상대 집에 넣어 메워요. 그래서 따낸 돌 1개는 1집과 같아요.', board: { pos: EB.p, marks: terrMarks(EB.A) } },
        { t: 'say', text: '이 학습관에서는 이렇게 세요. <b>내 점수 = 판에서 센 내 집 + 내가 따낸 돌</b>. 점수가 많은 쪽이 이겨요. 따낸 돌의 수는 문제에 적어 줘요.', board: { pos: EB.p, marks: terrMarks(EB.A) } },
        { t: 'ex', text: '흑이 따낸 돌 2개, 백이 따낸 돌 3개일 때 세어 봐요.', board: { pos: EB.p },
          frames: [{ marks: mk(9, EB.A.tb, 'zone'), cap: '흑: 집 ' + EB.A.b + '개 + 따낸 돌 2개 = ' + (EB.A.b + 2) + '집' }, { marks: mk(9, EB.A.tw, 'dot'), cap: '백: 집 ' + EB.A.w + '개 + 따낸 돌 3개 = ' + (EB.A.w + 3) + '집' }, { marks: terrMarks(EB.A), cap: resultText(EB.A.b + 2 - EB.A.w - 3) + '.' }] },
        { t: 'do', task: { type: 'pick', q: '흑 집 ' + EB.A.b + '개, 백 집 ' + EB.A.w + '개예요. 흑이 따낸 돌 1개, 백이 따낸 돌 4개라면 누가 이길까요?', opts: [resultText(EB.A.b + 1 - EB.A.w - 4), resultText(-(EB.A.b + 1 - EB.A.w - 4) || 1), '비겼어요'].filter(function (s, i, a) { return a.indexOf(s) === i; }), ans: resultText(EB.A.b + 1 - EB.A.w - 4), board: { pos: EB.p, marks: terrMarks(EB.A) },
          hint: ['흑 점수 = 흑 집 + 흑이 따낸 돌, 백 점수 = 백 집 + 백이 따낸 돌이에요.', '흑 ' + EB.A.b + ' + 1 = ' + (EB.A.b + 1) + '집, 백 ' + EB.A.w + ' + 4 = ' + (EB.A.w + 4) + '집이에요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var e = endBoard(R, R.int(2)), cb = R.int(5), cw = R.int(5), sb = e.A.b + cb, sw = e.A.w + cw, k = R.int(3);
        var how = '흑 ' + e.A.b + ' + ' + cb + ' = ' + sb + '집, 백 ' + e.A.w + ' + ' + cw + ' = ' + sw + '집이에요.';
        var tip = { text: '파란 곳이 흑 집, 초록 점이 백 집이에요.' + (e.A.dame.length ? ' 노란 공배는 세지 않아요.' : ''), marks: J(terrMarks(e.A), mk(9, e.A.dame, 'hi')) };
        if (k === 0) return { type: 'pick', q: '끝난 판이에요. ' + capPhrase(cb, cw) + '예요. 흑의 점수는 몇 집인가요?', opts: countOpts(R, sb, '집'), ans: sb + '집', board: { pos: e.p },
          hint: ['흑 점수 = 흑 집 + 흑이 따낸 돌이에요.', tip, '흑 ' + e.A.b + ' + ' + cb + ' = ' + sb + '집이에요.'] };
        if (k === 1) return { type: 'pick', q: '끝난 판이에요. ' + capPhrase(cb, cw) + '예요. 백의 점수는 몇 집인가요?', opts: countOpts(R, sw, '집'), ans: sw + '집', board: { pos: e.p },
          hint: ['백 점수 = 백 집 + 백이 따낸 돌이에요.', tip, '백 ' + e.A.w + ' + ' + cw + ' = ' + sw + '집이에요.'] };
        return { type: 'pick', q: '흑 집 ' + e.A.b + '개, 백 집 ' + e.A.w + '개예요. ' + capPhrase(cb, cw) + '라면 결과는 어떻게 되나요?', opts: resultOpts(R, sb - sw), ans: resultText(sb - sw), board: { pos: e.p, marks: tip.marks },
          hint: ['흑 점수 = 흑 집 + 흑이 따낸 돌, 백 점수 = 백 집 + 백이 따낸 돌이에요.', how + ' 큰 수에서 작은 수를 빼요.'] };
      } },
      sum: '<b>내 점수 = 내 집 + 내가 따낸 돌</b>(따낸 돌로 상대 집을 메우니까요). 점수가 많은 쪽이 이겨요.' },

    { id: 'm6komi', title: '덤 6.5집', kind: 'one',
      screens: [
        { t: 'say', text: '바둑은 흑이 먼저 둬서 조금 유리해요. 그래서 나중에 두는 백에게 점수를 더 줘요. 이것을 <b>덤</b>이라고 해요.', board: { pos: EB.p, marks: terrMarks(EB.A) } },
        { t: 'say', text: '덤은 보통 <b>6.5집</b>이에요(대회마다 다를 수 있어요). <b>0.5</b>가 붙어 있어서 점수가 똑같아질 수 없으니 <b>비기는 일이 없어요</b>.', board: { pos: EB.p, marks: terrMarks(EB.A) } },
        { t: 'ex', text: '흑 점수 40집, 백 점수 35집이면 누가 이길까요?', board: { n: 9 },
          frames: [{ cap: '흑 40집, 백 35집 — 덤이 없으면 흑이 5집 이겨요.' }, { cap: '백 35 + 덤 6.5 = 41.5집' }, { cap: '41.5가 40보다 크니까 백이 1.5집 이겨요!' }] },
        { t: 'do', task: { type: 'pick', q: '흑 점수 44집, 백 점수 37집이에요. 덤 6.5집을 백에게 더하면 누가 이길까요?', opts: ['흑이 이겨요', '백이 이겨요', '비겨요'], ans: '흑이 이겨요', board: { n: 9 },
          hint: ['백 점수에 6.5를 더해 봐요.', '백 37 + 6.5 = 43.5집이에요. 흑 44집과 견주어요.'] } }
      ],
      practice: { n: 6, gen: function (R) {
        var e = endBoard(R, R.int(2)), cb = R.int(4), cw = R.int(4), sb = e.A.b + cb, sw = e.A.w + cw, ww = sw + KOMI, k = R.int(3);
        var win = sb > ww ? '흑이 이겨요' : '백이 이겨요';
        if (k === 0) return { type: 'pick', q: '흑 점수 ' + sb + '집, 백 점수 ' + sw + '집이에요. 덤 6.5집을 백에게 더하면 누가 이길까요?', opts: ['흑이 이겨요', '백이 이겨요', '비겨요'], ans: win, board: { pos: e.p },
          hint: ['백 점수에 6.5를 더해 봐요. 덤 때문에 비기는 일은 없어요.', '백 ' + sw + ' + 6.5 = ' + fix1(ww) + '집이에요. 흑 ' + sb + '집과 견주어요.'] };
        if (k === 1) return { type: 'pick', q: '백 점수가 ' + sw + '집이에요. 덤 6.5집을 더하면 몇 집인가요?', opts: R.opts(fix1(ww) + '집', [fix1(ww - 1), fix1(ww + 1), fix1(sw + 6), fix1(sw + 7), fix1(sw + 5.5)].map(function (v) { return v + '집'; })), ans: fix1(ww) + '집', board: { pos: e.p },
          hint: [sw + '에 6을 더하고, 0.5를 붙여요.'] };
        return { type: 'pick', q: '끝난 판이에요. ' + capPhrase(cb, cw) + ', 백 덤 6.5집이에요. 결과는 어떻게 되나요?', opts: R.opts(resultText(sb - ww), [-3, -2, -1, 1, 2, 3].map(function (e) { return resultText(sb - ww + e); }).concat([resultText(-(sb - ww)), resultText(sb - sw)]).filter(function (s) { return s !== '비겼어요' && s !== resultText(sb - ww); })), ans: resultText(sb - ww), board: { pos: e.p, marks: J(terrMarks(e.A), mk(9, e.A.dame, 'hi')) },
          hint: ['흑 = 흑 집 + 흑이 따낸 돌, 백 = 백 집 + 백이 따낸 돌 + 덤 6.5예요.', '흑 ' + e.A.b + ' + ' + cb + ' = ' + sb + '집, 백 ' + e.A.w + ' + ' + cw + ' + 6.5 = ' + fix1(ww) + '집이에요.'] };
      } },
      sum: '먼저 두는 흑이 유리해서 백에게 <b>덤 6.5집</b>을 더해 줘요. 0.5 때문에 <b>비기는 일이 없어요</b>.' }
  ];

  /* ===== 4단원 대국 예절 ===== */
  function bankQ(R, bank, board) {
    var it = R.pick(bank);
    if (it.ox) return { type: 'pick', q: '“' + it.ox + '” 이렇게 해도 될까요?', opts: ['좋아요', '안 돼요'], ans: it.ok ? '좋아요' : '안 돼요', board: board || { n: 9 }, hint: [it.tip] };
    return { type: 'pick', q: it.q, opts: R.opts(it.a, it.w), ans: it.a, board: board || { n: 9 }, hint: [it.tip] };
  }
  var BOW = [
    { q: '대국을 시작할 때 하는 인사는 무엇인가요?', a: '“잘 부탁합니다.”', w: ['“빨리 끝내자.”', '“내가 이길 거야.”', '“잘 가.”'], tip: '고개를 숙이며 상대에게 잘 부탁한다고 해요.' },
    { q: '바둑돌은 어떻게 잡아서 놓나요?', a: '집게손가락과 가운뎃손가락 사이에 끼워요', w: ['주먹으로 꽉 쥐어요', '손바닥에 여러 개 올려요', '던져서 놓아요'], tip: '두 손가락 사이에 돌 하나를 살짝 끼워 점 위에 놓아요.' },
    { q: '돌은 통에서 언제, 몇 개 꺼내나요?', a: '둘 때마다 하나씩 꺼내요', w: ['한 줌 쥐고 있다가 놓아요', '미리 판 옆에 늘어놓아요', '상대 통에서 꺼내요'], tip: '내 차례가 되면 내 통에서 돌 하나만 꺼내 놓아요.' },
    { q: '상대가 생각하고 있을 때는 어떻게 하나요?', a: '조용히 기다려요', w: ['빨리 두라고 재촉해요', '통 속 돌을 짤그락거려요', '판 위에 손을 올려요'], tip: '상대도 생각할 시간이 필요해요.' },
    { ox: '돌을 쥐고 통 속에서 짤그락짤그락 소리를 내요.', ok: false, tip: '돌 소리는 상대가 생각하는 데 방해가 돼요.' },
    { ox: '시작할 때 고개 숙여 “잘 부탁합니다.” 하고 인사해요.', ok: true, tip: '바둑은 인사로 시작해요.' },
    { ox: '돌 하나를 집게손가락과 가운뎃손가락 사이에 끼워 놓아요.', ok: true, tip: '바둑돌을 잡는 바른 방법이에요.' },
    { ox: '한 줌 쥔 돌을 손에 들고 있다가 하나씩 놓아요.', ok: false, tip: '둘 때마다 통에서 하나씩 꺼내요.' }
  ];
  var MANNER = [
    { q: '방금 놓은 돌이 마음에 들지 않으면 어떻게 하나요?', a: '물리지 않고 그대로 둬요', w: ['얼른 다시 들어서 옮겨요', '상대 몰래 바꿔요', '판을 섞어 버려요'], tip: '한 번 놓은 돌은 다시 들지 않아요. 이것을 물리지 않는다고 해요.' },
    { q: '대국이 끝나면 판 위의 돌은 어떻게 하나요?', a: '함께 돌을 통에 담아 정리해요', w: ['진 사람만 정리해요', '그대로 두고 가요', '이긴 사람만 정리해요'], tip: '두 사람이 함께 자기 돌을 통에 담아요.' },
    { q: '대국이 끝나면 하는 인사는 무엇인가요?', a: '“잘 두었습니다.”', w: ['“다시는 안 둬.”', '“내가 더 잘했지?”', '아무 말 없이 일어나요'], tip: '이겨도 져도 서로 인사해요.' },
    { q: '졌을 때는 어떻게 하나요?', a: '“잘 두었습니다.” 하고 인사해요', w: ['돌을 쏟아 버려요', '화를 내요', '이긴 친구를 놀려요'], tip: '지는 것도 바둑을 배우는 과정이에요.' },
    { ox: '놓은 돌을 “한 번만!” 하며 다시 들어 옮겨요.', ok: false, tip: '한 번 놓은 돌은 물리지 않아요.' },
    { ox: '이긴 친구에게 “잘 두었습니다.” 하고 인사해요.', ok: true, tip: '이겨도 져도 서로 인사해요.' },
    { ox: '이겼으니까 정리는 진 친구가 혼자 해요.', ok: false, tip: '끝나면 두 사람이 함께 정리해요.' },
    { ox: '대국이 끝나고 둘이 함께 돌을 통에 담아요.', ok: true, tip: '함께 정리하면 금방 끝나요.' }
  ];
  var u4 = [
    { id: 'm6bow', title: '인사와 돌 잡기', kind: 'easy',
      screens: [
        { t: 'say', text: '바둑은 <b>인사</b>로 시작해요. 마주 앉아 고개 숙여 “잘 부탁합니다.” 하고 인사해요.', board: { n: 9 } },
        { t: 'say', text: '바둑돌은 <b>집게손가락과 가운뎃손가락 사이</b>에 끼워서, 점 위에 살짝 놓아요.', board: { pos: '........./........./........./........./....b..../........./........./........./.........', marks: { e5: 'ring' } } },
        { t: 'say', text: '돌은 내 차례가 되면 통에서 <b>하나씩</b> 꺼내요. 통 속 돌을 짤그락거리지 않고, 상대가 생각할 때는 조용히 기다려요.', board: { n: 9 } },
        { t: 'do', task: { type: 'pick', q: '바둑돌은 어떻게 잡아서 놓나요?', opts: ['집게손가락과 가운뎃손가락 사이에 끼워요', '주먹으로 꽉 쥐어요', '손바닥에 여러 개 올려요'], ans: '집게손가락과 가운뎃손가락 사이에 끼워요', board: { n: 9 }, hint: ['두 손가락 사이에 돌 하나를 끼워요.'] } }
      ],
      practice: { n: 5, gen: function (R) { return bankQ(R, BOW); } },
      sum: '“잘 부탁합니다.” 인사로 시작하고, 돌은 <b>두 손가락 사이</b>에 끼워 통에서 <b>하나씩</b> 꺼내 놓아요.' },

    { id: 'm6manner', title: '물리지 않고, 함께 정리해요', kind: 'easy',
      screens: [
        { t: 'say', text: '한 번 놓은 돌은 다시 들어 옮기지 않아요. 이것을 <b>물리지 않는다</b>고 해요. 놓기 전에 충분히 생각해요.', board: { pos: '........./........./........./........./....b..../........./........./........./.........', marks: { e5: 'tri' } } },
        { t: 'say', text: '대국이 끝나면 이겨도 져도 “잘 두었습니다.” 하고 인사해요. 그리고 <b>두 사람이 함께</b> 돌을 통에 담아 정리해요.', board: { n: 9 } },
        { t: 'do', task: { type: 'pick', q: '방금 놓은 돌이 마음에 들지 않으면 어떻게 하나요?', opts: ['물리지 않고 그대로 둬요', '얼른 다시 들어서 옮겨요', '상대 몰래 바꿔요'], ans: '물리지 않고 그대로 둬요', board: { n: 9 }, hint: ['한 번 놓은 돌은 다시 들지 않아요.'] } }
      ],
      practice: { n: 5, gen: function (R) { return bankQ(R, MANNER); } },
      sum: '놓은 돌은 <b>물리지 않아요</b>. 끝나면 “잘 두었습니다.” 인사하고 <b>함께 정리</b>해요.' }
  ];

  /* ===== 5단원 실제 대국으로 ===== */
  var LINK = '<a href="../../break/board/baduk.html" target="_blank" rel="noopener">판 놀이 바둑</a>';
  var AIQ = [
    { q: '판 놀이 바둑에서 집을 세는 9줄 바둑은 몇 단계부터인가요?', a: '4단계', w: ['1단계', '7단계', '10단계'], tip: '1~3단계는 따먹기 바둑이에요.' },
    { q: '판 놀이 바둑의 1~3단계는 어떤 바둑인가요?', a: '따먹기 바둑', w: ['덤이 있는 9줄 바둑', '19줄 바둑', '오목'], tip: '돌을 먼저 잡으면 이기는 바둑이에요.' },
    { q: '판 놀이 바둑에서 덤 6.5집이 붙는 것은 몇 단계부터인가요?', a: '7단계', w: ['1단계', '4단계', '5단계'], tip: '4~6단계는 덤이 없어요.' },
    { q: '9줄 바둑에서 더 둘 곳이 없으면 무엇을 누르나요?', a: '통과', w: ['처음부터', '되돌리기', '아무 점이나'], tip: '더 둘 곳이 없으면 ‘통과’를 눌러요.' },
    { q: '나와 인공지능이 모두 ‘통과’를 누르면 어떻게 되나요?', a: '집을 세어 승부를 가려요', w: ['처음부터 다시 둬요', '백이 한 번 더 둬요', '비긴 것으로 해요'], tip: '두 사람이 모두 통과하면 대국이 끝나요.' },
    { q: '판 놀이 바둑에서 인공지능과 둘 때 나는 무슨 돌인가요?', a: '흑', w: ['백', '아무 돌이나', '빨간 돌'], tip: '학습관에서처럼 나는 먼저 두는 흑이에요.' }
  ];
  function gameTask() {
    return { type: 'game', q: '9줄 판 따먹기 바둑 — 나는 흑, 먼저 5점을 따내면 이겨요!', game: { n: 9, goal: 5, lv: 2, max: 200 },
      hint: ['귀부터 자리를 잡고, 상대 돌 가운데 활로가 적은 돌에 단수를 쳐요.', '상대 돌이 단수라면 마지막 활로에 놓아 따내요! 내 돌이 단수면 늘어서 도망가요.'],
      winText: '이겼어요! 5점을 먼저 따냈어요.', loseTip: '내 돌은 이어서 튼튼하게, 끊어진 상대 돌은 단수를 쳐요.' };
  }
  var S19 = GO.stars(19).length;
  var u5 = [
    { id: 'm6game9', title: '9줄 판 따먹기 바둑', kind: 'deep', noExam: true,
      screens: [
        { t: 'say', text: '집 세기 대국을 하기 전에, 9줄 판에서 <b>따먹기 바둑</b>으로 몸을 풀어요. 판이 넓고, 이번에는 <b>5점</b>을 먼저 따내야 이겨요.', board: { n: 9 } },
        { t: 'do', task: function () { return gameTask(); } }
      ],
      practice: { n: 1, gen: function () { return gameTask(); } },
      sum: '넓은 9줄 판에서도 <b>이어서 튼튼하게</b>, 상대의 <b>끊어진 돌</b>은 단수를 쳐서 따내요.' },

    { id: 'm6ai', title: '인공지능과 9줄 대국', kind: 'one',
      screens: [
        { t: 'say', text: '학습관 안에는 집을 세는 대국이 없어요. 9줄 대국은 ' + LINK + '에서 해요. <b>4~6단계</b>는 9줄 판에 덤이 없어요. 여기부터 시작해요.', board: { n: 9 } },
        { t: 'say', text: '나는 흑이에요. 더 둘 곳이 없으면 <b>통과</b>를 눌러요. 나와 인공지능이 모두 통과하면 집을 세어 줘요. 거기서는 판 위에 남은 내 돌과 내 집을 함께 세요. 학습관에서 배운 세는 법과 조금 달라요.', board: { n: 9 } },
        { t: 'say', text: '<b>7단계</b>부터는 백에게 덤 6.5집이 붙어요. 이기면 한 단계 위가 열려요. 포석, 집 짓기, 예절을 떠올리며 둬 봐요!', board: { n: 9, marks: mk(9, CORN, 'zone') } },
        { t: 'do', task: { type: 'pick', q: '판 놀이 바둑에서 덤 없는 9줄 바둑은 몇 단계인가요?', opts: ['1~3단계', '4~6단계', '7~10단계'], ans: '4~6단계', board: { n: 9 }, hint: ['1~3단계는 따먹기 바둑이에요. 7단계부터 덤이 붙어요.'] } }
      ],
      practice: { n: 5, gen: function (R) { return bankQ(R, AIQ); } },
      sum: '9줄 대국은 ' + LINK + ' <b>4단계</b>부터 둬요. 더 둘 곳이 없으면 <b>통과</b>, 둘 다 통과하면 집을 세요.' },

    { id: 'm6board19', title: '19줄 판', kind: 'easy',
      screens: [
        { t: 'say', text: '어른들이 정식으로 두는 바둑판은 <b>19줄</b>이에요. 점이 19 × 19 = <b>' + 19 * 19 + '개</b>나 돼요. 9줄 판(81개)의 네 배가 넘어요.', board: { n: 9 } },
        { t: 'say', text: '19줄 판에는 화점이 <b>' + S19 + '개</b> 있어요. 9줄 판의 화점은 5개예요. 한가운데 화점은 19줄 판에서도 <b>천원</b>이에요.', board: { n: 9, marks: mk(9, GO.stars(9), 'ring') } },
        { t: 'say', text: '판이 커져도 규칙은 같아요. 귀 → 변 → 중앙 포석, 집 짓기, 계가, 덤, 예절 모두 그대로예요. 이제 이어서 할 일은 <b>실제 대국</b>이에요. 친구와, 인공지능과 많이 둬 봐요!', board: { n: 9, marks: mk(9, zone('귀'), 'zone') } },
        { t: 'do', task: { type: 'pick', q: '19줄 바둑판의 점은 모두 몇 개인가요?', opts: ['81개', '169개', '361개', '400개'], ans: 19 * 19 + '개', board: { n: 9 }, hint: ['한 줄에 점이 19개, 그런 줄이 19줄이에요.', '19 × 19를 계산해 봐요.'] } }
      ],
      practice: { n: 5, gen: function (R) {
        var k = R.int(3);
        if (k === 0) { var n = R.pick([5, 7, 9, 19]); return { type: 'pick', q: n + '줄 바둑판의 점은 모두 몇 개인가요?', opts: R.opts(n * n + '개', ['25개', '49개', '81개', '169개', '361개']), ans: n * n + '개', board: { n: 9 }, hint: ['한 줄에 점이 ' + n + '개, 그런 줄이 ' + n + '줄이에요.'] }; }
        if (k === 1) { var m = R.pick([9, 19]), s = GO.stars(m).length; return { type: 'pick', q: m + '줄 바둑판의 화점은 몇 개인가요?', opts: R.opts(s + '개', ['1개', '4개', '5개', '9개']), ans: s + '개', board: { n: 9, marks: mk(9, GO.stars(9), 'ring') }, hint: ['9줄 판은 그림처럼 5개, 19줄 판은 가로 3줄 × 세로 3줄이에요.'] }; }
        return { type: 'pick', q: '어른들이 정식으로 두는 바둑판은 몇 줄인가요?', opts: ['5줄', '9줄', '13줄', '19줄'], ans: '19줄', board: { n: 9 }, hint: ['점이 361개인 판이에요.'] };
      } },
      sum: '정식 바둑판은 <b>19줄</b>, 점 <b>361개</b>, 화점 <b>' + S19 + '개</b>예요. 규칙은 9줄 판과 같아요. 이제 <b>실제 대국</b>으로 가요!' }
  ];

  window.MADANG = { id: 'm6', no: 6, title: '9줄 판 대국', rank: '숲', examN: 15,
    units: [{ title: '포석', lessons: u1 }, { title: '집 짓기', lessons: u2 }, { title: '계가', lessons: u3 }, { title: '대국 예절', lessons: u4 }, { title: '실제 대국으로', lessons: u5 }] };
})();
