/* 한자 마법 서당 3D — 문제 만들기(화면 없이 검사할 수 있게 따로 둠) */
export const FAM = ['亻人', '氵水', '月⺼', '日曰', '扌手', '忄心', '攵夂', '灬火', '刂刀', '囗口', '艹草', '⻏⻖', '犭犬', '衤衣', '土士', '厂广', '戶尸', '目自', '木朮', '入八儿', '一丶', '王', '冖宀', '予矛', '己巳'];
export const fam = g => FAM.findIndex(s => s.includes(g));
export function maker(D, rand = Math.random) {
  const CH = {}; D.L.forEach((l, i) => l.ch.forEach((c, j) => { c.lv = i; c.j = j; c.t = c.h + ' ' + c.s; CH[c.c] = c }));
  const ri = n => Math.floor(rand() * n), mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1);[a[i], a[j]] = [a[j], a[i]] } return a }, sounds = c => [c.s, ...(c.x || []).map(t => t.split(' ').pop())], huns = c => [c.h, ...(c.x || []).map(t => t.split(' ').slice(0, -1).join(' '))];
  /* 조각 감: 급 안의 모든 조각(글자에서 떼어 낸 진짜 획) */
  const pool = lv => { const o = {}; D.L.slice(Math.max(0, lv - 1), Math.max(lv, 1) + 1).forEach(l => l.ch.forEach(c => (c.p || []).forEach(([g, ix]) => { if (!o[g] && D.P[g][0] !== '~') o[g] = ix.map(i => c.st[i]) }))); return o };
  const near = (c, n, ok) => { const same = mix(D.L[c.lv].ch), a = []; for (const d of same) { if (a.length === n) break; if (d !== c && ok(d) && a.every(e => clash(e, d) === 0)) a.push(d) } return a }, clash = (a, b) => sounds(a).some(s => sounds(b).includes(s)) || huns(a).some(h => huns(b).includes(h)) ? 1 : 0;
  function parts(c) { const need = c.p.map(([g, ix]) => ({ g, st: ix.map(i => c.st[i]), nm: D.P[g].replace('~', ''), need: 1 })), P = pool(c.lv), used = new Set(need.map(q => q.g)), F = new Set(need.map(q => fam(q.g)).filter(i => i >= 0)), N = need.length === 2 ? 5 : 6, ex = [], nm = new Set(need.map(q => q.nm)); for (const g of mix(Object.keys(P))) { if (need.length + ex.length >= N) break; const f = fam(g), t = D.P[g]; if (used.has(g) || f >= 0 && F.has(f) || nm.has(t) || CH[g] && c.c === g) continue; used.add(g); if (f >= 0) F.add(f); nm.add(t); ex.push({ g, st: P[g], nm: t }) } return { k: 'P', c, n: need.length, tiles: mix([...need, ...ex]) } }
  function ask(c, k) { if (k === 'P' && c.p) return parts(c);
    if (k === 'W') { const W = c.w.filter(w => [...w[0]].filter(x => x === c.c).length === 1); if (W.length) { const w = W[ri(W.length)], i = [...w[0]].indexOf(c.c), r = w[1][i], o = near(c, 3, d => clash(c, d) === 0 && !sounds(d).includes(r) && !w[0].includes(d.c)); return { k: 'W', c, w, i, ch: mix([c, ...o]) } } }
    /* 뜻으로 고르기: 소리가 같은 낱말 넷 가운데 이 글자의 뜻이 든 것(data.py의 y — [맞는 낱말, 한자가 다른 낱말]) */
    if (k === 'M' && c.y) { const g = c.y[0][ri(c.y[0].length)], o = []; for (const x of mix(c.y[1])) if (o.length < 3) o.push({ r: x[0], z: x[1], h: x[2] }); return { k: 'M', c, ch: mix([{ r: g[1], z: g[0], h: c.t, ok: 1 }, ...o]) } }
    if (k === 'A') return { k: 'A', c, ch: mix([c, ...near(c, 3, d => clash(c, d) === 0)]) };
    return { k: 'B', c, ch: mix([c, ...near(c, 3, d => clash(c, d) === 0)]) } }
  /* 수업 끝 확인: 다섯 글자마다 한 번, 그리고 세 문제 더 */
  function check(cs) { const K = mix(['B', 'A', 'B', 'A', 'P']), a = mix(cs).map((c, i) => ask(c, K[i])), b = mix(cs).slice(0, 3).map((c, i) => ask(c, ['M', 'W', 'M'][i])); return [...a, ...b] }
  /* 마법 시험: 틀린 적이 있는 글자부터 */
  function exam(cs, bad, n = 10) { const a = [...mix(cs.filter(c => bad[c.c])), ...mix(cs.filter(c => !bad[c.c]))], o = []; for (let i = 0; i < n; i++) o.push(ask(a[i % a.length], ['B', 'M', 'A', 'P', 'M', 'W'][i % 6])); return mix(o) }
  return { CH, ask, check, exam, mix, ri } }
/* 붓길 견주기: 쓴 길과 획을 같은 수의 점으로 나눠 처음·끝·길을 봄(좌표 0~109) */
export function resample(P, n = 20) { const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1]; if (!L) return Array(n + 1).fill(P[0]); const o = []; let j = 0; for (let i = 0; i <= n; i++) { const d = L * i / n; while (j < P.length - 2 && D[j + 1] < d) j++; const k = D[j + 1] === D[j] ? 0 : Math.min(1, (d - D[j]) / (D[j + 1] - D[j])); o.push([P[j][0] + (P[j + 1][0] - P[j][0]) * k, P[j][1] + (P[j + 1][1] - P[j][1]) * k]) } o.L = L; return o }
export function judge(user, target) { const a = resample(user), b = resample(target), d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), avg = X => X.reduce((s, p, i) => s + d(p, b[i]), 0) / X.length, m = avg(a), r = avg(a.slice().reverse()), S = d(a[0], b[0]), E = d(a[20], b[20]), dot = b.L < 16; if (a.L < b.L * .4 && !dot || a.L < 2) return 'short'; if (r + 6 < m && !dot) return 'back'; if (S > 21 || E > 25 || m > 16 || a.L > b.L * 2 + 14) return 'off'; return 'ok' }
