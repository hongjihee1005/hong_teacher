/* 사라진 숫자 맞히기: 수 − 각 자리 숫자의 합 = 9의 배수 */
window.TRICK = function (a) {
  a.pick('네 자리 수', 4, function (v) { return v.length < 4 || v[0] === '0' ? '네 자리 수를 써 주세요.' : '' }, function () { return 1000 + Math.floor(Math.random() * 9000) }, function (n) {
    var g = String(n).split(''), s = g.reduce(function (x, y) { return x + +y }, 0), t = String(n - s);
    a.ask('숫자를 모두 더하면', g.join(' + ') + ' =', s, function () { a.ask('처음 수에서 빼면', n + ' − ' + s + ' =', n - s, function () {
      a.guide('답에서 숨길 숫자 하나를 눌러요(0은 빼고). 마술사는 나머지 숫자만 봐요.');
      var d = a.el('<div class="dg">' + t.split('').map(function (x) { return '<button type="button"' + (x === '0' ? ' disabled class="z"' : '') + '>' + x + '</button>' }).join('') + '</div>'), end = false; a.box.appendChild(d); d.scrollIntoView({ block: 'nearest' });
      d.onclick = function (e) { var b = e.target.closest('button'); if (!b || end) return; end = true; var k = [].indexOf.call(d.children, b), rest = 0; t.split('').forEach(function (x, i) { if (i !== k) rest += +x; d.children[i].disabled = true }); b.textContent = '?'; b.classList.add('hd'); var m = 9 - rest % 9;
        a.wrote('마술사가 나머지 숫자만 보고 답을 써서 봉했어요!'); a.ready(m, '', '숨긴 숫자가 <b>' + t[k] + '</b>, 맞았어요!'); a.box.parentNode.querySelector('.go').addEventListener('click', function () { b.textContent = t[k] }, { once: true }) };
    }) });
  });
};
