/* 관람차 놀이공원 3D판에만 있는 무늬(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#37204F" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round" stroke-linecap="round">', i, r = '';
    if (k === '유령') return g + '<path d="M-11 12V-2Q-11-13 0-13Q11-13 11-2V12L7 8L3.500 12L0 8L-3.500 12L-7 8Z" fill="#F4F0FF" stroke="#5A3A8A" stroke-width="1.800"/><circle cx="-4" cy="-3" r="1.900" fill="#37204F"/><circle cx="4" cy="-3" r="1.900" fill="#37204F"/><path d="M-3 2Q0 5 3 2" fill="none" stroke="#37204F" stroke-width="1.500"/><circle cx="-7" cy="1" r="1.500" fill="#F6A0B8"/><circle cx="7" cy="1" r="1.500" fill="#F6A0B8"/></g>';
    if (k === '북') return g + '<path d="M-12-5V6Q0 14 12 6V-5Z" fill="#E5534B" stroke="#6E1A1A" stroke-width="1.800"/><path d="M-12-3L-7 9L-2-1L3 10L8 0L12 6" fill="none" stroke="#FFE27A" stroke-width="1.500"/><ellipse cy="-5" rx="12" ry="5" fill="#FFF6E0" stroke="#6E1A1A" stroke-width="1.800"/><path d="M-3-6L-11-14M3-6L11-14" stroke="#8A5A2B" stroke-width="2"/></g>';
    for (i = 0; i < 8; i++) { var a = i * Math.PI / 4, X = Math.cos(a) * 11, Y = Math.sin(a) * 11 - 1; r += '<path d="M0-1L' + X.toFixed(1) + ' ' + Y.toFixed(1) + '" stroke="#7E45C8" stroke-width="1"/><circle cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="2.600" fill="' + ['#E5534B', '#F2C230', '#3B6FD6', '#3DA35D'][i % 4] + '" stroke="#37204F" stroke-width=".8"/>' }
    return g + '<path d="M0-1L-7 14H7Z" fill="none" stroke="#5A3A8A" stroke-width="1.800"/><circle cy="-1" r="11" fill="none" stroke="#7E45C8" stroke-width="1.800"/>' + r + '<circle cy="-1" r="2.400" fill="#FFD76A" stroke="#37204F"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(유령|북|관람차)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="' + (p.t === '유령' ? '#CDB8EE' : '#FDFAFF') + '"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
})();
