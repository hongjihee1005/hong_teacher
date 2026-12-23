/* 해적 항구 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#1C3348" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '닻') return g + '<path d="M0-8V12M-6-4H6M-12 3Q-11 12 0 12Q11 12 12 3" fill="none" stroke="#1F4E78" stroke-width="3.600"/><path d="M-15 6L-12 0L-8 5ZM15 6L12 0L8 5Z" fill="#1F4E78" stroke="#1F4E78" stroke-width="1"/><circle cy="-11" r="3" fill="none" stroke="#1F4E78" stroke-width="2.600"/></g>';
    if (k === '물통') return g + '<path d="M-9-12Q-13 0-9 12H9Q13 0 9-12Z" fill="#B87C48" stroke="#5A3417" stroke-width="1.800"/><path d="M-3-12Q-5 0-3 12M4-12Q6 0 4 12" fill="none" stroke="#5A3417" stroke-width="1.200"/><path d="M-10.500-6H10.500M-10.500 6H10.500" stroke="#6E7A88" stroke-width="3"/><path d="M0-4Q-4 1 0 4Q4 1 0-4Z" fill="#4FB4EE" stroke="#1F5E8A" stroke-width="1"/></g>';
    return g + '<path d="M-8-10H8L14-3L0 13L-14-3Z" fill="#5AD0B8" stroke="#13695A" stroke-width="1.800"/><path d="M-14-3H14M-8-10L-4-3L0 13L4-3L8-10M-4-3L0-10L4-3" fill="none" stroke="#13695A" stroke-width="1.300"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(닻|물통|보석)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FAFDFF"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
