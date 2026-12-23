/* 탐정 사무소 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#222B4A" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '고양이') return g + '<path d="M-12-2L-12-14L-5-9H5L12-14V-2Q13 12 0 12Q-13 12-12-2Z" fill="#F5A04A" stroke="#7A3F12" stroke-width="1.800"/><circle cx="-5" cy="-1" r="1.900" fill="#3A2010"/><circle cx="5" cy="-1" r="1.900" fill="#3A2010"/><path d="M-1.500 3H1.500L0 5ZM0 5Q-2 8-4 6M0 5Q2 8 4 6M-8 4L-15 3M-8 6L-14 8M8 4L15 3M8 6L14 8" fill="none" stroke="#3A2010" stroke-width="1.300"/></g>';
    if (k === '돋보기') return g + '<path d="M4 4L13 13" stroke="#8A5A2B" stroke-width="5"/><circle cx="-3" cy="-3" r="9.500" fill="#CDEBFA" stroke="#C98A1E" stroke-width="3"/><path d="M-8-4Q-7-8-3-8.500" fill="none" stroke="#fff" stroke-width="2"/></g>';
    return g + '<path d="M-8-13H8V-4Q8 5 0 5Q-8 5-8-4Z" fill="#FFC83D" stroke="#8A5A10" stroke-width="1.800"/><path d="M-8-10H-13Q-14-1-7 0M8-10H13Q14-1 7 0" fill="none" stroke="#8A5A10" stroke-width="2"/><path d="M-2 5H2V9H7V13H-7V9H-2Z" fill="#E0982A" stroke="#8A5A10" stroke-width="1.600"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(고양이|돋보기|트로피)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FBFAFF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
