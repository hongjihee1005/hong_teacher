/* 세계시민 책: 책 펼치기 · 읽었어요(이 기기 hj-gcedbooks-v1) · 첫 화면 찾기 · 활동지와 기록표 인쇄 (자료 window.RD — build.py) */
(function () {
  var D = window.RD, doc = document, $ = function (i) { return doc.getElementById(i) }, all = function (q) { return [].slice.call(doc.querySelectorAll(q)) };
  var KEY = 'hj-gcedbooks-v1', store = {};
  function get() { try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) { store = {} } if (!store.read) store.read = {} }
  get();
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  var B = {}, L = D.all || [];
  if (D.bands) Object.keys(D.bands).forEach(function (k) { D.bands[k].books.forEach(function (b) { b.g = D.bands[k].g; L.push(b) }) });
  L.forEach(function (b) { B[b.id] = b });
  var els = all('.bk'), seen = L, cur = null;
  function marks() { els.forEach(function (e) { e.classList.toggle('on', !!store.read[e.getAttribute('data-i')]) }) }
  marks();
  /* 책 펼치기 */
  var dg = $('rbDg');
  function el(b) { return doc.querySelector('.bk[data-i="' + b.id + '"]').firstElementChild }
  function show(b) {
    cur = b; var i = seen.indexOf(b), c = el(b), on = !!store.read[b.id];
    var src = b.recs.concat((b.made || []).map(function (x) { return { org: x.org, detail: '함께 만든 곳, ' + x.detail, url: x.url } }), [{ org: '책 정보', detail: b.src.detail, url: b.src.url }]);
    $('rbDi').innerHTML = '<div class="lf" style="' + c.getAttribute('style') + '"><span class="' + c.className + '">' + c.innerHTML + '</span><small>실제 표지와 달라요</small></div>' +
      '<div class="rt" tabindex="-1"><p class="k">' + esc(b.g) + ' ' + esc(b.kind) + (b.topic && D.all ? ', ' + esc(b.topic) : '') + '</p><h2 id="rbDt">' + esc(b.title) + '</h2><p class="by">' + esc(b.author) + ' · ' + esc(b.publisher) + ' · ' + b.year + '년' + (b.orig_year ? '(원서 ' + b.orig_year + '년)' : '') + '</p>' +
      '<p class="ds">' + esc(b.desc) + '</p><p class="ask"><b>함께 이야기해요</b>' + esc(b.ask) + '</p><p class="lk"><b>주제와 이어지는 점</b>' + esc(b.fit) + '</p>' + (b.famous ? '<p class="lk"><b>널리 알려진 책</b>' + esc(b.famous) + '</p>' : '') +
      '<details><summary>' + (b.recs.length ? b.recs.length + '곳에서 추천했어요' : '책 정보를 확인한 곳') + '</summary><ul>' + src.map(function (r) { return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.org) + '</a><span>' + esc(r.detail) + '</span></li>' }).join('') + '</ul></details>' +
      '<button type="button" class="rd" aria-pressed="' + on + '">{i:check}<span>' + (on ? '읽은 책이에요' : '읽었어요') + '</span></button></div>';
    $('rbDp').disabled = i <= 0; $('rbDn').disabled = i >= seen.length - 1;
  }
  els.forEach(function (e) { e.firstElementChild.addEventListener('click', function () { show(B[e.getAttribute('data-i')]); if (dg.showModal) dg.showModal(); else dg.setAttribute('open', ''); dg.querySelector('.rt').focus({ preventScroll: true }) }) });
  $('rbDi').addEventListener('click', function (e) {
    var t = e.target.closest('.rd'); if (!t) return; get(); var on = !store.read[cur.id]; if (on) store.read[cur.id] = 1; else delete store.read[cur.id];
    try { localStorage.setItem(KEY, JSON.stringify(store)) } catch (x) { }
    t.setAttribute('aria-pressed', on); t.querySelector('span').textContent = on ? '읽은 책이에요' : '읽었어요'; marks();
  });
  function step(d) { var b = seen[seen.indexOf(cur) + d]; if (b) show(b) }
  function close() { if (dg.close) dg.close(); else dg.removeAttribute('open') }
  $('rbDp').addEventListener('click', function () { step(-1) }); $('rbDn').addEventListener('click', function () { step(1) }); $('rbDc').addEventListener('click', close);
  dg.addEventListener('click', function (e) { if (e.target === dg) close() });
  dg.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) });
  dg.addEventListener('close', function () { el(cur).focus() });
  addEventListener('storage', function (e) { if (e.key === KEY) { get(); marks() } });
  doc.addEventListener('click', function (e) { all('details.bk-pop[open]').forEach(function (d) { if (!d.contains(e.target)) d.open = false }) });
  /* 인쇄 */
  all('[data-sheet],[data-rec]').forEach(function (b) {
    b.addEventListener('click', function () { var k = b.getAttribute('data-sheet') || b.getAttribute('data-rec'), x = D.bands[k]; GBP[b.hasAttribute('data-sheet') ? 'sheet' : 'record']({ topic: D.topic, band: x.name, bandKey: k, asof: D.asof }, x.books) });
  });
  /* 예전 학년 주소(low·mid·high)로 오면 좁은 화면에서는 그 학년부터 */
  var bd = doc.body.getAttribute('data-b'); if (bd && innerWidth <= 900 && !location.hash) $(bd).scrollIntoView();
  /* 첫 화면 찾기 */
  var q = $('gbQ'); if (!q) return;
  var bare = function (s) { return String(s).toLowerCase().replace(/\s+/g, '') };
  L.forEach(function (b) { b.x = bare([b.title, b.author, b.publisher, b.desc, b.kind, b.topic, b.fit].join(' ')) });
  function find() {
    var w = q.value.trim().split(/\s+/).filter(Boolean).map(bare); $('gbAir').hidden = !!w.length; $('gbRes').hidden = !w.length;
    seen = w.length ? L.filter(function (b) { return w.every(function (x) { return b.x.indexOf(x) >= 0 }) }) : L;
    els.forEach(function (e) { e.hidden = seen.indexOf(B[e.getAttribute('data-i')]) < 0 });
    $('gbN').textContent = seen.length ? "'" + q.value.trim() + "' " + seen.length + '권' : '맞는 책이 없어요. 더 짧은 낱말로 찾아보세요.';
  }
  q.addEventListener('input', find); q.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; find() } }); find();
})();
