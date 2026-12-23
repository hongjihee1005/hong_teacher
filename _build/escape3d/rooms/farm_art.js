/* 농장 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#4A2E16" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round" stroke="#4A2E16" stroke-width="1.800">';
    if (k === '달걀') return g + '<path d="M0-14C7-14 11-3 11 3A11 11 0 0 1-11 3C-11-3-7-14 0-14Z" fill="#F3D3A8"/><path d="M-5-3Q-3-8 0-9" fill="none" stroke="#FFF"/></g>';
    if (k === '우유') return g + '<path d="M-4-14H4V-8C4-5 8-4 8 1V11Q8 13 6 13H-6Q-8 13-8 11V1C-8-4-4-5-4-8Z" fill="#FFF"/><path d="M-8 1H8V8H-8Z" fill="#5AA9E6"/><path d="M-5-14H5" stroke-width="3.500"/></g>';
    return g + '<path d="M0-7C-4-11-12-9-12-1C-12 6-6 13-2 13C-1 13 1 13 2 13C6 13 12 6 12-1C12-9 4-11 0-7Z" fill="#E0382F"/><path d="M0-7Q0-11 2-14" fill="none"/><path d="M2-11Q7-15 10-12Q6-8 2-11Z" fill="#5CB85A"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(달걀|우유|사과)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
