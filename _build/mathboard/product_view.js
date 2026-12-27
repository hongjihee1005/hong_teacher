/* 곱셈 꽃밭 그리기 (window.VIEW). 6×6 곱 밭, 아래 1~9 팻말과 물뿌리개 둘(은색 = 0, 빨간 = 1). 누르는 곳 = [data-k] */
window.VIEW = (function () {
  var A = FA, S = 90, W = 540, KY = 588, KH = 66, KW = 60, CN = ['은색', '빨간'];
  function jo(w, a, b) { var n = String(w), t = n.replace(/0+$/, ''); return n + (n.length > t.length || '013678'.indexOf(t.slice(-1)) >= 0 ? a : b) }
  function forCell(st, E, legal, p, sel) { return legal.filter(function (m) { return E.cellOf(st.c, m) === p && (sel == null || ((m / 10) | 0) === sel) }) }
  return {
    size: function () { return [W, 706] }, unit: ['파란 꽃', '주황 꽃'], icon: function (o) { return '<svg viewBox="0 0 90 90"><use href="#fb' + o + '"/></svg>' },
    how: function (st) { return st.n === 0 ? '1에서 9까지 가운데 하나를 골라 은색 물뿌리개를 놓아요.' : st.n === 1 ? '빨간 물뿌리개를 놓으면 두 수의 곱에 꽃이 펴요.' : '노란 테두리 밭을 누르거나, 물뿌리개를 하나 옮겨요.' },
    big: function (st) { return st.c[0] && st.c[1] ? st.c[0] + ' × ' + st.c[1] + ' = ' + st.c[0] * st.c[1] : '' },
    score: function (st) { var c = [0, 0, 0]; st.b.forEach(function (v) { c[v]++ }); return [c[1], c[2]] },
    why: function (o, st, E) { return o.line ? o.line.map(function (i) { return E.P[i] }).join(', ') + '에 꽃 네 칸이 한 줄로 이어졌어요.' : /꽉/.test(o.why) ? '밭이 가득 찼어요.' : '둘 다 꽃을 심을 밭이 없어요.' },
    draw: function (st, ui, E) {
      var h = A.R(-9, -9, W + 18, W + 18, '#6F8F47', 18, 'opacity=".75"'), L = ui.over && ui.over.line || [], both = st.c[0] && st.c[1], v, w;
      E.P.forEach(function (n, i) {
        var o = st.b[i], can = ui.human && both && !o && forCell(st, E, ui.legal, i, ui.sel).length;
        h += '<g data-k="p' + i + '" ' + (ui.human && both ? 'role="button" tabindex="' + (can ? 0 : -1) + '"' : '') + ' aria-label="' + n + (o ? ', ' + ['', '파란', '주황'][o] + ' 꽃' : can ? ', 심을 수 있어요' : '') + '" class="' + (o && i === st.last ? 'nw ' : '') + (L.indexOf(i) >= 0 ? 'wn' : L.length ? 'dm' : '') + '">' + A.bed(i % 6 * S, Math.floor(i / 6) * S, S, n, o) + (can ? A.R(i % 6 * S + 4, Math.floor(i / 6) * S + 4, S - 8, S - 9, 'none', 11, 'stroke="#FFE27A" stroke-width="5" class="cn"') : i === st.last && !L.length ? A.R(i % 6 * S + 4, Math.floor(i / 6) * S + 4, S - 8, S - 8, 'none', 11, 'stroke="#fff" stroke-width="5"') : '') + '</g>';
      });
      for (v = 1; v <= 9; v++) { w = ui.human && ui.legal.some(function (m) { return m % 10 === v && (ui.sel == null || !both || ((m / 10) | 0) === ui.sel) }); h += A.sign((v - 1) * KW + 2, KY, KW - 4, KH, v, 'data-k="n' + v + '" role="button" tabindex="' + (w ? 0 : -1) + '" aria-label="' + v + '" class="ky' + (st.c[0] === v || st.c[1] === v ? ' on' : '') + (ui.human && !w ? ' no' : '') + '"') }
      [0, 1].forEach(function (k) { var c = st.c[k], s = ui.sel === k; if (!c) return; var x = (c - 1) * KW + KW / 2 - 2, y = k ? KY + KH + 24 : KY - 20; h += '<g data-k="c' + k + '" role="button" tabindex="0" aria-label="' + CN[k] + ' 물뿌리개, ' + c + '에 있어요" aria-pressed="' + s + '" class="ca' + (s ? ' on' : '') + (ui.shake ? ' sh' : '') + '">' + A.R(x - 34, y - 24, 72, 46, s ? '#FFE27A' : '#fff', 14, 'opacity="' + (s ? 1 : 0) + '"') + A.G(x, y, .74, 0, A.can(k)) + '</g>' });
      return h;
    },
    hit: function (k, st, ui, E) {
      var n = +k.slice(1), m;
      if (k[0] === 'c') return { sel: ui.sel === n ? null : n };
      if (k[0] === 'n') {
        if (!st.c[0]) return { mv: n };
        var ws = !st.c[1] ? [1] : ui.sel == null ? [0, 1] : [ui.sel]; m = ui.legal.filter(function (x) { return x % 10 === n && ws.indexOf((x / 10) | 0) >= 0 });
        if (m.length === 1) return { mv: m[0] };
        if (m.length > 1) return { msg: '어느 물뿌리개를 ' + jo(n, '으로', '로') + ' 옮길까요? 물뿌리개를 먼저 눌러요.', shake: 1 };
        if (ws.length === 1 && st.c[ws[0]] === n) return { msg: '물뿌리개는 다른 수로 옮겨야 해요.' };
        if (ws.length === 1) { var o = st.c[1 - ws[0]]; return { msg: o + ' × ' + n + ' = ' + o * n + ', 이미 꽃이 핀 밭이에요.' } }
        return { msg: jo(n, '으로', '로') + ' 옮겨서 심을 수 있는 밭이 없어요.' };
      }
      if (st.b[n]) return { msg: '이미 꽃이 핀 밭이에요.' };
      m = forCell(st, E, ui.legal, n, ui.sel); if (m.length === 1) return { mv: m[0] };
      if (m.length) return { msg: '어느 물뿌리개를 옮겨도 ' + jo(E.P[n], '이', '가') + ' 돼요. 옮길 물뿌리개를 눌러요.', shake: 1 };
      return { msg: st.c[0] + ' × ' + st.c[1] + '에서 물뿌리개 하나만 옮겨서는 ' + jo(E.P[n], '을', '를') + ' 만들 수 없어요.' };
    }
  };
})();
