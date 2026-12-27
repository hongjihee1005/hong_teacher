/* 사과 열다섯 그리기 (window.VIEW). 가운데 사과 상자 아홉, 양쪽에 15칸 눈금 — 가져간 상자의 사과가 쌓임. 끝나면 상자가 마방진 자리로 옮겨 감 */
window.VIEW = (function () {
  var A = FA, W = 900, H = 600, CX = 450, Q = 172, U = 32, GX = [84, 816], OR = [1, 2, 3, 4, 5, 6, 7, 8, 9], pk = [[], []];
  function at(L, v) { var i = L.indexOf(v); return [CX + (i % 3 - 1) * Q, 290 + (Math.floor(i / 3) - 1) * Q] }
  function mine(st, p) { return st.hs ? st.hs[p] : OR.filter(function (v) { return st.o[v] === p + 1 }) }
  function show(st, p, ov) { if (ov && ov.w === p + 1 && ov.line) return ov.line.slice(); var m = mine(st, p), s = pk[p].filter(function (v) { return m.indexOf(v) >= 0 }); return s.length || pk[p].t ? s : m.slice(-2) }
  return {
    size: function () { return [W, H] }, unit: ['파란 상자', '주황 상자'], icon: function (o) { return '<svg viewBox="-54 -54 116 120">' + A.crate(5, o) + '</svg>' },
    how: function (st) { return st.n ? '세 상자의 사과가 꼭 15개가 되면 이겨요.' : '가져올 사과 상자를 하나 눌러요.' }, big: function () { return '' },
    score: function (st) { return [mine(st, 0).length, mine(st, 1).length] },
    keep: function (a, b) { var h = a.hs || [[], []]; b.hs = [h[0].slice(), h[1].slice()]; b.hs[a.turn - 1].push(b.last); pk[a.turn - 1] = [] }, init: function () { pk = [[], []] },
    why: function (o) { return o.line ? '사과 ' + o.line.join(' + ') + ' = 15개예요.' : '상자를 다 가져갔는데 15를 만든 사람이 없어요.' },
    secret: '상자를 이렇게 놓으면 가로, 세로, 대각선이 모두 15예요. 세 개 잇기와 같은 놀이였어요!',
    draw: function (st, ui, E) {
      var h = '', ov = ui.over, L = ui.secret ? E.SQ : OR, ln = ov && ov.line || [];
      h += A.R(CX - Q * 1.5 - 14, 290 - Q * 1.5 - 14, Q * 3 + 28, Q * 3 + 28, '#C9AC74', 26) + A.R(CX - Q * 1.5 - 14, 290 - Q * 1.5 - 14, Q * 3 + 28, Q * 3 + 20, '#E2CD9C', 26);
      [0, 1].forEach(function (p) {
        var x = GX[p], y0 = 520, m = mine(st, p), s = show(st, p, ov), sum = 0, i, c = A.WD[p + 1], win = ov && ov.w === p + 1 && ln.length;
        h += A.R(x - 34, y0 - 15 * U - 8, 76, 15 * U + 20, '#24361a', 10, 'opacity=".22"') + A.R(x - 38, y0 - 15 * U - 12, 76, 15 * U + 20, '#6b4726', 10) + A.R(x - 28, y0 - 15 * U, 56, 15 * U, '#F4E8CC', 3);
        for (i = 1; i <= 15; i++) { h += '<path d="M' + (x - 28) + ' ' + (y0 - i * U) + 'h' + (i % 5 ? 14 : 56) + '" stroke="#B99B6B" stroke-width="' + (i % 5 ? 2 : 3) + '"/>'; if (i % 5 === 0) h += A.T(x + (p ? 58 : -58), y0 - i * U + (i === 15 ? 16 : 10), i, 27, '#fff', 'paint-order="stroke" stroke="#4E6B31" stroke-width="6" stroke-linejoin="round"') }
        s.forEach(function (v) { var a = '', j; for (j = 0; j < v; j++) a += '<use href="#fa" x="0" y="' + (-(sum + j) * U - U / 2) + '"/>'; h += A.R(x - 26, y0 - (sum + v) * U + 2, 52, v * U - 4, c[0], 8) + '<g class="st" transform="translate(' + x + ' ' + y0 + ')"><g>' + a + '</g></g>' + (v ? A.C(x + 25, y0 - sum * U - v * U / 2, 15, '#fff') + A.T(x + 25, y0 - sum * U - v * U / 2 + 8, v, 21, ['#2F5790', '#A04D0C'][p]) : ''); sum += v });
        if (sum > 15) h += A.T(x, 30, sum, 34, '#8E2C24', 'paint-order="stroke" stroke="#fff" stroke-width="7"'); 
        if (win) h += A.R(x - 38, y0 - 15 * U - 12, 76, 15 * U + 20, 'none', 10, 'stroke="#FFE27A" stroke-width="7"');
        var n = m.length, z = n > 4 ? 31 : 37; m.forEach(function (v, i) { var on = s.indexOf(v) >= 0, X = x + (i - (n - 1) / 2) * z; h += '<g data-k="' + 'ab'[p] + v + '" role="button" tabindex="0" aria-pressed="' + on + '" aria-label="' + ['파란', '주황'][p] + ' 상자 ' + v + ', 눈금에 ' + (on ? '쌓음' : '쌓아 보기') + '">' + A.R(X - z / 2 + 2, 545, z - 4, 42, on ? c[1] : '#F4E8CC', 7) + A.T(X, 575, v, 25, on ? '#fff' : A.N) + '</g>' });
      });
      if (ui.secret) [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]].forEach(function (r) { var vs = r.map(function (i) { return L[i] }), w = ln.length && vs.every(function (v) { return ln.indexOf(v) >= 0 }), a = at(L, vs[0]), b = at(L, vs[2]); if (w) h += '<path d="M' + a + 'L' + b + '" stroke="#FFE27A" stroke-width="26" stroke-linecap="round"/>' });
      OR.forEach(function (v) { var o = st.o[v], p = at(L, v), can = ui.human && !o; h += '<g data-k="v' + v + '" ' + (can ? 'role="button" tabindex="0"' : '') + ' aria-label="사과 ' + v + '개 상자' + (o ? ', ' + ['', '파란 쪽', '주황 쪽'][o] + '이 가져감' : '') + '" class="cr' + (can ? ' can' : '') + (v === st.last && !ov ? ' nw' : '') + (ov && ln.length && ln.indexOf(v) < 0 ? ' dm' : '') + '" style="transform:translate(' + p[0] + 'px,' + p[1] + 'px)"><g transform="scale(1.480)">' + A.crate(v, o) + '</g></g>' });
      return h;
    },
    reveal: function (svg, E) { E.SQ.forEach(function (v) { var p = at(E.SQ, v); svg.querySelector('[data-k=v' + v + ']').style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px)' }) },
    hit: function (k, st, ui) {
      var v = +k.slice(1), p = 'ab'.indexOf(k[0]); if (p >= 0) { var s = show(st, p), i = s.indexOf(v); if (i >= 0) s.splice(i, 1); else { if (s.length > 2) s.shift(); s.push(v) } s.t = 1; pk[p] = s; return { re: 1 } }
      return st.o[v] ? { msg: '이미 가져간 상자예요.' } : { mv: v };
    }
  };
})();
