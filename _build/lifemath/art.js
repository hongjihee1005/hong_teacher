/* 생활 속 수학 그림(메뉴와 활동이 함께 씀): 놀이 돈·음식·그림으로 푸는 풀이 (2026-12-27) */
var LA = (function () {
  var N = '#26323A', C = ['#C75B4C', '#D49B2F', '#5B9070', '#4A78A6', '#86689F'];
  function sh(id, dy, d, o) { return '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="1" dy="' + dy + '" stdDeviation="' + d + '" flood-color="#2b2a30" flood-opacity="' + o + '"/></filter>' }
  var DEF = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + sh('lS', 2, 2, .3) + sh('lM', 5, 5, .28) + '</defs></svg>';
  function R(x, y, w, h, c, r, e) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (r || 0) + '" fill="' + c + '" ' + (e || '') + '/>' }
  function T(x, y, t, s, c, a, e) { return '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + s + '" fill="' + (c || N) + '" text-anchor="' + (a || 'middle') + '" ' + (e || '') + '>' + t + '</text>' }
  function G(x, y, z, r, b) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + (r || 0) + ') scale(' + z + ')">' + b + '</g>' }
  function f(v) { return typeof v === 'number' ? Math.round(v * 10) / 10 : v }
  function won(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, ',') }
  /* 놀이 돈(실제 돈과 다르게 그림) */
  function money(v) {
    if (v < 1000) { var r = { 500: 47, 100: 41, 50: 36, 10: 31 }[v], c = v === 10 ? ['#D99A6C', '#9A5E36'] : ['#DCE1E5', '#8C979F']; return '<svg class="mo" viewBox="-50 -50 100 100" style="--w:' + r / 50 + '" aria-hidden="true"><g filter="url(#lS)"><circle r="47" fill="' + c[1] + '"/><circle r="43" fill="' + c[0] + '"/></g><circle r="36" fill="none" stroke="' + c[1] + '" stroke-width="2.500" stroke-dasharray="2 5"/>' + T(0, 13, v, v > 99 ? 34 : 40, '#3E3A32') + '</svg>' }
    var b = { 1000: '#4A78A6', 5000: '#C2703D', 10000: '#5B9070', 20000: '#5B9070', 50000: '#C9992E' }[v]; return '<svg class="mo bi" viewBox="0 0 190 90" aria-hidden="true">' + R(3, 3, 184, 82, b, 6, 'filter="url(#lS)"') + R(11, 11, 168, 66, 'none', 3, 'stroke="#fff" stroke-opacity=".75" stroke-width="2.500"') + '<circle cx="48" cy="44" r="22" fill="#fff" opacity=".4"/><path d="M36 45l9 9l17 -20" stroke="' + b + '" stroke-width="7" fill="none"/>' + T(170, 57, v >= 10000 ? v / 10000 + '만' : v / 1000 + '천', 38, '#fff', 'end') + '</svg>';
  }
  /* 음식 넷 */
  var FOOD = {
    cake: function () { var s = '<ellipse cy="34" rx="104" ry="24" fill="#2a1a0c" opacity=".14"/><ellipse cy="28" rx="100" ry="26" fill="#fff" stroke="#DCE3E6" stroke-width="3"/>', i; for (i = 0; i < 4; i++) s += '<path d="M-66 ' + (14 - i * 15) + 'v9q0 14 66 14t66 -14v-9Z" fill="#C98A45"/><ellipse cy="' + (14 - i * 15) + '" rx="66" ry="17" fill="#E9B468"/>'; return s + '<path d="M-34 -36Q0 -48 34 -34Q48 -26 40 -6Q34 8 30 -8Q22 -22 6 -20Q-4 6 -14 -14Q-40 -18 -34 -36Z" fill="#8A4A22"/><rect x="-14" y="-52" width="30" height="17" rx="3" fill="#FFE48A" transform="rotate(-8)"/>' },
    cookie: function () { function c(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#B97A3E"/><circle cy="-3" r="' + (r - 2) + '" fill="#DDA562"/>' + [[-14, -12], [8, -18], [16, 4], [-4, 6], [-20, 8], [6, 20]].map(function (p) { return '<circle cx="' + p[0] * r / 34 + '" cy="' + (p[1] * r / 34 - 3) + '" r="' + r * .15 + '" fill="#5B3318"/>' }).join('') + '</g>' } return '<ellipse cy="34" rx="104" ry="24" fill="#2a1a0c" opacity=".14"/><ellipse cy="28" rx="100" ry="26" fill="#fff" stroke="#DCE3E6" stroke-width="3"/>' + c(-34, 2, 34) + c(36, 4, 34) + c(2, -26, 34) },
    lemon: function () { return '<ellipse cy="52" rx="54" ry="10" fill="#2a1a0c" opacity=".14"/><path d="M-44 -52H44L34 50H-34Z" fill="#FFF7C9" stroke="#DCE3E6" stroke-width="4"/><path d="M-41 -26H41L33 47H-33Z" fill="#F6D858"/><rect x="-26" y="-14" width="24" height="24" rx="4" fill="#fff" opacity=".6" transform="rotate(-9)"/><rect x="4" y="2" width="22" height="22" rx="4" fill="#fff" opacity=".55" transform="rotate(12)"/><path d="M8 -20L30 -84" stroke="#C75B4C" stroke-width="8" stroke-linecap="round"/><circle cx="-40" cy="-52" r="25" fill="#F1C733"/><circle cx="-40" cy="-52" r="19" fill="#FFF3B0"/><path d="M-40 -71V-33M-59 -52H-21M-53 -65L-27 -39M-53 -39L-27 -65" stroke="#F1C733" stroke-width="3"/>' },
    fruit: function () { return '<ellipse cy="44" rx="78" ry="12" fill="#2a1a0c" opacity=".14"/><circle cx="-38" cy="-10" r="26" fill="#C75B4C"/><path d="M-10 -44Q34 -58 50 -14Q22 -26 -4 -20Z" fill="#F2D052"/><circle cx="6" cy="-14" r="19" fill="#86689F"/><circle cx="34" cy="-6" r="19" fill="#5B9070"/><path d="M-54 -32q8 -16 22 -12" stroke="#5B9070" stroke-width="6" fill="none"/><path d="M-82 -4H82Q76 48 26 50H-26Q-76 48 -82 -4Z" fill="#DCEAF0"/><path d="M-82 -4H82L80 8H-80Z" fill="#fff"/>' }
  };
  function food(k, x, y, z) { return G(x, y, z, 0, FOOD[k]()) }
  /* 표에 그리는 하는 일 여섯 */
  var EV = {
    movie: '<rect x="-46" y="-18" width="92" height="56" rx="5" fill="#fff"/><path d="M-46 -20L42 -44L47 -26L-41 -2Z" fill="#fff"/><path d="M-12 -2L22 12L-12 26Z" fill="var(--k)"/>', ball: '<circle r="44" fill="#fff"/><path d="M0 -20L19 -6L12 16H-12L-19 -6Z" fill="var(--k)"/><path d="M0 -20V-43M19 -6L41 -14M12 16L26 35M-12 16L-26 35M-19 -6L-41 -14" stroke="var(--k)" stroke-width="5"/>', bus: '<rect x="-52" y="-34" width="104" height="62" rx="10" fill="#fff"/><path d="M-42 -22H-14V0H-42ZM-8 -22H16V0H-8ZM22 -22H44V0H22Z" fill="var(--k)"/><circle cx="-26" cy="30" r="13" fill="#fff" stroke="var(--k)" stroke-width="6"/><circle cx="26" cy="30" r="13" fill="#fff" stroke="var(--k)" stroke-width="6"/>', book: '<path d="M0 -26Q-26 -42 -54 -30V32Q-26 20 0 36Q26 20 54 32V-30Q26 -42 0 -26Z" fill="#fff"/><path d="M0 -24V34M-42 -14Q-26 -20 -12 -12M-42 2Q-26 -4 -12 4M42 -14Q26 -20 12 -12M42 2Q26 -4 12 4" stroke="var(--k)" stroke-width="5" fill="none"/>', swim: '<circle cx="24" cy="-20" r="13" fill="#fff"/><path d="M-44 6L-10 -26L16 2" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-52 18q13 -11 26 0t26 0t26 0t26 0M-52 36q13 -11 26 0t26 0t26 0t26 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>', piano: '<rect x="-54" y="-30" width="108" height="62" rx="5" fill="#fff"/><path d="M-27 -30V32M0 -30V32M27 -30V32" stroke="var(--k)" stroke-width="4"/><path d="M-36 -30h18v36h-18ZM-9 -30h18v36h-18ZM18 -30h18v36h-18Z" fill="var(--k)"/>' };
  function ev(k) { return '<svg class="ev" viewBox="-60 -50 120 100" aria-hidden="true">' + EV[k] + '</svg>' }

  /* ---------- 그림으로 푸는 풀이. full이면 답까지 ---------- */
  function svg(w, h, s) { return '<svg class="pc" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="그림 풀이">' + s + '</svg>' }
  function brace(x, w, y, t, c, up) { var d = up ? -1 : 1; return '<path d="M' + f(x + 2) + ' ' + y + 'v' + 10 * d + 'H' + f(x + w - 2) + 'v' + -10 * d + '" stroke="' + c + '" stroke-width="3" fill="none"/>' + T(Math.max(x + w / 2, t.length * 11.5), y + (up ? -20 : 38), t, 30, c) }
  /* 값 막대: 물건마다 한 토막 → 모두 → 쿠폰 → 거스름돈 */
  function bars(it, cp, pay, full, ch) {
    var sum = it.reduce(function (a, b) { return a + b.v }, 0), tot = sum - cp, W = 640, k = (it.length > 1 || ch) ? W / Math.max(sum, ch ? pay : 0) : 1, x = 0, s = '';
    if (!ch) k = W / sum;
    it.forEach(function (b, i) { var w = b.v * k, small = w < 118; s += R(x + 1, 64, w - 2, 62, C[i % 5], 5) + (w > 54 ? T(x + w / 2, small ? 90 : 104, small ? b.a.split(' × ')[0] : b.a, small ? 19 : 25, '#fff') + (small ? T(x + w / 2, 114, '× ' + b.q, 19, '#fff') : '') : '') + (b.n.length * 18 < w ? T(x + w / 2, 50, b.n, b.n.length * 22 < w ? 22 : 18) : ''); x += w });
    s += brace(0, sum * k, 134, full || ch ? won(sum) : '?', N);
    if (cp) { s += R(tot * k, 60, cp * k, 70, '#fff', 0, 'opacity=".62"') + '<path d="M' + f(tot * k) + ' 58V206" stroke="' + C[0] + '" stroke-width="3" stroke-dasharray="7 6"/>' + brace(0, tot * k, 196, full || ch ? won(tot) + ' (쿠폰 ' + won(cp) + ' 뺌)' : '? (쿠폰 ' + won(cp) + ' 빼기)', C[0]) }
    if (ch) { var y = cp ? 262 : 206; s += R(0, y, tot * k, 50, '#E3DCCB', 5) + (tot * k > 90 ? T(tot * k / 2, y + 35, won(tot), 26) : '') + R(tot * k, y, (pay - tot) * k, 50, C[2], 5) + ((pay - tot) * k > 90 ? T((tot + pay) / 2 * k, y + 35, full ? won(pay - tot) : '?', 26, '#fff') : '') + brace(0, pay * k, y + 56, '낸 돈 ' + won(pay) + ((pay - tot) * k > 90 ? '' : ', 거스름돈 ' + (full ? won(pay - tot) : '?')), N); return svg(W, y + 104, s) }
    return svg(W, cp ? 250 : 184, s);
  }
  /* 세어 올라가기: 값에서 낸 돈까지 뜀 */
  function jumps(a, b, full, stops, lab) {
    var P = stops, n = P.length - 1, W = 640, w = (W - 160) / n, s = '<path d="M20 150H620" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/>';
    P.forEach(function (p, i) { var x = 80 + i * w; s += '<circle cx="' + f(x) + '" cy="150" r="9" fill="' + (i === 0 || i === n ? C[0] : N) + '"/>' + T(x, 196, lab ? lab(p) : won(p), n > 3 ? 23 : 27, i === 0 || i === n ? C[0] : N); if (i < n) { var h = 62 + (i % 2) * 8; s += '<path d="M' + f(x + 4) + ' 138Q' + f(x + w / 2) + ' ' + (138 - h * 1.5) + ' ' + f(x + w - 6) + ' 136" stroke="' + C[3] + '" stroke-width="6" fill="none"/><path d="M' + f(x + w - 21) + ' 120L' + f(x + w - 6) + ' 137L' + f(x + w - 1) + ' 114" stroke="' + C[3] + '" stroke-width="6" fill="none" stroke-linejoin="round"/>' + T(x + w / 2, 138 - h * .94, full ? full(P[i + 1] - p, i, n) : '?', n > 3 ? 23 : 28, C[3]) } });
    return svg(W, 216, s);
  }
  /* 똑같이 나눈 묶음 카드 */
  function groups(k, base, to, amt, u, g, full) {
    var a = base / g, b = to / g, one = amt * g / base, W = 640;
    function row(n, y, t, val) { var per = Math.min(n, n > 8 ? 8 : n > 5 ? n : 5), cw = Math.min(118, (W - 8) / per), z = cw / 118, s = T(0, y + 24, t, 28, N, 'start'), i; for (i = 0; i < n; i++) { var x = i % per * cw, yy = y + 36 + Math.floor(i / per) * 100 * z; s += R(x + 3, yy, cw - 7, 92 * z, '#fff', 8, 'stroke="#C9BFA8" stroke-width="2"') + food(k, x + cw / 2, yy + 36 * z, .36 * z) + R(x + 9 * z + 2, yy + 60 * z, cw - 18 * z - 4, 26 * z, C[1], 5) + T(x + cw / 2, yy + 80 * z, val, Math.round(20 * z), '#3B2B06') } return [s, 36 + Math.ceil(n / per) * 100 * z] }
    var r1 = row(a, 0, base + '인분: ' + amt + ' ' + u, (full || a === 1 ? one : '?') + ' ' + u), r2 = row(b, r1[1] + 14, to + '인분: ' + (full ? amt * to / base : '?') + ' ' + u, (full || a === 1 ? one : '?') + ' ' + u);
    return svg(W, r1[1] + r2[1] + 18, r1[0] + r2[0]);
  }
  /* 남은 돈의 오르내림 */
  function line(st, rows, bl, full) {
    var V = [st].concat(rows.slice(0, bl).map(function (r) { return r.b })), mx = Math.max.apply(0, V), n = V.length - 1, W = 640, w = 540 / Math.max(n, 1), Y = function (v) { return 210 - v / mx * 150 }, s = '<path d="M20 212H630" stroke="#B9AF9A" stroke-width="3"/>';
    V.forEach(function (v, i) { var x = 50 + i * w; if (i) { var r = rows[i - 1], up = r.i > 0, c = up ? C[2] : C[0], y0 = Y(V[i - 1]), y1 = Y(v), q = i === n && !full; s += '<path d="M' + f(x - w) + ' ' + f(y0) + 'L' + f(x) + ' ' + f(q ? (up ? Math.max(40, y0 - 40) : Math.min(196, y0 + 40)) : y1) + '" stroke="' + c + '" stroke-width="8" stroke-linecap="round"' + (q ? ' stroke-dasharray="4 14"' : '') + '/>' + T(x - w / 2, Math.min(y0, q ? y0 : y1) - (q && up ? 48 : 18), (up ? '+' : '−') + won(up ? r.i : r.o), n > 4 ? 21 : 25, c) } });
    V.forEach(function (v, i) { var x = 50 + i * w, q = i === n && !full, y0 = i ? Y(V[i - 1]) : 0, y = q ? (rows[i - 1].i > 0 ? Math.max(40, y0 - 40) : Math.min(196, y0 + 40)) : Y(v); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="10" fill="#fff" stroke="' + (q ? C[0] : N) + '" stroke-width="6"/>' + T(x, 244, i === 0 || full ? won(v) : q ? '?' : n < 5 ? won(v) : '', n > 4 ? 21 : 25, i === n ? C[0] : N) });
    return svg(W, 256, s);
  }
  return { N: N, C: C, DEF: DEF, R: R, T: T, G: G, won: won, money: money, food: food, foodSvg: function (k) { return '<svg class="fd" viewBox="-108 -72 216 136" aria-hidden="true">' + FOOD[k]() + '</svg>' }, ev: ev, bars: bars, jumps: jumps, groups: groups, line: line };
})();
