/* 캠핑장 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#2B3A1E" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round" stroke="#2B3A1E" stroke-width="1.800">';
    if (k === '텐트') return g + '<path d="M0-12L15 11H-15Z" fill="#F08A2C"/><path d="M0-12L5 11H-5Z" fill="#FFE9B8"/></g>';
    if (k === '불') return g + '<path d="M0-14C2-7 10-4 9 4C8 10 4 12 0 12C-4 12-9 10-9 4C-9 0-6-2-5-6C-3-4-2-3-2-1C0-4 1-8 0-14Z" fill="#F2632A"/><path d="M0 0C2 3 5 5 4 8C3 11 1 12 0 12C-2 12-4 10-4 8C-4 5-1 4 0 0Z" fill="#FFD23F"/></g>';
    return g + '<path d="M0-13C7-10 11-2 10 5C8 12 3 13 0 13C-3 13-8 12-10 5C-11-2-7-10 0-13Z" fill="#A8683A"/><path d="M-6-7Q0-2 6-7M-9 0Q-4 5 0 0Q4 5 9 0M-9 7Q-4 12 0 7Q4 12 9 7" fill="none"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(텐트|불|솔방울)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
