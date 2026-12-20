// 9~11월 다섯 도안: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD } = M._h;
// 글씨 크기: 1~2학년 3.8 이상, 3~6학년 3.4 이상 (2026-12-20)
const lab = (g, x, y, t, size = 3.6) => M._h.lab(g, x, y, t, Math.max(size, g.G <= 2 ? 3.8 : 3.4));
const H = S._h;
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, g.G <= 2 ? 3.8 : 3.3, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
// 꼭 필요한 안내(그림 밖 빈 곳에만): 거르지 않는 작은 회색 글씨
const nt = (g, x, y, t, a = 'middle') => g.T(x, y, t, g.G <= 2 ? 3.8 : 3.6, { font: 'NanumGothic', weight: 700, fill: SUB, anchor: a });
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
const cut = (g, d) => g.L(d, 1.5);
const write = (g, x, y, t, x2, size = 3.4, gap = 8) => g.T(x, y, t, size, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
const fillD = (g, d, c) => `<path d="${d}" fill="${c === 'hatch' ? 'url(#hatch)' : g.fill(c)}"/>`;
const pin = (g, x, y) => H.hole(g, x, y) + g.dot(x, y, .5);
const slit = (g, x1, y, x2) => cut(g, `M${f(x1)} ${f(y)}H${f(x2)}`);
// 사과
const appleD = (x, y, s = 1) => `M${f(x)} ${f(y - 9 * s)}C${f(x - 6 * s)} ${f(y - 14 * s)} ${f(x - 16 * s)} ${f(y - 10 * s)} ${f(x - 15 * s)} ${f(y + 1 * s)}C${f(x - 14 * s)} ${f(y + 12 * s)} ${f(x - 5 * s)} ${f(y + 16 * s)} ${f(x)} ${f(y + 13 * s)}C${f(x + 5 * s)} ${f(y + 16 * s)} ${f(x + 14 * s)} ${f(y + 12 * s)} ${f(x + 15 * s)} ${f(y + 1 * s)}C${f(x + 16 * s)} ${f(y - 10 * s)} ${f(x + 6 * s)} ${f(y - 14 * s)} ${f(x)} ${f(y - 9 * s)}Z`;
const stemLeaf = (g, x, y, s) => g.L(`M${f(x)} ${f(y - 9 * s)}Q${f(x + 1 * s)} ${f(y - 15 * s)} ${f(x + 3 * s)} ${f(y - 17 * s)}`, .8 * s, 'brown') + g.P(leafD(x + 1.5 * s, y - 13.5 * s, 9 * s, 3 * s, -30), 'leaf', .6);
const apple = (g, x, y, s = 1, c = 'red') => g.P(appleD(x, y, s), c) + stemLeaf(g, x, y, s);
const maple = (g, x, y, s, c) => { const pts = []; for (let k = 0; k < 5; k++) { const A = -Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 180; [[-36, 5], [-17, 9.5], [0, 13.5], [17, 9.5]].forEach(([da, r]) => pts.push([x + r * s * Math.cos(A + da * d), y + r * s * Math.sin(A + da * d)])); } return g.P(rpoly(pts, .9 * s), c) + g.L(`M${f(x)} ${f(y + 5 * s)}L${f(x)} ${f(y + 14 * s)}`, g.G <= 2 ? 1.8 : .7, 'brown'); };
const ginkgo = (g, x, y, s, c) => g.P(`M${f(x)} ${f(y + 9 * s)}L${f(x - 13 * s)} ${f(y - 5 * s)}Q${f(x - 7 * s)} ${f(y - 12 * s)} ${f(x - 1 * s)} ${f(y - 9 * s)}L${f(x)} ${f(y - 5 * s)}L${f(x + 1 * s)} ${f(y - 9 * s)}Q${f(x + 7 * s)} ${f(y - 12 * s)} ${f(x + 13 * s)} ${f(y - 5 * s)}Z`, c) + g.L(`M${f(x)} ${f(y + 9 * s)}L${f(x)} ${f(y + 15 * s)}`, g.G <= 2 ? 1.8 : .7, 'brown');
const oval = (g, x, y, s, c) => g.P(leafD(x, y + 12 * s, 26 * s, 8 * s, -90), c) + g.L(`M${f(x)} ${f(y + 15 * s)}V${f(y - 10 * s)}`, .5);
const acorn = (g, x, y, s = 1) => g.P(ell(x, y + 2 * s, 7 * s, 6.5 * s), 'tan') + g.P(rect(x - 8 * s, y - 8 * s, 16 * s, 7 * s, 3.5 * s), 'brown', .7) + g.face(x, y + 3 * s, .55 * s, { cheek: false });
const grapes = (g, x, y, s = 1) => g.P(circ(x - 4 * s, y - 2 * s, 5 * s), 'purple', .7) + g.P(circ(x + 4 * s, y - 3 * s, 5 * s), 'purple', .7) + g.P(circ(x, y + 5 * s, 5 * s), 'purple', .7) + g.P(leafD(x, y - 8 * s, 8 * s, 3 * s, -40), 'leaf', .55);
const weave = (g, x1, x2, ys) => ys.map(y => g.L(`M${f(x1)} ${f(y)}H${f(x2)}`, .45)).join('');
const basketBody = (g, x1, x2, y1, y2, inset, c = 'tan') => g.P(rpoly([[x1, y1], [x2, y1], [x2 - inset, y2], [x1 + inset, y2]], [4, 4, 8, 8]), c);
// 손잡이 안쪽을 채우는 흰 바탕(오리는 선이 바구니 둘레 한 줄이 되게)
// 조각 옮기기(오리는 선 필터 안쪽에서 옮겨야 잘리지 않아요)
const mv = (dx, dy, c) => `<g transform="translate(${dx} ${dy})">${c}</g>`;
const handleBack = (g, cx, y, w, h) => g.P(`M${f(cx - w / 2)} ${f(y)}C${f(cx - w / 2)} ${f(y - h * 1.33)} ${f(cx + w / 2)} ${f(y - h * 1.33)} ${f(cx + w / 2)} ${f(y)}Z`, 'white', 0);
const handle = (g, cx, y, w = 34, t = 7, h) => { const hh = h || w / 2, hi = hh - t * .9; return g.P(`M${f(cx - w / 2)} ${f(y)}C${f(cx - w / 2)} ${f(y - hh * 1.33)} ${f(cx + w / 2)} ${f(y - hh * 1.33)} ${f(cx + w / 2)} ${f(y)}L${f(cx + w / 2 - t)} ${f(y)}C${f(cx + w / 2 - t)} ${f(y - hi * 1.33)} ${f(cx - w / 2 + t)} ${f(y - hi * 1.33)} ${f(cx - w / 2 + t)} ${f(y)}Z`, 'brown'); };
// 세움 받침: y = 그림과 띠가 만나는 접는 선, top = 띠가 그림 뒤로 들어가 시작하는 곳(그림보다 먼저 그려요. 그림이 덮지 않는 윗변만 보여요). 띠 사이는 모두 접는 점선
const stand = (g, x, y, w = 24, top, c = 'white') => { const t = top == null ? y : top, x1 = x - w / 2, x2 = x + w / 2, b = y + 11.5;
  return fillD(g, `M${f(x1)} ${f(t)}H${f(x2)}V${f(y + 6)}H${f(x1)}Z`, c) + fillD(g, `M${f(x1)} ${f(y + 6)}H${f(x2)}V${f(b)}H${f(x1)}Z`, 'hatch')
    + g.L(`M${f(x1)} ${f(t)}V${f(b)}H${f(x2)}V${f(t)}Z`, .95) + dash(g, `M${f(x1)} ${f(y)}H${f(x2)}M${f(x1)} ${f(y + 6)}H${f(x2)}`); };
// 붙일 자리 안내선(접는 선과 다르게 옅은 점)
const place = (g, d) => `<path d="${d}" fill="none" stroke="#B9AFA8" stroke-width=".4" stroke-dasharray=".5 1" stroke-linecap="round"/>`;
// 용수철 띠: 양 끝 풀칠 칸과 사이 모두 접는 점선
const spring = (g, sx, sy, w, h = 9, c = 'lemon', n = 6) => { const st = w / n; let r = fillD(g, rect(sx, sy, w, h), c) + fillD(g, rect(sx, sy, st, h), 'hatch') + fillD(g, rect(sx + w - st, sy, st, h), 'hatch') + g.L(rect(sx, sy, w, h), .95); for (let k = 1; k < n; k++) r += dash(g, `M${f(sx + k * st)} ${f(sy)}V${f(sy + h)}`); return r; };
// 밀고 당기는 띠(글씨 없이)
const pushStrip = (g, x, y, w, hx, hw) => g.P(rect(x, y, w, 12, 4), 'white') + g.P(rect(hx, y - 2, hw, 16, 5), 'gold');
// 모서리만 붙이는 칸(위 두 모서리는 각지게)
const cornerCard = (g, x, y, w, h) => g.P(rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], [0, 0, 4, 4]), 'white') + g.glue(rect(x, y, 6, 6)) + g.glue(rect(x + w - 6, y, 6, 6));
// 풀칠 날개가 위에 붙은 조각: 하나의 바깥선, 날개는 빗금, 붙는 곳은 접는 점선
const tabTop = (g, pts, r, tabH, c) => { const [x1, y1] = pts[0], x2 = pts[1][0]; return g.P(rpoly(pts, r), c) + fillD(g, rpoly([[x1, y1], [x2, y1], [x2, y1 + tabH], [x1, y1 + tabH]], [r[0], r[1], 0, 0]), 'hatch') + g.L(rpoly(pts, r), .85) + dash(g, `M${f(x1)} ${f(y1 + tabH)}H${f(x2)}`); };

/* ───────── 9월 · 고마운 마음 사과 바구니 ───────── */
const AP = {};
AP[1] = {
  act: '큰 사과 바구니에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 바구니 하나가 큰 조각: 손잡이 안쪽은 흰 바탕으로 채워 둘레 한 줄만 오려요
    let o = g.cutl(mv(0, -60, handleBack(g, 90, 168, 120, 62) + handle(g, 90, 168, 120, 9, 62)
      + apple(g, 58, 146, 1.45, 'red') + apple(g, 122, 146, 1.45, 'gold') + apple(g, 90, 138, 1.6, 'red')
      + g.face(58, 148, .9) + g.face(122, 148, .9) + g.face(90, 140, 1)
      + g.P(rect(26, 162, 128, 14, 6), 'brown') + basketBody(g, 32, 148, 176, 266, 10)
      + weave(g, 38, 142, [186]) + weave(g, 44, 136, [256])
      + g.P(rect(46, 194, 88, 54, 10), 'cream') + g.T(90, 213, '고마워요!', 9)
      + g.line(54, 236, 106, .6, INK) + g.T(110, 235, '에게', 5.4, { anchor: 'start' })));
    o += lab(g, 90, 221, '꾸미기 조각');
    o += g.pc(0, 0, mv(0, -60, apple(g, 46, 304, 1.05, 'leaf') + g.face(46, 305, .7, { cheek: false })));
    o += g.pc(1, 0, mv(0, -60, maple(g, 90, 302, 1.3, 'orange')));
    o += g.pc(2, 0, mv(0, -60, grapes(g, 134, 304, 1.5)));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['사과 바구니 그림에 색칠해요.', '바구니 둘레 굵은 선을 따라 오려요.', '가운데 칸 줄에 고마운 사람 이름을 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 바구니 둘레에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
AP[2] = {
  act: '사과 세 개를 따로 오려 바구니 점선 자리에 붙여요',
  pages: [['', g => {
    // 바구니 바탕: 손잡이 안쪽 흰 바탕에 사과 자리 점선
    const S2 = 1.2, spots = [[53, 155], [90, 142], [127, 155]];
    let o = g.cutl(mv(0, -60, handleBack(g, 90, 170, 136, 66) + handle(g, 90, 170, 136, 9, 66)
      + spots.map(([x, y]) => place(g, appleD(x, y, S2))).join('')
      + g.P(rect(20, 164, 140, 14, 6), 'brown') + basketBody(g, 26, 154, 178, 262, 10)
      + g.P(rect(38, 188, 104, 64, 9), 'cream')
      + write(g, 46, 202, '고마운 사람은', 134, 4, 10) + write(g, 46, 228, '고마운 일은', 134, 4, 10)));
    o += lab(g, 90, 218, '오려 붙일 사과 조각');
    [['red', '선생님께'], ['gold', '친구에게'], ['leaf', '가족에게']].forEach(([c, t], i) => {
      const x = 40 + i * 50, y = 304;
      o += g.pc(i, 0, mv(0, -60, apple(g, x, y, S2, c) + g.face(x, y - 6, .75) + g.P(rect(x - 15, y + 1, 30, 9, 3), 'white', .5) + g.T(x, y + 7.4, t, 3.8, { font: 'NanumGothic', weight: 800 })));
    });
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '고마운 일 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바구니와 사과 조각에 색칠해요.', '바구니를 둘레 굵은 선을 따라 오려요.', '사과 조각 세 개를 굵은 선대로 오려 손잡이 안 점선 자리에 맞춰 붙여요.', '바구니 칸에 고마운 사람과 고마운 일을 써요.'],
    tip: '사과를 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
AP[4] = {
  act: '사과 덮개를 들추면 고마운 일이 보여요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '사과 덮개는 꼭지 풀칠 칸만 붙여 들추고, 잎은 큰 것부터 겹쳐 붙여요', 3.3);
    o += handle(g, 74, 104, 56, 7, 26);
    o += g.P(rect(14, 100, 120, 12, 6), 'brown');
    o += basketBody(g, 18, 130, 112, 270, 14);
    const spots = [[46, 146], [102, 146], [74, 206]];
    spots.forEach(([x, y]) => { o += g.P(appleD(x, y, 1.5), 'white', .5) + place(g, appleD(x, y, 1.5)) + tiny(g, x, y - 9, '고마운 일') + [y - 3, y + 4, y + 11].map(yy => g.line(x - 15, yy, x + 15, .35)).join(''); });
    o += tiny(g, 74, 122, '점선 사과 안에 쓰고, 그 위에 사과 덮개를 붙여요');
    o += g.face(74, 246, 1.5) + g.T(74, 262, '고마운 마음 바구니', 4.6);
    o += weave(g, 28, 120, [230]);
    // 사과 덮개
    o += tiny(g, 168, 68, '사과 덮개 (꼭지 풀칠 칸만 붙여요)');
    [['red', 94], ['gold', 148], ['leaf', 202]].forEach(([c, y]) => {
      const x = 168;
      o += apple(g, x, y, 1.5, c) + g.glue(rect(x - 11, y - 12, 22, 6, 2)) + g.face(x, y - 1, .8) + g.P(rect(x - 14, y + 5, 28, 9, 3), 'white', .5) + g.line(x - 11, y + 12, x + 2, .4, INK) + g.T(x + 3, y + 11.6, '에게', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700 });
    });
    o += tiny(g, 168, 230, '겹쳐 붙이는 잎 (큰 것부터)');
    o += maple(g, 146, 250, 1.15, 'red') + maple(g, 176, 248, .8, 'orange') + g.P(circ(194, 248, 3.4), 'gold', .6);
    o += nt(g, 168, 274, '잎은 손잡이 아래에 붙여요');
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바구니, 사과 덮개, 잎에 색칠하고 모양을 따라 오려요.', '바구니의 점선 사과 세 개 안에 고마운 일을 하나씩 써요.', '사과 덮개의 흰 칸에 고마운 사람을 써요.', '사과 덮개는 꼭지 풀칠 칸만 붙여 점선 사과 위를 덮어요. 들추면 고마운 일이 보여요.', '잎 세 장을 큰 것부터 겹쳐 손잡이 아래에 붙여요.'],
    tip: '덮개 아래쪽에는 풀을 바르지 않아야 잘 들춰져요.' }
};
AP[5] = {
  act: '접어서 세우는 상자 바구니에 사과 카드를 세워요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '바깥 굵은 선을 오리고, 점선을 모두 접어 상자 바구니를 만들어요', 3.3);
    const X1 = 70, X2 = 140, T = 68, B1 = 108, B2 = 158, BT = 198, LX = 30, RX = 180;
    o += fillD(g, `M${X1} ${T}H${X2}V${B1}H${X1}Z`, 'tan') + fillD(g, `M${X1} ${B1}H${X2}V${B2}H${X1}Z`, 'cream') + fillD(g, `M${X1} ${B2}H${X2}V${BT}H${X1}Z`, 'tan');
    o += fillD(g, `M${LX} ${B1}H${X1}V${B2}H${LX}Z`, 'tan') + fillD(g, `M${X2} ${B1}H${RX}V${B2}H${X2}Z`, 'tan');
    const tabs = [[X1, T, -1], [X2, T, 1], [X1, B2, -1], [X2, B2, 1]];
    tabs.forEach(([x, y, d]) => o += fillD(g, `M${x} ${y}L${x + 8 * d} ${y + 4}V${y + 36}L${x} ${y + 40}Z`, 'hatch'));
    o += weave(g, X1 + 4, X2 - 4, [T + 10, T + 20, T + 30]) + weave(g, LX + 4, X1 - 4, [B1 + 8, B1 + 44]) + weave(g, X2 + 4, RX - 4, [B1 + 8, B1 + 44]);
    o += g.P(rect(X1 + 8, B2 + 6, 54, 28, 6), 'cream') + g.face(105, B2 + 15, 1.1) + g.T(105, B2 + 29, '고마운 마음', 4.2);
    o += tiny(g, 105, B1 + 22, '바닥') + tiny(g, 105, B1 + 28, '(사과 카드를 세워요)');
    o += apple(g, 50, B1 + 24, .7, 'red') + apple(g, 160, B1 + 24, .7, 'gold');
    o += g.L(`M${X1} ${T}H${X2}L${X2 + 8} ${T + 4}V${T + 36}L${X2} ${B1}H${RX}V${B2}H${X2}L${X2 + 8} ${B2 + 4}V${B2 + 36}L${X2} ${BT}H${X1}L${X1 - 8} ${BT - 4}V${B2 + 4}L${X1} ${B2}H${LX}V${B1}H${X1}L${X1 - 8} ${B1 - 4}V${T + 4}Z`, .95);
    o += dash(g, `M${X1} ${B1}H${X2}M${X1} ${B2}H${X2}M${X1} ${B1}V${B2}M${X2} ${B1}V${B2}M${X1} ${T}V${B1}M${X2} ${T}V${B1}M${X1} ${B2}V${BT}M${X2} ${B2}V${BT}`);
    o += tiny(g, X1 - 4, T + 22, '풀') + tiny(g, X2 + 4, T + 22, '풀') + tiny(g, X1 - 4, B2 + 22, '풀') + tiny(g, X2 + 4, B2 + 22, '풀');
    // 손잡이 띠
    o += fillD(g, rect(188, 68, 9, 130, 3), 'brown') + fillD(g, rpoly([[188, 68], [197, 68], [197, 80], [188, 80]], [3, 3, 0, 0]), 'hatch') + fillD(g, rpoly([[188, 186], [197, 186], [197, 198], [188, 198]], [0, 0, 3, 3]), 'hatch') + g.L(rect(188, 68, 9, 130, 3), .85) + dash(g, 'M188 80H197M188 186H197');
    o += tiny(g, 192.5, 204, '손잡이 띠');
    o += g.scis(30, 120, 90);
    // 사과 카드
    o += lab(g, 105, 219, '사과 카드 (뒤에 고마운 일을 쓰고, 아래 날개를 접어 바닥에 세워요)', 3.2);
    [['red', '선생님께'], ['gold', '친구에게'], ['leaf', '가족에게'], ['red', '나에게']].forEach(([c, t], i) => {
      const x = 36 + i * 46, y = 242;
      o += stand(g, x, f(y + 19.1), 20, y + 12) + apple(g, x, y, 1.15, c) + g.P(rect(x - 11, y - 3, 22, 9, 3), 'white', .5) + g.T(x, y + 3, t, 3.4, { font: 'NanumGothic', weight: 800 }) + g.face(x, y - 7, .6, { cheek: false });
    });
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '상자 접기', '세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['바구니 전개도, 손잡이 띠, 사과 카드에 색칠하고 바깥 굵은 선을 따라 오려요.', '사과 카드 뒤에 그 사람에게 고마운 일을 써요.', '점선을 모두 안으로 접어 네 벽을 세우고, 풀칠 날개를 옆벽 안쪽에 붙여 상자를 만들어요.', '손잡이 띠를 둥글게 휘어 양 끝 풀칠 칸을 두 옆벽 안쪽에 붙여요.', '사과 카드 아래 날개를 접어 바구니 바닥에 세워 붙여요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 벽이 반듯하게 서요.' }
};
AP[6] = {
  act: '띠를 밀면 사과가 바구니에서 쑥 올라오는 카드예요',
  pages: [
    ['바구니 카드', g => {
      let o = lab(g, 105, 58, '굵은 선 두 줄과 창문은 선생님이 칼로 내 주어요', 3.3);
      o += g.P(rect(14, 64, 182, 214, 6), 'peach') + g.P(rect(20, 70, 170, 202, 4), 'white', .5);
      o += g.T(105, 86, '고마운 마음이 쑥!', 6);
      o += g.sparkle(44, 100, 4) + g.sparkle(166, 100, 4) + g.star(56, 128, 3, 'gold', .5) + g.star(154, 128, 3, 'gold', .5);
      o += g.P(rect(28, 146, 154, 12, 6), 'brown');
      o += basketBody(g, 32, 178, 158, 264, 10);
      o += slit(g, 86, 152, 124) + tiny(g, 105, 143, '칼집(선생님)');
      o += slit(g, 86, 252, 124) + tiny(g, 105, 259.5, '칼집(선생님)');
      o += g.door(38, 172, 36, 24, '') + g.door(136, 172, 36, 24, '');
      o += tiny(g, 56, 204, '창문 뒤에') + tiny(g, 56, 209, '고마운 일 칸') + tiny(g, 154, 204, '창문 뒤에') + tiny(g, 154, 209, '고마운 일 칸');
      o += g.face(105, 182, 1.6) + g.P(rect(84, 196, 42, 22, 6), 'cream') + g.T(105, 209, '고마워요', 4.6);
      o += weave(g, 46, 164, [228]);
      o += g.mat(28, 140, '리본') + g.mat(182, 140, '단추');
      return o;
    }],
    ['움직이는 조각', g => {
      let o = lab(g, 105, 60, '띠를 칼집에 끼우고, 사과를 띠 위쪽에 붙여요', 3.4);
      // 미는 띠
      o += tiny(g, 35, 67, '미는 띠');
      o += g.P(rect(22, 72, 26, 176, 3), 'white') + g.P(rect(18, 236, 34, 18, 5), 'gold');
      // 큰 사과
      o += tiny(g, 86, 67, '올라오는 사과');
      o += apple(g, 86, 100, 1.6, 'red') + g.face(86, 94, 1) + g.P(rect(70, 101, 32, 10, 3), 'white', .5) + g.T(86, 108, '고마워요!', 3.6, { font: 'NanumGothic', weight: 800 });
      // 창문 뒤 칸
      o += nt(g, 154, 68, '창문 뒤 칸 (풀칠 칸만 붙여요)');
      [74, 112].forEach((y, i) => { o += g.P(rpoly([[126, y], [182, y], [182, y + 32], [126, y + 32]], [0, 0, 4, 4]), 'white') + g.glue(rect(126, y, 56, 4)) + tiny(g, 154, y + 9, i ? '친구에게 고마운 일' : '가족에게 고마운 일') + [y + 17, y + 25].map(yy => g.line(132, yy, 176, .35)).join(''); });
      
      // 겹쳐 붙이는 잎
      o += tiny(g, 83.5, 132, '잎 (큰 것부터 겹쳐요)');
      o += maple(g, 66, 150, 1.05, 'red') + maple(g, 95, 150, .75, 'orange') + g.P(circ(112, 150, 3.2), 'gold', .6);
      // 이름표
      o += g.P(rpoly([[62, 170], [104, 170], [114, 184], [104, 198], [62, 198]], [4, 4, 2, 4, 4]), 'lemon') + H.hole(g, 106, 184) + g.T(82, 182, '보내는 이', 3.6) + g.line(66, 192, 98, .35, INK);
      o += nt(g, 88, 205, '구멍에 실을 꿰어 손잡이에 묶어요');
      // 재료
      o += apple(g, 76, 236, .9, 'gold') + apple(g, 110, 238, .8, 'leaf') + grapes(g, 146, 242, 1.1) + acorn(g, 176, 240, 1.1);
      o += tiny(g, 124, 262, '작은 조각으로 카드 둘레를 꾸며요');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '밀고 당기는 띠', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '실·단추·리본 같은 재료', '칼(선생님)'],
    steps: ['카드와 조각에 색칠하고 오려요.', '카드의 굵은 선 두 줄과 창문 두 개는 선생님이 칼로 내 주어요.', '창문 뒤 칸에 고마운 일을 써서 풀칠 칸만 붙여 창문 뒤에 대어요.', '미는 띠를 위 칼집으로 넣어 카드 뒤로 지나 아래 칼집으로 빼내요.', '올라오는 사과를 띠 위쪽 끝에 붙이고, 띠를 밀어 사과가 바구니 위로 올라왔다 내려가게 해요.', '이름표에 실을 꿰어 손잡이에 묶고, 리본과 단추로 꾸며요.'],
    tip: '띠는 칼집보다 조금 좁게 오리면 부드럽게 움직여요.' }
};
M.m9.gx = AP;

/* ───────── 9월 · 들판 허수아비 세우기 ───────── */
const sparrow = (g, x, y, s = 1) => g.P(ell(x, y, 10 * s, 8 * s), 'tan') + g.P(ell(x - 2 * s, y + 2 * s, 6 * s, 4 * s), 'cream', .55) + g.P(`M${f(x + 8 * s)} ${f(y - 2 * s)}L${f(x + 14 * s)} ${f(y)}L${f(x + 8 * s)} ${f(y + 2 * s)}Z`, 'orange', .55) + g.P(`M${f(x - 9 * s)} ${f(y)}L${f(x - 16 * s)} ${f(y - 5 * s)}L${f(x - 15 * s)} ${f(y + 3 * s)}Z`, 'brown', .55) + g.dot(x + 4 * s, y - 2.5 * s, .9 * s);
const dragonfly = (g, x, y, s = 1) => g.P(ell(x - 7 * s, y - 4 * s, 8 * s, 3 * s), 'sky', .55) + g.P(ell(x + 7 * s, y - 4 * s, 8 * s, 3 * s), 'sky', .55) + g.P(ell(x - 6 * s, y + 2 * s, 7 * s, 2.6 * s), 'sky', .55) + g.P(ell(x + 6 * s, y + 2 * s, 7 * s, 2.6 * s), 'sky', .55) + g.P(rect(x - 1.6 * s, y - 4 * s, 3.2 * s, 20 * s, 1.6 * s), 'red', .6) + g.P(circ(x, y - 6 * s, 3 * s), 'red', .6) + g.dot(x - 1.2 * s, y - 6.5 * s, .6 * s) + g.dot(x + 1.2 * s, y - 6.5 * s, .6 * s);
// 허수아비 부분 (기준점 = 머리 가운데, 크기 1)
const SC = {
  hatD: (x, y) => `M${x - 40} ${y - 16}A40 7 0 0 0 ${x + 40} ${y - 16}A40 7 0 0 0 ${x - 40} ${y - 16}Z`,
  crownD: (x, y) => `M${x - 20} ${y - 16}Q${x - 20} ${y - 40} ${x} ${y - 40}Q${x + 20} ${y - 40} ${x + 20} ${y - 16}Z`,
  shirtD: (x, y) => rpoly([[x - 32, y + 24], [x + 32, y + 24], [x + 40, y + 88], [x - 40, y + 88]], 8),
  pantsD: (x, y) => `M${x - 30} ${y + 88}H${x + 30}L${x + 26} ${y + 118}H${x + 4}V${y + 106}H${x - 4}V${y + 118}H${x - 26}Z`,
  hatOut: (x, y) => `M${x - 40} ${y - 16}A40 7 0 0 0 ${x + 40} ${y - 16}A40 7 0 0 0 ${x + 20} ${f(y - 22.06)}Q${x + 20} ${y - 40} ${x} ${y - 40}Q${x - 20} ${y - 40} ${x - 20} ${f(y - 22.06)}A40 7 0 0 0 ${x - 40} ${y - 16}Z`,
  pole: (g, x, y, len = 150) => g.P(rect(x - 4, y + 12, 8, len, 3), 'brown'),
  arms: (g, x, y, cuff = true) => g.P(rect(x - 60, y + 32, 120, 10, 5), 'brown') + (cuff ? g.P(rect(x - 64, y + 30, 18, 16, 5), 'sky', .7) + g.P(rect(x + 46, y + 30, 18, 16, 5), 'sky', .7) : ''),
  head: (g, x, y) => g.P(circ(x, y, 22), 'cream') + g.face(x, y + 2, 1.6) + g.L(`M${x - 12} ${y + 20}L${x} ${y + 28}L${x + 12} ${y + 20}`, .6),
  hat: (g, x, y) => g.P(SC.hatD(x, y), 'gold') + g.P(SC.crownD(x, y), 'gold') + g.P(rect(x - 20, y - 24, 40, 6, 2), 'red', .6),
  shirt: (g, x, y, patch = true) => g.P(SC.shirtD(x, y), 'sky') + (patch ? g.P(rect(x - 14, y + 44, 14, 14, 2), 'gold', .6) + g.L(`M${x - 12} ${y + 51}H${x - 2}M${x - 7} ${y + 46}V${y + 56}`, .4) + g.P(rect(x + 14, y + 64, 14, 12, 2), 'pink', .6) : ''),
  pants: (g, x, y) => g.P(SC.pantsD(x, y), 'tan'),
};
const scare = (g, x, y, s = 1, o = {}) => g.sc(x, y, s, SC.pole(g, x, y, o.pole || 150) + SC.arms(g, x, y) + SC.shirt(g, x, y, o.patch !== false) + SC.pants(g, x, y) + SC.head(g, x, y) + SC.hat(g, x, y) + (o.extra || ''));
const grain = (g, x, y) => g.P(ell(x, y, 2.6, 5.4), 'tan', .5) + g.P(ell(x + 3, y - 6, 2.3, 4.6), 'tan', .5) + g.L(`M${x} ${y + 5}V${y + 14}`, .5);
const SCR = {};
SCR[1] = {
  act: '큰 허수아비에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 들판 띠와 허수아비가 한 조각: 둘레를 따라 오려요
    const x = 105, y = 84, s = 1.15;
    let base = g.P(rect(12, 210, 186, 34, 8), 'gold', .9);
    for (let k = 24; k < 192; k += 15) base += grain(g, k, 204);
    base += scare(g, x, y, s, { pole: 120, patch: false, extra: g.P(rect(x - 18, y + 38, 36, 22, 5), 'cream', .7) + g.T(x, y + 46.5, '이름', 3.6, { font: 'NanumGothic', weight: 800 }) + g.line(x - 14, y + 56, x + 14, .5, INK) });
    let o = g.cutl(base);
    o += lab(g, 105, 256, '꾸미기 조각');
    o += g.pc(0, 0, sparrow(g, 52, 276, 1.15));
    o += g.pc(1, 0, dragonfly(g, 105, 274, 1.1));
    o += g.pc(2, 0, H.sun(g, 158, 276, 9));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 허수아비와 들판에 색칠해요.', '허수아비와 들판 둘레 굵은 선을 따라 오려요.', '허수아비 가슴 이름표에 허수아비 이름을 지어 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 허수아비 둘레에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
SCR[2] = {
  act: '모자, 윗옷, 바지를 따로 오려 허수아비에 입혀요',
  pages: [['', g => {
    // 바탕(허수아비 뼈대+들판+글 칸)은 한 조각, 옷 조각은 오른쪽에 따로
    const x = 60, y = 92, s = .85;
    let base = g.sc(x, y, s, SC.pole(g, x, y, 130) + SC.arms(g, x, y) + `<path d="${SC.hatOut(x, y)}" fill="#fff"/>` + place(g, SC.hatOut(x, y)) + SC.head(g, x, y) + `<path d="${SC.shirtD(x, y)}" fill="#fff"/>` + place(g, SC.shirtD(x, y)) + `<path d="${SC.pantsD(x, y)}" fill="#fff"/>` + place(g, SC.pantsD(x, y)));
    base = g.P(rect(6, 196, 108, 22, 6), 'gold', .9) + g.P(rect(6, 214, 108, 52, 6), 'cream', .9) + [14, 26, 94, 106].map(k => grain(g, k, 194)).join('') + base;
    base += write(g, 13, 227, '허수아비 이름은', 107, 4, 10) + write(g, 13, 249, '참새야,', 107, 4, 10);
    let o = g.cutl(base);
    const px = 160;
    o += lab(g, px, 56, '오려 붙일 조각');
    o += g.pc(0, 0, g.sc(px, 100, s, SC.hat(g, px, 100)));
    o += g.pc(1, 0, g.sc(px, 84, s, SC.shirt(g, px, 84)));
    o += g.pc(2, 0, g.sc(px, 102, s, SC.pants(g, px, 102)));
    o += g.pc(3, 0, sparrow(g, 140, 226, .95));
    o += g.pc(4, 0, dragonfly(g, 180, 222, .9));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '옷 입히기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['바탕과 조각에 색칠해요.', '바탕을 둘레 굵은 선을 따라 오려요.', '모자, 윗옷, 바지 조각을 굵은 선대로 오려 점선 자리에 맞춰 붙여요.', '아래 칸에 허수아비 이름과 참새에게 하고 싶은 말을 써요.', '참새와 잠자리 조각을 오려 허수아비 둘레에 붙여요.'],
    tip: '바지를 먼저 붙이고 윗옷, 모자 순서로 붙이면 잘 맞아요.' }
};
SCR[4] = {
  act: '윗옷을 들추면 허수아비 속마음이 보여요',
  pages: [
    ['허수아비 몸판', g => {
      let o = lab(g, 105, 60, '이 쪽은 오리지 않는 바탕이에요. 다음 쪽 조각을 점선 자리에 겹쳐 붙여요', 3.3);
      const x = 105, y = 112, s = 1.05;
      o += g.sc(x, y, s, SC.pole(g, x, y, 106) + SC.arms(g, x, y) + `<path d="${SC.shirtD(x, y)}" fill="#fff" stroke="${INK}" stroke-width=".85"/>` + SC.pants(g, x, y) + place(g, SC.hatOut(x, y)) + SC.head(g, x, y));
      o += tiny(g, x, 84, '모자 세 겹 자리');
      o += g.T(x, 151, '허수아비 속마음', 3.8, { font: 'NanumGothic', weight: 800 });
      [162, 172, 182, 192].forEach(yy => o += g.line(x - 30, yy, x + 30, .35));
      o += tiny(g, x, 202, '윗옷 덮개를 들추면 보여요');
      o += g.P(rect(14, 239, 182, 4, 2), 'leaf', .5);
      o += place(g, rect(24, 246, 162, 36, 3));
      return o;
    }],
    ['겹쳐 붙이는 조각', g => {
      let o = lab(g, 105, 62, '조각을 모양 따라 오려 차례대로 겹쳐 붙여요');
      const s = 1.05;
      o += nt(g, 58, 78.5, '윗옷 덮개 (깃 풀칠 칸만 붙여요)');
      o += g.sc(58, 60, s, SC.shirt(g, 58, 60, false)) + g.glue(rect(40, 87, 36, 7, 2), 58, 90.5);
      o += place(g, rect(42, 110, 15, 15, 2)) + place(g, rect(66, 130, 15, 13, 2));
      o += nt(g, 150, 78.5, '모자 세 겹');
      o += g.P(ell(150, 92, 40, 8), 'gold') + tiny(g, 150, 105, '1. 챙');
      o += g.P(`M126 132Q126 112 146 112Q166 112 166 132Z`, 'gold') + tiny(g, 146, 138, '2. 머리') + g.P(rect(172, 120, 22, 7, 2), 'red', .6) + tiny(g, 183, 133, '3. 띠');
      o += tiny(g, 154, 154.5, '덧댄 천 (큰 것부터 두 겹)');
      o += g.P(rect(118, 158, 18, 18, 2), 'gold') + g.P(rect(140, 160, 13, 13, 2), 'lemon', .6) + g.P(rect(158, 158, 16, 15, 2), 'pink') + g.P(rect(178, 160, 12, 11, 2), 'lpink', .6);
      o += nt(g, 105, 194.5, '들판 주머니 (위는 열어 두어요)');
      o += H.flap(g, [[24, 198], [24, 236], [16, 232], [16, 202]], 'glue') + H.flap(g, [[186, 236], [186, 198], [194, 202], [194, 232]], 'glue') + H.flap(g, [[24, 236], [186, 236], [180, 244], [30, 244]], 'glue');
      o += fillD(g, 'M24 198H186V236H24Z', 'gold') + g.L('M24 198H186', .85) + dash(g, 'M24 198V236H186V198');
      [32, 46, 60, 146, 160, 174].forEach(k => o += grain(g, k, 212));
      o += g.P(rect(78, 214, 54, 12, 5), 'tree', .6) + g.T(105, 222.6, '참새 숨는 들판', 3.6, { font: 'NanumGothic', weight: 800 });
      o += tiny(g, 105, 254, '주머니에 꽂는 참새와 잠자리');
      o += sparrow(g, 44, 268, 1.1) + sparrow(g, 84, 268, 1) + dragonfly(g, 126, 264, .95) + dragonfly(g, 166, 264, .85);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '겹쳐 붙이기', '주머니 만들기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['몸판에 색칠하고, 다음 쪽 조각은 색칠한 뒤 모양을 따라 오려요.', '몸판 가운데 칸에 허수아비 속마음을 써요.', '윗옷 덮개는 깃 풀칠 칸만 붙여 속마음 칸을 덮고, 덧댄 천을 큰 것부터 겹쳐 붙여요.', '모자는 챙, 머리, 띠 순서로 모자 자리에 겹쳐 붙여요.', '들판 주머니는 양옆과 아래 날개만 풀칠해 몸판 아래 점선 자리에 붙여요.', '참새와 잠자리를 들판 주머니에 꽂아요.'],
    tip: '덮개 아래쪽에는 풀을 바르지 않아야 잘 들춰져요.' }
};
SCR[5] = {
  act: '접어 세우는 들판 무대에 허수아비를 세워요',
  pages: [
    ['들판 무대', g => {
      let o = lab(g, 105, 60, '무대 판을 오려 가운데 점선을 접어 세우고, 뒤에 세모 버팀을 붙여요', 3.3);
      o += fillD(g, 'M18 70H148V152H18Z', 'sky') + fillD(g, 'M18 152H148V250H18Z', 'gold');
      o += g.L('M18 70H148V250H18Z', .95) + dash(g, 'M18 152H148');
      o += H.sun(g, 130, 90, 8) + H.cloud(g, 40, 88, 1.1);
      o += place(g, rect(28, 112, 22, 14, 2)) + place(g, rect(68, 100, 22, 14, 2)) + place(g, rect(104, 116, 22, 14, 2));
      o += place(g, rect(62, 188, 42, 12, 2));
      o += place(g, 'M24 236H142');
      for (let k = 26; k < 146; k += 16) o += grain(g, k, 166);
      o += tiny(g, 83, 214, '바닥');
      o += lab(g, 171, 72.5, '세모 버팀 두 개');
      [76, 162].forEach(y => {
        o += fillD(g, `M160 ${y}V${y + 60}H190Z`, 'tan') + fillD(g, `M152 ${y + 4}H160V${y + 56}H152Z`, 'hatch') + fillD(g, `M164 ${y + 60}H186V${y + 68}H164Z`, 'hatch');
        o += g.L(`M160 ${y}L190 ${y + 60}H186V${y + 68}H164V${y + 60}H160V${y + 56}H152V${y + 4}H160Z`, .95) + dash(g, `M160 ${y + 4}V${y + 56}M164 ${y + 60}H186`);
      });
      o += tiny(g, 172, 244, '벽 뒤와 바닥에') + tiny(g, 172, 249, '붙여 받쳐요');
      o += g.scis(18, 210, 90);
      return o;
    }],
    ['세우는 조각', g => {
      let o = lab(g, 105, 60, '아래 날개를 접어 세우고, 용수철 띠로 참새가 톡 튀어나오게 해요', 3.3);
      const x = 66, y = 104, s = .82, yF = y + 118 * s, hw = 26 * s;
      o += scare(g, x, y, s, { pole: 109 });
      o += fillD(g, `M${f(x - hw)} ${f(yF - .4)}H${f(x + hw)}V${f(yF + 8)}H${f(x - hw)}Z`, 'brown') + fillD(g, rect(x - hw, yF + 8, 2 * hw, 8), 'hatch') + g.L(`M${f(x - hw)} ${f(yF - .4)}V${f(yF + 16)}H${f(x + hw)}V${f(yF - .4)}`, .95);
      o += dash(g, `M${f(x - hw)} ${f(yF)}H${f(x + hw)}M${f(x - hw)} ${f(yF + 8)}H${f(x + hw)}`);
      o += tiny(g, x, y + 122 * s + 26, '세움 날개: 접어서 바닥 자리에 붙여요');
      o += lab(g, 164, 78, '튀어나오는 친구');
      o += sparrow(g, 148, 92, 1.3) + dragonfly(g, 186, 94, 1) + sparrow(g, 160, 124, 1.1);
      o += nt(g, 162, 146.5, '용수철 띠 (번갈아 앞뒤로 접어요)');
      o += spring(g, 130, 150, 64) + spring(g, 130, 164, 64) + spring(g, 130, 178, 64);
      o += lab(g, 105, 243.5, '앞 들판 띠 (아래 날개를 접어 무대 앞쪽에 세워요)', 3.2);
      // 무대 판 너비(130mm)와 같은 길이
      const FX = 40, FW = 130, nT = 15, tw = FW / nT;
      let d = `M${FX} 256`; for (let i = 0; i < nT; i++) { const k = FX + i * tw; d += `L${f(k + tw / 2)} 247L${f(k + tw)} 256`; }
      o += fillD(g, d + `V266H${FX}Z`, 'gold') + fillD(g, rect(FX, 266, FW, 6), 'white') + fillD(g, rect(FX, 272, FW, 6), 'hatch') + g.L(d + `V278H${FX}Z`, .95) + dash(g, `M${FX} 266H${FX + FW}M${FX} 272H${FX + FW}`);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '접어 세우기', '세움 날개', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['무대 판, 세모 버팀, 조각에 색칠하고 바깥 굵은 선을 따라 오려요.', '무대 판 가운데 점선을 접어 벽을 세우고, 세모 버팀 두 개를 벽 뒤와 바닥에 풀칠해 붙여요.', '허수아비 아래 세움 날개를 접어 바닥 점선 자리에 붙여 세워요.', '앞 들판 띠 아래 날개를 접어 무대 앞쪽 점선에 붙여 세워요.', '용수철 띠 세 개를 번갈아 앞뒤로 접어 한쪽은 벽의 점선 자리 세 곳에, 다른 쪽은 참새 두 마리와 잠자리 뒤에 붙여요.'],
    tip: '세모 버팀을 벽 양 끝에 붙이면 무대가 쓰러지지 않아요.' }
};
SCR[6] = {
  act: '할핀 팔이 움직이고 참새가 칼집 길을 날아요',
  pages: [
    ['들판 판', g => {
      let o = lab(g, 105, 58, '굵은 가운데 선과 창고 문은 선생님이 칼로 내 주어요. 어깨 동그라미는 할핀 자리예요', 3.2);
      o += g.P(rect(14, 64, 182, 214, 6), 'tan') + fillD(g, 'M20 70H190V214H20Z', 'sky') + fillD(g, 'M20 214H190V272H20Z', 'gold') + g.P(rect(20, 70, 170, 202, 4), null, .5);
      o += slit(g, 34, 84, 176) + tiny(g, 105, 79, '참새가 날아가는 칼집 길 (선생님)');
      o += H.cloud(g, 34, 100, .9) + H.cloud(g, 172, 104, .8);
      const x = 105, y = 134;
      o += SC.pole(g, x, y, 122) + SC.shirt(g, x, y) + SC.pants(g, x, y) + SC.head(g, x, y) + SC.hat(g, x, y);
      o += pin(g, x - 28, y + 37) + pin(g, x + 28, y + 37) + tiny(g, x - 28, y + 46, '할핀') + tiny(g, x + 28, y + 46, '할핀');
      o += g.mat(x - 34, y - 2, '털실') + g.mat(x + 34, y - 2, '털실');
      for (let k = 140; k < 188; k += 12) o += grain(g, k, 236);
      // 창고: 지붕과 벽, 앞의 문(세 변 칼집)
      o += g.P('M22 226L48 208L74 226Z', 'red') + g.P(rect(24, 226, 48, 42, 1), 'red') + g.P(rect(26, 230, 44, 34, 1), 'cream', .5);
      o += g.door(26, 232, 40, 28, '');
      o += g.mat(158, 258, '단추');
      return o;
    }],
    ['움직이는 조각', g => {
      let o = lab(g, 105, 60, '팔은 할핀으로 어깨에 달고, 참새는 띠 끝에 붙여 칼집에 끼워요', 3.3);
      o += nt(g, 108, 71.5, '움직이는 팔 두 개 (끝 동그라미에 할핀을 꽂아요)');
      const arm = (ax, ay, flip) => { const d = flip ? -1 : 1; return g.P(rect(Math.min(ax, ax + 64 * d), ay - 7, 64, 14, 7), 'sky') + g.P(rect(ax + (flip ? -64 : 50), ay - 9, 14, 18, 5), 'sky', .7) + g.P(circ(ax + 70 * d, ay, 6), 'cream', .7) + pin(g, ax + 6 * d, ay); };
      o += arm(20, 84, false) + arm(196, 84, true);
      o += g.P(rect(40, 80, 12, 9, 2), 'gold', .6) + g.P(rect(150, 80, 12, 9, 2), 'pink', .6);
      o += nt(g, 106, 104, '참새 띠 (왼쪽 끝에 참새를 붙여요)');
      o += pushStrip(g, 22, 110, 140, 160, 30);
      o += nt(g, 92, 130, '왼쪽 끝만 칼집 앞으로 내고 뒤에서 밀어요');
      o += sparrow(g, 44, 156, 1.5) + tiny(g, 42.5, 173, '날아가는 참새');
      o += nt(g, 128, 142, '창고 문 뒤 칸 (모서리만 붙여요)');
      o += cornerCard(g, 100, 146, 56, 36) + tiny(g, 128, 156, '창고 안에 모은 것') + [166, 175].map(yy => g.line(106, yy, 150, .35)).join('');
      o += grain(g, 172, 160) + grain(g, 182, 164);
      o += tiny(g, 152, 196, '이름표');
      o += g.P(rpoly([[122, 200], [172, 200], [182, 214], [172, 228], [122, 228]], [4, 4, 2, 4, 4]), 'lemon') + H.hole(g, 174, 214) + g.T(146, 212, '허수아비 이름', 3.4) + g.line(128, 222, 166, .35, INK);
      o += dragonfly(g, 44, 222, 1.1) + dragonfly(g, 86, 224, .9);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 팔', '칼집 길', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '털실·단추 같은 재료', '칼(선생님)'],
    steps: ['들판 판과 조각에 색칠하고 오려요.', '하늘의 굵은 선과 창고 문은 선생님이 칼로 내 주어요.', '팔 두 개를 어깨의 할핀 자리에 대고 할핀을 꽂아 팔이 움직이게 해요.', '참새 띠의 참새 자리 끝을 칼집 앞으로 내어 참새를 붙이고, 긴 띠는 판 뒤에서 좌우로 밀어요.', '창고 문 뒤 칸에 창고 안에 모은 것을 써서 모서리만 붙여 대어요.', '털실로 머리카락을, 단추로 문고리를 달고 이름표를 붙여요.'],
    tip: '할핀은 너무 꽉 벌리지 않아야 팔이 잘 돌아가요.' }
};
S.s9.gx = SCR;

/* ───────── 10월 · 한글날 자음 깃발 가랜드 ───────── */
const flagD = (cx, top, w, h) => rpoly([[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2, top + h * .78], [cx, top + h], [cx - w / 2, top + h * .78]], [2, 2, 3, 4, 3]);
const bigCh = (g, x, y, ch, size) => g.T(x, y, ch, size, { fill: 'white', stroke: true, sw: size > 40 ? 1.6 : 1.1, bwFill: '#fff' });
const moon = (g, x, y, r) => g.P(circ(x, y, r), 'yellow') + g.face(x, y, r / 12) + g.P(circ(x + r * .5, y - r * .5, r * .14), 'white', .4);
const songp = (g, x, y, s, c) => g.P(`M${f(x - 10 * s)} ${f(y + 5 * s)}Q${f(x - 11 * s)} ${f(y - 7 * s)} ${f(x)} ${f(y - 7 * s)}Q${f(x + 11 * s)} ${f(y - 7 * s)} ${f(x + 10 * s)} ${f(y + 5 * s)}Z`, c) + g.face(x, y, .55 * s, { cheek: false });
const FL = {};
FL[1] = {
  act: '큰 ㄱ 깃발에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 깃발은 제 둘레 굵은 선이 오리는 선이에요(둘레선 하나)
    const cx = 78, top = 66, w = 124, h = 210;
    let o = g.P(flagD(cx, top, w, h), 'red', 1.7);
    o += bigCh(g, cx, top + 86, 'ㄱ', 92);
    o += g.face(cx, top + 103, 1.9);
    o += g.P(rect(cx - 46, top + 122, 92, 38, 8), 'white', .8) + g.T(cx, top + 136, 'ㄱ으로 시작하는 낱말', 4.6, { font: 'NanumGothic', weight: 800 }) + g.line(cx - 38, top + 152, cx + 38, .6, INK);
    o += g.star(cx - 46, top + 18, 5, 'gold', .6) + g.star(cx + 46, top + 18, 5, 'gold', .6);
    o += lab(g, 172, 92, '꾸미기 조각');
    o += g.pc(0, 0, moon(g, 172, 122, 15));
    o += g.pc(1, 0, songp(g, 172, 178, 1.5, 'lpink'));
    o += g.pc(2, 0, g.star(172, 230, 16, 'gold') + g.face(172, 232, .8));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '낱말 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 ㄱ 깃발에 색칠해요.', '깃발 둘레 굵은 선을 따라 오려요.', '흰 칸에 ㄱ으로 시작하는 낱말을 하나 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 깃발에 붙여요.', '반 친구들 깃발과 함께 끈에 걸어요.'],
    tip: '1학년은 그림 둘레의 굵은 선만 따라 오리면 돼요.' }
};
FL[2] = {
  act: '자음 깃발 세 개를 따로 오려 끈 바탕 점선 자리에 붙여요',
  pages: [['', g => {
    // 끈 바탕: 끈에 흰 깃발 세 개가 매달린 한 조각(둘레를 따라 오려요)
    const xs = [39, 105, 171], FW = 50, FH = 74;
    let base = g.P(rect(4, 64, 202, 9, 4.5), 'brown');
    xs.forEach(x => { base += g.P(flagD(x, 70, 66, 136), 'white', .8) + place(g, flagD(x, 78, FW, FH)) + g.line(x - 20, 172, x + 20, .6, INK); });
    let o = g.cutl(base);
    o += lab(g, 105, 222, '오려 붙일 깃발 조각');
    [['ㄱ', 'red'], ['ㄴ', 'gold'], ['ㄷ', 'tree']].forEach(([ch, c], i) => {
      const x = xs[i];
      o += g.pc(i, 0, g.P(flagD(x, 230, FW, FH), c) + bigCh(g, x, 264, ch, 32) + g.face(x, 276, 1.1));
    });
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '낱말 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['끈 바탕과 깃발 조각에 색칠해요.', '끈 바탕을 둘레 굵은 선을 따라 오려요.', '깃발 세 개를 굵은 선대로 오려 ㄱ, ㄴ, ㄷ 순서로 흰 깃발의 점선 자리에 붙여요.', '흰 깃발 아래쪽 줄에 그 자음으로 시작하는 낱말을 하나씩 써요.'],
    tip: '깃발을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
FL[4] = {
  act: '자음 덮개를 들추면 낱말과 그림이 보여요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '깃발 바탕과 자음 덮개를 모양 따라 오려, 덮개는 위 풀칠 날개만 붙여요', 3.3);
    const xs = [34, 80, 126, 172], cs = ['red', 'gold', 'tree', 'blue'], ch = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
    o += nt(g, 103, 68, '깃발 바탕 (위 날개를 접어 끈에 걸어요)');
    xs.forEach((x, i) => {
      o += tabTop(g, [[x - 20, 72], [x + 20, 72], [x + 20, 79 + 70 * .78], [x, 149], [x - 20, 79 + 70 * .78]], [2, 2, 3, 4, 3], 7, cs[i]);
      o += g.P(rpoly([[x - 15, 84], [x + 15, 84], [x + 15, 128], [x, 140], [x - 15, 128]], 3), 'white', .5) + g.line(x - 12, 98, x + 12, .35);
    });
    o += nt(g, 105, 160, '자음 덮개 (깃발 바탕 흰 칸 위에 덮어요)');
    xs.forEach((x, i) => {
      o += tabTop(g, [[x - 16, 166], [x + 16, 166], [x + 16, 214], [x, 228], [x - 16, 214]], [2, 2, 3, 4, 3], 6, cs[i]) + bigCh(g, x, 204, ch[i], 30) + g.face(x, 214, .8, { cheek: false });
    });
    o += nt(g, 58, 240, '보름달 세 겹');
    o += g.P(circ(30, 262, 14), 'yellow') + g.P(circ(62, 262, 10), 'cream') + moon(g, 88, 262, 6);
    o += nt(g, 156, 240, '별 두 겹 두 개');
    o += g.star(122, 262, 12.5, 'gold') + g.star(146, 263, 7.5, 'lemon') + g.star(170, 262, 12.5, 'pink') + g.star(194, 263, 7.5, 'lpink');
    o += tiny(g, 105, 281, '보름달과 별은 가랜드 양 끝에 겹쳐 붙여요');
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀', '끈'],
    steps: ['깃발 바탕, 자음 덮개, 보름달, 별에 색칠하고 모양을 따라 오려요.', '깃발 바탕 흰 칸의 줄 위에 그 자음으로 시작하는 낱말을 쓰고, 줄 아래에 그 낱말 그림을 그려요.', '자음 덮개 위 풀칠 날개를 뒤로 접어 같은 색 바탕 흰 칸 바로 위에 붙여요. 덮개를 들추면 낱말이 보여요.', '보름달은 큰 것부터 세 겹, 별은 큰 별 위에 작은 별을 올려 두 개를 만들어요.', '깃발 위 끈 날개를 접어 끈을 끼우고 붙여 걸고, 양 끝에 보름달과 별을 달아요.'],
    tip: '덮개 아래쪽에는 풀을 바르지 않아야 잘 들춰져요.' }
};
FL[5] = {
  act: '접어 만드는 자음 상자 위에 깃발을 세워요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '바깥 굵은 선을 오리고, 점선을 모두 접어 자음 상자를 만들어요', 3.3);
    const a = 38, x0 = 29, y0 = 70, xs = [0, 1, 2, 3].map(i => x0 + a * i), yr = y0 + a, cs = ['red', 'gold', 'tree', 'blue'], ch = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
    const T = 6;
    // 날개
    const tabUp = (x, y) => fillD(g, `M${x} ${y}L${x + T} ${y - T}H${x + a - T}L${x + a} ${y}Z`, 'hatch');
    const tabDn = (x, y) => fillD(g, `M${x} ${y}L${x + T} ${y + T}H${x + a - T}L${x + a} ${y}Z`, 'hatch');
    o += tabUp(xs[0], yr) + tabUp(xs[2], yr) + tabUp(xs[3], yr) + tabDn(xs[0], yr + a) + tabDn(xs[2], yr + a) + tabDn(xs[3], yr + a);
    o += fillD(g, `M${x0 + 4 * a} ${yr}L${x0 + 4 * a + T} ${yr + T}V${yr + a - T}L${x0 + 4 * a} ${yr + a}Z`, 'hatch');
    xs.forEach((x, i) => o += fillD(g, `M${x} ${yr}h${a}v${a}h${-a}Z`, cs[i]) + bigCh(g, x + a / 2, yr + 27, ch[i], 26) + g.face(x + a / 2, yr + 32, .6, { cheek: false }));
    o += fillD(g, `M${xs[1]} ${y0}h${a}v${a}h${-a}Z`, 'lemon') + fillD(g, `M${xs[1]} ${yr + a}h${a}v${a}h${-a}Z`, 'lav');
    o += place(g, rect(xs[1] + 2, y0 + 14, a - 4, 10, 1.5));
    o += tiny(g, xs[1] + a / 2, yr + a + 10, '바닥') + tiny(g, xs[1] + a / 2, yr + a + 18, '만든 사람') + g.line(xs[1] + 6, yr + a + 30, xs[1] + a - 6, .4, INK);
    // 바깥선
    const P = [[xs[1], y0], [xs[2], y0], [xs[2], yr], [xs[2] + T, yr - T], [xs[3] - T, yr - T], [xs[3], yr], [xs[3] + T, yr - T], [xs[3] + a - T, yr - T], [x0 + 4 * a, yr], [x0 + 4 * a + T, yr + T], [x0 + 4 * a + T, yr + a - T], [x0 + 4 * a, yr + a], [xs[3] + a - T, yr + a + T], [xs[3] + T, yr + a + T], [xs[3], yr + a], [xs[3] - T, yr + a + T], [xs[2] + T, yr + a + T], [xs[2], yr + a], [xs[2], yr + 2 * a], [xs[1], yr + 2 * a], [xs[1], yr + a], [xs[1] - T, yr + a + T], [xs[0] + T, yr + a + T], [xs[0], yr + a], [xs[0], yr], [xs[0] + T, yr - T], [xs[1] - T, yr - T], [xs[1], yr]];
    o += g.L('M' + P.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z', .95);
    o += dash(g, `M${xs[0]} ${yr}H${x0 + 4 * a}M${xs[0]} ${yr + a}H${x0 + 4 * a}M${xs[1]} ${yr}V${yr + a}M${xs[2]} ${yr}V${yr + a}M${xs[3]} ${yr}V${yr + a}M${x0 + 4 * a} ${yr}V${yr + a}`);
    o += g.scis(xs[1], y0 + 14, 90);
    o += lab(g, 118, 205, '세우는 깃발 (아래 날개를 접어 상자 윗면에 붙여요)', 3.2);
    [['한', 'pink', 46], ['글', 'purple', 105], ['날', 'sky', 164]].forEach(([t, c, x]) => {
      // 받침 너비 11mm: 세 깃발 받침이 상자 윗면(38mm)에 나란히 들어가요
      o += stand(g, x, 258, 11, 257.4) + fillD(g, `M${x - 5.5} 258L${x - 3} 251H${x + 3}L${x + 5.5} 258Z`, 'brown') + g.L(`M${x - 5.5} 258L${x - 3} 251H${x + 3}L${x + 5.5} 258`, .85) + dash(g, `M${x - 5.5} 258H${x + 5.5}`);
      o += g.P(rect(x - 2, 212, 4, 41, 2), 'brown') + g.P(circ(x, 211, 2.6), 'gold', .6);
      o += g.P(`M${x + 2} 214H${x + 34}L${x + 28} 225L${x + 34} 236H${x + 2}Z`, c) + g.T(x + 15, 230, t, 11);
    });
    o += tiny(g, 105, 278, '여러 상자를 만들어 끈으로 이으면 상자 가랜드가 돼요');
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '상자 접기', '세우기'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['상자 전개도와 깃발에 색칠하고 바깥 굵은 선을 따라 오려요.', '바닥 칸에 만든 사람 이름을 써요.', '점선을 모두 안으로 접어 ㄱ, ㄴ, ㄷ, ㄹ 네 옆면을 세우고, 풀칠 날개를 안쪽에 붙여 상자를 만들어요.', '한, 글, 날 깃발의 아래 날개를 접어 상자 윗면 점선 자리에 한 줄로 나란히 붙여 세워요.'],
    tip: '마지막 윗면을 닫을 때는 연필 끝으로 날개를 안쪽에서 눌러 붙이면 쉬워요.' }
};
FL[6] = {
  act: '돌림판을 돌려 글자를 만드는 깃발이에요',
  pages: [
    ['깃발 판', g => {
      let o = lab(g, 105, 58, '두 창문과 낱말 문은 선생님이 칼로 내 주어요. 할핀 자리에 돌림판을 달아요', 3.2);
      o += tabTop(g, [[22, 64], [188, 64], [188, 72 + 206 * .78], [105, 278], [22, 72 + 206 * .78]], [2, 2, 3, 4, 3], 8, 'lav');
      o += g.T(105, 94, '글자를 만들어요', 7);
      o += g.P(rect(72, 124, 66, 34, 6), 'white', .6);
      o += cut(g, rect(77, 131, 22, 20, 1)) + cut(g, rect(111, 131, 22, 20, 1)) + tiny(g, 105, 121, '오려 내는 창문 (선생님)');
      o += tiny(g, 88, 163, '자음') + tiny(g, 122, 163, '모음');
      o += pin(g, 56, 141) + pin(g, 154, 141) + tiny(g, 56, 150, '할핀') + tiny(g, 154, 150, '할핀');
      o += g.face(105, 108, 1.2);
      o += g.T(105, 180, '내가 만든 글자로 낱말을 써요', 4.2, { font: 'NanumGothic', weight: 800 });
      [192, 204].forEach(y => o += g.line(44, y, 166, .4));
      o += g.door(88, 214, 34, 20, '');
      o += g.mat(105, 256, '술') + g.mat(40, 84, '끈') + g.mat(170, 84, '끈');
      return o;
    }],
    ['돌림판과 조각', g => {
      let o = lab(g, 105, 60, '돌림판을 오려 가운데 구멍에 할핀을 꽂아 깃발 뒤에 달아요', 3.3);
      const wheel = (cx, cy, letters, win, c) => {
        let r = g.P(circ(cx, cy, 44), c) + g.P(circ(cx, cy, 14), 'white', .6);
        letters.forEach((t, k) => { const th = k * 45, a = th * Math.PI / 180, x = cx + 32 * Math.cos(a), y = cy + 32 * Math.sin(a); r += g.L(`M${f(cx + 16 * Math.cos(a + Math.PI / 8))} ${f(cy + 16 * Math.sin(a + Math.PI / 8))}L${f(cx + 43 * Math.cos(a + Math.PI / 8))} ${f(cy + 43 * Math.sin(a + Math.PI / 8))}`, .4); r += g.T(x, y + 3.4, t, 10, { rot: th - win }); });
        return r + pin(g, cx, cy);
      };
      o += wheel(56, 112, ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'], 0, 'pink') + nt(g, 56, 162, '자음 돌림판 (왼쪽 할핀에 달아요)');
      o += wheel(154, 112, ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅣ', 'ㅐ', 'ㅔ', 'ㅖ'], 180, 'sky') + nt(g, 154, 162, '모음 돌림판 (오른쪽 할핀에 달아요)');
      o += tiny(g, 105, 170, '깃발 밖으로 나온 가장자리를 손가락으로 돌려요');
      o += nt(g, 58, 184, '낱말 문 뒤 칸 (모서리만 붙여요)');
      o += cornerCard(g, 18, 190, 80, 56) + nt(g, 58, 203, '낱말 뜻 그림');
      o += nt(g, 156, 184, '보름달 (큰 것부터 두 겹)');
      o += g.P(circ(134, 212, 16), 'yellow') + moon(g, 176, 212, 11);
      o += songp(g, 122, 258, 1.5, 'lpink') + songp(g, 156, 258, 1.5, 'leaf') + songp(g, 190, 258, 1.5, 'white');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '돌림판', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀 2개', '털실·끈 같은 재료', '칼(선생님)'],
    steps: ['깃발 판과 돌림판, 조각에 색칠하고 오려요.', '두 창문과 낱말 문은 선생님이 칼로 내 주어요.', '자음 돌림판은 왼쪽, 모음 돌림판은 오른쪽 할핀 자리에 깃발 뒤에서 대고 할핀을 꽂아요.', '돌림판을 돌려 두 창문에 글자를 만들고, 만든 글자로 낱말을 써요.', '낱말 문 뒤 그림 칸에 낱말 뜻을 그려 모서리만 붙여 대어요.', '끈 날개를 접어 끈에 걸고, 털실 술과 보름달로 꾸며요.'],
    tip: '할핀을 꽂기 전에 연필 끝으로 구멍을 먼저 뚫어 두면 쉬워요.' }
};
M.m10.gx = FL;

/* ───────── 10월 · 보름달 소원 카드 ───────── */
const rabbit = (g, x, y, s = 1) => g.P(ell(x - 5 * s, y - 16 * s, 3.4 * s, 9 * s), 'white', .7) + g.P(ell(x + 5 * s, y - 16 * s, 3.4 * s, 9 * s), 'white', .7) + g.P(ell(x, y + 8 * s, 11 * s, 10 * s), 'white', .8) + g.P(circ(x, y - 3 * s, 9 * s), 'white', .8) + g.face(x, y - 3 * s, .8 * s);
const mortar = (g, x, y, s = 1) => g.P(rect(x - 2 * s, y - 22 * s, 4 * s, 18 * s, 2 * s), 'tan', .6) + g.P(rect(x - 7 * s, y - 25 * s, 14 * s, 5 * s, 2.5 * s), 'tan', .6) + g.P(`M${f(x - 12 * s)} ${f(y - 4 * s)}H${f(x + 12 * s)}L${f(x + 9 * s)} ${f(y + 10 * s)}H${f(x - 9 * s)}Z`, 'brown') + g.P(rect(x - 6 * s, y + 10 * s, 12 * s, 4 * s, 1.5 * s), 'brown', .6);
const bigMoon = (g, x, y, r) => g.P(circ(x, y, r), 'yellow') + g.P(circ(x - r * .5, y - r * .4, r * .1), 'lemon', .4) + g.P(circ(x + r * .55, y + r * .35, r * .13), 'lemon', .4) + g.P(circ(x + r * .45, y - r * .55, r * .07), 'lemon', .4);
const phase = (g, x, y, r, k, rot = 0) => {
  const lit = [`M${f(x)} ${f(y - r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + r)}A${f(r * .45)} ${r} 0 0 0 ${f(x)} ${f(y - r)}Z`, `M${f(x)} ${f(y - r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + r)}Z`, circ(x, y, r), `M${f(x)} ${f(y - r)}A${r} ${r} 0 0 0 ${f(x)} ${f(y + r)}A${f(r * .45)} ${r} 0 0 1 ${f(x)} ${f(y - r)}Z`][k];
  return `<g transform="rotate(${rot} ${f(x)} ${f(y)})">` + (g.bw ? `<path d="${circ(x, y, r)}" fill="url(#hatch)" stroke="${INK}" stroke-width=".6"/>` : g.P(circ(x, y, r), 'lav', .6)) + g.P(lit, 'yellow', .6) + '</g>';
};
const cloudFlapD = (x, y, w, h) => `M${x} ${y + h}V${y + 18}A12 12 0 0 1 ${f(x + w * .3)} ${y + 8}A15 15 0 0 1 ${f(x + w * .7)} ${y + 6}A12 12 0 0 1 ${x + w} ${y + 18}V${y + h}Z`;
// 붙일 자리: 조각 모양 그대로 바깥 둘레만 옅은 점선(겹친 부분 안쪽 선은 흰색으로 덮어요)
const ghost = (g, ds) => ds.map(d => `<path d="${d}" fill="none" stroke="#B9AFA8" stroke-width=".9" stroke-dasharray=".6 1.3" stroke-linecap="round"/>`).join('') + ds.map(d => `<path d="${d}" fill="#fff"/>`).join('');
const rabbitDs = (x, y, s) => [ell(x - 5 * s, y - 16 * s, 3.4 * s, 9 * s), ell(x + 5 * s, y - 16 * s, 3.4 * s, 9 * s), ell(x, y + 8 * s, 11 * s, 10 * s), circ(x, y - 3 * s, 9 * s)];
const mortarDs = (x, y, s) => [rect(x - 2 * s, y - 22 * s, 4 * s, 18 * s, 2 * s), rect(x - 7 * s, y - 25 * s, 14 * s, 5 * s, 2.5 * s), `M${f(x - 12 * s)} ${f(y - 4 * s)}H${f(x + 12 * s)}L${f(x + 9 * s)} ${f(y + 10 * s)}H${f(x - 9 * s)}Z`, rect(x - 6 * s, y + 10 * s, 12 * s, 4 * s, 1.5 * s)];
const cloudD = (x, y, s) => `M${f(x - 10 * s)} ${f(y + 5 * s)}a${f(5 * s)} ${f(5 * s)} 0 0 1 ${f(3 * s)} ${f(-9 * s)}a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(13 * s)} ${f(-2 * s)}a${f(5.5 * s)} ${f(5.5 * s)} 0 0 1 ${f(8 * s)} ${f(9 * s)}a${f(2 * s)} ${f(2 * s)} 0 0 1 0 ${f(2 * s)}Z`;
const MOON = {};
MOON[1] = {
  act: '큰 보름달 카드에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 보름달과 소원 칸이 한 조각: 둘레를 따라 오려요
    const cx = 105, cy = 128, R = 76;
    let base = bigMoon(g, cx, cy, R) + g.T(cx, cy - 42, '한가위', 10) + rabbit(g, cx - 18, cy + 22, 2.3) + mortar(g, cx + 28, cy + 34, 1.5)
      + g.P(rect(cx - 58, cy + 62, 116, 46, 10), 'cream') + g.T(cx, cy + 78, '나의 소원', 6.4) + g.line(cx - 48, cy + 98, cx + 48, .6, INK);
    let o = g.cutl(base);
    o += lab(g, 105, 256, '꾸미기 조각');
    o += g.pc(0, 0, songp(g, 50, 280, 1.5, 'leaf'));
    o += g.pc(1, 0, g.star(105, 280, 15, 'gold') + g.face(105, 282, .8));
    o += g.pc(2, 0, H.cloud(g, 158, 284, 1.25) + g.face(160, 282, .6, { cheek: false }));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '소원 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['보름달과 토끼 그림에 색칠해요.', '보름달과 소원 칸 둘레 굵은 선을 따라 오려요.', '아래 칸에 나의 소원을 한 줄로 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 보름달 둘레에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
MOON[2] = {
  act: '토끼, 절구, 구름을 따로 오려 달 카드에 붙여요',
  pages: [['', g => {
    // 달 카드: 보름달에 조각 자리 점선(조각 모양 그대로), 아래 소원 칸이 붙은 한 조각
    const cx = 105, cy = 110, R = 72;
    const RS = 1.6, MS = 1.3, CS = 1.6;
    let base = bigMoon(g, cx, cy, R);
    base += ghost(g, rabbitDs(cx - 22, cy + 16, RS)) + ghost(g, mortarDs(cx + 30, cy + 26, MS)) + ghost(g, [cloudD(cx - 2, cy - 38, CS)]);
    base += g.P(rect(cx - 62, cy + 58, 124, 48, 10), 'white') + g.T(cx, cy + 70, '나의 소원', 5.4);
    [cy + 81, cy + 97].forEach(y => base += g.line(cx - 52, y, cx + 52, .5, INK));
    let o = g.cutl(base);
    o += lab(g, 105, 226.5, '오려 붙일 조각');
    o += g.pc(0, 0, rabbit(g, 40, 276, RS));
    o += g.pc(1, 0, mortar(g, 104, 274, MS));
    o += g.pc(2, 0, H.cloud(g, 160, 270, CS) + g.face(163, 267, .8, { cheek: false }));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '소원 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['달 카드와 조각에 색칠해요.', '달 카드를 둘레 굵은 선을 따라 오려요.', '토끼, 절구, 구름 조각을 굵은 선대로 오려 모양이 같은 점선 자리에 맞춰 붙여요.', '흰 칸에 나의 소원을 두 줄로 써요.'],
    tip: '토끼를 먼저 붙이고 절구를 옆에 붙이면 떡방아 찧는 모습이 돼요.' }
};
MOON[4] = {
  act: '구름 덮개를 들추고 주머니에 소원 카드를 꽂아요',
  pages: [
    ['밤하늘 판', g => {
      let o = lab(g, 105, 60, '밤하늘 판을 오리고, 다음 쪽 조각을 점선 자리에 겹쳐 붙여요', 3.4);
      o += g.P(rect(14, 66, 182, 212, 8), 'lav');
      o += `<path d="${circ(66, 140, 44)}" fill="#fff"/>` + place(g, circ(66, 140, 44));
      o += `<path d="${cloudFlapD(116, 96, 74, 52)}" fill="#fff"/>` + place(g, cloudFlapD(116, 96, 74, 52));
      o += g.T(153, 122, '나의 소원', 4.4) + g.line(124, 134, 182, .4, INK) + g.line(124, 144, 182, .4, INK);
      o += tiny(g, 153, 146, '구름 덮개를 이 점선 위에 덮어요');
      o += `<path d="${rect(30, 238, 150, 24, 3)}" fill="#fff"/>` + place(g, rect(30, 238, 150, 24, 3));
      o += g.star(28, 80, 4.5, 'gold', .55) + g.star(66, 82, 3.4, 'gold', .55) + g.star(118, 206, 4, 'gold', .55) + g.sparkle(176, 210, 4) + g.sparkle(34, 212, 3.4) + g.sparkle(150, 182, 3);
      o += g.scis(196, 130, 90);
      return o;
    }],
    ['겹쳐 붙이는 조각', g => {
      let o = lab(g, 105, 60, '조각을 모양 따라 오려 차례대로 겹쳐 붙여요', 3.4);
      o += tiny(g, 105, 68, '달 세 겹 (큰 것부터)');
      o += g.P(circ(52, 116, 42), 'yellow') + tiny(g, 52, 162, '1. 큰 달');
      o += g.P(circ(127, 108, 30), 'cream') + g.P(circ(115, 100, 4), 'lemon', .4) + g.P(circ(137, 118, 5), 'lemon', .4) + tiny(g, 127, 144, '2. 달빛');
      o += rabbit(g, 177, 110, 1.05) + mortar(g, 191, 124, .6) + tiny(g, 181, 138, '3. 토끼');
      o += nt(g, 58, 172, '구름 덮개 (풀칠 칸만 붙여요)');
      o += g.P(cloudFlapD(20, 184, 74, 52), 'white') + g.glue(rect(38, 196, 38, 6, 2)) + g.face(57, 218, 1.3, { cheek: false });
      o += tiny(g, 150, 178.5, '소원 카드 세 장 (주머니에 꽂아요)');
      [124, 150, 176].forEach((x, i) => o += g.P(rect(x - 11, 182, 22, 36, 4), ['lemon', 'lpink', 'mint'][i]) + g.star(x, 189, 3, 'gold', .5) + [198, 206, 214].map(y => g.line(x - 7, y, x + 7, .35)).join(''));
      o += nt(g, 105, 242.5, '소원 주머니 (위는 열어 두어요)');
      o += H.flap(g, [[30, 246], [30, 270], [22, 267], [22, 249]], 'glue') + H.flap(g, [[180, 270], [180, 246], [188, 249], [188, 267]], 'glue') + H.flap(g, [[30, 270], [180, 270], [174, 278], [36, 278]], 'glue');
      o += fillD(g, 'M30 246H180V270H30Z', 'pink') + g.L('M30 246H180', .85) + dash(g, 'M30 246V270H180V246');
      o += songp(g, 52, 260, 1, 'white') + songp(g, 158, 260, 1, 'leaf') + g.T(105, 261, '한가위 소원 주머니', 5);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 덮개', '주머니 만들기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['밤하늘 판과 조각에 색칠하고 모양을 따라 오려요.', '달은 큰 달, 달빛, 토끼 순서로 동그라미 점선 자리에 겹쳐 붙여요.', '흰 칸에 나의 소원을 쓰고, 구름 덮개는 위 풀칠 칸만 붙여 소원을 덮어요.', '소원 주머니는 양옆과 아래 날개만 풀칠해 아래 점선 자리에 붙여요.', '소원 카드 세 장에 가족의 소원을 써서 주머니에 꽂아요.'],
    tip: '주머니 위쪽에 풀이 묻지 않게 하면 카드가 쏙 들어가요.' }
};
MOON[5] = {
  act: '펼치면 보름달과 토끼가 튀어나오는 팝업 카드예요',
  pages: [
    ['팝업 카드 판', g => {
      let o = lab(g, 105, 58, '반으로 접고 굵은 선 여섯 줄을 잘라 세 칸을 안으로 밀어 넣어요', 3.3);
      o += g.P(rect(16, 64, 178, 212, 6), 'lav') + g.P(rect(22, 70, 166, 200, 4), 'white', .5);
      o += fillD(g, 'M84 140H126V200H84Z', 'lemon') + fillD(g, 'M36 156H60V184H36Z', 'mint') + fillD(g, 'M150 156H174V184H150Z', 'mint');
      o += dash(g, 'M16 170H194M84 140H126M84 200H126M36 156H60M36 184H60M150 156H174M150 184H174');
      o += cut(g, 'M84 140V200M126 140V200M36 156V184M60 156V184M150 156V184M174 156V184');
      o += tiny(g, 105, 136, '보름달 붙이는 칸') + tiny(g, 48, 152, '토끼 칸') + tiny(g, 162, 152, '토끼 칸') + tiny(g, 105, 208, '가운데 선은 반대로 접어요');
      o += g.T(105, 86, '한가위 소원', 6.4);
      [100, 112, 124].forEach(y => o += g.line(30, y, 180, .35));
      [222, 234, 246].forEach(y => o += g.line(30, y, 180, .35));
      o += g.T(30, 262, 'To.', 5, { anchor: 'start' }) + g.line(42, 263, 90, .4, INK) + g.T(120, 262, 'From.', 5, { anchor: 'start' }) + g.line(138, 263, 180, .4, INK);
      o += g.star(30, 80, 3.4, 'gold', .5) + g.star(180, 80, 3.4, 'gold', .5);
      return o;
    }],
    ['튀어나올 조각', g => {
      let o = lab(g, 105, 60, '조각을 오려 튀어나오는 칸 앞면에 붙이고, 세움 날개로 세워요', 3.3);
      o += nt(g, 52, 70, '보름달 (가운데 큰 칸에 붙여요)');
      o += bigMoon(g, 52, 108, 34) + g.face(52, 112, 1.6);
      o += nt(g, 143, 71.5, '토끼 두 마리 (양옆 칸에 붙여요)');
      o += rabbit(g, 122, 110, 1.4) + rabbit(g, 164, 110, 1.4) + mortar(g, 142, 128, .7);
      o += nt(g, 105, 156, '송편 접시와 구름 (카드 바닥에 세워요)');
      const plate = (x, y) => g.P(ell(x, y + 6, 20, 5), 'white') + songp(g, x - 9, y, 1, 'lpink') + songp(g, x + 9, y, 1, 'leaf') + songp(g, x, y - 6, 1, 'white');
      o += stand(g, 46, 187.4, 32, 182) + plate(46, 176);
      o += stand(g, 105, 188.3, 30, 185) + H.cloud(g, 102, 180, 1.5) + g.face(104, 178, .7, { cheek: false });
      o += stand(g, 161, 188.3, 30, 185) + H.cloud(g, 158, 180, 1.5) + g.face(160, 178, .7, { cheek: false });
      o += lab(g, 53, 222, '용수철 띠 세 개 (번갈아 앞뒤로 접어요)');
      o += spring(g, 18, 227, 70) + spring(g, 18, 241, 70) + spring(g, 18, 255, 70);
      o += g.star(112, 248, 11, 'gold') + g.face(112, 249, .6) + g.star(146, 248, 11, 'gold') + g.star(178, 248, 9, 'lemon');
      o += tiny(g, 145, 266, '용수철로 튀어나오는 별 세 개');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '팝업 카드', '세우기', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 판과 조각에 색칠하고 오려요.', '카드 판을 가운데 점선에서 반으로 접고, 접힌 채로 굵은 선 여섯 줄을 잘라요.', '펼쳐서 세 칸을 안쪽으로 밀어 넣어 튀어나오는 칸을 만들어요.', '가운데 큰 칸에는 보름달, 양옆 칸에는 토끼를 붙여요.', '송편 접시와 구름은 세움 날개를 접어 바닥에 세우고, 별 세 개는 용수철 띠 한쪽 끝에 붙이고 다른 끝을 카드 위쪽 흰 칸에 붙여요.', '위아래 줄에 한가위 소원을 써요.'],
    tip: '튀어나오는 칸 가운데 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};
MOON[6] = {
  act: '돌림판으로 달 모양을 바꾸고 토끼가 뛰어요',
  pages: [
    ['밤하늘 판', g => {
      let o = lab(g, 105, 58, '동그란 창문, 소원 문, 칼집 길은 선생님이 칼로 내 주어요. 작은 동그라미는 할핀 자리예요', 3.2);
      o += g.P(rect(14, 64, 182, 214, 6), 'lav') + g.P(rect(20, 70, 170, 202, 4), 'white', .5);
      o += g.T(105, 84, '달님, 내 소원을 들어 주세요', 6);
      o += g.P(circ(104, 150, 24), 'lemon', .6) + cut(g, circ(104, 150, 18)) + tiny(g, 104, 122, '오려 내는 창문 (선생님)');
      o += pin(g, 150, 150);
      o += g.door(26, 108, 46, 30, '');
      o += g.star(34, 160, 4, 'gold', .55) + g.sparkle(58, 186, 4) + g.star(150, 104, 3.4, 'gold', .55);
      o += g.mat(48, 200, '반짝') + g.mat(160, 196, '반짝');
      o += g.P('M20 236Q60 214 100 232Q140 214 190 230V272H20Z', 'tree');
      o += slit(g, 34, 246, 176) + tiny(g, 105, 240, '토끼가 뛰는 칼집 길 (선생님)');
      o += songp(g, 40, 262, 1, 'white') + songp(g, 62, 262, 1, 'lpink') + songp(g, 150, 262, 1, 'leaf') + songp(g, 172, 262, 1, 'yellow');
      return o;
    }],
    ['움직이는 조각', g => {
      let o = lab(g, 105, 60, '돌림판은 할핀으로 판 뒤에 달고, 토끼는 띠 끝에 붙여 칼집에 끼워요', 3.3);
      const cx = 76, cy = 136, R = 64;
      o += g.P(circ(cx, cy, R), 'navy') + g.P(circ(cx, cy, 10), 'white', .5) + pin(g, cx, cy);
      const nm = ['초승달', '반달', '보름달', '그믐달'];
      [0, 1, 2, 3].forEach(k => { const th = 180 + k * 90, a = th * Math.PI / 180, x = cx + 46 * Math.cos(a), y = cy + 46 * Math.sin(a); o += phase(g, x, y, 13, k, th - 180); const lx = cx + 23 * Math.cos(a), ly = cy + 23 * Math.sin(a); o += g.T(lx, ly + 1.2, nm[k], 3.4, { font: 'NanumGothic', weight: 800, fill: g.bw ? INK : '#fff', rot: th - 180 + 90 }); });
      o += nt(g, cx, 206, '달 모양 돌림판 (가운데에 할핀을 꽂아요)');
      o += tiny(g, 170, 70, '뛰는 토끼');
      o += rabbit(g, 170, 106, 1.3);
      o += nt(g, 169, 135, '소원 문 뒤 칸 (모서리만 붙여요)');
      o += cornerCard(g, 144, 139, 50, 34) + tiny(g, 169, 149, '나의 소원') + [159, 167].map(y => g.line(150, y, 188, .35)).join('');
      o += nt(g, 105, 214, '토끼 띠 (왼쪽 끝에 토끼를 붙여 칼집 앞으로 내요)');
      o += pushStrip(g, 20, 220, 140, 158, 32);
      o += bigMoon(g, 105, 258, 14) + g.face(105, 260, .7);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '돌림판', '칼집 길', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '반짝이·실 같은 재료', '칼(선생님)'],
    steps: ['밤하늘 판과 조각에 색칠하고 오려요.', '동그란 창문, 소원 문, 칼집 길은 선생님이 칼로 내 주어요.', '달 모양 돌림판을 판 뒤에 대고 할핀 자리에 할핀을 꽂아, 돌리면 창문에 달 모양이 바뀌게 해요.', '토끼 띠의 토끼 자리 끝을 칼집 앞으로 내어 토끼를 붙이고, 긴 띠는 판 뒤에서 좌우로 밀어요.', '소원 문 뒤 칸에 나의 소원을 써서 모서리만 붙여 대어요.', '반짝이와 실로 밤하늘을 꾸며요.'],
    tip: '돌림판이 판 밖으로 나온 곳을 손가락으로 밀면 잘 돌아가요.' }
};
S.s10.gx = MOON;

/* ───────── 11월 · 낙엽 옷 입은 고슴도치 ───────── */
const mapleD = (x, y, s) => { const pts = []; for (let k = 0; k < 5; k++) { const A = -Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 180; [[-36, 5], [-17, 9.5], [0, 13.5], [17, 9.5]].forEach(([da, r]) => pts.push([x + r * s * Math.cos(A + da * d), y + r * s * Math.sin(A + da * d)])); } return rpoly(pts, .9 * s); };
const ginkgoD = (x, y, s) => `M${f(x)} ${f(y + 9 * s)}L${f(x - 13 * s)} ${f(y - 5 * s)}Q${f(x - 7 * s)} ${f(y - 12 * s)} ${f(x - 1 * s)} ${f(y - 9 * s)}L${f(x)} ${f(y - 5 * s)}L${f(x + 1 * s)} ${f(y - 9 * s)}Q${f(x + 7 * s)} ${f(y - 12 * s)} ${f(x + 13 * s)} ${f(y - 5 * s)}Z`;
const ovalD = (x, y, s) => leafD(x, y + 12 * s, 26 * s, 8 * s, -90);
const mushroom = (g, x, y, s = 1) => g.P(rect(x - 5 * s, y - 2 * s, 10 * s, 12 * s, 3 * s), 'cream') + g.P(`M${f(x - 12 * s)} ${f(y)}Q${f(x - 12 * s)} ${f(y - 12 * s)} ${f(x)} ${f(y - 12 * s)}Q${f(x + 12 * s)} ${f(y - 12 * s)} ${f(x + 12 * s)} ${f(y)}Z`, 'red') + g.P(circ(x - 4 * s, y - 6 * s, 1.6 * s), 'white', .4) + g.P(circ(x + 5 * s, y - 4 * s, 1.3 * s), 'white', .4) + g.face(x, y + 4 * s, .45 * s, { cheek: false });
const backPts = (spiky = true, n = 26) => { const pts = [], cx = 88, cy = 150; for (let i = 0; i <= n; i++) { const a = Math.PI * (.95 + 1.15 * i / n), q = spiky ? (i % 2 ? 56 : 66) : 62; pts.push([cx + q * Math.cos(a), cy + q * .82 * Math.sin(a)]); } pts.push([cx + 40, cy + 40], [cx - 52, cy + 40]); return pts; };
// 고슴도치 (원래 좌표 x 22~182, y 96~197을 tx, ty, s로 옮겨요)
const hedge = (g, tx, ty, s, o = {}) => {
  const pts = backPts(o.spiky !== false, o.n || 26), cx = 88, cy = 150;
  let r = g.P(rpoly(pts, 1.6), o.backC || 'brown');
  if (o.inner !== false) r += g.P(rpoly(pts.map(([x, y]) => [cx + (x - cx) * .78, cy + (y - cy) * .78 + 6]), 2), o.innerC || 'tan', .5);
  r += o.onBack || '';
  r += g.P('M112 110C142 104 160 128 171 150Q182 166 168 172C148 178 124 184 108 186Z', 'cream');
  r += g.P(circ(173, 162, 3.6), 'ink', 0) + g.dot(146, 142, 1.6) + (g.bw ? '' : `<ellipse cx="148" cy="152" rx="4" ry="2.4" fill="#FF9F9F" opacity=".85"/>`) + g.L('M152 158Q156 162 160 159', .7);
  r += g.P(ell(126, 116, 6, 5), 'tan', .7) + g.P(ell(60, 192, 9, 5), 'tan', .7) + g.P(ell(120, 192, 9, 5), 'tan', .7);
  return `<g transform="translate(${f(tx)} ${f(ty)}) scale(${s})">${r}</g>`;
};
const HG = {};
HG[1] = {
  act: '큰 고슴도치에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 고슴도치와 이름 칸이 한 조각: 둘레를 따라 오려요
    const s = 1.18, tx = 10 - 22 * s, ty = 64 - 96 * s;
    let base = g.P(rect(22, 170, 166, 46, 9), 'cream') + g.T(32, 205, '고슴도치 이름은', 5.2, { anchor: 'start' }) + g.line(82, 207, 178, .6, INK);
    base += hedge(g, tx, ty, s, { n: 18, onBack: maple(g, 56, 140, 1.3, 'red') + ginkgo(g, 88, 128, 1.25, 'gold') + g.P(ovalD(70, 168, 1.1), 'orange') });
    let o = g.cutl(base);
    o += lab(g, 105, 234, '꾸미기 조각');
    o += g.pc(0, 0, acorn(g, 48, 266, 2));
    o += g.pc(1, 0, mushroom(g, 105, 268, 1.8));
    o += g.pc(2, 0, apple(g, 162, 268, 1.35, 'red') + g.face(162, 269, .75, { cheek: false }));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['고슴도치와 등의 낙엽에 색칠해요.', '고슴도치와 이름 칸 둘레 굵은 선을 따라 오려요.', '아래 칸에 고슴도치 이름을 지어 써요.', '꾸미기 조각 세 개를 굵은 선대로 오려 고슴도치 옆에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
HG[2] = {
  act: '큰 낙엽 세 장을 따로 오려 고슴도치 등에 붙여요',
  pages: [['', g => {
    // 고슴도치와 글 칸이 한 조각, 등에 낙엽 자리 점선
    const s = 1.18, tx = 10 - 22 * s, ty = 62 - 96 * s;
    const spots = `<path d="${mapleD(61, 143, 1.15)}" fill="#fff"/>` + place(g, mapleD(61, 143, 1.15)) + `<path d="${ginkgoD(90, 136, 1.25)}" fill="#fff"/>` + place(g, ginkgoD(90, 136, 1.25)) + `<path d="${ovalD(76, 168, 1.1)}" fill="#fff"/>` + place(g, ovalD(76, 168, 1.1));
    let base = g.P(rect(16, 166, 178, 70, 9), 'cream') + write(g, 24, 199, '고슴도치 이름은', 186, 4, 10) + write(g, 24, 221, '가을에 하고 싶은 일은', 186, 4, 10);
    base += hedge(g, tx, ty, s, { n: 22, onBack: spots });
    let o = g.cutl(base);
    o += lab(g, 105, 249, '오려 붙일 낙엽 조각');
    const ps = s;
    o += g.pc(0, 0, `<g transform="translate(${f(40 - 56 * ps)} ${f(276 - 140 * ps)}) scale(${ps})">` + maple(g, 56, 140, 1.15, 'red') + g.face(56, 138, .8, { cheek: false }) + '</g>');
    o += g.pc(1, 0, `<g transform="translate(${f(105 - 90 * ps)} ${f(278 - 130 * ps)}) scale(${ps})">` + ginkgo(g, 90, 130, 1.25, 'gold') + g.face(90, 124, .8, { cheek: false }) + '</g>');
    o += g.pc(2, 0, `<g transform="translate(${f(168 - 74 * ps)} ${f(272 - 170 * ps)}) scale(${ps})">` + oval(g, 74, 170, 1.1, 'orange') + '</g>');
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['고슴도치와 낙엽 조각에 색칠해요.', '고슴도치와 글 칸 둘레 굵은 선을 따라 오려요.', '낙엽 세 장을 굵은 선대로 오려 모양이 같은 점선 자리에 붙여요.', '아래 칸에 고슴도치 이름과 가을에 하고 싶은 일을 써요.'],
    tip: '낙엽을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
HG[4] = {
  act: '낙엽을 아래 줄부터 겹쳐 붙여 고슴도치 옷을 입혀요',
  pages: [
    ['고슴도치 몸판', g => {
      let o = lab(g, 105, 60, '이 쪽은 오리지 않는 바탕이에요. 등에 낙엽을 아래 줄부터 겹쳐 붙여요', 3.3);
      const s = 1.1, tx = 17 - 22 * s, ty = 72 - 96 * s;
      const rows = place(g, 'M50 177Q76 184 104 177') + place(g, 'M48 154Q74 161 104 153') + place(g, 'M55 132Q78 126 104 132');
      o += hedge(g, tx, ty, s, { innerC: 'white', onBack: rows });
      const P = (x, y) => [tx + x * s, ty + y * s];
      o += g.line(P(58, 0)[0], P(0, 144)[1], P(96, 0)[0], .4);
      o += `<path d="${rect(30, 208, 150, 32, 5)}" fill="#fff"/>` + place(g, rect(30, 208, 150, 32, 5));
      o += g.P(rect(16, 188, 178, 8, 4), 'leaf', .6);
      o += mushroom(g, 26, 264, 1.2) + mushroom(g, 186, 264, 1) + acorn(g, 60, 266, 1) + acorn(g, 150, 266, 1);
      return o;
    }],
    ['낙엽 옷과 주머니', g => {
      let o = lab(g, 105, 60, '낙엽은 위쪽 끝에만 풀칠해요. 아래 줄부터 붙이면 비늘처럼 겹쳐요', 3.3);
      const rowL = (y, t, fn, n, cs, ty) => { o += tiny(g, 105, ty, t); for (let i = 0; i < n; i++) { const x = 34 + i * (142 / (n - 1)); o += fn(x, y, cs[i % cs.length]); } };
      rowL(86, '맨 밑 줄 단풍잎 다섯 장', (x, y, c) => maple(g, x, y, 1.05, c), 5, ['red', 'orange', 'clay', 'red', 'orange'], 68);
      rowL(128, '가운데 줄 은행잎 다섯 장', (x, y, c) => ginkgo(g, x, y, 1.15, c), 5, ['gold', 'yellow', 'gold', 'yellow', 'gold'], 113);
      rowL(172, '맨 위 줄 긴 잎 네 장', (x, y, c) => oval(g, x, y, 1.05, c), 4, ['orange', 'clay', 'leaf', 'red'], 153.5);
      o += nt(g, 105, 196.5, '도토리 주머니 (위는 열어 두어요)');
      o += H.flap(g, [[30, 200], [30, 232], [22, 228], [22, 204]], 'glue') + H.flap(g, [[180, 232], [180, 200], [188, 204], [188, 228]], 'glue') + H.flap(g, [[30, 232], [180, 232], [174, 240], [36, 240]], 'glue');
      o += fillD(g, 'M30 200H180V232H30Z', 'tan') + g.L('M30 200H180', .85) + dash(g, 'M30 200V232H180V200') + g.T(105, 219, '겨울잠 도토리 주머니', 5) + acorn(g, 44, 216, .9) + acorn(g, 166, 216, .9);
      o += tiny(g, 102, 249, '도토리 카드 (가을에 고마운 것을 써서 주머니에 꽂아요)');
      [36, 80, 124, 168].forEach(x => o += g.P(ell(x, 268, 15, 11), 'tan') + g.P(rect(x - 16, 252.5, 32, 7, 3.5), 'brown', .7) + g.line(x - 9, 270, x + 9, .35, INK));
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '들추는 낙엽', '주머니 만들기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['몸판에 색칠하고, 낙엽, 주머니, 도토리 카드는 색칠한 뒤 모양을 따라 오려요.', '등 가운데 줄에 낙엽 아래 숨길 말을 하나 써요.', '낙엽은 위쪽 끝에만 풀을 조금 발라, 등의 맨 아래 점선 줄에 단풍잎부터 붙여요.', '가운데 줄에 은행잎, 맨 위 줄에 긴 잎 순서로 붙여 비늘처럼 겹쳐요. 낙엽을 들추면 쓴 글이 보여요.', '도토리 주머니는 양옆과 아래 날개만 풀칠해 풀밭 아래 점선 자리에 붙여요.', '도토리 카드에 가을에 고마운 것을 써서 주머니에 꽂아요.'],
    tip: '위 줄 낙엽이 아래 줄 낙엽의 풀칠한 끝을 덮게 붙이면 더 도톰해 보여요.' }
};

const sideFill = 'M-60 0H48L68 16Q78 24 70 30L54 38Q44 54 30 56V64H18V56H-30V64H-42V56Q-62 52 -66 32Q-68 12 -60 0Z';
const sideOut = 'M48 0L68 16Q78 24 70 30L54 38Q44 54 30 56V64H18V56H-30V64H-42V56Q-62 52 -66 32Q-68 12 -60 0';
// 코 날개: 주둥이 아랫변(70,30)-(61,34.5)에 붙은 날개, 붙는 곳은 접는 점선
const noseTabOut = 'M48 0L68 16Q78 24 70 30L71.8 35.4L64.3 39.2L61 34.5L54 38Q44 54 30 56V64H18V56H-30V64H-42V56Q-62 52 -66 32Q-68 12 -60 0';
const sideHalf = (g, tab) => fillD(g, sideFill, 'brown') + fillD(g, 'M34 0H48L68 16Q78 24 70 30L54 38Q40 30 34 0Z', 'cream') + (tab ? fillD(g, 'M70 30L71.8 35.4L64.3 39.2L61 34.5Z', 'hatch') + g.L(noseTabOut, .95) + dash(g, 'M70 30L61 34.5') : g.L(sideOut, .95))
  + [[-40, 14], [-22, 22], [-4, 14], [14, 24], [-48, 34], [-28, 40], [-8, 34], [10, 42]].map(([x, y]) => g.L(`M${x - 4} ${y + 3}L${x} ${y - 3}L${x + 4} ${y + 3}`, .5)).join('')
  + g.dot(50, 15, 1.6) + (g.bw ? '' : `<ellipse cx="52" cy="24" rx="4" ry="2.4" fill="#FF9F9F" opacity=".85"/>`) + g.P(circ(72, 23, 3.4), 'ink', 0) + g.L('M58 30Q62 33 66 30', .7) + g.P(ell(38, 8, 5, 4), 'tan', .6);
HG[5] = {
  act: '반으로 접어 세우는 고슴도치 등에 낙엽 가시를 세워요',
  pages: [['', g => {
    let o = lab(g, 105, 60, '바깥 굵은 선을 오리고 가운데 점선을 접어 텐트처럼 세워요', 3.3);
    const cx = 94, F = 138, s = 1.08;
    o += `<g transform="translate(${cx} ${F}) scale(${s})">` + sideHalf(g, true) + '</g>';
    o += `<g transform="translate(${cx} ${F}) scale(${s} ${-s})">` + sideHalf(g) + '</g>';
    o += dash(g, `M${f(cx - 60 * s)} ${F}H${f(cx + 48 * s)}`) + tiny(g, cx - 8, F - 3, '등 접는 선 (산 접기)');
    o += nt(g, 182, 190, '코 날개에 풀칠해') + nt(g, 182, 195, '두 쪽을 맞붙여요');
    o += g.scis(f(cx - 66 * s), f(F + 32 * s), 90);
    o += lab(g, 105, 219.5, '낙엽 가시 (아래 날개를 접어 등 접는 선을 따라 세워 붙여요)', 3.2);
    [['m', 'red'], ['k', 'gold'], ['m', 'orange'], ['o', 'clay'], ['k', 'yellow'], ['m', 'red']].forEach(([t, c], i) => {
      const x = 26 + i * 31.6, y = 240;
      o += stand(g, x, 251, t === 'o' ? 8 : 16, 246);
      o += t === 'm' ? g.P(mapleD(x, y - 2, 1.05), c) + g.L(`M${f(x)} ${f(y + 3)}V${f(y + 7)}`, .6, 'brown') : t === 'k' ? g.P(ginkgoD(x, y, 1), c) : g.P(ovalD(x, y - 2, 1.05), c) + g.L(`M${f(x)} ${f(y + 9)}V${f(y - 12)}`, .45);
    });
    return o;
  }]],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '반 접어 세우기', '세움 날개'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['고슴도치와 낙엽 가시에 색칠하고 바깥 굵은 선을 따라 오려요.', '가운데 등 접는 선을 산 접기로 접어 고슴도치를 텐트처럼 세워요.', '코 날개에 풀칠해 두 쪽 얼굴 끝을 맞붙여요.', '낙엽 가시 아래 날개를 접어 등 접는 선을 따라 나란히 세워 붙여요.'],
    tip: '다리를 살짝 벌리면 고슴도치가 잘 서요.' }
};
// 6학년: 할핀 부채 가시 + 칼집 길 도토리 + 창문
const blade = (g, x, y, len, c) => g.P(leafD(x, y, len, 12, -90), c) + g.L(`M${x} ${y - 21}V${y - len + 8}`, .45) + pin(g, x, y - 16);
HG[6] = {
  act: '할핀으로 낙엽 가시가 부채처럼 펼쳐지는 고슴도치예요',
  pages: [
    ['숲속 판', g => {
      let o = lab(g, 105, 58, '나무 구멍 문과 칼집 길은 선생님이 칼로 내 주어요. 등의 동그라미는 할핀 자리예요', 3.2);
      o += g.P(rect(14, 64, 182, 214, 6), 'peach') + g.P(rect(20, 70, 170, 202, 4), 'white', .5);
      o += g.T(105, 88, '가을 숲 고슴도치', 6.4);
      o += g.P(rect(146, 96, 36, 56, 6), 'brown') + g.P(circ(166, 94, 18), 'leaf') + g.P(circ(148, 100, 10), 'tree', .6);
      o += g.door(150, 122, 28, 24, '');
      o += g.P('M20 252Q70 244 105 250Q150 256 190 248V272H20Z', 'leaf');
      const tx = 5, ty = 58;
      o += hedge(g, tx, ty, 1, { spiky: false, n: 26 });
      o += pin(g, tx + 80, ty + 160);
      o += g.mat(tx + 146, ty + 142, '단추') + g.mat(180, 238, '털실');
      o += slit(g, 34, 262, 176) + tiny(g, 105, 258, '도토리가 굴러가는 칼집 길 (선생님)');
      return o;
    }],
    ['움직이는 조각', g => {
      let o = lab(g, 105, 60, '낙엽 가시 다섯 장을 겹쳐 아래 구멍에 할핀 하나를 꽂아요', 3.3);
      o += tiny(g, 66, 70.5, '부채 낙엽 가시 (구멍에 할핀을 꽂아요)');
      ['red', 'orange', 'gold', 'clay', 'yellow'].forEach((c, i) => o += blade(g, 26 + i * 20, 140, 66, c));
      o += nt(g, 66, 148, '고슴도치 등 동그라미에 꽂아요');
      o += tiny(g, 158, 70.5, '굴러가는 도토리');
      o += acorn(g, 158, 90, 2);
      o += nt(g, 158, 118, '나무 구멍 문 뒤 칸 (모서리만 붙여요)');
      o += cornerCard(g, 130, 122, 56, 36) + tiny(g, 158, 132, '겨울잠 준비물') + [142, 150].map(y => g.line(136, y, 180, .35)).join('');
      o += nt(g, 105, 166, '도토리 띠 (왼쪽 끝에 도토리를 붙여 칼집 앞으로 내요)');
      o += pushStrip(g, 20, 172, 140, 158, 32);
      o += mushroom(g, 40, 222, 1.5) + mushroom(g, 82, 224, 1.2) + apple(g, 130, 228, .9, 'red') + acorn(g, 166, 228, 1.2);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '할핀 부채', '칼집 길', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '단추·털실 같은 재료', '칼(선생님)'],
    steps: ['숲속 판과 조각에 색칠하고 오려요.', '나무 구멍 문과 칼집 길은 선생님이 칼로 내 주어요.', '낙엽 가시 다섯 장의 구멍을 겹쳐 고슴도치 등 할핀 자리에 대고 할핀을 꽂아, 부채처럼 펼쳐요.', '도토리 띠의 도토리 자리 끝을 칼집 앞으로 내어 도토리를 붙이고, 긴 띠는 판 뒤에서 좌우로 밀어요.', '나무 구멍 문 뒤 칸에 겨울잠 준비물을 써서 모서리만 붙여 대어요.', '단추로 눈을, 털실로 코와 꼬리를 꾸며요.'],
    tip: '할핀을 꽂은 뒤 가시를 한 장씩 밀어 펼치면 고슴도치가 가시를 세워요.' }
};
M.m11.gx = HG;

module.exports = {};
