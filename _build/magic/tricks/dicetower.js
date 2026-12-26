/* 주사위 탑 마술: 보이지 않는 면 5개의 합 = 21 − 맨 위 숫자. 앞·옆면도 진짜 주사위의 눈 자리(1·2·3이 시계 반대 방향)로 */
window.TRICK = function (a) {
  var V = { 1: [0, 0, 1], 2: [1, 0, 0], 3: [0, 1, 0], 4: [0, -1, 0], 5: [-1, 0, 0], 6: [0, 0, -1] };
  function side(t, f) { var u = V[t], w = V[f], c = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; for (var k in V) if (V[k].join() === c.map(function (x) { return x + 0 }).join()) return +k }
  var T = [0, 0, 0].map(function () { return 1 + Math.floor(Math.random() * 6) });
  function face(v, m) { return '<g transform="matrix(' + m + ')"><rect width="60" height="60" rx="5" fill="' + (m[1] === 0 ? '#fff' : m[3] < .7 && m[2] !== 0 ? '#FFFDF6' : '#EFE8DB') + '" stroke="#3B3A42" stroke-width="2.6"/>' + a.pips(v) + '</g>' }
  var svg = '<svg viewBox="-3 -28 128 256" role="img" aria-label="주사위 세 개를 쌓은 탑. 맨 위 숫자는 ' + T[0] + '">'; [2, 1, 0].forEach(function (i) { var t = T[i], o = [1, 2, 3, 4, 5, 6].filter(function (x) { return x !== t && x !== 7 - t }), f = o[Math.floor(Math.random() * 4)], y = i * 68; svg += face(f, [1.13, 0, 0, 1.13, 0, y]) + face(side(t, f), [.75, -.4, 0, 1.13, 68, y]) + (i ? '' : face(t, [1.13, 0, .75, -.4, 0, 0]).replace('rect ', 'rect ')) }); svg += '</svg>';
  a.guide('주사위 세 개를 쌓았어요. 맞닿은 면과 바닥 면, 모두 <b>다섯 면</b>은 보이지 않아요.');
  var w = a.el('<div class="tw">' + svg + '<div><button type="button" class="go">탑을 들추어 보기</button></div></div>'); a.box.appendChild(w); a.cap('마술사는 맨 위 숫자만 보고, 보이지 않는 면의 합을 써서 봉했어요.');
  w.querySelector('.go').onclick = function () {
    var H = [['첫째 아래', 7 - T[0]], ['둘째 위', T[1]], ['둘째 아래', 7 - T[1]], ['셋째 위', T[2]], ['셋째 바닥', 7 - T[2]]], s = 21 - T[0];
    w.lastChild.innerHTML = '<ul>' + H.map(function (h) { return '<li>' + a.die(h[1]) + h[0] + '</li>' }).join('') + '</ul>'; a.ask('다섯 면을 모두 더하면', '', s, function () { a.ready(s, '', '맨 위 숫자만 보고 어떻게 알았을까요?') });
  };
};
