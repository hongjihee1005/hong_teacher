/* 마법의 수 1089: 세 자리 수 → 거꾸로 쓴 수와 빼기 → 또 거꾸로 써서 더하기 */
window.TRICK = function (a) {
  function rev(n) { return ('00' + n).slice(-3).split('').reverse().join('') }
  a.pick('세 자리 수', 3, function (v) { return v.length < 3 || v[0] === '0' ? '세 자리 수를 써 주세요.' : Math.abs(v[0] - v[2]) < 2 ? '첫째 숫자와 셋째 숫자가 2 이상 차이 나야 해요. 다른 수를 써 보세요.' : '' }, function () { var x, y; do { x = 1 + Math.floor(Math.random() * 9); y = Math.floor(Math.random() * 10) } while (Math.abs(x - y) < 2); return '' + x + Math.floor(Math.random() * 10) + y }, function (n) {
    var r = rev(n), b = Math.max(n, +r), s = Math.min(n, +r), d = b - s, e = rev(d); a.row('거꾸로 쓴 수', r);
    a.ask('큰 수에서 작은 수 빼기', b + ' − ' + s + ' =', d, function () { a.row('그 답을 거꾸로 쓰면', e); a.ask('두 수를 더하면', d + ' + ' + (+e) + ' =', 1089, function () { a.ready('1089', '', '어떤 수로 시작해도 <b>1089</b>일까요?') }) });
  });
};
