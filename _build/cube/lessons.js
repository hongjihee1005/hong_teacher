/* 루빅스 큐브 학습관 — 20차시 내용(window.CB_COURSE)
   방과후 한 학기 20차시(40분): 차시마다 📖 새로 배우기(10분) → 👆 따라 하기·연습(25분) → ✅ 확인(5분), 빠른 학생은 🚀 도전 과제.
   화면 종류: say(설명) · show(보기: 큐브가 돌아감) · follow(따라 하기: 기호대로 누름) · task(연습: 목표까지 내가 돌림, 힌트는 도우미가 찾음)
             · quiz(고르기) · hand(손으로 해 보기 체크) · more(도전 과제) · link(도구 쪽 열기)
   차시 = {no, id, title, goal, ph:{learn:[…], try:[…], check:[…], more:[…]}, teach:'선생님께'} */
(function (G) {
  'use strict';
  var C = G.CUBE, S = G.CSOLVE, A = S.ALG, at = C.at;
  var R = {
    int: function (n) { return Math.floor(Math.random() * n); },
    pick: function (a) { return a[R.int(a.length)]; },
    shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = R.int(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  };
  var YS = ['', 'y ', 'y2 ', "y' "], YB = ['', " y'", ' y2', ' y'];
  function rs(n) { var f = 'UDRLFB', a = [], l = '', l2 = ''; for (var i = 0; i < (n || 20); i++) { var m; do { m = f[R.int(6)]; } while (m === l || (m === l2 && 'UD RL FB'.indexOf(m + l) >= 0)); l2 = l; l = m; a.push(m + ['', "'", '2'][R.int(3)]); } return a.join(' '); }
  function iv(a) { return C.invert(a).join(' '); }
  function yAlg(a, k) { return k ? YS[k] + a + YB[k] : a; }  /* 다른 면을 앞으로 잡고 하는 공식 */
  function U(k) { return ['', 'U', 'U2', "U'"][k % 4]; }
  /* 처음 맞추기 방법의 어느 단계가 막 시작된 상태(무작위로 섞은 뒤 도우미로 그 단계까지) */
  function stageState(id) {
    for (var g = 0; g < 300; g++) {
      var st = C.apply(C.SOLVED, rs(22));
      for (var k = 0; k < 80; k++) { var r = S.next(st); if (r.done) break; if (r.id === id) return st; st = C.apply(st, S.movesOf(r.path)); }
    }
    return C.SOLVED;
  }
  /* 조각 묶음으로 흐리게 하기 */
  var PIECE = {}; C.PIECES.corner.concat(C.PIECES.edge).forEach(function (g) { g.forEach(function (i) { PIECE[i] = g; }); });
  for (var f = 0; f < 6; f++) PIECE[f * 9 + 4] = [f * 9 + 4];
  function has(col) { return function (i, st) { return PIECE[i].some(function (j) { return st[j] === col; }); }; }
  function kind(k) { return function (i) { return PIECE[i].length === k; }; }
  var M = {
    centers: kind(1), edges: kind(2), corners: kind(3),
    whiteEdges: function (i, st) { return PIECE[i].length === 1 || (PIECE[i].length === 2 && has('W')(i, st)); },
    white: function (i, st) { return PIECE[i].length === 1 || has('W')(i, st); },
    f2l: function (i, st) { return PIECE[i].length === 1 || !has('Y')(i, st); },
    yellow: function (i, st) { return PIECE[i].length === 1 || has('Y')(i, st); },
    topLayer: function (i) { return C.ST[i].p[1] === 1; },
    corner0: function (i) { var p = C.ST[i].p; return PIECE[i].length === 1 || (p[0] === 1 && p[2] === 1 && p[1] !== 0); }
  };
  var MV = { /* 기호 뜻(어린이 말) */
    R: '오른쪽 면을 위로', "R'": '오른쪽 면을 아래로', L: '왼쪽 면을 아래로', "L'": '왼쪽 면을 위로',
    U: '윗면을 왼쪽으로', "U'": '윗면을 오른쪽으로', D: '아랫면을 오른쪽으로', "D'": '아랫면을 왼쪽으로',
    F: '앞면을 시계 방향으로', "F'": '앞면을 시계 반대 방향으로', B: '뒷면을 시계 방향으로(뒤에서 볼 때)', "B'": '뒷면을 시계 반대 방향으로(뒤에서 볼 때)',
    y: '큐브 전체를 왼쪽으로 돌려 잡기(오른쪽 면이 앞으로)', "y'": '큐브 전체를 오른쪽으로 돌려 잡기(왼쪽 면이 앞으로)', y2: '큐브 전체를 반 바퀴 돌려 잡기',
    M: '가운데 세로줄을 아래로(L처럼)', "M'": '가운데 세로줄을 위로'
  };
  function mvText(m) { if (MV[m]) return MV[m]; if (m.slice(-1) === '2') return (MV[m[0]] || m[0]).replace(/으로.*$/, '으로') + ' 두 번(반 바퀴)'; return m; }
  function alg(a, big) { return '<span class="cb-alg' + (big ? ' big' : '') + '">' + C.str(a).replace(/'/g, '′') + '</span>'; }
  var TIP = function (t) { return '<div class="cb-tip">' + t + '</div>'; };
  var BOX = function (t) { return '<div class="cb-box">' + t + '</div>'; };
  var DAISY = C.apply(C.SOLVED, 'F2 R2 B2 L2');

  /* 확인 문제 은행(차시 확인 + 마당 확인 시험) */
  var Q = {};
  function q(id, f) { Q[id] = f; }
  q('opp', function () { var p = R.pick([['흰색', '노랑'], ['노랑', '흰색'], ['빨강', '주황'], ['주황', '빨강'], ['파랑', '초록'], ['초록', '파랑']]);
    return { q: p[0] + ' 가운데 조각의 맞은편(반대쪽) 면은 무슨 색일까요?', a: p[1], opts: ['흰색', '노랑', '빨강', '주황', '파랑', '초록'].filter(function (x) { return x !== p[0]; }), why: '맞은편 짝: 흰색↔노랑, 빨강↔주황, 파랑↔초록. 가운데 조각은 움직이지 않으니 짝도 바뀌지 않아요.' }; });
  q('count', function () { var p = R.pick([['가운데 조각', '6개'], ['모서리 조각', '12개'], ['꼭짓점 조각', '8개']]);
    return { q: '3×3 큐브에서 ' + p[0] + '은 모두 몇 개일까요?', a: p[1], opts: ['6개', '8개', '12개', '26개'], why: '가운데 6개(면마다 1개) · 모서리 12개(색 2개) · 꼭짓점 8개(색 3개), 모두 26개예요.' }; });
  q('stickers', function () { var p = R.pick([['모서리 조각', '2개'], ['꼭짓점 조각', '3개'], ['가운데 조각', '1개']]);
    return { q: p[0] + '에는 색이 몇 개 붙어 있을까요?', a: p[1], opts: ['1개', '2개', '3개', '4개'], why: '가운데 1색 · 모서리 2색 · 꼭짓점 3색이에요.' }; });
  q('notation', function () { var m = R.pick(['R', "R'", 'L', "L'", 'U', "U'", 'F', "F'", 'D', "D'"]);
    var others = R.shuffle(Object.keys(MV).filter(function (k) { return k !== m && /^[RLUFD]'?$/.test(k); })).slice(0, 3);
    return { q: '기호 <b>' + m.replace("'", '′') + '</b>는 어떻게 돌리는 걸까요?', a: MV[m], opts: [MV[m]].concat(others.map(function (k) { return MV[k]; })), why: m.replace("'", '′') + ' = ' + MV[m] + '. 작은 따옴표(′)가 붙으면 반대 방향이에요.' }; });
  q('notation2', function () { var m = R.pick(['R2', 'U2', 'F2']);
    return { q: '기호 <b>' + m + '</b>는 무슨 뜻일까요?', a: m[0] + '를 두 번(반 바퀴) 돌리기', opts: [m[0] + '를 두 번(반 바퀴) 돌리기', m[0] + '를 반대 방향으로 돌리기', m[0] + '를 세 번 돌리기', '큐브 두 개를 돌리기'], why: '2가 붙으면 반 바퀴(두 번)예요. 어느 쪽으로 돌려도 결과가 같아요.' }; });
  q('inverse', function () { var p = R.pick([["R U", "U′ R′"], ["R U R′", "R U′ R′"], ["F R", "R′ F′"], ["U R′", "R U′"]]);
    return { q: '<span class="cb-alg">' + p[0].replace(/′/g, '′') + '</span>을 하고 처음으로 되돌리려면?', a: p[1], opts: R.shuffle([p[1], p[0], p[0].split(' ').reverse().join(' '), p[1].split(' ').reverse().join(' ')]).filter(function (x, i, a) { return a.indexOf(x) === i; }), why: '거꾸로 돌아가려면 마지막에 한 것부터, 방향을 반대로 해요.' }; });
  q('daisy', function () { return { q: '흰 꽃은 어느 면 가운데에 흰 모서리 4개를 모은 모양일까요?', a: '노란 면 가운데 둘레', opts: ['노란 면 가운데 둘레', '흰 면 가운데 둘레', '초록 면 가운데 둘레', '아무 면이나'], why: '노란 가운데(노랑 면) 둘레에 흰 꽃잎 4개를 모으고, 하나씩 아래(흰 면)로 내려 흰 십자를 만들어요.' }; });
  q('crossmatch', function () { return { q: '흰 꽃잎을 아래로 내리기 전에 무엇을 맞춰야 할까요?', a: '꽃잎의 옆면 색과 그 면 가운데 색', opts: ['꽃잎의 옆면 색과 그 면 가운데 색', '꽃잎끼리 색', '아무것도 맞추지 않아요', '노란 면 꼭짓점 색'], why: 'U로 윗면을 돌려 꽃잎 옆 색이 가운데와 같아지면(ㅗ 모양) 그 면을 두 번(F2처럼) 돌려 내려요.' }; });
  q('sexyCount', function () { var p = R.pick([['오른쪽', '1번'], ['위', '3번'], ['앞', '5번']]);
    return { q: '흰 꼭짓점을 앞-오른쪽-위에 놓았어요. 흰색이 <b>' + p[0] + '</b>을 보고 있으면 오른손 공식(R U R′ U′)을 몇 번 하면 될까요?', a: p[1], opts: ['1번', '3번', '5번', '6번'], why: '흰색이 오른쪽 1번 · 위 3번 · 앞 5번. 몰라도 맞을 때까지 되풀이하면 돼요(6번 하면 처음으로 돌아와요).' }; });
  q('midDir', function () { var r = R.int(2); return { q: '2층 모서리의 윗면 색이 <b>' + (r ? '오른쪽' : '왼쪽') + ' 면 가운데</b> 색과 같아요(앞면 색은 맞춤). 어느 공식을 할까요?', a: r ? '오른쪽으로 넣기' : '왼쪽으로 넣기', opts: ['오른쪽으로 넣기', '왼쪽으로 넣기', '노란 십자 공식', '오른손 공식 6번'], why: '윗면 색이 가리키는 쪽으로 넣어요.' }; });
  q('ycShape', function () { var p = R.pick([['점(가운데만)', '아무 쪽에서나 공식 한 번'], ['ㄱ 모양', '뒤-왼쪽(9시·12시)에 놓고 공식'], ['일자 모양', '가로로 눕혀 놓고 공식']]);
    return { q: '노란 면이 <b>' + p[0] + '</b>이에요. 어떻게 할까요?', a: p[1], opts: ['아무 쪽에서나 공식 한 번', '뒤-왼쪽(9시·12시)에 놓고 공식', '가로로 눕혀 놓고 공식', '오른손 공식 6번'], why: '점 → ㄱ → 일자 → 십자. ㄱ은 뒤-왼쪽, 일자는 가로로 놓고 F R U R′ U′ F′.' }; });
  q('sune', function () { var p = R.pick([['1개(물고기)', '앞-왼쪽 꼭짓점의 노란색이 위'], ['0개', '앞-왼쪽 꼭짓점의 노란색이 왼쪽'], ['2개', '앞-왼쪽 꼭짓점의 노란색이 앞']]);
    return { q: '노란 십자를 만든 뒤, 위를 보는 노란 꼭짓점이 <b>' + p[0] + '</b>예요. 어떻게 잡고 노란 면 공식을 할까요?', a: p[1], opts: ['앞-왼쪽 꼭짓점의 노란색이 위', '앞-왼쪽 꼭짓점의 노란색이 왼쪽', '앞-왼쪽 꼭짓점의 노란색이 앞', '아무렇게나'], why: '1개면 물고기 머리를 앞-왼쪽에, 0개면 노란색이 왼쪽을, 2개면 노란색이 앞을 보게 잡아요.' }; });
  q('headlight', function () { return { q: '3층 꼭짓점 자리 공식은 같은 색 꼭짓점 두 개(눈 모양)를 어디에 두고 할까요?', a: '뒤', opts: ['뒤', '앞', '오른쪽', '아래'], why: '눈 모양을 뒤로 보내고 공식. 눈이 없으면 아무 데서나 한 번 하면 눈이 생겨요.' }; });
  q('ubar', function () { return { q: '3층 모서리 자리 공식은 다 맞은 옆면(한 줄)을 어디에 두고 할까요?', a: '뒤', opts: ['뒤', '앞', '왼쪽', '위'], why: '다 맞은 면을 뒤로. 한 번 해서 안 맞으면 한 번 더 해요.' }; });
  q('order', function () { var p = R.pick([['R', '4번'], ['R U R′ U′', '6번'], ['R2', '2번']]);
    return { q: '<span class="cb-alg">' + p[0] + '</span>을 몇 번 되풀이하면 처음 상태로 돌아올까요?', a: p[1], opts: ['2번', '4번', '6번', '105번'], why: 'R은 4번, R2는 2번, R U R′ U′은 6번이면 돌아와요. R U는 105번이에요!' }; });
  q('states', function () { return { q: '3×3 큐브를 섞어서 나올 수 있는 모양은 모두 몇 가지쯤일까요?', a: '약 4,300경 가지', opts: ['약 4,300경 가지', '약 100만 가지', '약 43억 가지', '셀 수 없이 끝이 없다'], why: '43,252,003,274,489,856,000가지(약 4,325경). 아주 많지만 끝이 있는 수예요.' }; });
  q('god', function () { return { q: '어떻게 섞인 큐브든 몇 번 안에 맞출 수 있다고 밝혀졌을까요?(한 면 돌리기를 한 번으로 셀 때)', a: '20번', opts: ['20번', '6번', '50번', '100번'], why: '2010년 컴퓨터로 모든 경우를 따져 20번이면 된다는 것이 밝혀졌어요(신의 수).' }; });
  q('ao5', function () { var t = R.shuffle([R.int(20) + 40, R.int(20) + 60, R.int(20) + 70, R.int(10) + 50, R.int(10) + 30]).map(function (x) { return x; });
    var s = t.slice().sort(function (a, b) { return a - b; }), mid = s.slice(1, 4), avg = Math.round((mid[0] + mid[1] + mid[2]) / 3 * 10) / 10;
    var o = R.shuffle([avg, Math.round(t.reduce(function (a, b) { return a + b; }, 0) / 5 * 10) / 10, s[0], s[2] + 0.5]).filter(function (x, i, a) { return a.indexOf(x) === i; });
    return { q: '다섯 번 잰 기록(초): <b>' + t.join(' · ') + '</b>. 가장 빠른 것과 가장 느린 것을 빼고 나머지 세 기록의 평균은?', a: avg + '초', opts: o.map(function (x) { return x + '초'; }), why: '빼고 남은 ' + mid.join(', ') + '의 평균 = ' + (mid[0] + mid[1] + mid[2]) + ' ÷ 3 ≈ ' + avg + '초(소수 첫째 자리까지).' }; });
  q('two', function () { return { q: '2×2 큐브에는 어떤 조각만 있을까요?', a: '꼭짓점 조각 8개', opts: ['꼭짓점 조각 8개', '모서리 조각 12개', '가운데 조각 6개', '모든 조각 26개'], why: '2×2는 꼭짓점 조각 8개뿐이에요. 그래서 3×3의 꼭짓점 맞추는 방법을 그대로 쓸 수 있어요.' }; });
  q('mosaic', function () { return { q: '큐브 12개를 가로 4개·세로 3개로 놓아 한 면씩 쓰면 그림은 몇 칸×몇 칸이 될까요?', a: '가로 12칸 × 세로 9칸', opts: ['가로 12칸 × 세로 9칸', '가로 4칸 × 세로 3칸', '가로 9칸 × 세로 12칸', '가로 12칸 × 세로 12칸'], why: '큐브 한 면이 3×3칸이니 4×3 = 12, 3×3 = 9칸이에요.' }; });
  q('stageOrder', function () { var st = ['흰 십자', '1층 꼭짓점', '2층 모서리', '노란 십자', '노란 면', '3층 꼭짓점 자리', '3층 모서리 자리'], i = R.int(st.length - 1);
    return { q: '<b>' + st[i] + '</b> 다음에 하는 단계는?', a: st[i + 1], opts: R.shuffle(st.filter(function (x) { return x !== st[i]; })).slice(0, 3).concat([st[i + 1]]).filter(function (x, k, a) { return a.indexOf(x) === k; }), why: '흰 꽃 → 흰 십자 → 1층 꼭짓점 → 2층 모서리 → 노란 십자 → 노란 면 → 3층 꼭짓점 자리 → 3층 모서리 자리.' }; });
  q('center', function () { return { q: '가운데 조각은 돌리면 어떻게 될까요?', a: '제자리에서 돌기만 하고 자리는 그대로', opts: ['제자리에서 돌기만 하고 자리는 그대로', '다른 면으로 옮겨 가요', '모서리 조각과 자리를 바꿔요', '빠져요'], why: '가운데 조각은 움직이지 않아요. 그래서 가운데 색이 그 면의 색이에요.' }; });
  q('fingers', function () { return { q: '손가락 돌리기에서 U(윗면을 왼쪽으로)는 주로 어떻게 할까요?', a: '오른손 집게손가락으로 앞쪽 윗줄을 밀기', opts: ['오른손 집게손가락으로 앞쪽 윗줄을 밀기', '두 손으로 큐브 전체를 돌리기', '왼손 엄지로 아랫줄을 밀기', '큐브를 책상에 대고 돌리기'], why: 'U는 오른손 집게손가락으로 윗줄을 왼쪽으로 툭 밀어요. 손목은 R·R′에 써요.' }; });

  /* ---------- 20차시 ---------- */
  var L = [];
  function les(o) { L.push(o); }
  function task(o) { o.t = 'task'; return o; }
  function show(h, text, set, a, o) { return Object.assign({ t: 'show', h: h, text: text, set: set || C.SOLVED, alg: a }, o || {}); }
  function say(h, text, cube, o) { return Object.assign({ t: 'say', h: h, text: text, cube: cube }, o || {}); }
  function follow(h, text, set, a, o) { return Object.assign({ t: 'follow', h: h, text: text, set: set || C.SOLVED, alg: a }, o || {}); }
  function hand(h, text, list) { return { t: 'hand', h: h, text: text, list: list }; }
  function quiz(ids) { return { t: 'quiz', ids: ids }; }
  function more(h, text, o) { return Object.assign({ t: 'more', h: h, text: text }, o || {}); }

  /* 1마당 ① */
  les({ id: 'l1', title: '큐브와 친해지기 · 조각과 기호', goal: '큐브 조각 26개의 종류와 색 짝을 알고, 면 이름 기호 U D R L F B와 ′·2를 읽어요.',
    learn: [
      say('큐브는 조각 26개로 되어 있어요', '<p>겉에서 보이는 작은 정육면체(조각)는 <b>26개</b>예요. 세 종류가 있어요.</p><ul><li><b>가운데 조각 6개</b> — 면마다 한가운데, 색 1개</li><li><b>모서리 조각 12개</b> — 두 면 사이, 색 2개</li><li><b>꼭짓점 조각 8개</b> — 세 면이 만나는 곳, 색 3개</li></ul><p>오른쪽 큐브를 끌어서 이리저리 둘러보세요.</p>', { mask: 'edges' }, { cap: '밝게 보이는 것이 모서리 조각 12개예요.', toggles: [['가운데', 'centers'], ['모서리', 'edges'], ['꼭짓점', 'corners'], ['모두', '']] }),
      say('가운데 조각은 움직이지 않아요', '<p>면을 아무리 돌려도 <b>가운데 조각은 제자리</b>에서 돌기만 해요. 그래서 가운데 색이 곧 <b>그 면의 색</b>이에요.</p><p>맞은편 색 짝도 늘 같아요: <b>흰색↔노랑 · 빨강↔주황 · 파랑↔초록</b>.</p>' + TIP('이 학습관에서는 <b>노란 면을 위, 초록 면을 앞</b>으로 들어요. 그러면 오른쪽은 주황, 왼쪽은 빨강, 아래는 흰색이에요.'), { labels: 'ko' }),
      say('면 이름 기호', '<p>큐브를 든 채로 보이는 면에 이름을 붙여요(영어 첫 글자).</p><ul><li><b>U</b> 위(Up) · <b>D</b> 아래(Down)</li><li><b>R</b> 오른쪽(Right) · <b>L</b> 왼쪽(Left)</li><li><b>F</b> 앞(Front) · <b>B</b> 뒤(Back)</li></ul><p>기호 하나 = 그 면을 <b>그 면을 바라볼 때 시계 방향으로 4분의 1바퀴</b>.</p>' + BOX('<b>′</b>(프라임)이 붙으면 반대 방향: ' + alg("R'") + ' · <b>2</b>가 붙으면 반 바퀴: ' + alg('R2')), { labels: true }),
      show('보기: R과 R′', '<p>' + alg('R') + ' 오른쪽 면을 <b>위로</b>, ' + alg("R'") + ' 오른쪽 면을 <b>아래로</b>. 두 번 하면 제자리예요.</p><p>▶을 눌러 보세요. 한 걸음씩도 볼 수 있어요.</p>', C.SOLVED, "R R'"),
      show('보기: U, F, L, D', '<p>' + alg('U') + ' 윗면을 왼쪽으로 · ' + alg('F') + ' 앞면을 시계 방향으로 · ' + alg('L') + ' 왼쪽 면을 <b>아래로</b> · ' + alg('D') + ' 아랫면을 <b>오른쪽으로</b>.</p>' + TIP('L과 D는 R·U와 반대쪽에 있어서 움직이는 방향이 거꾸로 보여요. "그 면을 바라볼 때 시계 방향"을 떠올리세요.'), C.SOLVED, "U U' F F' L L' D D'")
    ],
    try: [
      follow('따라 하기: 기호대로 돌려요', '<p>아래 기호를 차례로 눌러 보세요. 지금 할 기호에 색이 칠해져요.</p>', C.SOLVED, "R U R' U'"),
      follow('따라 하기: 반 바퀴', '<p>2가 붙은 기호는 같은 단추를 두 번 눌러도 되고 <b>2</b> 단추를 써도 돼요.</p>', C.SOLVED, "R2 U2 F2"),
      task({ h: '연습: 처음으로 되돌리기', text: '<p>큐브를 조금 돌려 놓았어요. 한 일을 거꾸로 하면 처음으로 돌아가요. 맞춰 보세요.</p>', n: 3,
        gen: function () { var a = R.pick(['R', 'U', "F'", 'R U', "U R'", 'F R', "L U'", 'R2 U']); return { set: C.apply(C.SOLVED, a), note: '섞은 차례: ' + alg(a) + ' → 거꾸로: ' + alg(iv(a)), hintAlg: iv(a), stage: 'none' }; }, goal: 'solved' }),
      quiz(['count', 'stickers', 'opp', 'notation'])
    ],
    check: [quiz(['center', 'opp', 'notation2'])],
    more: [more('도전: 기호 받아쓰기', '<p>짝꿍이 진짜 큐브를 한 번씩 돌리면, 그 돌리기를 기호로 써 보세요(예: R′, U2). 다섯 번 맞히면 역할을 바꿔요.</p>')],
    teach: '진짜 큐브를 한 사람에 하나씩 나눠 주고, 노란 면 위·초록 면 앞으로 드는 약속부터 정하세요. 이 학습관 색 배치는 흰 면을 위, 초록 면을 앞으로 들었을 때 오른쪽이 빨강인 흔한 배치예요(다른 배치의 큐브면 가운데 색 이름만 바꿔 읽으면 돼요).'
  });
  /* ② */
  les({ id: 'l2', title: '기호 따라 돌리기 · 섞는 약속 · 흰 꽃', goal: '기호를 보고 큐브를 돌리고, 같은 섞기로 친구와 같은 큐브를 만들며, 노란 가운데 둘레에 흰 꽃을 만들어요.',
    learn: [
      say('큐브 전체를 돌려 잡기 y', '<p>면이 아니라 <b>큐브 전체</b>를 손에서 돌려 잡는 것도 있어요.</p><ul><li>' + alg('y') + ' 큐브 전체를 왼쪽으로 돌려 잡기(오른쪽 면이 앞으로 와요)</li><li>' + alg("y'") + ' 오른쪽으로 돌려 잡기</li></ul><p>조각의 자리는 그대로이고 보는 쪽만 바뀌어요.</p>', null),
      say('섞는 약속', '<p>모두 같은 큐브로 연습하려면 <b>섞는 약속</b>이 필요해요.</p><ol><li>맞춘 큐브를 <b>노란 면 위, 초록 면 앞</b>으로 들어요.</li><li>선생님이 불러 주는(또는 화면의) 섞기 기호 20개를 차례로 돌려요.</li><li>짝꿍과 큐브를 맞대어 보면 똑같아야 해요.</li></ol>' + TIP('한 번 틀리면 처음부터 다시! 섞기를 끝까지 맞게 하는 것도 연습이에요.'), null),
      say('흰 꽃이 뭐예요?', '<p>처음 맞추기의 첫 단계는 <b>흰 꽃</b>이에요. 노란 가운데 둘레에 <b>흰색 모서리 4개</b>를 흰색이 위를 보게 모아요. 가운데가 노란 꽃술, 흰 모서리가 꽃잎이에요.</p>', { set: DAISY, mask: 'whiteEdges' }),
      show('보기: 꽃잎 하나 올리기', '<p>흰 모서리가 옆면 가운데 줄에 있으면, 그 면을 돌려 위로 올려요. 이미 그 자리에 꽃잎이 있으면 먼저 ' + alg('U') + '로 비켜 두어요(꽃잎을 떨어뜨리지 않기!).</p>', C.apply(DAISY, "R'"), 'R', { mask: 'whiteEdges' }),
      say('꽃잎 찾는 곳 세 군데', '<ul><li><b>옆면 가운데 줄</b>: 그 옆면(R, L 등)을 돌려 바로 올리기</li><li><b>아랫면(흰 면 쪽)</b>: 위 빈자리를 맞춘 뒤 그 면을 두 번(F2처럼) 돌려 올리기</li><li><b>옆면 윗줄·아랫줄(흰색이 옆을 봄)</b>: 그 면을 돌려 가운데 줄로 옮긴 뒤 위처럼</li></ul>' + TIP('올리기 전에 늘 <b>"그 자리 위에 꽃잎이 있나?"</b> 살피고, 있으면 U로 비켜요.'), { set: C.apply(DAISY, "R' U F2"), mask: 'whiteEdges' })
    ],
    try: [
      follow('따라 하기: 섞기 연습', '<p>섞는 약속대로 기호 8개를 따라 돌려 보세요.</p>', C.SOLVED, "F R U' L2 D B' R2 U"),
      task({ h: '연습: 꽃잎 하나 더', text: '<p>흰 모서리 하나를 노란 가운데 둘레로 올려 꽃잎을 하나 더 만드세요. 흰색이 위를 보아야 해요.</p>', n: 4,
        gen: function () { var st; do { st = C.apply(C.SOLVED, rs(18)); } while (C.CHK.petals(st) + C.CHK.cross(st) > 2); var k = C.CHK.petals(st); return { set: st, goal: function (s) { return C.CHK.petals(s) > k; }, stage: 'petals', mask: 'whiteEdges', note: '지금 꽃잎 ' + k + '개 → ' + (k + 1) + '개로' }; } }),
      task({ h: '연습: 흰 꽃 완성', text: '<p>꽃잎 4개를 모두 모아 흰 꽃을 완성해 보세요.</p>', n: 1,
        gen: function () { var st; do { st = C.apply(C.SOLVED, rs(18)); } while (C.CHK.cross(st) > 0); return { set: st, goal: function (s) { return C.CHK.petals(s) === 4; }, stage: 'petals', mask: 'whiteEdges' }; } }),
      hand('손으로 해 보기', '<p>진짜 큐브로 해요.</p>', ['짝꿍과 같은 섞기 20개로 섞고 두 큐브를 맞대어 봤어요.', '진짜 큐브로 흰 꽃을 만들었어요.', '꽃잎을 떨어뜨리지 않으려고 U로 비켜 본 적이 있어요.'])
    ],
    check: [quiz(['daisy', 'notation', 'inverse'])],
    more: [more('도전: 흰 꽃 빨리 만들기', '<p>섞은 뒤 흰 꽃을 몇 초 만에 만드는지 재어 보세요. 30초 안에 만들면 대단해요!</p>', { link: ['timer.html', '⏱️ 타이머 열기'] })],
    teach: '섞기 기호는 타이머 쪽(타이머 › 섞기 만들기)에서 새로 만들 수 있어요. 처음 섞을 때는 기호 8~10개로 짧게 시작해도 좋아요.'
  });
  /* ③ */
  les({ id: 'l3', title: '흰 십자', goal: '흰 꽃잎을 하나씩 옆면 색에 맞춰 아래로 내려 흰 십자를 만들어요.',
    learn: [
      say('흰 꽃에서 흰 십자로', '<p>흰 꽃이 되었으면 꽃잎을 하나씩 <b>아래(흰 면)</b>로 내려요. 다 내리면 흰 면에 <b>십자</b>가 생기고, 옆면 가운데 줄과 색이 맞아요.</p>', { set: C.SOLVED, mask: 'whiteEdges', rx: 30 }),
      show('보기: 꽃잎 하나 내리기', '<ol><li>' + alg('U') + '를 돌려 꽃잎의 <b>옆면 색</b>이 그 면 <b>가운데 색과 같게</b> 맞춰요(ㅗ 모양이 생겨요).</li><li>그 면을 <b>두 번</b> 돌려요(앞이면 ' + alg('F2') + ').</li></ol>', C.apply(DAISY, 'U'), "U' F2", { mask: 'whiteEdges' }),
      say('왜 두 번 돌릴까요?', '<p>반 바퀴(2) 돌리면 위에 있던 꽃잎이 그대로 <b>아래로</b> 가고, 흰색은 아래를 보게 돼요. 옆면 색은 이미 맞춰 두었으니 흰 십자의 한 팔이 완성돼요.</p>' + TIP('다 내린 뒤 큐브를 뒤집어 흰 면을 보세요. 십자 + 옆면 가운데 줄 색이 맞으면 성공!'), { set: C.apply(DAISY, 'F2'), mask: 'whiteEdges' })
    ],
    try: [
      follow('따라 하기: 첫 꽃잎 내리기', '<p>U로 맞추고 F2로 내려요.</p>', C.apply(DAISY, 'U'), "U' F2", { mask: 'whiteEdges' }),
      task({ h: '연습: 흰 꽃 → 흰 십자', text: '<p>흰 꽃에서 시작해요. 꽃잎을 하나씩 옆면 색에 맞춰 내려 흰 십자를 만드세요.</p>', n: 3,
        gen: function () { var st = stageState('cross'); return { set: st, goal: function (s) { return C.CHK.cross(s) === 4; }, stage: 'cross', mask: 'whiteEdges' }; } }),
      task({ h: '연습: 처음부터 흰 십자', text: '<p>섞인 큐브에서 흰 꽃을 만들고 흰 십자까지 가 보세요.</p>', n: 1,
        gen: function () { return { set: C.apply(C.SOLVED, rs(20)), goal: function (s) { return C.CHK.cross(s) === 4; }, stage: 'any', mask: 'whiteEdges' }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 흰 십자를 만들고 옆면 가운데 줄 색이 맞는지 확인했어요.', '흰 십자를 세 번 만들었어요.'])
    ],
    check: [quiz(['crossmatch', 'daisy', 'notation2'])],
    more: [more('도전: 꽃 없이 바로 십자?', '<p>흰 꽃 없이 흰 모서리를 바로 아래로 보낼 수도 있어요. 13차시에서 배우지만 먼저 생각해 보세요: 흰 모서리가 앞면 가운데 줄 오른쪽에 있으면 어떻게 아래로 보낼까요?</p>')],
    teach: '흰 십자는 옆면 색까지 맞아야 해요. 흰 면만 십자이고 옆면이 어긋난 학생이 많으니 큐브를 뒤집어 옆면을 같이 확인시켜 주세요.'
  });
  /* ④ */
  les({ id: 'l4', title: '1층 꼭짓점 · 오른손 공식', goal: '흰 꼭짓점을 제자리 위에 놓고 오른손 공식(R U R′ U′)을 되풀이해 1층을 완성해요.',
    learn: [
      say('1층 꼭짓점', '<p>흰 십자 다음에는 흰색이 들어 있는 <b>꼭짓점 4개</b>를 넣어 흰 면과 1층을 완성해요.</p><p>흰 면은 <b>아래</b>로 두고 해요(노란 면 위).</p>', { set: C.SOLVED, mask: 'white', rx: 28 }),
      say('오른손 공식', '<p>1층에서 쓰는 공식은 하나뿐이에요.</p>' + BOX(alg(A.sexy, true) + '<br>오른쪽 면 위로 → 윗면 왼쪽 → 오른쪽 면 아래로 → 윗면 오른쪽') + '<p>오른손으로 오른쪽 면을, 집게손가락으로 윗면을 돌려요. 리듬을 타듯 "올리고, 밀고, 내리고, 당기고"!</p>', null),
      say('넣는 차례', '<ol><li>흰 꼭짓점이 <b>윗층</b>에 있으면 ' + alg('U') + '를 돌려 그 꼭짓점을 <b>들어갈 자리 바로 위</b>(앞-오른쪽-위)에 놓아요. 꼭짓점의 다른 두 색 = 그 자리 양옆 가운데 색.</li><li>오른손 공식을 <b>맞을 때까지</b> 되풀이해요.</li></ol>' + BOX('흰색이 <b>오른쪽</b>을 보면 1번 · <b>위</b>를 보면 3번 · <b>앞</b>을 보면 5번'), { set: C.apply(C.SOLVED, iv('(R U R\' U\')3')), mask: 'corner0' }),
      show('보기: 흰색이 위를 볼 때(3번)', '<p>오른손 공식을 세 번 하면 들어가요.</p>', C.apply(C.SOLVED, iv("(R U R' U')3")), "(R U R' U')3", { mask: 'white' }),
      say('꼭짓점이 엉뚱한 아래 자리에 박혀 있으면?', '<p>흰 꼭짓점이 다른 자리 아래에 들어가 있거나 돌아가 있으면, 그 자리를 앞-오른쪽으로 잡고 <b>오른손 공식 한 번</b>으로 꺼내요. 그러면 윗층으로 올라와요. 그다음 위의 차례대로 넣어요.</p>', { set: C.apply(C.SOLVED, iv("(R U R' U')2")), mask: 'corner0' })
    ],
    try: [
      follow('따라 하기: 흰색이 오른쪽(1번)', '', C.apply(C.SOLVED, iv("R U R' U'")), "R U R' U'", { mask: 'white' }),
      follow('따라 하기: 흰색이 앞(5번)', '<p>다섯 번! 중간에 그만두지 마세요.</p>', C.apply(C.SOLVED, iv("(R U R' U')5")), "(R U R' U')5", { mask: 'white' }),
      task({ h: '연습: 꼭짓점 하나 넣기', text: '<p>흰 꼭짓점 하나가 빠져 있어요. U로 제자리 위에 놓고(필요하면 y로 돌려 잡고) 오른손 공식으로 넣으세요.</p>', n: 4,
        gen: function () { var k = R.int(4), u = R.int(4), n = 1 + R.int(5); return { set: C.apply(C.SOLVED, iv(U(u) + ' ' + yAlg("(R U R' U')" + n, k))), goal: function (s) { return C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'c1', mask: 'white', y: true }; } }),
      task({ h: '연습: 1층 완성', text: '<p>흰 십자는 되어 있어요. 꼭짓점 4개를 모두 넣어 1층을 완성하세요.</p>', n: 2,
        gen: function () { return { set: stageState('c1'), goal: function (s) { return C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'c1', mask: 'white', y: true }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 흰 면과 1층(옆면 아랫줄 색까지)을 완성했어요.', '오른손 공식을 보지 않고 10번 이어서 돌렸어요(6번 하면 처음으로 돌아오는 것도 확인!).'])
    ],
    check: [quiz(['sexyCount', 'stageOrder', 'order'])],
    more: [more('도전: 몇 번일까 먼저 말하기', '<p>오른손 공식을 하기 전에 "몇 번!"을 먼저 말하고 해 보세요. 세 번 연속 맞히면 성공.</p>')],
    teach: '꼭짓점 색이 그 자리 양옆 가운데 색과 맞는지 먼저 확인하는 습관이 중요해요. 흰색이 바닥을 보며 엉뚱한 자리에 들어간 경우가 막힘이 가장 많아요.'
  });
  /* ⑤ */
  les({ id: 'l5', title: '2층 모서리 · 오른쪽·왼쪽으로 넣기', goal: '노란색이 없는 모서리를 ㅗ 모양으로 맞춘 뒤 오른쪽·왼쪽으로 넣기 공식으로 2층을 완성해요.',
    learn: [
      say('2층 모서리', '<p>1층이 끝났으면 <b>가운데 층(2층)</b>의 모서리 4개를 넣어요. 넣을 모서리는 윗층에 있는 <b>노란색이 없는</b> 모서리예요.</p>', { set: C.apply(C.SOLVED, iv(A.rin)), mask: 'f2l', rx: 26 }),
      say('ㅗ 모양 만들기', '<ol><li>윗층에서 노란색이 없는 모서리를 찾아요.</li><li>' + alg('U') + '를 돌려 그 모서리의 <b>옆면 색 = 그 면 가운데 색</b>이 되게 해요. 앞에서 보면 <b>ㅗ</b> 모양이 생겨요.</li><li>그 면이 앞을 보게 들어요(필요하면 ' + alg('y') + ').</li><li>모서리의 <b>윗면 색</b>이 오른쪽 가운데와 같으면 <b>오른쪽으로</b>, 왼쪽 가운데와 같으면 <b>왼쪽으로</b> 넣어요.</li></ol>', { set: C.apply(C.SOLVED, iv(A.rin)), mask: 'f2l' }),
      show('보기: 오른쪽으로 넣기', BOX(alg(A.rin, true)) + '<p>윗면을 오른쪽에서 비켜 두고 → 오른손 공식처럼 넣고 → 앞면으로 닫아요.</p>', C.apply(C.SOLVED, iv(A.rin)), A.rin, { mask: 'f2l' }),
      show('보기: 왼쪽으로 넣기', BOX(alg(A.lin, true)) + '<p>오른쪽으로 넣기를 거울에 비춘 모양이에요.</p>', C.apply(C.SOLVED, iv(A.lin)), A.lin, { mask: 'f2l' })
    ],
    try: [
      follow('따라 하기: 오른쪽으로 넣기', '', C.apply(C.SOLVED, iv(A.rin)), A.rin, { mask: 'f2l' }),
      follow('따라 하기: 왼쪽으로 넣기', '', C.apply(C.SOLVED, iv(A.lin)), A.lin, { mask: 'f2l' }),
      task({ h: '연습: 모서리 하나 넣기', text: '<p>U로 ㅗ 모양을 만들고, 그 면을 앞으로(y) 잡은 뒤 알맞은 공식으로 넣으세요.</p>', n: 4,
        gen: function () { var k = R.int(4), u = R.int(4); return { set: C.apply(C.SOLVED, iv(U(u) + ' ' + yAlg(R.pick([A.rin, A.lin]), k))), goal: function (s) { return C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'mid', mask: 'f2l', y: true }; } }),
      task({ h: '연습: 2층 완성', text: '<p>1층은 되어 있어요. 2층 모서리를 모두 넣으세요.</p>', n: 2,
        gen: function () { var st; do { st = stageState('mid'); } while (C.CHK.mid(st) > 1); return { set: st, goal: function (s) { return C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4; }, stage: 'mid', mask: 'f2l', y: true }; } })
    ],
    check: [quiz(['midDir', 'stageOrder', 'sexyCount'])],
    more: [more('도전: 왼손으로', '<p>왼쪽으로 넣기를 왼손 중심으로 돌려 보세요(L′ U L이 왼손 공식이에요).</p>')],
    teach: '모서리가 2층에 잘못 들어가 있는 경우(뒤집힘·다른 자리)는 6차시에서 다뤄요. 오늘은 윗층에 있는 모서리를 넣는 연습에 집중하세요.'
  });
  /* ⑥ */
  les({ id: 'l6', title: '2층 예외 · 잘못 든 조각 꺼내기 · 두 층 기록', goal: '2층에 뒤집히거나 엉뚱하게 들어간 모서리를 꺼내 다시 넣고, 두 층을 혼자 완성해 시간을 재요.',
    learn: [
      say('윗층에 넣을 모서리가 없어요!', '<p>윗층 모서리가 모두 노란색을 가지고 있는데 2층이 아직 안 맞았다면, 넣을 모서리가 <b>2층 안에 잘못 들어가 있는 것</b>이에요.</p><ul><li>자리는 맞는데 <b>뒤집혀</b> 있거나</li><li><b>다른 자리</b>에 들어가 있어요.</li></ul>', { set: C.apply(C.SOLVED, iv(A.rin + ' U2 ' + A.rin)), mask: 'f2l' }),
      show('보기: 꺼내기', '<p>잘못 든 모서리가 있는 자리를 <b>앞-오른쪽</b>으로 잡고 <b>오른쪽으로 넣기</b>를 한 번 해요. 그러면 다른(노란) 모서리가 들어가면서 잘못 든 모서리가 <b>윗층으로 나와요</b>.</p>', C.apply(C.SOLVED, iv(A.rin + ' U2 ' + A.rin)), A.rin, { mask: 'f2l' }),
      say('그다음은 5차시와 같아요', '<p>윗층으로 나온 모서리로 ㅗ 모양을 만들고 알맞은 쪽으로 넣어요.</p>' + TIP('꺼낼 때는 어느 쪽 공식이든 괜찮아요. 꺼내는 게 목적이에요.'), null),
      say('두 층 기록', '<p>흰 십자부터 2층까지를 <b>두 층(F2L)</b>이라고 불러요. 오늘부터 두 층을 맞추는 데 걸린 시간을 재어 기록해 봐요. 기록은 이 기기에 남아요.</p>', null, { link: ['timer.html', '⏱️ 타이머 · 기록표 열기'] })
    ],
    try: [
      follow('따라 하기: 뒤집힌 모서리 꺼내기', '', C.apply(C.SOLVED, iv(A.rin + ' U2 ' + A.rin)), A.rin + ' U2 ' + A.rin, { mask: 'f2l' }),
      task({ h: '연습: 잘못 든 모서리', text: '<p>2층에 잘못 든 모서리가 있어요. 꺼내서 다시 넣으세요.</p>', n: 4,
        gen: function () { var k1 = R.int(4), k2 = R.int(4), u = R.int(4); return { set: C.apply(C.SOLVED, iv(yAlg(R.pick([A.rin, A.lin]), k1) + ' ' + U(u) + ' ' + yAlg(R.pick([A.rin, A.lin]), k2))), goal: function (s) { return C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'mid', mask: 'f2l', y: true }; } }),
      task({ h: '연습: 섞인 큐브에서 두 층까지', text: '<p>처음부터 혼자 해 보세요: 흰 꽃 → 흰 십자 → 1층 → 2층. 막히면 💡 힌트!</p>', n: 1,
        gen: function () { return { set: C.apply(C.SOLVED, rs(20)), goal: function (s) { return C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'any', y: true }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 두 층을 완성했어요.', '두 층 시간을 재어 기록표에 적었어요.'])
    ],
    check: [quiz(['midDir', 'stageOrder', 'crossmatch'])],
    more: [more('도전: 두 층 3분 안에', '<p>두 층을 3분 안에 맞춰 보세요. 기록이 줄어드는 것을 기록표 그래프로 확인해요.</p>', { link: ['timer.html', '⏱️ 타이머 열기'] })],
    teach: '두 층까지가 처음 맞추기의 고비예요. 오늘 두 층을 혼자 끝낸 학생은 다음 시간이 쉬워요. 아직인 학생은 다음 차시 앞부분에 5분 정도 이어서 하게 해 주세요.'
  });
  /* ⑦ */
  les({ id: 'l7', title: '노란 십자', goal: '노란 면의 모양(점·ㄱ·일자)을 보고 F R U R′ U′ F′로 노란 십자를 만들어요.',
    learn: [
      say('이제 3층(노란 면)', '<p>두 층이 끝났으면 큐브를 <b>노란 면 위</b>로 들고 3층을 해요. 먼저 노란 면에 <b>노란 십자</b>를 만들어요(옆면은 아직 신경 쓰지 않아요).</p>', { set: C.apply(C.SOLVED, iv(A.ycross)), mask: 'yellow', rx: -40 }),
      say('노란 면 모양 세 가지', '<p>노란 모서리(꼭짓점은 보지 않아요)가 만드는 모양을 봐요.</p><ul><li><b>점</b>: 가운데만 노랑</li><li><b>ㄱ 모양</b>: 가운데 + 이웃한 두 모서리</li><li><b>일자</b>: 가운데 + 마주 보는 두 모서리</li></ul>' + BOX('공식: ' + alg(A.ycross, true)), { set: C.apply(C.SOLVED, iv(A.ycross + ' ' + A.ycross)), mask: 'yellow', rx: -45 }),
      show('보기: ㄱ 모양 → 일자 → 십자', '<p><b>ㄱ 모양</b>은 <b>뒤-왼쪽</b>(시계로 9시·12시)에 놓고 공식 → <b>일자</b>가 돼요. 일자는 <b>가로</b>로 놓고 공식 → <b>십자</b>!</p>', C.apply(C.SOLVED, iv(A.ycross + ' ' + A.ycross)), A.ycross + ' ' + A.ycross, { mask: 'yellow', rx: -45 }),
      say('점이면?', '<p>점이면 아무 쪽에서나 공식을 한 번 하세요. ㄱ 모양이 생겨요. 그다음은 위와 같아요(점 → ㄱ → 일자 → 십자, 많아야 세 번).</p>', null)
    ],
    try: [
      follow('따라 하기: 일자 → 십자', '', C.apply(C.SOLVED, iv(A.ycross)), A.ycross, { mask: 'yellow', rx: -40 }),
      task({ h: '연습: 노란 십자', text: '<p>U로 모양을 알맞게 놓고 공식을 해서 노란 십자를 만드세요.</p>', n: 4,
        gen: function () { return { set: stageState('ycross'), goal: function (s) { return C.CHK.ycross(s) === 4 && C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4; }, stage: 'ycross', mask: 'yellow', rx: -42 }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 점·ㄱ·일자를 모두 만나 봤어요.', '노란 십자 공식을 보지 않고 할 수 있어요.'])
    ],
    check: [quiz(['ycShape', 'stageOrder', 'notation'])],
    more: [more('도전: 공식을 짧게 기억하기', '<p>F R U R′ U′ F′ = 앞면 닫기(F) + 오른손 공식 + 앞면 열기(F′). 이렇게 묶어 기억해 보세요.</p>')],
    teach: '노란 십자는 옆면 색을 맞추지 않아도 돼요. 꼭짓점의 노란색은 보지 않는다는 점을 강조해 주세요.'
  });
  /* ⑧ */
  les({ id: 'l8', title: '노란 면', goal: '위를 보는 노란 꼭짓점 수를 세고 알맞게 잡아 노란 면 공식(R U R′ U R U2 R′)으로 노란 면을 완성해요.',
    learn: [
      say('노란 면 공식', BOX(alg(A.sune, true)) + '<p>오른쪽 위로 · 윗면 왼쪽 · 오른쪽 아래로 · 윗면 왼쪽 · 오른쪽 위로 · <b>윗면 두 번</b> · 오른쪽 아래로.</p>', null),
      say('잡는 방법 세 가지', '<p>노란 십자 상태에서 <b>위를 보는 노란 꼭짓점</b>이 몇 개인지 세요.</p><ul><li><b>1개(물고기)</b>: 그 꼭짓점을 <b>앞-왼쪽</b>에 두기</li><li><b>0개</b>: 앞-왼쪽 꼭짓점의 노란색이 <b>왼쪽</b>을 보게</li><li><b>2개</b>: 앞-왼쪽 꼭짓점의 노란색이 <b>앞</b>을 보게</li></ul><p>공식을 하고, 아직이면 다시 세어 되풀이(많아야 세 번).</p>', { set: C.apply(C.SOLVED, iv(A.sune)), mask: 'yellow', rx: -42, ry: -30 }),
      show('보기: 물고기 → 노란 면', '<p>물고기 머리(위를 보는 노란 꼭짓점)를 앞-왼쪽에 두고 공식 한 번이면 끝!</p>', C.apply(C.SOLVED, iv(A.sune)), A.sune, { mask: 'yellow', rx: -42, ry: -30 })
    ],
    try: [
      follow('따라 하기: 노란 면 공식', '', C.apply(C.SOLVED, iv(A.sune)), A.sune, { mask: 'yellow', rx: -42, ry: -30 }),
      task({ h: '연습: 노란 면', text: '<p>U로 알맞게 놓고 공식을 되풀이해 노란 면을 완성하세요.</p>', n: 4,
        gen: function () { return { set: stageState('yface'), goal: function (s) { return C.CHK.yface(s) === 9 && C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4; }, stage: 'yface', mask: 'yellow', rx: -42, ry: -30 }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 노란 면을 완성했어요.', '공식을 하기 전에 노란 꼭짓점 수를 세어 말했어요.'])
    ],
    check: [quiz(['sune', 'ycShape', 'stageOrder'])],
    more: [more('도전: 손 모양 기억', '<p>노란 면 공식은 오른손만으로 할 수 있어요. 큐브를 왼손에 쥐고 오른손으로만 7번 돌려 보세요.</p>')],
    teach: '노란 면을 만들면 옆면 윗줄 색이 흐트러져 보여서 놀라는 학생이 있어요. 다음 두 차시에서 맞추니 괜찮다고 알려 주세요.'
  });
  /* ⑨ */
  les({ id: 'l9', title: '3층 꼭짓점 자리', goal: '같은 색 꼭짓점 두 개(눈)를 뒤로 보내고 공식으로 3층 꼭짓점을 제자리에 놓아요.',
    learn: [
      say('눈 모양 찾기', '<p>옆면 윗줄의 <b>양 끝 두 칸 색이 같은</b> 면을 찾아요. 같은 색 두 칸이 마주 보는 두 눈 같아요. 이 두 꼭짓점은 서로 맞는 자리에 있어요.</p>', { set: C.apply(C.SOLVED, iv(A.aperm)), mask: 'topLayer', rx: -30 }),
      say('꼭짓점 자리 공식', BOX(alg(A.aperm, true)) + '<ol><li>눈이 있는 면을 <b>뒤</b>로 보내요(큐브를 y로 돌려 잡기).</li><li>공식을 해요.</li><li>네 면 모두 눈이 생기면, ' + alg('U') + '를 돌려 꼭짓점 색을 옆면 가운데와 맞춰요.</li></ol><p>눈이 하나도 없으면 아무 쪽에서나 공식을 한 번 하면 눈이 생겨요.</p>', null),
      show('보기', '<p>눈이 뒤에 있어요. 공식을 하면 네 면 모두 눈이 생겨요.</p>', C.apply(C.SOLVED, iv(A.aperm)), A.aperm, { mask: 'topLayer', rx: -30 })
    ],
    try: [
      follow('따라 하기: 꼭짓점 자리 공식', '<p>B2(뒷면 두 번)가 두 번 나와요. 뒷면 돌리기에 조심!</p>', C.apply(C.SOLVED, iv(A.aperm)), A.aperm, { mask: 'topLayer', rx: -30 }),
      task({ h: '연습: 3층 꼭짓점 자리', text: '<p>눈을 뒤로(y) 보내고 공식, 마지막에 U로 꼭짓점 색을 맞추세요. 꼭짓점 4개가 제자리에 오면 성공이에요(모서리는 아직 괜찮아요).</p>', n: 4,
        gen: function () { var k = R.int(4); return { set: C.apply(C.SOLVED, iv(U(R.int(4)) + ' ' + yAlg(R.pick([A.aperm, A.aperm + ' ' + A.aperm]), k) + ' ' + U(R.int(4)))), goal: function (s) { return C.uCornersPlaced(s) === 4 && C.CHK.yface(s) === 9 && C.CHK.mid(s) === 4; }, stage: 'ucorn', mask: 'topLayer', y: true, rx: -30 }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 3층 꼭짓점을 제자리에 놓았어요.'])
    ],
    check: [quiz(['headlight', 'sune', 'stageOrder'])],
    more: [more('도전: 눈 없는 경우', '<p>눈이 하나도 없는(대각선으로 바뀐) 경우를 진짜 큐브에서 만나면 공식을 두 번 해서 해결해 보세요.</p>')],
    teach: '공식에 B(뒷면)가 나와 헷갈려해요. 뒷면은 "뒤에서 볼 때 시계 방향"이라 앞에서 보면 반대로 돌아간다는 점을 진짜 큐브로 보여 주세요.'
  });
  /* ⑩ */
  les({ id: 'l10', title: '3층 모서리 자리 → 처음 완성!', goal: '다 맞은 면을 뒤로 보내고 모서리 자리 공식을 해서 큐브를 처음으로 완성해요.',
    learn: [
      say('마지막 단계', '<p>꼭짓점이 모두 제자리이면, 이제 <b>3층 모서리</b>만 자리를 바꾸면 끝이에요. 옆면 윗줄이 <b>한 줄 다 맞은 면</b>을 찾아요.</p>', { set: C.apply(C.SOLVED, iv(A.uperm)), mask: 'topLayer', rx: -30 }),
      say('모서리 자리 공식', BOX(alg(A.uperm, true)) + '<ol><li>다 맞은 면을 <b>뒤</b>로(y로 돌려 잡기).</li><li>공식을 해요. 모서리 세 개가 돌아가며 자리를 바꿔요.</li><li>아직이면 한 번 더!</li></ol><p>다 맞은 면이 없으면 아무 쪽에서나 한 번 하면 생겨요.</p>', null),
      show('보기: 완성!', '', C.apply(C.SOLVED, iv(A.uperm)), A.uperm, { mask: 'topLayer', rx: -30 })
    ],
    try: [
      follow('따라 하기: 모서리 자리 공식', '', C.apply(C.SOLVED, iv(A.uperm)), A.uperm, { rx: -30 }),
      task({ h: '연습: 마지막 단계', text: '<p>다 맞은 면을 뒤로 보내고 공식을 해서 큐브를 완성하세요.</p>', n: 4,
        gen: function () { var k = R.int(4); return { set: C.apply(C.SOLVED, iv(yAlg(R.pick([A.uperm, A.uperm2, A.uperm + ' ' + A.uperm]), k))), goal: 'solved', stage: 'uedge', y: true, rx: -30 }; } }),
      task({ h: '연습: 3층 처음부터', text: '<p>두 층이 맞은 큐브예요. 노란 십자 → 노란 면 → 꼭짓점 자리 → 모서리 자리로 완성하세요!</p>', n: 1,
        gen: function () { return { set: stageState('ycross'), goal: 'solved', stage: 'any', y: true, rx: -30 }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브를 처음으로 다 맞췄어요! 🎉', '완성한 큐브 사진을 찍거나 선생님께 보여 드렸어요.'])
    ],
    check: [quiz(['ubar', 'headlight', 'stageOrder'])],
    more: [more('도전: 또 한 번!', '<p>다시 섞어서 한 번 더 완성해 보세요. 두 번째는 더 빨라요.</p>', { link: ['timer.html', '⏱️ 타이머 열기'] })],
    teach: '처음 완성은 큰 기쁨이에요. 완성한 학생 이름을 칠판에 적어 주거나 기록표에 첫 완성 날짜를 남기게 하면 좋아요.'
  });
  /* ⑪ */
  les({ id: 'l11', title: '혼자 완성 · 막힘 진단', goal: '섞인 큐브를 처음부터 혼자 완성하고, 막히면 지금 어느 단계인지 스스로 찾아요.',
    learn: [
      say('처음 맞추기 7단계 한눈에', '<ol><li>흰 꽃 → 흰 십자</li><li>1층 꼭짓점 — 오른손 공식</li><li>2층 모서리 — 오른쪽·왼쪽으로 넣기</li><li>노란 십자 — F R U R′ U′ F′</li><li>노란 면 — R U R′ U R U2 R′</li><li>3층 꼭짓점 자리 — 눈을 뒤로</li><li>3층 모서리 자리 — 맞은 면을 뒤로</li></ol>', null, { link: ['cards.html', '🖨️ 공식 카드 인쇄'] }),
      say('막혔을 때 묻는 세 가지', '<ol><li><b>앞 단계가 정말 끝났나?</b> 큐브를 돌려 가며 흰 면·옆면 아랫줄·가운데 줄을 확인해요.</li><li><b>잡는 방향이 맞나?</b> 노란 면이 위, 공식마다 정한 쪽이 앞(또는 뒤)인가요?</li><li><b>공식을 끝까지 했나?</b> 중간에 한 칸 빠지면 엉뚱해져요. 처음 상태로 돌아가 다시!</li></ol>' + TIP('그래도 모르면 <b>🧩 도우미</b>에 큐브 색을 넣어 보세요. 지금 단계와 다음 할 일을 알려 줘요.'), null, { link: ['helper.html', '🧩 도우미 열기'] })
    ],
    try: [
      task({ h: '연습: 처음부터 완성', text: '<p>섞인 큐브를 처음부터 끝까지 맞춰 보세요. 💡 힌트는 지금 단계와 다음 할 일을 알려 줘요.</p>', n: 2,
        gen: function () { return { set: C.apply(C.SOLVED, rs(20)), goal: 'solved', stage: 'any', y: true }; } }),
      quiz(['stageOrder', 'sexyCount', 'midDir', 'ycShape', 'sune']),
      hand('손으로 해 보기', '', ['진짜 큐브를 처음부터 혼자 완성했어요.', '막혔던 단계를 공책에 적고 어떻게 풀었는지 썼어요.', '완성 시간을 재어 기록표에 남겼어요.'])
    ],
    check: [quiz(['ubar', 'headlight', 'crossmatch'])],
    more: [more('도전: 친구 도우미', '<p>막힌 친구에게 답을 돌려 주지 말고 "지금 몇 단계야?"라고 물어 스스로 찾게 도와주세요.</p>')],
    teach: '1마당 확인 시험은 이 차시 뒤에 봐요. 아직 혼자 완성하지 못한 학생은 도우미와 공식 카드를 쓰게 하고, 2마당 수업 시작 10분을 혼자 완성 시간으로 주면 좋아요.'
  });
  /* 2마당 */
  les({ id: 'l12', title: '손가락 돌리기 · 기록 재기와 그래프', goal: '손목과 손가락으로 부드럽게 돌리는 법을 익히고, 기록을 재어 다섯 번 평균과 그래프로 나아짐을 봐요.',
    learn: [
      say('손가락 돌리기', '<ul><li><b>R · R′</b>: 오른손 <b>손목</b>을 꺾어 돌려요(엄지는 앞, 나머지는 뒤).</li><li><b>U</b>: 오른손 <b>집게손가락</b>으로 앞쪽 윗줄을 왼쪽으로 툭 밀어요.</li><li><b>U′</b>: 왼손 집게손가락으로 오른쪽으로 밀어요.</li><li><b>F</b>: 오른손 엄지로 앞면을 밀거나, 큐브를 잡은 채 집게손가락으로.</li></ul>' + TIP('큐브를 다시 쥐는(손을 고쳐 잡는) 횟수를 줄이는 것이 빨라지는 비결이에요.'), null),
      show('보기: 오른손 공식을 리듬 있게', '<p>' + alg(A.sexy) + '을 손목-집게-손목-왼손 집게로. 멈추지 않고 이어서!</p>', C.SOLVED, "(R U R' U')6", { speed: 200 }),
      say('기록 재기 약속', '<ol><li>섞은 큐브를 보지 않고 둬요.</li><li>타이머를 시작하고 큐브를 들어요(15초 동안 살펴보기를 해도 돼요).</li><li>완성하면 바로 멈춰요.</li><li><b>다섯 번</b> 재어 가장 빠른 것과 가장 느린 것을 빼고 남은 <b>세 기록의 평균</b>을 내요.</li></ol><p>기록을 그래프로 보면 나아지는 모습이 보여요.</p>', null, { link: ['timer.html', '⏱️ 타이머 · 기록표 열기'] })
    ],
    try: [
      hand('손으로 해 보기: 손가락 돌리기', '', ['오른손 공식을 손목·집게로 10번 이어서 했어요.', 'U와 U′을 손가락으로 툭툭 밀어 봤어요.', '노란 면 공식을 손을 고쳐 잡지 않고 해 봤어요.']),
      quiz(['ao5', 'ao5', 'fingers']),
      hand('손으로 해 보기: 기록', '<p>타이머 쪽에서 재고 기록표에 남겨요.</p>', ['다섯 번 재어 평균을 냈어요.', '기록 그래프를 보고 가장 많이 나아진 날을 찾았어요.'])
    ],
    check: [quiz(['ao5', 'fingers', 'order'])],
    more: [more('도전: 공식 속도 대결', '<p>오른손 공식 6번(처음으로 돌아옴)을 몇 초에 하는지 재어 보세요. 5초 안이면 손가락 돌리기 고수!</p>')],
    teach: '기록은 다른 학생과 견주기보다 자기 기록이 줄어드는 데 초점을 두면 좋아요. 평균 계산은 5·6학년 수학(평균)과 이어져요.'
  });
  les({ id: 'l13', title: '꽃 없이 흰 십자 · 1층 지름길', goal: '흰 꽃 없이 흰 모서리를 바로 아래로 보내 십자를 만들고, 1층 꼭짓점을 더 짧게 넣어요.',
    learn: [
      say('꽃 없이 바로 십자', '<p>흰 꽃은 쉽지만 돌리는 횟수가 많아요. 흰 모서리를 <b>바로 아래 제자리</b>로 보내 보세요.</p><ul><li>흰 모서리가 윗층에서 흰색이 위를 보면: U로 옆면 색을 맞추고 그 면 두 번(F2).</li><li>2층에 있으면: 아래 제자리를 그 면 쪽으로 맞춘 뒤 한 번 돌려 내리기(이미 맞춘 팔이 어긋나면 다시 돌려 놓기).</li></ul>' + TIP('큐브를 뒤집어 흰 면을 위로 놓고 연습하면 보기 쉬워요. 익숙해지면 흰 면을 아래로 둔 채로!'), { set: C.apply(C.SOLVED, "F' R"), mask: 'whiteEdges', rx: 30 }),
      show('보기: 2층에서 바로 내리기', '<p>앞-오른쪽 2층에 흰 모서리가 있고 흰색이 앞을 보면 ' + alg("R'") + '을 하면 아래-오른쪽으로 들어가요. 그다음 아래 십자의 색을 맞춰요.</p>', C.apply(C.SOLVED, 'R'), "R'", { mask: 'whiteEdges', rx: 30 }),
      say('1층 지름길', '<p>오른손 공식 5번(흰색이 앞)은 길어요. 흰색이 어느 쪽을 보는지에 따라 짧은 방법이 있어요.</p>' + BOX('꼭짓점을 제자리 위에 놓고,<br>흰색이 <b>오른쪽</b>을 보면 ' + alg("R U R'") + ' (3번)<br>흰색이 <b>앞</b>을 보면 ' + alg("U R U' R'") + ' (4번) — 오른손 공식 5번(20번 돌리기)보다 훨씬 짧아요'), null),
      show('보기: 흰색이 앞일 때 4번 돌리기', '', C.apply(C.SOLVED, iv("U R U' R'")), "U R U' R'", { mask: 'white' })
    ],
    try: [
      task({ h: '연습: 꽃 없이 흰 십자', text: '<p>흰 꽃을 만들지 말고 흰 십자를 만들어 보세요. 돌린 횟수가 화면에 나와요. 12번 안이면 훌륭해요!</p>', n: 3,
        gen: function () { return { set: C.apply(C.SOLVED, rs(20)), goal: function (s) { return C.CHK.cross(s) === 4; }, stage: 'xcross', mask: 'whiteEdges', count: true }; } }),
      follow('따라 하기: 1층 지름길', '', C.apply(C.SOLVED, iv("U R U' R'")), "U R U' R'", { mask: 'white' }),
      task({ h: '연습: 1층을 짧게', text: '<p>꼭짓점 4개를 지름길로 넣어 보세요. 돌린 횟수가 화면에 나와요.</p>', n: 2,
        gen: function () { return { set: stageState('c1'), goal: function (s) { return C.CHK.c1(s) === 4 && C.CHK.cross(s) === 4; }, stage: 'c1', mask: 'white', y: true, count: true }; } })
    ],
    check: [quiz(['crossmatch', 'sexyCount', 'ao5'])],
    more: [more('도전: 8번 안에 십자', '<p>어떤 섞기든 흰 십자는 8번 안에 만들 수 있다고 알려져 있어요. 15초 동안 살펴보고 머릿속으로 계획한 뒤 돌려 보세요.</p>')],
    teach: '13~15차시는 처음 맞추기를 혼자 할 수 있는 학생(특히 5·6학년·빠른 학생)용이에요. 아직 완성이 어려운 학생은 같은 시간에 11차시 연습을 이어 가도 좋아요.'
  });
  var SUNE2 = "R U2 R' U' R U' R'", HOLL = "R U R' U R U' R' U R U2 R'", PI = "R U2 R2 U' R2 U' R2 U2 R", LCROSS = "F U R U' R' F'";
  les({ id: 'l14', title: '노란 면 두 번에', goal: '노란 십자를 한 번에 만드는 공식과 노란 꼭짓점 모양별 공식(4가지)으로 노란 면을 빨리 만들어요.',
    learn: [
      say('노란 십자 한 번에', '<ul><li><b>일자</b>(가로): ' + alg(A.ycross) + '</li><li><b>ㄱ 모양</b>(뒤-왼쪽): ' + alg(LCROSS) + ' — 이것 하나로 바로 십자!</li><li><b>점</b>: 두 공식을 이어서(일자 공식 → U로 ㄱ을 뒤-왼쪽 → ㄱ 공식)</li></ul>', null),
      show('보기: ㄱ 모양을 한 번에', '', C.apply(C.SOLVED, iv(LCROSS)), LCROSS, { mask: 'yellow', rx: -45 }),
      say('노란 꼭짓점 모양별 공식', '<ul><li><b>물고기(1개)</b> 머리를 앞-왼쪽: ' + alg(A.sune) + '</li><li><b>거꾸로 물고기</b>(1개) 머리를 <b>뒤-오른쪽</b>에 두었을 때 앞면 왼쪽 위 칸이 노랑이면: ' + alg(SUNE2) + '</li><li><b>0개, 왼쪽·오른쪽 면에 노랑 두 쌍</b>: ' + alg(HOLL) + '</li><li><b>0개, 왼쪽 면에만 한 쌍 + 앞·뒤에 하나씩</b>: ' + alg(PI) + '</li></ul><p>2개인 경우는 8차시 방법(노란 면 공식)을 써도 돼요.</p>', null, { link: ['cards.html', '🖨️ 공식 카드 인쇄'] }),
      show('보기: 거꾸로 물고기', '', C.apply(C.SOLVED, iv(SUNE2)), SUNE2, { mask: 'yellow', rx: -42, ry: -30 })
    ],
    try: [
      follow('따라 하기: ㄱ 모양 공식', '', C.apply(C.SOLVED, iv(LCROSS)), LCROSS, { mask: 'yellow', rx: -45 }),
      follow('따라 하기: 거꾸로 물고기', '', C.apply(C.SOLVED, iv(SUNE2)), SUNE2, { mask: 'yellow', rx: -42, ry: -30 }),
      task({ h: '연습: 노란 면을 적은 횟수로', text: '<p>배운 공식으로 노란 면을 만드세요. 공식을 두 번 안에 끝내 보세요.</p>', n: 4,
        gen: function () { var a = R.pick([A.sune, SUNE2, HOLL, PI]), k = R.int(4); return { set: C.apply(C.SOLVED, iv(U(R.int(4)) + ' ' + (R.int(2) ? R.pick([A.ycross, LCROSS]) + ' ' : '') + U(k) + ' ' + a)), goal: function (s) { return C.CHK.yface(s) === 9 && C.CHK.mid(s) === 4 && C.CHK.c1(s) === 4; }, stage: 'yface', mask: 'yellow', rx: -42, ry: -30, count: true }; } })
    ],
    check: [quiz(['sune', 'ycShape', 'ao5'])],
    more: [more('도전: 남은 세 모양', '<p>노란 꼭짓점이 2개인 모양(세 가지)에도 짧은 공식이 있어요. 공식 카드의 "더 알아보기"를 보고 하나 골라 외워 보세요.</p>')],
    teach: '모든 공식을 외우게 하기보다 한두 개를 확실히 익히게 하세요. 공식 카드를 인쇄해 큐브 옆에 두면 좋아요.'
  });
  var UA = A.uperm, UB = A.uperm2, HP = "R2 U2 R U2 R2 U2 R2 U2 R U2 R2", AB = "R2 B2 R F R' B2 R F' R";
  les({ id: 'l15', title: '3층 빨리', goal: '3층 꼭짓점·모서리를 방향에 맞는 공식으로 한 번에 끝내요.',
    learn: [
      say('모서리 자리 — 방향 고르기', '<p>다 맞은 면을 뒤에 두고, 앞 모서리가 가야 할 쪽을 봐요.</p><ul><li>앞 모서리가 <b>오른쪽</b>으로 가야 하면: ' + alg(UA) + ' (10차시 공식)</li><li>앞 모서리가 <b>왼쪽</b>으로 가야 하면: ' + alg(UB) + '</li></ul>', null),
      show('보기: 반대 방향 공식', '', C.apply(C.SOLVED, iv(UB)), UB, { rx: -30 }),
      say('다 맞은 면이 없을 때', '<ul><li><b>마주 보는 모서리끼리</b> 바뀐 경우(십자 모양): ' + alg(HP) + '</li><li>이웃끼리 바뀐 경우는 모서리 자리 공식을 한 번 하면 맞은 면이 생겨요.</li></ul>', null),
      say('꼭짓점 자리 — 반대 방향', '<p>9차시 공식과 짝인 공식이 있어요. 눈을 <b>오른쪽</b>에 두고: ' + alg(AB) + '</p><p>9차시 공식(눈을 뒤에)을 두 번 해야 하던 경우를 이것 한 번으로 끝낼 수 있어요. 헷갈리면 9차시 방법만 써도 돼요.</p>', null)
    ],
    try: [
      follow('따라 하기: 마주 보는 모서리 바꾸기', '', C.apply(C.SOLVED, HP), HP, { rx: -30 }),
      task({ h: '연습: 3층 모서리를 한 번에', text: '<p>방향에 맞는 공식을 골라 <b>한 번에</b> 끝내 보세요.</p>', n: 4,
        gen: function () { var a = R.pick([UA, UB, HP]), k = R.int(4); return { set: C.apply(C.SOLVED, iv(yAlg(a, k))), goal: 'solved', stage: 'uedge', y: true, rx: -30, count: true }; } }),
      task({ h: '연습: 3층 꼭짓점과 모서리', text: '<p>노란 면이 된 큐브를 완성하세요.</p>', n: 2,
        gen: function () { return { set: stageState('ucorn'), goal: 'solved', stage: 'any', y: true, rx: -30, count: true }; } })
    ],
    check: [quiz(['ubar', 'headlight', 'ao5'])],
    more: [more('도전: 1분 안에 완성', '<p>2마당에서 배운 것을 모두 써서 1분 안에 완성해 보세요. 기록표에 남기고 그래프를 확인해요.</p>', { link: ['timer.html', '⏱️ 타이머 열기'] })],
    teach: '2마당 확인 시험은 이 차시 뒤에 봐요. 공식이 많아 헷갈리면 처음 맞추기 공식만으로 해도 충분하다고 알려 주세요.'
  });
  /* 3마당 */
  var SUNE = A.sune;
  les({ id: 'l16', title: '2×2 큐브', goal: '2×2 큐브가 3×3의 꼭짓점과 같음을 알고, 배운 공식으로 2×2를 맞춰요.',
    learn: [
      say('2×2는 꼭짓점만 있는 큐브', '<p>2×2 큐브는 <b>꼭짓점 조각 8개</b>뿐이에요. 가운데 조각이 없어서 면 색을 정해 주는 기준도 없어요.</p><p>그래서 3×3에서 꼭짓점을 맞추던 공식을 그대로 써요.</p>', { set: C.apply(C.SOLVED, 'R U'), mini: true }),
      say('2×2 맞추기 3단계', '<ol><li><b>흰 면 1층</b>: 흰 꼭짓점 4개를 오른손 공식으로(옆면 색이 서로 맞게).</li><li><b>노란 면</b>: 노란 면 공식(R U R′ U R U2 R′), 8차시 잡는 법 그대로.</li><li><b>꼭짓점 자리</b>: 눈을 뒤로, 꼭짓점 자리 공식(9차시). 마지막에 U로 맞추기.</li></ol>' + TIP('가운데가 없으니 첫 꼭짓점은 아무 자리에 넣어도 돼요. 나머지 꼭짓점을 그 꼭짓점 색에 맞춰요.'), { set: C.SOLVED, mini: true }),
      show('보기: 2×2 노란 면', '', C.apply(C.SOLVED, iv(SUNE)), SUNE, { mini: true, rx: -40, ry: -30 })
    ],
    try: [
      task({ h: '연습: 2×2 흰 면 1층', text: '<p>흰 꼭짓점을 넣어 흰 면 1층을 만드세요.</p>', n: 2,
        gen: function () { var a, st; do { a = []; for (var i = 0; i < 2; i++) a.push(U(R.int(4)) + ' ' + yAlg("(R U R' U')" + (1 + R.int(5)), R.int(4))); st = C.apply(C.SOLVED, iv(a.join(' '))); } while (G.CBU.miniD(st)); return { set: st, goal: function (s) { return G.CBU.miniD(s); }, stage: 'mini1', mini: true, y: true }; } }),
      task({ h: '연습: 2×2 완성', text: '<p>흰 면 1층에서 시작해요. 노란 면 → 꼭짓점 자리로 완성하세요.</p>', n: 2,
        gen: function () { return { set: C.apply(C.SOLVED, iv(U(R.int(4)) + ' ' + yAlg(A.aperm, R.int(4)) + ' ' + U(R.int(4)) + ' ' + yAlg(SUNE, R.int(4)) + ' ' + U(R.int(4)) + ' ' + SUNE)), goal: 'mini', stage: 'mini', mini: true, y: true, rx: -36 }; } }),
      hand('손으로 해 보기', '<p>2×2 큐브가 있으면 해 보세요(없으면 3×3의 꼭짓점만 보고 해도 돼요).</p>', ['2×2 큐브를 처음부터 완성했어요.', '3×3과 같은 공식을 쓴 곳을 찾아 말했어요.'])
    ],
    check: [quiz(['two', 'sune', 'headlight'])],
    more: [more('도전: 4×4는?', '<p>4×4 큐브는 가운데 조각이 4개씩 있고 모서리가 두 칸이에요. 가운데를 먼저 맞추고 모서리 짝을 붙이면 3×3처럼 맞출 수 있어요. 집에 있으면 살펴보세요.</p>')],
    teach: '2×2 큐브가 모자라면 화면 속 2×2로 연습하고, 3×3에서 모서리를 무시하고 꼭짓점만 맞추는 놀이로 바꿔도 좋아요.'
  });
  les({ id: 'l17', title: '큐브 속 수학', goal: '큐브의 경우의 수, 신의 수 20, 되풀이하면 처음으로 돌아오는 수, 거꾸로 하기를 탐구해요.',
    learn: [
      say('몇 가지 모양이 나올까?', '<p>3×3 큐브를 섞어서 나올 수 있는 모양은</p>' + BOX('<b style="font-size:1.3em">43,252,003,274,489,856,000</b>가지 (약 4,325경)') + '<p>1초에 한 모양씩 본다면 우주 나이보다 훨씬 오래 걸려요. 그런데도 우리는 공식 몇 개로 맞출 수 있어요!</p><p>어떻게 셀까요? 꼭짓점 8개를 놓는 차례(8×7×…×1)와 돌아간 방향, 모서리 12개의 차례와 뒤집힘을 곱하고, 실제로 돌려서는 만들 수 없는 경우를 나눠 빼요.</p>', null),
      say('신의 수 20', '<p>어떻게 섞인 큐브든 <b>면 돌리기 20번 안에</b> 맞출 수 있어요. 2010년에 연구자들이 컴퓨터로 모든 경우를 나눠 따져 밝혀냈어요. 이 수를 "신의 수"라고 불러요.</p>' + TIP('처음 맞추기 방법은 보통 100번이 넘게 돌려요. 가장 짧은 길(20번 이하)을 찾는 것은 사람에게 아주 어려워요.'), null),
      say('되풀이하면 처음으로', '<p>같은 돌리기를 계속 되풀이하면 언젠가 <b>꼭 처음으로 돌아와요</b>.</p><ul><li>' + alg('R') + ' → 4번</li><li>' + alg("R U R' U'") + ' → 6번</li><li>' + alg('R U') + ' → <b>105번</b>!</li></ul><p>몇 번째에 돌아오는지 직접 세어 봐요.</p>', null),
      say('거꾸로 하기', '<p>섞은 차례를 <b>마지막부터, 방향을 반대로</b> 하면 처음으로 돌아가요. 양말을 신고 신발을 신었다면, 벗을 때는 신발부터 벗는 것과 같아요.</p>' + BOX(alg("R U F") + ' 를 되돌리려면 ' + alg("F' U' R'")), null)
    ],
    try: [
      task({ h: '탐구: 오른손 공식 몇 번?', text: '<p>오른손 공식(R U R′ U′)을 되풀이해 처음으로 돌아오게 해 보세요. 몇 번 했는지 세어요.</p>', n: 1,
        gen: function () { return { set: C.apply(C.SOLVED, "R U R' U'"), goal: 'solved', stage: 'none', hintAlg: "(R U R' U')5", note: '한 번은 이미 해 두었어요.' }; } }),
      task({ h: '연습: 거꾸로 하기', text: '<p>화면에 적힌 섞기를 거꾸로 해서 처음으로 되돌리세요.</p>', n: 3,
        gen: function () { var a = rs(3 + R.int(3)); return { set: C.apply(C.SOLVED, a), goal: 'solved', stage: 'none', hintAlg: iv(a), note: '섞은 차례: ' + alg(a) }; } }),
      quiz(['states', 'god', 'order', 'inverse'])
    ],
    check: [quiz(['god', 'order', 'inverse'])],
    more: [more('도전: R U는 정말 105번?', '<p>화면 속 큐브에서 ' + alg('R U') + '을 되풀이하며 세어 보세요(105번 = 돌리기 210번!). 친구와 나눠서 해도 좋아요.</p>'),
      more('더 알아보기: 2×2는 몇 가지?', '<p>2×2 큐브는 3,674,160가지예요. 3×3보다 훨씬 적지요?</p>')],
    teach: '경우의 수 계산은 6학년 수준을 넘으니 "곱해서 센다"는 생각만 나눠도 충분해요. 수치 출처: 3×3 경우의 수는 수학적으로 계산된 값, 신의 수 20은 Rokicki·Kociemba·Davidson·Dethridge(2010, cube20.org) 연구.'
  });
  var CHECKER = 'R2 L2 U2 D2 F2 B2', DOTS = "U D' R L' F B' U D'", CIC = "F L F U' R U F2 L2 U' L' B D' B' L2 U";
  les({ id: 'l18', title: '큐브 무늬', goal: '공식으로 체크무늬·점 무늬·큐브 속 큐브를 만들고, 나만의 무늬를 만들어 이름 붙여요.',
    learn: [
      show('체크무늬', '<p>맞춘 큐브에서 ' + alg(CHECKER) + '를 하면 모든 면이 바둑판 무늬가 돼요. 한 번 더 하면 처음으로!</p>', C.SOLVED, CHECKER),
      show('점 무늬', '<p>' + alg(DOTS) + ' — 가운데만 다른 색이 되는 무늬예요.</p>', C.SOLVED, DOTS),
      show('큐브 속 큐브', '<p>' + alg(CIC) + ' — 큐브 안에 작은 큐브가 들어 있는 것처럼 보여요.</p>', C.SOLVED, CIC, { rx: -30, ry: -40 })
    ],
    try: [
      follow('따라 하기: 체크무늬', '', C.SOLVED, CHECKER),
      follow('따라 하기: 점 무늬', '', C.SOLVED, DOTS),
      task({ h: '만들기: 나만의 무늬', text: '<p>맞춘 큐브에서 마음대로 돌려 예쁜 무늬를 만들어 보세요. 돌린 차례는 아래에 기록돼요. 다 만들면 "다 만들었어요"를 누르고, 차례를 공책에 적어 이름을 붙여요.</p>', n: 1,
        gen: function () { return { set: C.SOLVED, goal: 'free', stage: 'none', record: true }; } }),
      hand('손으로 해 보기', '', ['진짜 큐브로 체크무늬를 만들고 다시 되돌렸어요.', '내가 만든 무늬의 공식을 친구에게 알려 주고 친구가 똑같이 만들었어요.'])
    ],
    check: [quiz(['inverse', 'order', 'states'])],
    more: [more('도전: 체크무늬를 거꾸로', '<p>체크무늬 공식은 두 번 하면 처음으로 돌아와요. 왜 그럴까요? 공식을 거꾸로 써서 견줘 보세요.</p>')],
    teach: '무늬 공식은 맞춘 큐브에서 시작해야 해요. 다 하고 나면 거꾸로 하거나 처음 맞추기로 되돌리게 하세요.'
  });
  les({ id: 'l19', title: '큐브 모자이크', goal: '큐브 여러 개의 한 면을 점(픽셀)으로 써서 그림을 만들고, 우리 반 모자이크를 완성해요.',
    learn: [
      say('큐브 모자이크', '<p>큐브 한 면은 <b>3×3칸</b>이에요. 큐브 여러 개를 나란히 놓고 앞면을 점처럼 쓰면 커다란 그림이 돼요.</p><p>예: 큐브 4×3 = 12개 → <b>가로 12칸 × 세로 9칸</b> 그림.</p>', null),
      say('한 면 만들기', '<p>모자이크는 큐브를 다 맞출 필요가 없어요. <b>앞면 9칸만</b> 설계도대로 만들면 돼요.</p><ol><li>설계도에서 내 큐브 칸(번호)을 찾아요.</li><li>가운데 칸 색은 정해져 있으니 그 색이 가운데인 면을 앞으로 해요.</li><li>나머지 8칸을 1층 꼭짓점·모서리 넣던 생각으로 하나씩 맞춰요.</li></ol>' + TIP('큐브가 모자라면 화면 속 모자이크 만들기에서 그림만 설계해도 좋아요.'), null, { link: ['mosaic.html', '🎨 모자이크 만들기 열기'] })
    ],
    try: [
      quiz(['mosaic']),
      hand('손으로 해 보기', '<p>모자이크 만들기에서 그림을 정하고 설계도를 인쇄해요.</p>', ['모자이크 그림(설계도)을 만들었어요.', '내가 맡은 큐브 한 면을 설계도대로 만들었어요.', '친구들과 큐브를 모아 우리 반 모자이크를 완성하고 사진을 찍었어요.'])
    ],
    check: [quiz(['mosaic', 'two', 'center'])],
    more: [more('도전: 가운데 칸이 다르면?', '<p>설계도의 가운데 칸 색이 6가지 중 어느 것이든 그 색 면을 앞으로 하면 돼요. 그런데 가운데 칸 둘레 8칸을 모두 같은 색으로 할 수 있을까요? 해 보고 까닭을 생각해요.</p>')],
    teach: '모자이크는 협동 활동이에요. 큐브 한 개 = 학생 한 명으로 나누고, 설계도의 칸 번호를 정해 주세요. 큐브가 모자라면 화면 설계만 하거나 모둠 크기를 줄이세요.'
  });
  les({ id: 'l20', title: '우리 반 큐브 대회 · 수료증', goal: '배운 것을 모아 큐브 대회를 열고, 기록과 수료증으로 한 학기를 마무리해요.',
    learn: [
      say('대회 약속', '<ol><li>모두 같은 섞기로 섞어요(선생님이 섞기를 보여 줘요).</li><li>한 사람씩 <b>다섯 번</b>(또는 세 번) 재요.</li><li>가장 빠른 것과 느린 것을 빼고 남은 기록의 평균으로 순위를 정해요.</li><li>처음 맞추기만 하는 친구도 함께: "가장 많이 나아진 상", "끝까지 해낸 상"도 있어요.</li></ol>', null, { link: ['timer.html#contest', '🏆 대회 열기'] }),
      say('수료증', '<p>1~3마당 확인 시험을 통과하면 수료증을 인쇄할 수 있어요. 마당 쪽 목록 아래 <b>📜 수료증</b>에서 이름을 넣어요.</p>', null)
    ],
    try: [
      hand('대회', '', ['같은 섞기로 다섯 번 쟀어요.', '내 평균 기록을 계산했어요.', '처음 1차시 때와 견줘 무엇이 나아졌는지 한 문장으로 썼어요.']),
      quiz(['ao5', 'stageOrder', 'god'])
    ],
    check: [quiz(['opp', 'sune', 'ubar'])],
    more: [more('다음 도전', '<p>더 해 보고 싶다면: 2마당 공식 더 익히기 · 4×4 큐브 · 한 손으로 맞추기 · 눈 가리고 맞추기(기억법)… 큐브 세계는 아주 넓어요!</p>')],
    teach: '대회 화면에서 학생 이름과 기록을 넣으면 순위와 상을 정리해 인쇄할 수 있어요. 기록은 이 기기에만 저장돼요.'
  });
  L.forEach(function (l, i) { l.no = i + 1; });
  var MAD = [
    { id: 'm1', no: 1, title: '1마당 · 3×3 처음 맞추기', rank: '큐브 새싹', lessons: L.slice(0, 11), units: [['큐브와 기호', 0, 2], ['두 층(흰 면 · 2층)', 2, 6], ['3층(노란 면)', 6, 10], ['마무리', 10, 11]],
      exam: ['count', 'opp', 'notation', 'notation2', 'daisy', 'crossmatch', 'sexyCount', 'midDir', 'ycShape', 'sune', 'headlight', 'ubar', 'stageOrder', 'center', 'inverse'] },
    { id: 'm2', no: 2, title: '2마당 · 더 빠르게', rank: '큐브 달리기 선수', lessons: L.slice(11, 15), units: [['손과 기록', 0, 1], ['더 짧게 · 더 적게', 1, 4]],
      exam: ['ao5', 'ao5', 'fingers', 'crossmatch', 'sexyCount', 'sune', 'ycShape', 'ubar', 'headlight', 'stageOrder', 'order'] },
    { id: 'm3', no: 3, title: '3마당 · 큐브 넓히기', rank: '큐브 탐험가', lessons: L.slice(15, 20), units: [['다른 큐브와 수학', 0, 2], ['무늬와 모자이크', 2, 4], ['대회', 4, 5]],
      exam: ['two', 'states', 'god', 'order', 'order', 'inverse', 'inverse', 'mosaic', 'center', 'opp', 'stageOrder'] }
  ];
  G.CB_COURSE = { L: L, MAD: MAD, Q: Q, R: R, rs: rs, iv: iv, MV: MV, mvText: mvText, M: M, alg: alg, stageState: stageState, extra: { SUNE2: SUNE2, HOLL: HOLL, PI: PI, LCROSS: LCROSS, UA: UA, UB: UB, HP: HP, AB: AB, CHECKER: CHECKER, DOTS: DOTS, CIC: CIC } };
})(window);
