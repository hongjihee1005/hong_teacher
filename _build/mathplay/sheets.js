/* 교실 수학 놀이: 놀이마다 문제와 인쇄물. MP[놀이] = {opt 고르기, lv 단계 설명, cnt 인쇄 부수, pages(설정) → A4 쪽들} (내용과 규칙은 2026-10-07·11-26 그대로, 2026-12-27 한 파일로) */
var CP = (function () {
  function rnd(n) { return Math.floor(Math.random() * n) }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t } return a }
  function frac(s) { return String(s).replace(/(\d+)\/(\d+)/g, '<span class="fd-fr"><i>$1</i><i>$2</i></span>') }
  function page(inner, title, name, cls) { return '<div class="cp-pg' + (cls || '') + '">' + (title ? '<div class="cp-hd"><b>' + title + '</b>' + (name ? '<span>이름 ______________</span>' : '') + '</div>' : '') + inner + '<p class="cp-ft">교실 수학 놀이 · 초등교사 홍지희</p></div>' }
  return { rnd: rnd, shuffle: shuffle, frac: frac, page: page, LVN: ['쉬움', '보통', '도전'] };
})();
var MP = (function () {
  var PC = { n: '모둠 수', d: 1, max: 10 }, rule = function (t) { return '<p class="pr-rule"><b>규칙</b> ' + t + '</p>' };
  function rng(a, b, f) { var o = []; for (var x = a; x <= b; x++) f(x, o); return o }
  function groups(S, f) { var h = [], i; for (i = 0; i < S.c; i++) h.push(f(S.c > 1 ? ' (' + (i + 1) + '모둠)' : '')); return h }
  /* ---------- 수학 빙고 ---------- */
  var TOP = {
    add: { nm: '덧셈', de: ['합이 10까지', '한 자리 + 한 자리', '두 자리 + 한 자리 (받아올림)'], all: function (L) { var o = []; if (L < 2) rng(1, 9, function (x) { rng(1, 9, function (y) { if (L || x + y <= 10) o.push([x + ' + ' + y, x + y]) }) }); else rng(11, 38, function (a) { rng(2, 9, function (b) { if (a % 10 + b >= 10 && a % 10) o.push([a + ' + ' + b, a + b]) }) }); return o } },
    sub: { nm: '뺄셈', de: ['10까지의 뺄셈', '십몇 − 몇', '두 자리 − 한 자리 (받아내림)'], all: function (L) { var o = []; if (L === 0) rng(2, 10, function (a) { rng(1, a - 1, function (b) { o.push([a + ' − ' + b, a - b]) }) }); else if (L === 1) rng(10, 18, function (a) { rng(1, 9, function (b) { if (a - b >= 1 && a - b <= 9) o.push([a + ' − ' + b, a - b]) }) }); else rng(21, 49, function (a) { rng(2, 9, function (b) { if (a % 10 < b) o.push([a + ' − ' + b, a - b]) }) }); return o } },
    mul: { nm: '곱셈', de: ['2·3·4·5단', '곱셈구구 (2~9단)', '두 자리 × 한 자리 (11~19 × 2~5)'], all: function (L) { var o = [], R = [[2, 5, 2, 9], [2, 9, 2, 9], [11, 19, 2, 5]][L]; rng(R[0], R[1], function (a) { rng(R[2], R[3], function (b) { o.push([a + ' × ' + b, a * b]) }) }); return o } },
    div: { nm: '나눗셈', de: ['÷2·÷3·÷4·÷5', '곱셈구구 범위 (÷2~÷9)', '몫이 두 자리 (몫 11~19, ÷2~÷5)'], all: function (L) { var o = [], R = [[2, 5, 1, 9], [2, 9, 2, 9], [2, 5, 11, 19]][L]; rng(R[0], R[1], function (b) { rng(R[2], R[3], function (v) { if (v * b <= 99) o.push([v * b + ' ÷ ' + b, v]) }) }); return o } }
  };
  function answers(t, L) { var s = {}; TOP[t].all(L).forEach(function (q) { s[q[1]] = 1 }); return Object.keys(s).map(Number) }
  function board(t, L, n) { var A = answers(t, L), c = CP.shuffle(A).slice(0, n * n); while (c.length < n * n) c.push(A[CP.rnd(A.length)]); return CP.shuffle(c) }
  /* ---------- 짝 맞추기 ---------- */
  function clock(h, m) { var s = '<svg viewBox="0 0 100 100" class="pr-clk"><circle cx="50" cy="50" r="44" class="pr-face"/>', i; for (i = 0; i < 12; i++) { var a = i * 30 * Math.PI / 180; s += '<line x1="' + (50 + 38 * Math.sin(a)) + '" y1="' + (50 - 38 * Math.cos(a)) + '" x2="' + (50 + 43 * Math.sin(a)) + '" y2="' + (50 - 43 * Math.cos(a)) + '" stroke="#000" stroke-width="' + (i % 3 ? 1.5 : 3) + '"/>' } var ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180; return s + '<line x1="50" y1="50" x2="' + (50 + 22 * Math.sin(ha)) + '" y2="' + (50 - 22 * Math.cos(ha)) + '" stroke="#000" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="' + (50 + 34 * Math.sin(ma)) + '" y2="' + (50 - 34 * Math.cos(ma)) + '" stroke="#000" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3"/></svg>' }
  function bar(a, b, c, k) { var s = '<svg viewBox="0 0 120 ' + (k ? 30 : 40) + '" class="' + (k || 'pr-bar') + '">'; for (var i = 0; i < b; i++) s += '<rect x="' + (2 + i * 116 / b) + '" y="3" width="' + 116 / b + '" height="' + (k ? 24 : 34) + '" fill="' + (i < a ? c : '#fff') + '" stroke="#000" stroke-width="1.4"/>'; return s + '</svg>' }
  function uniq(n, f) { var s = {}, o = [], t = 0; while (o.length < n && t++ < 900) { var p = f(); if (s[p[2]]) continue; s[p[2]] = 1; o.push([p[0], p[1]]) } return o }
  function times(L) { var a = L === 0 ? 2 + CP.rnd(4) : L === 1 ? 2 + CP.rnd(8) : 11 + CP.rnd(15), b = L === 2 ? 2 + CP.rnd(5) : 2 + CP.rnd(8); return [a + ' × ' + b, String(a * b), a * b] }
  var MDE = ['2·3·4·5단', '곱셈구구 (2~9단)', '두 자리 × 한 자리'];
  var K = {
    mul: { nm: '곱셈 (식과 답)', de: MDE, mk: function (L) { return uniq(12, function () { return times(L) }) } },
    ten: { nm: '모으기', de: ['10 만들기 (점과 수)', '20 만들기', '100 만들기'], note: ['점 카드와 수 카드를 더해 10이 되면 짝이에요.', '두 수를 더해 20이 되면 짝이에요.', '두 수를 더해 100이 되면 짝이에요.'],
      mk: function (L) { var o = [], a; if (L === 0) for (a = 1; a <= 9; a++) o.push(['<span class="pr-dots">' + new Array(a + 1).join('●') + '</span>', String(10 - a)]); else if (L === 1) for (a = 1; a <= 9; a++) o.push([String(a), String(20 - a)]); else o = uniq(12, function () { var x = 11 + CP.rnd(39); return [String(x), String(100 - x), x] }); return o } },
    frac: { nm: '분수', de: ['분모가 작은 분수 (그림과 분수)', '여러 가지 분수 (그림과 분수)', '크기가 같은 분수'], note: ['', '', '크기가 같은 두 분수가 짝이에요. 막대를 그려 보거나 분모·분자에 같은 수를 곱해 보세요.'],
      mk: function (L) { if (L === 2) return [['1/2', '4/8'], ['1/3', '2/6'], ['2/3', '6/9'], ['1/4', '3/12'], ['3/4', '9/12'], ['1/5', '2/10'], ['2/5', '4/10'], ['3/5', '6/10'], ['4/5', '8/10'], ['1/6', '2/12'], ['5/6', '10/12'], ['3/8', '6/16']];
        var P = L === 0 ? [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [1, 8]] : [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [3, 8], [5, 8]]; return P.map(function (p) { return [bar(p[0], p[1], '#9fb7e8'), p[0] + '/' + p[1]] }) } },
    clock: { nm: '시계 (바늘과 시각)', de: ['정각과 30분', '5분 단위', '1분 단위'], mk: function (L) { return uniq(12, function () { var h = 1 + CP.rnd(12), m = L === 0 ? CP.rnd(2) * 30 : L === 1 ? CP.rnd(12) * 5 : 0; if (L === 2) do { m = CP.rnd(60) } while (m % 5 === 0); return [clock(h, m), h + '시 ' + (m ? m + '분' : '정각'), h + ':' + m] }) } },
    dec: { nm: '소수와 분수', de: ['소수 한 자리와 몇/10', '여러 가지 소수와 분수', '소수 두·세 자리와 기약분수, 대분수'], mk: function (L) {
        if (L === 0) return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (n) { return ['0.' + n, n + '/10'] });
        if (L === 2) return [['0.25', '1/4'], ['0.75', '3/4'], ['0.125', '1/8'], ['0.375', '3/8'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.05', '1/20'], ['1.5', '1과 1/2'], ['1.75', '1과 3/4'], ['2.25', '2와 1/4']];
        return [['0.1', '1/10'], ['0.2', '2/10'], ['0.3', '3/10'], ['0.5', '1/2'], ['0.25', '1/4'], ['0.75', '3/4'], ['0.7', '7/10'], ['0.9', '9/10'], ['0.4', '4/10'], ['0.6', '6/10'], ['0.8', '8/10'], ['1.5', '1과 1/2']] } }
  };
  var face = function (x) { return /</.test(x) ? x : CP.frac(x) };
  /* ---------- 도미노 ---------- */
  var SH = [['삼각형', 'tri'], ['사각형', 'quad'], ['원', 'circle'], ['직각삼각형', 'rtri'], ['직사각형', 'rect'], ['정사각형', 'square'], ['마름모', 'rhom'], ['사다리꼴', 'trap'], ['평행사변형', 'pgram'], ['정삼각형', 'equi'], ['정오각형', 'reg'], ['둔각삼각형', 'otri']];
  var SO = [['직육면체', 'cuboid'], ['정육면체', 'cube'], ['삼각기둥', 'prism'], ['사각뿔', 'pyramid'], ['원기둥', 'cyl'], ['원뿔', 'cone'], ['구', 'sphere'], ['직각', 'right'], ['예각', 'acute'], ['둔각', 'obtuse'], ['평행', 'para'], ['수직', 'perp']];
  /* 그림을 이렇게 불러도 틀리지 않은 이름 */
  var ALSO = { '삼각형': '직각삼각형 정삼각형 둔각삼각형', '사각형': '직사각형 정사각형 마름모 사다리꼴 평행사변형', '직사각형': '정사각형', '마름모': '정사각형', '평행사변형': '직사각형 정사각형 마름모', '사다리꼴': '직사각형 정사각형 마름모 평행사변형', '직육면체': '정육면체', '직각': '수직', '수직': '직각' };
  var DK = { shape: '도형 (그림과 이름)', mul: '곱셈 (식과 답)', solid: '입체도형과 각 (그림과 이름)' };
  /* 도미노 i = [왼쪽: 짝 i+1의 이름(답), 오른쪽: 짝 i의 그림(식)] → 한 바퀴 */
  function tiles(k, L) { var tx = function (t) { return '<b class="dm-txt">' + t + '</b>' }, P = k === 'mul' ? uniq(12, function () { return times(L) }).map(function (p) { return [tx(p[0]), tx(p[1])] }) : CP.shuffle(k === 'shape' ? SH : SO).map(function (p) { return [FIG[p[1]](), tx(p[0])] }); return P.map(function (p, i) { return { l: P[(i + 1) % 12][1], r: p[0], li: (i + 1) % 12, ri: i } }) }
  /* ---------- 분수 카드 대결 ---------- */
  var LS = [[[1, 2], [1, 4], [2, 4], [3, 4], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [1, 2], [1, 4], [3, 4], [1, 8], [3, 8], [5, 8], [7, 8], [2, 4], [4, 8], [6, 8], [2, 8], [1, 2], [3, 4]],
    [[1, 2], [1, 3], [2, 3], [1, 4], [2, 4], [3, 4], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [1, 8], [2, 8], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [1, 12], [3, 12], [4, 12], [6, 12], [8, 12], [9, 12]],
    [[2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [3, 5], [5, 8], [4, 7], [7, 12], [5, 9], [3, 7], [2, 5], [5, 12], [3, 8], [4, 9], [7, 10], [5, 7], [1, 3], [2, 7], [3, 10], [6, 9]]];
  function fcard(p, pic) { return '<div class="fw-card"><span class="fd-fr fw-f"><i>' + p[0] + '</i><i>' + p[1] + '</i></span>' + (pic ? bar(p[0], p[1], '#F0A05A', 'fw-bar') : '') + '</div>' }
  var SP = { 5: '2칸 앞으로', 11: '한 번 쉬기', 16: '2칸 뒤로', 21: '한 번 더', 26: '3칸 뒤로' }, PL = ['일', '십', '백', '천', '만', '십만'], WD = { '+': '합', '×': '곱', '−': '차' };
  return {
    TOP: TOP, answers: answers, board: board, K: K, ALSO: ALSO, face: face, tiles: tiles, LS: LS, bar: bar, SP: SP, PL: PL, WD: WD,
    bingo: { wall: 1, opt: [{ k: 't', l: [['add', '덧셈'], ['sub', '뺄셈'], ['mul', '곱셈'], ['div', '나눗셈']], d: 'mul' }, { k: 'n', l: [[3, '3 × 3'], [4, '4 × 4'], [5, '5 × 5']], d: 4 }, { k: 'w', p: 1, l: [['b', '빙고판'], ['q', '문제 목록']], d: 'b' }], cnt: { n: '학생 수', d: 24, max: 40 }, lv: function (S) { return TOP[S.t].de },
      pages: function (S) {
        var Q = TOP[S.t].all(S.v), h = [], i, k; if (S.w === 'q') return [CP.page('<div class="bg-list">' + Q.map(function (q) { return '<span>' + q[0] + ' <small>= ' + q[1] + '</small></span>' }).join('') + '</div>', '수학 빙고 문제 목록 · ' + TOP[S.t].nm + ' · ' + CP.LVN[S.v] + ' (' + TOP[S.t].de[S.v] + ') (' + Q.length + '문제, 잘라서 뽑기 상자에)')];
        for (i = 0; i < S.c; i += 2) { var two = ''; for (k = i; k < Math.min(S.c, i + 2); k++) two += '<div class="bg-one"><div class="bg-top"><b>수학 빙고 · ' + TOP[S.t].nm + '</b><span>이름 __________</span></div><div class="bg-grid" style="--n:' + S.n + '">' + board(S.t, S.v, S.n).map(function (v) { return '<span>' + v + '</span>' }).join('') + '</div></div>'; h.push(CP.page(two, '', 0, ' bg-pg')) } return h } },
    bignum: { wall: 1, opt: [{ k: 'd', l: [[3, '세 자리'], [4, '네 자리'], [5, '다섯 자리'], [6, '여섯 자리']], d: 4 }, { k: 'g', l: [['big', '가장 큰 수'], ['small', '가장 작은 수']], d: 'big' }],
      pages: function (S) { var D = S.d, h = '', k; for (k = 1; k <= 5; k++) h += '<div class="bn-one"><span class="bn-r">' + k + '판</span><table class="bn-tbl"><tr>' + PL.slice(0, D).reverse().map(function (p) { return '<th>' + p + '</th>' }).join('') + '</tr><tr>' + PL.slice(0, D).map(function () { return '<td></td>' }).join('') + '</tr></table><span class="bn-read">읽기: ____________</span></div>'; return [CP.page(h + rule('선생님(또는 모둠 친구)이 숫자 카드를 한 장씩 뽑아요. 뽑을 때마다 <b>바로</b> 빈칸 하나에 써요(바꿀 수 없어요). 칸이 다 차면 수를 읽고, <b>' + (S.g === 'big' ? '가장 큰 수' : '가장 작은 수(맨 앞자리는 0이 아니게)') + '</b>를 만든 사람이 이겨요. 큰 숫자가 나오면 어느 자리에 쓰는 게 좋을까요?'), '가장 ' + (S.g === 'big' ? '큰' : '작은') + ' 수 만들기', 1)] } },
    race: { opt: [{ k: 'o', l: [['+', '합'], ['×', '곱'], ['−', '차']], d: '+' }, { k: 'p', l: [[2, '2명'], [3, '3명'], [4, '4명']], d: 2 }],
      pages: function (S) {
        var h = '<div class="rc-board">', i, w = WD[S.o]; for (i = 0; i < 30; i++) { var r = Math.floor(i / 6), c = r % 2 ? 5 - i % 6 : i % 6; h += '<div class="rc-sq' + (SP[i] ? ' rc-sp' : '') + (i === 0 || i === 29 ? ' rc-st' : '') + '" style="grid-row:' + (5 - r) + ';grid-column:' + (c + 1) + '"><b>' + (i === 0 ? '출발' : i === 29 ? '도착' : i) + '</b>' + (SP[i] ? '<small>' + SP[i] + '</small>' : '') + '</div>' }
        return [CP.page(h + '</div><div class="rc-rule"><b>규칙</b> (2~4명, 주사위 2개, 말) ① 차례대로 주사위 2개를 굴려요. ② 두 수의 ' + w + (w === '차' ? '를' : '을') + ' 소리 내어 말해요. ③ 맞으면 <b>큰 눈의 수</b>만큼 앞으로 가요(틀리면 제자리). ④ 색칠된 칸에 멈추면 칸에 쓰인 대로 해요. ⑤ 도착에 먼저 닿는 사람이 이겨요(딱 맞지 않아도 돼요).</div>', '주사위 경주 · 두 수의 ' + w)] } },
    pairs: { opt: [{ k: 'k', l: [['mul', '곱셈'], ['ten', '모으기'], ['frac', '분수'], ['clock', '시계'], ['dec', '소수']], d: 'mul' }, { k: 'p', l: [[2, '2명'], [3, '3명'], [4, '4명']], d: 2 }], cnt: PC, lv: function (S) { return K[S.k].de },
      pages: function (S) { var Q = K[S.k]; return groups(S, function (g) { return CP.page('<div class="pr-cards">' + Q.mk(S.v).map(function (p) { return '<div class="pr-card">' + face(p[0]) + '</div><div class="pr-card pr-b">' + face(p[1]) + '</div>' }).join('') + '</div>' + rule('(2~4명) 카드를 잘라 뒤집어 놓아요. 차례대로 두 장을 뒤집어 짝이면 가져가고 한 번 더, 아니면 다시 덮어요. 짝을 많이 모은 사람이 이겨요. ' + ((Q.note || [])[S.v] || '')), '짝 맞추기 카드 · ' + Q.nm + ' · ' + CP.LVN[S.v] + g) }) } },
    domino: { opt: [{ k: 'k', l: [['shape', '도형'], ['solid', '입체도형과 각'], ['mul', '곱셈']], d: 'shape' }, { k: 'p', l: [[2, '2명'], [3, '3명'], [4, '4명']], d: 2 }], cnt: PC, lv: function (S) { return S.k === 'mul' ? MDE : null },
      pages: function (S) { return groups(S, function (g) { return CP.page('<div class="dm-grid">' + tiles(S.k, S.v).map(function (d) { return '<div class="dm-d"><div class="dm-h">' + d.l + '</div><div class="dm-h">' + d.r + '</div></div>' }).join('') + '</div>' + rule('(모둠 2~4명) 도미노 12장을 잘라 나눠 가져요. 아무 도미노나 하나 놓고, 한쪽 끝의 그림(식)과 짝이 맞는 이름(답)이 있는 도미노를 이어 붙여요. 다 이으면 한 바퀴 동그랗게 이어져요! 차례대로 이어 붙이고 먼저 다 내려놓은 사람이 이겨요.'), '도미노 · ' + DK[S.k] + (S.k === 'mul' ? ' · ' + CP.LVN[S.v] : '') + g) }) } },
    fracwar: { opt: [{ k: 'b', l: [[1, '막대 그림 있음'], [0, '막대 그림 없음']], d: 1 }], cnt: PC, lv: function () { return ['분모가 2·4·8인 분수', '분모가 2~12인 여러 가지 분수', '크기가 비슷한 분수'] },
      pages: function (S) { return groups(S, function (g) { return CP.page('<div class="fw-grid">' + LS[S.v].map(function (p) { return fcard(p, S.b) }).join('') + '</div>' + rule('(2명) 카드를 잘라 섞어 반씩 나눠 뒤집어 쌓아요. 동시에 한 장씩 뒤집어 <b>더 큰 분수</b>를 낸 사람이 두 장을 가져가요. 크기가 같으면(예: 1/2과 4/8) “전쟁!” 한 장씩 더 뒤집어 이긴 사람이 모두 가져가요. 카드를 모두 가져간 사람(또는 시간이 끝났을 때 많이 가진 사람)이 이겨요.'), '분수 카드 대결 · ' + CP.LVN[S.v] + g) }) } },
    area: { opt: [{ k: 'z', p: 1, l: [['16x20', '16칸 × 20칸 (3~4학년)'], ['20x24', '20칸 × 24칸 (5학년부터)']], d: '20x24' }],
      pages: function (S) {
        var z = S.z.split('x').map(Number), c = z[0], r = z[1], cell = Math.min(180 / c, 226 / r), g = '<div class="ar-grid" style="grid-template-columns:repeat(' + c + ',' + cell + 'mm);grid-template-rows:repeat(' + r + ',' + cell + 'mm)">' + new Array(c * r + 1).join('<i></i>') + '</div>';
        var rec = '<table class="ar-rec"><tr><th>차례</th><th>나 (넓이 식)</th><th>친구 (넓이 식)</th></tr>' + [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<tr><td>' + i + '</td><td></td><td></td></tr>' }).join('') + '<tr><th>합계</th><td></td><td></td></tr></table>';
        return [CP.page(g, '넓이 땅따먹기 · ' + c + '칸 × ' + r + '칸'), CP.page(rule('(2명, 주사위 2개, 색연필 2가지) ① 차례대로 주사위 2개를 굴려요. ② 나온 두 눈을 <b>가로·세로 칸 수</b>로 하는 직사각형을 모눈의 빈 곳에 그리고 색칠해요(다른 땅과 겹치면 안 돼요). ③ 직사각형 안에 넓이 식(예: 4 × 3 = 12)을 써요. ④ 그릴 자리가 없으면 한 번 쉬어요. 두 사람 모두 그릴 수 없으면 끝! 넓이의 합이 더 큰 사람이 이겨요.') + rec + '<div class="ar-think"><b>생각해 봐요</b> 같은 넓이 12칸을 만드는 직사각형은 몇 가지일까요? 가로와 세로를 바꿔 그리면 넓이가 같을까요?</div>', '넓이 땅따먹기 · 기록표', 1)] } }
  };
})();
