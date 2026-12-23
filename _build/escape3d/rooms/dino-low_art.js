/* 공룡 전시실 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#25401A" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round" stroke="#25401A" stroke-width="1.800">';
    if (k === '뼈') return g + '<g transform="rotate(-35)"><path d="M-8-2.500H8A3.800 3.800 0 1 1 13 0A3.800 3.800 0 1 1 8 2.500H-8A3.800 3.800 0 1 1-13 0A3.800 3.800 0 1 1-8-2.500Z" fill="#F6E8C4"/></g></g>';
    if (k === '알') return g + '<path d="M0-14C7-14 11-3 11 3A11 11 0 0 1-11 3C-11-3-7-14 0-14Z" fill="#8FCF7A"/><g fill="#FFF" stroke="none"><circle cx="-4" cy="-3" r="2.200"/><circle cx="4" cy="1" r="2.600"/><circle cx="-3" cy="7" r="2"/><circle cx="2" cy="-8" r="1.500"/></g></g>';
    return g + '<path d="M0 13C-7 13-7 5-4 2C-7 1-12-4-11-8C-8-9-4-5-3-2C-4-6-3-12 0-14C3-12 4-6 3-2C4-5 8-9 11-8C12-4 7 1 4 2C7 5 7 13 0 13Z" fill="#D98A4A"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(뼈|알|발자국)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
