/* 다섯 놀이 × 세 단계: 값이 줄자 안에 있고 눈금에 맞는지, 장면이 그려지는지, 어림셈 설명의 계산이 맞는지 */
const fs = require('fs'), D = __dirname, st = {}; let bad = [], n = 0;
global.localStorage = { getItem: k => st[k] || null, setItem: (k, v) => { st[k] = v } };
eval(fs.readFileSync(D + '/art.js', 'utf8') + fs.readFileSync(D + '/games.js', 'utf8') + ';global.EA=EA;global.G=EGAMES');
for (const id in G) for (let lv = 0; lv < 3; lv++) for (let i = 0; i < (id === 'count' ? 40 : 600); i++) {
  const r = G[id].make(lv), w = `${id} ${lv} ${r.real}`; n++;
  if (!(r.real > 0 && r.real <= r.max * .97)) bad.push(w + ' 범위 ' + r.max);
  if (id !== 'calc' && id !== 'time' && Math.abs(r.real / r.step - Math.round(r.real / r.step)) > 1e-9) bad.push(w + ' 눈금');
  if (id === 'calc') { const m = r.why.match(/(\d+) ([+−×÷]) (\d+) = (\d+)/), v = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b }[m[2]](+m[1], +m[3]); if (v !== +m[4]) bad.push(w + ' 설명 ' + r.why); if (!/니까/.test(r.why) && Math.abs(+m[4] - r.real) / r.real > .21) bad.push(w + ' 어림이 멂 ' + r.why) }
  if (i < 25) for (const p of ['mk', 'fd']) { EA.set(p); const s = r.svg() + (r.re ? r.re(r.real) : '') + (r.ov ? r.ov() : ''); if (/NaN|undefined|Infinity/.test(s + r.q('look') + r.why)) bad.push(w + ' ' + p + ' 그림'); }
}
console.log(bad.length ? bad.slice(0, 12).join('\n') : `어림 왕 점검 통과 (${n}판)`); process.exit(bad.length ? 1 : 0);
