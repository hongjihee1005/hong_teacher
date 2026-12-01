/* 12월 ② 눈송이 — 1~6학년 (평면 → 6학년은 두 장 끼워 입체)
   눈 결정은 육각형(6갈래). 쐐기(0°~30°) 윤곽을 [x(갈래 방향), y(옆)] mm로 적으면 CR.flake가 12번 뒤집어 붙임.
   가운데 세로선(위아래 갈래 축)은 대칭선이라, 오른쪽 반만 인쇄해 반으로 접어 오리면 온전한 눈송이가 됨. */
(function () {
'use strict';
var C = window.CR, P = C.P, F = C.F;
var pol = function (w) { return w.map(function (p) { return [Math.hypot(p[0], p[1]), Math.atan2(p[1], p[0]) * 180 / Math.PI]; }); };
/* 쐐기 끝점은 30° 선 위에 있어야 함: x = c, y = c·tan30 */
var t30 = Math.tan(Math.PI / 6);
var W = {
  1: pol([[80, 0], [76, 7], [66, 10], [58, 10], [64, 20], [58, 24], [50, 14], [40, 12], [34, 34 * t30]]),
  2: pol([[86, 0], [82, 6], [72, 8], [64, 8], [74, 21], [69, 25.5], [57, 12], [46, 10], [33, 33 * t30]]),
  3: pol([[90, 0], [84, 5], [76, 5], [84, 15], [80, 18], [70, 7], [60, 7], [72, 24], [66, 28], [52, 9], [42, 9], [34, 34 * t30]]),
  4: pol([[92, 0], [85, 3], [80, 9], [76, 4], [70, 4], [78, 16], [75, 19], [66, 6], [58, 6], [66, 22], [70, 26], [66, 29], [60, 25], [54, 15], [50, 7], [42, 7], [36, 12], [30, 30 * t30]]),
  5: pol([[90, 0], [82, 3.5], [78, 9], [74, 4], [68, 4], [76, 15], [73, 18], [64, 6.5], [57, 6.5], [64, 21], [69, 25], [65, 28.5], [59, 24], [53, 14], [49, 8], [41, 8], [37, 14], [33, 33 * t30]])
};
var scale = function (w, k) { return w.map(function (p) { return [p[0] * k, p[1]]; }); };
var NAME = '눈송이';

/* 반쪽 경로: 오른쪽 반(위 끝 → 아래 끝) */
function half(cx, cy, w) {
  var all = C.flake(cx, cy, w, -90), n = w.length * 2 * 3;
  return all.slice(0, n).concat([all[n % all.length]]);
}
/* 안쪽 무늬(색칠 선) */
function inner(cx, cy, R, rings) {
  var s = '';
  for (var i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; s += C.thin(P([[cx, cy], [cx + R * .72 * Math.cos(a), cy + R * .72 * Math.sin(a)]], false)); }
  (rings || []).forEach(function (r) { var h = []; for (var i = 0; i < 6; i++) { var a = (i * 60 - 60) * Math.PI / 180; h.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } s += C.art(P(h), F('ice')); });
  return s;
}
function prevFlake(w, k, extra) {
  return C.withColor(function () {
    var s = '<rect width="200" height="150" rx="6" fill="#2E4A7D"/>';
    for (var i = 0; i < 26; i++) s += '<circle cx="' + ((i * 53) % 200) + '" cy="' + ((i * 37) % 150) + '" r="' + (i % 3 ? .8 : 1.3) + '" fill="#fff" opacity=".6"/>';
    s += '<path d="' + P(C.flake(100, 75, scale(w, k), -90)) + '" fill="#F4FAFF" stroke="#9CC6EC" stroke-width=".6"/>' + (extra || '');
    return C.prev(s);
  });
}

var L = {};
/* 1학년: 큰 눈송이 색칠 + 육각형 둘레 6번 곧게 자르기 + 실 걸 구멍(선생님) */
L[1] = function () {
  var cx = 105, cy = 150, w = W[1], body = '';
  var hex = []; for (var i = 0; i < 6; i++) { var a = (i * 60) * Math.PI / 180; hex.push([cx + 92 * Math.cos(a), cy + 92 * Math.sin(a)]); }
  body += C.art(P(hex), F('sky')) + C.art(P(C.flake(cx, cy, w, -90)), F('ice')) + inner(cx, cy, 80, [26, 14]);
  for (i = 0; i < 6; i++) { var a2 = (i * 60 - 60) * Math.PI / 180; body += C.art(C.circ(cx + 66 * Math.cos(a2), cy + 66 * Math.sin(a2), 5), F(['red', 'gold', 'blue', 'pink', 'purple', 'orange'][i])); }
  body += C.cut(P(hex)) + C.sc(hex[0][0] + 3, hex[0][1] - 3, 120) + C.punch(cx + 48, cy - 83);
  body += C.T(105, 40, '눈송이에 색칠하고, 육각형 둘레를 곧게 잘라요', 4.4, 'middle', 700, 'k-soft');
  body += C.T(105, 262, '창문에 붙이거나 구멍에 실을 꿰어 걸어요', 4, 'middle', 700, 'k-soft');
  return {
    time: '30분', does: ['색칠', '곧은 선 6번 자르기'],
    mats: ['색연필이나 사인펜', '가위', '실이나 리본(걸 때)'],
    steps: ['눈송이 6갈래와 가운데에 색칠해요.', '둥근 장식 6개는 무지개처럼 여러 색으로 칠해요.', '육각형 둘레 곧은 선 6개를 따라 잘라요.', '선생님이 구멍을 뚫어 주면 실을 꿰어 걸어요.'],
    tip: '눈 결정은 언제나 6갈래예요. 6갈래가 서로 같게 칠하면 더 예뻐요.',
    pages: [C.sheet({ title: NAME, grade: 1, legend: ['cut', 'punch'], body: body })],
    done: C.withColor(function () { return C.prev('<rect width="200" height="150" rx="6" fill="#2E4A7D"/><g transform="translate(100 75) scale(.66) translate(-105 -150)">' + body.replace(/<text[^>]*>[^<]*<\/text>/g, '') + '</g>'); })
  };
};
/* 2학년: 눈송이 모양 그대로 오리기(둥근 갈래) + 색칠 */
L[2] = function () {
  var cx = 105, cy = 152, w = W[2], pts = C.flake(cx, cy, w, -90), body = '';
  body += C.art(P(pts), F('ice')) + inner(cx, cy, 86, [24, 12]);
  for (var i = 0; i < 6; i++) { var a = (i * 60 - 90) * Math.PI / 180; body += C.star(cx + 52 * Math.cos(a), cy + 52 * Math.sin(a), 4.5, { fill: 'gold' }); }
  body += C.cut(P(pts)) + C.sc(cx + 4, cy - 88, 0) + C.punch(cx, cy - 78);
  body += C.T(105, 40, '색칠하고, 눈송이 모양 굵은 선을 따라 오려요', 4.4, 'middle', 700, 'k-soft');
  body += C.T(105, 266, '안쪽으로 쏙 들어간 곳은 종이를 돌려 가며 천천히', 4, 'middle', 700, 'k-soft');
  return {
    time: '40분', does: ['색칠', '모양 따라 오리기'],
    mats: ['색연필이나 사인펜', '가위', '실(걸 때)'],
    steps: ['눈송이와 별 6개에 색칠해요.', '굵은 선을 따라 눈송이 모양으로 오려요.', '들어간 모서리는 가위는 그대로, 종이를 돌려 가며 오려요.', '구멍에 실을 꿰어 교실 창가에 걸어요.'],
    tip: '가위는 크게 벌렸다 오므리고, 손은 종이를 돌려요.',
    pages: [C.sheet({ title: NAME, grade: 2, legend: ['cut', 'punch'], body: body })],
    done: prevFlake(w, .78)
  };
};
/* 3~5학년: 반으로 접어 오리기 */
function folded(g, w, opt) {
  var cx = 105, cy = 150, pts = half(cx, cy, w), body = '', R = w[0][0];
  body += C.art(P(pts.concat([[cx, cy + R], [cx, cy - R]])), F('ice'));
  body += C.cut(P(pts, false)) + C.sc(cx + 5, cy - R - 3, 0);
  body += C.mf([cx, 16], [cx, 281]);
  body += C.T(cx - 6, 30, '← 이 선을 뒤로 접어요', 4, 'end', 700, 'k-soft');
  (opt.holes || []).forEach(function (h) { body += C.punch(h[0], h[1]); });
  if (opt.hang) body += C.punch(cx + 6, cy - R + 14);
  body += C.T(cx + 8, 272, opt.note || '접은 채로 굵은 선을 따라 오려요(종이 두 겹)', 3.8, null, 700, 'k-soft');
  return body;
}
var holes6 = function (cx, cy, r) { var o = []; [-60, 0, 60].forEach(function (d) { var a = d * Math.PI / 180; o.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }); return o; };
L[3] = function () {
  var w = W[3];
  return {
    time: '40분', does: ['반 접기', '두 겹 오리기', '펼쳐 보기'],
    mats: ['색지(인쇄용)', '가위', '실', '셀로판테이프'],
    steps: ['세로 빨간 점·선을 따라, 그림이 바깥에 오도록 뒤로 반 접어요.', '종이 두 겹을 같이 잡고, 접힌 쪽부터 굵은 선을 따라 오려요.', '접힌 선 쪽은 자르지 않아요! 다 오리면 살짝 펼쳐요.',
      '펼친 눈송이 6갈래가 모두 같은 모양인지 살펴봐요.', '창문에 테이프로 붙여 꾸며요.'],
    tip: '진짜 눈 결정은 육각형이라 6갈래예요. 반만 그려도 접어서 오리면 똑같은 반쪽이 생겨요.',
    pages: [C.sheet({ title: NAME, grade: 3, legend: ['cut', 'mf'], body: folded(3, w, {}) })],
    done: prevFlake(w, .76)
  };
};
L[4] = function () {
  var w = W[4];
  return {
    time: '40분', does: ['반 접기', '가는 가지 오리기', '걸 구멍'],
    mats: ['색지(인쇄용)', '가위', '펀치', '실'],
    steps: ['세로 빨간 점·선을 따라, 그림이 바깥에 오도록 뒤로 반 접어요.', '두 겹을 같이 잡고 굵은 선을 따라 오려요. 가는 가지는 바깥 가지부터 차례로.',
      '접힌 채로 ○ 자리를 펀치로 뚫어요(실 거는 구멍).', '살짝 펼쳐 실을 꿰고 창가에 걸어요.'],
    tip: '가지가 가늘어 찢어지기 쉬워요. 가위 끝을 조금씩 써요.',
    pages: [C.sheet({ title: NAME, grade: 4, legend: ['cut', 'mf', 'punch'], body: folded(4, w, { hang: true }) })],
    done: prevFlake(w, .74)
  };
};
L[5] = function () {
  var w = W[5], cx = 105, cy = 150;
  return {
    time: '40~80분', does: ['반 접기', '정교하게 오리기', '펀치 무늬', '반짝이·실'],
    mats: ['색지나 은박 색지', '가위', '펀치', '반짝이 풀', '실이나 낚싯줄'],
    steps: ['세로 빨간 점·선을 따라 그림이 바깥에 오게 뒤로 반 접어요.', '두 겹을 같이 잡고 굵은 선을 따라 오려요.', '접힌 채로 ○ 자리 4곳을 펀치로 뚫어요. 펼치면 구멍 무늬가 6갈래로 생겨요.',
      '펼친 뒤 가장자리에 반짝이 풀을 살짝 발라 말려요.', '맨 위 구멍에 실을 꿰고, 여러 개를 길이를 달리해 모빌로 걸어요.'],
    tip: '구멍이 접힌 선에 걸리지 않아서, 펼치면 반쪽 구멍 3개가 6개가 돼요.',
    pages: [C.sheet({ title: NAME, grade: 5, legend: ['cut', 'mf', 'punch'], body: folded(5, w, { holes: holes6(cx, cy, 20), hang: true, note: '접은 채로 오리고 ○ 4곳을 펀치로 뚫어요' }) })],
    done: prevFlake(w, .74, (function () { var s = ''; for (var i = 0; i < 6; i++) { var a = (i * 60 - 60) * Math.PI / 180; s += '<circle cx="' + (100 + 20 * .74 * Math.cos(a)) + '" cy="' + (75 + 20 * .74 * Math.sin(a)) + '" r="2.2" fill="#2E4A7D"/>'; } return s; })())
  };
};
/* 6학년: 똑같은 눈송이 두 장에 칼집(하나는 위에서, 하나는 아래에서) → 끼워 세우는 입체 눈송이 */
L[6] = function () {
  var k = .66, w = scale(W[5], k), R = w[0][0], body = '';
  [[105, 78, 'top', '①'], [105, 214, 'bot', '②']].forEach(function (o) {
    var cx = o[0], cy = o[1], pts = C.flake(cx, cy, w, -90);
    body += C.art(P(pts), F('ice')) + inner(cx, cy, R, [10]) + C.cut(P(pts));
    holes6(cx, cy, 13.2).forEach(function (h) { body += C.punch(h[0], h[1]); body += C.punch(2 * cx - h[0], h[1]); });
    var y1 = o[2] === 'top' ? cy - R : cy, y2 = o[2] === 'top' ? cy : cy + R;
    body += '<path class="k-slit" d="' + P([[cx - .5, y1], [cx + .5, y1], [cx + .5, y2], [cx - .5, y2]]) + '"/>';
    body += C.T(cx - R - 4, cy, o[3], 6, 'end', 700) + C.T(cx + R + 4, cy - 2, o[2] === 'top' ? '위에서 가운데까지 칼집' : '아래에서 가운데까지 칼집', 3.4, null, 700, 'k-soft') + C.T(cx + R + 4, cy + 3, '(가는 틈 — 가위로 두 번)', 3, null, 400, 'k-soft');
  });
  body += C.punch(105, 78 - R + 6);
  return {
    time: '80분', does: ['정교하게 오리기', '틈 자르기', '끼워 입체로', '펀치·반짝이·실'],
    mats: ['두꺼운 색지나 은박 색지', '가위', '펀치', '반짝이 풀', '비즈(선택)', '실'],
    steps: ['①②를 굵은 선을 따라 오려요. 가운데 모양이 같아야 끼웠을 때 예뻐요.', '○ 자리를 펀치로 뚫어요.',
      '①은 위 끝에서 가운데까지, ②는 아래 끝에서 가운데까지 가는 틈을 잘라요(가위로 나란히 두 번).', '①의 틈과 ②의 틈을 마주 보게 해서 끝까지 끼우면 십자 모양 입체 눈송이가 돼요.',
      '반짝이 풀과 비즈로 꾸미고, 맨 위 구멍에 실을 꿰어 천장에 걸어요.'],
    tip: '틈이 너무 넓으면 헐겁고, 좁으면 찢어져요. 종이 두께만큼만!',
    pages: [C.sheet({ title: NAME, grade: 6, legend: ['cut', 'punch'], body: body })],
    done: C.withColor(function () {
      var w2 = scale(W[5], .72), s = '<rect width="200" height="150" rx="6" fill="#2E4A7D"/><path d="M100 0V18" stroke="#ddd" stroke-width=".8"/>';
      s += '<g transform="translate(100 82) scale(.32 1) translate(-100 -82)"><path d="' + P(C.flake(100, 82, w2, -90)) + '" fill="#C9E2F8" stroke="#7FB0DE" stroke-width="1"/></g>';
      s += '<path d="' + P(C.flake(100, 82, w2, -90)) + '" fill="#F4FAFF" stroke="#9CC6EC" stroke-width=".6" opacity=".95"/>';
      return C.prev(s);
    })
  };
};

C.add({ month: 12, id: 'snow', name: NAME, kind: '평면', ico: '❄️', sum: '접어서 오리면 6갈래가 똑같은 눈 결정', L: L });
})();
