/* 계절·행사 만들기 — 화면 (작품마다 1~6학년 추천 도안 → 완성 모습·준비물·차례 + 도안 미리 보기·인쇄) */
(function () {
'use strict';
var C = window.CR, $ = function (id) { return document.getElementById(id); }, esc = C.esc;
var KEY = 'hj-craft-v1', st = { g: 3, mode: 'bw' };
try { var sv = JSON.parse(localStorage.getItem(KEY) || '{}'); if (sv.g >= 1 && sv.g <= 6) st.g = sv.g; if (sv.mode === 'color') st.mode = 'color'; } catch (e) {}
var save = function () { try { localStorage.setItem(KEY, JSON.stringify({ g: st.g, mode: st.mode })); } catch (e) {} };
var LV = { 1: '크고 단순한 그림에 색칠하고, 굵은 선을 따라 오려요', 2: '바탕 그림에 큰 조각을 따로 오려 붙여요', 3: '모양 선을 따라 오려 붙이고 접어서 만들어요', 4: '덮개를 들추고 여러 겹으로 겹쳐 붙여요',
  5: '상자처럼 접어 세우거나 튀어나오게 만들어요', 6: '팝업, 움직이는 띠, 칼집 창문과 여러 재료로 만들어요' };
// 같은 도안이 목록(숨김)·보기·인쇄에 여러 번 들어가도 무늬·오리는 선(필터)이 깨지지 않게 id를 넣을 때마다 새로 붙여요 (2026-12-20)
var UQ = 0;
function uq(s) { if (!s) return s; var n = ++UQ; return String(s).replace(/id="([\w-]+)"/g, function (m, a) { return 'id="' + a + '_u' + n + '"'; }).replace(/url\(#([\w-]+)\)/g, function (m, a) { return 'url(#' + a + '_u' + n + ')'; }); }
var cache = {};
function lv(d, g) { var k = d.id + g + C.mode; if (!cache[k]) { cache[k] = d.L[g](); cache[k].steps = (d.noBand ? [] : ['도안 맨 위·맨 아래 띠(제목·이름·선 설명)를 굵은 선을 따라 잘라 내요.']).concat(cache[k].steps); } return cache[k]; }
function nm(d) { return String(d.name).replace(/\s*·\s*/g, ' '); }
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
  var box = $('crList'); box.innerHTML = '';
  C.designs.forEach(function (d) {
    var sec = document.createElement('section'); sec.className = 'cr-dsg'; sec.id = 'd-' + d.id;
    sec.innerHTML = '<div class="cr-dhead"><h2>' + esc(nm(d)) + '</h2><p><b>' + esc(d.kind) + '</b>' + esc(d.sum) + '</p></div>';
    var row = document.createElement('div'); row.className = 'cr-row';
    var gs = [1, 2, 3, 4, 5, 6].filter(function (g) { return has(d, g); });
    var same = gs.length > 1 && lv(d, gs[0]).done === lv(d, gs[gs.length - 1]).done;
    for (var g = 1; g <= 6; g++) if (has(d, g)) (function (g) {
      var o = lv(d, g), b = document.createElement('button'); b.type = 'button'; b.className = 'cr-gcard';
      var thumb = uq(o.done);
      if (same) { C.mode = 'color'; thumb = '<div class="cr-thumb">' + uq(lv(d, g).pages[0]) + '</div>'; C.mode = 'bw'; }
      b.setAttribute('aria-label', nm(d) + ' ' + g + '학년 추천 도안 보기');
      b.innerHTML = '<span class="cr-rec">' + g + '학년 추천</span>' + thumb + '<span class="cr-gt">' + esc(o.act || LV[g]) + '</span><span class="cr-gm">' + esc(o.time) + ' · 도안 ' + o.pages.length + '쪽</span>';
      b.onclick = function () { try { sessionStorage.setItem('hj-craft-last', d.id); } catch (e) {} location.hash = d.id + '-' + g; };
      row.appendChild(b);
    })(g);
    sec.appendChild(row); box.appendChild(sec);
  });
  var last = null; try { last = sessionStorage.getItem('hj-craft-last'); sessionStorage.removeItem('hj-craft-last'); } catch (e) {}
  if (last && $('d-' + last)) $('d-' + last).scrollIntoView({ block: 'start' });
}
function view(d, g) {
  st.g = g; save(); C.mode = st.mode;
  var o = lv(d, g);
  $('crPick').hidden = true; $('crView').hidden = false;
  $('crName').textContent = nm(d) + ' ' + g + '학년';
  $('crInfo').innerHTML = (o.pg1 ? '' : uq(o.done)) +
    '<div class="cr-box"><h3>이렇게 만들어요</h3>' + chips(o.does) + '<p style="margin:6px 0 0;font-size:15px;color:var(--soft)">' + esc(LV[g]) + ' · 걸리는 시간 ' + esc(o.time) + ' · 도안 ' + o.pages.length + '쪽</p></div>' +
    '<div class="cr-box"><h3>준비물</h3><ul>' + o.mats.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
    '<div class="cr-box"><h3>만드는 차례</h3><ol>' + o.steps.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol></div>' +
    '<div class="cr-box cr-tip"><b>도움말</b> ' + esc(o.tip) + '</div>' +
    '<div class="cr-box"><h3>다른 학년은 어떻게 다를까요?</h3><div class="cr-cmp" id="crCmp"></div></div>';
  grades($('crCmp'), g, function (n) { location.hash = d.id + '-' + n; }, d.grades);
  $('crSheets').innerHTML = o.pages.map(function (p) { return '<div class="cr-pgw">' + uq(p) + '</div>'; }).join('');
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
  if (kind !== 'how') h += o.pages.map(function (p) { return '<div class="cr-pg">' + uq(p) + '</div>'; }).join('');
  if (kind !== 'sheet') h += '<div class="cr-pg cr-how"><h2>' + esc(nm(d)) + ' ' + g + '학년</h2>' + (o.pg1 ? '' : uq(o.done)) +
    '<p>' + esc(LV[g]) + ' · 걸리는 시간 ' + esc(o.time) + '</p><h3>준비물</h3><ul>' + o.mats.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>' +
    '<h3>만드는 차례</h3><ol>' + o.steps.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol><h3>도움말</h3><p>' + esc(o.tip) + '</p></div>';
  $('crPrint').innerHTML = h; document.body.classList.add('cr-printing');
  var done = function () { document.body.classList.remove('cr-printing'); };
  window.addEventListener('afterprint', done, { once: true });
  setTimeout(function () { window.print(); setTimeout(done, 1500); }, 60);
}
$('crBack').onclick = function () { try { sessionStorage.setItem('hj-craft-last', view.cur[0].id); } catch (e) {} location.hash = ''; };
$('crPrintSheet').onclick = function () { doPrint('sheet'); };
$('crPrintHow').onclick = function () { doPrint('how'); };
[].forEach.call($('crMode').querySelectorAll('button'), function (b) { b.onclick = function () { st.mode = b.dataset.m; save(); view(view.cur[0], view.cur[1]); }; });
window.addEventListener('hashchange', route);
route();
})();
