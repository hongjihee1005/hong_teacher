/* 밤 학교 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#1E2744" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round">';
    if (k === '달') return g + '<path d="M5-12A12 12 0 1 0 12 6A10 10 0 0 1 5-12Z" fill="#F7D774" stroke="#A97B12" stroke-width="1.800"/></g>';
    if (k === '별') { var p = ''; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, r = i % 2 ? 5.6 : 13; p += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (1 - Math.cos(a) * r).toFixed(1) } return g + '<path d="' + p + 'Z" fill="#7FB2F2" stroke="#2B4F9C" stroke-width="1.800"/></g>' }
    return g + '<circle cy="9" r="3.200" fill="#8A5A1E"/><path d="M-11 7Q-7 3-7-3Q-7-10 0-10Q7-10 7-3Q7 3 11 7Z" fill="#F2A93B" stroke="#8A5A1E" stroke-width="1.800"/><path d="M0-10V-13" stroke="#8A5A1E" stroke-width="2.500" stroke-linecap="round"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(달|별|종)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#EEF2FC"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.1) : scrap(w, h, p) };
  var it = ART.item, IC = { fuse: '<rect x="6" y="15" width="32" height="14" rx="4" fill="#FFE7A8"' + S + '/><rect x="6" y="15" width="8" height="14" rx="3" fill="#9AA6B2"' + S + '/><rect x="30" y="15" width="8" height="14" rx="3" fill="#9AA6B2"' + S + '/><path d="M14 22Q18 17 22 22T30 22" fill="none" stroke="#E5533B" stroke-width="2.500"/>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
