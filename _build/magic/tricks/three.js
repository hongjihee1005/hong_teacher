/* 언제나 3이 되는 마술 */
window.TRICK = function (a) {
  a.pick('좋아하는 수', 3, function (v) { return +v >= 1 && +v <= 100 ? '' : '1부터 100까지의 수를 써 주세요.' }, function () { return 2 + Math.floor(Math.random() * 40) }, function (n) {
    a.ask('2를 곱해요', n + ' × 2 =', n * 2, function () { a.ask('6을 더해요', n * 2 + ' + 6 =', n * 2 + 6, function () { a.ask('2로 나눠요', n * 2 + 6 + ' ÷ 2 =', n + 3, function () { a.ask('처음 수를 빼요', n + 3 + ' − ' + n + ' =', 3, function () { a.ready('3', '', '다른 수로 시작하면 답이 달라질까요?') }) }) }) });
  });
};
window.SECRET = function (v) {   // □를 상자로, 낱개를 동그라미로
  var U = '<u></u>', S = function (n) { return new Array(n + 1).join('<s></s>') };
  v.innerHTML = '<div class="b3"><span>처음 수</span><div>' + U + '</div><span>2를 곱하면</span><div>' + U + U + '</div><span>6을 더하면</span><div>' + U + U + '<em></em>' + S(6) + '</div><span>2로 나누면</span><div>' + U + '<em></em>' + S(3) + '</div><span>처음 수를 빼면</span><div>' + S(3) + '</div></div>';
};
