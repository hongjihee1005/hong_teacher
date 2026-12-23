/* 수학 박물관 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#33224A" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '왕관') return g + '<path d="M-13 9L-14-7L-6 0L0-12L6 0L14-7L13 9Z" fill="#FFC83D" stroke="#A8691A" stroke-width="1.800"/><path d="M-13 5H13" stroke="#A8691A" stroke-width="1.800"/><circle cy="-12" r="2" fill="#E5534B"/><circle cx="-14" cy="-7" r="1.800" fill="#3B6FD6"/><circle cx="14" cy="-7" r="1.800" fill="#3B6FD6"/></g>';
    if (k === '조개') return g + '<path d="M0 12Q-6 11-7 8Q-16-2-9-9Q0-16 9-9Q16-2 7 8Q6 11 0 12Z" fill="#F7A55E" stroke="#9A4F18" stroke-width="1.800"/><path d="M0 10V-12M-2 9L-7-9M2 9L7-9M-4 9L-12-2M4 9L12-2" fill="none" stroke="#9A4F18" stroke-width="1.300"/></g>';
    return g + '<path d="M-8-10H8L14-3L0 13L-14-3Z" fill="#B58AF0" stroke="#4F2C91" stroke-width="1.800"/><path d="M-14-3H14M-8-10L-4-3L0 13L4-3L8-10M-4-3L0-10L4-3" fill="none" stroke="#4F2C91" stroke-width="1.300"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(왕관|조개|보석)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FCF8FF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
