/* 교과 학습 도안 — 화면 (과목·학년 고르기 → 도안 카드 → 쪽마다 흑백·컬러 보기·인쇄) */
(function () {
'use strict';
var $ = function (id) { return document.getElementById(id); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var KEY = 'hj-learn-v1', st = { mode: 'bw', subj: '전체', grade: 0 }, cur = null;
try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); if (o.mode === 'color') st.mode = 'color'; if (o.subj) st.subj = o.subj; if (o.grade) st.grade = +o.grade; } catch (e) {}
var save = function () { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
var COL = { 국어: '#B91C1C', 수학: '#1D4ED8', 사회: '#C2410C', 과학: '#15803D', 음악: '#7C3AED', 미술: '#BE185D', 도덕: '#0E7490', 통합: '#A16207', 실과: '#4D7C0F', 영어: '#0369A1' };
var SUBJS = ['전체', '국어', '수학', '사회', '과학', '음악', '미술', '도덕', '통합', '실과', '영어'];
var img = function (d, i, k) { return 'learn/' + d.id + '/p' + i + '_' + k + (k === 'bw' ? '.png' : '.jpg'); };
var gtxt = function (g) { return g.length === 1 ? g[0] + '학년' : g[0] + '~' + g[g.length - 1] + '학년'; };
var lim = 36;
function chips() {
  var s = $('lgSubj'); s.innerHTML = '';
  SUBJS.forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.textContent = k; b.setAttribute('aria-pressed', st.subj === k ? 'true' : 'false'); b.onclick = function () { st.subj = k; lim = 36; save(); list(); }; s.appendChild(b); });
  var g = $('lgGrade'); g.innerHTML = '';
  [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { var b = document.createElement('button'); b.type = 'button'; b.textContent = n ? n + '학년' : '전체'; b.setAttribute('aria-pressed', st.grade === n ? 'true' : 'false'); b.onclick = function () { st.grade = n; lim = 36; save(); list(); }; g.appendChild(b); });
}
function list() {
  chips();
  var box = $('crList'); box.innerHTML = '';
  var q = $('lgQ').value.replace(/\s/g, '');
  var ds = window.LG.filter(function (d) { return (st.subj === '전체' || d.subj === st.subj) && (!st.grade || d.grades.indexOf(st.grade) >= 0) && (!q || (d.name + d.unit + d.kind + d.learn).replace(/\s/g, '').indexOf(q) >= 0); });
  $('lgCount').textContent = '도안 ' + ds.length + '가지';
  if (!ds.length) { $('lgMore').hidden = true; box.innerHTML = '<p class="lg-empty">맞는 도안이 없어요. 다른 학년이나 과목, 다른 낱말로 찾아보세요.</p>'; return; }
  var last = null; try { last = sessionStorage.getItem('hj-learn-last'); sessionStorage.removeItem('hj-learn-last'); } catch (e) {}
  if (last && ds.slice(0, lim).every(function (d) { return d.id !== last; })) lim = 999;
  var mo = $('lgMore'); mo.hidden = ds.length <= lim; mo.textContent = '나머지 ' + (ds.length - lim) + '가지 모두 보기';
  ds.slice(0, lim).forEach(function (d) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lg-card'; b.id = 'c-' + d.id;
    b.style.setProperty('--acc', COL[d.subj] || '#334155');
    b.setAttribute('aria-label', d.name + ' 도안 보기');
    b.innerHTML = '<img loading="lazy" alt="" src="learn/' + d.id + '/thumb.jpg"><span class="lg-tag">' + esc(d.subjFull) + ' ' + esc(gtxt(d.grades)) + '</span><b>' + esc(d.name) + '</b><small>' + esc(d.unit) + '</small>';
    b.onclick = function () { try { sessionStorage.setItem('hj-learn-last', d.id); } catch (e) {} location.hash = d.id; };
    box.appendChild(b);
  });
  if (last && $('c-' + last)) $('c-' + last).scrollIntoView({ block: 'center' });
}
function view(d) {
  cur = d;
  $('crPick').hidden = true; $('crView').hidden = false;
  document.documentElement.style.setProperty('--acc', COL[d.subj] || '#334155');
  $('crName').textContent = d.name;
  $('crInfo').innerHTML =
    '<p class="cr-lv">' + esc(d.subjFull + ' ' + gtxt(d.grades) + ', ' + d.unit) + '</p>' +
    '<div class="cr-box"><h3>만들면서 배우는 것</h3><p>' + esc(d.learn) + '</p></div>' +
    '<div class="cr-box"><h3>도안 쪽</h3><ol>' + d.pages.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol></div>' +
    '<div class="cr-box"><h3>이렇게 써요</h3><ul><li>흑백판을 인쇄해 아이들에게 나누어 주고, 컬러판은 화면에 띄워 완성 모습을 보여 주어요.</li><li>선생님 안내 쪽에는 배움 목표·만드는 법·답이 있어요. 아이들 것과 따로 인쇄하세요.</li><li>교과서·지도서와 다른 곳이 있으면 수업에 맞게 고쳐 쓰세요.</li></ul></div>';
  draw(); window.scrollTo(0, 0);
}
function draw() {
  var d = cur, box = $('crSheets'); box.innerHTML = ''; box.dataset.n = d.pages.length;
  d.pages.forEach(function (p, i) {
    var w = document.createElement('div'); w.className = 'cr-pgw';
    w.innerHTML = '<div class="lg-pgh"><span>' + esc(p) + '</span><button type="button">이 쪽만 인쇄</button></div><img class="lg-img" loading="lazy" alt="' + esc(d.name + ' ' + p + ' ' + (st.mode === 'bw' ? '흑백' : '컬러')) + '" src="' + img(d, i + 1, st.mode) + '">';
    w.querySelector('button').onclick = function () { print([i + 1]); };
    box.appendChild(w);
  });
  [].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.m === st.mode ? 'true' : 'false'); });
}
function print(nums) {
  var d = cur, srcs = nums.map(function (i) { return img(d, i, st.mode); }), left = srcs.length;
  var go = function () {
    $('crPrint').innerHTML = srcs.map(function (s) { return '<div class="cr-pg"><img alt="" src="' + s + '"></div>'; }).join('');
    document.body.classList.add('cr-printing');
    var done = function () { document.body.classList.remove('cr-printing'); };
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(function () { window.print(); setTimeout(done, 1500); }, 80);
  };
  srcs.forEach(function (s) { var im = new Image(); im.onload = im.onerror = function () { if (--left === 0) go(); }; im.src = s; });
}
function route() {
  var m = /^#(l\d{2,})$/.exec(location.hash), d = m && window.LG.filter(function (x) { return x.id === m[1]; })[0];
  var gm = /^#g([1-6])$/.exec(location.hash); if (gm) { st.grade = +gm[1]; st.subj = '전체'; save(); history.replaceState(null, '', location.pathname + location.search); }
  if (d) view(d); else { document.documentElement.style.removeProperty('--acc'); $('crView').hidden = true; $('crPick').hidden = false; list(); }
}
$('lgQ').oninput = function () { lim = 36; list(); };
$('lgMore').onclick = function () { lim = 999; list(); };
$('crBack').onclick = function () { try { sessionStorage.setItem('hj-learn-last', cur.id); } catch (e) {} location.hash = ''; };
$('crPrintAll').onclick = function () { print(cur.pages.map(function (_, i) { return i + 1; })); };
[].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.onclick = function () { st.mode = b.dataset.m; save(); draw(); }; });
window.addEventListener('hashchange', route);
route();
})();
