// 4월·5월 네 도안: 학년마다 본 그림부터 다른 도안 (3학년은 원래 도안 그대로)
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
const { flower, leafD, carnation, lab } = M._h;
const H = S._h;
const tiny = (g, x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, 2.8, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
const box = (g, x, y, w, h) => g.P(rect(x, y, w, h, 4), null, 1.15);
const dash = (g, d) => g.fold(d);
const cut = (g, d) => g.L(d, 1.5);
const write = (g, x, y, t, x2, size = 3.4, gap = 8) => g.T(x, y, t, size, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x, y + gap, x2, .4);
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
const pot = (g, cx, y, w, h, c = 'peach', c2 = 'clay') => {
  const rh = h * .17, bw = w * .9, bb = w * .66;
  return g.P(rpoly([[cx - bw / 2, y + rh - 2], [cx + bw / 2, y + rh - 2], [cx + bb / 2, y + h], [cx - bb / 2, y + h]], [3, 3, 10, 10]), c) + g.P(rect(cx - w / 2, y, w, rh, 5), c2);
};
const sprout = (g, x, y, s = 1, face = true, st = 30) => { const t = y - st * s; return g.P(rect(x - 2.6 * s, t, 5.2 * s, (st + 2) * s, 2.4 * s), 'tree2', .7) + g.P(leafD(x, t + 4 * s, 24 * s, 9 * s, -160), 'leaf') + g.P(leafD(x, t + 2 * s, 24 * s, 9 * s, -20), 'leaf') + (face ? g.face(x - 12.5 * s, t - 3 * s, .65 * s, { cheek: false }) + g.face(x + 12.5 * s, t - 5 * s, .65 * s, { cheek: false }) : ''); };
const mound = (g, x, y, w) => { const d = `M${f(x - w / 2)} ${f(y)}Q${f(x - w / 2)} ${f(y - 5)} ${f(x - w / 4)} ${f(y - 6)}H${f(x + w / 4)}Q${f(x + w / 2)} ${f(y - 5)} ${f(x + w / 2)} ${f(y)}`; return `<path d="${d}Z" fill="${g.fill('brown')}"/>` + g.L(d, .7); };
const can = (g, x, y, s = 1) => g.P(rpoly([[x - 11 * s, y - 8 * s], [x + 9 * s, y - 8 * s], [x + 9 * s, y + 10 * s], [x - 11 * s, y + 10 * s]], 3 * s), 'sky') + g.P(`M${f(x + 9 * s)} ${f(y - 2 * s)}L${f(x + 20 * s)} ${f(y - 10 * s)}L${f(x + 21 * s)} ${f(y - 7 * s)}L${f(x + 9 * s)} ${f(y + 3 * s)}Z`, 'sky', .7) + g.L(`M${f(x - 11 * s)} ${f(y - 4 * s)}Q${f(x - 18 * s)} ${f(y + 1 * s)} ${f(x - 11 * s)} ${f(y + 6 * s)}`, .9 * s) + g.face(x - 1 * s, y + 1 * s, .7 * s);
const tree = (g, x, y, s = 1) => g.P(rect(x - 3 * s, y - 6 * s, 6 * s, 18 * s, 2 * s), 'brown', .7) + g.P(circ(x, y - 14 * s, 12 * s), 'tree') + g.P(circ(x - 8 * s, y - 8 * s, 7 * s), 'tree2', .7) + g.P(circ(x + 8 * s, y - 8 * s, 7 * s), 'tree2', .7) + g.face(x, y - 14 * s, .7 * s);
const seed = (g, x, y, s = 1) => g.P(ell(x, y, 5 * s, 3.6 * s), 'tan', .7) + g.face(x, y - .4 * s, .35 * s, { cheek: false });

const P4 = {};
P4[1] = {
  act: '큰 화분 그림에 색칠하고 네모로 오려요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '화분 그림 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 136, 212);
    o += g.sparkle(40, 84, 5) + g.sparkle(146, 132, 4) + g.sparkle(40, 140, 3.4);
    o += sprout(g, 92, 162, 2.1, true, 36);
    o += pot(g, 92, 162, 116, 108);
    o += g.T(92, 177, '쑥쑥 자라라', 6.6);
    o += g.face(92, 200, 2.6);
    o += g.P(rect(56, 220, 72, 30, 8), 'cream') + g.T(92, 233, '내 이름', 5) + g.line(64, 244, 120, .6, INK);
    o += g.P(circ(70, 262, 3), 'white', .6) + g.P(circ(114, 262, 3), 'white', .6) + g.P(circ(92, 266, 2.4), 'white', .6);
    o += g.scis(22, 130, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 36], flower(g, 180, 96, 13, 'pink') + g.face(180, 96, .5, { cheek: false }));
    o += g.pc(1, [162, 126, 36, 36], H.butterfly(g, 180, 146, 1.2, 'sky', 'lemon'));
    o += g.pc(2, [162, 174, 36, 36], ladybug(g, 180, 194, .95));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['새싹이 자라는 큰 화분 그림에 색칠해요.', '화분 그림 둘레 네모 선을 따라 오려요.', '화분 가운데 칸에 내 이름을 써요.', '꾸미기 조각 세 개를 네모 선대로 오려 그림에 붙여요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
P4[2] = {
  act: '새싹, 해, 나비를 오려 화분에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '큰 조각 세 개를 오려 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 210);
    o += place(g, rect(18, 73, 30, 30, 8)) + place(g, rect(100, 73, 30, 30, 8));
    o += place(g, rect(55, 85, 38, 70, 10)) + tiny(g, 74, 121, '새싹');
    o += pot(g, 74, 158, 108, 112);
    o += g.face(74, 186, 2);
    o += write(g, 38, 204, '내 이름은', 110, 3.8, 8) + write(g, 40, 224, '심고 싶은 나무', 108, 3.6, 8) + write(g, 42, 244, '새싹에게 한마디', 106, 3.6, 8);
    o += g.scis(14, 140, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 큰 조각');
    o += g.pc(0, [138, 70, 60, 96], sprout(g, 168, 158, 1.15, true, 64));
    o += g.pc(1, [138, 170, 60, 50], sunS(g, 168, 195, 13));
    o += g.pc(2, [138, 224, 60, 50], H.butterfly(g, 168, 251, 1.7, 'pink', 'lav'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 글쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['화분 그림과 큰 조각 세 개에 색칠해요.', '화분 그림을 네모 선을 따라 오려요.', '새싹, 해, 나비 조각을 네모 선 따라 오려 점선 자리에 붙여요.', '화분에 내 이름, 심고 싶은 나무, 새싹에게 한마디를 써요.'],
    tip: '조각을 점선 자리에 먼저 대어 보고 풀칠하면 잘 맞아요.' }
};
P4[4] = {
  act: '흙 덮개를 들추고 주머니에 약속 카드를 꽂아요',
  pages: [
    ['화분 판', g => {
      let o = lab(g, 105, 60, '흙 덮개는 맨 위만 붙여 들추고, 주머니는 세 변만 붙여 카드를 꽂아요', 3.3);
      o += g.P(rpoly([[28, 66], [182, 66], [182, 276], [28, 276]], 10), 'sky');
      o += sunS(g, 46, 84, 8) + `<g opacity="${g.bw ? 1 : .9}">` + H.cloud(g, 160, 82, 1.1) + '</g>';
      o += place(g, rect(84, 71, 42, 56, 10));
      // 화분 몸통(땅속 단면)
      o += g.P(rect(36, 130, 138, 16, 5), 'clay');
      o += g.P(rpoly([[42, 144], [168, 144], [156, 272], [54, 272]], [3, 3, 10, 10]), 'peach');
      o += g.P(rect(59, 147, 92, 50, 4), 'tan', .6);
      o += g.L('M105 150Q103 160 106 168Q108 176 104 186M105 168Q96 174 92 184M106 172Q116 178 118 188', .8, 'brown');
      o += seed(g, 105, 160, 1.6);
      o += tiny(g, 135, 156, '땅속에서') + tiny(g, 135, 161, '씨앗이') + tiny(g, 135, 166, '자라요');
      o += write(g, 64, 180, '씨앗이 하는 말', 146, 3.2, 10);
      o += place(g, rect(71, 214, 68, 46, 5));
      o += g.scis(28, 230, 90);
      return o;
    }],
    ['덮개와 주머니 조각', g => {
      let o = lab(g, 105, 62, '모양 선을 따라 오려 화분 판에 겹쳐 붙여요');
      // 흙 덮개
      o += tiny(g, 62, 70, '흙 덮개 (풀칠 칸만 붙여요)');
      o += topTabCard(g, 16, 78, 92, 50, 'brown', 6);
      [[28, 96], [46, 110], [70, 94], [92, 112], [86, 92], [36, 116], [60, 116], [62, 104]].forEach(([x, y]) => o += g.P(circ(x, y, 1.6), 'tan', .4));
      // 주머니
      o += tiny(g, 156, 74, '화분 주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[122, 78], [122, 124], [116, 120], [116, 82]], 'glue') + H.flap(g, [[190, 124], [190, 78], [196, 82], [196, 120]], 'glue') + H.flap(g, [[122, 124], [190, 124], [185, 131], [127, 131]], 'glue');
      o += fillR(g, 122, 78, 68, 46, 'clay') + g.L('M122 78H190', .85) + dash(g, 'M122 78V124H190V78') + g.face(156, 96, 1.4) + g.T(156, 116, '나무 약속', 4.6);
      // 약속 카드
      o += tiny(g, 62, 140, '나무 약속 카드 (주머니에 꽂아요)');
      o += g.P(rect(31, 144, 62, 66, 5), 'lemon') + g.P(rect(52, 144, 20, 6, 2), 'mint', .6);
      o += g.T(62, 158, '나무야, 약속할게', 4.2) + [172, 184, 196].map(y => g.line(36, y, 88, .35)).join('') + g.T(88, 205, '드림', 3.4, { anchor: 'end', font: 'NanumGothic', weight: 700 }) + g.line(48, 206, 76, .35, INK);
      // 겹쳐 붙이는 새싹
      o += tiny(g, 156, 140, '겹쳐 붙이는 새싹 (큰 것부터)');
      o += g.P(leafD(156, 192, 46, 16, -90), 'tree2');
      o += g.P(leafD(140, 196, 26, 9, -140), 'leaf', .7) + g.P(leafD(172, 196, 26, 9, -40), 'leaf', .7);
      o += g.P(rect(152, 196, 8, 14, 2), 'tree2', .6) + g.face(156, 172, .7, { cheek: false });
      o += tiny(g, 156, 218, '큰 잎 위에 작은 잎 두 장을 겹쳐요');
      // 겹치는 꽃
      o += tiny(g, 105, 232, '겹쳐 붙이는 꽃 (큰 것부터 세 겹)');
      [[27, 'pink', 'lpink'], [88.4, 'lav', 'white'], [149.8, 'yellow', 'peach']].forEach(([x, c, c2]) => { o += flower(g, x, 256, 12, c, .6) + flower(g, x + 24.7, 256, 8, c2, .55) + g.P(circ(x + 40.4, 256, 4), 'gold', .55); });
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '들추는 덮개', '주머니 만들기', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['화분 판과 조각에 색칠하고 모양 선을 따라 오려요.', '땅속 칸에 씨앗이 하는 말을 쓰고, 흙 덮개는 맨 위 풀칠 칸만 붙여 들출 수 있게 해요.', '화분 주머니는 양옆과 아래 날개만 풀칠해 붙이고, 위는 열어 두어요.', '나무 약속 카드에 약속을 써서 주머니에 꽂아요.', '큰 잎 위에 작은 잎 두 장을 겹쳐 새싹을 만들어 화분 위 점선 자리에 붙여요.', '꽃 세 개를 큰 것부터 겹쳐 붙여 하늘을 꾸며요.'],
    tip: '흙 덮개 아래쪽에는 풀을 바르지 않아야 들출 수 있어요.' }
};
P4[5] = {
  act: '상자 화분을 접어 세우고 새싹을 꽂아요',
  pages: [
    ['상자 화분', g => {
      let o = lab(g, 105, 58, '바깥 굵은 선을 오리고, 점선을 모두 접어 상자 화분을 세워요', 3.4);
      const X = [29, 69, 109, 149, 189], Y0 = 118, Y1 = 188;
      // 날개(풀칠)
      o += hatchR(21, Y0 + 4, 8, Y1 - Y0 - 8);
      [0, 2, 3].forEach(i => { o += hatchP([[X[i] + 3, Y0], [X[i] + 37, Y0], [X[i] + 33, Y0 - 7], [X[i] + 7, Y0 - 7]]) + hatchP([[X[i] + 3, Y1], [X[i] + 37, Y1], [X[i] + 33, Y1 + 7], [X[i] + 7, Y1 + 7]]); });
      // 면 색
      o += fillR(g, 29, Y0, 40, 70, 'peach') + fillR(g, 69, Y0, 40, 70, 'clay') + fillR(g, 109, Y0, 40, 70, 'peach') + fillR(g, 149, Y0, 40, 70, 'cream');
      o += fillR(g, 69, 78, 40, 40, 'brown') + fillR(g, 69, 188, 40, 40, 'tan');
      // 바깥선
      let d = `M29 ${Y0}`;
      [0, 2, 3].forEach(i => { });
      d = `M21 ${Y0 + 4}L29 ${Y0}L32 ${Y0}L36 ${Y0 - 7}L62 ${Y0 - 7}L66 ${Y0}L69 ${Y0}L69 78L109 78L109 ${Y0}L112 ${Y0}L116 ${Y0 - 7}L142 ${Y0 - 7}L146 ${Y0}L152 ${Y0}L156 ${Y0 - 7}L182 ${Y0 - 7}L186 ${Y0}L189 ${Y0}L189 ${Y1}L186 ${Y1}L182 ${Y1 + 7}L156 ${Y1 + 7}L152 ${Y1}L146 ${Y1}L142 ${Y1 + 7}L116 ${Y1 + 7}L112 ${Y1}L109 ${Y1}L109 228L69 228L69 ${Y1}L66 ${Y1}L62 ${Y1 + 7}L36 ${Y1 + 7}L32 ${Y1}L29 ${Y1}L21 ${Y1 - 4}Z`;
      o += g.L(d, .95);
      o += dash(g, `M29 ${Y0}V${Y1}M69 ${Y0}V${Y1}M109 ${Y0}V${Y1}M149 ${Y0}V${Y1}M29 ${Y0}H189M29 ${Y1}H189`);
      o += tiny(g, 25, 154, '풀') + tiny(g, 49, 114, '풀') + tiny(g, 129, 114, '풀') + tiny(g, 169, 114, '풀') + tiny(g, 49, 194, '풀') + tiny(g, 129, 194, '풀') + tiny(g, 169, 194, '풀');
      // 면 그림
      o += tiny(g, 49, 124, '옆면') + tiny(g, 89, 124, '앞면') + tiny(g, 129, 124, '옆면') + tiny(g, 169, 124, '뒷면');
      o += g.face(89, 146, 1.6) + g.P(rect(75, 160, 28, 18, 5), 'cream') + g.T(89, 171.5, '이름', 3.4) ;
      o += flower(g, 49, 152, 8, 'pink', .55) + H.butterfly(g, 129, 152, .9);
      o += g.T(169, 136, '나무야', 4) + g.T(169, 144, '고마워', 4) + [156, 166, 176].map(y => g.line(153, y, 185, .35)).join('');
      [[78, 96], [100, 92], [84, 112], [102, 110]].forEach(([x, y]) => o += g.P(circ(x, y, 1.5), 'tan', .4));
      o += place(g, 'M78 102H100');
      o += tiny(g, 89, 212, '바닥');
      o += g.scis(21, 150, 90);
      o += lab(g, 66, 250, '화분 옆에 붙이는 작은 조각', 3.2);
      o += flower(g, 30, 264, 9, 'pink', .6) + flower(g, 54, 264, 9, 'lav', .6) + g.heart(78, 266, 1.4, 'red', .6) + g.star(102, 264, 8, 'gold', .6);
      o += lab(g, 151, 246, '물뿌리개 (화분 앞에 세워요)', 3.2);
      o += mound(g, 149, 268, 26) + standTab(g, 149, 268, 26, 4.5) + can(g, 150, 258, .8);
      return o;
    }],
    ['세우는 새싹', g => {
      let o = lab(g, 105, 62, '아래 날개를 접어 화분 윗면 줄에 세워 붙여요');
      o += tiny(g, 54, 72, '큰 새싹 (세움 날개)');
      o += sprout(g, 54, 134, 1.5, true, 34) + mound(g, 54, 140, 30) + standTab(g, 54, 140, 30);
      o += tiny(g, 150, 77, '꽃이 핀 줄기 (세움 날개)');
      o += g.P(rect(147.5, 104, 5, 36, 2), 'tree2', .7) + g.P(leafD(150, 128, 16, 6, -150), 'leaf', .7) + g.P(leafD(150, 122, 16, 6, -30), 'leaf', .7) + flower(g, 150, 98, 15, 'pink') + g.face(150, 98, .6, { cheek: false }) + mound(g, 150, 140, 26) + standTab(g, 150, 140, 26);
      o += lab(g, 105, 176, '용수철 띠 (점선을 번갈아 앞뒤로 접어 나비 뒤에 붙이면 톡 튀어나와요)', 3);
      o += spring(g, 20, 180, 80) + spring(g, 110, 180, 80);
      o += tiny(g, 105, 204, '용수철에 붙이는 친구들');
      o += H.butterfly(g, 36, 228, 1.5, 'sky', 'lemon') + H.butterfly(g, 80, 228, 1.5, 'pink', 'lav') + ladybug(g, 124, 228, .9) + bee(g, 168, 230, 1);
      o += lab(g, 110, 256, '이름 팻말 (뾰족한 끝을 흙에 꽂아요)', 3.2);
      o += g.P(`M60 260H150V274H60Z`, 'white') + g.P(`M150 260L160 267L150 274Z`, 'tan', .7) + g.T(66, 270, '내 화분', 3.6, { anchor: 'start' }) + g.line(86, 271, 144, .35, INK);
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
      let o = lab(g, 105, 58, '가운데 창은 선생님이 칼로 오려 내고, 돌림판을 뒤에 대어 할핀으로 꽂아요', 3.2);
      // 카드 판 (아래 손가락 홈)
      o += g.P('M20 64H190Q196 64 196 70V270Q196 276 190 276H115A10 10 0 0 0 95 276H20Q14 276 14 270V70Q14 64 20 64Z', 'lemon');
      o += sunS(g, 34, 84, 8) + H.cloud(g, 172, 82, 1.1);
      o += g.T(105, 84, '씨앗아 쑥쑥 자라라', 6.4);
      // 하늘 창문
      o += g.P(rect(140, 100, 46, 38, 5), 'sky', .6) + g.door(146, 108, 34, 22);
      o += tiny(g, 163, 144, '창문 뒤에 쪽지를 붙여요');
      o += H.butterfly(g, 34, 120, 1.1);
      // 화분
      o += pot(g, 105, 148, 132, 112);
      o += g.P(rect(82, 172, 46, 40, 6), 'white', .6);
      o += cut(g, rect(85, 175, 40, 34, 5)) + tiny(g, 105, 218, '위 창은 선생님이 칼로 오려 내요');
      o += pin(g, 105, 226) + tiny(g, 105, 234, '할핀 구멍');
      o += g.face(105, 240, 1.3);
      o += g.T(105, 251, '돌려서 자라는 모습을 보아요', 3.6, { font: 'NanumGothic', weight: 800 });
      o += can(g, 34, 236, .55);
      return o;
    }],
    ['돌림판과 조각', g => {
      let o = lab(g, 105, 62, '돌림판을 오려 카드 뒤에 대고, 가운데에 할핀을 꽂아 돌려요', 3.4);
      const cx = 70, cy = 128, R = 54;
      const cols = ['lemon', 'mint', 'lpink', 'sky'];
      for (let k = 0; k < 4; k++) { const a0 = (-135 + k * 90) * Math.PI / 180, a1 = (-45 + k * 90) * Math.PI / 180; o += `<path d="M${cx} ${cy}L${f(cx + R * Math.cos(a0))} ${f(cy + R * Math.sin(a0))}A${R} ${R} 0 0 1 ${f(cx + R * Math.cos(a1))} ${f(cy + R * Math.sin(a1))}Z" fill="${g.fill(cols[k])}"/>`; }
      o += g.P(circ(cx, cy, R), null, 1.5) + g.L(`M${f(cx - R * .707)} ${f(cy - R * .707)}L${f(cx + R * .707)} ${f(cy + R * .707)}M${f(cx + R * .707)} ${f(cy - R * .707)}L${f(cx - R * .707)} ${f(cy + R * .707)}`, .5);
      const st = [['씨앗', (x, y) => g.P(rect(x - 12, y + 2, 24, 8, 3), 'tan', .6) + seed(g, x, y - 2, 1.5)], ['새싹', (x, y) => sprout(g, x, y + 9, .6)], ['꽃', (x, y) => g.P(rect(x - 1.5, y, 3, 11, 1.5), 'tree2', .6) + flower(g, x, y - 3, 8, 'pink', .6)], ['나무', (x, y) => tree(g, x, y + 5, .75)]];
      st.forEach(([t, fn], k) => { const a = -90 + k * 90; o += rot(cx, cy, k * 90, fn(cx, cy - 34) + g.T(cx, cy - 15, t, 3.6, { font: 'NanumGothic', weight: 800 })); });
      o += pin(g, cx, cy) + tiny(g, cx, cy + 6, '할핀');
      // 쪽지
      o += tiny(g, 161, 73, '창문 뒤 쪽지 (풀칠 칸만 붙여요)');
      o += topTabCard(g, 134, 82, 54, 38) + g.T(161, 93, '내가 심고 싶은 나무', 3.2, { font: 'NanumGothic', weight: 800 }) + [104, 113].map(y => g.line(140, y, 182, .35)).join('');
      // 물뿌리개 실
      o += tiny(g, 160, 140.5, '물뿌리개 (구멍에 실을 꿰어 매달아요)');
      o += can(g, 158, 156, 1.15) + hole(g, 151, 151);
      // 겹쳐 붙이는 잎
      o += tiny(g, 161, 186, '창 둘레를 꾸미는 잎');
      o += g.P(leafD(136, 204, 18, 6, -10), 'leaf', .6) + g.P(leafD(161, 206, 16, 6, -90), 'tree', .6) + g.P(leafD(186, 204, 18, 6, -170), 'leaf', .6);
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
  act: '큰 꽃밭 띠에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '머리띠 두 줄을 네모 선을 따라 오려 이어 붙여요');
    o += box(g, 16, 66, 178, 76);
    o += g.P(rect(20, 108, 170, 30, 6), 'leaf');
    [[38, 'pink'], [72, 'yellow'], [105, 'lpink'], [138, 'lav'], [172, 'red']].forEach(([x, c], i) => { o += g.P(leafD(x - 4, 108, 14, 4.5, -130), 'tree', .7) + g.P(leafD(x + 4, 108, 14, 4.5, -50), 'tree', .7) + flower(g, x, 91, 14, c) + g.face(x, 91, .62, { cheek: false }); });
    o += g.T(105, 128, '봄이 왔어요', 7.4);
    o += box(g, 16, 148, 178, 40);
    o += g.P(rect(20, 152, 170, 32, 6), 'mint');
    o += g.glue(rect(172, 154, 16, 28, 2), 180, 167.5);
    o += g.T(26, 172, '내 이름', 5.4, { anchor: 'start' }) + g.line(54, 174, 160, .6, INK);
    o += g.scis(16, 100, 90, 1.2);
    o += lab(g, 105, 202, '꾸미기 조각 (네모 선대로 오려 머리띠에 붙여요)');
    o += g.pc(0, [24, 206, 50, 68], H.butterfly(g, 49, 240, 1.75, 'sky', 'lemon'));
    o += g.pc(1, [80, 206, 50, 68], bee(g, 105, 244, 1.45));
    o += g.pc(2, [136, 206, 50, 68], ladybug(g, 161, 244, 1.35));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기', '머리띠 잇기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['꽃밭 띠와 뒤 띠, 꾸미기 조각에 색칠해요.', '뒤 띠에 내 이름을 써요.', '두 띠를 네모 선을 따라 오려요.', '뒤 띠 풀칠 칸에 앞 띠 끝을 붙이고, 머리 둘레에 맞춰 나머지 끝을 붙여요.', '꾸미기 조각 세 개를 네모 선대로 오려 머리띠에 붙여요.'],
    tip: '머리 둘레에 맞춰 끝을 붙일 때는 선생님이나 짝이 잡아 주면 쉬워요.' }
};
B4[2] = {
  act: '큰 꽃 조각을 따로 오려 머리띠 점선 자리에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '머리띠를 오리고, 큰 조각 세 개를 오려 점선 자리에 붙여요');
    o += box(g, 16, 68, 178, 38) + g.P(rect(20, 72, 170, 30, 6), 'leaf');
    [[50, '꽃'], [105, '나비'], [160, '튤립']].forEach(([x, t]) => o += place(g, rect(x - 15, 76, 30, 22, 6)) + tiny(g, x, 88, t));
    o += g.P(leafD(24, 87, 8, 3, 0), 'tree', .5) + g.P(leafD(186, 87, 8, 3, 180), 'tree', .5) + g.P(leafD(78, 87, 9, 3, 0), 'tree', .5) + g.P(leafD(132, 87, 9, 3, 180), 'tree', .5);
    o += box(g, 16, 112, 178, 38) + g.P(rect(20, 116, 170, 30, 6), 'mint');
    o += write(g, 26, 126, '내 이름은', 96, 3.8, 9) + write(g, 104, 126, '좋아하는 봄꽃', 168, 3.8, 9);
    o += g.glue(rect(172, 118, 16, 26, 2), 180, 131);
    o += g.scis(16, 128, 90, 1.1);
    o += lab(g, 105, 162, '오려 붙일 큰 조각');
    o += g.pc(0, [20, 166, 54, 64], flower(g, 47, 198, 20, 'pink') + g.face(47, 198, .8, { cheek: false }));
    o += g.pc(1, [78, 166, 54, 64], H.butterfly(g, 105, 198, 1.85, 'sky', 'lemon'));
    o += g.pc(2, [136, 166, 54, 64], H.tulip(g, 163, 186, 1.75, 'red'));
    o += lab(g, 105, 240, '작은 잎 조각 (빈 곳에 붙여요)', 3.2);
    [[44, 'leaf'], [86, 'tree'], [124, 'leaf'], [166, 'tree']].forEach(([x, c], i) => o += g.pc(3 + (i % 3), [x - 17, 244, 34, 32], g.P(leafD(x - 12, 260, 24, 7, 0), c, .8) + g.face(x, 260, .5, { cheek: false })));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 글쓰기', '머리띠 잇기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['머리띠와 큰 조각에 색칠해요.', '뒤 띠에 내 이름과 좋아하는 봄꽃을 써요.', '앞 띠와 뒤 띠를 네모 선을 따라 오려요.', '꽃, 나비, 튤립 조각을 네모 선 따라 오려 앞 띠 점선 자리에 붙여요.', '작은 잎 조각을 오려 빈 곳에 붙이고, 뒤 띠 풀칠 칸으로 두 띠를 이어 머리에 맞춰 붙여요.'],
    tip: '큰 조각은 아래쪽 절반만 띠에 붙이면 위로 쏙 올라와 보여요.' }
};
// 4학년: 잎 왕관 + 들추는 잎 덮개 + 겹쳐 붙이는 꽃
const crown = (g, y0, c) => { const pts = [[18, y0 + 30], [18, y0 + 26]]; [35, 70, 105, 140, 175].forEach((x, i) => { pts.push([x, y0 - 4], [x + 17.5, y0 + 24]); }); pts.pop(); pts.push([192, y0 + 26], [192, y0 + 56], [18, y0 + 56]); return g.P(rpoly(pts, [2, 2, 3, 6, 3, 6, 3, 6, 3, 6, 3, 2, 3, 3].map((r, i) => i === 0 ? 0 : r)), c); };
B4[4] = {
  act: '잎 덮개를 들추고 꽃을 겹쳐 붙이는 잎 왕관이에요',
  pages: [
    ['잎 왕관과 덮개', g => {
      let o = lab(g, 105, 62, '왕관 모양 선을 따라 오리고, 점선 자리에 조각을 붙여요');
      const Y = 78;
      o += crown(g, Y, 'leaf');
      [35, 105, 175].forEach(x => o += placeC(g, x, Y + 21, 9));
      [70, 140].forEach(x => o += place(g, rect(x - 9, Y + 18, 18, 5)) + tiny(g, x, Y + 29, '봄 낱말') + g.line(x - 10, Y + 37, x + 10, .4, INK));
      o += g.L(`M24 ${Y + 46}H186`, .4, 'tree2');
      o += g.T(105, Y + 52, '봄이 왔어요', 4.6);
      o += g.P(rect(18, 144, 174, 24, 6), 'mint') + g.glue(rect(176, 146, 14, 20, 2), 183, 155);
      [30, 52, 158].forEach(x => o += g.P(circ(x, 156, 1.8), 'white', .4));
      o += g.scis(18, 120, 90);
      o += lab(g, 58, 184, '들추는 잎 덮개 (위 풀칠 칸만 붙여요)', 3.2);
      o += leafFlap(g, 40, 188, 24, 22, 'tree') + leafFlap(g, 76, 188, 24, 22, 'tree');
      o += tiny(g, 58, 236, '덮개 아래 봄 낱말이 숨어요');
      o += tiny(g, 152, 186, '날개가 들리는 나비 (두 겹)');
      o += g.P(ell(137, 206, 12, 13), 'pink') + g.P(ell(167, 206, 12, 13), 'pink') + g.P(ell(139, 224, 9, 7), 'lav') + g.P(ell(165, 224, 9, 7), 'lav');
      o += `<path d="M146 197.4H158V228.4H146Z" fill="${g.fill('white')}"/>` + hatchR(146, 197.4, 12, 31) + g.L('M146 197.4H158M146 228.4H158M146 214.6V219.6M158 214.6V219.6', .9) + dash(g, 'M146 197.4V214.6M146 219.6V228.4M158 197.4V214.6M158 219.6V228.4');
      o += tiny(g, 152, 240, '날개: 가운데만 붙여요');
      o += g.P(rect(124, 248, 6, 26, 3), 'brown', .7) + g.L('M126 248Q122 242 118 242M128 248Q132 242 136 242', .55) + tiny(g, 134, 262, '몸통: 날개 위에 붙여요', 'start');
      o += lab(g, 58, 258, '작은 잎 조각', 3.2) + g.P(leafD(24, 266, 30, 6, 0), 'tree', .7) + g.P(leafD(62, 266, 30, 6, 0), 'leaf', .7);
      return o;
    }],
    ['겹쳐 붙이는 꽃', g => {
      let o = lab(g, 105, 62, '같은 줄 조각을 큰 것부터 겹쳐 붙여 도톰한 꽃을 만들어요');
      const set = (x0, y, t, big, mid, small, dy = 22) => tiny(g, x0 + 24, y - dy, t) + big(x0, y) + mid(x0 + 36, y) + small(x0 + 60, y);
      const ctr = c => (x, y) => g.P(circ(x, y, 6), c) + g.face(x, y, .5, { cheek: false });
      o += set(34, 100, '1. 벚꽃 (세 겹)', (x, y) => sakura(g, x, y, 17, 'lpink'), (x, y) => sakura(g, x, y, 11.5, 'pink'), ctr('gold'));
      o += set(126, 100, '2. 제비꽃 (세 겹)', (x, y) => flower(g, x, y, 16, 'lav'), (x, y) => flower(g, x, y, 11, 'white'), ctr('gold'));
      o += set(34, 156, '3. 해바라기 (세 겹)', (x, y) => flower(g, x, y, 17, 'yellow'), (x, y) => flower(g, x, y, 11.5, 'orange'), ctr('brown'), 23);
      o += tiny(g, 110, 135, '꽃 위에 앉히는 친구들', 'start') + ladybug(g, 122, 158, .9) + bee(g, 154, 160, 1) + H.butterfly(g, 184, 158, 1.05, 'lemon', 'mint');
      o += tiny(g, 92.5, 186, '튤립 (두 겹)') + H.tulip(g, 34, 204, 1.5, 'red') + H.tulip(g, 70, 204, 1.05, 'pink') + H.tulip(g, 118, 204, 1.5, 'purple') + H.tulip(g, 154, 204, 1.05, 'lav');
      o += lab(g, 106, 258.5, '가장자리를 꾸미는 잎', 3.2);
      [24, 52, 80, 108, 136, 164].forEach((x, i) => o += g.P(leafD(x, 266, 24, 6, 0), i % 2 ? 'tree' : 'leaf', .7));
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
      let o = lab(g, 105, 62, '잎은 아랫줄 점선에서 앞으로 접어 세우고, 점선 자리에 입체 조각을 붙여요', 3.2);
      // 잎이 달린 앞 띠
      const Y = 104;
      o += g.P(rect(18, Y, 174, 30, 4), 'mint');
      [34, 62, 90, 118, 146, 174].forEach((x, i) => o += g.P(`M${x - 7} ${Y + .6}C${x - 9} ${Y - 14} ${x - 5} ${Y - 26} ${x} ${Y - 31}C${x + 5} ${Y - 26} ${x + 9} ${Y - 14} ${x + 7} ${Y + .6}Z`, i % 2 ? 'tree' : 'leaf') + `<path d="M${x - 6.6} ${Y + .3}H${x + 6.6}" stroke="${g.fill(i % 2 ? 'tree' : 'leaf')}" stroke-width="1.4"/>` + dash(g, `M${x - 7.4} ${Y}H${x + 7.4}`) + g.L(`M${x} ${Y - 4}V${Y - 24}`, .4));
      o += tiny(g, 105, Y - 35, '잎 여섯 장 (앞으로 접어 세워요)');
      [48, 105, 162].forEach(x => o += placeC(g, x, Y + 15, 10));
      [76, 134].forEach(x => o += place(g, rect(x - 7, Y + 10, 14, 10)));
      o += g.P(rect(18, 144, 174, 24, 6), 'lemon') + g.glue(rect(176, 146, 14, 20, 2), 183, 155);
      o += g.scis(18, 118, 90);
      o += lab(g, 105, 184, '용수철 띠 (점선을 번갈아 앞뒤로 접어요)', 3.4);
      o += spring(g, 20, 188, 80, 'lemon') + spring(g, 110, 188, 80, 'lemon');
      o += lab(g, 105, 216, '용수철 끝에 붙이는 친구들', 3.4);
      o += H.butterfly(g, 40, 247, 1.9, 'sky', 'lemon') + H.butterfly(g, 90, 247, 1.9, 'pink', 'lav') + bee(g, 140, 249, 1.3) + ladybug(g, 178, 249, 1.05);
      return o;
    }],
    ['입체 꽃 조각', g => {
      let o = lab(g, 105, 62, '꽃잎 사이 굵은 선을 가운데까지 자르고, 풀 꽃잎을 옆 꽃잎 밑에 겹쳐 붙이면 고깔 꽃이 돼요', 3);
      const cone = (x, y, r, c, c2) => {
        let t = flower(g, x, y, r, c);
        const a = -Math.PI / 2 + Math.PI / 5;
        t += cut(g, `M${f(x + r * .815 * Math.cos(a))} ${f(y + r * .815 * Math.sin(a))}L${f(x + r * .44 * Math.cos(a))} ${f(y + r * .44 * Math.sin(a))}`);
        const b = -Math.PI / 2 + 2 * Math.PI / 5;
        t += `<circle cx="${f(x + r * .62 * Math.cos(b))}" cy="${f(y + r * .62 * Math.sin(b))}" r="${f(r * .3)}" fill="url(#hatch)" stroke="${INK}" stroke-width=".5"/>` + tiny(g, x + r * .62 * Math.cos(b), y + r * .62 * Math.sin(b) + 1, '풀');
        return t + g.face(x, y, r / 24, { cheek: false });
      };
      o += cone(40, 104, 25, 'pink') + cone(105, 104, 25, 'yellow') + cone(170, 104, 25, 'lav');
      o += tiny(g, 105, 146, '가운데 동그라미는 고깔 꽃 안쪽에 붙여요');
      [[40, 'gold'], [105, 'orange'], [170, 'gold']].forEach(([x, c]) => o += g.P(circ(x, 160, 7), c) + g.face(x, 160, .55, { cheek: false }));
      o += lab(g, 105, 196, '입체 잎 (가운데 점선을 골짜기로 접어요)', 3.4);
      [36, 82, 128, 174].forEach((x, i) => o += g.P(leafD(x - 18, 206, 36, 11, 0), i % 2 ? 'tree' : 'leaf') + dash(g, `M${x - 16} 206H${x + 16}`));
      o += lab(g, 105, 229.5, '세움 튤립 (아래 날개를 접어 띠 윗선에 세워요)', 3.4);
      [[40, 'red'], [105, 'pink'], [170, 'purple']].forEach(([x, c]) => o += baseBand(g, x, 267, 18, 'leaf') + standTab(g, x, 267, 18, 4.5) + H.tulip(g, x, 243, 1.05, c));
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '세우기', '고깔 입체 꽃', '용수철'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['앞 띠, 뒤 띠, 조각에 색칠하고 모양 선을 따라 오려요.', '잎 여섯 장을 아랫줄 점선에서 앞으로 접어 세워요.', '입체 꽃은 굵은 선을 가운데까지 자르고, 풀 꽃잎을 옆 꽃잎 밑에 겹쳐 붙여 고깔 꽃을 만들어요.', '고깔 꽃 안쪽에 가운데 동그라미를 붙이고, 띠의 점선 동그라미에 붙여요.', '용수철 띠를 번갈아 접어 점선 네모에 붙이고, 끝에 나비와 벌을 붙여요.', '입체 잎과 세움 튤립을 붙이고, 뒤 띠를 이어 머리에 맞춰 붙여요.'],
    tip: '고깔 꽃은 풀 꽃잎을 많이 겹칠수록 더 뾰족하게 솟아요.' }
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
    ['머리띠 두 줄', g => {
      let o = lab(g, 105, 60, '창문 두 곳과 길이 맞춤 칼집 세 줄은 선생님이 칼로 내요', 3.4);
      // 앞 띠 (왼쪽 끝에 길이 맞춤 칼집)
      o += g.P('M18 84Q18 70 32 70H178Q192 70 192 84V112H18Z', 'leaf');
      o += g.L('M24 78V104M30 78V104M36 78V104', 1.5);
      o += g.P(rect(44, 75, 38, 32, 4), 'lemon', .6) + g.door(49, 80, 28, 22, '열어요');
      o += g.P(circ(114, 91, 11), 'white', .6) + pin(g, 114, 91);
      o += g.P(rect(146, 75, 38, 32, 4), 'lemon', .6) + g.door(151, 80, 28, 22, '열어요');
      o += tiny(g, 105, 66, '앞 띠');
      // 뒤 띠 (왼쪽 풀칠, 오른쪽 끼우는 끝)
      o += g.P('M18 126H170L178 122H190V152H178L170 148H18Z', 'mint');
      o += g.glue(rect(20, 128, 14, 18, 2), 27, 137);
      o += tiny(g, 182, 158, '끼우는 끝') + tiny(g, 27, 158, '앞 띠 오른쪽 끝을 붙여요', 'start');
      o += g.scis(18, 96, 90);
      // 창문 뒤 쪽지
      o += lab(g, 105, 175, '창문 뒤 쪽지 (풀칠 칸만 붙여 창문 뒤에 대어요)', 3.4);
      [[22, '봄에 하고 싶은 일'], [112, '봄 친구에게 한마디']].forEach(([x, t]) => o += topTabCard(g, x, 184, 76, 32) + g.T(x + 38, 195, t, 3.4, { font: 'NanumGothic', weight: 800 }) + g.line(x + 6, 207, x + 70, .35));
      o += lab(g, 102, 230, '띠에 붙이는 조각', 3.4);
      o += H.tulip(g, 30, 246, 1.3, 'red') + H.tulip(g, 62, 246, 1.3, 'purple') + sakura(g, 98, 252, 13, 'lpink') + flower(g, 134, 252, 13, 'yellow') + ladybug(g, 172, 254, 1);
      return o;
    }],
    ['바람개비와 조각', g => {
      let o = lab(g, 105, 62, '바람개비는 굵은 선을 자르고, 점 있는 귀퉁이를 가운데로 모아 할핀으로 꽂아요', 3.1);
      o += pinwheel(g, 62, 132, 92);
      o += tiny(g, 62, 184, '점 네 개를 가운데로 모아요');
      o += tiny(g, 152, 76.5, '바람개비 가운데 꽃 (할핀 위에 붙여요)');
      o += flower(g, 152, 98, 16, 'pink') + g.face(152, 98, .7, { cheek: false });
      o += tiny(g, 153, 130.5, '모루 나비 (모루로 더듬이를 달아요)');
      o += H.butterfly(g, 134, 154, 1.4, 'sky', 'lemon') + H.butterfly(g, 172, 154, 1.4, 'pink', 'lav');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '바람개비', '칼집 창문', '길이 맞춤', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '할핀', '모루·리본 같은 재료', '칼(선생님)'],
    steps: ['앞 띠, 뒤 띠, 바람개비, 조각에 색칠하고 굵은 선을 따라 오려요.', '앞 띠의 창문 두 곳과 뒤 띠의 칼집 세 줄은 선생님이 칼로 잘라 주어요.', '창문 뒤 쪽지에 봄에 하고 싶은 일과 친구에게 한마디를 써서 창문 뒤에 붙여요.', '바람개비는 굵은 선을 자르고 점 있는 귀퉁이 네 개를 가운데로 모아 할핀으로 앞 띠 가운데에 꽂아요.', '모루로 나비 더듬이를 달아 모루 자리에 꽂고, 띠에 꽃 조각을 붙이고 리본을 묶어요.', '뒤 띠 풀칠 칸에 앞 띠 오른쪽 끝을 붙이고, 끼우는 끝을 내 머리에 맞는 칼집에 끼워요.'],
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
  act: '큰 카네이션에 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 92, 62, '카네이션 그림 둘레 네모 선을 따라 오려요');
    o += box(g, 22, 66, 136, 212);
    o += stemL(g, 92, 168, 226, 2.4);
    o += g.P(leafD(92, 206, 32, 9, 200), 'leaf') + g.P(leafD(92, 196, 30, 9, -20), 'leaf');
    o += carnation(g, 92, 122, 2.15);
    o += g.heart(36, 82, 1, 'pink', .6) + g.heart(148, 88, .8, 'red', .6) + g.sparkle(36, 178, 4) + g.sparkle(148, 170, 3.4);
    o += g.T(92, 246, '감사합니다', 10, { fill: 'red', stroke: true, sw: 1, bwFill: '#fff' });
    o += g.line(57, 266, 109, .6, INK) + g.T(113, 266, '올림', 5.4, { anchor: 'start' });
    o += g.scis(22, 140, 90, 1.2);
    o += lab(g, 180, 72, '꾸미기 조각');
    o += g.pc(0, [162, 78, 36, 36], g.heart(180, 97, 2.2, 'red') + g.face(180, 95, .6, { cheek: false }));
    o += g.pc(1, [162, 126, 36, 36], g.star(180, 144, 13, 'gold') + g.face(180, 145, .7));
    o += g.pc(2, [162, 174, 36, 36], carnation(g, 180, 190, .55, 'pink', 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['큰 카네이션 그림에 색칠해요.', '카네이션 그림 둘레 네모 선을 따라 오려요.', '아래 줄에 내 이름을 써서 누가 드리는지 알려요.', '꾸미기 조각 세 개를 네모 선대로 오려 그림에 붙여요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
C5[2] = {
  act: '카네이션과 리본을 오려 꽃바구니에 붙여요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '큰 조각을 오려 꽃바구니 점선 자리에 붙여요');
    o += box(g, 14, 66, 120, 210);
    o += stemL(g, 48, 140, 172, 1.6) + stemL(g, 100, 140, 172, 1.6);
    o += g.P(leafD(48, 160, 16, 5, 200), 'leaf', .7) + g.P(leafD(100, 160, 16, 5, -20), 'leaf', .7);
    [[48, 112], [100, 112]].forEach(([x, y]) => o += placeC(g, x, y, 21) + tiny(g, x, y + 1, '카네이션'));
    o += g.P(rpoly([[20, 168], [128, 168], [118, 270], [30, 270]], [6, 6, 12, 12]), 'tan');
    [184, 200, 216, 232, 248].forEach(y => { const k = 10 * (y - 168) / 102; o += g.L(`M${f(20 + k + 3)} ${y}H${f(128 - k - 3)}`, .4, 'brown'); });
    o += place(g, rect(56, 172, 36, 20, 5));
    o += g.P(rect(32, 198, 84, 64, 6), 'cream');
    o += write(g, 38, 210, '사랑하는', 92, 3.8, 9) + g.T(110, 210, '께', 3.8, { anchor: 'end', font: 'NanumGothic', weight: 700 });
    o += write(g, 38, 228, '고맙습니다', 110, 3.8, 9) + write(g, 38, 246, '드리는 사람', 110, 3.6, 9);
    o += g.scis(14, 140, 90, 1.1);
    o += lab(g, 168, 66, '오려 붙일 큰 조각');
    o += g.pc(0, [138, 70, 60, 62], carnation(g, 168, 100, 1.05, 'red', 'pink'));
    o += g.pc(1, [138, 136, 60, 62], carnation(g, 168, 166, 1.05, 'pink', 'lpink'));
    o += g.pc(2, [138, 202, 60, 40], bow(g, 168, 218, 1.3, 'red'));
    o += g.pc(3, [138, 246, 28, 28], g.heart(152, 261, 1.4, 'pink'));
    o += g.pc(4, [170, 246, 28, 28], g.star(184, 260, 9, 'gold'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '짧은 편지'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['꽃바구니 그림과 조각에 색칠해요.', '꽃바구니 그림을 네모 선을 따라 오려요.', '카네이션 두 송이를 네모 선 따라 오려 줄기 위 점선 동그라미에 붙여요.', '리본 조각을 오려 바구니 위 점선 자리에 붙이고, 하트와 별로 꾸며요.', '바구니 칸에 받는 분과 고마운 마음, 내 이름을 써요.'],
    tip: '카네이션 조각은 점선 동그라미에 먼저 대어 보고 붙이면 줄기와 잘 이어져요.' }
};
C5[4] = {
  act: '겹친 카네이션을 꽃병 주머니에 꽂는 카드예요',
  pages: [
    ['카드 판', g => {
      let o = lab(g, 105, 62, '카드를 오려 아래 점선 자리에 꽃병 주머니를 붙여요');
      o += g.P(rect(20, 66, 170, 210, 8), 'cream') + g.P(rect(26, 72, 158, 198, 6), 'white', .5);
      o += g.T(36, 88, '사랑하는', 5.4, { anchor: 'start' }) + g.line(66, 90, 150, .4, INK) + g.T(154, 88, '께', 5.4, { anchor: 'start' });
      o += g.sparkle(44, 130, 4) + g.sparkle(166, 128, 4) + g.heart(60, 108, .8, 'pink', .55) + g.heart(152, 110, .8, 'red', .55) + g.sparkle(105, 140, 3);
      o += place(g, rpoly([[49, 170], [161, 170], [149, 252], [61, 252]], [3, 3, 3, 3]));
      o += g.line(108, 266, 150, .4, INK) + g.T(154, 266, '올림', 4.6, { anchor: 'start' });
      o += g.scis(20, 160, 90);
      return o;
    }],
    ['꽃병과 꽃 조각', g => {
      let o = lab(g, 105, 62, '모양 선을 따라 오려 겹쳐 붙이고, 꽃병 주머니에 꽂아요');
      // 꽃병 주머니
      let vase = tiny(g, 78, 72, '꽃병 주머니 (날개 세 개에 풀칠)');
      vase += H.flap(g, [[22, 76], [34, 158], [28, 154], [16, 80]], 'glue') + H.flap(g, [[122, 158], [134, 76], [140, 80], [128, 154]], 'glue') + H.flap(g, [[34, 158], [122, 158], [117, 165], [39, 165]], 'glue');
      vase += `<path d="M22 76H134L122 158H34Z" fill="${g.fill('sky')}"/>` + g.L('M22 76H134', .85) + dash(g, 'M22 76L34 158H122L134 76');
      vase += g.T(78, 96, '감사합니다', 6, { fill: 'red', stroke: true, sw: .8, bwFill: '#fff' });
      vase += place(g, rect(63, 108, 30, 6)) + g.T(78, 130, '사랑해요', 5) + g.face(78, 137, .9);
      o += `<g transform="translate(-4 0)">${vase}</g>`;
      // 줄기 세 개
      o += tiny(g, 169, 79.5, '줄기 세 개 (꽃병에 꽂아요)');
      [151, 169, 187].forEach((x, i) => o += g.P(leafD(x, 130 + i * 4, 11, 4, i < 2 ? -140 : -40), 'leaf', .6) + g.P(rect(x - 2.6, 90, 5.2, 70, 2.4), 'tree2', .7) + calyx(g, x, 76, .8));
      // 꽃잎 두 겹 세 송이
      o += lab(g, 79, 176, '카네이션 꽃잎 (큰 꽃잎 위에 작은 꽃잎을 겹쳐요)', 3.2);
      [[34, 'red', 'pink'], [80, 'pink', 'lpink'], [126, 'peach', 'lemon']].forEach(([x, c, c2]) => { o += fan(g, x, 202, 1, 22, 17.5, c) + fan(g, x, 228, 1, 16, 12.5, c2) + g.face(x, 230, 1, { cheek: false }); });
      // 하트 덮개
      o += tiny(g, 172, 180, '하트 덮개 (풀칠 칸만 붙여요)');
      o += topTabCard(g, 156, 194, 32, 28, 'lpink') + g.heart(172, 209, 2.4, 'red');
      // 메시지 잎
      o += lab(g, 105, 255, '마음 잎 쪽지 (줄기에 붙여요)', 3.2);
      [[40, '건강하세요'], [105, '고맙습니다'], [170, '사랑해요']].forEach(([x, t]) => o += g.P(leafD(x - 26, 264, 52, 9, 0), 'leaf') + g.T(x, 265.5, t, 3.6, { font: 'NanumGothic', weight: 800 }));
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
      let o = lab(g, 105, 58, '반으로 접고 굵은 선 네 줄을 잘라 두 칸을 안쪽으로 밀어 넣어요', 3.3);
      o += g.P(rect(14, 64, 182, 212, 6), 'lpink') + g.P(rect(20, 70, 170, 200, 4), 'white', .5);
      o += fillR(g, 30, 156, 32, 28, 'lemon') + fillR(g, 84, 144, 90, 52, 'mint');
      o += dash(g, 'M14 170H30M62 170H84M174 170H196M30 156H62M30 184H62M84 144H174M84 196H174');
      o += `<path d="M30 170H62M84 170H174" stroke="${g.bw ? INK : '#D9534F'}" stroke-width=".6" stroke-dasharray="1 1.4 .2 1.4" fill="none"/>`;
      o += cut(g, 'M30 156V184M62 156V184M84 144V196M174 144V196');
      o += g.T(30, 86, '사랑하는', 5.4, { anchor: 'start' }) + g.line(58, 88, 120, .4, INK) + g.T(124, 86, '께', 5.4, { anchor: 'start' });
      [102, 116, 130].forEach(y => o += g.line(30, y, 180, .35));
      o += carnation(g, 172, 84, .38, 'pink', 'lpink');
      [212, 226, 240, 254].forEach(y => o += g.line(30, y, 180, .35));
      o += g.line(120, 266, 160, .4, INK) + g.T(164, 266, '올림', 4.6, { anchor: 'start' });
      return o;
    }],
    ['튀어나올 조각', g => {
      let o = lab(g, 105, 62, '조각을 오려 튀어나오는 칸 앞면에 붙여요');
      o += tiny(g, 55.5, 74, '꽃다발 (큰 칸에)');
      o += bouquet(g, 56, 112, 1.35);
      o += tiny(g, 151, 74, '말 띠 (작은 칸에)');
      o += g.P(rpoly([[116, 78], [186, 78], [180, 88], [186, 98], [116, 98], [122, 88]], 2), 'gold') + g.T(151, 91.5, '감사합니다', 5.6);
      o += tiny(g, 150, 110, '세우는 하트 (날개를 접어 바닥에 세워요)');
      [[126, 'red'], [150, 'pink'], [174, 'red']].forEach(([x, c]) => o += baseBand(g, x, 132, 14, 'lpink') + standTab(g, x, 132, 14, 4) + g.heart(x, 124, 1.6, c) + g.face(x, 122, .45, { cheek: false }));
      o += tiny(g, 149.5, 154, '작은 카네이션 (용수철 끝에 붙여요)');
      o += carnation(g, 128, 170, .55, 'pink', 'lpink') + carnation(g, 172, 170, .55, 'red', 'peach');
      o += lab(g, 105, 214, '용수철 띠 (점선을 번갈아 앞뒤로 접어 조각 뒤에 붙이면 톡 튀어나와요)', 3);
      o += spring(g, 20, 218, 80, 'lpink') + spring(g, 110, 218, 80, 'lpink');
      o += lab(g, 110, 248.5, '카드 겉면 꾸미기 조각', 3.2);
      o += g.heart(36, 262, 1.6, 'red') + g.star(66, 262, 8, 'gold') + bow(g, 100, 260, .9, 'pink') + g.sparkle(132, 262, 6) + g.heart(160, 262, 1.6, 'pink') + g.star(186, 262, 7, 'gold');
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
      let o = lab(g, 105, 58, '세로 가운데 점선으로 반 접어요. 창 두 곳은 선생님이 칼로 내요', 3.4);
      o += g.P(rect(14, 64, 182, 212, 6), 'lav') + g.P(rect(20, 70, 170, 200, 4), 'white', .5);
      o += dash(g, 'M105 64V276') + tiny(g, 108, 75, '골짜기 접기', 'start');
      // 왼쪽 안쪽: 비밀 편지 창문 + 글
      o += g.T(26, 88, '사랑하는', 5, { anchor: 'start' }) + g.line(52, 90, 92, .4, INK) + g.T(94, 88, '께', 5, { anchor: 'start' });
      o += g.P(rect(28, 98, 66, 46, 5), 'lpink', .6) + g.door(34, 106, 54, 32);
      [160, 172, 184, 196].forEach(y => o += g.line(28, y, 96, .35));
      // 브이 날개 자리
      const V = (sx) => { const x1 = 105 + sx * 4, x2 = 105 + sx * 34; return place(g, `M${x1} 214L${x2} 254`) + place(g, `M${f(x1 + sx * 8)} 212L${f(x2 + sx * 8)} 252`); };
      o += V(-1) + V(1) + tiny(g, 64, 206, '꽃다발 날개 붙이는 곳') + tiny(g, 70, 262, '왼쪽 날개') + tiny(g, 140, 262, '오른쪽 날개');
      // 오른쪽: 당기면 바뀌는 말 창
      o += g.P(rect(118, 94, 66, 40, 5), 'lemon', .6);
      o += cut(g, rect(126, 104, 50, 18, 3));
      o += g.line(120, 150, 180, .35) + g.line(120, 162, 180, .35) + g.line(120, 174, 160, .35) + g.T(164, 174, '올림', 3.8, { anchor: 'start' });
      return o;
    }],
    ['꽃다발과 움직이는 띠', g => {
      let o = lab(g, 105, 62, '꽃다발은 가운데를 산으로 접고 아래 날개를 브이 자리에 붙여요', 3.4);
      // 브이 접기 꽃다발
      o += bouquet(g, 64, 106, 1.45);
      { const wy = 106 + 52 * 1.45, wl = 64 - 6 * 1.45, wr = 64 + 6 * 1.45;
        o += `<path d="M${f(wl - 1)} ${f(wy - 1)}H${f(wr + 1)}V${f(wy)}H${f(wl - 1)}Z" fill="${g.fill('lav')}"/><path d="M${f(wl)} ${f(wy)}H${f(wr)}V${f(wy + .8)}H${f(wl)}Z" fill="#fff"/>`;
        o += hatchP([[wl, wy], [64, wy], [64, wy + 8], [34, 210], [28, 202]]) + hatchP([[wr, wy], [64, wy], [64, wy + 8], [94, 210], [100, 202]]);
        o += g.L(`M${f(wl)} ${f(wy)}L28 202L34 210L64 ${f(wy + 8)}L94 210L100 202L${f(wr)} ${f(wy)}`, .8) + dash(g, `M${f(wl)} ${f(wy)}H${f(wr)}`);
        o += dash(g, `M64 ${f(106 + 18 * 1.45)}V${f(wy + 8)}`); }
      // 비밀 편지 쪽지
      o += tiny(g, 157, 71, '창문 뒤 비밀 편지 (풀칠 칸만 붙여요)');
      o += topTabCard(g, 120, 80, 74, 40) + [94, 104, 114].map(y => g.line(126, y, 188, .35)).join('');
      // 띠 고리
      o += tiny(g, 157, 192, '띠 고리 두 개 (양 끝만 카드 뒤에 붙여요)');
      [196, 208].forEach(y => o += `<path d="${rect(124, y, 66, 8, 2)}" fill="${g.fill('mint')}"/>` + hatchR(124.5, y + .5, 7.5, 7) + hatchR(182, y + .5, 7.5, 7) + g.P(rect(124, y, 66, 8, 2), null) + dash(g, `M132 ${y}V${y + 8}M182 ${y}V${y + 8}`));
      // 당기는 띠
      o += lab(g, 104, 234, '당기는 띠 (말 창 뒤에 대고 띠 고리 사이로 끼워요)', 3.2);
      o += g.P(rect(22, 238, 138, 24, 4), 'lemon') + g.P(rect(160, 241, 26, 18, 5), 'pink');
      o += g.P(rect(32, 241, 54, 18, 3), 'white', .5) + g.T(59, 251.5, '고맙습니다', 4.2);
      o += g.P(rect(94, 241, 54, 18, 3), 'white', .5) + g.T(121, 251.5, '사랑해요', 4.4);
      o += tiny(g, 22, 270, '처음에는 사랑해요, 당기면 고맙습니다가 보여요', 'start');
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
  if (o.date !== false) r += g.T(cx, y + h - 3.6, '사용한 날 ___월 ___일', 2.6, { font: 'NanumGothic', weight: 700, fill: SUB });
  return r;
};
const K5 = {};
K5[1] = {
  act: '표지와 큰 쿠폰 네 장을 색칠하고 네모 선을 따라 오려요',
  pages: [['', g => {
    let o = lab(g, 105, 62, '표지와 쿠폰을 네모 선을 따라 오려요');
    o += box(g, 16, 66, 178, 56);
    o += g.P(rect(20, 70, 170, 48, 6), 'red') + g.P(rect(25, 75, 160, 38, 4), 'cream', .55);
    o += carnation(g, 48, 90, .62, 'red', 'pink') + carnation(g, 162, 90, .62, 'pink', 'lpink');
    o += g.T(105, 92, '사랑의 효도 쿠폰', 8.4);
    o += g.line(76, 106, 120, .6, INK) + g.T(124, 106, '드림', 5, { anchor: 'start' });
    const L = [[0, 16, 128], [4, 108, 128], [1, 16, 184], [3, 108, 184]];
    L.forEach(([k, x, y]) => { const [t, c, ic] = CP[k]; o += box(g, x, y, 86, 52) + `<g>${coupon(g, x + 4, y + 4, 78, 44, t, c, ic, { ts: 5 })}</g>`; });
    o += g.scis(16, 150, 90, 1.2);
    o += lab(g, 105, 244, '꾸미기 스티커');
    o += g.pc(0, [42, 248, 36, 32], g.heart(60, 265, 1.8, 'red'));
    o += g.pc(1, [87, 248, 36, 32], g.star(105, 264, 11, 'gold') + g.face(105, 265, .6));
    o += g.pc(2, [132, 248, 36, 32], carnation(g, 150, 260, .42, 'pink', 'lpink'));
    return o;
  }]],
  info: { time: '40분', does: ['색칠', '네모 선 오리기', '이름 쓰기'], mats: ['색연필이나 사인펜', '가위', '스테이플러(선생님)'],
    steps: ['표지와 쿠폰 네 장에 색칠해요.', '표지 아래 줄에 내 이름을 써요.', '표지와 쿠폰을 네모 선을 따라 오려요.', '꾸미기 스티커를 오려 표지와 쿠폰에 붙여요.', '표지를 맨 위에 두고 쿠폰을 겹쳐 선생님이 왼쪽을 스테이플러로 찍어 주어요.'],
    tip: '1학년은 모양을 따라 오리지 않고 네모 선만 오려도 돼요.' }
};
K5[2] = {
  act: '표지에 큰 조각을 붙이고 쿠폰 두 장은 내가 정해 써요',
  pages: [
    ['표지와 큰 조각', g => {
      let o = lab(g, 105, 62, '표지를 오리고, 큰 조각 세 개를 오려 점선 자리에 붙여요');
      o += box(g, 16, 66, 178, 104);
      o += g.P(rect(20, 70, 170, 96, 7), 'red') + g.P(rect(26, 76, 158, 84, 5), 'cream', .55);
      o += placeC(g, 52, 104, 20) + tiny(g, 52, 105, '카네이션');
      o += placeC(g, 160, 104, 16) + tiny(g, 160, 105, '하트');
      o += g.T(106, 98, '사랑의', 7) + g.T(106, 110, '효도 쿠폰', 7);
      o += place(g, rect(76, 116, 60, 14, 5));
      o += write(g, 34, 138, '사랑하는', 104, 3.8, 9) + g.T(108, 138, '께', 3.8, { anchor: 'start', font: 'NanumGothic', weight: 700 });
      o += write(g, 116, 138, '드리는 사람', 176, 3.8, 9);
      o += g.scis(16, 118, 90, 1.1);
      o += lab(g, 105, 184, '오려 붙일 큰 조각');
      o += g.pc(0, [24, 188, 50, 58], carnation(g, 49, 212, .95, 'red', 'pink'));
      o += g.pc(1, [80, 188, 50, 58], g.heart(105, 218, 3.3, 'pink') + g.face(105, 214, .8, { cheek: false }));
      o += g.pc(2, [136, 188, 50, 58], bow(g, 161, 212, 1.15, 'red'));
      o += lab(g, 105, 256, '꾸미기 스티커', 3.2);
      o += g.pc(3, [56, 260, 30, 20], g.star(71, 270, 6.5, 'gold')) + g.pc(4, [124, 260, 30, 20], g.heart(139, 271, 1, 'red'));
      return o;
    }],
    ['쿠폰 여섯 장', g => {
      let o = lab(g, 105, 62, '쿠폰을 네모 선을 따라 오리고, 빈 쿠폰 두 장에는 내가 정한 일을 써요');
      CP.forEach(([t, c, ic], i) => { const x = 16 + (i % 2) * 92, y = 68 + Math.floor(i / 2) * 70; o += box(g, x, y, 86, 64) + coupon(g, x + 4, y + 4, 78, 56, i >= 4 ? '' : t, c, ic, { ts: 4.8 }); });
      o += g.scis(16, 140, 90, 1.1);
      return o;
    }]
  ],
  info: { time: '40분', does: ['색칠', '큰 조각 오려 붙이기', '쿠폰 쓰기'], mats: ['색연필이나 사인펜', '가위', '풀', '스테이플러(선생님)'],
    steps: ['표지, 큰 조각, 쿠폰에 색칠해요.', '표지와 쿠폰을 네모 선을 따라 오려요.', '카네이션, 하트, 리본 조각을 오려 표지 점선 자리에 붙이고, 별과 하트 스티커로 꾸며요.', '표지에 받는 분과 내 이름을 쓰고, 빈 쿠폰 두 장에 내가 정한 일을 써요.', '표지를 맨 위에 두고 쿠폰을 겹쳐 선생님이 왼쪽을 스테이플러로 찍어 주어요.'],
    tip: '빈 쿠폰에는 내가 정말 할 수 있는 일을 써야 약속을 지킬 수 있어요.' }
};
K5[4] = {
  act: '주머니가 있는 쿠폰 지갑과 덮개를 들추는 쿠폰이에요',
  pages: [
    ['쿠폰 지갑', g => {
      let o = lab(g, 105, 62, '지갑을 가운데 점선에서 반 접고, 오른쪽 안에 주머니를 붙여요');
      o += g.P(rect(20, 68, 170, 104, 7), 'lpink') + g.P(rect(25, 73, 75, 94, 5), 'white', .5) + g.P(rect(110, 73, 75, 94, 5), 'white', .5);
      o += dash(g, 'M105 68V172') + tiny(g, 105, 66.5, '접기');
      o += g.T(62, 86, '사랑하는', 4.8) + g.line(36, 98, 82, .4, INK) + g.T(86, 98, '께', 4.4, { anchor: 'start' });
      [112, 124, 136, 148].forEach(y => o += g.line(32, y, 94, .35));
      o += g.line(52, 160, 82, .4, INK) + g.T(86, 160, '드림', 3.8, { anchor: 'start' });
      o += place(g, rect(112, 104, 71, 56, 5));
      o += g.scis(20, 120, 90);
      // 주머니
      o += tiny(g, 57.5, 184, '주머니 (날개 세 개에 풀칠)');
      o += H.flap(g, [[22, 188], [22, 242], [16, 238], [16, 192]], 'glue') + H.flap(g, [[93, 242], [93, 188], [99, 192], [99, 238]], 'glue') + H.flap(g, [[22, 242], [93, 242], [88, 249], [27, 249]], 'glue');
      o += fillR(g, 22, 188, 71, 54, 'red') + g.L('M22 188H93', .85) + dash(g, 'M22 188V242H93V188') + g.T(57.5, 214, '효도 쿠폰', 5.4, { fill: 'white', stroke: true, sw: .8, bwFill: '#fff' }) + g.heart(57.5, 230, 1.1, 'pink', .55);
      // 겉표지
      o += tiny(g, 150, 182, '겉표지 (지갑 바깥 왼쪽에 붙여요)');
      o += g.P(rect(112, 186, 76, 90, 6), 'red') + g.P(rect(117, 191, 66, 80, 4), 'cream', .55);
      o += placeC(g, 150, 218, 17);
      o += g.T(150, 248, '사랑의 효도 쿠폰', 4.4) + g.line(128, 262, 160, .35, INK) + g.T(163, 262, '드림', 3.4, { anchor: 'start', font: 'NanumGothic', weight: 700 });
      return o;
    }],
    ['들추는 쿠폰', g => {
      let o = lab(g, 105, 62, '쿠폰의 덮개를 점선에서 접어 내려 그림을 가려요. 들추면 무슨 쿠폰인지 보여요', 3.1);
      const ks = [0, 4, 1, 5];
      ks.forEach((k, i) => {
        const [t, c, ic] = CP[k]; const x = 26 + (i % 2) * 90, y = 70 + Math.floor(i / 2) * 80;
        const fl = `M${x + 18} ${y + 28}V${y + 5}Q${x + 18} ${y} ${x + 23} ${y}H${x + 57}Q${x + 62} ${y} ${x + 62} ${y + 5}V${y + 28}`;
        o += coupon(g, x, y + 28, 68, 44, k === 5 ? '' : t, c, ic, { ts: 3.8 });
        o += `<path d="M${x + 18} ${y + 28}H${x + 62}" stroke="${g.fill(c)}" stroke-width="1.8"/>` + `<path d="${fl}Z" fill="${g.fill('white')}"/>` + g.L(fl) + dash(g, `M${x + 18} ${y + 28}H${x + 62}`);
        o += g.T(x + 40, y + 12, '무슨 쿠폰일까요?', 3.2, { font: 'NanumGothic', weight: 800 }) + g.heart(x + 32, y + 21, .7, 'pink', .5) + g.star(x + 48, y + 21, 3, 'gold', .5);
      });
      o += tiny(g, 105, 236, '소원 쿠폰에는 들어 드릴 소원을 직접 써요');
      o += lab(g, 106.5, 243, '겹쳐 붙이는 카네이션 (큰 것부터 세 겹)', 3.2);
      o += fan(g, 50, 268, .95, 22, 17.5, 'red') + fan(g, 100, 268, .95, 16, 12.5, 'pink') + calyx(g, 140, 252, 1) + g.face(140, 262, .8, { cheek: false }) + g.heart(176, 264, 1.5, 'red');
      return o;
    }]
  ],
  info: { time: '80분(2차시)', does: ['색칠', '모양 따라 오리기', '주머니 만들기', '들추는 덮개', '겹쳐 붙이기'], mats: ['색연필이나 사인펜', '가위', '풀'],
    steps: ['지갑, 주머니, 겉표지, 쿠폰에 색칠하고 모양 선을 따라 오려요.', '지갑 왼쪽 안에 고마운 마음을 쓰고, 주머니는 날개 세 개만 풀칠해 오른쪽 점선 자리에 붙여요.', '겉표지에 카네이션을 큰 것부터 세 겹 겹쳐 붙이고, 지갑 바깥 왼쪽에 붙여요.', '쿠폰마다 덮개를 점선에서 접어 내려 그림을 가리고, 소원 쿠폰에 소원을 써요.', '지갑을 반 접고 쿠폰을 주머니에 꽂아요.'],
    tip: '덮개 쿠폰을 하나씩 들추며 고르면 받는 분이 더 즐거워해요.' }
};
K5[5] = {
  act: '세모 기둥에 쿠폰을 걸어 넘기는 탁상 쿠폰 달력이에요',
  pages: [
    ['세모 받침대', g => {
      let o = lab(g, 105, 60, '받침대를 오려 점선을 접고 세모 기둥으로 세워요. 구멍은 선생님이 뚫어 주어요', 3.2);
      const x = 61, w = 88;
      o += hatchR(x + 4, 70, w - 8, 10) + g.L(`M${x} 80L${x + 4} 70H${x + w - 4}L${x + w} 80`, .95);
      o += fillR(g, x, 80, w, 56, 'lpink') + fillR(g, x, 136, w, 56, 'cream') + fillR(g, x, 192, w, 34, 'pink');
      o += g.L(`M${x} 80V226H${x + w}V80`, .95);
      o += dash(g, `M${x} 80H${x + w}M${x} 136H${x + w}M${x} 192H${x + w}`);
      o += g.T(x + w / 2, 100, '사랑하는', 4.4) + g.line(x + 14, 118, x + w - 22, .4, INK) + g.T(x + w - 18, 117.5, '께', 4, { anchor: 'start' }) + g.line(x + 10, 128, x + w - 10, .35);
      o += hole(g, x + 20, 142, 2.6) + hole(g, x + w - 8, 142, 2.6);
      o += carnation(g, x + w / 2, 172, .55, 'red', 'pink');
      o += g.scis(61, 150, 90);
      // 왼쪽: 고리 띠
      o += tiny(g, 34, 72, '종이 고리 띠');
      [26, 42].forEach(xx => o += g.P(rect(xx - 4, 76, 8, 70, 2), 'gold') + g.glue(rect(xx - 4, 136, 8, 10, 1.5)));
      o += tiny(g, 34, 154, '구멍에 끼워') + tiny(g, 34, 159, '고리로 붙여요');
      // 오른쪽: 세우는 하트
      o += tiny(g, 174, 72, '세우는 장식');
      [[174, 92, 'red'], [174, 132, 'pink']].forEach(([xx, yy, c]) => o += baseBand(g, xx, yy + 10, 16, 'lpink') + standTab(g, xx, yy + 10, 16, 4.5) + g.heart(xx, yy, 2, c) + g.face(xx, yy - 2, .55, { cheek: false }));
      o += baseBand(g, 174, 182, 16, 'lpink') + standTab(g, 174, 182, 16, 4.5) + carnation(g, 174, 170, .5, 'pink', 'lpink');
      return o;
    }],
    ['걸어 넘기는 쿠폰', g => {
      let o = lab(g, 105, 62, '쿠폰을 오려 위쪽 구멍을 받침대 꼭대기 구멍에 맞춰 걸어요');
      const L = [['표지', 'red', null], ...CP.slice(0, 5)];
      L.forEach(([t, c, ic], i) => {
        const x = 16 + (i % 2) * 92, y = 70 + Math.floor(i / 2) * 58;
        if (!ic) { o += g.P(rect(x, y, 88, 52, 5), 'red') + g.P(rect(x + 4, y + 8, 80, 40, 4), 'cream', .55) + carnation(g, x + 18, y + 24, .42, 'red', 'pink') + g.T(x + 54, y + 26, '사랑의', 5.4) + g.T(x + 54, y + 36, '효도 쿠폰', 5.4) + g.line(x + 34, y + 44, x + 62, .35, INK) + g.T(x + 65, y + 44, '드림', 3.2, { anchor: 'start', font: 'NanumGothic', weight: 700 }); }
        else o += coupon(g, x, y, 88, 52, i === 5 ? '' : t, c, ic);
        o += hole(g, x + 20, y + 5, 2.2) + hole(g, x + 80, y + 5, 2.2);
      });
      o += tiny(g, 154, 244, '마지막 쿠폰에는 내가 정한 일을 써요');
      o += lab(g, 105, 257, '쿠폰 뒤 꾸미기 조각', 3.2);
      o += g.heart(40, 271, 1.6, 'red') + g.star(72, 270, 7, 'gold') + bow(g, 105, 268, .8, 'pink') + g.sparkle(138, 270, 5.5) + g.heart(170, 271, 1.6, 'pink');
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
      let o = lab(g, 105, 60, '겉 상자와 서랍을 오려 접어요. 창문은 선생님이 칼로 내요', 3.4);
      // 겉 상자 (세로 띠)
      const x = 18, w = 80;
      o += fillR(g, x, 70, w, 52, 'lpink') + fillR(g, x, 122, w, 22, 'pink') + fillR(g, x, 144, w, 52, 'cream') + fillR(g, x, 196, w, 22, 'pink') + hatchR(x + 3, 218, w - 6, 9);
      o += g.L(`M${x} 218V70H${x + w}V218L${x + w - 3} 227H${x + 3}L${x} 218Z`, .95);
      o += dash(g, `M${x} 122H${x + w}M${x} 144H${x + w}M${x} 196H${x + w}M${x} 218H${x + w}`);
      o += g.T(x + 22, 84, '효도 쿠폰', 5) + g.T(x + 22, 93, '서랍', 5) + carnation(g, x + 22, 108, .36, 'red', 'pink');
      o += g.P(rect(x + 44, 74, 32, 30, 4), 'white', .6) + g.door(x + 48, 82, 24, 18);
      o += tiny(g, x + w / 2, 135, '옆면');
      o += g.T(x + w / 2, 158, '사랑하는', 4.4) + g.line(x + 10, 172, x + w - 14, .4, INK) + g.T(x + w - 12, 171.5, '께', 3.8, { anchor: 'start' }) + g.line(x + 10, 184, x + w - 10, .35);
      o += tiny(g, x + w / 2, 209, '옆면') + tiny(g, x + w / 2, 224.5, '풀');
      o += tiny(g, x + w / 2, 66, '겉 상자 (윗면 · 옆면 · 밑면 · 옆면)');
      o += g.scis(18, 150, 90);
      // 서랍 전개도
      const bx = 130, by = 92, bw = 48, bl = 76, d = 18;
      o += tiny(g, 154, 70, '서랍');
      o += hatchP([[bx, by - d], [bx - 6, by - d + 3], [bx - 6, by - 3], [bx, by]]) + hatchP([[bx + bw, by - d], [bx + bw + 6, by - d + 3], [bx + bw + 6, by - 3], [bx + bw, by]]);
      o += hatchP([[bx, by + bl], [bx - 6, by + bl + 3], [bx - 6, by + bl + d - 3], [bx, by + bl + d]]) + hatchP([[bx + bw, by + bl], [bx + bw + 6, by + bl + 3], [bx + bw + 6, by + bl + d - 3], [bx + bw, by + bl + d]]);
      o += fillR(g, bx, by, bw, bl, 'lemon') + fillR(g, bx, by - d, bw, d, 'mint') + fillR(g, bx, by + bl, bw, d, 'mint') + fillR(g, bx - d, by, d, bl, 'mint') + fillR(g, bx + bw, by, d, bl, 'mint');
      o += g.L(`M${bx} ${by - d}H${bx + bw}L${bx + bw + 6} ${by - d + 3}V${by - 3}L${bx + bw} ${by}H${bx + bw + d}V${by + bl}H${bx + bw}L${bx + bw + 6} ${by + bl + 3}V${by + bl + d - 3}L${bx + bw} ${by + bl + d}H${bx}L${bx - 6} ${by + bl + d - 3}V${by + bl + 3}L${bx} ${by + bl}H${bx - d}V${by}H${bx}L${bx - 6} ${by - 3}V${by - d + 3}Z`, .95);
      o += dash(g, `M${bx} ${by}H${bx + bw}V${by + bl}H${bx}Z M${bx} ${by - d}V${by}M${bx + bw} ${by - d}V${by}M${bx} ${by + bl}V${by + bl + d}M${bx + bw} ${by + bl}V${by + bl + d}`);
      o += tiny(g, bx + bw / 2, by + bl + d + 5, '앞 벽 (리본 손잡이)');
      o += lab(g, 60, 245, '겉 상자 꾸미기 조각', 3) + H.butterfly(g, 38, 262, .9) + g.heart(66, 262, 1.4, 'red') + g.star(88, 262, 6, 'gold');
      return o;
    }],
    ['서랍 속 쿠폰', g => {
      let o = lab(g, 105, 62, '쿠폰을 오려 서랍에 차곡차곡 담아요');
      CP.forEach(([t, c, ic], i) => { const x = 22 + (i % 2) * 90, y = 70 + Math.floor(i / 2) * 50; o += coupon(g, x, y, 76, 44, i === 5 ? '' : t, c, ic, { ts: 3.8 }); });
      o += tiny(g, 150, 225, '마지막 쿠폰에는 내가 정한 일을 써요');
      o += tiny(g, 56, 225, '쿠폰 뒤 꾸미기 조각');
      o += g.heart(26, 240, 1.2, 'red') + g.star(46, 240, 5.5, 'gold') + g.heart(66, 240, 1.2, 'pink') + carnation(g, 86, 236, .28, 'red', 'pink');
      return o;
    }]
  ],
  info: { time: '120분(3차시)', does: ['색칠', '모양 따라 오리기', '서랍 상자', '칼집 창문', '여러 재료'], mats: ['색연필이나 사인펜', '가위', '풀', '자', '털실·단추·리본 같은 재료', '칼(선생님)'],
    steps: ['겉 상자, 서랍, 쿠폰에 색칠하고 굵은 선을 따라 오려요.', '겉 상자 윗면의 창문은 선생님이 칼로 세 변을 잘라 주어요.', '서랍 벽 네 개를 세우고 풀칠 날개를 옆 벽 안쪽에 붙여 서랍을 만들어요.', '겉 상자 점선을 접어 네모 통을 만들고, 풀칠 칸을 윗면 끝 안쪽에 붙여요.', '쿠폰을 오려 마지막 쿠폰에 내가 정한 일을 쓰고, 꾸미기 조각을 붙여 서랍에 담아요.', '서랍 앞 벽에 리본 손잡이를 달고 겉 상자에 밀어 넣어요.', '앞 벽 단추와 윗면 단추에 털실을 감아 서랍을 닫고, 꾸미기 조각으로 겉 상자를 꾸며요.'],
    tip: '접기 전에 자를 대고 점선을 꾹 눌러 두면 서랍이 부드럽게 들어가요.' }
};
S.s5.gx = K5;

module.exports = {};
