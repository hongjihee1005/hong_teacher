/* 놀이공원 3D판(2학년)에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#3A2450" stroke-width="2" stroke-linejoin="round"', K = { 별: ['M0-14L4.100-4.500L14-3.700L6.500 2.800L8.800 13L0 7.500L-8.800 13L-6.500 2.800L-14-3.700L-4.100-4.500Z', '#FFC83D'], 하트: ['M0 12C-16 1-14-12-6-12C-2-12 0-9 0-7C0-9 2-12 6-12C14-12 16 1 0 12Z', '#F0506E'], 왕관: ['M-13 10L-14-7L-6 0L0-12L6 0L14-7L13 10Z', '#FFB020'] };
  var scrap = A.scrap; A.scrap = function (w, h, p) { return K[p.t] ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/><path transform="translate(' + w / 2 + ' ' + h / 2 + ')" d="' + K[p.t][0] + '" fill="' + K[p.t][1] + '"' + S + '/>' : scrap(w, h, p) };
})();
