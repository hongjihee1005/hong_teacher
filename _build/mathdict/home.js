/* 차례: 색인표로 학년 고르기(주소 #g3) */
(function () {
  var R = document.getElementById('dic'), B = [].slice.call(R.querySelectorAll('.gt button'));
  function set(g, h) {
    if (g) R.dataset.g = g; else delete R.dataset.g;
    B.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.g === (g || '0') ? 'true' : 'false') });
    [].forEach.call(R.querySelectorAll('.pl li'), function (l) { l.hidden = !!g && l.dataset.g.indexOf(g) < 0 });
    [].forEach.call(R.querySelectorAll('p a'), function (a) { a.hidden = !!g && a.dataset.g !== g });
    if (h) history.replaceState(null, '', g ? '#g' + g : location.pathname + location.search);
  }
  B.forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.g === '0' ? '' : b.dataset.g, 1) }) });
  function from() { var m = /^#g([1-6])$/.exec(location.hash); set(m ? m[1] : '') }
  addEventListener('hashchange', from); from();
})();
