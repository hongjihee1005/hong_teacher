/* 예언의 마방진: 덧셈표로 만든 4×4 판에서 줄마다 하나씩 고르면 합이 언제나 같음 */
(function () {
  var R, C, sel = [];
  function sh(x) { for (var i = x.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = x[i]; x[i] = x[j]; x[j] = t } return x }
  window.TRICK = function (a) {
    R = sh([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); C = sh([2, 4, 5, 6, 7, 9, 11, 12]).slice(0, 4); sel = []; var P = R.concat(C).reduce(function (x, y) { return x + y }, 0);
    var p = a.guide('마음에 드는 수를 하나 골라요. 그 가로줄과 세로줄은 지워져요. <b>네 번</b> 골라요.'), g = a.el('<div class="gd"></div>'); a.box.appendChild(g);
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) g.insertAdjacentHTML('beforeend', '<button type="button" data-r="' + r + '" data-c="' + c + '">' + (R[r] + C[c]) + '</button>');
    g.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || b.disabled) return; var r = +b.dataset.r, c = +b.dataset.c; sel.push([r, c]); b.classList.add('se'); b.disabled = true;
      g.querySelectorAll('button:not(.se)').forEach(function (k) { if (+k.dataset.r === r || +k.dataset.c === c) { k.classList.add('x'); k.disabled = true } });
      if (sel.length === 4) { p.remove(); a.ask('고른 네 수를 더하면', sel.map(function (q) { return R[q[0]] + C[q[1]] }).join(' + ') + ' =', P, function () { a.ready(P, '', '다른 수를 골라도 언제나 <b>' + P + '</b>일까요?') }) }
    };
  };
  window.SECRET = function (v) {   // 방금 고른 판을 덧셈표로
    var h = '<span></span>' + C.map(function (c) { return '<span class="h">' + c + '</span>' }).join(''); for (var r = 0; r < 4; r++) { h += '<span class="h">' + R[r] + '</span>'; for (var c = 0; c < 4; c++) h += '<span' + (sel.some(function (q) { return q[0] === r && q[1] === c }) ? ' class="se"' : '') + '>' + (R[r] + C[c]) + '</span>' }
    v.innerHTML = '<p>방금 한 판의 비밀이에요. 색이 있는 여덟 수를 모두 더해 보세요.</p><div class="t4" style="margin-top:12px">' + h + '</div>'; v.querySelector('.t4').firstChild.style.background = 'none';
  };
})();
