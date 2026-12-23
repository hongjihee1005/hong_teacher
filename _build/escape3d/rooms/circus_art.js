/* 서커스 3D판에만 있는 무늬·아이콘(ART에 더함). 물건 크게 보기는 3D 물건을 비추므로 따로 그리지 않음 */
(function () {
  var A = ART.A, S = ' stroke="#4A2320" stroke-width="2" stroke-linejoin="round"';
  function SG(k, x, y, s) { var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke-linejoin="round">';
    if (k === '모자') return g + '<path d="M-7 6L-9-11Q0-14 9-11L7 6Z" fill="#7A4FB8" stroke="#3E2170" stroke-width="1.700"/><path d="M-7.500 1L-7 6H7L7.500 1Z" fill="#F2C230"/><ellipse cy="7.500" rx="14" ry="4" fill="#7A4FB8" stroke="#3E2170" stroke-width="1.700"/></g>';
    if (k === '공') return g + '<circle r="12" fill="#F6F0E4" stroke="#8A2418" stroke-width="1.800"/><path d="M0-12Q-9 0 0 12Q9 0 0-12Z" fill="#E5534B"/><path d="M-10.500-6Q-6 0-10.500 6A12 12 0 0 1-10.500-6Z M10.500-6Q6 0 10.500 6A12 12 0 0 0 10.500-6Z" fill="#3B6FD6"/><circle r="12" fill="none" stroke="#8A2418" stroke-width="1.800"/></g>';
    var p = ''; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, r = i % 2 ? 6 : 14; p += (i ? 'L' : 'M') + (Math.sin(a) * r).toFixed(1) + ' ' + (-Math.cos(a) * r).toFixed(1) } return g + '<path d="' + p + 'Z" fill="#FFC83D" stroke="#C9761A" stroke-width="1.800"/></g>' }
  var scrap = A.scrap; A.scrap = function (w, h, p) { return /^(모자|공|별)$/.test(p.t) ? '<rect width="' + w + '" height="' + h + '" rx="4" fill="#FFF9F0"' + S + '/>' + SG(p.t, w / 2, h / 2, 1.05) : scrap(w, h, p) };
  var it = ART.item, IC = {
    rope: function (c) { c = c || '#E0A83A'; var o = ''; for (var i = 0; i < 4; i++) o += '<ellipse cx="22" cy="' + (17 + i * 5) + '" rx="13" ry="5" fill="none" stroke="#4A2320" stroke-width="6.500"/><ellipse cx="22" cy="' + (17 + i * 5) + '" rx="13" ry="5" fill="none" stroke="' + c + '" stroke-width="3.500"/>'; return o + '<circle cx="35" cy="8" r="4.500" fill="none" stroke="#8A929C" stroke-width="3"/>' } };
  ART.item = function (k, c) { return IC[k] ? '<svg viewBox="0 0 44 44" aria-hidden="true" class="es-iv">' + IC[k](c) + '</svg>' : it(k, c) };
})();
