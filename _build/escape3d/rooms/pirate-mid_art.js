/* 보물섬 3D판에만 있는 물건의 크게 보기 그림(ART.A에 더함) */
(function () {
  var A = ART.A, C = { 빨강: '#D9524A', 노랑: '#E8B932', 초록: '#3F9F62', 파랑: '#3F76D0' }, S = ' stroke="#2E1D14" stroke-width="2" stroke-linejoin="round"';
  function R(x, y, w, h, f, r, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (e || '') + '/>' }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function T(x, y, t, s, f, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="' + (a || 'middle') + '" font-weight="700" fill="' + (f || '#3A2618') + '" font-family="Gowun Dodum, Malgun Gothic, sans-serif">' + t + '</text>' }
  function O(x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (e || '') + '/>' }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || '') + '/>' }
  /* 닻 · 조개 · 불가사리 */
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (k === '닻') return g + '<g fill="none" stroke="#2E4A66" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cy="-9" r="2.8"/><path d="M0-6V10M-6-2H6M-10 3Q-9 10 0 10.5Q9 10 10 3M-12 5.5L-10 2.5L-6.6 4.6M12 5.5L10 2.5L6.6 4.6"/></g></g>';
    if (k === '조개') return g + P('M0 10L-4 7Q-13 3-11-4Q-8-11 0-11Q8-11 11-4Q13 3 4 7Z', '#F4A6B4', ' stroke="#8A3A50" stroke-width="1.6" stroke-linejoin="round"') + '<path d="M0 8V-9M-2 7L-6-8M2 7L6-8M-3 6L-10-3M3 6L10-3" stroke="#8A3A50" stroke-width="1.2" fill="none"/></g>';
    for (var i = 0, d = ''; i < 10; i++) { var r = i % 2 ? 5 : 12, a = i * Math.PI / 5; d += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) } return g + P(d + 'Z', '#F08A3C', ' stroke="#8A3E10" stroke-width="3" stroke-linejoin="round"') + P(d + 'Z', '#F08A3C') + [0, 1, 2, 3, 4].map(function (i) { return O(Math.sin(i * 1.2566) * 5.5, -Math.cos(i * 1.2566) * 5.5, 1.1, '#FFD9A8') }).join('') + '</g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(닻|조개|불가사리)$/.test(p.t) ? R(0, 0, w, h, '#FFF6D8', 4, S) + SG(p.t, w / 2, h / 2, 1.15) : scrap(w, h, p) };
  A.tower = function (w, h, p) {
    var m = w / 2, o = P('M0 ' + (h - 40) + 'Q' + m + ' ' + (h - 74) + ' ' + w + ' ' + (h - 40) + 'V' + h + 'H0Z', '#C9B07A', S), i, y0 = 66, y1 = h - 56, X = function (y) { return 26 + (y - y0) / (y1 - y0) * 22 };
    for (i = 0; i < 6; i++) { var a = y0 + i * (y1 - y0) / 6, b = a + (y1 - y0) / 6; o += P('M' + (m - X(a)) + ' ' + a + 'H' + (m + X(a)) + 'L' + (m + X(b)) + ' ' + b + 'H' + (m - X(b)) + 'Z', i % 2 ? '#fff' : '#E5534B', S) }
    o += R(m - 34, 58, 68, 9, '#3A4A5C', 2, S) + R(m - 18, 28, 36, 30, '#FFE48A', 2, S) + P('M' + (m - 24) + ' 28L' + m + ' 6L' + (m + 24) + ' 28Z', '#C8402F', S) + P('M' + (m + 18) + ' 36L' + w + ' 18V66L' + (m + 18) + ' 50Z', '#FFF3B0', ' opacity=".7"') + R(m - 11, y1 - 30, 22, 30, '#7A4A2C', 8, S);
    return o + R(12, h - 74, w - 24, 66, '#FFF6D8', 6, S) + T(m, h - 46, p.a, 19) + T(m, h - 20, p.b, 21, '#B3302A');
  };
  A.clam = function (w, h, p, open) {
    var m = w / 2, L = function (y, k) { var o = P('M8 ' + y + 'Q' + m * .3 + ' ' + (y - 78 * k) + ' ' + m + ' ' + (y - 76 * k) + 'Q' + m * 1.7 + ' ' + (y - 78 * k) + ' ' + (w - 8) + ' ' + y + 'Z', '#F3B3C4', S); [-.62, -.32, 0, .32, .62].forEach(function (t) { o += '<path d="M' + m + ' ' + y + 'L' + (m + t * w * .52) + ' ' + (y - 66 * k + Math.abs(t) * 34 * k) + '" stroke="#B86A84" stroke-width="2.4"/>' }); return o };
    var lo = P('M6 84Q' + m * .3 + ' ' + (h - 4) + ' ' + m + ' ' + (h - 4) + 'Q' + m * 1.7 + ' ' + (h - 4) + ' ' + (w - 6) + ' 84Z', '#E89AB0', S);
    return open ? L(66, .84) + E(m, 84, m - 8, 13, '#7A3A52', S) + [22, 15, 8].map(function (r) { return E(m, 80, r * 1.7, r * .7, 'none', ' stroke="#C08A4E" stroke-width="6"') }).join('') + lo : L(84, 1) + lo + R(m - 34, 88, 68, 28, '#2A3A4A', 5, S) + T(m, 108, '? 개', 17, '#7CF29B');
  };
  A.scope3 = function (w, h, p, open) {
    var m = w / 2, o = '<g stroke="#2E1D14" stroke-width="13" stroke-linecap="round"><path d="M' + m + ' 96L30 ' + (h - 10) + 'M' + m + ' 96L' + (w - 30) + ' ' + (h - 10) + 'M' + m + ' 96V' + (h - 8) + '"/></g><g stroke="#A8703F" stroke-width="9" stroke-linecap="round"><path d="M' + m + ' 96L30 ' + (h - 10) + 'M' + m + ' 96L' + (w - 30) + ' ' + (h - 10) + 'M' + m + ' 96V' + (h - 8) + '"/></g>';
    return o + '<g transform="rotate(-24 ' + m + ' 76)">' + R(m - 62, 64, 40, 24, '#C9962C', 4, S) + R(m - 26, 58, 48, 36, '#1F6E8C', 4, S) + R(m + 18, 52, 40, 48, '#E7BE4C', 5, S) + E(m + 60, 76, 9, 24, open ? '#CFF0FF' : '#14202A', S) + (open ? '' : T(m + 38, 84, '?', 24, '#7A4A10')) + '</g>' + (open ? SG('닻', 26, 28, .9) + SG('조개', 58, 20, .9) + SG('불가사리', 90, 24, .9) : '');
  };
  A.shipdoor = function (w, h, p, open) {
    var o = P('M0 90Q30 120 26 ' + h + 'H' + w + 'V60Z', '#7A4E2C', S); for (var i = 0; i < 6; i++) o += '<path d="M12 ' + (120 + i * 26) + 'H' + w + '" stroke="#4E2F18" stroke-width="2"/>'; o += R(w * .72, 0, 13, 96, '#A8703F', 2, S) + P('M' + w * .72 + ' 12Q' + w * .4 + ' 30 ' + w * .34 + ' 70L' + w * .72 + ' 62Z', '#F1E6CC', S);
    return o + (open ? R(76, 106, 82, 124, '#1C1226', 30, S) + E(117, 170, 26, 34, '#FFD98A', ' opacity=".55"') + P('M76 230V132Q80 110 100 116V244Z', '#A8703F', S) + '<path d="M176 40Q160 120 172 ' + (h - 10) + '" fill="none" stroke="#C08A4E" stroke-width="6"/>' : R(76, 106, 82, 124, '#A8703F', 30, S) + R(76, 146, 82, 9, '#3A4A5C') + R(76, 196, 82, 9, '#3A4A5C') + R(90, 160, 54, 26, '#1E2A3A', 5, S) + T(117, 179, '시각', 16, '#7CF29B'));
  };
  A.stones = function (w, h, p) {
    var o = R(0, 0, w, h, '#4E443C', 10, S) + E(w / 2, h - 16, w * .48, 14, '#8A7A66'); p.d.forEach(function (d, i) { var x = 24 + i * 78, H = d[2] * 66, y = h - 18 - H; o += P('M' + x + ' ' + (h - 18) + 'V' + (y + 10) + 'L' + (x + 14) + ' ' + y + 'H' + (x + 46) + 'L' + (x + 60) + ' ' + (y + 10) + 'V' + (h - 18) + 'Z', C[d[0]], S) + R(x + 2, h - 62, 56, 34, '#FFF6D8', 4, S); var q = /^(\d+)\/(\d+) m$/.exec(d[1]), cx = x + 30; o += q ? T(cx - 10, h - 48, q[1], 14) + '<path d="M' + (cx - 18) + ' ' + (h - 45) + 'h16" stroke="#3A2618" stroke-width="2"/>' + T(cx - 10, h - 31, q[2], 14) + T(cx + 12, h - 39, 'm', 16) : T(cx, h - 39, d[1], 18) }); return o;
  };
  A.capdesk = function (w, h, p, open) {
    var o = R(14, 74, w - 28, h - 78, '#7A4E2C', 4, S) + R(0, 58, w, 18, '#A8703F', 4, S) + P('M20 54L96 42L108 58H24Z', '#F1E0B0', S) + '<path d="M38 53q16-8 30 0t26-4" fill="none" stroke="#B3302A" stroke-width="2.4" stroke-dasharray="5 4"/>' + R(w - 66, 24, 12, 34, '#FFF6DC', 2, S) + P('M' + (w - 60) + ' 8q9 11 0 17q-9-6 0-17z', '#F59A32', S) + E(w - 60, 58, 20, 5, '#C9962C', S);
    o += R(28, 88, 52, 36, '#A8703F', 3, S) + R(28, 130, 52, 36, '#A8703F', 3, S) + O(54, 106, 4, '#E7BE4C', S) + O(54, 148, 4, '#E7BE4C', S);
    return o + (open ? R(98, 84, w - 130, 38, '#2A1810', 3, S) + O(w / 2 + 34, 103, 15, '#CFF0FF', ' stroke="#1F6E8C" stroke-width="5"') + R(92, 116, w - 118, 34, '#B98450', 4, S) : R(98, 88, w - 130, 62, '#B98450', 4, S) + ['빨강', '노랑', '초록', '파랑'].map(function (c, i) { return O(122 + i * 29, 119, 10, C[c], S) }).join(''));
  };
  A.goldtable = function (w, h, p) {
    var o = R(22, 120, 16, h - 122, '#6B4028', 2, S) + R(w - 38, 120, 16, h - 122, '#6B4028', 2, S) + R(0, 104, w, 20, '#A8703F', 4, S), g = (w - 24) / p.n; for (var i = 0; i < p.n; i++) for (var j = 0; j < p.k; j++) o += E(12 + g * (i + .5), 100 - j * 9, g * .4, 5.5, j % 2 ? '#F2C230' : '#E7AE24', ' stroke="#7A4A10" stroke-width="1.5"');
    return o + R(w / 2 - 74, 134, 148, 36, '#FFF6D8', 5, S) + T(w / 2, 158, '한 묶음에 ' + p.k + '개', 19);
  };
  A.flags5 = function (w, h, p) {
    var F = ['#C8402F', '#2E4A66', '#3F9F62', '#8A5BC9', '#D98A1E'], o = R(0, 0, w, h, '#8A5F3C', 6, S) + '<path d="M10 22Q' + w / 2 + ' 44 ' + (w - 10) + ' 22" fill="none" stroke="#E8D3A0" stroke-width="4"/>', g = (w - 24) / p.n;
    for (var i = 0; i < p.n; i++) { var x = 12 + g * (i + .5), y = 30 + (2 - Math.abs(i - 2)) * 4; o += P('M' + (x - 25) + ' ' + y + 'h50v44l-25 16-25-16Z', F[i], S) + O(x, y + 24, 11, '#FFF9EC', S) + O(x - 4, y + 23, 2.6, '#222') + O(x + 4, y + 23, 2.6, '#222') + '<path d="M' + (x - 12) + ' ' + (y + 40) + 'l24 10m0-10l-24 10" stroke="#FFF9EC" stroke-width="4" stroke-linecap="round"/>' }
    return o + R(14, h - 52, w - 28, 44, '#FFF6D8', 5, S) + T(w / 2, h - 33, '금화는 깃발의 수만큼 똑같이 나누고', 16) + T(w / 2, h - 14, '남으면 바다에 돌려준다', 16);
  };
  A.capsafe = function (w, h, p, open) {
    var o = R(4, 6, w - 8, h - 18, '#4A5A6C', 10, S) + R(18, h - 14, 26, 12, '#2E3A48', 2, S) + R(w - 44, h - 14, 26, 12, '#2E3A48', 2, S); if (open) return o + R(40, 22, w - 60, h - 52, '#1A222C', 5, S) + O(w * .62, 82, 17, 'none', ' stroke="#3B6FD6" stroke-width="9"') + R(w * .62 + 14, 77, 18, 10, '#3B6FD6', 2, S) + R(40, 112, w - 60, 6, '#8A95A4') + P('M40 22L8 40V' + (h - 46) + 'L40 ' + (h - 30) + 'Z', '#6B7C90', S);
    return o + R(20, 22, w - 40, h - 50, '#6B7C90', 7, S) + O(w / 2, 68, 26, '#C9962C', S) + [0, 1, 2, 3, 4, 5].map(function (i) { return '<path d="M' + w / 2 + ' 68v-34" stroke="#7A4A10" stroke-width="6" stroke-linecap="round" transform="rotate(' + i * 60 + ' ' + w / 2 + ' 68)"/>' }).join('') + O(w / 2, 68, 9, '#E7BE4C', S) + R(w / 2 - 34, 112, 68, 28, '#1E2A3A', 5, S) + T(w / 2, 132, '? ? ?', 18, '#7CF29B');
  };
  var it = ART.item, IC = { rope: E(22, 24, 15, 10, 'none', ' stroke="#7A4E22" stroke-width="8"') + E(22, 24, 15, 10, 'none', ' stroke="#D6A05E" stroke-width="5"') + E(22, 19, 13, 8, 'none', ' stroke="#7A4E22" stroke-width="7"') + E(22, 19, 13, 8, 'none', ' stroke="#D6A05E" stroke-width="4"') + '<path d="M34 28l5 10" stroke="#D6A05E" stroke-width="5" stroke-linecap="round"/>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
