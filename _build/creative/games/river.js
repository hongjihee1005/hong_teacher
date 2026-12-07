/* 창의수학게임 › 강 건너기 (2026-12-05): 약속(배 자리·실을 수 있는 무게·노 젓는 이·함께 두면 안 되는 짝)을 지키며 모두 건너편 강가로
   문제 {it:[{n,k,w,r,g}], s:자리 수, W:무게 제한(0 없음), x:[[a,b,일어나는 일]], m:가장 적은 건너기 횟수}
   강가의 것을 누르면 배에 타고, 배의 것을 누르면 내림. '건너기'(키보드 G). 숫자 1~9: 그 차례의 것 태우기/내리기.
   약속을 어기면 무엇이 문제인지 알려 주고 건너기 전으로 되돌림(횟수에 세지 않음). 배 움직임은 움직임 줄이기 설정이면 바로. */
(function () {
  'use strict';
  var P, ctx, host, side, boat, at, cnt, hist, solved, busy, timers = [], hintSet = null, auto = false;
  function later(f, ms) { var t = setTimeout(f, ms); timers.push(t); return t }
  function stop() { timers.forEach(clearTimeout); timers = []; busy = false; auto = false }
  function calm() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch (e) { return false } }
  function alive() { return host && document.body.contains(host) && host.querySelector('.rv-scene') }
  function bat(w) { var c = String(w).slice(-1), k = c.charCodeAt(0); if (k >= 0xAC00 && k <= 0xD7A3) return (k - 0xAC00) % 28 !== 0; return '013678'.indexOf(c) >= 0 }
  function jo(w, a, b) { return w + (bat(w) ? a : b) }
  function nm(i) { return P.it[i].n }
  function list(ix) {   // 'ㄱ' · 'ㄱ과 ㄴ' · 'ㄱ, ㄴ과 ㄷ'
    var ns = ix.map(nm); if (ns.length < 2) return ns.join('');
    return ns.slice(0, -2).map(function (n) { return n + ', ' }).join('') + jo(ns[ns.length - 2], '과', '와') + ' ' + ns[ns.length - 1];
  }
  function obj(s) { return s + (bat(s) ? '을' : '를') }
  function guardTxt(bare) {   // '농부가' / '할머니나 아이가' (bare: 끝 조사 없이)
    var g = []; P.it.forEach(function (t, i) { if (t.g) g.push(t.n) });
    var s = ''; g.forEach(function (n, k) { s += k < g.length - 1 ? jo(n, '이나 ', '나 ') : bare ? n : jo(n, '이', '가') }); return s;
  }

  /* ---------- 그림 (viewBox 0 0 48 48) ---------- */
  var face = function (c) { return '<circle cx="19" cy="22" r="2" fill="' + (c || '#2A221C') + '"/><circle cx="29" cy="22" r="2" fill="' + (c || '#2A221C') + '"/>' };
  function person(hair, hat, shirt) {
    return '<path d="M10 47c0-10 6-15 14-15s14 5 14 15z" fill="' + shirt + '"/>' + hair
      + '<circle cx="24" cy="21" r="10.5" fill="#F6CFA6"/>' + face() + '<path d="M20 27q4 3 8 0" stroke="#A0522D" stroke-width="1.6" fill="none" stroke-linecap="round"/>' + hat;
  }
  function robot(c) {
    return '<rect x="22.5" y="3" width="3" height="8" fill="#7C8793"/><circle cx="24" cy="4" r="3" fill="' + c + '"/>'
      + '<rect x="10" y="10" width="28" height="22" rx="6" fill="' + c + '"/><rect x="14" y="15" width="20" height="11" rx="4" fill="#EAF6FF"/>'
      + '<circle cx="19.5" cy="20.5" r="2.4" fill="#25313D"/><circle cx="28.5" cy="20.5" r="2.4" fill="#25313D"/>'
      + '<rect x="13" y="34" width="22" height="12" rx="4" fill="' + c + '" opacity=".85"/><rect x="20" y="37" width="8" height="4" rx="2" fill="#FFE27A"/>';
  }
  var ART = {
    farmer: person('', '<ellipse cx="24" cy="13" rx="17" ry="4.5" fill="#E8C15A"/><path d="M15 13q2-10 9-10t9 10z" fill="#E8C15A"/><rect x="15" y="10" width="18" height="2.6" fill="#C0392B"/>', '#3B78C4'),
    man: person('', '<path d="M13 16q0-11 11-11t11 11z" fill="#2F5D8C"/><rect x="12" y="14" width="26" height="3.4" rx="1.7" fill="#24476B"/>', '#E0E7EE'),
    grandma: person('<circle cx="24" cy="9" r="6" fill="#C9CDD2"/><path d="M13 22q0-14 11-13t11 13q-3-8-11-8t-11 8z" fill="#C9CDD2"/>', '', '#B565A7'),
    kid: person('<path d="M13 21q-1-13 11-13t11 13q-4-7-11-6t-11 6z" fill="#5A3A22"/>', '', '#F2A93B'),
    'robot-r': robot('#E5534B'), 'robot-b': robot('#3B82D6'), 'robot-y': robot('#E2B21E'),
    dog: '<ellipse cx="24" cy="26" rx="14" ry="13" fill="#C98A4B"/><path d="M10 15q-6 4-3 16q5 1 8-6z" fill="#7A4E26"/><path d="M38 15q6 4 3 16q-5 1-8-6z" fill="#7A4E26"/>'
      + '<ellipse cx="24" cy="32" rx="7.5" ry="5.5" fill="#F1D7B5"/>' + face() + '<ellipse cx="24" cy="29.5" rx="2.8" ry="2" fill="#2A221C"/><path d="M24 33v2" stroke="#2A221C" stroke-width="1.4"/>',
    cat: '<path d="M11 20l2-14 9 8z" fill="#8E8E96"/><path d="M37 20l-2-14-9 8z" fill="#8E8E96"/><ellipse cx="24" cy="27" rx="14" ry="12.5" fill="#A5A5AE"/>'
      + '<path d="M13 9l2 7M35 9l-2 7" stroke="#F1A7B5" stroke-width="2"/>' + '<ellipse cx="18.5" cy="24" rx="2" ry="3" fill="#2A221C"/><ellipse cx="29.5" cy="24" rx="2" ry="3" fill="#2A221C"/>'
      + '<path d="M22.5 29h3l-1.5 2z" fill="#E07A8C"/><path d="M8 29l9 1M8 33l9-1M40 29l-9 1M40 33l-9-1" stroke="#5B5B63" stroke-width="1.1"/>',
    fish: '<path d="M33 24l12-9v18z" fill="#2F7BD0"/><ellipse cx="21" cy="24" rx="16" ry="10" fill="#5DA9EE"/><circle cx="12" cy="22" r="2.2" fill="#1F2D3D"/>'
      + '<path d="M22 17q4 7 0 14" stroke="#2F7BD0" stroke-width="1.8" fill="none"/>',
    sausage: '<rect x="5" y="17" width="38" height="14" rx="7" fill="#C2513A"/><path d="M10 21q14-3 28 0" stroke="#E58A74" stroke-width="2" fill="none" stroke-linecap="round"/>'
      + '<path d="M5 24l-3-3M5 24l-3 3M43 24l3-3M43 24l3 3" stroke="#8A3524" stroke-width="1.8" stroke-linecap="round"/>',
    mouse: '<circle cx="12" cy="15" r="8" fill="#9C9CA6"/><circle cx="36" cy="15" r="8" fill="#9C9CA6"/><circle cx="12" cy="15" r="4.5" fill="#F1A7B5"/><circle cx="36" cy="15" r="4.5" fill="#F1A7B5"/>'
      + '<ellipse cx="24" cy="28" rx="12" ry="11" fill="#B4B4BD"/>' + face() + '<circle cx="24" cy="30" r="2.2" fill="#E07A8C"/>',
    cheese: '<path d="M5 34l30-20 8 7v13z" fill="#F4C430"/><path d="M5 34l30-20 8 7z" fill="#FADB6B"/><circle cx="18" cy="31" r="2.6" fill="#D9A21B"/><circle cx="31" cy="29" r="3.2" fill="#D9A21B"/><circle cx="38" cy="33" r="1.8" fill="#D9A21B"/>',
    rabbit: '<ellipse cx="17" cy="11" rx="4.5" ry="11" fill="#F2F0EC"/><ellipse cx="31" cy="11" rx="4.5" ry="11" fill="#F2F0EC"/><ellipse cx="17" cy="11" rx="2" ry="7.5" fill="#F1A7B5"/><ellipse cx="31" cy="11" rx="2" ry="7.5" fill="#F1A7B5"/>'
      + '<ellipse cx="24" cy="31" rx="13" ry="11.5" fill="#F2F0EC" stroke="#CFC8BE" stroke-width="1.2"/>' + '<circle cx="19" cy="29" r="2" fill="#2A221C"/><circle cx="29" cy="29" r="2" fill="#2A221C"/><path d="M22.5 34h3l-1.5 1.8z" fill="#E07A8C"/>',
    carrot: '<path d="M18 16l12 0-6 30z" fill="#EE7F2D"/><path d="M20 22h6M21 29h4" stroke="#C25E14" stroke-width="1.6"/><path d="M24 16q-8-6-7-13q5 4 7 9q2-6 7-9q1 7-7 13z" fill="#3E9A3E"/>',
    fox: '<path d="M9 22L11 5l10 9z" fill="#E0742B"/><path d="M39 22L37 5l-10 9z" fill="#E0742B"/><path d="M8 18q16-6 32 0l-16 26z" fill="#EE8A3C"/>'
      + '<path d="M12 22q6 2 12 20q6-18 12-20q-12 6-24 0z" fill="#FFF4E6"/>' + face() + '<circle cx="24" cy="40" r="2.4" fill="#2A221C"/>',
    hen: '<path d="M20 9q2-6 5-2q3-5 5 1q4 0 2 5z" fill="#D63B2F"/><ellipse cx="24" cy="29" rx="14" ry="14" fill="#FBF7EE" stroke="#D9CDB6" stroke-width="1.2"/>'
      + '<circle cx="20" cy="22" r="2" fill="#2A221C"/><path d="M28 23l7 2-7 3z" fill="#F2A93B"/><path d="M27 29q2 4-1 6q-3-2 1-6z" fill="#D63B2F"/><path d="M14 33q5 5 12 2" stroke="#D9CDB6" stroke-width="1.6" fill="none"/>',
    grain: '<path d="M12 18q-3 14 2 26h20q5-12 2-26z" fill="#D9BC86"/><path d="M14 18h20l-4-6H18z" fill="#C9A56A"/><rect x="16" y="15" width="16" height="3.5" rx="1.7" fill="#8A6A3A"/>'
      + '<path d="M18 28l3 3M24 26l3 3M28 33l3 3M19 36l3 3" stroke="#A9884F" stroke-width="1.6" stroke-linecap="round"/>',
    monkey: '<circle cx="9" cy="24" r="6" fill="#8A5A34"/><circle cx="39" cy="24" r="6" fill="#8A5A34"/><circle cx="9" cy="24" r="3" fill="#E6B98C"/><circle cx="39" cy="24" r="3" fill="#E6B98C"/>'
      + '<circle cx="24" cy="24" r="14" fill="#8A5A34"/><path d="M13 25q0-10 11-9t11 9q0 11-11 11t-11-11z" fill="#E6B98C"/>' + face() + '<path d="M20 31q4 3 8 0" stroke="#5A3A22" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    banana: '<path d="M8 14q4 26 32 24q2-3-1-5q-20 2-26-21z" fill="#F4D03F"/><path d="M8 14q4 26 32 24" stroke="#C9A417" stroke-width="1.6" fill="none"/><path d="M8 14l-2-4" stroke="#6B4F1E" stroke-width="2.4" stroke-linecap="round"/>',
    bone: '<rect x="12" y="20" width="24" height="8" rx="3" fill="#F3EEE4"/><circle cx="11" cy="19" r="5" fill="#F3EEE4"/><circle cx="11" cy="29" r="5" fill="#F3EEE4"/><circle cx="37" cy="19" r="5" fill="#F3EEE4"/><circle cx="37" cy="29" r="5" fill="#F3EEE4"/>'
      + '<path d="M12 20h24v8H12" fill="none" stroke="#CFC5B2" stroke-width="0"/>',
    bear: '<circle cx="11" cy="12" r="6.5" fill="#7A4E2D"/><circle cx="37" cy="12" r="6.5" fill="#7A4E2D"/><circle cx="11" cy="12" r="3" fill="#C98F62"/><circle cx="37" cy="12" r="3" fill="#C98F62"/>'
      + '<circle cx="24" cy="26" r="16" fill="#8E5C36"/><ellipse cx="24" cy="32" rx="7" ry="5.5" fill="#D6A77B"/>' + face() + '<ellipse cx="24" cy="30" rx="2.6" ry="1.9" fill="#2A221C"/>',
    honey: '<path d="M11 18q-3 14 3 24h20q6-10 3-24z" fill="#E59A26"/><rect x="10" y="12" width="28" height="7" rx="3" fill="#B8741A"/><path d="M14 19q4 7 10 2q6 7 10-2" fill="#F7C548"/>'
      + '<path d="M20 30h8M20 34h8" stroke="#B8741A" stroke-width="1.6"/>',
    ball: '<circle cx="24" cy="24" r="17" fill="#fff" stroke="#C9C0B4" stroke-width="1.2"/><path d="M24 7a17 17 0 0 1 0 34q-8-17 0-34z" fill="#E5534B"/><path d="M7 24q17 6 34 0" stroke="#3B82D6" stroke-width="3" fill="none"/>',
    bucket: '<path d="M12 18l4 24h16l4-24z" fill="#4B9BDA"/><ellipse cx="24" cy="18" rx="12" ry="3.5" fill="#2E73AD"/><path d="M12 18q12-18 24 0" stroke="#7C8793" stroke-width="2" fill="none"/>',
    box: '<rect x="7" y="13" width="34" height="28" rx="2" fill="#C9955B"/><path d="M7 20h34M7 34h34" stroke="#9A6B37" stroke-width="2"/><path d="M14 13v28M34 13v28" stroke="#9A6B37" stroke-width="2"/>',
    melon: '<circle cx="24" cy="25" r="17" fill="#3E9A3E"/><path d="M24 8q-8 17 0 34M24 8q8 17 0 34M14 11q-7 14 0 28M34 11q7 14 0 28" stroke="#1F5E26" stroke-width="2.2" fill="none"/><path d="M24 8v-3" stroke="#6B4F1E" stroke-width="2"/>',
    bag: '<rect x="8" y="16" width="32" height="26" rx="5" fill="#8E5BB5"/><path d="M18 16v-5h12v5" stroke="#5E3A7D" stroke-width="3" fill="none"/><path d="M8 26h32" stroke="#5E3A7D" stroke-width="2"/><rect x="21" y="23" width="6" height="6" rx="1.5" fill="#F2C94C"/>'
  };
  var OAR = '<svg class="rv-oar" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 17L14 4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="15.5" cy="3.5" rx="2.6" ry="4.6" transform="rotate(38 15.5 3.5)" fill="currentColor"/></svg>';
  function tok(i, where) {
    var t = P.it[i];
    return '<button type="button" class="rv-tok' + (hintSet && hintSet.indexOf(i) >= 0 ? ' rv-hint' : '') + '" data-i="' + i + '" data-w="' + where + '" aria-label="' + t.n + (where === 'b' ? ' 내리기' : ' 태우기') + '">'
      + '<span class="rv-key">' + (i + 1) + '</span>'
      + '<svg viewBox="0 0 48 48" aria-hidden="true">' + (ART[t.k] || '') + '</svg>'
      + '<span class="rv-nm">' + t.n + '</span>'
      + (P.W ? '<span class="rv-wt">' + t.w + ' kg</span>' : '')
      + (t.r ? '<span class="rv-row" title="노를 저을 수 있어요">' + OAR + '</span>' : '') + '</button>';
  }

  /* ---------- 상태 ---------- */
  function bankOk(sd, b) {   // sd: 저마다의 쪽, b: 볼 강가 → 어긴 짝 번호(없으면 -1)
    var on = [], g = false;
    for (var i = 0; i < P.it.length; i++) if (sd[i] === b) { on.push(i); if (P.it[i].g) g = true }
    if (g) return -1;
    for (var k = 0; k < P.x.length; k++) if (sd[P.x[k][0]] === b && sd[P.x[k][1]] === b) return k;
    return -1;
  }
  function canGo(grp) {   // 건널 수 있으면 '' 아니면 까닭
    if (!grp.length) return '배에 아무도 타지 않았어요. 건널 것을 눌러 배에 태워요.';
    if (!grp.some(function (i) { return P.it[i].r })) {
      var rs = []; P.it.forEach(function (t, i) { if (t.r) rs.push(i) });
      return '배를 저을 수 있는 것이 없어요. ' + (rs.length > 1 ? list(rs) + ' 가운데 하나가' : jo(nm(rs[0]), '이', '가')) + ' 타야 해요.';
    }
    var w = grp.reduce(function (s, i) { return s + P.it[i].w }, 0);
    if (P.W && w > P.W) return '배에 실은 무게가 ' + grp.map(function (i) { return P.it[i].w }).join(' + ') + ' = <b>' + w + '&nbsp;kg</b>이에요. ' + P.W + '&nbsp;kg까지만 실을 수 있어요.';
    return '';
  }
  function path(sd, b) {   // 지금 상태 → 모두 건너편, 가장 적은 길(무리 목록)
    var n = P.it.length, key = function (s, bb) { return s.join('') + bb }, start = key(sd, b), goal = key(sd.map(function () { return 1 }), 1);
    if (start === goal) return [];
    var q = [[sd, b]], prev = {}; prev[start] = null;
    for (var h = 0; h < q.length; h++) {
      var u = q[h][0], ub = q[h][1], here = [];
      for (var i = 0; i < n; i++) if (u[i] === ub) here.push(i);
      for (var m = 1; m < (1 << here.length); m++) {
        var grp = []; for (var j = 0; j < here.length; j++) if (m >> j & 1) grp.push(here[j]);
        if (grp.length > P.s || canGo(grp)) continue;
        var v = u.slice(); grp.forEach(function (i) { v[i] = 1 - ub });
        var kv = key(v, 1 - ub); if (kv in prev) continue;
        if (bankOk(v, 0) >= 0 || bankOk(v, 1) >= 0) continue;
        prev[kv] = [key(u, ub), grp];
        if (kv === goal) { var out = [], c = kv; while (prev[c]) { out.unshift(prev[c][1]); c = prev[c][0] } return out }
        q.push([v, 1 - ub]);
      }
    }
    return null;
  }

  /* ---------- 그리기 ---------- */
  function rules() {
    var h = '<li>배에는 <b>' + P.s + '자리</b>가 있어요.</li>';
    if (P.W) h += '<li>배에는 무게의 합이 <b>' + P.W + '&nbsp;kg</b>까지만 탈 수 있어요.</li>';
    var rs = []; P.it.forEach(function (t, i) { if (t.r) rs.push(i) });
    h += '<li>' + OAR + ' 노를 저을 수 있는 것: <b>' + list(rs) + '</b> — 배가 움직이려면 꼭 타야 해요.</li>';
    P.x.forEach(function (x, k) {
      h += '<li class="rv-pair" data-k="' + k + '">' + guardTxt() + ' 없을 때 <b>' + jo(nm(x[0]), '과', '와') + ' ' + nm(x[1]) + '</b>' + (bat(nm(x[1])) ? '을' : '를') + ' 한 강가에 두면 안 돼요. <span>(' + x[2] + ')</span></li>';
    });
    return h;
  }
  function draw() {
    host.innerHTML = '<p class="rv-goal">모두 <b>건너편 강가</b>로 건너가요 <span class="rv-min">· 가장 적은 횟수 <b>' + P.m + '번</b></span></p>'
      + '<details class="rv-rules" open><summary>약속</summary><ul>' + rules() + '</ul></details>'
      + '<div class="rv-scene"><div class="rv-bank rv-b0"><span class="rv-cap">이쪽 강가</span><div class="rv-list" id="rvL0"></div></div>'
      + '<div class="rv-river"><svg class="rv-waves" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20q12-6 25 0t25 0t25 0t25 0M0 50q12-6 25 0t25 0t25 0t25 0M0 80q12-6 25 0t25 0t25 0t25 0" stroke="rgba(255,255,255,.45)" stroke-width="1.4" fill="none" vector-effect="non-scaling-stroke"/></svg>'
      + '<div class="rv-boat" id="rvBoat" style="--s:' + P.s + '"><div class="rv-seats" id="rvSeats"></div><svg class="rv-hull" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2h100l-12 26H12z" fill="#A0673A"/><path d="M0 2h100v5H0z" fill="#C98B55"/></svg><span class="rv-load" id="rvLoad"></span></div></div>'
      + '<div class="rv-bank rv-b1"><span class="rv-cap">건너편 강가</span><div class="rv-list" id="rvL1"></div></div></div>'
      + '<div class="rv-bar"><button type="button" class="rv-go" id="rvGo">⛵ 건너기</button><span class="rv-cnt">건넌 횟수 <b id="rvN">0</b>번 <small>/ 가장 적게 ' + P.m + '번</small></span><button type="button" class="rv-btn" id="rvUndo" disabled>한 번 되돌리기</button></div>'
      + '<p class="rv-tip">강가의 것을 누르면 배에 타고, 배에 탄 것을 누르면 내려요. 키보드: 1~' + P.it.length + ' 태우기·내리기, G 건너기</p>';
    paint();
  }
  function paint(badPair, badBank) {
    var l = ['', ''], st = '';
    P.it.forEach(function (t, i) { if (boat.indexOf(i) < 0) l[side[i]] += tok(i, 'l') });
    boat.forEach(function (i) { st += tok(i, 'b') });
    for (var k = boat.length; k < P.s; k++) st += '<span class="rv-empty" aria-hidden="true"></span>';
    host.querySelector('#rvL0').innerHTML = l[0]; host.querySelector('#rvL1').innerHTML = l[1];
    host.querySelector('#rvSeats').innerHTML = st;
    var bt = host.querySelector('#rvBoat'); bt.classList.toggle('rv-at1', at === 1);
    var w = boat.reduce(function (s, i) { return s + P.it[i].w }, 0);
    var ld = host.querySelector('#rvLoad');
    ld.innerHTML = P.W ? (w + ' / ' + P.W + '&nbsp;kg') : (boat.length + ' / ' + P.s + '자리');
    ld.classList.toggle('rv-over', !!P.W && w > P.W);
    host.querySelectorAll('.rv-bank').forEach(function (b, k) { b.classList.toggle('rv-here', k === at); b.classList.toggle('rv-badb', badBank === k) });
    host.querySelectorAll('.rv-pair').forEach(function (li) { li.classList.toggle('rv-badp', +li.dataset.k === badPair) });
    if (badPair != null && badPair >= 0) { var x = P.x[badPair]; host.querySelectorAll('.rv-tok').forEach(function (b) { if (+b.dataset.i === x[0] || +b.dataset.i === x[1]) b.classList.add('rv-bad') }) }
    host.querySelector('#rvN').textContent = cnt;
    host.querySelector('#rvUndo').disabled = !hist.length || solved || busy;
    host.querySelector('#rvGo').disabled = solved || busy;
  }

  /* ---------- 동작 ---------- */
  function tap(i) {
    if (solved || busy) return;
    var k = boat.indexOf(i);
    if (k >= 0) { boat.splice(k, 1); hintSet = null; ctx.msg(''); paint(); return }
    if (side[i] !== at) { ctx.msg('배가 ' + (at ? '건너편' : '이쪽') + ' 강가에 있어요. ' + jo(nm(i), '은', '는') + ' 배가 있는 강가에서만 탈 수 있어요.', 'bad'); return }
    if (boat.length >= P.s) { ctx.msg('배에는 ' + P.s + '자리뿐이에요. 누군가 먼저 내려야 해요.', 'bad'); return }
    boat.push(i); boat.sort(function (a, b) { return a - b }); ctx.msg(''); paint();
  }
  function go(fromAuto) {
    if (solved || (busy && !fromAuto)) return;
    var why = canGo(boat);
    if (why) { ctx.msg(why, 'bad'); shakeBoat(); return }
    var before = { side: side.slice(), boat: boat.slice(), at: at };
    var nside = side.slice(); boat.forEach(function (i) { nside[i] = 1 - at });
    var bad0 = bankOk(nside, 0), bad1 = bankOk(nside, 1);
    var dur = calm() ? 0 : 900, bt = host.querySelector('#rvBoat');
    bt.classList.add('rv-mv'); later(function () { bt.classList.remove('rv-mv') }, dur + 50);
    busy = true; hintSet = null; at = 1 - at; side = nside; ctx.msg(''); paint();
    later(function () {
      if (!alive()) return;
      if (bad0 >= 0 || bad1 >= 0) {
        var bk = bad0 >= 0 ? 0 : 1, pk = bad0 >= 0 ? bad0 : bad1, x = P.x[pk];
        ctx.msg('앗! ' + (bk ? '건너편' : '이쪽') + ' 강가에 ' + guardTxt(1) + ' 없이 <b>' + jo(nm(x[0]), '과', '와') + ' ' + nm(x[1]) + '</b>' + (bat(nm(x[1])) ? '이' : '가') + ' 함께 남았어요. ' + x[2] + ' 건너기 전으로 돌아가요.', 'bad');
        paint(pk, bk);
        later(function () {
          if (!alive()) return;
          bt.classList.add('rv-mv'); later(function () { bt.classList.remove('rv-mv') }, dur + 50);
          side = before.side; boat = before.boat; at = before.at; paint();
          later(function () { busy = false; if (alive()) paint() }, dur);
        }, calm() ? 1400 : 1700);
        return;
      }
      hist.push(before); cnt++; busy = false; paint();
      if (side.every(function (s) { return s === 1 })) {
        solved = true; boat = []; paint();
        ctx.done(cnt + '번 건너서 모두 건너편 강가에 왔어요! (가장 적은 횟수 ' + P.m + '번)' + (cnt === P.m && !auto ? ' 가장 적은 횟수로 해냈어요!' : ''), cnt);
      }
      if (fromAuto) fromAuto();
    }, dur);
  }
  function shakeBoat() { var b = host.querySelector('#rvBoat'); b.classList.remove('rv-shk'); void b.offsetWidth; b.classList.add('rv-shk') }
  function undo() {
    if (!hist.length || solved || busy) return;
    var h = hist.pop(); side = h.side; boat = h.boat; at = h.at; cnt--; hintSet = null; ctx.msg('한 번 되돌렸어요.'); paint();
  }
  function onKey(e) {
    if (!alive()) return;
    if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (/^[1-9]$/.test(k) && +k <= P.it.length) { e.preventDefault(); tap(+k - 1); return }
    if (/^[gGㅎ]$/.test(k)) { e.preventDefault(); go() }
  }
  document.addEventListener('keydown', onKey);

  window.CRG = {
    render: function (h, p, c) {
      stop();
      host = h; P = p; ctx = c; side = p.it.map(function () { return 0 }); boat = []; at = 0; cnt = 0; hist = []; solved = false; hintSet = null;
      draw();
      host.onclick = function (e) {
        var t = e.target.closest('.rv-tok'); if (t) return tap(+t.dataset.i);
        if (e.target.closest('#rvGo')) return go();
        if (e.target.closest('#rvUndo')) return undo();
      };
    },
    hint: function () {   // 가장 적은 길의 다음 건너기: 누구를 태울지
      if (solved || busy) return false;
      var w = path(side, at); if (!w || !w.length) return false;
      var g = w[0]; hintSet = g.slice();
      paint();
      ctx.msg('💡 <b>' + list(g) + '</b>' + (bat(nm(g[g.length - 1])) ? '을' : '를') + (g.length > 1 ? ' 함께' : '') + ' 태우고 건너 보세요. (여기서부터 가장 적게: ' + w.length + '번)');
      return true;
    },
    reveal: function () {   // 지금 상태에서 가장 적은 길로 저절로 건너 보임
      if (solved || busy) return;
      var w = path(side, at);
      if (!w) { side = P.it.map(function () { return 0 }); at = 0; cnt = 0; hist = []; w = path(side, at) }
      auto = true; busy = true; hintSet = null; ctx.msg('가장 적은 횟수로 건너는 방법을 보여 줄게요…');
      var gap = calm() ? 450 : 650;
      function step() {
        if (!alive() || solved) { busy = false; return }
        var g = w.shift(); if (!g) { busy = false; return }
        boat = g.slice(); paint();
        later(function () { if (!alive()) return; go(function () { busy = true; if (!solved) later(step, gap); else busy = false }) }, gap);
      }
      step();
    }
  };
})();
