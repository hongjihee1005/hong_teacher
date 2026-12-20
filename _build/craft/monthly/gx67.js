// 6·7월 네 도안: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD } = M._h;
// 글씨 크기 바닥값: 1~2학년 3.9, 3~6학년 3.6(안내), 조각 이름 3.4 (2026-12-20)
const lab = (g, x, y, t, size = 3.6) => M._h.lab(g, x, y, t, Math.max(size, g.G <= 2 ? 3.9 : 3.6));
const H = S._h;
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, g.G <= 2 ? 3.9 : 3.4, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
// 붙이는 자리 안내 선 (접는 선과 다르게 옅은 점선)
const place = (g, d) => `<path d="${d}" fill="none" stroke="#B9AFA8" stroke-width=".4" stroke-dasharray=".5 1" stroke-linecap="round"/>`;
const cut = (g, d) => g.L(d, 1.5);
// 윗변 없이 그린 테두리 (윗변은 접는 선으로 따로 그려요)
const openTop = d => d.replace(/^M([-\d.]+) ([-\d.]+)H([-\d.]+)/, 'M$3 $2').replace(/Z$/, '');
const valley = (g, d) => `<path d="${d}" stroke="${g.bw ? INK : '#D9534F'}" stroke-width=".6" stroke-dasharray="1 1.4 .2 1.4" fill="none"/>`;
const write = (g, x, y, t, x2, size = 3.4, gap = 8) => g.T(x, y, t, size, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
const lines = (g, x1, x2, ys) => ys.map(y => g.line(x1, y, x2, .35)).join('');
let clipN = 0;
const clip = (id0, d, inner) => { const id = `hjc${id0}_${++clipN}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const T4 = (g, x, y, t, s = 4.2, o = {}) => g.T(x, y, t, Math.max(s, g.G <= 2 ? 3.9 : 3.4), Object.assign({ font: 'NanumGothic', weight: 800 }, o));

// sets.js에서 복사한 바다 친구
const fish = (g, x, y, s = 1, c = 'orange') => g.P(`M${f(x - 12 * s)} ${y}Q${x} ${f(y - 11 * s)} ${f(x + 10 * s)} ${y}Q${x} ${f(y + 11 * s)} ${f(x - 12 * s)} ${y}Z`, c) + g.P(`M${f(x + 9 * s)} ${y}L${f(x + 17 * s)} ${f(y - 7 * s)}L${f(x + 17 * s)} ${f(y + 7 * s)}Z`, c) + g.dot(x - 5.5 * s, y - 1.5 * s, .9 * s) + (g.bw ? '' : `<ellipse cx="${f(x - 3 * s)}" cy="${f(y + 2 * s)}" rx="${f(1.3 * s)}" ry="${f(.8 * s)}" fill="#FF9F9F"/>`);
const whale = (g, x, y, s = 1, c = 'blue') => g.P(`M${f(x - 26 * s)} ${f(y)}Q${f(x - 26 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)}Q${f(x + 22 * s)} ${f(y - 20 * s)} ${f(x + 24 * s)} ${f(y - 2 * s)}L${f(x + 34 * s)} ${f(y - 14 * s)}Q${f(x + 38 * s)} ${f(y - 4 * s)} ${f(x + 30 * s)} ${f(y + 4 * s)}Q${f(x + 24 * s)} ${f(y + 14 * s)} ${f(x)} ${f(y + 14 * s)}Q${f(x - 26 * s)} ${f(y + 14 * s)} ${f(x - 26 * s)} ${f(y)}Z`, c) + g.P(`M${f(x - 22 * s)} ${f(y + 4 * s)}Q${f(x)} ${f(y + 12 * s)} ${f(x + 22 * s)} ${f(y + 2 * s)}Q${f(x + 18 * s)} ${f(y + 13 * s)} ${f(x)} ${f(y + 13 * s)}Q${f(x - 20 * s)} ${f(y + 13 * s)} ${f(x - 22 * s)} ${f(y + 4 * s)}Z`, 'sky', .6) + g.face(x - 12 * s, y - 4 * s, .9 * s) + (g.G <= 2 ? g.L(`M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x - 13 * s)} ${f(y - 31 * s)}M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 3 * s)} ${f(y - 30 * s)} ${f(x + 2 * s)} ${f(y - 31 * s)}`, .7, 'blue') : ''); // 물줄기: 3학년 이상은 오리면 떨어져 나가서 뺌
// 고래 몸통만 (꼬리 따로 움직이는 6학년용)
const whaleBody = (g, x, y, s = 1, c = 'blue') => g.P(`M${f(x - 26 * s)} ${f(y)}Q${f(x - 26 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)}Q${f(x + 22 * s)} ${f(y - 20 * s)} ${f(x + 26 * s)} ${f(y - 3 * s)}Q${f(x + 28 * s)} ${f(y + 6 * s)} ${f(x + 22 * s)} ${f(y + 9 * s)}Q${f(x + 14 * s)} ${f(y + 14 * s)} ${f(x)} ${f(y + 14 * s)}Q${f(x - 26 * s)} ${f(y + 14 * s)} ${f(x - 26 * s)} ${f(y)}Z`, c) + g.P(`M${f(x - 22 * s)} ${f(y + 4 * s)}Q${f(x)} ${f(y + 12 * s)} ${f(x + 20 * s)} ${f(y + 4 * s)}Q${f(x + 16 * s)} ${f(y + 13 * s)} ${f(x)} ${f(y + 13 * s)}Q${f(x - 20 * s)} ${f(y + 13 * s)} ${f(x - 22 * s)} ${f(y + 4 * s)}Z`, 'sky', .6) + g.face(x - 12 * s, y - 4 * s, .9 * s) + (g.G <= 2 ? g.L(`M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x - 13 * s)} ${f(y - 31 * s)}M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 3 * s)} ${f(y - 30 * s)} ${f(x + 2 * s)} ${f(y - 31 * s)}`, .7, 'blue') : ''); // 물줄기: 3학년 이상은 오리면 떨어져 나가서 뺌
const octo = (g, x, y, s = 1, c = 'pink') => { let o = ''; for (let k = 0; k < 5; k++) { const lx = x - 16 * s + k * 8 * s; o += g.P(`M${f(lx - 3.5 * s)} ${f(y)}Q${f(lx - 4 * s)} ${f(y + 16 * s)} ${f(lx + (k % 2 ? 4 : -4) * s)} ${f(y + 20 * s)}Q${f(lx + 4 * s)} ${f(y + 14 * s)} ${f(lx + 3.5 * s)} ${f(y)}Z`, c, .7); } return o + g.P(`M${f(x - 20 * s)} ${f(y + 2 * s)}Q${f(x - 22 * s)} ${f(y - 26 * s)} ${x} ${f(y - 26 * s)}Q${f(x + 22 * s)} ${f(y - 26 * s)} ${f(x + 20 * s)} ${f(y + 2 * s)}Z`, c) + g.face(x, y - 9 * s, 1.1 * s); };
const starfish = (g, x, y, R, c = 'peach') => g.P(rpoly(starPts(x, y, R, R * .45), R * .15), c) + g.face(x, y + R * .05, R / 20);
const shell = (g, x, y, s = 1, c = 'lpink') => g.P(`M${f(x - 6 * s)} ${f(y + 18 * s)}L${f(x - 20 * s)} ${f(y - 2 * s)}Q${f(x - 18 * s)} ${f(y - 18 * s)} ${x} ${f(y - 18 * s)}Q${f(x + 18 * s)} ${f(y - 18 * s)} ${f(x + 20 * s)} ${f(y - 2 * s)}L${f(x + 6 * s)} ${f(y + 18 * s)}Z`, c) + g.L(`M${x} ${f(y + 18 * s)}L${f(x - 8 * s)} ${f(y - 14 * s)}M${x} ${f(y + 18 * s)}V${f(y - 17 * s)}M${x} ${f(y + 18 * s)}L${f(x + 8 * s)} ${f(y - 14 * s)}`, .5) + g.P(rect(x - 6 * s, y + 15 * s, 12 * s, 6 * s, 2.5 * s), c, .6);
// 조개 몸만 (아래 경첩 없이, 아랫변은 열어 두어 접는 선이나 경첩을 따로 그려요)
const shellBody = (g, x, y, s = 1, c = 'lpink', o = {}) => { const d = `M${f(x - 6 * s)} ${f(y + 18 * s)}L${f(x - 20 * s)} ${f(y - 2 * s)}Q${f(x - 18 * s)} ${f(y - 18 * s)} ${x} ${f(y - 18 * s)}Q${f(x + 18 * s)} ${f(y - 18 * s)} ${f(x + 20 * s)} ${f(y - 2 * s)}L${f(x + 6 * s)} ${f(y + 18 * s)}`;
  return g.P(d + 'Z', c, 0) + (o.ribs === false ? '' : g.L(`M${x} ${f(y + 18 * s)}L${f(x - 8 * s)} ${f(y - 14 * s)}M${x} ${f(y + 18 * s)}V${f(o.ribTop || y - 17 * s)}M${x} ${f(y + 18 * s)}L${f(x + 8 * s)} ${f(y - 14 * s)}`, .5)) + g.L(d); };
const crab = (g, x, y, s = 1) => g.P(ell(x, y, 13 * s, 8 * s), 'clay') + g.L(`M${f(x - 7 * s)} ${f(y - 4 * s)}L${f(x - 11 * s)} ${f(y - 12 * s)}M${f(x + 7 * s)} ${f(y - 4 * s)}L${f(x + 11 * s)} ${f(y - 12 * s)}`, .7) + g.dot(x - 11 * s, y - 13 * s, 1.2 * s) + g.dot(x + 11 * s, y - 13 * s, 1.2 * s) + g.face(x, y, .6 * s, { cheek: false });
const ring = (g, x, y, r, c = 'pink') => g.P(circ(x, y, r), c) + g.P(circ(x, y, r * .46), 'white') + g.L(`M${f(x - r * .8)} ${f(y - r * .55)}L${f(x - r * .55)} ${f(y - r * .3)}M${f(x + r * .8)} ${f(y - r * .55)}L${f(x + r * .55)} ${f(y - r * .3)}M${f(x - r * .8)} ${f(y + r * .55)}L${f(x - r * .55)} ${f(y + r * .3)}M${f(x + r * .8)} ${f(y + r * .55)}L${f(x + r * .55)} ${f(y + r * .3)}`, .6);
const icecream = (g, x, y, s = 1, c = 'lav') => g.P(`M${f(x - 7 * s)} ${f(y - 2 * s)}L${x} ${f(y + 18 * s)}L${f(x + 7 * s)} ${f(y - 2 * s)}Z`, 'tan') + g.P(circ(x, y - 6 * s, 8 * s), c) + g.face(x, y - 5 * s, .7 * s);
const bubbles = (g, pts) => pts.map(([x, y, r]) => g.P(circ(x, y, r), 'white', .5)).join('');
const seaweed = (g, x, y, s = 1) => g.P(`M${f(x - 4 * s)} ${y}Q${f(x - 10 * s)} ${f(y - 16 * s)} ${f(x - 3 * s)} ${f(y - 32 * s)}Q${f(x + 2 * s)} ${f(y - 16 * s)} ${f(x + 4 * s)} ${y}Z`, 'tree') + g.P(`M${f(x + 2 * s)} ${y}Q${f(x + 10 * s)} ${f(y - 14 * s)} ${f(x + 6 * s)} ${f(y - 24 * s)}Q${f(x + 12 * s)} ${f(y - 12 * s)} ${f(x + 8 * s)} ${y}Z`, 'leaf', .6);
// 물결 띠: x0~x1, 윗선 y(물결), 아래 yb
const waveD = (x0, x1, y, yb, amp = 5, per = 16) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1 - .1; x += per) { const e = Math.min(x + per, x1); d += `Q${f((x + e) / 2)} ${f(y - amp)} ${f(e)} ${y}`; } return d + `V${yb}H${x0}Z`; };
// 수박 반달 (평평한 쪽이 위, cy가 평평한 선)
const halfMelon = (g, cx, cy, R, o = {}) => {
  let r = g.P(`M${f(cx - R)} ${f(cy)}A${f(R)} ${f(R)} 0 0 0 ${f(cx + R)} ${f(cy)}Z`, o.rind || 'rind');
  const w = R * .08, w2 = R * .13;
  r += g.P(`M${f(cx - R + w)} ${f(cy)}A${f(R - w)} ${f(R - w)} 0 0 0 ${f(cx + R - w)} ${f(cy)}Z`, 'white', .55);
  r += g.P(`M${f(cx - R + w2)} ${f(cy)}A${f(R - w2)} ${f(R - w2)} 0 0 0 ${f(cx + R - w2)} ${f(cy)}Z`, 'melon', .6);
  if (o.seeds !== false) [[-.55, .25], [-.28, .32], [.28, .32], [.55, .25], [-.38, .6], [.38, .6], [0, .72]].forEach(([a, b]) => { const x = cx + a * R, y = cy + b * R; const s = R / 40; r += g.P(`M${f(x)} ${f(y - 3 * s)}Q${f(x + 2.3 * s)} ${f(y + 1 * s)} ${f(x)} ${f(y + 3 * s)}Q${f(x - 2.3 * s)} ${f(y + 1 * s)} ${f(x)} ${f(y - 3 * s)}Z`, 'ink', 0); });
  if (o.face !== false) r += g.face(cx, cy + R * .4, R / 34);
  return r;
};
const melonWedge = (g, x, y, s = 1) => { // 세모 수박 조각 (껍질 위)
  let r = g.P(`M${f(x - 16 * s)} ${f(y - 8 * s)}Q${x} ${f(y - 15 * s)} ${f(x + 16 * s)} ${f(y - 8 * s)}L${x} ${f(y + 16 * s)}Z`, 'rind');
  r += g.P(`M${f(x - 13 * s)} ${f(y - 6 * s)}Q${x} ${f(y - 11.5 * s)} ${f(x + 13 * s)} ${f(y - 6 * s)}L${x} ${f(y + 13 * s)}Z`, 'melon', .6);
  [[-6, -3], [6, -3], [0, 3]].forEach(([a, b]) => r += g.dot(x + a * s, y + b * s, .7 * s));
  return r + g.face(x, y - 3.5 * s, .45 * s, { cheek: false });
};
const sun = H.sun, cloud = H.cloud, hole = H.hole;

/* ═════════ 6월 · 시원한 여름 부채 (M.m6) ═════════ */
const fanSea = (g, id, cx, cy, R, o = {}) => { // 둥근 부채 속 바다 (해, 구름, 물고기 선택)
  let r = g.P(circ(cx, cy, R), 'sky', 0);
  const y1 = cy + R * .3, y2 = cy + R * .55;
  r += clip(id, circ(cx, cy, R), g.P(waveD(f(cx - R - 1), f(cx + R + 1), f(y1), f(cy + R + 1), R * .08, f((2 * R + 2) / 8)), 'blue') + g.P(waveD(f(cx - R - 1), f(cx + R + 1), f(y2), f(cy + R + 1), R * .08, f((2 * R + 2) / 6.5)), 'navy'));
  r += g.P(circ(cx, cy, R), null) + g.P(circ(cx, cy, R - 4), null, .45);
  if (o.sun !== false) r += sun(g, cx - R * .35, cy - R * .38, R * .22);
  if (o.cloud !== false) r += cloud(g, cx + R * (o.cloudX || .35), cy - R * .4, R / (o.cloudS || 30));
  if (o.fish !== false) r += fish(g, cx + R * .28, cy + R * .4, R / 34, 'orange');
  return r;
};
const fan = {};
// 1학년: 큰 네모 부채 그림 하나 + 손잡이 띠
fan[1] = {
  act: '큰 네모 부채에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 네모 오림 틀 없이 부채 둘레 굵은 선을 바로 따라 오려요 (2026-12-20)
    const fx = 14, fy = 46, fw = 128, fh = 214;
    let o = g.P(rect(fx, fy, fw, fh, 14), 'sky', 0);
    o += clip('f1', rect(fx, fy, fw, fh, 14), g.P(waveD(fx - 1, fx + fw + 1, fy + 140, fy + fh + 1, 5, 18.6), 'blue') + g.P(waveD(fx - 1, fx + fw + 1, fy + 166, fy + fh + 1, 5, 21.5), 'navy'));
    o += g.P(rect(fx, fy, fw, fh, 14), null, 1.6);
    o += sun(g, 52, 96, 21) + cloud(g, 106, 88, 1.7);
    o += fish(g, 86, 212, 1.8, 'orange') + g.P(circ(114, 178, 2.6), 'white', .5) + g.P(circ(121, 169, 1.8), 'white', .5);
    o += g.scis(fx, 160, 90, 1.2);
    // 손잡이 띠
    const hy = 268;
    o += g.P(rect(fx, hy, fw, 22, 7), 'brown', 1.6);
    o += g.P(rect(fx + 40, hy + 4, 82, 14, 4), 'cream', .6) + g.T(fx + 45, hy + 13, '내 이름', 4.4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(fx + 66, hy + 14, fx + 118, .5, INK);
    o += g.glue(rect(fx + 4, hy + 4, 31, 14, 4));
    o += lab(g, fx + fw / 2, hy + 30, '손잡이 띠: 풀칠 칸을 부채 뒤에 붙여요');
    o += lab(g, 175, 54, '꾸미기 조각');
    o += g.pc(0, 0, halfMelon(g, 175, 70, 19, { face: true }));
    o += g.pc(1, 0, icecream(g, 175, 146, 1.6, 'pink'));
    o += g.pc(2, 0, ring(g, 175, 236, 19, 'pink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 부채 그림과 손잡이 띠에 색칠해요.', '부채와 손잡이 띠를 굵은 선을 따라 오려요.', '손잡이 띠에 내 이름을 써요.', '손잡이 띠의 풀칠 칸을 부채 뒤 아래쪽에 붙여요.', '꾸미기 조각 세 개를 굵은 선대로 오려 부채에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
// 2학년: 둥근 바탕 부채 + 해·고래·손잡이 큰 조각
fan[2] = {
  act: '해와 고래 조각을 따로 오려 부채에 붙여요',
  pages: [['', g => {
    // 네모 오림 틀은 빼고, 부채·손잡이·쪽지 둘레 굵은 선을 바로 따라 오려요 (2026-12-20)
    const cx = 76, cy = 110, R = 62;
    let o = fanSea(g, 'f2', cx, cy, R, { sun: false, fish: false, cloudX: .3, cloudS: 34 }) + g.P(circ(cx, cy, R), null, 1.6);
    o += place(g, circ(cx - 28, cy - 18, 20));
    o += place(g, ell(cx + 10, cy + 28, 31, 16));
    o += g.scis(cx - R, cy, 90, 1.1);
    // 손잡이 띠
    o += g.P(rect(20, 182, 112, 18, 7), 'brown', 1.6) + g.glue(rect(23, 185, 26, 12, 4)) + g.P(rect(54, 185, 74, 12, 4), 'cream', .6) + g.T(58, 193.4, '내 이름', 4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(76, 194, 124, .5, INK);
    o += lab(g, 76, 209, '손잡이 띠: 풀칠 칸을 부채 뒤에 붙여요');
    // 쪽지
    o += lab(g, 76, 219, '쪽지: 부채 뒤에 붙여요');
    o += g.P(rect(20, 223, 112, 64, 7), 'lemon', 1.6) + g.T(76, 235, '여름에 하고 싶은 일', 4.6, { font: 'NanumGothic', weight: 800 }) + lines(g, 28, 124, [249, 262, 275]);
    // 오른쪽 큰 조각
    o += lab(g, 170, 54, '큰 조각');
    o += g.pc(0, 0, sun(g, 170, 84, 16));
    o += g.pc(1, 0, whale(g, 165, 146, .76));
    o += lab(g, 170, 178, '꾸미기 조각');
    o += g.pc(2, 0, halfMelon(g, 170, 188, 21));
    o += g.pc(3, 0, icecream(g, 170, 236, 1.0, 'pink'));
    o += g.pc(4, 0, ring(g, 170, 276, 13, 'orange'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '쪽지 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바탕 부채와 조각에 색칠해요.', '바탕 부채, 손잡이 띠, 쪽지, 조각을 모두 굵은 선을 따라 오려요.', '해와 고래 조각을 점선 자리에 맞춰 붙여요.', '손잡이 띠에 이름을 쓰고, 풀칠 칸을 부채 뒤 아래쪽에 붙여요.', '쪽지에 여름에 하고 싶은 일을 써서 부채 뒤에 붙이고, 꾸미기 조각으로 꾸며요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};

const curtainD = (x, y, w, h) => { const r = w / 6, yb = y + h - r; let d = `M${f(x + 4)} ${f(y)}H${f(x + w - 4)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + 4)}V${f(yb)}`; for (let k = 2; k >= 0; k--) d += `A${f(r)} ${f(r)} 0 0 1 ${f(x + k * 2 * r)} ${f(yb)}`; return d + `V${f(y + 4)}Q${f(x)} ${f(y)} ${f(x + 4)} ${f(y)}Z`; };
const cloudD = (x, y, s = 1) => `M${f(x - 10 * s)} ${f(y + 5 * s)}a${f(5 * s)} ${f(5 * s)} 0 0 1 ${f(3 * s)} ${f(-9 * s)}a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(13 * s)} ${f(-2 * s)}a${f(5.5 * s)} ${f(5.5 * s)} 0 0 1 ${f(8 * s)} ${f(9 * s)}a${f(2 * s)} ${f(2 * s)} 0 0 1 0 ${f(2 * s)}Z`;
// 4학년: 물결 띠 세 겹 + 들추는 구름 덮개
fan[4] = {
  act: '물결 띠를 겹쳐 붙이고 구름 덮개를 들춰요',
  pages: [['', g => {
    // 쪽 가득 세로 배치, 겹쳐 붙이는 해도 오릴 수 있는 뾰족 모양으로 (2026-12-20)
    const cx = 61, cy = 100, R = 49;
    // 손잡이(바탕과 한 조각)
    let o = g.P(rect(51, 143, 20, 133, 6), 'brown') + g.L('M57 166V268M65 166V268', .45) + tiny(g, 61, 285, '손잡이');
    o += g.P(circ(cx, cy, R), 'sky');
    o += g.P(circ(cx, cy, R - 4), null, .45);
    // 구름 아래 비밀 칸
    o += g.P(rect(cx - 26, cy - 35, 52, 24, 3), 'white', .5) + g.T(cx, cy - 27, '더위를 쫓는 내 방법', 3.6, { font: 'NanumGothic', weight: 800 }) + g.line(cx - 22, cy - 15.5, cx + 22, .4, INK);
    o += place(g, curtainD(cx - 30, cy - 40, 60, 36));
    // 물결 붙이는 선
    [12, 24, 36].forEach((dy, i) => { const y = cy + dy, hw = Math.sqrt((R - 4) ** 2 - dy ** 2); o += place(g, `M${f(cx - hw + 3)} ${y}H${f(cx + hw - 3)}`) + T4(g, cx - hw + 5.5, y - 1.4, `${i + 1}`, 3.6, { fill: SUB }); });
    o += g.scis(cx - R, cy, 90);
    // 오른쪽: 물결 띠
    o += lab(g, 157, 52, '물결 띠 3장', 3.4);
    const strip = (y, h, c, n) => g.P(waveD(114, 200, y + 4, y + h, 3.6, 14.33), c) + T4(g, 119, y + h - 4.5, n, 4, { fill: g.bw ? INK : '#fff', stroke: g.bw ? null : INK, sw: .5 });
    o += strip(56, 26, 'mint', '1') + strip(86, 26, 'blue', '2') + strip(116, 20, 'navy', '3');
    o += fish(g, 172, 102, 1, 'orange');
    // 구름 덮개
    const kx = 127, ky = 160, kw = 60, kh = 36;
    o += lab(g, 157, 148, '구름 덮개', 3.4);
    o += g.glue(`M${kx + kw - 4} ${ky}L${kx + kw - 6} ${ky - 6}H${kx + 6}L${kx + 4} ${ky}`) + g.P(curtainD(kx, ky, kw, kh), 'white', 0) + g.L(openTop(curtainD(kx, ky, kw, kh))) + dash(g, `M${kx + 4} ${ky}H${kx + kw - 4}`) + sun(g, kx + 16, ky + 14, 5.5) + g.face(kx + 40, ky + 18, 1.1);
    // 겹쳐 붙이는 조각
    o += lab(g, 157, 218, '겹쳐 붙이는 조각 (큰 것부터)', 3.4);
    o += fish(g, 138, 238, 1.25, 'orange') + fish(g, 180, 238, .75, 'yellow');
    o += shell(g, 136, 278, .9, 'lpink') + shell(g, 168, 280, .6, 'pink') + g.P(circ(190, 284, 5.5), 'lav', .6);
    o += starfish(g, 27, 180, 14, 'peach') + starfish(g, 27, 236, 9, 'gold');
    o += g.P(rpoly(starPts(95, 180, 15, 11, 12), 1.2), 'gold') + g.face(95, 180, 1) + g.P(circ(95, 236, 8), 'orange') + g.face(95, 236, .7);
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['부채, 물결 띠, 구름 덮개, 조각에 색칠하고 모양을 따라 오려요.', '부채의 구름 자리 칸에 더위를 쫓는 내 방법을 써요.', '물결 띠를 1, 2, 3 순서로 점선 위에 겹쳐 붙이고, 부채 밖으로 나온 부분은 부채 모양대로 잘라요.', '구름 덮개는 위 풀칠 칸만 점선 자리에 붙여 들출 수 있게 해요.', '물고기, 조개와 진주, 불가사리, 해는 큰 것부터 겹쳐 붙여 도톰하게 꾸며요.'],
    tip: '물결 띠 위쪽만 풀칠하면 아래가 살짝 떠서 파도가 출렁이는 것 같아요.' }
};

// 5학년: 주름 접부채 (산 접기·골짜기 접기 번갈아)
fan[5] = {
  act: '긴 띠를 주름 접어 펼치는 접부채를 만들어요',
  pages: [['', g => {
    // 주름 띠를 키우고 아래 조각을 세로로 모아 쪽을 가득 채워요 (2026-12-20)
    const x0 = 14, x1 = 196, y0 = 48, y1 = 170, n = 14, pw = (x1 - x0) / n, yg = 148;
    let sea = g.P(rect(x0, y0, x1 - x0, yg - y0, 0), 'sky', 0);
    sea += g.P(waveD(x0 - 1, x1 + 1, 112, yg + 1, 4.5, f((x1 - x0 + 2) / 7)), 'blue') + g.P(waveD(x0 - 1, x1 + 1, 128, yg + 1, 4.5, f((x1 - x0 + 2) / 6)), 'navy');
    let o = clip('f5', rect(x0, y0, x1 - x0, y1 - y0, 4), sea + g.P(rect(x0, yg, x1 - x0, y1 - yg, 0), 'cream', 0));
    o += sun(g, 36, 72, 10) + cloud(g, 76, 72, 1.25) + cloud(g, 152, 68, 1) + g.T(105, 92, '시원한 여름', 7, { fill: 'white', stroke: true, sw: .9, bwFill: '#fff' });
    o += whale(g, 60, 124, .62) + fish(g, 140, 134, .8, 'orange') + fish(g, 174, 120, .62, 'yellow') + bubbles(g, [[104, 108, 1.8], [108, 101, 1.2], [186, 104, 1.5]]);
    o += g.L(`M${x0} ${yg}H${x1}`, .4);
    for (let k = 1; k < n; k++) { const x = f(x0 + k * pw), d = x > 85 && x < 125 ? `M${x} ${y0}V84.5M${x} 94.5V${y1}` : `M${x} ${y0}V${y1}`; o += k % 2 ? dash(g, d) : valley(g, d); }
    o += g.P(rect(x0, y0, x1 - x0, y1 - y0, 4), null, 1.5);
    // 두 가지 접는 선 안내 (띠 아래 빈 곳)
    o += dash(g, 'M16 179H27') + g.T(30, 180.3, '뒤로 접어요 (산 접기)', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB })
      + valley(g, 'M92 179H103') + g.T(106, 180.3, '앞으로 접어요 (골짜기 접기)', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB });
    // 손잡이 막대
    o += lab(g, 64, 196, '손잡이 막대 2개 (길게 반 접어 붙여요)');
    const stick = y => g.P(rect(14, y, 100, 18, 3), 'brown', 0) + g.glue(`M114 ${y + 9}V${y + 15}Q114 ${y + 18} 111 ${y + 18}H17Q14 ${y + 18} 14 ${y + 15}V${y + 9}`) + g.P(rect(14, y, 100, 18, 3), null, 1.2) + dash(g, `M14 ${y + 9}H114`);
    o += stick(201) + stick(224);
    o += lab(g, 64, 255, '묶는 띠 (모으는 곳을 감아 붙여요)');
    o += g.P(rect(14, 260, 100, 11, 3), 'pink', 1.2) + g.glue(rect(100, 260, 14, 11, 2)) + g.star(30, 265.5, 3.4, 'white', .5) + g.star(50, 265.5, 3.4, 'white', .5) + g.star(70, 265.5, 3.4, 'white', .5);
    o += lab(g, 64, 282, '작은 조각 (손잡이에 붙여 꾸며요)') + fish(g, 30, 293, .55, 'orange') + starfish(g, 62, 292, 6.5, 'peach') + shell(g, 94, 292, .36, 'lpink');
    // 완성 모습
    o += lab(g, 158, 200, '다 만들면 이렇게 펼쳐요') + lab(g, 158, 206, '(보기 그림이라 오리지 않아요)');
    const cx = 158, cy = 270, Ro = 50, Ri = 11, a0 = -150, a1 = -30, m = 12;
    const P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    let pl = '';
    for (let i = 0; i < m; i++) { const aa = a0 + (a1 - a0) * i / m, ab = a0 + (a1 - a0) * (i + 1) / m; const [p1, p2, p3, p4] = [P(Ri, aa), P(Ro, aa), P(Ro, ab), P(Ri, ab)]; pl += g.P(`M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}L${f(p3[0])} ${f(p3[1])}L${f(p4[0])} ${f(p4[1])}Z`, i % 2 ? 'sky' : 'blue', .45); }
    o += pl;
    const s1 = P(Ro + 2, a0), s2 = P(Ro + 2, a1);
    o += g.L(`M${cx} ${cy + 6}L${f(s1[0])} ${f(s1[1])}`, 2.4, 'brown') + g.L(`M${cx} ${cy + 6}L${f(s2[0])} ${f(s2[1])}`, 2.4, 'brown') + g.P(rect(cx - 7, cy - 6, 14, 11, 2), 'pink', .6);
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '굵은 선 오리기', '주름 접기', '입체 부채'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['주름 띠, 손잡이 막대, 묶는 띠, 작은 조각에 색칠하고 굵은 선을 따라 오려요.', '주름 띠의 검은 점선은 뒤로(산 접기), 빨간 점선은 앞으로(골짜기 접기) 번갈아 접어요.', '접은 주름의 아래 모으는 곳을 꼭 쥐고 묶는 띠로 감아 붙여요.', '손잡이 막대를 길게 반 접어 붙인 다음, 주름 띠 맨 앞 칸과 맨 뒤 칸 뒤에 하나씩 붙여요.', '손잡이 막대를 양쪽으로 벌려 부채를 펼치고, 작은 조각을 손잡이에 붙여 꾸며요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 주름이 반듯하게 접혀요.' }
};
// 6학년: 할핀으로 도는 돌림판 부채 + 칼집 창문 + 여러 재료 (2쪽)
const quad = (g, cx, cy) => {
  let o = '';
  const it = [[16, -17, (x, y) => sun(g, x, y - 1, 4.2), '해님'], [16, 17, (x, y) => fish(g, x - 1, y - 1, .62, 'orange'), '물고기'], [-16, 17, (x, y) => melonWedge(g, x, y - 1, .5), '수박'], [-16, -17, (x, y) => icecream(g, x, y - 1, .5, 'pink'), '아이스크림']];
  it.forEach(([dx, dy, fn, t]) => { o += fn(cx + dx, cy + dy - 4) + tiny(g, cx + dx, cy + dy + 8.5, t); });
  return o;
};
fan[6] = {
  act: '할핀으로 도는 돌림판과 칼집 창문이 있는 부채예요',
  pages: [
    ['바탕 부채', g => {
      // 부채를 키우고 쪽지·손잡이 뒷장은 손잡이 양옆에 (2026-12-20)
      const cx = 105, cy = 110, R = 64;
      let o = g.P(rect(95, 166, 20, 120, 6), 'brown') + g.L('M100 182V262M110 182V262', .45);
      o += g.P(circ(cx, cy, R), 'navy') + g.P(circ(cx, cy, R - 5), 'sky', .5);
      for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; o += g.P(circ(cx + 52 * Math.cos(a), cy + 52 * Math.sin(a), 1.5), 'white', .4); }
      o += g.P(circ(cx, cy, 44), 'white', .7) + g.L(`M${cx - 44} ${cy}H${cx - 4}M${cx + 4} ${cy}H${cx + 44}M${cx} ${cy - 44}V${cy - 4}M${cx} ${cy + 4}V${cy + 44}`, .45) + hole(g, cx, cy);
      o += quad(g, cx, cy);
      o += hole(g, 105, 276);
      o += lab(g, 180, 190, '점선 동그라미는') + lab(g, 180, 196, '구멍 뚫는 자리예요');
      // 뒷면 쪽지
      o += lab(g, 49, 182, '뒷면 쪽지 (부채 뒤에 붙여요)');
      o += g.P(rect(14, 187, 72, 99, 6), 'lemon') + g.T(50, 200, '더위를 이기는', 4.4) + g.T(50, 208.5, '내 방법', 4.4) + lines(g, 20, 80, [222, 236, 250, 264, 278]);
      // 손잡이 뒷장
      o += g.P(rect(134, 182, 20, 104, 6), 'brown') + g.glue(rect(136, 184, 16, 100, 5));
      o += g.T(159, 228, '손잡이', 4.2, { anchor: 'start' }) + g.T(159, 236, '뒷장', 4.2, { anchor: 'start' });
      return o;
    }],
    ['돌림판과 조각', g => {
      const cx = 62, cy = 106, R = 52;
      let o = g.P(rect(cx - 8, cy - R - 8, 16, 12, 4), 'gold');
      o += g.P(circ(cx, cy, R), 'lemon') + g.P(circ(cx, cy, R - 5), null, .45);
      for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; o += g.P(circ(cx + (R - 2.5) * Math.cos(a), cy + (R - 2.5) * Math.sin(a), .9), 'orange', 0); }
      o += g.door(cx + 4, cy - 28, 24, 22, '') + hole(g, cx, cy);
      o += T4(g, cx - 20, cy - 15, '빙글빙글', 4.2) + T4(g, cx - 20, cy - 8.5, '돌려 봐요', 3.6, { fill: SUB });
      o += fish(g, cx - 22, cy + 18, .66, 'yellow') + fish(g, cx + 22, cy + 25, .55, 'pink') + bubbles(g, [[cx - 6, cy + 34, 1.7], [cx - 2, cy + 40, 1.2]]) + g.star(cx + 31, cy + 6, 3.3, 'gold', .5);
      o += lab(g, cx, cy + R + 11, '할핀으로 바탕 부채 가운데에 달아요') + lab(g, cx, cy + R + 18, '창문: 선생님이 칼로 세 변을 잘라요');
      // 술 감는 판
      o += lab(g, 62, 194, '술 감는 판 (털실을 열 번 감아요)');
      o += g.P(rect(14, 199, 96, 68, 4), 'mint') + g.P(rect(14, 199, 96, 7, 2), 'white', .5) + g.P(rect(14, 260, 96, 7, 2), 'white', .5);
      for (let k = 0; k < 10; k++) o += g.L(`M${21 + k * 9} 203V263`, .7, 'purple');
      o += lab(g, 62, 276, '가운데를 묶고 고리를 잘라 술을 만들어요') + lab(g, 62, 283, '다 만든 술은 손잡이 아래 구멍에 달아요');
      // 겹쳐 붙이는 조각
      o += lab(g, 160, 50, '부채 둘레에 붙이는 조각') + lab(g, 160, 56, '(큰 것부터 겹쳐요)');
      o += fish(g, 140, 76, 1.2, 'orange') + fish(g, 184, 76, .72, 'yellow');
      o += starfish(g, 138, 116, 12, 'peach') + starfish(g, 166, 118, 7.5, 'gold') + shell(g, 187, 116, .5, 'lpink');
      o += whale(g, 146, 166, .64) + crab(g, 186, 168, .95);
      o += sun(g, 140, 214, 8) + cloud(g, 182, 216, 1.15);
      o += H.butterfly(g, 140, 260, .95, 'sky', 'lav') + shell(g, 182, 262, .7, 'pink');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 돌림판', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '털실·비즈·리본 같은 재료', '칼(선생님)'],
    steps: ['바탕 부채, 돌림판, 조각에 색칠하고 모양을 따라 오려요.', '돌림판의 창문은 선생님이 칼로 세 변을 잘라 주면 열어요.', '돌림판을 바탕 부채 위에 겹치고, 두 가운데 구멍에 할핀을 꽂아 빙글빙글 돌아가게 해요.', '손잡이 뒷장을 손잡이 뒤에 붙여 튼튼하게 해요.', '술 감는 판에 털실을 감아 술을 만들고, 손잡이 아래 구멍에 묶어 달아요.', '뒷면 쪽지에 더위를 이기는 내 방법을 써서 부채 뒤에 붙이고, 조각과 비즈, 리본으로 둘레를 꾸며요.', '위쪽 꼭지를 잡고 돌림판을 돌리며 창문 속 여름 친구를 바꿔 봐요.'],
    tip: '할핀 다리는 너무 꽉 벌리지 말아야 돌림판이 부드럽게 돌아가요.' }
};
M.m6.gx = fan;

/* ═════════ 7월 · 수박 방학 계획 카드 (M.m7) ═════════ */
const semi = (cx, cy, R) => `M${f(cx - R)} ${f(cy)}A${f(R)} ${f(R)} 0 0 0 ${f(cx + R)} ${f(cy)}Z`;
const stripes = (g, id, d, cx, cy, R) => { let st = ''; for (let k = -3; k <= 3; k++) { const x = cx + k * R * .3; st += g.P(`M${f(x - 3)} ${f(cy - R - 2)}Q${f(x + 4)} ${f(cy - R * .5)} ${f(x - 2)} ${f(cy)}Q${f(x + 4)} ${f(cy + R * .5)} ${f(x - 3)} ${f(cy + R + 2)}L${f(x + 3)} ${f(cy + R + 2)}Q${f(x + 10)} ${f(cy + R * .5)} ${f(x + 4)} ${f(cy)}Q${f(x + 10)} ${f(cy - R * .5)} ${f(x + 3)} ${f(cy - R - 2)}Z`, 'tree2', 0); } return clip(id, d, st); };
const melon = {};
// 1학년: 큰 수박 반쪽 그림 하나
melon[1] = {
  act: '큰 수박 조각 카드에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 네모 카드 대신 큰 세모 수박 조각 모양 카드: 수박 껍질 둘레를 바로 따라 오려요 (2026-12-20)
    const L = [14, 60], Rt = [196, 60], T = [105, 270], qy = 38;
    const wedge = (k) => { const w = (y) => 182 * (T[1] - y) / (T[1] - L[1]); const ly = L[1] + k, ty = T[1] - k * 2.2, hw = w(ly) / 2 - k * 1.05; return `M${f(105 - hw)} ${f(ly)}Q105 ${f(qy + k * 1.6)} ${f(105 + hw)} ${f(ly)}L105 ${f(ty)}Z`; };
    let o = g.P(wedge(0), 'rind', 1.7) + g.P(wedge(9), 'white', .55) + g.P(wedge(12), 'melon', .6);
    o += g.T(105, 76, '나의 여름 방학', 8.4) + g.star(56, 72, 4, 'gold', .6) + g.star(154, 72, 4, 'gold', .6);
    o += g.P(rect(60, 84, 90, 16, 5), 'white', .7) + g.T(66, 95, '내 이름', 4.6, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(88, 96, 144, .5, INK);
    const w = (y) => 182 * (T[1] - y) / (T[1] - L[1]);
    const y1 = 108, y2 = 196, h1 = w(y1) / 2 - 15, h2 = w(y2) / 2 - 15;
    o += g.P(rpoly([[105 - h1, y1], [105 + h1, y1], [105 + h2, y2], [105 - h2, y2]], 6), 'white', .7);
    [[-9, 204], [9, 204]].forEach(([dx, y]) => o += g.P(`M${105 + dx} ${y - 4}Q${107.4 + dx} ${y + 1} ${105 + dx} ${y + 4}Q${102.6 + dx} ${y + 1} ${105 + dx} ${y - 4}Z`, 'ink', 0));
    o += g.face(105, 219, 1.05);
    o += g.scis(14, 60, 0, 1.2);
    o += lab(g, 32, 206, '꾸미기 조각');
    o += g.pc(0, 0, ring(g, 32, 230, 15, 'pink'));
    o += g.pc(1, 0, sun(g, 176, 246, 12));
    o += g.pc(2, 0, icecream(g, 34, 266, 1.05, 'lav'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기', '그림 그리기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 수박 조각 카드에 색칠해요.', '수박 껍질 둘레 굵은 선을 따라 오려요.', '이름 칸에 내 이름을 쓰고, 가운데 흰 칸에 방학에 하고 싶은 것을 그려요.', '꾸미기 조각 세 개를 굵은 선대로 오려 카드에 붙여요.'],
    tip: '1학년은 그림 둘레의 굵은 선만 따라 오리면 돼요.' }
};
// 2학년: 계획 카드 바탕 + 큰 수박 조각·해 조각 붙이기
melon[2] = {
  act: '큰 수박 조각과 해를 따로 오려 계획 카드에 붙여요',
  pages: [['', g => {
    // 네모 오림 틀은 빼고 카드 둘레 굵은 선을 바로 오려요 (2026-12-20)
    const cx0 = 14, cy0 = 46, cw = 182, ch = 152;
    let o = g.P(rect(cx0, cy0, cw, ch, 8), 'lemon', 0);
    o += clip('m2', rect(cx0, cy0, cw, ch, 8), g.P(rect(cx0, cy0, cw, 10, 0), 'rind', .6) + g.P(rect(cx0, cy0 + 10, cw, 3, 0), 'white', .5));
    o += g.P(rect(cx0, cy0, cw, ch, 8), null, 1.7);
    { const sx = 58, sy = 116, q = 2.3; o += place(g, `M${f(sx - 16 * q)} ${f(sy - 8 * q)}Q${sx} ${f(sy - 15 * q)} ${f(sx + 16 * q)} ${f(sy - 8 * q)}L${sx} ${f(sy + 16 * q)}Z`); }
    o += g.T(146, 76, '나의 여름 방학 계획', 5.8);
    [100, 120, 140].forEach((y, i) => o += g.T(102, y - 1, `${i + 1}.`, 4.4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(109, y, 190, .4));
    o += place(g, circ(168, 174, 17));
    o += g.star(104, 174, 3.6, 'gold', .55) + g.heart(124, 176, .65, 'pink', .55) + g.star(142, 172, 2.8, 'gold', .5);
    o += g.scis(cx0, 150, 90, 1.1);
    o += lab(g, 76, 210, '큰 조각') + lab(g, 173, 210, '꾸미기 조각');
    o += g.pc(0, 0, melonWedge(g, 52, 256, 2.3));
    o += g.pc(1, 0, sun(g, 118, 246, 12));
    o += g.pc(2, 0, ring(g, 160, 232, 10, 'pink'));
    o += g.pc(3, 0, icecream(g, 187, 230, .66, 'lav'));
    o += g.pc(4, 0, starfish(g, 160, 274, 10.5, 'peach'));
    o += g.pc(5, 0, shell(g, 187, 272, .48, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '계획 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바탕 카드와 조각에 색칠해요.', '바탕 카드와 조각을 모두 굵은 선을 따라 오려요.', '큰 수박 조각과 해 조각을 점선 자리에 맞춰 붙여요.', '줄에 방학 계획 세 가지를 써요.', '꾸미기 조각으로 카드를 꾸며요.'],
    tip: '수박 조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
// 4학년: 세 겹 수박 덮개 들추기 + 씨앗 주머니와 약속 카드 (2쪽)
melon[4] = {
  act: '수박 덮개를 들추고 씨앗 주머니에 약속 카드를 꽂아요',
  pages: [
    ['카드 바탕', g => {
      // 쪽 가득 카드 바탕, 위 안내 글은 만드는 방법으로 옮겼어요 (2026-12-20)
      let o = g.P(rect(14, 46, 182, 244, 8), 'lemon', 1.2);
      o += g.T(105, 64, '나의 수박 방학 계획', 7.4);
      const cx = 64, cy = 124, R = 44;
      o += g.P(circ(cx, cy, R), 'rind') + stripes(g, 'm4a', circ(cx, cy, R), cx, cy, R) + g.P(circ(cx, cy, R), null);
      o += g.P(semi(cx, cy, 40), 'white', .5);
      o += g.P(rect(38, 133, 52, 21, 3), 'lemon', .4) + g.T(64, 140, '가장 기대되는 일', 3.6, { font: 'NanumGothic', weight: 800 }) + g.line(42, 150, 86, .4, INK);
      o += g.face(cx, cy - 22, 1.3);
      o += g.T(152, 88, '이번 여름에 해 볼 일', 5);
      [106, 122, 138, 154, 170].forEach((y, i) => o += g.T(116, y - 1, `${i + 1}.`, 4.2, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(123, y, 188, .4));
      o += place(g, rect(26, 212, 80, 46, 2));
      o += flower(g, 136, 230, 8, 'pink', .55) + g.star(160, 238, 4.4, 'gold', .55) + g.heart(180, 230, .9, 'red', .55) + g.star(150, 262, 3.2, 'gold', .5) + flower(g, 176, 266, 5.5, 'lav', .5);
      o += g.scis(14, 170, 90);
      return o;
    }],
    ['겹쳐 붙이는 조각', g => {
      let o = lab(g, 105, 50, '수박 덮개 3겹 (초록 위에 흰색, 그 위에 빨강을 겹쳐요)');
      o += g.glue('M90 64L87 58H21L18 64') + g.P(semi(54, 64, 40), 'rind', 0) + g.L('M18 64H14A40 40 0 0 0 94 64H90') + dash(g, 'M18 64H90');
      o += g.P(semi(150, 64, 35), 'white');
      o += g.P(semi(54, 116, 31), 'melon');
      [[-.55, .25], [-.28, .32], [.28, .32], [.55, .25], [-.38, .6], [.38, .6], [0, .72]].forEach(([a, b]) => { const x = 54 + a * 31, y = 116 + b * 31; o += g.P(`M${f(x)} ${f(y - 2.3)}Q${f(x + 1.8)} ${f(y + .8)} ${f(x)} ${f(y + 2.3)}Q${f(x - 1.8)} ${f(y + .8)} ${f(x)} ${f(y - 2.3)}Z`, 'ink', 0); });
      o += g.face(54, 127, 1);
      // 씨앗 주머니
      o += lab(g, 150, 114, '씨앗 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[110, 120], [110, 166], [104, 162], [104, 124]], 'glue') + H.flap(g, [[190, 166], [190, 120], [196, 124], [196, 162]], 'glue') + H.flap(g, [[110, 166], [190, 166], [185, 172], [115, 172]], 'glue');
      o += `<path d="M110 120H190V166H110Z" fill="${g.fill('rind')}"/>` + stripes(g, 'm4b', rect(110, 120, 80, 46, 0), 150, 143, 30) + g.L('M110 120H190', .85) + dash(g, 'M110 120V166H190V120');
      o += g.P(rect(128, 134, 44, 17, 6), 'white', .6) + g.T(150, 145, '씨앗 주머니', 4.4);
      // 약속 카드
      o += lab(g, 105, 188, '방학 약속 카드 3장 (주머니에 꽂아요)');
      ['red', 'mint', 'sky'].forEach((c, i) => { const x = 16 + i * 62; o += g.P(rect(x, 194, 56, 92, 5), 'white') + g.P(rect(x, 194, 56, 13, 4), c, .6) + g.T(x + 28, 203.3, `약속 ${i + 1}`, 4.6) + lines(g, x + 5, x + 51, [222, 236, 250, 264, 278]); });
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개', '주머니 만들기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 바탕, 수박 덮개, 씨앗 주머니, 약속 카드에 색칠하고 모양을 따라 오려요.', '수박 아래 흰 칸에 가장 기대되는 일을 쓰고, 오른쪽 줄에 이번 여름에 해 볼 일을 써요.', '수박 덮개는 초록, 흰색, 빨강 순서로 큰 것부터 겹쳐 붙여요.', '겹친 덮개는 위 풀칠 날개만 흰 반달 위쪽 가장자리에 맞춰 붙여 아래에서 들출 수 있게 해요.', '씨앗 주머니는 양옆과 아래 날개만 풀칠해 붙이고, 위는 열어 두어요.', '약속 카드 세 장에 방학 약속을 써서 주머니에 꽂아요.'],
    tip: '덮개를 겹칠 때 위쪽 가장자리를 맞추면 반달 모양이 반듯해요.' }
};

// 세움 날개 달린 조각
// 그림이 받침 띠에 겹쳐 한 조각으로 오려져요. t: 받침 위 선(그림 아래와 겹침), jw: 그림과 붙은 너비의 반
// jw는 숫자(가운데 한 곳) 또는 [[왼쪽, 오른쪽], ...] (그림이 여러 곳에서 받침에 닿을 때)
const standUp = (g, x, y, fn, w = 22, t = 15, jw = 6) => { const L = x - w / 2, R = x + w / 2, T = y + t, M = T + 6, B = M + 5.5;
  const J = Array.isArray(jw) ? jw : [[-jw, jw]];
  let gaps = '', joins = ''; J.forEach(([a, b], i) => { joins += `M${f(x + a)} ${f(T)}H${f(x + b)}`; if (i) gaps += `M${f(x + J[i - 1][1])} ${f(T)}H${f(x + a)}`; });
  return fn(x, y) + `<path d="M${f(L)} ${f(T)}H${f(R)}V${f(M)}H${f(L)}Z" fill="${g.fill('white')}"/>` + `<path d="M${f(L)} ${f(M)}H${f(R)}V${f(B)}H${f(L)}Z" fill="url(#hatch)"/>`
    + g.L(`M${f(x + J[0][0])} ${f(T)}H${f(L + 1.5)}Q${f(L)} ${f(T)} ${f(L)} ${f(T + 1.5)}V${f(B - 1.5)}Q${f(L)} ${f(B)} ${f(L + 1.5)} ${f(B)}H${f(R - 1.5)}Q${f(R)} ${f(B)} ${f(R)} ${f(B - 1.5)}V${f(T + 1.5)}Q${f(R)} ${f(T)} ${f(R - 1.5)} ${f(T)}H${f(x + J[J.length - 1][1])}` + gaps)
    + dash(g, joins + `M${f(L)} ${f(M)}H${f(R)}`); };
const kidRing = (g, x, y, s = 1) => g.P(circ(x, y - 6 * s, 7 * s), 'peach') + g.P(`M${f(x - 7 * s)} ${f(y - 7 * s)}Q${f(x - 7 * s)} ${f(y - 14 * s)} ${x} ${f(y - 14 * s)}Q${f(x + 7 * s)} ${f(y - 14 * s)} ${f(x + 7 * s)} ${f(y - 7 * s)}Q${f(x + 2 * s)} ${f(y - 11 * s)} ${f(x - 7 * s)} ${f(y - 7 * s)}Z`, 'brown', .6) + g.face(x, y - 5 * s, .6 * s) + g.P(ell(x, y + 7 * s, 12 * s, 6 * s), 'pink') + g.P(ell(x, y + 6 * s, 6 * s, 2.6 * s), 'white', .5) + g.P(rect(x - 3.2 * s, y + 1 * s, 6.4 * s, 4 * s, 1.5 * s), 'peach', .5);
// 5학년: 세모기둥 수박 탁상 계획표 (전개도)
melon[5] = {
  act: '접어 세우는 세모기둥 수박 계획표예요',
  pages: [['', g => {
    let o = '';
    // 전개도를 키우고 위 안내 글은 만드는 방법으로 옮겼어요 (2026-12-20)
    const x0 = 60, L = 90, h = 52, yA = 48, yB = yA + h, yC = yB + h, yT = yC + h, th = h * Math.sqrt(3) / 2;
    // 면 칠하기
    o += `<path d="M${x0} ${yA}H${x0 + L}V${yB}H${x0}Z" fill="${g.fill('melon')}"/>` + `<path d="M${x0} ${yC}H${x0 + L}V${yT}H${x0}Z" fill="${g.fill('melon')}"/>`;
    o += `<path d="M${x0} ${yB}H${x0 + L}V${yC}H${x0}Z" fill="${g.fill('rind')}"/>` + stripes(g, 'm5', rect(x0, yB, L, h, 0), x0 + L / 2, yB + h / 2, 60);
    o += `<path d="M${x0 + 4} ${yT}H${x0 + L - 4}L${x0 + L - 8} ${yT + 8}H${x0 + 8}Z" fill="url(#hatch)"/>`;
    // 세모 뚜껑 (수박 단면, 껍질이 초록 면 쪽)
    const cap = (bx, dir) => { const ax = bx + dir * th, ay = yB + h / 2; const tri = `M${bx} ${yB}L${f(ax)} ${f(ay)}L${bx} ${yC}Z`; let r = g.P(tri, 'melon', 0); r += clip(`cap${dir > 0 ? 'r' : 'l'}`, tri, g.P(rect(dir > 0 ? bx : bx - 5, yB, 5, h, 0), 'rind', 0) + g.P(rect(dir > 0 ? bx + 5 : bx - 7, yB, 2, h, 0), 'white', 0)); [[.45, .3], [.45, .7], [.7, .5]].forEach(([a, b]) => { const x = bx + dir * th * a, y = yB + h * b; r += g.P(`M${f(x)} ${f(y - 2)}Q${f(x + 1.6)} ${f(y + .7)} ${f(x)} ${f(y + 2)}Q${f(x - 1.6)} ${f(y + .7)} ${f(x)} ${f(y - 2)}Z`, 'ink', 0); });
      // 작은 풀칠 날개 두 개
      const tab = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy); let nx = -dy / len * 6, ny = dx / len * 6; const mx = (p[0] + q[0]) / 2 - ax * 0 - bx, my = (p[1] + q[1]) / 2 - ay; if (nx * ((p[0] + q[0]) / 2 - (bx + dir * th / 3)) + ny * ((p[1] + q[1]) / 2 - ay) < 0) { nx = -nx; ny = -ny; } const k1 = .18, k2 = .82; return `<path d="M${f(p[0])} ${f(p[1])}L${f(p[0] + dx * k1 + nx)} ${f(p[1] + dy * k1 + ny)}L${f(p[0] + dx * k2 + nx)} ${f(p[1] + dy * k2 + ny)}L${f(q[0])} ${f(q[1])}" fill="url(#hatch)" stroke="${INK}" stroke-width=".6"/>`; };
      r += tab([bx, yB], [ax, ay]) + tab([ax, ay], [bx, yC]);
      return r + dash(g, `M${bx} ${yB}L${f(ax)} ${f(ay)}L${bx} ${yC}`); };
    o += cap(x0, -1) + cap(x0 + L, 1);
    // 바깥선
    o += g.L(`M${x0} ${yB}V${yA}H${x0 + L}V${yB}M${x0 + L} ${yC}V${yT}L${x0 + L - 4} ${yT}L${x0 + L - 8} ${yT + 8}H${x0 + 8}L${x0 + 4} ${yT}H${x0}V${yC}`, 1.05);
    o += dash(g, `M${x0} ${yB}H${x0 + L}M${x0} ${yC}H${x0 + L}M${x0 + 4} ${yT}H${x0 + L - 4}M${x0} ${yB}V${yC}M${x0 + L} ${yB}V${yC}`);
    // 위 면: 방학 계획
    o += g.P(rect(x0 + 5, yA + 4, L - 10, h - 8, 4), 'white', .5) + g.T(x0 + L / 2, yA + 11, '나의 방학 계획', 4.4) + lines(g, x0 + 10, x0 + L - 10, [yA + 23, yA + 33, yA + 43]);
    // 가운데 면: 껍질(바닥)
        // 아래 면: 약속 (거꾸로 써 있어야 접으면 바로 보여요)
    o += `<g transform="rotate(180 ${x0 + L / 2} ${yC + h / 2})">` + g.P(rect(x0 + 5, yC + 4, L - 10, h - 8, 4), 'white', .5) + g.T(x0 + L / 2, yC + 11, '꼭 지킬 약속', 4.4) + lines(g, x0 + 10, x0 + L - 10, [yC + 23, yC + 33, yC + 43]) + '</g>';
    o += tiny(g, x0 + L / 2, yT + 5.5, '풀칠 날개');
    o += tiny(g, x0 - th / 2 - 2, yB - 3, '세모 뚜껑') + tiny(g, x0 + L + th / 2 + 2, yB - 3, '세모 뚜껑');
    o += lab(g, 182, yC + 20, '아래 칸은') + lab(g, 182, yC + 26, '거꾸로 써요') + lab(g, 182, yC + 32, '(접으면 바로') + lab(g, 182, yC + 38, '보여요)');
    let lo = '';
    // 깃발과 세우는 친구
    lo += lab(g, 43, 225.5, '꼭대기 깃발 (날개를 벌려 붙여요)', 3.2);
    lo += `<path d="M28 230H32V260H28Z" fill="${g.fill('brown')}"/>` + g.L('M28 260V231.5Q28 230 29.5 230H30.5Q32 230 32 231.5V260') + g.P(rect(32, 230, 36, 18, 3), 'red') + g.T(50, 241, '신나는 방학', 3.8, { fill: g.bw ? INK : '#fff', bwFill: INK });
    lo += '<path d="M18 260H42V268H18Z" fill="url(#hatch)"/>' + g.L('M28 260H20Q18 260 18 262V266Q18 268 20 268H40Q42 268 42 266V262Q42 260 40 260H32') + dash(g, 'M28 260H32M30 260V268');
    lo += tiny(g, 78, 266, '두 날개를 꼭대기 양쪽에 붙여요');
    lo += lab(g, 141, 225.5, '옆에 세우는 친구', 3.2);
    lo += standUp(g, 124, 242, (x, y) => kidRing(g, x, y, .9), 22, 10, 7.8) + standUp(g, 158, 242, (x, y) => icecream(g, x, y - 4, .8, 'pink'), 22, 3.5, 2.4);
    lo += lab(g, 184, 250.5, '완성', 3);
    lo += g.P('M174 272L184 254L194 272Z', 'melon', .6) + g.P('M174 272H194V275H174Z', 'rind', .6) + g.dot(181, 266, .6) + g.dot(187, 266, .6) + tiny(g, 184, 281, '보기 그림');
    o += `<g transform="translate(105 ${yT + 18}) scale(1.08) translate(-105 -221)">${lo}</g>`;
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '세모기둥 접기', '세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['전개도, 깃발, 세우는 친구에 색칠하고 바깥 굵은 선을 따라 오려요.', '위 칸에 나의 방학 계획을 쓰고, 아래 칸에는 거꾸로 꼭 지킬 약속을 써요.', '가로 점선을 모두 안으로 접어 세모기둥을 만들고, 맨 아래 풀칠 날개를 맨 위 칸 끝 안쪽에 붙여요.', '양쪽 세모 뚜껑을 접어 작은 풀칠 날개를 안쪽에 붙여 닫아요.', '초록 껍질 칸을 바닥에 두고 책상 위에 세우면 수박 조각 모양이 돼요.', '깃발은 두 날개를 꼭대기 양쪽에 붙이고, 세우는 친구는 아래 날개를 접어 옆에 세워요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 세모기둥이 반듯하게 서요.' }
};

// 6학년: 팝업 카드 + 한 입 칼집 창문 + 밀고 당기는 띠 + 여러 재료 (2쪽)
melon[6] = {
  act: '튀어나오는 수박과 밀고 당기는 띠가 있는 계획 카드예요',
  pages: [
    ['팝업 카드 판', g => {
      // 카드를 쪽 가득 키우고, 그림 위 안내 글은 뺐어요(만드는 방법에 있어요) (2026-12-20)
      let o = g.P(rect(14, 46, 182, 244, 6), 'mint') + g.P(rect(20, 52, 170, 232, 4), 'white', .5);
      o += `<path d="M74 146H136V190H74Z" fill="${g.fill('lemon')}"/>`;
      o += dash(g, 'M14 168H74M136 168H196') + valley(g, 'M74 168H136') + dash(g, 'M74 146H136M74 190H136');
      o += cut(g, 'M74 146V190M136 146V190');
      o += g.P(rect(83, 172, 44, 15, 2), 'white', .5) + g.T(105, 177.6, '가장 기대되는 일', 3.4, { font: 'NanumGothic', weight: 800, fill: SUB }) + g.line(87, 184, 123, .35, INK);
      // 위 칸
      o += g.T(105, 70, '나의 여름 방학', 7) + g.star(66, 67, 3.4, 'gold', .5) + g.star(144, 67, 3.4, 'gold', .5);
      o += g.T(61, 86, '하고 싶은 일', 4.4) + lines(g, 28, 94, [98, 110, 122, 134]);
      o += g.T(150, 86, '가고 싶은 곳', 4.4) + lines(g, 116, 184, [98, 110, 122, 134]);
      // 가운데 양옆 꾸미기
      o += halfMelon(g, 44, 176, 13, { face: false }) + g.star(30, 154, 3.2, 'gold', .5) + g.star(63, 184, 2.8, 'gold', .5);
      o += sun(g, 166, 182, 5.5) + fish(g, 162, 154, .66, 'orange');
      // 아래 칸
      o += g.T(105, 208, '여름 방학 나의 다짐', 5.4);
      o += lines(g, 28, 182, [222, 236, 250, 264]);
      o += flower(g, 30, 276, 4.4, 'pink', .5) + flower(g, 180, 276, 4.4, 'lav', .5);
      return o;
    }],
    ['겉표지와 띠', g => {
      // 겉표지
      let o = g.P(rect(14, 46, 182, 122, 6), 'rind') + g.P(rect(19, 51, 172, 112, 4), 'lemon', .5);
      o += g.T(105, 67, '나의 수박 방학', 7.4);
      o += g.P(rect(79, 82, 52, 38, 4), 'white', .5);
      o += cut(g, 'M85 87H125V115H85Z');
      o += cut(g, 'M72 85V117M138 85V117') + tiny(g, 72, 123, '칼집') + tiny(g, 138, 123, '칼집');
      o += halfMelon(g, 44, 94, 18) + g.star(166, 90, 4.4, 'gold', .55) + sun(g, 168, 116, 6) + flower(g, 40, 140, 4.4, 'pink', .5) + flower(g, 170, 146, 4.4, 'lav', .5);
      o += lab(g, 105, 177, '네모 창문과 두 칼집은 선생님이 칼로 잘라요');
      // 띠
      o += lab(g, 105, 189, '밀고 당기는 띠 (왼쪽 칼집에 넣어 오른쪽으로 빼요)');
      o += g.P(rect(14, 194, 182, 26, 4), 'white');
      o += g.P(rect(14, 194, 16, 26, 4), 'tan', .6);
      ['첫째 주', '둘째 주', '셋째 주', '넷째 주'].forEach((t, i) => { const x = 30 + i * 40; o += g.L(`M${x} 194V220`, .6) + T4(g, x + 20, 202, t, 3.6) + g.line(x + 4, 213, x + 36, .35, INK); });
      o += g.L('M190 194V220', .6);
      // 조각 (수박 한 입 창문은 팝업 칸 앞 흰 칸과 같은 자리)
      const by = 274;
      o += lab(g, 50, 234, '수박 조각 (튀어나오는 칸 앞에)');
      o += g.P(`M16 ${by}A34 34 0 0 1 84 ${by}Z`, 'rind') + g.P(`M19.5 ${by}A30.5 30.5 0 0 1 80.5 ${by}Z`, 'white', .5) + g.P(`M22 ${by}A28 28 0 0 1 78 ${by}Z`, 'melon', .6);
      [[38, by - 22], [50, by - 24], [62, by - 22]].forEach(([x, y]) => o += g.dot(x, y, .8));
      o += g.door(30, by - 18, 40, 14, '');
      o += lab(g, 50, by + 9, '창문: 선생님이 칼로 세 변을 잘라요');
      o += lab(g, 150, 234, '옆에 세우는 나') + standUp(g, 150, 256, (x, y) => kidRing(g, x, y, 1.3), 28, 14.3, 11.2);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '팝업 카드', '칼집 창문', '밀고 당기는 띠', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '단추·실·리본 같은 재료', '칼(선생님)'],
    steps: ['카드 판, 겉표지, 띠, 조각에 색칠하고 오려요.', '카드 판을 가운데 점선에서 반으로 접고, 접힌 채 굵은 두 선을 잘라 펼친 다음 두 선 사이 칸을 안으로 밀어 넣어 튀어나오게 해요.', '튀어나온 칸 앞 흰 칸에 가장 기대되는 일을 쓰고, 카드 안쪽에 하고 싶은 일, 가고 싶은 곳, 방학 다짐을 써요.', '수박 조각의 한 입 창문은 선생님이 칼로 세 변을 잘라 주면, 흰 칸에 맞춰 튀어나온 칸 앞에 붙여요. 나는 세움 날개를 접어 옆에 세워요.', '겉표지의 창문과 칼집 두 줄은 선생님이 칼로 잘라 줘요. 띠 칸에 주마다 할 일을 쓰고, 왼쪽 칼집으로 넣어 창문 뒤를 지나 오른쪽 칼집으로 빼요.', '겉표지 뒤 네 귀퉁이만 풀칠해 카드 바깥에 붙이고, 띠를 밀고 당겨 봐요.', '겉표지에 단추를 붙이고 실을 감아 카드를 묶고, 리본으로 꾸며요.'],
    tip: '튀어나오는 칸 가운데 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};
M.m7.gx = melon;

/* ═════════ 6월 · 바다 친구 모빌 (S.s6) ═════════ */
const mob = {};
const holeL = (g, x, y, t = '구멍') => hole(g, x, y) + tiny(g, x + 3.6, y + 1, t, 'start');
// 1학년: 큰 고래 한 마리 걸이
mob[1] = {
  act: '큰 고래에 색칠하고 굵은 선을 따라 오려 걸어요',
  pages: [['', g => {
    // 네모 틀 대신 고래 모양을 따라가는 오림 선, 실 구멍은 고래 등 안에 (2026-12-20)
    const ws = 2.62, wx = 92, wy = 48 + 31 * ws;
    let o = g.pc(0, 0, whale(g, wx, wy, ws));
    o += g.P(rect(wx - 26, wy + 2, 56, 14, 5), 'white', .7) + g.T(wx - 22, wy + 11.4, '내 이름', 4.4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(wx - 2, wy + 12, wx + 26, .5, INK);
    o += hole(g, wx + 10, wy - 15 * ws);
    o += g.scis(wx - 26 * ws, wy, 90, 1.2);
    o += lab(g, 105, 192, '꾸미기 조각');
    o += g.pc(0, 0, fish(g, 56, 214, 2.1, 'orange'));
    o += g.pc(1, 0, starfish(g, 154, 216, 25, 'peach'));
    o += g.pc(2, 0, shell(g, 105, 262, 1.45, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기', '실에 걸기'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['큰 고래 그림에 색칠해요.', '고래 둘레 굵은 선을 따라 오려요.', '고래 몸의 이름 칸에 내 이름을 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 고래 그림에 붙여요.', '선생님이 고래 등의 점선 동그라미에 구멍을 뚫어 주면 실을 꿰어 교실에 걸어요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
// 2학년: 바다 판 + 고래·문어·물고기 큰 조각 붙이기
mob[2] = {
  act: '고래, 문어, 물고기를 오려 바다 판에 붙여 걸어요',
  pages: [['', g => {
    // 네모 오림 틀은 빼고, 바다 판 둘레 굵은 선을 바로 오려요. 판은 쪽 높이 가득 (2026-12-20)
    const bx = 14, by = 46, bw = 120, bh = 244;
    let o = g.P(rect(bx, by, bw, bh, 7), 'white', 0);
    o += clip('s2', rect(bx, by, bw, bh, 7), g.P(waveD(bx - 1, bx + bw + 1, 70, 214, 3, 15.25), 'sky', .6) + g.P(rect(bx - 1, 206, bw + 2, 85, 0), 'lemon', .6));
    o += g.P(rect(bx, by, bw, bh, 7), null, 1.6);
    o += hole(g, 74, 56);
    o += place(g, ell(64, 108, 33, 22)) + place(g, ell(44, 172, 23, 14)) + place(g, ell(104, 164, 23, 27));
    o += seaweed(g, 124, 206, .55) + seaweed(g, 26, 206, .45) + bubbles(g, [[112, 96, 2.4], [118, 88, 1.6]]);
    o += g.P(rect(20, 216, 108, 68, 6), 'white', .6) + g.T(74, 229, '바다 친구에게 한마디', 4.8) + lines(g, 26, 122, [244, 258, 272]);
    o += g.scis(bx, 150, 90, 1.1);
    o += g.pc(0, 0, whale(g, 165, 80, .84));
    o += g.pc(1, 0, octo(g, 170, 136, 1.05));
    o += g.pc(2, 0, fish(g, 166, 188, 1.5, 'yellow'));
    o += g.pc(3, 0, starfish(g, 168, 230, 13.5, 'peach'));
    o += g.pc(4, 0, shell(g, 168, 270, .6, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '한마디 쓰기', '실에 걸기'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['바다 판과 조각에 색칠해요.', '바다 판과 조각을 모두 굵은 선을 따라 오려요.', '고래, 문어, 물고기 조각을 점선 자리에 맞춰 붙여요.', '아래 칸에 바다 친구에게 하고 싶은 말을 써요.', '불가사리와 조개를 붙여 꾸미고, 실 구멍에 실을 꿰어 걸어요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};

const scaleStrip = (g, x, y, h, c) => { const n = Math.round(h / 8), r = h / n / 2; let d = `M${x} ${y}H${x + 8}`; for (let k = 0; k < n; k++) d += `A${f(r)} ${f(r)} 0 0 1 ${x + 8} ${f(y + (k + 1) * 2 * r)}`; return g.P(d + `H${x}Z`, c) + g.glue(rect(x, y, 4, h, 1)); };
// 4학년: 비늘 겹치기 물고기, 팔랑 다리 해파리, 들추는 조개 (2쪽)
mob[4] = {
  act: '비늘을 겹쳐 붙이고 조개 덮개를 들추는 모빌이에요',
  pages: [
    ['물고기와 해파리', g => {
      // 위 안내 글은 만드는 방법으로 옮기고, 조각을 세로로 넓게 배치 (2026-12-20)
      let o = '';
      // 큰 물고기 몸
      const fx = 58, fy = 98, fs = 3.4;
      const bodyD = `M${f(fx - 12 * fs)} ${fy}Q${fx} ${f(fy - 11 * fs)} ${f(fx + 10 * fs)} ${fy}Q${fx} ${f(fy + 11 * fs)} ${f(fx - 12 * fs)} ${fy}Z`;
      o += fish(g, fx, fy, fs, 'peach');
      o += clip('s4f', bodyD, place(g, `M58 ${fy - 26}V${fy + 26}M70 ${fy - 26}V${fy + 26}M82 ${fy - 26}V${fy + 26}`));
      [[58, '3'], [70, '2'], [82, '1']].forEach(([x, t]) => o += T4(g, x + 2.6, fy - 5, t, 3.6, { fill: SUB }));
      o += hole(g, 64, fy - 9);
      o += place(g, `M43 ${fy + 14}H56`);
      // 비늘 띠
      o += lab(g, 50, 156, '비늘 띠 3장 (왼쪽 빗금만 풀칠)');
      o += scaleStrip(g, 22, 161, 40, 'orange') + T4(g, 28, 208, '3', 3.8) + scaleStrip(g, 44, 161, 40, 'gold') + T4(g, 50, 208, '2', 3.8) + scaleStrip(g, 66, 161, 32, 'red') + T4(g, 72, 200, '1', 3.8);
      // 지느러미 (한쪽만 붙여 팔랑)
      o += g.glue('M108 172L107 167H93L92 172') + g.P('M92 172H108Q114 186 100 196Q94 186 92 172Z', 'orange', 0) + g.L(openTop('M92 172H108Q114 186 100 196Q94 186 92 172Z')) + dash(g, 'M92 172H108') + lab(g, 101, 205, '지느러미') + lab(g, 101, 211, '(배에 붙여요)');
      // 해파리
      o += g.P(`M124 112Q124 66 160 66Q196 66 196 112Z`, 'lav') + g.face(160, 94, 1.3) + hole(g, 160, 73) + g.P(circ(140, 88, 3), 'white', .5) + g.P(circ(180, 88, 2.2), 'white', .5);
      o += place(g, 'M132 107H188');
      o += lab(g, 158, 128, '해파리 다리 띠 4장') + lab(g, 158, 134, '(머리 뒤 아래에 붙여요)');
      ['pink', 'lav', 'sky', 'mint'].forEach((c, i) => { const x = 132 + i * 15, y0 = 144; let d = `M${x} ${y0}H${x + 7}`; for (let k = 0; k < 5; k++) d += `Q${x + 11} ${y0 + 8 + k * 16} ${x + 7} ${y0 + 16 + k * 16}`; d += `V${y0 + 92}Q${x + 3.5} ${y0 + 98} ${x} ${y0 + 92}V${y0 + 80}`; for (let k = 4; k >= 0; k--) d += `Q${x + 4} ${y0 + 8 + k * 16} ${x} ${y0 + k * 16}`; o += g.glue(`M${x + 7} ${y0}L${x + 6.5} ${y0 - 5.5}H${x + .5}L${x} ${y0}`) + g.P(d + 'Z', c, 0) + g.L(openTop(d + 'Z')) + dash(g, `M${x} ${y0}H${x + 7}`); });
      // 걸이 막대
      o += lab(g, 105, 253, '걸이 막대 (두 장을 겹쳐 붙이면 튼튼해요)');
      const bar = (y, c) => { const w = 15.5, x0 = 19.75, n = 11; let d = `M${x0} ${y}`; for (let k = 0; k < n; k++) d += `Q${f(x0 + k * w + w / 2)} ${y - 5} ${f(x0 + (k + 1) * w)} ${y}`; d += `V${y + 8}`; for (let k = n; k > 0; k--) d += `Q${f(x0 + k * w - w / 2)} ${y + 13} ${f(x0 + (k - 1) * w)} ${y + 8}`; return g.P(d + 'Z', c) + [43, 74, 105, 136, 167].map(x => hole(g, x, y + 4)).join(''); };
      o += bar(263, 'blue') + bar(282, 'navy');
      return o;
    }],
    ['조개와 작은 친구', g => {
      let o = '';
      const sy = 96;
      // 조개 바닥(안쪽)
      o += lab(g, 54, 52, '조개 바닥 (안쪽)');
      o += shellBody(g, 54, sy, 2, 'lpink', { ribs: false }) + g.P(rect(42, sy + 30, 24, 12, 5), 'lpink', .6);
      o += g.P(ell(54, sy - 8, 26, 16), 'cream', .5) + g.P(circ(54, sy + 14, 5), 'white', .6) + g.P(circ(52.5, sy + 12.5, 1.2), 'white', .3);
      o += g.T(54, sy - 13, '바다에게 한마디', 3.6, { font: 'NanumGothic', weight: 800 }) + lines(g, 34, 74, [sy - 5, sy + 2]);
      o += hole(g, 54, sy - 28);
      // 조개 덮개
      o += lab(g, 150, 52, '조개 덮개');
      o += shellBody(g, 150, sy, 2, 'pink', { ribTop: sy - 4 }) + g.glue(`M162 ${sy + 36}V${sy + 39.5}Q162 ${sy + 42} 159.5 ${sy + 42}H140.5Q138 ${sy + 42} 138 ${sy + 39.5}V${sy + 36}`) + dash(g, `M138 ${sy + 36}H162`) + g.face(150, sy - 10, 1.1);
      // 작은 친구 (겹쳐 붙이기)
      o += lab(g, 105, 168, '겹쳐 붙이는 작은 친구 (큰 것부터)');
      o += octo(g, 36, 208, 1.1, 'pink');
      o += g.P(`M66 204Q66 184 84 184Q102 184 102 204Z`, 'red') + g.face(84, 196, .75) + lab(g, 58, 238, '문어 2겹');
      o += fish(g, 132, 200, 1.4, 'mint') + fish(g, 176, 200, .85, 'sky') + lab(g, 152, 222, '물고기 2겹');
      o += crab(g, 38, 262, 1.3) + g.P(ell(78, 266, 8, 5), 'orange', .6) + lab(g, 58, 284, '게 2겹');
      o += starfish(g, 124, 260, 15, 'peach') + starfish(g, 158, 262, 9, 'gold') + lab(g, 141, 284, '불가사리 2겹');
      o += g.P(circ(186, 260, 9), 'white') + g.P(circ(186, 260, 5), 'sky', .5) + lab(g, 186, 276, '거품 2겹');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개', '팔랑 다리'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['모든 조각에 색칠하고 모양을 따라 오려요.', '비늘 띠는 꼬리 쪽 1부터 점선에 맞춰 겹쳐 붙이고, 몸 밖으로 나온 부분은 몸 모양대로 잘라요.', '지느러미는 위 풀칠 칸만 붙여 팔랑이게 하고, 해파리 다리 띠도 위 풀칠 칸만 머리 뒤에 붙여요.', '조개 바닥 안쪽에 바다에게 하고 싶은 말을 쓰고, 조개 덮개는 아래 풀칠 칸만 붙여 들출 수 있게 해요.', '문어, 물고기, 불가사리, 거품, 게는 큰 것부터 겹쳐 붙여요.', '걸이 막대 두 장을 겹쳐 붙이고, 구멍마다 실로 바다 친구를 매달아요.'],
    tip: '풀은 빗금 칸에만 조금 바르면 비늘과 다리가 살랑살랑 움직여요.' }
};

// 5학년: 끼워 세우는 입체 친구 + 고리 해파리 + 십자 걸이 (2쪽)
mob[5] = {
  act: '두 장을 끼우고 둥글게 말아 만드는 입체 바다 친구 모빌이에요',
  pages: [
    ['끼워 만드는 입체 친구', g => {
      // 위 안내 글 대신 조각마다 이름표, 쪽 가득 배치 (2026-12-20)
      let o = lab(g, 66, 50, '고래 두 장') + lab(g, 150, 50, '물고기 두 장');
      const ws = 1.3, w1 = 100, w2 = 166;
      o += whale(g, 66, w1, ws) + cut(g, `M66 ${f(w1 - 20 * ws)}V${w1 - 3}`);
      o += whale(g, 66, w2, ws) + cut(g, `M66 ${f(w2 + 14 * ws)}V${w2 - 3}`) + hole(g, 54, w2 - 17);
      const fs = 2.5, f1 = 96, f2 = 162;
      o += fish(g, 152, f1, fs, 'orange') + cut(g, `M152 ${f(f1 - 5.5 * fs)}V${f1}`);
      o += fish(g, 152, f2, fs, 'orange') + cut(g, `M152 ${f(f2 + 5.5 * fs)}V${f2}`) + hole(g, 152, f2 - 9);
      // 조개 두 장
      const ss = 1.1, sy = 242;
      o += lab(g, 152, 211, '조개 두 장');
      o += shell(g, 128, sy, ss, 'lpink') + cut(g, `M128 ${f(sy - 18 * ss)}V${f(sy + 1.5 * ss)}`);
      o += shell(g, 176, sy, ss, 'lpink') + cut(g, `M176 ${f(sy + 21 * ss)}V${f(sy + 1.5 * ss)}`) + hole(g, 176, sy - 13 * ss);
      // 보기 그림
      o += lab(g, 54, 211, '끼우면 이렇게 돼요') + lab(g, 54, 217, '(보기 그림)');
      o += whale(g, 50, 254, .88) + `<g transform="translate(50 254) scale(.32 1) translate(-50 -254)">` + whale(g, 50, 254, .88, 'sky') + '</g>';
      o += g.L('M50 222V230', .5) + tiny(g, 54, 228, '실', 'start');
      o += lab(g, 105, 284, '굵은 가위집 선도 가위로 잘라 두 장을 십자로 끼워요');
      return o;
    }],
    ['고리 해파리와 십자 걸이', g => {
      let o = lab(g, 94, 50, '몸통 띠 (둥글게 말아 빗금 칸에 붙여요)');
      o += g.P(rect(14, 55, 160, 26, 3), 'lav') + g.glue(rect(162, 55, 12, 26, 2)) + dash(g, 'M162 55V81');
      o += g.face(50, 68, 1.2) + g.face(126, 68, 1.2) + bubbles(g, [[88, 62, 2], [94, 71, 1.4], [150, 64, 1.6]]) + g.star(70, 72, 2.6, 'gold', .5) + g.star(108, 72, 2.6, 'gold', .5);
      // 뚜껑
      o += lab(g, 46, 96, '뚜껑') + lab(g, 46, 102, '(날개를 접어 붙여요)');
      const cx = 46, cy = 140, r = 23.5;
      const P2 = a => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
      let joins = '', rim = '';
      for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, a1 = a - .22, a2 = a + .22; o += `<path d="M${P2(a1)}L${f(cx + (r + 5.5) * Math.cos(a1 + .06))} ${f(cy + (r + 5.5) * Math.sin(a1 + .06))}L${f(cx + (r + 5.5) * Math.cos(a2 - .06))} ${f(cy + (r + 5.5) * Math.sin(a2 - .06))}L${P2(a2)}" fill="url(#hatch)" stroke="${INK}" stroke-width=".6"/>`; joins += `M${P2(a1)}A${r} ${r} 0 0 1 ${P2(a2)}`; rim += `M${P2(a2)}A${r} ${r} 0 0 1 ${P2(a + Math.PI / 5 - .22)}`; }
      o += `<path d="${circ(cx, cy, r)}" fill="${g.fill('lav')}"/>` + g.L(rim) + dash(g, joins) + g.P(circ(cx, cy, 15), 'pink', .5) + hole(g, cx, cy);
      // 다리 띠
      o += lab(g, 137, 96, '꼬불 다리 6장 (연필에 감아요)');
      ['pink', 'lav', 'sky', 'pink', 'lav', 'sky'].forEach((c, i) => { const x = 91 + i * 17; o += g.P(rect(x, 101, 8, 88, 3), c) + g.glue(rect(x, 101, 8, 7, 2)) + [120, 140, 160, 180].map(y => g.L(`M${x + 2} ${y}L${x + 6} ${y + 6}`, .4)).join(''); });
      o += lab(g, 137, 198, '다리는 몸통 안쪽 아래에 붙여요');
      // 십자 걸이
      o += lab(g, 105, 212, '십자 걸이 막대 (가위집끼리 끼워요)');
      o += g.P(rect(20, 217, 170, 14, 4), 'blue') + cut(g, 'M105 217V224');
      o += g.P(rect(20, 238, 170, 14, 4), 'navy') + cut(g, 'M105 252V245');
      [30, 62, 148, 180].forEach(x => o += hole(g, x, 224) + hole(g, x, 245));
      o += lab(g, 105, 264, '가운데 십자로 모인 곳에 실을 묶어 걸어요');
      // 매다는 작은 친구
      o += lab(g, 105, 273, '더 매다는 작은 친구 (구멍에 실을 꿰어요)');
      o += fish(g, 36, 288, .8, 'orange') + hole(g, 37, 287) + octo(g, 82, 290, .42) + hole(g, 82, 281.8) + whale(g, 130, 292, .42) + hole(g, 135, 286.5) + fish(g, 172, 288, .8, 'yellow') + hole(g, 173, 287);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '십자로 끼우기', '둥글게 말기', '입체 모빌'], mats: ['색연필이나 사인펜', '가위', '풀', '실', '연필'],
    steps: ['모든 조각에 색칠하고 굵은 선을 따라 오려요. 가위집 선도 가위로 잘라요.', '고래, 물고기, 조개는 위에서 자른 가위집과 아래에서 자른 가위집을 십자로 맞물려 끼워 입체로 만들어요.', '해파리 몸통 띠를 둥글게 말아 빗금 칸을 붙이고, 뚜껑 날개를 접어 몸통 위 안쪽에 붙여요.', '다리 띠를 연필에 감아 꼬불꼬불하게 만든 다음, 빗금을 몸통 안쪽 아래에 붙여요.', '십자 걸이 막대 두 개를 가위집끼리 끼우고, 구멍마다 실로 입체 친구, 해파리, 작은 친구를 매달아요.'],
    tip: '가위집은 모양 높이의 반까지만 잘라야 끼웠을 때 위아래가 딱 맞아요.' }
};
const armD = (x, y, len, d = 1) => `M${f(x - 5 * d)} ${y}A5 5 0 0 ${d > 0 ? 1 : 0} ${f(x + 5 * d)} ${y}Q${f(x + 6 * d)} ${f(y + len * .35)} ${f(x + d * 7)} ${f(y + len * .6)}Q${f(x + d * 10)} ${f(y + len * .9)} ${f(x + d * 3)} ${f(y + len)}Q${f(x + d * 1)} ${f(y + len * .8)} ${f(x + d * 2)} ${f(y + len * .6)}Q${f(x - 4 * d)} ${f(y + len * .35)} ${f(x - 5 * d)} ${y}Z`;
// 6학년: 할핀으로 움직이는 고래와 문어 + 칼집 창문 + 여러 층 균형 모빌 (2쪽)
mob[6] = {
  act: '할핀으로 움직이고 창문이 열리는 균형 모빌이에요',
  pages: [
    ['움직이는 고래와 문어', g => {
      // 고래 두 장을 왼쪽에 크게 세로로, 꼬리·문어·팔은 오른쪽 줄에 (2026-12-20)
      const ws = 2, k = ws / 1.5;
      const fx = 68, fy = 108, bx = 68, by = 192;
      let o = whaleBody(g, fx, fy, ws) + g.door(fx - 5.3 * ws, fy - 4.7 * ws, 16 * ws, 8 * ws, '') + hole(g, fx + 20.7 * ws, fy - 1.3 * ws) + hole(g, fx, fy - 16 * ws);
      o += lab(g, fx, 144, '고래 앞장 (창문은 선생님이 칼로 잘라요)');
      o += g.P(`M${f(bx - 26 * ws)} ${by}Q${f(bx - 26 * ws)} ${f(by - 20 * ws)} ${bx} ${f(by - 20 * ws)}Q${f(bx + 22 * ws)} ${f(by - 20 * ws)} ${f(bx + 26 * ws)} ${f(by - 3 * ws)}Q${f(bx + 28 * ws)} ${f(by + 6 * ws)} ${f(bx + 22 * ws)} ${f(by + 9 * ws)}Q${f(bx + 14 * ws)} ${f(by + 14 * ws)} ${bx} ${f(by + 14 * ws)}Q${f(bx - 26 * ws)} ${f(by + 14 * ws)} ${f(bx - 26 * ws)} ${by}Z`, 'sky');
      o += g.P(rect(bx - 6 * ws, by - 5.3 * ws, 17.3 * ws, 9.3 * ws, 2), 'white', .5) + g.glue(rect(bx - 22.7 * ws, by - 10.7 * ws, 12 * ws, 10.7 * ws, 3)) + hole(g, bx + 20.7 * ws, by - 1.3 * ws) + hole(g, bx, by - 16 * ws);
      o += lab(g, bx, 228, '고래 뒷장 (꼬리를 끼우고 앞장 뒤에 겹쳐요)');
      o += lab(g, fx, 244, '할핀 자리는 연필 끝으로') + lab(g, fx, 250, '작은 구멍을 내고 꽂아요') + lab(g, fx, 258, '위쪽 동그라미는 실을 꿰는 구멍이에요');
      // 꼬리
      o += `<g transform="translate(140 80) scale(${f(k)}) translate(-28 -166)">` + g.P(`M28 159A7 7 0 0 0 28 173L44 170C50 174 54 184 58 188Q62 176 66 166Q62 156 58 144C54 148 50 158 44 162Z`, 'blue') + hole(g, 28, 166) + '</g>';
      o += lab(g, 164, 120, '고래 꼬리 (두 장 사이에') + lab(g, 164, 126, '넣고 할핀을 꽂아요)');
      // 문어
      const os = 1.15, ox = 164, oy = 172;
      o += octo(g, ox, oy, os, 'pink') + hole(g, ox - 16.4, oy - 11) + hole(g, ox + 16.4, oy - 11) + hole(g, ox, oy - 22.8);
      o += lab(g, ox, 204, '문어 몸 (양옆에 팔을') + lab(g, ox, 210, '할핀으로 달아요)');
      o += g.P(armD(150, 220, 50, -1), 'pink') + hole(g, 150, 220) + g.P(armD(178, 220, 50, 1), 'pink') + hole(g, 178, 220);
      o += lab(g, 164, 280, '문어 팔 두 개');
      return o;
    }],
    ['균형 막대와 매다는 친구', g => {
      let o = lab(g, 105, 50, '큰 막대');
      o += g.P(rect(20, 54, 170, 12, 4), 'blue') + hole(g, 26, 60) + hole(g, 105, 60) + hole(g, 184, 60);
      o += lab(g, 60, 78, '작은 막대 1') + lab(g, 150, 78, '작은 막대 2');
      o += g.P(rect(20, 82, 80, 10, 4), 'navy') + [26, 60, 94].map(x => hole(g, x, 87)).join('');
      o += g.P(rect(110, 82, 80, 10, 4), 'navy') + [116, 150, 184].map(x => hole(g, x, 87)).join('');
      // 보기 그림
      o += lab(g, 105, 106, '이렇게 매달아요 (보기 그림, 노란 점은 비즈)');
      const sl = (d) => `<path d="${d}" stroke="${g.bw ? INK : '#9C8F88'}" stroke-width=".4" fill="none"/>`;
      let pv = sl('M105 120V128') + g.P(rect(55, 128, 100, 4, 1.5), 'blue', .5);
      pv += sl('M58 132V146M152 132V146') + g.P(rect(30, 146, 56, 3.5, 1.2), 'navy', .5) + g.P(rect(124, 146, 56, 3.5, 1.2), 'navy', .5);
      pv += sl('M105 132V170') + sl('M33 149.5V170M58 149.5V178M83 149.5V166M127 149.5V166M152 149.5V178M177 149.5V170');
      pv += whale(g, 105, 182, .38) + fish(g, 33, 175, .45, 'orange') + octo(g, 58, 186, .32) + starfish(g, 83, 171, 5, 'peach') + shell(g, 127, 172, .28, 'lpink') + fish(g, 152, 183, .45, 'yellow') + crab(g, 177, 175, .5);
      [[33, 168], [58, 176], [127, 164], [152, 176]].forEach(([x, y]) => pv += g.dot(x, y, .9, 'gold'));
      o += `<g transform="translate(105 110) scale(1.15) translate(-105 -120)">${pv}</g>`;
      // 매다는 친구
      o += lab(g, 105, 212, '매다는 작은 친구 (구멍에 실을 꿰어요)');
      o += fish(g, 38, 234, 1.4, 'orange') + hole(g, 40, 232.5) + fish(g, 100, 234, 1.4, 'yellow') + hole(g, 102, 232.5) + crab(g, 166, 238, 1.25) + hole(g, 166, 232.5);
      o += starfish(g, 66, 274, 15, 'peach') + hole(g, 66, 269.5) + shell(g, 144, 272, .9, 'lpink') + hole(g, 144, 263);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 움직이기', '칼집 창문', '균형 모빌', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '실·비즈·리본 같은 재료', '칼(선생님)'],
    steps: ['모든 조각에 색칠하고 모양을 따라 오려요.', '고래 앞장의 배 창문은 선생님이 칼로 세 변을 잘라 주면, 뒷장 흰 칸에 뱃속 친구를 그려요.', '고래 꼬리는 앞장과 뒷장 사이에 끼우고 할핀으로 꽂고, 뒷장은 머리 쪽만 풀칠해 그림이 앞을 보게 겹쳐 붙여요.', '문어 팔 두 개도 문어 몸의 할핀 자리에 할핀으로 꽂아 움직이게 해요. 할핀 자리는 연필 끝으로 작은 구멍을 내고, 할핀 다리는 너무 꽉 누르지 않아야 잘 움직여요.', '큰 막대 양 끝 구멍에 작은 막대 두 개를 실로 매달아요.', '작은 막대와 큰 막대 가운데 구멍에 실과 비즈로 바다 친구를 매달아요.', '큰 막대 가운데 구멍에 실을 달아 걸고, 기울면 실 길이를 바꿔 균형을 맞춰요. 리본을 막대에 묶어 꾸며도 좋아요.'],
    tip: '한쪽으로 기울면 가벼운 쪽 친구를 막대 끝으로 옮겨 균형을 맞춰요.' }
};
S.s6.gx = mob;

/* ═════════ 7월 · 여름 방학 그림일기 미니북 (S.s7) ═════════ */
const parasol = (g, x, y, s = 1) => g.L(`M${x} ${f(y - 2 * s)}V${f(y + 26 * s)}`, 1.1 * s) + g.P(`M${f(x - 18 * s)} ${f(y + 2 * s)}Q${f(x - 16 * s)} ${f(y - 14 * s)} ${x} ${f(y - 15 * s)}Q${f(x + 16 * s)} ${f(y - 14 * s)} ${f(x + 18 * s)} ${f(y + 2 * s)}Q${f(x + 12 * s)} ${f(y - 2 * s)} ${f(x + 6 * s)} ${f(y + 2 * s)}Q${x} ${f(y - 2 * s)} ${f(x - 6 * s)} ${f(y + 2 * s)}Q${f(x - 12 * s)} ${f(y - 2 * s)} ${f(x - 18 * s)} ${f(y + 2 * s)}Z`, 'red') + g.P(`M${f(x - 6 * s)} ${f(y + 2 * s)}Q${f(x - 5 * s)} ${f(y - 12 * s)} ${x} ${f(y - 15 * s)}Q${f(x + 5 * s)} ${f(y - 12 * s)} ${f(x + 6 * s)} ${f(y + 2 * s)}Q${x} ${f(y - 2 * s)} ${f(x - 6 * s)} ${f(y + 2 * s)}Z`, 'white', .6);
const castle = (g, x, y, s = 1) => g.P(rpoly([[x - 14 * s, y + 10 * s], [x - 14 * s, y - 4 * s], [x - 9 * s, y - 4 * s], [x - 9 * s, y - 8 * s], [x - 4 * s, y - 8 * s], [x - 4 * s, y - 14 * s], [x + 4 * s, y - 14 * s], [x + 4 * s, y - 8 * s], [x + 9 * s, y - 8 * s], [x + 9 * s, y - 4 * s], [x + 14 * s, y - 4 * s], [x + 14 * s, y + 10 * s]], .8 * s), 'tan') + g.P(rect(x - 3 * s, y + 2 * s, 6 * s, 8 * s, 2.5 * s), 'brown', .5) + g.L(`M${x} ${f(y - 14 * s)}V${f(y - 20 * s)}`, .5) + g.P(`M${x} ${f(y - 20 * s)}L${f(x + 5 * s)} ${f(y - 18.5 * s)}L${x} ${f(y - 17 * s)}Z`, 'red', .4) + g.face(x, y + -3 * s, .45 * s, { cheek: false });
const beach = (g, id, x, y, w, h) => { // 여름 바닷가 그림
  let r = g.P(rect(x, y, w, h, 6), 'sky', 0);
  r += clip(id, rect(x, y, w, h, 6), g.P(waveD(x - 1, x + w + 1, f(y + h * .5), y + h + 1, h * .03, f((w + 2) / 8)), 'blue') + g.P(waveD(x - 1, x + w + 1, f(y + h * .66), y + h + 1, h * .03, f((w + 2) / 7)), 'navy') + g.P(`M${f(x + w * .45)} ${y + h + 1}Q${f(x + w * .62)} ${f(y + h * .62)} ${f(x + w + 1)} ${f(y + h * .68)}V${y + h + 1}Z`, 'lemon'));
  return r + g.P(rect(x, y, w, h, 6), null, 1.6);
};
const date = (g, x, y, size = 3.6) => g.T(x, y, '___월 ___일 ___요일', size, { anchor: 'start', font: 'NanumGothic', weight: 700 });
const weather = (g, x, y) => g.T(x, y, '날씨', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.P(circ(x + 13, y - 1.2, 2), 'gold', .45) + cloud(g, x + 20, y + .6, .3);
const diary = {};
// 1학년: 바닷가 그림 한 장 그림일기
diary[1] = {
  act: '큰 바닷가 그림에 색칠하는 그림일기 한 장이에요',
  pages: [['', g => {
    // 네모 틀 없이 바닷가 그림 둘레 굵은 선을 바로 오려요. 제목과 이름 칸은 그림 안에 (2026-12-20)
    let o = beach(g, 'd1', 14, 46, 182, 196);
    o += g.P(rect(44, 52, 122, 17, 8), 'white', .7) + g.T(105, 64.4, '나의 여름 그림일기', 7.2) + g.star(36, 61, 4, 'gold', .6) + g.star(174, 61, 4, 'gold', .6);
    o += sun(g, 40, 92, 12) + cloud(g, 96, 92, 1.7) + cloud(g, 150, 84, 1.15);
    o += kidRing(g, 62, 158, 1.9) + bubbles(g, [[96, 160, 2.4], [101, 152, 1.6], [30, 188, 2]]);
    o += parasol(g, 160, 140, 1.5) + castle(g, 128, 186, 1.25);
    o += g.P(rect(36, 214, 138, 18, 7), 'white', .7) + g.T(44, 226.4, '내 이름', 5, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(68, 227, 166, .5, INK);
    o += g.scis(14, 150, 90, 1.2);
    o += lab(g, 105, 254, '꾸미기 조각');
    o += g.pc(0, 0, crab(g, 40, 278, 1.45));
    o += g.pc(1, 0, melonWedge(g, 105, 276, 1.05));
    o += g.pc(2, 0, icecream(g, 168, 274, .95, 'pink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 바닷가 그림에 색칠해요.', '바닷가 그림 둘레 굵은 선을 따라 오려요.', '이름 칸에 내 이름을 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 그림에 붙여요.'],
    tip: '튜브를 탄 아이에게 내 얼굴처럼 머리 모양을 그려 주어도 좋아요.' }
};
// 2학년: 반 접는 카드 + 해·튜브 탄 나 큰 조각
diary[2] = {
  act: '반 접는 그림일기 카드에 큰 조각을 붙여요',
  pages: [['', g => {
    // 네모 오림 틀은 빼고, 한 장으로 이어진 카드 둘레를 바로 오려요 (2026-12-20)
    const y0 = 46, ch = 164;
    let o = `<path d="${rect(14, y0, 91, ch, 0)}" fill="${g.fill('lemon')}"/>`;
    o += clip('d2', rect(14, y0, 182, ch, 7), `<path d="${rect(105, y0, 91, ch, 0)}" fill="${g.fill('sky')}"/>` + g.P(waveD(104, 197, y0 + 134, y0 + ch + 1, 3, 15.5), 'blue'));
    o += g.P(rect(14, y0, 182, ch, 7), null, 1.6) + dash(g, `M105 ${y0}V${y0 + ch}`);
    // 뒤표지 (왼쪽)
    o += date(g, 20, y0 + 10, 3.9);
    o += g.P(rect(21, y0 + 16, 77, 70, 4), 'white', .5);
    o += lines(g, 22, 97, [y0 + 102, y0 + 118, y0 + 134, y0 + 150]);
    // 앞표지 (오른쪽)
    o += g.P(rect(113, y0 + 7, 75, 28, 7), 'white', .6) + g.T(150.5, y0 + 18.5, '나의 여름', 6) + g.T(150.5, y0 + 29.5, '그림일기', 6);
    o += place(g, circ(130, y0 + 62, 18)) + place(g, ell(168, y0 + 82, 22, 30));
    o += g.P(rect(113, y0 + 140, 75, 16, 6), 'white', .6) + g.T(118, y0 + 150.6, '이름', 4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(132, y0 + 151, 183, .4, INK);
    o += g.scis(14, 128, 90, 1.1);
    o += lab(g, 64, 222, '큰 조각') + lab(g, 158, 222, '꾸미기 조각');
    o += g.pc(0, 0, sun(g, 32, 250, 13));
    o += g.pc(1, 0, kidRing(g, 88, 256, 2.05));
    o += g.pc(2, 0, melonWedge(g, 137, 243, .9));
    o += g.pc(3, 0, crab(g, 180, 247, 1.0));
    o += g.pc(4, 0, starfish(g, 137, 279, 12.5, 'peach'));
    o += g.pc(5, 0, shell(g, 180, 277, .66, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '반 접기', '그림일기 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드와 조각에 색칠해요.', '카드와 조각을 모두 굵은 선을 따라 오려요.', '카드를 가운데 점선에서 반으로 접어요.', '해와 튜브 탄 나 조각을 앞표지 점선 자리에 맞춰 붙이고, 이름을 써요.', '뒤표지 그림 칸에 방학에 한 일을 그리고, 날짜와 일기를 써요.', '꾸미기 조각으로 카드를 꾸며요.'],
    tip: '튜브 탄 나 조각에 내 얼굴을 그려 넣으면 더 좋아요.' }
};

// 4학년: 들추는 덮개 그림일기 + 티켓 주머니 + 겹친 해 (2쪽)
const SPH = 118; // 펼친 속지·표지 높이 (2026-12-20 쪽 가득)
const spread = (g, y0, kind) => { // 펼친 두 쪽 (왼쪽 그림 칸에 덮개)
  let o = g.P(rect(14, y0, 182, SPH, 5), 'white') + dash(g, `M105 ${y0}V${y0 + SPH}`);
  o += date(g, 20, y0 + 8, 3.6) + g.P(rect(22, y0 + 21, 76, 44, 3), 'lemon', .5);
  o += place(g, curtainD(19, y0 + 15.5, 82, 56));
  o += g.T(22, y0 + 88, '그림 제목', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(42, y0 + 89, 96, .4) + g.line(22, y0 + 102, 96, .4);
  o += weather(g, 112, y0 + 10) + g.T(150, y0 + 24, '오늘 있었던 일', 4.6) + lines(g, 112, 188, [y0 + 37, y0 + 49, y0 + 61, y0 + 73, y0 + 85, y0 + 97]);
  return o;
};
diary[4] = {
  act: '덮개를 들추면 그림이 나오는 그림일기예요',
  pages: [
    ['속지 두 장', g => {
      // 속지를 쪽 높이에 맞춰 키우고 위 안내 글은 만드는 방법으로 옮겼어요 (2026-12-20)
      let o = spread(g, 46, 'c') + spread(g, 172, 'w');
      o += tiny(g, 192, 46 + SPH - 4, '1, 2쪽', 'end') + tiny(g, 192, 172 + SPH - 4, '3, 4쪽', 'end');
      return o;
    }],
    ['표지와 덮개', g => {
      const y0 = 46;
      let o = g.P(rect(14, y0, 182, SPH, 5), 'mint') + dash(g, `M105 ${y0}V${y0 + SPH}`);
      o += place(g, rect(28, y0 + 30, 64, 24, 2));
      o += g.T(60, y0 + 86, '이 책을 만든 사람', 4, { font: 'NanumGothic', weight: 800 }) + g.line(28, y0 + 100, 92, .4, INK);
      o += g.P(rect(114, y0 + 8, 74, 26, 7), 'white', .6) + g.T(151, y0 + 19, '나의 여름', 5.6) + g.T(151, y0 + 29.5, '그림일기', 5.6);
      o += place(g, circ(132, y0 + 66, 16)) + whale(g, 170, y0 + 74, .44) + fish(g, 166, y0 + 98, .55, 'orange');
      // 덮개
      const cy = 182;
      o += lab(g, 56, cy - 10, '구름 덮개 (1쪽)') + lab(g, 150, cy - 10, '파도 덮개 (3쪽)');
      o += g.glue(`M92 ${cy}L91 ${cy - 5.5}H21L20 ${cy}`) + g.P(curtainD(16, cy, 80, 54), 'white', 0) + g.L(openTop(curtainD(16, cy, 80, 54))) + dash(g, `M20 ${cy}H92`) + g.face(56, cy + 26, 1.3);
      o += g.glue(`M186 ${cy}L185 ${cy - 5.5}H115L114 ${cy}`) + g.P(curtainD(110, cy, 80, 54), 'blue', 0) + g.P(waveD(114, 186, cy + 18, cy + 24, 2.5, 12), 'navy', .5) + fish(g, 146, cy + 37, .8, 'orange') + g.T(150, cy + 11, '무엇을 했을까요?', 3.8, { font: 'NanumGothic', weight: 800 }) + g.L(openTop(curtainD(110, cy, 80, 54))) + dash(g, `M114 ${cy}H186`);
      // 주머니
      const py = 256;
      o += lab(g, 60, py - 6, '티켓 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[28, py], [28, py + 24], [22, py + 21], [22, py + 3]], 'glue') + H.flap(g, [[92, py + 24], [92, py], [98, py + 3], [98, py + 21]], 'glue') + H.flap(g, [[28, py + 24], [92, py + 24], [88, py + 30], [32, py + 30]], 'glue');
      o += g.P(rect(28, py, 64, 24, 0), 'lemon', 0) + g.L(`M28 ${py}H92`, .85) + dash(g, `M28 ${py}V${py + 24}H92V${py}`) + T4(g, 60, py + 14, '기념 티켓', 4.4);
      // 티켓
      o += lab(g, 129, py - 6, '티켓 2장');
      ['pink', 'sky'].forEach((c, i) => { const x = 105 + i * 26; o += g.P(rect(x, py, 22, 32, 3), c) + g.L(`M${x} ${py + 7}H${x + 22}`, .4) + g.T(x + 11, py + 5.6, '티켓', 3.4, { font: 'NanumGothic', weight: 800 }) + lines(g, x + 3, x + 19, [py + 17, py + 25]); });
      // 해 2겹 (오릴 수 있는 뾰족 해)
      o += lab(g, 178, py - 6, '해 2겹');
      o += g.P(rpoly(starPts(172, py + 14, 13, 9.5, 12), 1), 'gold') + g.face(172, py + 14, .8) + g.P(circ(193, py + 26, 5), 'orange') + g.face(193, py + 26, .5);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러'],
    steps: ['속지, 표지, 덮개, 주머니, 티켓, 해에 색칠하고 모양을 따라 오려요.', '속지 그림 칸에 방학에 한 일을 그리고, 오른쪽 쪽에 날짜와 그날의 일을 써요.', '구름 덮개와 파도 덮개는 위 풀칠 날개만 그림 칸 위쪽에 붙여 들출 수 있게 해요.', '뒤표지 점선 자리에 티켓 주머니를 양옆과 아래 날개만 붙이고, 티켓에 기억에 남는 곳을 써서 꽂아요.', '해 두 겹을 큰 것부터 앞표지 동그라미 자리에 겹쳐 붙여요.', '속지 두 장을 반 접어 겹치고 표지로 감싸, 가운데 접는 선을 스테이플러로 찍어 묶어요.'],
    tip: '덮개 위에 물음을 써 두면 친구가 들춰 보며 맞혀 볼 수 있어요.' }
};
// 5학년: 펼치면 튀어나오는 팝업 그림일기 (2쪽)
diary[5] = {
  act: '펼치면 바닷가가 튀어나오는 팝업 그림일기예요',
  pages: [
    ['팝업 일기 판', g => {
      // 일기 판을 쪽 높이 가득, 그림 위 안내 글은 뺐어요(만드는 방법에 있어요) (2026-12-20)
      let o = g.P(rect(14, 46, 182, 244, 6), 'sky') + g.P(rect(20, 52, 170, 232, 4), 'white', .5);
      const tab = (y1, y2, d, c) => `<path d="M${105 - d} ${y1}H${105 + d}V${y2}H${105 - d}Z" fill="${g.fill(c)}"/>` + cut(g, `M${105 - d} ${y1}H${105 + d}M${105 - d} ${y2}H${105 + d}`) + dash(g, `M${105 - d} ${y1}V${y2}M${105 + d} ${y1}V${y2}`) + valley(g, `M105 ${y1}V${y2}`);
      o += dash(g, 'M105 46V96M105 124V168M105 214V290');
      o += tab(96, 124, 12, 'lemon') + tab(168, 214, 18, 'mint');
      // 왼쪽 쪽
      o += g.T(55, 66, '나의 여름 그림일기', 5) + date(g, 24, 80, 3.6) + weather(g, 24, 92);
      o += lines(g, 26, 84, [106, 118, 130, 142, 154, 166, 178, 190, 202, 214, 226, 238]);
      o += g.P(rect(26, 248, 58, 32, 4), 'white', .5) + g.T(30, 258, '이름', 3.8, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(30, 272, 80, .4, INK);
      // 오른쪽 쪽
      o += g.T(157, 66, '오늘의 바닷가', 5);
      o += lines(g, 128, 186, [80, 92, 104, 116, 128, 140, 152, 164, 176, 188, 200, 212]);
      o += g.P(rect(126, 226, 62, 54, 4), 'lemon', .5) + place(g, 'M134 262H180');
      return o;
    }],
    ['튀어나오고 세우는 조각', g => {
      let o = lab(g, 56, 50, '해와 구름 (위 칸에 붙여요)');
      o += g.P(rect(20, 55, 72, 42, 6), 'sky') + sun(g, 38, 76, 8.5) + cloud(g, 70, 80, 1.25);
      o += lab(g, 150, 50, '튜브 탄 나 (아래 칸에 붙여요)');
      o += g.P(rect(112, 55, 76, 62, 6), 'blue') + clip('d5k', rect(112, 55, 76, 62, 6), g.P(waveD(111, 189, 95, 118, 3, 13), 'navy', .6)) + g.P(rect(112, 55, 76, 62, 6), null) + kidRing(g, 150, 86, 1.85);
      o += lab(g, 105, 132, '세우는 조각 (세움 날개를 접어 오른쪽 아래 칸에 붙여요)');
      const su = standUp(g, 40, 172, (x, y) => parasol(g, x, y - 6, .95) + g.P(rect(x - 2, y - 5.5, 4, 22.5, 1), 'white', .6), 26, 15, 2) + standUp(g, 84, 174, (x, y) => castle(g, x, y - 2, 1), 32, 6, 14) + standUp(g, 126, 176, (x, y) => crab(g, x, y + 4, 1.1), 26, 11, 8.7) + standUp(g, 168, 176, (x, y) => starfish(g, x, y + 2, 12, 'peach'), 26, 7.8, 6.1);
      o += `<g transform="translate(105 142) scale(1.15) translate(-105 -150)">${su}</g>`;
      o += lab(g, 105, 214, '용수철 띠 (점선을 번갈아 접어 조각 뒤에 붙이면 톡 튀어나와요)');
      const spring = (x, y, w) => { let r = g.P(rect(x, y, w, 11, 1.5), 'lemon'); const st = w / 6; for (let k = 1; k < 6; k++) r += dash(g, `M${f(x + k * st)} ${y}V${y + 11}`); return r + g.glue(rect(x, y, st, 11, 1.5)) + g.glue(rect(x + w - st, y, st, 11, 1.5)); };
      o += spring(18, 219, 82) + spring(110, 219, 82);
      o += lab(g, 105, 246, '꾸미기 조각') + fish(g, 34, 266, 1.05, 'orange') + melonWedge(g, 74, 266, 1.05) + icecream(g, 108, 262, .9, 'pink') + shell(g, 142, 266, .62, 'lpink') + ring(g, 178, 266, 11, 'pink');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '팝업', '세우기', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['일기 판과 조각에 색칠하고 굵은 선을 따라 오려요.', '일기 판을 가운데 점선에서 반으로 접고, 접힌 채로 굵은 가위집 네 줄을 잘라요.', '펼쳐서 가위집 사이 두 칸을 안쪽으로 밀어 넣어 튀어나오는 칸을 만들어요.', '위 칸에는 해와 구름을, 아래 칸에는 튜브 탄 나를 붙여요.', '파라솔, 모래성, 게, 불가사리는 세움 날개를 접어 오른쪽 아래 칸에 세워 붙이고, 꾸미기 조각은 용수철 띠로 붙여요.', '날짜와 날씨를 쓰고 양쪽 줄에 그날 있었던 일을 써요.'],
    tip: '튀어나오는 칸 가운데 빨간 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};

// 6학년: 병풍처럼 접는 아코디언 일기 + 얼굴 창문 + 날씨 띠 + 리본 (2쪽)
diary[6] = {
  act: '병풍처럼 펼치는 일기책에 창문과 날씨 띠를 달아요',
  pages: [
    ['병풍 속지 두 띠', g => {
      // 칸을 쪽 높이에 맞춰 키우고 위 안내 글은 만드는 방법으로 옮겼어요 (2026-12-20)
      const CH = 112;
      const strip = (y0, n0, tab) => {
        let r = '';
        for (let i = 0; i < 3; i++) {
          const x = 16 + i * 56, k = n0 + i;
          r += g.P(rect(x, y0, 56, CH, 0), 'white', 0);
          r += g.T(x + 4, y0 + 8, '___월 ___일', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.P(circ(x + 41, y0 + 6.6, 2), 'gold', .4) + cloud(g, x + 47.5, y0 + 8.4, .28);
          r += g.P(rect(x + 4, y0 + 12, 48, 50, 3), 'lemon', .5);
          r += lines(g, x + 5, x + 51, [y0 + 72, y0 + 82, y0 + 92]) + g.line(x + 5, y0 + 102, x + 44, .35) + T4(g, x + 50, y0 + 104, `${k}`, 3.6, { fill: SUB });
        }
        r += tab ? g.L(`M184 ${y0 + 4}V${y0}H16V${y0 + CH}H184V${y0 + CH - 4}`, 1.05) : g.L(`M16 ${y0}H184V${y0 + CH}H16Z`, 1.05);
        if (tab) r += `<path d="M184 ${y0 + 4}H194V${y0 + CH - 4}H184" fill="url(#hatch)" stroke="${INK}" stroke-width=".8"/>`;
        [72, 128].forEach((x, i) => r += (i + n0) % 2 ? dash(g, `M${x} ${y0}V${y0 + CH}`) : valley(g, `M${x} ${y0}V${y0 + CH}`));
        if (tab) r += dash(g, `M184 ${y0 + 4}V${y0 + CH - 4}`);
        return r;
      };
      let o = lab(g, 105, 50, '첫째 띠 (풀칠 날개를 4번 칸 뒤에 붙여요)') + strip(54, 1, true);
      o += lab(g, 100, 176, '둘째 띠') + strip(180, 4, false);
      return o;
    }],
    ['표지와 날씨 띠', g => {
      // 표지 크기를 속지 칸(56×112)에 맞춰 62×118로 (2026-12-20)
      let o = lab(g, 47, 48, '앞표지') + lab(g, 47, 54, '(1번 칸 뒤에 붙여요)');
      o += g.P(rect(16, 58, 62, 118, 5), 'mint') + g.P(rect(20, 62, 54, 110, 3), 'lemon', .5);
      o += g.T(47, 74, '나의 여름', 5.2) + g.T(47, 83.5, '병풍 일기', 5.2);
      o += g.door(33, 92, 28, 24, '');
      o += g.P(rect(29, 132, 36, 22, 3), 'white', .5) + cut(g, 'M33 136H61V150H33Z') + cut(g, 'M25 134V152M69 134V152');
      o += g.star(30, 164, 3, 'gold', .5) + g.star(64, 165, 2.6, 'gold', .5) + g.heart(47, 166, .5, 'pink', .5);
      // 뒤표지
      o += lab(g, 117, 48, '뒤표지') + lab(g, 117, 54, '(6번 칸 뒤에 붙여요)');
      o += g.P(rect(86, 58, 62, 118, 5), 'mint') + g.P(rect(90, 62, 54, 110, 3), 'lemon', .5);
      o += g.T(117, 78, '이 책을 만든', 4) + g.T(117, 87, '사람', 4) + g.line(96, 102, 138, .4, INK);
      o += sun(g, 104, 150, 6) + fish(g, 129, 154, .62, 'orange');
      // 얼굴 카드
      o += lab(g, 174, 48, '얼굴 카드') + lab(g, 174, 54, '(창문 뒤에)');
      o += g.P(rect(158, 58, 32, 28, 3), 'white') + g.P(circ(174, 73, 9), 'peach', .5);
      o += lab(g, 174, 100, '창문·날씨 창·') + lab(g, 174, 106, '칼집 두 줄은') + lab(g, 174, 112, '선생님이') + lab(g, 174, 118, '칼로 잘라요');
      // 날씨 띠
      o += lab(g, 84, 190, '날씨 띠 (칼집에 끼워 밀고 당겨요)');
      o += g.P(rect(16, 195, 136, 14, 3), 'white');
      o += g.P(rect(16, 195, 12, 14, 3), 'tan', .6) + g.P(rect(140, 195, 12, 14, 3), 'tan', .6);
      const icons = [(x, y) => g.P(circ(x - 6, y, 3.6), 'gold', .5) + g.face(x - 6, y, .35), (x, y) => cloud(g, x - 5, y + 1.6, .4), (x, y) => g.P(`M${x - 7} ${y - 3}Q${x - 5} ${y + 1} ${x - 7} ${y + 2}Q${x - 9} ${y + 1} ${x - 7} ${y - 3}Z`, 'blue', .4) + g.P(`M${x - 3} ${y - 1}Q${x - 1} ${y + 3} ${x - 3} ${y + 4}Q${x - 5} ${y + 3} ${x - 3} ${y - 1}Z`, 'blue', .4), (x, y) => H.rainbow(g, x - 5, y + 3, .23)];
      ['맑음', '흐림', '비', '무지개'].forEach((t, i) => { const x = 28 + i * 28; o += g.L(`M${x} 195V209`, .5) + icons[i](x + 13, 201) + T4(g, x + 21.5, 203.6, t, 3.4); });
      o += g.L('M140 195V209', .5);
      // 꾸미기 조각
      o += lab(g, 177, 190, '꾸미기 조각') + crab(g, 167, 205, .62) + starfish(g, 190, 204, 6.5, 'peach');
      o += lab(g, 100, 228, '책을 묶으면 이렇게 돼요 (보기 그림)');
      // 보기 그림: 병풍
      const zx = [40, 60, 80, 100, 120, 140, 160];
      let zz = '';
      for (let i = 0; i < 6; i++) { const x1 = zx[i], x2 = zx[i + 1], up = i % 2 === 0; zz += g.P(`M${x1} ${up ? 236 : 244}L${x2} ${up ? 244 : 236}L${x2} ${up ? 280 : 288}L${x1} ${up ? 272 : 280}Z`, i % 2 ? 'white' : 'lemon', .5); }
      o += zz + g.P('M28 240L40 236V272L28 276Z', 'mint', .5) + g.P('M160 236L172 240V276L160 272Z', 'mint', .5);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '병풍 접기', '칼집 창문', '밀고 당기는 띠', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '리본·털실·스티커 같은 재료', '칼(선생님)'],
    steps: ['속지 두 띠, 표지 두 장, 얼굴 카드, 날씨 띠, 조각에 색칠하고 오려요.', '첫째 띠의 풀칠 날개를 둘째 띠 4번 칸 뒤에 붙여 길게 잇고, 점선을 번갈아 앞뒤로 접어 병풍처럼 만들어요.', '칸마다 날짜와 날씨를 쓰고 그림을 그린 다음 그날의 일을 써요.', '앞표지의 창문, 날씨 창, 칼집 두 줄은 선생님이 칼로 잘라 줘요.', '얼굴 카드를 창문 뒤에 붙이고, 날씨 띠를 왼쪽 칼집으로 넣어 날씨 창 뒤를 지나 오른쪽 칼집으로 빼요.', '앞표지는 1번 칸 뒤에, 뒤표지는 6번 칸 뒤에 위아래 가장자리만 풀칠해 붙여요. 날씨 띠가 지나가는 가운데는 풀칠하지 않아요.', '뒤표지에 리본을 붙여 책을 감아 묶고, 털실과 스티커로 표지를 꾸며요.'],
    tip: '병풍 칸은 한 장씩 넘기지 말고 길게 쭉 펼쳐 세워 두면 전시하기 좋아요.' }
};
S.s7.gx = diary;
module.exports = {};
