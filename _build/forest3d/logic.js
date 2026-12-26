/* 숲 돌보기 여섯 가지(2026-12-26): 문제 만들기와 판정만(그림 없음). make(z, n) → 문제 P, n은 0~8(학년 묶음 × 숲 단계). check(P, 상태) → {ok, m, bad}
   0 섞어 심기 · 1 물길 거슬러 찾기 · 2 꽃 달력 · 3 나들이 가방 · 4 바람과 햇빛 전기 · 5 산불 막는 길. 점검: node _build/forest3d/test.mjs */
const ri = n => Math.floor(Math.random() * n), sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1);[a[i], a[j]] = [a[j], a[i]] } return a }, rg = n => [...Array(n).keys()], sum = a => a.reduce((x, y) => x + y, 0);
const combos = (A, k) => { const o = [], f = (s, c) => { if (c.length === k) { o.push(c); return } for (let i = s; i < A.length; i++) f(i + 1, [...c, A[i]]) }; f(0, []); return o };
/* 이웃 칸: 위아래옆, d면 비스듬히도 */
export const near = (C, R, i, d) => { const x = i % C, y = i / C | 0, o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if ((a || b) && (d || !a || !b)) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < C && Y < R) o.push(Y * C + X) } return o };

/* ── 0 섞어 심기: 같은 나무끼리 옆에 붙지 않게, 묘목은 정해진 만큼 ── */
export const TR = ['참나무', '소나무', '벚나무', '은행나무'];
const T0 = [[3, 2, 2, 2], [3, 2, 3, 1], [3, 3, 3, 2], [3, 3, 3, 1], [4, 3, 3, 1], [4, 3, 4, 2], [4, 3, 3, 2], [4, 4, 4, 3, 1], [5, 4, 4, 3, 1]];
function oak(n) { const [C, R, K, v, d] = T0[n]; for (; ;) { const s = Array(C * R).fill(-1), go = i => { if (i === C * R) return true; for (const k of sh(rg(K))) if (near(C, R, i, d).every(j => s[j] !== k)) { s[i] = k; if (go(i + 1)) return true; s[i] = -1 } return false }; go(0); const c = rg(K).map(k => s.filter(x => x === k).length); if (Math.min(...c) < 1 || Math.max(...c) > Math.ceil(C * R / K) + 1) continue; const fix = sh(rg(C * R)).slice(0, v); return { C, R, K, d: !!d, cnt: c, fix, sol: s, st0: s.map((x, i) => fix.includes(i) ? x : -1) } } }
function oakC(P, s) { if (s.includes(-1)) return { ok: 0, m: '빈칸이 남았어요. 묘목을 모두 심어 봐요.', bad: rg(s.length).filter(i => s[i] < 0), soft: 1 }; const bad = rg(s.length).filter(i => near(P.C, P.R, i, P.d).some(j => s[j] === s[i])); return bad.length ? { ok: 0, m: '같은 나무끼리 붙어 있는 곳이 있어요. 병이 옆으로 옮을 수 있어요.', bad } : { ok: 1, bad: [] } }

/* ── 1 물길: 마디마다 [아래 마디, x, z]. 0번이 연못 바로 위. 어느 마디에서 더러운 물이 새는지 ── */
const Y = [[-1, 3, 0], [0, 1.4, 0], [1, -.3, -1.25], [2, -2, -1.6], [1, -.3, 1.25], [4, -2, 1.6]], Y8 = [...Y, [3, -3.7, -1.6], [5, -3.7, 1.6]], W9 = [[-1, 3.4, 0], [0, 1.9, 0], [1, .3, -1.6], [2, -1.5, -1.9], [3, -3.3, -1.9], [1, .3, 1.6], [1, .3, 0], [6, -1.5, 0], [5, -1.5, 1.9]], W11 = [...W9, [7, -3.3, 0], [8, -3.3, 1.9]], ln = n => rg(n).map(i => [i - 1, 3.4 - i * 6.8 / (n - 1), Math.sin(i * 1.3) * .7]);
const T1 = [[ln(4), 1, 1], [ln(5), 1, 1], [Y, 1, 1], [ln(7), 1, 0], [Y8, 1, 0], [W9, 1, 0], [W11, 1, 0], [Y, 2, 0], [Y8, 2, 1]];
const under = (N, i, s) => { for (; s >= 0; s = N[s][0]) if (s === i) return true; return false };
export const flow = (P, i) => P.S.filter(s => under(P.N, i, s)).length;
/* 가장 잘 물었을 때 몇 번이면 반드시 알 수 있는지 */
const memo = {}; function need(N, q, key) { if (memo[key]) return memo[key]; const A = q === 1 ? rg(N.length).map(i => [i]) : combos(rg(N.length), 2), m = {}, f = L => { if (L.length < 2) return 0; const k = L.map(c => c.join('.')).join(); if (k in m) return m[k]; let b = 99; for (let i = 0; i < N.length; i++) { const g = {}; L.forEach(c => { const r = c.filter(s => under(N, i, s)).length; (g[r] = g[r] || []).push(c) }); const V = Object.values(g); if (V.length < 2) continue; b = Math.min(b, 1 + Math.max(...V.map(f))); if (b === 1) break } return m[k] = b }; return memo[key] = f(A) }
function river(n) { const [N, q, x] = T1[n], S = sh(rg(N.length)).slice(0, q); return { N, q, S: S.sort((a, b) => a - b), T: need(N, q, n) + x, sol: S, st0: { t: {}, g: [] } } }
function riverC(P, s) { if (s.g.length < P.q) return { ok: 0, m: P.q > 1 ? '새는 곳 두 군데를 모두 골라 봐요.' : '새는 곳을 골라 봐요.', bad: [], soft: 1 }; const bad = s.g.filter(i => !P.S.includes(i)); return bad.length ? { ok: 0, m: '아직 아니에요. 바로 위가 맑고 여기부터 흐려지는 곳을 찾아요.', bad } : { ok: 1, bad: [] } }

/* ── 2 꽃 달력: [이름, 색, 피는 첫 달, 마지막 달] 대강의 때. 정한 수만큼 골라 모든 달에 꽃이 있게 ── */
export const FL = [['산수유', 0xf5c92e, 3, 4], ['개나리', 0xffd92e, 3, 4], ['진달래', 0xe87ab8, 3, 4], ['민들레', 0xffc62e, 4, 5], ['찔레꽃', 0xffffff, 5, 5], ['아까시나무', 0xf6f3dc, 5, 6], ['토끼풀', 0xf2f5e6, 6, 7], ['봉선화', 0xf0508a, 7, 8], ['무궁화', 0xd98ae0, 7, 10], ['해바라기', 0xf5a31e, 8, 9], ['코스모스', 0xf58ac0, 6, 10], ['구절초', 0xfafafa, 9, 10], ['산국', 0xf2c21a, 9, 11]];
/* [첫 달, 끝 달, 보여 줄 꽃, 고를 수 적어도, 많아야, 달마다 필요한 꽃, 되는 방법은 많아야] */
const T2 = [[4, 7, 4, 2, 3, 1, 2], [4, 8, 5, 3, 3, 1, 2], [3, 8, 6, 3, 3, 1, 2], [3, 10, 6, 4, 5, 1, 2], [3, 10, 7, 3, 4, 1, 2], [3, 11, 8, 4, 4, 1, 2], [3, 11, 9, 4, 4, 1, 2], [4, 9, 8, 6, 7, 2, 2], [3, 10, 9, 6, 8, 2, 2]];
export const months = P => rg(P.b - P.a + 1).map(i => P.a + i), bloom = (P, L, m) => L.filter(i => FL[P.F[i]][2] <= m && m <= FL[P.F[i]][3]).length;
function bee(n) { const [a, b, r, k0, k1, w, mx] = T2[n], U = rg(FL.length).filter(i => FL[i][3] >= a && FL[i][2] <= b); for (; ;) { const F = sh(U).slice(0, r).sort((x, y) => FL[x][2] - FL[y][2] || FL[x][3] - FL[y][3]), P = { a, b, w, F }, ok = L => months(P).every(m => bloom(P, L, m) >= w); if (!ok(rg(r))) continue; let k = 1, S = []; while (!(S = combos(rg(r), k).filter(ok)).length) k++; if (k < k0 || k > k1 || S.length > mx) continue; return { ...P, k, sol: S[ri(S.length)], n: S.length, st0: [] } } }
function beeC(P, s) { const e = months(P).filter(m => bloom(P, s, m) < P.w); if (e.length) return { ok: 0, m: `${e.map(m => m + '월').join(', ')}에 ${P.w > 1 ? '꽃이 두 가지가 안 돼요' : '핀 꽃이 없어요'}. 벌이 배고플 거예요.`, bad: e, soft: s.length < P.k ? 1 : 0 }; return { ok: 1, bad: [] } }

/* ── 3 나들이 가방: 준비물마다 [이름, 가방 칸, 쓰레기] 가운데 하나씩 ── */
export const IT = [['마실 것', ['보온 물병', 3, 0], ['작은 페트병', 2, 1], ['종이팩 음료 둘', 1, 2]], ['점심', ['도시락 통', 3, 0], ['종이 상자 도시락', 2, 1], ['포장한 김밥', 1, 2]], ['간식', ['통에 담은 과일', 2, 0], ['큰 봉지 과자', 2, 1], ['낱개 포장 과자', 1, 3]], ['앉을 것', ['접는 방석', 3, 0], ['펼친 종이 상자', 2, 1], ['한 번 쓰는 깔개', 1, 2]], ['손 닦을 것', ['손수건', 1, 0], ['휴지', 1, 1], ['물티슈', 1, 2]], ['수저', ['집에서 쓰는 수저', 2, 0], ['나무젓가락', 1, 1], ['포장된 플라스틱 수저', 1, 2]], ['비 올 때', ['접는 우산', 2, 0], ['한 번 쓰는 비옷', 1, 2]], ['담을 것', ['천 주머니', 1, 0], ['비닐봉지', 0, 1]]];
const T3 = [[3, 2, 2], [3, 3, 2], [4, 2, 2], [4, 3, 3], [5, 2, 2], [5, 3, 2], [5, 3, 2], [6, 3, 3], [6, 3, 2]];
const prod = A => A.reduce((o, L) => o.flatMap(c => L.map(x => [...c, x])), [[]]);
export const load = (P, s) => [0, 1].map(k => sum(P.I.map(([, ...o], i) => s[i] < 0 ? 0 : o[s[i]][k + 1])));
function bag(n) { const [m, o, mx] = T3[n]; for (; ;) { const I = sh(rg(IT.length)).slice(0, m).sort((a, b) => a - b).map(i => { const [t, ...L] = IT[i]; const K = L.length > 2 && (o === 2 || Math.random() < .35) ? [L[0], L[1 + ri(2)]] : L; return [t, ...K] }), P = { I }, A = prod(I.map(([, ...L]) => rg(L.length))), W = A.map(c => load(P, c)), k = ri(A.length), [B, G] = W[k], S = A.filter((_, i) => W[i][0] <= B && W[i][1] <= G); const lo = load(P, rg(m).map(() => 0)); if (S.length > mx || lo[0] <= B || G < 1 || G > [0, 0, 0, 2, 3, 4, 5][m]) continue; return { I, B, G, sol: S[ri(S.length)], n: S.length, st0: Array(m).fill(-1) } } }
function bagC(P, s) { if (s.includes(-1)) return { ok: 0, m: `${P.I[s.indexOf(-1)][0]}도 골라 봐요.`, bad: [], soft: 1 }; const [b, g] = load(P, s), m = []; if (b > P.B) m.push(`가방이 ${b - P.B}칸 모자라요`); if (g > P.G) m.push(`쓰레기가 ${g - P.G}개 많아요`); return m.length ? { ok: 0, m: m.join('. 그리고 ') + '. 무엇을 바꾸면 좋을까요?', bad: [] } : { ok: 1, bad: [] } }

/* ── 4 전기: 때마다 햇빛 s·바람 w(하나가 만드는 전기), 쓸 전기 d. 자리마다 0 햇빛판 1 풍차 2 전지(남은 전기를 3까지 다음 때로) ── */
export const TM = { 3: ['아침', '낮', '밤'], 4: ['아침', '낮', '저녁', '밤'], 5: ['아침', '낮', '오후', '저녁', '밤'] };
const T4 = [[3, 2, 0, 1], [3, 3, 0, 1], [3, 4, 0, 1], [4, 4, 0, 1], [4, 5, 0, 1], [4, 6, 0, 1], [4, 4, 1, 1], [5, 5, 1, 1], [5, 6, 1, 1]];
/* 하루 돌려 보기 → 때마다 [만든 것, 전지에서 꺼내 쓴 것, 모자란 것, 남겨 둔 것] */
export function day(P, s) { const c = k => s.filter(x => x === k).length, a = c(0), b = c(1), q = c(2) * 3; let e = 0; return P.d.map((d, i) => { const m = a * P.s[i] + b * P.w[i], u = Math.min(e, Math.max(0, d - m)), l = Math.max(0, d - m - e); e = Math.min(q, Math.max(0, e + m - d)); return [m, u, l, e] }) }
function power(n) { const [t, N, bt] = T4[n]; for (; ;) { const s = rg(t).map(i => i === t - 1 ? 0 : i === 1 ? 1 + ri(2) : ri(3)), w = rg(t).map(() => ri(3)); if (!sum(s) || !sum(w) || (!bt && !w[t - 1])) continue; const M = []; for (let a = 0; a <= N; a++) for (let b = 0; a + b <= N; b++) if (bt || a + b === N) M.push([...Array(a).fill(0), ...Array(b).fill(1), ...Array(N - a - b).fill(2)]); const S = M.filter(m => m.includes(0) && m.includes(1) && (!bt || m.includes(2))), x = S[ri(S.length)], P = { t, N, bt, s, w }; if (!x) continue; if (bt) P.d = rg(t).map(() => 1 + ri(N + 1)); else P.d = day({ s, w, d: Array(t).fill(0) }, x).map(r => Math.max(0, r[0] - ri(2))); if (Math.min(...P.d) < 1) continue; const G = M.filter(m => day(P, m).every(r => !r[2])); if (G.length !== 1 || !G[0].includes(0) || !G[0].includes(1) || (bt && !G[0].includes(2))) continue; return { ...P, sol: G[0], st0: Array(N).fill(-1) } } }
function powerC(P, s) { if (s.includes(-1)) return { ok: 0, m: '빈 자리에도 세워 봐요.', bad: [], soft: 1 }; const L = day(P, s), e = rg(P.t).filter(i => L[i][2]); return e.length ? { ok: 0, m: `${e.map(i => `${TM[P.t][i]}에 ${L[i][2]}만큼`).join(', ')} 모자라요.`, bad: e } : { ok: 1, bad: [] } }

/* ── 5 산불 막는 길: k칸을 비워 불이 마을과 사슴에게 가지 못하게. 칸 0 나무 1 바위 2 불씨 3 마을 4 사슴. 바람은 [dx, dy]: 바람을 거슬러서는 번지지 않는 모형 ── */
const T5 = [[4, 3, 1, 3, 0, 1], [4, 4, 1, 4, 0, 1], [5, 4, 2, 4, 0, 1], [5, 4, 2, 4, 0, 1], [5, 5, 2, 6, 0, 1], [6, 5, 2, 7, 0, 2], [5, 5, 2, 5, 1, 1], [6, 5, 3, 5, 1, 1], [7, 5, 3, 7, 1, 2]];
/* 불 바로 옆 칸은 위험해서 들어갈 수 없음 */
export const hot = P => near(P.C, P.R, P.g.indexOf(2));
export function burn(P, cut) { const D = Array(P.C * P.R).fill(-1), f = P.g.indexOf(2); D[f] = 0; const q = [f]; for (const i of q) for (const j of near(P.C, P.R, i)) { if (D[j] >= 0 || P.g[j] === 1 || cut.includes(j)) continue; if (P.wd && (j % P.C) - (i % P.C) === -P.wd[0] && ((j / P.C | 0) - (i / P.C | 0)) === -P.wd[1]) continue; D[j] = D[i] + 1; q.push(j) } return D }
const safe = (P, c) => { const D = burn(P, c); return P.g.every((x, i) => x < 3 || D[i] < 0) };
function fire(n) { const [C, R, k, r, wd, v] = T5[n]; for (; ;) { const L = sh(rg(C * R)), g = Array(C * R).fill(0); g[L[0]] = 2; g[L[1]] = 3; if (v > 1) g[L[2]] = 4; L.slice(3, 3 + r).forEach(i => g[i] = 1); const dist = i => Math.abs(i % C - L[0] % C) + Math.abs((i / C | 0) - (L[0] / C | 0)); if (dist(L[1]) < 3 || (v > 1 && dist(L[2]) < 3)) continue; const P = { C, R, k, g, wd: wd ? [[1, 0], [-1, 0], [0, 1], [0, -1]][ri(4)] : null }, H = hot(P), A = rg(C * R).filter(i => !g[i] && !H.includes(i)); if (n > 2 && g.some((x, i) => x > 2 && near(C, R, i).filter(j => !g[j]).length <= k)) continue; if (rg(k).some(j => combos(A, j).some(c => safe(P, c)))) continue; const D = burn(P, []); if (P.g.some((x, i) => x > 2 && D[i] < 0)) continue; const S = combos(A, k).filter(c => safe(P, c)); if (!S.length || S.length > (n < 3 ? 5 : 3)) continue; return { ...P, sol: S[ri(S.length)], n: S.length, st0: [] } } }
function fireC(P, s) { if (s.length < P.k) return { ok: 0, m: `${P.k - s.length}칸을 더 비울 수 있어요.`, bad: [], soft: 1 }; const D = burn(P, s), bad = rg(P.g.length).filter(i => P.g[i] > 2 && D[i] >= 0); return bad.length ? { ok: 0, m: `불길이 ${bad.map(i => P.g[i] === 3 ? '마을' : '사슴').join('과 ')}까지 닿았어요. 불길이 지나간 곳을 살펴봐요.`, bad } : { ok: 1, bad: [] } }

const MK = [oak, river, bee, bag, power, fire], CK = [oakC, riverC, beeC, bagC, powerC, fireC];
export const make = (z, n) => ({ z, n, ...MK[z](n) }), check = (P, s) => CK[P.z](P, s);
/* 풀이를 상태 꼴로 */
export const solved = P => P.z === 1 ? { t: {}, g: P.sol.slice() } : P.sol.slice(), fresh = P => JSON.parse(JSON.stringify(P.st0));
