/* 연산 자동차 경주 — 까닭(2026-12-26). RQ.clue(q) 답을 말하지 않는 실마리 · RQ.work(q) 셈하는 길과 답 · RQ.fix(q, i) 고른 답 i가 왜 아닌지 · RQ.twin(q) 수만 다른 같은 꼴 */
(function () {
  'use strict';
  var F = function (n, d, w) { if (d === 1) return String(n); return '<span class="fr">' + (w ? '<b>' + w + '</b>' : '') + '<span><i>' + n + '</i><i>' + d + '</i></span></span>' };
  var end = function (n, a, b) { return n + (/[013678]$/.test(String(n)) ? a : b) }, ye = function (n) { return end(n, '이에요', '예요') };
  var ro = function (n) { return n + (/[036]$/.test(String(n)) ? '으로' : '로') }, jo = function (n, a, b) { return /[013678]$/.test(String(n)) ? a : b };
  var P = function (n) { return Math.pow(10, n) }, gcd = function (a, b) { return b ? gcd(b, a % b) : a };
  var val = function (t) { return t.k === 'f' || t.t === 'f' ? (t.w || 0) + t.n / t.d : t.k === 'd' || t.t === 'd' ? t.v / P(t.p) : t.v }, im = function (t) { return t.k === 'f' ? [(t.w || 0) * t.d + t.n, t.d] : [t.v, 1] };
  var show = function (t) { return t.k === 'f' ? F(t.n, t.d, t.w) : t.k === 'd' ? AR.dstr(t.v, t.p) : String(t.v) };
  var ans = function (q) { return '<strong>' + RQ.optHtml(q, q.ok) + '</strong>' };
  var nums = function (q) { return q.p.txt.filter(function (t) { return typeof t !== 'string' }) }, raw = function (q) { return q.p.txt.map(function (t) { return typeof t === 'string' ? t : show(t) }).join('') };
  var isB = function (t) { return t && t.k === 'b' };
  /* 두 분수 통분 */
  function same(a, b) { var x = im(a), y = im(b), L = x[1] / gcd(x[1], y[1]) * y[1]; return [x[0] * L / x[1], y[0] * L / y[1], L] }
  /* 섞어 셈하기: 먼저 하는 셈부터 한 줄씩 */
  function steps(Q) {
    var A = Q.map(function (t) { return typeof t === 'string' ? t : t.v }), out = [], k = 0;
    while (A.length > 1 && k++ < 9) {
      var a = 0, b = A.length, o = A.indexOf('('); if (o >= 0) { a = o + 1; b = A.indexOf(')') }
      var i = -1, j; for (j = a; j < b; j++) if (A[j] === '×' || A[j] === '÷') { i = j; break } if (i < 0) for (j = a; j < b; j++) if (A[j] === '+' || A[j] === '−') { i = j; break }
      if (i < 0) { A.splice(o, 1); A.splice(A.indexOf(')'), 1); continue }
      var x = A[i - 1], y = A[i + 1], v = A[i] === '×' ? x * y : A[i] === '÷' ? x / y : A[i] === '+' ? x + y : x - y; out.push(x + ' ' + A[i] + ' ' + y + ' = ' + v); A.splice(i - 1, 3, v); if (o >= 0 && A[o + 2] === ')') A.splice(o, 3, v);
    }
    return out;
  }
  var UN = { km: 1000, m: 100, cm: 10, '분': 60, L: 1000, kg: 1000 };
  function unit(q) { var m = /(\d+)\s*(km|cm|m|분|L|kg)\s+(\d+)\s*(m|cm|mm|초|mL|g)[는은]/.exec(raw(q)); return m && { a: +m[1], u: m[2], b: +m[3], w: m[4], k: UN[m[2]] } }
  /* 글로 된 문제: [실마리, 셈하는 길] */
  function text(q) {
    var N = nums(q), s = raw(q), v = N.map(function (t) { return t.k === 'f' ? 0 : val(t) }), u, a;
    switch (q.k) {
      case 'ms01': case 'ms03': u = unit(q); return [{ m: '1 m는 ', cm: '1 cm는 ', km: '1 km는 ', L: '1 L는 ', kg: '1 kg은 ', '분': '1분은 ' }[u.u] + u.k + { cm: ' cm예요.', mm: ' mm예요.', m: ' m예요.', mL: ' mL예요.', g: ' g이에요.', '초': '초예요.' }[u.w] + ' 큰 단위를 바꾼 다음 나머지를 더해요.', u.a + ' × ' + u.k + ' = ' + u.a * u.k + ', ' + u.a * u.k + ' + ' + u.b + ' = ' + (u.a * u.k + u.b)];
      case 'fr24': return ['전체를 똑같이 나눈 수가 분모, 색칠한 수가 분자예요.', '똑같이 ' + N[0].d + '로 나눈 것 가운데 ' + N[0].on.length + '만큼 색칠했어요.'];
      case 'fr29': return ['낱개가 아니라 묶음을 세요. 전체 묶음의 수가 분모예요.', '모두 ' + q.p.a.d + '묶음이고 색칠한 것은 ' + q.p.a.n + '묶음이에요.'];
      case 'fr19': return /묶으면/.test(s) ? ['먼저 전체가 몇 묶음인지, 부분이 몇 묶음인지 세요.', v[0] + ' ÷ ' + v[1] + ' = ' + v[0] / v[1] + '묶음, ' + v[2] + ' ÷ ' + v[1] + ' = ' + v[2] / v[1] + '묶음'] : ['똑같이 나눈 전체의 수가 분모예요.', v[0] + '칸 가운데 ' + v[1] + '칸이에요.'];
      case 'fr26': return ["'분의' 앞에 읽는 수가 분모예요. 분모는 가로선 아래에 써요.", '아래에 ' + q.p.a.d + ', 위에 ' + end(q.p.a.n, '을', '를') + ' 써요.'];
      case 'fr27': return ['가로선 아래가 분모, 위가 분자예요. 분모는 전체를 똑같이 나눈 수예요.', (/분모는/.test(s) ? '가로선 아래의 수' : '가로선 위의 수') + '를 읽어요.'];
      case 'fr28': a = /남은/.test(s); return ['분모는 처음에 똑같이 나눈 수예요. ' + (a ? '남은 조각의 수를 먼저 구해요.' : '남은 것이 아니라 ' + (/쓴 것/.test(s) ? '쓴' : '먹은') + ' 것을 물었어요.'), a ? v[0] + ' − ' + v[1] + ' = ' + (v[0] - v[1]) + ', 전체는 ' + ye(v[0]) : '전체 ' + v[0] + ' 가운데 ' + ye(v[1])];
      case 'fr20': a = N[N.length - 1]; var T = /1 m/.test(s) ? 100 : /1시간/.test(s) ? 60 : v[0]; return [(T === 100 && /1 m/.test(s) ? '1 m는 100 cm예요. ' : /1시간/.test(s) ? '1시간은 60분이에요. ' : '') + '전체를 분모만큼 똑같이 나눈 다음, 분자만큼 모아요.', T + ' ÷ ' + a.d + ' = ' + T / a.d + (a.n > 1 ? ', ' + T / a.d + ' × ' + a.n + ' = ' + T / a.d * a.n : '')];
      case 'fr30': a = N[0]; return ['단위분수가 몇 개인지가 분자예요. 분모는 그대로예요.', F(1, a.d) + ' ' + q.p.a.n + '개'];
      case 'ms02': return ['지름은 반지름의 2배예요.', q.p.a.v === v[0] * 2 ? v[0] + ' × 2 = ' + v[0] * 2 : v[0] + ' ÷ 2 = ' + v[0] / 2];
      case 'ms05': u = /삼각형/.test(s) ? 180 : 360; a = v.reduce(function (x, y) { return x + y }); return [(u === 180 ? '삼각형의 세 각의 크기의 합은 180°' : '사각형의 네 각의 크기의 합은 360°') + '예요. 아는 각을 모두 빼요.', v.join(' + ') + ' = ' + a + ', ' + u + ' − ' + a + ' = ' + (u - a)];
      case 'ms06': a = /−/.test(s); return ['각도도 자연수처럼 ' + (a ? '빼요. 일의 자리부터 살펴봐요.' : '더해요. 일의 자리부터 살펴봐요.'), v[0] + (a ? ' − ' : ' + ') + v[1] + ' = ' + (a ? v[0] - v[1] : v[0] + v[1])];
      case 'ms07': if (/둘레/.test(s)) { a = /정팔/.test(s) ? 8 : /정육/.test(s) ? 6 : /정오/.test(s) ? 5 : /정사/.test(s) ? 4 : /정삼/.test(s) ? 3 : 0; return ['둘레는 도형을 한 바퀴 돈 길이예요. 넓이와 달라요.', a ? v[0] + ' × ' + a + ' = ' + v[0] * a : '(' + v[0] + ' + ' + v[1] + ') × 2 = ' + (v[0] + v[1]) * 2] }
        if (/삼각형/.test(s)) return ['삼각형 두 개를 이으면 평행사변형이 돼요. 그래서 마지막에 2로 나누어요.', v[0] + ' × ' + v[1] + ' ÷ 2 = ' + v[0] * v[1] / 2];
        return [/평행/.test(s) ? '평행사변형은 잘라 옮기면 직사각형이 돼요. 밑변과 높이를 곱해요.' : '넓이는 1 cm²가 몇 개 들어가는지예요. 가로와 세로를 곱해요.', v[0] + ' × ' + (v[1] || v[0]) + ' = ' + v[0] * (v[1] || v[0])];
      case 'ms08': a = /천의/.test(s) ? 1000 : /백의/.test(s) ? 100 : 10; u = /반올림/.test(s) ? 2 : /올림/.test(s) ? 1 : 0; return [u === 2 ? '바로 아래 자리 수만 봐요. 4까지는 버리고 5부터 올려요.' : u ? '구하려는 자리 아래에 0이 아닌 수가 있으면 올려요.' : '구하려는 자리 아래 수를 모두 0으로 써요.', u === 2 ? '바로 아래 자리 수가 ' + Math.floor(v[0] % a / (a / 10)) + end(Math.floor(v[0] % a / (a / 10)), '이라', '라') + (v[0] % a >= a / 2 ? ' 올려요.' : ' 버려요.') : v[0] + '에서 아래 ' + end(v[0] % a, '을', '를') + (u ? ' 올려요.' : ' 버려요.')];
      case 'ms09': a = v.reduce(function (x, y) { return x + y }); return ['평균은 모두 더해 똑같이 나눈 값이에요. 자료가 몇 개인지 세어 봐요.', '모두 더하면 ' + a + ', ' + a + ' ÷ ' + v.length + ' = ' + a / v.length];
      case 'ms10': if (N.length === 2) return ['비율은 부분을 전체로 나눈 값이에요. 백분율은 전체를 100으로 볼 때의 값이에요.', v[1] + ' ÷ ' + v[0] + ' × 100 = ' + v[1] / v[0] * 100]; return ['백분율은 기준을 100으로 볼 때의 비율이에요. 비율에 100을 곱해요.', show(N[0]) + ' × 100 = ' + Math.round(val(N[0]) * 100)];
      case 'ms11': u = v.length === 1 ? [v[0], v[0], v[0]] : v; a = u[0] * u[1]; return /부피/.test(s) ? ['부피는 한 층에 놓인 수에 층수를 곱한 것과 같아요.', u.join(' × ') + ' = ' + a * u[2]] : v.length === 1 ? ['겉넓이는 여섯 면의 넓이를 모두 더한 값이에요.', '한 면 ' + a + ', ' + a + ' × 6 = ' + a * 6] : ['겉넓이는 여섯 면의 합이에요. 마주 보는 면끼리 넓이가 같아요.', '(' + a + ' + ' + u[1] * u[2] + ' + ' + u[0] * u[2] + ') × 2 = ' + (a + u[1] * u[2] + u[0] * u[2]) * 2];
      case 'ms12': if (/사탕|나누어/.test(s)) { u = v[1] + v[2]; return ['비를 더하면 전체를 몇 묶음으로 나누는지 알 수 있어요.', '전체 ' + u + '묶음, ' + v[0] + ' ÷ ' + u + ' = ' + v[0] / u + ', ' + v[0] / u + ' × ' + v[/형은/.test(s) ? 1 : 2] + ' = ' + q.p.a.v] } a = /□ :/.test(s) ? v[2] / v[1] : v[2] / v[0]; return ['앞의 비에 같은 수를 곱해야 비율이 같아요.', a + '배를 했어요. ' + (/□ :/.test(s) ? v[0] : v[1]) + ' × ' + a + ' = ' + q.p.a.v];
      case 'ms13': a = /반지름/.test(s); if (/넓이/.test(s)) return ['원의 넓이는 반지름 × 반지름 × 원주율이에요.', (a ? v[0] : v[0] / 2) + ' × ' + (a ? v[0] : v[0] / 2) + ' × 3.14']; return ['원주는 지름 × 원주율이에요. 주어진 길이가 지름인지 반지름인지 봐요.', (a ? '지름은 ' + v[0] * 2 + ' cm, ' : '') + (a ? v[0] * 2 : v[0]) + ' × 3.14'];
      case 'fac04': a = q.p.a.v; return ['두 수를 모두 나누어떨어지게 하는 수 가운데 가장 큰 수예요.', v[0] + ' = ' + a + ' × ' + v[0] / a + ', ' + v[1] + ' = ' + a + ' × ' + v[1] / a];
      case 'fac05': a = q.p.a.v; return ['두 수의 배수이면서 가장 작은 수예요. 큰 수의 배수부터 살펴봐요.', v[0] + ' × ' + a / v[0] + ' = ' + a + ', ' + v[1] + ' × ' + a / v[1] + ' = ' + a];
    }
    return ['문제에서 묻는 것이 무엇인지 다시 읽어 봐요.', ''];
  }
  /* 식으로 된 문제 */
  function eq(q) {
    var t = q.p.q, A = t[0], op = t[1], B = t[2], a = q.p.a, x, y, z;
    if (RQ.isBlank(q)) { z = t[4]; x = isB(A) ? show(B) : show(A); if (op === '+') return ['덧셈은 뺄셈으로 확인해요. 합에서 아는 수를 빼요.', show(z) + ' − ' + x]; if (op === '−') return isB(A) ? ['뺄셈은 덧셈으로 확인해요. 남은 수에 뺀 수를 더해요.', show(z) + ' + ' + x] : ['처음 수에서 얼마를 빼야 남은 수가 되는지 거꾸로 생각해요.', x + ' − ' + show(z)]; if (op === '×') return ['곱셈은 나눗셈으로 확인해요. 곱을 아는 수로 나누어요.', show(z) + ' ÷ ' + x]; return isB(A) ? ['나눗셈은 곱셈으로 확인해요. 몫과 나누는 수를 곱해요.', show(z) + ' × ' + x] : ['나누는 수와 몫을 곱하면 나누어지는 수가 돼요.', isB(B) ? x + ' ÷ ' + show(z) : show(A) + ' ÷ ' + show(B)] }
    if (a.t === 'cmp') {
      if (q.k === 'ms04') { x = String(A.v), y = String(B.v); return ['자릿수가 많은 수가 더 커요. 자릿수가 같으면 높은 자리부터 견주어요.', x.length !== y.length ? x.length + '자리 수와 ' + y.length + '자리 수예요.' : x === y ? '모든 자리의 수가 같아요.' : '높은 자리부터 보면 처음으로 다른 수가 ' + end(first(x, y)[0], '과', '와') + ' ' + ye(first(x, y)[1])] }
      if (/^de/.test(q.k)) { x = AR.dstr(A.v, A.p), y = AR.dstr(B.v, B.p); return ['자연수 부분부터, 같으면 소수 첫째 자리부터 차례로 견주어요. 숫자가 많다고 큰 수는 아니에요.', Math.floor(val(A)) !== Math.floor(val(B)) ? '자연수 부분이 ' + end(Math.floor(val(A)), '과', '와') + ' ' + ye(Math.floor(val(B))) : val(A) === val(B) ? '모든 자리의 수가 같아요.' : '자연수 부분은 같고 소수 부분이 달라요.'] }
      if (q.k === 'fr02') return ['분자가 1이면 분모가 클수록 더 잘게 나눈 것이라 한 조각이 작아요.', A.d === B.d ? '분모도 분자도 같아요.' : A.d + '조각과 ' + B.d + '조각 가운데 ' + ro(Math.max(A.d, B.d)) + ' 나눈 조각이 더 작아요.'];
      if (q.k === 'fac07') { z = same(A, B); return ['분모가 다르면 통분해서 분모를 같게 한 다음 분자를 견주어요.', F(z[0], z[2]) + ' ' + a.v.replace('<', '&lt;') + ' ' + F(z[1], z[2])] }
      if (q.k === 'fr31') return ['한 가지 꼴로 바꾸어요. 대분수를 가분수로 바꾸면 견주기 쉬워요.', F(im(A)[0], A.d) + ' ' + a.v.replace('<', '&lt;') + ' ' + F(im(B)[0], B.d)];
      return ['분모가 같으면 한 조각의 크기가 같아요. 조각이 많은 쪽이 커요.', '조각의 수가 ' + end(A.n, '과', '와') + ' ' + ye(B.n)];
    }
    if (/^mix/.test(q.k)) { x = steps(t); return ['괄호 안을 먼저, 그다음 곱셈과 나눗셈, 마지막에 덧셈과 뺄셈을 해요. 같은 갈래면 앞에서부터 해요.', x.join(', ')] }
    if (q.k === 'fr03') { x = A.n, y = A.d; return ['분모만큼 모일 때마다 1이 돼요. 분자를 분모로 나누어요.', x + ' ÷ ' + y + ' = ' + Math.floor(x / y) + ' … ' + x % y] }
    if (q.k === 'fr04') return ['1을 분모만큼으로 바꾸어 분자에 더해요.', A.w + ' × ' + A.d + ' = ' + A.w * A.d + ', ' + A.w * A.d + ' + ' + A.n + ' = ' + (A.w * A.d + A.n)];
    if (q.k === 'fac06') { z = gcd(A.n, A.d); return ['분모와 분자를 같은 수로 나누어도 크기는 같아요. 더 나눌 수 없을 때까지 나누어요.', '분모와 분자를 ' + ro(z) + ' 나누어요.'] }
    if (q.k === 'de03') return ['분모가 10이면 소수 한 자리, 100이면 두 자리, 1000이면 세 자리 수예요.', F(1, A.d) + '이 ' + A.n + '개예요.'];
    if (q.k === 'de16') { x = P(a.p) / A.d; return ['분모를 10, 100, 1000 가운데 하나로 바꾸면 소수로 쓰기 쉬워요.', F(A.n, A.d) + ' = ' + F(A.n * x, P(a.p))] }
    if (/^fr/.test(q.k)) {
      x = im(A), y = im(B); if (op === '+' || op === '−') { z = same(A, B); return [A.d === B.d || !A.d || !B.d ? '분모는 그대로 두고 분자끼리 ' + (op === '+' ? '더해요.' : '빼요.') + (!A.d || !B.d || A.w || B.w ? ' 자연수 1은 분모와 분자가 같은 분수로 바꿀 수 있어요.' : '') : '분모가 다르면 조각의 크기가 달라요. 통분한 다음 분자끼리 ' + (op === '+' ? '더해요.' : '빼요.'), F(z[0], z[2]) + ' ' + op + ' ' + F(z[1], z[2]) + ' = ' + F(op === '+' ? z[0] + z[1] : z[0] - z[1], z[2])] }
      if (op === '×') return [x[1] === 1 || y[1] === 1 ? '자연수는 분자에만 곱해요. 대분수는 먼저 가분수로 바꾸어요.' : '분자는 분자끼리, 분모는 분모끼리 곱해요. 대분수는 먼저 가분수로 바꾸어요.', F(x[0] + '×' + y[0], x[1] === 1 ? y[1] : y[1] === 1 ? x[1] : x[1] + '×' + y[1]) + ' = ' + F(x[0] * y[0], x[1] * y[1])];
      if (x[1] === y[1] && x[1] > 1) return ['분모가 같으면 한 조각의 크기가 같아요. 분자끼리 나누어요.', x[0] + ' ÷ ' + y[0] + ' = ' + F(x[0], y[0])];
      return [y[1] === 1 ? ro(y[0]) + ' 나누는 것은 ' + F(1, y[0]) + '을 곱하는 것과 같아요.' : '나누는 분수의 분모와 분자를 바꾸어 곱해요.', (x[1] === 1 ? x[0] : F(x[0], x[1])) + ' × ' + F(y[1], y[0]) + ' = ' + F(x[0] * y[1], x[1] * y[0])];
    }
    if (/^de/.test(q.k)) {
      var p1 = A.p || 0, p2 = B.p || 0, m = Math.max(p1, p2), i1 = A.v * P(m - p1), i2 = B.v * P(m - p2);
      if (op === '+' || op === '−') return ['소수점끼리 자리를 맞추어요. 자릿수가 다르면 끝에 0이 있다고 생각해요.', i1 + ' ' + op + ' ' + i2 + ' = ' + (op === '+' ? i1 + i2 : i1 - i2) + ', ' + (m === 1 ? '0.1' : m === 2 ? '0.01' : '0.001') + '이 ' + (op === '+' ? i1 + i2 : i1 - i2) + '개예요.'];
      if (q.k === 'de12') return B.k === 'n' ? ['곱하는 수의 0의 수만큼 소수점을 오른쪽으로 옮겨요.', '0이 ' + (String(B.v).length - 1) + '개예요.'] : ['곱하는 수의 소수점 아래 자릿수만큼 소수점을 왼쪽으로 옮겨요.', '소수점 아래가 ' + p2 + '자리예요.'];
      if (op === '×') return ['자연수처럼 곱한 다음, 두 수의 소수점 아래 자릿수를 더한 만큼 소수점을 찍어요.', A.v + ' × ' + B.v + ' = ' + A.v * B.v + ', 소수점 아래는 ' + (p1 + p2) + '자리예요.'];
      if (!p2) return ['자연수처럼 나눈 다음, 나누어지는 수의 소수점 자리에 맞추어 찍어요.', '몫이 맞는지 ' + RQ.optHtml(q, q.ok) + ' × ' + B.v + jo(B.v, '을', '를') + ' 셈해 봐요.'];
      return ['나누는 수와 나누어지는 수에 같은 수를 곱해도 몫은 같아요. 나누는 수를 자연수로 바꾸어요.', i1 / gcd(i1 % 10 || i2 % 10 ? 1 : 10, 10) + ' ÷ ' + i2 / gcd(i1 % 10 || i2 % 10 ? 1 : 10, 10)];
    }
    x = A.v, y = B.v;
    if (op === '+') { z = [x % 10 + y % 10 > 9, x % 100 + y % 100 > 99]; return ['일의 자리부터 더해요. 10이거나 10보다 크면 윗자리로 1을 받아올려요.', '일의 자리 ' + x % 10 + ' + ' + y % 10 + ' = ' + (x % 10 + y % 10) + (z[0] ? ', 십의 자리로 1을 받아올려요.' : z[1] ? ', 십의 자리에서 받아올려요.' : '')] }
    if (op === '−') return ['일의 자리부터 빼요. 뺄 수 없으면 윗자리에서 10을 받아내려요.', x % 10 < y % 10 ? '일의 자리 ' + (x % 10 + 10) + ' − ' + y % 10 + ' = ' + (x % 10 + 10 - y % 10) + ', 십의 자리는 1 작아져요.' : '일의 자리 ' + x % 10 + ' − ' + y % 10 + ' = ' + (x % 10 - y % 10) + (x % 100 < y % 100 ? ', 십의 자리는 백의 자리에서 받아내려요.' : '')];
    if (op === '×') { var s1 = String(x).replace(/0+$/, ''), s2 = String(y).replace(/0+$/, ''), n0 = String(x).length + String(y).length - s1.length - s2.length; if (n0 && (s1.length < 2 || q.k === 'mul12' || q.k === 'mul15')) return ['0을 빼고 곱한 다음, 뺀 0의 수만큼 뒤에 붙여요.', s1 + ' × ' + s2 + ' = ' + s1 * s2 + ', 뒤에 0을 ' + n0 + '개']; z = y > 9 ? y : x; var w = z === y ? x : y, L = P(String(z).length - 1), hi = Math.floor(z / L) * L, lo = z - hi; return ['한 수를 갈라서 따로 곱한 다음 더해요. 받아올림한 수를 잊지 말아요.', lo ? w + ' × ' + hi + ' = ' + w * hi + ', ' + w + ' × ' + lo + ' = ' + w * lo + ', 더하면 ' + w * z : w + ' × ' + z / 10 + '의 10배예요.'] }
    if (a.t === 'qr') return ['나머지는 나누는 수보다 작아야 해요. 나누는 수와 몫을 곱하고 나머지를 더해 확인해요.', y + ' × ' + a.q + ' = ' + y * a.q + ', ' + x + ' − ' + y * a.q + ' = ' + a.r];
    return ['나누는 수에 몇을 곱하면 나누어지는 수가 되는지 찾아요.', y + ' × ' + a.v + ' = ' + x];
  }
  function first(x, y) { for (var i = 0; i < x.length; i++) if (x[i] !== y[i]) return [x[i], y[i]] }
  function pair(q) { return q.p.txt ? text(q) : eq(q) }
  function clue(q) { return q.think ? q.c : pair(q)[0] }
  function work(q) { if (q.think) return q.e; var w = pair(q)[1]; return (w ? w + (/[.]$/.test(w) ? ' ' : '. ') : '') + '답은 ' + ans(q) }
  /* 고른 답을 식에 넣어 보고 무엇이 어긋나는지 */
  function fix(q, i) {
    var o = q.opts[i], t = q.p.q, a = q.p.a, h = RQ.optHtml(q, i), v, x, y, z; if (q.think) return q.c;
    if (t && a.t === 'cmp') return (o.v === '=' ? '두 수가 똑같다는 뜻이 돼요. ' : (o.v === '>' ? '왼쪽' : '오른쪽') + '이 더 크다는 뜻이 돼요. ') + clue(q);
    if (t && a.t === 'n' && o.t === 'n') {
      v = o.v; if (RQ.isBlank(q)) { x = isB(t[0]) ? v : val(t[0]); y = isB(t[2]) ? v : val(t[2]); var r = t[1] === '+' ? x + y : t[1] === '−' ? x - y : t[1] === '×' ? x * y : x / y; if (t[1] === '÷' && !isB(t[0])) { z = isB(t[2]) ? val(t[4]) : y; r = z * v; return '곱셈으로 확인하면 ' + z + ' × ' + v + ' = ' + r + '. ' + x + jo(x, '이', '가') + ' 되지 않아요. ' + clue(q) } if (r === Math.round(r)) return '□에 넣으면 ' + ye(r) + '. ' + clue(q); return '□에 넣어 확인해 봐요. ' + clue(q) }
      if (t.length === 3 && t[0].k === 'n' && t[2].k === 'n') { x = t[0].v, y = t[2].v; if (t[1] === '÷') return y + ' × ' + v + ' = ' + ye(y * v) + '. ' + x + jo(x, '과', '와') + ' 견주어 봐요.'; if (t[1] === '×') { var d = v - a.v; if (d && d % x === 0 && Math.abs(d / x) < 10) return end(x, '을', '를') + ' ' + (Math.abs(d / x)) + '번 ' + (d > 0 ? '더' : '덜') + ' 더한 수예요. ' + clue(q); if (d && d % y === 0 && Math.abs(d / y) < 10) return end(y, '을', '를') + ' ' + Math.abs(d / y) + '번 ' + (d > 0 ? '더' : '덜') + ' 더한 수예요. ' + clue(q); return (d > 0 ? '바른 답보다 커요. ' : '바른 답보다 작아요. ') + clue(q) }
        if (v % 10 !== a.v % 10) return '일의 자리가 달라요. ' + clue(q); return (t[1] === '+' ? (v > a.v ? '받아올림을 한 번 더 했어요. ' : '받아올림한 수를 빠뜨렸어요. ') : (v > a.v ? '받아내린 자리를 1 작게 하지 않았어요. ' : '받아내림을 한 번 더 했어요. ')) + clue(q) }
      if (t.length === 3 && t[1] === '÷') { x = val(t[0]), y = val(t[2]); return (v > a.v ? '몫이 너무 커요. ' : '몫이 너무 작아요. ') + clue(q) }
    }
    if (t && o.t === 'qr') { x = t[0].v, y = t[2].v; if (o.r >= y) return '나머지 ' + end(o.r, '이', '가') + ' ' + y + '보다 작지 않아서 한 번 더 나눌 수 있어요.'; v = y * o.q + o.r; return y + ' × ' + o.q + ' + ' + o.r + ' = ' + ye(v) + '. ' + end(x, '이', '가') + ' 되어야 해요.' }
    if (o.t === 'f' && a.t === 'f') { x = o.n / o.d, y = a.n / a.d; if (a.form === 'exact') return (o.d !== a.d ? '분모부터 다시 봐요. ' : '분모는 맞아요. 분자를 다시 세요. ') + clue(q); return (x > y + 1e-9 ? '바른 답보다 커요. ' : x < y - 1e-9 ? '바른 답보다 작아요. ' : '크기는 같지만 꼴이 달라요. ') + clue(q) }
    if (o.t === 'd' || a.t === 'd') { x = val(o), y = val(a); v = x / y; if (Math.abs(v - 10) < 1e-6 || Math.abs(v - 100) < 1e-6 || Math.abs(v - .1) < 1e-6) return '숫자는 맞지만 소수점의 자리가 달라요. ' + clue(q); return (x > y ? '바른 답보다 커요. ' : '바른 답보다 작아요. ') + clue(q) }
    if (o.t === 'n' && a.t === 'n') return (o.v > a.v ? '바른 답보다 커요. ' : '바른 답보다 작아요. ') + clue(q);
    return clue(q);
  }
  RQ.clue = clue; RQ.work = work; RQ.fix = fix;
})();
