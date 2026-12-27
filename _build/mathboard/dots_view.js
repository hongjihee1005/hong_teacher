/* 울타리 목장 그리기 (window.VIEW). 말뚝 사이를 누르면 울타리, 네 번째 울타리를 친 사람의 양이 들어옴 */
window.VIEW = (function () {
  var A = FA, Z = 640, M = 34;
  function geo(st, E, i) { var N = st.N, g = E.geo(N), s = (Z - M * 2) / N, r, c; if (i < g.H) { r = Math.floor(i / N); c = i % N; return [M + c * s, M + r * s, M + (c + 1) * s, M + r * s] } i -= g.H; r = Math.floor(i / (N + 1)); c = i % (N + 1); return [M + c * s, M + r * s, M + c * s, M + (r + 1) * s] }
  return {
    size: function () { return [Z, Z] }, unit: ['파란 목도리 양', '주황 목도리 양'], icon: function (o) { return '<svg viewBox="-40 -32 92 70">' + A.sheep(0, 0, 1, 0, o) + '</svg>' },
    opts: [{ id: 'n', label: '목장 크기', choices: [[3, '3 × 3'], [4, '4 × 4'], [5, '5 × 5']], def: 4 }],
    how: function (st) { return st.again ? '양이 들어왔어요! 한 번 더 해요.' : st.k ? '네 번째 울타리를 친 사람이 양을 데려와요.' : '말뚝 두 개 사이를 눌러 울타리를 쳐요.' }, big: function () { return '' },
    score: function (st, E) { return E.cnt(st).slice(1) }, why: function (o, st, E) { var c = E.cnt(st); return '양 ' + c[1] + '마리와 ' + c[2] + '마리, 모두 ' + st.N * st.N + '마리예요.' },
    draw: function (st, ui, E) {
      var N = st.N, g = E.geo(N), s = (Z - M * 2) / N, h = A.R(3, 8, Z - 6, Z - 6, '#5f7d3c', 26, 'opacity=".5"') + A.R(0, 0, Z, Z - 4, '#B2CC86', 26), i, b, x, y, a, hz;
      for (b = 0; b < N * N; b++) { x = M + b % N * s; y = M + Math.floor(b / N) * s; h += A.R(x + 5, y + 5, s - 10, s - 10, (b + Math.floor(b / N) * (N % 2 ? 0 : 1)) % 2 ? '#A9C57B' : '#B9D28E', 6); h += '<path d="M' + (x + s * .2) + ' ' + (y + s * .3) + 'l-3 -8m3 8l2 -10m-2 10l6 -7M' + (x + s * .75) + ' ' + (y + s * .78) + 'l-3 -8m3 8l2 -10m-2 10l6 -7" stroke="#86A65A" stroke-width="2" fill="none"/>'; if (st.bx[b]) h += '<g class="' + (g.EB[st.last] && g.EB[st.last].indexOf(b) >= 0 ? 'nw' : '') + '">' + A.sheep(x + s * .47, y + s * .5, s / 104, [-14, 12, -6, 20, 5][b % 5], st.bx[b]) + '</g>' }
      for (i = 0; i < g.E; i++) if (st.e[i]) { a = geo(st, E, i); h += A.fence(a[0], a[1], a[2], a[3], st.e[i], s * .1, i === st.last ? 'class="nw"' : '') }
      for (i = 0; i < g.E; i++) if (!st.e[i]) { a = geo(st, E, i); hz = i < g.H; h += '<g data-k="e' + i + '" ' + (ui.human ? 'role="button" tabindex="0"' : '') + ' aria-label="' + (hz ? '가로' : '세로') + ' 울타리 ' + (i + 1) + '" class="em' + (ui.human ? ' can t' + st.turn : '') + '"><path d="M' + a[0] + ' ' + a[1] + 'L' + (a[0] + a[2]) / 2 + ' ' + (a[1] + a[3]) / 2 + 'L' + a[2] + ' ' + a[3] + '" stroke="transparent" stroke-width="' + s * .42 + '"/><path class="g" d="M' + (a[0] + (hz ? s * .16 : 0)) + ' ' + (a[1] + (hz ? 0 : s * .16)) + 'L' + (a[2] - (hz ? s * .16 : 0)) + ' ' + (a[3] - (hz ? 0 : s * .16)) + '" stroke-width="' + s * .07 + '" stroke-linecap="round"/></g>' }
      for (i = 0; i < (N + 1) * (N + 1); i++) h += '<g pointer-events="none">' + A.post(M + i % (N + 1) * s, M + Math.floor(i / (N + 1)) * s, s * .09) + '</g>';
      return h;
    },
    hit: function (k) { return { mv: +k.slice(1) } }
  };
})();
