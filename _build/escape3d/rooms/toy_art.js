/* 장난감 공장 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#1F3558" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round" stroke="#1F3558" stroke-width="1.800">';
    if (k === '공') return g + '<circle r="13" fill="#FFF"/><path d="M0-13A13 13 0 0 1 11-6.500Q4-4 0 0Z" fill="#E5534B"/><path d="M11 6.500A13 13 0 0 1 0 13Q-1 6 0 0Z" fill="#3B8FE0"/><path d="M-11 6.500A13 13 0 0 1-11-6.500Q-4-4 0 0Q-6 3-11 6.500Z" fill="#FFC83D"/></g>';
    if (k === '곰') return g + '<circle cx="-9" cy="-9" r="5" fill="#B87A48"/><circle cx="9" cy="-9" r="5" fill="#B87A48"/><circle r="12" fill="#B87A48"/><ellipse cy="4.500" rx="6" ry="4.500" fill="#F0D8B0"/><circle cx="-4.500" cy="-3" r=".8" fill="#1F3558"/><circle cx="4.500" cy="-3" r=".8" fill="#1F3558"/><path d="M-1.500 2.500H1.500L0 4Z" fill="#1F3558"/></g>';
    return g + '<path d="M-12-6L0-13L12-6V7L0 14L-12 7Z" fill="#3B8FE0"/><path d="M-12-6L0 1L12-6L0-13Z" fill="#8CC4F5"/><path d="M0 1V14" fill="none"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(공|곰|블록)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
