/* 24절기 색칠 도안 — 화면
   ① 계절 고르기: 봄·여름·가을·겨울마다 절기 6개 (도안이 없는 절기는 '준비 중')
   ② 절기 하나: 1~6학년 추천 도안 6장 (#j01)
   ③ 학년 하나: 흑백 색칠판·컬러 참고판 보기·인쇄 (#j01-3)
   (2026-12-22 선생님: '절기 메뉴를 봄, 여름, 가을, 겨울로 나눠서 6개씩 보이게 하고, 입춘에 들어가면 1~6학년 추천 나오도록') */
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
var byId = function (id) { return window.JG.filter(function (x) { return x.id === id; })[0]; };
var SEASONS = window.JS;
var show = function (which) { $('crPick').hidden = which !== 'pick'; $('jgOne').hidden = which !== 'one'; $('crView').hidden = which !== 'view'; };
function remember(id) { try { sessionStorage.setItem('hj-jeolgi-last', id); } catch (e) {} }

/* ① 계절 고르기 */
function list() {
  var box = $('crList'), nav = $('jgSnav'); box.innerHTML = ''; nav.innerHTML = '';
  SEASONS.forEach(function (s) {
    var a = document.createElement('a'); a.href = '#s-' + s.key; a.textContent = s.name; a.style.setProperty('--acc', s.acc);
    a.onclick = function (e) { e.preventDefault(); $('s-' + s.key).scrollIntoView({ block: 'start', behavior: 'smooth' }); };
    nav.appendChild(a);
    var sec = document.createElement('section'); sec.className = 'jg-season'; sec.id = 's-' + s.key; sec.style.setProperty('--acc', s.acc);
    var ready = s.terms.filter(function (t) { return byId(t.id); }).length;
    sec.innerHTML = '<div class="jg-shead"><h2>' + esc(s.name) + '</h2><p>' + esc(s.range) + '</p><span class="jg-count">' + ready + ' / 6 준비됨</span></div>';
    var grid = document.createElement('div'); grid.className = 'jg-grid';
    s.terms.forEach(function (t) {
      var d = byId(t.id), el;
      if (d) {
        el = document.createElement('a'); el.className = 'jg-tile'; el.href = '#' + d.id;
        el.setAttribute('aria-label', d.name + ' 1~6학년 추천 도안 보기');
        el.innerHTML = '<img loading="lazy" alt="" src="' + img(d, 3, 'thumb') + '">' +
          '<span class="jg-tn"><b>' + esc(d.name) + '</b>' + (d.hanja ? '<i>' + esc(d.hanja) + '</i>' : '') + '</span>' +
          '<span class="jg-td">' + esc(d.date || t.ord) + '</span><span class="jg-tg">1~6학년 도안</span>';
        el.onclick = function () { remember(d.id); };
      } else {
        el = document.createElement('div'); el.className = 'jg-tile wait';
        el.innerHTML = '<span class="jg-ph" aria-hidden="true">' + esc(t.name) + '</span>' +
          '<span class="jg-tn"><b>' + esc(t.name) + '</b></span><span class="jg-td">' + esc(t.ord) + '</span><span class="jg-tg">준비 중</span>';
      }
      grid.appendChild(el);
    });
    sec.appendChild(grid); box.appendChild(sec);
  });
  var last = null; try { last = sessionStorage.getItem('hj-jeolgi-last'); sessionStorage.removeItem('hj-jeolgi-last'); } catch (e) {}
  var d = last && byId(last);
  if (d) { var sk = SEASONS.filter(function (s) { return s.terms.some(function (t) { return t.id === d.id; }); })[0]; if (sk) $('s-' + sk.key).scrollIntoView({ block: 'start' }); }
}

/* ② 절기 하나: 1~6학년 추천 */
function one(d) {
  show('one');
  $('jgName').textContent = title(d) + ' · 1~6학년 추천';
  $('jgMeta').innerHTML = '<b>' + esc(d.season) + '</b>' + esc((d.date ? d.date + ', ' : '') + d.ord);
  var row = $('jgRow'); row.innerHTML = '';
  for (var g = 1; g <= 6; g++) (function (g) {
    var b = document.createElement('a'); b.className = 'cr-gcard'; b.href = '#' + d.id + '-' + g;
    b.setAttribute('aria-label', d.name + ' ' + g + '학년 추천 도안 보기');
    b.innerHTML = '<span class="cr-rec">' + g + '학년 추천</span><img class="jg-th" loading="lazy" alt="" src="' + img(d, g, 'thumb') + '">' +
      '<span class="cr-gt">' + esc(lines(d, g)[0] || '') + '</span><span class="cr-gm">글 ' + lines(d, g).length + '줄, 도안 1쪽</span>';
    row.appendChild(b);
  })(g);
  /* 이전·다음 절기 (도안이 있는 것만) */
  var i = window.JG.indexOf(d), pv = window.JG[i - 1], nx = window.JG[i + 1], pn = $('jgPn');
  pn.innerHTML = (pv ? '<a class="cr-btn" href="#' + pv.id + '">← ' + esc(pv.name) + '</a>' : '<span></span>') +
    (nx ? '<a class="cr-btn" href="#' + nx.id + '">' + esc(nx.name) + ' →</a>' : '');
  remember(d.id);
  window.scrollTo(0, 0);
}

/* ③ 학년 하나 */
function view(d, g) {
  cur = [d, g];
  show('view');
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
  var m = /^#(j\d\d)(?:-([1-6]))?$/.exec(location.hash), d = m && byId(m[1]);
  if (d && m[2]) view(d, +m[2]);
  else if (d) one(d);
  else { show('pick'); list(); }
}
$('jgBack').onclick = function () { location.hash = ''; };
$('crBack').onclick = function () { location.hash = cur[0].id; };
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
