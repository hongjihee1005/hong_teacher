// 6·7월 네 도안: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD, lab } = M._h;
const H = S._h;
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, 2.8, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
const cut = (g, d) => g.L(d, 1.5);
const valley = (g, d) => `<path d="${d}" stroke="${g.bw ? INK : '#D9534F'}" stroke-width=".6" stroke-dasharray="1 1.4 .2 1.4" fill="none"/>`;
const write = (g, x, y, t, x2, size = 3.4, gap = 8) => g.T(x, y, t, size, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
const lines = (g, x1, x2, ys) => ys.map(y => g.line(x1, y, x2, .35)).join('');
let clipN = 0;
const clip = (id0, d, inner) => { const id = `hjc${id0}_${++clipN}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
const T4 = (g, x, y, t, s = 4.2, o = {}) => g.T(x, y, t, s, Object.assign({ font: 'NanumGothic', weight: 800 }, o));

// sets.js에서 복사한 바다 친구
const fish = (g, x, y, s = 1, c = 'orange') => g.P(`M${f(x - 12 * s)} ${y}Q${x} ${f(y - 11 * s)} ${f(x + 10 * s)} ${y}Q${x} ${f(y + 11 * s)} ${f(x - 12 * s)} ${y}Z`, c) + g.P(`M${f(x + 9 * s)} ${y}L${f(x + 17 * s)} ${f(y - 7 * s)}L${f(x + 17 * s)} ${f(y + 7 * s)}Z`, c) + g.dot(x - 5.5 * s, y - 1.5 * s, .9 * s) + (g.bw ? '' : `<ellipse cx="${f(x - 3 * s)}" cy="${f(y + 2 * s)}" rx="${f(1.3 * s)}" ry="${f(.8 * s)}" fill="#FF9F9F"/>`);
const whale = (g, x, y, s = 1, c = 'blue') => g.P(`M${f(x - 26 * s)} ${f(y)}Q${f(x - 26 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)}Q${f(x + 22 * s)} ${f(y - 20 * s)} ${f(x + 24 * s)} ${f(y - 2 * s)}L${f(x + 34 * s)} ${f(y - 14 * s)}Q${f(x + 38 * s)} ${f(y - 4 * s)} ${f(x + 30 * s)} ${f(y + 4 * s)}Q${f(x + 24 * s)} ${f(y + 14 * s)} ${f(x)} ${f(y + 14 * s)}Q${f(x - 26 * s)} ${f(y + 14 * s)} ${f(x - 26 * s)} ${f(y)}Z`, c) + g.P(`M${f(x - 22 * s)} ${f(y + 4 * s)}Q${f(x)} ${f(y + 12 * s)} ${f(x + 22 * s)} ${f(y + 2 * s)}Q${f(x + 18 * s)} ${f(y + 13 * s)} ${f(x)} ${f(y + 13 * s)}Q${f(x - 20 * s)} ${f(y + 13 * s)} ${f(x - 22 * s)} ${f(y + 4 * s)}Z`, 'sky', .6) + g.face(x - 12 * s, y - 4 * s, .9 * s) + g.L(`M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x - 13 * s)} ${f(y - 31 * s)}M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 3 * s)} ${f(y - 30 * s)} ${f(x + 2 * s)} ${f(y - 31 * s)}`, .7, 'blue');
// 고래 몸통만 (꼬리 따로 움직이는 6학년용)
const whaleBody = (g, x, y, s = 1, c = 'blue') => g.P(`M${f(x - 26 * s)} ${f(y)}Q${f(x - 26 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)}Q${f(x + 22 * s)} ${f(y - 20 * s)} ${f(x + 26 * s)} ${f(y - 3 * s)}Q${f(x + 28 * s)} ${f(y + 6 * s)} ${f(x + 22 * s)} ${f(y + 9 * s)}Q${f(x + 14 * s)} ${f(y + 14 * s)} ${f(x)} ${f(y + 14 * s)}Q${f(x - 26 * s)} ${f(y + 14 * s)} ${f(x - 26 * s)} ${f(y)}Z`, c) + g.P(`M${f(x - 22 * s)} ${f(y + 4 * s)}Q${f(x)} ${f(y + 12 * s)} ${f(x + 20 * s)} ${f(y + 4 * s)}Q${f(x + 16 * s)} ${f(y + 13 * s)} ${f(x)} ${f(y + 13 * s)}Q${f(x - 20 * s)} ${f(y + 13 * s)} ${f(x - 22 * s)} ${f(y + 4 * s)}Z`, 'sky', .6) + g.face(x - 12 * s, y - 4 * s, .9 * s) + g.L(`M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x - 13 * s)} ${f(y - 31 * s)}M${f(x - 6 * s)} ${f(y - 22 * s)}Q${f(x - 3 * s)} ${f(y - 30 * s)} ${f(x + 2 * s)} ${f(y - 31 * s)}`, .7, 'blue');
const octo = (g, x, y, s = 1, c = 'pink') => { let o = ''; for (let k = 0; k < 5; k++) { const lx = x - 16 * s + k * 8 * s; o += g.P(`M${f(lx - 3.5 * s)} ${f(y)}Q${f(lx - 4 * s)} ${f(y + 16 * s)} ${f(lx + (k % 2 ? 4 : -4) * s)} ${f(y + 20 * s)}Q${f(lx + 4 * s)} ${f(y + 14 * s)} ${f(lx + 3.5 * s)} ${f(y)}Z`, c, .7); } return o + g.P(`M${f(x - 20 * s)} ${f(y + 2 * s)}Q${f(x - 22 * s)} ${f(y - 26 * s)} ${x} ${f(y - 26 * s)}Q${f(x + 22 * s)} ${f(y - 26 * s)} ${f(x + 20 * s)} ${f(y + 2 * s)}Z`, c) + g.face(x, y - 9 * s, 1.1 * s); };
const starfish = (g, x, y, R, c = 'peach') => g.P(rpoly(starPts(x, y, R, R * .45), R * .15), c) + g.face(x, y + R * .05, R / 20);
const shell = (g, x, y, s = 1, c = 'lpink') => g.P(`M${f(x - 6 * s)} ${f(y + 18 * s)}L${f(x - 20 * s)} ${f(y - 2 * s)}Q${f(x - 18 * s)} ${f(y - 18 * s)} ${x} ${f(y - 18 * s)}Q${f(x + 18 * s)} ${f(y - 18 * s)} ${f(x + 20 * s)} ${f(y - 2 * s)}L${f(x + 6 * s)} ${f(y + 18 * s)}Z`, c) + g.L(`M${x} ${f(y + 18 * s)}L${f(x - 8 * s)} ${f(y - 14 * s)}M${x} ${f(y + 18 * s)}V${f(y - 17 * s)}M${x} ${f(y + 18 * s)}L${f(x + 8 * s)} ${f(y - 14 * s)}`, .5) + g.P(rect(x - 6 * s, y + 15 * s, 12 * s, 6 * s, 2.5 * s), c, .6);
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
  r += clip(id, circ(cx, cy, R), g.P(waveD(cx - R - 8, cx + R + 8, f(y1), cy + R + 2, R * .08, R * .26), 'blue') + g.P(waveD(cx - R - 16, cx + R + 8, f(y2), cy + R + 2, R * .08, R * .26), 'navy'));
  r += g.P(circ(cx, cy, R), null) + g.P(circ(cx, cy, R - 4), null, .45);
  if (o.sun !== false) r += sun(g, cx - R * .35, cy - R * .38, R * .22);
  if (o.cloud !== false) r += cloud(g, cx + R * .35, cy - R * .4, R / 30);
  if (o.fish !== false) r += fish(g, cx + R * .28, cy + R * .4, R / 34, 'orange');
  return r;
};
const fan = {};
// 1학년: 큰 네모 부채 그림 하나 + 손잡이 띠
fan[1] = {
  act: '큰 네모 부채에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 84, 62, '부채 둘레 네모 선을 따라 오려요');
    o += box(g, 16, 66, 136, 162);
    const fx = 22, fy = 72, fw = 124, fh = 150;
    o += g.P(rect(fx, fy, fw, fh, 14), 'sky', 0);
    o += clip('f1', rect(fx, fy, fw, fh, 14), g.P(waveD(fx - 4, fx + fw + 4, 170, fy + fh + 2, 5, 18), 'blue') + g.P(waveD(fx - 12, fx + fw + 4, 190, fy + fh + 2, 5, 18), 'navy'));
    o += g.P(rect(fx, fy, fw, fh, 14), null);
    o += sun(g, 58, 110, 19) + cloud(g, 116, 104, 1.6);
    o += fish(g, 98, 182, 1.7, 'orange') + g.P(circ(124, 164, 2.4), 'white', .5) + g.P(circ(130, 156, 1.7), 'white', .5);
    o += g.scis(16, 140, 90, 1.2);
    // 손잡이 띠
    o += lab(g, 84, 238, '손잡이 띠: 풀칠 칸을 부채 뒤에 붙여요');
    o += box(g, 16, 242, 136, 30);
    o += g.P(rect(22, 248, 124, 18, 6), 'brown');
    o += g.P(rect(60, 250.5, 82, 13, 4), 'cream', .6) + g.T(66, 259, '내 이름', 4.4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(86, 260, 138, .5, INK);
    o += g.glue(rect(24, 250, 30, 14, 4), 39, 256.5);
    o += lab(g, 176, 70, '꾸미기 조각');
    o += g.pc(0, [157, 76, 38, 40], halfMelon(g, 176, 88, 15, { face: true }));
    o += g.pc(1, [157, 124, 38, 52], icecream(g, 176, 145, 1.2, 'pink'));
    o += g.pc(2, [157, 184, 38, 40], ring(g, 176, 204, 14, 'pink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 부채 그림과 손잡이 띠에 색칠해요.', '부채와 손잡이 띠를 네모 선을 따라 오려요.', '손잡이 띠에 내 이름을 써요.', '손잡이 띠의 풀칠 칸을 부채 뒤 아래쪽에 붙여요.', '꾸미기 조각 세 개를 네모 선대로 오려 부채에 붙여요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
// 2학년: 둥근 바탕 부채 + 해·고래·손잡이 큰 조각
fan[2] = {
  act: '해와 고래 조각을 따로 오려 부채에 붙여요',
  pages: [['', g => {
    let o = lab(g, 76, 62, '네모 선대로 오려 큰 조각을 점선 자리에 붙여요', 3.3);
    o += box(g, 14, 66, 124, 124);
    o += fanSea(g, 'f2', 76, 128, 56, { sun: false, fish: false });
    o += dash(g, circ(50, 106, 21)) + tiny(g, 50, 107.5, '해 붙이는 곳');
    o += dash(g, ell(88, 154, 28, 14)) + tiny(g, 88, 155.5, '고래 붙이는 곳');
    o += g.scis(14, 150, 90, 1.1);
    // 손잡이와 쪽지
    o += box(g, 14, 196, 124, 26);
    o += g.P(rect(20, 201, 112, 16, 6), 'brown') + g.glue(rect(22, 203, 26, 12, 4), 35, 209) + g.P(rect(54, 203, 74, 12, 4), 'cream', .6) + g.T(58, 211, '내 이름', 4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(76, 212, 124, .5, INK);
    o += tiny(g, 76, 228, '손잡이 띠: 풀칠 칸을 부채 뒤에 붙여요');
    o += box(g, 14, 232, 124, 46);
    o += g.P(rect(20, 237, 112, 36, 6), 'lemon') + g.T(76, 246, '여름에 하고 싶은 일', 4.4, { font: 'NanumGothic', weight: 800 }) + lines(g, 26, 126, [257, 268]);
    o += tiny(g, 76, 282, '쪽지: 부채 뒤에 붙여요');
    // 오른쪽 큰 조각
    o += lab(g, 168, 62, '큰 조각');
    o += g.pc(0, [142, 66, 56, 56], sun(g, 170, 94, 15));
    o += g.pc(1, [142, 126, 56, 44], whale(g, 166, 152, .72));
    o += lab(g, 170, 178, '꾸미기 조각', 3.2);
    o += g.pc(2, [142, 182, 56, 44], halfMelon(g, 170, 192, 20));
    o += g.pc(3, [142, 230, 27, 48], icecream(g, 155.5, 247, .9, 'pink'));
    o += g.pc(4, [171, 230, 27, 48], ring(g, 184.5, 254, 10, 'orange'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '쪽지 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바탕 부채와 조각에 색칠해요.', '바탕 부채, 손잡이 띠, 쪽지, 조각을 모두 네모 선을 따라 오려요.', '해와 고래 조각을 점선 자리에 맞춰 붙여요.', '손잡이 띠에 이름을 쓰고, 풀칠 칸을 부채 뒤 아래쪽에 붙여요.', '쪽지에 여름에 하고 싶은 일을 써서 부채 뒤에 붙이고, 꾸미기 조각으로 꾸며요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};

const curtainD = (x, y, w, h) => { const r = w / 6, yb = y + h - r; let d = `M${f(x + 4)} ${f(y)}H${f(x + w - 4)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + 4)}V${f(yb)}`; for (let k = 2; k >= 0; k--) d += `A${f(r)} ${f(r)} 0 0 1 ${f(x + k * 2 * r)} ${f(yb)}`; return d + `V${f(y + 4)}Q${f(x)} ${f(y)} ${f(x + 4)} ${f(y)}Z`; };
const cloudD = (x, y, s = 1) => `M${f(x - 10 * s)} ${f(y + 5 * s)}a${f(5 * s)} ${f(5 * s)} 0 0 1 ${f(3 * s)} ${f(-9 * s)}a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(13 * s)} ${f(-2 * s)}a${f(5.5 * s)} ${f(5.5 * s)} 0 0 1 ${f(8 * s)} ${f(9 * s)}a${f(2 * s)} ${f(2 * s)} 0 0 1 0 ${f(2 * s)}Z`;
// 4학년: 물결 띠 세 겹 + 들추는 구름 덮개
fan[4] = {
  act: '물결 띠를 겹쳐 붙이고 구름 덮개를 들춰요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '모양을 따라 오리고, 물결은 1부터 겹쳐 붙이고 구름은 위만 붙여 들춰요', 3.3);
    const cx = 60, cy = 118, R = 46;
    // 손잡이(바탕과 한 조각)
    o += g.P(rect(50, 150, 20, 92, 6), 'brown') + g.L('M56 172V234M64 172V234', .45) + tiny(g, 60, 248, '손잡이');
    o += g.P(circ(cx, cy, R), 'sky');
    o += g.P(circ(cx, cy, R - 4), null, .45);
    // 구름 아래 비밀 칸
    o += g.P(rect(37, 92, 46, 18, 3), 'white', .5) + g.T(60, 98.5, '더위를 쫓는 내 방법', 3.1, { font: 'NanumGothic', weight: 800 }) + g.line(40, 106.5, 80, .4, INK);
    o += dash(g, curtainD(34, 84, 52, 36)) + dash(g, 'M34 90H86') + tiny(g, 60, 88.6, '구름 덮개 풀칠 자리');
    // 물결 붙이는 선
    [128, 140, 152].forEach((y, i) => { o += dash(g, `M${f(cx - Math.sqrt(R * R - (y - cy) ** 2) + 3)} ${y}H${f(cx + Math.sqrt(R * R - (y - cy) ** 2) - 3)}`) + T4(g, cx - Math.sqrt(R * R - (y - cy) ** 2) + 7, y - 1.2, `${i + 1}`, 3.2, { fill: SUB }); });
    o += g.scis(cx - R, cy, 90);
    // 오른쪽: 물결 띠
    o += tiny(g, 154, 70, '물결 띠 3장 (1, 2, 3 순서로 겹쳐요)');
    const strip = (y, h, c, n) => g.P(waveD(110, 198, y + 4, y + h, 3.6, 14.7), c) + T4(g, 115, y + h - 4, n, 3.6, { fill: g.bw ? INK : '#fff', stroke: g.bw ? null : INK, sw: .5 });
    o += strip(74, 20, 'mint', '1') + strip(98, 20, 'blue', '2') + strip(122, 16, 'navy', '3');
    o += fish(g, 170, 108, .9, 'orange');
    // 구름 덮개
    o += tiny(g, 154, 150, '구름 덮개 (위 풀칠 칸만 붙여요)');
    o += g.P(curtainD(128, 156, 52, 36), 'white') + g.glue(rect(128, 156, 52, 6, 1.5)) + dash(g, 'M128 162H180') + sun(g, 142, 172, 5) + g.face(162, 178, 1) + tiny(g, 160, 168, '들춰 봐요');
    // 겹쳐 붙이는 조각
    o += lab(g, 150, 206, '겹쳐 붙이는 조각 (큰 것부터)', 3.2);
    o += fish(g, 124, 228, 1.15, 'orange') + fish(g, 166, 228, .7, 'yellow') + tiny(g, 146, 244, '물고기 2겹');
    o += shell(g, 128, 262, .8, 'lpink') + shell(g, 158, 264, .55, 'pink') + g.P(circ(184, 264, 5), 'lav', .6) + tiny(g, 184, 274, '진주');
    o += starfish(g, 30, 206, 12, 'peach') + starfish(g, 30, 238, 7.5, 'gold') + tiny(g, 30, 254, '불가사리 2겹');
    let rays = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; rays += g.L(`M${f(94 + 11 * Math.cos(a))} ${f(204 + 11 * Math.sin(a))}L${f(94 + 14.5 * Math.cos(a))} ${f(204 + 14.5 * Math.sin(a))}`, .8, 'orange'); }
    o += rays + g.P(circ(94, 204, 9), 'gold') + g.P(circ(94, 234, 6), 'orange') + g.face(94, 234, .6) + tiny(g, 94, 248, '해 2겹');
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
    let o = lab(g, 105, 60, '긴 주름 띠를 오려 점선을 번갈아 앞뒤로 접고, 아래를 모아 묶어요', 3.3);
    const x0 = 14, x1 = 196, y0 = 68, y1 = 170, n = 14, pw = (x1 - x0) / n, yg = 150;
    let sea = g.P(rect(x0, y0, x1 - x0, yg - y0, 0), 'sky', 0);
    sea += g.P(waveD(x0 - 2, x1 + 2, 120, yg + 1, 4, pw * 2), 'blue') + g.P(waveD(x0 - 2, x1 + 2, 134, yg + 1, 4, pw * 2), 'navy');
    o += clip('f5', rect(x0, y0, x1 - x0, y1 - y0, 4), sea + g.P(rect(x0, yg, x1 - x0, y1 - yg, 0), 'cream', 0));
    o += sun(g, 34, 88, 9) + cloud(g, 74, 88, 1.1) + cloud(g, 150, 84, .9) + g.T(120, 98, '시원한 여름', 6.4, { fill: 'white', stroke: true, sw: .9, bwFill: '#fff' });
    o += whale(g, 62, 132, .55) + fish(g, 140, 140, .7, 'orange') + fish(g, 172, 128, .55, 'yellow') + bubbles(g, [[104, 116, 1.6], [108, 110, 1.1], [186, 112, 1.4]]);
    o += g.L(`M${x0} ${yg}H${x1}`, .4);
    for (let k = 1; k < n; k++) { const x = f(x0 + k * pw), d = `M${x} ${y0}V${y1}`; o += k % 2 ? dash(g, d) : valley(g, d); }
    o += g.P(rect(x0, y0, x1 - x0, y1 - y0, 4), null, 1.05);
    o += tiny(g, x0 + pw / 2, y0 - 1.8, '맨 앞 칸') + tiny(g, x1 - pw / 2, y0 - 1.8, '맨 뒤 칸');
    o += dash(g, 'M18 177H28') + tiny(g, 30, 178, '산 접기 (뒤로)', 'start') + valley(g, 'M66 177H76') + tiny(g, 78, 178, '골짜기 접기 (앞으로)', 'start') + tiny(g, 196, 178, '아래 크림색 칸은 꼭 쥐어 모으는 곳이에요', 'end');
    // 손잡이 막대
    o += lab(g, 64, 190, '손잡이 막대 2개 (길게 반 접어 붙여요)', 3.2);
    const stick = y => g.P(rect(14, y, 100, 16, 3), 'brown') + g.glue(rect(14, y + 8, 100, 8, 2)) + dash(g, `M14 ${y + 8}H114`);
    o += stick(195) + stick(215);
    o += lab(g, 64, 242, '묶는 띠 (모으는 곳을 감아 붙여요)', 3.2);
    o += g.P(rect(14, 247, 100, 10, 3), 'pink') + g.glue(rect(100, 247, 14, 10, 2)) + g.star(30, 252, 3, 'white', .5) + g.star(50, 252, 3, 'white', .5) + g.star(70, 252, 3, 'white', .5);
    o += lab(g, 64, 268, '작은 조각: 손잡이에 붙여 꾸며요', 3.2) + fish(g, 22, 277, .45, 'orange') + starfish(g, 44, 276, 5, 'peach') + shell(g, 64, 276, .3, 'lpink');
    // 완성 모습
    o += lab(g, 158, 190, '다 만들면 이렇게 펼쳐요', 3.2) + tiny(g, 158, 196, '(보기 그림이라 오리지 않아요)');
    const cx = 158, cy = 272, Ro = 44, Ri = 10, a0 = -150, a1 = -30, m = 12;
    const P = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    let pl = '';
    for (let i = 0; i < m; i++) { const aa = a0 + (a1 - a0) * i / m, ab = a0 + (a1 - a0) * (i + 1) / m; const [p1, p2, p3, p4] = [P(Ri, aa), P(Ro, aa), P(Ro, ab), P(Ri, ab)]; pl += g.P(`M${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}L${f(p3[0])} ${f(p3[1])}L${f(p4[0])} ${f(p4[1])}Z`, i % 2 ? 'sky' : 'blue', .45); }
    o += pl;
    const s1 = P(Ro + 2, a0), s2 = P(Ro + 2, a1);
    o += g.L(`M${cx} ${cy + 6}L${f(s1[0])} ${f(s1[1])}`, 2.2, 'brown') + g.L(`M${cx} ${cy + 6}L${f(s2[0])} ${f(s2[1])}`, 2.2, 'brown') + g.P(rect(cx - 6, cy - 6, 12, 10, 2), 'pink', .6);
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
      let o = lab(g, 105, 60, '바탕 부채를 모양대로 오리고, 가운데 할핀 자리에 구멍을 뚫어요', 3.3);
      const cx = 105, cy = 130, R = 58;
      o += g.P(rect(95, 182, 20, 86, 6), 'brown') + g.L('M100 196V246M110 196V246', .45);
      o += g.P(circ(cx, cy, R), 'navy') + g.P(circ(cx, cy, R - 5), 'sky', .5);
      for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; o += g.P(circ(cx + 50 * Math.cos(a), cy + 50 * Math.sin(a), 1.4), 'white', .4); }
      o += g.P(circ(cx, cy, 44), 'white', .7) + g.L(`M${cx - 44} ${cy}H${cx + 44}M${cx} ${cy - 44}V${cy + 44}`, .45);
      o += quad(g, cx, cy);
      o += g.mat(cx, cy, '할핀') + g.mat(105, 258, '술');
      o += tiny(g, 105, 276, '손잡이 아래 구멍');
      // 뒷면 쪽지
      o += g.P(rect(16, 196, 72, 82, 6), 'lemon') + g.T(52, 208, '더위를 이기는', 4.2) + g.T(52, 216, '내 방법', 4.2) + lines(g, 22, 82, [228, 240, 252, 264]) + tiny(g, 52, 274, '뒷면 쪽지: 부채 뒤에 붙여요');
      // 손잡이 뒷장
      o += g.P(rect(124, 196, 20, 82, 6), 'brown') + g.glue(rect(126, 198, 16, 78, 5));
      o += g.T(160, 214, '손잡이', 4, { anchor: 'start' }) + g.T(160, 222, '뒷장', 4, { anchor: 'start' }) + tiny(g, 150, 232, '뒤에 겹쳐', 'start') + tiny(g, 150, 237, '붙여 튼튼', 'start') + tiny(g, 150, 242, '하게 해요', 'start');
      o += g.mat(172, 258, '비즈') + g.mat(188, 258, '리본');
      return o;
    }],
    ['돌림판과 조각', g => {
      let o = lab(g, 105, 60, '돌림판을 오리고, 창문은 선생님이 칼로 세 변을 잘라 주어요', 3.3);
      const cx = 64, cy = 128, R = 46;
      o += g.P(rect(cx - 7, cy - R - 8, 14, 12, 4), 'gold') + tiny(g, cx, cy - R - 3.2, '꼭지');
      o += g.P(circ(cx, cy, R), 'lemon') + g.P(circ(cx, cy, R - 5), null, .45);
      for (let k = 0; k < 20; k++) { const a = k * Math.PI / 10; o += g.P(circ(cx + (R - 2.5) * Math.cos(a), cy + (R - 2.5) * Math.sin(a), .9), 'orange', 0); }
      o += g.door(cx + 4, cy - 28, 24, 22, '열어 봐');
      o += g.mat(cx, cy, '할핀');
      o += T4(g, cx - 18, cy - 14, '빙글빙글', 4) + T4(g, cx - 18, cy - 8, '돌려 봐요', 3.4, { fill: SUB });
      o += fish(g, cx - 22, cy + 16, .6, 'yellow') + fish(g, cx + 20, cy + 22, .5, 'pink') + bubbles(g, [[cx - 6, cy + 30, 1.6], [cx - 2, cy + 35, 1.1]]) + g.star(cx + 28, cy + 6, 3, 'gold', .5);
      // 여러 재료 카드
      o += g.P(rect(118, 70, 78, 78, 6), 'white');
      o += g.T(157, 82, '여러 재료로 꾸며요', 4.4) + lab(g, 157, 94, '할핀으로 돌림판 달기', 3.1) + lab(g, 157, 103, '털실로 술 만들어 달기', 3.1) + lab(g, 157, 112, '비즈와 리본으로 꾸미기', 3.1);
      o += g.mat(132, 132, '할핀') + g.mat(150, 132, '털실') + g.mat(168, 132, '비즈') + g.mat(186, 132, '리본');
      // 술 감는 판
      o += lab(g, 60, 190, '술 감는 판 (털실을 열 번 감아요)', 3.2);
      o += g.P(rect(24, 196, 72, 40, 4), 'mint') + g.P(rect(24, 196, 72, 6, 2), 'white', .5) + g.P(rect(24, 230, 72, 6, 2), 'white', .5);
      for (let k = 0; k < 8; k++) o += g.L(`M${36 + k * 7} 199V233`, .7, 'purple');
      o += tiny(g, 60, 244, '가운데를 묶고, 아래 고리를 잘라 술을 만들어요');
      // 겹쳐 붙이는 조각
      o += lab(g, 152, 160, '부채 둘레에 붙이는 조각 (큰 것부터 겹쳐요)', 3.1);
      o += fish(g, 132, 182, 1, 'orange') + fish(g, 172, 182, .6, 'yellow');
      o += starfish(g, 130, 214, 10, 'peach') + starfish(g, 156, 214, 6, 'gold') + shell(g, 182, 214, .55, 'lpink');
      o += whale(g, 136, 258, .5) + crab(g, 178, 258, .9);
      o += sun(g, 34, 266, 6) + cloud(g, 62, 268, .9) + H.butterfly(g, 92, 266, .7, 'sky', 'lav');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 돌림판', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '털실·비즈·리본 같은 재료', '칼(선생님)'],
    steps: ['바탕 부채, 돌림판, 조각에 색칠하고 모양을 따라 오려요.', '돌림판의 창문은 선생님이 칼로 세 변을 잘라 주면 열어요.', '돌림판을 바탕 부채 위에 겹치고, 두 가운데 점에 할핀을 꽂아 빙글빙글 돌아가게 해요.', '손잡이 뒷장을 손잡이 뒤에 붙여 튼튼하게 해요.', '술 감는 판에 털실을 감아 술을 만들고, 손잡이 아래 구멍에 묶어 달아요.', '뒷면 쪽지에 더위를 이기는 내 방법을 써서 부채 뒤에 붙이고, 조각과 비즈, 리본으로 둘레를 꾸며요.', '꼭지를 잡고 돌림판을 돌리며 창문 속 여름 친구를 바꿔 봐요.'],
    tip: '할핀 다리는 너무 꽉 벌리지 말아야 돌림판이 부드럽게 돌아가요.' }
};
M.m6.gx = fan;

/* ═════════ 7월 · 수박 방학 계획 카드 (M.m7) ═════════ */
const semi = (cx, cy, R) => `M${f(cx - R)} ${f(cy)}A${f(R)} ${f(R)} 0 0 0 ${f(cx + R)} ${f(cy)}Z`;
const stripes = (g, id, d, cx, cy, R) => { let st = ''; for (let k = -3; k <= 3; k++) { const x = cx + k * R * .3; st += g.P(`M${f(x - 3)} ${f(cy - R - 2)}Q${f(x + 4)} ${f(cy - R * .5)} ${f(x - 2)} ${f(cy)}Q${f(x + 4)} ${f(cy + R * .5)} ${f(x - 3)} ${f(cy + R + 2)}L${f(x + 3)} ${f(cy + R + 2)}Q${f(x + 10)} ${f(cy + R * .5)} ${f(x + 4)} ${f(cy)}Q${f(x + 10)} ${f(cy - R * .5)} ${f(x + 3)} ${f(cy - R - 2)}Z`, 'tree2', 0); } return clip(id, d, st); };
const melon = {};
// 1학년: 큰 수박 반쪽 그림 하나
melon[1] = {
  act: '큰 수박 그림에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '수박 카드 둘레 네모 선을 따라 오려요');
    o += box(g, 16, 66, 178, 156);
    o += g.T(105, 82, '나의 여름 방학', 8) + g.star(62, 79, 4, 'gold', .6) + g.star(148, 79, 4, 'gold', .6);
    o += halfMelon(g, 105, 90, 84);
    o += g.P(rect(68, 94, 74, 15, 5), 'white', .7) + g.T(73, 104, '내 이름', 4.4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(93, 105, 137, .5, INK);
    o += g.P(rect(22, 182, 166, 34, 6), 'white', .7) + g.T(105, 202, '방학에 하고 싶은 것을 그려요', 4.6, { fill: '#C9BFB8' });
    o += g.scis(16, 140, 90, 1.2);
    o += lab(g, 105, 232, '꾸미기 조각');
    o += g.pc(0, [32, 236, 42, 42], ring(g, 53, 257, 15, 'pink'));
    o += g.pc(1, [84, 236, 42, 42], sun(g, 105, 257, 11));
    o += g.pc(2, [136, 236, 42, 42], icecream(g, 157, 255, 1, 'lav'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기', '그림 그리기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 수박 그림에 색칠해요.', '수박 카드 둘레 네모 선을 따라 오려요.', '이름 칸에 내 이름을 쓰고, 아래 칸에 방학에 하고 싶은 것을 그려요.', '꾸미기 조각 세 개를 네모 선대로 오려 카드에 붙여요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
// 2학년: 계획 카드 바탕 + 큰 수박 조각·해 조각 붙이기
melon[2] = {
  act: '큰 수박 조각과 해를 따로 오려 계획 카드에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '바탕 카드와 큰 조각을 네모 선대로 오려 점선 자리에 붙여요', 3.3);
    o += box(g, 14, 66, 182, 128);
    o += g.P(rect(18, 70, 174, 120, 8), 'lemon');
    o += clip('m2', rect(18, 70, 174, 120, 8), g.P(rect(18, 70, 174, 9, 0), 'rind', .6) + g.P(rect(18, 79, 174, 3, 0), 'white', .5));
    { const sx = 57, sy = 124, q = 2.3; o += dash(g, `M${f(sx - 16 * q)} ${f(sy - 8 * q)}Q${sx} ${f(sy - 15 * q)} ${f(sx + 16 * q)} ${f(sy - 8 * q)}L${sx} ${f(sy + 16 * q)}Z`) + tiny(g, sx, 116, '수박 조각') + tiny(g, sx, 121, '붙이는 곳'); }
    o += g.T(142, 98, '나의 여름 방학 계획', 5.6);
    [114, 130, 146].forEach((y, i) => o += g.T(96, y - 1, `${i + 1}.`, 4.2, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(103, y, 188, .4));
    o += dash(g, circ(170, 170, 15)) + tiny(g, 170, 171, '해 붙이는 곳');
    o += g.star(104, 170, 3.4, 'gold', .55) + g.heart(124, 172, .6, 'pink', .55) + g.star(142, 168, 2.6, 'gold', .5);
    o += g.scis(14, 150, 90, 1.1);
    o += lab(g, 76, 202, '큰 조각') + lab(g, 172, 202, '꾸미기 조각');
    o += g.pc(0, [14, 206, 82, 72], melonWedge(g, 55, 240, 2.3));
    o += g.pc(1, [100, 206, 42, 42], sun(g, 121, 227, 10.5));
    o += g.pc(2, [146, 206, 25, 34], ring(g, 158.5, 223, 10, 'pink'));
    o += g.pc(3, [173, 206, 25, 34], icecream(g, 185.5, 222, .65, 'lav'));
    o += g.pc(4, [146, 244, 25, 34], starfish(g, 158.5, 262, 10, 'peach'));
    o += g.pc(5, [173, 244, 25, 34], shell(g, 185.5, 261, .55, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '계획 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바탕 카드와 조각에 색칠해요.', '바탕 카드와 조각을 모두 네모 선을 따라 오려요.', '큰 수박 조각과 해 조각을 점선 자리에 맞춰 붙여요.', '줄에 방학 계획 세 가지를 써요.', '꾸미기 조각으로 카드를 꾸며요.'],
    tip: '수박 조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
// 4학년: 세 겹 수박 덮개 들추기 + 씨앗 주머니와 약속 카드 (2쪽)
melon[4] = {
  act: '수박 덮개를 들추고 씨앗 주머니에 약속 카드를 꽂아요',
  pages: [
    ['카드 바탕', g => {
      let o = lab(g, 105, 60, '카드 바탕을 오려요. 수박 덮개와 씨앗 주머니는 2쪽 조각을 붙여요', 3.3);
      o += g.P(rect(16, 66, 178, 212, 8), 'lemon');
      o += g.T(105, 81, '나의 수박 방학 계획', 7);
      const cx = 64, cy = 140, R = 44;
      o += g.P(circ(cx, cy, R), 'rind') + stripes(g, 'm4a', circ(cx, cy, R), cx, cy, R) + g.P(circ(cx, cy, R), null);
      o += g.P(semi(cx, cy, 40), 'white', .5);
      o += g.P(rect(40, 149, 48, 20, 3), 'lemon', .4) + g.T(64, 155, '가장 기대되는 일', 3.1, { font: 'NanumGothic', weight: 800 }) + g.line(43, 165, 85, .4, INK);
      o += dash(g, semi(cx, cy, 40)) + dash(g, 'M24.2 146H103.8') + tiny(g, 64, 144.4, '덮개 풀칠 자리');
      o += g.face(cx, cy - 22, 1.3);
      o += g.T(152, 102, '이번 여름에 해 볼 일', 4.8);
      [118, 134, 150, 166].forEach((y, i) => o += g.T(116, y - 1, `${i + 1}.`, 4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(122, y, 188, .4));
      o += dash(g, rect(30, 200, 92, 56, 3)) + tiny(g, 76, 226, '씨앗 주머니 붙이는 곳') + tiny(g, 76, 232, '(위는 열어 두어요)');
      o += lab(g, 158, 214, '약속 카드는', 3.4) + lab(g, 158, 222, '주머니에 꽂아요', 3.4);
      o += flower(g, 142, 246, 7, 'pink', .55) + g.star(160, 250, 4, 'gold', .55) + g.heart(178, 246, .8, 'red', .55);
      o += g.scis(16, 172, 90);
      return o;
    }],
    ['겹쳐 붙이는 조각', g => {
      let o = lab(g, 105, 60, '모양을 따라 오리고, 수박 덮개는 큰 것부터 겹쳐 붙여요', 3.3);
      o += tiny(g, 105, 68, '수박 덮개 3겹 (초록 위에 흰색, 그 위에 빨강을 겹쳐요)');
      o += g.P(semi(54, 74, 40), 'rind') + g.glue(rect(17, 74, 74, 6, 1.5), 54, 77) + dash(g, 'M14.5 80H93.5') + tiny(g, 54, 104, '1. 초록 (풀칠 칸이 위)');
      o += g.P(semi(142, 74, 35), 'white') + tiny(g, 142, 92, '2. 흰색');
      o += g.P(semi(54, 122, 31), 'melon');
      [[-.55, .25], [-.28, .32], [.28, .32], [.55, .25], [-.38, .6], [.38, .6], [0, .72]].forEach(([a, b]) => { const x = 54 + a * 31, y = 122 + b * 31; o += g.P(`M${f(x)} ${f(y - 2.3)}Q${f(x + 1.8)} ${f(y + .8)} ${f(x)} ${f(y + 2.3)}Q${f(x - 1.8)} ${f(y + .8)} ${f(x)} ${f(y - 2.3)}Z`, 'ink', 0); });
      o += g.face(54, 133, 1) + tiny(g, 94, 128, '3. 빨강', 'start');
      // 씨앗 주머니
      o += tiny(g, 148, 124, '씨앗 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[110, 130], [110, 176], [104, 172], [104, 134]], 'glue') + H.flap(g, [[190, 176], [190, 130], [196, 134], [196, 172]], 'glue') + H.flap(g, [[110, 176], [190, 176], [185, 182], [115, 182]], 'glue');
      o += `<path d="M110 130H190V176H110Z" fill="${g.fill('rind')}"/>` + stripes(g, 'm4b', rect(110, 130, 80, 46, 0), 150, 153, 30) + g.L('M110 130H190', .85) + dash(g, 'M110 130V176H190V130');
      o += g.P(rect(130, 144, 40, 16, 6), 'white', .6) + g.T(150, 154, '씨앗 주머니', 4);
      // 약속 카드
      o += tiny(g, 105, 196, '방학 약속 카드 3장 (주머니에 꽂아요)');
      ['red', 'mint', 'sky'].forEach((c, i) => { const x = 16 + i * 62; o += g.P(rect(x, 200, 56, 62, 5), 'white') + g.P(rect(x, 200, 56, 12, 4), c, .6) + g.T(x + 28, 208.5, `약속 ${i + 1}`, 4.4) + lines(g, x + 5, x + 51, [226, 238, 250]); });
      o += lab(g, 105, 274, '덮개를 아래에서 들추면 가장 기대되는 일이 보여요', 3.2);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개', '주머니 만들기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 바탕, 수박 덮개, 씨앗 주머니, 약속 카드에 색칠하고 모양을 따라 오려요.', '수박 아래 흰 칸에 가장 기대되는 일을 쓰고, 오른쪽 줄에 이번 여름에 해 볼 일을 써요.', '수박 덮개는 초록, 흰색, 빨강 순서로 큰 것부터 겹쳐 붙여요.', '겹친 덮개는 위 풀칠 칸만 점선 자리에 붙여 아래에서 들출 수 있게 해요.', '씨앗 주머니는 양옆과 아래 날개만 풀칠해 붙이고, 위는 열어 두어요.', '약속 카드 세 장에 방학 약속을 써서 주머니에 꽂아요.'],
    tip: '덮개를 겹칠 때 위쪽 가장자리를 맞추면 반달 모양이 반듯해요.' }
};

// 세움 날개 달린 조각
const standUp = (g, x, y, fn, w = 22) => fn(x, y) + g.P(rect(x - w / 2, y + 15, w, 6, 1.5), 'white', .6) + g.glue(rect(x - w / 2, y + 21, w, 5.5, 1.5)) + dash(g, `M${f(x - w / 2)} ${y + 15}H${f(x + w / 2)}M${f(x - w / 2)} ${y + 21}H${f(x + w / 2)}`);
const kidRing = (g, x, y, s = 1) => g.P(circ(x, y - 6 * s, 7 * s), 'peach') + g.P(`M${f(x - 7 * s)} ${f(y - 7 * s)}Q${f(x - 7 * s)} ${f(y - 14 * s)} ${x} ${f(y - 14 * s)}Q${f(x + 7 * s)} ${f(y - 14 * s)} ${f(x + 7 * s)} ${f(y - 7 * s)}Q${f(x + 2 * s)} ${f(y - 11 * s)} ${f(x - 7 * s)} ${f(y - 7 * s)}Z`, 'brown', .6) + g.face(x, y - 5 * s, .6 * s) + g.P(ell(x, y + 7 * s, 12 * s, 6 * s), 'pink') + g.P(ell(x, y + 6 * s, 6 * s, 2.6 * s), 'white', .5) + g.P(rect(x - 3.2 * s, y + 1 * s, 6.4 * s, 4 * s, 1.5 * s), 'peach', .5);
// 5학년: 세모기둥 수박 탁상 계획표 (전개도)
melon[5] = {
  act: '접어 세우는 세모기둥 수박 계획표예요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '바깥 굵은 선을 오리고, 점선을 모두 안으로 접어 세모기둥으로 세워요', 3.3);
    const x0 = 50, L = 108, h = 42, yA = 68, yB = yA + h, yC = yB + h, yT = yC + h, th = h * Math.sqrt(3) / 2;
    // 면 칠하기
    o += `<path d="M${x0} ${yA}H${x0 + L}V${yB}H${x0}Z" fill="${g.fill('melon')}"/>` + `<path d="M${x0} ${yC}H${x0 + L}V${yT}H${x0}Z" fill="${g.fill('melon')}"/>`;
    o += `<path d="M${x0} ${yB}H${x0 + L}V${yC}H${x0}Z" fill="${g.fill('rind')}"/>` + stripes(g, 'm5', rect(x0, yB, L, h, 0), x0 + L / 2, yB + h / 2, 60);
    o += `<path d="M${x0 + 4} ${yT}H${x0 + L - 4}L${x0 + L - 8} ${yT + 8}H${x0 + 8}Z" fill="url(#hatch)"/>`;
    // 세모 뚜껑 (수박 단면, 껍질이 초록 면 쪽)
    const cap = (bx, dir) => { const ax = bx + dir * th, ay = yB + h / 2; const tri = `M${bx} ${yB}L${f(ax)} ${f(ay)}L${bx} ${yC}Z`; let r = g.P(tri, 'melon', 0); r += clip(`cap${dir > 0 ? 'r' : 'l'}`, tri, g.P(rect(dir > 0 ? bx : bx - 5, yB, 5, h, 0), 'rind', 0) + g.P(rect(dir > 0 ? bx + 5 : bx - 7, yB, 2, h, 0), 'white', 0)); [[.45, .3], [.45, .7], [.7, .5]].forEach(([a, b]) => { const x = bx + dir * th * a, y = yB + h * b; r += g.P(`M${f(x)} ${f(y - 2)}Q${f(x + 1.6)} ${f(y + .7)} ${f(x)} ${f(y + 2)}Q${f(x - 1.6)} ${f(y + .7)} ${f(x)} ${f(y - 2)}Z`, 'ink', 0); });
      // 작은 풀칠 날개 두 개
      const tab = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy); let nx = -dy / len * 6, ny = dx / len * 6; const mx = (p[0] + q[0]) / 2 - ax * 0 - bx, my = (p[1] + q[1]) / 2 - ay; if (nx * ((p[0] + q[0]) / 2 - (bx + dir * th / 3)) + ny * ((p[1] + q[1]) / 2 - ay) < 0) { nx = -nx; ny = -ny; } const k1 = .18, k2 = .82; return `<path d="M${f(p[0])} ${f(p[1])}L${f(p[0] + dx * k1 + nx)} ${f(p[1] + dy * k1 + ny)}L${f(p[0] + dx * k2 + nx)} ${f(p[1] + dy * k2 + ny)}L${f(q[0])} ${f(q[1])}Z" fill="url(#hatch)" stroke="${INK}" stroke-width=".6"/>`; };
      r += tab([bx, yB], [ax, ay]) + tab([ax, ay], [bx, yC]);
      return r + dash(g, `M${bx} ${yB}L${f(ax)} ${f(ay)}L${bx} ${yC}`); };
    o += cap(x0, -1) + cap(x0 + L, 1);
    // 바깥선
    o += g.L(`M${x0} ${yB}V${yA}H${x0 + L}V${yB}M${x0 + L} ${yC}V${yT}L${x0 + L - 4} ${yT}L${x0 + L - 8} ${yT + 8}H${x0 + 8}L${x0 + 4} ${yT}H${x0}V${yC}`, 1.05);
    o += dash(g, `M${x0} ${yB}H${x0 + L}M${x0} ${yC}H${x0 + L}M${x0 + 4} ${yT}H${x0 + L - 4}M${x0} ${yB}V${yC}M${x0 + L} ${yB}V${yC}`);
    // 위 면: 방학 계획
    o += g.P(rect(x0 + 5, yA + 4, L - 10, h - 8, 4), 'white', .5) + g.T(x0 + L / 2, yA + 11, '나의 방학 계획', 4.4) + lines(g, x0 + 10, x0 + L - 10, [yA + 20, yA + 28, yA + 36]);
    // 가운데 면: 껍질(바닥)
    o += g.P(rect(x0 + L / 2 - 20, yB + h / 2 - 6, 40, 12, 5), 'white', .6) + g.T(x0 + L / 2, yB + h / 2 + 1.6, '바닥 (껍질)', 4.2, { font: 'NanumGothic', weight: 800 });
    // 아래 면: 약속 (거꾸로 써 있어야 접으면 바로 보여요)
    o += `<g transform="rotate(180 ${x0 + L / 2} ${yC + h / 2})">` + g.P(rect(x0 + 5, yC + 4, L - 10, h - 8, 4), 'white', .5) + g.T(x0 + L / 2, yC + 11, '꼭 지킬 약속', 4.4) + lines(g, x0 + 10, x0 + L - 10, [yC + 20, yC + 28, yC + 36]) + '</g>';
    o += tiny(g, x0 + L / 2, yT + 5.5, '풀칠 날개');
    o += tiny(g, 30, 102, '세모 뚜껑') + tiny(g, 178, 102, '세모 뚜껑');
    o += tiny(g, 178, 200, '아래 칸 글은 거꾸로 써요', 'middle') + tiny(g, 178, 205, '(접으면 바로 보여요)', 'middle');
    // 깃발과 세우는 친구
    o += lab(g, 60, 224, '꼭대기 깃발 (날개를 벌려 붙여요)', 3.2);
    o += g.P(rect(28, 230, 4, 30, 1.5), 'brown') + g.P(rect(32, 230, 36, 18, 3), 'red') + g.T(50, 241, '신나는 방학', 3.8, { fill: g.bw ? INK : '#fff', bwFill: INK });
    o += g.glue(rect(18, 260, 12, 8, 2)) + g.glue(rect(30, 260, 12, 8, 2)) + dash(g, 'M30 260V268');
    o += tiny(g, 78, 266, '두 날개를 꼭대기 양쪽에 붙여요');
    o += lab(g, 142, 224, '옆에 세우는 친구', 3.2);
    o += standUp(g, 124, 242, (x, y) => kidRing(g, x, y, .9)) + standUp(g, 158, 242, (x, y) => icecream(g, x, y - 4, .8, 'pink'));
    o += lab(g, 184, 246, '완성', 3);
    o += g.P('M174 272L184 254L194 272Z', 'melon', .6) + g.P('M174 272H194V275H174Z', 'rind', .6) + g.dot(181, 266, .6) + g.dot(187, 266, .6) + tiny(g, 184, 281, '보기 그림');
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
      let o = lab(g, 105, 58, '가운데 점선으로 반 접고, 접힌 채 굵은 두 선을 가위로 잘라 튀어나오게 해요', 3.2);
      o += g.P(rect(14, 64, 182, 214, 6), 'mint') + g.P(rect(20, 70, 170, 202, 4), 'white', .5);
      o += `<path d="M74 149H136V193H74Z" fill="${g.fill('lemon')}"/>`;
      o += dash(g, 'M14 171H74M136 171H196') + valley(g, 'M74 171H136') + dash(g, 'M74 149H136M74 193H136');
      o += cut(g, 'M74 149V193M136 149V193');
      o += tiny(g, 105, 145, '가위집: 접은 채 두 선을 잘라요') + tiny(g, 105, 160, '튀어나오는 칸') + tiny(g, 105, 166, '(수박을 앞에 붙여요)');
      o += g.P(rect(85, 175, 40, 14, 2), 'white', .5) + tiny(g, 105, 179.5, '가장 기대되는 일') + g.line(88, 186, 122, .35, INK);
      o += tiny(g, 192, 168, '골짜기 접기', 'end');
      // 위 칸
      o += g.T(105, 84, '나의 여름 방학', 6.4) + g.star(70, 81, 3, 'gold', .5) + g.star(140, 81, 3, 'gold', .5);
      o += g.T(60, 98, '하고 싶은 일', 4.2) + lines(g, 28, 94, [108, 118, 128, 138]);
      o += g.T(150, 98, '가고 싶은 곳', 4.2) + lines(g, 116, 184, [108, 118, 128, 138]);
      // 가운데 양옆 꾸미기
      o += halfMelon(g, 44, 178, 12, { face: false }) + g.star(30, 158, 3, 'gold', .5) + g.star(62, 186, 2.6, 'gold', .5);
      o += sun(g, 166, 184, 5) + fish(g, 162, 156, .6, 'orange');
      // 아래 칸
      o += g.T(105, 208, '여름 방학 나의 다짐', 5);
      o += lines(g, 28, 182, [222, 234, 246, 258]);
      o += flower(g, 30, 266, 4, 'pink', .5) + flower(g, 180, 266, 4, 'lav', .5);
      return o;
    }],
    ['겉표지와 띠', g => {
      let o = lab(g, 105, 58, '굵은 창문과 칼집 두 줄은 선생님이 칼로 잘라요. 띠를 칼집에 끼워 밀고 당겨요', 3.2);
      // 겉표지
      o += g.P(rect(14, 64, 182, 107, 6), 'rind') + g.P(rect(19, 69, 172, 97, 4), 'lemon', .5);
      o += g.T(105, 82, '나의 수박 방학', 7);
      o += g.P(rect(79, 92, 52, 36, 4), 'white', .5);
      o += cut(g, 'M85 96H125V124H85Z') + tiny(g, 105, 111, '창문(선생님)');
      o += cut(g, 'M72 94V126M138 94V126') + tiny(g, 72, 131, '칼집') + tiny(g, 138, 131, '칼집') + tiny(g, 105, 91, '칼집(선생님)');
      o += tiny(g, 105, 138, '띠를 왼쪽 칼집으로 넣어 창문 뒤를 지나 오른쪽 칼집으로 빼요');
      o += halfMelon(g, 42, 106, 15) + g.star(168, 98, 4, 'gold', .55) + sun(g, 170, 120, 5);
      o += g.mat(36, 150, '리본') + g.mat(184, 150, '단추');
      o += tiny(g, 105, 160, '뒤 네 귀퉁이만 풀칠해 카드 바깥에 붙여요');
      // 띠
      o += lab(g, 105, 180, '밀고 당기는 띠 (칸마다 할 일을 써요)', 3.2);
      o += g.P(rect(14, 186, 182, 26, 4), 'white');
      o += g.P(rect(14, 186, 16, 26, 4), 'tan', .6) + T4(g, 22, 200.5, '당겨', 3.4);
      ['첫째 주', '둘째 주', '셋째 주', '넷째 주'].forEach((t, i) => { const x = 30 + i * 40; o += g.L(`M${x} 186V212`, .6) + T4(g, x + 20, 194, t, 3.4) + g.line(x + 4, 205, x + 36, .35, INK); });
      o += g.L('M190 186V212', .6);
      // 조각
      o += lab(g, 50, 224, '수박 조각 (튀어나오는 칸 앞에)', 3.1);
      o += g.P(`M16 264A34 34 0 0 1 84 264Z`, 'rind') + g.P(`M19.5 264A30.5 30.5 0 0 1 80.5 264Z`, 'white', .5) + g.P(`M22 264A28 28 0 0 1 78 264Z`, 'melon', .6);
      [[36, 244], [50, 240], [64, 244]].forEach(([x, y]) => o += g.dot(x, y, .8));
      o += g.door(30, 246, 40, 14, '한 입');
      o += tiny(g, 50, 270, '창문은 선생님이 칼로 잘라요');
      o += lab(g, 112, 222, '옆에 세우는 나', 3.1) + standUp(g, 112, 242, (x, y) => kidRing(g, x, y, 1));
      // 재료
      o += g.P(rect(140, 218, 56, 58, 5), 'white') + g.T(168, 229, '여러 재료', 4.2) + lab(g, 168, 238, '단추와 실로 묶고', 3) + lab(g, 168, 245, '리본으로 꾸며요', 3);
      o += g.mat(152, 263, '단추') + g.mat(168, 263, '실') + g.mat(184, 263, '리본');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '팝업 카드', '칼집 창문', '밀고 당기는 띠', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '단추·실·리본 같은 재료', '칼(선생님)'],
    steps: ['카드 판, 겉표지, 띠, 조각에 색칠하고 오려요.', '카드 판을 가운데 점선에서 반으로 접고, 접힌 채 굵은 두 선을 잘라 펼친 다음 두 선 사이 칸을 안으로 밀어 넣어 튀어나오게 해요.', '튀어나온 칸 앞 흰 칸에 가장 기대되는 일을 쓰고, 카드 안쪽에 하고 싶은 일, 가고 싶은 곳, 방학 다짐을 써요.', '수박 조각의 한 입 창문은 선생님이 칼로 세 변을 잘라 주면, 흰 칸에 맞춰 튀어나온 칸 앞에 붙여요. 나는 세움 날개를 접어 옆에 세워요.', '겉표지의 창문과 칼집 두 줄은 선생님이 칼로 잘라 줘요. 띠 칸에 주마다 할 일을 쓰고, 왼쪽 칼집으로 넣어 창문 뒤를 지나 오른쪽 칼집으로 빼요.', '겉표지 뒤 네 귀퉁이만 풀칠해 카드 바깥에 붙이고, 띠를 밀고 당겨 봐요.', '단추 자리에 단추를 붙이고 실을 감아 카드를 묶고, 리본으로 꾸며요.'],
    tip: '튀어나오는 칸 가운데 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};
M.m7.gx = melon;

/* ═════════ 6월 · 바다 친구 모빌 (S.s6) ═════════ */
const mob = {};
const holeL = (g, x, y, t = '구멍') => hole(g, x, y) + tiny(g, x + 3.6, y + 1, t, 'start');
// 1학년: 큰 고래 한 마리 걸이
mob[1] = {
  act: '큰 고래에 색칠하고 네모 선을 따라 오려 걸어요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '고래 둘레 네모 선을 따라 오려요');
    o += box(g, 16, 66, 178, 156);
    o += clip('s1', rect(16, 66, 178, 156, 4), g.P(waveD(10, 200, 200, 224, 4, 20), 'sky', .8));
    o += whale(g, 91, 150, 2.3);
    o += g.P(rect(68, 162, 58, 13, 5), 'white', .7) + g.T(72, 171, '내 이름', 4, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(90, 172, 122, .5, INK);
    o += holeL(g, 100, 74, '실 구멍');
    o += bubbles(g, [[160, 96, 3], [170, 86, 2], [36, 110, 2.6]]);
    o += g.scis(16, 130, 90, 1.2);
    o += lab(g, 105, 232, '꾸미기 조각');
    o += g.pc(0, [32, 236, 42, 42], fish(g, 51, 257, 1.2, 'orange'));
    o += g.pc(1, [84, 236, 42, 42], starfish(g, 105, 258, 16, 'peach'));
    o += g.pc(2, [136, 236, 42, 42], shell(g, 157, 256, .85, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기', '실에 걸기'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['큰 고래 그림에 색칠해요.', '고래 둘레 네모 선을 따라 오려요.', '고래 배 칸에 내 이름을 써요.', '꾸미기 조각 세 개를 네모 선대로 오려 고래 그림에 붙여요.', '선생님이 실 구멍을 뚫어 주면 실을 꿰어 교실에 걸어요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
// 2학년: 바다 판 + 고래·문어·물고기 큰 조각 붙이기
mob[2] = {
  act: '고래, 문어, 물고기를 오려 바다 판에 붙여 걸어요',
  pages: [['', g => {
    let o = lab(g, 105, 61, '바다 판과 큰 조각을 네모 선대로 오려 점선 자리에 붙여요', 3.3);
    o += box(g, 14, 66, 124, 212);
    o += g.P(rect(18, 70, 116, 204, 6), 'white');
    o += clip('s2', rect(18, 70, 116, 204, 6), g.P(waveD(10, 140, 90, 200, 3, 16), 'sky', .6) + g.P(rect(10, 196, 130, 80, 0), 'lemon', .6));
    o += g.P(rect(18, 70, 116, 204, 6), null);
    o += holeL(g, 76, 78, '실 구멍');
    o += dash(g, ell(66, 120, 30, 20)) + tiny(g, 66, 121, '고래 붙이는 곳');
    o += dash(g, ell(46, 172, 22, 13)) + tiny(g, 46, 173, '물고기 붙이는 곳');
    o += dash(g, ell(104, 166, 22, 25)) + tiny(g, 104, 167, '문어 붙이는 곳');
    o += seaweed(g, 129, 196, .5) + seaweed(g, 24, 196, .4) + bubbles(g, [[112, 110, 2.4], [118, 102, 1.6]]);
    o += g.P(rect(24, 206, 104, 60, 6), 'white', .6) + g.T(76, 218, '바다 친구에게 한마디', 4.6) + lines(g, 30, 122, [234, 248, 262]);
    o += g.scis(14, 150, 90, 1.1);
    o += g.pc(0, [142, 66, 56, 52], whale(g, 166, 96, .8));
    o += g.pc(1, [142, 122, 56, 62], octo(g, 170, 155, .95));
    o += g.pc(2, [142, 188, 56, 40], fish(g, 168, 208, 1.4, 'yellow'));
    o += g.pc(3, [142, 232, 27, 46], starfish(g, 155.5, 255, 11, 'peach'));
    o += g.pc(4, [171, 232, 27, 46], shell(g, 184.5, 254, .6, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '한마디 쓰기', '실에 걸기'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['바다 판과 조각에 색칠해요.', '바다 판과 조각을 모두 네모 선을 따라 오려요.', '고래, 문어, 물고기 조각을 점선 자리에 맞춰 붙여요.', '아래 칸에 바다 친구에게 하고 싶은 말을 써요.', '불가사리와 조개를 붙여 꾸미고, 실 구멍에 실을 꿰어 걸어요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};

const scaleStrip = (g, x, y, h, c) => { const n = Math.round(h / 8), r = h / n / 2; let d = `M${x} ${y}H${x + 8}`; for (let k = 0; k < n; k++) d += `A${f(r)} ${f(r)} 0 0 1 ${x + 8} ${f(y + (k + 1) * 2 * r)}`; return g.P(d + `H${x}Z`, c) + g.glue(rect(x, y, 4, h, 1)); };
// 4학년: 비늘 겹치기 물고기, 팔랑 다리 해파리, 들추는 조개 (2쪽)
mob[4] = {
  act: '비늘을 겹쳐 붙이고 조개 덮개를 들추는 모빌이에요',
  pages: [
    ['물고기와 해파리', g => {
      let o = lab(g, 105, 60, '모양을 따라 오리고, 비늘 띠는 꼬리 쪽 1부터 겹쳐 붙여요', 3.3);
      // 큰 물고기 몸
      const fx = 58, fy = 106, fs = 3.4;
      const bodyD = `M${f(fx - 12 * fs)} ${fy}Q${fx} ${f(fy - 11 * fs)} ${f(fx + 10 * fs)} ${fy}Q${fx} ${f(fy + 11 * fs)} ${f(fx - 12 * fs)} ${fy}Z`;
      o += fish(g, fx, fy, fs, 'peach');
      o += clip('s4f', bodyD, dash(g, 'M58 80V132M70 80V132M82 80V132'));
      [[58, '3'], [70, '2'], [82, '1']].forEach(([x, t]) => o += T4(g, x, 84, t, 3.4, { fill: SUB }));
      o += hole(g, 64, 97) + tiny(g, 64, 92.4, '실 구멍');
      o += dash(g, `M36 116H50`) + tiny(g, 43, 131, '지느러미 붙이는 곳');
      // 비늘 띠
      o += tiny(g, 52, 150, '비늘 띠 3장 (왼쪽 빗금만 풀칠해요)');
      o += scaleStrip(g, 22, 156, 40, 'orange') + T4(g, 26, 202, '3', 3.4) + scaleStrip(g, 44, 156, 40, 'gold') + T4(g, 48, 202, '2', 3.4) + scaleStrip(g, 66, 156, 32, 'red') + T4(g, 70, 194, '1', 3.4);
      o += tiny(g, 52, 212, '몸 밖으로 나온 부분은 몸 모양대로 잘라요');
      // 지느러미 (한쪽만 붙여 팔랑)
      o += g.P('M92 162H108Q114 176 100 186Q94 176 92 162Z', 'orange') + g.glue(rect(92, 158, 16, 4, 1)) + tiny(g, 100, 194, '지느러미');
      // 해파리
      o += g.P(`M124 118Q124 76 160 76Q196 76 196 118Z`, 'lav') + g.face(160, 102, 1.3) + hole(g, 160, 82) + g.P(circ(140, 96, 3), 'white', .5) + g.P(circ(180, 96, 2.2), 'white', .5);
      o += dash(g, 'M130 114H190') + tiny(g, 160, 124, '다리 띠 붙이는 곳 (뒤쪽)');
      o += tiny(g, 160, 136, '해파리 다리 띠 4장 (위만 붙여 팔랑팔랑)');
      ['pink', 'lav', 'sky', 'mint'].forEach((c, i) => { const x = 130 + i * 16; let d = `M${x} 142H${x + 7}`; for (let k = 0; k < 4; k++) d += `Q${x + 11} ${150 + k * 16} ${x + 7} ${158 + k * 16}`; d += `V${222}Q${x + 3.5} 228 ${x} 222`; for (let k = 3; k >= 0; k--) d += `Q${x + 4} ${150 + k * 16} ${x} ${142 + k * 16}`; o += g.P(d + 'Z', c) + g.glue(rect(x, 142, 7, 6, 1)); });
      // 걸이 막대
      o += lab(g, 105, 238, '걸이 막대 (두 장을 겹쳐 붙이면 튼튼해요)', 3.2);
      const bar = (y, c) => { let d = `M20 ${y}`; for (let x = 20; x < 190; x += 17) d += `Q${x + 8.5} ${y - 5} ${x + 17} ${y}`; d += `V${y + 8}`; for (let x = 190; x > 20; x -= 17) d += `Q${x - 8.5} ${y + 13} ${x - 17} ${y + 8}`; return g.P(d + 'Z', c) + [36, 70, 105, 140, 174].map(x => hole(g, x, y + 4)).join(''); };
      o += bar(247, 'blue') + bar(266, 'navy');
      return o;
    }],
    ['조개와 작은 친구', g => {
      let o = lab(g, 105, 60, '조개 덮개는 아래 풀칠 칸만 붙여 들추고, 작은 친구는 큰 것부터 겹쳐요', 3.3);
      // 조개 바닥(안쪽)
      o += tiny(g, 54, 70, '조개 바닥 (안쪽)');
      o += shell(g, 54, 114, 2, 'lpink');
      o += g.P(ell(54, 106, 26, 16), 'cream', .5) + g.P(circ(54, 128, 5), 'white', .6) + g.P(circ(52.5, 126.5, 1.2), 'white', .3);
      o += g.T(54, 101, '바다에게 한마디', 3.4, { font: 'NanumGothic', weight: 800 }) + lines(g, 34, 74, [109, 116]);
      o += dash(g, rect(42, 144, 24, 12, 4)) + tiny(g, 54, 162, '덮개 풀칠 자리') + hole(g, 54, 84);
      // 조개 덮개
      o += tiny(g, 150, 70, '조개 덮개 (아래만 붙여 들춰요)');
      o += shell(g, 150, 114, 2, 'pink') + g.glue(rect(138, 144, 24, 12, 4)) + g.face(150, 104, 1.1);
      // 작은 친구 (겹쳐 붙이기)
      o += lab(g, 105, 178, '겹쳐 붙이는 작은 친구 (큰 것부터)', 3.2);
      o += octo(g, 36, 214, .95, 'pink');
      o += g.P(`M66 208Q66 190 82 190Q98 190 98 208Z`, 'red') + g.face(82, 201, .7) + tiny(g, 58, 240, '문어 2겹');
      o += fish(g, 124, 204, 1.2, 'mint') + fish(g, 160, 204, .75, 'sky') + tiny(g, 140, 220, '물고기 2겹');
      o += starfish(g, 128, 254, 13, 'peach') + starfish(g, 160, 256, 8, 'gold') + tiny(g, 144, 276, '불가사리 2겹');
      o += g.P(circ(186, 254, 8), 'white') + g.P(circ(186, 254, 4.5), 'sky', .5) + tiny(g, 186, 268, '거품 2겹');
      o += crab(g, 50, 262, 1.1) + g.P(ell(80, 266, 7, 4.5), 'orange', .6) + tiny(g, 62, 278, '게 2겹');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개', '팔랑 다리'], mats: ['색연필이나 사인펜', '가위', '풀', '실'],
    steps: ['모든 조각에 색칠하고 모양을 따라 오려요.', '비늘 띠는 꼬리 쪽 1부터 점선에 맞춰 겹쳐 붙이고, 몸 밖으로 나온 부분은 몸 모양대로 잘라요.', '지느러미는 위 풀칠 칸만 붙여 팔랑이게 하고, 해파리 다리 띠도 위 풀칠 칸만 머리 뒤에 붙여요.', '조개 바닥 안쪽에 바다에게 하고 싶은 말을 쓰고, 조개 덮개는 아래 풀칠 칸만 붙여 들출 수 있게 해요.', '문어, 물고기, 불가사리, 거품, 게는 큰 것부터 겹쳐 붙여요.', '걸이 막대 두 장을 겹쳐 붙이고, 구멍마다 실로 바다 친구를 매달아요.'],
    tip: '풀은 빗금 칸에만 조금 바르면 비늘과 다리가 살랑살랑 움직여요.' }
};

const AB = (g, x, y, t) => T4(g, x, y, t, 6, { fill: g.bw ? INK : '#fff', stroke: g.bw ? null : INK, sw: .7, bwFill: INK });
// 5학년: 끼워 세우는 입체 친구 + 고리 해파리 + 십자 걸이 (2쪽)
mob[5] = {
  act: '두 장을 끼우고 둥글게 말아 만드는 입체 바다 친구 모빌이에요',
  pages: [
    ['끼워 만드는 입체 친구', g => {
      let o = lab(g, 105, 60, '같은 모양 두 장을 오리고 굵은 가위집을 잘라, 가위집끼리 십자로 끼워요', 3.3);
      const ws = 1.25;
      o += whale(g, 66, 106, ws) + cut(g, `M66 ${f(106 - 20 * ws)}V104`) + AB(g, 86, 116, 'A') + tiny(g, 72, 90, '가위집', 'start');
      o += whale(g, 66, 167, ws) + cut(g, `M66 ${f(167 + 14 * ws)}V165`) + AB(g, 86, 160, 'B') + tiny(g, 72, 180, '가위집', 'start') + hole(g, 54, 150);
      const fs = 2.4;
      o += fish(g, 150, 100, fs, 'orange') + cut(g, `M150 ${f(100 - 5.5 * fs)}V100`) + AB(g, 181, 103, 'A');
      o += fish(g, 150, 160, fs, 'orange') + cut(g, `M150 ${f(160 + 5.5 * fs)}V160`) + AB(g, 181, 163, 'B') + hole(g, 150, 151);
      o += tiny(g, 150, 76, '물고기 두 장') + tiny(g, 150, 186, 'B를 A 위에서 끼워요');
      // 조개 두 장
      o += shell(g, 130, 236, 1.1, 'lpink') + cut(g, 'M130 216V236') + AB(g, 122, 250, 'A');
      o += shell(g, 176, 236, 1.1, 'lpink') + cut(g, 'M176 256V238') + AB(g, 168, 230, 'B') + hole(g, 176, 222);
      o += tiny(g, 153, 274, '조개 두 장');
      // 보기 그림
      o += lab(g, 54, 204, '끼우면 이렇게 돼요 (보기 그림)', 3.1);
      o += whale(g, 52, 244, .8) + `<g transform="translate(52 244) scale(.32 1) translate(-52 -244)">` + whale(g, 52, 244, .8, 'sky') + '</g>';
      o += g.L('M52 214V222', .5) + tiny(g, 58, 218, '실', 'start');
      return o;
    }],
    ['고리 해파리와 십자 걸이', g => {
      let o = lab(g, 105, 60, '몸통 띠를 둥글게 말고 뚜껑을 덮어 해파리를 만들어요', 3.3);
      o += tiny(g, 14, 68, '몸통 띠', 'start');
      o += g.P(rect(14, 70, 160, 24, 3), 'lav') + g.glue(rect(162, 70, 12, 24, 2)) + dash(g, 'M162 70V94');
      o += g.face(50, 82, 1.1) + g.face(126, 82, 1.1) + bubbles(g, [[88, 78, 2], [94, 86, 1.4], [150, 80, 1.6]]) + g.star(70, 86, 2.4, 'gold', .5) + g.star(108, 86, 2.4, 'gold', .5);
      // 뚜껑
      o += tiny(g, 44, 104, '뚜껑 (날개를 접어 몸통 안쪽에 붙여요)');
      const cx = 44, cy = 138, r = 23.5;
      for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, a1 = a - .22, a2 = a + .22; o += `<path d="M${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}L${f(cx + (r + 5.5) * Math.cos(a1 + .06))} ${f(cy + (r + 5.5) * Math.sin(a1 + .06))}L${f(cx + (r + 5.5) * Math.cos(a2 - .06))} ${f(cy + (r + 5.5) * Math.sin(a2 - .06))}L${f(cx + r * Math.cos(a2))} ${f(cy + r * Math.sin(a2))}Z" fill="url(#hatch)" stroke="${INK}" stroke-width=".6"/>`; }
      o += `<path d="${circ(cx, cy, r)}" fill="${g.fill('lav')}"/>` + dash(g, circ(cx, cy, r)) + g.P(circ(cx, cy, 15), 'pink', .5) + hole(g, cx, cy) + tiny(g, cx, cy + 7, '실 구멍');
      // 다리 띠
      o += tiny(g, 138, 104, '꼬불 다리 6장 (연필에 감아요)');
      ['pink', 'lav', 'sky', 'pink', 'lav', 'sky'].forEach((c, i) => { const x = 88 + i * 17; o += g.P(rect(x, 110, 8, 70, 3), c) + g.glue(rect(x, 110, 8, 7, 2)) + g.L(`M${x + 2} ${126}L${x + 6} ${132}M${x + 2} ${146}L${x + 6} ${152}M${x + 2} ${166}L${x + 6} ${172}`, .4); });
      o += tiny(g, 138, 188, '빗금을 몸통 안쪽 아래에 붙여요');
      // 십자 걸이
      o += lab(g, 105, 200, '십자 걸이 막대 (가위집끼리 끼워요)', 3.2);
      o += g.P(rect(20, 206, 170, 14, 4), 'blue') + cut(g, 'M105 206V213') + AB(g, 92, 216, 'A');
      o += g.P(rect(20, 228, 170, 14, 4), 'navy') + cut(g, 'M105 242V235') + AB(g, 118, 238, 'B');
      [30, 62, 148, 180].forEach(x => o += hole(g, x, 213) + hole(g, x, 235));
      o += lab(g, 105, 256, '가운데 십자로 모인 곳에 실을 묶어 걸고, 구멍마다 바다 친구를 매달아요', 3.1);
      o += fish(g, 40, 272, .5, 'orange') + octo(g, 70, 274, .3) + whale(g, 140, 274, .3) + fish(g, 172, 272, .5, 'yellow');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '십자로 끼우기', '둥글게 말기', '입체 모빌'], mats: ['색연필이나 사인펜', '가위', '풀', '실', '연필'],
    steps: ['모든 조각에 색칠하고 굵은 선을 따라 오려요. 가위집 선도 가위로 잘라요.', '고래, 물고기, 조개는 B의 가위집을 A의 가위집 위에서 십자로 끼워 입체로 만들어요.', '해파리 몸통 띠를 둥글게 말아 빗금 칸을 붙이고, 뚜껑 날개를 접어 몸통 위 안쪽에 붙여요.', '다리 띠를 연필에 감아 꼬불꼬불하게 만든 다음, 빗금을 몸통 안쪽 아래에 붙여요.', '십자 걸이 막대 두 개를 가위집끼리 끼우고, 구멍마다 실로 바다 친구를 매달아요.'],
    tip: '가위집은 모양 높이의 반까지만 잘라야 끼웠을 때 위아래가 딱 맞아요.' }
};
const armD = (x, y, len, dir = 1) => `M${f(x - 5)} ${y}A5 5 0 0 1 ${f(x + 5)} ${y}Q${f(x + 6)} ${f(y + len * .35)} ${f(x + dir * 7)} ${f(y + len * .6)}Q${f(x + dir * 10)} ${f(y + len * .9)} ${f(x + dir * 3)} ${f(y + len)}Q${f(x + dir * 1)} ${f(y + len * .8)} ${f(x + dir * 2)} ${f(y + len * .6)}Q${f(x - 4)} ${f(y + len * .35)} ${f(x - 5)} ${y}Z`;
// 6학년: 할핀으로 움직이는 고래와 문어 + 칼집 창문 + 여러 층 균형 모빌 (2쪽)
mob[6] = {
  act: '할핀으로 움직이고 창문이 열리는 균형 모빌이에요',
  pages: [
    ['움직이는 고래와 문어', g => {
      let o = lab(g, 105, 60, '모양대로 오리고, 할핀 자리를 맞춰 꽂으면 꼬리와 팔이 움직여요', 3.3);
      const ws = 1.5;
      o += tiny(g, 88, 70, '고래 앞장');
      o += whaleBody(g, 62, 112, ws) + g.door(50, 115, 24, 12, '뱃속') + g.mat(93, 110, '할핀') + hole(g, 62, 86);
      o += tiny(g, 150, 68, '고래 뒷장 (그림이 앞을 보게 뒤에 겹쳐요)');
      o += g.P(`M${f(150 - 26 * ws)} 112Q${f(150 - 26 * ws)} ${f(112 - 20 * ws)} 150 ${f(112 - 20 * ws)}Q${f(150 + 22 * ws)} ${f(112 - 20 * ws)} ${f(150 + 26 * ws)} ${f(112 - 3 * ws)}Q${f(150 + 28 * ws)} ${f(112 + 6 * ws)} ${f(150 + 22 * ws)} ${f(112 + 9 * ws)}Q${f(150 + 14 * ws)} ${f(112 + 14 * ws)} 150 ${f(112 + 14 * ws)}Q${f(150 - 26 * ws)} ${f(112 + 14 * ws)} ${f(150 - 26 * ws)} 112Z`, 'sky');
      o += g.P(rect(138, 115, 24, 12, 2), 'white', .5) + tiny(g, 150, 122, '뱃속 친구 그리기') + g.glue(rect(118, 96, 18, 16, 3), 127, 103) + tiny(g, 127, 116, '머리 쪽만') + g.mat(181, 110, '할핀') + hole(g, 150, 86);
      // 꼬리
      o += tiny(g, 40, 148, '고래 꼬리');
      o += g.P(`M28 159A7 7 0 0 0 28 173L44 170C50 174 54 184 58 188Q62 176 66 166Q62 156 58 144C54 148 50 158 44 162Z`, 'blue') + g.mat(28, 166, '할핀');
      // 문어
      o += tiny(g, 104, 148, '문어 몸');
      o += octo(g, 104, 182, 1.05, 'pink') + g.mat(87, 172, '할핀') + g.mat(121, 172, '할핀') + hole(g, 104, 158);
      o += tiny(g, 164, 148, '문어 팔 두 개');
      o += g.P(armD(150, 160, 44, -1), 'pink') + g.mat(150, 160, '할핀') + g.P(armD(178, 160, 44, 1), 'pink') + g.mat(178, 160, '할핀');
      // 할핀 안내
      o += g.P(rect(16, 218, 178, 60, 6), 'white');
      o += g.T(105, 230, '할핀으로 움직이게 해요', 4.6);
      o += lab(g, 105, 242, '두 조각의 할핀 자리를 겹치고 연필 끝으로 작은 구멍을 내요', 3.1) + lab(g, 105, 251, '할핀을 꽂고 뒤에서 다리를 양쪽으로 벌려요', 3.1) + lab(g, 105, 260, '너무 꽉 누르지 않아야 꼬리와 팔이 잘 움직여요', 3.1);
      o += g.mat(30, 268, '할핀') + g.mat(180, 268, '할핀');
      return o;
    }],
    ['균형 막대와 매다는 친구', g => {
      let o = lab(g, 105, 60, '큰 막대 아래에 작은 막대 두 개를 매달아 두 층 모빌을 만들어요', 3.3);
      o += tiny(g, 105, 68, '큰 막대');
      o += g.P(rect(20, 70, 170, 12, 4), 'blue') + hole(g, 26, 76) + hole(g, 105, 76) + hole(g, 184, 76);
      o += tiny(g, 60, 91, '작은 막대 1') + tiny(g, 150, 91, '작은 막대 2');
      o += g.P(rect(20, 93, 80, 10, 4), 'navy') + [26, 60, 94].map(x => hole(g, x, 98)).join('');
      o += g.P(rect(110, 93, 80, 10, 4), 'navy') + [116, 150, 184].map(x => hole(g, x, 98)).join('');
      // 보기 그림
      o += lab(g, 105, 116, '이렇게 매달아요 (보기 그림)', 3.2);
      const sl = (d) => `<path d="${d}" stroke="${g.bw ? INK : '#9C8F88'}" stroke-width=".4" fill="none"/>`;
      o += sl('M105 120V128') + g.P(rect(55, 128, 100, 4, 1.5), 'blue', .5);
      o += sl('M58 132V146M152 132V146') + g.P(rect(30, 146, 56, 3.5, 1.2), 'navy', .5) + g.P(rect(124, 146, 56, 3.5, 1.2), 'navy', .5);
      o += sl('M105 132V170') + sl('M33 149.5V170M58 149.5V178M83 149.5V166M127 149.5V166M152 149.5V178M177 149.5V170');
      o += whale(g, 105, 182, .38) + fish(g, 33, 175, .45, 'orange') + octo(g, 58, 186, .32) + starfish(g, 83, 171, 5, 'peach') + shell(g, 127, 172, .28, 'lpink') + fish(g, 152, 183, .45, 'yellow') + crab(g, 177, 175, .5);
      [[33, 168], [58, 176], [127, 164], [152, 176]].forEach(([x, y]) => o += g.dot(x, y, .9, 'gold'));
      o += tiny(g, 162, 196, '노란 점은 비즈예요', 'start');
      // 매다는 친구
      o += lab(g, 105, 208, '매다는 작은 친구 (구멍에 실을 꿰어요)', 3.2);
      o += fish(g, 30, 232, 1.1, 'orange') + hole(g, 32, 229) + fish(g, 72, 232, 1.1, 'yellow') + hole(g, 74, 229);
      o += starfish(g, 110, 232, 12, 'peach') + hole(g, 110, 223) + shell(g, 146, 232, .7, 'lpink') + hole(g, 146, 222) + crab(g, 180, 234, .95) + hole(g, 180, 230);
      // 재료
      o += g.P(rect(16, 252, 178, 26, 6), 'white') + g.T(64, 263, '여러 재료로 꾸며요', 4.4) + lab(g, 64, 272, '실에 비즈를 꿰어 매듭을 지어요', 3) + g.mat(130, 265, '실') + g.mat(150, 265, '비즈') + g.mat(170, 265, '할핀') + g.mat(186, 265, '리본');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 움직이기', '칼집 창문', '균형 모빌', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '실·비즈·리본 같은 재료', '칼(선생님)'],
    steps: ['모든 조각에 색칠하고 모양을 따라 오려요.', '고래 앞장의 배 창문은 선생님이 칼로 세 변을 잘라 주면, 뒷장 흰 칸에 뱃속 친구를 그려요.', '고래 꼬리는 앞장과 뒷장 사이에 끼우고 할핀으로 꽂고, 뒷장은 머리 쪽만 풀칠해 그림이 앞을 보게 겹쳐 붙여요.', '문어 팔 두 개도 문어 몸의 할핀 자리에 할핀으로 꽂아 움직이게 해요.', '큰 막대 양 끝 구멍에 작은 막대 두 개를 실로 매달아요.', '작은 막대와 큰 막대 가운데 구멍에 실과 비즈로 바다 친구를 매달아요.', '큰 막대 가운데 구멍에 실을 달아 걸고, 기울면 실 길이를 바꿔 균형을 맞춰요.'],
    tip: '한쪽으로 기울면 가벼운 쪽 친구를 막대 끝으로 옮겨 균형을 맞춰요.' }
};
S.s6.gx = mob;

/* ═════════ 7월 · 여름 방학 그림일기 미니북 (S.s7) ═════════ */
const parasol = (g, x, y, s = 1) => g.L(`M${x} ${f(y - 2 * s)}V${f(y + 26 * s)}`, 1.1 * s) + g.P(`M${f(x - 18 * s)} ${f(y + 2 * s)}Q${f(x - 16 * s)} ${f(y - 14 * s)} ${x} ${f(y - 15 * s)}Q${f(x + 16 * s)} ${f(y - 14 * s)} ${f(x + 18 * s)} ${f(y + 2 * s)}Q${f(x + 12 * s)} ${f(y - 2 * s)} ${f(x + 6 * s)} ${f(y + 2 * s)}Q${x} ${f(y - 2 * s)} ${f(x - 6 * s)} ${f(y + 2 * s)}Q${f(x - 12 * s)} ${f(y - 2 * s)} ${f(x - 18 * s)} ${f(y + 2 * s)}Z`, 'red') + g.P(`M${f(x - 6 * s)} ${f(y + 2 * s)}Q${f(x - 5 * s)} ${f(y - 12 * s)} ${x} ${f(y - 15 * s)}Q${f(x + 5 * s)} ${f(y - 12 * s)} ${f(x + 6 * s)} ${f(y + 2 * s)}Q${x} ${f(y - 2 * s)} ${f(x - 6 * s)} ${f(y + 2 * s)}Z`, 'white', .6);
const castle = (g, x, y, s = 1) => g.P(rpoly([[x - 14 * s, y + 10 * s], [x - 14 * s, y - 4 * s], [x - 9 * s, y - 4 * s], [x - 9 * s, y - 8 * s], [x - 4 * s, y - 8 * s], [x - 4 * s, y - 14 * s], [x + 4 * s, y - 14 * s], [x + 4 * s, y - 8 * s], [x + 9 * s, y - 8 * s], [x + 9 * s, y - 4 * s], [x + 14 * s, y - 4 * s], [x + 14 * s, y + 10 * s]], .8 * s), 'tan') + g.P(rect(x - 3 * s, y + 2 * s, 6 * s, 8 * s, 2.5 * s), 'brown', .5) + g.L(`M${x} ${f(y - 14 * s)}V${f(y - 20 * s)}`, .5) + g.P(`M${x} ${f(y - 20 * s)}L${f(x + 5 * s)} ${f(y - 18.5 * s)}L${x} ${f(y - 17 * s)}Z`, 'red', .4) + g.face(x, y + -3 * s, .45 * s, { cheek: false });
const beach = (g, id, x, y, w, h) => { // 여름 바닷가 그림
  let r = g.P(rect(x, y, w, h, 6), 'sky', 0);
  r += clip(id, rect(x, y, w, h, 6), g.P(waveD(x - 4, x + w + 4, f(y + h * .5), y + h + 2, h * .03, w / 8), 'blue') + g.P(waveD(x - 10, x + w + 4, f(y + h * .66), y + h + 2, h * .03, w / 8), 'navy') + g.P(`M${f(x + w * .45)} ${y + h + 2}Q${f(x + w * .62)} ${f(y + h * .62)} ${f(x + w + 4)} ${f(y + h * .68)}V${y + h + 2}Z`, 'lemon'));
  return r + g.P(rect(x, y, w, h, 6), null);
};
const date = (g, x, y, size = 3.2) => g.T(x, y, '___월 ___일 ___요일', size, { anchor: 'start', font: 'NanumGothic', weight: 700 });
const weather = (g, x, y) => g.T(x, y, '날씨', 3.2, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.P(circ(x + 12, y - 1.2, 2), 'gold', .45) + cloud(g, x + 19, y + .6, .3);
const diary = {};
// 1학년: 바닷가 그림 한 장 그림일기
diary[1] = {
  act: '큰 바닷가 그림에 색칠하는 그림일기 한 장이에요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '그림일기 둘레 네모 선을 따라 오려요');
    o += box(g, 16, 66, 178, 166);
    o += g.T(105, 81, '나의 여름 그림일기', 7.4) + g.star(54, 78, 3.6, 'gold', .6) + g.star(156, 78, 3.6, 'gold', .6);
    o += beach(g, 'd1', 24, 88, 162, 112);
    o += sun(g, 46, 110, 11) + cloud(g, 92, 108, 1.5) + cloud(g, 128, 98, 1);
    o += kidRing(g, 70, 162, 1.6) + bubbles(g, [[100, 168, 2.2], [104, 161, 1.5], [36, 182, 1.8]]);
    o += parasol(g, 160, 150, 1.3) + castle(g, 134, 180, 1.1);
    o += g.P(rect(36, 208, 138, 16, 6), 'white', .7) + g.T(44, 219, '내 이름', 5, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(68, 220, 166, .5, INK);
    o += g.scis(16, 150, 90, 1.2);
    o += lab(g, 105, 240, '꾸미기 조각');
    o += g.pc(0, [32, 244, 42, 36], crab(g, 53, 264, 1.3));
    o += g.pc(1, [84, 244, 42, 36], melonWedge(g, 105, 262, .95));
    o += g.pc(2, [136, 244, 42, 36], icecream(g, 157, 260, .85, 'pink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 바닷가 그림에 색칠해요.', '그림일기 둘레 네모 선을 따라 오려요.', '이름 칸에 내 이름을 써요.', '꾸미기 조각 세 개를 네모 선대로 오려 그림에 붙여요.'],
    tip: '튜브를 탄 아이에게 내 얼굴처럼 머리 모양을 그려 주어도 좋아요.' }
};
// 2학년: 반 접는 카드 + 해·튜브 탄 나 큰 조각
diary[2] = {
  act: '반 접는 그림일기 카드에 큰 조각을 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 61, '카드와 큰 조각을 네모 선대로 오려, 반 접고 점선 자리에 붙여요', 3.3);
    o += box(g, 14, 66, 182, 128);
    // 뒤표지 (왼쪽)
    o += g.P(rect(18, 70, 84, 120, 6), 'lemon');
    o += tiny(g, 60, 76, '뒤표지') + date(g, 22, 84, 3.1);
    o += g.P(rect(24, 88, 72, 54, 4), 'white', .5) + g.T(60, 118, '그림', 4.4, { font: 'NanumGothic', weight: 700, fill: '#C9BEB6' });
    o += lines(g, 24, 96, [156, 170, 184]);
    // 앞표지 (오른쪽)
    o += g.P(rect(108, 70, 84, 120, 6), 'sky');
    o += clip('d2', rect(108, 70, 84, 120, 6), g.P(waveD(100, 200, 170, 194, 3, 14), 'blue'));
    o += g.P(rect(108, 70, 84, 120, 6), null);
    o += g.P(rect(114, 76, 72, 24, 6), 'white', .6) + g.T(150, 86, '나의 여름', 5.6) + g.T(150, 96, '그림일기', 5.6);
    o += dash(g, circ(125, 128, 18)) + tiny(g, 125, 129, '해 붙이는 곳');
    o += dash(g, ell(168.5, 141, 21.5, 26)) + tiny(g, 168.5, 142, '나 붙이는 곳');
    o += g.P(rect(114, 174, 72, 12, 4), 'white', .6) + g.T(118, 182.5, '이름', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(130, 183, 182, .4, INK);
    o += dash(g, 'M105 66V194');
    o += g.scis(14, 130, 90, 1.1);
    o += lab(g, 60, 202, '큰 조각') + lab(g, 156, 202, '꾸미기 조각');
    o += g.pc(0, [14, 206, 46, 46], sun(g, 37, 229, 12));
    o += g.pc(1, [64, 206, 50, 72], kidRing(g, 89, 240, 1.8));
    o += g.pc(2, [118, 206, 38, 34], melonWedge(g, 137, 223, .85));
    o += g.pc(3, [160, 206, 38, 34], crab(g, 179, 225, .95));
    o += g.pc(4, [118, 244, 38, 34], starfish(g, 137, 262, 12, 'peach'));
    o += g.pc(5, [160, 244, 38, 34], shell(g, 179, 261, .65, 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '반 접기', '그림일기 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드와 조각에 색칠해요.', '카드와 조각을 모두 네모 선을 따라 오려요.', '카드를 가운데 점선에서 반으로 접어요.', '해와 튜브 탄 나 조각을 앞표지 점선 자리에 맞춰 붙이고, 이름을 써요.', '뒤표지 그림 칸에 방학에 한 일을 그리고, 날짜와 세 줄 일기를 써요.', '꾸미기 조각으로 카드를 꾸며요.'],
    tip: '튜브 탄 나 조각에 내 얼굴을 그려 넣으면 더 좋아요.' }
};

// 4학년: 들추는 덮개 그림일기 + 티켓 주머니 + 겹친 해 (2쪽)
const spread = (g, y0, kind) => { // 펼친 두 쪽 (왼쪽 그림 칸에 덮개)
  let o = g.P(rect(14, y0, 182, 100, 5), 'white') + dash(g, `M105 ${y0}V${y0 + 100}`);
  o += date(g, 20, y0 + 7, 3) + g.P(rect(22, y0 + 18, 76, 36, 3), 'lemon', .5) + g.T(60, y0 + 38, '그림', 4.2, { font: 'NanumGothic', weight: 700, fill: '#C9BEB6' });
  o += dash(g, curtainD(20, y0 + 10, 80, 60)) + dash(g, `M20 ${y0 + 16}H100`) + tiny(g, 60, y0 + 14.4, kind === 'c' ? '구름 덮개 풀칠 자리' : '파도 덮개 풀칠 자리');
  o += g.T(22, y0 + 80, '그림 제목', 3.2, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(40, y0 + 81, 96, .4) + g.line(22, y0 + 92, 96, .4);
  o += weather(g, 112, y0 + 9) + g.T(150, y0 + 22, '오늘 있었던 일', 4.4) + lines(g, 112, 188, [y0 + 34, y0 + 46, y0 + 58, y0 + 70, y0 + 82]);
  return o;
};
diary[4] = {
  act: '덮개를 들추면 그림이 나오는 그림일기예요',
  pages: [
    ['속지 두 장', g => {
      let o = lab(g, 105, 60, '속지 두 장을 오려 반으로 접어요. 그림 칸 위에는 2쪽의 덮개를 붙여요', 3.3);
      o += spread(g, 66, 'c') + spread(g, 176, 'w');
      o += tiny(g, 192, 164, '1, 2쪽', 'end') + tiny(g, 192, 274, '3, 4쪽', 'end');
      return o;
    }],
    ['표지와 덮개', g => {
      let o = lab(g, 105, 60, '표지와 조각을 모양대로 오리고, 덮개는 위 풀칠 칸만 붙여요', 3.3);
      o += g.P(rect(14, 66, 182, 100, 5), 'mint') + dash(g, 'M105 66V166');
      o += tiny(g, 60, 72, '뒤표지') + dash(g, rect(22, 92, 76, 30, 3)) + tiny(g, 60, 106, '티켓 주머니 붙이는 곳') + tiny(g, 60, 112, '(위는 열어 두어요)');
      o += g.T(60, 146, '이 책을 만든 사람', 3.6, { font: 'NanumGothic', weight: 800 }) + g.line(30, 157, 90, .4, INK);
      o += g.P(rect(114, 74, 74, 24, 6), 'white', .6) + g.T(151, 84, '나의 여름', 5.4) + g.T(151, 94, '그림일기', 5.4);
      o += dash(g, circ(130, 128, 15)) + tiny(g, 130, 129, '해 2겹 자리') + whale(g, 170, 136, .4) + fish(g, 168, 154, .5, 'orange');
      // 덮개
      o += tiny(g, 56, 174, '구름 덮개 (1쪽)') + tiny(g, 150, 174, '파도 덮개 (3쪽)');
      o += g.P(curtainD(16, 178, 80, 60), 'white') + g.glue(rect(16, 178, 80, 6, 1.5)) + dash(g, 'M16 184H96') + g.face(56, 208, 1.3) + g.T(56, 222, '들춰 봐요', 3.8, { font: 'NanumGothic', weight: 800, fill: SUB });
      o += g.P(curtainD(110, 178, 80, 60), 'blue') + g.glue(rect(110, 178, 80, 6, 1.5)) + dash(g, 'M110 184H190') + g.P(waveD(114, 186, 200, 206, 2.5, 12), 'navy', .5) + fish(g, 146, 220, .8, 'orange') + g.T(150, 194, '무엇을 했을까요?', 3.6, { font: 'NanumGothic', weight: 800 });
      // 주머니
      o += tiny(g, 54, 246, '티켓 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[28, 250], [28, 274], [22, 271], [22, 253]], 'glue') + H.flap(g, [[92, 274], [92, 250], [98, 253], [98, 271]], 'glue') + H.flap(g, [[28, 274], [92, 274], [88, 280], [32, 280]], 'glue');
      o += g.P(rect(28, 250, 64, 24, 0), 'lemon', 0) + g.L('M28 250H92', .85) + dash(g, 'M28 250V274H92V250') + T4(g, 60, 264, '기념 티켓', 4);
      // 티켓
      o += tiny(g, 128, 246, '티켓 2장');
      ['pink', 'sky'].forEach((c, i) => { const x = 104 + i * 26; o += g.P(rect(x, 250, 22, 30, 3), c) + g.L(`M${x} ${256}H${x + 22}`, .4) + g.T(x + 11, 255, '티켓', 3, { font: 'NanumGothic', weight: 800 }) + lines(g, x + 3, x + 19, [266, 274]); });
      // 해 2겹
      o += tiny(g, 176, 246, '해 2겹');
      let rays = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; rays += g.L(`M${f(172 + 10 * Math.cos(a))} ${f(266 + 10 * Math.sin(a))}L${f(172 + 13 * Math.cos(a))} ${f(266 + 13 * Math.sin(a))}`, .8, 'orange'); }
      o += rays + g.P(circ(172, 266, 8.5), 'gold') + g.P(circ(191, 266, 5), 'orange') + g.face(191, 266, .5);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러'],
    steps: ['속지, 표지, 덮개, 주머니, 티켓, 해에 색칠하고 모양을 따라 오려요.', '속지 그림 칸에 방학에 한 일을 그리고, 오른쪽 쪽에 날짜와 그날의 일을 써요.', '구름 덮개와 파도 덮개는 위 풀칠 칸만 그림 칸 위 점선 자리에 붙여 들출 수 있게 해요.', '뒤표지 점선 자리에 티켓 주머니를 양옆과 아래 날개만 붙이고, 티켓에 기억에 남는 곳을 써서 꽂아요.', '해 두 겹을 큰 것부터 앞표지 동그라미 자리에 겹쳐 붙여요.', '속지 두 장을 반 접어 겹치고 표지로 감싸, 가운데 접는 선을 스테이플러로 찍어 묶어요.'],
    tip: '덮개 위에 물음을 써 두면 친구가 들춰 보며 맞혀 볼 수 있어요.' }
};
// 5학년: 펼치면 튀어나오는 팝업 그림일기 (2쪽)
diary[5] = {
  act: '펼치면 바닷가가 튀어나오는 팝업 그림일기예요',
  pages: [
    ['팝업 일기 판', g => {
      let o = lab(g, 105, 58, '가운데 점선으로 반 접고, 접힌 채 굵은 가위집 네 줄을 잘라 두 칸을 안으로 밀어요', 3.2);
      o += g.P(rect(14, 64, 182, 214, 6), 'sky') + g.P(rect(20, 70, 170, 202, 4), 'white', .5);
      const tab = (y1, y2, d, c) => `<path d="M${105 - d} ${y1}H${105 + d}V${y2}H${105 - d}Z" fill="${g.fill(c)}"/>` + cut(g, `M${105 - d} ${y1}H${105 + d}M${105 - d} ${y2}H${105 + d}`) + dash(g, `M${105 - d} ${y1}V${y2}M${105 + d} ${y1}V${y2}`) + valley(g, `M105 ${y1}V${y2}`);
      o += dash(g, 'M105 64V100M105 126V164M105 206V278');
      o += tab(100, 126, 12, 'lemon') + tab(164, 206, 18, 'mint');
      o += tiny(g, 121, 115, '해와 구름 칸', 'start') + tiny(g, 126, 187, '나 칸', 'start');
      // 왼쪽 쪽
      o += g.T(58, 82, '나의 여름 그림일기', 4.8) + date(g, 24, 94, 3) + weather(g, 24, 104);
      o += lines(g, 26, 84, [118, 130, 142, 154, 166, 178, 190, 202, 214, 226]);
      // 오른쪽 쪽
      o += g.T(150, 82, '오늘의 바닷가', 4.8);
      o += lines(g, 128, 186, [96, 108, 120, 132, 144, 156]);
      o += g.P(rect(126, 222, 62, 44, 4), 'lemon', .5) + tiny(g, 157, 228, '세우는 조각 붙이는 곳') + dash(g, 'M134 252H148M150 252H164M166 252H180');
      o += g.P(rect(26, 238, 58, 28, 4), 'white', .5) + g.T(30, 248, '이름', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(30, 260, 80, .4, INK);
      return o;
    }],
    ['튀어나오고 세우는 조각', g => {
      let o = lab(g, 105, 60, '조각을 오려 튀어나온 칸 앞면에 붙이고, 세움 날개 조각은 바닥에 세워요', 3.3);
      o += tiny(g, 56, 70, '해와 구름 (위 칸에)');
      o += g.P(rect(20, 74, 72, 40, 6), 'sky') + sun(g, 40, 94, 9) + cloud(g, 70, 96, 1.4);
      o += tiny(g, 150, 70, '튜브 탄 나 (아래 칸에 · 얼굴을 그려요)');
      o += g.P(rect(112, 74, 76, 60, 6), 'blue') + g.P(waveD(112, 188, 112, 134, 3, 12), 'navy', .6) + kidRing(g, 150, 104, 1.8);
      o += lab(g, 105, 150, '세우는 조각 (세움 날개를 접어 오른쪽 아래 칸에 붙여요)', 3.2);
      o += standUp(g, 40, 172, (x, y) => parasol(g, x, y - 6, .95), 26) + standUp(g, 84, 174, (x, y) => castle(g, x, y - 2, 1), 26) + standUp(g, 126, 176, (x, y) => crab(g, x, y + 4, 1.1), 26) + standUp(g, 168, 176, (x, y) => starfish(g, x, y + 2, 12, 'peach'), 26);
      o += lab(g, 105, 218, '용수철 띠 (점선을 번갈아 접어 조각 뒤에 붙이면 톡 튀어나와요)', 3.1);
      const spring = (x, y, w) => { let r = g.P(rect(x, y, w, 10, 1.5), 'lemon'); const st = w / 6; for (let k = 1; k < 6; k++) r += dash(g, `M${f(x + k * st)} ${y}V${y + 10}`); return r + g.glue(rect(x, y, st, 10, 1.5)) + g.glue(rect(x + w - st, y, st, 10, 1.5)); };
      o += spring(20, 226, 80) + spring(110, 226, 80);
      o += lab(g, 105, 252, '꾸미기 조각', 3.2) + fish(g, 34, 268, .8, 'orange') + melonWedge(g, 72, 268, .8) + icecream(g, 104, 266, .7, 'pink') + shell(g, 136, 268, .5, 'lpink') + ring(g, 170, 268, 9, 'pink');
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
      let o = lab(g, 105, 60, '두 띠를 오려 풀칠 날개로 이어 붙이고, 점선을 번갈아 앞뒤로 접어요', 3.3);
      const strip = (y0, n0, tab) => {
        let r = '';
        for (let i = 0; i < 3; i++) {
          const x = 16 + i * 56, k = n0 + i;
          r += g.P(rect(x, y0, 56, 98, 0), 'white', 0);
          r += g.T(x + 4, y0 + 7, '___월 ___일', 3, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.P(circ(x + 44, y0 + 5.6, 1.8), 'gold', .4) + cloud(g, x + 50, y0 + 7.2, .26);
          r += g.P(rect(x + 4, y0 + 11, 48, 40, 3), 'lemon', .5) + g.T(x + 28, y0 + 33, '그림', 3.8, { font: 'NanumGothic', weight: 700, fill: '#C9BEB6' });
          r += lines(g, x + 5, x + 51, [y0 + 60, y0 + 70, y0 + 80, y0 + 90]) + tiny(g, x + 51, y0 + 96, `${k}`);
        }
        r += g.L(`M16 ${y0}H184V${y0 + 98}H16Z`, 1.05);
        if (tab) r += `<path d="M184 ${y0 + 4}H194V${y0 + 94}H184Z" fill="url(#hatch)" stroke="${INK}" stroke-width=".8"/>` + tiny(g, 189, y0 + 50, '풀');
        [72, 128].forEach((x, i) => r += (i + n0) % 2 ? dash(g, `M${x} ${y0}V${y0 + 98}`) : valley(g, `M${x} ${y0}V${y0 + 98}`));
        if (tab) r += dash(g, `M184 ${y0}V${y0 + 98}`);
        return r;
      };
      o += strip(68, 1, true) + tiny(g, 100, 172, '첫째 띠 (풀칠 날개를 둘째 띠 4번 칸 뒤에 붙여요)');
      o += strip(178, 4, false) + tiny(g, 100, 282, '둘째 띠');
      return o;
    }],
    ['표지와 날씨 띠', g => {
      let o = lab(g, 105, 60, '창문, 날씨 창, 칼집 두 줄은 선생님이 칼로 잘라요', 3.3);
      // 앞표지
      o += tiny(g, 47, 68, '앞표지');
      o += g.P(rect(16, 72, 62, 104, 5), 'mint') + g.P(rect(20, 76, 54, 96, 3), 'lemon', .5);
      o += g.T(47, 86, '나의 여름', 5) + g.T(47, 95, '병풍 일기', 5);
      o += g.door(33, 102, 28, 24, '내 얼굴');
      o += g.P(rect(29, 140, 36, 22, 3), 'white', .5) + cut(g, 'M33 144H61V158H33Z') + tiny(g, 47, 138.5, '날씨 창') + cut(g, 'M25 142V160M69 142V160');
      o += tiny(g, 47, 167, '띠를 칼집에 끼워요');
      // 뒤표지
      o += tiny(g, 117, 68, '뒤표지');
      o += g.P(rect(86, 72, 62, 104, 5), 'mint') + g.P(rect(90, 76, 54, 96, 3), 'lemon', .5);
      o += g.T(117, 88, '이 책을 만든', 3.8) + g.T(117, 96, '사람', 3.8) + g.line(96, 108, 138, .4, INK);
      o += g.mat(117, 126, '리본') + tiny(g, 117, 136, '리본을 붙여 감아 묶어요');
      o += sun(g, 104, 156, 5) + fish(g, 128, 158, .55, 'orange');
      // 얼굴 카드
      o += tiny(g, 174, 68, '얼굴 카드');
      o += g.P(rect(158, 72, 32, 28, 3), 'white') + g.P(circ(174, 87, 9), 'peach', .5) + tiny(g, 174, 105, '내 얼굴을 그려');
      o += tiny(g, 174, 110, '창문 뒤에 붙여요');
      o += g.mat(174, 128, '털실') + g.mat(174, 146, '스티커');
      o += tiny(g, 174, 158, '여러 재료로') + tiny(g, 174, 163, '표지를 꾸며요');
      // 날씨 띠
      o += lab(g, 82, 188, '날씨 띠 (칼집에 끼워 밀고 당겨요)', 3.2);
      o += g.P(rect(16, 194, 136, 14, 3), 'white');
      o += g.P(rect(16, 194, 12, 14, 3), 'tan', .6) + g.P(rect(140, 194, 12, 14, 3), 'tan', .6);
      const icons = [(x, y) => g.P(circ(x - 6, y, 3.6), 'gold', .5) + g.face(x - 6, y, .35), (x, y) => cloud(g, x - 6, y + 1.6, .45), (x, y) => g.P(`M${x - 7} ${y - 3}Q${x - 5} ${y + 1} ${x - 7} ${y + 2}Q${x - 9} ${y + 1} ${x - 7} ${y - 3}Z`, 'blue', .4) + g.P(`M${x - 3} ${y - 1}Q${x - 1} ${y + 3} ${x - 3} ${y + 4}Q${x - 5} ${y + 3} ${x - 3} ${y - 1}Z`, 'blue', .4), (x, y) => H.rainbow(g, x - 6, y + 3, .26)];
      ['맑음', '흐림', '비', '무지개'].forEach((t, i) => { const x = 28 + i * 28; o += g.L(`M${x} 194V208`, .5) + icons[i](x + 10, 200) + T4(g, x + 18, 202.5, t, 3); });
      o += g.L('M140 194V208', .5);
      // 꾸미기 조각
      o += lab(g, 176, 188, '꾸미기 조각', 3.2) + crab(g, 168, 202, .6) + starfish(g, 188, 202, 6, 'peach');
      o += lab(g, 105, 222, '책을 묶으면 이렇게 돼요 (보기 그림)', 3.1);
      // 보기 그림: 병풍
      const zx = [40, 60, 80, 100, 120, 140, 160], zy = [238, 246];
      let zz = '';
      for (let i = 0; i < 6; i++) { const x1 = zx[i], x2 = zx[i + 1], up = i % 2 === 0; zz += g.P(`M${x1} ${up ? 232 : 240}L${x2} ${up ? 240 : 232}L${x2} ${up ? 272 : 280}L${x1} ${up ? 264 : 272}Z`, i % 2 ? 'white' : 'lemon', .5); }
      o += zz + g.P('M28 236L40 232V264L28 268Z', 'mint', .5) + g.P('M160 232L172 236V268L160 264Z', 'mint', .5);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '병풍 접기', '칼집 창문', '밀고 당기는 띠', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '리본·털실·스티커 같은 재료', '칼(선생님)'],
    steps: ['속지 두 띠, 표지 두 장, 얼굴 카드, 날씨 띠, 조각에 색칠하고 오려요.', '첫째 띠의 풀칠 날개를 둘째 띠 4번 칸 뒤에 붙여 길게 잇고, 점선을 번갈아 앞뒤로 접어 병풍처럼 만들어요.', '칸마다 날짜와 날씨를 쓰고 그림을 그린 다음 그날의 일을 써요.', '앞표지의 창문, 날씨 창, 칼집 두 줄은 선생님이 칼로 잘라 줘요.', '얼굴 카드를 창문 뒤에 붙이고, 날씨 띠를 왼쪽 칼집으로 넣어 날씨 창 뒤를 지나 오른쪽 칼집으로 빼요.', '앞표지는 1번 칸 뒤에, 뒤표지는 6번 칸 뒤에 위아래 가장자리만 풀칠해 붙여요.', '뒤표지 리본 자리에 리본을 붙여 책을 감아 묶고, 털실과 스티커로 꾸며요.'],
    tip: '병풍 칸은 한 장씩 넘기지 말고 길게 쭉 펼쳐 세워 두면 전시하기 좋아요.' }
};
S.s7.gx = diary;
module.exports = {};
