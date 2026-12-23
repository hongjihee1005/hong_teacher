/* 우주선 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#18223F" stroke-width="2" stroke-linejoin="round"';
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (k === '달') return g + P('M4-13A13 13 0 1 0 12 6A11 11 0 0 1 4-13Z', '#F2C230', ' stroke="#9A6412" stroke-width="1.8" stroke-linejoin="round"') + '</g>';
    if (k === '로켓') return g + P('M-5 6L-11 12V4L-5-1ZM5 6L11 12V4L5-1Z', '#E5534B', ' stroke="#8E2A24" stroke-width="1.600" stroke-linejoin="round"') + P('M0-14Q8-6 5 8H-5Q-8-6 0-14Z', '#EAF2FB', ' stroke="#3B4A7A" stroke-width="1.800" stroke-linejoin="round"') + '<circle cy="-3" r="2.600" fill="#3B6FD6"/>' + P('M-3 9H3L0 14Z', '#F2912E') + '</g>';
    var p = ''; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, r = i % 2 ? 5.6 : 13; p += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) } return g + P(p + 'Z', '#5B8DEF', ' stroke="#274B9A" stroke-width="1.8" stroke-linejoin="round"') + '</g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(달|별|로켓)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#EEF3FF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.1) : scrap(w, h, p) };
  var it = ART.item, B = '#5BC8F2', W = '<circle cx="16" cy="15" r="3.500" fill="#fff" opacity=".8"/>', IC = {
    orb1: P('M7 23A15 15 0 0 1 37 23L31 20L25 25L19 20L13 25Z', B, S) + W, orb2: P('M7 21L13 25L19 20L25 25L31 20L37 21A15 15 0 0 1 7 21Z', B, S),
    orb: '<circle cx="22" cy="22" r="19" fill="' + B + '" opacity=".25"/><circle cx="22" cy="22" r="14" fill="' + B + '"' + S + '/>' + W };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
