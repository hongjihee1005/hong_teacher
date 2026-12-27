/* 수 모형: 백·십·일 모형 놓기, 모으기(10개 → 1개)·풀기(1개 → 10개). 누르면 하나 빠짐 */
window.TOOL = function (S) {
  var A = AR, V = { h: 0, t: 2, o: 7 }, show = true, K = ['h', 't', 'o'], NM = { h: '백', t: '십', o: '일' }, UP = { o: 't', t: 'h' }, pop = '', ghost = null, u, X;
  S.ctl('<div class="gp">' + K.map(function (k) { return '<span class="sp"><b>' + NM[k] + '</b><button type="button" data-k="' + k + '" data-d="-1" aria-label="' + NM[k] + ' 모형 빼기">−</button><button type="button" data-k="' + k + '" data-d="1" aria-label="' + NM[k] + ' 모형 놓기">+</button></span>' }).join('') + '</div><div class="gp"><button type="button" class="hv" data-r="ot">일 10개 모으기</button><button type="button" class="hv" data-r="to">십 1개 풀기</button><button type="button" class="hv" data-r="th">십 10개 모으기</button><button type="button" class="hv" data-r="ht">백 1개 풀기</button></div><div class="gp"><label class="in">수 넣기<input id="btIn" inputmode="numeric" maxlength="3" aria-label="놓을 수"></label><button type="button" data-a="set">놓기</button><button type="button" data-a="show" aria-pressed="true">수 보이기</button><button type="button" data-a="clr">모두 치우기</button></div>');
  function lay() { var c2 = V.t > 10 ? 11.6 : 0, h2 = V.h > 10 ? 13.5 : 0; u = Math.min(S.W / (35 + c2 + h2), (S.H - 96) / 17.4); var w = (13 + h2 + 1.6 + 11 + c2 + 1.6 + 7.6) * u, x = (S.W - w) / 2; X = { h: x, t: x + (14.6 + h2) * u, o: x + (14.6 + h2 + 12.6 + c2) * u } }
  var top = function () { return Math.max(84, (S.H - 17.4 * u) / 2 + 40) };
  function pos(k, i) { var y = top(); if (k === 'h') return [X.h + (i > 9 ? 13.5 * u : 0) + 0, y + 11 * u - (i % 10) * 1.06 * u]; if (k === 't') return [X.t + (i > 9 ? 11.6 * u : 0), y + (i % 10) * 1.68 * u]; return [X.o + (i % 4) * 1.9 * u, y + Math.floor(i / 4) * 2.05 * u] }
  function draw() {
    lay(); var s = '', v = V.h * 100 + V.t * 10 + V.o, y = top(), Q = { h: 12.5 + (V.h > 10 ? 13.5 : 0), t: 10.3 + (V.t > 10 ? 11.6 : 0), o: 7 };
    s += show ? '<text x="' + S.W / 2 + '" y="58" text-anchor="middle" fill="' + A.N + '"><tspan font-size="58">' + v + '</tspan><tspan font-size="25" fill="#5F6B6C" dx="16">100이 ' + V.h + ', 10이 ' + V.t + ', 1이 ' + V.o + '</tspan></text>' : A.T(S.W / 2, 58, '?', 58);
    K.forEach(function (k) {
      s += A.T(X[k] + Q[k] * u / 2, S.H - 16, NM[k] + ' 모형' + (show ? ' ' + V[k] + '개' : ''), Math.max(17, Math.min(26, u)), '#5F6B6C'); for (var i = 0; i < V[k]; i++) { if (ghost && ghost.hide[k] && i >= V[k] - ghost.hide[k]) continue; var p = pos(k, i); s += '<g class="mt-hit' + (pop === k && i === V[k] - 1 ? ' drop' : '') + '" data-p="' + k + '" filter="url(#mT)">' + A.block(k, p[0], p[1], u) + '</g>' }
    }); if (ghost) s += ghost.s; S.svg.innerHTML = s; pop = '';
    S.$('[data-r=ot]').disabled = V.o < 10; S.$('[data-r=to]').disabled = V.t < 1 || V.o > 10; S.$('[data-r=th]').disabled = V.t < 10; S.$('[data-r=ht]').disabled = V.h < 1 || V.t > 10;
  }
  /* 모으기·풀기: 작은 조각 10개가 큰 조각 자리로(또는 거꾸로) */
  function regroup(r, end) {
    var join = r === 'ot' || r === 'th', a = r === 'ot' || r === 'to' ? 'o' : 't', b = UP[a], from = [], i; lay(); if (join) { for (i = 0; i < 10; i++)from.push(pos(a, V[a] - 10 + i)); V[a] -= 10; V[b]++ } else { var big = pos(b, V[b] - 1); V[b]--; V[a] += 10 }
    var P0 = from; lay(); var tgt = join ? pos(b, V[b] - 1) : big, cell = function (i) { return a === 'o' ? [tgt[0] + i * u, tgt[1]] : [tgt[0] + (9 - i) * .25 * u, tgt[1] + i * .5 * u] };
    S.anim(950, function (q) { var e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2, s = ''; for (var i = 0; i < 10; i++) { var p = join ? P0[i] : cell(i), z = join ? cell(i) : pos(a, V[a] - 10 + i), f = Math.sin(e * Math.PI) * -2.2 * u; s += A.block(a, p[0] + (z[0] - p[0]) * e, p[1] + (z[1] - p[1]) * e + f, u) } var h = {}; h[join ? b : a] = join ? 1 : 10; ghost = { s: '<g filter="url(#mS)">' + s + '</g>', hide: h }; draw() }, function () { ghost = null; pop = ''; draw(); if (end) end() });
    return { ot: '일 모형 10개를 모으면 십 모형 1개예요.', to: '십 모형 1개를 풀면 일 모형 10개예요.', th: '십 모형 10개를 모으면 백 모형 1개예요.', ht: '백 모형 1개를 풀면 십 모형 10개예요.' }[r];
  }
  function free() { if (ghost) { S.halt(); ghost = null } }
  S.svg.addEventListener('click', function (e) { var g = e.target.closest('[data-p]'); if (!g) return; free(); V[g.dataset.p]--; S.say(''); draw() });
  function put() { var v = parseInt(S.$('#btIn').value, 10); if (!(v >= 0 && v <= 999)) { S.say('0부터 999까지의 수를 써 주세요.'); return } V = { h: Math.floor(v / 100), t: Math.floor(v / 10) % 10, o: v % 10 }; draw() }
  S.ctlBox.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'btIn') { free(); put() } });
  return { draw: draw, click: function (d) { free(); if (d.k) { var v = V[d.k] + +d.d; if (v < 0) return; if (v > 20) { S.say('한 자리에 20개까지 놓을 수 있어요. 모으기를 해 보세요.'); return } V[d.k] = v; if (+d.d > 0) pop = d.k } else if (d.r) { S.say(regroup(d.r)); return } else if (d.a === 'set') { put(); return } else if (d.a === 'show') { show = !show; S.press('[data-a=show]', show) } else if (d.a === 'clr') V = { h: 0, t: 0, o: 0 }; draw() },
    set: function (o) { free(); if (o.v) V = { h: o.v[0], t: o.v[1], o: o.v[2] }; if (o.show != null) { show = o.show; S.press('[data-a=show]', show) } if (o.op) regroup(o.op); else draw() }, n: function (v) { V = { h: Math.floor(v / 100), t: Math.floor(v / 10) % 10, o: v % 10 }; draw() } };
};
