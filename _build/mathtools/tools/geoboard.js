/* 지오보드: 못을 차례로 눌러 고무줄 걸기, 처음 못을 다시 누르면 닫힘. 넓이·둘레 */
window.TOOL = function (S) {
  var A = AR, N = 6, B = [], cur = null, area = false, CO = [A.C.red, '#2F6FA8', A.C.grn, A.C.pur, A.C.org, A.C.pnk], bx, by, bw;
  S.ctl('<div class="gp"><span class="lb">못</span>' + [5, 6, 7, 9, 11].map(function (n) { return '<button type="button" class="nb" data-n="' + n + '">' + n + '×' + n + '</button>' }).join('') + '</div><div class="gp"><button type="button" data-a="undo">되돌리기</button><button type="button" data-a="area" aria-pressed="false">넓이·둘레 보기</button><button type="button" data-a="clr">모두 지우기</button></div>');
  function ar(p) { var s = 0; p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1] }); return Math.abs(s) / 2 } function per(p) { var c = 0, ok = true; p.forEach(function (a, i) { var b = p[(i + 1) % p.length]; if (a[0] !== b[0] && a[1] !== b[1]) ok = false; c += Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) }); return ok ? c : 0 }
  function draw() {
    bw = Math.min(S.H - 24, S.W - 24); bx = (S.W - bw) / 2; by = (S.H - bw) / 2; var s = A.board(bx, by, bw, N, B.concat(cur ? [cur] : []), { first: cur && cur.p[0] }); if (area) B.forEach(function (b) { var X = 0, Y = 0, p = per(b.p), z = Math.min(26, bw / N * .3); b.p.forEach(function (q) { X += q[0] / b.p.length; Y += q[1] / b.p.length }); X = bx + bw * (X + .5) / N; Y = by + bw * (Y + .5) / N; s += '<g pointer-events="none">' + A.R(X - z * 2.6, Y - z * (p ? 1.35 : .8), z * 5.2, z * (p ? 2.75 : 1.6), 'rgba(255,253,246,.93)', 8) + A.T(X, Y + z * (p ? -.15 : .36), '넓이 ' + ar(b.p) + '칸', z, b.c) + (p ? A.T(X, Y + z * 1.02, '둘레 ' + p + '칸', z, b.c) : '') + '</g>' });
    S.svg.innerHTML = s; S.press('[data-n]', function (b) { return +b.dataset.n === N })
  }
  S.svg.addEventListener('pointerdown', function (e) {
    var p = S.at(e), i = Math.round((p[0] - bx) / bw * N - .5), j = Math.round((p[1] - by) / bw * N - .5); if (i < 0 || j < 0 || i >= N || j >= N) return;
    if (!cur) { cur = { p: [[i, j]], c: CO[B.length % 6], open: 1 }; S.say('다음 못을 눌러요. 동그라미 친 처음 못을 다시 누르면 도형이 닫혀요.') } else if (cur.p[0][0] === i && cur.p[0][1] === j) { if (cur.p.length < 3) { S.say('못이 3개는 있어야 도형이 돼요.'); return } if (!ar(cur.p)) { S.say('한 줄 위에만 있어서 도형이 안 돼요.'); return } delete cur.open; B.push(cur); cur = null; S.say('') } else { var l = cur.p[cur.p.length - 1]; if (l[0] === i && l[1] === j) return; cur.p.push([i, j]) } draw();
  });
  return { draw: draw, click: function (d) { if (d.n) { N = +d.n; B = []; cur = null } else if (d.a === 'undo') { if (cur) { cur.p.pop(); if (!cur.p.length) cur = null } else if (B.length) { cur = B.pop(); cur.open = 1 } } else if (d.a === 'area') { area = !area; S.press('[data-a=area]', area) } else { B = []; cur = null } draw() },
    set: function (o) { if (o.n) N = o.n; if (o.b) { B = o.b.map(function (p, i) { return { p: p, c: CO[i % 6] } }); cur = null } if (o.area != null) { area = o.area; S.press('[data-a=area]', area) } draw() } };
};
