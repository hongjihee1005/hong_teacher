/* 꼬마 해적선 3D판(2학년)에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#1E3448" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', K = {
    닻: '<circle cy="-10" r="3.500" fill="none"' + S + '/><path d="M0-6.500V11M-7-2H7M-12 3C-11 10-5 13 0 12C5 13 11 10 12 3" fill="none" stroke="#2F6A9A" stroke-width="4" stroke-linecap="round"/>',
    보석: '<path d="M-13-4L-7-12H7L13-4L0 13Z" fill="#F0506E"' + S + '/><path d="M-13-4H13M-7-12L-4-4L0 13L4-4L7-12" fill="none"' + S + '/>',
    모자: '<path d="M-17 8C-15-2-8-2-6-7C-3-13 3-13 6-7C8-2 15-2 17 8C8 4-8 4-17 8Z" fill="#2A3048"' + S + '/><path d="M-14 7C-6 3 6 3 14 7" fill="none" stroke="#FFC83D" stroke-width="2.500"/><circle cy="-3" r="3" fill="#FFF"/>' };
  var scrap = A.scrap; A.scrap = function (w, h, p) { return K[p.t] ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/><g transform="translate(' + w / 2 + ' ' + h / 2 + ')">' + K[p.t] + '</g>' : scrap(w, h, p) };
})();
