/* 수학 보드게임 '농장' 그림(2026-12-27) — 메뉴(home.js)와 세 놀이(<놀이>_view.js)가 함께 씀. 모두 위에서 내려다본 모습, 빛은 왼쪽 위 */
var FA = (function () {
  var N = '#26323A', BL = '#4F78B0', OR = '#E08A3C', sd = 7;
  function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647 }
  function seed(n) { sd = n }
  function R(x, y, w, h, c, r, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + c + '" ' + (e || '') + '/>' }
  function T(x, y, t, s, c, e) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + (c || N) + '" text-anchor="middle" ' + (e || '') + '>' + t + '</text>' }
  function G(x, y, z, r, b, e) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + (z == null ? 1 : z) + ')" ' + (e || '') + '>' + b + '</g>' }
  function C(x, y, r, c, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" ' + (e || '') + '/>' }
  /* ── 꽃밭 ── */
  function flower(x, y, c, d) { var b = '', k, t = rnd() * 60; for (k = 0; k < 6; k++) b += '<ellipse cy="-6.200" rx="4.600" ry="6.700" fill="' + (k % 2 ? c[0] : c[1]) + '" transform="rotate(' + (k * 60 + t).toFixed(0) + ')"/>'; return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')">' + b + C(0, 0, 3.7, d) + C(-1, -1, 1.5, '#fff', 'opacity=".55"') + '</g>' }
  function full(p) {   // 꽃이 가득 핀 밭 한 칸(90×90)
    seed(p * 91); var b = R(3, 3, 84, 84, '#5F7F3E', 11), i, j, q = [];
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) q.push([14.5 + 20.3 * i + rnd() * 4 - 2, 14.5 + 20.3 * j + rnd() * 4 - 2]);
    q.forEach(function (a) { b += '<ellipse cx="' + (a[0] + 2) + '" cy="' + (a[1] + 3) + '" rx="12" ry="11" fill="#22341a" opacity=".22"/>' });
    q.forEach(function (a) { b += p === 1 ? flower(a[0], a[1], ['#5F86C4', '#7FA3DA'], '#F8E9AE') : flower(a[0], a[1], ['#E7913A', '#F5AF61'], '#7F4518') });
    return b;
  }
  var DEF = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="fb0">' + R(3, 4, 84, 84, '#5f3d22', 11) + R(3, 3, 84, 81, '#8E633F', 11) + [0, 1, 2, 3].map(function (i) { return '<path d="M12 ' + (15 + i * 19.5) + 'Q30 ' + (12 + i * 19.5) + ' 46 ' + (15 + i * 19.5) + 'T78 ' + (15 + i * 19.5) + '" stroke="#744E2E" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 ' + (11.500 + i * 19.5) + 'Q30 ' + (8.500 + i * 19.5) + ' 46 ' + (11.500 + i * 19.5) + 'T78 ' + (11.500 + i * 19.5) + '" stroke="#A37A53" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>' }).join('') + '</g><g id="fb1">' + full(1) + '</g><g id="fb2">' + full(2) + '</g>' +
    '<radialGradient id="fap" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#F19A84"/><stop offset=".32" stop-color="#CF5443"/><stop offset="1" stop-color="#8E2C24"/></radialGradient>' +
    '<g id="fa">' + '<ellipse cx="2" cy="3.500" rx="12" ry="11" fill="#2a1505" opacity=".35"/><circle r="12" fill="url(#fap)"/><path d="M0 -5q1 -6 5 -8" stroke="#4f3416" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="7" cy="-8" rx="5" ry="2.400" fill="#7BA64F" transform="rotate(-25 7 -8)"/></g>' +
    '<g id="fw"><ellipse cx="5" cy="8" rx="35" ry="25" fill="#24361a" opacity=".26"/>' + [[-20, -7], [-21, 8], [-8, -15], [7, -15], [-8, 15], [7, 15], [18, -5], [18, 7]].map(function (a) { return C(a[0], a[1], 13.5, '#F3EBDA') }).join('') + [[-18, -9], [-20, 5], [-7, -16], [7, -16], [-7, 12], [6, 12], [15, -6], [0, -2], [-8, 0], [9, 3]].map(function (a) { return C(a[0], a[1], 9.5, '#FFFCF3') }).join('') + '<path d="M-14 -4q5 -5 9 0M2 6q5 -5 9 0M-6 10q4 -4 8 0M4 -9q4 -4 8 0" stroke="#DED2BB" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="0" rx="12.500" ry="9.500" fill="#4B4038"/><ellipse cx="38" cy="-3" rx="5" ry="3" fill="#6d5e52"/><ellipse cx="26" cy="-11.500" rx="7.500" ry="3.800" fill="#5A4C42" transform="rotate(35 26 -11.500)"/><ellipse cx="26" cy="11.500" rx="7.500" ry="3.800" fill="#5A4C42" transform="rotate(-35 26 11.500)"/></g>' +
    '<g id="ft"><ellipse cx="14" cy="18" rx="54" ry="50" fill="#24361a" opacity=".26"/>' + [[0, 0, 41], [-29, 13, 25], [27, 15, 26], [-21, -25, 26], [23, -25, 25]].map(function (a) { return C(a[0], a[1], a[2], '#567F42') }).join('') + [[-5, -6, 33], [-31, 8, 18], [24, 9, 18], [-23, -29, 19], [20, -29, 18]].map(function (a) { return C(a[0], a[1], a[2], '#6B9853') }).join('') + [[-14, -16, 17], [10, -28, 11], [-31, 3, 9], [16, 3, 10]].map(function (a) { return C(a[0], a[1], a[2], '#8AB56C', 'opacity=".8"') }).join('') + '</g>' +
    '<filter id="fS" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="1.500" dy="3" stdDeviation="2" flood-color="#2a2410" flood-opacity=".38"/></filter></defs></svg>';
  function bed(x, y, s, v, o, e) { var z = s / 90; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')" ' + (e || '') + '><use href="#fb0"/>' + (o ? '<g class="fl"><use href="#fb' + o + '"/></g>' + C(46, 48, 25, '#2a2410', 'opacity=".25"') + C(45, 45, 25, '#fff') + T(45, 55.5, v, v > 9 ? 29 : 32, o === 1 ? '#2F5790' : '#A04D0C') : T(46, 60, v, 38, '#3f2712', 'opacity=".55"') + T(45, 58, v, 38, '#FFF4DE')) + '</g>' }
  /* ── 사과 상자(100×100, 가운데가 0,0) ── */
  var PIP = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]], 7: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [2, 2]], 8: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]], 9: [] };
  for (var q = 0; q < 9; q++) PIP[9].push([q % 3, Math.floor(q / 3)]);
  var WD = [['#CFA36D', '#B4854F', '#E0BB8A'], ['#87A8D3', '#5F84B7', '#AFC7E6'], ['#EBAE70', '#CF8740', '#F7CD9F']];
  function crate(v, o) {
    var w = WD[o || 0], b = R(-48, -45, 100, 100, '#2a2410', 8, 'opacity=".28"') + R(-50, -50, 100, 100, w[1], 7) + R(-50, -50, 100, 96, w[0], 7) + R(-50, -50, 100, 4, w[2], 2) + R(-40, -40, 80, 80, '#5d3d21', 3) + R(-40, -40, 80, 12, '#3d2611', 3, 'opacity=".6"');
    [-20, 0, 20].forEach(function (y) { b += '<path d="M-38 ' + y + 'H38" stroke="#4b2f17" stroke-width="2"/>' }); [[-45, -45], [45, -45], [-45, 45], [45, 45]].forEach(function (a) { b += C(a[0], a[1], 1.800, '#5a3d1e') });
    PIP[v].forEach(function (a) { b += '<use href="#fa" x="' + (-25 + a[0] * 23) + '" y="' + (-25 + a[1] * 23) + '"/>' });
    return b + C(41, 43, 20, '#2a2410', 'opacity=".28"') + C(40, 40, 20, '#fff') + T(40, 50, v, 28, [N, '#2F5790', '#A04D0C'][o || 0]);
  }
  /* ── 울타리 ── */
  function fence(x1, y1, x2, y2, o, w, e) {
    var L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, c = [0, ['#4F78B0', '#83A6D6', '#38588A'], ['#E08A3C', '#F6B679', '#B0611D']][o], b = R(4, -w / 2 + w * .75, L, w, '#24361a', 3, 'opacity=".26"') + R(0, -w * .62, L, w * .5, c[0], 2) + R(0, w * .12, L, w * .5, c[0], 2) + R(0, -w * .62, L, w * .18, c[1], 2) + R(0, w * .12, L, w * .18, c[1], 2), n = 5, i;
    for (i = 1; i < n; i++) b += R(L / n * i - w * .2, -w * .8, w * .4, w * 1.6, c[2], 2) + R(L / n * i - w * .2, -w * .8, w * .4, w * .5, c[1], 2);
    return '<g transform="translate(' + x1 + ' ' + y1 + ') rotate(' + a + ')" ' + (e || '') + '><g class="fn">' + b + '</g></g>';
  }
  function post(x, y, r) { return C(x + r * .25, y + r * .5, r, '#24361a', 'opacity=".3"') + C(x, y, r, '#C79A62') + C(x - r * .08, y - r * .1, r * .82, '#EBD3A9') + C(x, y, r * .45, 'none', 'stroke="#B98A55" stroke-width="' + r * .16 + '"') + C(x, y, r * .15, '#B98A55') }
  function sheep(x, y, z, r, o) { return G(x, y, z, r, '<use href="#fw"/>' + R(17, -11, 7, 22, [0, BL, OR][o], 3.5)) }
  /* ── 물뿌리개(은색·빨간) ── */
  function can(o) { var c = [['#93A3AE', '#C6D1D8', '#6C7B86'], ['#B9493B', '#DE8073', '#87301F']][o]; return '<path d="M-24 -13C-50 -13 -50 19 -24 19" fill="none" stroke="' + c[2] + '" stroke-width="7"/><path d="M14 16L43 -17L50 -10L22 27Z" fill="' + c[2] + '"/><path d="M-25 -21Q-4 -28 18 -21V27H-25Z" fill="' + c[0] + '"/><path d="M-25 -21Q-18 -24 -11 -25V27H-25Z" fill="' + c[1] + '"/><ellipse cx="-3.500" cy="-22" rx="21.500" ry="5" fill="' + c[2] + '"/><ellipse cx="48" cy="-15" rx="5" ry="12" transform="rotate(42 48 -15)" fill="' + c[1] + '"/>' }
  function sign(x, y, w, h, v, e) { return '<g ' + (e || '') + '>' + R(x + 1, y + 4, w, h, '#2a2410', 9, 'opacity=".28"') + R(x, y, w, h, '#B98853', 9, 'class="sb"') + R(x, y, w, h - 5, '#DDB47F', 9, 'class="sf"') + '<path d="M' + (x + 8) + ' ' + (y + h * .3) + 'q' + w * .3 + ' 4 ' + (w - 16) + ' 0M' + (x + 8) + ' ' + (y + h * .62) + 'q' + w * .4 + ' -5 ' + (w - 16) + ' 0" stroke="#B98853" stroke-width="1.500" fill="none" opacity=".7"/>' + T(x + w / 2, y + h * .5 + 11, v, 34, '#4A3010') + '</g>' }
  /* ── 풀밭 바탕(1600×900) ── */
  function land(sdn, trees, paths) {
    seed(sdn); var b = R(0, 0, 1600, 900, '#9FBC76'), i, x, y;
    for (i = 0; i < 18; i++) b += '<path d="M' + (-400 + i * 130) + ' 900L' + (40 + i * 130) + ' 0h66L' + (-334 + i * 130) + ' 900Z" fill="#93B269" opacity=".55"/>';
    for (i = 0; i < 26; i++) b += '<ellipse cx="' + (rnd() * 1600).toFixed(0) + '" cy="' + (rnd() * 900).toFixed(0) + '" rx="' + (40 + rnd() * 90).toFixed(0) + '" ry="' + (18 + rnd() * 30).toFixed(0) + '" fill="' + (i % 2 ? '#B0CA88' : '#8AAA60') + '" opacity=".28"/>';
    (paths || []).forEach(function (p) { b += '<path d="' + p[0] + '" stroke="#CDB07A" stroke-width="' + p[1] + '" fill="none" stroke-linecap="round"/>' }); (paths || []).forEach(function (p) { b += '<path d="' + p[0] + '" stroke="#E6D2A4" stroke-width="' + (p[1] - 14) + '" fill="none" stroke-linecap="round"/>' });
    var tf = ''; for (i = 0; i < 330; i++) { x = rnd() * 1600 | 0; y = rnd() * 900 | 0; tf += 'M' + x + ' ' + y + 'l-3 -8M' + x + ' ' + y + 'l1 -10M' + x + ' ' + y + 'l5 -7' } b += '<path d="' + tf + '" stroke="#789B4E" stroke-width="1.700" fill="none" stroke-linecap="round" opacity=".75"/>';
    for (i = 0; i < 34; i++) { x = rnd() * 1600; y = rnd() * 900; b += C(x.toFixed(0), y.toFixed(0), 3.4, ['#fff', '#F7E07F', '#F3C6CF'][i % 3]) + C(x.toFixed(0), y.toFixed(0), 1.2, '#D9A53C') }
    (trees || []).forEach(function (t) { b += G(t[0], t[1], t[2], t[3] || 0, '<use href="#ft"/>') });
    return '<svg class="ld" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + b + '</svg>';
  }
  return { N: N, BL: BL, OR: OR, R: R, T: T, G: G, C: C, DEF: DEF, bed: bed, crate: crate, fence: fence, post: post, sheep: sheep, can: can, sign: sign, land: land, WD: WD };
})();
