const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const lab = (g, x, y, s, size = 3.6) => g.T(x, y, s.replace(/[①②③]/g, c => '123'['①②③'.indexOf(c)] + '.'), size, { font: 'NanumGothic', weight: 700, fill: SUB });
const flower = (g, x, y, r, c, w = .7) => { let o = ''; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; o += g.P(circ(x + r * .62 * Math.cos(a), y + r * .62 * Math.sin(a), r * .48), c, w); } return o + g.P(circ(x, y, r * .42), 'gold', w); };
const leafD = (x, y, len, wd, ang) => { const a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), nx = -uy, ny = ux, tx = x + ux * len, ty = y + uy * len, mx = x + ux * len * .5, my = y + uy * len * .5; return `M${f(x)} ${f(y)}Q${f(mx + nx * wd)} ${f(my + ny * wd)} ${f(tx)} ${f(ty)}Q${f(mx - nx * wd)} ${f(my - ny * wd)} ${f(x)} ${f(y)}Z`; };
const M = {};

/* 3월 · 책가방 자기소개 카드 */
M.m3 = {
  adv: g => g.adv({ boxes: [[[14, 68, 34, 194], (x, y) => flower(g, x, y, 12, 'pink')], [[160, 68, 38, 194], (x, y) => g.heart(x, y, 2.2, 'red')]], door: [58, 104, 32, 16, '보물'], mats: [[105, 97, '단추'], [146, 118, '리본']] }),
  mon: '3월', title: '책가방 자기소개 카드', sub: '새 학년과 봄 · 입학식, 새 친구에게 나를 소개해요', band: 'lemon', badge: 'red',
  deco: g => flower(g, 186, 24.5, 7, 'pink') + flower(g, 172, 30, 4.5, 'lpink', .6),
  body(g) {
    let o = '';
    // 손잡이
    o += g.P('M88 66C88 49 122 49 122 66L115 66C115 57.5 95 57.5 95 66Z', 'brown');
    // 몸통+뒷면(한 조각)
    o += g.P(rpoly([[52, 64], [158, 64], [158, 262], [52, 262]], [18, 18, 12, 12]), 'red');
    o += g.P(rpoly([[52, 162], [158, 162], [158, 262], [52, 262]], [0, 0, 12, 12]), 'cream', 0) + g.P(rpoly([[52, 64], [158, 64], [158, 262], [52, 262]], [18, 18, 12, 12]), null);
    // 덮개
    o += g.P(rpoly([[52, 64], [158, 64], [158, 98], [52, 98]], [18, 18, 10, 10]), 'pink');
    o += g.P(rect(98, 90, 14, 14, 3), 'gold') + g.P(rect(102, 94, 6, 6, 1.5), 'white', .6);
    // 얼굴, 앞주머니
    o += g.face(105, 116, 1.9);
    o += g.P(rect(74, 132, 62, 24, 8), 'gold') + g.L('M78 140H132', .55);
    o += g.star(85, 148, 3.4, 'white', .55) + g.heart(125, 148, .55, 'white', .55);
    // 접는 선
    o += g.fold('M52 162H158');
    o += lab(g, 105, 269.5, '가운데 점선을 뒤로 접어요', 3.2);
    // 뒷면 쓰기 칸
    o += g.T(105, 180, '나를 소개해요', 7);
    const all = [['내 이름은', 194], ['좋아하는 것', 212], ['잘하는 것', 230], ['올해 해 보고 싶은 일', 248]];
    const rows = g.G === 1 ? [['내 이름은', 198], ['좋아하는 것', 228]] : g.G === 2 ? [['내 이름은', 196], ['좋아하는 것', 218], ['잘하는 것', 240]] : all;
    rows.forEach(([t, y]) => { o += g.T(60, y - 2.5, t, g.G <= 2 ? 4.4 : 3.7, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(60, y + (g.G <= 2 ? 10 : 7), 150, .4); });
    o += g.star(150, 178, 3, 'gold', .55) + g.star(60, 178, 2.4, 'blue', .55);
    o += g.scis(48, 210, 90, 1);
    // 꾸미기 조각
    o += lab(g, 31, 71.7, '꾸미기 조각');
    o += g.stk(3, [18, 72, 26, 74], g.P(rpoly([[24, 80], [38, 80], [38, 132], [31, 142], [24, 132]], [3, 3, 1, 1, 1]), 'yellow') + g.P(rect(24, 76, 14, 7, 2.5), 'pink') + g.P('M24 132L31 142L38 132Z', 'tan', .6) + g.P('M29 138.7L31 142L33 138.7Z', 'ink', 0) + g.face(31, 104, .9));
    o += g.stk(6, [15, 148, 32, 23], g.P(rect(19, 152, 24, 15, 4), 'blue') + g.P(rect(19, 152, 9, 15, 4), 'white', .6) + g.face(35, 158.5, .7));
    o += g.stk(2, [17, 176, 28, 28], flower(g, 31, 190, 10, 'pink'));
    o += g.stk(7, [19, 210, 24, 24], flower(g, 31, 222, 8, 'lpink'));
    o += g.stk(1, [20, 239, 22, 22], g.star(31, 250, 8, 'gold'));
    o += g.stk(4, [162, 75, 36, 26], g.P(rect(165, 78, 30, 20, 5), 'mint') + g.T(180, 90.5, '안녕!', 5));
    o += g.stk(0, [165, 105, 30, 28], g.heart(180, 120, 1.8, 'red') + g.face(180, 118.5, .65, { cheek: false }));
    o += g.stk(5, [163, 137, 34, 34], g.P(rect(166, 140, 28, 28, 14), 'sky') + g.face(180, 152, 1));
    o += g.stk(8, [164, 186, 32, 38], g.P(leafD(180, 205, 16, 6, -125), 'leaf', .7) + g.P(leafD(180, 205, 16, 6, -55), 'leaf', .7) + g.P(rect(176, 205, 8, 16, 3), 'clay', .7));
    o += g.stk(9, [163, 229, 34, 24], g.P(rect(166, 232, 28, 18, 5), 'lav') + g.T(180, 243, '친구야', 4.6));
    return o;
  }
};

/* 4월 · 새싹 화분 당기기 카드 */
M.m4 = {
  adv: g => g.adv({ boxes: [[[18, 68, 100, 56], (x, y) => flower(g, x, y, 12, 'pink'), (x, y) => g.P(leafD(x, y + 10, 26, 9, -90), 'leaf')], [[176, 124, 24, 112], (x, y) => flower(g, x, y, 12, 'lav')]], door: [82, 194, 22, 14, '뿌리'], mats: [[100, 139, '리본']] }),
  mon: '4월', title: '쑥쑥 새싹 화분 카드', sub: '봄꽃과 식목일(4월 5일) · 띠를 당기면 새싹이 쑥 올라와요', band: 'mint', badge: 'tree2',
  deco: g => g.P(leafD(186, 30, 11, 4.5, -120), 'leaf', .6) + g.P(leafD(186, 30, 11, 4.5, -60), 'leaf', .6),
  body(g) {
    let o = '';
    o += lab(g, 67, 67.7, '① 화분 (칼집은 선생님이 내 줘요)');
    // 꾸밈: 해, 나비, 꽃
    { let sn = g.P(circ(94, 92, 13), 'gold');
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; sn += g.L(`M${f(94 + 16 * Math.cos(a))} ${f(92 + 16 * Math.sin(a))}L${f(94 + 20 * Math.cos(a))} ${f(92 + 20 * Math.sin(a))}`, .8, 'orange'); }
    o += g.stk(0, [72, 70, 44, 44], sn + g.face(94, 92, 1.3)); }
    o += g.stk(1, [20, 80, 34, 38], g.P(ell(30, 98, 7, 9), 'pink') + g.P(ell(44, 98, 7, 9), 'pink') + g.P(ell(31, 110, 5, 5), 'lav') + g.P(ell(43, 110, 5, 5), 'lav') + g.P(rect(35, 92, 4, 22, 2), 'brown', .6) + g.L('M36 92Q33 85 30 84M38 92Q41 85 44 84', .55));
    o += g.stk(3, [54, 106, 20, 20], flower(g, 64, 116, 7, 'lpink', .6));
    // 화분
    o += g.P(rpoly([[24, 148], [110, 148], [98, 238], [36, 238]], [4, 4, 12, 12]), 'peach');
    o += g.P(rect(16, 128, 102, 22, 6), 'clay');
    o += g.L('M47 139H87', 1.4);
    o += g.face(67, 182, 2.1);
    o += g.P(circ(45, 214, 3), 'white', .55) + g.P(circ(89, 214, 3), 'white', .55) + g.P(circ(67, 222, 2.4), 'white', .55);
    o += g.T(67, 260, '식목일, 나무를 심어요', 5.2);
    // ② 새싹 띠
    o += lab(g, 159, 66.5, '② 새싹 띠 (화분 뒤에서 칼집에 끼워요)');
    o += g.P(rect(144, 104, 30, 166, 5), 'lemon');
    o += g.P(rect(155, 76, 8, 32, 3), 'tree2', .7);
    o += g.P(leafD(159, 80, 24, 9, -160), 'leaf') + g.P(leafD(159, 78, 24, 9, -20), 'leaf');
    o += g.face(146.5, 76.5, .65, { cheek: false }) + g.face(171.5, 74.5, .65, { cheek: false });
    o += g.T(157.1, 150, '쑥쑥', 5.2, { rot: 90 }) + g.T(157.1, 190, '자라라', 5.2, { rot: 90 });
    o += g.P(rect(147, 238, 24, 26, 5), 'pink') + g.T(159, 253.1, '▼', 6);
    o += g.scis(140, 120, 90);
    // 꽃 조각
    o += lab(g, 188, 126, '③ 꽃');
    o += g.stk(2, [176, 128, 24, 24], flower(g, 188, 140, 9, 'pink')) + g.stk(4, [177, 159, 22, 22], flower(g, 188, 170, 8, 'lav')) + g.stk(5, [178, 188, 20, 20], flower(g, 188, 198, 7, 'yellow'));
    o += g.stk(6, [179, 219, 18, 14], g.P(ell(188, 226, 7, 5), 'leaf', .6) + g.face(188, 225.5, .55, { cheek: false }));
    return o;
  }
};

/* 5월 · 어버이날 카네이션 카드 */
function carnation(g, cx, cy, s, c1 = 'red', c2 = 'pink') {
  const fan = (R, rr, yy) => { const pts = []; const n = 11; for (let i = 0; i <= n; i++) { const a = Math.PI * (1.08 + .84 * i / n), q = i % 2 ? rr : R; pts.push([cx + q * Math.cos(a), yy + q * Math.sin(a)]); } pts.push([cx + 7 * s, yy + 7 * s], [cx - 7 * s, yy + 7 * s]); return rpoly(pts, 1.4 * s); };
  let o = '';
  o += g.P(fan(22 * s, 17.5 * s, cy), c1);
  o += g.P(fan(16 * s, 12.5 * s, cy + 5 * s), c2);
  o += g.P(rpoly([[cx - 9 * s, cy + 9 * s], [cx + 9 * s, cy + 9 * s], [cx + 5 * s, cy + 20 * s], [cx - 5 * s, cy + 20 * s]], 3 * s), 'tree');
  o += g.L(`M${f(cx - 4 * s)} ${f(cy + 10 * s)}L${f(cx - 2.5 * s)} ${f(cy + 15 * s)}M${f(cx + 4 * s)} ${f(cy + 10 * s)}L${f(cx + 2.5 * s)} ${f(cy + 15 * s)}`, .5 * s);
  o += g.face(cx, cy - 2 * s, 1.25 * s);
  return o;
}
M.m5 = {
  adv: g => g.adv({ boxes: [[[14, 210, 182, 74], (x, y) => carnation(g, x, y - 4, .7, 'pink', 'lpink'), (x, y) => g.heart(x, y, 2.4, 'red')]], pop: [105, 124, 20, 9, 'v'], door: [170, 138, 20, 14, '비밀'], mats: [[150, 166, '리본']] }),
  mon: '5월', title: '고마운 마음 카네이션 카드', sub: '가정의 달 · 어린이날 5월 5일, 어버이날 5월 8일', band: 'lpink', badge: 'red',
  deco: g => g.heart(184, 25, 1.1, 'red', .6) + g.heart(173, 30, .7, 'pink', .55),
  body(g) {
    let o = '';
    // 카드 한 장(왼쪽 뒷면 + 오른쪽 앞면)
    o += g.P(rect(14, 60, 182, 128, 8), 'cream');
    o += g.P(rpoly([[105, 60], [196, 60], [196, 188], [105, 188]], [0, 8, 8, 0]), 'lpink', 0);
    o += g.P(rect(14, 60, 182, 128, 8), null);
    o += g.fold('M105 60V188');
    // 앞면
    o += g.P(`M150 120C148 138 152 156 150 168`, null, 2.4) + g.L('M150 120C148 138 152 156 150 168', 1.3, 'tree2');
    o += g.P(leafD(150, 150, 22, 6, 200), 'leaf', .7) + g.P(leafD(150, 142, 20, 6, -20), 'leaf', .7);
    o += carnation(g, 150, 102, 1.25);
    o += g.T(150, 182, '감사합니다', 8, { fill: 'red', stroke: true, sw: .9, bwFill: '#fff' });
    o += g.heart(118, 76, .8, 'pink', .55) + g.heart(184, 80, .7, 'red', .55) + g.sparkle(186, 160, 3.2) + g.sparkle(115, 158, 2.6);
    // 뒷면
    o += g.T(60, 78, '사랑하는', 5.4) + g.line(30, 92, 82, .4, INK) + g.T(88, 91.5, '께', 5, { anchor: 'start' });
    g.ys(94, 166, 5).forEach(y => o += g.line(24, y, 96, .4));
    o += g.line(48, 178, 82, .4, INK) + g.T(85, 177.5, '올림', 4.6, { anchor: 'start' });
    o += lab(g, 59.5, 194, '◀ 뒷면                           앞면 ▶', 3.1).replace('◀ 뒷면                           앞면 ▶', '◀ 뒷면');
    o += lab(g, 150.5, 194, '앞면 ▶', 3.1);
    o += g.scis(10, 120, 90);
    // 꾸미기 조각
    o += lab(g, 107.5, 214.3, '가슴에 달아 드리는 작은 카네이션과 꾸미기 조각');
    o += g.stk(0, [21, 215, 38, 58], carnation(g, 40, 236, .82, 'pink', 'lpink') + g.L('M40 253V270', 1, 'tree2'));
    o += g.stk(3, [61, 215, 38, 58], carnation(g, 80, 236, .82, 'red', 'peach') + g.L('M80 253V270', 1, 'tree2'));
    o += g.stk(1, [107, 225, 86, 30], g.P(rpoly([[110, 228], [190, 228], [184, 240], [190, 252], [110, 252], [116, 240]], 2), 'gold') + g.T(150, 242.4, '고맙습니다', 6));
    o += g.stk(2, [113, 260, 18, 18], g.heart(122, 270, 1.1, 'red')) + g.stk(4, [137, 260, 18, 18], g.heart(146, 270, 1.1, 'pink')) + g.stk(5, [161, 259, 18, 18], g.star(170, 268, 6, 'gold')) + g.stk(6, [180, 260, 16, 16], g.sparkle(188, 268, 4.5));
    return o;
  }
};

/* 6월 · 시원한 여름 부채 */
M.m6 = {
  adv: g => g.adv({ boxes: [[[56, 206, 140, 78], (x, y) => g.P(`M${x - 13} ${y}Q${x} ${y - 11} ${x + 11} ${y}Q${x} ${y + 11} ${x - 13} ${y}Z`, 'orange') + g.P(`M${x + 10} ${y}L${x + 18} ${y - 8}L${x + 18} ${y + 8}Z`, 'orange') + g.dot(x - 6, y - 1.5, 1), (x, y) => g.P(`M${x - 16} ${y - 6}A16 16 0 0 0 ${x + 16} ${y - 6}Z`, 'rind') + g.P(`M${x - 13} ${y - 6}A13 13 0 0 0 ${x + 13} ${y - 6}Z`, 'melon', .6)]], door: [118, 116, 30, 14, '무지개'], mats: [[40, 274, '술']] }),
  mon: '6월', title: '시원한 여름 부채', sub: '여름 시작 · 단오 무렵, 더위를 쫓는 둥근 부채를 만들어요', band: 'sky', badge: 'blue',
  deco: g => g.P('M170 30Q175 25 180 30T190 30', null, .8),
  body(g) {
    let o = '';
    const cx = 105, cy = 128, R = 62;
    o += `<clipPath id="fan"><path d="${circ(cx, cy, R)}"/></clipPath>`;
    o += g.P(circ(cx, cy, R), 'sky', 0);
    o += `<g clip-path="url(#fan)">`;
    let w1 = `M30 150`; for (let x = 30; x < 190; x += 16) w1 += `Q${x + 4} 143 ${x + 8} 150T${x + 16} 150`; w1 += 'V200H30Z';
    let w2 = `M30 166`; for (let x = 22; x < 190; x += 16) w2 += `Q${x + 4} 159 ${x + 8} 166T${x + 16} 166`; w2 += 'V200H30Z';
    o += g.P(w1, 'blue') + g.P(w2, 'navy');
    o += `</g>`;
    o += g.P(circ(cx, cy, R), null);
        o += g.P(circ(84, 104, 15), 'gold'); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; o += g.L(`M${f(84 + 18.5 * Math.cos(a))} ${f(104 + 18.5 * Math.sin(a))}L${f(84 + 22.5 * Math.cos(a))} ${f(104 + 22.5 * Math.sin(a))}`, .9, 'orange'); }
    o += g.face(84, 104, 1.5);
    o += g.P('M120 96a7 7 0 0 1 12 -5a8 8 0 0 1 15 4a6 6 0 0 1 0 12h-25a6 6 0 0 1 -2 -11Z', 'white');
    // 물고기
    o += g.P('M118 156Q130 144 144 156Q130 168 118 156Z', 'orange') + g.P('M143 156L152 149L151 163Z', 'orange') + g.dot(125.5, 154.5, .9);
    o += g.P(circ(160, 140, 2), 'white', .5) + g.P(circ(156, 133, 1.4), 'white', .5);
    o += g.P(circ(70, 150, 2), 'white', .5);
    o += g.scis(cx + R + 4, cy, 90);
    o += lab(g, 105, 62, '① 부채 앞면 (뒷면도 하나 더 오려 붙이면 튼튼해요)');
    // 손잡이
    o += lab(g, 40, 203.8, '② 손잡이 (부채 뒤에 붙여요)');
    // 풀칠 날개와 손잡이는 한 조각: 바깥선만 굵게, 붙은 선은 접는 선
    o += `<path d="${rpoly([[30, 208], [50, 208], [50, 224], [30, 224]], [6, 6, 0, 0])}" fill="url(#hatch)"/>`;
    o += g.P(rpoly([[30, 224], [50, 224], [50, 280], [30, 280]], [0, 0, 6, 6]), 'brown', 0);
    o += g.P(rect(30, 208, 20, 72, 6), null);
    o += g.fold('M30 224H50');
    o += g.L('M36 232V272M44 232V272', .45);
    // 여름 친구 조각
    o += lab(g, 128.9, 207.8, '③ 여름 친구 조각');
    o += g.stk(0, [61, 227, 42, 26], g.P('M64 232A18 18 0 0 0 100 232Z', 'rind') + g.P('M67 232A15 15 0 0 0 97 232Z', 'melon', .6) + g.face(82, 236, .9) + g.dot(73, 241, .6) + g.dot(91, 241, .6) + g.dot(82, 243.5, .6));
    o += g.stk(1, [113, 210, 28, 61], g.P('M119 236L127 268L135 236Z', 'tan') + g.P(rect(116, 222, 22, 16, 8), 'pink') + g.P(circ(127, 218, 6), 'lpink') + g.face(127, 231, .8));
    o += g.stk(2, [144, 230, 32, 32], g.P(circ(160, 246, 14), 'yellow') + g.P(circ(160, 246, 6.5), 'white') + g.L('M149 238L153 242M171 238L167 242M149 254L153 250M171 254L167 250', .6));
    o += g.stk(3, [176, 238, 20, 22], g.P('M178 252Q186 234 194 252Q186 260 178 252Z', 'pink') + g.dot(183.5, 250.5, .7));
    o += g.stk(4, [177, 265, 18, 18], g.P(rpoly(starPts(186, 274, 7, 3.2, 5), 1.2), 'peach') + g.face(186, 274.5, .5, { cheek: false }));
    o += g.stk(5, [143, 267, 14, 14], g.P(circ(150, 274, 5), 'lav') + g.L('M147 272L153 276M153 272L147 276', .4));
    return o;
  }
};

/* 7월 · 수박 방학 계획 카드 */
M.m7 = {
  adv: g => g.adv({ boxes: [[[14, 246, 182, 38], (x, y) => g.P(`M${x - 16} ${y - 6}A16 16 0 0 0 ${x + 16} ${y - 6}Z`, 'rind') + g.P(`M${x - 13} ${y - 6}A13 13 0 0 0 ${x + 13} ${y - 6}Z`, 'melon', .6), (x, y) => g.star(x, y, 13, 'gold')]], pop: [105, 150, 26, 8, 'h'], door: [146, 174, 18, 13, '한 입'], mats: [[48, 160, '단추']] }),
  mon: '7월', title: '수박 방학 계획 카드', sub: '여름 방학 · 반으로 접으면 수박 한 조각이 돼요', band: 'mint', badge: 'rind',
  deco: g => g.P('M174 20A10 10 0 0 0 194 20Z', 'rind', .6) + g.P('M176 20A8 8 0 0 0 192 20Z', 'melon', .5),
  body(g) {
    let o = '';
    const cx = 105, cy = 150, R = 80;
    // 위(뒷면): 계획 쓰기
    o += g.P(`M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z`, 'lemon', 0);
    o += g.T(105, 96, '나의 여름 방학 계획', 7.2);
    o += g.star(64, 93, 3.2, 'gold', .55) + g.star(146, 93, 3.2, 'gold', .55);
    [[112, 60, 150], [126, 44, 166], [140, 34, 176]].slice(0, g.G === 1 ? 2 : 3).forEach(([y, a, b], i) => { o += g.T(a, y - 1, `${i + 1}.`, 4.2, { anchor: 'start', font: 'NanumGothic', weight: 800 }) + g.line(a + 7, y, b, .4); });
    // 아래(앞면): 수박
    o += g.P(`M${cx - R} ${cy}A${R} ${R} 0 0 0 ${cx + R} ${cy}Z`, 'rind', 0);
    o += g.P(`M${cx - R + 6} ${cy}A${R - 6} ${R - 6} 0 0 0 ${cx + R - 6} ${cy}Z`, 'white', 0) + g.L(`M${cx - R + 6} ${cy}A${R - 6} ${R - 6} 0 0 0 ${cx + R - 6} ${cy}`, .55);
    o += g.P(`M${cx - R + 10} ${cy}A${R - 10} ${R - 10} 0 0 0 ${cx + R - 10} ${cy}Z`, 'melon', 0) + g.L(`M${cx - R + 10} ${cy}A${R - 10} ${R - 10} 0 0 0 ${cx + R - 10} ${cy}`, .6);
    [[66, 165], [88, 172], [122, 172], [144, 165], [80, 192], [130, 192], [105, 205]].forEach(([x, y]) => o += g.P(`M${x} ${y - 3}Q${x + 2.3} ${y + 1} ${x} ${y + 3}Q${x - 2.3} ${y + 1} ${x} ${y - 3}Z`, 'ink', 0));
    o += g.face(105, 180, 2.4);
    o += g.P(`M${cx - R} ${cy}A${R} ${R} 0 0 0 ${cx + R} ${cy}A${R} ${R} 0 0 0 ${cx - R} ${cy}Z`, null);
    o += g.fold(`M${cx - R} ${cy}H${cx + R}`);
    o += lab(g, 105, 63.5, '가운데 점선을 뒤로 접어요', 3.2);
    o += g.scis(cx + R + 4.5, cy + 10, 95);
    // 꾸미기 조각
    o += lab(g, 109.8, 245.8, '여름 친구 조각');
    o += g.stk(0, [25, 249, 30, 30], g.P(circ(40, 264, 13), 'pink') + g.P(circ(40, 264, 6), 'white') + g.P('M29 258L33 261M51 258L47 261M29 270L33 267M51 270L47 267', 'pink', .6));
    o += g.stk(1, [67, 246, 22, 40], g.P('M70 262L78 280L86 262Z', 'tan') + g.P(circ(78, 256, 8), 'lav') + g.face(78, 257, .8));
    o += g.stk(3, [94, 248, 32, 34], g.P('M108 278L94 262Q96 250 108 250Q120 250 122 262Z', 'peach') + g.L('M108 278L102 254M108 278L108 251M108 278L114 254', .5) + g.P(rect(103, 276, 10, 5, 2), 'peach', .6));
    o += g.stk(4, [124, 250, 26, 28], g.P(rect(128, 252, 22, 24, 4), 'sky') + g.P(rect(128, 252, 22, 7, 3), 'blue', .6) + g.face(139, 266, .8));
    o += g.stk(2, [155, 250, 26, 26], g.P(rpoly(starPts(168, 263, 11, 5), 2), 'orange') + g.face(168, 264, .7, { cheek: false }));
    o += g.stk(5, [182, 250, 14, 30], g.sparkle(188, 256, 4) + g.sparkle(190, 274, 3, 'blue'));
    return o;
  }
};

/* 9월 · 고마운 마음 사과 바구니 */
const apple = (g, x, y, s = 1, c = 'red') => g.P(`M${f(x)} ${f(y - 9 * s)}C${f(x - 6 * s)} ${f(y - 14 * s)} ${f(x - 16 * s)} ${f(y - 10 * s)} ${f(x - 15 * s)} ${f(y + 1 * s)}C${f(x - 14 * s)} ${f(y + 12 * s)} ${f(x - 5 * s)} ${f(y + 16 * s)} ${f(x)} ${f(y + 13 * s)}C${f(x + 5 * s)} ${f(y + 16 * s)} ${f(x + 14 * s)} ${f(y + 12 * s)} ${f(x + 15 * s)} ${f(y + 1 * s)}C${f(x + 16 * s)} ${f(y - 10 * s)} ${f(x + 6 * s)} ${f(y - 14 * s)} ${f(x)} ${f(y - 9 * s)}Z`, c)
  + g.L(`M${f(x)} ${f(y - 9 * s)}Q${f(x + 1 * s)} ${f(y - 15 * s)} ${f(x + 3 * s)} ${f(y - 17 * s)}`, .8 * s, 'brown') + g.P(leafD(x + 1.5 * s, y - 13.5 * s, 9 * s, 3 * s, -30), 'leaf', .6);
M.m9 = {
  adv: g => g.adv({ boxes: [[[14, 262, 182, 22], (x, y) => apple(g, x, y, .9, 'red'), (x, y) => g.P(leafD(x - 10, y + 6, 24, 7, -40), 'orange')]], door: [62, 212, 22, 12, '쏙'], mats: [[60, 166, '리본'], [150, 166, '리본']] }),
  mon: '9월', title: '고마운 마음 사과 바구니', sub: '가을 · 고마운 일을 사과에 적어 바구니에 쏙 넣어요', band: 'peach', badge: 'orange',
  deco: g => apple(g, 184, 26, .55, 'red'),
  body(g) {
    let o = '';
    o += lab(g, 105, 68, '① 사과 카드 (고마운 일을 적어요)');
    const cs = ['red', 'gold', 'red', 'leaf', 'red'];
    [26, 65.5, 105, 144.5, 184].forEach((x, i) => { o += g.easy([x - 18.5, 70, 37, 42], apple(g, x, 92, 1.1, cs[i])); o += g.P(rect(x - 10.5, 94, 21, 8, 3), 'white', .5) + g.face(x, 86, .8); });
    o += g.T(26, 114.2, '선생님께', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }) + g.T(65.5, 114.2, '친구에게', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }) + g.T(105, 114.2, '가족에게', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }) + g.T(144.5, 114.2, '이웃에게', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }) + g.T(184, 114.2, '나에게', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB });
    o += lab(g, 105, 155.8, '② 바구니 주머니 (양옆과 아래 날개에 풀칠해 붙여요)');
    // 날개
    // 날개와 몸통은 한 조각: 바깥선만 굵게, 붙은 선은 접는 선
    const hatch = d => `<path d="${d}" fill="url(#hatch)"/>`;
    o += hatch(rpoly([[35.28, 172], [43.28, 172], [52, 240], [44, 240]], [0, 0, 0, 2])) + hatch(rpoly([[174.72, 172], [166.72, 172], [158, 240], [166, 240]], [0, 0, 0, 2])) + hatch(rpoly([[52, 240], [158, 240], [152, 250], [58, 250]], [0, 0, 2, 2]));
    // 몸통
    o += g.P(rpoly([[42, 162], [168, 162], [158, 240], [52, 240]], [5, 5, 0, 0]), 'tan', 0);
    o += g.P(rpoly([[35.28, 172], [44, 240], [52, 240], [58, 250], [152, 250], [158, 240], [166, 240], [174.72, 172]], [0, 2, 0, 2, 2, 0, 2, 0]), null);
    o += g.P(rect(38, 160, 134, 12, 5), 'brown');
    [188, 206, 224].forEach((y, i) => { const k = (y - 162) / 78 * 10; o += g.L(`M${f(42 + k + 1)} ${y}H${f(168 - k - 1)}`, .55); });
    for (let x = 60; x <= 150; x += 15) o += g.L(`M${x} 176V236`, .4);
    o += g.P(rect(83, 188, 44, 22, 8), 'cream') + g.face(105, 197, 1.4);
    o += g.fold('M43.28 172L52 240M166.72 172L158 240M52 240H158');
    o += g.scis(174.5, 205, 97);
    // 꾸미기
    o += lab(g, 106.4, 259, '③ 가을 친구 조각');
    o += g.stk(1, [30, 263, 20, 20], g.P(leafD(34, 278, 18, 6, -40), 'orange', .7)) + g.stk(3, [52, 263, 20, 20], g.P(leafD(66, 278, 18, 6, -140), 'gold', .7));
    o += g.stk(2, [90, 262, 20, 22], g.P(ell(100, 274, 7, 6.5), 'tan') + g.P(rect(92, 264, 16, 7, 3.5), 'brown', .7) + g.face(100, 276, .55, { cheek: false }));
    o += g.stk(0, [124, 260, 20, 24], apple(g, 134, 272, .6, 'red')) + g.stk(4, [158, 262, 22, 23], g.P(circ(166, 271, 6), 'purple') + g.P(circ(174, 267, 5), 'purple', .6) + g.P(circ(170, 276, 4.5), 'purple', .6));
    return o;
  }
};

/* 10월 · 한글 깃발 가랜드 */
M.m10 = {
  adv: g => g.adv({ boxes: [[[14, 256, 182, 28], (x, y) => g.P(`M${x - 12} ${y + 6}Q${x - 13} ${y - 8} ${x} ${y - 8}Q${x + 13} ${y - 8} ${x + 12} ${y + 6}Z`, 'lpink') + g.face(x, y, .6, { cheek: false }), (x, y) => g.P(circ(x, y, 13), 'yellow') + g.face(x, y, 1)]], door: [97, 226, 16, 9, '낱말'], mats: [[40, 140, '술']] }),
  mon: '10월', title: '한글날 자음 깃발 가랜드', sub: '추석과 한글날 · 10월 9일 한글날, 깃발을 이어 교실을 꾸며요', band: 'lav', badge: 'purple',
  deco: g => g.T(184, 30, 'ㄱㄴ', 8, { fill: 'gold', stroke: true, sw: .7, bwFill: '#fff' }),
  body(g) {
    let o = '';
    const flag = (cx, top, ch, c) => {
      // 풀칠 날개와 깃발은 한 조각: 바깥선만 굵게, 붙은 선은 접는 선
      let r = `<path d="${rpoly([[cx - 25, top], [cx + 25, top], [cx + 25, top + 9], [cx - 25, top + 9]], [2, 2, 0, 0])}" fill="url(#hatch)"/>`;
      r += g.P(rpoly([[cx - 25, top + 9], [cx + 25, top + 9], [cx + 25, top + 62], [cx, top + 80], [cx - 25, top + 62]], [0, 0, 4, 5, 4]), c, 0);
      r += g.P(rpoly([[cx - 25, top], [cx + 25, top], [cx + 25, top + 62], [cx, top + 80], [cx - 25, top + 62]], [2, 2, 4, 5, 4]), null);
      r += g.fold(`M${cx - 25} ${top + 9}H${cx + 25}`);
      r += g.T(cx, top + 48, ch, 30, { fill: 'white', stroke: true, sw: 1.1, bwFill: '#fff' });
      r += g.face(cx, top + 59, 1.05);
      return r;
    };
    o += lab(g, 105, 62, '깃발 윗날개를 접어 끈에 걸고 풀칠해요');
    [['ㄱ', 'red'], ['ㄴ', 'gold'], ['ㄷ', 'tree']].forEach(([c, k], i) => o += flag(40 + 65 * i, 68, c, k));
    [['한', 'blue'], ['글', 'pink'], ['날', 'purple']].forEach(([c, k], i) => o += flag(40 + 65 * i, 160, c, k));
    o += g.scis(199, 120, 90);
    o += lab(g, 107.9, 250.7, '추석 조각');
    o += g.stk(0, [21, 255, 30, 30], g.P(circ(36, 267, 12), 'yellow') + g.face(36, 267, 1.2) + g.P(circ(42, 261, 2), 'white', .4));
    o += g.stk(1, [62, 259, 28, 20], g.P('M64 276Q64 262 76 262Q88 262 88 276Z', 'lpink') + g.face(76, 269, .6, { cheek: false })) + g.stk(3, [90, 259, 28, 20], g.P('M92 276Q92 262 104 262Q116 262 116 276Z', 'leaf') + g.face(104, 269, .6, { cheek: false })) + g.stk(4, [118, 259, 28, 20], g.P('M120 276Q120 262 132 262Q144 262 144 276Z', 'white') + g.face(132, 269, .6, { cheek: false }));
    o += g.stk(2, [158, 259, 36, 22], g.P(ell(176, 270, 16, 9), 'tan') + g.P(ell(176, 268, 13, 6), 'cream', .55) + g.P(circ(170, 267, 3.5), 'lpink', .5) + g.P(circ(178, 266, 3.5), 'leaf', .5) + g.P(circ(185, 268, 3.5), 'white', .5));
    return o;
  }
};

/* 11월 · 낙엽 고슴도치 */
M.m11 = {
  adv: g => g.adv({ boxes: [[[14, 216, 182, 68], (x, y) => { const pts = []; for (let k = 0; k < 5; k++) { const A = -Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 180; [[-36, 5], [-17, 9.5], [0, 13.5], [17, 9.5]].forEach(([da, r]) => pts.push([x + r * Math.cos(A + da * d), y + r * Math.sin(A + da * d)])); } return g.P(rpoly(pts, .9), 'red'); }, (x, y) => g.P(leafD(x, y + 13, 26, 8, -90), 'gold')]], door: [44, 152, 28, 18, '도토리'], mats: [[60, 112, '털실'], [96, 96, '털실']] }),
  mon: '11월', title: '낙엽 옷 입은 고슴도치', sub: '늦가을 · 주운 낙엽이나 낙엽 조각을 등에 붙여요', band: 'peach', badge: 'clay2',
  deco: g => g.P(rpoly(starPts(185, 25, 8, 4, 5), 1.2), 'orange', .6),
  body(g) {
    let o = '';
    o += lab(g, 99.6, 92.2, '① 고슴도치 (등에 낙엽을 붙여요)');
    // 가시 등
    const pts = []; const cx = 88, cy = 150, n = 26;
    for (let i = 0; i <= n; i++) { const a = Math.PI * (.95 + 1.15 * i / n), q = i % 2 ? 56 : 66; pts.push([cx + q * Math.cos(a), cy + q * .82 * Math.sin(a)]); }
    pts.push([cx + 40, cy + 40], [cx - 52, cy + 40]);
    o += g.easy([18, 80, 166, 120], g.P(rpoly(pts, 1.6), 'brown'));
    o += g.P(rpoly(pts.map(([x, y]) => [cx + (x - cx) * .78, cy + (y - cy) * .78 + 6]), 2), 'tan', .5);
        // 얼굴
    o += g.P('M112 110C142 104 160 128 171 150Q182 166 168 172C148 178 124 184 108 186Z', 'cream');
    o += g.P(circ(173, 162, 3.6), 'ink', 0);
    o += g.dot(146, 142, 1.6) + (g.bw ? '' : `<ellipse cx="148" cy="152" rx="4" ry="2.4" fill="#FF9F9F" opacity=".85"/>`) + g.L('M152 158Q156 162 160 159', .7);
    o += g.P(ell(126, 116, 6, 5), 'tan', .7);
    // 발
    o += g.P(ell(60, 192, 9, 5), 'tan', .7) + g.P(ell(120, 192, 9, 5), 'tan', .7);
    o += g.scis(156, 181, 167);
    // 낙엽 조각
    o += lab(g, 106.6, 212, '② 낙엽 조각');
    const maple = (x, y, s, c) => { const pts = []; for (let k = 0; k < 5; k++) { const A = -Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 180; [[-36, 5], [-17, 9.5], [0, 13.5], [17, 9.5]].forEach(([da, r]) => pts.push([x + r * s * Math.cos(A + da * d), y + r * s * Math.sin(A + da * d)])); } return g.P(rpoly(pts, .9 * s), c) + g.L(`M${x} ${f(y + 5 * s)}L${x} ${f(y + 14 * s)}`, .7, 'brown'); };
    const ginkgo = (x, y, s, c) => g.P(`M${x} ${f(y + 9 * s)}L${f(x - 13 * s)} ${f(y - 5 * s)}Q${f(x - 7 * s)} ${f(y - 12 * s)} ${f(x - 1 * s)} ${f(y - 9 * s)}L${x} ${f(y - 5 * s)}L${f(x + 1 * s)} ${f(y - 9 * s)}Q${f(x + 7 * s)} ${f(y - 12 * s)} ${f(x + 13 * s)} ${f(y - 5 * s)}Z`, c) + g.L(`M${x} ${f(y + 9 * s)}L${x} ${f(y + 15 * s)}`, .7, 'brown');
    const oval = (x, y, s, c) => g.P(leafD(x, y + 12 * s, 26 * s, 8 * s, -90), c) + g.L(`M${x} ${f(y + 15 * s)}V${f(y - 10 * s)}`, .5);
    o += g.stk(0, [15, 220, 30, 32], maple(30, 236, 1, 'red') + g.face(30, 236, .7, { cheek: false })) + g.stk(1, [49, 223, 30, 30], ginkgo(64, 236, 1, 'gold') + g.face(64, 230, .6, { cheek: false })) + g.stk(2, [86, 216, 20, 30], oval(96, 230, 1, 'orange')) + g.stk(3, [113, 220, 30, 32], maple(128, 236, 1, 'orange') + g.face(128, 236, .7, { cheek: false })) + g.stk(4, [147, 223, 30, 30], ginkgo(162, 236, 1, 'yellow')) + g.stk(5, [179, 217, 18, 28], oval(188, 230, .9, 'clay'));
    o += g.stk(6, [17, 256, 26, 28], maple(30, 267, .85, 'gold')) + g.stk(7, [51, 258, 26, 26], ginkgo(64, 267, .9, 'orange')) + g.stk(8, [87, 251, 18, 28], oval(96, 262, .9, 'red')) + g.stk(9, [115, 256, 26, 28], maple(128, 267, .85, 'clay'));
    o += g.stk(10, [157, 260, 18, 22], g.P(ell(166, 270, 7, 6.5), 'tan') + g.P(rect(158, 260, 16, 7, 3.5), 'brown', .7) + g.face(166, 272, .55, { cheek: false }));
    o += g.stk(11, [178, 253, 20, 29], g.P(rect(180, 260, 16, 18, 6), 'lpink') + g.P('M184 260Q188 252 192 260Z', 'red', .6) + g.face(188, 269, .55, { cheek: false }));
    return o;
  }
};

/* 1·2월 · 새해 복주머니 카드 */
M.m1 = {
  adv: g => g.adv({ boxes: [[[128, 194, 68, 64], (x, y) => g.P(rpoly([[x, y - 14], [x + 12, y], [x, y + 14], [x - 12, y]], 2.5), 'blue') + g.P(circ(x, y, 3), 'white', .5), (x, y) => g.P(circ(x, y, 12), 'gold') + g.T(x, y + 4, '복', 11)]], door: [100, 228, 20, 12, '열어요'], mats: [[72, 110, '끈']] }),
  mon: '1·2월', title: '새해 복주머니 카드', sub: '설날과 진급 · 복주머니 뒤에 새해 다짐과 덕담을 적어요', band: 'lpink', badge: 'red',
  deco: g => g.P(circ(185, 25, 7), 'gold', .6) + g.T(185, 27.6, '복', 7, { font: 'Jua' }),
  body(g) {
    let o = '';
    o += lab(g, 72, 69.9, '① 복주머니 (앞)');
    const cx = 72;
    // 주머니 몸통
    o += g.easy([cx - 52, 70, 104, 186], g.P(`M${cx - 22} 112C${cx - 60} 126 ${cx - 64} 210 ${cx - 40} 240Q${cx} 258 ${cx + 40} 240C${cx + 64} 210 ${cx + 60} 126 ${cx + 22} 112Z`, 'red'));
    // 윗주름
    let fr = `M${cx - 24} 112`; for (let i = 0; i < 6; i++) { const x0 = cx - 24 + i * 8; fr += `Q${x0 + 4} 76 ${x0 + 8} 112`; }
    o += g.P(`M${cx - 26} 112C${cx - 34} 92 ${cx - 30} 76 ${cx - 20} 74Q${cx} 86 ${cx + 20} 74C${cx + 30} 76 ${cx + 34} 92 ${cx + 26} 112Z`, 'pink');
    o += g.L(`M${cx - 12} 108L${cx - 10} 84M${cx} 108V86M${cx + 12} 108L${cx + 10} 84`, .5);
    // 끈
    o += g.P(rect(cx - 30, 106, 60, 9, 4.5), 'gold');
    o += g.P(circ(cx, 110.5, 5), 'gold') + g.P(`M${cx - 3} 115L${cx - 9} 134L${cx - 3} 132Z`, 'gold', .6) + g.P(`M${cx + 3} 115L${cx + 9} 134L${cx + 3} 132Z`, 'gold', .6);
    // 복
    o += g.P(circ(cx, 172, 25), 'gold') + g.P(circ(cx, 172, 21), 'cream', .5);
    o += g.T(cx, 183, '복', 28);
    o += g.face(cx, 222, 1.6);
    // 구름 무늬
    const cloud = (x, y) => g.L(`M${x - 8} ${y}a4 4 0 0 1 6 -4a5 5 0 0 1 9 2a3.5 3.5 0 0 1 1 6h-14a3 3 0 0 1 -2 -4Z`, .5);
    o += cloud(cx - 34, 150) + cloud(cx + 32, 200);
    o += g.scis(13, 180, 90);
    // ② 뒷면 덕담 쪽지
    o += lab(g, 164, 63.8, '② 덕담 쪽지 (뒤에 붙여요)');
    // 풀칠 날개와 쪽지는 한 조각: 바깥선만 굵게, 붙은 선은 접는 선
    o += `<path d="${rpoly([[131, 68], [197, 68], [197, 77], [131, 77]], [3, 3, 0, 0])}" fill="url(#hatch)"/>`;
    o += g.P(rpoly([[131, 77], [197, 77], [197, 176], [131, 176]], [0, 0, 6, 6]), 'cream', 0);
    o += g.P(rpoly([[131, 68], [197, 68], [197, 176], [131, 176]], [3, 3, 6, 6]), null);
    o += g.fold('M131 77H197');
    o += g.T(164, 88, '새해 다짐', 5.4);
    g.ys(90, 118, 2).forEach(y => o += g.line(137, y, 191, .4));
    o += g.T(164, 128, '덕담 한마디', 4.4, { font: 'NanumGothic', weight: 700 });
    g.ys(130, 170, 3).forEach(y => o += g.line(137, y, 191, .4));
    // ③ 설날 조각
    o += lab(g, 161.9, 194.7, '③ 설날 조각');
    o += g.stk(0, [137, 195, 46, 42], g.P(rpoly([[160, 198], [180, 216], [160, 234], [140, 216]], 3), 'blue') + g.L('M160 201.5V230.5M143.5 216H176.5', .5) + g.P(circ(160, 216, 3.5), 'white', .5) + g.face(160, 209, .7, { cheek: false })) + (g.G === 3 ? g.L('M160 234Q155 240 162 244Q168 248 164 252', .7, 'red') : '');
    o += g.stk(1, [129, 244, 30, 25], g.P('M132 250H156Q154 266 144 266Q134 266 132 250Z', 'white') + g.P(ell(144, 250, 12, 3.2), 'cream', .55) + g.P(ell(140, 250, 2.6, 1.6), 'white', .4) + g.P(ell(148, 249.5, 2.6, 1.6), 'white', .4) + g.face(144, 258, .6, { cheek: false }));
    o += g.stk(2, [169, 243, 26, 28], g.P(rect(172, 246, 20, 22, 4), 'pink') + g.P(rect(172, 252, 20, 4, 1), 'gold', .5) + g.face(182, 262, .55, { cheek: false }));
    // 아래 띠
    o += g.P(rpoly([[14, 262], [128, 262], [122, 271.5], [128, 281], [14, 281], [20, 271.5]], 2), 'gold');
    o += g.T(71, 273.7, '새해 복 많이 받으세요', 6);
    return o;
  }
};
Object.defineProperty(M, "_h", { value: { flower, leafD, carnation, apple, lab }, enumerable: false });
module.exports = M;
