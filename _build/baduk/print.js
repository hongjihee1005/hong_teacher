/* 바둑 학습관 › 종이 바둑판 인쇄 (2026-12-07)
   A4 세로 한 쪽 = SVG 하나(mm 단위, 210×297). 바둑판 5·7줄은 한 쪽에 둘, 9·13줄은 하나.
   돌은 네모 칸에 그린 동그라미 — 곧은 선만 따라 잘라도 되고(네모 한 변 = 판 한 칸보다 조금 작음), 판의 점에 놓아도 이웃 돌과 겹치지 않음.
   화점은 GO.stars(학습관과 같은 자리), 좌표는 학습관 점 이름과 같음(왼쪽부터 a b c …, i는 뺌 · 아래부터 1 2 3 …). 설정은 localStorage hj-baduk-print-v1 */
(function () {
  'use strict';
  var GO = window.GO, KEY = 'hj-baduk-print-v1';
  var SIZE = { /* s = 한 칸(mm), per = 한 쪽에 몇 판, k = 한 사람(색)마다 돌 수, goal = 따먹기 목표 */
    5: { s: 19, per: 2, k: 13, rule: '따먹기 바둑 · 먼저 1개 따내면 이겨요' },
    7: { s: 14, per: 2, k: 25, rule: '따먹기 바둑 · 먼저 3개 따내면 이겨요' },
    9: { s: 20, per: 1, k: 41, rule: '따먹기 바둑은 먼저 5개 · 집 바둑은 끝나고 집과 돌을 세어요' },
    13: { s: 13, per: 1, k: 85, rule: '집 바둑 · 둘 다 통과하면 끝, 판 위의 돌과 둘러싼 집을 세어요' }
  };
  var st = { n: 7, coord: 1, boards: 1, black: 'fill', sets: 1 };
  try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in o) if (k in st) st[k] = o[k]; } catch (e) {}
  if (!SIZE[st.n]) st.n = 7;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var W = 210, H = 297, M = 12, TOP = 24, BOT = 16; /* 쪽 여백·머리 띠·꼬리 띠 */
  function f(x) { return Math.round(x * 100) / 100; }
  function txt(x, y, t, sz, o) { o = o || {}; return '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + sz + '"' + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.w ? ' font-weight="' + o.w + '"' : '') + ' fill="' + (o.c || '#222') + '">' + t + '</text>'; }
  function page(inner, kind, title) {
    return '<svg class="bkp-page bkp-' + kind + '" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" font-family="Pretendard Variable,Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif" role="img" aria-label="' + title + '">' +
      '<rect width="' + W + '" height="' + H + '" fill="#fff"/>' + inner + '</svg>';
  }
  function head(t) {
    return txt(M, M + 7, t, 6.2, { w: 700 }) + txt(W - M, M + 7, '이름 : ____________', 5, { a: 'end', c: '#444' }) +
      '<line x1="' + M + '" y1="' + (M + 10.5) + '" x2="' + (W - M) + '" y2="' + (M + 10.5) + '" stroke="#bbb" stroke-width=".3"/>';
  }

  /* 판 하나: 가운데 (cx, cy) */
  function board(n, s, cx, cy, coord) {
    var L = (n - 1) * s, x0 = cx - L / 2, y0 = cy - L / 2, o = '', pad = s * 0.62;
    o += '<rect x="' + f(x0 - pad) + '" y="' + f(y0 - pad) + '" width="' + f(L + 2 * pad) + '" height="' + f(L + 2 * pad) + '" rx="2" fill="#F3DDA8" stroke="#8A6A33" stroke-width=".4"/>';
    for (var k = 0; k < n; k++) {
      var w = (k === 0 || k === n - 1) ? 0.8 : 0.4;
      o += '<line x1="' + f(x0) + '" y1="' + f(y0 + k * s) + '" x2="' + f(x0 + L) + '" y2="' + f(y0 + k * s) + '" stroke="#222" stroke-width="' + w + '" stroke-linecap="square"/>';
      o += '<line x1="' + f(x0 + k * s) + '" y1="' + f(y0) + '" x2="' + f(x0 + k * s) + '" y2="' + f(y0 + L) + '" stroke="#222" stroke-width="' + w + '" stroke-linecap="square"/>';
    }
    GO.stars(n).forEach(function (i) { o += '<circle cx="' + f(x0 + (i % n) * s) + '" cy="' + f(y0 + Math.floor(i / n) * s) + '" r="' + f(Math.max(1, s * 0.07)) + '" fill="#222"/>'; });
    if (coord) {
      var fs = Math.min(4.2, s * 0.28), gap = pad + fs * 0.9;
      for (k = 0; k < n; k++) {
        o += txt(x0 + k * s, y0 + L + gap + fs * 0.35, GO.COL[k], fs, { a: 'middle', c: '#666' });
        o += txt(x0 - gap, y0 + k * s + fs * 0.35, String(n - k), fs, { a: 'middle', c: '#666' });
      }
    }
    return o;
  }

  function boardPages() {
    var n = st.n, z = SIZE[n], out = [], area = H - M - TOP - BOT - M, cx = W / 2;
    var title = n + '줄 바둑판';
    for (var b = 0; b < st.boards; b += z.per) {
      var inner = head(title + (st.boards > 1 ? ' · ' + (Math.floor(b / z.per) + 1) : '')), cnt = Math.min(z.per, st.boards - b);
      for (var j = 0; j < z.per; j++) {
        if (j >= cnt) break;
        var cy = M + TOP + area * (z.per === 1 ? 0.5 : (j === 0 ? 0.25 : 0.75));
        inner += board(n, z.s, cx, cy, st.coord);
      }
      inner += txt(W / 2, H - M - 4, '흑이 먼저, 한 수씩 번갈아 · 돌은 줄이 만나는 점에 놓아요 · ' + z.rule, 4, { a: 'middle', c: '#555' });
      out.push(page(inner, 'board', title));
    }
    return out;
  }

  function stone(cx, cy, r, c) {
    if (c === 'w') return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#fff" stroke="#222" stroke-width=".6"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 0.72) + '" fill="none" stroke="#bbb" stroke-width=".3"/>';
    if (st.black === 'gray') return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#8C8C8C" stroke="#222" stroke-width=".6"/>';
    if (st.black === 'line') return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#fff" stroke="#222" stroke-width="1.2"/>' + txt(cx, cy + r * 0.28, '흑', r * 0.8, { a: 'middle', c: '#999' });
    return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="#1A1A1A"/><circle cx="' + f(cx - r * 0.32) + '" cy="' + f(cy - r * 0.32) + '" r="' + f(r * 0.2) + '" fill="#555"/>';
  }
  function stonePages() {
    var n = st.n, z = SIZE[n], a = z.s * 0.94, r = a * 0.43, cols = Math.floor((W - 2 * M) / a);
    var rowsPer = Math.floor((H - 2 * M - TOP - BOT) / a), list = [], out = [];
    for (var t = 0; t < st.sets; t++) ['b', 'w'].forEach(function (c) { list.push({ c: c, k: z.k }); });
    var rows = []; /* 색마다 새 줄에서 시작 */
    list.forEach(function (g) { for (var i = 0; i < g.k; i += cols) rows.push({ c: g.c, m: Math.min(cols, g.k - i) }); });
    var nm = st.black === 'line' ? '흑돌(테두리만 — 색칠해서 써요)' : '흑돌';
    for (var p = 0; p < rows.length; p += rowsPer) {
      var part = rows.slice(p, p + rowsPer), x0 = (W - cols * a) / 2, y0 = M + TOP, inner = head(n + '줄 판 돌 · ' + nm + ' ' + z.k + '개 · 백돌 ' + z.k + '개' + (st.sets > 1 ? ' × ' + st.sets + '벌' : ''));
      part.forEach(function (row, ri) {
        var y = y0 + ri * a;
        for (var i = 0; i < row.m; i++) {
          var x = x0 + i * a;
          inner += '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(a) + '" height="' + f(a) + '" fill="none" stroke="#aaa" stroke-width=".25" stroke-dasharray="1.2 .8"/>' + stone(x + a / 2, y + a / 2, r, row.c);
        }
      });
      inner += txt(W / 2, H - M - 4, '✂ 점선을 따라 네모로 잘라요 · 두꺼운 종이(도화지)에 인쇄하면 쓰기 좋아요 · 바둑알·단추로 대신해도 돼요', 4, { a: 'middle', c: '#555' });
      out.push(page(inner, 'stone', n + '줄 판 돌'));
    }
    return out;
  }

  var host = document.getElementById('bkPrint'), prev = document.getElementById('bkPrev'), info = document.getElementById('bkInfo');
  function render() {
    var bp = boardPages(), sp = stonePages();
    host.innerHTML = bp.join('') + sp.join('');
    prev.innerHTML = '<div class="bkp-grp"><h3>바둑판 ' + bp.length + '쪽</h3><div class="bkp-row">' + bp.join('') + '</div></div>' +
      '<div class="bkp-grp"><h3>돌 ' + sp.length + '쪽</h3><div class="bkp-row">' + sp.join('') + '</div></div>';
    info.textContent = st.n + '줄 판 ' + st.boards + '장(' + bp.length + '쪽) · 돌 ' + st.sets + '벌(' + sp.length + '쪽) · 판 한 칸 ' + SIZE[st.n].s + ' mm';
    [].forEach.call(document.querySelectorAll('[data-k]'), function (b) { var on = String(st[b.dataset.k]) === b.dataset.v; b.classList.toggle('bkp-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]');
    if (b) { var v = b.dataset.v; st[b.dataset.k] = /^\d+$/.test(v) ? +v : v; save(); render(); return; }
    var p = e.target.closest('[data-print]');
    if (p) {
      var w = p.dataset.print; /* 고른 쪽만 인쇄용 자리에 넣음(마지막 쪽 뒤에 빈 쪽이 생기지 않게) */
      host.innerHTML = (w !== 'stone' ? boardPages().join('') : '') + (w !== 'board' ? stonePages().join('') : '');
      window.print();
    }
  });
  window.addEventListener('afterprint', function () { host.innerHTML = boardPages().join('') + stonePages().join(''); });
  render();
})();
