/* 연산 자동차 경주 — 문제 고르기(기초연산 skills.js + 교과수학게임 choices.js)와 글자 그리기. window.RQ */
var RQ = (function () {
  'use strict';
  /* 단계마다 답을 고르기까지 걸리는 시간(초) — 이 자료에서 어림해 정한 값 */
  var SEC = { add11: 13, add12: 15, sub11: 13, sub12: 15, add13: 20, sub13: 21, div01: 7, div02: 8, mul08: 7, mul09: 9, mul10: 11, ms01: 12, fr24: 9, fr26: 8, fr27: 7, fr28: 14, fr19: 15, fr29: 14,
    fr01: 8, fr02: 8, de01: 8, mul11: 14, mul12: 11, mul13: 20, div03: 9, div04: 11, div05: 12, div06: 15, div07: 17, ms02: 9, fr20: 13, fr30: 9, fr03: 11, fr04: 11, fr31: 13, ms03: 12,
    ms04: 10, ms05: 15, ms06: 11, mul14: 26, mul15: 13, div08: 10, div09: 14, div10: 20, div11: 25, fr05: 10, fr06: 10, fr07: 14, fr08: 15, de02: 9, de03: 9, de04: 11, de05: 12, de06: 14, de07: 15, de08: 15,
    mix01: 14, mix02: 14, mix03: 16, mix04: 16, mix05: 20, fac04: 13, fac05: 14, fac06: 12, fac07: 15, de16: 12, fr09: 18, fr10: 18, fr11: 24, ms07: 15, ms08: 13, fr12: 14, fr13: 14, fr14: 17, de09: 13, de10: 13, de11: 17, de12: 11, ms09: 20,
    fr15: 11, fr16: 15, de13: 16, ms10: 13, ms11: 22, fr17: 14, fr18: 17, de14: 14, de15: 14, ms12: 15, ms13: 20 };
  var units = {};
  Object.keys(UNITS).forEach(function (g) {
    if (g < 3) return;
    units[g] = UNITS[g].map(function (u) { return { id: u.id, nm: u.nm, sem: u.sem, k: u.k.filter(function (k) { return SEC[k] }) } }).filter(function (u) { return u.k.length });   // 여러 개를 고르는 단계는 달리면서 읽기 어려워 뺌
    units[g].push({ id: 'all', nm: '모두 섞기', sem: '', k: [].concat.apply([], units[g].filter(function (u) { return u.id !== 'u7' || g !== '3' }).map(function (u) { return u.k })) });
  });
  /* 조금 어려운 문제(2026-12-25 선생님 요청): 같은 단원에서 수가 큰 문제(MGC.genLv 심화) + 셈의 한 수를 □로 바꾼 거꾸로 풀기.
     곱셈은 한 자리 수를, 나눗셈은 나누어지는 수를 가려 그 학년에서 풀 수 있게 함 */
  var HT = 1.4, LVN = { b: 0, x: 1 / 3, h: 1 };   // 어려운 문제의 시간 배수, 수준마다 어려운 문제의 비율
  function hideOne(p, R) {
    var t = p.q; if (!t || t.length < 3 || t.length > 4 || (t.length === 4 && t[3] !== '=') || p.a.t === 'qr' || p.a.t === 'cmp') return null;
    var A = t[0], B = t[2], op = t[1], c = [];
    if (!A || !B || !A.k || !B.k || A.k === 'b' || B.k === 'b') return null;
    if (op === '+' || op === '−') c = [0, 2]; else if (op === '×') c = [0, 2].filter(function (i) { return t[i].k === 'n' && t[i].v > 1 && t[i].v < 10 }); else if (op === '÷' && p.a.t === 'n') c = [0];
    c = c.filter(function (i) { return t[i].k === p.a.t && !(t[i].w) }); if (!c.length || (op === '×' && p.a.t !== 'n')) return null;
    var h = c[Math.floor(R() * c.length)], x = t[h], q = [A, op, B, '=', p.a.t === 'f' ? MGC.fShow(p.a) : p.a.t === 'd' ? { k: 'd', v: p.a.v, p: p.a.p } : { k: 'n', v: p.a.v }]; q[h] = { k: 'b' };
    return { s: p.s, q: q, a: x.k === 'f' ? { t: 'f', n: x.n, d: x.d, form: p.a.form } : x.k === 'd' ? { t: 'd', v: x.v, p: x.p } : { t: 'n', v: x.v } };
  }
  /* 생각하는 문제(2026-12-26 선생님 요청 수준 정비): 끝까지 셈하지 않고 어림·견주기·규칙으로 고름. 답은 글({t:'s'}) 또는 분수·소수.
     고른 단원의 셈에 맞는 갈래만(더하기·빼기 / 곱하기 / 나누기 / 분수 / 소수 / 섞어 셈하기) */
  function ri(R, a, b) { return a + Math.floor(R() * (b - a + 1)) }
  function wa(n) { return n + (/[013678]$/.test(String(n)) ? '과' : '와') }
  function th(R, txt, ok, no) { var L = [ok].concat(no).map(function (v) { return typeof v === 'object' ? v : { t: 's', v: String(v) } }), i = L.length, a = L[0]; while (i > 1) { var j = Math.floor(R() * i--), x = L[i]; L[i] = L[j]; L[j] = x } return { k: 'th', p: { txt: [txt], a: a }, opts: L, ok: L.indexOf(a), sec: 13, hard: true, think: true } }
  var TH = {
    add: [function (R) { var a = ri(R, 2, 5) * 100, b = ri(R, 2, 4) * 100, x = a + ri(R, -9, 9), y = b + ri(R, -9, 9); return th(R, x + ' + ' + y + '에 가장 가까운 수는?', a + b, [a + b - 100, a + b + 100]) },
      function (R) { var a = ri(R, 5, 9) * 100 + ri(R, -9, 9), b = ri(R, 1, 3) * 100 + ri(R, -9, 9), v = Math.round(a / 100) * 100 - Math.round(b / 100) * 100; return th(R, a + ' − ' + b + '에 가장 가까운 수는?', v, [v + 100, v - 100]) },
      function (R) { var a = ri(R, 21, 58) * 10 + ri(R, 1, 8), b = ri(R, 13, 29) * 10 + ri(R, 1, 8); return th(R, a + ' + ' + wa(b) + ' 값이 같은 식은?', (a + 2) + '+' + (b - 2), [(a + 2) + '+' + (b + 2), (a - 2) + '+' + (b - 2)]) }],
    mul: [function (R) { var a = ri(R, 3, 8), b = ri(R, 3, 8); return th(R, '셈하지 않고 골라요. ' + a * 10 + ' × ' + wa(b) + ' 값이 같은 식은?', a + '×' + b * 10, [a + '×' + b, a * 10 + '×' + b * 10]) },
      function (R) { var a = ri(R, 2, 7) * 10 + ri(R, 1, 2) * (R() < .5 ? 1 : -1), b = ri(R, 3, 8), v = Math.round(a / 10) * 10 * b; return th(R, a + ' × ' + b + '에 가장 가까운 수는?', v, [v + b * 10, v - b * 10]) },
      function (R) { var b = ri(R, 4, 9), n = ri(R, 4, 9); return th(R, b + ' × □ < ' + (b * n + ri(R, 1, b - 1)) + '에서 □에 들어갈 수 있는 가장 큰 수는?', n, [n + 1, n - 1]) }],
    div: [function (R) { var b = ri(R, 4, 9); return th(R, '어떤 수를 ' + b + (b === 6 ? '으로' : '로') + ' 나눌 때 나머지가 될 수 없는 수는?', b, [b - 1, b - 2]) },
      function (R) { var b = ri(R, 3, 8), n = ri(R, 4, 9), r = ri(R, 1, b - 1); return th(R, (b * n + r) + '명이 ' + b + '명씩 탈 차는 적어도 몇 대?', n + 1 + '대', [n + '대', n + 2 + '대']) }],
    frac: [function (R) { var d = ri(R, 5, 9); return th(R, '1에 가장 가까운 분수는?', { t: 'f', n: d - 1, d: d }, [{ t: 'f', n: 1, d: d }, { t: 'f', n: d - 3, d: d }]) },
      function (R) { var a = ri(R, 3, 5), n = 1; return th(R, '가장 큰 분수는?', { t: 'f', n: n, d: a }, [{ t: 'f', n: n, d: a + 2 }, { t: 'f', n: n, d: a + 4 }]) }],
    dec: [function (R) { var a = ri(R, 2, 8); return th(R, a + '에 가장 가까운 수는?', a - 1 + '.9', [a + '.4', a - 1 + '.5']) }, function (R) { var a = ri(R, 1, 8), b = ri(R, 2, 8); return th(R, '가장 큰 수는?', a + '.' + b, [a + '.0' + (b + 1), a + '.' + (b - 1) + '9']) }],
    mix: [function (R) { var a = ri(R, 2, 5), b = ri(R, 2, 4), c = b + ri(R, 1, 3); return th(R, a + ' + ' + b + ' × ' + c + '에서 먼저 셈하는 것은?', b + '×' + c, [a + '+' + b, a + '+' + c]) },
      function (R) { var b = ri(R, 2, 5), c = ri(R, 2, 5), a = ri(R, b + c + 3, 20); return th(R, a + ' − (' + b + ' + ' + c + ')와 값이 같은 식은?', a + '−' + b + '−' + c, [a + '−' + b + '+' + c, a + '+' + b + '−' + c]) }]
  };
  var TK = { add: /^(add|sub)/, mul: /^mul/, div: /^div/, frac: /^fr/, dec: /^de/, mix: /^mix/ };
  function think(ks, R) { var L = Object.keys(TK).filter(function (n) { return ks.some(function (k) { return TK[n].test(k) }) }); if (!L.length) return null; var q = TH[L[Math.floor(R() * L.length)]]; return q[Math.floor(R() * q.length)](R) }
  function hard(ks, R) { var g = MGC.genLv(ks, 'h', R), b = R() < .5 && hideOne(g, R); return b || g }
  /* 섞어서: 뒤쪽 3분의 1이 어려운 문제 */
  function make(ks, n, R, lv) {
    var out = [], seen = {}, i = 0, nh = Math.round(n * (LVN[lv] || 0));
    while (out.length < n && i++ < 400) {
      var hd = out.length >= n - nh, tq = hd && R() < .5 && think(ks, R); if (tq) { var tk = tq.p.txt[0]; if (seen[tk] && i < 300) continue; seen[tk] = 1; out.push(tq); continue }
      var k = ks[Math.floor(R() * ks.length)], p = hd ? hard(ks, R) : AR.gen(k, Math.floor(R() * 4294967296)); if (hd) k = p.s;
      var key = JSON.stringify(p.q || p.txt);
      if (seen[key] && i < 300) continue; seen[key] = 1;
      var c = MGC.choices(p, AR.rng(Math.floor(R() * 4294967296)), 3);
      out.push({ k: k, p: p, opts: c.opts, ok: c.ok, sec: SEC[k] * (hd ? HT : 1), hard: hd });
    }
    return out;
  }
  var ASK = { blank: '□ 안에 알맞은 수를 고르세요', cmp: '○ 안에 알맞은 것을 고르세요', qr: '몫과 나머지를 고르세요', simp: '기약분수로 나타낸 것을 고르세요', mixed: '대분수로 나타낸 것을 고르세요', improper: '가분수로 나타낸 것을 고르세요' };
  /* 답은 있는데 아이가 구한 꼴이 보기에 없는 문제(6/8 ↔ 3/4, 3/3 ↔ 1)는 어떤 꼴로 고르는지 알려 줌 (2026-12-25) */
  function ask(q) {
    var a = q.p.a; if (blank(q)) return a.t === 'f' && a.form === 'simp' ? '□ 안에 알맞은 기약분수를 고르세요' : ASK.blank;
    if (q.k === 'fr29' || q.k === 'fr19' && /묶으면/.test(q.p.txt.join(''))) return '낱개 말고 묶음의 수로 나타낸 분수를 고르세요';
    if (!q.p.txt && a.t === 'f' && !ASK[AR.BY[q.k].ask] && a.n >= a.d) return '대분수나 자연수로 나타낸 답을 고르세요';
    return q.p.txt ? '' : ASK[AR.BY[q.k].ask] || '';
  }
  function blank(q) { return !!q.p.q && q.p.q.some(function (t) { return t && t.k === 'b' }) }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;') }
  function fr(t) { return '<span class="fr">' + (t.w ? '<b>' + t.w + '</b>' : '') + '<span><i>' + t.n + '</i><i>' + t.d + '</i></span></span>' }
  function tok(t) {
    if (typeof t === 'string') return /^[+−×÷=]$/.test(t) ? '<span class="op">' + t + '</span>' : t === '○' ? '<span class="ci">○</span>' : esc(t.replace(/쓰세요\./, '고르세요.'));
    if (t.k === 'n') return String(t.v);
    if (t.k === 'd') return AR.dstr(t.v, t.p);
    if (t.k === 'f') return fr(t);
    if (t.k === 'fig') return '<span class="fig">' + AR.fig(t) + '</span>';
    return '<span class="bl">□</span>';
  }
  function html(q, an) {   // an: 답을 넣어 보일 때
    var A = an ? '<span class="aw">' + optHtml(q, q.ok) + '</span>' : 0;
    if (q.think && an) return '<span class="tx">' + esc(q.p.txt[0]) + ' ' + A + '</span>';
    if (q.p.txt) return '<span class="tx">' + q.p.txt.map(tok).join('') + '</span>';
    if (A && q.p.a.t === 'cmp') return '<span class="eq">' + q.p.q.map(function (t) { return t === '○' ? A : tok(t) }).join('') + '</span>'; if (A && blank(q)) return '<span class="eq">' + q.p.q.map(function (t) { return t && t.k === 'b' ? A : tok(t) }).join('') + '</span>';
    var a = q.p.q, h = a.map(tok).join('');
    if (a.indexOf('=') < 0 && a.indexOf('○') < 0) h += '<span class="op">=</span>' + (A || '<span class="bl">?</span>'); else if (a[a.length - 1] === '=') h += A || '<span class="bl">?</span>';
    return '<span class="eq">' + h + '</span>';
  }
  /* 답 하나 → 그리기 쉬운 꼴 [{글} | {분수}] */
  function parts(a) {
    if (a.t === 'n') return [String(a.v) + (a.u || '')];
    if (a.t === 'd') return [AR.dstr(a.v, a.p) + (a.u || '')];
    if (a.t === 'cmp') return [a.v]; if (a.t === 's') return [a.v];
    if (a.t === 'qr') return [a.q + ' … ' + a.r];
    var f = MGC.fShow(a); return f.k === 'n' ? [String(f.v)] : [f];
  }
  function optParts(q, i) { var a = q.opts[i], u = q.p.a.u; if (u && !a.u) { a = Object.assign({}, a, { u: ' ' + u }) } else if (u) a = Object.assign({}, a, { u: ' ' + u }); return parts(a) }
  function optHtml(q, i) { return optParts(q, i).map(function (x) { return typeof x === 'string' ? (/^[<=>]$/.test(x) ? '<span class="cm">' + esc(x) + '</span>' : esc(x)) : fr(x) }).join('') }
  return { units: units, make: make, ask: ask, html: html, optParts: optParts, optHtml: optHtml, SEC: SEC, HT: HT, LVN: LVN, TH: TH, think: think };
})();
if (typeof module !== 'undefined') module.exports = RQ;
