/* 다섯 활동 × 세 단계: 답이 맞는 답으로 채점되는지, 틀린 답은 틀리는지, 풀이 글의 계산과 그림이 온전한지 */
const fs = require('fs'), D = __dirname; let bad = [], n = 0;
eval(fs.readFileSync(D + '/art.js', 'utf8') + fs.readFileSync(D + '/acts.js', 'utf8') + ';global.A=LACT');
const num = s => +s.replace(/,/g, '');
for (const id in A) for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 1500; i++) {
  const P = A[id].make(lv), w = `${id} ${lv} ${P.ans}`, all = v => P.ok(v).every(Boolean); n++;
  if (!all(P.ans)) bad.push(w + ' 정답이 틀림으로'); if (P.ans.some(x => !(x >= 0) || x % 1)) bad.push(w + ' 답이 자연수가 아님');
  const x = P.ans.slice(); x[x.length - 1] += id === 'change' ? 10 : 1; if (all(x)) bad.push(w + ' 틀린 답이 맞음으로');
  if (!P.money && (P.paper.match(/\[\[\d\]\]/g) || []).length !== P.ans.length) bad.push(w + ' 빈칸 수');
  const s = P.sol(), h = P.hint(P.money ? [10] : P.ans.map(() => 1)), t = P.paper + s.join('') + h.join('') + P.q; if (/NaN|undefined|Infinity|null/.test(t)) bad.push(w + ' 글이나 그림');
  if (id !== 'time') for (const m of s[0].replace(/<[^>]+>/g, '\n').split('\n').concat(s[0].includes(', ') ? [] : [])) { const e = m.match(/([\d,]+(?: [+−×÷] [\d,]+)+) = ([\d,]+)/); if (e && eval(e[1].replace(/,/g, '').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/')) !== num(e[2])) bad.push(w + ' 풀이 계산 ' + m) }
  if (id === 'change' && lv === 2 && P.ans.reduce((a, b) => a + b, 0) >= 100 && all([].concat(...P.ans.map((u, j) => j ? [u] : u >= 100 && u % 1000 === 0 && u > 1000 ? [u] : [u])).concat([]).slice(0, -1))) bad.push(w + ' 적은 개수');
}
console.log(bad.length ? bad.slice(0, 12).join('\n') : `생활 속 수학 점검 통과 (${n}문제)`); process.exit(bad.length ? 1 : 0);
