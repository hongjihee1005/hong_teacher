(function () {
  var R = document.getElementById('qs'), $ = function (i) { return document.getElementById(i) }, C = QL.COL;
  R.insertAdjacentHTML('afterbegin', QL.DEF);
  function draw() {
    R.dataset.b = QL.L.b; R.dataset.s = QL.L.s; $('qsS').innerHTML = QL.pickS(); $('qsB').innerHTML = QL.pickB();
    if (QL.L.s === 'air') $('qsV').innerHTML = '<i class="cl"></i><i class="cl"></i>' + [[C[0], 8, 30, 1], [C[1], 52, 4, .84], [C[3], 40, 56, .62]].map(function (b) { return '<span style="left:' + b[1] + '%;top:' + b[2] + '%;--z:' + b[3] + '">' + QL.balloon(b[0]) + '</span>' }).join('');
    else $('qsV').innerHTML = '<span>' + QL.jar(30, C, 11) + '</span><span>' + QL.jar(17, [C[1], C[4], C[5]], 11) + '</span>';
    [].forEach.call(R.querySelectorAll('.fm'), function (f, n) { if (QL.L.b === 'pic' && !f.firstChild) { var h = QL.img(f.dataset.i); for (var i = 0; i < 25; i++) h += '<u class="' + ([[0, 6, 7, 8, 12, 13, 18, 4], [1, 6, 7, 8, 12, 17, 3, 20], [2, 7, 12, 11, 6, 13, 24, 15]][n].indexOf(i) >= 0 ? 'x' : '') + '"></u>'; f.innerHTML = h } });
  }
  [].forEach.call(R.querySelectorAll('[data-b]'), function (a) { if (a === R) return; try { var s = JSON.parse(localStorage.getItem('hj-quiz-v1-' + a.dataset.b) || 'null'); if (s && (Object.keys(s.used || {}).length || (s.log || []).length)) a.insertAdjacentHTML('beforeend', '<small>하던 중</small>') } catch (e) {} });
  R.addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (b) { QL.set(b.dataset.k, b.dataset.w); draw() } });
  draw();
})();
