/* 틀린 그림 찾기 — 이야기 장면 '봄 동산: 벚꽃 나무 아래 소풍'(2026-12-29 견본).
   장면 하나 = 상태(state) 한 벌 → 그림 한 장. 다른 곳은 상태의 값 하나만 바꿔 다시 그리므로 나머지는 반드시 똑같음.
   init(r, v) 상태 고르기 · draw(st) 그리기 · diffs(st, r) 바꿀 수 있는 곳 목록 {n 이름, k 종류, set 바꿀 값, at 누르는 자리, z 크기 3·2·1, g 같은 물건끼리 묶음} */
function SDSPRING(t, P) {
  var f = t.f, E = t.E, R = t.R, F = t.F, q = t.q, u = t.u, s = t.s, lb = t.lb, tone = t.tone, clip = t.clip, rng = t.rng, g = P.g;
  function rn(r, a, b) { return a + r() * (b - a) }
  function pick(r, a) { return a[Math.floor(r() * a.length)] }
  function use(id, x, y, k, a) { return '<use href="#sd' + id + '" transform="translate(' + f(x) + ' ' + f(y) + ')' + (a ? ' rotate(' + Math.round(a) + ')' : '') + (k && k !== 1 ? ' scale(' + f(k) + ')' : '') + '"/>' }
  function sh(x, y, a, b, o) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(a) + '" ry="' + f(b) + '" fill="#23402A" opacity="' + (o || .22) + '"/>' }
  /* 길: [x, y, 너비] 점을 부드럽게 이어 띠로 */
  function road(L) {
    var A = [], B = [], C = [], i, j;
    for (i = 0; i < L.length - 1; i++) { var a = L[Math.max(0, i - 1)], b = L[i], c = L[i + 1], d = L[Math.min(L.length - 1, i + 2)]; for (j = 0; j < 6; j++) { var k = j / 6; C.push([0, 1, 2].map(function (n) { return .5 * (2 * b[n] + (c[n] - a[n]) * k + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * k * k + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * k * k * k) })) } }
    C.push(L[L.length - 1]);
    C.forEach(function (c, i) { var a = C[Math.max(0, i - 1)], b = C[Math.min(C.length - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], n = Math.sqrt(x * x + y * y) || 1, w = c[2] / 2, wy = w * .55 + w * .45 * Math.abs(y) / n; A.push(f(c[0] - y / n * w) + ' ' + f(c[1] + x / n * wy)); B.unshift(f(c[0] + y / n * w) + ' ' + f(c[1] - x / n * wy)) });
    return 'M' + A.concat(B).join('L') + 'Z';
  }
  /* 뭉게뭉게한 덩어리: 가장자리가 올록볼록 */
  function puff(cx, cy, a, b, n, seed) { var r = rng(seed), h = '', p = []; for (var i = 0; i < n; i++) { var w = i * 2 * Math.PI / n + rn(r, -.12, .12), k = rn(r, .93, 1.07); p.push([cx + a * k * Math.cos(w), cy + b * k * Math.sin(w)]) } p.forEach(function (e, i) { var c = p[(i + 1) % n], d = Math.sqrt(Math.pow(c[0] - e[0], 2) + Math.pow(c[1] - e[1], 2)); h += (i ? '' : 'M' + f(e[0]) + ' ' + f(e[1])) + 'A' + f(d * .6) + ' ' + f(d * .6) + ' 0 0 1 ' + f(c[0]) + ' ' + f(c[1]) }); return h + 'Z' }
  function scat(n, seed, fn) { var r = rng(seed), h = ''; for (var i = 0; i < n; i++) h += fn(r, i); return h }

  /* ── 자주 쓰는 작은 그림(symbol) ── */
  function petal5(c, c2, e) { return F(5, function (i) { return '<path transform="rotate(' + i * 72 + ')" d="M0 -.3C-1.9 -1.5 -1.9 -3.9 -.5 -4.2L0 -3.6L.5 -4.2C1.9 -3.9 1.9 -1.5 0 -.3Z" fill="' + c + '" stroke="' + e + '" stroke-width=".32"/>' }) + F(5, function (i) { return '<path transform="rotate(' + (i * 72 + 36) + ')" d="M0 0V-1.7" stroke="' + c2 + '" stroke-width=".3"/>' }) + '<circle r=".75" fill="' + c2 + '"/>' }
  function symbols() {
    return '<g id="sdba">' + petal5('#FFFFFF', '#E8799A', '#EFA3BA') + '</g><g id="sdbb">' + petal5('#FBC1D1', '#D9527C', '#E388A5') + '</g>' +
      '<g id="sdaz">' + F(5, function (i) { return '<path transform="rotate(' + i * 72 + ')" d="M0 0C-2.6 -1.6 -2.4 -4.4 0 -5C2.4 -4.4 2.6 -1.6 0 0Z" fill="#E86AA6" stroke="#B23A78" stroke-width=".4"/>' }) + '<path d="M0 0L-1.4 -2.6M0 0L.2 -3M0 0L1.6 -2.2" stroke="#FFD9EA" stroke-width=".45"/></g>' +
      '<g id="sdfo"><path d="M0 0C-1.6 -1 -1.5 -3.6 0 -4C1.5 -3.6 1.6 -1 0 0C1 -1.6 3.6 -1.5 4 0C3.6 1.5 1 1.6 0 0C1.6 1 1.5 3.6 0 4C-1.5 3.6 -1.6 1 0 0C-1 1.6 -3.6 1.5 -4 0C-3.6 -1.5 -1 -1.6 0 0Z" fill="#FFD23C" stroke="#D2951C" stroke-width=".4"/><circle r=".7" fill="#E89A1C"/></g>' +
      '<g id="sdda"><path d="M0 0Q-.6 -5 0 -9" stroke="#5E9A45" stroke-width=".9" fill="none"/><path d="M0 0Q-5 -1.4 -6 -4.4Q-3.4 -4 -2.8 -2.8Q-2 -4 -.4 -.4ZM0 0Q5 -1 6.4 -3.6Q3.6 -3.8 3 -2.4Q2.2 -3.8 .4 -.4Z" fill="#5E9A45"/>' + F(12, function (i) { return '<path transform="translate(0 -10) rotate(' + i * 30 + ')" d="M-.7 0L-.5 -3L0 -3.4L.5 -3L.7 0Z" fill="#FFCF33" stroke="#D2951C" stroke-width=".25"/>' }) + '<circle cy="-10" r="1.2" fill="#F2A92B"/></g>' +
      '<g id="sdvi"><path d="M0 0Q.8 -4 -.2 -7" stroke="#4E8A45" stroke-width=".8" fill="none"/><path d="M0 0Q-4.6 -.6 -4.4 -4Q-1 -3.6 0 0ZM0 0Q4.2 -1 4.2 -3.8Q1 -3.4 0 0Z" fill="#4E8A45"/><path d="M-.2 -7C-3.4 -7.4 -3.6 -10.8 -1.6 -11C-.8 -12.4 .8 -12.2 1.2 -11C3.4 -10.8 3 -7.2 -.2 -7ZM-.2 -8C-1.6 -6.6 -.8 -4.8 .1 -4.8C1.2 -5 1.4 -6.8 -.2 -8Z" fill="#8A6BD1" stroke="#553C99" stroke-width=".35"/><circle cx="-.1" cy="-8.2" r=".7" fill="#FFE08A"/></g>' +
      '<g id="sdg1"><path d="M0 0Q-1 -4 -3.4 -6Q-1.6 -3 -1.4 0M.2 0Q.2 -5 1 -8.4Q1.6 -4 1.4 0M1 0Q2.4 -3 4.6 -4.8Q3 -2.4 2.4 0" fill="#4F9141"/></g><g id="sdg2"><path d="M0 0Q-1 -4 -3.4 -6Q-1.6 -3 -1.4 0M.2 0Q.2 -5 1 -8.4Q1.6 -4 1.4 0M1 0Q2.4 -3 4.6 -4.8Q3 -2.4 2.4 0" fill="#8CC765"/></g>' +
      '<g id="sdpe"><path d="M0 -1.5C1.4 -1.2 1.6 .6 0 1.5C-1.6 .6 -1.4 -1.2 0 -1.5Z" fill="#FBC4D3" stroke="#E794AE" stroke-width=".25"/></g>';
  }

  /* ── 건물 ── */
  function tiles(x0, x1, y0, y1, n, k) { return s(F(n, function (i) { var a = (i + .5) / n; return 'M' + f(x0 + (x1 - x0) * (.5 + (a - .5) * k)) + ' ' + f(y0) + 'L' + f(x0 + (x1 - x0) * a) + ' ' + f(y1) }), '#1B1440', .45, .3) }
  function hanok(c, win) {
    return q(R(-20, -2.6, 40, 2.8, .6), '#B9B2A4', .5) + q(R(-17, -16, 34, 13.6), '#FBF1DC', .5) + u(R(-17, -16, 34, 3), '#1B1440', .16) + q(R(-17.6, -16, 2, 13.6) + R(-6.6, -16, 1.8, 13.6) + R(5, -16, 1.8, 13.6) + R(15.6, -16, 2, 13.6), '#8A5A38', .35) + (win ? q(R(-14, -12.6, 6, 6.4), '#FFF9EA', .5) + s('M-12 -12.6V-6.2M-10 -12.6V-6.2M-14 -10.4H-8M-14 -8.4H-8', '#8A5A38', .4) : '') + q(R(-3.6, -13, 7.4, 10.4), '#FFF9EA', .5) + s('M.1 -13V-2.6M-1.8 -13V-5M1.9 -13V-5M-3.6 -10.6H3.8M-3.6 -8H3.8M-3.6 -5H3.8', '#8A5A38', .4) + q(R(8.6, -11.8, 5.2, 5.2), '#FFF9EA', .5) + s('M11.2 -11.8V-6.6M8.6 -9.2H13.8', '#8A5A38', .4) +
      q('M-25 -15.4Q-19 -17 -14.6 -25.6H14.6Q19 -17 25 -15.4Q0 -12.4 -25 -15.4Z', c, .6) + tiles(-23.6, 23.6, -25, -14.6, 13, .62) + q(R(-15.6, -27.2, 31.2, 2.6, 1.2), tone(c, -.25), .5) + s('M-24.6 -15Q0 -12.2 24.6 -15', tone(c, .4), .8, .8);
  }
  function choga(win) {
    return q(R(-15, -12, 30, 12), '#F0DDB6', .5) + u(R(-15, -12, 30, 3), '#1B1440', .16) + q(R(-3.4, -9.6, 7, 9.6), '#8A5A38', .5) + s('M.1 -9.6V0', '#5E3A22', .4) + (win ? q(R(-11.6, -9, 5, 4.6) + R(7, -9, 5, 4.6), '#FFF9EA', .5) + s('M-9.1 -9V-4.4M-11.6 -6.7H-6.6M9.5 -9V-4.4M7 -6.7H12', '#8A5A38', .4) : '') +
      q('M-19 -10.6C-19 -20 -9 -24.6 0 -24.6S19 -20 19 -10.6Q0 -13.6 -19 -10.6Z', '#D9B45F', .6) + s('M-14 -12.4Q-12 -19 -4 -23M-6 -12.8Q-5 -18 -1 -24M5 -12.8Q5 -18 2 -24M13 -12.4Q11 -19 5 -23.4M-17.4 -14.6Q0 -18 17.4 -14.6M-13 -19.6Q0 -22 13 -19.6', '#9C7430', .45, .75);
  }
  /* 청사초롱: 곧은 통 모양, 붉은 천에 푸른 천을 이어 닮(둥근 홍등으로 그리지 말 것) */
  var RED = '#D8493F', BLUE = '#2F62A8';
  function lantern(c) { return s('M0 -29.4V-26.6', '#5E3A22', .7) + q(R(-4, -24.6, 8, 7.4), c, .5) + q(R(-4, -17.4, 8, 4), c === RED ? BLUE : RED, .5) + s('M-1.4 -24.4V-13.6M1.4 -24.4V-13.6', '#1B1440', .35, .3) + q(R(-4.7, -26.6, 9.4, 2.2, .5) + R(-4.7, -13.6, 9.4, 1.8, .5), '#8A5A38', .4) }
  function pavilion(st) {
    var c = st.pavC;
    return sh(2, 1, 40, 4.4, .24) + q('M-31 1L-28 -5H28L31 1Z', '#C8C1B2', .6) + s('M-20 -5L-21.4 1M-7 -5L-7.4 1M7 -5L7.4 1M20 -5L21.4 1M-29.6 -2H29.6', '#8C8474', .5) + q(R(-25, -8.4, 50, 3.6), '#B98755', .5) + s('M-25 -6.6H25', '#7A5130', .4) +
      u(R(-22, -30, 44, 22), '#6E8F86', .28) + q(R(-12.4, -28, 2.6, 20) + R(9.8, -28, 2.6, 20), '#9C3F30', .4) + q(R(-24, -29, 3.4, 21) + R(20.6, -29, 3.4, 21), '#B94A38', .5) +
      (st.rail ? s('M-20.6 -15.4H-9.8M-20.6 -12H-9.8M9.8 -15.4H20.6M9.8 -12H20.6', '#7A5130', 1.1) + s('M-17 -15.4V-8.4M-13.4 -15.4V-8.4M13.4 -15.4V-8.4M17 -15.4V-8.4', '#7A5130', .7) : '') +
      q(R(-26, -32, 52, 4.4, .6), '#3F8F7C', .5) + u(F(9, function (i) { return E(-22 + i * 5.5, -29.8, 1.1) }), '#FFD35C') + u(F(8, function (i) { return E(-19.2 + i * 5.5, -29.8, .7) }), '#E4572E') +
      q('M-41 -33.6C-31 -35 -22 -41 -17.6 -51H17.6C22 -41 31 -35 41 -33.6L38 -30.6Q0 -36 -38 -30.6Z', c, .7) + tiles(-37, 37, -50.4, -33.6, 19, .5) + q('M-19 -53.6Q0 -50.4 19 -53.6L18 -50.2Q0 -47.8 -18 -50.2Z', tone(c, -.3), .5) + q('M-41 -33.6L-37.6 -33Q-22 -37.6 -17.6 -50.8H-15Q-20 -37 -38 -30.6ZM41 -33.6L37.6 -33Q22 -37.6 17.6 -50.8H15Q20 -37 38 -30.6Z', tone(c, -.2), .4) + s('M-38 -31Q0 -36.2 38 -31', tone(c, .45), .9, .85) +
      (st.lant ? lantern(st.lantC) : '');
  }
  /* 돌담: 둥근 돌을 쌓고 기와를 얹음 */
  function wall() { var h = sh(8, 1, 42, 3, .2) + q('M-26 -14Q8 -17 44 -13L45 1Q8 3 -26 1Z', '#CDBFA4', .6), r = rng(33); for (var j = 0; j < 3; j++) for (var i = 0; i < 10; i++) { var x = -23 + i * 7.1 + (j % 2) * 3, y = -10.6 + j * 4.3; if (x < 43) h += q(E(x, y, rn(r, 2.7, 3.4), rn(r, 1.6, 2)), pick(r, ['#B9AE9C', '#A89C8A', '#C9BFAE', '#9E948A']), .4) } h += q('M-28 -14Q8 -17.6 46 -13L44 -18.4Q8 -22.6 -26 -19Z', '#5F6B78', .5) + s(F(14, function (i) { var x = -24 + i * 5.1; return 'M' + f(x) + ' ' + f(-19 - Math.sin((i + 1) / 5) * 1.6) + 'l-.6 4.6' }), '#2E3644', .5, .7) + s('M-26.4 -18.6Q8 -22 44 -18', '#A9B4C2', .7, .8); return h }
  /* ── 나무 ── */
  function pine(k) { return q('M-1.6 0L-1 -12H1L1.6 0Z', '#7A5138', .4) + q('M0 -34L7 -22.6H4.4L10 -13.6H6.4L12.6 -5Q0 -2.4 -12.6 -5L-6.4 -13.6H-10L-4.4 -22.6H-7Z', k ? '#4F8F66' : '#3F7F5C', .5) + s('M-3 -24L-1 -28M-5 -15L-2 -20M-7.6 -7L-4 -12M3 -9L5 -7M2 -17L4 -15.4', '#FFFFFF', .6, .35) }
  function smallcherry(i) { return q('M-1.6 0Q-.6 -8 -1.4 -14H1.4Q.6 -8 2 0Z', '#7A5147', .4) + q(puff(0, -20, 11.4, 9.4, 9, 40 + i), i % 2 ? '#F9BFD0' : '#FBD3DE', .5) + u(puff(3.4, -16.4, 7, 5, 8, 50 + i), '#E88FAC', .4) + u(scat(9, 60 + i, function (r) { return E(rn(r, -8, 8), rn(r, -26, -14), .8) }), '#FFFFFF', .9) }
  function roundish(i) { return q('M-1.4 0Q-.6 -7 -1 -12H1Q.6 -7 1.6 0Z', '#7A5138', .4) + q(puff(0, -17, 9.4, 9, 9, 70 + i), i % 2 ? '#7DBB63' : '#92C76E', .5) + u(puff(2.6, -13.6, 6, 5, 8, 80 + i), '#2F6B3A', .22) + u(E(-3, -21, 3, 2), '#FFFFFF', .28) }
  var CAN = [[-6, 58, 40, 32], [34, 34, 44, 32], [82, 30, 38, 28], [122, 44, 30, 20], [12, 86, 34, 22], [96, 58, 30, 17], [56, 62, 40, 24]];
  function lite0(st) { return st.lite }
  function cherry(st) {
    var bark = '#80584B', h = sh(66, 217, 46, 7, .26);
    h += q('M40 219Q50 211 51 190Q52 160 43 132Q36 112 14 96L18 91Q38 100 50 116Q52 96 46 74L52 72Q60 94 61 116Q74 88 112 74Q138 62 178 64L179 67.4Q146 68 118 80Q84 96 75 132Q68 160 72 188Q74 208 88 218Q78 217 70 213Q66 220 60 214Q50 216 40 219Z', bark, .9);
    h += s('M55 206Q58 180 54 152M61 210Q63 188 61 160Q60 140 64 124M67 206Q66 186 66 168M50 134Q46 120 34 108M58 128Q58 112 56 96M72 122Q82 104 98 92M112 80Q128 73 146 70', '#5A3A32', .8, .75) + s('M51 172Q55 170 58 173M62 180Q66 177 70 180M53 194Q58 191 62 194M63 146Q67 143 70 146', '#5A3A32', .7, .7) + s('M47 134Q53 152 52 176', '#C79A86', 1.1, .6);
    if (st.hole) h += q(E(62, 158, 4.2, 5.6), '#4A2E28', .6) + s('M57 156Q58 151 62 151.4', '#C79A86', .8, .8);
    h += s('M100 80Q104 66 102 54M140 70Q146 60 146 50M160 66Q166 58 172 56', bark, 2.2);
    CAN.forEach(function (c, i) { h += q(puff(c[0] + 3, c[1] + 4, c[2], c[3], 13, 100 + i), '#EE9FB8', .7) });
    CAN.forEach(function (c, i) { h += u(puff(c[0], c[1], c[2] * .95, c[3] * .93, 13, 110 + i), i % 2 ? '#F9BFD0' : '#FAC9D7') });
    CAN.forEach(function (c, i) { h += u(puff(c[0] - c[2] * .2, c[1] - c[3] * .26, c[2] * .6, c[3] * .52, 10, 120 + i), '#FDE1E9', .9) });
    h += q(puff(176, 60, 12, 8, 8, 131), '#F9BFD0', .6) + q(puff(147, 50, 13, 9, 8, 132), '#FAC9D7', .6);
    var r = rng(5), got = [], n = lite0(st) ? 70 : 190;
    for (var i = 0; i < 6000 && got.length < n; i++) {
      var x = rn(r, -4, 158), y = rn(r, -4, 112), k = r(), mn = 5 + k * 3;
      if (!CAN.some(function (c) { var a = (x - c[0]) / c[2], b = (y - c[1]) / c[3]; return a * a + b * b < .86 }) || got.some(function (p) { return Math.abs(p[0] - x) < mn && Math.abs(p[1] - y) < mn })) continue;
      got.push([x, y]); h += use(r() < .56 ? 'ba' : 'bb', x, y, rn(r, .62, 1), rn(r, 0, 72));
    }
    h += [[170, 57], [177, 62], [183, 58], [176, 54], [141, 48], [148, 52], [153, 47], [146, 44]].map(function (p, i) { return use(i % 3 ? 'ba' : 'bb', p[0], p[1], .9, i * 20) }).join('');
    return h;
  }
  function birdhouse(c) { return s('M0 -19V-13', '#6B4632', .8) + q('M-7 -9H7V4H-7Z', '#E9C08A', .6) + s('M-7 -4.6H7M-7 -.4H7', '#B98755', .4) + q('M-9.6 -8L0 -15.4L9.6 -8L8 -6L0 -12L-8 -6Z', c, .6) + q(E(0, -3.4, 2.3), '#4A2E28', .4) + s('M0 .6V3', '#8A5A38', 1) }
  function magpie() { return q('M9 -2L25 5L23.4 7.6L6 3Z', '#2C3A5E', .5) + q('M-9 -6C-6 -11 1 -9 5 -5C11 -2 11 3 6 4C-1 5 -7 2 -8.6 -2Z', '#262B3C', .5) + u('M-6 1Q0 5.6 7 3.6Q9 -.6 4 -2.4Q-2 -1 -6 1Z', '#FFFFFF') + q('M-2 -4.6Q6 -5 13 1.4Q6 2.4 1 0Z', '#3A5E96', .4) + u('M0 -4Q3 -4 6 -2.2Q3 -1.6 1 -2Z', '#FFFFFF') + q('M-9 -6.6L-14 -5L-9 -3.8Z', '#262B3C', .4) + u(E(-6, -6.4, .8), '#FFFFFF') + u(E(-6, -6.4, .4), '#111') + s('M0 4.4V8M3 4.4V8', '#262B3C', .8) }
  function squirrel() { return q('M5 1C14 2 17 -7 12 -13C10 -17 4 -17 4 -12C9 -11 8 -5 3 -4Z', '#B9713F', .6) + s('M7 -14Q13 -9 9 -2', '#8A4E28', .7, .6) + q('M-5 2C-7 -6 -2 -10 2 -8C6 -6 6 1 4 3Z', '#CC834B', .6) + u('M-4.6 1.6C-5.6 -4 -3 -7 -1 -5.6C1 -3 0 1 -1 2.4Z', '#FBE6CC') + q('M-9 -9C-9 -14 -3 -15 0 -12C2 -9 0 -6 -3 -5.6C-6 -5.4 -9 -6.6 -9 -9Z', '#CC834B', .6) + q('M-3.6 -13.4L-3.4 -17.4L-.4 -13.6Z', '#CC834B', .5) + u(E(-5, -10.4, .95), '#2A1B18') + u(E(-4.7, -10.8, .3), '#FFF') + u(E(-9, -9, .7), '#4A2E28') + q(E(-6.4, -2.6, 2, 2.4), '#8A5A2E', .5) + q('M-8.6 -3.6Q-6.4 -6.4 -4.2 -3.6Z', '#6B4226', .4) + s('M-1.6 -3.6L-5 -2.4', '#CC834B', 1.8) }

  /* ── 돗자리와 먹을 것 ── */
  var M = [[142, 213], [326, 210], [362, 270], [118, 277]];
  function mp(a, b) { var x0 = M[0][0] + (M[1][0] - M[0][0]) * a, y0 = M[0][1] + (M[1][1] - M[0][1]) * a, x1 = M[3][0] + (M[2][0] - M[3][0]) * a, y1 = M[3][1] + (M[2][1] - M[3][1]) * a, k = b * (.8 + .2 * b); return f(x0 + (x1 - x0) * k) + ' ' + f(y0 + (y1 - y0) * k) }
  function quad(a, b, c, d) { return 'M' + mp(a, b) + 'L' + mp(c, b) + 'L' + mp(c, d) + 'L' + mp(a, d) + 'Z' }
  function mat(st) {
    var c = st.matC, h = u('M140 217L330 213L370 275L112 283Z', '#23402A', .22), i, A = '', B = '';
    h += s(F(38, function (i) { return 'M' + mp((i + .5) / 38, 1) + 'l' + f(-1.4 + i * .07) + ' 4.6' }), tone(c, -.2), 1) + q(quad(0, 0, 1, 1), '#FFF8EC', .9);
    for (i = 0; i < 12; i++) A += quad((i + .22) / 12, 0, (i + .72) / 12, 1); for (i = 0; i < 6; i++) B += quad(0, (i + .2) / 6, 1, (i + .7) / 6);
    h += u(A, c, .5) + u(B, c, .5) + s('M' + mp(.012, .02) + 'L' + mp(.988, .02) + 'L' + mp(.988, .975) + 'L' + mp(.012, .975) + 'Z', c, 2.2) + s('M' + mp(.012, .02) + 'L' + mp(.988, .02) + 'L' + mp(.988, .975) + 'L' + mp(.012, .975) + 'Z', '#FFFFFF', .5, .8);
    return h;
  }
  function gimbap(x, y, k) { var C = ['#F6C445', '#E8743B', '#5FA55A', '#F28FA5']; return q(E(x, y, 3.7, 3.4), '#2C4636', .4) + u(E(x, y - .1, 3, 2.7), '#FFFDF5') + u(E(x - 1, y - .8, .85), C[0]) + u(E(x + .9, y - .7, .85), C[1]) + u(E(x - .7, y + .9, .85), C[2]) + u(E(x + 1, y + .8, .75), C[3]) + (k ? u(E(x - 2.2, y - 1.6, .25) + E(x + 2.2, y - 1.4, .25), '#C98B4A') : '') }
  function lunch(st) {
    var h = u(E(242, 262, 34, 5), '#1B1440', .16), c = st.boxC;
    h += q('M210 246H274L279 260Q279 263 276 263H208Q205 263 205 260Z', tone(c, -.12), .7) + q('M212 238H272L276 252Q276 254 273 254H211Q208 254 208 252Z', c, .7) + q('M214.4 240H269.6L272.6 251H211.4Z', '#FFF4DC', .5) + s('M243 240L243.4 251M259 240L261 251', '#D9B98A', .8);
    for (var i = 0; i < 4; i++) for (var j = 0; j < 2; j++) if (!(st.gim < 8 && i === 1 && j === 1) && !(st.gim < 7 && i === 3 && !j)) h += gimbap(218.4 + i * 6.8 - j * .8, 242.8 + j * 5.4, 1);
    h += q('M245.6 241.4H257.4L258.8 250H245.4Z', '#F8D25A', .5) + s('M247 243.4H257.6M246.6 245.8H258M246.4 248.2H258.4', '#D99B2A', .6);
    if (st.saus) h += q('M262 247Q261 242.4 264.4 242.6Q267 242.8 266.4 247L267.6 249.4M262 247L260.8 249.4M264.2 247V250', '#E8604A', .5) + u(E(263.4, 244.6, .35) + E(265.2, 244.6, .35), '#33211E');
    h += q('M266 250Q268 246 271 249.6Z', '#7DBB63', .4) + s('M208 258H276', '#FFFFFF', .8, .6);
    return h;
  }
  function plate(st) {
    var h = u(E(241, 228.4, 19, 4.2), '#1B1440', .14) + q(E(240, 226, 18, 5.4), '#FFFFFF', .6) + s(E(240, 225.6, 14.4, 3.9), st.plateC, 1);
    [[232, 224], [240, 224.8], [248, 224], [236.4, 219.6], [244.4, 219.6]].forEach(function (p, i) { if (st.berry < 5 && i === 4) return; h += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(.82)">' + P.thing('berry', 0, 0) + '</g>' });
    return h;
  }
  function bottle(c) { return u(E(2, .4, 7, 2), '#1B1440', .18) + q(R(-4.6, -20, 9.2, 20, 2.4), c, .6) + u(R(1.4, -19.4, 2.6, 18.8, 1.2), '#1B1440', .14) + u(R(-3.4, -18.6, 1.4, 16, .7), '#FFFFFF', .5) + q(R(-3.6, -25, 7.2, 5.4, 1.2), '#FFFFFF', .6) + s('M-3.4 -21.6H3.4', '#B9C4D2', .5) + u(R(-4.4, -13.4, 8.8, 5.6), '#FFFFFF', .85) + u(E(0, -10.6, 1.5), '#F28FA5') }
  function basket(st) {
    return u(E(2, 1, 22, 4), '#1B1440', .2) + (st.handle ? s('M-15 -14Q0 -39 15 -14', '#7A4F2C', 3.6) + s('M-15 -14Q0 -39 15 -14', '#C98B4A', 2.3) + s('M-13 -18L-10.6 -20M-9 -23L-6.4 -24.4M-3.6 -26L-1 -26.4M3 -26.2L5.4 -25.4M8.4 -23.4L10.4 -21.6M12.4 -19.4L14 -17', '#7A4F2C', .8) : '') + q('M-18 -15H18L15 0Q14.6 1.4 13 1.4H-13Q-14.6 1.4 -15 0Z', '#D9A05B', .7) +
      s(F(4, function (j) { return F(9, function (i) { var x = -15.4 + i * 3.7 + (j % 2) * 1.8, k = 1 - j * .035; return 'M' + f(x * k) + ' ' + f(-12.4 + j * 3.6) + 'q1 1.4 2.2 0' }) }), '#8E5A2C', .8, .85) + s('M-17 -10.6H17M-16.4 -7H16.4M-15.8 -3.4H15.8', '#F2CB8C', .5, .8) +
      q('M-19 -17.4H19L19.6 -13.6Q14 -4.6 9 -12.4Q4 -4 0 -12Q-5 -4.4 -9.6 -12.4Q-14 -5 -19.6 -13.6Z', st.clothC, .6) + (st.clothP ? u(E(-14, -11.6, .9) + E(-9.6, -14.6, .9) + E(-5, -11, .9) + E(0, -14.4, .9) + E(4.6, -11, .9) + E(9.4, -14.6, .9) + E(14, -11.4, .9) + E(-15.6, -15.2, .9) + E(15.4, -15.2, .9), '#FFFFFF') : '');
  }
  function backpack(st) { var c = st.bagC; return u(E(1, 1, 17, 3.6), '#1B1440', .2) + s('M-5 -30Q0 -36 5 -30', tone(c, -.4), 2.2) + q('M-13 -20Q-13 -31 0 -31T13 -20L14 -2Q14 1 11 1H-11Q-14 1 -14 -2Z', c, .7) + s('M-12.6 -17Q0 -13 12.6 -17', tone(c, -.35), 1) + q(R(-9.4, -13, 18.8, 11.4, 2.6), tone(c, .22), .6) + s('M-9 -9.4H9', tone(c, -.35), .8) + (st.zip ? s('M4 -9.4V-6', '#F6D24A', 1.3) + q(E(4, -5, 1.2), '#F6D24A', .3) : '') + (st.badge ? q(t.star(0, -22.6, 5, 4, 1.9), '#FFD84D', .4) : '') }
  function shoes(c) { return q('M-9 -3Q-8.6 -6 -5.4 -5.6Q-2 -5 -1.4 -2.4Q-1 .6 -2.6 .8H-8Q-9.6 .6 -9 -3ZM1.6 -2.6Q2 -5.4 5.4 -5.4Q8.8 -5 9.2 -2.2Q9.6 1 8 1.2H2.6Q1.2 1 1.6 -2.6Z', c, .6) + u(E(-6, -4.2, 1.9, 1) + E(5, -4, 1.9, 1), tone(c, -.5)) + s('M-8.8 -.4H-1.6M1.8 -.1H9', '#FFFFFF', .9) }

  /* ── 동물·꽃 ── */
  function dog(st) {
    var c = st.dogC; return u(E(0, .4, 17, 2.8), '#1B1440', .2) + q('M-15 -17C-22 -18 -23 -27 -17 -27C-14 -26.4 -17 -23 -12.6 -21Z', c, .6) + q('M-11 -8L-14 -.6H-10.4L-6 -7ZM8 -9L11 -.6H7.4L3 -8Z', tone(c, -.12), .5) + q('M-14 -20C-9 -22 4 -21.4 9 -22C13 -19 11.4 -10 7 -8C0 -6.6 -8 -7 -12 -9C-15.6 -12 -16 -18 -14 -20Z', c, .6) + u('M-10 -9.4C-4 -7.2 3 -7.4 7 -8.8C5 -12 -6 -12.6 -10 -9.4Z', '#FFF4E2') + q('M-9 -10L-8.4 0H-4.8L-4 -9ZM4 -10L4.6 0H8.2L9 -11Z', c, .5) + u('M-8.5 -2H-4.7V0H-8.4ZM4.5 -2H8.3V0H4.6Z', '#FFF4E2') +
      q('M6 -26C7 -33 19 -33 20.6 -26C25 -25.6 25.6 -21.6 22 -20.6C18 -18 9 -17.6 7 -21Z', c, .6) + u('M14.6 -21.4C17 -24.6 24.4 -25 24 -22.4C22.6 -19.8 16.6 -18.6 14.6 -21.4Z', '#FFF4E2') + q('M7.6 -29L6 -37L12.4 -31.6ZM15 -31.8L19.6 -36.6L19.6 -28.8Z', tone(c, -.12), .5) + u(E(15.4, -26, 1), '#2A1B18') + u(E(15.7, -26.4, .35), '#FFFFFF') + q(E(24, -24, 1.4, 1.1), '#2A1B18', .3) + s('M23 -21.6Q21 -20 18.6 -20.8', '#7A4632', .6) + (st.scarf ? q('M6.4 -21.6Q12 -17 19 -19.4L18.6 -17.2Q15 -15.6 13 -16L11 -11.6L8.6 -16.4Q6.6 -17.6 6 -19.4Z', st.scarfC, .5) : '');
  }
  function rabbit(st) {
    return u(E(1, .6, 16, 3), '#1B1440', .2) + q(E(14, -6, 3.6, 3.4), '#FFFFFF', .5) + q('M-9 0C-13 -10 -4 -20 5 -17C15 -14 16 -3 12 0Z', st.rabC, .6) + s('M4 -1Q3 -9 10 -9.6', tone(st.rabC, -.35), .7, .8) + q('M-8 -25C-12 -34 -11 -42 -8 -42C-4.6 -42 -4 -33 -4.6 -26ZM-3.6 -25.6C-4 -34 -.6 -41.6 2 -40.6C4.6 -39.6 2.6 -30 0 -24.6Z', st.rabC, .6) + u('M-7.4 -28C-9.6 -34 -9.2 -39 -8 -39C-6.4 -39 -5.6 -33 -6 -28ZM-2.6 -28C-2.4 -33.6 -.2 -38.2 1.2 -37.6C2.4 -36.8 .8 -31 -.8 -27.4Z', '#F7A9B8') + q('M-15 -17C-15.6 -24 -9 -27.6 -4 -26.4C2.6 -25 3.6 -17.6 0 -14C-4 -10.6 -14.4 -11 -15 -17Z', st.rabC, .6) + u(E(-8.6, -19.4, 1.15, 1.5), '#3A2622') + u(E(-8.2, -20, .42), '#FFFFFF') + u(E(-14.6, -17.6, 1.1, .8), '#E8799A') + s('M-14 -16.6Q-13 -14.8 -11 -15.6', '#A8606E', .6) + u(E(-6.6, -15.6, 1.9, 1.2), '#F7A9B8', .6) + s('M-11 -16.6L-6 -15.6M-11 -15.6L-6.6 -13.6', '#8C8396', .35, .8) + q('M-9.6 -1.6Q-9 -4 -5.4 -3.6Q-2.6 -2.6 -3.4 .6H-9Q-10.4 .4 -9.6 -1.6Z', st.rabC, .5) + (st.clover ? s('M-15 -15Q-18 -12 -17 -7', '#4E8A45', .9) + u(E(-16.6, -17.2, 1.9) + E(-19, -15.4, 1.9) + E(-15.6, -14.4, 1.9), '#5FA55A') : '');
  }
  function hen(st) { return u(E(0, .6, 13, 2.4), '#1B1440', .2) + s('M-1 -5V0M4 -5V0M-3 .2H.6M2.4 .2H6', '#E8963A', 1.2) + q('M-12 -20C-15 -12 -10 -4 0 -4C9 -4 13 -10 12 -17C11 -22 13 -27 9 -28.6C4 -30 2 -25 1 -20C-3 -17 -8 -17 -12 -20Z', '#FFF8EA', .6) + s('M-5 -13Q0 -8 5 -13M-3 -9.4Q1 -6.4 5 -9.4', '#C9B79A', .7) + q('M4.6 -28.4Q3.6 -32 6.4 -31Q7 -34 9 -31.6Q11.8 -33 11 -28.4Z', '#E2402F', .5) + q('M12 -25.6L16 -24L12 -22.6Z', '#F2A541', .4) + q(E(11.4, -21.6, 1.3, 2), '#E2402F', .4) + u(E(8.8, -25.4, .9), '#2A1B18') }
  function chick(c) { return s('M-1.4 -2V0M1.6 -2V0', '#E8963A', .8) + q(E(0, -5, 4.8, 4), c, .5) + q(E(2.4, -9.6, 3.4, 3.2), c, .5) + u('M5.4 -10.4L8 -9.4L5.4 -8.4Z', '#E8963A') + u(E(3.4, -10.2, .6), '#2A1B18') + s('M-2.6 -5.6Q-.6 -2.8 1.4 -5', tone(c, -.3), .6) }
  function butterfly(c) { return q('M0 0C-3 -8 -11 -9 -11 -4C-11 0 -5 1.4 0 0C-5 1 -8 4 -6 6.6C-3.6 9 0 4 0 0ZM0 0C3 -8 11 -9 11 -4C11 0 5 1.4 0 0C5 1 8 4 6 6.6C3.6 9 0 4 0 0Z', c, .5) + u(E(-7.4, -4, 1.5) + E(7.4, -4, 1.5) + E(-4.4, 4.2, 1) + E(4.4, 4.2, 1), '#FFFFFF', .9) + s('M0 -2.6V4', '#33262A', 1.4) + s('M0 -2.6Q-1.6 -6 -3.4 -6.8M0 -2.6Q1.6 -6 3.4 -6.8', '#33262A', .5) }
  function ladybug() { return q(E(0, 0, 3.6, 3), '#E2402F', .5) + u('M-3.6 0A3.6 3 0 0 1 -1.8 -2.6V2.6A3.6 3 0 0 1 -3.6 0Z', '#33262A') + s('M-1.8 0H3.6', '#33262A', .5) + u(E(.2, -1.4, .55) + E(.6, 1.4, .55) + E(2, -.9, .45), '#33262A') }
  function ball(st) { var d = E(0, -8, 8); return q(d, '#FFFFFF', .7) + clip(d, u('M0 -16Q-10 -14 -9 -4Q-4 -9 0 -16ZM0 -16Q6 -9 3 1Q11 -2 9 -10Q6 -16 0 -16Z', st.ballC) + u('M-9 -4Q-7 2 3 1Q-1 -3 -3 -9Z', '#FFD84D') + u(E(5, -4, 7, 8), '#1B1440', .1)) + u(E(-3, -12, 2, 1.3), '#FFFFFF', .8) + s(d, tone(st.ballC, -.4), .7) }
  function snail(c) { return q('M-9 0Q-10 -5 -8 -7.4Q-5.4 -7 -5.6 -3.4Q0 -2.4 7.6 0Z', '#F0D2A8', .5) + s('M-8 -7L-9.6 -10M-6.8 -7.2L-6.4 -10.4', '#A8784E', .7) + q(E(1, -5.4, 5, 5), c, .6) + s('M1 -5.4q1.6 -.4 1.4 -2q-1 -2 -3 -.8q-2 2 0 4.2q3 1.8 5 -.8', tone(c, -.45), .8) }
  function forsythia(seed, k) { var h = sh(0, 0, 24, 4), A = [[-16, -34], [-8, -44], [2, -48], [12, -42], [20, -31], [-23, -20], [26, -18]]; h += s(A.map(function (a) { return 'M0 0Q' + f(a[0] * .3) + ' ' + f(a[1] * .8) + ' ' + a[0] + ' ' + a[1] }).join(''), '#7A8A3E', 1.5); return h + A.map(function (a, i) { return scat(11, seed + i, function (r, j) { var w = .16 + j * .078, x = 2 * (1 - w) * w * a[0] * .3 + w * w * a[0], y = 2 * (1 - w) * w * a[1] * .8 + w * w * a[1]; return use('fo', x + rn(r, -2.6, 2.6), y + rn(r, -2, 2), rn(r, .7, 1.05), rn(r, 0, 90)) }) }).join('') }
  function azalea(seed, w, hh, n) { var h = q(puff(0, -hh * .42, w, hh * .55, 13, seed), '#4F8F4C', .7) + u(puff(-w * .1, -hh * .56, w * .8, hh * .34, 11, seed + 1), '#7DB861', .8) + s(scat(16, seed + 2, function (r) { var x = rn(r, -w * .8, w * .8), y = rn(r, -hh * .8, -hh * .08); return 'M' + f(x) + ' ' + f(y) + 'q2 -2 3.6 0' }), '#2F6B3A', .7, .7); return h + scat(n, seed + 3, function (r) { var a = rn(r, 0, 6.28), d = Math.sqrt(r()); return use('az', Math.cos(a) * d * w * .92, -hh * .44 + Math.sin(a) * d * hh * .5, rn(r, .72, 1.05), rn(r, 0, 72)) }) }
  function tulip(x, y, h, c, k) { return s('M' + x + ' ' + y + 'Q' + (x - 1) + ' ' + (y - h / 2) + ' ' + x + ' ' + (y - h), '#4F8F41', 1.6) + (k ? q('M' + x + ' ' + y + 'Q' + (x - 8) + ' ' + (y - 5) + ' ' + (x - 7) + ' ' + (y - 15) + 'Q' + (x - 2) + ' ' + (y - 9) + ' ' + x + ' ' + y + 'ZM' + x + ' ' + y + 'Q' + (x + 7) + ' ' + (y - 4) + ' ' + (x + 7.6) + ' ' + (y - 12) + 'Q' + (x + 2) + ' ' + (y - 8) + ' ' + x + ' ' + y + 'Z', '#5FA24C', .5) : '') + q('M' + (x - 5) + ' ' + (y - h - 8) + 'Q' + (x - 2.6) + ' ' + (y - h - 6.6) + ' ' + (x - 2) + ' ' + (y - h - 5) + 'L' + x + ' ' + (y - h - 10) + 'L' + (x + 2) + ' ' + (y - h - 5) + 'Q' + (x + 2.6) + ' ' + (y - h - 6.6) + ' ' + (x + 5) + ' ' + (y - h - 8) + 'Q' + (x + 6) + ' ' + (y - h) + ' ' + x + ' ' + (y - h + .6) + 'Q' + (x - 6) + ' ' + (y - h) + ' ' + (x - 5) + ' ' + (y - h - 8) + 'Z', c, .6) + s('M' + (x - 2) + ' ' + (y - h - 5) + 'Q' + (x - 2.6) + ' ' + (y - h - 2) + ' ' + (x - 1) + ' ' + (y - h) + 'M' + (x + 2) + ' ' + (y - h - 5) + 'Q' + (x + 2.6) + ' ' + (y - h - 2) + ' ' + (x + 1) + ' ' + (y - h), tone(c, -.35), .5) }
  function cloud(k, sc) { var A = [[[-20, -6, 13, 8], [-8, -12, 13, 11], [7, -14, 14, 12], [20, -7, 13, 8]], [[-14, -5, 11, 7], [-2, -10, 12, 9], [12, -5, 12, 7]]][k]; var d = A.map(function (a) { return E(a[0] * sc, a[1] * sc, a[2] * sc, a[3] * sc) }).join(''); return '<path d="' + d + '" fill="#FFFFFF" stroke="#A9C6E2" stroke-width="1.5" paint-order="stroke"/>' + u(A.map(function (a) { return E((a[0] + 2) * sc, (a[1] + 4.6) * sc, a[2] * .72 * sc, a[3] * .5 * sc) }).join(''), '#D9E8F5', .75) + u(A.map(function (a) { return E((a[0] - 2) * sc, (a[1] - 1.6) * sc, a[2] * .66 * sc, a[3] * .58 * sc) }).join(''), '#FFFFFF') }
  function kite(st) {
    if (st.kiteK === 'bangpae') return q('M-15 -20H15V20H-15Z', '#FFFDF5', .7) + u('M-15 -20H15V-12H-15Z', st.kiteC) + u('M-15 20H15V13H-15Z', st.kiteC2) + q(E(0, 0, 7), '#CFE7F5', .6) + s('M-15 -20L15 20M15 -20L-15 20M0 -20V20M-15 -16H15', '#B98755', .7, .8) + u(E(-9.4, -6, 1.8) + E(9.4, -6, 1.8), '#3B3F58') + (st.tail ? s('M-12 20q-4 9 1 16t-2 14M12 20q4 9 -1 16t2 14', st.kiteC, 2) : '');
    return q('M0 -24L19 -2L0 22L-19 -2Z', st.kiteC, .7) + u('M0 -24L19 -2H0ZM0 22L-19 -2H0Z', st.kiteC2) + s('M0 -24V22M-19 -2Q0 -9 19 -2', '#8A5A38', .8) + q(E(-6, -6.6, 2.6) + E(6, -6.6, 2.6), '#FFFFFF', .4) + u(E(-5.6, -6.2, 1.2) + E(6.4, -6.2, 1.2), '#2A1B18') + (st.tail ? s('M0 22q-6 9 0 17t0 17', st.kiteC, 2.6) + q('M-6 33L0 36L-6 39ZM6 33L0 36L6 39ZM-6 47L0 50L-6 53ZM6 47L0 50L6 53Z', st.kiteC2, .4) : '');
  }
  function bubble(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#E3F4FF" fill-opacity=".42" stroke="#7FB4DC" stroke-width=".7"/>' + s('M' + f(x - r * .6) + ' ' + f(y - r * .1) + 'A' + f(r * .62) + ' ' + f(r * .62) + ' 0 0 1 ' + f(x - r * .05) + ' ' + f(y - r * .62), '#FFFFFF', f(Math.max(.7, r * .2))) + s('M' + f(x + r * .55) + ' ' + f(y + r * .2) + 'A' + f(r * .6) + ' ' + f(r * .6) + ' 0 0 1 ' + f(x + r * .1) + ' ' + f(y + r * .6), '#F7A9C8', f(Math.max(.5, r * .14))) }

  /* ── 상태 ── */
  var BIRD = [[208, 66], [222, 58], [231, 68], [217, 76], [240, 60]];
  var SKYS = [['#8CCBEF', '#DFF3F8', '#FFF6E6'], ['#A6CDF2', '#E9EFFA', '#FFEFE6'], ['#F7B8A6', '#FDDCC4', '#FFF2D2']];
  var HAIR = ['#4A342C', '#2F2523', '#5A3D2E', '#3B2A33'], TOP = ['#FFD166', '#8CC9A6', '#EF7B5A', '#7FB2E5', '#C59BE0', '#F7A8B8', '#FFFFFF'], BOT = ['#6B7A99', '#4A5F8A', '#C98B4A', '#5F7F6B', '#7A5C8E'], SK = ['#F28FA5', '#5B8FD0', '#F2B84B', '#7DB88A', '#B08AD6'];
  var ACC = ['#E8506A', '#4AA9CF', '#F2A541', '#8562C2', '#3FA07A'], PAT = ['', 'stripe', 'dot', 'star', 'heart', 'check'];
  function kid(r, girl, i) {
    var top = pick(r, TOP), p = pick(r, PAT), o = { skin: pick(r, P.SK), hc: pick(r, HAIR), top: top, pat: p, patC: top === '#FFFFFF' ? pick(r, ACC) : p === 'heart' || p === 'star' ? '#FFFFFF' : '#FFFFFF', acc: pick(r, ACC), eye: pick(r, ['', '', 'happy']), mouth: pick(r, ['open', 'smile', 'smile']), turn: i, sock: pick(r, ['#FFFFFF', '#FFE08A', '#CFE3F7']), col: r() < .5 ? '#FFFFFF' : 0, btn: p ? 0 : 3, btnC: top === '#FFFFFF' ? '#E8506A' : '#FFFFFF', girl: girl };
    if (girl) { o.hair = pick(r, ['pig', 'bob', 'pony', 'bun']); o.bot = pick(r, SK.filter(function (c) { return c !== top })); o.bpat = pick(r, ['dot', 'check', 'dot', 'stripe']); o.bpatC = '#FFFFFF' }
    else { o.hair = pick(r, ['boy', 'cap', 'cap', 'hat']); o.bot = pick(r, BOT); if (o.hair === 'cap') o.badge = '#FFD84D'; else if (o.hair === 'boy' && r() < .5) o.glass = '#33405C' }
    return o;
  }
  function init(r, v) {
    var st = { v: v, a: kid(r, r() < .3, .7), b: kid(r, r() < .75, -.7), c: kid(r, r() < .6, .9), d: kid(r, r() < .3, .5) };
    if (st.a.hair === st.b.hair) { st.b.girl = !st.a.girl; var n = kid(r, st.b.girl, -.7); st.b = n }
    st.a.hold = pick(r, ['cup', 'riceball', 'berry']); st.a.holdC = pick(r, ACC); st.a.armUp = !st.a.girl && st.a.hold !== 'riceball' && r() < .6; st.b.hold = pick(r, ['riceball', 'cup', 'book'].filter(function (k) { return k !== st.a.hold })); st.b.holdC = pick(r, ACC);
    ['a', 'b'].forEach(function (k) { var o = st[k]; if (!(o.armUp && !o.girl) && (o.pat === 'star' || o.pat === 'heart')) o.pat = 'dot' });
    st.c.act = pick(r, ['bubble', 'bubble', 'pinwheel']); st.c.holdC = pick(r, ACC); st.c.skirt = st.c.girl; st.c.mouth = st.c.act === 'bubble' ? 'o' : 'open'; st.c.eye = ''; st.c.shoe = pick(r, ACC); if (st.c.hair === 'hat') st.c.hair = 'boy'; if (st.c.act === 'bubble') st.c.pat = st.c.pat === 'heart' || st.c.pat === 'star' ? 'stripe' : st.c.pat;
    st.d.act = 'string'; st.d.skirt = st.d.girl; st.d.mouth = 'open'; st.d.shoe = pick(r, ACC); st.d.glass = 0;
    var A = { cl: [[214, 30, 0, 1.05], [330, 66, 1, 1], [388, 26, 0, .8]], sun: r() < .5 ? [300, 34] : [352, 40], birds: 3 + Math.floor(r() * 2), pavC: pick(r, ['#4F6478', '#5B6B62', '#6B5A63']), rail: 1, lant: 1, lantC: (r(), RED), hanC: pick(r, ['#5B6B7A', '#6E6470']), hwin: 1, cwin: 1, chim: 1, hole: r() < .5 ? 1 : 0, sq: 1, house: 1, houseC: pick(r, ['#D9583F', '#3F7FB8', '#5FA55A']), mag: 1, matC: pick(r, ['#E8606A', '#5B8FD0', '#5FA97A', '#E8963A']), boxC: pick(r, ['#D9583F', '#3F8F7C', '#8A5A8E']), gim: 8, saus: 1, berry: 5, plateC: pick(r, ACC), botC: pick(r, ['#4AA9CF', '#7DBB63', '#F2A541']), bot: 1, handle: 1, clothC: pick(r, ['#EF6C57', '#5B8FD0', '#5FA97A']), clothP: 1, bagC: pick(r, ['#5B8FD0', '#F2B84B', '#E8607A', '#6FA97A']), zip: 1, badge: 1, bag: 1, sh1: 1, sh1C: pick(r, ACC), sh2C: pick(r, ACC), dogC: pick(r, ['#E3A862', '#F7EFE2', '#B98755']), scarf: 1, scarfC: pick(r, ['#E4572E', '#4AA9CF']), dogF: r() < .5 ? 1 : 0, animal: pick(r, ['rabbit', 'hen']), rabC: pick(r, ['#FFFFFF', '#EBD3B4']), clover: 1, chickC: '#FFD84D', chicks: 3, hen: 1, fly: [58, 252], flyC: pick(r, ['#F28A5B', '#FFD166', '#8FB8F0']), flyOn: 1, lady: 1, sn: r() < .5 ? 1 : 0, snC: '#C98B4A', kiteK: pick(r, ['bangpae', 'gaori']), kiteC: pick(r, ['#E4572E', '#3F7FB8', '#8562C2']), kiteC2: pick(r, ['#FFD166', '#7DCBB0']), tail: 1, tu: [pick(r, ['#E8506A', '#F6B93B']), pick(r, ['#F28FA5', '#C59BE0']), pick(r, ['#E8506A', '#FFD166'])], tuOn: 1, bub: [[134, 172, 5], [147, 158, 7.6], [163, 172, 4], [166, 146, 5.4], [184, 156, 3.4], [186, 134, 6.4], [206, 122, 4.2]], ball: 1, ballC: pick(r, ['#E8506A', '#4AA9CF']), fo: 1, pine: 1, tr1: 1, tr2: 1, magF: 0 };
    for (var k in A) st[k] = A[k];
    /* 처음부터 없는 것 셋: 오른쪽 그림에 '새로 생김'이 될 수 있음 */
    ['sq', 'lady', 'ball', 'flyOn', 'bot', 'chim', 'house', 'hole', 'sn', 'pine'].map(function (k) { return [r(), k] }).sort(function (a, b) { return a[0] - b[0] }).slice(0, 3).forEach(function (a) { st[a[1]] = 0 });
    return st;
  }

  /* ── 그리기 ── */
  function draw(st) {
    var c = SKYS[st.v], lite = st.lite, h = '<defs>' + symbols() + '<linearGradient id="sdsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".3" stop-color="' + c[1] + '"/><stop offset=".48" stop-color="' + c[2] + '"/></linearGradient>' +
      [['m1', '#9DBFD0', '#CFE2E2'], ['m2', '#7FB09B', '#BBD9B4'], ['h1', '#A9D47E', '#8CC267'], ['h2', '#9FD070', '#7DB856'], ['h3', '#8FC862', '#5FA247'], ['sg', '#FFF3B8', '#FFF3B8']].map(function (a) { return a[0] === 'sg' ? '<radialGradient id="sdsg"><stop offset="0" stop-color="#FFF6CF"/><stop offset=".34" stop-color="#FFF0B0" stop-opacity=".75"/><stop offset="1" stop-color="#FFF0B0" stop-opacity="0"/></radialGradient>' : '<linearGradient id="sd' + a[0] + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a[1] + '"/><stop offset="1" stop-color="' + a[2] + '"/></linearGradient>' }).join('') + '</defs>';
    h += u(R(0, 0, 400, 300), 'url(#sdsk)') + '<circle cx="' + st.sun[0] + '" cy="' + st.sun[1] + '" r="36" fill="url(#sdsg)"/><circle cx="' + st.sun[0] + '" cy="' + st.sun[1] + '" r="11" fill="#FFE27A" stroke="#F6C445" stroke-width="1"/>';
    st.cl.forEach(function (a) { if (a) h += g(a[0], a[1], cloud(a[2], a[3])) });
    /* 산 */
    h += u('M0 112Q30 92 58 98Q92 74 122 90Q152 70 188 94Q214 82 238 92Q270 60 306 84Q338 72 362 88Q384 80 400 90V160H0Z', 'url(#sdm1)') + s('M122 90Q130 100 128 112M188 94Q182 104 186 114M306 84Q300 98 306 112M270 78Q262 92 266 104M362 88Q358 100 364 110', '#FFFFFF', 1.2, .16);
    h += u('M0 124Q40 104 84 116Q130 98 176 114Q220 102 262 116Q300 96 340 112Q372 104 400 114V170H0Z', 'url(#sdm2)') + u(scat(46, 7, function (r) { var x = rn(r, 4, 396), y = 118 + 5 * Math.sin(x / 26) + rn(r, 0, 9); return E(x, y, rn(r, 2.2, 3.6), rn(r, 1.8, 3)) + E(x + 2.6, y + 1, 2.2, 1.8) }), '#5F9A7C', .4);
    /* 새 */
    h += s(BIRD.slice(0, st.birds).map(function (b) { return 'M' + (b[0] - 5) + ' ' + (b[1] - 2.6) + 'q3 -2 5 1.6q2 -3.6 5 -1.6' }).join(''), '#4B5468', 1.15);
    /* 가운데 언덕 */
    h += u('M0 142Q60 124 130 132T262 134Q320 116 400 132V220H0Z', 'url(#sdh1)') + s('M0 142Q60 124 130 132T262 134Q320 116 400 132', '#6FA552', .8, .7);
    h += clip('M0 142Q60 124 130 132T262 134Q320 116 400 132V220H0Z', u('M168 143Q214 137 268 142L276 155Q224 149 172 156Z', '#F8D94E') + s(F(6, function (i) { return 'M' + (168 + i * .8) + ' ' + f(144.6 + i * 2.1) + 'Q' + 220 + ' ' + f(139.6 + i * 2.1) + ' ' + (269 + i * 1.3) + ' ' + f(143.6 + i * 2.1) }), '#C9A21F', .6, .7) + u(scat(lite ? 30 : 80, 9, function (r) { var x = rn(r, 172, 270); return E(x, rn(r, 141, 152) + Math.abs(x - 222) * .03, .8) }), '#FFF3A0') + s(F(5, function (i) { return 'M352 ' + (138 + i * 3.4) + 'Q376 ' + (134 + i * 3.6) + ' 402 ' + (137 + i * 3.8) }), '#5F9E45', 1.4, .55));
    h += [[336, 122, 1, .5], [345, 124, 0, .56], [386, 131, 1, .6], [394, 133, 0, .5]].map(function (a) { return '<g transform="translate(' + a[0] + ' ' + a[1] + ') scale(' + a[3] + ')">' + pine(a[2]) + '</g>' }).join('') + (st.pine ? '<g transform="translate(270 137) scale(.66)">' + pine(1) + '</g>' : '');
    /* 마을 */
    h += (st.chim ? g(185, 139, q('M-3.2 0L-2.4 -15H2.4L3.2 0Z', '#B07A60', .4) + s('M-2.8 -4H2.8M-2.7 -8H2.7M-2.5 -12H2.5', '#7E5040', .4) + s('M0 -17q-3 -4 0 -7t1 -7', '#FFFFFF', 2, .75)) : '') + '<g transform="translate(208 139) scale(.78)">' + sh(0, 0, 26, 3) + hanok(st.hanC, st.hwin) + '</g><g transform="translate(243 141) scale(.7)">' + sh(0, 0, 20, 3) + choga(st.cwin) + '</g>' + '';
    /* 앞 언덕과 길 */
    h += u('M0 178Q70 158 150 166T290 160Q350 152 400 166V300H0Z', 'url(#sdh2)') + s('M0 178Q70 158 150 166T290 160Q350 152 400 166', '#5F9E45', .8, .6);
    h += u('M0 214Q60 200 120 204T260 200Q330 196 400 210V300H0Z', 'url(#sdh3)', .55);
    var W1 = road([[432, 300, 50], [390, 270, 34], [368, 240, 22], [362, 212, 14.6], [344, 190, 10], [312, 176, 7.4], [298, 165, 5.8], [310, 155, 5], [328, 149, 5], [342, 145, 5]]), W2 = road([[318, 178, 5], [302, 170, 6], [278, 160.6, 4.6], [254, 153, 3.4], [230, 146, 2.6], [209, 139.6, 2]]);
    h += '<path d="' + W2 + W1 + '" fill="none" stroke="#B9955A" stroke-width="1.6" stroke-linejoin="round"/>' + u(W2 + W1, '#F2DDAE') + clip(W1, u(scat(lite ? 14 : 46, 12, function (r) { var y = rn(r, 178, 298), x = 366 + (y - 215) * .34 + rn(r, -16, 16); return E(x, y, rn(r, .7, 1.8), rn(r, .5, 1)) }), '#C9A86C', .85) + s('M404 300Q374 262 366 232Q362 208 346 192', '#DDBF85', 2.4, .8));
    h += scat(lite ? 16 : 44, 15, function (r) { var x = rn(r, 90, 396), y = rn(r, 172, 206); return (x > 318 && x < 372) ? '' : use(r() < .5 ? 'g1' : 'g2', x, y, rn(r, .34, .55)) });
    h += '<g transform="translate(340 146) scale(.95)">' + pavilion(st) + '</g>';
    h += [[312, 178, 0, .62], [380, 176, 1, .8], [398, 190, 2, .95]].map(function (a) { return !st.tr1 && a[0] === 312 ? '' : '<g transform="translate(' + a[0] + ' ' + a[1] + ') scale(' + a[3] + ')">' + sh(0, 0, 9, 2.4) + smallcherry(a[2]) + '</g>' }).join('') + [[134, 164, 0, .8], [150, 167, 1, .66]].map(function (a) { return !st.tr2 && a[0] === 150 ? '' : '<g transform="translate(' + a[0] + ' ' + a[1] + ') scale(' + a[3] + ')">' + sh(0, 0, 9, 2.4) + roundish(a[2]) + '</g>' }).join('');
    h += g(20, 178, wall()) + scat(lite ? 8 : 22, 21, function (r) { var x = rn(r, 92, 300), y = rn(r, 178, 204); return use(r() < .5 ? 'da' : 'vi', x, y, .36 + (y - 178) / 160) });
    /* 연 날리는 아이와 강아지 */
    var kx = 268, ky = 48, ds = .56, dx = 218, dy = 190;
    h += s('M' + f(dx + 20.8 * ds) + ' ' + f(dy - 66 * ds) + 'Q' + 252 + ' ' + 128 + ' ' + kx + ' ' + ky, '#6B7388', .55, .9) + '<g transform="translate(' + kx + ' ' + ky + ') rotate(14) scale(.92)">' + kite(st) + '</g>';
    h += sh(dx + 1, dy, 9, 2.2) + '<g transform="translate(' + dx + ' ' + dy + ') scale(' + ds + ')">' + P.stand(st.d) + '</g>';
    h += '<g transform="translate(256 189) scale(' + (st.dogF ? -.62 : .62) + ' .62)">' + dog(st) + '</g>';
    /* 앞 풀밭 */
    h += scat(lite ? 26 : 74, 16, function (r) { var x = rn(r, 4, 396), y = rn(r, 208, 296); return (x > 112 && x < 368 && y < 286) || x > 340 && y > 212 && x < 400 - (290 - y) * .3 ? '' : use(r() < .55 ? 'g1' : 'g2', x, y, .55 + (y - 200) / 180) });
    h += st.fo ? g(389, 252, forsythia(30)) : '';
    h += cherry(st);
    if (st.sq) h += '<g transform="translate(22 231)">' + squirrel() + '</g>';
    if (st.house) h += g(130, 92, birdhouse(st.houseC));
    if (st.mag) h += g(163, 56, st.magF ? '<g transform="translate(6 0) scale(-1 1)">' + magpie() + '</g>' : magpie());
    /* 비눗방울 부는 아이 */
    h += sh(104, 241, 17, 4) + g(104, 241, P.stand(st.c));
    h += mat(st) + scat(26, 18, function (r) { return use('pe', rn(r, 40, 340), rn(r, 206, 292), rn(r, .8, 1.25), rn(r, 0, 180)) });
    /* 돗자리 위 */
    h += '<g transform="translate(327 229) scale(1.02)">' + basket(st) + '</g>' + g(262, 224.6, st.bot ? '<g transform="scale(.92)">' + bottle(st.botC) + '</g>' : '') + plate(st);
    h += u(E(184, 249, 24, 4.4) + E(298, 249, 24, 4.4), '#1B1440', .18) + g(184, 249, st.a.girl ? P.kneel(st.a) : P.cross(st.a)) + g(298, 249, st.b.girl ? P.kneel(st.b) : P.cross(st.b)) + lunch(st);
    if (st.bag) h += g(146, 270, backpack(st));
    h += (st.sh1 ? g(196, 287, shoes(st.sh1C)) : '') + g(222, 288, shoes(st.sh2C));
    /* 맨 앞 */
    if (st.ball) h += g(30, 254, u(E(1.6, .6, 9, 2), '#1B1440', .2) + ball(st));
    h += g(20, 303, azalea(140, 38, 44, lite ? 16 : 34)) + (st.lady ? g(48, 272, ladybug()) : '');
    if (st.animal === 'rabbit') h += '<g transform="translate(92 286) scale(.8)">' + rabbit(st) + '</g>'; else h += (st.hen ? g(86, 283, '<g transform="scale(.94)">' + hen(st) + '</g>') : '') + [[106, 288], [66, 290], [118, 294]].slice(0, st.chicks).map(function (a) { return g(a[0], a[1], chick(st.chickC)) }).join('');
    h += (st.tuOn ? tulip(274, 297, 15, st.tu[0], 1) : '') + tulip(287, 299, 19, st.tu[1], 1) + tulip(300, 297, 14, st.tu[2], 1);
    h += [[250, 298, 1], [330, 296, 1.05], [344, 290, .8], [172, 299, 1]].map(function (a) { return use('da', a[0], a[1], a[2]) }).join('') + [[150, 298, 1], [160, 296, .8], [318, 299, 1], [240, 296, .8]].map(function (a) { return use('vi', a[0], a[1], a[2]) }).join('') + scat(12, 19, function (r, i) { return use('g1', 130 + i * 20 + rn(r, -6, 6), 301, rn(r, .9, 1.2)) });
    if (st.sn) h += g(364, 292, snail(st.snC));
    st.bub.forEach(function (b) { if (b && st.c.act === 'bubble') h += bubble(b[0], b[1], b[2]) });
    if (st.flyOn) h += '<g transform="translate(' + st.fly[0] + ' ' + st.fly[1] + ') rotate(-16) scale(.8)">' + butterfly(st.flyC) + '</g>';
    h += scat(lite ? 6 : 16, 20, function (r) { return use('pe', rn(r, 60, 300), rn(r, 76, 200), rn(r, .8, 1.2), rn(r, 0, 180)) });
    return h;
  }

  /* ── 바꿀 수 있는 곳 ── */
  var ALT = ['#E4572E', '#F2A541', '#F6D24A', '#5FA55A', '#2F9C93', '#3C7DC4', '#8562C2', '#E06C9C', '#8A5A3C'];
  function diffs(st, r, far) {
    var L = [];
    function lum(c) { return parseInt(c.slice(1, 3), 16) * .3 + parseInt(c.slice(3, 5), 16) * .59 + parseInt(c.slice(5, 7), 16) * .11 }
    /* 흑백으로 뽑아도 보이게 밝기도 다른 색에서 고름 */
    function col(old) { var B = ALT.concat('#2B3F73', '#7A2E3A', '#FBE38A', '#BFE0F5').filter(function (c) { return Math.abs(lum(c) - lum(old)) > 34 }); return pick(r, B.sort(function (x, y) { return far(y, old) - far(x, old) }).slice(0, 5)) }
    function add(n, k, z, gr, at, set) { L.push({ n: n, k: k, z: z, g: gr, at: typeof at[0] === 'number' ? [at] : at, set: set }) }
    function one(k, v) { var o = {}; o[k] = v; return o }
    function has(n, key, z, gr, at) { add(n, st[key] ? 'gone' : 'add', z, gr, at, one(key, st[key] ? 0 : 1)) }
    function part(n, key, z, gr, at) { if (st[key]) add(n, 'part', z, gr, at, one(key, 0)) }
    function color(n, key, z, gr, at) { add(n, 'color', z, gr, at, one(key, col(st[key]))) }
    /* 아이: X·Y 바닥 가운데, sc 크기, sit 앉음 */
    function kid(key, n, X, Y, sc, sit) {
      var o = st[key], big = sc > .8, hy = sit ? -48.4 : -63.4, ty = sit ? 0 : -15, tr = o.turn * 2.6, up = o.armUp && !o.girl;
      function a(x, y, rx, ry) { return [X + x * sc, Y + y * sc, rx * sc, ry * sc] }
      function kc(nn, kk, z, at, ex) { var v = Object.assign({}, o); v[kk] = col(o[kk] || '#FFFFFF'); if (ex) ex(v); add(n + ' ' + nn, 'color', z, key, at, one(key, v)) }
      function ks(nn, k, z, at, ch) { add(n + ' ' + nn, k, z, key, at, one(key, Object.assign({}, o, ch))) }
      kc('윗옷', 'top', big ? 2 : 1, sit ? (up ? a(4, -27, 19, 13) : a(0, -26, 16, 13)) : big ? a(2, -42, 18, 14) : a(4, -43, 18, 18), function (v) { v.patC = '#FFFFFF'; v.btnC = '#FFFFFF' });
      kc(o.girl ? '치마' : '바지', 'bot', big ? 2 : 1, sit ? a(0, -7, 19, 8) : a(0, -25, 13, 8));
      if (!big) return;
      var hk = o.hair, hn = { pig: '머리끈', bob: '머리 리본', pony: '머리끈', bun: '머리끈', cap: '모자', hat: '모자 띠' }[hk];
      var ha = { pig: [a(-15, hy + 19, 4, 4), a(15, hy + 19, 4, 4)], bob: a(7.2, hy - 9.5, 5, 4), pony: [a(10, hy - 10, 4, 4.4), a(-8.4, hy - 6.2, 3, 3)], bun: a(0, hy - 16.6, 7, 3), cap: a(o.turn < 0 ? -2.6 : 2.6, hy - 11.4, 17, 9), hat: a(0, hy - 10, 13, 4) }[hk];
      if (ha) kc(hn, 'acc', hk === 'cap' ? 2 : 1, ha);
      if (ha && hk !== 'cap' && hk !== 'hat') ks(hn, 'part', 1, ha, { acc: 0 });
      if (hk === 'cap') ks('모자의 별', 'part', 1, a(0, hy - 12.6, 4, 4), { badge: 0 });
      if (o.glass) ks('안경', 'part', 1, a(tr, hy + 1.3, 9, 4), { glass: 0 }); else ks('안경', 'add', 1, a(tr, hy + 1.3, 9, 4), { glass: '#33405C' });
      if (!o.glass) ks('눈', 'face', 1, a(tr, hy + 1, 8, 3.4), { eye: o.eye === 'happy' ? '' : 'happy' });
      if (o.act !== 'bubble') ks('입', 'face', 1, a(tr, hy + 8, 4, 3), { mouth: o.mouth === 'open' ? 'smile' : 'open' });
      if (key !== 'c') {
        var hp = up ? a(20, -40, 5, 6) : a(0, -22, o.hold === 'book' ? 10 : 6, 7), tn = { cup: '컵', riceball: '주먹밥', berry: '딸기', book: '책' }[o.hold];
        if (o.hold === 'cup' || o.hold === 'book') add(n + '의 ' + tn, 'color', 1, key, hp, one(key, Object.assign({}, o, { holdC: col(o.holdC) })));
        add(n + '의 ' + tn, 'swap', 1, key, hp, one(key, Object.assign({}, o, { hold: o.hold === 'berry' ? 'cup' : 'berry' })));
        if (!o.pat) ks('윗옷에 무늬', 'add', 2, a(0, -28 + ty, 11, 9), { pat: 'stripe', patC: o.top === '#FFFFFF' ? '#E8506A' : '#FFFFFF', btn: 0 });
        else ks('윗옷 무늬', 'part', 2, a(0, -28 + ty, 11, 9), { pat: '' });
        kc('양말', 'sock', 1, o.girl ? [a(-19, -2, 4, 3), a(19, -2, 4, 3)] : a(0, -1.6, 11, 4));
      } else {
        kc('신발', 'shoe', 1, a(0, -2, 11, 4)); kc('양말', 'sock', 1, a(0, -7.4, 9, 3));
        if (o.act === 'bubble') kc('비눗방울 통', 'holdC', 1, a(-2.6, -37, 5, 6.6)); else kc('바람개비 날개', 'holdC', 1, a(21.8, -64, 10, 10));
        if (o.girl) ks('치마 무늬', 'part', 1, a(0, -25, 13, 8), { bpat: '' });
      }
    }
    kid('a', '왼쪽에 앉은 아이', 184, 249, 1, 1); kid('b', '오른쪽에 앉은 아이', 298, 249, 1, 1); kid('c', st.c.act === 'bubble' ? '비눗방울 부는 아이' : '바람개비 든 아이', 104, 241, 1); kid('d', '연 날리는 아이', 218, 190, .56);
    /* 하늘 */
    [['위쪽 구름', 34, 16], ['산 위 구름', 25, 11]].forEach(function (c, i) { var o = st.cl[i], b = [o[0], o[1] - 9, c[1], c[2] + 2], cl = st.cl.slice(); cl[i] = 0; add(c[0], 'gone', 3, 'cl' + i, b, { cl: cl }); cl = st.cl.slice(); cl[i] = [o[0], o[1], o[2], o[3] * .66]; add(c[0], 'size', 3, 'cl' + i, b, { cl: cl }) });
    function bird(i) { return [BIRD[i][0], BIRD[i][1] - 1.6, 6, 4] }
    add('새 한 마리', 'gone', 1, 'bird', bird(st.birds - 1), { birds: st.birds - 1 }); add('새 한 마리', 'add', 1, 'bird', bird(st.birds), { birds: st.birds + 1 });
    color('연', 'kiteC', 2, 'kite', [265, 61, 19, 36]); add('연 꼬리', 'part', 2, 'kite', st.kiteK === 'bangpae' ? [260, 81, 15, 15] : [259, 85, 8, 17], { tail: 0 });
    /* 언덕과 마을 */
    color('정자 지붕', 'pavC', 3, 'pav', [340, 106, 39, 12]); add('정자 난간', 'part', 1, 'pav', [[325.5, 134, 6, 4], [354.5, 134, 6, 4]], { rail: 0 }); add('청사초롱', 'gone', 1, 'pav', [340, 127, 5.4, 8], { lant: 0 }); add('청사초롱', 'color', 1, 'pav', [340, 127, 5.4, 8], { lantC: BLUE });
    color('기와집 지붕', 'hanC', 2, 'han', [208, 123, 20, 6]); part('기와집 창문', 'hwin', 1, 'han', [199.4, 131.6, 3.4, 3.4]); part('초가집 창문', 'cwin', 1, 'cho', [243, 136.2, 9, 3]);
    has('굴뚝', 'chim', 2, 'chim', [185, 126, 6, 15]); has('전나무', 'pine', 2, 'pine', [270, 126, 9, 12]);
    add('작은 벚나무', 'gone', 2, 'tr1', [312, 168, 8, 10], { tr1: 0 }); add('작은 나무', 'gone', 2, 'tr2', [150, 158, 8, 10], { tr2: 0 });
    color('강아지', 'dogC', 2, 'dog', [256, 178, 15, 12]); add('강아지', 'flip', 2, 'dog', [256, 178, 15, 12], { dogF: st.dogF ? 0 : 1 }); add('강아지 목수건', 'part', 1, 'dog', [256 + (st.dogF ? -7.6 : 7.6), 178.4, 5.6, 4], { scarf: 0 });
    /* 벚꽃 나무 */
    has('나무 구멍', 'hole', 2, 'hole', [62, 158, 5, 6.6]); has('새집', 'house', 2, 'house', [130, 87, 10, 11]); if (st.house) color('새집 지붕', 'houseC', 1, 'house', [130, 81, 10, 5]);
    add('까치', 'gone', 2, 'mag', [168, 56, 18, 9], { mag: 0 }); add('까치', 'flip', 2, 'mag', [168, 56, 18, 9], { magF: 1 }); has('다람쥐', 'sq', 2, 'sq', [24, 222, 13, 12]);
    /* 돗자리 위 */
    color('도시락 통', 'boxC', 2, 'box', [242, 251, 37, 14]); add('김밥 하나', 'gone', 1, 'gim', [224.4, 248.2, 4, 4], { gim: 7 }); add('문어 소시지', 'gone', 1, 'saus', [264, 246.4, 4.4, 5], { saus: 0 }); add('딸기 하나', 'gone', 1, 'berry', [244.4, 219.6, 4, 5], { berry: 4 }); color('접시 테두리', 'plateC', 1, 'plate', [240, 226.6, 18, 5]);
    has('물병', 'bot', 2, 'bot', [262, 213, 6, 12]); if (st.bot) color('물병', 'botC', 1, 'bot', [262, 213, 6, 12]);
    add('바구니 손잡이', 'part', 2, 'bask', [330, 204, 13, 9], { handle: 0 }); color('바구니 덮개', 'clothC', 2, 'bask', [327, 218, 21, 8]); add('바구니 덮개 무늬', 'part', 1, 'bask', [327, 218, 21, 8], { clothP: 0 });
    color('배낭', 'bagC', 2, 'bag', [146, 255, 14, 16]); add('배낭 지퍼 고리', 'part', 1, 'bag', [150, 263.4, 3, 4], { zip: 0 }); add('배낭의 별', 'part', 1, 'bag', [146, 247.4, 4.4, 4.4], { badge: 0 });
    has('신발 한 켤레', 'sh1', 2, 'sh1', [196, 285, 11, 5]); color('왼쪽 신발', 'sh1C', 1, 'sh1', [196, 285, 11, 5]); color('오른쪽 신발', 'sh2C', 1, 'sh2', [222, 286, 11, 5]);
    /* 앞 풀밭 */
    if (st.animal === 'rabbit') { color('토끼', 'rabC', 2, 'ani', [92, 271, 14, 17]); add('토끼가 문 풀잎', 'part', 1, 'ani', [78.4, 275, 4, 6], { clover: 0 }) }
    else { add('닭', 'gone', 3, 'ani', [86, 268, 13, 16], { hen: 0 }); add('병아리 한 마리', 'gone', 2, 'chk', [118.6, 287.6, 7, 7], { chicks: 2 }) }
    has('나비', 'flyOn', 2, 'fly', [58, 252, 10, 8]); if (st.flyOn) color('나비', 'flyC', 1, 'fly', [58, 252, 10, 8]); has('무당벌레', 'lady', 1, 'lady', [48, 272, 4.4, 4]); has('달팽이', 'sn', 2, 'sn', [364, 287, 10, 8]); if (st.sn) color('달팽이 집', 'snC', 1, 'sn', [365, 286.6, 6, 6]);
    has('공', 'ball', 2, 'ball', [30, 246, 9, 9]); if (st.ball) color('공', 'ballC', 1, 'ball', [30, 246, 9, 9]);
    [[274, 277], [287, 275], [300, 278]].forEach(function (p, i) { var tu = st.tu.slice(); tu[i] = col(tu[i]); add(['왼쪽', '가운데', '오른쪽'][i] + ' 튤립', 'color', 1, 'tu', [p[0], p[1], 6, 6.4], { tu: tu }) }); add('튤립 한 송이', 'gone', 2, 'tu', [273, 285, 7, 13], { tuOn: 0 });
    add('개나리', 'gone', 3, 'fo', [383, 230, 17, 28], { fo: 0 });
    if (st.c.act === 'bubble') st.bub.forEach(function (b, i) { var bb = st.bub.slice(); bb[i] = 0; add('비눗방울 하나', 'gone', b[2] > 5 ? 2 : 1, 'bub', [b[0], b[1], b[2], b[2]], { bub: bb }); if (b[2] > 5) { bb = st.bub.slice(); bb[i] = [b[0], b[1], b[2] * .55]; add('비눗방울', 'size', 1, 'bub', [b[0], b[1], b[2], b[2]], { bub: bb }) } });
    return L;
  }
  return { name: '봄 동산', init: init, draw: draw, diffs: diffs };
}
if (typeof module !== 'undefined') module.exports = SDSPRING;
