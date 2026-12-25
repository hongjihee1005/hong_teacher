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
  function make(ks, n, R) {
    var out = [], seen = {}, i = 0;
    while (out.length < n && i++ < 400) {
      var k = ks[Math.floor(R() * ks.length)], p = AR.gen(k, Math.floor(R() * 4294967296)), key = JSON.stringify(p.q || p.txt);
      if (seen[key] && i < 300) continue; seen[key] = 1;
      var c = MGC.choices(p, AR.rng(Math.floor(R() * 4294967296)), 3);
      out.push({ k: k, p: p, opts: c.opts, ok: c.ok, sec: SEC[k] });
    }
    return out;
  }
  var ASK = { blank: '□ 안에 알맞은 수를 고르세요', cmp: '○ 안에 알맞은 것을 고르세요', qr: '몫과 나머지를 고르세요', simp: '기약분수로 나타낸 것을 고르세요', mixed: '대분수로 나타낸 것을 고르세요', improper: '가분수로 나타낸 것을 고르세요' };
  function ask(q) { return q.p.txt ? '' : ASK[AR.BY[q.k].ask] || '' }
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
    if (q.p.txt) return '<span class="tx">' + q.p.txt.map(tok).join('') + '</span>';
    if (A && q.p.a.t === 'cmp') return '<span class="eq">' + q.p.q.map(function (t) { return t === '○' ? A : tok(t) }).join('') + '</span>'; if (A && AR.BY[q.k].ask === 'blank') return '<span class="eq">' + q.p.q.map(function (t) { return t && t.k === 'b' ? A : tok(t) }).join('') + '</span>';
    var a = q.p.q, h = a.map(tok).join('');
    if (a.indexOf('=') < 0 && a.indexOf('○') < 0) h += '<span class="op">=</span>' + (A || '<span class="bl">?</span>'); else if (a[a.length - 1] === '=') h += A || '<span class="bl">?</span>';
    return '<span class="eq">' + h + '</span>';
  }
  /* 답 하나 → 그리기 쉬운 꼴 [{글} | {분수}] */
  function parts(a) {
    if (a.t === 'n') return [String(a.v) + (a.u || '')];
    if (a.t === 'd') return [AR.dstr(a.v, a.p) + (a.u || '')];
    if (a.t === 'cmp') return [a.v];
    if (a.t === 'qr') return [a.q + ' … ' + a.r];
    var f = MGC.fShow(a); return f.k === 'n' ? [String(f.v)] : [f];
  }
  function optParts(q, i) { var a = q.opts[i], u = q.p.a.u; if (u && !a.u) { a = Object.assign({}, a, { u: ' ' + u }) } else if (u) a = Object.assign({}, a, { u: ' ' + u }); return parts(a) }
  function optHtml(q, i) { return optParts(q, i).map(function (x) { return typeof x === 'string' ? (/^[<=>]$/.test(x) ? '<span class="cm">' + esc(x) + '</span>' : esc(x)) : fr(x) }).join('') }
  return { units: units, make: make, ask: ask, html: html, optParts: optParts, optHtml: optHtml, SEC: SEC };
})();
if (typeof module !== 'undefined') module.exports = RQ;
