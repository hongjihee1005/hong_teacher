/* 기차역 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#1C2F2A" stroke-width="2" stroke-linejoin="round"';
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (k === '종') return g + '<circle cy="10" r="3" fill="#B9791E"/>' + P('M-10 8Q-7 4-7-3Q-6-11 0-11Q6-11 7-3Q7 4 10 8Z', '#F2C230', ' stroke="#9A6412" stroke-width="1.8" stroke-linejoin="round"') + '<circle cy="-12" r="2" fill="#9A6412"/></g>';
    if (k === '깃발') return g + '<path d="M-8-13V13" stroke="#6E4A2A" stroke-width="2.500" stroke-linecap="round"/>' + P('M-7-12H11L6-5.500L11 1H-7Z', '#E5534B', ' stroke="#8E2A24" stroke-width="1.800" stroke-linejoin="round"') + '</g>';
    var p = ''; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, r = i % 2 ? 5.6 : 13; p += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) } return g + P(p + 'Z', '#5B8DEF', ' stroke="#274B9A" stroke-width="1.8" stroke-linejoin="round"') + '</g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(종|깃발|별)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFF6D8"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.1) : scrap(w, h, p) };
  var it = ART.item, IC = {
    tick1: P('M5 12H25L22 17L26 22L22 27L25 32H5V26A4 4 0 0 0 5 18Z', '#F2C230', S) + '<path d="M11 18H19M11 23H18" stroke="#1C2F2A" stroke-width="2" stroke-linecap="round"/>',
    tick2: P('M39 12H20L17 17L21 22L17 27L20 32H39V26A4 4 0 0 1 39 18Z', '#F2C230', S) + '<path d="M25 18H33M26 23H33" stroke="#1C2F2A" stroke-width="2" stroke-linecap="round"/>',
    shovel: '<g transform="rotate(35 22 22)"><rect x="20" y="4" width="4" height="22" fill="#B98552"' + S + '/><rect x="15" y="1" width="14" height="5" rx="2" fill="#B98552"' + S + '/>' + P('M13 25H31V35Q22 46 13 35Z', '#9AA5B2', S) + '</g>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
