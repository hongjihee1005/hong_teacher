// towns.txt → data.js: 길을 따라 지도를 그리고, 풀이를 돌려 정말 배달되는지 확인함. node make.js
const fs = require('fs'), D = __dirname + '/', src = fs.readFileSync(D + 'data.js', 'utf8'), at = src.indexOf('var BOT ='), BOT = new Function(src.slice(at) + ';return BOT')();
let CH = [], T = [], bad = [], ids = {}; const E = (t, m) => bad.push(t + ': ' + m);
function carve(p, d, seed) {
  let x = 0, z = 0, c = { '0,0': 'S' }, n = 0, k = null; const seq = BOT.flat(BOT.parse(p)).filter(q => !q.h).map(q => q.q.k);
  for (const o of seq) { if (o === 'F') { x += BOT.DX[d]; z += BOT.DZ[d]; c[x + ',' + z] = c[x + ',' + z] || '.' } else if (o === 'L') d = (d + 3) % 4; else if (o === 'R') d = (d + 1) % 4; else { const v = o === 'U' ? 'abc'[n] : 'ABC'[n++]; if (c[x + ',' + z] !== '.') throw Error('겹친 칸 ' + v); c[x + ',' + z] = v } }
  const P = Object.keys(c).map(q => q.split(',').map(Number)), a = Math.min(...P.map(q => q[0])), b = Math.max(...P.map(q => q[0])), e = Math.min(...P.map(q => q[1])), f = Math.max(...P.map(q => q[1])), m = [];
  for (let j = e; j <= f; j++) { let r = ''; for (let i = a; i <= b; i++) { let v = c[i + ',' + j]; if (!v) { const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(q => /[A-C]/.test(c[(i + q[0]) + ',' + (j + q[1])] || '')); v = !near && (i * 7 + j * 13 + seed * 5 & 3) === 0 ? 'T' : '#' } r += v } m.push(r) } return m
}
fs.readFileSync(D + 'towns.txt', 'utf8').split('\n').forEach(l => {
  if (/^## /.test(l)) { CH.push(l.slice(3)); return } if (!l.trim() || l[0] === '#') return;
  const [id, n, d, s, r, h, h2] = l.split('|').map(q => q.trim()); if (ids[id]) E(n, '번호 겹침'); ids[id] = 1; let m;
  try { m = r[0] === '=' ? r.slice(1).split('/') : carve(r || s, +d, +id) } catch (e) { E(n, e.message); return }
  const L = { id: +id, c: CH.length - 1, n, m, d: +d, s, p: 'FLRUD' + (CH.length > 1 ? 'W' : '') + (/I/.test(s) ? 'I' : ''), h, h2 };
  if (new Set(m.map(q => q.length)).size > 1) E(n, '지도 줄 길이'); if (m.length > 7 || m[0].length > 9) E(n, '너무 큼 ' + m[0].length + 'x' + m.length); if (!h || !h2) E(n, '힌트 없음');
  const u = BOT.sim(L, BOT.parse(s)); if (!BOT.win(u.s)) E(n, '풀리지 않음 ' + u.e);
  { let st = BOT.start(L), f = BOT.flat(BOT.parse(s)), ok = 0; for (const q of f) { if (q.h) continue; const v = BOT.act(st, q.q.k); if (!/ok|turn|pass/.test(v)) { E(n, '멈춤 ' + v); break } if (BOT.win(st)) { ok = 1; break } } if (!ok) E(n, '끝나지 않음') }
  // 집이 설 자리(game.js의 put과 같은 차례)
  const S0 = BOT.start(L), used = {}; m.forEach((row, z) => [...row].forEach((c, x) => { if (!/[A-C]/.test(c)) return; const q = [[0, -1], [-1, 0], [1, 0], [0, 1]].find(v => { const X = x + v[0], Z = z + v[1]; return !BOT.road(S0, X, Z) && !used[X + ',' + Z] && (m[Z] || '')[X] !== 'T' }); if (!q) E(n, '집 자리 없음'); else used[(x + q[0]) + ',' + (z + q[1])] = 1 }));
  // 되풀이 없이 가장 짧은 명령 수와 견줌(상자 하나인 마을)
  if (Object.keys(S0.H).length === 1) { const key = v => [v.x, v.z, v.d, v.h ? 1 : 0].join(), seen = { [key(S0)]: 1 }; let Q = [S0], g = 0, hit = 0; while (Q.length && !hit) { g++; const N = []; for (const v of Q) for (const k of 'FLRUD') { const w = { ...v, b: { ...v.b }, ok: { ...v.ok } }; if (BOT.act(w, k) !== 'ok') continue; if (BOT.win(w)) { hit = g; break } if (!seen[key(w)]) { seen[key(w)] = 1; N.push(w) } } Q = N } L.g0 = hit; const want = BOT.count(BOT.parse(s)); if (hit < want) E(n, '되풀이 없이 ' + hit + '개면 되는데 목표는 ' + want); delete L.g0 }
  T.push(L)
});
const map = {}; T.forEach(L => { const k = L.m.join('/') + L.d; if (map[k]) E(L.n, '같은 지도 ' + map[k]); map[k] = L.n });
CH.forEach((c, i) => { const k = T.filter(t => t.c === i).length; if (k !== 10) E(c, '마을 수 ' + k) });
if (bad.length) { console.log(bad.join('\n')); process.exit(1) }
const head = '/* 로봇 배달부: 마을은 towns.txt에서 make.js가 만듦(직접 고치지 말 것). #집 T나무 .길 a·b·c 상자 A·B·C 지붕 색이 같은 집 앞 S로봇, 보는 쪽 d(0동 1남 2서 3북), 풀이 s(F앞 L왼 R오 U싣기 D내리기 I막히면 돌기, 4(…)되풀이) */\n';
fs.writeFileSync(D + 'data.js', head + 'var CHAP = ' + JSON.stringify(CH) + ';\nvar TOWN = [\n' + T.map(t => '  ' + JSON.stringify(t)).join(',\n') + '];\n' + src.slice(at)); console.log('마을', T.length); if (process.argv[2]) T.forEach(t => console.log(t.n + ' ' + BOT.count(BOT.parse(t.s)) + '\n' + t.m.join('\n')));
