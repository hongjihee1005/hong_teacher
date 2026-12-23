/* 3D판에만 있는 물건의 크게 보기 그림(ART.A에 더함) */
(function () {
  var A = ART.A, N = 0, C = { 빨강: '#D9483F', 노랑: '#EDBB2C', 초록: '#36965A', 파랑: '#3767CC' };
  function R(x, y, w, h, f, r, e) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"' + (e || '') + '/>' }
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function T(x, y, t, s, f) { return '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle" font-weight="700" fill="' + (f || '#3A2618') + '" font-family="Gowun Dodum, Malgun Gothic, sans-serif">' + t + '</text>' }
  function G(cs, v) { var id = 'a3g' + (N++); return ['<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (v ? 0 : 1) + '" y2="' + (v ? 1 : 0) + '">' + cs.map(function (c, i) { return '<stop offset="' + i / (cs.length - 1) + '" stop-color="' + c + '"/>' }).join('') + '</linearGradient>', 'url(#' + id + ')'] }
  var S = ' stroke="#2E1D14" stroke-width="2" stroke-linejoin="round"';
  A.portrait = function (w, h, p, open) {
    var g = G(['#F0C65A', '#A8741F', '#E7B848']); return '<defs>' + g[0] + '</defs>' + R(0, 0, w, h, g[1], 8, S) + R(11, 11, w - 22, h - 22, '#2A1A14', 3) + '<image href="' + (V3.lord || '') + '" x="12" y="12" width="' + (w - 24) + '" height="' + (h - 24) + '" preserveAspectRatio="xMidYMid slice"/>'
      + (open ? R(12, 12, w - 24, h - 24, '#2F6BFF', 0, ' opacity=".42"') + ['Ⅰ 모서리', 'Ⅱ 꼭짓점', 'Ⅲ 면'].map(function (t, i) { return '<text x="' + w / 2 + '" y="' + (h * .52 + i * 25) + '" font-size="20" text-anchor="middle" font-weight="700" fill="#EAF6FF" stroke="#0C2C7A" stroke-width="4" paint-order="stroke" font-family="Gowun Dodum, sans-serif">' + t + '</text>' }).join('') : '');
  };
  A.feast = function (w, h) {
    var cup = function (x) { return P('M' + (x - 15) + ' 34H' + (x + 15) + 'Q' + (x + 13) + ' 62 ' + x + ' 64Q' + (x - 13) + ' 62 ' + (x - 15) + ' 34Z', '#C9D1DE', S) + '<ellipse cx="' + x + '" cy="35" rx="14" ry="4" fill="#7A2B5E"/>' + R(x - 2.5, 63, 5, 15, '#AEB8C8') + R(x - 11, 77, 22, 5, '#C9D1DE', 2, S) };
    return R(10, 82, w - 20, 20, '#F4EBDD', 3, S) + P('M10 100H' + (w - 10) + 'V' + (h - 26) + 'Q' + (w * .75) + ' ' + (h - 44) + ' ' + w / 2 + ' ' + (h - 26) + 'Q' + w * .25 + ' ' + (h - 8) + ' 10 ' + (h - 26) + 'Z', '#A93A46', S) + R(22, h - 26, 12, 24, '#6B4028') + R(w - 34, h - 26, 12, 24, '#6B4028') + cup(38) + cup(78) + cup(118) + '<g transform="rotate(-4 190 60)">' + R(146, 36, 82, 44, '#FFF6D8', 3, S) + T(187, 55, '은잔 하나에', 13) + T(187, 73, '0.35 L', 17, '#B3302A') + '</g>';
  };
  A.barrel = function (w, h, p, open) {
    var g = G(['#6B3E22', '#B87842', '#6B3E22'], 1), o = '<defs>' + g[0] + '</defs>' + P('M22 22Q' + w / 2 + ' 4 ' + (w - 22) + ' 22Q' + (w + 6) + ' ' + h * .46 + ' ' + (w - 22) + ' ' + (h - 26) + 'Q' + w / 2 + ' ' + (h - 8) + ' 22 ' + (h - 26) + 'Q-6 ' + h * .46 + ' 22 22Z', g[1], S);
    [.2, .8].forEach(function (k) { o += P('M' + (w * k - 5) + ' 14Q' + (w * k - (k < .5 ? 16 : -8)) + ' ' + h * .46 + ' ' + (w * k - 5) + ' ' + (h - 18) + 'h10Q' + (w * k + (k < .5 ? -4 : 20)) + ' ' + h * .46 + ' ' + (w * k + 5) + ' 14Z', '#8993A6', S) });
    o += R(w / 2 - 34, 34, 68, 32, '#F3DFB4', 4, S) + T(w / 2, 57, p.t || '', 20) + R(16, h - 20, w - 32, 14, '#5B3324', 3, S);
    return o + (open ? '<circle cx="' + w / 2 + '" cy="' + (h - 58) + '" r="13" fill="#1C0F0A"/><g transform="rotate(24 ' + w / 2 + ' ' + (h - 58) + ')">' + R(w / 2 - 6, h - 66, 46, 15, '#F1DEAE', 7, S) + '</g>' : '<circle cx="' + w / 2 + '" cy="' + (h - 58) + '" r="12" fill="#D9A441"' + S + '/><path d="M' + (w / 2 - 6) + ' ' + (h - 63) + 'h12q-1 8-6 9q-5-1-6-9M' + w / 2 + ' ' + (h - 54) + 'v4" fill="#EEF2F8" stroke="#3A2618"/>');
  };
  A.maptable = function (w, h, p, open) {
    var o = P('M26 38H' + (w - 26) + 'L' + w + ' 84H0Z', '#9A6238', S) + R(0, 84, w, 13, '#6E4226', 3, S) + R(14, 97, 14, h - 97, '#5B3324') + R(w - 28, 97, 14, h - 97, '#5B3324');
    if (open) o += P('M58 45H' + (w - 58) + 'L' + (w - 44) + ' 78H44Z', '#F4E3B2', S) + '<path d="M64 71l18-1 7-14 30 1 6 10 30-2 8-11" fill="none" stroke="#B3302A" stroke-width="3" stroke-dasharray="6 4"/>';
    return o + [22, w - 22].map(function (x) { return R(x - 6, 26, 12, 30, '#FFF6DE', 2, S) + P('M' + x + ' 4q9 13 0 20q-9-7 0-20', '#FFB02E') }).join('');
  };
  A.scope = function (w, h, p, open) {
    var a = G(['#5A6DB4', '#2B386E'], 1), b = G(['#F2CB67', '#A06D1E'], 1);
    return '<defs>' + a[0] + b[0] + '</defs><path d="M70 98L34 ' + (h - 4) + 'M70 98L70 ' + (h - 2) + 'M70 98L108 ' + (h - 4) + '" stroke="#7A4A2C" stroke-width="8" stroke-linecap="round"/><g transform="rotate(-24 70 84)">' + R(-2, 72, 34, 22, b[1], 4, S) + R(30, 66, 50, 34, a[1], 4, S) + R(78, 60, 52, 46, a[1], 4, S) + R(126, 56, 13, 54, b[1], 4, S) + (open ? '<ellipse cx="139" cy="83" rx="6" ry="24" fill="#A9E4FF"' + S + '/>' : '<ellipse cx="139" cy="83" rx="6" ry="24" fill="#191521"' + S + '/>') + '</g><circle cx="70" cy="98" r="9" fill="#D9A441"' + S + '/>';
  };
  A.books = function (w, h, p, open) {
    var o = R(0, 0, w, h, '#5B3324', 6, S) + R(10, 10, w - 20, h - 20, '#2C1912'), dull = ['#6D5B55', '#57636B', '#6F6650', '#5C5570'];
    [10, h / 2 + 3].forEach(function (y, r) { for (var i = 0, x = 14; x < w - 24; i++) { var bw = 11 + (i * 7 + r * 5) % 7, bh = h / 2 - 32 - (i * 5 + r * 3) % 15; if (r || x < w * .06 || x > w * .9) o += R(x, y + h / 2 - 16 - bh, bw, bh, dull[(i + r) % 4], 1, ' stroke="#1D120D"'); x += bw + 1 } o += R(8, y + h / 2 - 16, w - 16, 9, '#7E4C31') });
    ['빨강', '노랑', '초록', '파랑'].forEach(function (c, i) { var x = 26 + i * (w - 52) / 4, bw = (w - 52) / 4 - 6, y = open ? 30 : 18; o += '<g opacity="' + (open ? .55 : 1) + '">' + R(x, y, bw, h / 2 - 6 - y, C[c], 3, S) + R(x + 5, y + 12, bw - 10, 4, '#FFE7A8') + R(x + 5, h / 2 - 26, bw - 10, 4, '#FFE7A8') + '</g>' });
    return o + (open ? '<circle cx="' + w / 2 + '" cy="' + h * .72 + '" r="42" fill="#4DA3FF" opacity=".35"/>' + R(w / 2 - 30, h * .72 - 30, 60, 60, '#140C16', 4, S) + P('M' + w / 2 + ' ' + (h * .72 - 22) + 'l17 20l-17 24l-17-24Z', '#58A8FF', S) : '');
  };
  /* 입체도형 겨냥도: 보이지 않는 모서리는 점선 */
  function solid(k, n, cx, by, r, H) {
    var e = r * .34, B = [], U = [], o = '', py = k === '각뿔', t0 = n === 6 ? 0.18 : n === 5 ? -.35 : .5; for (var i = 0; i < n; i++) { var a = t0 + i * 2 * Math.PI / n, x = cx + Math.cos(a) * r, y = Math.sin(a) * e; B.push([x, by - e + y, Math.sin(a)]); U.push([x, by - H + y, Math.sin(a)]) }
    var L = function (a, b, hid) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="#3B3448" stroke-width="' + (hid ? 1.6 : 2.6) + '"' + (hid ? ' stroke-dasharray="5 4"' : '') + ' stroke-linecap="round"/>' }, top = [cx, by - H - e], pts = function (q) { return q.map(function (v) { return v[0].toFixed(1) + ',' + v[1].toFixed(1) }).join(' ') };
    /* 옆면이 앞을 향하는지(바깥 방향의 y > 0) */
    var front = B.map(function (_, i) { var m = t0 + (i + .5) * 2 * Math.PI / n; return py ? Math.sin(m) > -.28 : Math.sin(m) > 0.001 });
    for (i = 0; i < n; i++) if (front[i]) { var j = (i + 1) % n; o += '<polygon points="' + pts(py ? [B[i], B[j], top] : [B[i], B[j], U[j], U[i]]) + '" fill="' + ['#C9CEDA', '#AEB5C6', '#DDE1EA', '#BCC2D0'][i % 4] + '"/>' }
    if (!py) o += '<polygon points="' + pts(U) + '" fill="#EDF0F6"/>';
    for (i = 0; i < n; i++) { j = (i + 1) % n; var pr = (i + n - 1) % n, hb = !front[i], hv = !front[i] && !front[pr]; o += L(B[i], B[j], hb) + L(B[i], py ? top : U[i], hv); if (!py) o += L(U[i], U[j]) } return o;
  }
  A.solids = function (w, h, p) {
    return (p.s || []).map(function (s, i) { var x = w / 6 + i * w / 3; return R(x - 40, h - 34, 80, 30, '#7C8294', 4, S) + T(x, h - 12, 'ⅠⅡⅢ'[i], 20, '#fff') + solid(s[0], s[1], x, h - 38, 36, s[0] === '각뿔' ? 88 : 72) }).join('');
  };
  A.gridmap = function (w, h, p) {
    var c = Math.min((w - 40) / 3, (h - 62) / 3), x0 = (w - c * 3) / 2, o = R(0, 0, w, h, '#F6E8C2', 6, S) + T(w / 2, 22, '위에서 본 모양', 15);
    p.g.forEach(function (r, i) { r.forEach(function (v, j) { if (v) o += R(x0 + j * c, 32 + i * c, c, c, '#FFFDF3', 0, S) + T(x0 + (j + .5) * c, 32 + (i + .5) * c + 9, v, 26, '#B3302A') }) }); return o + T(w / 2, h - 8, '▲ 앞', 15);
  };
  A.cubes = function (w, h, p, open) {
    var s = 21, o = R(4, h - 18, w - 8, 16, '#7C8294', 3, S), X = function (c, r, z) { return [w / 2 - 34 + c * s + (2 - r) * s * .5, h - 24 - (2 - r) * s * .42 - z * s] };
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) for (var z = 0; z < (open ? p.g[r][c] : p.g[r][c] ? 1 : 0); z++) { var q = X(c, r, z), x = q[0], y = q[1], a = s * .5, b = s * .42; o += P('M' + x + ' ' + (y - s) + 'l' + a + ' ' + -b + 'h' + s + 'l' + -a + ' ' + b + 'Z', '#F2D9A2', S) + P('M' + (x + s) + ' ' + (y - s) + 'l' + a + ' ' + -b + 'v' + s + 'l' + -a + ' ' + b + 'Z', '#A9763C', S) + R(x, y - s, s, s, '#D9A65C', 0, S) }
    if (!open) o += '<g transform="rotate(20 20 ' + (h - 34) + ')">' + R(2, h - 46, s, s, '#D9A65C', 0, S) + '</g><g transform="rotate(-14 122 ' + (h - 34) + ')">' + R(114, h - 44, s, s, '#D9A65C', 0, S) + '</g>'; return o;
  };
  A.rug3 = function (w, h, p, open) {
    if (!open) return A.rug(w, h, p, false);
    return '<g opacity=".9" transform="translate(' + w * .52 + ' 26) scale(.48 .8)">' + A.rug(w, h, p, false) + '</g>' + P('M50 40H230L250 ' + (h - 14) + 'H28Z', '#120C14', S) + P('M50 40H230L222 4H62Z', '#8A5533', S) + '<circle cx="140" cy="18" r="9" fill="none" stroke="#C9D1DE" stroke-width="4"/>' + '<path d="M108 48L100 ' + (h - 18) + 'M172 48L180 ' + (h - 18) + 'M106 70H174M104 95H176M102 122H178" stroke="#C08A55" stroke-width="7" stroke-linecap="round"/>' + '<ellipse cx="140" cy="' + (h - 24) + '" rx="66" ry="12" fill="#7C9BFF" opacity=".35"/>';
  };
  /* 뒤쪽 배경의 단서 */
  var STAR = 'M0-11L3.2-3.6 11-3 5 2.2 7 10 0 5.8-7 10-5 2.2-11-3-3.2-3.6Z';
  function SH(k, x, y, s, f) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (k === '☆' ? P(STAR, f) : k === '□' ? R(-9, -9, 18, 18, f, 1) : '<circle r="9.5" fill="' + f + '"/>') + '</g>' }
  A.throne = function (w, h) {
    var g = G(['#F4CE6A', '#B07A22', '#EBC055'], 1), m = w / 2, o = '<defs>' + g[0] + '</defs>' + R(6, h - 22, w - 12, 20, '#8A8894', 3, S);
    o += R(m - 62, 26, 124, h - 70, g[1], 12, S) + R(m - 48, 40, 96, h - 110, '#9C2A38', 8, S) + SH('☆', m, 16, 1.2, '#E0A83A') + '<circle cx="' + (m - 56) + '" cy="26" r="11" fill="#F0C65A"' + S + '/><circle cx="' + (m + 56) + '" cy="26" r="11" fill="#F0C65A"' + S + '/>';
    o += R(m - 60, h - 74, 120, 30, '#B3303F', 8, S) + R(m - 74, h - 104, 22, 82, g[1], 6, S) + R(m + 52, h - 104, 22, 82, g[1], 6, S) + R(m - 52, h - 48, 104, 26, g[1], 4, S);
    return o + R(m - 45, 64, 90, 34, '#FFF1C4', 5, S) + SH('□', m - 32, 81, .8, '#6B3A14') + T(m - 14, 87, '×', 17) + SH('☆', m + 1, 81, .85, '#6B3A14') + T(m + 17, 87, '+', 17) + SH('○', m + 33, 81, .8, '#6B3A14');
  };
  A.bars = function (w, h) {
    var o = R(0, 0, w, h, '#6B6872', 6, S) + P('M20 ' + (h - 12) + 'V60Q' + w / 2 + ' 0 ' + (w - 20) + ' 60V' + (h - 12) + 'Z', '#1B1220', S);
    for (var i = 0; i < 26; i++) { var r = i < 11 ? 0 : i < 19 ? 1 : 2, n = [11, 8, 7][r], k = i - [0, 11, 19][r]; o += '<ellipse cx="' + (w / 2 + (k - (n - 1) / 2) * 18) + '" cy="' + (h - 22 - r * 13) + '" rx="12" ry="7" fill="' + (i % 2 ? '#F2C040' : '#DDA02C') + '" stroke="#7A4E10" stroke-width="1.5"/>' }
    for (i = 0; i < 9; i++) o += R(34 + i * (w - 74) / 8, 30, 7, h - 42, '#3A3D48', 3); o += R(24, h - 62, w - 48, 7, '#3A3D48', 2);
    return o + '<path d="M' + (w / 2 - 60) + ' 34L' + (w / 2 - 66) + ' 68M' + (w / 2 + 60) + ' 34L' + (w / 2 + 66) + ' 68" stroke="#C9A15A" stroke-width="3"/>' + R(w / 2 - 88, 66, 176, 46, '#F3DFB4', 6, S) + T(w / 2, 97, '형 5 : 7 동생', 23);
  };
  A.armil = function (w, h) {
    var m = w / 2, o = P('M' + (m - 9) + ' 128h18l8 34h-34Z', '#C08A2C', S) + P('M' + (m - 74) + ' ' + (h - 6) + 'L' + (m - 58) + ' 158H' + (m + 58) + 'L' + (m + 74) + ' ' + (h - 6) + 'Z', '#7C8294', S);
    ['0 0 60 60 0', '0 0 58 20 -18', '0 0 22 58 24'].forEach(function (q) { q = q.split(' '); o += '<ellipse transform="translate(' + m + ' 72) rotate(' + q[4] + ')" rx="' + q[2] + '" ry="' + q[3] + '" fill="none" stroke="#7A4E10" stroke-width="8"/><ellipse transform="translate(' + m + ' 72) rotate(' + q[4] + ')" rx="' + q[2] + '" ry="' + q[3] + '" fill="none" stroke="#EBC055" stroke-width="5"/>' });
    return o + '<circle cx="' + m + '" cy="72" r="17" fill="#7DB2FF"' + S + '/>' + R(m - 54, 168, 108, 36, '#F6E3AE', 4, S) + ['☆', '□', '○'].map(function (k, i) { return SH(k, m - 34 + i * 34, 186, 1, '#4A2A14') }).join('');
  };
  A.diary = function (w, h) {
    var m = w / 2, o = P('M8 20H' + (w - 8) + 'V' + (h - 8) + 'H8Z', '#6D3B28', S) + P('M16 16Q' + m * .6 + ' 2 ' + m + ' 18V' + (h - 14) + 'Q' + m * .6 + ' ' + (h - 28) + ' 16 ' + (h - 16) + 'Z', '#FFF6DC', S) + P('M' + (w - 16) + ' 16Q' + m * 1.4 + ' 2 ' + m + ' 18V' + (h - 14) + 'Q' + m * 1.4 + ' ' + (h - 28) + ' ' + (w - 16) + ' ' + (h - 16) + 'Z', '#FFF6DC', S);
    [0, 1, 2].forEach(function (i) { o += R(34 + i * 27, 56, 23, 34, '#E7BE7C', 2, S) + T(45 + i * 27, 79, '?', 18) }); o += T(m * .53, 42, '앞에서 본 높이', 12) + '<path d="M34 104H108l-7-5m7 5l-7 5" fill="none" stroke="#B3302A" stroke-width="3" stroke-linecap="round"/>' + T(m * .53, 126, '왼쪽부터', 12);
    return o + T(m * 1.47, 42, '그 뒤에', 12) + R(m * 1.47 - 30, 56, 60, 34, '#E7BE7C', 2, S) + T(m * 1.47, 79, '? ?', 18) + T(m * 1.47, 112, '쌓기나무', 12) + T(m * 1.47, 128, '전체의 수', 12);
  };
})();
