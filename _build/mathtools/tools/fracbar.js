/* 분수 막대: 칸을 눌러 색칠, 크기가 같으면 점선으로 이어 보임 */
window.TOOL = function (S) {
  var A = AR, D0 = [1, 2, 3, 4, 6, 8, 12], rows, lab = true; function reset(L) { rows = L.map(function (n, i) { return { n: n, on: Array(n).fill(false), c: A.ROW[i % 8] } }) } reset(D0);
  S.ctl('<div class="gp"><span class="lb">막대 더하기</span>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (n) { return '<button type="button" class="nb" data-n="' + n + '" aria-label="' + n + '칸 막대">' + n + '</button>' }).join('') + '</div><div class="gp"><button type="button" data-a="lab" aria-pressed="true">글자 보이기</button><button type="button" data-a="clr">색칠 지우기</button><button type="button" data-a="reset">처음 막대로</button></div>');
  function gcd(a, b) { return b ? gcd(b, a % b) : a } function cnt(r) { return r.on.filter(Boolean).length }
  function draw() {
    var W = S.W, H = S.H, L = Math.max(88, Math.min(150, W * .16)), x = L, w = W - L - 52, m = rows.length, gp = Math.min(12, H * .02), h = Math.min(92, (H - 30 - gp * m) / Math.max(m, 1)), y = (H - (h + gp) * m) / 2, s = '', E = {};
    rows.forEach(function (r, i) {
      var k = cnt(r), g = k ? gcd(k, r.n) : 1, yy = y + i * (h + gp), z = Math.min(h * .4, 34, L * .235), c = k ? r.c : '#9A958A'; s += '<g data-r="' + i + '">' + A.bar(x, yy, w, h, r.n, r.on, r.c, lab, 1) + '</g>';
      if (!k || k === r.n) s += A.T(L * .5, yy + h / 2 + z * .42, k ? 1 : 0, z * 1.2, c); else if (g > 1) s += A.fr(L * .27, yy + h / 2 - z * .28, k, r.n, z, c) + A.T(L * .53, yy + h / 2 + z * .22, '=', z * .8, c) + A.fr(L * .77, yy + h / 2 - z * .28, k / g, r.n / g, z, c); else s += A.fr(L * .5, yy + h / 2 - z * .28, k, r.n, z, c);
      s += '<g class="mt-hit x" data-x="' + i + '" role="button" aria-label="이 막대 빼기"><rect x="' + (x + w + 6) + '" y="' + yy + '" width="44" height="' + h + '" fill="transparent"/>' + A.T(x + w + 28, yy + h / 2 + 7, '✕', 20, '#8C8779') + '</g>';
      if (k && r.on.slice(0, k).every(Boolean)) { var q = (k / g) + '/' + (r.n / g); (E[q] = E[q] || []).push([i, k / r.n]) }
    });
    Object.keys(E).forEach(function (q) { var e = E[q]; if (e.length > 1 && e[0][1] < 1) { var xx = x + w * e[0][1]; s += '<path d="M' + xx + ' ' + (y + e[0][0] * (h + gp) - 8) + 'V' + (y + e[e.length - 1][0] * (h + gp) + h + 8) + '" stroke="' + A.N + '" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round" pointer-events="none"/>' } });
    S.svg.innerHTML = s || A.T(W / 2, H / 2, '아래에서 막대를 더해요', 26, '#5F6B6C');
  }
  S.svg.addEventListener('click', function (e) { var x = e.target.closest('[data-x]'), j = e.target.closest('[data-j]'), r = e.target.closest('[data-r]'); if (x) rows.splice(+x.dataset.x, 1); else if (j && r) { var q = rows[+r.dataset.r]; q.on[+j.dataset.j] = !q.on[+j.dataset.j] } else return; draw() });
  return { draw: draw, click: function (d) { if (d.n) { if (rows.length > 11) { S.say('막대는 12개까지 놓을 수 있어요.'); return } rows.push({ n: +d.n, on: Array(+d.n).fill(false), c: A.ROW[rows.length % 8] }) } else if (d.a === 'lab') { lab = !lab; S.press('[data-a=lab]', lab) } else if (d.a === 'clr') rows.forEach(function (r) { r.on = r.on.map(function () { return false }) }); else reset(D0); draw() },
    set: function (o) { if (o.r) { rows = o.r.map(function (q, i) { return { n: q[0], on: Array(q[0]).fill(0).map(function (_, j) { return j < (q[1] || 0) }), c: A.ROW[(q[2] != null ? q[2] : i) % 8] } }) } draw() }, n: function (v) { var g = gcd(v, 60), d = 60 / g; reset([1]); if (d <= 12) this.set({ r: [[1, 0, 1], [2, d === 2 ? 1 : 0, 0], [d, v / g, 2]].filter(function (q, i) { return i !== 1 || d !== 2 }) }); else draw() } };
};
