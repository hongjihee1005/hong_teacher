/* 놀이공원 3D판에만 있는 물건의 크게 보기 그림(ART.A에 더함) */
(function () {
  var A = ART.A, C = { 빨강: '#E5534B', 노랑: '#F2C230', 초록: '#3DA35D', 파랑: '#3B6FD6', 분홍: '#E86FA0', 보라: '#8A5BC9' }, S = ' stroke="#2E1D24" stroke-width="2" stroke-linejoin="round"';
  function R(x, y, w, h, f, r, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (e || '') + '/>' }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function T(x, y, t, s, f, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="' + (a || 'middle') + '" font-weight="700" fill="' + (f || '#3A2618') + '" font-family="Gowun Dodum, Malgun Gothic, sans-serif">' + t + '</text>' }
  function O(x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (e || '') + '/>' }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || '') + '/>' }
  var STAR = 'M0-11L3.2-3.6 11-3 5 2.2 7 10 0 5.8-7 10-5 2.2-11-3-3.2-3.6Z';
  function st(x, y, k, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + P(STAR, f || '#F2C230', S) + '</g>' }
  /* 풍선 무늬 */
  function BL(x, y, r, f, l) { return '<path d="M' + x + ' ' + (y + r * 1.25) + 'q' + r * .3 + ' ' + l * .5 + ' 0 ' + l + '" fill="none" stroke="#6A5A6A" stroke-width="1.6"/>' + P('M' + (x - r * .22) + ' ' + (y + r * 1.4) + 'h' + r * .44 + 'l-' + r * .22 + '-' + r * .3 + 'Z', f, S) + E(x, y, r, r * 1.18, f, S) + E(x - r * .35, y - r * .4, r * .2, r * .32, '#fff', ' opacity=".7"') }
  var scrap = A.scrap; A.scrap = function (w, h, p) { var m = /^(..)풍선$/.exec(p.t || ''); return m ? R(0, 0, w, h, '#FFF6D8', 4, S) + BL(w / 2, h * .4, h * .26, C[m[1]], h * .22) : scrap(w, h, p) };
  A.balloonmap = function (w, h, p, open) {
    var B = [[.28, .2, '빨강'], [.52, .14, '노랑'], [.75, .22, '파랑'], [.4, .36, '초록'], [.65, .38, '분홍']], o = '';
    B.forEach(function (b) { o += '<path d="M' + b[0] * w + ' ' + (b[1] * h + 26) + 'L' + w / 2 + ' ' + h * .78 + '" stroke="#6A5A6A" stroke-width="1.6"/>' }); B.forEach(function (b) { o += BL(b[0] * w, b[1] * h, 21, C[b[2]], 0) });
    return o + (open ? '' : '<g transform="rotate(-10 ' + w / 2 + ' ' + h * .84 + ')">' + R(w / 2 - 32, h * .78, 64, 20, '#F4E3B2', 9, S) + R(w / 2 - 5, h * .77, 10, 23, '#E5534B', 2, S) + '</g>');
  };
  A.fortune = function (w, h, p, open) {
    var m = w / 2, o = R(8, h * .62, w - 16, h * .37, '#6A3F9E', 6, S) + R(14, 30, w - 28, h * .55, open ? '#4A3A86' : '#2A2148', 4, S) + P('M0 34L' + m + ' 0L' + w + ' 34Z', '#E5534B', S) + st(m, 20, .75);
    for (var i = 0; i < 6; i++) o += st(26 + i * 53 % (w - 52), 50 + i * 31 % 44, .28, '#CDB8F4');
    o += (open ? O(m, h * .44, 46, '#BFA6FF', ' opacity=".45"') : '') + O(m, h * .44, 31, open ? '#E9DCFF' : '#7F74A8', S) + O(m - 11, h * .39, 6, '#fff', ' opacity=".8"') + P('M' + (m - 24) + ' ' + (h * .6) + 'h48l8 12H' + (m - 32) + 'Z', '#C9A24B', S);
    if (open) o += BL(m - 17, h * .42, 6, C.빨강, 4) + BL(m, h * .42, 6, C.파랑, 4) + BL(m + 17, h * .42, 6, C.노랑, 4);
    return o + R(m - 34, h * .72, 68, 40, '#F6EBD2', 5, S) + (open ? T(m, h * .72 + 27, '빛나요', 16) : st(m, h * .72 + 20, 1.15, '#3A2C48'));
  };
  A.track = function (w, h, p) {
    var o = R(0, 0, w, h, '#2B2440', 12, S) + R(9, 9, w - 18, h - 18, '#141026', 6) + T(w / 2, 44, '오늘 달린 거리', 25, '#FFD66B');
    for (var i = 0; i < 16; i++) o += O(14 + i * (w - 28) / 15, 9, 3.4, i % 2 ? '#FFD66B' : '#FF7AA8') + O(14 + i * (w - 28) / 15, h - 9, 3.4, i % 2 ? '#FF7AA8' : '#FFD66B');
    p.d.forEach(function (r, i) { var y = 64 + i * 68; o += R(22, y, w - 44, 56, '#241D3C', 8) + P('M36 ' + (y + 36) + 'q2-18 18-18h16q14 0 16 18z', C[r[0].slice(0, 2)], S) + E(61, y + 39, 30, 6, '#3A3F48') + T(108, y + 36, r[0].slice(3), 22, '#fff', 'start') + T(w - 36, y + 38, r[1], 27, '#7CF29B', 'end') }); return o;
  };
  A.prize = function (w, h, p, open) {
    var o = R(4, 18, w - 8, h - 22, '#2F8C8C', 8, S) + R(0, 8, w, 18, '#F2C230', 6, S); if (!open) return o + R(18, 38, w - 36, h - 56, '#3FA7A5', 6, S) + st(w / 2, 76, 2) + R(w / 2 - 32, 112, 64, 30, '#1E2A3A', 5, S) + T(w / 2, 134, '? m', 20, '#7CF29B');
    return o + R(18, 38, w - 36, h - 56, '#163E40', 6, S) + R(18, 116, w - 36, 7, '#F2C230') + '<g transform="translate(' + w * .58 + ' 88)">' + R(-24, -13, 48, 26, '#FFE9B0', 7, S) + R(-34, -13, 13, 26, '#AEB8C8', 3, S) + R(21, -13, 13, 26, '#AEB8C8', 3, S) + '<path d="M-20 0h9l5-7 8 14 5-7h12" fill="none" stroke="#D9682C" stroke-width="3"/></g>' + P('M18 38L44 52V' + (h - 34) + 'L18 ' + (h - 18) + 'Z', '#5CC0BE', S);
  };
  A.fusebox = function (w, h, p, open) {
    var o = R(0, 0, w, h, '#8993A6', 8, S) + R(9, 9, w - 18, h - 18, '#5E687C', 5); for (var i = 0; i < 3; i++) { var x = 20 + i * 34, miss = i === 1 && !open; o += R(x, 24, 24, 58, '#2B3040', 4, S) + (miss ? T(x + 12, 61, '?', 22, '#F2C230') : R(x + 5, 32, 14, 42, '#FFD27A', 5, S)) }
    return o + R(24, 98, w - 48, 50, '#2B3040', 6, S) + (open ? R(w / 2 - 9, 88, 18, 38, '#E5534B', 5, S) + O(w - 40, 134, 6, '#7CF29B') : R(w / 2 - 9, 120, 18, 38, '#E5534B', 5, S) + O(w - 40, 112, 6, '#7A3030'));
  };
  A.ducks = function (w, h, p, open) {
    var o = R(0, 52, w, h - 56, '#E86FA0', 12, S) + E(w / 2, 62, w / 2 - 3, 24, '#5FB8E8', S) + '<path d="M22 62q10-6 20 0t20 0M150 70q10-6 20 0t20 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".8"/>';
    if (open) return o + '<g transform="translate(' + w / 2 + ' 32)">' + O(-20, 0, 14, 'none', ' stroke="#C9A24B" stroke-width="8"') + O(20, 0, 14, 'none', ' stroke="#C9A24B" stroke-width="8"') + R(-5, 0, 10, 30, '#C9A24B', 2, S) + '</g>' + T(w / 2, 130, '다 낚았어요!', 20, '#fff');
    p.d.forEach(function (d, i) { var x = 34 + i * 57, f = C[d[0]]; o += '<g transform="translate(' + x + ' 48)">' + P('M-20 0q0 16 20 16t20-18q-8 6-14-2z', f, S) + O(-8, -9, 11, f, S) + O(-11, -11, 2.2, '#222') + P('M-18-9l-10 3 10 4z', '#F59A32', S) + '</g>' + R(x - 28, 86, 56, 46, '#FFFDF3', 5, S) + d[1].replace(' mm', '').split(' cm ').map(function (v, k, a) { return a.length > 1 ? T(x, 104 + k * 20, v + (k ? ' mm' : ' cm'), 16) : T(x, 115, v + ' mm', 16) }).join('') }); return o;
  };
  A.juice = function (w, h, p) {
    var o = R(0, 142, w, h - 142, '#F28A3C', 4, S), i; for (i = 0; i < 8; i++) o += P('M' + i * w / 8 + ' 0h' + w / 8 + 'v20a' + w / 16 + ' 12 0 0 1-' + w / 8 + ' 0Z', i % 2 ? '#fff' : '#E5534B', S);
    o += R(24, 46, 96, 98, '#FFE9B0', 10, S) + R(28, 62, 88, 78, '#F59A32', 6) + R(62, 128, 20, 10, '#8993A6', 2, S) + R(34, 80, 76, 34, '#FFFDF3', 4, S) + T(72, 94, '처음에 든 것', 12) + T(72, 110, p.a, 13, '#B3302A') + R(150, 62, 144, 72, '#FFF6D8', 5, S) + T(222, 90, '오늘 판 주스', 18) + T(222, 120, p.b, 21, '#B3302A');
    return o + R(20, 158, w - 40, 46, '#FFF1D6', 6, S) + T(w / 2, 189, '시원한 주스', 22, '#C85A1C');
  };
  A.musicbox = function (w, h, p, open) {
    var m = w / 2, o = P('M' + (m - 62) + ' 54L' + m + ' 8L' + (m + 62) + ' 54Z', '#E86FA0', S) + P('M' + (m - 22) + ' 54L' + m + ' 8L' + (m + 22) + ' 54Z', '#fff', S) + st(m, 8, .7) + R(m - 4, 54, 8, 72, '#C9A24B', 2, S);
    [-40, 40].forEach(function (d, i) { o += R(m + d - 2, 54, 4, 72, '#C9A24B') + '<g transform="translate(' + (m + d) + ' 92) scale(' + (i ? -1 : 1) + ' 1)">' + P('M-18 2q-2-12 10-12h12l5-10 9 4-4 14q0 12-8 12h-16q-8 0-8-8z', i ? '#9AD0F0' : '#fff', S) + '<path d="M-12 10v12M8 10v12" stroke="#2E1D24" stroke-width="4"/></g>' }); o += E(m, 128, 66, 11, '#F2C230', S);
    return o + R(10, 134, w - 20, 50, '#8A5BC9', 8, S) + (open ? R(24, 142, 80, 36, '#2A1840', 4, S) + st(52, 160, 1.05) : R(m - 34, 144, 68, 30, '#1E2A3A', 5, S) + T(m, 165, '? mL', 18, '#7CF29B')) + (open ? '<g transform="translate(' + (w - 6) + ' 158)">' + O(0, -9, 6, 'none', ' stroke="#C9A24B" stroke-width="5"') + O(0, 9, 6, 'none', ' stroke="#C9A24B" stroke-width="5"') + '</g>' : O(w - 11, 158, 6, '#2A1840', S));
  };
  /* 가방 아이콘 더하기 */
  var it = ART.item, IC = {
    pole: '<path d="M8 38L30 14" stroke="#7A4A22" stroke-width="7" stroke-linecap="round"/><path d="M8 38L30 14" stroke="#B07A48" stroke-width="4" stroke-linecap="round"/><path d="M29 15Q40 4 38 17Q36 24 30 21" fill="none" stroke="#6A7280" stroke-width="5" stroke-linecap="round"/>',
    fuse: R(10, 14, 24, 16, '#FFE9B0', 5, S) + R(3, 14, 9, 16, '#AEB8C8', 2, S) + R(32, 14, 9, 16, '#AEB8C8', 2, S) + '<path d="M13 22h5l3-5 4 10 3-5h4" fill="none" stroke="#D9682C" stroke-width="2.4"/>',
    wind: O(13, 14, 8, 'none', ' stroke="#8A6A1E" stroke-width="7"') + O(31, 14, 8, 'none', ' stroke="#8A6A1E" stroke-width="7"') + O(13, 14, 8, 'none', ' stroke="#E7BE4C" stroke-width="4"') + O(31, 14, 8, 'none', ' stroke="#E7BE4C" stroke-width="4"') + R(18, 14, 8, 25, '#E7BE4C', 2, S) };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
