/* 별 보는 밤 교실 3D판(2학년)에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#25284E" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', K = {
    달: '<path d="M4-14A14 14 0 1 0 13 6A11 11 0 0 1 4-14Z" fill="#FFD84A"' + S + '/>',
    별: '<path d="M0-14L4.100-4.500L14-3.700L6.500 2.800L8.800 13L0 7.500L-8.800 13L-6.500 2.800L-14-3.700L-4.100-4.500Z" fill="#FFC83D"' + S + '/>',
    토성: '<g transform="rotate(-18)"><ellipse rx="17" ry="5" fill="none" stroke="#25284E" stroke-width="5.500"/><ellipse rx="17" ry="5" fill="none" stroke="#B8A0F0" stroke-width="2.500"/><circle r="9.500" fill="#F0A860"' + S + '/><path d="M-8.500-4H8.500" stroke="#D07A38" stroke-width="2"/><path d="M-17 0A17 5 0 0 0 17 0" fill="none" stroke="#25284E" stroke-width="5.500"/><path d="M-17 0A17 5 0 0 0 17 0" fill="none" stroke="#B8A0F0" stroke-width="2.500"/></g>' };
  var scrap = A.scrap; A.scrap = function (w, h, p) { return K[p.t] ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/><g transform="translate(' + w / 2 + ' ' + h / 2 + ')">' + K[p.t] + '</g>' : scrap(w, h, p) };
})();
