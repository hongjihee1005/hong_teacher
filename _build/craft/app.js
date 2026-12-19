/* 계절·행사 만들기 — 화면 (학년 고르기 → 작품 → 완성 모습·준비물·차례 + 도안 미리 보기·인쇄) */
(function () {
'use strict';
var C = window.CR, $ = function (id) { return document.getElementById(id); }, esc = C.esc;
var KEY = 'hj-craft-v1', st = { g: 3, mode: 'bw' };
try { var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if (sv.g >= 1 && sv.g <= 6) st.g = sv.g; if (sv.mode === 'color') st.mode = 'color'; } catch (e) {}
var save = function () { try { localStorage.setItem(KEY, JSON.stringify({ g: st.g, mode: st.mode })); } catch (e) {} };
var LV = { 1: '크고 단순한 그림에 색칠하고, 네모 선을 따라 오려요', 2: '바탕 그림에 큰 조각을 따로 오려 붙여요', 3: '모양 선을 따라 오려 붙이고 접어서 만들어요', 4: '덮개를 들추고 여러 겹으로 겹쳐 붙여요',
  5: '상자처럼 접어 세우거나 튀어나오게 만들어요', 6: '팝업, 움직이는 띠, 칼집 창문과 여러 재료로 만들어요' };
var cache = {};
function lv(d, g) { var k = d.id + g + C.mode; if (!cache[k]) { cache[k] = d.L[g](); cache[k].steps = (d.noBand ? [] : ['도안 맨 위·맨 아래 띠(제목·이름·선 설명)를 굵은 선을 따라 잘라 내요.']).concat(cache[k].steps); } return cache[k]; }
function chips(a) { return '<ul class="cr-chips">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

var has = function (d, g) { return !d.grades || d.grades.indexOf(g) >= 0; };
function grades(box, cur, on, only) {
  box.innerHTML = '';
  for (var g = 1; g <= 6; g++) if (!only || only.indexOf(g) >= 0) (function (g) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cr-g'; b.textContent = g + '학년';
    b.setAttribute('aria-pressed', g === cur ? 'true' : 'false'); b.onclick = function () { on(g); }; box.appendChild(b);
  })(g);
}
function list() {
  C.mode = 'bw';
  grades($('crGrades'), st.g, function (g) { st.g = g; save(); list(); });
  $('crLvl').innerHTML = '<b>' + st.g + '학년</b><span>' + esc(LV[st.g]) + '</span>';
  var box = $('crList'); box.innerHTML = '';
  C.designs.forEach(function (d) {
    if (!has(d, st.g)) return;
    var o = lv(d, st.g), b = document.createElement('button'); b.type = 'button'; b.className = 'cr-card';
    b.innerHTML = o.done + '<b>' + esc(d.name) + '</b><small>' + esc(d.kind) + ' · ' + esc(d.sum) + ' · ' + esc(o.time) + '</small>' + chips(o.does);
    b.onclick = function () { location.hash = d.id + '-' + st.g; };
    box.appendChild(b);
  });
}
function view(d, g) {
  st.g = g; save(); C.mode = st.mode;
  var o = lv(d, g);
  $('crPick').hidden = true; $('crView').hidden = false;
  $('crName').textContent = d.name + ' · ' + g + '학년';
  $('crInfo').innerHTML = o.done +
    '<div class="cr-box"><h3>이렇게 만들어요</h3>' + chips(o.does) + '<p style="margin:6px 0 0;font-size:15px;color:var(--soft)">' + esc(LV[g]) + ' · 걸리는 시간 ' + esc(o.time) + ' · 도안 ' + o.pages.length + '쪽</p></div>' +
    '<div class="cr-box"><h3>준비물</h3><ul>' + o.mats.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="cr-box"><h3>만드는 차례</h3><ol>' + o.steps.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol></div>' +
    '<div class="cr-box cr-tip"><b>도움말</b> ' + esc(o.tip) + '</div>' +
    '<div class="cr-box"><h3>다른 학년은 어떻게 다를까요?</h3><div class="cr-cmp" id="crCmp"></div></div>';
  grades($('crCmp'), g, function (n) { location.hash = d.id + '-' + n; }, d.grades);
  $('crSheets').innerHTML = o.pages.map(function (p) { return '<div class="cr-pgw">' + p + '</div>'; }).join('');
  [].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.dataset.m === st.mode ? 'true' : 'false'); });
  window.scrollTo(0, 0);
  view.cur = [d, g];
}
function route() {
  var m = /^#(\w+)-([1-6])$/.exec(location.hash), d = m && C.designs.filter(function (x) { return x.id === m[1]; })[0];
  if (d && has(d, +m[2])) view(d, +m[2]); else { $('crView').hidden = true; $('crPick').hidden = false; list(); }
}
function doPrint(kind) {
  var d = view.cur[0], g = view.cur[1]; C.mode = st.mode; var o = lv(d, g), h = '';
  if (kind !== 'how') h += o.pages.map(function (p) { return '<div class="cr-pg">' + p + '</div>'; }).join('');
  if (kind !== 'sheet') h += '<div class="cr-pg cr-how"><h2>' + esc(d.name) + ' · ' + g + '학년</h2>' + o.done +
    '<p>' + esc(LV[g]) + ' · 걸리는 시간 ' + esc(o.time) + '</p><h3>준비물</h3><ul>' + o.mats.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
    '<h3>만드는 차례</h3><ol>' + o.steps.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol><h3>도움말</h3><p>' + esc(o.tip) + '</p></div>';
  $('crPrint').innerHTML = h; document.body.classList.add('cr-printing');
  var done = function () { document.body.classList.remove('cr-printing'); };
  window.addEventListener('afterprint', done, { once: true });
  setTimeout(function () { window.print(); setTimeout(done, 1500); }, 60);
}
$('crBack').onclick = function () { location.hash = ''; };
$('crPrintSheet').onclick = function () { doPrint('sheet'); };
$('crPrintHow').onclick = function () { doPrint('how'); };
[].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.onclick = function () { st.mode = b.dataset.m; save(); view(view.cur[0], view.cur[1]); }; });
window.addEventListener('hashchange', route);
route();
})();
