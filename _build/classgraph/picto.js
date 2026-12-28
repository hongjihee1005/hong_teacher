/* 그림그래프 만들기(2026-12-28 선생님 요청 '아이들이 그림그래프를 만들 수 있는 프로그램'): 표 쓰기 → 그림 고르기 → 그림 놓기 → 완성
   그래프가 저절로 그려지지 않음 — 아이가 그림을 하나씩 놓고, 살펴보기는 어느 줄을 다시 볼지만 알려 줌. 그림 IMG는 build.py가 넣음 */
(function () {
  'use strict';
  var KEY = 'hj-picto-v1', $ = function (i) { return document.getElementById(i) }, esc = CG.esc, N = CG.N, jo = CG.jo;
  var PIC = [['straw', '딸기'], ['apple', '사과'], ['mandarin', '귤'], ['melon2', '수박'], ['cookie', '과자'], ['pizza', '피자'], ['note', '책'], ['ball2', '공'], ['gift', '선물'], ['balloon', '풍선'], ['robot', '장난감'], ['btn', '단추'], ['ta', '나무'], ['flw', '꽃'], ['clov', '풀잎'], ['acorn', '도토리'], ['shell', '조개'], ['octo', '문어'], ['duck', '오리'], ['bus', '버스'], ['cup', '컵'], ['face', '웃는 얼굴'], ['cir', '동그라미'], ['trb', '세모']];
  var UNITS = [[10, 1], [5, 1], [100, 10], [100, 10, 1], [1000, 100], [1000, 100, 10]], SZ = { 2: [1, .6], 3: [1, .72, .48] }, NM = { 2: ['큰 그림', '작은 그림'], 3: ['큰 그림', '중간 그림', '작은 그림'] }, MAX = 40, US = ['명', '개', '권', '그루', '마리', '상자'];
  var EX = [{ t: '3학년이 좋아하는 과일', u: '명', rows: [['딸기', 34], ['사과', 21], ['귤', 16], ['수박', 25]], pic: 'face' }, { t: '일주일 동안 빌린 책의 수', u: '권', rows: [['월요일', 23], ['화요일', 31], ['수요일', 14], ['목요일', 27], ['금요일', 40]], pic: 'note' }, { t: '마을별 나무의 수', u: '그루', rows: [['햇살 마을', 240], ['별빛 마을', 310], ['달님 마을', 150], ['바다 마을', 420]], pic: 'ta' }, { t: '농장별 사과 생산량', u: '상자', rows: [['푸른 농장', 132], ['초록 농장', 205], ['하늘 농장', 241]], pic: 'apple' }];
  var S = blank(), tool = 0, hist = [], bad = -1, okd = {}, drag = null, pop = '', geo = null, armed = false;
  try { var o = JSON.parse(localStorage.getItem(KEY)); if (o && o.rows && o.put) S = o } catch (e) {}
  function blank() { return { t: '', u: '명', rows: [['', ''], ['', ''], ['', '']], pic: '', own: '', un: null, put: [], st: 0, no: 0, tb: 0, f1: '', f2: '', nm: '' } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) {} }
  function src(k) { return k === 'own' ? S.own : IMG[k] }
  function units() { return S.un == null ? null : UNITS[S.un] }
  function val(i) { var U = units(); return (S.put[i] || []).reduce(function (a, c, k) { return a + c * U[k] }, 0) }
  function cnt(i) { return (S.put[i] || []).reduce(function (a, c) { return a + c }, 0) }
  function clear() { var U = units(); S.put = S.rows.map(function () { return U ? U.map(function () { return 0 }) : [] }); hist = []; okd = {}; bad = -1 }
  function need(v, U) { var c = 0; U.forEach(function (u) { c += Math.floor(v / u); v %= u }); return [c, v] }
  function fits(U) { var r = 0; S.rows.forEach(function (x) { var q = need(+x[1], U); if (q[1]) r = r || ['rest', x]; else if (q[0] > 27) r = r || ['many', x] }); return r }
  /* ① 표 */
  function tableOk() {
    var R = S.rows.filter(function (r) { return String(r[0]).trim() || r[1] !== '' });
    if (!S.t.trim()) return ['무엇을 조사했는지 제목을 써 주세요.', 'pT']; if (R.length < 2) return ['항목을 두 가지보다 많거나 같게 써 주세요.', 'n']; if (R.some(function (r) { return !String(r[0]).trim() })) return ['이름이 빈 항목이 있어요.', 'n'];
    if (R.some(function (r) { return r[1] === '' })) return ['수가 빈 항목이 있어요. 없으면 0을 써요.', 'v']; if (!R.some(function (r) { return +r[1] })) return ['수가 모두 0이에요.', 'v']; if (!S.u.trim()) return ['단위를 써 주세요.', 'pU'];
    var k = S.rows; S.rows = R; var good = UNITS.some(function (U) { return !fits(U) }); S.rows = k; if (!good) return ['수가 커서 그림으로 나타내기 어려워요. 1000이 넘으면 1240처럼 일의 자리를 0으로 어림해 써 보세요.', 'v'];
    if (R.length !== S.rows.length) { S.put = S.put.filter(function (_, i) { return R.indexOf(S.rows[i]) >= 0 }); S.rows = R } return null;
  }
  function drawRows() {
    $('pR').innerHTML = S.rows.map(function (r, i) { return '<div><input data-n="' + i + '" maxlength="8" value="' + esc(r[0]) + '" placeholder="항목 ' + (i + 1) + '" aria-label="항목 ' + (i + 1) + ' 이름"><input data-v="' + i + '" maxlength="4" inputmode="numeric" value="' + esc(r[1]) + '" placeholder="수" aria-label="항목 ' + (i + 1) + '의 수"><span>' + esc(S.u) + '</span><button type="button" data-del="' + i + '" aria-label="항목 ' + (i + 1) + ' 빼기"' + (S.rows.length < 3 ? ' disabled' : '') + '>✕</button></div>' }).join('');
    $('pAdd').hidden = S.rows.length > 7; total();
  }
  function total() { $('pS').textContent = '합계 ' + S.rows.reduce(function (a, r) { return a + (+r[1] || 0) }, 0) + S.u; document.querySelectorAll('#pR span').forEach(function (e) { e.textContent = S.u }); document.querySelectorAll('[data-u]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.u === S.u)) }) }
  function drawTable() { $('pT').value = S.t; $('pU').value = US.indexOf(S.u) < 0 ? S.u : ''; drawRows(); $('pM1').textContent = '' }
  /* ② 그림과 단위 */
  function im(k, z) { return '<img src="' + src(k) + '" alt="" style="width:' + z * 100 + '%">' }
  function drawPick() {
    $('pG').innerHTML = PIC.map(function (p) { return '<button type="button" data-p="' + p[0] + '" aria-pressed="' + (S.pic === p[0]) + '" aria-label="' + p[1] + '" title="' + p[1] + '">' + im(p[0], 1) + '</button>' }).join('') + '<button type="button" class="own" data-p="own" aria-pressed="' + (S.pic === 'own') + '">' + (S.own ? im('own', 1) : '') + '<b>' + (S.own ? '다시 그리기' : '내가 그리기') + '</b></button>';
    var k = S.pic || 'cir';
    $('pN').innerHTML = UNITS.map(function (U, i) { return '<button type="button" data-un="' + i + '" aria-pressed="' + (S.un === i) + '">' + U.map(function (u, j) { return '<span><i>' + im(k, SZ[U.length][j]) + '</i>' + u + esc(S.u) + '</span>' }).join('') + '</button>' }).join(''); pickMsg();
  }
  function pickMsg() {
    var m = '', U = units(), f = U && fits(U), g = $('pM2'); g.className = 'ms';
    if (!S.pic) m = '먼저 그림을 골라요. 조사한 것과 어울리는 그림이 좋아요.'; else if (!U) m = '큰 그림과 작은 그림이 얼마를 나타낼지 정해요.';
    else if (f) { g.className = 'ms no'; m = f[0] === 'rest' ? '‘' + f[1][0] + '’ ' + f[1][1] + S.u + jo(S.u, '은', '는') + ' 이 그림들로 딱 맞게 나타낼 수 없어요. 더 작은 수를 나타내는 그림이 필요해요.' : '‘' + f[1][0] + '’ ' + f[1][1] + S.u + jo(S.u, '을', '를') + ' 나타내려면 그림을 너무 많이 놓아야 해요. 더 큰 수를 나타내는 그림을 골라요.' } else m = '좋아요. 이제 그림을 놓을 수 있어요.';
    $('pM2').textContent = m; $('pGo2').disabled = !S.pic || !U || !!f;
  }
  /* 그래프 한 장(놓는 화면·완성·인쇄·그림 저장이 함께 씀) */
  function graph(W, H, o) {
    var n = S.rows.length, U = units(), sz = SZ[U.length], z = o.z || Math.max(15, Math.min(38, W / 36)), top = o.title ? z * 2.5 : 0, bot = o.leg ? z * 2.7 : 0, lw = Math.min(W * .27, z * 7.6), rh = (H - top - bot - 4) / n, x0 = lw + z * .7, rw = W - x0 - z * .6, s, h = '', pre = o.id || 'g', D = [], wd = function (c, q) { return c * q * 1.06 }, i, k;
    function lay(s) { var pos = [], ln = Math.max(1, Math.floor(rh / (s * 1.05))); for (var i = 0; i < n; i++) { var x = 0, l = 0, P = []; for (var k = 0; k < U.length; k++) for (var c = 0; c < S.put[i][k]; c++) { var w = wd(sz[k], s); if (x + w > rw && x) { l++; x = 0 } if (l >= ln) return null; P.push([x + w / 2, l, k, sz[k] * s, c]); x += w } P.ln = l + 1; pos.push(P) } return pos }
    for (s = Math.min(rh * .86, W * .085); s > 8 && !(D = lay(s)); s *= .96); D = D || S.rows.map(function () { return [] });
    h += '<defs><image id="' + pre + 'i" href="' + src(S.pic) + '" x="-.5" y="-.5" width="1" height="1"/></defs>'; if (o.title) h += CG.T(W / 2, z * 1.5, S.t, Math.min(z * 1.45, W * 1.05 / Math.max(6, S.t.length)));
    h += CG.R(2, top + 2, W - 4, rh * n, '#fff', 12);
    for (i = 0; i < n; i++) {
      var y = top + 2 + rh * i, nm = String(S.rows[i][0]), nz = Math.min(z, lw * .92 / Math.max(2, nm.length) * 1.1), st = !o.play ? '' : okd[i] ? '#E4F2E2' : bad === i ? '#FBE3DC' : '';
      if (st) h += '<rect x="3" y="' + (y + 1) + '" width="' + (W - 6) + '" height="' + (rh - 2) + '" fill="' + st + '" rx="10"/>'; if (i) h += CG.L('M4 ' + CG.n(y) + 'H' + CG.n(W - 4), '#CFC5AE', 2);
      var two = o.num && rh > z * 2.2; h += CG.T(lw / 2, y + rh / 2 + (o.num ? (two ? -z * .12 : z * .36) : z * .36), !two && o.num ? nm + ' ' + S.rows[i][1] : nm, two || !o.num ? nz : Math.min(nz, lw * .92 / (nm.length + 4) * 1.4)); if (two) h += CG.T(lw / 2, y + rh / 2 + z * 1.02, S.rows[i][1] + S.u, z * .92, '#6B6A60');
      if (o.play) h += '<rect data-r="' + i + '" x="2" y="' + y + '" width="' + (W - 4) + '" height="' + rh + '" fill="transparent" tabindex="0" role="button" aria-label="' + esc(nm) + ' 줄에 그림 놓기, 지금 ' + cnt(i) + '개"/>';
      var P = D[i], lh = Math.min(s * 1.05, rh / P.ln); P.forEach(function (q) { var id = i + '-' + q[2] + '-' + q[4]; h += '<g transform="translate(' + CG.n(x0 + q[0]) + ' ' + CG.n(y + rh / 2 + (q[1] - (P.ln - 1) / 2) * lh) + ') scale(' + CG.n(q[3]) + ')"' + (o.play ? ' data-i="' + id + '"' + (id === pop ? ' class="pop"' : '') : '') + '><use href="#' + pre + 'i"/></g>' });
      if (o.play && okd[i]) h += '<g transform="translate(' + (W - z * 1.3) + ' ' + CG.n(y + rh / 2) + ')"><circle r="' + CG.n(z * .66) + '" fill="#3E8E4E"/><path d="M' + [-.3, .02].map(function (v) { return CG.n(v * z) }) + 'L' + [-.06, .26].map(function (v) { return CG.n(v * z) }) + 'L' + [.32, -.24].map(function (v) { return CG.n(v * z) }) + '" fill="none" stroke="#fff" stroke-width="' + CG.n(z * .17) + '" stroke-linecap="round" stroke-linejoin="round"/></g>';
    }
    h += CG.L('M' + CG.n(lw) + ' ' + CG.n(top + 2) + 'v' + CG.n(rh * n), '#CFC5AE', 2);
    if (o.leg) { var b = z * 2, w = U.map(function (u, j) { return b * sz[j] + z * .5 + (String(u).length * .62 + S.u.length) * z + z * 1.8 }), x = (W - w.reduce(function (a, c) { return a + c }, 0) + z * 1.8) / 2; U.forEach(function (u, j) { var q = b * sz[j]; h += '<g transform="translate(' + CG.n(x + q / 2) + ' ' + CG.n(H - z * 1.15) + ') scale(' + CG.n(q) + ')"><use href="#' + pre + 'i"/></g>' + CG.T(x + q + z * .4, H - z * .8, u + S.u, z, N, 'start'); x += w[j] }) }
    if (o.play) geo = { top: top + 2, rh: rh, n: n, s: s }; return h;
  }
  function svg(W, H, o) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="' + esc(S.t) + ' 그림그래프">' + (o.css || '') + graph(W, H, o) + '</svg>' }
  /* ③ 놓기 */
  function drawTools() { var U = units(), L = NM[U.length]; $('pB').innerHTML = U.map(function (u, j) { return '<button type="button" data-tool="' + j + '" aria-pressed="' + (tool === j) + '"><i>' + im(S.pic, SZ[U.length][j]) + '</i><b>' + u + esc(S.u) + '</b><small>' + L[j] + '</small></button>' }).join('') + '<button type="button" class="er" data-tool="x" aria-pressed="' + (tool === 'x') + '"><b>빼기</b><small>놓은 그림을 눌러요</small></button>' }
  function board() { var b = $('pBd'), W = b.clientWidth, H = b.clientHeight; if (!W || !H) return; var f = document.activeElement, r = f && f.dataset ? f.dataset.r : null, v = $('pV'); v.setAttribute('viewBox', '0 0 ' + W + ' ' + H); v.innerHTML = graph(W, H, { play: 1, num: 1, id: 'p' }); pop = ''; if (r != null) { var q = v.querySelector('[data-r="' + r + '"]'); if (q) q.focus({ preventScroll: true }) } $('pUn').disabled = !hist.length; $('pZ').disabled = !S.rows.some(function (_, i) { return cnt(i) }) }
  function say(t, c) { $('pM3').textContent = t; $('pM3').className = 'ms' + (c ? ' ' + c : '') }
  function hello() { say('큰 그림이나 작은 그림을 고르고 놓을 줄을 눌러요. 끌어다 놓아도 돼요.') }
  function snap() { hist.push(JSON.stringify(S.put)); if (hist.length > 80) hist.shift() }
  function touched(i) { delete okd[i]; if (bad === i) bad = -1; $('pGo3').textContent = '살펴보기'; armed = false }
  function add(i, k) { if (cnt(i) >= MAX) { say('한 줄에 그림이 너무 많아요. 작은 그림을 큰 그림으로 바꿀 수 있는지 보세요.', 'no'); return } snap(); S.put[i][k]++; pop = i + '-' + k + '-' + (S.put[i][k] - 1); touched(i); hello(); save(); board() }
  function take(i, k) { if (!S.put[i][k]) return; snap(); S.put[i][k]--; touched(i); hello(); save(); board() }
  function rowAt(x, y) { var r = $('pBd').getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return -1; var i = Math.floor((y - r.top - geo.top) / geo.rh); return i >= 0 && i < geo.n ? i : -1 }
  function check() {
    var U = units(), i, k, L = NM[U.length]; okd = {}; bad = -1; var m = '';
    S.rows.forEach(function (r, i) { var ex = false; for (k = 1; k < U.length; k++) if (S.put[i][k] >= U[k - 1] / U[k]) ex = true; if (val(i) === +r[1] && !ex) okd[i] = 1 });
    for (i = 0; i < S.rows.length && bad < 0; i++) if (!okd[i]) {
      var q = '‘' + S.rows[i][0] + '’ 줄'; bad = i; if (!cnt(i)) { m = q + '이 비어 있어요.'; break } if (val(i) !== +S.rows[i][1]) { m = q + '의 그림은 모두 ' + val(i) + S.u + jo(S.u, '을', '를') + ' 나타내요. 표의 수와 견주어 보세요.'; break }
      for (k = 1; k < U.length; k++) if (S.put[i][k] >= U[k - 1] / U[k]) { m = q + '을 보세요. ' + L[k] + ' ' + U[k - 1] / U[k] + '개는 ' + L[k - 1] + ' 몇 개와 같을까요?'; break }
    }
    if (bad < 0) { armed = true; say('모든 줄이 표의 수와 같아요!', 'ok'); $('pGo3').textContent = '완성하기' } else say(m, 'no'); board();
  }
  /* ④ 완성 */
  function drawDone() { ['f1', 'f2', 'nm'].forEach(function (k) { $('p' + k).value = S[k] }); $('pTb').setAttribute('aria-pressed', String(!!S.tb)); $('pNo').setAttribute('aria-pressed', String(!!S.no)); paper() }
  function tbl() { return '<table><tr><th>항목</th>' + S.rows.map(function (r) { return '<td>' + esc(r[0]) + '</td>' }).join('') + '<td>합계</td></tr><tr><th>수(' + esc(S.u) + ')</th>' + S.rows.map(function (r) { return '<td>' + esc(r[1]) + '</td>' }).join('') + '<td>' + S.rows.reduce(function (a, r) { return a + +r[1] }, 0) + '</td></tr></table>' }
  function page(id) { var f = [S.f1, S.f2].filter(function (x) { return x.trim() }); return '<div class="pp"><div class="nmx">' + (S.nm.trim() ? '만든 사람: ' + esc(S.nm) : '____학년 ____반 ____번 이름 ____________') + '</div><h1>' + esc(S.t) + '</h1>' + (S.tb ? tbl() : '') + '<div class="gr">' + svg(1010, S.tb ? 372 : 462, { leg: 1, num: S.no, z: 23, id: id }) + '</div><div class="fd"><b>그래프를 보고 알게 된 점</b>' + (f.length ? f.map(function (x) { return '<p>' + esc(x) + '</p>' }).join('') : '<i></i><i></i>') + '</div></div>' }
  function paper() { $('pP').innerHTML = page('d'); fit() }
  function fit() { var b = $('pPw'); if (!b.clientWidth) return; $('pP').style.zoom = innerWidth < 900 ? b.clientWidth / 1123 : Math.min((b.clientWidth - 12) / 1123, (b.clientHeight - 12) / 794) }
  function png() {
    var W = 1280, H = 800, f = (document.querySelector('style').textContent.match(/@font-face\{font-family:cgF;[^}]*\}/) || [''])[0], s = svg(W, H, { title: 1, leg: 1, num: S.no, z: 32, id: 'q', css: '<style>' + f + 'text{font-family:cgF,sans-serif;font-weight:900}</style><rect width="1280" height="800" fill="#FBF7EE"/>' }), g = new Image();
    g.onload = function () { setTimeout(function () { var c = document.createElement('canvas'); c.width = W * 1.5; c.height = H * 1.5; var x = c.getContext('2d'); x.scale(1.5, 1.5); x.drawImage(g, 0, 0, W, H); c.toBlob(function (b) { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'pictograph.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href) }, 4000); $('pM4').textContent = '그림 파일로 저장했어요.' }) }, 150) };
    g.onerror = function () { $('pM4').textContent = '이 기기에서는 그림으로 저장할 수 없어요. 인쇄를 써 주세요.' }; g.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
  }
  /* 차례 */
  function reach() { var k = S.t && S.rows.length > 1 && S.rows.every(function (r) { return String(r[0]).trim() && r[1] !== '' }) ? 1 : 0; if (k && S.pic && units() && !fits(units()) && S.put.length === S.rows.length) k = 2; if (k === 2 && S.rows.every(function (r, i) { return val(i) === +r[1] && need(+r[1], units())[0] === cnt(i) })) k = 3; return k }
  function go(k) {
    S.st = k; save(); document.body.dataset.st = k; [0, 1, 2, 3].forEach(function (i) { $('st' + i).hidden = i !== k }); if (k === 2) { if (S.put.length !== S.rows.length) clear(); tool = 0; okd = {}; bad = -1; armed = false; $('pGo3').textContent = '살펴보기'; hello(); drawTools(); $('pH').textContent = S.t; board() } else if (k === 1) drawPick(); else if (k === 0) drawTable(); else drawDone(); nav(); if (innerWidth < 900) scrollTo(0, 0);
  }
  function nav() { var m = reach(); document.querySelectorAll('[data-go]').forEach(function (b) { var i = +b.dataset.go; b.disabled = i > m && i !== S.st; if (i === S.st) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current') }) }
  function use(d, pic) { S = blank(); S.t = d.t; S.u = d.u; S.rows = d.rows.map(function (r) { return [r[0], +r[1]] }); if (pic) S.pic = pic; hist = []; save(); drawTable(); nav() }
  function dirty() { return S.rows.some(function (r) { return r[0] !== '' || r[1] !== '' }) }
  function sure(q, y, f) { if (dirty()) BK.ask(q, y, f); else f() }
  function cls() { var D = CG.load(); if (!D) return null; var R = CG.rows(D).filter(function (r) { return r[0] !== '' }).slice(0, 8); return R.length > 1 && !/°/.test(D.u) && R.every(function (r) { return +r[1] >= 0 && +r[1] % 1 === 0 && +r[1] < 10000 }) ? { t: D.t, u: D.u, rows: R } : null }
  /* 내가 그리기 */
  var P = { c: '#D9544A', w: 16, on: false, l: null, h: [] };
  function pad() { var d = $('pD'); d.showModal(); var x = $('pC').getContext('2d'); x.clearRect(0, 0, 400, 400); P.h = [] }
  function pt(e) { var c = $('pC'), r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 400 / r.width, (e.clientY - r.top) * 400 / r.height] }
  function line(a, b) { var x = $('pC').getContext('2d'); x.globalCompositeOperation = P.c === 'x' ? 'destination-out' : 'source-over'; x.strokeStyle = P.c === 'x' ? '#000' : P.c; x.lineWidth = P.c === 'x' ? 44 : P.w; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1] + .01); x.stroke() }
  function keep() {
    var c = $('pC'), d = c.getContext('2d').getImageData(0, 0, 400, 400).data, a = 400, b = 400, e = -1, f = -1, i, x, y; for (i = 3; i < d.length; i += 4) if (d[i] > 20) { x = (i >> 2) % 400; y = (i >> 2) / 400 | 0; if (x < a) a = x; if (x > e) e = x; if (y < b) b = y; if (y > f) f = y }
    if (e < 0) { $('pDm').textContent = '아직 그린 것이 없어요.'; return } var m = Math.max(e - a, f - b) + 8, o = document.createElement('canvas'); o.width = o.height = 200; o.getContext('2d').drawImage(c, (a + e) / 2 - m / 2, (b + f) / 2 - m / 2, m, m, 0, 0, 200, 200); S.own = o.toDataURL('image/png'); S.pic = 'own'; save(); $('pD').close(); drawPick(); nav();
  }
  $('pC').addEventListener('pointerdown', function (e) { e.preventDefault(); this.setPointerCapture(e.pointerId); P.h.push(this.getContext('2d').getImageData(0, 0, 400, 400)); if (P.h.length > 20) P.h.shift(); P.on = e.pointerId; P.l = pt(e); line(P.l, P.l); $('pDm').textContent = '' });
  $('pC').addEventListener('pointermove', function (e) { if (P.on !== e.pointerId) return; var q = pt(e); line(P.l, q); P.l = q });
  ['pointerup', 'pointercancel'].forEach(function (k) { $('pC').addEventListener(k, function () { P.on = false }) });
  /* 누르기 */
  document.addEventListener('input', function (e) {
    var t = e.target, d = t.dataset, i; if (t.id === 'pT') S.t = t.value; else if (t.id === 'pU') { S.u = t.value.trim() || '명'; total() } else if (d.n != null) S.rows[+d.n][0] = t.value; else if (d.v != null) { var v = t.value.replace(/[^0-9]/g, ''); if (v !== t.value) t.value = v; S.rows[+d.v][1] = v === '' ? '' : +v; total() } else if (t.id === 'pf1' || t.id === 'pf2' || t.id === 'pnm') { S[t.id.slice(1)] = t.value; paper() } else return; $('pM1').textContent = ''; save(); nav();
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target, d = t.dataset || {}; if (S.st === 0 && e.key === 'Enter' && !e.isComposing && (d.n != null || d.v != null)) { e.preventDefault(); var L = [].slice.call($('pR').querySelectorAll('input')), k = L.indexOf(t) + 1; if (L[k]) L[k].focus(); else if (S.rows.length < 8) { S.rows.push(['', '']); drawRows(); $('pR').querySelectorAll('input')[k].focus() } return }
    if (S.st !== 2 || BK.asking()) return; if (d.r != null && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); var i = +d.r; if (tool === 'x') { for (var j = S.put[i].length - 1; j >= 0; j--) if (S.put[i][j]) { take(i, j); break } } else add(i, tool) } else if (/^[1-3]$/.test(e.key) && +e.key <= units().length) { tool = +e.key - 1; drawTools() }
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var d = b.dataset, i;
    if (d.go) { if (+d.go > 0 && S.st === 0) { i = tableOk(); if (i) { $('pM1').textContent = i[0]; return } drawRows() } go(Math.min(+d.go, reach())) }
    else if (d.u) { S.u = d.u; $('pU').value = ''; save(); total() } else if (d.del) { S.rows.splice(+d.del, 1); S.put.splice(+d.del, 1); save(); drawRows(); nav() } else if (b.id === 'pAdd') { S.rows.push(['', '']); drawRows(); $('pR').lastChild.firstChild.focus() }
    else if (d.ex) sure('지금 쓴 표를 지우고 예시로 바꿀까요?', '예시로 바꾸기', function () { use(EX[+d.ex], EX[+d.ex].pic) }); else if (b.id === 'pCl') sure('지금 쓴 표를 지우고 우리 반 자료로 바꿀까요?', '우리 반 자료 넣기', function () { use(cls()) });
    else if (b.id === 'pGo1') { i = tableOk(); if (i) { $('pM1').textContent = i[0]; var q = i[1] === 'n' ? [].filter.call($('pR').querySelectorAll('[data-n]'), function (x) { return !x.value.trim() })[0] : i[1] === 'v' ? [].filter.call($('pR').querySelectorAll('[data-v]'), function (x) { return x.value === '' })[0] : $(i[1]); if (q) q.focus(); return } if (units() && fits(units())) { S.un = null; S.put = [] } go(1) }
    else if (d.p) { if (d.p === 'own') { pad(); return } S.pic = d.p; save(); drawPick(); nav() } else if (d.un) { if (S.un !== +d.un) { S.un = +d.un; clear() } save(); drawPick(); nav() } else if (b.id === 'pGo2') go(2)
    else if (d.tool) { tool = d.tool === 'x' ? 'x' : +d.tool; drawTools() } else if (b.id === 'pUn') { if (hist.length) { S.put = JSON.parse(hist.pop()); okd = {}; bad = -1; armed = false; $('pGo3').textContent = '살펴보기'; hello(); save(); board() } } else if (b.id === 'pZ') { snap(); S.put = S.put.map(function (r) { return r.map(function () { return 0 }) }); okd = {}; bad = -1; armed = false; $('pGo3').textContent = '살펴보기'; hello(); save(); board() } else if (b.id === 'pGo3') { if (armed) go(3); else { check(); nav() } }
    else if (b.id === 'pTb') { S.tb = S.tb ? 0 : 1; save(); drawDone() } else if (b.id === 'pNo') { S.no = S.no ? 0 : 1; save(); drawDone() } else if (b.id === 'pPr') CG.print(page('r'), 'pq'); else if (b.id === 'pPn') png(); else if (b.id === 'pNew') BK.ask('지금 그래프를 지우고 새로 만들까요?', '새로 만들기', function () { var o = S.own; S = blank(); S.own = o; hist = []; go(0) });
    else if (d.pc) { P.c = d.pc; document.querySelectorAll('[data-pc]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)) }) } else if (b.id === 'pDu') { i = P.h.pop(); if (i) $('pC').getContext('2d').putImageData(i, 0, 0) } else if (b.id === 'pDx') $('pD').close(); else if (b.id === 'pDk') keep();
  });
  /* 끌어서 놓기: 도구에서 줄로, 놓은 그림은 다른 줄이나 판 밖으로 */
  function ghost(k, x, y) { var g = $('pGh'); if (k == null) { g.hidden = true; return } var s = geo.s * SZ[units().length][k]; g.hidden = false; g.src = src(S.pic); g.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (x - s / 2) + 'px;top:' + (y - s / 2) + 'px' }
  function hot(i) { document.querySelectorAll('#pV [data-r]').forEach(function (r) { r.setAttribute('fill', +r.dataset.r === i ? 'rgba(75,143,196,.16)' : 'transparent') }) }
  document.addEventListener('pointerdown', function (e) {
    if (S.st !== 2 || e.button) return; var t = e.target.closest('[data-tool]'), g = e.target.closest('#pV [data-i]'), r = e.target.closest('#pV [data-r]'); if (t && t.dataset.tool !== 'x') { tool = +t.dataset.tool; drag = { k: tool, from: -1 }; } else if (g) { var q = g.dataset.i.split('-'); drag = { k: +q[1], from: +q[0], row: +q[0] } } else if (r) drag = { k: null, from: -1, row: +r.dataset.r }; else return; drag.x = e.clientX; drag.y = e.clientY; drag.id = e.pointerId; if (t) { drawTools() } e.preventDefault();
  });
  document.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id || drag.k == null) return; if (!drag.mv && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 9) return; drag.mv = true; ghost(drag.k, e.clientX, e.clientY); hot(rowAt(e.clientX, e.clientY)) });
  document.addEventListener('pointerup', function (e) {
    var a = drag; if (!a || e.pointerId !== a.id) return; drag = null; ghost(null); var i = rowAt(e.clientX, e.clientY); if (a.mv) { if (a.from < 0) { if (i >= 0) add(i, a.k); else hot(-1) } else if (i === a.from) board(); else if (i < 0) take(a.from, a.k); else if (cnt(i) < MAX) { snap(); S.put[a.from][a.k]--; S.put[i][a.k]++; pop = i + '-' + a.k + '-' + (S.put[i][a.k] - 1); touched(a.from); touched(i); hello(); save(); board() } return }
    if (a.row == null || i !== a.row) return; if (tool === 'x') { if (a.k != null) take(a.row, a.k) } else add(a.row, tool);
  });
  document.addEventListener('pointercancel', function () { if (drag) { drag = null; ghost(null); hot(-1) } });
  $('pCl').hidden = !cls(); new ResizeObserver(function () { if (S.st === 2) board(); else if (S.st === 3) fit() }).observe(document.querySelector('main'));
  var c = location.hash === '#class' && cls(); if (location.hash) history.replaceState(null, '', location.pathname); if (c && (S.t !== c.t || JSON.stringify(S.rows) !== JSON.stringify(c.rows.map(function (r) { return [r[0], +r[1]] })))) { use(c); go(1) } else go(Math.min(S.st || 0, reach()));
})();
