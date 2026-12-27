/* 생각한 수 맞히기 카드 (1~31, 다섯 장 = 2진법) */
window.TRICK = function (a) {
  var K = [1, 2, 4, 8, 16], on = {}, end = false; a.guide('1부터 31까지의 수 하나를 마음속으로 정해요. 그 수가 있는 카드를 <b>모두</b> 눌러요.');
  var c = a.el('<div class="cs">' + K.map(function (k) { var h = ''; for (var n = 1; n <= 31; n++) if (n & k) h += '<span>' + n + '</span>'; return '<button type="button" aria-pressed="false" data-k="' + k + '">' + h + '</button>' }).join('') + '</div>'); a.box.appendChild(c);
  c.onclick = function (e) { var b = e.target.closest('button'); if (!b || end) return; var k = b.dataset.k, s = 0; on[k] = !on[k]; b.setAttribute('aria-pressed', String(on[k])); for (var i in on) if (on[i]) s += +i; if (s) a.ready(s, '', '마음속으로 정한 수가 <b>' + s + '</b>, 맞나요?') };
  a.box.parentNode.querySelector('.go').addEventListener('click', function () { end = true }, { once: true });
};
