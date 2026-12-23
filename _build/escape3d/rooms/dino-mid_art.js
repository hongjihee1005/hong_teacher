/* 화석 발굴장 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#2E1D14" stroke-width="2" stroke-linejoin="round"';
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function E(x, y, a, b, f, e) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (e || '') + '/>' }
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (k === '뼈') return g + '<g transform="rotate(-35)">' + P('M-7-2.4C-14-9-15 1-10.500 0C-15-1-14 9-7 2.400H7C14 9 15-1 10.500 0C15 1 14-9 7-2.400Z', '#F4E6C4', ' stroke="#8A6A3A" stroke-width="1.8" stroke-linejoin="round"') + '</g></g>';
    if (k === '발자국') return g + '<g fill="#8A4E2A"><ellipse cy="5" rx="5.500" ry="6"/><ellipse cy="-6" rx="2.300" ry="6"/><ellipse cx="-7" cy="-3" rx="2.200" ry="5.500" transform="rotate(-32 -7 -3)"/><ellipse cx="7" cy="-3" rx="2.200" ry="5.500" transform="rotate(32 7 -3)"/></g></g>';
    return g + P('M0 12C-10 6-10-5 0-13C10-5 10 6 0 12Z', '#5BA85A', ' stroke="#2C6A36" stroke-width="1.8"') + '<path d="M0 13V-9M0 6L-5 1M0 6L5 1M0 0L-4.500-5M0 0L4.500-5" stroke="#2C6A36" stroke-width="1.500" fill="none" stroke-linecap="round"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(뼈|발자국|잎)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFF6D8"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.1) : scrap(w, h, p) };
  var it = ART.item, IC = {
    bristle: P('M14 12H30L33 34Q22 40 11 34Z', '#E8C98A', S) + '<path d="M17 16L15 34M22 16V36M27 16L29 34" stroke="#A97F3C" stroke-width="1.500"/><rect x="13" y="7" width="18" height="8" rx="2" fill="#9AA5B2"' + S + '/>',
    brush: '<g transform="rotate(38 22 22)"><rect x="19" y="0" width="6" height="24" rx="3" fill="#B98552"' + S + '/><rect x="15" y="22" width="14" height="6" rx="1.500" fill="#9AA5B2"' + S + '/>' + P('M15 28H29L31 42Q22 46 13 42Z', '#E8C98A', S) + '</g>',
    bulb: '<circle cx="22" cy="17" r="12" fill="#FFE27A"' + S + '/><path d="M17 17l3 4 2-4 2 4 3-4" stroke="#B9791E" stroke-width="2" fill="none"/><rect x="16" y="28" width="12" height="9" rx="2" fill="#9AA5B2"' + S + '/><path d="M16 32h12" stroke="#2E1D14" stroke-width="1.500"/>',
    glove: P('M12 40V22L8 15Q7 11 11 11L16 18V8Q18 4 21 8V6Q24 3 27 7V9Q30 7 32 11V26L30 40Z', '#D9914A', S) + '<rect x="10" y="34" width="22" height="7" rx="2" fill="#8A4E2A"' + S + '/>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
