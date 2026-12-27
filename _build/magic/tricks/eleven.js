/* 11 곱하기 번개 계산: ab × 11 = a (a+b) b, 받아올림 */
window.TRICK = function (a) {
  a.pick('두 자리 수', 2, function (v) { return v.length < 2 || v[0] === '0' ? '두 자리 수를 써 주세요.' : '' }, function () { return 12 + Math.floor(Math.random() * 87) }, function (n) {
    a.wrote('마술사는 벌써 11을 곱한 답을 써서 봉했어요!'); a.guide('종이에 세로셈으로 계산해 보세요. 마술사보다 빠를 수 있을까요?'); a.ask('11을 곱하면', n + ' × 11 =', n * 11, function () { a.ready(n * 11, '', '어떻게 이렇게 빨리 계산했을까요?') });
  });
};
window.SECRET = function (v, a) {   // 비밀을 써서 번개처럼 연습
  var n, ok = 0; function nq() {
    n = 12 + Math.floor(Math.random() * 87); var x = Math.floor(n / 10), y = n % 10, m = x + y; v.innerHTML = '<p class="c">비밀을 써서 번개처럼 풀어 봐요' + (ok ? ' · <b>' + ok + '문제</b> 맞혔어요' : '') + '</p>';
    a.ask('', n + ' × 11 =', n * 11, function (bad) { if (!bad) ok++; v.insertAdjacentHTML('beforeend', '<div class="b11">' + x + '<span>' + x + ' + ' + y + ' = ' + m + '</span>' + y + '</div>' + (m > 9 ? '<p class="c">가운데가 10이거나 10보다 크면 앞자리에 1을 더해요.</p>' : '') + '<p class="c"><button type="button" class="go">한 문제 더</button></p>'); v.querySelector('.go').onclick = nq }, v);
  } nq();
};
