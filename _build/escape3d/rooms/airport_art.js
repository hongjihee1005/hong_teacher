/* 공항 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#15304A" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round">';
    if (k === '비행기') return g + '<g transform="rotate(45)"><path d="M0-14Q3-11 3-6V-3L14 4V7L3 4V9L6 12V14L0 12.500L-6 14V12L-3 9V4L-14 7V4L-3-3V-6Q-3-11 0-14Z" fill="#6FA8E8" stroke="#1F4F8A" stroke-width="1.700"/></g></g>';
    if (k === '구름') return g + '<path d="M-9 8A6 6 0 0 1-9-3A7 7 0 0 1 3-7A6 6 0 0 1 11-1A5 5 0 0 1 10 8Z" fill="#E3F1FC" stroke="#4A7FAE" stroke-width="1.800"/></g>';
    var r = ''; for (var i = 0; i < 8; i++) r += '<path d="M0-10V-14" transform="rotate(' + i * 45 + ')" stroke="#C9761A" stroke-width="3" stroke-linecap="round"/>'; return g + r + '<circle r="7.500" fill="#FFC83D" stroke="#C9761A" stroke-width="1.800"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(비행기|구름|해)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#F7FBFF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
  var it = ART.item, IC = {
    bulb: function () { return '<path d="M22 5A12 12 0 0 1 29 27Q27 29 27 32H17Q17 29 15 27A12 12 0 0 1 22 5Z" fill="#FFE27A"' + S + '/><rect x="17" y="32" width="10" height="8" rx="2" fill="#9AA6B2"' + S + '/><path d="M19 27L20 18L22 21L24 18L25 27" fill="none" stroke="#C9761A" stroke-width="1.800"/>' },
    radio: function (c) { return '<path d="M15 14V4" stroke="#15304A" stroke-width="3.500" stroke-linecap="round"/><rect x="11" y="12" width="22" height="28" rx="4" fill="' + (c || '#E0863A') + '"' + S + '/><rect x="15" y="16" width="14" height="8" rx="1.500" fill="#DDF3E4"' + S + '/><path d="M16 29H28M16 33H28" stroke="#15304A" stroke-width="2"/>' } };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k](c) + '</svg>' : it(k, c) };
})();
