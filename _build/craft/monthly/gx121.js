// 11월 김장, 12월 오너먼트·산타 편지, 1·2월 복주머니·세뱃돈: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD, lab } = M._h;
const H = S._h;
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, 2.8, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
// 꼭 필요한 만들기 안내: 그림 밖에 짧게 (g.note 거르지 않음)
const nt = (g, x, y, t, a = 'middle') => g.T(x, y, t, 3.1, { font: 'NanumGothic', weight: 700, fill: SUB, anchor: a });
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
const cut = (g, d) => g.L(d, 1.5);
const write = (g, x, y, t, x2, size = 3.4, gap = 8) => g.T(x, y, t, size, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
const lines = (g, x1, x2, ys) => ys.map(y => g.line(x1, y, x2, .35)).join('');
const PT = (x, y, s) => (a, b) => f(x + a * s) + ' ' + f(y + b * s);
const fillOnly = (g, d, c) => `<path d="${d}" fill="${g.fill(c)}"/>`;
const revMark = (g, d) => `<path d="${d}" stroke="${g.bw ? INK : '#D9534F'}" stroke-width=".6" stroke-dasharray="1 1.4 .2 1.4" fill="none"/>`;
// 세움 날개(아래 접어 세우는 받침)
// 붙이는 자리 안내선(접는 선과 다르게 옅은 점선)
const place = (g, d) => `<path d="${d}" fill="none" stroke="#B9AFA8" stroke-width=".4" stroke-dasharray=".5 1" stroke-linecap="round"/>`;
const hatch = d => `<path d="${d}" fill="url(#hatch)"/>`;
const capL = (x, y, w, h, r) => rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], [r, 0, 0, r]);
const capR = (x, y, w, h, r) => rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], [0, r, r, 0]);
const capT = (x, y, w, h, r) => rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], [r, r, 0, 0]);
// 양 끝(또는 왼쪽 끝)에 풀칠 칸이 있는 띠: 풀칠 칸과 띠 사이는 접는 선
const gstrip = (g, x, y, w, h, s, c, r = 2, both = true) => g.P(rect(x, y, w, h, r), c, 0) + hatch(capL(x, y, s, h, r)) + (both ? hatch(capR(x + w - s, y, s, h, r)) : '') + dash(g, `M${f(x + s)} ${f(y)}V${f(y + h)}` + (both ? `M${f(x + w - s)} ${f(y)}V${f(y + h)}` : '')) + g.P(rect(x, y, w, h, r), null);
// 세움 받침: 그림보다 먼저 그려 그림이 위로 겹치게 해요(한 조각으로 오려요). yf = 그림 밑 접는 선
const standUnder = (g, x, yf, w, ov = 3, h1 = 6, h2 = 5.5) => { const x0 = f(x - w / 2), x1 = f(x + w / 2), yt = f(yf - ov), ym = f(yf + h1), yb = f(yf + h1 + h2); return `<path d="M${x0} ${yt}H${x1}V${ym}H${x0}Z" fill="${g.fill('white')}"/>` + hatch(`M${x0} ${ym}H${x1}V${yb}H${x0}Z`) + g.L(`M${x0} ${yt}H${x1}V${yb}H${x0}Z`, .85); };
const standFolds = (g, x, yf, w, h1 = 6) => dash(g, `M${f(x - w / 2)} ${f(yf)}H${f(x + w / 2)}M${f(x - w / 2)} ${f(yf + h1)}H${f(x + w / 2)}`);
// 용수철 띠
const spring = (g, x, y, w, c = 'lemon', n = 6) => { const s = w / n; let r = g.P(rect(x, y, w, 10, 1.5), c, 0) + hatch(capL(x, y, s, 10, 1.5)) + hatch(capR(x + w - s, y, s, 10, 1.5)); for (let k = 1; k < n; k++) r += dash(g, `M${f(x + k * s)} ${y}V${y + 10}`); return r + g.P(rect(x, y, w, 10, 1.5), null); };
// 붙이는 자리 점선(모양)
const spot = (g, d, t, x, y) => place(g, d) + (t ? tiny(g, x, y, t) : '');

/* ───────── 공통 그림 ───────── */
// 배추 (s=1일 때 너비 약 56, 높이 약 94)
const cabbage = (g, x, y, s = 1, o = {}) => {
  const p = PT(x, y, s);
  let r = g.P(`M${p(-22, -10)}C${p(-26, 30)} ${p(-16, 44)} ${p(0, 46)}C${p(16, 44)} ${p(26, 30)} ${p(22, -10)}Z`, 'cream');
  r += g.P(`M${p(-26, 8)}C${p(-34, -30)} ${p(-16, -48)} ${p(0, -44)}C${p(16, -48)} ${p(34, -30)} ${p(26, 8)}Q${p(13, -4)} ${p(0, 4)}Q${p(-13, -4)} ${p(-26, 8)}Z`, o.c || 'leaf');
  r += g.L(`M${p(0, -40)}V${f(y + 42 * s)}M${p(-12, -30)}Q${p(-8, -10)} ${p(-10, 20)}M${p(12, -30)}Q${p(8, -10)} ${p(10, 20)}`, .5 * Math.max(.7, Math.min(1.3, s)));
  if (o.face !== false) r += g.face(x, y + 22 * s, .9 * s);
  return r;
};
const radish = (g, x, y, s = 1) => { const p = PT(x, y, s); return g.P(`M${p(-6, -14)}L${p(6, -14)}L${p(4, 14)}Q${p(0, 18)} ${p(-4, 14)}Z`, 'white') + g.P(rect(x - 7 * s, y - 20 * s, 14 * s, 7 * s, 3 * s), 'leaf', .6) + g.face(x, y - 4 * s, .6 * s, { cheek: false }); };
const pepper = (g, x, y, s = 1) => { const p = PT(x, y, s); return g.P(`M${p(-4, -16)}Q${p(8, -6)} ${p(3, 14)}L${p(-1, 15)}Q${p(2, -4)} ${p(-6, -14)}Z`, 'red') + g.L(`M${p(-5, -15)}L${p(-8, -19)}`, .8, 'tree2'); };
const garlic = (g, x, y, s = 1) => { const p = PT(x, y, s); return g.P(`M${p(0, -12)}Q${p(13, 0)} ${p(9, 9)}Q${p(0, 13)} ${p(-9, 9)}Q${p(-13, 0)} ${p(0, -12)}Z`, 'cream') + g.L(`M${p(0, -12)}Q${p(-4, 0)} ${p(0, 12)}M${p(0, -12)}Q${p(4, 0)} ${p(0, 12)}`, .45) + g.face(x, y + 2 * s, .55 * s, { cheek: false }); };
const saltBowl = (g, x, y, s = 1) => g.P(ell(x, y, 13 * s, 10 * s), 'white') + g.P(ell(x, y - 2 * s, 10 * s, 5 * s), 'gray', .5);
const chiliBowl = (g, x, y, s = 1) => { const p = PT(x, y, s); return g.P(`M${p(-12, 0)}L${p(12, 0)}L${p(9, 12)}L${p(-9, 12)}Z`, 'white') + g.P(ell(x, y, 12 * s, 4 * s), 'red', .6); };
const kimchi = (g, x, y, s = 1) => g.P(ell(x, y, 16 * s, 12 * s), 'red') + g.P(ell(x, y - 4 * s, 11 * s, 6 * s), 'peach', .5) + g.face(x, y + 3 * s, .7 * s);
const scallion = (g, x, y, s = 1) => g.P(rect(x - 3 * s, y - 18 * s, 6 * s, 30 * s, 3 * s), 'leaf') + g.P(rect(x - 3 * s, y + 6 * s, 6 * s, 12 * s, 3 * s), 'white', .7) + g.P(rect(x + 4 * s, y - 14 * s, 5 * s, 26 * s, 2.5 * s), 'tree', .7);

// 12월 그림 (sets.js 지역 함수 복사)
const santa = (g, x, y, s = 1) => g.P(circ(x, y, 14 * s), 'peach') + g.P(`M${f(x - 15 * s)} ${f(y + 1 * s)}Q${f(x - 16 * s)} ${f(y + 22 * s)} ${x} ${f(y + 24 * s)}Q${f(x + 16 * s)} ${f(y + 22 * s)} ${f(x + 15 * s)} ${f(y + 1 * s)}Q${f(x + 8 * s)} ${f(y + 8 * s)} ${x} ${f(y + 8 * s)}Q${f(x - 8 * s)} ${f(y + 8 * s)} ${f(x - 15 * s)} ${f(y + 1 * s)}Z`, 'white', .8) + g.P(`M${f(x - 14 * s)} ${f(y - 6 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x + 12 * s)} ${f(y - 26 * s)}Q${f(x + 20 * s)} ${f(y - 22 * s)} ${f(x + 18 * s)} ${f(y - 14 * s)}L${f(x + 14 * s)} ${f(y - 6 * s)}Z`, 'red') + g.P(rect(x - 17 * s, y - 10 * s, 34 * s, 7 * s, 3.5 * s), 'white', .7) + g.P(circ(x + 19 * s, y - 15 * s, 4 * s), 'white', .7) + g.face(x, y - 1 * s, 1.1 * s) + g.P(ell(x, y + 3.5 * s, 2.4 * s, 1.8 * s), 'pink', .5);
const snowman = (g, x, y, s = 1) => g.P(circ(x, y + 12 * s, 14 * s), 'white') + g.P(circ(x, y - 8 * s, 10 * s), 'white') + g.P(rect(x - 11 * s, y - 1.5 * s, 22 * s, 5 * s, 2.5 * s), 'red', .6) + g.P(`M${f(x - 10 * s)} ${f(y - 13 * s)}Q${f(x - 10 * s)} ${f(y - 25 * s)} ${x} ${f(y - 25 * s)}Q${f(x + 10 * s)} ${f(y - 25 * s)} ${f(x + 10 * s)} ${f(y - 13 * s)}Z`, 'blue', .7) + g.face(x, y - 7 * s, .85 * s) + g.P(`M${x} ${f(y - 5 * s)}L${f(x + 6 * s)} ${f(y - 4 * s)}L${x} ${f(y - 3 * s)}Z`, 'orange', .4);
const snowflake = (g, x, y, r) => { let s = ''; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, ex = x + r * Math.cos(a), ey = y + r * Math.sin(a); s += `M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}`; const mx = x + r * .6 * Math.cos(a), my = y + r * .6 * Math.sin(a); s += `M${f(mx)} ${f(my)}L${f(mx + r * .3 * Math.cos(a + .7))} ${f(my + r * .3 * Math.sin(a + .7))}M${f(mx)} ${f(my)}L${f(mx + r * .3 * Math.cos(a - .7))} ${f(my + r * .3 * Math.sin(a - .7))}`; } return g.L(s, .7, 'blue'); };
const holly = (g, x, y, s = 1) => g.P(leafD(x, y, 13 * s, 4.5 * s, 200), 'tree2', .6) + g.P(leafD(x, y, 13 * s, 4.5 * s, -20), 'tree2', .6) + g.P(circ(x - 2 * s, y - 2 * s, 2.4 * s), 'red', .5) + g.P(circ(x + 2.5 * s, y - 2.5 * s, 2.4 * s), 'red', .5);
const gift = (g, x, y, s = 1, c = 'red', c2 = 'gold') => g.P(rect(x - 11 * s, y - 6 * s, 22 * s, 18 * s, 3 * s), c) + g.P(rect(x - 13 * s, y - 12 * s, 26 * s, 7 * s, 2.5 * s), c) + g.P(rect(x - 2.5 * s, y - 12 * s, 5 * s, 24 * s, 1), c2, .6) + g.P(ell(x - 5 * s, y - 15 * s, 5 * s, 3 * s), c2, .6) + g.P(ell(x + 5 * s, y - 15 * s, 5 * s, 3 * s), c2, .6) + g.face(x + 5.5 * s, y + 3 * s, .45 * s, { cheek: false });
const candy = (g, x, y, s = 1) => { const d = `M${f(x - 4 * s)} ${f(y + 14 * s)}V${f(y - 6 * s)}Q${f(x - 4 * s)} ${f(y - 14 * s)} ${f(x + 3 * s)} ${f(y - 14 * s)}Q${f(x + 10 * s)} ${f(y - 14 * s)} ${f(x + 10 * s)} ${f(y - 7 * s)}`; return g.L(d, 5.2 * s) + g.L(d, 3.6 * s, 'white') + g.L(`M${f(x - 6 * s)} ${f(y + 9 * s)}L${f(x - 2 * s)} ${f(y + 6 * s)}M${f(x - 6 * s)} ${f(y + 1 * s)}L${f(x - 2 * s)} ${f(y - 2 * s)}M${f(x - 3 * s)} ${f(y - 9 * s)}L${f(x + 1 * s)} ${f(y - 11.5 * s)}M${f(x + 6 * s)} ${f(y - 14 * s)}L${f(x + 6 * s)} ${f(y - 10.5 * s)}`, 1.1 * s, 'red'); };
const bell = (g, x, y, s = 1, c = 'gold') => { const p = PT(x, y, s); return g.P(`M${p(-12, 10)}C${p(-12, -8)} ${p(-7, -14)} ${p(0, -14)}C${p(7, -14)} ${p(12, -8)} ${p(12, 10)}Z`, c) + g.P(rect(x - 15 * s, y + 8 * s, 30 * s, 6 * s, 3 * s), c, .7) + g.P(circ(x, y + 16 * s, 3 * s), 'orange', .6) + g.face(x, y - 1 * s, .7 * s); };
const stocking = (g, x, y, s = 1, c = 'red') => { const p = PT(x, y, s); return g.P(`M${p(-8, -14)}L${p(6, -14)}L${p(6, 0)}L${p(12, 0)}Q${p(16, 2)} ${p(15, 7)}Q${p(14, 12)} ${p(8, 12)}L${p(-4, 12)}Q${p(-8, 12)} ${p(-8, 6)}Z`, c) + g.P(rect(x - 10 * s, y - 18 * s, 18 * s, 6 * s, 3 * s), 'white', .6); };
const moon = (g, x, y, s = 1) => g.P(`M${x} ${f(y - 14 * s)}A${f(14 * s)} ${f(14 * s)} 0 1 0 ${f(x + 10 * s)} ${f(y + 10 * s)}A${f(11 * s)} ${f(11 * s)} 0 1 1 ${x} ${f(y - 14 * s)}Z`, 'yellow') + g.face(x - 3 * s, y + 2 * s, .6 * s, { cheek: false });
const tree = (g, cx, top, s = 1, c = 'tree') => { const p = PT(cx, top, s); return g.P(rpoly([[cx, top], [cx + 22 * s, top + 40 * s], [cx + 12 * s, top + 40 * s], [cx + 34 * s, top + 90 * s], [cx + 22 * s, top + 90 * s], [cx + 44 * s, top + 150 * s], [cx - 44 * s, top + 150 * s], [cx - 22 * s, top + 90 * s], [cx - 34 * s, top + 90 * s], [cx - 12 * s, top + 40 * s], [cx - 22 * s, top + 40 * s]], 2.5 * s), c) + g.P(rect(cx - 9 * s, top + 150 * s, 18 * s, 20 * s, 2 * s), 'brown'); };
const treeD = (cx, top, s = 1) => rpoly([[cx, top], [cx + 22 * s, top + 40 * s], [cx + 12 * s, top + 40 * s], [cx + 34 * s, top + 90 * s], [cx + 22 * s, top + 90 * s], [cx + 44 * s, top + 150 * s], [cx - 44 * s, top + 150 * s], [cx - 22 * s, top + 90 * s], [cx - 34 * s, top + 90 * s], [cx - 12 * s, top + 40 * s], [cx - 22 * s, top + 40 * s]], 2.5 * s);
const reindeer = (g, x, y, s = 1) => { const p = PT(x, y, s); let r = g.L(`M${p(-6, -14)}L${p(-10, -24)}M${p(-8.5, -20)}L${p(-14, -22)}M${p(6, -14)}L${p(10, -24)}M${p(8.5, -20)}L${p(14, -22)}`, 1.1 * s, 'brown'); r += g.P(ell(x, y + 14 * s, 15 * s, 9 * s), 'brown'); r += g.P(rect(x - 12 * s, y + 18 * s, 5 * s, 10 * s, 2 * s), 'brown', .6) + g.P(rect(x + 7 * s, y + 18 * s, 5 * s, 10 * s, 2 * s), 'brown', .6); r += g.P(circ(x, y - 4 * s, 10 * s), 'tan') + g.P(ell(x - 11 * s, y - 8 * s, 4 * s, 2.2 * s), 'tan', .6) + g.P(ell(x + 11 * s, y - 8 * s, 4 * s, 2.2 * s), 'tan', .6) + g.face(x, y - 5 * s, .75 * s) + g.P(circ(x, y + 1.5 * s, 2.3 * s), 'red', .5); return r; };

// 1·2월 그림
const kite = (g, x, y, s = 1, c = 'blue') => g.P(rpoly([[x, y - 16 * s], [x + 14 * s, y], [x, y + 16 * s], [x - 14 * s, y]], 2.5 * s), c) + g.L(`M${x} ${f(y - 12.5 * s)}V${f(y + 12.5 * s)}M${f(x - 10.5 * s)} ${y}H${f(x + 10.5 * s)}`, .5) + g.P(circ(x, y, 3.2 * s), 'white', .5) + g.face(x, y - 8 * s, .55 * s, { cheek: false });
const saekdong = (g, x, y, w, h) => { const cs = ['red', 'gold', 'tree', 'blue', 'pink', 'purple']; let o = ''; const n = 6, bw = w / n; for (let i = 0; i < n; i++) o += `<rect x="${f(x + i * bw)}" y="${f(y)}" width="${f(bw)}" height="${f(h)}" fill="${g.fill(cs[i])}"/>`; return o + `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="none" stroke="${INK}" stroke-width=".6"/>` + Array.from({ length: n - 1 }, (_, i) => g.L(`M${f(x + (i + 1) * bw)} ${y}V${y + h}`, .4)).join(''); };
const tteok = (g, x, y, s = 1) => { const p = PT(x, y, s); return g.P(`M${p(-14, -4)}L${p(14, -4)}Q${p(12, 14)} ${p(0, 14)}Q${p(-12, 14)} ${p(-14, -4)}Z`, 'white') + g.P(ell(x, y - 4 * s, 14 * s, 3.6 * s), 'cream', .6) + g.P(ell(x - 5 * s, y - 4 * s, 3 * s, 1.6 * s), 'white', .4) + g.P(ell(x + 4 * s, y - 4.5 * s, 3 * s, 1.6 * s), 'white', .4) + g.face(x, y + 5 * s, .7 * s); };
const top_ = (g, x, y, s = 1, c = 'pink') => { const p = PT(x, y, s); return g.P(rect(x - 2 * s, y - 18 * s, 4 * s, 8 * s, 1.5 * s), 'brown', .6) + g.P(`M${p(-14, -10)}L${p(14, -10)}Q${p(14, -2)} ${p(0, 14)}Q${p(-14, -2)} ${p(-14, -10)}Z`, c) + g.L(`M${p(-13, -5)}L${p(13, -5)}`, .5) + g.face(x, y - 1 * s, .6 * s, { cheek: false }); };
const coin = (g, x, y, r) => g.P(circ(x, y, r), 'gold') + g.P(circ(x, y, r * .78), 'yellow', .5) + g.T(x, y + r * .36, '복', r * 1.05);
const knot = (g, x, y, s = 1, c = 'red') => g.P(rpoly([[x, y - 8 * s], [x + 8 * s, y], [x, y + 8 * s], [x - 8 * s, y]], 2 * s), c) + g.P(rpoly([[x, y - 3.5 * s], [x + 3.5 * s, y], [x, y + 3.5 * s], [x - 3.5 * s, y]], 1), 'gold', .5) + g.P(`M${f(x - 3 * s)} ${f(y + 7 * s)}L${f(x - 5 * s)} ${f(y + 20 * s)}H${f(x + 5 * s)}L${f(x + 3 * s)} ${f(y + 7 * s)}Z`, c, .7) + g.L(`M${f(x - 2 * s)} ${f(y + 11 * s)}L${f(x - 3 * s)} ${f(y + 19 * s)}M${x} ${f(y + 11 * s)}V${f(y + 19 * s)}M${f(x + 2 * s)} ${f(y + 11 * s)}L${f(x + 3 * s)} ${f(y + 19 * s)}`, .4);
// 복주머니 (원래 도안 좌표: 몸통 112~258, 주름 74~112, 기준 cy=166)
const pouchBodyD = (cx, cy, s) => { const p = PT(cx, cy, s); return `M${p(-22, -54)}C${p(-60, -40)} ${p(-64, 44)} ${p(-40, 74)}Q${p(0, 92)} ${p(40, 74)}C${p(64, 44)} ${p(60, -40)} ${p(22, -54)}Z`; };
const pouchFrillD = (cx, cy, s) => { const p = PT(cx, cy, s); return `M${p(-26, -54)}C${p(-34, -74)} ${p(-30, -90)} ${p(-20, -92)}Q${p(0, -80)} ${p(20, -92)}C${p(30, -90)} ${p(34, -74)} ${p(26, -54)}Z`; };
const pouchAllD = (cx, cy, s) => { const p = PT(cx, cy, s); return `M${p(-22, -54)}L${p(-26, -54)}C${p(-34, -74)} ${p(-30, -90)} ${p(-20, -92)}Q${p(0, -80)} ${p(20, -92)}C${p(30, -90)} ${p(34, -74)} ${p(26, -54)}L${p(22, -54)}C${p(60, -40)} ${p(64, 44)} ${p(40, 74)}Q${p(0, 92)} ${p(-40, 74)}C${p(-64, 44)} ${p(-60, -40)} ${p(-22, -54)}Z`; };
const pouchFrill = (g, cx, cy, s, c = 'pink') => { const p = PT(cx, cy, s); return g.P(pouchFrillD(cx, cy, s), c) + g.L(`M${p(-12, -58)}L${p(-10, -82)}M${p(0, -58)}L${p(0, -80)}M${p(12, -58)}L${p(10, -82)}`, .5); };
const pouchString = (g, cx, cy, s) => { const p = PT(cx, cy, s); return g.P(rect(cx - 30 * s, cy - 60 * s, 60 * s, 9 * s, 4.5 * s), 'gold') + g.P(circ(cx, cy - 55.5 * s, 5 * s), 'gold') + g.P(`M${p(-3, -51)}L${p(-9, -32)}L${p(-3, -34)}Z`, 'gold', .6) + g.P(`M${p(3, -51)}L${p(9, -32)}L${p(3, -34)}Z`, 'gold', .6); };
const medal = (g, x, y, r, txt = true) => g.P(circ(x, y, r), 'gold') + g.P(circ(x, y, r * .84), 'cream', .5) + (txt ? g.T(x, y + r * .44, '복', r * 1.12) : '');
const pouch = (g, cx, cy, s = 1, o = {}) => {
  let r = g.P(pouchBodyD(cx, cy, s), o.c || 'red');
  r += pouchFrill(g, cx, cy, s, o.c2 || 'pink') + pouchString(g, cx, cy, s);
  if (o.medal !== false) r += medal(g, cx, cy + 6 * s, 25 * s);
  if (o.face !== false) r += g.face(cx, cy + 56 * s, 1.6 * s);
  return r;
};


/* ───────── 11월 · 김장 배추 펼치기 책 ───────── */
const K = {};
const cabOutline = (x, y, s) => { const p = PT(x, y, s); return `M${p(-26, 8)}C${p(-34, -30)} ${p(-16, -48)} ${p(0, -44)}C${p(16, -48)} ${p(34, -30)} ${p(26, 8)}C${p(26, 30)} ${p(16, 44)} ${p(0, 46)}C${p(-16, 44)} ${p(-26, 30)} ${p(-26, 8)}Z`; };
// 1학년: 큰 배추 한 포기
K[1] = {
  act: '큰 배추에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '배추 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 140, 210);
    o += cabbage(g, 92, 154, 1.8);
    o += g.sparkle(40, 92, 4) + g.sparkle(146, 100, 3.2) + g.sparkle(44, 222, 3) + g.sparkle(142, 226, 3.6);
    o += g.T(40, 262, '내 이름은', 6, { anchor: 'start' }) + g.line(76, 265, 148, .6, INK);
    o += g.scis(22, 120, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 44], radish(g, 180, 101, 1.25));
    o += g.pc(1, [162, 128, 36, 44], pepper(g, 180, 151, 1.4));
    o += g.pc(2, [162, 178, 36, 36], garlic(g, 180, 196, 1.25));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 배추 그림에 색칠해요.', '배추 둘레 네모 선을 따라 오려요.', '아래 줄에 내 이름을 써요.', '무, 고추, 마늘 조각을 네모 선대로 오려 배추 옆에 붙여요.'],
    tip: '배추 잎은 초록 두세 가지 색으로 칠하면 더 싱싱해 보여요.' }
};
// 2학년: 김치통 바탕 + 배추·무·고추 조각 붙이기
K[2] = {
  act: '배추, 무, 고추를 오려 김치통 위에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '배추, 무, 고추 조각을 오려 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 210);
    o += g.P(rect(26, 152, 96, 66, 10), 'sky') + g.P(rect(20, 146, 108, 12, 5), 'blue');
    o += g.face(74, 182, 1.8) + g.T(74, 208, '김치통', 5.4);
    o += spot(g, cabOutline(74, 111, .75), '배추', 74, 113);
    o += spot(g, rect(29, 93, 18, 48, 4), '무', 38, 119) + spot(g, rect(99, 92, 22, 48, 6), '고추', 110, 119);
    o += g.P(rect(24, 226, 100, 46, 7), 'cream');
    o += write(g, 30, 238, '김치와 먹고 싶은 음식', 118, 3.6, 9) + write(g, 30, 257, '김장을 도와준 사람', 118, 3.6, 9);
    o += g.scis(14, 120, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 조각');
    o += g.pc(0, [138, 70, 60, 82], cabbage(g, 168, 113, .75));
    o += g.pc(1, [138, 156, 28, 54], radish(g, 152, 185, 1.2));
    o += g.pc(2, [170, 156, 28, 54], pepper(g, 184, 185, 1.3));
    o += g.pc(3, [138, 214, 28, 30], garlic(g, 152, 229, 1));
    o += g.pc(4, [170, 214, 28, 30], scallion(g, 184, 229, .78));
    o += g.pc(5, [138, 248, 60, 28], H.bubble(g, 168, 259, 52, 13, '', 'lemon') + g.T(168, 260.6, '맛있게 익어라!', 4.2));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 글 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['김치통 바탕과 조각에 색칠해요.', '김치통 바탕을 네모 선을 따라 오려요.', '배추, 무, 고추 조각을 오려 점선 자리에 맞춰 붙여요.', '아래 칸에 김치와 먹고 싶은 음식과 김장을 도와준 사람을 써요.', '마늘, 파, 말풍선 조각을 오려 김치통을 꾸며요.'],
    tip: '배추는 김치통 테두리 바로 위에 붙이면 김치통에 쏙 담긴 것처럼 보여요.' }
};
// 4학년: 양쪽으로 열리는 배추 반쪽 + 김치통 주머니 + 순서 카드 (3쪽)
const wideCab = (cx, cy, w, h) => `M${f(cx)} ${f(cy - h / 2 + 4)}C${f(cx + w * .3)} ${f(cy - h / 2 - 4)} ${f(cx + w / 2 + 4)} ${f(cy - h * .3)} ${f(cx + w / 2)} ${f(cy)}C${f(cx + w / 2 - 2)} ${f(cy + h * .3)} ${f(cx + w * .3)} ${f(cy + h / 2)} ${f(cx)} ${f(cy + h / 2)}C${f(cx - w * .3)} ${f(cy + h / 2)} ${f(cx - w / 2 + 2)} ${f(cy + h * .3)} ${f(cx - w / 2)} ${f(cy)}C${f(cx - w / 2 - 4)} ${f(cy - h * .3)} ${f(cx - w * .3)} ${f(cy - h / 2 - 4)} ${f(cx)} ${f(cy - h / 2 + 4)}Z`;
const cubPts = (p0, p1, p2, p3, n = 32) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]; });
const polyD = pts => 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L');
const halfCab = (g, cx, cy, w, h, d) => {
  const X = a => cx + d * a;
  // 바깥 둥근 테두리를 점으로 따라가요(풀칠 날개가 곡선에 꼭 붙게)
  const edge = [...cubPts([X(0), cy - h / 2 + 4], [X(w * .3), cy - h / 2 - 4], [X(w / 2 + 4), cy - h * .3], [X(w / 2), cy]), ...cubPts([X(w / 2), cy], [X(w / 2 - 2), cy + h * .3], [X(w * .3), cy + h / 2], [X(0), cy + h / 2]).slice(1)];
  const iA = edge.findIndex(p => p[1] >= cy - 22), iB = edge.length - 1 - [...edge].reverse().findIndex(p => p[1] <= cy + 22);
  const tabE = edge.slice(iA, iB + 1), xo = X(w / 2 + 10);
  const tab = [...tabE, [xo, cy + 18], [xo, cy - 18]];
  let r = hatch(polyD(tab) + 'Z') + g.L(polyD([tabE[tabE.length - 1], [xo, cy + 18], [xo, cy - 18], tabE[0]]), .85);
  r += fillOnly(g, polyD(edge) + 'Z', d < 0 ? 'tree' : 'leaf');
  const iC = edge.findIndex(p => p[1] >= cy + 14);
  r += fillOnly(g, `M${f(X(0))} ${f(cy + 10)}Q${f(X(w * .28))} ${f(cy + 2)} ${f(edge[iC][0])} ${f(edge[iC][1])}` + polyD(edge.slice(iC)).replace('M', 'L') + 'Z', 'cream');
  r += g.L(`M${f(X(0))} ${f(cy + 10)}Q${f(X(w * .28))} ${f(cy + 2)} ${f(edge[iC][0])} ${f(edge[iC][1])}`, .6);
  r += g.L(`M${f(X(6))} ${f(cy - h / 2 + 10)}Q${f(X(14))} ${f(cy)} ${f(X(10))} ${f(cy + h / 2 - 8)}M${f(X(26))} ${f(cy - h / 2 + 10)}Q${f(X(34))} ${f(cy - 10)} ${f(X(40))} ${f(cy + 8)}`, .5);
  r += g.face(cx + d * w * .27, cy + 30, 1.1);
  r += g.L(polyD(edge.slice(0, iA + 1)) + polyD(edge.slice(iB)).replace('M', 'M') + `L${f(X(0))} ${f(cy - h / 2 + 4)}`, .85);
  r += dash(g, polyD(tabE));
  return r;
};
const stepCard = (g, x, y, n, t, icon) => {
  let r = g.P(rect(x + 34, y - 6, 16, 8, 2), 'mint', .6) + g.P(rect(x, y, 84, 64, 5), 'lemon');
  r += g.T(x + 42, y + 11, `${n}. ${t}`, 3.9) + icon(x + 15, y + 38);
  r += lines(g, x + 30, x + 78, [y + 30, y + 42, y + 54]);
  return r;
};
K[4] = {
  act: '양쪽으로 열리는 배추와 순서 카드 주머니예요',
  pages: [
    ['밑판', g => {
      let o = lab(g, 105, 61, '배추 반쪽 두 장과 김치통 주머니를 붙이는 밑판이에요', 3.4);
      o += g.P(rect(16, 66, 178, 212, 6), 'lemon');
      o += fillOnly(g, wideCab(105, 132, 130, 116), 'cream') + place(g, wideCab(105, 132, 130, 116));
      o += g.T(105, 99, '배추 속에 넣은 재료', 5);
      o += lines(g, 58, 152, [114, 128, 142, 156]);
      o += chiliBowl(g, 92, 168, .7) + garlic(g, 118, 172, .7);
      o += place(g, rect(29, 114, 7, 36, 1.5) + rect(174, 114, 7, 36, 1.5));
      o += spot(g, rect(45, 206, 120, 50, 3), '김치통 주머니 붙이는 곳', 105, 229) + tiny(g, 105, 235, '(위는 열어 두어요)');
      o += radish(g, 30, 232, .9) + pepper(g, 180, 232, 1.1);
      o += g.T(105, 270, '우리 반 김장 이야기', 5);
      return o;
    }],
    ['배추와 주머니', g => {
      let o = lab(g, 105, 61, '배추 반쪽은 바깥 날개만, 주머니는 세 날개만 붙여요', 3.4);
      o += halfCab(g, 100, 126, 130, 116, -1) + halfCab(g, 110, 126, 130, 116, 1);
      o += tiny(g, 105, 196.5, '김치통 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[45, 200], [45, 250], [39, 246], [39, 204]], 'glue') + H.flap(g, [[165, 250], [165, 200], [171, 204], [171, 246]], 'glue') + H.flap(g, [[45, 250], [165, 250], [160, 257], [50, 257]], 'glue');
      o += fillOnly(g, 'M45 200H165V250H45Z', 'sky') + fillOnly(g, 'M45 200H165V208H45Z', 'blue') + g.L('M45 200H165', .85) + g.L('M45 208H165', .5) + dash(g, 'M45 200V250H165V200');
      o += g.face(105, 224, 1.4) + g.T(105, 242, '김치통', 5);
      o += tiny(g, 105, 270, '주머니 위쪽에는 풀을 바르지 않아요');
      return o;
    }],
    ['순서 카드와 겹친 조각', g => {
      let o = lab(g, 105, 61, '순서 카드에 김장 순서를 쓰고, 조각은 큰 것부터 겹쳐 붙여요', 3.4);
      const ic = [(x, y) => saltBowl(g, x, y, .8), (x, y) => g.P(`M${x - 5} ${y - 2}Q${x - 5} ${y - 8} ${x} ${y - 13}Q${x + 5} ${y - 8} ${x + 5} ${y - 2}A5 5 0 0 1 ${x - 5} ${y - 2}Z`, 'blue', .6) + g.P(`M${x - 9} ${y + 4}Q${x - 9} ${y + 1} ${x - 6} ${y - 2}Q${x - 3} ${y + 1} ${x - 3} ${y + 4}A3 3 0 0 1 ${x - 9} ${y + 4}Z`, 'sky', .5) + g.face(x, y - 4, .45, { cheek: false }), (x, y) => chiliBowl(g, x, y - 4, .85), (x, y) => g.P(rect(x - 10, y - 6, 20, 15, 3), 'sky') + g.P(rect(x - 11, y - 9, 22, 5, 2), 'blue', .6) + g.face(x, y + 2, .5, { cheek: false })];
      const ts = ['배추를 소금에 절여요', '깨끗이 씻어 물을 빼요', '양념을 버무려 넣어요', '김치통에 꼭꼭 담아요'];
      ts.forEach((t, i) => o += stepCard(g, 18 + (i % 2) * 90, 76 + Math.floor(i / 2) * 76, i + 1, t, ic[i]));
      o += tiny(g, 74, 231.5, '배추 잎 (3겹)', 'middle');
      o += g.P(ell(40, 256, 17, 21), 'tree') + g.L('M40 238V274', .5) + g.P(ell(80, 258, 12, 16), 'leaf') + g.L('M80 244V272', .45) + cabbage(g, 114, 258, .3);
      o += tiny(g, 161.5, 240, '김치 (2겹)');
      o += g.P(ell(148, 258, 18, 14), 'red') + g.P(ell(148, 255, 12, 7), 'peach', .5) + kimchi(g, 182, 258, .68);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '양쪽으로 열기', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['밑판, 배추 반쪽 두 장, 김치통 주머니, 순서 카드, 겹쳐 붙이는 조각에 색칠하고 모양을 따라 오려요.', '밑판의 배추 속 칸에 김치에 넣은 재료를 써요.', '배추 반쪽은 바깥 풀칠 날개만 밑판 양옆 날개 자리에 붙여, 가운데에서 양쪽으로 열리게 해요.', '김치통 주머니는 양옆과 아래 날개만 붙이고 위는 열어 두어요.', '순서 카드 네 장에 김장 순서를 쓰고 그려서 주머니에 꽂아요.', '배추 잎과 김치 조각을 큰 것부터 겹쳐 붙여 닫힌 배추 앞을 꾸며요.'],
    tip: '배추 반쪽 날개를 붙이기 전에 밑판에 대어 보고 가운데가 딱 맞는지 확인해요.' }
};
// 5학년: 뚜껑을 열면 배추가 튀어나오는 입체 김치통
K[5] = {
  act: '뚜껑을 열면 배추가 톡 튀어나오는 입체 김치통이에요',
  pages: [['', g => {
    let o = lab(g, 105, 61, '바깥 굵은 선을 오리고, 점선을 모두 접어 김치통 상자를 만들어요', 3.4);
    o += `<path d="M21 104L13 108V144L21 148Z" fill="url(#hatch)"/>`;
    o += fillOnly(g, 'M21 104H51V148H21Z', 'mint') + fillOnly(g, 'M51 104H109V148H51Z', 'sky') + fillOnly(g, 'M109 104H139V148H109Z', 'mint') + fillOnly(g, 'M139 104H197V148H139Z', 'sky');
    o += fillOnly(g, 'M139 74H197V104H139Z', 'blue') + fillOnly(g, 'M139 74L143 66H193L197 74Z', 'navy') + fillOnly(g, 'M51 148H109V178H51Z', 'lav');
    o += `<path d="M21 148L24 157H48L51 148ZM109 148L112 157H136L139 148ZM139 148L142 157H194L197 148Z" fill="url(#hatch)"/>`;
    o += g.L('M21 104L13 108L13 144L21 148L24 157L48 157L51 148L51 178L109 178L109 148L112 157L136 157L139 148L142 157L194 157L197 148L197 74L193 66L143 66L139 74L139 104Z', .95);
    o += dash(g, 'M21 104V148M51 104V148M109 104V148M139 104V148M21 148H197M139 104H197M139 74H197');
    o += tiny(g, 17, 127, '풀') + tiny(g, 36, 154.4, '풀') + tiny(g, 124, 154.4, '풀') + tiny(g, 168, 154.4, '풀') + tiny(g, 80, 165, '바닥') + tiny(g, 168, 71.4, '끼우는 날개');
    o += g.P(rect(141, 84, 6, 10, 2), 'white', .5) + g.P(rect(189, 84, 6, 10, 2), 'white', .5);
    o += g.face(80, 117, 1.3) + g.T(80, 136, '우리 반 김치', 5);
    o += saltBowl(g, 36, 120, .8) + g.T(36, 140, '절여요', 4.2);
    o += chiliBowl(g, 124, 115, .9) + g.T(124, 140, '버무려요', 4);
    o += g.T(168, 114, '김장 소감', 4.6) + lines(g, 145, 191, [124, 134, 144]);
    o += lab(g, 105, 192, '튀어나오는 배추와 용수철 띠, 통 옆에 세우는 조각이에요', 3.3);
    o += cabbage(g, 34, 236, .62) + tiny(g, 34, 271, '튀어나오는 배추');
    o += spring(g, 60, 214, 76, 'lemon') + nt(g, 98, 230.5, '용수철 띠 (번갈아 앞뒤로 접어요)');
    o += spring(g, 60, 240, 76, 'mint') + tiny(g, 98, 256, '남는 띠는 무나 고추에 달아도 돼요');
    o += standUnder(g, 156, 247.2, 12) + radish(g, 156, 228, 1.2) + standFolds(g, 156, 247.2, 12) + standUnder(g, 183.3, 249.5, 10) + pepper(g, 182, 230, 1.3) + standFolds(g, 183.3, 249.5, 10);
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '상자 접기', '용수철', '세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['김치통 전개도와 조각에 색칠하고 바깥 굵은 선을 따라 오려요.', '뒷면 칸에 김장 소감을 써요.', '세로 점선을 모두 접어 네모 통을 만들고, 왼쪽 풀칠 칸을 뒷면 끝 안쪽에 붙여요.', '바닥과 바닥 날개를 접어 붙여 김치통 바닥을 막아요.', '용수철 띠를 번갈아 앞뒤로 접어 한쪽 끝은 통 바닥에, 다른 끝은 배추 뒤에 붙여요.', '뚜껑을 닫았다 열면 배추가 톡 튀어나와요. 무와 고추는 세움 날개를 접어 통 옆에 세워요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 상자가 반듯하게 접혀요.' }
};
// 6학년: 돌리는 회전판과 칼집 창문이 있는 항아리 (2쪽)
const wheelSecs = (g, cx, cy, items) => items.map((fn, k) => `<g transform="rotate(${k * 90} ${f(cx)} ${f(cy)})">${fn(cx, cy)}</g>`).join('');
K[6] = {
  act: '회전판을 돌리며 창문으로 김장 순서를 보는 항아리예요',
  pages: [
    ['항아리 앞판', g => {
      let o = lab(g, 105, 61, '창문은 선생님이 칼로 잘라 주어요. 회전판은 뒤에 대고 할핀으로 꽂아요', 3.3);
            o += g.P('M71 96C40 104 22 130 23 165C24 205 44 236 57 250H153C166 236 186 205 187 165C188 130 170 104 139 96Z', 'clay');
      o += g.P(rect(66, 84, 78, 14, 5), 'clay2') + H.hole(g, 74, 91) + H.hole(g, 136, 91) + g.mat(105, 91, '털실');
      o += g.T(105, 118, '우리 집 김장 이야기', 5.4);
      let w = 'M37 131'; for (let x = 37; x < 165; x += 12) w += `Q${x + 3} 126 ${x + 6} 131T${x + 12} 131`; o += g.L(w, .55);
      o += g.door(88, 152, 34, 30, '열어요');
      o += H.hole(g, 105, 205) + g.face(105, 228, 1.6);
      o += g.star(52, 190, 3.6, 'gold', .55) + g.star(158, 190, 3.6, 'gold', .55);
            o += pepper(g, 30, 84, 1) + garlic(g, 180, 84, 1);
      o += nt(g, 105, 259, '할핀은 얼굴 위 동그라미에 꽂아요') + nt(g, 105, 264.5, '털실은 입구 두 구멍에 꿰어요');
      return o;
    }],
    ['회전판과 조각', g => {
      let o = lab(g, 105, 61, '회전판 칸마다 김장 순서를 보고 그림을 더 그려요', 3.4);
      const cx = 72, cy = 128;
      o += g.P(circ(cx, cy, 58), 'lemon');
      [45, 135].forEach(a => { const r = a * Math.PI / 180; o += g.L(`M${f(cx + 58 * Math.cos(r))} ${f(cy + 58 * Math.sin(r))}L${f(cx - 58 * Math.cos(r))} ${f(cy - 58 * Math.sin(r))}`, .5); });
      const T = ['1. 절여요', '2. 씻어요', '3. 버무려요', '4. 담아요'];
      const I = [(x, y) => saltBowl(g, x, y, .6), (x, y) => g.P(`M${x - 5} ${y + 2}Q${x - 5} ${y - 4} ${x} ${y - 9}Q${x + 5} ${y - 4} ${x + 5} ${y + 2}A5 5 0 0 1 ${x - 5} ${y + 2}Z`, 'blue', .6), (x, y) => chiliBowl(g, x, y - 5, .7), (x, y) => g.P(rect(x - 8, y - 5, 16, 12, 3), 'sky') + g.P(rect(x - 9, y - 8, 18, 4, 2), 'blue', .6)];
      o += wheelSecs(g, cx, cy, T.map((t, k) => (x, y) => g.T(x, y - 43, t, 4.4) + I[k](x, y - 31)));
      o += H.hole(g, cx, cy) + nt(g, cx, 192.5, '회전판 (가운데에 할핀을 꽂아요)');
      o += tiny(g, 168, 70, '이름표 (털실을 꿰어 달아요)');
      o += g.P(rect(146, 74, 44, 32, 5), 'mint') + H.hole(g, 152, 80) + g.T(168, 87, '만든 사람', 3.6) + g.line(152, 99, 186, .4, INK);
      o += nt(g, 168, 118, '배추 잎 (큰 것부터 겹쳐요)');
      o += g.P(ell(152, 146, 13, 18), 'tree') + g.L('M152 130V162', .45) + g.P(ell(182, 146, 10, 14), 'leaf') + g.L('M182 134V158', .45) + cabbage(g, 167, 176, .25, { face: false }) + g.face(167, 181, .5, { cheek: false });
      o += lab(g, 105, 202, '김장 재료 조각 (항아리에 붙여 꾸며요)', 3.3);
      [(x, y) => radish(g, x, y, .9), (x, y) => pepper(g, x, y, 1), (x, y) => garlic(g, x, y, .9), (x, y) => scallion(g, x, y, .7), (x, y) => saltBowl(g, x, y, .8), (x, y) => kimchi(g, x, y, .8)].forEach((fn, i) => o += fn(26 + i * 31.6, 222));
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '회전판', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '털실', '색종이', '칼(선생님)'],
    steps: ['항아리 앞판, 회전판, 조각에 색칠하고 모양을 따라 오려요.', '앞판의 창문은 선생님이 칼로 세 변을 잘라 주면 열어요.', '회전판 칸마다 김장 순서를 보고 그림을 더 그려요.', '회전판을 앞판 뒤에 대고 가운데 구멍에 할핀을 꽂아 돌아가게 해요.', '아래로 나온 회전판을 돌리며 창문을 열어 김장 순서를 하나씩 보아요.', '항아리 입구 두 구멍에 털실을 꿰어 이름표를 달고, 겹쳐 붙이는 배추와 재료 조각, 색종이로 꾸며요.'],
    tip: '할핀 구멍은 연필 끝으로 살짝 뚫어 두면 회전판이 부드럽게 돌아가요.' }
};
S.s11.gx = K;

/* ───────── 12월 · 크리스마스 오너먼트 ───────── */
const O = {};
O[1] = {
  act: '큰 산타 방울에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '방울 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 140, 210);
    o += g.P(rect(80, 100, 24, 13, 2.5), 'gold') + H.hole(g, 92, 94) + tiny(g, 104, 88, '구멍(선생님)', 'start');
    o += g.P(circ(92, 172, 60), 'red') + santa(g, 92, 184, 2);
    o += g.sparkle(38, 86, 4) + g.sparkle(146, 92, 3.4) + g.sparkle(38, 236, 3) + g.sparkle(146, 238, 3.6);
    o += g.T(40, 262, '내 이름은', 6, { anchor: 'start' }) + g.line(76, 265, 148, .6, INK);
    o += g.scis(22, 140, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 36], g.star(180, 97, 13, 'gold') + g.face(180, 98, .7));
    o += g.pc(1, [162, 126, 36, 36], holly(g, 180, 145, 1.3));
    o += g.pc(2, [162, 174, 36, 36], g.P(circ(180, 192, 14), 'white', .7) + snowflake(g, 180, 192, 11));
    o += nt(g, 180, 224, '동그라미 구멍은') + nt(g, 180, 229, '선생님이 뚫어요');
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀', '끈'],
    steps: ['큰 산타 방울에 색칠해요.', '방울 둘레 네모 선을 따라 오려요.', '아래 줄에 내 이름을 써요.', '별, 호랑가시잎, 눈송이 조각을 네모 선대로 오려 방울에 붙여요.', '선생님이 위쪽 동그라미에 구멍을 뚫어 주면 끈을 꿰어 걸어요.'],
    tip: '산타 모자와 수염 사이를 하얗게 남겨 두면 더 또렷해 보여요.' }
};
O[2] = {
  act: '뚜껑, 눈사람, 별을 오려 방울에 붙이고 소원을 적어요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '뚜껑, 눈사람, 별 조각을 오려 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 210);
    o += H.hole(g, 74, 82) + spot(g, rect(62, 87, 24, 11, 2.5)) + tiny(g, 74, 93.5, '뚜껑');
    o += g.P(circ(74, 150, 50), 'sky') + g.P(ell(52, 124, 7, 11), 'white', 0);
    o += spot(g, 'M64.25 149.4A15 15 0 1 1 83.75 149.4A21 21 0 1 1 64.25 149.4Z', '눈사람', 74, 170);
    o += spot(g, rpoly(starPts(104, 128, 9, 4.5), 1.4)) + g.sparkle(98, 180, 3) + g.sparkle(44, 176, 2.6);
    o += g.L('M74 200V212', .8, 'red') + g.P(rect(28, 212, 92, 58, 6), 'lemon') + H.hole(g, 74, 217);
    o += write(g, 34, 228, '내 크리스마스 소원', 114, 3.6, 9) + write(g, 34, 250, '선물하고 싶은 사람', 114, 3.6, 9);
    o += g.scis(14, 120, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 조각');
    o += g.pc(0, [138, 72, 60, 30], g.P(rect(156, 81, 24, 12, 2.5), 'gold') + g.L('M160 87H176', .5));
    o += g.pc(1, [138, 106, 60, 86], snowman(g, 168, 150, 1.5));
    o += g.pc(2, [138, 196, 28, 28], g.star(152, 210.5, 9, 'gold') + g.face(152, 211, .55, { cheek: false }));
    o += g.pc(3, [170, 196, 28, 28], holly(g, 184, 211, 1.05));
    o += g.pc(4, [138, 228, 28, 28], snowflake(g, 152, 242, 10));
    o += g.pc(5, [170, 228, 28, 28], gift(g, 184, 244, .85));
    o += nt(g, 168, 266, '동그라미 구멍은 선생님이 뚫어요');
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '소원 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀', '끈'],
    steps: ['방울 바탕과 조각에 색칠해요.', '방울 바탕을 네모 선을 따라 오려요.', '뚜껑, 눈사람, 별 조각을 오려 점선 자리에 맞춰 붙여요.', '아래 소원 쪽지에 크리스마스 소원과 선물하고 싶은 사람을 써요.', '꾸미기 조각을 붙이고, 뚜껑 위 구멍에 끈을 꿰어 걸어요.'],
    tip: '눈사람은 몸통 동그라미부터 점선에 맞추면 잘 붙어요.' }
};
O[4] = {
  act: '덮개를 들추는 방울과 선물 주머니가 달린 오너먼트예요',
  pages: [
    ['방울 판', g => {
      let o = lab(g, 105, 61, '방울과 선물 상자가 이어진 한 조각이에요. 바깥 굵은 선을 따라 오려요', 3.3);
      o += g.P(rect(99, 182, 12, 22, 2), 'red') + g.P(rect(93, 66, 24, 13, 2.5), 'gold') + H.hole(g, 105, 71);
      o += g.P(circ(105, 132, 54), 'red') + g.P(circ(105, 132, 48), 'cream', .5);
      o += spot(g, rect(87, 90, 36, 7, 1));
      o += tiny(g, 105, 101, '덮개를 들추면 보여요') + g.T(105, 113, '올해 고마웠던 일', 5.2);
      o += lines(g, 68, 142, [126, 139, 152]) + lines(g, 74, 136, [165]);
      o += g.P(rect(55, 200, 100, 76, 5), 'gold') + g.P(rect(55, 200, 100, 14, 5), 'red', .7);
      o += spot(g, rect(63, 222, 84, 44, 2), '선물 주머니 붙이는 곳', 105, 243) + tiny(g, 105, 249, '(위는 열어 두어요)');
      o += snowflake(g, 26, 94, 7) + snowflake(g, 184, 94, 7) + snowflake(g, 30, 248, 6) + snowflake(g, 180, 248, 6) + g.star(30, 170, 4, 'gold', .55) + g.star(180, 170, 4, 'gold', .55);
      return o;
    }],
    ['덮개와 조각', g => {
      let o = lab(g, 105, 61, '덮개는 위 풀칠 칸만, 주머니는 세 날개만 붙여요', 3.4);
      o += g.P(circ(66, 124, 54), 'red') + hatch(rect(48, 82, 36, 7)) + dash(g, 'M48 89H84');
      o += spot(g, treeD(66, 92, .42) + rect(62.2, 155, 7.6, 8.4, 1)) + tiny(g, 66, 150, '겹친 트리');
      o += snowflake(g, 36, 112, 6) + snowflake(g, 98, 120, 5) + snowflake(g, 34, 150, 4.5) + snowflake(g, 99, 152, 6) + g.star(66, 172, 3.4, 'white', .5);
      o += tiny(g, 161, 66, '소원 카드 (주머니에 꽂아요)');
      o += g.P(rect(130, 70, 62, 62, 5), 'lemon') + g.star(161, 78, 3.4, 'gold', .5) + g.T(161, 91, '내 크리스마스 소원', 3.8) + lines(g, 136, 186, [104, 115, 126]);
      o += tiny(g, 66, 192.5, '선물 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[24, 196], [24, 240], [18, 236], [18, 200]], 'glue') + H.flap(g, [[108, 240], [108, 196], [114, 200], [114, 236]], 'glue') + H.flap(g, [[24, 240], [108, 240], [103, 247], [29, 247]], 'glue');
      o += fillOnly(g, 'M24 196H108V240H24Z', 'pink') + fillOnly(g, 'M62 196H70V240H62Z', 'red') + g.L('M24 196H108', .85) + g.L('M62 196V240M70 196V240', .5) + dash(g, 'M24 196V240H108V196') + g.face(43, 222, 1.1) + g.star(90, 220, 4, 'white', .5);
      o += nt(g, 160, 146, '트리 (큰 것부터 겹쳐요)');
      o += tree(g, 146, 152, .42) + tree(g, 182, 158, .3, 'tree2') + g.star(182, 222, 7, 'gold') + g.face(182, 223, .45, { cheek: false });
      o += nt(g, 160, 240, '눈송이 (겹쳐 붙여요)');
      o += g.P(circ(142, 260, 13), 'white') + snowflake(g, 142, 260, 10) + g.P(circ(176, 260, 9), 'sky') + snowflake(g, 176, 260, 7);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀', '끈'],
    steps: ['방울 판, 덮개, 선물 주머니, 소원 카드, 겹쳐 붙이는 조각에 색칠하고 모양을 따라 오려요.', '방울 판 안쪽에 올해 고마웠던 일을 써요.', '덮개는 맨 위 풀칠 칸만 방울 판 풀칠 자리에 붙여 위로 들출 수 있게 해요.', '트리 세 조각을 큰 것부터 겹쳐 덮개 점선 자리에 붙이고, 눈송이도 겹쳐 붙여요.', '선물 주머니는 양옆과 아래 날개만 붙이고, 소원 카드를 써서 꽂아요.', '뚜껑 구멍에 끈을 꿰어 걸어요.'],
    tip: '덮개는 풀칠 칸에만 풀을 발라야 위로 잘 들려요.' }
};
O[5] = {
  act: '동그라미를 접어 붙이는 입체 방울과 끼우는 입체 별이에요',
  pages: [['', g => {
    let o = lab(g, 105, 61, '방울 동그라미는 그림이 안쪽으로 오게 반 접고, 뒷면끼리 차례로 붙여요', 3.3);
    const C = [[42, 98, 'red'], [98, 98, 'sky'], [42, 154, 'mint'], [98, 154, 'lav']];
    const PIC = [[(x, y) => snowman(g, x, y + 1, .55), (x, y) => g.star(x, y, 8, 'gold') + g.face(x, y + 1, .45, { cheek: false })], [(x, y) => holly(g, x, y, .85), (x, y) => snowflake(g, x, y, 8)], [(x, y) => gift(g, x, y + 2, .6), (x, y) => bell(g, x, y - 1, .55)], [(x, y) => candy(g, x, y, .75), (x, y) => moon(g, x, y, .6)]];
    C.forEach(([x, y, c], i) => { o += g.P(circ(x, y, 26), c) + dash(g, `M${x} ${y - 26}V${y + 26}`) + PIC[i][0](x - 12, y) + PIC[i][1](x + 12, y); });
    o += tiny(g, 70, 186, '동그라미 넷을 이어 붙이면 둥근 방울이 돼요');
    const star = (x, y) => g.P(rpoly(starPts(x, y, 30, 15), 3), 'gold');
    o += star(163, 104) + cut(g, 'M163 74.6V104') + g.face(163, 113, .8) + tiny(g, 167, 90, '가위집', 'start');
    o += star(163, 166) + cut(g, 'M163 180.6V166') + g.face(163, 157, .8) + H.hole(g, 163, 146) + tiny(g, 167, 178, '가위집', 'start');
    o += nt(g, 163, 202, '두 별의 굵은 선을 자르고 엇갈려 끼워요');
    o += lab(g, 105, 214, '방울 뚜껑 띠, 세움 고리, 세워 두는 작은 트리예요', 3.3);
    o += gstrip(g, 20, 222, 80, 12, 10, 'gold', 3, false) + nt(g, 60, 241, '뚜껑 띠 (말아서 방울 위에 붙여요)');
    o += gstrip(g, 20, 250, 110, 10, 10, 'red', 3, false) + nt(g, 75, 267, '세움 고리 (말아서 받침으로 써요)');
    o += standUnder(g, 166, 263, 26, 6) + tree(g, 166, 212, .3) + g.star(166, 212, 4, 'gold', .5) + standFolds(g, 166, 263, 26);
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '입체 방울', '끼워 세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '실이나 끈'],
    steps: ['방울 동그라미 네 장, 별 두 장, 띠와 트리에 색칠하고 오려요.', '방울 동그라미를 그림이 안쪽으로 오게 가운데 점선에서 반으로 접어요.', '접은 동그라미 뒷면끼리 차례로 풀칠해 붙이고, 마지막 것은 첫 것과 붙여 입체 방울을 만들어요.', '별 두 장의 굵은 가위집을 자르고, 위아래로 엇갈려 끼워 입체 별을 만들어요.', '뚜껑 띠를 둥글게 말아 방울 위에 붙이고, 세움 고리를 말아 받침으로 써요.', '작은 트리는 아래 날개를 접어 세우고, 방울과 별에 실을 달아 걸어요.'],
    tip: '동그라미를 접은 선끼리 딱 맞춰 붙여야 방울이 동그랗게 돼요.' }
};
O[6] = {
  act: '숫자 창문을 여는 트리와 돌리면 장식이 걸리는 그림판이에요',
  pages: [
    ['트리 앞판과 뒤판', g => {
      let o = lab(g, 105, 61, '앞판 숫자 창문은 선생님이 칼로 잘라요. 뒤판은 앞판 뒤에 맞추어 붙여요', 3.2);
      const D = [[-10, 106, 20, 15], [-21, 154, 18, 14], [3, 154, 18, 14], [-28, 206, 18, 14], [10, 206, 18, 14]];
      const cx1 = 58, cx2 = 152;
      o += tree(g, cx1, 84, 1) + g.star(cx1, 80, 9, 'gold') + H.hole(g, cx1, 80);
      o += [[0, 136, 'red'], [-10, 190, 'blue'], [10, 190, 'gold'], [-30, 226, 'gold'], [30, 226, 'red'], [0, 226, 'blue']].map(([dx, y, c]) => g.P(circ(cx1 + dx, y, 2.6), c, .5)).join('');
            o += D.map(([dx, y, w, h], i) => g.door(cx1 + dx, y, w, h, String(i + 1))).join('');
      o += g.T(cx1, 261.5, '앞판', 4.6);
      o += tree(g, cx2, 84, 1, 'mint') + g.star(cx2, 80, 9, 'gold') + H.hole(g, cx2, 80);
      const cap = ['소원', '선물', '고마운 사람', '하고 싶은 일', '내 모습'];
      o += D.map(([dx, y, w, h], i) => g.P(rect(cx2 + dx - 1.5, y - 1.5, w + 3, h + 3, 2), 'white', .5) + tiny(g, cx2 + dx + w / 2, y + 3, cap[i])).join('');
      o += g.T(cx2, 261.5, '뒤판', 4.6) + nt(g, 105, 271, '두 별 구멍을 맞추고 리본을 꿰어 걸어요');
      return o;
    }],
    ['돌리는 그림판과 조각', g => {
      let o = lab(g, 105, 61, '그림판 두 장을 뒷면끼리 붙이고 양쪽 구멍에 실을 꿰어 비비며 돌려요', 3.3);
      o += g.P(circ(46, 104, 28), 'sky') + H.hole(g, 23, 104) + H.hole(g, 69, 104) + tree(g, 46, 79, .3);
      let dec = g.star(120, 85, 4.5, 'gold', .55) + [[-6, 96, 'red'], [6, 104, 'gold'], [-8, 116, 'blue'], [9, 118, 'red'], [0, 90, 'blue'], [0, 110, 'pink']].map(([dx, y, c]) => g.P(circ(120 + dx, y, 2.3), c, .5)).join('') + g.L('M110 102Q120 108 130 100M108 121Q120 127 132 119', .6, 'gold');
      o += g.P(circ(120, 104, 28), 'sky') + H.hole(g, 97, 104) + H.hole(g, 143, 104) + `<g transform="rotate(180 120 104)">${dec}</g>`;
      o += tiny(g, 46, 137.5, '앞: 빈 트리') + tiny(g, 120, 137.5, '뒤: 장식 (거꾸로 그렸어요)');
      o += tiny(g, 176, 70, '이름표');
      o += g.P(rect(158, 74, 36, 50, 5), 'mint') + H.hole(g, 176, 81) + g.T(176, 98, '이름', 4.2) + g.line(162, 110, 190, .4, INK) + tiny(g, 176, 130, '리본에 달아요');
      o += lab(g, 105, 163.5, '창문 속 그림 조각 (뒤판 칸에 붙여도 돼요)', 3.3);
      [(x, y) => gift(g, x, y + 1, .45), (x, y) => candy(g, x, y, .55), (x, y) => bell(g, x, y - 1, .42), (x, y) => snowman(g, x, y, .38), (x, y) => g.star(x, y, 6, 'gold')].forEach((fn, i) => { const x = 34 + i * 35.5; o += g.P(circ(x, 178, 10), 'white', .7) + fn(x, 178); });
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '칼집 창문', '돌리는 그림판', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '실·리본·방울 같은 재료', '칼(선생님)'],
    steps: ['트리 앞판, 뒤판, 그림판, 조각에 색칠하고 모양을 따라 오려요.', '앞판의 숫자 창문 다섯 개는 선생님이 칼로 세 변을 잘라 주면 열어요.', '뒤판 칸에 소원, 선물, 고마운 사람, 하고 싶은 일, 내 모습을 쓰거나 그려요.', '뒤판 가장자리에만 풀칠해 앞판 뒤에 맞추어 붙이고, 별 구멍에 리본을 꿰어 걸어요.', '그림판 두 장을 뒷면끼리 붙이고 양쪽 구멍에 실을 꿰어 비비며 돌리면 트리에 장식이 걸려 보여요.', '이름표와 방울, 반짝이 같은 여러 재료로 꾸며요.'],
    tip: '그림판 실을 손가락으로 빠르게 비빌수록 두 그림이 하나로 보여요.' }
};
S.s12a.gx = O;

/* ───────── 12월 · 산타에게 보내는 편지 세트 ───────── */
const SL = {};
SL[1] = {
  act: '큰 산타 엽서에 선물을 그리고 이름을 써요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '엽서 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 140, 210);
    o += santa(g, 92, 124, 1.6);
    o += snowflake(g, 38, 86, 6) + snowflake(g, 148, 84, 5) + g.star(40, 160, 4, 'gold', .55) + g.star(146, 160, 4, 'gold', .55);
    o += g.P(rect(38, 186, 108, 58, 6), 'lpink') + g.P(rect(44, 192, 96, 46, 3), 'white', .5);
    o += g.P(ell(85, 182, 7, 4.5), 'gold', .7) + g.P(ell(99, 182, 7, 4.5), 'gold', .7) + g.P(circ(92, 184, 3.2), 'gold', .7);
    o += g.T(36, 264, '보내는 사람', 5.4, { anchor: 'start' }) + g.line(80, 266, 148, .6, INK);
    o += g.scis(22, 120, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 44], snowman(g, 180, 100, .8));
    o += g.pc(1, [162, 128, 36, 36], g.star(180, 147, 13, 'gold') + g.face(180, 148, .7));
    o += g.pc(2, [162, 170, 36, 40], stocking(g, 178, 194, 1.1));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '선물 그리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 산타 그림에 색칠해요.', '엽서 둘레 네모 선을 따라 오려요.', '선물 상자 칸에 받고 싶은 선물을 그려요.', '맨 아래 줄에 내 이름을 써요.', '눈사람, 별, 양말 조각을 네모 선대로 오려 엽서를 꾸며요.'],
    tip: '글씨 대신 그림으로 산타 할아버지께 마음을 전해도 좋아요.' }
};
const chimD = 'M98 92H114V120.3L98 107.4Z';
SL[2] = {
  act: '지붕, 굴뚝, 문을 오려 붙이고 벽에 편지를 써요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '지붕, 굴뚝, 문 조각을 오려 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 150);
    o += g.P(rect(26, 130, 96, 80, 3), 'cream');
    o += spot(g, 'M22 130L74 88L126 130Z', '지붕', 74, 117) + spot(g, chimD) + tiny(g, 106, 101, '굴뚝');
    o += spot(g, rect(92, 164.5, 24, 44, 3), '문', 104, 188.5);
    o += write(g, 32, 142, '산타 할아버지께', 86, 3.4, 8) + lines(g, 32, 86, [166, 182, 198]);
    o += g.star(28, 78, 3.2, 'gold', .5) + g.star(118, 76, 2.6, 'gold', .5) + snowflake(g, 26, 100, 4) + g.sparkle(50, 76, 2.4);
    o += g.scis(14, 180, 90, 1.1);
    o += g.pc(0, [14, 220, 110, 58], g.P('M17 271L69 229L121 271Z', 'red') + g.P('M50 244.4L69 229L88 244.4Q82 249 76 245Q70 250 64 245Q58 250 50 244.4Z', 'white', .7) + g.P(circ(69, 256, 6), 'gold', .6) + g.face(69, 256, .5, { cheek: false }));
    o += lab(g, 168, 66, '오려 붙일 조각');
    o += g.pc(1, [138, 70, 28, 52], g.P(rect(140, 74, 24, 44, 3), 'brown') + holly(g, 152, 86, .7) + g.P(circ(158, 100, 1.6), 'gold', .5));
    o += g.pc(2, [170, 70, 28, 62], g.P('M176 100H192V128.3L176 115.4Z', 'clay') + santa(g, 184, 92, .55));
    o += g.pc(3, [138, 138, 28, 28], g.star(152, 152, 9.5, 'gold') + g.face(152, 153, .5, { cheek: false }));
    o += g.pc(4, [170, 138, 28, 28], snowflake(g, 184, 152, 10));
    o += g.pc(5, [138, 170, 60, 30], gift(g, 154, 186, .8) + candy(g, 182, 185, .7));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 편지 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['집 바탕과 조각에 색칠해요.', '집 바탕을 네모 선을 따라 오려요.', '굴뚝, 지붕, 문 조각을 차례로 오려 점선 자리에 맞춰 붙여요.', '벽에 산타 할아버지께 짧은 편지를 써요.', '별, 눈송이, 선물 조각을 오려 집 둘레를 꾸며요.'],
    tip: '굴뚝을 먼저 붙이고 지붕을 붙이면 굴뚝이 지붕 위로 쏙 올라와요.' }
};
const stockD = (x, y, s) => { const p = PT(x, y, s); return `M${p(0, 0)}L${p(56, 0)}L${p(56, 96)}L${p(86, 96)}Q${p(100, 98)} ${p(100, 118)}Q${p(100, 140)} ${p(80, 142)}L${p(20, 142)}Q${p(0, 142)} ${p(0, 120)}Z`; };
SL[4] = {
  act: '양말 주머니에 산타 편지 카드를 꽂아요',
  pages: [
    ['밑판', g => {
      let o = lab(g, 105, 61, '양말을 붙이는 밑판이에요. 양말 위쪽 입구는 열어 두어요', 3.4);
      o += g.P(rect(16, 66, 178, 212, 6), 'sky') + g.T(105, 80, '산타 할아버지, 제 양말을 봐 주세요!', 5);
      o += g.P(rect(24, 88, 162, 10, 3), 'brown') + g.P(circ(80, 102, 2.2), 'gold', .5) + g.L('M80 104L80 110', .6);
      o += fillOnly(g, stockD(52, 110, 1), 'white') + place(g, stockD(52, 110, 1)) + tiny(g, 80, 176, '양말 붙이는 곳') + tiny(g, 80, 182, '(위는 열어 두어요)');
      o += holly(g, 174, 124, 1.1) + g.star(176, 154, 6, 'gold') + candy(g, 30, 140, 1.1) + snowflake(g, 30, 196, 7) + snowflake(g, 176, 266, 6) + snowflake(g, 30, 256, 5) + g.sparkle(176, 186, 3);
      return o;
    }],
    ['양말과 털 덮개', g => {
      let o = lab(g, 105, 61, '양말은 날개 세 개만 붙이고, 털 덮개는 위 풀칠 칸만 붙여요', 3.4);
      const x0 = 22, y0 = 86;
      o += H.flap(g, [[x0, y0 + 6], [x0, y0 + 118], [x0 - 7, y0 + 112], [x0 - 7, y0 + 12]], 'glue') + H.flap(g, [[x0 + 56, y0 + 92], [x0 + 56, y0 + 6], [x0 + 63, y0 + 12], [x0 + 63, y0 + 86]], 'glue') + H.flap(g, [[x0 + 20, y0 + 142], [x0 + 80, y0 + 142], [x0 + 75, y0 + 149], [x0 + 25, y0 + 149]], 'glue');
      o += fillOnly(g, stockD(x0, y0, 1), 'red');
      o += g.P(rect(x0 + 3, y0 + 3, 50, 25, 3), 'cream', .5) + tiny(g, x0 + 28, y0 + 9, '덮개를 들추면 보여요') + g.T(x0 + 28, y0 + 17, '나의 비밀 소원', 3.6) + g.line(x0 + 7, y0 + 25, x0 + 49, .4, INK);
      o += g.P(`M${x0 + 66} ${y0 + 99}Q${x0 + 97} ${y0 + 100} ${x0 + 97} ${y0 + 118}Q${x0 + 97} ${y0 + 137} ${x0 + 80} ${y0 + 139}H${x0 + 70}Q${x0 + 60} ${y0 + 120} ${x0 + 66} ${y0 + 99}Z`, 'lpink', .6);
      o += g.face(x0 + 28, y0 + 60, 1.4) + g.star(x0 + 14, y0 + 86, 3.6, 'gold', .5) + g.star(x0 + 44, y0 + 98, 3, 'white', .5) + snowflake(g, x0 + 30, y0 + 120, 5);
      o += g.L(`M${x0} ${y0 + 6}V${y0}H${x0 + 56}V${y0 + 6}M${x0 + 56} ${y0 + 92}V${y0 + 96}H${x0 + 86}Q${x0 + 100} ${y0 + 98} ${x0 + 100} ${y0 + 118}Q${x0 + 100} ${y0 + 140} ${x0 + 80} ${y0 + 142}M${x0 + 20} ${y0 + 142}Q${x0} ${y0 + 142} ${x0} ${y0 + 120}V${y0 + 118}`);
      o += dash(g, `M${x0} ${y0 + 6}V${y0 + 118}M${x0 + 56} ${y0 + 6}V${y0 + 92}M${x0 + 20} ${y0 + 142}H${x0 + 80}`);
      o += nt(g, 164, 66, '털 덮개');
      o += hatch(capT(133, 70, 62, 7, 2)) + g.L('M133 77V72Q133 70 135 70H193Q195 70 195 72V77', .85);
      let sc = 'M133 77H195V92'; for (let x = 195; x > 133; x -= 7.75) sc += `Q${f(x - 3.9)} 100 ${f(x - 7.75)} 92`; o += fillOnly(g, sc + 'Z', 'white') + g.L(sc.replace('M133 77H195V92', 'M195 77V92') + 'L133 77', .85) + dash(g, 'M133 77H195') + g.P(circ(164, 96, 4.4), 'red', .6) + snowflake(g, 142, 84, 3) + snowflake(g, 186, 84, 3);
      o += nt(g, 164, 116, '별 (큰 것부터 겹쳐요)');
      o += g.star(146, 136, 13, 'gold') + g.star(176, 134, 9.5, 'lemon') + g.star(176, 154, 6, 'white') + g.face(146, 137, .6, { cheek: false });
      o += nt(g, 164, 172, '방울 (겹쳐 붙여요)');
      o += g.P(circ(148, 192, 13), 'red') + g.P(rect(144, 176, 8, 4, 1), 'gold', .5) + g.P(circ(180, 192, 8.5), 'white') + snowflake(g, 180, 192, 6);
      o += nt(g, 164, 220, '호랑가시 (겹쳐 붙여요)');
      o += holly(g, 148, 240, 1.4) + holly(g, 182, 240, .9);
      o += tiny(g, 64, 252, '양말 위쪽은 풀칠하지 않아요');
      return o;
    }],
    ['편지 카드', g => {
      let o = lab(g, 105, 61, '편지 카드 세 장에 쓰고 양말에 꽂아요. 위 손잡이를 당겨 꺼내요', 3.4);
      const ts = ['올해 내가 잘한 일', '받고 싶은 선물', '산타께 묻고 싶은 것'], cs = ['lemon', 'mint', 'lpink'];
      ts.forEach((t, i) => { const x = 22 + i * 58; o += g.P(rect(x + 16, 68, 20, 9, 2.5), 'red', .6) + tiny(g, x + 26, 74.4, '당겨요') + g.P(rect(x, 76, 52, 112, 5), cs[i]) + g.T(x + 26, 88, t, 3.5) + lines(g, x + 5, x + 47, [100, 112, 124, 136, 148, 160, 172]) + (i === 0 ? g.star(x + 44, 181, 3, 'gold', .5) : i === 1 ? gift(g, x + 44, 180, .3) : holly(g, x + 44, 181, .5)); });
      o += lab(g, 105, 214, '양말에 함께 넣을 작은 선물 조각', 3.4);
      [(x, y) => gift(g, x, y + 2, .9), (x, y) => candy(g, x, y, 1), (x, y) => bell(g, x, y - 1, .8), (x, y) => snowman(g, x, y - 1, .7), (x, y) => reindeer(g, x, y - 4, .7)].forEach((fn, i) => o += fn(30 + i * 37.5, 240));
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '양말 주머니', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['밑판, 양말, 털 덮개, 편지 카드, 겹쳐 붙이는 조각에 색칠하고 모양을 따라 오려요.', '양말 위 칸에 나의 비밀 소원을 쓰고, 털 덮개는 맨 위 풀칠 칸만 붙여 들출 수 있게 해요.', '양말은 양옆과 아래 날개만 풀칠해 밑판 점선 자리에 붙이고, 위는 열어 두어요.', '편지 카드 세 장에 산타 할아버지께 하고 싶은 말을 써서 양말에 꽂아요.', '별, 방울, 호랑가시를 큰 것부터 겹쳐 붙이고, 작은 선물 조각과 함께 밑판을 꾸며요.'],
    tip: '양말 날개를 붙인 뒤 손을 넣어 입구가 잘 벌어지는지 먼저 확인해요.' }
};
// 5학년: 세모 기둥 편지 + 접어 세우는 썰매와 순록
const mirrorY = (F, c) => `<g transform="translate(0 ${f(2 * F)}) scale(1 -1)">${c}</g>`;
const sleighUp = (g, F) => fillOnly(g, `M40 ${F}V${F - 6}H128V${F}Z`, 'gold') + g.P(`M40 ${F - 6}L40 ${F - 40}Q40 ${F - 52} 52 ${F - 52}H94Q102 ${F - 52} 106 ${F - 44}L114 ${F - 30}Q118 ${F - 22} 128 ${F - 24}L128 ${F - 6}Z`, 'red') + g.L(`M40 ${F}V${F - 6}M128 ${F - 6}V${F}`, .85) + g.L(`M44 ${F - 18}H124`, .9, 'gold') + g.star(70, F - 32, 5, 'gold', .55) + holly(g, 96, F - 34, .8);
SL[5] = {
  act: '세워 두는 세모 기둥 편지와 접어 세우는 썰매예요',
  pages: [
    ['세모 기둥 편지', g => {
      let o = lab(g, 105, 60, '점선을 접어 세모 기둥으로 세워요. 뒷면 그림은 세우면 바로 보여요', 3.3);
      o += fillOnly(g, 'M25 64H185V126H25Z', 'lav') + fillOnly(g, 'M25 126H185V188H25Z', 'cream') + fillOnly(g, 'M25 188H185V226H25Z', 'gray') + `<path d="M25 226H185L181 236H29Z" fill="url(#hatch)"/>`;
      const back = moon(g, 44, 82, .8) + g.star(70, 76, 3, 'gold', .5) + g.star(160, 80, 3.4, 'gold', .5) + g.star(136, 74, 2.4, 'gold', .5) + santa(g, 112, 104, .5) + reindeer(g, 146, 100, .5) + reindeer(g, 168, 100, .45) + g.T(105, 80, '메리 크리스마스', 6);
      o += `<g transform="rotate(180 105 95)">${back}</g>`;
      o += g.T(105, 138, '산타 할아버지께', 5.2) + lines(g, 33, 177, [150, 162, 174]) + g.T(140, 184, 'From.', 4.4, { anchor: 'start' }) + g.line(156, 185, 177, .4, INK) + holly(g, 40, 136, .7) + snowflake(g, 170, 136, 4);
            o += g.L('M25 64H185V226L181 236H29L25 226Z', .95) + dash(g, 'M25 126H185M25 188H185M25 226H185');
      o += tiny(g, 190, 95, '뒷면', 'start') + tiny(g, 190, 157, '앞면', 'start');
      o += lab(g, 105, 242, '세워 두는 선물', 3.3);
      [[45, 'red', 'gold'], [105, 'blue', 'white'], [165, 'tree', 'red']].forEach(([x, c, c2]) => o += standUnder(g, x, 268, 16.5, 3, 5, 4.5) + gift(g, x, 259, .75, c, c2) + standFolds(g, x, 268, 16.5, 5));
      return o;
    }],
    ['썰매와 순록', g => {
      let o = lab(g, 105, 60, '썰매와 순록은 아래 점선에서 반으로 접어 세워요. 접는 선은 자르지 않아요', 3.2);
      const F = 122;
      o += sleighUp(g, F) + mirrorY(F, sleighUp(g, F)) + dash(g, `M40 ${F}H128`) + tiny(g, 84, F + 58, '썰매');
      const rd = (x, F2, s) => { const c = reindeer(g, x, F2 - 28 * s, s); return c + mirrorY(F2, c) + dash(g, `M${f(x - 12 * s)} ${F2}H${f(x - 7 * s)}M${f(x + 7 * s)} ${F2}H${f(x + 12 * s)}`); };
      o += rd(170, 118, .95) + tiny(g, 170, 173.5, '순록');
      o += rd(46, 230, .85) + tiny(g, 61, 233, '순록', 'start');
      o += standUnder(g, 108, 234.4, 26) + santa(g, 108, 214, .85) + standFolds(g, 108, 234.4, 26) + tiny(g, 108, 251, '산타 (썰매에 태워요)');
      o += tiny(g, 162, 198.5, '고삐 띠 (순록과 썰매를 이어요)');
      o += gstrip(g, 132, 202, 60, 7, 8, 'gold', 2);
      o += gstrip(g, 132, 216, 60, 7, 8, 'gold', 2);
      o += g.P(circ(150, 250, 9), 'white', .7) + bell(g, 150, 249, .45) + g.P(circ(176, 250, 9), 'white', .7) + g.star(176, 250, 6, 'gold', .55) + nt(g, 163, 266, '썰매 장식');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '세모 기둥', '접어 세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['편지 판과 썰매, 순록, 조각에 색칠하고 굵은 선을 따라 오려요.', '앞면 칸에 산타 할아버지께 편지를 써요.', '편지 판 점선을 모두 접어 세모 기둥을 만들고, 풀칠 칸을 뒷면 아래 끝 안쪽에 붙여 세워요.', '썰매와 순록은 아래 점선에서 반으로 접어 세워요. 접는 선은 자르지 않아요.', '산타와 선물은 세움 날개를 접어 썰매 안과 편지 앞에 세워 붙여요.', '고삐 띠로 순록과 썰매를 이어 꾸며요.'],
    tip: '썰매와 순록은 접은 채로 오리면 두 쪽이 똑같이 잘려요.' }
};
// 6학년: 띠를 당기면 산타가 굴뚝으로 들어가는 집 편지 (2쪽)
SL[6] = {
  act: '띠를 당기면 산타가 굴뚝으로 들어가는 편지예요',
  pages: [
    ['집 앞판', g => {
      let o = lab(g, 105, 60, '창문과 우편함 구멍은 선생님이 칼로 잘라요. 산타 띠는 뒤에 끼워요', 3.3);
      o += g.P(rect(46, 90, 26, 40), 'clay') + g.P(rect(43, 84, 32, 9, 2), 'clay2');
      o += g.P('M16 134L105 80L194 134Z', 'red');
      o += g.P('M33 123.7L105 80L177 123.7Q170 128 163 123Q156 128 149 123Q142 128 135 123Q128 128 121 123Q114 128 105 122Q96 128 89 123Q82 128 75 123Q68 128 61 123Q54 128 47 123Q40 128 33 123.7Z', 'white', .7);
      o += g.P(rect(24, 134, 162, 132, 2), 'cream');
                  o += g.door(120, 148, 28, 22, '열어요') + g.door(156, 148, 28, 22, '열어요');
      o += g.T(105, 166, '산타', 4.6) + g.T(105, 176, '할아버지,', 4.6) + g.T(105, 186, '어서 오세요!', 4.6);
      o += g.P(rect(78, 204, 34, 62, 4), 'brown') + holly(g, 95, 216, .9) + g.P(circ(106, 240, 1.8), 'gold', .5);
      o += g.P(rect(152, 236, 6, 30, 1), 'brown') + g.P(rect(132, 204, 46, 34, 5), 'red') + cut(g, 'M138 218H172') + tiny(g, 155, 213, '우편함 구멍(선생님)') + g.T(155, 230, '우편함', 4);
      o += nt(g, 105, 272, '산타 띠는 굴뚝 아래 뒤쪽에 세로로 대요') + nt(g, 105, 277.5, '손잡이가 집 아래로 나오게 해요');
      return o;
    }],
    ['산타 띠와 편지', g => {
      let o = lab(g, 105, 60, '산타 띠는 띠 고리 두 개로 앞판 뒤에 붙여요. 편지는 접어 우편함에 넣어요', 3.2);
      o += g.P(rect(50, 96, 18, 166, 3), 'gold') + santa(g, 59, 84, .8) + g.P(rect(44, 258, 30, 16, 4), 'red');
      o += [130, 160, 190, 220].map(y => g.star(59, y, 3, 'white', .45)).join('');
      o += tiny(g, 99, 72, '띠 고리 2개') + [78, 94].map(y => gstrip(g, 84, y, 30, 8, 6, 'white', 2)).join('');
      o += tiny(g, 159, 70, '창문 뒤 쪽지 (모서리만 붙여요)');
      [['내 소원', 122], ['고마운 일', 162]].forEach(([t, x]) => o += g.P(rect(x, 74, 34, 30, 3), 'white') + g.glue(rect(x, 74, 6, 6, 1)) + g.glue(rect(x + 28, 74, 6, 6, 1)) + tiny(g, x + 17, 84, t) + lines(g, x + 4, x + 30, [92, 99]));
      o += H.letter(g, 84, 116, 112, 146, { c: 'mint', to: '산타 할아버지께', lines: 6, deco: (x, y, w, h) => snowflake(g, x + w - 16, y + 18, 5) + holly(g, x + 18, y + h - 16, .7) });
      o += dash(g, [112, 140, 168].map(x => `M${x} 116V121.5M${x} 256.5V262`).join(''));
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '밀고 당기는 띠', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '솜·방울·리본 같은 재료', '칼(선생님)'],
    steps: ['집 앞판, 산타 띠, 띠 고리, 창문 뒤 쪽지, 편지지에 색칠하고 모양을 따라 오려요.', '창문 두 개와 우편함 구멍은 선생님이 칼로 잘라 주어요.', '창문 뒤 쪽지에 내 소원과 고마운 일을 써서 창문 뒤에 모서리만 붙여요.', '산타 띠를 굴뚝 바로 아래 앞판 뒤에 세로로 대고, 띠 고리 두 개를 앞판 뒤에 붙여 띠가 위아래로 움직이게 해요.', '아래 손잡이를 당기면 산타가 굴뚝 속으로 쏙 들어가요.', '편지지에 편지를 써서 위아래 테두리의 짧은 점선을 따라 세로로 세 번 접어 우편함 구멍에 넣고, 솜과 방울, 리본으로 꾸며요.'],
    tip: '띠 고리는 띠보다 조금 넓게 붙여야 산타가 부드럽게 움직여요.' }
};
S.s12b.gx = SL;

/* ───────── 1·2월 · 새해 복주머니 카드 ───────── */
const B = {};
const cloudL = (g, x, y, s = 1) => g.L(`M${f(x - 8 * s)} ${y}a${f(4 * s)} ${f(4 * s)} 0 0 1 ${f(6 * s)} ${f(-4 * s)}a${f(5 * s)} ${f(5 * s)} 0 0 1 ${f(9 * s)} ${f(2 * s)}a${f(3.5 * s)} ${f(3.5 * s)} 0 0 1 ${f(1 * s)} ${f(6 * s)}h${f(-14 * s)}a${f(3 * s)} ${f(3 * s)} 0 0 1 ${f(-2 * s)} ${f(-4 * s)}Z`, .5);
B[1] = {
  act: '큰 복주머니에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '복주머니 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 140, 210);
    o += pouch(g, 92, 160, .92) + cloudL(g, 60, 150, 1.1) + cloudL(g, 124, 196, 1.1);
    o += g.sparkle(38, 86, 4) + g.sparkle(146, 90, 3.4) + g.sparkle(38, 232, 3) + g.sparkle(146, 236, 3.6);
    o += g.T(40, 262, '내 이름은', 6, { anchor: 'start' }) + g.line(76, 265, 148, .6, INK);
    o += g.scis(22, 120, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 44], kite(g, 180, 100, 1.15));
    o += g.pc(1, [162, 128, 36, 36], tteok(g, 180, 145, 1.05));
    o += g.pc(2, [162, 170, 36, 44], top_(g, 180, 193, 1.1));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 복주머니 그림에 색칠해요.', '복주머니 둘레 네모 선을 따라 오려요.', '아래 줄에 내 이름을 써요.', '연, 떡국, 팽이 조각을 네모 선대로 오려 복주머니 둘레에 붙여요.'],
    tip: '주머니와 주름을 서로 다른 색으로 칠하면 더 예뻐요.' }
};
B[2] = {
  act: '주름, 끈, 복 동그라미를 오려 주머니에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '주름, 끈, 복 동그라미 조각을 오려 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 210);
    const cx = 74, cy = 146, sc = .72;
    o += g.P(pouchBodyD(cx, cy, sc), 'red') + spot(g, pouchFrillD(cx, cy, sc).replace(/Z$/, ''), '주름', cx, cy - 75 * sc);
    o += place(g, `M${f(cx - 30 * sc)} ${f(cy - 51 * sc)}V${f(cy - 60 * sc)}H${f(cx + 30 * sc)}V${f(cy - 51 * sc)}`) + tiny(g, cx + 30 * sc + 3.5, cy - 55.5 * sc, '끈', 'start');
    o += fillOnly(g, circ(cx, cy + 6 * sc, 25 * sc), 'white') + place(g, circ(cx, cy + 6 * sc, 25 * sc)) + tiny(g, cx, cy + 5.3, '복 동그라미');
    o += g.face(cx, cy + 56 * sc, 1.3) + cloudL(g, 44, 150) + cloudL(g, 104, 168);
    o += g.P(rect(24, 214, 100, 56, 7), 'cream') + write(g, 30, 226, '새해 다짐', 118, 3.8, 9) + lines(g, 30, 118, [248, 261]);
    o += g.scis(14, 120, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 조각');
    o += g.pc(0, [138, 72, 60, 38], pouchFrill(g, 168, 140, sc));
    o += g.pc(1, [138, 114, 60, 34], pouchString(g, 168, 165, sc));
    o += g.pc(2, [138, 152, 60, 52], medal(g, 168, 178, 18));
    o += g.pc(3, [138, 208, 28, 34], kite(g, 152, 225, .9));
    o += g.pc(4, [170, 208, 28, 34], tteok(g, 184, 225, .85));
    o += g.pc(5, [138, 246, 60, 30], H.bubble(g, 168, 257, 46, 14, '새해 복!', 'pink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '새해 다짐 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['주머니 바탕과 조각에 색칠해요.', '주머니 바탕을 네모 선을 따라 오려요.', '주름, 끈, 복 동그라미 조각을 오려 점선 자리에 맞춰 붙여요.', '아래 칸에 새해 다짐을 써요.', '연, 떡국, 말풍선 조각을 오려 둘레를 꾸며요.'],
    tip: '주름을 먼저 붙이고 끈을 그 위에 겹쳐 붙이면 자연스러워요.' }
};
// 4학년: 주름 덮개를 들추면 덕담 쪽지가 보이는 주머니 (3쪽)
const pouchU = (cx, cy, s) => { const p = PT(cx, cy, s); return `M${p(-22, -54)}C${p(-60, -40)} ${p(-64, 44)} ${p(-40, 74)}Q${p(0, 92)} ${p(40, 74)}C${p(64, 44)} ${p(60, -40)} ${p(22, -54)}`; };
const frillFlap = (g, cx, cy, s, glue) => { let r = pouchFrill(g, cx, cy, s) + pouchString(g, cx, cy, s); if (glue) r += hatch(rect(cx - 16 * s, cy - 84 * s, 32 * s, 6 * s)) + dash(g, `M${f(cx - 16 * s)} ${f(cy - 78 * s)}H${f(cx + 16 * s)}`); return r; };
B[4] = {
  act: '주름 덮개를 들추면 덕담 쪽지가 쏙 보이는 주머니예요',
  pages: [
    ['밑판', g => {
      let o = lab(g, 105, 61, '앞 주머니와 주름 덮개를 붙이는 밑판이에요', 3.4);
      o += g.P(pouchAllD(105, 168, 1), 'pink');
      o += `<path d="${pouchU(105, 170, .9)}" fill="none" stroke="url(#hatch)" stroke-width="7" stroke-linecap="round"/>` + g.P(pouchAllD(105, 168, 1), null);
      o += tiny(g, 105, 150, '빗금 띠에만 풀칠해 앞 주머니를 붙여요') + tiny(g, 105, 156, '(위 입구는 열어 두어요)');
      o += fillOnly(g, rect(83, 108, 44, 8, 2), 'brown') + tiny(g, 105, 104, '주머니 입구');
      o += spot(g, rect(89, 84, 32, 6, 1)) + tiny(g, 105, 96, '들추면 덕담 쪽지가 보여요');
      o += kite(g, 30, 96, 1) + top_(g, 182, 96, 1) + coin(g, 28, 240, 9) + tteok(g, 182, 240, .9);
      o += nt(g, 105, 270, '빗금 띠에만 풀칠하고 위 입구는 열어 두어요');
      return o;
    }],
    ['앞 주머니와 덮개', g => {
      let o = lab(g, 105, 61, '앞 주머니는 밑판 빗금 띠에 맞춰 붙이고, 덮개는 위 풀칠 칸만 붙여요', 3.3);
      o += frillFlap(g, 78, 162, 1, true) + nt(g, 117, 88, '주름 덮개', 'start');
      o += g.P(pouchBodyD(78, 190, 1), 'red') + cloudL(g, 44, 174, 1.1) + cloudL(g, 112, 228, 1.1);
      o += fillOnly(g, circ(78, 196, 25), 'white') + place(g, circ(78, 196, 25));
      o += g.face(78, 246, 1.6);
      o += nt(g, 173, 106, '복 동그라미') + nt(g, 173, 111.5, '(큰 것부터 겹쳐요)');
      o += g.P(circ(173, 142, 25), 'gold') + g.P(circ(173, 192, 19), 'cream') + medal(g, 173, 232, 14);
      return o;
    }],
    ['덕담 쪽지와 조각', g => {
      let o = lab(g, 105, 61, '덕담 쪽지에 쓰고 주머니 입구에 꽂아요', 3.4);
      const ts = ['새해 다짐', '부모님께', '친구에게', '선생님께'], cs = ['lemon', 'mint', 'sky', 'lpink'];
      ts.forEach((t, i) => { const x = 22 + i * 44; o += g.P(rect(x, 70, 38, 82, 5), cs[i]) + saekdong(g, x + 4, 74, 30, 5) + g.T(x + 19, 88, t, 3.8) + lines(g, x + 4, x + 34, [100, 111, 122, 133, 144]); });
      o += tiny(g, 105, 160, '쪽지는 주머니 입구보다 좁아서 쏙 들어가요');
      o += lab(g, 110, 179, '겹쳐 붙이는 매듭 (2겹)과 설날 조각', 3.4);
      o += knot(g, 36, 196, 1.6, 'red') + knot(g, 72, 198, 1.05, 'gold');
      o += kite(g, 118, 206, 1.15, 'blue') + top_(g, 160, 208, 1.15) + kite(g, 186, 236, .8, 'pink');
      o += tteok(g, 40, 254, 1.05) + coin(g, 80, 254, 11) + saekdong(g, 100, 248, 66, 12);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '주머니 만들기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['밑판, 앞 주머니, 주름 덮개, 덕담 쪽지, 겹쳐 붙이는 조각에 색칠하고 모양을 따라 오려요.', '앞 주머니는 밑판 빗금 띠에만 풀칠해 붙이고, 위 입구는 열어 두어요.', '복 동그라미 세 장을 큰 것부터 겹쳐 앞 주머니 점선 자리에 붙여요.', '주름 덮개는 맨 위 풀칠 칸만 밑판 덮개 자리에 붙여 위로 들출 수 있게 해요.', '덕담 쪽지 네 장에 새해 다짐과 덕담을 써서 주머니 입구에 꽂아요.', '매듭은 큰 것부터 겹쳐 끈 아래에 붙이고, 설날 조각으로 둘레를 꾸며요.'],
    tip: '빗금 띠에 풀을 바를 때 입구 쪽까지 바르지 않도록 조심해요.' }
};
// 5학년: 펼치면 복주머니가 튀어나오는 팝업 카드 (2쪽)
B[5] = {
  act: '펼치면 복주머니가 튀어나오는 팝업 카드예요',
  pages: [
    ['카드 판', g => {
      let o = lab(g, 105, 58, '반 접은 채 굵은 두 선을 자르고, 펼쳐서 가운데 칸을 안쪽으로 밀어 넣어요', 3.2);
      o += g.P(rect(14, 64, 182, 212, 6), 'lpink') + g.P(rect(20, 70, 170, 200, 4), 'white', .5);
      o += fillOnly(g, 'M75 146H135V194H75Z', 'lemon');
      o += dash(g, 'M14 170H75M135 170H196M75 146H135M75 194H135') + revMark(g, 'M75 170H135') + cut(g, 'M75 146V194M135 146V194');
      o += tiny(g, 105, 142, '가위집: 접은 채 두 선을 잘라요') + tiny(g, 105, 182, '복주머니 붙이는 곳') + tiny(g, 105, 200, '튀어나오는 칸') + tiny(g, 192, 166, '골짜기 접기', 'end');
      o += g.T(48, 84, '새해 다짐', 5) + lines(g, 26, 70, [96, 108, 120, 132]);
      o += g.T(162, 84, '덕담 한마디', 5) + lines(g, 140, 184, [96, 108, 120, 132]);
      o += fillOnly(g, circ(105, 100, 13), 'white') + place(g, circ(105, 100, 13)) + tiny(g, 105, 101, '용수철 복') + tiny(g, 105, 104, '붙이는 곳');
      o += spot(g, rect(24, 206, 44, 24, 3), '세움 조각 자리', 46, 219) + spot(g, rect(142, 206, 44, 24, 3), '세움 조각 자리', 164, 219);
      o += g.T(109.5, 242, '에게 새해 인사', 4.6, { anchor: 'start' }) + g.line(74.5, 243, 107.5, .4, INK) + lines(g, 26, 184, [254, 264]);
      return o;
    }],
    ['튀어나올 조각', g => {
      let o = lab(g, 105, 60, '조각을 오려 튀어나온 칸, 위 칸, 바닥 칸에 붙여요', 3.4);
      o += tiny(g, 60, 77.5, '복주머니 (튀어나온 칸 앞에)') + pouch(g, 60, 132, .55);
      o += nt(g, 153.5, 75, '용수철 복 (띠는 번갈아 앞뒤로 접어요)') + medal(g, 126, 92, 13) + spring(g, 144, 87, 50, 'lemon');
      o += nt(g, 157, 118, '세움 조각 (바닥 칸에 세워요)');
      o += standUnder(g, 124, 153.6, 14) + kite(g, 124, 140, .9) + standFolds(g, 124, 153.6, 14) + standUnder(g, 158, 154.6, 14) + top_(g, 158, 142, .9) + standFolds(g, 158, 154.6, 14) + standUnder(g, 186, 155.2, 18) + tteok(g, 186, 144, .8) + standFolds(g, 186, 155.2, 18);
      o += lab(g, 105, 194, '위 칸에 붙이는 말풍선과 카드 테두리 색동 띠', 3.3);
      o += H.bubble(g, 62, 212, 76, 15, '', 'pink') + g.T(62, 214, '새해 복 많이 받으세요', 4.2) + H.bubble(g, 152, 212, 60, 15, '', 'mint') + g.T(152, 214, '건강하세요!', 4.4);
      o += saekdong(g, 20, 240, 170, 9) + saekdong(g, 20, 256, 170, 9) + tiny(g, 105, 274, '색동 띠는 카드 위아래 가장자리에 붙여요');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '팝업 카드', '용수철', '세우기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 판과 조각에 색칠하고 굵은 선을 따라 오려요.', '카드 판을 가운데 점선에서 반으로 접고, 접힌 채로 굵은 두 선을 가위로 잘라요.', '펼쳐서 두 선 사이 칸을 안쪽으로 밀어 넣어 튀어나오는 칸을 만들고, 앞에 복주머니를 붙여요.', '복 동그라미 뒤에 용수철 띠를 번갈아 접어 붙이고, 위 칸 점선 자리에 붙여요.', '연, 팽이, 떡국은 세움 날개를 접어 바닥 칸 자리에 세워 붙여요.', '위 칸에 새해 다짐과 덕담을 쓰고, 말풍선과 색동 띠로 꾸며요.'],
    tip: '튀어나오는 칸 가운데 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};
// 6학년: 창문을 열고 띠를 당기면 덕담이 바뀌는 복주머니 (2쪽)
B[6] = {
  act: '띠를 당기면 창문 속 덕담이 바뀌는 복주머니예요',
  pages: [
    ['앞판', g => {
      let o = lab(g, 105, 60, '복 동그라미 창문은 선생님이 칼로 잘라요. 주름 구멍에는 실을 꿰어요', 3.3);
      o += pouch(g, 105, 166, 1, { medal: false }) + medal(g, 105, 172, 25, false);
      o += g.door(92, 162, 26, 20, '열어요');
      o += H.hole(g, 88.5, 92) + H.hole(g, 121.5, 92);
      o += cloudL(g, 76, 140, 1.1) + cloudL(g, 146, 204, 1.1) + g.star(62, 204, 3.4, 'gold', .5) + g.star(140, 142, 3.4, 'gold', .5);
      return o;
    }],
    ['뒤판과 덕담 띠', g => {
      let o = lab(g, 105, 60, '뒤판 뒷면 테두리에 풀칠해 앞판 뒤에 붙여요. 위 입구는 열어 두어요', 3.3);
      o += g.P(rect(20, 66, 22, 12, 3), 'red') + nt(g, 49, 74, '덕담 띠', 'start') + nt(g, 49, 79.5, '(위 입구로 넣어 당겨요)', 'start');
      o += g.P(rect(16, 78, 30, 194, 3), 'lemon');
      const ds = ['건강하세요', '행복하세요', '꿈을 이뤄요', '사이좋게', ''];
      ds.forEach((t, i) => { const y = 96 + i * 30; o += g.P(rect(18, y - 9, 26, 18, 2), 'white', .5) + (t ? g.T(31, i === 3 ? y - 1.2 : y + 1.4, t, 3.4) : tiny(g, 31, y + 1, '내가 써요')); if (i === 3) o += g.T(31, y + 3.4, '지내요', 3.4); });
            o += g.P(pouchAllD(125, 166, 1), 'red') + pouchFrill(g, 125, 166, 1) + g.P(rect(95, 106, 60, 9, 4.5), 'gold');
      o += g.P(rect(93, 160, 64, 66, 6), 'cream', .6) + g.T(125, 174, '새해 다짐', 5) + lines(g, 99, 151, [186, 198, 210]) + g.face(125, 238, 1.4, { cheek: false });
            return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '칼집 창문', '밀고 당기는 띠', '실 꿰기'], mats: ['색연필이나 사인펜', '가위', '풀', '실·구슬·리본 같은 재료', '칼(선생님)'],
    steps: ['앞판, 뒤판, 덕담 띠에 색칠하고 모양을 따라 오려요.', '복 동그라미 창문은 선생님이 칼로 세 변을 잘라 주어요.', '덕담 띠 빈칸에 내가 하고 싶은 덕담을 쓰고, 뒤판에 새해 다짐을 써요.', '뒤판 뒷면 테두리에 풀칠해 앞판 뒤에 붙이고, 위 입구는 열어 두어요.', '덕담 띠를 위 입구로 넣고 창문을 열어, 띠를 당길 때마다 바뀌는 덕담을 보아요.', '주름의 두 구멍에 실을 꿰어 묶고 구슬과 리본을 달아 꾸며요.'],
    tip: '띠는 맨 아래 빈칸부터 넣어야 당길 때 덕담이 차례로 나와요.' }
};
M.m1.gx = B;

/* ───────── 1·2월 · 세뱃돈 봉투와 덕담 카드 ───────── */
const E = {};
const envSides = (g, x, y, w, h) => g.glue(rect(x, y + 2, 10, h - 4, 2)) + g.glue(rect(x + w - 10, y + 2, 10, h - 4, 2));
E[1] = {
  act: '큰 세뱃돈 봉투에 색칠하고 반 접어 붙여요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '봉투 둘레 굵은 네모 선을 따라 오려요');
    o += fillOnly(g, rect(30, 72, 124, 90), 'pink') + fillOnly(g, rect(30, 162, 124, 90), 'lpink');
    o += saekdong(g, 38, 80, 108, 12) + coin(g, 92, 120, 22) + cloudL(g, 50, 124, 1.2) + cloudL(g, 136, 116, 1.2);
    o += g.T(40, 154, '받는 분', 5.2, { anchor: 'start' }) + g.line(66, 156, 146, .6, INK);
    o += envSides(g, 30, 162, 124, 90) + g.fold('M30 162H154');
    o += g.P(rect(30, 72, 124, 180, 2), null, 1.15);
    o += g.face(92, 232, 1.4, { cheek: false }) + g.sparkle(48, 230, 3) + g.sparkle(136, 230, 3);
    o += g.scis(30, 110, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 44], kite(g, 180, 100, 1.15));
    o += g.pc(1, [162, 128, 36, 36], coin(g, 180, 146, 13));
    o += g.pc(2, [162, 170, 36, 44], knot(g, 180, 182, 1.3));
    o += nt(g, 92, 261, '점선에서 뒤로 반 접고 양옆을 붙여요');
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '반 접어 붙이기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 봉투 그림에 색칠해요.', '봉투 둘레 굵은 네모 선을 따라 오려요.', '받는 분 줄에 이름을 써요.', '가운데 점선에서 뒤로 반 접고 양옆 풀칠 칸을 붙여요.', '연, 복 동전, 매듭 조각을 네모 선대로 오려 봉투에 붙여요.'],
    tip: '풀칠 칸에만 풀을 발라야 위쪽 입구로 세뱃돈이 쏙 들어가요.' }
};
E[2] = {
  act: '연, 복 동그라미, 매듭을 오려 봉투에 붙이고 덕담을 써요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '연, 복 동그라미, 매듭 조각을 오려 봉투 점선 자리에 붙여요', 3.4);
    o += fillOnly(g, rect(20, 70, 108, 90), 'pink') + fillOnly(g, rect(20, 160, 108, 90), 'lpink');
    o += saekdong(g, 26, 76, 96, 10);
    o += spot(g, rpoly([[40, 100.4], [51.9, 114], [40, 127.6], [28.1, 114]], 2.1), '연', 40, 115);
    o += fillOnly(g, circ(84, 116, 20), 'white') + place(g, circ(84, 116, 20)) + tiny(g, 84, 117, '복 동그라미');
    o += spot(g, rpoly([[114, 96], [122, 104], [118, 108], [119, 124], [109, 124], [110, 108], [106, 104]], 1.5), '매듭', 114, 117);
    o += g.T(26, 150, '받는 분', 4.4, { anchor: 'start' }) + g.line(48, 152, 122, .5, INK);
    o += envSides(g, 20, 160, 108, 90) + g.fold('M20 160H128') + g.P(rect(20, 70, 108, 180, 2), null, 1.15);
    o += g.face(74, 230, 1.2, { cheek: false });
    o += g.scis(20, 110, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 조각');
    o += g.pc(0, [138, 70, 28, 40], kite(g, 152, 90, .85));
    o += g.pc(1, [170, 70, 28, 40], knot(g, 184, 84, 1));
    o += g.pc(2, [138, 114, 60, 46], coin(g, 168, 137, 20));
    o += g.pc(3, [138, 166, 60, 84], g.P(rect(142, 170, 52, 76, 5), 'lemon') + saekdong(g, 146, 174, 44, 5) + g.T(168, 190, '새해 덕담', 4.6) + lines(g, 147, 189, [204, 218, 232]));
    o += g.pc(4, [138, 254, 28, 26], tteok(g, 152, 267, .72));
    o += g.pc(5, [170, 254, 28, 26], top_(g, 184, 268, .72));
    o += nt(g, 74, 259, '점선에서 뒤로 반 접고 양옆을 붙여요');
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '덕담 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['봉투와 조각에 색칠해요.', '봉투를 굵은 네모 선을 따라 오려요.', '연, 복 동그라미, 매듭 조각을 오려 점선 자리에 맞춰 붙여요.', '받는 분 이름을 쓰고, 덕담 카드에 새해 덕담을 써요.', '봉투를 뒤로 반 접어 양옆을 붙이고, 덕담 카드를 넣어요.'],
    tip: '덕담 카드는 반으로 접으면 봉투에 쏙 들어가요.' }
};
// 4학년: 병풍처럼 접는 세뱃돈 지갑 (2쪽)
E[4] = {
  act: '병풍처럼 접고 주머니와 덮개가 달린 세뱃돈 지갑이에요',
  pages: [
    ['지갑 판', g => {
      let o = lab(g, 105, 60, '세 칸 지갑 판이에요. 주머니와 덮개는 점선 자리에 붙여요', 3.4);
      o += fillOnly(g, rpoly([[18, 70], [76, 70], [76, 210], [18, 210]], [5, 0, 0, 5]), 'pink') + fillOnly(g, rect(76, 70, 58, 140), 'cream') + fillOnly(g, rpoly([[134, 70], [192, 70], [192, 210], [134, 210]], [0, 5, 5, 0]), 'lemon');
      o += g.P(rect(18, 70, 174, 140, 5), null, 1.05) + dash(g, 'M76 70V210M134 70V210') + nt(g, 76, 66.6, '뒤로 접어요') + nt(g, 134, 66.6, '앞으로 접어요');
      o += saekdong(g, 23, 76, 48, 9) + g.T(47, 100, '세뱃돈', 6) + g.T(47, 110, '지갑', 6);
      o += fillOnly(g, circ(47, 142, 18), 'white') + place(g, circ(47, 142, 18));
      o += g.T(24, 196, '이름', 3.8, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(36, 197, 71, .4, INK);
      o += coin(g, 94, 108, 8) + coin(g, 116, 114, 7);
      o += spot(g, rect(82, 140, 46, 56, 2), '주머니 붙이는 곳', 105, 168);
      o += spot(g, rect(140, 78, 46, 44, 2)) + tiny(g, 163, 82.5, '덮개 붙이는 곳') + g.T(163, 94, '새해 다짐', 4.4) + lines(g, 144, 182, [104, 115]);
      o += spot(g, rect(140, 140, 46, 56, 2), '덕담 쪽지 주머니', 163, 169);
      o += lab(g, 106, 220, '주머니에 꽂는 쪽지 (주머니보다 좁아요)', 3.3);
      [['새해 덕담', 'mint'], ['세뱃돈 계획', 'sky'], ['고마운 분께', 'lpink']].forEach(([t, c], i) => { const x = 34 + i * 52; o += g.P(rect(x, 226, 40, 54, 4), c) + g.T(x + 20, 236, t, 3.6) + lines(g, x + 4, x + 36, [246, 256, 266, 274]); });
      return o;
    }],
    ['주머니와 조각', g => {
      let o = lab(g, 105, 60, '주머니는 날개 세 개만, 덮개는 위 풀칠 칸만 붙여요', 3.4);
      const pk = (x, c, t, deco) => H.flap(g, [[x, 72], [x, 128], [x - 6, 124], [x - 6, 76]], 'glue') + H.flap(g, [[x + 46, 128], [x + 46, 72], [x + 52, 76], [x + 52, 124]], 'glue') + H.flap(g, [[x, 128], [x + 46, 128], [x + 41, 135], [x + 5, 135]], 'glue') + fillOnly(g, `M${x} 72H${x + 46}V128H${x}Z`, c) + g.L(`M${x} 72H${x + 46}`, .85) + dash(g, `M${x} 72V128H${x + 46}V72`) + saekdong(g, x + 4, 76, 38, 6) + g.T(x + 23, 94, t, 4.4) + deco(x + 23, 112);
      o += pk(26, 'red', '세뱃돈', (x, y) => coin(g, x, y, 9)) + pk(96, 'mint', '덕담', (x, y) => g.face(x, y, 1.2));
      o += g.P(rect(150, 72, 46, 44, 3), 'sky', 0) + hatch(capT(150, 72, 46, 6, 3)) + g.P(rect(150, 72, 46, 44, 3), null) + dash(g, 'M150 78H196') + kite(g, 173, 97, .8);
      o += nt(g, 173, 124, '덮개');
      o += nt(g, 80, 152, '복 동그라미 (큰 것부터 겹쳐요)');
      o += g.P(circ(38, 178, 18), 'gold') + g.P(circ(80, 178, 13), 'cream') + medal(g, 112, 178, 9.5);
      o += nt(g, 166, 152, '매듭 (겹쳐 붙여요)');
      o += knot(g, 150, 168, 1.4, 'red') + knot(g, 182, 170, 1, 'gold');
      o += lab(g, 107, 224.5, '지갑을 꾸미는 설날 조각', 3.4);
      o += kite(g, 34, 246, 1.1, 'blue') + top_(g, 74, 248, 1.1) + tteok(g, 114, 248, 1) + kite(g, 152, 246, 1.1, 'pink') + coin(g, 186, 248, 10);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '병풍 접기', '주머니 만들기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['지갑 판, 주머니, 덮개, 쪽지, 겹쳐 붙이는 조각에 색칠하고 모양을 따라 오려요.', '주머니 두 개는 양옆과 아래 날개만 풀칠해 점선 자리에 붙이고, 위는 열어 두어요.', '셋째 칸에 새해 다짐을 쓰고, 덮개는 맨 위 풀칠 칸만 붙여 들출 수 있게 해요.', '복 동그라미와 매듭은 큰 것부터 겹쳐 붙여 겉표지를 꾸며요.', '쪽지 세 장에 덕담과 세뱃돈 계획을 써서 주머니에 꽂아요.', '첫째 점선은 뒤로, 둘째 점선은 앞으로 접어 병풍처럼 접어요.'],
    tip: '병풍처럼 접으면 겉표지가 맨 앞에 오고, 펼치면 세 칸이 한눈에 보여요.' }
};
// 5학년: 원뿔 치마로 세우는 한복 인형 봉투 (2쪽)
const secPt = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
const sector = (cx, cy, r1, r2, a1, a2) => { const [p1, p2, p3, p4] = [secPt(cx, cy, r1, a1), secPt(cx, cy, r2, a1), secPt(cx, cy, r2, a2), secPt(cx, cy, r1, a2)]; return `M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}A${r2} ${r2} 0 0 1 ${f(p3[0])} ${f(p3[1])}L${f(p4[0])} ${f(p4[1])}A${r1} ${r1} 0 0 0 ${f(p1[0])} ${f(p1[1])}Z`; };
const kidHead = (g, x, y, boy) => {
  let r = g.P(rect(x - 6, y + 18, 12, 16, 2), 'white', .6) + dash(g, `M${x - 6} ${y + 20}H${x + 6}`);
  r += g.P(circ(x, y, 20), 'peach');
  if (boy) r += g.P(`M${x - 21} ${y - 2}Q${x - 22} ${y - 26} ${x} ${y - 27}Q${x + 22} ${y - 26} ${x + 21} ${y - 2}Q${x} ${y - 12} ${x - 21} ${y - 2}Z`, 'navy') + g.P(rect(x - 3, y - 30, 6, 6, 2), 'navy', .6);
  else r += g.P(`M${x - 21} ${y + 2}Q${x - 22} ${y - 24} ${x} ${y - 24}Q${x + 22} ${y - 24} ${x + 21} ${y + 2}Q${x + 10} ${y - 12} ${x} ${y - 10}Q${x - 10} ${y - 12} ${x - 21} ${y + 2}Z`, 'brown') + g.P(circ(x, y - 27, 7), 'brown') + g.P(rect(x - 6, y - 23, 12, 4, 2), 'red', .5);
  return r + g.face(x, y + 3, 1.2);
};
E[5] = {
  act: '원뿔 치마로 세우는 한복 인형 세뱃돈 봉투예요',
  pages: [
    ['치마와 머리', g => {
      let o = lab(g, 105, 60, '치마를 둥글게 말아 원뿔로 세우고, 머리는 하나를 골라 써요', 3.4);
      o += `<path d="${sector(105, 68, 14, 100, 30, 37)}" fill="url(#hatch)"/>` + fillOnly(g, sector(105, 68, 14, 90, 37, 150), 'red') + fillOnly(g, sector(105, 68, 90, 100, 37, 150), 'gold');
      o += g.L(sector(105, 68, 14, 100, 30, 150), .95) + dash(g, (() => { const [a, b] = [secPt(105, 68, 14, 37), secPt(105, 68, 100, 37)]; return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`; })());
      [[60, 120], [80, 140], [100, 128], [120, 140]].forEach(([a, r]) => { const [x, y] = secPt(105, 68, r - 64, a + 10); o += flower(g, x, y, 5, 'pink', .5); });
      o += [[35, 132], [82, 150], [112, 142]].map(([a, r]) => { const [x, y] = secPt(105, 68, 60, a + 20); return g.star(x, y, 3, 'white', .45); }).join('');
      const [tx, ty] = secPt(105, 68, 60, 33.5);
      o += tiny(g, 105, 173.5, '치마 (빗금 칸을 반대쪽 끝 안쪽에 붙여 원뿔로 말아요)');
      o += lab(g, 105, 192, '머리 (하나를 골라 목 날개를 저고리 입구에 꽂아요)', 3.3);
      o += kidHead(g, 64, 230, false) + kidHead(g, 146, 230, true);
      o += tiny(g, 92, 270, '목 날개', 'start') + tiny(g, 174, 270, '목 날개', 'start');
      return o;
    }],
    ['저고리 봉투와 덕담 카드', g => {
      let o = lab(g, 105, 60, '저고리는 아래 점선에서 뒤로 접고, 양옆 날개를 붙여 위가 열린 봉투로 만들어요', 3.2);
      const jfront = `M75 74H135V96H163V74`;
      o += H.flap(g, [[75, 156], [75, 130], [68, 133], [68, 153]], 'glue') + H.flap(g, [[135, 130], [135, 156], [142, 153], [142, 133]], 'glue');
      o += fillOnly(g, 'M47 74H163V96H135V126H75V96H47Z', 'pink') + fillOnly(g, 'M75 126H135V156H163V178H47V156H75Z', 'lpink');
      o += saekdong(g, 47, 76, 14, 18) + saekdong(g, 149, 76, 14, 18) + saekdong(g, 47, 158, 14, 18) + saekdong(g, 149, 158, 14, 18);
      o += g.P('M95 74L105 96L115 74H109L105 84L101 74Z', 'white', .6) + g.P('M105 98L118 116L121 113L108 97Z', 'red', .6) + g.P('M105 98L112 120L116 119L108 97Z', 'red', .6) + g.P(circ(105, 98, 2.4), 'red', .5);
      o += g.face(90, 112, .9);
      o += g.L('M75 74H47V96H75V130M75 156H47V178H163V156H135M135 130V96H163V74H75', .95) + dash(g, 'M75 126H135M75 130V156M135 130V156') + g.L('M75 74H135', .95);
      o += tiny(g, 105, 72, '위쪽 입구 (세뱃돈을 넣어요)') + tiny(g, 105, 129, '여기를 뒤로 접어요');
      o += nt(g, 105, 188, '저고리 봉투는 원뿔 치마 위쪽 앞에 붙여요');
      o += lab(g, 107, 206.5, '덕담 카드와 세뱃돈 조각 (저고리 봉투에 넣어요)', 3.3);
      o += g.P(rect(24, 210, 56, 40, 4), 'lemon') + g.T(52, 220, '새해 덕담', 4) + lines(g, 28, 76, [230, 239, 247]);
      o += g.P(rect(90, 214, 46, 24, 3), 'mint') + coin(g, 101, 226, 7) + g.T(122, 228, '세뱃돈', 3.6) + g.P(rect(144, 214, 46, 24, 3), 'sky') + coin(g, 155, 226, 7) + g.T(176, 228, '세뱃돈', 3.6);
      o += tiny(g, 140, 246, '진짜 돈 대신 넣어 보는 놀이 조각이에요');
      o += kite(g, 40, 268, .6) + top_(g, 70, 268, .6) + tteok(g, 100, 268, .6) + g.star(130, 268, 5, 'gold') + knot(g, 160, 262, .8);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '원뿔 세우기', '봉투 접기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['치마, 머리, 저고리 봉투, 덕담 카드에 색칠하고 굵은 선을 따라 오려요.', '치마는 둥글게 말아 빗금 풀칠 칸을 반대쪽 끝 안쪽에 붙여 원뿔로 세워요.', '저고리는 아래 점선에서 뒤로 접고, 양옆 날개를 붙여 위가 열린 봉투를 만들어요.', '저고리 봉투를 원뿔 치마 위쪽 앞에 붙여요.', '덕담 카드에 덕담을 써서 세뱃돈 조각과 함께 저고리 봉투에 넣어요.', '머리 하나를 골라 목 날개를 저고리 위 입구에 꽂아 한복 인형을 완성해요.'],
    tip: '치마를 말 때 아래쪽 동그라미가 고르게 되도록 천천히 말아요.' }
};
// 6학년: 손잡이를 누르면 꾸벅 절하는 세배 장면 + 단추 실 봉투 (2쪽)
E[6] = {
  act: '손잡이를 누르면 아이가 꾸벅 절하는 세배 장면이에요',
  pages: [
    ['세배 장면 앞판', g => {
      let o = lab(g, 105, 60, '병풍 창문과 봉투 칼집은 선생님이 칼로 잘라요. 할핀 자리에 아이 윗몸을 꽂아요', 3.1);
      o += g.P(rect(14, 64, 182, 212, 6), 'cream');
      const pc = ['lemon', 'mint'];
      for (let i = 0; i < 6; i++) { const x = 22 + i * 27.7; o += g.P(rect(x, 72, 27.7, 80, 1.5), pc[i % 2], .6); }
      o += g.L('M28 128Q40 112 52 122Q64 108 78 124', .6, 'tree2') + flower(g, 140, 96, 6, 'pink', .5) + flower(g, 172, 112, 5, 'lpink', .5) + g.P(circ(42, 92, 7), 'red', .5);
      o += g.door(92, 94, 26, 22, '열어요');
      o += g.P(ell(150, 254, 32, 8), 'red') + g.P(ell(58, 258, 30, 7), 'mint');
      o += g.P('M126 250Q124 210 136 198H164Q176 210 174 250Z', 'lav') + g.P(circ(150, 184, 15), 'peach') + g.P(`M135 184Q134 166 150 166Q166 166 165 184Q158 172 150 174Q142 172 135 184Z`, 'gray') + g.P(circ(150, 163, 6), 'gray') + g.face(150, 187, 1);
      o += g.P('M136 206Q124 214 126 224L134 226Q134 218 142 212Z', 'lav', .7) + g.P(circ(128, 226, 3.4), 'peach', .6);
      o += cut(g, 'M103 226H121');
      o += g.P('M36 258Q34 232 46 226H70Q82 232 80 258Z', 'blue') + H.hole(g, 58, 233);
      return o;
    }],
    ['윗몸과 봉투', g => {
      let o = lab(g, 105, 60, '아이 윗몸 아래 구멍을 앞판 할핀 자리에 맞추어 꽂아요', 3.3);
      o += g.P(rect(16, 144, 36, 10, 3), 'gold');
      o += g.P('M44 156Q42 120 52 112H68Q78 120 76 156Z', 'pink') + saekdong(g, 46, 116, 6, 18) + g.P('M60 112L54 124L66 124Z', 'white', .6) + g.P('M60 124L66 138L68 136L61 124Z', 'red', .5);
      o += g.P('M50 128Q60 140 72 132L72 138Q60 146 48 134Z', 'pink', .7);
      o += g.P(circ(60, 96, 16), 'peach') + g.P(`M44 98Q43 78 60 78Q77 78 76 98Q68 86 60 88Q52 86 44 98Z`, 'brown') + g.P(circ(60, 74, 5.5), 'brown') + g.face(60, 99, 1);
      o += H.hole(g, 60, 150) + tiny(g, 60, 164, '할핀 구멍') + tiny(g, 30, 140.5, '손잡이');
      o += nt(g, 46, 176, '아이 윗몸 (손잡이를 누르면 절해요)');
      o += tiny(g, 139, 70, '작은 세뱃돈 봉투 (단추에 실을 감아 닫아요)');
      o += H.flap(g, [[160, 86], [118, 86], [139, 74]], 'pink') + H.flap(g, [[118, 118], [160, 118], [156, 126], [122, 126]], 'glue') + H.flap(g, [[118, 86], [118, 118], [112, 114], [112, 90]], 'glue') + H.flap(g, [[160, 118], [160, 86], [166, 90], [166, 114]], 'glue');
      o += fillOnly(g, 'M118 86H160V118H118Z', 'red') + dash(g, 'M118 86H160V118H118Z') + saekdong(g, 122, 90, 34, 5) + coin(g, 128, 106, 7);
      o += tiny(g, 150, 148, '창문 뒤 덕담 쪽지');
      o += g.P(rect(132, 152, 36, 32, 3), 'white') + g.glue(rect(132, 152, 6, 6, 1)) + g.glue(rect(162, 152, 6, 6, 1)) + lines(g, 136, 164, [166, 174, 181]);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '움직이는 할핀', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '단추·실·리본 같은 재료', '칼(선생님)'],
    steps: ['앞판, 아이 윗몸, 작은 봉투, 덕담 쪽지에 색칠하고 모양을 따라 오려요.', '병풍 창문과 봉투 칼집은 선생님이 칼로 잘라 주어요.', '아이 윗몸 아래 구멍을 앞판 할핀 자리에 맞추어 대고 할핀을 꽂아요. 손잡이를 누르면 꾸벅 절해요.', '덕담 쪽지에 덕담을 써서 병풍 창문 뒤에 모서리만 붙여요.', '작은 봉투를 접어 붙이고, 덮개 끝과 봉투 앞에 단추를 하나씩 붙인 뒤 실을 8자로 감아 닫아요.', '봉투를 할머니 손 앞 칼집에 꽂아 세뱃돈을 주시는 장면을 만들고, 리본으로 할머니 옷을 꾸며요.'],
    tip: '할핀을 너무 세게 조이지 않아야 아이 윗몸이 부드럽게 움직여요.' }
};
S.s1.gx = E;

module.exports = {};
