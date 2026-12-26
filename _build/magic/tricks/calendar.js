/* 달력 마술: 3×3 묶음 아홉 수의 합 = 가운데 수 × 9. 1일이 수요일인 31일 달 */
window.TRICK = function (a) {
  var at = 3, days = 31, end = false; a.guide('달력에서 아무 날이나 눌러요. 가로 3칸, 세로 3칸이 묶여요.');
  function day(r, c) { var d = r * 7 + c - at + 1; return d >= 1 && d <= days ? d : 0 }
  function ok(r, c) { return r >= 0 && c >= 0 && r < 3 && c < 5 && day(r, c) && day(r, c + 2) && day(r + 2, c) && day(r + 2, c + 2) }
  var h = '일월화수목금토'.split('').map(function (d) { return '<i>' + d + '</i>' }).join(''), g; for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) h += '<button type="button" data-r="' + r + '" data-c="' + c + '"' + (day(r, c) ? '' : ' disabled') + '>' + (day(r, c) || '') + '</button>';
  g = a.el('<div class="cl">' + h + '</div>'); a.box.appendChild(g);
  g.onclick = function (e) {
    var b = e.target.closest('button'); if (!b || end) return; end = true; var R = +b.dataset.r, C = +b.dataset.c, best = null, y, x;
    for (y = 0; y < 3; y++) for (x = 0; x < 5; x++) if (ok(y, x) && R >= y && R < y + 3 && C >= x && C < x + 3) { var q = Math.abs(y - R) + Math.abs(x - C); if (!best || q < best[0]) best = [q, y, x] }
    if (!best) { end = false; a.msg('그 날은 아홉 칸으로 묶을 수 없어요. 다른 날을 눌러 보세요.'); return } a.msg(''); y = best[1]; x = best[2]; var s = 0;
    g.querySelectorAll('button').forEach(function (k) { var i = +k.dataset.r, j = +k.dataset.c, on = i >= y && i < y + 3 && j >= x && j < x + 3; k.classList.toggle('in', on); if (on) s += day(i, j) });
    a.wrote('마술사는 벌써 답을 써서 봉했어요!'); a.ask('아홉 수를 모두 더하면', '', s, function () { a.ready(s, '', '마술사는 어떻게 바로 알았을까요?') });
  };
};
