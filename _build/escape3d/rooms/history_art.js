/* 시간의 박물관 3D(역사)에만 있는 무늬와 가방 그림(ART에 더함) */
(function () {
  var A = ART.A, S = ' stroke="#3A2416" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"', P = function (d, f, e) { return '<path d="' + d + '" fill="' + f + '"' + (e == null ? S : e) + '/>' }, K = {
    토기: P('M-13-14H13C12 0 6 12 0 15C-6 12-12 0-13-14Z', '#C08A58') + P('M-11-6L-7-3L-3-6L1-3L5-6L10-3M-9 1L-5 4L-1 1L3 4L8 1', 'none', ' stroke="#6A3F20" stroke-width="1.600"'),
    칠지도: P('M-2 15V-8L0-15L2-8V15Z', '#8A94A4') + P('M2 9C9 9 10 5 10 0M2 1C8 1 9-3 9-8M-2 5C-9 5-10 1-10-4M-2-3C-8-3-9-7-9-11', 'none', ' stroke="#3A2416" stroke-width="3" stroke-linecap="round"'),
    청자: P('M-4-15H4L3-11C14-8 11 2 7 8V15H-7V8C-11 2-14-8-3-11Z', '#7FB59C') + '<circle cy="-1" r="4.500" fill="none" stroke="#FBF6EA" stroke-width="2"/>',
    측우기: P('M-6-15H6V6H-6Z', '#5A626C') + P('M-13 6H13V15H-13Z', '#A8A294') + P('M-6-9H6M-6-1H6', 'none'),
    거북선: P('M-14 4H10L7 12H-10Z', '#7A4E2C') + P('M-13 4C-10-9 6-9 9 4Z', '#4A5648') + P('M9 3C11-2 10-7 13-9L16-6L13-3', '#4A5648') + P('M-6-6V-10M-2-7V-11M3-6V-10', 'none') };
  var scrap = A.scrap; A.scrap = function (w, h, p) { return K[p.t] ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFFDF6"' + S + '/><g transform="translate(' + w / 2 + ' ' + h / 2 + ')">' + K[p.t] + '</g>' : scrap(w, h, p) };
  var flame = P('M22 6C26 14 34 18 32 28C31 36 26 39 22 39C16 39 12 35 12 28C12 22 16 21 17 15C20 17 21 12 22 6Z', '#F0702A') + P('M22 22C25 26 28 28 27 33C26 36 24 37 22 37C19 37 17 35 17 32C17 28 21 27 22 22Z', '#FFD23F', '');
  var it = ART.item, IC = {
    hgrass: function (c) { return P('M22 40C18 28 14 18 8 10M22 40C20 26 19 16 16 6M22 40C23 26 24 16 27 5M22 40C26 28 30 18 37 10', 'none', ' stroke="' + c + '" stroke-width="4" stroke-linecap="round"') + P('M15 28H29V34H15Z', '#8A5A2C') },
    hflint: function (c) { return P('M5 24L12 13L22 15L23 27L13 33Z', c) + P('M24 30L28 18L38 17L41 28L33 36Z', '#B8A98C') + P('M20 6L22 11M28 5L26 11M15 7L18 11', 'none', ' stroke="#F0902A" stroke-width="2.500" stroke-linecap="round"') },
    hfire: function () { return flame },
    hstone: function (c) { return P('M7 27L12 12L26 8L38 17L36 33L20 38Z', c) + P('M15 20H29M16 27H27', 'none') },
    hstick: function (c) { return P('M9 37L33 11', 'none', ' stroke="#3A2416" stroke-width="8" stroke-linecap="round"') + P('M9 37L33 11', 'none', ' stroke="' + c + '" stroke-width="5" stroke-linecap="round"') + '<circle cx="34" cy="10" r="6" fill="#C8402F"' + S + '/>' },
    hgok: function (c) { return P('M26 7C36 8 38 20 32 28C27 35 18 38 10 36C17 33 20 29 20 25C14 22 15 8 26 7Z', c) + '<circle cx="26" cy="15" r="3" fill="#FFFDF6"' + S + '/>' },
    hink: function () { return P('M7 20H37C36 32 30 37 22 37C14 37 8 32 7 20Z', '#7FB59C') + '<ellipse cx="22" cy="20" rx="15" ry="5" fill="#1A1A20"' + S + '/>' + P('M27 18L37 5', 'none', ' stroke="#8A5A34" stroke-width="4" stroke-linecap="round"') },
    hball: function (c) { return '<circle cx="22" cy="22" r="14" fill="' + c + '"' + S + '/><circle cx="17" cy="16" r="4" fill="#FFFFFF" opacity=".8"/>' },
    hlamp: function (c, on) { return P('M16 7C16 2 28 2 28 7', 'none') + P('M11 8H33V13H11Z', c) + P('M13 13H31V33H13Z', on ? '#FFC84A' : '#FFF4D8') + P('M19 13V33M25 13V33', 'none', ' stroke="#7A2E22" stroke-width="1.800"') + P('M11 33H33V38H11Z', c) },
    hlampon: function () { return '<circle cx="22" cy="23" r="20" fill="#FFE08A" opacity=".7"/>' + IC.hlamp('#B8503A', 1) },
    hcandle: function (c) { return P('M16 17H28V39H16Z', c) + P('M22 17V13', 'none') + P('M22 3C25 7 25 11 22 12C19 11 19 7 22 3Z', '#F0902A') } };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k](c) + '</svg>' : it(k, c) };
})();
