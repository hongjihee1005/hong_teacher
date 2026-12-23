/* 과학실 3D판에만 있는 무늬(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#173A33" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '플라스크') return g + '<path d="M-3.500-13V-4L-11 9Q-12 13-8 13H8Q12 13 11 9L3.500-4V-13Z" fill="#EAF6FF" stroke="#2A5F8F" stroke-width="1.800"/><path d="M-7 3L-10.300 9.500Q-10.800 12-8 12H8Q10.800 12 10.300 9.500L7 3Z" fill="#E5534B"/><path d="M-5.500-13H5.500" stroke="#2A5F8F" stroke-width="2.600"/><circle cx="-2" cy="7.500" r="1.500" fill="#FFD8D4"/><circle cx="3" cy="9" r="1" fill="#FFD8D4"/></g>';
    if (k === '나뭇잎') return g + '<path d="M-11 11Q-15-9 12-12Q13 13-11 11Z" fill="#4DB06A" stroke="#1F6B3A" stroke-width="1.800"/><path d="M-13 13Q-2 2 7-7M-5 5V-3M-1 1.500H7" fill="none" stroke="#1F6B3A" stroke-width="1.500"/></g>';
    return g + '<path d="M-11-11V1A11 11 0 0 0 11 1V-11H4.500V1A4.500 4.500 0 0 1-4.500 1V-11Z" fill="#E5534B" stroke="#7E211C" stroke-width="1.800"/><path d="M-11-11H-4.500V-5.500H-11Z M4.500-11H11V-5.500H4.500Z" fill="#E4EAF2" stroke="#7E211C" stroke-width="1.800"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(플라스크|나뭇잎|자석)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#F6FFFB"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
