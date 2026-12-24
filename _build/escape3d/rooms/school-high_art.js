/* 옥상 천문대 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#232450" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '공') return g + '<circle r="13" fill="#F0862E" stroke="#5A2A0A" stroke-width="1.800"/><path d="M-13 0H13M0-13V13M-9-9.500Q-2 0-9 9.500M9-9.500Q2 0 9 9.500" fill="none" stroke="#5A2A0A" stroke-width="1.600"/></g>';
    if (k === '깃발') return g + '<path d="M-9-14V14" stroke="#8A5A2B" stroke-width="2.600"/><path d="M-8-13Q0-16 5-12T14-12L11-5L14 2Q8 5 3 2T-8 2Z" fill="#4C7BE0" stroke="#1C3470" stroke-width="1.800"/><circle cx="-9" cy="-14" r="2" fill="#FFC83D"/></g>';
    return g + '<path d="M0-14L4.200-4.700L14-3.700L6.600 3L8.700 13L0 7.800L-8.700 13L-6.600 3L-14-3.700L-4.200-4.700Z" fill="#FFD23F" stroke="#A8691A" stroke-width="1.800"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(공|깃발|별)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FBFBFF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
