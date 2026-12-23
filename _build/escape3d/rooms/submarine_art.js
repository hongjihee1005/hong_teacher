/* 잠수함 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#12302F" stroke-width="2" stroke-linejoin="round"';
  function P(d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e || '') + '/>' }
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
    if (k === '조개') return g + P('M-4 10L-13-2Q-12-12 0-12Q12-12 13-2L4 10Z', '#F4A6B8', ' stroke="#A8485F" stroke-width="1.800" stroke-linejoin="round"') + '<path d="M0 9V-11M-2 9L-7-10M2 9L7-10M-3 9L-11-6M3 9L11-6" stroke="#A8485F" stroke-width="1.200"/></g>';
    if (k === '소라') return g + P('M-13 4Q-12-9 2-10Q12-10 12 0Q12 8 3 8Q-4 8-13 4Z', '#F0C27A', ' stroke="#8A5A1E" stroke-width="1.800" stroke-linejoin="round"') + '<path d="M9-1A5 5 0 1 0 3 4A3 3 0 1 0 1-1M-5-8Q-3 0-7 6M-10-3Q-9 2-11 4" fill="none" stroke="#8A5A1E" stroke-width="1.600" stroke-linecap="round"/></g>';
    var p = ''; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, r = i % 2 ? 6 : 13; p += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) } return g + P(p + 'Z', '#F2703A', ' stroke="#9A3512" stroke-width="3" stroke-linejoin="round"') + '<circle r="1.300" fill="#FFD9B8"/><circle cy="-6" r="1.100" fill="#FFD9B8"/><circle cx="5" cy="-2" r="1.100" fill="#FFD9B8"/><circle cx="-5" cy="-2" r="1.100" fill="#FFD9B8"/><circle cx="3.500" cy="5" r="1.100" fill="#FFD9B8"/><circle cx="-3.500" cy="5" r="1.100" fill="#FFD9B8"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(조개|소라|불가사리)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#E9F7F6"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.1) : scrap(w, h, p) };
  var it = ART.item, M = '#9AA6B2', W = '#B98552', IC = {
    rod: '<g transform="rotate(-35 22 22)"><rect x="4" y="18" width="36" height="8" rx="3" fill="' + M + '"' + S + '/><rect x="32" y="20" width="5" height="4" fill="#12302F"/></g>',
    knob: '<rect x="17" y="24" width="10" height="15" rx="3" fill="' + W + '"' + S + '/><circle cx="22" cy="17" r="11" fill="' + W + '"' + S + '/><circle cx="18" cy="13" r="3" fill="#fff" opacity=".5"/>',
    crank: P('M6 34H22V20H34', 'none', ' stroke="#12302F" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"') + P('M6 34H22V20H34', 'none', ' stroke="' + M + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"') + '<circle cx="35" cy="17" r="7" fill="' + W + '"' + S + '/>' };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k] + '</svg>' : it(k, c) };
})();
