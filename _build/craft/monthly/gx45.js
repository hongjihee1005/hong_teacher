// 4월·5월 네 도안: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD, carnation } = M._h;
const H = S._h;
// 글씨 크기 아래 한도(2026-12-20): 안내 줄 3.6, 조각 이름 3.3, 1~2학년은 3.8
const lab = (g, x, y, s, size = 3.6) => M._h.lab(g, x, y, s, Math.max(size, g.G <= 2 ? 3.8 : 3.6));
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, g.G <= 2 ? 3.8 : 3.3, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
// 쪽 틀: 보이지 않는 테두리로 그림 범위를 쪽 크기(194:262)에 맞춰, 여러 쪽 조각이 같은 크기로 인쇄되게 해요
const FRAME = '<rect x="10" y="40" width="190" height="256.6" fill="none"/>';
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
const cut = (g, d) => g.L(d, 1.5);
const write = (g, x, y, t, x2, size = 3.6, gap = 8) => g.T(x, y, t, Math.max(size, g.G <= 2 ? 3.8 : 3.6), { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
const fillR = (g, x, y, w, h, c) => `<path d="M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z" fill="${g.fill(c)}"/>`;
const hatchR = (x, y, w, h) => `<path d="M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z" fill="url(#hatch)"/>`;
const hatchP = pts => `<path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="url(#hatch)"/>`;
const rot = (x, y, a, c) => `<g transform="rotate(${f(a)} ${f(x)} ${f(y)})">${c}</g>`;
const sc = (x, y, s, c) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s}) translate(${f(-x)} ${f(-y)})">${c}</g>`;
// 세움 날개(조각 아래에 접어 세우는 받침): 흰 띠 + 풀칠 칸. 맨 위 변과 띠 사이는 접는 점선, 바깥만 굵은 선
const standTab = (g, x, y, w, h = 6) => { const l = x - w / 2, r = x + w / 2, b = y + h * 1.9; return `<path d="M${f(l)} ${f(y)}H${f(r)}V${f(y + h)}H${f(l)}Z" fill="${g.fill('white')}"/>` + hatchR(l, y + h, w, h * .9) + g.L(`M${f(l)} ${f(y)}V${f(b)}H${f(r)}V${f(y)}`, .8) + dash(g, `M${f(l)} ${f(y)}H${f(r)}M${f(l)} ${f(y + h)}H${f(r)}`); };
// 받침 위 그림 띠(밑변을 열어 두어 받침과 한 조각으로 오려요). 세울 그림은 이 띠에 겹쳐 그려요
const baseBand = (g, x, y, w, c = 'leaf', hh = 4) => { const l = x - w / 2, r = x + w / 2, t = y - hh; const d = `M${f(l)} ${f(y)}V${f(t + 1.5)}Q${f(l)} ${f(t)} ${f(l + 1.5)} ${f(t)}H${f(r - 1.5)}Q${f(r)} ${f(t)} ${f(r)} ${f(t + 1.5)}V${f(y)}`; return `<path d="${d}Z" fill="${g.fill(c)}"/>` + g.L(d, .9); };
// 용수철 띠: 양 끝 풀칠 칸과 접는 선은 모두 점선
const spring = (g, x, y, w, c = 'lemon', n = 6) => { const s = w / n; let r = `<path d="${rect(x, y, w, 10, 1.5)}" fill="${g.fill(c)}"/>` + `<path d="${rect(x, y, s, 10, 1.5)}" fill="url(#hatch)"/>` + `<path d="${rect(x + w - s, y, s, 10, 1.5)}" fill="url(#hatch)"/>` + g.P(rect(x, y, w, 10, 1.5), null); for (let k = 1; k < n; k++) r += dash(g, `M${f(x + k * s)} ${y}V${y + 10}`); return r; };
// 붙이는 자리 안내(옅은 점선, 접는 선과 다르게)
const place = (g, d) => `<path d="${d}" fill="none" stroke="#B9AFA8" stroke-width=".4" stroke-dasharray=".5 1" stroke-linecap="round"/>`;
const placeC = (g, x, y, r) => place(g, `M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x + r)} ${f(y)}A${f(r)} ${f(r)} 0 1 0 ${f(x - r)} ${f(y)}Z`);
// 조각과 날개가 붙은 변: 굵은 선을 조각 색으로 덮고 접는 점선을 그려요
const seam = (g, d, c) => `<path d="${d}" fill="none" stroke="${g.fill(c)}" stroke-width="1.8"/>` + dash(g, d);
// 위쪽에 풀칠 날개가 붙은 네모 조각(쪽지·덮개): 날개와 붙은 변은 접는 점선
const topTabCard = (g, x, y, w, h, c = 'white', th = 5) => { const a = x + 3, b = x + w - 3, r = 4; const out = `M${f(a)} ${f(y)}H${f(x + r)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}V${f(y + h - r)}Q${f(x)} ${f(y + h)} ${f(x + r)} ${f(y + h)}H${f(x + w - r)}Q${f(x + w)} ${f(y + h)} ${f(x + w)} ${f(y + h - r)}V${f(y + r)}Q${f(x + w)} ${f(y)} ${f(x + w - r)} ${f(y)}H${f(b)}`; return `<path d="${out}Z" fill="${g.fill(c)}"/>` + g.L(out) + H.flap(g, [[b, y], [a, y], [a + 2, y - th], [b - 2, y - th]], 'glue') + dash(g, `M${f(a)} ${f(y)}H${f(b)}`); };
const ladybug = (g, x, y, s = 1) => g.P(ell(x, y, 13 * s, 11 * s), 'red') + g.L(`M${f(x)} ${f(y - 11 * s)}V${f(y + 11 * s)}`, .6) + g.P(circ(x, y - 12 * s, 5.5 * s), 'ink', 0) + [[-6, -3], [6, -3], [-6, 5], [6, 5]].map(([a, b]) => g.dot(x + a * s, y + b * s, 1.8 * s)).join('') + `<circle cx="${f(x - 2 * s)}" cy="${f(y - 13 * s)}" r="${f(s)}" fill="#fff"/><circle cx="${f(x + 2 * s)}" cy="${f(y - 13 * s)}" r="${f(s)}" fill="#fff"/>`;
const bee = (g, x, y, s = 1) => g.P(ell(x, y, 12 * s, 9 * s), 'yellow') + g.L(`M${f(x - 4 * s)} ${f(y - 8.5 * s)}V${f(y + 8.5 * s)}M${f(x + 3 * s)} ${f(y - 9 * s)}V${f(y + 9 * s)}`, 1.6 * s) + g.P(ell(x - 2 * s, y - 12 * s, 7 * s, 5 * s), 'white', .6) + g.P(ell(x + 5 * s, y - 12 * s, 7 * s, 5 * s), 'white', .6) + g.dot(x - 8 * s, y - 1 * s, s);
const sakura = (g, x, y, r, c) => { let t = ''; for (let k = 0; k < 5; k++) { const ang = k * 72; t += `<g transform="rotate(${ang} ${f(x)} ${f(y)})">` + g.P(`M${f(x)} ${f(y)}C${f(x - r * .55)} ${f(y - r * .35)} ${f(x - r * .45)} ${f(y - r)} ${f(x - r * .12)} ${f(y - r)}L${f(x)} ${f(y - r * .82)}L${f(x + r * .12)} ${f(y - r)}C${f(x + r * .45)} ${f(y - r)} ${f(x + r * .55)} ${f(y - r * .35)} ${f(x)} ${f(y)}Z`, c, .7) + '</g>'; } return t + g.P(circ(x, y, r * .2), 'gold', .5); };
const sunS = (g, x, y, r) => { let s = ''; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += g.L(`M${f(x + (r + 2.5) * Math.cos(a))} ${f(y + (r + 2.5) * Math.sin(a))}L${f(x + (r + 6) * Math.cos(a))} ${f(y + (r + 6) * Math.sin(a))}`, .8, 'orange'); } return s + g.P(circ(x, y, r), 'gold') + g.face(x, y, r / 10); };
const hole = (g, x, y, r = 2.2) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fff" stroke="${INK}" stroke-width=".5" stroke-dasharray="1 .8"/>`;
const pin = (g, x, y) => g.P(circ(x, y, 2.6), 'white', .6) + g.L(`M${f(x - 1.4)} ${f(y)}H${f(x + 1.4)}M${f(x)} ${f(y - 1.4)}V${f(y + 1.4)}`, .5);

/* ───────── 4월 쑥쑥 새싹 화분 카드 ───────── */
// 화분: cx 가운데, y 테 위, w 너비, h 전체 높이
const pot = (g, cx, y, w, h, c = 'peach', c2 = 'clay', rh = h * .17) => {
  const bw = w * .9, bb = w * .66;
  return g.P(rpoly([[cx - bw / 2, y + rh - 2], [cx + bw / 2, y + rh - 2], [cx + bb / 2, y + h], [cx - bb / 2, y + h]], [3, 3, 10, 10]), c) + g.P(rect(cx - w / 2, y, w, rh, 5), c2);
};
const sprout = (g, x, y, s = 1, face = true, st = 30) => { const t = y - st * s; return g.P(rect(x - 2.6 * s, t, 5.2 * s, (st + 2) * s, 2.4 * s), 'tree2', .7) + g.P(leafD(x, t + 4 * s, 24 * s, 9 * s, -160), 'leaf') + g.P(leafD(x, t + 2 * s, 24 * s, 9 * s, -20), 'leaf') + (face ? g.face(x - 12.5 * s, t - 3 * s, .65 * s, { cheek: false }) + g.face(x + 12.5 * s, t - 5 * s, .65 * s, { cheek: false }) : ''); };
const mound = (g, x, y, w) => { const d = `M${f(x - w / 2)} ${f(y)}Q${f(x - w / 2)} ${f(y - 5)} ${f(x - w / 4)} ${f(y - 6)}H${f(x + w / 4)}Q${f(x + w / 2)} ${f(y - 5)} ${f(x + w / 2)} ${f(y)}`; return `<path d="${d}Z" fill="${g.fill('brown')}"/>` + g.L(d, .7); };
const can = (g, x, y, s = 1) => g.P(rpoly([[x - 11 * s, y - 8 * s], [x + 9 * s, y - 8 * s], [x + 9 * s, y + 10 * s], [x - 11 * s, y + 10 * s]], 3 * s), 'sky') + g.P(`M${f(x + 9 * s)} ${f(y - 2 * s)}L${f(x + 20 * s)} ${f(y - 10 * s)}L${f(x + 21 * s)} ${f(y - 7 * s)}L${f(x + 9 * s)} ${f(y + 3 * s)}Z`, 'sky', .7) + g.L(`M${f(x - 11 * s)} ${f(y - 4 * s)}Q${f(x - 18 * s)} ${f(y + 1 * s)} ${f(x - 11 * s)} ${f(y + 6 * s)}`, .9 * s) + g.face(x - 1 * s, y + 1 * s, .7 * s);
const tree = (g, x, y, s = 1) => g.P(rect(x - 3 * s, y - 6 * s, 6 * s, 18 * s, 2 * s), 'brown', .7) + g.P(circ(x, y - 14 * s, 12 * s), 'tree') + g.P(circ(x - 8 * s, y - 8 * s, 7 * s), 'tree2', .7) + g.P(circ(x + 8 * s, y - 8 * s, 7 * s), 'tree2', .7) + g.face(x, y - 14 * s, .7 * s);
const seed = (g, x, y, s = 1) => g.P(ell(x, y, 5 * s, 3.6 * s), 'tan', .7) + g.face(x, y - .4 * s, .35 * s, { cheek: false });

const P4 = {};
P4[1] = {
  act: '큰 화분 그림에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 화분 그림: 새싹과 화분이 한 조각이라 둘레를 따라 굵은 선이 생겨요
    let m = sprout(g, 78, 166, 2.3, true, 45);
    m += pot(g, 78, 166, 124, 122, 'peach', 'clay', 21);
    m += g.T(78, 182.5, '쑥쑥 자라라', 7.6);
    m += g.face(78, 206, 2.8);
    m += g.P(rect(43, 224, 70, 34, 9), 'cream', 1.05) + g.T(78, 238, '내 이름', 5.6) + g.line(52, 250, 104, .6, INK);
    m += g.P(circ(58, 274, 3.2), 'white', .7) + g.P(circ(98, 274, 3.2), 'white', .7) + g.P(circ(78, 278, 2.6), 'white', .7);
    let o = g.cutl(m);
    o += g.pc(0, 0, flower(g, 174, 76, 17, 'pink') + g.face(174, 76, .65, { cheek: false }));
    o += g.pc(1, 0, H.butterfly(g, 174, 166, 1.6, 'sky', 'lemon'));
    o += g.pc(2, 0, ladybug(g, 174, 254, 1.25));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['새싹이 자라는 큰 화분 그림에 색칠해요.', '화분 그림 둘레 굵은 선을 따라 오려요.', '화분 가운데 칸에 내 이름을 써요.', '꽃, 나비, 무당벌레 조각을 굵은 선대로 오려 그림에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
P4[2] = {
  act: '새싹, 해, 나비를 오려 화분에 붙여요',
  pages: [['', g => {
    // 위: 오려 붙일 큰 조각 세 개
    let o = g.pc(0, 0, sprout(g, 42, 114, 1.2, true, 40));
    o += g.pc(1, 0, sunS(g, 105, 80, 15));
    o += g.pc(2, 0, H.butterfly(g, 166, 84, 2, 'pink', 'lav'));
    // 아래: 화분 그림(점선 자리에 조각을 붙여요)
    let m = pot(g, 105, 128, 166, 162, 'peach', 'clay', 24);
    m += place(g, rect(88, 131, 34, 16, 5)) + tiny(g, 105, 142.4, '새싹');
    m += placeC(g, 60, 176, 17) + tiny(g, 60, 177.4, '해') + placeC(g, 150, 176, 17) + tiny(g, 150, 177.4, '나비');
    m += g.face(105, 176, 2.2);
    m += write(g, 52, 212, '내 이름은', 158, 3.8, 9) + write(g, 54, 238, '심고 싶은 나무', 156, 3.8, 9) + write(g, 56, 264, '새싹에게 한마디', 154, 3.8, 9);
    o += g.cutl(m);
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 글쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['화분 그림과 큰 조각 세 개에 색칠해요.', '화분 그림을 굵은 선을 따라 오려요.', '새싹 조각을 오려 화분 테의 점선 자리에 줄기 아래쪽을 붙여 위로 솟게 해요.', '해와 나비 조각을 오려 화분의 점선 동그라미에 붙여요.', '화분에 내 이름, 심고 싶은 나무, 새싹에게 한마디를 써요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
P4[4] = {
  act: '흙 덮개를 들추고 주머니에 약속 카드를 꽂아요',
  pages: [
    ['화분 판', g => {
      let o = lab(g, 105, 46, '흙 덮개는 맨 위만, 주머니는 세 변만 붙여요');
      o += g.P(rpoly([[12, 52], [198, 52], [198, 294], [12, 294]], 10), 'sky');
      o += sunS(g, 32, 72, 9) + `<g opacity="${g.bw ? 1 : .9}">` + H.cloud(g, 172, 70, 1.3) + '</g>';
      o += place(g, rect(76, 60, 58, 72, 12));
      // 화분 몸통(땅속 단면)
      o += g.P(rect(22, 136, 166, 20, 6), 'clay');
      o += g.P(rpoly([[30, 154], [180, 154], [164, 290], [46, 290]], [3, 3, 10, 10]), 'peach');
      o += g.P(rect(52, 160, 106, 58, 4), 'tan', .6);
      o += g.L('M105 178Q103 184 106 190M105 186Q97 189 93 194M106 187Q114 190 117 195', .8, 'brown');
      o += seed(g, 105, 171, 1.7);
      o += write(g, 60, 204, '씨앗이 하는 말', 150, 3.6, 9);
      o += place(g, rect(65, 228, 80, 54, 5));
      return o;
    }],
    ['덮개와 주머니 조각', g => {
      // 흙 덮개
      let o = topTabCard(g, 12, 58, 110, 62, 'brown', 7);
      [[26, 78], [46, 100], [72, 74], [98, 104], [106, 80], [34, 110], [62, 112], [64, 92], [88, 90]].forEach(([x, y]) => o += g.P(circ(x, y, 1.8), 'tan', .4));
      o += lab(g, 67, 127, '흙 덮개 (땅속 그림 위에 붙여요)', 3.3);
      // 약속 카드
      o += g.P(rect(134, 50, 62, 72, 5), 'lemon') + g.P(rect(155, 50, 20, 6, 2), 'mint', .6);
      o += g.T(165, 66, '나무야, 약속할게', 4.2) + [79, 91, 103].map(y => g.line(140, y, 190, .35)).join('') + g.T(190, 115, '드림', 3.6, { anchor: 'end', font: 'NanumGothic', weight: 700 }) + g.line(150, 116, 176, .35, INK);
      o += lab(g, 165, 129, '약속 카드 (주머니에 꽂아요)', 3.3);
      // 주머니
      o += H.flap(g, [[18, 144], [18, 196], [12, 192], [12, 148]], 'glue') + H.flap(g, [[98, 196], [98, 144], [104, 148], [104, 192]], 'glue') + H.flap(g, [[18, 196], [98, 196], [93, 203], [23, 203]], 'glue');
      o += fillR(g, 18, 144, 80, 52, 'clay') + g.L('M18 144H98', .85) + dash(g, 'M18 144V196H98V144') + g.face(58, 162, 1.4) + g.T(58, 184, '나무 약속', 5);
      o += lab(g, 58, 212, '화분 주머니 (날개 세 개에 풀칠)', 3.3);
      // 겹쳐 붙이는 새싹
      o += g.P(leafD(155, 196, 52, 18, -90), 'tree2');
      o += g.P(leafD(137, 198, 30, 10, -140), 'leaf', .7) + g.P(leafD(173, 198, 30, 10, -40), 'leaf', .7);
      o += g.P(rect(151, 198, 8, 10, 2), 'tree2', .6) + g.face(155, 172, .8, { cheek: false });
      o += lab(g, 155, 216, '새싹 (큰 잎에 작은 잎 두 장)', 3.3);
      // 겹치는 꽃
      o += lab(g, 105, 228, '꽃 세 송이 (큰 것부터 세 겹으로 붙여요)', 3.3);
      [[40, 'pink', 'lpink'], [105, 'lav', 'white'], [170, 'yellow', 'peach']].forEach(([x, c, c2]) => { o += flower(g, x, 250, 15, c, .6) + flower(g, x - 11, 280, 10, c2, .55) + g.P(circ(x + 15, 280, 5), 'gold', .55); });
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['화분 판과 조각에 색칠하고 모양 선을 따라 오려요.', '땅속 칸에 씨앗이 하는 말을 쓰고, 흙 덮개는 맨 위 풀칠 칸만 붙여 들출 수 있게 해요.', '화분 주머니는 양옆과 아래 날개만 풀칠해 붙이고, 위는 열어 두어요.', '나무 약속 카드에 약속을 써서 주머니에 꽂아요.', '큰 잎 위에 작은 잎 두 장을 겹쳐 새싹을 만들어 화분 위 점선 자리에 붙여요.', '꽃 세 송이를 큰 것부터 세 겹으로 겹쳐 붙여 하늘을 꾸며요.'],
    tip: '흙 덮개 아래쪽에는 풀을 바르지 않아야 들출 수 있어요.' }
};
P4[5] = {
  act: '상자 화분을 접어 세우고 새싹을 꽂아요',
  pages: [
    ['상자 화분', g => {
      let o = lab(g, 105, 46, '바깥 굵은 선을 오리고, 점선을 모두 접어 상자 화분을 세워요');
      const X = [29, 69, 109, 149, 189], T = 58, Y0 = 98, Y1 = 192, B = Y1 + 40;
      // 날개(풀칠)
      o += hatchR(21, Y0 + 4, 8, Y1 - Y0 - 8);
      [0, 2, 3].forEach(i => { o += hatchP([[X[i] + 3, Y0], [X[i] + 37, Y0], [X[i] + 33, Y0 - 7], [X[i] + 7, Y0 - 7]]) + hatchP([[X[i] + 3, Y1], [X[i] + 37, Y1], [X[i] + 33, Y1 + 7], [X[i] + 7, Y1 + 7]]); });
      // 면 색
      const H0 = Y1 - Y0;
      o += fillR(g, 29, Y0, 40, H0, 'peach') + fillR(g, 69, Y0, 40, H0, 'clay') + fillR(g, 109, Y0, 40, H0, 'peach') + fillR(g, 149, Y0, 40, H0, 'cream');
      o += fillR(g, 69, T, 40, 40, 'brown') + fillR(g, 69, Y1, 40, 40, 'tan');
      // 바깥선
      const d = `M21 ${Y0 + 4}L29 ${Y0}L32 ${Y0}L36 ${Y0 - 7}L62 ${Y0 - 7}L66 ${Y0}L69 ${Y0}L69 ${T}L109 ${T}L109 ${Y0}L112 ${Y0}L116 ${Y0 - 7}L142 ${Y0 - 7}L146 ${Y0}L152 ${Y0}L156 ${Y0 - 7}L182 ${Y0 - 7}L186 ${Y0}L189 ${Y0}L189 ${Y1}L186 ${Y1}L182 ${Y1 + 7}L156 ${Y1 + 7}L152 ${Y1}L146 ${Y1}L142 ${Y1 + 7}L116 ${Y1 + 7}L112 ${Y1}L109 ${Y1}L109 ${B}L69 ${B}L69 ${Y1}L66 ${Y1}L62 ${Y1 + 7}L36 ${Y1 + 7}L32 ${Y1}L29 ${Y1}L21 ${Y1 - 4}Z`;
      o += g.L(d, .95);
      o += dash(g, `M29 ${Y0}V${Y1}M69 ${Y0}V${Y1}M109 ${Y0}V${Y1}M149 ${Y0}V${Y1}M29 ${Y0}H189M29 ${Y1}H189`);
      // 면 그림
      o += g.face(89, 124, 1.8) + g.P(rect(74, 142, 30, 20, 5), 'cream') + g.T(89, 154.5, '이름', 3.8);
      o += flower(g, 49, 130, 9, 'pink', .55) + g.P(leafD(49, 165, 14, 5, -60), 'leaf', .55) + H.butterfly(g, 129, 132, 1);
      o += g.T(169, 116, '나무야', 4.4) + g.T(169, 125, '고마워', 4.4) + [140, 154, 168, 182].map(y => g.line(153, y, 185, .35)).join('');
      [[78, 70], [100, 66], [82, 90], [101, 88]].forEach(([x, y]) => o += g.P(circ(x, y, 1.6), 'tan', .4));
      o += place(g, `M76 ${T + 20}H102`);
      // 아래: 작은 조각과 물뿌리개
      o += flower(g, 26, 262, 10, 'pink', .6) + flower(g, 54, 262, 10, 'lav', .6) + g.heart(82, 263, 1.7, 'red', .6) + g.star(108, 262, 10, 'gold', .6);
      o += lab(g, 67, 287, '화분 옆에 붙이는 작은 조각', 3.3);
      o += mound(g, 160, 272, 36) + standTab(g, 160, 272, 36, 5) + can(g, 161, 259, 1.05);
      o += lab(g, 160, 294, '물뿌리개 (화분 앞에 세워요)', 3.3);
      return o;
    }],
    ['세우는 새싹', g => {
      let o = lab(g, 105, 46, '아래 날개를 접어 화분 윗면 줄에 세워 붙여요');
      o += sprout(g, 56, 136, 1.75, true, 40) + mound(g, 56, 142, 36) + standTab(g, 56, 142, 36, 6);
      o += tiny(g, 56, 165, '큰 새싹');
      o += g.P(rect(147, 94, 6, 48, 2.4), 'tree2', .7) + g.P(leafD(150, 128, 20, 7, -150), 'leaf', .7) + g.P(leafD(150, 120, 20, 7, -30), 'leaf', .7) + flower(g, 150, 84, 20, 'pink') + g.face(150, 84, .8, { cheek: false }) + mound(g, 150, 142, 30) + standTab(g, 150, 142, 30, 6);
      o += tiny(g, 150, 165, '꽃이 핀 줄기');
      o += spring(g, 14, 176, 86) + spring(g, 110, 176, 86);
      o += lab(g, 105, 197, '용수철 띠 (점선을 번갈아 앞뒤로 접어요)', 3.3);
      o += H.butterfly(g, 34, 228, 1.7, 'sky', 'lemon') + H.butterfly(g, 82, 228, 1.7, 'pink', 'lav') + ladybug(g, 128, 230, 1.05) + bee(g, 172, 232, 1.15);
      o += lab(g, 105, 254, '용수철 끝에 붙이는 친구들', 3.3);
      o += g.P(`M38 262H160V280H38Z`, 'white') + g.P(`M160 262L172 271L160 280Z`, 'tan', .7) + g.T(45, 274.4, '내 화분', 4.2, { anchor: 'start' }) + g.line(68, 275, 154, .35, INK);
      o += lab(g, 105, 293, '이름 팻말 (뾰족한 끝을 흙에 꽂아요)', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '상자 접기', '세우기', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀', '자'],
    steps: ['상자 화분과 조각에 색칠하고 바깥 굵은 선을 따라 오려요.', '뒷면에 나무에게 고마운 마음을 쓰고 앞면에 이름을 써요.', '세로 점선을 접어 네모 통을 만들고, 왼쪽 풀칠 칸을 뒷면 끝에 붙여요.', '바닥과 윗면을 접어 풀칠 날개에 붙여 상자 화분을 만들어요.', '새싹과 꽃 줄기의 세움 날개를 접어 윗면 줄에 세워 붙여요.', '용수철 띠를 접어 나비와 무당벌레 뒤에 붙이고, 이름 팻말과 물뿌리개, 작은 조각으로 꾸며요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 상자가 반듯하게 서요.' }
};
P4[6] = {
  act: '돌림판을 돌리면 씨앗이 나무로 자라요',
  pages: [
    ['카드 판', g => {
      let o = lab(g, 105, 46, '화분 창과 하늘 창문은 선생님이 칼로 내고, 돌림판을 뒤에 대어 할핀으로 꽂아요');
      // 카드 판 (아래 손가락 홈): 할핀 자리(105, 242)에서 돌림판 가장자리가 홈으로 보여요
      o += g.P('M18 52H192Q198 52 198 58V286Q198 292 192 292H115A10 10 0 0 0 95 292H18Q12 292 12 286V58Q12 52 18 52Z', 'lemon');
      o += sunS(g, 34, 74, 9) + H.cloud(g, 170, 72, 1.3);
      o += g.T(105, 80, '씨앗아 쑥쑥 자라라', 7.4);
      // 하늘 창문
      o += g.P(rect(138, 96, 50, 42, 5), 'sky', .6) + g.door(146, 106, 34, 22);
      o += H.butterfly(g, 42, 118, 1.4);
      // 화분
      o += pot(g, 105, 150, 150, 128, 'peach', 'clay', 22);
      o += g.P(rect(82, 188, 46, 40, 6), 'white', .6);
      o += cut(g, rect(85, 191, 40, 34, 5));
      o += pin(g, 105, 242);
      o += g.face(105, 258, 1.4);
      o += can(g, 36, 272, .62);
      return o;
    }],
    ['돌림판과 조각', g => {
      // 창문 뒤 쪽지
      let o = topTabCard(g, 14, 56, 66, 44) + g.T(47, 69, '내가 심고 싶은 나무', 3.6, { font: 'NanumGothic', weight: 800 }) + [80, 92].map(y => g.line(20, y, 74, .35)).join('');
      o += lab(g, 47, 108, '창문 뒤 쪽지 (풀칠 칸만 붙여요)', 3.3);
      // 물뿌리개 실
      o += can(g, 150, 78, 1.5) + hole(g, 141, 72);
      o += lab(g, 152, 108, '물뿌리개 (구멍에 실을 꿰어요)', 3.3);
      // 돌림판
      const cx = 105, cy = 176, R = 54;
      const cols = ['lemon', 'mint', 'lpink', 'sky'];
      for (let k = 0; k < 4; k++) { const a0 = (-135 + k * 90) * Math.PI / 180, a1 = (-45 + k * 90) * Math.PI / 180; o += `<path d="M${cx} ${cy}L${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))}A${R} ${R} 0 0 1 ${f(cx + R * Math.cos(a1))} ${f(cy + R * Math.sin(a1))}Z" fill="${g.fill(cols[k])}"/>`; }
      o += g.P(circ(cx, cy, R), null, 1.5) + g.L(`M${f(cx - R * .707)} ${f(cy - R * .707)}L${f(cx + R * .707)} ${f(cy + R * .707)}M${f(cx + R * .707)} ${f(cy - R * .707)}L${f(cx - R * .707)} ${f(cy + R * .707)}`, .5);
      const st = [['씨앗', (x, y) => g.P(rect(x - 12, y + 2, 24, 8, 3), 'tan', .6) + seed(g, x, y - 2, 1.5)], ['새싹', (x, y) => sprout(g, x, y + 9, .6)], ['꽃', (x, y) => g.P(rect(x - 1.5, y, 3, 11, 1.5), 'tree2', .6) + flower(g, x, y - 3, 8, 'pink', .6)], ['나무', (x, y) => tree(g, x, y + 5, .75)]];
      st.forEach(([t, fn], k) => { o += rot(cx, cy, k * 90, fn(cx, cy - 34) + g.T(cx, cy - 15, t, 3.6, { font: 'NanumGothic', weight: 800 })); });
      o += pin(g, cx, cy);
      o += tiny(g, 105, 240, '돌림판');
      // 겹쳐 붙이는 잎
      o += g.P(leafD(16, 266, 40, 13, 0), 'leaf', .7) + g.P(leafD(85, 266, 40, 13, 0), 'tree', .7) + g.P(leafD(154, 266, 40, 13, 0), 'leaf', .7);
      o += lab(g, 105, 286, '창 둘레를 꾸미는 잎', 3.3);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '돌림판', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '털실·단추·리본 같은 재료', '칼(선생님)'],
    steps: ['카드 판, 돌림판, 조각에 색칠하고 굵은 선을 따라 오려요. 카드 아래 손가락 홈도 오려요.', '화분 가운데 창과 하늘 창문의 세 변은 선생님이 칼로 잘라 주어요.', '돌림판을 카드 뒤에 대고, 할핀 구멍에 할핀을 꽂아 돌아가게 해요.', '손가락 홈으로 돌림판을 돌려 씨앗, 새싹, 꽃, 나무가 창에 보이는지 확인해요.', '창문 뒤 쪽지에 내가 심고 싶은 나무를 써서 하늘 창문 뒤에 붙여요.', '물뿌리개 구멍에 털실을 꿰어 매달고, 리본과 단추, 잎으로 꾸며요.'],
    tip: '할핀은 너무 꽉 벌리지 않아야 돌림판이 부드럽게 돌아가요.' }
};
M.m4.gx = P4;

/* ───────── 4월 봄꽃 머리띠 세트 ───────── */
const B4 = {};
const tulipS = (g, x, y, s, c) => H.tulip(g, x, y, s, c);
// 잎 모양 들추는 덮개(위에 풀칠 칸)
const leafFlap = (g, x, y, w, h, c = 'leaf', tw = 18) => { const t = y + 5, a = x - tw / 2, b = x + tw / 2; const out = `M${f(a)} ${f(t)}H${f(x - w / 2)}Q${f(x - w / 2 - 2)} ${f(t + h * .55)} ${f(x)} ${f(t + h)}Q${f(x + w / 2 + 2)} ${f(t + h * .55)} ${f(x + w / 2)} ${f(t)}H${f(b)}`; return `<path d="${out}Z" fill="${g.fill(c)}"/>` + g.L(out) + H.flap(g, [[b, t], [a, t], [a + 2, y], [b - 2, y]], 'glue') + dash(g, `M${f(a)} ${f(t)}H${f(b)}`) + g.L(`M${f(x)} ${f(t + 2)}V${f(t + h - 5)}`, .45); };
B4[1] = {
  act: '큰 꽃밭 띠에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 앞 띠: 꽃과 띠가 한 조각(꽃 둘레를 따라 오려요)
    let m = g.P(rect(14, 80, 182, 60, 7), 'leaf', 1.05);
    [[33, 'pink'], [69, 'yellow'], [105, 'lpink'], [141, 'lav'], [177, 'red']].forEach(([x, c]) => { m += flower(g, x, 76, 16, c) + g.face(x, 76, .7, { cheek: false }); });
    m += g.T(105, 128, '봄이 왔어요', 9);
    let o = g.cutl(m);
    o += lab(g, 105, 151, '앞 띠');
    // 뒤 띠: 둥근 띠 모양 그대로 오려요
    o += g.P(rect(14, 160, 182, 38, 7), 'mint', 1.2);
    o += g.glue(rect(176, 163, 17, 32, 2));
    o += g.T(24, 184, '내 이름', 6, { anchor: 'start' }) + g.line(56, 186, 168, .6, INK);
    o += lab(g, 105, 209, '뒤 띠 (빗금 칸에 앞 띠 끝을 붙여요)');
    o += g.pc(0, 0, H.butterfly(g, 38, 250, 2.2, 'sky', 'lemon'));
    o += g.pc(1, 0, bee(g, 105, 256, 1.9));
    o += g.pc(2, 0, ladybug(g, 172, 256, 1.75));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기', '머리띠 잇기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['꽃밭 띠와 뒤 띠, 꾸미기 조각에 색칠해요.', '뒤 띠에 내 이름을 써요.', '두 띠를 굵은 선을 따라 오려요.', '뒤 띠 빗금 칸에 앞 띠 끝을 붙이고, 머리 둘레에 맞춰 나머지 끝을 붙여요.', '나비, 벌, 무당벌레 조각을 굵은 선대로 오려 머리띠에 붙여요.'],
    tip: '머리 둘레에 맞춰 끝을 붙일 때는 선생님이나 짝이 잡아 주면 쉬워요.' }
};
B4[2] = {
  act: '큰 꽃 조각을 따로 오려 머리띠 점선 자리에 붙여요',
  pages: [['', g => {
    // 앞 띠(둥근 띠 모양 그대로 오려요)
    let o = g.P(rect(14, 46, 182, 40, 7), 'leaf', 1.2);
    [[48, '꽃'], [105, '나비'], [162, '튤립']].forEach(([x, t]) => o += place(g, rect(x - 17, 51, 34, 30, 7)) + tiny(g, x, 67.4, t));
    o += g.P(leafD(18, 66, 10, 3.5, 0), 'tree', .5) + g.P(leafD(192, 66, 10, 3.5, 180), 'tree', .5) + g.P(leafD(66, 66, 10, 3.5, 0), 'tree', .5) + g.P(leafD(144, 66, 10, 3.5, 180), 'tree', .5);
    o += lab(g, 105, 96, '앞 띠');
    // 뒤 띠
    o += g.P(rect(14, 104, 182, 40, 7), 'mint', 1.2);
    o += write(g, 24, 116, '내 이름은', 94, 3.8, 11) + write(g, 102, 116, '좋아하는 봄꽃', 170, 3.8, 11);
    o += g.glue(rect(176, 107, 17, 34, 2));
    o += lab(g, 105, 154, '뒤 띠 (빗금 칸에 앞 띠 끝을 붙여요)');
    // 큰 조각
    o += g.pc(0, 0, flower(g, 40, 196, 24, 'pink') + g.face(40, 196, 1, { cheek: false }));
    o += g.pc(1, 0, H.butterfly(g, 105, 200, 2.3, 'sky', 'lemon'));
    o += g.pc(2, 0, H.tulip(g, 168, 184, 2.15, 'red'));
    // 작은 잎
    [[34, 'leaf'], [81, 'tree'], [128, 'leaf'], [175, 'tree']].forEach(([x, c], i) => o += g.pc(3 + (i % 3), 0, g.P(leafD(x - 17, 268, 34, 11, 0), c, 1) + g.face(x, 268, .6, { cheek: false })));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 글쓰기', '머리띠 잇기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['머리띠와 큰 조각에 색칠해요.', '뒤 띠에 내 이름과 좋아하는 봄꽃을 써요.', '앞 띠와 뒤 띠를 굵은 선을 따라 오려요.', '꽃, 나비, 튤립 조각을 굵은 선 따라 오려 앞 띠 점선 자리에 붙여요.', '작은 잎 조각을 오려 빈 곳에 붙이고, 뒤 띠 빗금 칸으로 두 띠를 이어 머리에 맞춰 붙여요.'],
    tip: '큰 조각은 아래쪽 절반만 띠에 붙이면 위로 쏙 올라와 보여요.' }
};
// 4학년: 잎 왕관 + 들추는 잎 덮개 + 겹쳐 붙이는 꽃
const crown = (g, y0, c) => { const pts = [[18, y0 + 30], [18, y0 + 26]]; [35, 70, 105, 140, 175].forEach((x, i) => { pts.push([x, y0 - 4], [x + 17.5, y0 + 24]); }); pts.pop(); pts.push([192, y0 + 26], [192, y0 + 56], [18, y0 + 56]); return g.P(rpoly(pts, [2, 2, 3, 6, 3, 6, 3, 6, 3, 6, 3, 2, 3, 3].map((r, i) => i === 0 ? 0 : r)), c); };
B4[4] = {
  act: '잎 덮개를 들추고 꽃을 겹쳐 붙이는 잎 왕관이에요',
  pages: [
    ['잎 왕관과 덮개', g => {
      const Y = 54;
      let o = crown(g, Y, 'leaf');
      [35, 105, 175].forEach(x => o += placeC(g, x, Y + 27, 11));
      [70, 140].forEach(x => o += place(g, rect(x - 11, Y + 26, 22, 6)) + g.line(x - 14, Y + 41, x + 14, .4, INK));
      o += g.T(105, Y + 52, '봄이 왔어요', 5.4);
      o += lab(g, 105, Y + 64, '잎 왕관 (점선 동그라미에 꽃, 점선 네모 아래 줄에 봄 낱말)', 3.3);
      o += g.P(rect(18, 128, 174, 28, 6), 'mint') + g.glue(rect(176, 130, 14, 24, 2));
      o += lab(g, 105, 165, '뒤 띠 (빗금 칸에 왕관 끝을 붙여요)', 3.3);
      // 잎 덮개 두 장
      o += leafFlap(g, 36, 176, 36, 34, 'tree') + leafFlap(g, 86, 176, 36, 34, 'tree');
      o += lab(g, 61, 228, '들추는 잎 덮개 (봄 낱말 위에)', 3.3);
      // 나비 날개 (가운데 풀칠 띠)
      const bx = 154, by = 202;
      o += g.P(ell(bx - 18, by - 6, 16, 17), 'pink') + g.P(ell(bx + 18, by - 6, 16, 17), 'pink') + g.P(ell(bx - 15, by + 17, 12, 9), 'lav') + g.P(ell(bx + 15, by + 17, 12, 9), 'lav');
      o += `<path d="M${bx - 7} ${by - 22}H${bx + 7}V${by + 22}H${bx - 7}Z" fill="${g.fill('white')}"/>` + hatchR(bx - 7, by - 22, 14, 44) + g.L(`M${bx - 7} ${by - 22}H${bx + 7}M${bx - 7} ${by + 22}H${bx + 7}`, .9) + dash(g, `M${bx - 7} ${by - 22}V${by + 22}M${bx + 7} ${by - 22}V${by + 22}`);
      o += lab(g, bx, 236, '나비 날개 (가운데에 몸통을 붙여요)', 3.3);
      // 작은 잎과 몸통
      o += g.P(leafD(16, 262, 40, 9, 0), 'tree', .7) + g.P(leafD(66, 262, 40, 9, 0), 'leaf', .7);
      o += lab(g, 61, 282, '작은 잎 조각', 3.3);
      o += g.P(rect(150, 252, 8, 34, 4), 'brown', .7) + g.L('M152 252Q147 244 141 244M156 252Q161 244 167 244', .6);
      o += tiny(g, 154, 294, '몸통');
      return o;
    }],
    ['겹쳐 붙이는 꽃', g => {
      let o = lab(g, 105, 46, '같은 줄 조각을 큰 것부터 겹쳐 붙여 도톰한 꽃을 만들어요');
      const set = (x0, y, t, big, mid, small) => big(x0, y) + mid(x0 + 44, y) + small(x0 + 74, y) + lab(g, x0 + 34, y + 30, t, 3.3);
      const ctr = c => (x, y) => g.P(circ(x, y, 7.5), c) + g.face(x, y, .6, { cheek: false });
      o += set(33, 78, '1. 벚꽃 (세 겹)', (x, y) => sakura(g, x, y, 21, 'lpink'), (x, y) => sakura(g, x, y, 14, 'pink'), ctr('gold'));
      o += set(33, 142, '2. 제비꽃 (세 겹)', (x, y) => flower(g, x, y, 19, 'lav'), (x, y) => flower(g, x, y, 13, 'white'), ctr('gold'));
      o += set(33, 206, '3. 해바라기 (세 겹)', (x, y) => flower(g, x, y, 19, 'yellow'), (x, y) => flower(g, x, y, 13, 'orange'), ctr('brown'));
      // 튤립(두 겹)과 친구들
      o += H.tulip(g, 140, 76, 1.6, 'red') + H.tulip(g, 178, 80, 1.15, 'pink') + H.tulip(g, 140, 152, 1.6, 'purple') + H.tulip(g, 178, 156, 1.15, 'lav');
      o += lab(g, 158, 204, '튤립 (두 겹)', 3.3);
      o += ladybug(g, 136, 230, 1.05) + bee(g, 180, 232, 1.1);
      o += H.butterfly(g, 158, 268, 1.4, 'lemon', 'mint');
      o += lab(g, 158, 293, '꽃에 앉히는 친구들', 3.3);
      [[14, 258], [62, 258], [14, 276], [62, 276]].forEach(([x, y], i) => o += g.P(leafD(x, y, 38, 8, 0), i % 3 ? 'tree' : 'leaf', .7));
      o += lab(g, 58, 293, '가장자리를 꾸미는 잎', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '겹쳐 붙이기', '머리띠 잇기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['잎 왕관, 뒤 띠, 조각에 색칠하고 모양 선을 따라 오려요.', '왕관의 봄 낱말 줄에 봄에 떠오르는 낱말을 써요.', '잎 덮개는 위 풀칠 칸만 붙여 봄 낱말을 덮고, 들출 수 있게 해요.', '벚꽃, 제비꽃, 해바라기를 큰 것부터 세 겹으로 겹쳐 점선 동그라미에 붙여요.', '나비는 날개 가운데만 붙이고 몸통을 올려 날개가 들리게 해요.', '튤립과 친구들, 잎으로 꾸미고 뒤 띠를 이어 머리에 맞춰 붙여요.'],
    tip: '겹칠 때 풀을 가운데에만 바르면 꽃잎이 살짝 들려 더 예뻐요.' }
};
// 5학년: 세우는 잎 띠 + 고깔 입체 꽃 + 용수철 나비
B4[5] = {
  act: '잎을 세우고 입체 꽃과 용수철 나비를 붙여요',
  pages: [
    ['세우는 잎 띠', g => {
      let o = lab(g, 105, 46, '잎은 앞으로 접어 세우고, 동그라미에는 입체 꽃, 네모에는 용수철을 붙여요');
      // 잎이 달린 앞 띠
      const Y = 92;
      o += g.P(rect(18, Y, 174, 36, 4), 'mint');
      [34, 62, 90, 118, 146, 174].forEach((x, i) => o += g.P(`M${x - 7} ${Y + .6}C${x - 9} ${Y - 14} ${x - 5} ${Y - 26} ${x} ${Y - 31}C${x + 5} ${Y - 26} ${x + 9} ${Y - 14} ${x + 7} ${Y + .6}Z`, i % 2 ? 'tree' : 'leaf') + `<path d="M${x - 6.6} ${Y + .3}H${x + 6.6}" stroke="${g.fill(i % 2 ? 'tree' : 'leaf')}" stroke-width="1.4"/>` + dash(g, `M${x - 7.4} ${Y}H${x + 7.4}`) + g.L(`M${x} ${Y - 4}V${Y - 24}`, .4));
      [48, 105, 162].forEach(x => o += placeC(g, x, Y + 18, 12));
      [76, 134].forEach(x => o += place(g, rect(x - 8, Y + 12, 16, 12)));
      o += lab(g, 105, Y + 45, '앞 띠 (잎 여섯 장)', 3.3);
      o += g.P(rect(18, 148, 174, 30, 6), 'lemon') + g.glue(rect(176, 151, 14, 24, 2));
      o += lab(g, 105, 187, '뒤 띠 (빗금 칸에 앞 띠 끝을 붙여요)', 3.3);
      o += spring(g, 16, 198, 86, 'lemon') + spring(g, 108, 198, 86, 'lemon');
      o += lab(g, 105, 219, '용수철 띠 (점선을 번갈아 앞뒤로 접어요)', 3.3);
      o += H.butterfly(g, 36, 256, 2.1, 'sky', 'lemon') + H.butterfly(g, 90, 256, 2.1, 'pink', 'lav') + bee(g, 140, 260, 1.45) + ladybug(g, 180, 260, 1.15);
      o += lab(g, 105, 293, '용수철 끝에 붙이는 친구들', 3.3);
      return o;
    }],
    ['입체 꽃 조각', g => {
      let o = lab(g, 105, 46, '꽃잎 사이 굵은 선을 가운데까지 자르고, 빗금 꽃잎을 옆 꽃잎 밑에 겹쳐 붙여요');
      const cone = (x, y, r, c) => {
        let t = flower(g, x, y, r, c);
        const a = -Math.PI / 2 + Math.PI / 5;
        t += cut(g, `M${f(x + r * .815 * Math.cos(a))} ${f(y + r * .815 * Math.sin(a))}L${f(x + r * .44 * Math.cos(a))} ${f(y + r * .44 * Math.sin(a))}`);
        const b = -Math.PI / 2 + 2 * Math.PI / 5;
        t += `<circle cx="${f(x + r * .62 * Math.cos(b))}" cy="${f(y + r * .62 * Math.sin(b))}" r="${f(r * .3)}" fill="url(#hatch)" stroke="${INK}" stroke-width=".5"/>`;
        return t + g.face(x, y, r / 24, { cheek: false });
      };
      o += cone(40, 86, 27, 'pink') + cone(105, 86, 27, 'yellow') + cone(170, 86, 27, 'lav');
      o += lab(g, 105, 123, '고깔 꽃 세 송이', 3.3);
      [[40, 'gold'], [105, 'orange'], [170, 'gold']].forEach(([x, c]) => o += g.P(circ(x, 140, 8.5), c) + g.face(x, 140, .65, { cheek: false }));
      o += lab(g, 105, 159, '가운데 동그라미 (고깔 꽃 안쪽에 붙여요)', 3.3);
      [36, 82, 128, 174].forEach((x, i) => o += g.P(leafD(x - 21, 182, 42, 13, 0), i % 2 ? 'tree' : 'leaf') + dash(g, `M${x - 19} 182H${x + 19}`));
      o += lab(g, 105, 202, '입체 잎 (가운데 점선을 골짜기로 접어요)', 3.3);
      [[40, 'red'], [105, 'pink'], [170, 'purple']].forEach(([x, c]) => o += baseBand(g, x, 272, 22, 'leaf') + standTab(g, x, 272, 22, 4.5) + H.tulip(g, x, 238, 1.45, c));
      o += lab(g, 105, 294, '세움 튤립 (아래 날개를 접어 띠 윗선에 세워요)', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '세우기', '고깔 입체 꽃', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['앞 띠, 뒤 띠, 조각에 색칠하고 모양 선을 따라 오려요.', '잎 여섯 장을 아랫줄 점선에서 앞으로 접어 세워요.', '입체 꽃은 굵은 선을 가운데까지 자르고, 빗금 꽃잎을 옆 꽃잎 밑에 겹쳐 붙여 고깔 꽃을 만들어요.', '고깔 꽃 안쪽에 가운데 동그라미를 붙이고, 띠의 점선 동그라미에 붙여요.', '용수철 띠를 번갈아 접어 점선 네모에 붙이고, 끝에 나비와 벌을 붙여요.', '입체 잎과 세움 튤립을 붙이고, 뒤 띠를 이어 머리에 맞춰 붙여요.'],
    tip: '고깔 꽃은 빗금 꽃잎을 많이 겹칠수록 더 뾰족하게 솟아요.' }
};
// 6학년: 바람개비 꽃(할핀) + 칼집 창문 + 길이 맞추는 칼집 + 모루 나비
const pinwheel = (g, x, y, a) => {
  const h = a / 2; let o = '';
  const cs = ['pink', 'lemon', 'sky', 'mint'];
  [[[x - h, y - h], [x + h, y - h]], [[x + h, y - h], [x + h, y + h]], [[x + h, y + h], [x - h, y + h]], [[x - h, y + h], [x - h, y - h]]].forEach(([p, q], i) => o += `<path d="M${f(x)} ${f(y)}L${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}Z" fill="${g.fill(cs[i])}"/>`);
  o += g.P(rect(x - h, y - h, a, a, 1.5), null, 1.05);
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => o += cut(g, `M${f(x + sx * h)} ${f(y + sy * h)}L${f(x + sx * h * .28)} ${f(y + sy * h * .28)}`));
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], i) => { const px = i % 2 ? x + sx * h * .82 : x + sx * h * .55, py = i % 2 ? y + sy * h * .55 : y + sy * h * .82; o += g.P(circ(px, py, 1.6), 'white', .5); });
  return o + pin(g, x, y);
};
B4[6] = {
  act: '바람개비 꽃이 도는 길이 맞춤 머리띠예요',
  pages: [
    ['머리띠와 바람개비', g => {
      let o = lab(g, 105, 46, '창문 두 곳과 길이 맞춤 칼집 세 줄은 선생님이 칼로 내요');
      // 앞 띠 (왼쪽 끝에 길이 맞춤 칼집)
      o += g.P('M14 70Q14 54 30 54H180Q196 54 196 70V104H14Z', 'leaf');
      o += g.L('M22 62V98M28 62V98M34 62V98', 1.5);
      o += g.P(rect(44, 60, 40, 40, 4), 'lemon', .6) + g.door(49, 66, 30, 28, '열어요');
      o += g.P(circ(117, 80, 13), 'white', .6) + pin(g, 117, 80);
      o += g.P(rect(150, 60, 40, 40, 4), 'lemon', .6) + g.door(155, 66, 30, 28, '열어요');
      o += lab(g, 105, 114, '앞 띠 (동그라미에 바람개비를 할핀으로 꽂아요)', 3.3);
      // 뒤 띠 (왼쪽 풀칠, 오른쪽 끼우는 끝)
      o += g.P('M14 124H168L176 119H196V155H176L168 150H14Z', 'mint');
      o += g.glue(rect(16, 126, 14, 22, 2));
      o += lab(g, 105, 166, '뒤 띠 (빗금 칸에 앞 띠 끝을 붙이고, 오른쪽 끝은 칼집에 끼워요)', 3.3);
      // 바람개비
      o += pinwheel(g, 64, 230, 96);
      o += lab(g, 64, 292, '바람개비 (점 네 개를 가운데로 모아요)', 3.3);
      // 가운데 꽃과 창문 뒤 쪽지
      o += flower(g, 161, 198, 17, 'pink') + g.face(161, 198, .75, { cheek: false });
      o += lab(g, 161, 226, '바람개비 가운데 꽃', 3.3);
      [[124, '봄에 할 일'], [162, '한마디']].forEach(([x, t]) => o += topTabCard(g, x, 246, 36, 36) + g.T(x + 18, 256, t, 3.6, { font: 'NanumGothic', weight: 800 }) + g.line(x + 4, 267, x + 32, .35) + g.line(x + 4, 276, x + 32, .35));
      o += lab(g, 161, 292, '창문 뒤 쪽지', 3.3);
      return o;
    }],
    ['띠에 붙이는 조각', g => {
      let o = lab(g, 105, 46, '조각을 오려 띠에 붙이고, 모루로 나비 더듬이를 달아요');
      o += H.tulip(g, 34, 78, 2.2, 'red') + H.tulip(g, 84, 78, 2.2, 'purple') + ladybug(g, 158, 96, 1.7);
      o += lab(g, 59, 140, '튤립', 3.3) + lab(g, 158, 140, '무당벌레', 3.3);
      o += sakura(g, 58, 180, 28, 'lpink') + flower(g, 152, 180, 26, 'yellow') + g.face(152, 180, 1, { cheek: false });
      o += lab(g, 58, 218, '벚꽃', 3.3) + lab(g, 152, 218, '꽃', 3.3);
      o += H.butterfly(g, 60, 258, 2.2, 'sky', 'lemon') + H.butterfly(g, 150, 258, 2.2, 'pink', 'lav');
      o += lab(g, 105, 293, '모루 나비 (모루로 더듬이를 달아요)', 3.3);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '바람개비', '칼집 창문', '길이 맞춤', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '모루·리본 같은 재료', '칼(선생님)'],
    steps: ['앞 띠, 뒤 띠, 바람개비, 조각에 색칠하고 굵은 선을 따라 오려요.', '앞 띠의 창문 두 곳과 왼쪽 칼집 세 줄은 선생님이 칼로 잘라 주어요.', '창문 뒤 쪽지에 봄에 할 일과 친구에게 한마디를 써서 창문 뒤에 붙여요.', '바람개비는 굵은 선을 자르고 점 있는 귀퉁이 네 개를 가운데로 모아 할핀으로 앞 띠 동그라미에 꽂고, 할핀 머리 위에 가운데 꽃을 붙여요.', '모루로 나비 더듬이를 달고, 튤립과 꽃, 나비 조각을 띠에 붙인 뒤 리본을 묶어요.', '뒤 띠 빗금 칸에 앞 띠 오른쪽 끝을 붙이고, 뒤 띠 끝을 내 머리에 맞는 칼집에 끼워요.'],
    tip: '바람개비에 입으로 바람을 불면 머리띠 위에서 빙글빙글 돌아요.' }
};
S.s4.gx = B4;

/* ───────── 5월 고마운 마음 카네이션 카드 ───────── */
const fan = (g, cx, yy, s, R, rr, c) => { const pts = []; const n = 11; for (let i = 0; i <= n; i++) { const a = Math.PI * (1.08 + .84 * i / n), q = i % 2 ? rr : R; pts.push([cx + q * s * Math.cos(a), yy + q * s * Math.sin(a)]); } pts.push([cx + 7 * s, yy + 7 * s], [cx - 7 * s, yy + 7 * s]); return g.P(rpoly(pts, 1.4 * s), c); };
const calyx = (g, cx, cy, s) => g.P(rpoly([[cx - 9 * s, cy + 9 * s], [cx + 9 * s, cy + 9 * s], [cx + 5 * s, cy + 20 * s], [cx - 5 * s, cy + 20 * s]], 3 * s), 'tree') + g.L(`M${f(cx - 4 * s)} ${f(cy + 10 * s)}L${f(cx - 2.5 * s)} ${f(cy + 15 * s)}M${f(cx + 4 * s)} ${f(cy + 10 * s)}L${f(cx + 2.5 * s)} ${f(cy + 15 * s)}`, .5 * s);
const stemL = (g, x, y1, y2, w = 1.4) => g.L(`M${f(x)} ${f(y1)}C${f(x - 2)} ${f((y1 * 2 + y2) / 3)} ${f(x + 2)} ${f((y1 + y2 * 2) / 3)} ${f(x)} ${f(y2)}`, w + 1.1) + g.L(`M${f(x)} ${f(y1)}C${f(x - 2)} ${f((y1 * 2 + y2) / 3)} ${f(x + 2)} ${f((y1 + y2 * 2) / 3)} ${f(x)} ${f(y2)}`, w, 'tree2');
const bow = (g, x, y, s = 1, c = 'red') => g.P(`M${f(x)} ${f(y)}L${f(x - 14 * s)} ${f(y - 8 * s)}Q${f(x - 17 * s)} ${f(y)} ${f(x - 14 * s)} ${f(y + 8 * s)}Z`, c) + g.P(`M${f(x)} ${f(y)}L${f(x + 14 * s)} ${f(y - 8 * s)}Q${f(x + 17 * s)} ${f(y)} ${f(x + 14 * s)} ${f(y + 8 * s)}Z`, c) + g.P(`M${f(x - 3 * s)} ${f(y + 2 * s)}L${f(x - 8 * s)} ${f(y + 15 * s)}L${f(x - 3 * s)} ${f(y + 13 * s)}Z`, c, .6) + g.P(`M${f(x + 3 * s)} ${f(y + 2 * s)}L${f(x + 8 * s)} ${f(y + 15 * s)}L${f(x + 3 * s)} ${f(y + 13 * s)}Z`, c, .6) + g.P(circ(x, y, 3.4 * s), c);
const bouquet = (g, x, y, s = 1) => {
  let o = '';
  o += stemL(g, x - 10 * s, y + 4 * s, y + 40 * s, 1.1) + stemL(g, x + 10 * s, y + 4 * s, y + 40 * s, 1.1) + stemL(g, x, y - 6 * s, y + 40 * s, 1.1);
  o += carnation(g, x - 15 * s, y + 2 * s, .62 * s, 'pink', 'lpink') + carnation(g, x + 15 * s, y + 2 * s, .62 * s, 'red', 'peach') + carnation(g, x, y - 10 * s, .7 * s, 'red', 'pink');
  o += g.P(`M${f(x - 22 * s)} ${f(y + 18 * s)}L${f(x + 22 * s)} ${f(y + 18 * s)}L${f(x + 6 * s)} ${f(y + 52 * s)}L${f(x - 6 * s)} ${f(y + 52 * s)}Z`, 'lav');
  o += g.L(`M${f(x - 12 * s)} ${f(y + 22 * s)}L${f(x - 3 * s)} ${f(y + 48 * s)}M${f(x + 12 * s)} ${f(y + 22 * s)}L${f(x + 3 * s)} ${f(y + 48 * s)}`, .45);
  return o + bow(g, x, y + 32 * s, .7 * s, 'red');
};
const C5 = {};
C5[1] = {
  act: '큰 카네이션에 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 카네이션 그림: 꽃, 줄기, 이름 띠가 한 조각
    let m = stemL(g, 80, 168, 238, 2.6);
    m += g.P(leafD(80, 214, 36, 10, 200), 'leaf') + g.P(leafD(80, 202, 34, 10, -20), 'leaf');
    m += carnation(g, 80, 112, 2.6);
    m += g.P(rect(20, 232, 120, 58, 12), 'cream', 1.05);
    m += g.T(80, 256, '감사합니다', 11, { fill: 'red', stroke: true, sw: 1, bwFill: '#fff' });
    m += g.line(40, 278, 104, .6, INK) + g.T(108, 278, '올림', 5.6, { anchor: 'start' });
    let o = g.cutl(m);
    // 꾸미기 조각 (하트·별은 제 모양 굵은 선대로 오려요)
    o += g.heart(174, 76, 2.7, 'red', 1.2) + g.face(174, 73, .7, { cheek: false });
    o += g.star(174, 166, 17, 'gold', 1.2) + g.face(174, 168, .8);
    o += g.pc(2, 0, carnation(g, 174, 252, .68, 'pink', 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 카네이션 그림에 색칠해요.', '카네이션 그림 둘레 굵은 선을 따라 오려요.', '아래 줄에 내 이름을 써서 누가 드리는지 알려요.', '하트, 별, 작은 카네이션 조각을 굵은 선대로 오려 그림에 붙여요.'],
    tip: '1학년은 그림 둘레의 둥근 굵은 선만 따라 오리면 돼요.' }
};
C5[2] = {
  act: '카네이션과 리본을 오려 꽃바구니에 붙여요',
  pages: [['', g => {
    // 위: 오려 붙일 큰 조각
    let o = g.pc(0, 0, carnation(g, 36, 76, 1.15, 'red', 'pink'));
    o += g.pc(1, 0, carnation(g, 100, 76, 1.15, 'pink', 'lpink'));
    o += g.pc(2, 0, bow(g, 166, 70, 1.45, 'red'));
    // 하트·별 스티커는 제 모양 굵은 선대로 오려요
    o += g.heart(26, 130, 1.9, 'pink', 1.2) + g.star(184, 128, 10, 'gold', 1.2);
    // 아래: 꽃바구니 그림(줄기 끝에 카네이션, 점선 자리에 리본을 붙여요)
    let m = stemL(g, 70, 120, 160, 1.8) + stemL(g, 140, 120, 160, 1.8);
    m += g.P(leafD(70, 146, 18, 6, 200), 'leaf', .8) + g.P(leafD(140, 146, 18, 6, -20), 'leaf', .8);
    m += g.P(rpoly([[16, 156], [194, 156], [180, 292], [30, 292]], [6, 6, 14, 14]), 'tan');
    [176, 196, 216, 236, 256, 276].forEach(y => { const k = 14 * (y - 156) / 136; m += g.L(`M${f(16 + k + 4)} ${y}H${f(194 - k - 4)}`, .4, 'brown'); });
    m += place(g, rect(82, 160, 46, 22, 6)) + tiny(g, 105, 174.4, '리본');
    m += g.P(rect(40, 192, 130, 88, 7), 'cream');
    m += write(g, 50, 206, '사랑하는', 140, 3.8, 10) + g.T(162, 206, '께', 3.8, { anchor: 'end', font: 'NanumGothic', weight: 700 });
    m += write(g, 50, 232, '고맙습니다', 160, 3.8, 10) + write(g, 50, 258, '드리는 사람', 160, 3.8, 10);
    o += g.cutl(m);
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 편지'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['꽃바구니 그림과 조각에 색칠해요.', '꽃바구니 그림을 굵은 선을 따라 오려요.', '카네이션 두 송이를 굵은 선 따라 오려 줄기 끝에 붙여요.', '리본 조각을 오려 바구니 위 점선 자리에 붙이고, 하트와 별로 꾸며요.', '바구니 칸에 받는 분과 고마운 마음, 내 이름을 써요.'],
    tip: '카네이션 조각을 줄기 끝에 먼저 대어 보고 붙이면 꽃바구니가 잘 어울려요.' }
};
C5[4] = {
  act: '겹친 카네이션을 꽃병 주머니에 꽂는 카드예요',
  pages: [
    ['카드 판', g => {
      let o = g.P(rect(12, 46, 186, 248, 8), 'cream') + g.P(rect(18, 52, 174, 236, 6), 'white', .5);
      o += g.T(30, 74, '사랑하는', 6, { anchor: 'start' }) + g.line(64, 76, 160, .4, INK) + g.T(166, 74, '께', 6, { anchor: 'start' });
      o += g.sparkle(42, 124, 4.5) + g.sparkle(168, 120, 4.5) + g.heart(56, 98, 1, 'pink', .55) + g.heart(154, 100, 1, 'red', .55) + g.sparkle(105, 138, 3.4);
      o += place(g, rpoly([[45, 172], [165, 172], [152, 262], [58, 262]], [3, 3, 3, 3]));
      o += g.line(110, 280, 160, .4, INK) + g.T(164, 280, '올림', 5, { anchor: 'start' });
      return o;
    }],
    ['꽃병과 꽃 조각', g => {
      // 꽃병 주머니 (카드 판 점선 자리와 같은 크기)
      let o = '<g transform="translate(4 0)">' + H.flap(g, [[18, 52], [31, 142], [25, 138], [12, 56]], 'glue') + H.flap(g, [[125, 142], [138, 52], [144, 56], [131, 138]], 'glue') + H.flap(g, [[31, 142], [125, 142], [120, 149], [36, 149]], 'glue');
      o += `<path d="M18 52H138L125 142H31Z" fill="${g.fill('sky')}"/>` + g.L('M18 52H138', .85) + dash(g, 'M18 52L31 142H125L138 52');
      o += g.T(78, 72, '감사합니다', 7, { fill: 'red', stroke: true, sw: .8, bwFill: '#fff' });
      o += place(g, rect(60, 84, 36, 7)) + g.T(78, 108, '사랑해요', 6) + g.face(78, 120, 1.1);
      o += lab(g, 78, 160, '꽃병 주머니 (날개 세 개에 풀칠)', 3.3) + '</g>';
      // 줄기 세 개
      [158, 174, 190].forEach((x, i) => o += g.P(leafD(x, 110 + i * 4, 10, 4, -40), 'leaf', .6) + g.P(rect(x - 2.6, 66, 5.2, 80, 2.4), 'tree2', .7) + calyx(g, x, 50, .8));
      o += lab(g, 174, 160, '줄기 세 개', 3.3);
      // 꽃잎 두 겹 세 송이 + 하트 덮개
      [[34, 'red', 'pink'], [86, 'pink', 'lpink'], [138, 'peach', 'lemon']].forEach(([x, c, c2]) => { o += fan(g, x, 200, 1, 24, 19, c) + fan(g, x, 232, 1, 17, 13.5, c2) + g.face(x, 233, 1, { cheek: false }); });
      o += lab(g, 86, 252, '카네이션 꽃잎 (큰 꽃잎 위에 작은 꽃잎)', 3.3);
      o += topTabCard(g, 164, 186, 34, 32, 'lpink') + g.heart(181, 203, 2.6, 'red');
      o += lab(g, 181, 230, '하트 덮개', 3.3);
      // 메시지 잎
      [[42, '건강하세요'], [105, '고맙습니다'], [168, '사랑해요']].forEach(([x, t]) => o += g.P(leafD(x - 29, 272, 58, 11, 0), 'leaf') + g.T(x, 273.6, t, 4, { font: 'NanumGothic', weight: 800 }));
      o += lab(g, 105, 293, '마음 잎 쪽지 (줄기에 붙여요)', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '겹쳐 붙이기', '주머니 만들기', '들추는 덮개'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 판과 조각에 색칠하고 모양 선을 따라 오려요.', '카드 위에 받는 분을, 아래에 내 이름을 써요.', '꽃병 주머니의 날개 세 개만 풀칠해 점선 자리에 붙이고, 위는 열어 두어요.', '하트 덮개는 풀칠 칸만 붙여 사랑해요 글자를 덮어요.', '큰 꽃잎 위에 작은 꽃잎을 겹쳐 줄기 꼭대기에 붙이고, 마음 잎 쪽지를 줄기에 붙여요.', '카네이션 세 송이를 꽃병 주머니에 꽂아요.'],
    tip: '주머니 위쪽에 풀이 묻지 않게 하면 카네이션을 뺐다 꽂았다 할 수 있어요.' }
};
C5[5] = {
  act: '펼치면 꽃다발이 튀어나오는 팝업 카드예요',
  pages: [
    ['카드 판', g => {
      let o = lab(g, 105, 46, '반으로 접고 굵은 선 네 줄을 잘라 두 칸을 안쪽으로 밀어 넣어요');
      // 가운데 접는 선 y 172
      o += g.P(rect(12, 52, 186, 240, 6), 'lpink') + g.P(rect(18, 58, 174, 228, 4), 'white', .5);
      o += fillR(g, 28, 158, 34, 28, 'lemon') + fillR(g, 82, 146, 96, 52, 'mint');
      o += dash(g, 'M12 172H28M62 172H82M178 172H198M28 158H62M28 186H62M82 146H178M82 198H178');
      o += `<path d="M28 172H62M82 172H178" stroke="${g.bw ? INK : '#D9534F'}" stroke-width=".6" stroke-dasharray="1 1.4 .2 1.4" fill="none"/>`;
      o += cut(g, 'M28 158V186M62 158V186M82 146V198M178 146V198');
      o += g.T(28, 78, '사랑하는', 6, { anchor: 'start' }) + g.line(62, 80, 132, .4, INK) + g.T(136, 78, '께', 6, { anchor: 'start' });
      [96, 110, 124].forEach(y => o += g.line(28, y, 182, .35));
      o += carnation(g, 170, 76, .42, 'pink', 'lpink');
      [216, 230, 244, 258].forEach(y => o += g.line(28, y, 182, .35));
      o += g.line(118, 274, 162, .4, INK) + g.T(166, 274, '올림', 5, { anchor: 'start' });
      return o;
    }],
    ['튀어나올 조각', g => {
      let o = bouquet(g, 56, 106, 1.4);
      o += lab(g, 56, 194, '꽃다발 (큰 칸에 붙여요)', 3.3);
      o += g.P(rpoly([[127, 50], [183, 50], [177, 62], [183, 74], [127, 74], [133, 62]], 2), 'gold') + g.T(155, 66, '감사합니다', 5.6);
      o += lab(g, 155, 84, '말 띠 (작은 칸에 붙여요)', 3.3);
      [[128, 'red'], [155, 'pink'], [182, 'red']].forEach(([x, c]) => o += baseBand(g, x, 122, 18, 'lpink') + standTab(g, x, 122, 18, 4.5) + g.heart(x, 110, 2.1, c) + g.face(x, 108, .55, { cheek: false }));
      o += lab(g, 155, 144, '세우는 하트', 3.3);
      o += carnation(g, 132, 170, .62, 'pink', 'lpink') + carnation(g, 178, 170, .62, 'red', 'peach');
      o += lab(g, 155, 194, '작은 카네이션', 3.3);
      o += spring(g, 14, 206, 88, 'lpink') + spring(g, 108, 206, 88, 'lpink');
      o += lab(g, 105, 228, '용수철 띠 (번갈아 접어 작은 카네이션 뒤에 붙여요)', 3.3);
      o += g.heart(30, 260, 2.4, 'red') + g.star(64, 259, 11, 'gold') + bow(g, 105, 256, 1.15, 'pink') + g.sparkle(142, 260, 8) + g.heart(174, 260, 2.4, 'pink');
      o += lab(g, 105, 293, '카드 겉면 꾸미기 조각', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '팝업 카드', '세우기', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['카드 판과 조각에 색칠하고 오려요.', '카드 판을 가운데 점선에서 반으로 접고, 접힌 채로 굵은 선 네 줄을 잘라요.', '펼쳐서 두 칸을 안쪽으로 밀어 넣어 튀어나오는 칸을 만들어요.', '큰 칸에는 꽃다발, 작은 칸에는 말 띠를 붙여요.', '하트는 날개를 접어 세우고, 작은 카네이션은 용수철 띠 끝에 붙여 톡 튀어나오게 해요.', '위아래 줄에 고마운 마음을 쓰고, 겉면을 꾸며요.'],
    tip: '튀어나오는 칸 가운데 선은 반대로 한 번 접었다 펴 두면 잘 튀어나와요.' }
};
C5[6] = {
  act: '브이 접기 꽃다발과 당기면 바뀌는 말 카드예요',
  pages: [
    ['카드 판', g => {
      let o = lab(g, 105, 46, '세로 가운데 점선으로 반 접어요. 창 두 곳은 선생님이 칼로 내요');
      o += g.P(rect(12, 52, 186, 242, 6), 'lav') + g.P(rect(18, 58, 174, 230, 4), 'white', .5);
      o += dash(g, 'M105 52V294');
      // 왼쪽 안쪽: 비밀 편지 창문 + 글
      o += g.T(24, 76, '사랑하는', 5.4, { anchor: 'start' }) + g.line(52, 78, 92, .4, INK) + g.T(94, 76, '께', 5.4, { anchor: 'start' });
      o += g.P(rect(26, 86, 68, 52, 5), 'lpink', .6) + g.door(32, 94, 56, 36);
      [154, 166, 178, 190].forEach(y => o += g.line(26, y, 96, .35));
      // 오른쪽: 당기면 바뀌는 말 창
      o += g.P(rect(116, 70, 70, 44, 5), 'lemon', .6);
      o += cut(g, rect(126, 83, 50, 18, 3));
      [130, 142, 154, 166].forEach(y => o += g.line(116, y, 186, .35));
      o += g.line(130, 182, 164, .4, INK) + g.T(168, 182, '올림', 4.4, { anchor: 'start' });
      // 브이 날개 자리
      const V = (sx) => { const x1 = 105 + sx * 4, x2 = 105 + sx * 34; return place(g, `M${x1} 226L${x2} 266`) + place(g, `M${f(x1 + sx * 8)} 224L${f(x2 + sx * 8)} 264`); };
      o += V(-1) + V(1);
      return o;
    }],
    ['꽃다발과 움직이는 띠', g => {
      // 브이 접기 꽃다발
      const BX = 64, BY = 92, S = 1.6;
      let o = bouquet(g, BX, BY, S);
      { const wy = BY + 52 * S, wl = BX - 6 * S, wr = BX + 6 * S;
        o += `<path d="M${f(wl - 1)} ${f(wy - 1)}H${f(wr + 1)}V${f(wy)}H${f(wl - 1)}Z" fill="${g.fill('lav')}"/><path d="M${f(wl)} ${f(wy)}H${f(wr)}V${f(wy + .8)}H${f(wl)}Z" fill="#fff"/>`;
        o += hatchP([[wl, wy], [BX, wy], [BX, wy + 8], [BX - 30, wy + 30], [BX - 36, wy + 22]]) + hatchP([[wr, wy], [BX, wy], [BX, wy + 8], [BX + 30, wy + 30], [BX + 36, wy + 22]]);
        o += g.L(`M${f(wl)} ${f(wy)}L${BX - 36} ${f(wy + 22)}L${BX - 30} ${f(wy + 30)}L${BX} ${f(wy + 8)}L${BX + 30} ${f(wy + 30)}L${BX + 36} ${f(wy + 22)}L${f(wr)} ${f(wy)}`, .8) + dash(g, `M${f(wl)} ${f(wy)}H${f(wr)}`);
        o += dash(g, `M${BX} ${f(BY + 18 * S)}V${f(wy + 8)}`);
        o += lab(g, BX, wy + 42, '꽃다발 (가운데 점선을 산으로 접어요)', 3.3); }
      // 비밀 편지 쪽지
      o += topTabCard(g, 124, 58, 70, 44) + [72, 83, 94].map(y => g.line(130, y, 188, .35)).join('');
      o += lab(g, 159, 112, '비밀 편지 (창문 뒤에 붙여요)', 3.3);
      // 띠 고리
      [136, 152].forEach(y => o += `<path d="${rect(124, y, 70, 9, 2)}" fill="${g.fill('mint')}"/>` + hatchR(124.5, y + .5, 7.5, 8) + hatchR(186, y + .5, 7.5, 8) + g.P(rect(124, y, 70, 9, 2), null) + dash(g, `M132 ${y}V${y + 9}M186 ${y}V${y + 9}`));
      o += lab(g, 159, 174, '띠 고리 (양 끝만 말 창 뒤에 붙여요)', 3.3);
      // 당기는 띠
      o += g.P(rect(16, 240, 146, 26, 4), 'lemon') + g.P(rect(162, 243, 32, 20, 6), 'pink');
      o += g.P(rect(28, 244, 56, 18, 3), 'white', .5) + g.T(56, 254.6, '고맙습니다', 4.4);
      o += g.P(rect(94, 244, 56, 18, 3), 'white', .5) + g.T(122, 254.6, '사랑해요', 4.6);
      o += lab(g, 105, 278, '당기는 띠 (말 창 뒤에 대고 띠 고리 사이로 끼워요)', 3.3);
      o += lab(g, 105, 289, '손잡이를 당기면 말이 바뀌어요', 3.3);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '브이 접기 팝업', '당기는 띠', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '털실·단추·리본 같은 재료', '칼(선생님)'],
    steps: ['카드 판과 조각에 색칠하고 굵은 선을 따라 오려요.', '비밀 편지 창문과 말 창은 선생님이 칼로 잘라 주어요.', '카드를 세로 가운데 점선에서 반으로 접었다 펴요.', '꽃다발 가운데를 산으로 접고, 아래 날개 두 개를 브이 자리에 붙여요. 카드를 닫았다 펴면 꽃다발이 튀어나와요.', '띠 고리 두 개를 말 창 뒤 양옆에 붙이고, 당기는 띠를 끼워 끝이 카드 오른쪽으로 나오게 한 뒤 당겨 보아요.', '비밀 편지를 써서 창문 뒤에 붙이고, 아래 줄에 고마운 마음을 써요.', '리본, 단추, 털실로 꽃다발과 카드를 꾸며요.'],
    tip: '브이 날개는 가운데 접는 선에서 조금 떨어뜨려 붙여야 카드가 잘 닫혀요.' }
};
M.m5.gx = C5;

/* ───────── 5월 사랑의 효도 쿠폰북 ───────── */
const IC = {
  shoulder: (g, x, y, s = 1) => g.heart(x, y, 1.4 * s, 'red'),
  dish: (g, x, y, s = 1) => g.P(ell(x, y + 2 * s, 9 * s, 4 * s), 'white', .6) + g.P(circ(x + 6 * s, y - 5 * s, 2 * s), 'white', .45) + g.P(circ(x - 4 * s, y - 6 * s, 1.5 * s), 'white', .45),
  shoe: (g, x, y, s0 = 1, s = s0 * .78) => g.P(`M${f(x - 10 * s)} ${f(y + 4 * s)}V${f(y - 4 * s)}H${f(x - 2 * s)}L${f(x + 8 * s)} ${f(y + 1 * s)}Q${f(x + 11 * s)} ${f(y + 4 * s)} ${f(x + 8 * s)} ${f(y + 6 * s)}H${f(x - 10 * s)}Z`, 'red', .6),
  bag: (g, x, y, s = 1) => g.P(rect(x - 8 * s, y - 4 * s, 16 * s, 12 * s, 2 * s), 'tan', .6) + g.L(`M${f(x - 5 * s)} ${f(y - 4 * s)}Q${f(x)} ${f(y - 12 * s)} ${f(x + 5 * s)} ${f(y - 4 * s)}`, .7),
  hug: (g, x, y, s = 1) => g.heart(x - 4 * s, y, 1 * s, 'pink', .55) + g.heart(x + 5 * s, y + 2 * s, .8 * s, 'red', .55),
  wish: (g, x, y, s = 1) => g.star(x, y, 8 * s, 'gold', .6),
};
const CP = [['어깨 주무르기', 'pink', 'shoulder'], ['설거지 돕기', 'sky', 'dish'], ['신발 정리하기', 'mint', 'shoe'], ['심부름 하기', 'lemon', 'bag'], ['꼭 안아 드리기', 'lav', 'hug'], ['소원 들어 드리기', 'peach', 'wish']];
// 쿠폰 한 장 (왼쪽 띠 + 그림 + 이름)
const coupon = (g, x, y, w, h, t, c, ic, o = {}) => {
  let r = g.P(rect(x, y, w, h, 5), c);
  const sw = Math.min(16, w * .2);
  r += dash(g, `M${f(x + sw)} ${f(y + 3)}V${f(y + h - 3)}`) + g.T(x + sw / 2 + 1.2, y + h / 2, '쿠폰', 3.8, { rot: -90 });
  const cx = x + sw + (w - sw) / 2, ir = Math.min(11, h * .22);
  r += g.P(circ(cx, y + h * .36, ir), 'white', .6) + IC[ic](g, cx, y + h * .36, ir / 11);
  if (t) r += g.T(cx, y + h * .72, t, o.ts || 4.2);
  else r += g.line(cx - (w - sw) * .36, y + h * .74, cx + (w - sw) * .36, .4, INK);
  if (o.date !== false) r += g.T(cx, y + h - 3.6, '사용한 날 ___월 ___일', g.G <= 2 ? 3.8 : 3.3, { font: 'NanumGothic', weight: 700, fill: SUB });
  return r;
};
const K5 = {};
K5[1] = {
  act: '표지와 큰 쿠폰 네 장을 색칠하고 굵은 선을 따라 오려요',
  pages: [['', g => {
    // 표지와 쿠폰은 둥근 네모 모양 그대로 오려요
    let o = g.P(rect(14, 46, 182, 62, 8), 'red', 1.2) + g.P(rect(20, 52, 170, 50, 5), 'cream', .55);
    o += carnation(g, 42, 74, .7, 'red', 'pink') + carnation(g, 168, 74, .7, 'pink', 'lpink');
    o += g.T(105, 76, '사랑의 효도 쿠폰', 9);
    o += g.line(72, 94, 126, .6, INK) + g.T(130, 94, '드림', 5.4, { anchor: 'start' });
    const L = [[0, 14, 118], [4, 108, 118], [1, 14, 188], [3, 108, 188]];
    L.forEach(([k, x, y]) => { const [t, c, ic] = CP[k]; o += coupon(g, x, y, 88, 62, t, c, ic, { ts: 5.4 }); });
    o += g.heart(52, 274, 2.5, 'red', 1.2) + g.star(105, 274, 14, 'gold', 1.2) + g.face(105, 275, .7);
    o += g.pc(2, 0, carnation(g, 158, 272, .5, 'pink', 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '굵은 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '스테이플러(선생님)'],
    steps: ['표지와 쿠폰 네 장에 색칠해요.', '표지 아래 줄에 내 이름을 써요.', '표지와 쿠폰을 둥근 굵은 선을 따라 오려요.', '하트, 별, 카네이션 스티커를 오려 표지와 쿠폰에 붙여요.', '표지를 맨 위에 두고 쿠폰을 겹쳐 선생님이 왼쪽을 스테이플러로 찍어 주어요.'],
    tip: '1학년은 쿠폰의 둥근 굵은 선만 따라 오리면 돼요.' }
};
K5[2] = {
  act: '표지에 큰 조각을 붙이고 쿠폰 두 장은 내가 정해 써요',
  pages: [
    ['표지와 큰 조각', g => {
      let o = g.P(rect(14, 46, 182, 128, 9), 'red', 1.2) + g.P(rect(21, 53, 168, 114, 6), 'cream', .55);
      o += placeC(g, 50, 90, 24) + tiny(g, 50, 91.4, '카네이션');
      o += placeC(g, 160, 90, 20) + tiny(g, 160, 91.4, '하트');
      o += g.T(105, 84, '사랑의', 8.4) + g.T(105, 98, '효도 쿠폰', 8.4);
      o += place(g, rect(76, 106, 58, 18, 5)) + tiny(g, 105, 116.4, '리본');
      o += write(g, 30, 140, '사랑하는', 100, 3.8, 11) + g.T(104, 140, '께', 3.8, { anchor: 'start', font: 'NanumGothic', weight: 700 });
      o += write(g, 116, 140, '드리는 사람', 180, 3.8, 11);
      o += g.pc(0, 0, carnation(g, 40, 212, 1.1, 'red', 'pink'));
      o += g.pc(1, 0, g.heart(105, 214, 4, 'pink') + g.face(105, 210, .9, { cheek: false }));
      o += g.pc(2, 0, bow(g, 168, 210, 1.35, 'red'));
      // 별·하트 스티커는 제 모양 굵은 선대로 오려요
      o += g.star(78, 274, 12, 'gold', 1.2) + g.face(78, 275, .6) + g.heart(132, 275, 2.2, 'red', 1.2);
      return o;
    }],
    ['쿠폰 여섯 장', g => {
      let o = '';
      CP.forEach(([t, c, ic], i) => { const x = 14 + (i % 2) * 94, y = 46 + Math.floor(i / 2) * 84; o += coupon(g, x, y, 88, 78, i >= 4 ? '' : t, c, ic, { ts: 5.4 }); });
      return o;
    }]
  ],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '쿠폰 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러(선생님)'],
    steps: ['표지, 큰 조각, 쿠폰에 색칠해요.', '표지와 쿠폰을 둥근 굵은 선을 따라 오려요.', '카네이션, 하트, 리본 조각을 오려 표지 점선 자리에 붙이고, 별과 하트 스티커로 꾸며요.', '표지에 받는 분과 내 이름을 쓰고, 빈 쿠폰 두 장에 내가 정한 일을 써요.', '표지를 맨 위에 두고 쿠폰을 겹쳐 선생님이 왼쪽을 스테이플러로 찍어 주어요.'],
    tip: '빈 쿠폰에는 내가 정말 할 수 있는 일을 써야 약속을 지킬 수 있어요.' }
};
K5[4] = {
  act: '주머니가 있는 쿠폰 지갑과 덮개를 들추는 쿠폰이에요',
  pages: [
    ['쿠폰 지갑', g => {
      let o = lab(g, 105, 46, '지갑을 가운데 점선에서 반 접고, 오른쪽 안에 주머니를 붙여요');
      o += g.P(rect(12, 52, 186, 124, 7), 'lpink') + g.P(rect(17, 57, 84, 114, 5), 'white', .5) + g.P(rect(109, 57, 84, 114, 5), 'white', .5);
      o += dash(g, 'M105 52V176');
      o += g.T(59, 74, '사랑하는', 5.4) + g.line(28, 88, 82, .4, INK) + g.T(86, 88, '께', 4.6, { anchor: 'start' });
      [102, 114, 126, 138, 150].forEach(y => o += g.line(26, y, 92, .35));
      o += g.line(46, 164, 80, .4, INK) + g.T(84, 164, '드림', 4.2, { anchor: 'start' });
      o += place(g, rect(114, 100, 74, 60, 5));
      // 주머니
      o += H.flap(g, [[20, 196], [20, 256], [14, 252], [14, 200]], 'glue') + H.flap(g, [[94, 256], [94, 196], [100, 200], [100, 252]], 'glue') + H.flap(g, [[20, 256], [94, 256], [89, 263], [25, 263]], 'glue');
      o += fillR(g, 20, 196, 74, 60, 'red') + g.L('M20 196H94', .85) + dash(g, 'M20 196V256H94V196') + g.T(57, 224, '효도 쿠폰', 6, { fill: 'white', stroke: true, sw: .8, bwFill: '#fff' }) + g.heart(57, 242, 1.3, 'pink', .55);
      o += lab(g, 57, 276, '주머니 (날개 세 개에 풀칠)', 3.3);
      // 겉표지
      o += g.P(rect(114, 188, 82, 94, 6), 'red') + g.P(rect(119, 193, 72, 84, 4), 'cream', .55);
      o += placeC(g, 155, 220, 19);
      o += g.T(155, 254, '사랑의 효도 쿠폰', 5) + g.line(132, 268, 166, .35, INK) + g.T(169, 268, '드림', 3.8, { anchor: 'start', font: 'NanumGothic', weight: 700 });
      o += lab(g, 155, 293, '겉표지 (지갑 바깥 왼쪽에 붙여요)', 3.3);
      return o;
    }],
    ['들추는 쿠폰', g => {
      let o = lab(g, 105, 46, '덮개는 풀칠 칸만 쿠폰 그림 위쪽에 붙여요. 들추면 무슨 쿠폰인지 보여요');
      const ks = [0, 4, 1, 5];
      ks.forEach((k, i) => { const [t, c, ic] = CP[k]; const x = 22 + (i % 2) * 96, y = 54 + Math.floor(i / 2) * 64; o += coupon(g, x, y, 70, 56, k === 5 ? '' : t, c, ic, { ts: 4.4 }); });
      // 덮개 네 장 (위 풀칠 칸만 붙여 들춰요)
      [14, 61, 108, 155].forEach(x => o += topTabCard(g, x, 192, 40, 42) + g.T(x + 20, 207, '무슨 쿠폰', 3.6, { font: 'NanumGothic', weight: 800 }) + g.T(x + 20, 213, '일까요?', 3.6, { font: 'NanumGothic', weight: 800 }) + g.heart(x + 13, 225, .8, 'pink', .5) + g.star(x + 27, 225, 3.4, 'gold', .5));
      o += lab(g, 105, 244, '들추는 덮개 네 장 (소원 쿠폰에는 소원을 직접 써요)', 3.3);
      o += fan(g, 34, 274, 1.05, 22, 17.5, 'red') + fan(g, 84, 274, 1.05, 16, 12.5, 'pink') + calyx(g, 126, 254, 1.1) + g.face(126, 265, .8, { cheek: false }) + g.heart(168, 268, 2, 'red');
      o += lab(g, 105, 294, '겹쳐 붙이는 카네이션 (큰 것부터 겉표지 동그라미에)', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '주머니 만들기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['지갑, 주머니, 겉표지, 쿠폰에 색칠하고 모양 선을 따라 오려요.', '지갑 왼쪽 안에 고마운 마음을 쓰고, 주머니는 날개 세 개만 풀칠해 오른쪽 점선 자리에 붙여요.', '겉표지에 카네이션을 큰 것부터 세 겹 겹쳐 붙이고, 지갑 바깥 왼쪽에 붙여요.', '덮개 네 장을 오려 풀칠 칸만 쿠폰 그림 위쪽에 붙여 그림과 이름을 가리고, 소원 쿠폰에 소원을 써요.', '지갑을 반 접고 쿠폰을 주머니에 꽂아요.'],
    tip: '덮개 쿠폰을 하나씩 들추며 고르면 받는 분이 더 즐거워해요.' }
};
K5[5] = {
  act: '세모 기둥에 쿠폰을 걸어 넘기는 탁상 쿠폰 달력이에요',
  pages: [
    ['세모 받침대', g => {
      let o = lab(g, 105, 46, '받침대를 오려 점선을 접고 세모 기둥으로 세워요. 구멍은 선생님이 뚫어 주어요');
      // 받침대: 풀칠 칸 10, 면 80 · 80 · 46 (쿠폰 구멍과 같은 간격 60)
      const x = 14, w = 88, T = 54, A = T + 10, B = A + 80, C = B + 80, D = C + 46;
      o += hatchR(x + 4, T, w - 8, 10) + g.L(`M${x} ${A}L${x + 4} ${T}H${x + w - 4}L${x + w} ${A}`, .95);
      o += fillR(g, x, A, w, 80, 'lpink') + fillR(g, x, B, w, 80, 'cream') + fillR(g, x, C, w, 46, 'pink');
      o += g.L(`M${x} ${A}V${D}H${x + w}V${A}`, .95);
      o += dash(g, `M${x} ${A}H${x + w}M${x} ${B}H${x + w}M${x} ${C}H${x + w}`);
      o += g.T(x + w / 2, A + 22, '사랑하는', 5.4) + g.line(x + 12, A + 42, x + w - 20, .4, INK) + g.T(x + w - 16, A + 41.5, '께', 4.6, { anchor: 'start' }) + g.line(x + 10, A + 56, x + w - 10, .35) + g.line(x + 10, A + 68, x + w - 10, .35);
      o += hole(g, x + 20, B + 6, 2.6) + hole(g, x + 80, B + 6, 2.6);
      o += carnation(g, x + w / 2, B + 42, .75, 'red', 'pink');
      o += lab(g, x + w / 2, D + 13, '세모 받침대', 3.3);
      // 오른쪽: 고리 띠
      [56, 72].forEach(yy => o += g.P(rect(112, yy, 86, 9, 2), 'gold') + g.glue(rect(186, yy, 12, 9, 1.5)));
      o += lab(g, 155, 94, '종이 고리 띠 (구멍에 끼워 고리로 붙여요)', 3.3);
      // 세우는 장식
      const dec = (xx, yy, k) => baseBand(g, xx, yy + 18, 26, 'lpink') + standTab(g, xx, yy + 18, 26, 5) + (k < 2 ? g.heart(xx, yy + 2, 3, k ? 'pink' : 'red') + g.face(xx, yy - 1, .7, { cheek: false }) : carnation(g, xx, yy + 4, .6, k === 2 ? 'pink' : 'red', k === 2 ? 'lpink' : 'peach'));
      o += dec(134, 142, 0) + dec(176, 142, 1) + dec(134, 226, 2) + dec(176, 226, 3);
      o += lab(g, 155, 274, '세우는 장식 (날개를 접어 받침대 옆에 세워요)', 3.3);
      return o;
    }],
    ['걸어 넘기는 쿠폰', g => {
      let o = lab(g, 105, 46, '쿠폰을 오려 위쪽 구멍을 받침대 꼭대기 구멍에 맞춰 걸어요');
      const L = [['표지', 'red', null], ...CP.slice(0, 5)];
      L.forEach(([t, c, ic], i) => {
        const x = 14 + (i % 2) * 94, y = 54 + Math.floor(i / 2) * 62;
        if (!ic) { o += g.P(rect(x, y, 88, 52, 5), 'red') + g.P(rect(x + 4, y + 9, 80, 39, 4), 'cream', .55) + carnation(g, x + 18, y + 26, .42, 'red', 'pink') + g.T(x + 54, y + 27, '사랑의', 5.6) + g.T(x + 54, y + 37, '효도 쿠폰', 5.6) + g.line(x + 34, y + 45, x + 62, .35, INK) + g.T(x + 65, y + 45, '드림', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700 }); }
        else o += coupon(g, x, y, 88, 52, i === 5 ? '' : t, c, ic, { ts: 4.6 });
        o += hole(g, x + 20, y + 5, 2.2) + hole(g, x + 80, y + 5, 2.2);
      });
      o += lab(g, 152, 250, '마지막 쿠폰에는 내가 정한 일을 써요', 3.3);
      o += g.heart(30, 270, 2.2, 'red') + g.star(64, 269, 10, 'gold') + bow(g, 105, 266, 1.05, 'pink') + g.sparkle(144, 270, 8) + g.heart(178, 270, 2.2, 'pink');
      o += lab(g, 105, 294, '쿠폰 뒤 꾸미기 조각', 3.3);
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '세모 기둥 세우기', '고리 걸기'], mats: ['색연필이나 사인펜', '가위', '풀', '구멍 뚫개(선생님)'],
    steps: ['받침대, 고리 띠, 쿠폰에 색칠하고 굵은 선을 따라 오려요.', '받침대 뒷면에 받는 분을 쓰고, 꼭대기와 쿠폰의 구멍은 선생님이 뚫어 주어요.', '받침대 점선 세 줄을 같은 쪽으로 접고, 맨 위 풀칠 칸을 바닥 끝 아래에 붙여 세모 기둥으로 세워요.', '표지를 맨 위에 두고 쿠폰을 겹쳐, 구멍에 고리 띠를 끼워 고리로 붙여요.', '세우는 하트와 카네이션의 날개를 접어 받침대 옆에 세워요.', '마지막 쿠폰에 내가 정한 일을 쓰고, 꾸미기 조각을 붙인 뒤 쿠폰을 한 장씩 넘겨 보아요.'],
    tip: '고리 띠를 조금 넉넉하게 감아 붙이면 쿠폰이 잘 넘어가요.' }
};
K5[6] = {
  act: '밀고 당기는 서랍 상자에 쿠폰을 담아요',
  pages: [
    ['서랍 상자', g => {
      let o = lab(g, 105, 45, '위는 겉 상자, 아래는 서랍이에요. 창문은 선생님이 칼로 내요');
      // 겉 상자 (가로 띠): 윗면 62 · 옆면 26 · 밑면 62 · 옆면 26 · 풀칠 10, 너비 96
      const y = 50, h = 96;
      o += fillR(g, 12, y, 62, h, 'lpink') + fillR(g, 74, y, 26, h, 'pink') + fillR(g, 100, y, 62, h, 'cream') + fillR(g, 162, y, 26, h, 'pink') + hatchP([[188, y], [198, y + 3], [198, y + h - 3], [188, y + h]]);
      o += g.L(`M188 ${y}H12V${y + h}H188L198 ${y + h - 3}V${y + 3}Z`, .95);
      o += dash(g, `M74 ${y}V${y + h}M100 ${y}V${y + h}M162 ${y}V${y + h}M188 ${y}V${y + h}`);
      o += g.T(43, y + 13, '효도 쿠폰', 5.2) + g.T(43, y + 22, '서랍', 5.2);
      o += g.P(rect(21, y + 30, 44, 38, 4), 'white', .6) + g.door(26, y + 36, 34, 26);
      o += carnation(g, 43, y + 80, .34, 'red', 'pink');
      o += g.T(131, y + 15, '사랑하는', 5) + g.line(108, y + 30, 146, .4, INK) + g.T(149, y + 29.5, '께', 4.4, { anchor: 'start' });
      [44, 56, 68, 80].forEach(d => o += g.line(108, y + d, 156, .35));
      // 서랍 전개도: 바닥 58 × 90, 벽 높이 22
      const bx = 36, by = 182, bw = 58, bl = 90, d = 22;
      o += hatchP([[bx, by - d], [bx - 6, by - d + 3], [bx - 6, by - 3], [bx, by]]) + hatchP([[bx + bw, by - d], [bx + bw + 6, by - d + 3], [bx + bw + 6, by - 3], [bx + bw, by]]);
      o += hatchP([[bx, by + bl], [bx - 6, by + bl + 3], [bx - 6, by + bl + d - 3], [bx, by + bl + d]]) + hatchP([[bx + bw, by + bl], [bx + bw + 6, by + bl + 3], [bx + bw + 6, by + bl + d - 3], [bx + bw, by + bl + d]]);
      o += fillR(g, bx, by, bw, bl, 'lemon') + fillR(g, bx, by - d, bw, d, 'mint') + fillR(g, bx, by + bl, bw, d, 'mint') + fillR(g, bx - d, by, d, bl, 'mint') + fillR(g, bx + bw, by, d, bl, 'mint');
      o += g.L(`M${bx} ${by - d}H${bx + bw}L${bx + bw + 6} ${by - d + 3}V${by - 3}L${bx + bw} ${by}H${bx + bw + d}V${by + bl}H${bx + bw}L${bx + bw + 6} ${by + bl + 3}V${by + bl + d - 3}L${bx + bw} ${by + bl + d}H${bx}L${bx - 6} ${by + bl + d - 3}V${by + bl + 3}L${bx} ${by + bl}H${bx - d}V${by}H${bx}L${bx - 6} ${by - 3}V${by - d + 3}Z`, .95);
      o += dash(g, `M${bx} ${by}H${bx + bw}V${by + bl}H${bx}Z M${bx} ${by - d}V${by}M${bx + bw} ${by - d}V${by}M${bx} ${by + bl}V${by + bl + d}M${bx + bw} ${by + bl}V${by + bl + d}`);
      o += H.butterfly(g, 142, 196, 1.45) + g.heart(184, 196, 2.6, 'red') + g.star(142, 246, 12, 'gold') + g.heart(184, 248, 2.6, 'pink');
      o += lab(g, 162, 276, '겉 상자 꾸미기 조각', 3.3);
      return o;
    }],
    ['서랍 속 쿠폰', g => {
      let o = lab(g, 105, 46, '쿠폰을 오려 서랍에 차곡차곡 담아요');
      CP.forEach(([t, c, ic], i) => { const x = 16 + (i % 2) * 94, y = 54 + Math.floor(i / 2) * 62; o += coupon(g, x, y, 84, 54, i === 5 ? '' : t, c, ic, { ts: 4.6 }); });
      o += lab(g, 152, 250, '마지막 쿠폰에는 내가 정한 일을 써요', 3.3);
      o += g.heart(30, 270, 2.2, 'red') + g.star(64, 269, 10, 'gold') + g.heart(98, 270, 2.2, 'pink') + carnation(g, 134, 268, .5, 'red', 'pink') + g.sparkle(174, 270, 8);
      o += lab(g, 105, 294, '쿠폰 뒤 꾸미기 조각', 3.3);
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '서랍 상자', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '자', '털실·단추·리본 같은 재료', '칼(선생님)'],
    steps: ['겉 상자, 서랍, 쿠폰에 색칠하고 굵은 선을 따라 오려요.', '겉 상자 윗면의 창문은 선생님이 칼로 세 변을 잘라 주어요.', '서랍 벽 네 개를 세우고 풀칠 날개를 옆 벽 안쪽에 붙여 서랍을 만들어요.', '겉 상자 점선을 접어 네모 통을 만들고, 빗금 칸을 윗면 끝 안쪽에 붙여요.', '쿠폰을 오려 마지막 쿠폰에 내가 정한 일을 쓰고, 꾸미기 조각을 붙여 서랍에 담아요.', '서랍 앞 벽에 리본 손잡이를 달고 겉 상자에 밀어 넣어요.', '앞 벽 단추와 윗면 단추에 털실을 감아 서랍을 닫고, 꾸미기 조각으로 겉 상자를 꾸며요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 서랍이 부드럽게 들어가요.' }
};
S.s5.gx = K5;

// 모든 쪽에 같은 틀을 깔아요
[P4, B4, C5, K5].forEach(D => Object.values(D).forEach(v => { v.pages = v.pages.map(([n, fn]) => [n, g => FRAME + fn(g)]); }));
module.exports = {};
