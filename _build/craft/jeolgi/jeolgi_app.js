/* 24절기 색칠 도안 — 화면 (절기마다 1~6학년 추천 도안 → 흑백 색칠판·컬러 참고판 보기·인쇄) */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var KEY = 'hj-jeolgi-v1', st = { mode: 'bw' }, cur = null;
try { if (JSON.parse(localStorage.getItem(KEY) || '{}').mode === 'color') st.mode = 'color'; } catch (e) {}
var save = function () { try { localStorage.setItem(KEY, JSON.stringify({ mode: st.mode })); } catch (e) {} };
var img = function (d, g, k) { return 'jeolgi/' + d.id + '/g' + g + '_' + k + (k === 'bw' ? '.png' : '.jpg'); };
var title = function (d) { return d.name + (d.hanja ? ' ' + d.hanja : ''); };
var lines = function (d, g) { return (d.lines && d.lines[g]) || []; };
function list() {
  var box = $('crList'); box.innerHTML = '';
  window.JG.forEach(function (d) {
    var sec = document.createElement('section'); sec.className = 'cr-dsg'; sec.id = 'd-' + d.id;
    sec.innerHTML = '<div class="cr-dhead"><h2>' + esc(title(d)) + '</h2><p><b>' + esc(d.season) + '</b>' + esc((d.date ? d.date + ', ' : '') + d.ord) + '</p></div>';
    var row = document.createElement('div'); row.className = 'cr-row';
    for (var g = 1; g <= 6; g++) (function (g) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'cr-gcard';
      b.setAttribute('aria-label', d.name + ' ' + g + '학년 추천 도안 보기');
      b.innerHTML = '<span class="cr-rec">' + g + '학년 추천</span><img class="jg-th" loading="lazy" alt="" src="' + img(d, g, 'thumb') + '">' +
        '<span class="cr-gt">' + esc(lines(d, g)[0] || '') + '</span><span class="cr-gm">글 ' + lines(d, g).length + '줄, 도안 1쪽</span>';
      b.onclick = function () { try { sessionStorage.setItem('hj-jeolgi-last', d.id); } catch (e) {} location.hash = d.id + '-' + g; };
      row.appendChild(b);
    })(g);
    sec.appendChild(row); box.appendChild(sec);
  });
  var last = null; try { last = sessionStorage.getItem('hj-jeolgi-last'); sessionStorage.removeItem('hj-jeolgi-last'); } catch (e) {}
  if (last && $('d-' + last)) $('d-' + last).scrollIntoView({ block: 'start' });
}
function view(d, g) {
  cur = [d, g];
  $('crPick').hidden = true; $('crView').hidden = false;
  $('crName').textContent = d.name + ' ' + g + '학년';
  var ls = lines(d, g);
  $('crInfo').innerHTML =
    '<div class="cr-box" style="margin-top:0"><h3>' + esc(title(d)) + '</h3><p style="margin:0;color:var(--soft)">' + esc(d.season + ', ' + (d.date ? d.date + ', ' : '') + d.ord) + '</p></div>' +
    (ls.length ? '<div class="cr-box"><h3>도안에 적힌 글</h3><ul class="jg-lines">' + ls.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' : '') +
    '<div class="cr-box"><h3>이렇게 써요</h3><ul class="jg-lines"><li>흑백 색칠판을 A4로 인쇄해 아이들에게 나누어 주어요.</li><li>컬러 참고판은 화면에 띄우거나 한 장 인쇄해 색을 고를 때 보아요.</li></ul></div>' +
    '<div class="cr-box"><h3>다른 학년은 어떻게 다를까요?</h3><div class="cr-cmp" id="crCmp"></div></div>';
  var cmp = $('crCmp');
  for (var n = 1; n <= 6; n++) (function (n) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cr-g'; b.textContent = n + '학년';
    b.setAttribute('aria-pressed', n === g ? 'true' : 'false'); b.onclick = function () { location.hash = d.id + '-' + n; }; cmp.appendChild(b);
  })(n);
  draw();
  window.scrollTo(0, 0);
}
function draw() {
  var d = cur[0], g = cur[1];
  $('crSheets').innerHTML = '<div class="cr-pgw"><img class="jg-img" alt="' + esc(d.name + ' ' + g + '학년 ' + (st.mode === 'bw' ? '흑백 색칠판' : '컬러 참고판')) + '" src="' + img(d, g, st.mode) + '"></div>';
  [].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.m === st.mode ? 'true' : 'false'); });
}
function route() {
  var m = /^#(j\d\d)-([1-6])$/.exec(location.hash), d = m && window.JG.filter(function (x) { return x.id === m[1]; })[0];
  if (d) view(d, +m[2]); else { $('crView').hidden = true; $('crPick').hidden = false; list(); }
}
$('crBack').onclick = function () { try { sessionStorage.setItem('hj-jeolgi-last', cur[0].id); } catch (e) {} location.hash = ''; };
$('crPrintSheet').onclick = function () {
  var d = cur[0], g = cur[1], im = new Image();
  im.onload = im.onerror = function () {
    $('crPrint').innerHTML = '<div class="cr-pg"><img alt="" src="' + img(d, g, st.mode) + '"></div>';
    document.body.classList.add('cr-printing');
    var done = function () { document.body.classList.remove('cr-printing'); };
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(function () { window.print(); setTimeout(done, 1500); }, 80);
  };
  im.src = img(d, g, st.mode);
};
[].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.onclick = function () { st.mode = b.dataset.m; save(); draw(); }; });
window.addEventListener('hashchange', route);
route();
})();
