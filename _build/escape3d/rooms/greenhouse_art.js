/* 식물원 온실 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#1F3A26" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">';
    if (k === '물방울') return g + '<path d="M0-15Q11-1 11 5A11 10 0 0 1-11 5Q-11-1 0-15Z" fill="#4FB4EE" stroke="#1B5E94" stroke-width="1.800"/><path d="M-6 5Q-5 10 0 11" fill="none" stroke="#E4F6FF" stroke-width="2.200"/></g>';
    if (k === '선인장') return g + '<path d="M-5 9V-8Q-5-14 0-14Q5-14 5-8V0H8V-5Q8-8 11-8Q14-8 14-5V2Q14 6 10 6H5V9ZM-5 4H-10Q-14 4-14 0V-4Q-14-7-11-7Q-8-7-8-4V-2H-5" fill="#4FAE62" stroke="#1E5E32" stroke-width="1.800"/><path d="M-8 9H8L6 15H-6Z" fill="#D9785A" stroke="#7A3418" stroke-width="1.800"/><circle cy="-14" r="2.600" fill="#F78FB0" stroke="#A03A60" stroke-width="1.200"/></g>';
    return g + '<path d="M0-14Q10-2 8 6Q5 14 0 14Q-5 14-8 6Q-10-2 0-14Z" fill="#F4EAD0" stroke="#3A2A1C" stroke-width="1.800"/><path d="M0-9V12M-4-2Q-5 5-3 11M4-2Q5 5 3 11" fill="none" stroke="#3A2A1C" stroke-width="1.900"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(물방울|선인장|씨앗)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#F7FFF4"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
