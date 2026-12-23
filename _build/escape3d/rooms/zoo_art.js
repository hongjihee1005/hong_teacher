/* 동물원 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#26402C" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round" stroke="#26402C" stroke-width="1.800">', e = '<circle cx="-4.500" cy="-2" r=".9" fill="#26402C"/><circle cx="4.500" cy="-2" r=".9" fill="#26402C"/>';
    if (k === '곰') return g + '<circle cx="-9" cy="-9" r="5" fill="#B87A48"/><circle cx="9" cy="-9" r="5" fill="#B87A48"/><circle r="12" fill="#B87A48"/><ellipse cy="5" rx="6" ry="4.500" fill="#F0D8B0"/>' + e + '<path d="M-1.500 3H1.500L0 4.500Z" fill="#26402C"/></g>';
    if (k === '토끼') return g + '<ellipse cx="-5" cy="-9" rx="3.200" ry="7" fill="#FFF"/><ellipse cx="5" cy="-9" rx="3.200" ry="7" fill="#FFF"/><circle cy="4" r="10" fill="#FFF"/><g transform="translate(0 5)">' + e + '</g><path d="M-1.500 6H1.500L0 7.500Z" fill="#F08AA0"/></g>';
    return g + '<circle r="13" fill="#3A445C"/><path d="M0-4C-3-9-10-6-9 1C-9 7-5 11 0 11C5 11 9 7 9 1C10-6 3-9 0-4Z" fill="#FFF"/>' + e + '<path d="M-3 2H3L0 6Z" fill="#FFA020"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(곰|토끼|펭귄)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
