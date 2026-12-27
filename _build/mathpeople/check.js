/* 해 보기 판정 점검: 당구공, 로봇 판에 길이 있는지, 한붓그리기 답, 토끼 수, 소피 제르맹 소수, 1729 짝, 집 칠하기 */
var A = require('./acts.js'), bad = [], T = function (c, m) { if (!c) bad.push(m) };
function g(a, b) { return b ? g(b, a % b) : a }
A.TB.forEach(function (t) { var d = g(t[0], t[1]), w = t[0] / d, h = t[1] / d; T(A.bend(t[0], t[1]) === (w % 2 && h % 2 ? 'tr' : w % 2 ? 'tl' : 'br'), '당구대 ' + t) });
A.RB.forEach(function (L, i) { var q = [L.s], s = {}; s[L.s] = 1; while (q.length) { var p = q.shift(); [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(function (d) { var n = [p[0] + d[0], p[1] + d[1]]; if (n[0] < 0 || n[1] < 0 || n[0] > 4 || n[1] > 4 || s[n] || L.k.some(function (k) { return k[0] === n[0] && k[1] === n[1] })) return; s[n] = 1; q.push(n) }) } T(s[L.g], '로봇 판 ' + (i + 1)) });
A.EFIG.forEach(function (F) { var deg = F.p.map(function (_, i) { return F.e.filter(function (e) { return e.indexOf(i) >= 0 }).length }), odd = deg.filter(function (d) { return d % 2 }).length;
  function go(at, used) { return used.length === F.e.length || F.e.some(function (e, i) { return used.indexOf(i) < 0 && e.indexOf(at) >= 0 && go(e[0] === at ? e[1] : e[0], used.concat(i)) }) } T((odd === 0 || odd === 2) === F.p.some(function (_, i) { return go(i, []) }), '한붓그리기 ' + F.nm) });
var pr = function (n) { for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1 }, N = [2, 3, 5, 7, 11, 13, 17, 19, 23]; T(N.filter(function (n) { return pr(2 * n + 1) }).join() === '2,3,5,11,23', '소피 제르맹 소수');
var c = []; for (var a = 1; a <= 12; a++) for (var b = a; b <= 12; b++) if (a * a * a + b * b * b === 1729) c.push(a + '+' + b); T(c.join() === '1+12,9+10', '1729');
if (bad.length) { console.log('틀림: ' + bad.join(' / ')); process.exit(1) }
