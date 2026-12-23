/* 과자 가게 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#5A1C34" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '사탕') return g + '<path d="M-7 0L-16-7Q-13 0-16 7ZM7 0L16-7Q13 0 16 7Z" fill="#F48A9E" stroke="#8A1C34" stroke-width="1.800"/><circle r="8.500" fill="#E5534B" stroke="#8A1C34" stroke-width="1.800"/><path d="M-3-7Q3 0-3 7M3-7.500Q8 0 3 7.500" fill="none" stroke="#FFF" stroke-width="2"/></g>';
    if (k === '하트') return g + '<path d="M0 12C-19-1-12-14 0-6C12-14 19-1 0 12Z" fill="#F27A9A" stroke="#8A1C34" stroke-width="1.800"/></g>';
    return g + '<path d="M0-14L4.200-4.700L14-3.700L6.600 3L8.700 13L0 7.800L-8.700 13L-6.600 3L-14-3.700L-4.200-4.700Z" fill="#FFD23F" stroke="#A8691A" stroke-width="1.800"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(사탕|하트|별)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFBFC"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
