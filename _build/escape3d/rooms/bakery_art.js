/* 빵집 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#4A2A14" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '빵') return g + '<path d="M-15 8Q-18-9 0-10Q18-9 15 8Q0 13-15 8Z" fill="#E09A4A" stroke="#8A4A18" stroke-width="1.800"/><path d="M-9-3L-5-7M-2-4L2-8M5-3L9-7" stroke="#FFE3B0" stroke-width="2.200"/></g>';
    if (k === '쿠키') return g + '<circle r="13" fill="#E0B070" stroke="#8A5A28" stroke-width="1.800"/><g fill="#5A3018"><circle cx="-5" cy="-5" r="2.300"/><circle cx="5" cy="-6" r="2"/><circle cx="7" cy="3" r="2.300"/><circle cx="-2" cy="3" r="2.300"/><circle cx="-8" cy="4" r="1.800"/><circle cx="2" cy="9" r="1.900"/></g></g>';
    return g + '<path d="M-10-7H10Q13-4 13 0V9Q13 13 9 13H-9Q-13 13-13 9V0Q-13-4-10-7Z" fill="#E5344B" stroke="#7A1828" stroke-width="1.800"/><rect x="-11" y="-13" width="22" height="6" rx="1.500" fill="#FFF3DC" stroke="#7A1828" stroke-width="1.800"/><rect x="-8" y="-1" width="16" height="9" rx="1.500" fill="#FFF3DC"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(빵|쿠키|잼)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFAF0"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
