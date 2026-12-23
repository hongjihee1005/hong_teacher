/* 도서관 3D판에만 있는 물건의 크게 보기 그림(ART.A에 더함) */
(function () {
  var A = ART.A, N = 0, C = { 빨강: '#D9483F', 노랑: '#EDBB2C', 초록: '#36965A', 파랑: '#3767CC' }, S = ' stroke="#2E1D14" stroke-width="2" stroke-linejoin="round"';
  function R(x, y, w, h, f, r, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (e || '') + '/>' }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function T(x, y, t, s, f, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="' + (a || 'middle') + '" font-weight="700" fill="' + (f || '#3A2618') + '" font-family="Gowun Dodum, Malgun Gothic, sans-serif">' + t + '</text>' }
  function O(x, y, r, f, e) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (e || '') + '/>' }
  function G(cs, v) { var id = 'l3g' + (N++); return ['<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="' + (v ? 0 : 1) + '" y2="' + (v ? 1 : 0) + '">' + cs.map(function (c, i) { return '<stop offset="' + i / (cs.length - 1) + '" stop-color="' + c + '"/>' }).join('') + '</linearGradient></defs>', 'url(#' + id + ')'] }
  var STAR = 'M0-11L3.2-3.6 11-3 5 2.2 7 10 0 5.8-7 10-5 2.2-11-3-3.2-3.6Z';
  /* 해 · 달 · 별 무늬 */
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">'; if (k === '별') return g + P(STAR, '#F2C230', ' stroke="#8A5A10" stroke-width="1.4"') + '</g>'; if (k === '달') return g + P('M3-11A11 11 0 1 0 9 7A9 9 0 0 1 3-11Z', '#F6E7A8', ' stroke="#8A7A30" stroke-width="1.4"') + '</g>'; for (var i = 0, o = ''; i < 8; i++) o += '<rect x="-1.4" y="-12.5" width="2.8" height="4.6" rx="1" fill="#E8742C" transform="rotate(' + i * 45 + ')"/>'; return g + o + '<circle r="6.6" fill="#F59A32" stroke="#9A4A10" stroke-width="1.4"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^[해달별]$/.test(p.t) ? R(0, 0, w, h, '#FFF6D8', 4, S) + SG(p.t, w / 2, h / 2, 1.15) : scrap(w, h, p) };
  /* 책 그림: 큰 것 10권, 작은 것 1권 */
  function bk(x, y, s, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + P('M-9-7Q-4-10 0-7Q4-10 9-7V7Q4 4 0 7Q-4 4-9 7Z', f, ' stroke="#3A2618" stroke-width="1.6" stroke-linejoin="round"') + '<path d="M0-7V7" stroke="#3A2618" stroke-width="1.4"/></g>' }
  A.pgraph = function (w, h, p) {
    var rh = (h - 88) / p.d.length, o = R(0, 0, w, h, '#FFFDF3', 8, S) + R(0, 0, w, 38, '#3F8F6B', 8) + T(w / 2, 27, '이달에 빌린 책', 20, '#fff'), F = ['#E5736B', '#5B8FD8', '#D9A62C', '#5FAF74'];
    p.d.forEach(function (r, i) { var y = 44 + i * rh, x = 92; o += R(8, y, w - 16, rh - 3, i % 2 ? '#F1F6EC' : '#FAF3DF', 4) + T(18, y + rh / 2 + 5, r[0], 17, null, 'start'); for (var a = 0; a < Math.floor(r[1] / 10); a++) { o += bk(x + 14, y + rh / 2, 1.45, F[i]); x += 33 } for (a = 0; a < r[1] % 10; a++) { o += bk(x + 6, y + rh / 2 + 5, .72, F[i]); x += 17 } });
    return o + bk(w * .3, h - 21, 1.3, '#C9B79A') + T(w * .3 + 18, h - 14, '10권', 17, null, 'start') + bk(w * .62, h - 19, .72, '#C9B79A') + T(w * .62 + 12, h - 14, '1권', 17, null, 'start');
  };
  var gl = A.globe; A.globe = function (w, h, p, open) { return open ? '<g transform="translate(0 6)">' + gl(w, h, p) + '</g>' + R(w * .12, h * .36, w * .76, 7, '#1B1220', 3) + '<g transform="rotate(-14 ' + w / 2 + ' ' + h * .3 + ')">' + R(w * .22, h * .22, w * .56, 16, '#E8D3A0', 8, S) + '</g>' : gl(w, h, p) + R(w * .24, h - 26, w * .52, 18, '#3B4054', 4, S) + '<g fill="#F2C230">' + O(w * .4, h - 17, 4, '#F2C230') + O(w * .6, h - 17, 4, '#F2C230') + '</g>' };
  A.mboard = function (w, h, p, open) {
    var o = R(0, 0, w, h, '#8A5533', 8, S) + R(9, 9, w - 18, h - 18, '#D9B27C', 3); for (var i = 0; i < 26; i++) o += O(16 + i * 53 % (w - 32), 18 + i * 37 % (h - 36), 1.6, '#B98A50');
    if (open) o += P('M34 28L' + w / 2 + ' 22L' + (w - 34) + ' 28V' + (h - 26) + 'H34Z', '#F4E3B2', S) + '<path d="M50 ' + (h - 44) + 'h46v-34h-18v-30h22" fill="none" stroke="#B3302A" stroke-width="4" stroke-dasharray="7 5"/>'; else o += R(28, h - 46, w - 56, 26, '#FFFDF3', 4, S) + T(w / 2, h - 28, '안내도 거는 곳', 14);
    return o + [[32, 26], [w - 32, 26], [32, open ? h - 28 : h - 62], [w - 32, open ? h - 28 : h - 62]].map(function (q) { return O(q[0], q[1], 5, '#E5534B', S) }).join('');
  };
  A.mframe = function (w, h, p, open) {
    var g = G(['#F0C65A', '#A8741F', '#E7B848']), o = g[0] + R(0, 0, w, h, g[1], 10, S) + R(13, 13, w - 26, h - 26, open ? '#EAF6FF' : '#2C2440', 4), m = w / 2, t = '<g transform="translate(' + m + ' ' + (h * .47) + ')">' + SG('해', -46, 0, 1.5) + T(-22, 7, '×', 22, open ? '#3A2618' : '#CFC6EA') + SG('달', 2, 0, 1.5) + T(24, 7, '−', 22, open ? '#3A2618' : '#CFC6EA') + SG('별', 48, 0, 1.5) + '</g>';
    var l = '<g fill="none" stroke="' + (open ? '#7A88A0' : '#8E82B8') + '" stroke-width="3" stroke-linecap="round"><path d="M34 40H' + (w - 60) + 'M34 ' + (h - 46) + 'H' + (w - 44) + 'M34 ' + (h - 32) + 'H' + (w - 74) + '"/></g>';
    return o + (open ? t + l + '<path d="M22 70L62 22M30 84L84 22" stroke="#fff" stroke-width="7" opacity=".7"/>' : '<g transform="translate(' + w + ' 0) scale(-1 1)">' + T(m, h * .36, '마지막 문은', 20, '#CFC6EA') + T(m, h * .55, '해와 달과', 20, '#CFC6EA') + T(m, h * .74, '별로 열린다', 20, '#CFC6EA') + '</g>');
  };
  function B(x, y, w, h, f) { return R(x, y, w, h, f, 3, S) + R(x + 3, y + h - 8, w - 5, 5, '#FFF6DC', 1) + R(x + 10, y + 5, w - 20, 4, '#FFE7A8') }
  A.wscale = function (w, h, p) {
    var m = w / 2, o = P('M' + (m - 62) + ' ' + (h - 6) + 'L' + (m - 48) + ' 84H' + (m + 48) + 'L' + (m + 62) + ' ' + (h - 6) + 'Z', '#4E7F92', S) + R(m - 70, 72, 140, 13, '#AEB8C8', 4, S) + O(m, 134, 40, '#FFFDF5', S);
    for (var i = 0; i < 20; i++) o += '<path d="M' + m + ' 98v' + (i % 5 ? 4 : 8) + '" stroke="#3A2618" stroke-width="' + (i % 5 ? 1.4 : 2.6) + '" transform="rotate(' + i * 18 + ' ' + m + ' 134)"/>';
    o += '<path d="M' + m + ' 140L' + (m - 2) + ' 134L' + m + ' 106L' + (m + 2) + ' 134Z" fill="#C8402F" stroke="#C8402F" stroke-width="2" transform="rotate(137 ' + m + ' 134)"/>' + O(m, 134, 5, '#3A2618') + B(m - 52, 52, 104, 20, C.파랑) + B(m - 46, 31, 92, 21, C.빨강);
    return o + R(m - 58, h - 24 + 2, 116, 22, '#FFE9A8', 4, S) + T(m, h - 6, p.t, 17);
  };
  A.repair = function (w, h, p) {
    return P('M20 92H' + (w - 20) + 'L' + w + ' 122H0Z', '#B07A48', S) + R(0, 122, w, 13, '#7E4C2A', 3, S) + R(16, 135, 16, h - 135, '#6B4028') + R(w - 32, 135, 16, h - 135, '#6B4028')
      + '<g transform="rotate(-5 76 90)">' + R(26, 72, 98, 30, C.빨강, 4, S) + R(30, 92, 92, 7, '#FFF6DC') + '<path d="M58 72l6 12-7 9 6 9" fill="none" stroke="#7A1C18" stroke-width="3"/>' + R(82, 68, 16, 38, '#BFE3F2', 2, ' opacity=".85" stroke="#5A8AA0"') + '</g>'
      + R(w * .52, 20, 112, 62, '#FFF6D8', 4, S) + T(w * .52 + 56, 43, '빨간 책만', 16) + T(w * .52 + 56, 68, p.t, 18, '#B3302A') + '<path d="M' + (w * .52 + 10) + ' 82l-6 26" stroke="#8A8A8A" stroke-width="2"/>' + O(w - 40, 104, 11, '#E7BE4C', S) + O(w - 40, 104, 4, '#7E4C2A');
  };
  A.crate3 = function (w, h, p, open) {
    var o = ''; if (open) o = R(16, 6, w - 32, 24, '#8A5533', 3, S) + B(w / 2 - 34, 34, 68, 26, '#5B4FB0') + '<g transform="translate(' + w / 2 + ' 45) scale(.8)">' + P(STAR, '#F2C230') + '</g>';
    o += R(6, 52, w - 12, h - 58, '#B98450', 4, S); [66, 92, 118].forEach(function (y) { if (y < h - 12) o += '<path d="M8 ' + y + 'H' + (w - 8) + '" stroke="#7E5128" stroke-width="2"/>' }); if (!open) o += R(0, 36, w, 20, '#9A6638', 4, S);
    return o + R(14, 60, 12, h - 70, '#9A6638', 2, S) + R(w - 26, 60, 12, h - 70, '#9A6638', 2, S) + (open ? '' : B(w / 2 - 30, 64, 60, 22, C.파랑) + R(w / 2 - 24, 94, 48, 26, '#3B4054', 5, S) + T(w / 2, 113, '? g', 17, '#F2C230'));
  };
  A.gshelf = function (w, h, p, open) {
    if (open) return R(0, 0, w, h, '#5B3A26', 6, S) + R(12, 12, w - 24, h - 14, '#120C1E') + O(w / 2, h * .45, 34, '#3A3470', ' opacity=".7"') + P('M12 12L58 34V' + (h - 26) + 'L12 ' + (h - 2) + 'Z', '#8A5533', S) + [0, 1, 2].map(function (i) { return P('M18 ' + (36 + i * 74) + 'l32 12v44l-32-4Z', ['#5B8FD8', '#D9A62C', '#5FAF74'][i], S) }).join('');
    var o = R(0, 0, w, h, '#8A5533', 6, S) + R(10, 10, w - 20, h - 20, '#3A2418'), F = ['#C8685E', '#5B8FD8', '#D9A62C', '#5FAF74', '#8E77C8', '#C98A5A'];
    [0, 1, 2].forEach(function (r) { var y = 12 + r * (h - 24) / 3, H = (h - 24) / 3 - 9, x = 13; for (var i = 0; x < w - 26; i++) { var bw = 13 + (i * 7 + r * 3) % 7; if (r === 1 && x > w * .42 && x < w * .55) { o += R(x, y + 6, 26, H - 6, '#1A0F18') + '<g transform="translate(' + (x + 13) + ' ' + (y + H / 2) + ')">' + P(STAR, '#F2C230') + '</g>'; x += 28; continue } var bh = H - 8 - (i * 5 + r) % 13; o += R(x, y + H - bh, Math.min(bw, w - 13 - x), bh, F[(i * 5 + r * 2) % 6], 1, ' stroke="#2A1A12"'); x += bw + 1 } o += R(8, y + H, w - 16, 8, '#A8703F') }); return o;
  };
  A.flamp = function (w, h, p, open) {
    var m = w / 2, o = open ? O(m, 62, 62, '#FFE79A', ' opacity=".55"') : ''; return o + R(m - 4, 84, 8, h - 104, '#7A5A34', 3, S) + '<ellipse cx="' + m + '" cy="' + (h - 14) + '" rx="34" ry="10" fill="#5B3A26"' + S + '/>' + P('M' + (m - 26) + ' 18H' + (m + 26) + 'L' + (m + 46) + ' 86H' + (m - 46) + 'Z', open ? '#FFF0BE' : '#8A7F9A', S) + (open ? O(m, 92, 9, '#FFF9DC', S) : R(m - 7, 84, 14, 12, '#4A4A58', 3, S) + T(m, 122, '?', 26, '#F2C230'));
  };
  A.ribbons = function (w, h, p) {
    var o = R(0, 0, w, h, '#FBF4E2', 8, S) + R(12, 16, w - 24, 9, '#8A5533', 4, S), c = (w - 24) / p.r.length;
    p.r.forEach(function (r, i) { var x = 12 + c * (i + .5), L = 24 + r[2] * (h - 84); o += P('M' + (x - 15) + ' 25h30v' + L + 'l-15-13-15 13Z', C[r[0]], S) + T(x, 25 + L + 23, r[1], 17) }); return o;
  };
  A.quilt = function (w, h) {
    var o = R(4, 0, w - 8, 9, '#8A5533', 4, S), F = ['#E9B8A8', '#A8C8E0', '#EAD38E', '#B4D6B0', '#CDB8E4'], n = 7, m = 4, a = (w - 16) / n, b = (h - 14) / m;
    for (var y = 0; y < m; y++) for (var x = 0; x < n; x++) o += R(8 + x * a, 9 + y * b, a, b, F[(x * 2 + y * 3) % 5], 0, ' stroke="#fff" stroke-width="1.5" stroke-dasharray="4 3"');
    o += R(26, 34, w - 52, h - 62, '#FFFBEE', 8, ' stroke="#B07A5A" stroke-width="2.5" stroke-dasharray="6 4"') + T(w / 2, 60, '가장 짧은 책갈피에서', 17) + T(w / 2, 84, '시작해 점점 길어진다', 17);
    [.3, .5, .7, .9].forEach(function (v, i) { o += R(w / 2 - 74 + i * 40, 100, 26, 12 + v * 44, '#D8CDB6', 2, S) }); return o;
  };
  A.bigbook = function (w, h, p, open) {
    var m = w / 2; if (open) return P('M6 40H' + (w - 6) + 'V' + (h - 10) + 'H6Z', '#5B4FB0', S) + P('M14 34Q' + m * .55 + ' 14 ' + m + ' 38V' + (h - 18) + 'Q' + m * .55 + ' ' + (h - 40) + ' 14 ' + (h - 20) + 'Z', '#FFF9E6', S) + P('M' + (w - 14) + ' 34Q' + m * 1.45 + ' 14 ' + m + ' 38V' + (h - 18) + 'Q' + m * 1.45 + ' ' + (h - 40) + ' ' + (w - 14) + ' ' + (h - 20) + 'Z', '#FFF9E6', S) + '<g stroke="#C8B898" stroke-width="3" stroke-linecap="round"><path d="M34 66h58M34 82h50M34 98h58M34 114h40"/></g>' + O(m * 1.48, 84, 40, '#FFF0A8', ' opacity=".8"') + '<ellipse cx="' + m * 1.48 + '" cy="78" rx="22" ry="27" fill="#CFEBFA" stroke="#C9962C" stroke-width="6"/>' + R(m * 1.48 - 5, 106, 10, 34, '#C9962C', 4, S);
    return R(20, 12, w - 32, h - 24, '#3F357F', 8, S) + R(24, h - 30, w - 40, 12, '#FFF6DC', 2) + R(12, 6, w - 32, h - 34, '#5B4FB0', 8, S) + R(12, 6, 24, h - 34, '#463C92', 6, S) + R(48, 18, w - 80, h - 58, 'none', 6, ' stroke="#F2C65A" stroke-width="3"') + '<g transform="translate(' + (m + 6) + ' 52) scale(1.7)">' + P(STAR, '#F2C65A') + '</g>' + R(8, 86, w - 24, 40, '#7A4A2C', 6, S) + ['빨강', '노랑', '초록', '파랑'].map(function (c, i) { return O(m - 57 + i * 40, 106, 13, C[c], S) }).join('');
  };
  A.glass3 = function (w, h, p) {
    var r = (w - 48) / 6, y = 18 + r, o = R(8, 4, w - 16, r * 2 + 28, '#8A5533', 6, S) + R(18, 12, w - 36, r * 2 + 12, '#2A2A5A', 2), F = ['#7FA8E8', '#9C8AE0', '#6FC0C8'];
    for (var i = 0; i < 3; i++) { var x = 24 + r * (2 * i + 1); o += O(x, y, r, F[i], ' stroke="#F2E2A8" stroke-width="3"') + '<path d="M' + (x - r * .5) + ' ' + (y - r * .1) + 'A' + r * .55 + ' ' + r * .55 + ' 0 0 1 ' + (x - r * .1) + ' ' + (y - r * .5) + '" fill="none" stroke="#fff" stroke-width="4" opacity=".7" stroke-linecap="round"/>' + O(x, y, 2.5, '#2A1A14') }
    var Y = r * 2 + 50; return o + '<path d="M24 ' + (Y - 10) + 'v20M' + (w - 24) + ' ' + (Y - 10) + 'v20M26 ' + Y + 'H' + (w - 26) + 'm-9-6l9 6-9 6M35 ' + (Y - 6) + 'l-9 6 9 6" fill="none" stroke="#B3302A" stroke-width="3"/>' + R(w / 2 - 40, Y - 14, 80, 28, '#FFFDF3', 4) + T(w / 2, Y + 8, p.w, 21, '#B3302A');
  };
  A.trunk3 = function (w, h, p, open) {
    var o = open ? R(10, 0, w - 20, 60, '#6E4226', 8, S) + R(20, 8, w - 40, 46, '#E3C9A0', 4) + R(8, 60, w - 16, 14, '#1A0F14') + '<g transform="rotate(-6 ' + w / 2 + ' 66)">' + R(w / 2 - 36, 58, 72, 12, '#E5534B', 4, S) + R(w / 2 + 22, 68, 8, 11, '#E5534B', 1, S) + '</g>' : R(6, 26, w - 12, 50, '#A5683A', 14, S);
    o += R(6, 70, w - 12, h - 78, '#96592F', 6, S); [30, w - 44].forEach(function (x) { o += R(x, open ? 70 : 26, 14, h - (open ? 78 : 34), '#5B3324', 2, S) }); return o + R(w / 2 - 26, 78, 52, 28, '#D9A441', 5, S) + T(w / 2, 98, open ? '열림' : '? cm', 15) + (open ? '' : P('M' + (w / 2 - 20) + ' 26q20-22 40 0', 'none', ' stroke="#5B3324" stroke-width="7" stroke-linecap="round"'));
  };
  /* 가방 아이콘 더하기 */
  var it = ART.item, IC = {
    bulb: O(22, 18, 12, '#FFE48A', S) + R(17, 29, 10, 9, '#8993A6', 2, S) + '<path d="M18 19l4 4 4-4M22 23v6" fill="none" stroke="#B07A22" stroke-width="2"/>',
    book: R(8, 6, 28, 32, '#5B4FB0', 4, S) + R(8, 6, 6, 32, '#463C92', 2, S) + '<g transform="translate(25 21) scale(.75)">' + P(STAR, '#F2C230') + '</g>',
    mirror: '<ellipse cx="22" cy="17" rx="11" ry="13" fill="#CFEBFA" stroke="#C9962C" stroke-width="4"/>' + R(19.5, 31, 5, 11, '#C9962C', 2, S) + '<path d="M16 18l7-9" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
