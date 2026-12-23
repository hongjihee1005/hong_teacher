/* 공룡 연구소 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#17373A" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '뼈') return g + '<g transform="rotate(-28)"><path d="M-9-3.500A4.500 4.500 0 1 0-13 0A4.500 4.500 0 1 0-9 3.500H9A4.500 4.500 0 1 0 13 0A4.500 4.500 0 1 0 9-3.500Z" fill="#F6E9C6" stroke="#7A5A2A" stroke-width="1.800"/></g></g>';
    if (k === '화석') return g + '<circle r="13" fill="#D9A862" stroke="#7A4E1E" stroke-width="1.800"/><path d="M0 1A2 2 0 0 1 3 0A4 4 0 0 1-3 4A6 6 0 0 1-5-4A7.500 7.500 0 0 1 7-4A9 9 0 0 1 5 8" fill="none" stroke="#7A4E1E" stroke-width="2"/></g>';
    return g + '<path d="M0-14C7-14 11-2 11 4A11 10.500 0 0 1-11 4C-11-2-7-14 0-14Z" fill="#FFFDF4" stroke="#7A8A84" stroke-width="1.800"/><circle cx="-3.500" cy="-3" r="1.800" fill="#A9D8BE"/><circle cx="4" cy="2" r="2.200" fill="#A9D8BE"/><circle cx="-4" cy="7" r="1.600" fill="#A9D8BE"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(뼈|화석|알)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FBFDF8"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
