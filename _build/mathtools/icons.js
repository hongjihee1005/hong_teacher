/* 교구 여덟 가지의 작은 그림(위 막대·메뉴) — 100×80 */
var MTI = (function () {
  var A = AR, C = A.C;
  return { base10: function () { return A.block('h', 6, 8, 5.4) + A.block('t', 22, 50, 5.4) + A.block('o', 8, 62, 7.5) + A.block('o', 88, 50, 7.5) }, fracbar: function () { return A.bar(5, 9, 90, 18, 2, 1, C.red) + A.bar(5, 31, 90, 18, 4, 3, C.blu) + A.bar(5, 53, 90, 18, 6, 2, C.grn) }, numline: function () { return A.ruler(3, 46, 94, 26, 0, 3, 1, function () { return ' ' }, { hops: [[0, 1], [1, 2], [2, 3]], top: 26 }).s }, geoboard: function () { return A.board(12, 3, 75, 4, [{ c: C.red, p: [[0, 1], [2, 0], [3, 3], [0, 2]] }]) }, pattern: function () { return A.piece('hex', 34, 40, 0, 25) + A.piece('trap', 74, 24, 0, 17) + A.piece('tri', 74, 60, 0, 25) }, angle: function () { return A.prot(48, 66, 42, 55, { pro: 1 }) }, clock: function () { return A.clock(50, 40, 37, 130) }, dice: function () { return A.die(36, 38, .62, -6, 5) + A.coin(77, 55, 18, '앞') } };
})();
document.querySelectorAll('[data-ic]').forEach(function (a) { a.insertAdjacentHTML('afterbegin', '<svg viewBox="0 0 100 80" aria-hidden="true">' + MTI[a.dataset.ic]() + '</svg>') });
