// 여러 장짜리 세트 도안 + 12월 새 디자인
const { f, rpoly, starPts, circ, ell, rect, INK, SUB } = require('./lib');
const { flower, leafD, carnation, apple, lab } = require('./months')._h;

// 접는 날개: 붙은 변(pts[0]-pts[1])은 그리지 않고 바깥 변만 굵은 선
function flap(g, pts, c) {
  const d = 'M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
  const outer = 'M' + [...pts.slice(1), pts[0]].map(p => f(p[0]) + ' ' + f(p[1])).join('L');
  const fill = c === 'glue' ? 'url(#hatch)' : g.fill(c);
  return `<path d="${d}" fill="${fill}"/>` + g.L(outer, .85);
}
// 편지봉투 전개도
function envelope(g, x, y, w, h, o = {}) {
  if (g.G === 1) {
    const py = y - (o.top || h * .62), bh2 = h * .85;
    let r = g.P(rect(x, py, w, h + bh2, 5), o.face || 'cream');
    r += `<path d="M${x} ${py + h}H${x + w}V${py + h + bh2}H${x}Z" fill="${g.fill(o.c || 'pink')}" stroke="${INK}" stroke-width="1.05"/>`;
    r += g.glue(rect(x, py + h + 2, 10, bh2 - 4, 2)) + g.glue(rect(x + w - 10, py + h + 2, 10, bh2 - 4, 2));
    r += g.fold(`M${x} ${py + h}H${x + w}`);
    const sx = x + w - 30, sy = py + 8;
    r += g.P(rect(sx, sy, 22, 26, 2), 'white', .6) + g.P(rect(sx + 2.5, sy + 2.5, 17, 21, 1.5), o.stampC || 'sky', .5) + (o.stamp ? o.stamp(sx + 11, sy + 13) : '');
    r += g.T(x + 10, py + h * .6, '받는 사람', 4.4, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x + 33, py + h * .6 + 1, x + w - 12, .4, INK);
    if (o.deco) r += o.deco(x, py, w, h);
    return r;
  }
  const th = o.top || h * .62, bh = o.bot || h * .5, sw = o.side || Math.min(22, w * .18);
  let r = '';
  r += flap(g, [[x + w, y], [x, y], [x + w * .5 - 9, y - th + 2], [x + w * .5, y - th], [x + w * .5 + 9, y - th + 2]], o.c || 'pink');
  r += flap(g, [[x, y + h], [x + w, y + h], [x + w - 12, y + h + bh], [x + 12, y + h + bh]], 'glue');
  r += flap(g, [[x, y], [x, y + h], [x - sw, y + h - 10], [x - sw, y + 10]], o.c2 || 'lpink');
  r += flap(g, [[x + w, y + h], [x + w, y], [x + w + sw, y + 10], [x + w + sw, y + h - 10]], o.c2 || 'lpink');
  r += `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="${g.fill(o.face || 'cream')}"/>`;
  r += g.fold(`M${x} ${y}H${x + w}V${y + h}H${x}Z`);
  // 우표
  const sx = x + w - 30, sy = y + 8;
  r += g.P(rect(sx, sy, 22, 26, 2), 'white', .6) + g.P(rect(sx + 2.5, sy + 2.5, 17, 21, 1.5), o.stampC || 'sky', .5);
  if (o.stamp) r += o.stamp(sx + 11, sy + 13);
  // 주소 줄
  r += g.T(x + 10, y + h * .55, '받는 사람', 4, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.line(x + 30, y + h * .55 + 1, x + w - 12, .4, INK);
  r += g.T(x + 10, y + h * .55 + 14, '보내는 사람', 3.6, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB }) + g.line(x + 31, y + h * .55 + 15, x + w * .62, .35);
  if (o.deco) r += o.deco(x, y, w, h);
  return r;
}
// 편지지
function letter(g, x, y, w, h, o = {}) {
  let r = g.P(rect(x, y, w, h, 7), o.c || 'lpink');
  r += g.P(rect(x + 7, y + 7, w - 14, h - 14, 5), 'white', .5);
  r += g.T(x + 16, y + 26, o.to || 'To.', 7, { anchor: 'start' }) + g.line(x + 16 + (o.to ? o.to.length * 5.5 + 3 : 16), y + 27, x + w * .6, .4, INK);
  const n = g.N(o.lines || 10), top = y + 42, bot = y + h - 30, step = (bot - top) / n;
  for (let i = 1; i <= n; i++) r += g.line(x + 16, top + i * step, x + w - 16, .35);
  r += g.T(x + w - 52, y + h - 15, 'From.', 6, { anchor: 'start' }) + g.line(x + w - 32, y + h - 14, x + w - 16, .4, INK);
  if (o.deco) r += o.deco(x, y, w, h);
  return r;
}
const cloud = (g, x, y, s = 1, c = 'white') => g.P(`M${f(x - 10 * s)} ${f(y + 5 * s)}a${f(5 * s)} ${f(5 * s)} 0 0 1 ${f(3 * s)} ${f(-9 * s)}a${f(7 * s)} ${f(7 * s)} 0 0 1 ${f(13 * s)} ${f(-2 * s)}a${f(5.5 * s)} ${f(5.5 * s)} 0 0 1 ${f(8 * s)} ${f(9 * s)}a${f(2 * s)} ${f(2 * s)} 0 0 1 0 ${f(2 * s)}Z`, c, .7);
const heartSeal = (g, x, y, c = 'red') => g.P(circ(x, y, 9), 'white', .7) + g.heart(x, y + .5, .95, c, .6);
const bubble = (g, x, y, w, h, t, c = 'white') => g.P(rect(x - w / 2, y - h / 2, w, h, h / 2.2), c) + g.P(`M${f(x - 4)} ${f(y + h / 2 - .4)}L${f(x - 6)} ${f(y + h / 2 + 5)}L${f(x + 2)} ${f(y + h / 2 - .4)}Z`, c, 0) + g.L(`M${f(x - 4)} ${f(y + h / 2)}L${f(x - 6)} ${f(y + h / 2 + 5)}L${f(x + 2)} ${f(y + h / 2)}`, .85) + g.T(x, y + 1.8, t, 5);
const hole = (g, x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="#fff" stroke="${INK}" stroke-width=".5" stroke-dasharray="1 .8"/>`;
const rainbow = (g, x, y, s = 1) => g.P(`M${f(x - 18 * s)} ${f(y)}A${f(18 * s)} ${f(18 * s)} 0 0 1 ${f(x + 18 * s)} ${f(y)}H${f(x + 12 * s)}A${f(12 * s)} ${f(12 * s)} 0 0 0 ${f(x - 12 * s)} ${f(y)}Z`, 'red', .7) + g.P(`M${f(x - 12 * s)} ${f(y)}A${f(12 * s)} ${f(12 * s)} 0 0 1 ${f(x + 12 * s)} ${f(y)}H${f(x + 7 * s)}A${f(7 * s)} ${f(7 * s)} 0 0 0 ${f(x - 7 * s)} ${f(y)}Z`, 'gold', .7) + cloud(g, x - 16 * s, y - 1, .55 * s) + cloud(g, x + 16 * s, y - 1, .55 * s);
const butterfly = (g, x, y, s = 1, c = 'pink', c2 = 'lav') => g.P(ell(x - 6 * s, y - 3 * s, 6 * s, 7 * s), c, .7) + g.P(ell(x + 6 * s, y - 3 * s, 6 * s, 7 * s), c, .7) + g.P(ell(x - 5 * s, y + 6 * s, 4.5 * s, 4 * s), c2, .7) + g.P(ell(x + 5 * s, y + 6 * s, 4.5 * s, 4 * s), c2, .7) + g.P(rect(x - 2 * s, y - 8 * s, 4 * s, 18 * s, 2 * s), 'brown', .6) + g.L(`M${f(x - 1 * s)} ${f(y - 8 * s)}Q${f(x - 3 * s)} ${f(y - 13 * s)} ${f(x - 6 * s)} ${f(y - 14 * s)}M${f(x + 1 * s)} ${f(y - 8 * s)}Q${f(x + 3 * s)} ${f(y - 13 * s)} ${f(x + 6 * s)} ${f(y - 14 * s)}`, .5);
const sun = (g, x, y, r, n = 8) => { let o = ''; for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n; o += g.L(`M${f(x + (r + 2.5) * Math.cos(a))} ${f(y + (r + 2.5) * Math.sin(a))}L${f(x + (r + 6) * Math.cos(a))} ${f(y + (r + 6) * Math.sin(a))}`, .8, 'orange'); } return o + g.P(circ(x, y, r), 'gold') + g.face(x, y, r / 10); };
const tulip = (g, x, y, s = 1, c = 'red') => g.L(`M${x} ${f(y + 6 * s)}V${f(y + 22 * s)}`, 1.1 * s, 'tree2') + g.P(leafD(x, y + 20 * s, 12 * s, 3.5 * s, -130), 'leaf', .6) + g.P(`M${f(x - 8 * s)} ${f(y - 8 * s)}L${f(x - 4 * s)} ${f(y - 3 * s)}L${x} ${f(y - 9 * s)}L${f(x + 4 * s)} ${f(y - 3 * s)}L${f(x + 8 * s)} ${f(y - 8 * s)}Q${f(x + 9 * s)} ${f(y + 7 * s)} ${x} ${f(y + 7 * s)}Q${f(x - 9 * s)} ${f(y + 7 * s)} ${f(x - 8 * s)} ${f(y - 8 * s)}Z`, c) + g.face(x, y, .55 * s, { cheek: false });
const fish = (g, x, y, s = 1, c = 'orange') => g.P(`M${f(x - 12 * s)} ${y}Q${x} ${f(y - 11 * s)} ${f(x + 10 * s)} ${y}Q${x} ${f(y + 11 * s)} ${f(x - 12 * s)} ${y}Z`, c) + g.P(`M${f(x + 9 * s)} ${y}L${f(x + 17 * s)} ${f(y - 7 * s)}L${f(x + 17 * s)} ${f(y + 7 * s)}Z`, c) + g.dot(x - 5.5 * s, y - 1.5 * s, .9 * s) + (g.bw ? '' : `<ellipse cx="${f(x - 3 * s)}" cy="${f(y + 2 * s)}" rx="${f(1.3 * s)}" ry="${f(.8 * s)}" fill="#FF9F9F"/>`);
const snowflake = (g, x, y, r) => { let s = ''; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, ex = x + r * Math.cos(a), ey = y + r * Math.sin(a); s += `M${f(x)} ${f(y)}L${f(ex)} ${f(ey)}`; const mx = x + r * .6 * Math.cos(a), my = y + r * .6 * Math.sin(a); s += `M${f(mx)} ${f(my)}L${f(mx + r * .3 * Math.cos(a + .7))} ${f(my + r * .3 * Math.sin(a + .7))}M${f(mx)} ${f(my)}L${f(mx + r * .3 * Math.cos(a - .7))} ${f(my + r * .3 * Math.sin(a - .7))}`; } return g.L(s, .7, 'blue'); };
const holly = (g, x, y, s = 1) => g.P(leafD(x, y, 13 * s, 4.5 * s, 200), 'tree2', .6) + g.P(leafD(x, y, 13 * s, 4.5 * s, -20), 'tree2', .6) + g.P(circ(x - 2 * s, y - 2 * s, 2.4 * s), 'red', .5) + g.P(circ(x + 2.5 * s, y - 2.5 * s, 2.4 * s), 'red', .5);
const gift = (g, x, y, s = 1, c = 'red', c2 = 'gold') => g.P(rect(x - 11 * s, y - 6 * s, 22 * s, 18 * s, 3 * s), c) + g.P(rect(x - 13 * s, y - 12 * s, 26 * s, 7 * s, 2.5 * s), c) + g.P(rect(x - 2.5 * s, y - 12 * s, 5 * s, 24 * s, 1), c2, .6) + g.P(ell(x - 5 * s, y - 15 * s, 5 * s, 3 * s), c2, .6) + g.P(ell(x + 5 * s, y - 15 * s, 5 * s, 3 * s), c2, .6) + g.face(x + 5.5 * s, y + 3 * s, .45 * s, { cheek: false });
const tag = (g, x, y, w, h, t, c) => g.P(rect(x - w / 2, y - h / 2, w, h, 4), c) + g.T(x, y + 1.8, t, 5);
const grid = (g, items, x0, y0, cw, rh, cols, sc = 1) => g.G >= 4 ? g.module([x0 - cw / 2 + 2, y0 - rh / 2, cols * cw - 4, Math.ceil(Math.min(items.length, 99) / cols) * rh], items[0], items[1]) : items.map((fn, i) => { const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * rh; const c = fn(x, y); return g.stk(i, [x - cw / 2 + 2, y - rh / 2 + 1, cw - 4, rh - 2], sc === 1 ? c : g.sc(x, y, sc, c)); }).join('');
// 3학년 오리는 조각용: 빛살·줄기가 떨어져 있지 않고 한 덩어리로 오려지는 해와 튤립 (2026-12-20)
const sunC = (g, x, y, r) => g.P(rpoly(starPts(x, y, r + 7, r + 2.5, 10, -Math.PI / 2), 1.4), 'orange') + g.P(circ(x, y, r), 'gold') + g.face(x, y, r / 10);
const tulipC = (g, x, y, s = 1, c = 'red') => g.P(leafD(x, y + 20 * s, 12 * s, 3.5 * s, -130), 'leaf', .6) + g.P(rect(x - 1.6 * s, y + 4 * s, 3.2 * s, 19 * s, 1.2 * s), 'tree2', .7) + g.P(`M${f(x - 8 * s)} ${f(y - 8 * s)}L${f(x - 4 * s)} ${f(y - 3 * s)}L${x} ${f(y - 9 * s)}L${f(x + 4 * s)} ${f(y - 3 * s)}L${f(x + 8 * s)} ${f(y - 8 * s)}Q${f(x + 9 * s)} ${f(y + 7 * s)} ${x} ${f(y + 7 * s)}Q${f(x - 9 * s)} ${f(y + 7 * s)} ${f(x - 8 * s)} ${f(y - 8 * s)}Z`, c) + g.face(x, y, .55 * s, { cheek: false });

const S = {};

/* ───── 3월 · 첫인사 편지 세트 (3장) ───── */
S.s3 = {
  mon: '3월', title: '첫인사 편지 세트', sub: '새 학년과 봄 · 새 선생님과 친구에게 첫 편지를 보내요', band: 'lemon', badge: 'red',
  deco: g => flower(g, 186, 24.5, 7, 'pink'),
  pages: [
    ['편지봉투', g => {
      let o = lab(g, 105, 62, '1. 날개를 차례로 접고, 아래 날개에 풀칠해 봉투를 만들어요');
      o += envelope(g, 40, 120, 130, 84, { c: 'pink', c2: 'lpink', top: 52, bot: 44, stampC: 'mint', stamp: (x, y) => flower(g, x, y - 1, 6, 'pink', .55) });
      if (g.G > 1) o += heartSeal(g, 105, 82, 'red');
      if (g.G < 4) o += lab(g, 105, 259, '2. 봉투를 붙이는 스티커');
      if (g.G < 4) o += [[57, c => heartSeal(g, 57, 276, 'red')], [89, () => g.P(circ(89, 276, 9), 'white', .7) + flower(g, 89, 276, 6.5, 'lpink', .55)], [121, () => g.P(circ(121, 276, 9), 'white', .7) + g.star(121, 276.5, 6, 'gold', .55)], [153, () => g.P(circ(153, 276, 9), 'white', .7) + g.face(153, 276, .9)]].map(([x, fn]) => g.sc(x, 276, 1.25, fn())).join('');
      return o;
    }],
    ['편지지', g => letter(g, 24, 58, 162, g.G >= 4 ? 182 : 224, { c: 'lpink', lines: 11, deco: (x, y, w, h) => flower(g, x + w - 20, y + 20, 9, 'pink') + flower(g, x + w - 38, y + 16, 5.5, 'lemon', .55) + butterfly(g, x + 20, y + h - 17, .75) + g.star(x + 40, y + h - 15, 3.6, 'gold', .55) })],
    ['꾸미기 도안', g => {
      let o = lab(g, 105, 62, '편지지와 봉투를 꾸밀 조각이에요');
      const items = [
        (x, y) => flower(g, x, y, 12, 'pink'), (x, y) => tulipC(g, x, y - 6, 1.3, 'red'), (x, y) => butterfly(g, x, y, 1.4), (x, y) => rainbow(g, x - 2, y + 6, .85),
        (x, y) => g.P(rpoly([[x - 6, y - 20], [x + 6, y - 20], [x + 6, y + 12], [x, y + 20], [x - 6, y + 12]], [2, 2, 1, 1, 1]), 'yellow') + g.P(rect(x - 6, y - 23, 12, 6, 2), 'pink', .6) + g.face(x, y - 5, .7), (x, y) => bubble(g, x, y - 4, 36, 16, '반가워!', 'mint'), (x, y) => bubble(g, x, y - 4, 40, 16, '잘 부탁해', 'lav'), (x, y) => sunC(g, x, y, 10),
        (x, y) => g.heart(x, y, 2.4, 'red') + g.face(x, y - 2, .8, { cheek: false }), (x, y) => g.star(x, y, 14, 'gold') + g.face(x, y + 1, .9), (x, y) => tag(g, x, y, 40, 18, '3학년', 'sky'), (x, y) => cloud(g, x + 2, y + 4, 1.4, 'white') + g.face(x + 3, y + 1, .7, { cheek: false }),
        (x, y) => flower(g, x, y, 9, 'lav') + flower(g, x + 14, y + 10, 6, 'lemon', .55), (x, y) => g.P(rect(x - 16, y - 12, 32, 24, 6), 'red') + g.P(rect(x - 16, y - 12, 32, 10, 5), 'pink', .6) + g.face(x, y + 4, .8), (x, y) => g.P(leafD(x, y + 10, 20, 7, -120), 'leaf', .7) + g.P(leafD(x, y + 10, 20, 7, -60), 'leaf', .7) + g.P(rect(x - 6, y + 8, 12, 12, 3), 'clay', .7), (x, y) => tag(g, x, y, 40, 18, '친구야', 'pink'),
      ];
      o += grid(g, items, 34, 98, 47, 60, 4, 1.12);
      return o;
    }],
  ]
};

/* ───── 4월 · 봄꽃 머리띠 세트 (2장) ───── */
S.s4 = {
  mon: '4월', title: '봄꽃 머리띠 세트', sub: '봄꽃과 식목일 · 머리띠에 꽃과 나비를 붙여 써요', band: 'mint', badge: 'tree2',
  deco: g => tulip(g, 186, 19, .6, 'pink'),
  pages: [
    ['머리띠', g => {
      let o = lab(g, 105, 62, '1. 머리띠 두 줄을 이어 붙이고, 머리 둘레에 맞춰 끝을 붙여요');
      const band = (y, c, lbl) => {
        let top = `M18 ${y + 14}`; for (let x = 18; x < 192; x += 14) top += `Q${x + 7} ${y - 2} ${x + 14} ${y + 14}`;
        let r = g.P(top + `V${y + 52}H18Z`, c);
        r += g.L(`M24 ${y + 33}H186`, .4, 'tree2');
        for (let x = 30; x < 186; x += 22) r += g.P(circ(x, y + 33, 2.4), 'white', .45);
        return r;
      };
      o += band(70, 'leaf', '머리띠 앞');
      o += band(138, 'mint', '머리띠 뒤');
      o += g.glue(rect(176, 160, 14, 26, 2), 183, 173);
      o += g.scis(14, 98, 90);
      o += lab(g, 105, 208, g.G < 4 ? '2. 잎 조각' : '2. 잎과 꽃 조각');
      if (g.G < 4) for (let i = 0; i < 6; i++) { const x = 28 + i * 30.8; o += g.P(leafD(x, 272, 56, 13, -90), i % 2 ? 'leaf' : 'tree', .85) + g.L(`M${x} 268V222`, .45); if (i % 2 === 0) o += g.face(x, 236, .8, { cheek: false }); }
      if (g.G < 4) o += [30, 66, 102, 138, 174].map((x, k) => g.P(leafD(x - 12, 289, 26, 7, -15), k % 2 ? 'tree' : 'leaf', .8)).join('');
      return o;
    }],
    ['꽃과 나비 조각', g => {
      let o = lab(g, 105, 64, '머리띠 위에 붙일 봄 친구들이에요');
      const sakura = (x, y, r, c) => { let t = ''; for (let k = 0; k < 5; k++) { const ang = k * 72; t += `<g transform="rotate(${ang} ${x} ${y})">` + g.P(`M${x} ${y}C${f(x - r * .55)} ${f(y - r * .35)} ${f(x - r * .45)} ${f(y - r)} ${f(x - r * .12)} ${f(y - r)}L${x} ${f(y - r * .82)}L${f(x + r * .12)} ${f(y - r)}C${f(x + r * .45)} ${f(y - r)} ${f(x + r * .55)} ${f(y - r * .35)} ${x} ${y}Z`, c, .7) + '</g>'; } return t + g.P(circ(x, y, r * .2), 'gold', .5); };
      const items = [
        (x, y) => flower(g, x, y, 15, 'pink') + g.face(x, y, .7, { cheek: false }), (x, y) => sakura(x, y, 16, 'lpink'), (x, y) => flower(g, x, y, 14, 'yellow'),
        (x, y) => tulipC(g, x, y - 7, 1.35, 'red'), (x, y) => butterfly(g, x, y, 1.6, 'sky', 'lemon'), (x, y) => tulipC(g, x, y - 7, 1.35, 'purple'),
        (x, y) => sakura(x, y, 15, 'pink'), (x, y) => butterfly(g, x, y, 1.6, 'pink', 'lav'), (x, y) => flower(g, x, y, 13, 'lav'),
        (x, y) => g.P(ell(x, y, 13, 11), 'red') + g.L(`M${x} ${y - 11}V${y + 11}`, .6) + g.P(circ(x, y - 12, 5.5), 'ink', 0) + [[-6, -3], [6, -3], [-6, 5], [6, 5]].map(([a, b]) => g.dot(x + a, y + b, 1.8)).join('') + `<circle cx="${x - 2}" cy="${y - 13}" r="1" fill="#fff"/><circle cx="${x + 2}" cy="${y - 13}" r="1" fill="#fff"/>`,
        (x, y) => g.P(ell(x, y, 12, 9), 'yellow') + g.L(`M${x - 4} ${y - 8.5}V${y + 8.5}M${x + 3} ${y - 9}V${y + 9}`, 1.6) + g.P(ell(x - 2, y - 12, 7, 5), 'white', .6) + g.P(ell(x + 5, y - 12, 7, 5), 'white', .6) + g.dot(x - 8, y - 1, 1),
        (x, y) => sunC(g, x, y, 12),
      ];
      o += grid(g, items, 43, 96, 62, 58, 3, 1.2);
      return o;
    }],
  ]
};

/* ───── 5월 · 사랑의 효도 쿠폰북 (2장) ───── */
S.s5 = {
  mon: '5월', title: '사랑의 효도 쿠폰북', sub: '가정의 달 · 어버이날에 쓸 수 있는 쿠폰을 만들어 드려요', band: 'lpink', badge: 'red',
  deco: g => g.heart(184, 25, 1.1, 'red', .6),
  pages: [
    ['쿠폰 6장', g => {
      let o = lab(g, 105, 62, '쿠폰을 오려 왼쪽을 겹쳐 묶거나 스테이플러로 찍어요');
      const C = [['어깨 주무르기', 'pink', (x, y) => g.heart(x, y, 1.4, 'red')], ['설거지 돕기', 'sky', (x, y) => g.P(ell(x, y + 2, 9, 4), 'white', .6) + g.P(circ(x + 6, y - 5, 2), 'white', .45) + g.P(circ(x - 4, y - 6, 1.5), 'white', .45)], ['신발 정리하기', 'mint', (x, y) => g.P(`M${x - 9} ${y + 5}V${y - 4}H${x - 2}L${x + 6} ${y}Q${x + 9} ${y + 3} ${x + 6} ${y + 5}H${x - 9}Z`, 'red', .6)],
        ['심부름 다녀오기', 'lemon', (x, y) => g.P(rect(x - 8, y - 4, 16, 12, 2), 'tan', .6) + g.L(`M${x - 5} ${y - 4}Q${x} ${y - 12} ${x + 5} ${y - 4}`, .7)], ['꼭 안아 드리기', 'lav', (x, y) => g.heart(x - 4, y, 1, 'pink', .55) + g.heart(x + 5, y + 2, .8, 'red', .55)], ['소원 들어 드리기', 'peach', (x, y) => g.star(x, y, 8, 'gold', .6)]];
      C.forEach(([t, c, ic], i) => {
        if (g.G >= 5 && i === 5) t = '___________';
        // 3학년: 쿠폰을 더 크게(84×70), 사용한 날 글씨도 크게 (2026-12-20)
        const x = 18 + (i % 2) * 90, y = 70 + Math.floor(i / 2) * 78;
        o += g.P(rect(x, y, 84, 70, 6), c);
        o += g.fold(`M${x + 22} ${y + 4}V${y + 66}`);
        o += g.T(x + 13, y + 35, '쿠폰', 5, { rot: -90 });
        o += g.P(circ(x + 53, y + 23, 12.5), 'white', .6) + g.sc(x + 53, y + 23, 1.12, ic(x + 53, y + 23));
        o += g.T(x + 53, y + 48, t, 5.2);
        o += g.T(x + 53, y + 61, '사용한 날 ___월 ___일', 3.5, { font: 'NanumGothic', weight: 700, fill: SUB });
      });
      o += g.scis(196, 144, 90);
      return o;
    }],
    ['표지와 쿠폰 봉투', g => {
      // 3학년: 표지·뒤표지는 쿠폰(84×70)보다 조금 크게, 봉투는 표지가 들어가게 크게. 둘레의 장식 그림은 버리는 종이라 뺐어요 (2026-12-20)
      let o = lab(g, 59, 64, '1. 표지 (쿠폰 맨 앞에 붙여요)');
      o += g.P(rect(15, 68, 88, 74, 7), 'red') + g.P(rect(21, 74, 76, 62, 5), 'cream', .55);
      o += carnation(g, 41, 101, .72, 'red', 'pink') + g.T(77, 97, '사랑의', 6.4) + g.T(77, 110, '효도 쿠폰', 6.4) + g.T(77, 125, '___ 드림', 4, { font: 'NanumGothic', weight: 700 });
      o += lab(g, 152, 64, '2. 뒤표지');
      o += g.P(rect(108, 68, 88, 74, 7), 'pink') + g.T(152, 94, '언제나', 6) + g.T(152, 107, '고맙습니다', 6) + g.heart(152, 122, 1, 'red', .55);
      o += lab(g, 105, 162, '3. 쿠폰 봉투');
      o += envelope(g, 57, 204, 96, 82, { c: 'pink', c2: 'lpink', top: 34, bot: 30, side: 16, stampC: 'lpink', stamp: (x, y) => carnation(g, x, y - 1, .3, 'red', 'pink') });
      return o;
    }],
  ]
};

/* ───── 6월 · 바다 친구 모빌 (2장) ───── */
const whale = (g, x, y, s = 1) => g.P(`M${f(x - 26 * s)} ${f(y)}Q${f(x - 26 * s)} ${f(y - 20 * s)} ${f(x)} ${f(y - 20 * s)}Q${f(x + 22 * s)} ${f(y - 20 * s)} ${f(x + 24 * s)} ${f(y - 2 * s)}L${f(x + 34 * s)} ${f(y - 14 * s)}Q${f(x + 38 * s)} ${f(y - 4 * s)} ${f(x + 30 * s)} ${f(y + 4 * s)}Q${f(x + 24 * s)} ${f(y + 14 * s)} ${f(x)} ${f(y + 14 * s)}Q${f(x - 26 * s)} ${f(y + 14 * s)} ${f(x - 26 * s)} ${f(y)}Z`, 'blue') + g.P(`M${f(x - 22 * s)} ${f(y + 4 * s)}Q${f(x)} ${f(y + 12 * s)} ${f(x + 22 * s)} ${f(y + 2 * s)}Q${f(x + 18 * s)} ${f(y + 13 * s)} ${f(x)} ${f(y + 13 * s)}Q${f(x - 20 * s)} ${f(y + 13 * s)} ${f(x - 22 * s)} ${f(y + 4 * s)}Z`, 'sky', .6) + g.face(x - 12 * s, y - 4 * s, .9 * s);
const octo = (g, x, y, s = 1) => { let o = ''; for (let k = 0; k < 5; k++) { const lx = x - 16 * s + k * 8 * s; o += g.P(`M${f(lx - 3.5 * s)} ${f(y)}Q${f(lx - 4 * s)} ${f(y + 16 * s)} ${f(lx + (k % 2 ? 4 : -4) * s)} ${f(y + 20 * s)}Q${f(lx + 4 * s)} ${f(y + 14 * s)} ${f(lx + 3.5 * s)} ${f(y)}Z`, 'pink', .7); } return o + g.P(`M${f(x - 20 * s)} ${f(y + 2 * s)}Q${f(x - 22 * s)} ${f(y - 26 * s)} ${x} ${f(y - 26 * s)}Q${f(x + 22 * s)} ${f(y - 26 * s)} ${f(x + 20 * s)} ${f(y + 2 * s)}Z`, 'pink') + g.face(x, y - 9 * s, 1.1 * s); };
S.s6 = {
  mon: '6월', title: '바다 친구 모빌', sub: '여름 시작 · 바다 친구들을 실에 매달아 교실에 걸어요', band: 'sky', badge: 'blue',
  deco: g => fish(g, 182, 25, .6, 'orange'),
  pages: [
    ['큰 친구', g => {
      let o = lab(g, 105, 62, '1. 점선 동그라미에 구멍을 뚫어 실을 꿰어요');
      o += g.pc(0, [22, 74, 88, 64], whale(g, 62, 112, 1.35) + hole(g, 66, 91));
      o += g.pc(1, [128, 70, 60, 76], octo(g, 158, 116, 1.3) + hole(g, 158, 88));
      o += g.pc(2, [24, 154, 68, 46], fish(g, 54, 180, 2.2, 'orange') + hole(g, 54, 173));
      o += g.pc(3, [120, 154, 68, 46], fish(g, 150, 180, 2.2, 'yellow') + hole(g, 150, 173));
      o += g.pc(4, [38, 222, 44, 54], g.P(rpoly(starPts(60, 254, 20, 9), 3), 'peach') + g.face(60, 256, 1) + hole(g, 60, 246.5));
      o += g.pc(5, [116, 220, 48, 56], g.P(`M134 270L120 250Q122 232 140 232Q158 232 160 250Z`, 'lpink') + g.L('M140 270L134 255M140 270L140 255M140 270L146 255', .5) + g.P(rect(134, 266, 12, 6, 2.5), 'lpink', .6) + g.face(140, 246, .7, { cheek: false }) + hole(g, 140, 237.5));
      return o;
    }],
    ['걸이와 작은 조각', g => {
      let o = lab(g, 105, 68.3, '2. 걸이 막대 (두 장 오려 가운데를 끼우면 십자 걸이가 돼요)');
      const bar = (y, c) => { let d = `M20 ${y}`; for (let x = 20; x < 190; x += 17) d += `Q${x + 8.5} ${y - 7} ${x + 17} ${y}`; d += `V${y + 16}`; for (let x = 190; x > 20; x -= 17) d += `Q${x - 8.5} ${y + 23} ${x - 17} ${y + 16}`; return g.P(d + 'Z', c) + [40, 70, 140, 170].map(x => hole(g, x, y + 8)).join(''); };
      // 3학년: 십자로 끼우려면 한 막대는 위에서, 다른 막대는 아래에서 가운데까지 잘라야 해요 (2026-12-20)
      o += bar(78, 'blue') + g.L('M105 78V86', 1.5);
      o += bar(112, 'navy') + g.L('M105 120V128', 1.5);
      o += lab(g, 105, 143, '가운데 굵은 선을 오려 두 막대를 십자로 끼워요');
      o += lab(g, 105, 160, '3. 작은 조각 (구멍에 실을 꿰어 매달아요)');
      const items = [
        (x, y) => g.P(`M${x} ${y - 12}Q${x + 10} ${y} ${x} ${y + 10}Q${x - 10} ${y} ${x} ${y - 12}Z`, 'sky') + g.face(x, y + 2, .6, { cheek: false }), (x, y) => g.P(`M${x} ${y - 9}Q${x + 7} ${y} ${x} ${y + 7}Q${x - 7} ${y} ${x} ${y - 9}Z`, 'sky'), (x, y) => fish(g, x, y, .9, 'pink'), (x, y) => fish(g, x, y, .9, 'leaf'),
        (x, y) => g.P(`M${x - 4} ${y + 16}Q${x - 10} ${y} ${x - 3} ${y - 16}Q${x + 2} ${y} ${x + 4} ${y + 16}Z`, 'tree') + g.P(`M${x + 2} ${y + 16}Q${x + 10} ${y + 2} ${x + 6} ${y - 8}Q${x + 12} ${y + 4} ${x + 8} ${y + 16}Z`, 'leaf', .6), (x, y) => g.P(circ(x, y, 10), 'white') + g.P(circ(x - 3, y - 3, 2.5), 'white', .4), (x, y) => g.P(rpoly(starPts(x, y, 12, 5.5), 2), 'gold') + g.face(x, y + 1, .6, { cheek: false }), (x, y) => g.P(ell(x, y, 13, 8), 'clay') + g.L(`M${x - 7} ${y - 4}L${x - 11} ${y - 12}M${x + 7} ${y - 4}L${x + 11} ${y - 12}`, .7) + g.dot(x - 11, y - 13, 1.2) + g.dot(x + 11, y - 13, 1.2) + g.face(x, y, .6, { cheek: false }),
      ];
      const hp = [[0, -4], [0, -1], [1.5, -1], [1.5, -1], [-2.4, 2], [4, -2], [0, -2.4], [0, -4]];
      o += grid(g, items.map((fn, k) => (x, y) => fn(x, y) + hole(g, x + hp[k][0], y + hp[k][1])), 36, 186, 46, 64, 4, 1.3);
      o += lab(g, 105, 284, '실 길이를 서로 다르게 하면 더 예뻐요');
      return o;
    }],
  ]
};

/* ───── 7월 · 여름 방학 그림일기 미니북 (2장) ───── */
S.s7 = {
  mon: '7월', title: '여름 방학 그림일기 미니북', sub: '여름 방학 · 반으로 접어 겹치면 작은 그림일기 책이 돼요', band: 'mint', badge: 'rind',
  deco: g => sun(g, 186, 25, 6),
  pages: [
    ['표지', g => {
      let o = lab(g, 105, 62, '1. 가운데 점선을 반으로 접어요 (왼쪽이 뒤표지, 오른쪽이 앞표지)');
      o += g.P(rect(16, 70, 178, 128, 7), 'sky');
      // 앞표지
      o += `<clipPath id="cv"><path d="${rect(16, 70, 178, 128, 7)}"/></clipPath><g clip-path="url(#cv)">` + g.P('M109 167Q130 158 150 168T200 166V200H109Z', 'blue') + g.P('M109 181Q130 172 150 182T200 180V200H109Z', 'navy') + `</g>`;
      o += g.P(rect(16, 70, 178, 128, 7), null);
      o += sun(g, 172, 88, 8) + cloud(g, 125, 92, 1);
      o += g.P(rect(114, 106, 72, 34, 8), 'white', .6) + g.T(150, 120, '나의 여름', 6.8) + g.T(150, 133, '그림일기', 6.8);
      o += fish(g, 138, 175, .8, 'orange') + g.T(150, 155, '___ 학년 ___ 반 이름 _______', 3.3, { font: 'NanumGothic', weight: 700 });
      // 뒤표지
      o += g.P(rect(26, 82, 70, 104, 6), 'lemon', .5) + g.T(61, 100, '방학 동안', 5) + g.T(61, 111, '가장 기억에 남는 일', 4) + g.ys(114, 172, 4).map(y => g.line(34, y, 88, .35)).join('');
      o += g.fold('M105 70V198');
      o += lab(g, 105, 214, '2. 꾸미기 스티커');
      const items = [(x, y) => g.P(circ(x, y, 12), 'pink') + g.P(circ(x, y, 5.5), 'white'), (x, y) => g.P(`M${x - 7} ${y - 4}L${x} ${y + 16}L${x + 7} ${y - 4}Z`, 'tan') + g.P(circ(x, y - 8, 8), 'lav') + g.face(x, y - 7, .7), (x, y) => g.P(`M${x - 16} ${y + 4}A16 16 0 0 0 ${x + 16} ${y + 4}Z`, 'rind') + g.P(`M${x - 13} ${y + 4}A13 13 0 0 0 ${x + 13} ${y + 4}Z`, 'melon', .6) + g.face(x, y + 8, .6), (x, y) => g.P(rpoly(starPts(x, y, 12, 5.5), 2), 'orange') + g.face(x, y + 1, .6, { cheek: false }), (x, y) => g.P(`M${x} ${y + 12}L${x - 13} ${y - 4}Q${x - 10} ${y - 14} ${x} ${y - 14}Q${x + 10} ${y - 14} ${x + 13} ${y - 4}Z`, 'peach') + g.L(`M${x} ${y + 12}L${x - 6} ${y - 12}M${x} ${y + 12}V${y - 14}M${x} ${y + 12}L${x + 6} ${y - 12}`, .5), (x, y) => g.P(rect(x - 12, y - 10, 24, 20, 4), 'gold') + g.P(rect(x - 12, y - 10, 24, 6, 3), 'orange', .6) + g.face(x, y + 3, .6)];
      o += grid(g, items, 45, 240, 60, 48, 3, 1.4);
      return o;
    }],
    ['속지 4쪽', g => {
      // 3학년: 속지를 표지(반쪽 89×128) 안에 들어갈 만큼 크게. 낱장 네 쪽이라 접는 선에 맞춰 스테이플러로 찍어요 (2026-12-20)
      let o = lab(g, 105, 62, '네 쪽을 차례대로 겹쳐 표지 안 접는 선에 맞추고 스테이플러로 찍어요');
      for (let i = 0; i < 4; i++) {
        const x = 16 + (i % 2) * 92, y = 68 + Math.floor(i / 2) * 124;
        o += g.P(rect(x, y, 86, 118, 5), 'white');
        o += g.T(x + 5, y + 9, '___월 ___일 ___요일', 3.4, { anchor: 'start', font: 'NanumGothic', weight: 700 });
        o += g.T(x + 57, y + 9, '날씨', 3.4, { anchor: 'start', font: 'NanumGothic', weight: 700 }) + g.P(circ(x + 70, y + 7.6, 2), 'gold', .45) + cloud(g, x + 78, y + 9.4, .3);
        o += g.P(rect(x + 5, y + 13, 76, 60, 3), 'lemon', .5);
        g.ys(y + 76, y + 106, 3).forEach(yy => o += g.line(x + 6, yy, x + 80, .35));
        o += g.T(x + 80, y + 114, `${i + 1}`, 3.6, { font: 'NanumGothic', weight: 800, fill: SUB });
      }
      o += g.scis(11, 128, 90);
      return o;
    }],
  ]
};

/* ───── 9월 · 들판 허수아비 세우기 (2장) ───── */
const sparrow = (g, x, y, s = 1) => g.P(ell(x, y, 10 * s, 8 * s), 'tan') + g.P(ell(x - 2 * s, y + 2 * s, 6 * s, 4 * s), 'cream', .55) + g.P(`M${f(x + 8 * s)} ${f(y - 2 * s)}L${f(x + 14 * s)} ${f(y)}L${f(x + 8 * s)} ${f(y + 2 * s)}Z`, 'orange', .55) + g.P(`M${f(x - 9 * s)} ${f(y)}L${f(x - 16 * s)} ${f(y - 5 * s)}L${f(x - 15 * s)} ${f(y + 3 * s)}Z`, 'brown', .55) + g.dot(x + 4 * s, y - 2.5 * s, .9 * s);
const dragonfly = (g, x, y, s = 1) => g.P(ell(x - 7 * s, y - 4 * s, 8 * s, 3 * s), 'sky', .55) + g.P(ell(x + 7 * s, y - 4 * s, 8 * s, 3 * s), 'sky', .55) + g.P(ell(x - 6 * s, y + 2 * s, 7 * s, 2.6 * s), 'sky', .55) + g.P(ell(x + 6 * s, y + 2 * s, 7 * s, 2.6 * s), 'sky', .55) + g.P(rect(x - 1.6 * s, y - 4 * s, 3.2 * s, 20 * s, 1.6 * s), 'red', .6) + g.P(circ(x, y - 6 * s, 3 * s), 'red', .6) + g.dot(x - 1.2 * s, y - 6.5 * s, .6 * s) + g.dot(x + 1.2 * s, y - 6.5 * s, .6 * s);
S.s9 = {
  mon: '9월', title: '들판 허수아비 세우기', sub: '가을 · 허수아비를 세우고 들판과 참새를 꾸며요', band: 'peach', badge: 'orange',
  deco: g => dragonfly(g, 185, 26, .6),
  pages: [
    ['허수아비', g => {
      let o = lab(g, 75, 62, '1. 허수아비 (뒤에 받침을 붙여 세워요)');
      // 3학년: 허수아비를 크게, 받침은 바닥이 평평한 띠(가운데 접어 세움) (2026-12-20)
      const cx = 75;
      let sc = '';
      sc += g.easy([cx - 68, 64, 136, 210], '');
      sc += g.P(rect(cx - 4, 120, 8, 168, 3), 'brown');
      sc += g.P(rect(cx - 60, 140, 120, 10, 5), 'brown');
      sc += g.P(rpoly([[cx - 32, 132], [cx + 32, 132], [cx + 40, 196], [cx - 40, 196]], 8), 'sky');
      sc += g.P(rect(cx - 64, 138, 18, 16, 5), 'sky', .7) + g.P(rect(cx + 46, 138, 18, 16, 5), 'sky', .7);
      sc += g.P(rect(cx - 14, 152, 14, 14, 2), 'gold', .6) + g.L(`M${cx - 12} 159H${cx - 2}M${cx - 7} 154V164`, .4) + g.P(rect(cx + 14, 172, 14, 12, 2), 'pink', .6);
      sc += g.P(`M${cx - 30} 196H${cx + 30}L${cx + 26} 226H${cx + 4}V214H${cx - 4}V226H${cx - 26}Z`, 'tan');
      sc += g.P(circ(cx, 108, 22), 'cream') + g.face(cx, 110, 1.6);
      sc += g.P(ell(cx, 92, 40, 7), 'gold') + g.P(`M${cx - 20} 92Q${cx - 20} 68 ${cx} 68Q${cx + 20} 68 ${cx + 20} 92Z`, 'gold') + g.P(rect(cx - 20, 84, 40, 6, 2), 'red', .6);
      sc += g.L(`M${cx - 12} 128L${cx} 136L${cx + 12} 128`, .6) ;
      o += g.sc(75, 68, 1.12, sc);
      o += lab(g, 174, 87.7, '2. 받침 (반으로 접어 세워요)');
      // 풀칠 날개와 받침은 한 조각: 바깥선만 굵게, 붙은 선은 접는 선. 바닥은 평평하게
      o += `<path d="${rpoly([[154, 92], [194, 92], [194, 110], [154, 110]], [3, 3, 0, 0])}" fill="url(#hatch)"/>`;
      o += g.P(rpoly([[154, 110], [194, 110], [194, 262], [154, 262]], [0, 0, 4, 4]), 'tan', 0);
      o += g.P(rpoly([[154, 92], [194, 92], [194, 262], [154, 262]], [3, 3, 4, 4]), null);
      o += g.fold('M154 110H194') + g.fold('M174 110V262');
      o += g.scis(199, 170, 90);
      return o;
    }],
    ['들판과 친구들', g => {
      let o = lab(g, 103.9, 80.2, '3. 들판 (허수아비 앞에 세워요)');
      // 들판·이삭·풀칠 날개는 한 조각: 바깥선만 굵게(이삭은 뾰족한 끝에 이어 붙여요), 날개와 붙은 선은 접는 선
      let d = 'M14 120'; for (let x = 14; x < 190; x += 9) d += `L${x + 4.5} 100L${x + 9} 120`;
      const heads = []; for (let x = 18.5; x < 190; x += 18) heads.push([ell(x, 96, 3, 6), ell(x + 3, 90, 2.6, 5)]);
      const outer = d + 'V201Q194 204 191 204H17Q14 204 14 201Z';
      o += g.P(outer, null, 1.7) + heads.map(([a, b]) => g.P(a, null, 1.7) + g.P(b, null, 1.7)).join('');
      o += g.P(d + 'V172H14Z', 'gold', 0) + heads.map(([a, b]) => g.P(a, 'tan', 0) + g.P(b, 'tan', 0) + g.L(b.replace(/Z$/, ''), .4)).join('');
      o += g.P(rect(14, 160, 180, 32, 0), 'tree', 0) + g.L('M14 160H194', .6);
      o += `<path d="${rpoly([[14, 192], [194, 192], [194, 204], [14, 204]], [0, 0, 3, 3])}" fill="url(#hatch)"/>` + g.fold('M14 192H194');
      o += lab(g, 105, 222, '4. 가을 친구들');
      const items = [(x, y) => sparrow(g, x + 1, y, 1.05), (x, y) => sparrow(g, x + 1, y, .92), (x, y) => dragonfly(g, x, y - 4, 1.1), (x, y) => dragonfly(g, x, y - 4, .95), (x, y) => sunC(g, x, y, 9), (x, y) => cloud(g, x, y + 4, 1.3) + g.face(x + 2, y + 1, .6, { cheek: false }), (x, y) => apple(g, x, y, .8, 'red'), (x, y) => g.P(ell(x, y + 2, 9, 8), 'tan') + g.P(rect(x - 9, y - 9, 18, 8, 4), 'brown', .7) + g.face(x, y + 4, .55, { cheek: false })];
      o += grid(g, items, 34, 248, 47, 46, 4, 1.25);
      return o;
    }],
  ]
};

/* ───── 10월 · 보름달 소원 카드 (2장) ───── */
const rabbit = (g, x, y, s = 1) => g.P(ell(x - 5 * s, y - 16 * s, 3.4 * s, 9 * s), 'white', .7) + g.P(ell(x + 5 * s, y - 16 * s, 3.4 * s, 9 * s), 'white', .7) + g.P(ell(x, y + 8 * s, 11 * s, 10 * s), 'white', .8) + g.P(circ(x, y - 3 * s, 9 * s), 'white', .8) + g.face(x, y - 3 * s, .8 * s);
const songpyeon = (g, x, y, s, c) => g.P(`M${f(x - 10 * s)} ${f(y + 5 * s)}Q${f(x - 11 * s)} ${f(y - 7 * s)} ${x} ${f(y - 7 * s)}Q${f(x + 11 * s)} ${f(y - 7 * s)} ${f(x + 10 * s)} ${f(y + 5 * s)}Z`, c) + g.face(x, y, .55 * s, { cheek: false });
S.s10 = {
  mon: '10월', title: '보름달 소원 카드', sub: '추석과 한글날 · 둥근 달 카드에 소원을 적고 차례상을 꾸며요', band: 'lav', badge: 'purple',
  deco: g => g.P(circ(185, 25, 8), 'yellow', .6),
  pages: [
    ['보름달 카드', g => {
      let o = lab(g, 105, 62, '1. 두 동그라미를 한 번에 오려 가운데를 접어요');
      // 두 동그라미와 이음 띠는 한 조각: 바깥선만 굵게, 가운데는 접는 선
      o += g.P(circ(105, 117, 50), null, 1.7) + g.P(circ(105, 223, 50), null, 1.7) + g.P(rect(80, 159, 50, 22, 0), null, 1.7);
      o += g.P(circ(105, 117, 50), 'yellow', 0) + g.P(circ(105, 223, 50), 'cream', 0) + g.P(rect(80, 159, 50, 11, 0), 'yellow', 0) + g.P(rect(80, 170, 50, 11, 0), 'cream', 0);
      o += g.fold('M80 170H130');
      o += g.P(circ(74, 112, 5), 'lemon', .4) + g.P(circ(138, 132, 6), 'lemon', .4) + g.P(circ(128, 96, 3.5), 'lemon', .4);
      o += rabbit(g, 96, 126, 1.2) + g.P(rect(114, 124, 12, 14, 3), 'brown', .7) + g.P(rect(113, 106, 4, 20, 2), 'tan', .6) + g.P(rect(109, 102, 12, 6, 3), 'tan', .6);
      o += g.T(105, 88, '한가위', 6);
      o += g.T(105, 196, '나의 소원', 6.4) + g.ys(198, 256, 4).map(y => g.line(72, y, 138, .4)).join('');
      o += g.scis(159, 117, 90);
      return o;
    }],
    ['차례상 꾸미기', g => {
      // 3학년: 차례상과 음식 조각을 크게 (2026-12-20)
      let o = lab(g, 105, 64, '2. 상 위에 음식 조각을 올려 붙여요');
      o += g.P(rect(14, 70, 182, 84, 8), 'brown') + g.P(rect(20, 76, 170, 72, 6), 'tan', .6) + g.P(rect(30, 154, 11, 26, 3), 'brown') + g.P(rect(169, 154, 11, 26, 3), 'brown');
      o += g.P(ell(62, 120, 30, 10), 'white', .7) + g.P(ell(148, 120, 30, 10), 'white', .7) + g.T(105, 95, '우리 집 차례상', 5.4);
      o += lab(g, 105, 196, '3. 음식 조각');
      const items = [(x, y) => songpyeon(g, x, y, 1.3, 'white'), (x, y) => songpyeon(g, x, y, 1.3, 'lpink'), (x, y) => songpyeon(g, x, y, 1.3, 'leaf'), (x, y) => songpyeon(g, x, y, 1.3, 'yellow'),
        (x, y) => apple(g, x, y, .9, 'red'), (x, y) => g.P(rect(x - 1.2, y - 19.5, 2.4, 7, 1), 'brown', .6) + g.P(`M${x} ${y - 14}C${x - 8} ${y - 14} ${x - 6} ${y - 2} ${x - 12} ${y + 4}C${x - 16} ${y + 14} ${x + 16} ${y + 14} ${x + 12} ${y + 4}C${x + 6} ${y - 2} ${x + 8} ${y - 14} ${x} ${y - 14}Z`, 'yellow') + g.face(x, y + 4, .7), (x, y) => g.P(ell(x, y + 2, 13, 11), 'orange') + g.P(rpoly(starPts(x, y - 9, 7, 3, 4, 0), 1), 'tree2', .6) + g.face(x, y + 3, .7), (x, y) => g.P(`M${x} ${y - 12}Q${x + 13} ${y - 4} ${x + 10} ${y + 6}Q${x} ${y + 14} ${x - 10} ${y + 6}Q${x - 13} ${y - 4} ${x} ${y - 12}Z`, 'brown') + g.P(ell(x, y + 8, 8, 3), 'tan', .5) + g.face(x, y, .6, { cheek: false }),
        (x, y) => g.P(rect(x - 13, y - 8, 26, 16, 4), 'gold') + g.L(`M${x - 9} ${y - 3}H${x + 9}M${x - 9} ${y + 3}H${x + 9}`, .4) + g.face(x, y, .55, { cheek: false }), (x, y) => g.P(rect(x - 12, y - 6, 24, 14, 3), 'cream') + g.P(rect(x - 12, y - 10, 24, 6, 3), 'pink', .6)];
      o += grid(g, items, 30, 222, 37.5, 50, 5, 1.2);
      return o;
    }],
  ]
};

/* ───── 11월 · 김장 배추 놀이 (2장) ───── */
S.s11 = {
  mon: '11월', title: '김장 배추 펼치기 책', sub: '늦가을 · 배춧잎을 한 장씩 들추면 김장 순서가 나와요', band: 'mint', badge: 'tree2',
  deco: g => g.P(ell(185, 27, 7, 9), 'leaf', .6) + g.P(ell(185, 31, 5, 5), 'cream', .6),
  pages: [
    ['배추 밑판', g => {
      let o = lab(g, 105, 64, '1. 배추 밑판 (3번 잎부터 풀칠 자리에 붙여요)');
      const cx = 105;
      o += g.P(`M${cx - 56} 130C${cx - 70} 80 ${cx - 20} 66 ${cx} 70C${cx + 20} 66 ${cx + 70} 80 ${cx + 56} 130L${cx + 40} 262Q${cx} 274 ${cx - 40} 262Z`, 'leaf');
      o += g.P(`M${cx - 38} 182Q${cx} 174 ${cx + 38} 182L${cx + 32} 262Q${cx} 272 ${cx - 32} 262Z`, 'cream', .7);
      o += g.face(cx, 244, 2);
      // 3학년: 잎을 들추면 보이도록 순서 글은 풀칠 자리 바로 아래에 둬요. 3번 잎부터 아래에서 위로 붙여요 (2026-12-20)
      ['소금에 절여요', '양념을 버무려요', '켜켜이 넣어요'].forEach((t, i) => o += g.glue(rect(cx - 30, 96 + i * 50, 60, 6, 2), null) + g.T(cx, 116 + i * 50, `${i + 1}. ${t}`, 4.6, { font: 'NanumGothic', weight: 800 }));
      o += g.scis(162.5, 150, 97);
      return o;
    }],
    ['잎과 양념 조각', g => {
      let o = lab(g, 105, 70, '2. 배춧잎 3장 (풀칠 자리에 윗부분만 붙여요)');
      const lf = (x, y, w, h, c, t) => g.P(`M${x - w / 2} ${y + 8}C${x - w / 2 - 6} ${y - h * .4} ${x - w * .2} ${y - h * .55} ${x} ${y - h * .5}C${x + w * .2} ${y - h * .55} ${x + w / 2 + 6} ${y - h * .4} ${x + w / 2} ${y + 8}L${x + w * .38} ${y + h * .5}Q${x} ${y + h * .58} ${x - w * .38} ${y + h * .5}Z`, c) + g.L(`M${x} ${y - 1}V${y + h * .5}`, .5);
      o += [['tree', 1], ['leaf', 2], ['mint', 3]].map(([c, n], k) => { const x = 40 + k * 65; return lf(x, 120, 54, 78, c) + g.face(x, 110, .95) + g.T(x, 99, `${n}`, 6); }).join('');
      o += lab(g, 105, 174, '3. 김장 재료 조각');
      const items = [
        (x, y) => g.P(`M${x - 6} ${y - 14}L${x + 6} ${y - 14}L${x + 4} ${y + 14}Q${x} ${y + 18} ${x - 4} ${y + 14}Z`, 'white') + g.P(rect(x - 7, y - 20, 14, 7, 3), 'leaf', .6) + g.face(x, y - 4, .6, { cheek: false }) + g.T(x, y + 22.5, '무', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(rect(x - 3, y - 18, 6, 30, 3), 'leaf') + g.P(rect(x - 3, y + 6, 6, 12, 3), 'white', .7) + g.P(rect(x + 4, y - 14, 5, 26, 2.5), 'tree', .7) + g.T(x + 3, y + 24.5, '파', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(`M${x} ${y - 12}Q${x + 13} ${y} ${x + 9} ${y + 9}Q${x} ${y + 13} ${x - 9} ${y + 9}Q${x - 13} ${y} ${x} ${y - 12}Z`, 'cream') + g.L(`M${x} ${y - 12}Q${x - 4} ${y} ${x} ${y + 12}M${x} ${y - 12}Q${x + 4} ${y} ${x} ${y + 12}`, .45) + g.face(x, y + 2, .55, { cheek: false }) + g.T(x, y + 18.5, '마늘', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(`M${x - 12} ${y}H${x + 12}L${x + 9} ${y + 12}H${x - 9}Z`, 'white') + g.P(ell(x, y, 12, 4), 'red', .6) + g.T(x, y + 18.5, '고춧가루', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(`M${x - 6.2} ${y - 14.2}L${x - 9.6} ${y - 19}L${x - 7.6} ${y - 20.2}L${x - 4.2} ${y - 15.4}Z`, 'tree2', .6) + g.P(`M${x - 4} ${y - 16}Q${x + 8} ${y - 6} ${x + 3} ${y + 14}L${x - 1} ${y + 15}Q${x + 2} ${y - 4} ${x - 6} ${y - 14}Z`, 'red') + g.T(x, y + 21.5, '고추', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(ell(x, y, 13, 10), 'white') + g.P(ell(x, y - 2, 10, 5), 'gray', .5) + g.T(x, y + 16.5, '소금', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
        (x, y) => g.P(rect(x - 18, y - 10, 36, 24, 4), 'sky') + g.P(rect(x - 20, y - 16, 40, 8, 3), 'blue', .7) + g.T(x, y + 4.8, '김치통', 4.2),
        (x, y) => g.P(ell(x, y, 16, 12), 'red') + g.P(ell(x, y - 4, 11, 6), 'peach', .5) + g.face(x, y + 3, .7) + g.T(x, y + 18.5, '배추김치', 3.6, { font: 'NanumGothic', weight: 700, fill: SUB }),
      ];
      o += grid(g, items, 34, 202, 47, 54, 4, 1.2);
      return o;
    }],
  ]
};

/* ───── 12월 · 새 디자인: 크리스마스 오너먼트 (1장) + 산타 편지 세트 (3장) ───── */
const santa = (g, x, y, s = 1) => g.P(circ(x, y, 14 * s), 'peach') + g.P(`M${f(x - 15 * s)} ${f(y + 1 * s)}Q${f(x - 16 * s)} ${f(y + 22 * s)} ${x} ${f(y + 24 * s)}Q${f(x + 16 * s)} ${f(y + 22 * s)} ${f(x + 15 * s)} ${f(y + 1 * s)}Q${f(x + 8 * s)} ${f(y + 8 * s)} ${x} ${f(y + 8 * s)}Q${f(x - 8 * s)} ${f(y + 8 * s)} ${f(x - 15 * s)} ${f(y + 1 * s)}Z`, 'white', .8) + g.P(`M${f(x - 14 * s)} ${f(y - 6 * s)}Q${f(x - 8 * s)} ${f(y - 30 * s)} ${f(x + 12 * s)} ${f(y - 26 * s)}Q${f(x + 20 * s)} ${f(y - 22 * s)} ${f(x + 18 * s)} ${f(y - 14 * s)}L${f(x + 14 * s)} ${f(y - 6 * s)}Z`, 'red') + g.P(rect(x - 17 * s, y - 10 * s, 34 * s, 7 * s, 3.5 * s), 'white', .7) + g.P(circ(x + 19 * s, y - 15 * s, 4 * s), 'white', .7) + g.face(x, y - 1 * s, 1.1 * s) + g.P(ell(x, y + 3.5 * s, 2.4 * s, 1.8 * s), 'pink', .5);
const snowman = (g, x, y, s = 1) => g.P(circ(x, y + 12 * s, 14 * s), 'white') + g.P(circ(x, y - 8 * s, 10 * s), 'white') + g.P(rect(x - 11 * s, y - 1.5 * s, 22 * s, 5 * s, 2.5 * s), 'red', .6) + g.P(`M${f(x - 10 * s)} ${f(y - 13 * s)}Q${f(x - 10 * s)} ${f(y - 25 * s)} ${x} ${f(y - 25 * s)}Q${f(x + 10 * s)} ${f(y - 25 * s)} ${f(x + 10 * s)} ${f(y - 13 * s)}Z`, 'blue', .7) + g.face(x, y - 7 * s, .85 * s) + g.P(`M${x} ${f(y - 5 * s)}L${f(x + 6 * s)} ${f(y - 4 * s)}L${x} ${f(y - 3 * s)}Z`, 'orange', .4);
S.s12a = {
  mon: '12월', title: '크리스마스 오너먼트', sub: '겨울과 크리스마스 · 동그란 장식을 오려 트리나 창문에 걸어요', band: 'mint', badge: 'red', single: true,
  deco: g => holly(g, 184, 26, .8),
  pages: [
    ['오너먼트 6개', g => {
      // 3학년: 장식을 크게(두 줄 세 단), 리본 띠는 구멍에 꿸 수 있는 가는 고리 띠로 바꿨어요 (2026-12-20)
      let o = lab(g, 92, 62, '점선 동그라미에 구멍을 뚫고 고리 띠를 꿰어 걸어요');
      const orn = (x, y, c, inner) => g.P(rect(x - 6, y - 34, 12, 9, 2), 'gold', .7) + g.P(circ(x, y, 26), c) + hole(g, x, y - 30) + inner;
      const at = (x0, y0, x1, y1, c) => `<g transform="translate(${x1} ${y1}) scale(1.27) translate(${-x0} ${-y0})">${c}</g>`;
      const P = [[46, 112, 46, 116], [105, 112, 126, 116], [164, 112, 46, 198], [46, 200, 126, 198], [105, 200, 46, 280], [164, 200, 126, 280]];
      const O = [
        g => orn(46, 112, 'red', santa(g, 46, 113, .85)),
        g => orn(105, 112, 'sky', snowman(g, 105, 112, .8) + snowflake(g, 90, 101, 3.5) + snowflake(g, 121, 122, 3.5)),
        g => orn(164, 112, 'tree', `<g>${g.P(`M164 97L177 123H151Z`, 'leaf', .7)}</g>` + g.P(rect(160, 123, 8, 5, 2), 'brown', .6) + g.star(164, 95, 5, 'gold', .6) + g.face(164, 114, .7)),
        g => orn(46, 200, 'gold', gift(g, 46, 206, 1, 'red', 'white')),
        g => orn(105, 200, 'lav', g.P(`M93 210C93 192 98 186 105 186C112 186 117 192 117 210Z`, 'gold', .7) + g.P(rect(90, 208, 30, 6, 3), 'gold', .7) + g.P(circ(105, 216, 3), 'orange', .6) + g.face(105, 200, .7) + g.L('M101 186Q105 182 109 186', .6)),
        g => orn(164, 200, 'pink', g.L('M160 218V190Q160 181 168 181Q176 181 176 190', 6) + '<path d="M160 218V190Q160 181 168 181Q176 181 176 190" fill="none" stroke="#fff" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round"/>' + g.L('M157.8 212L162.2 208M157.8 203L162.2 199M157.8 194L162.2 190M164 182.5L166 186.5M172 182.5L172 186.5', 1.3, 'red')),
      ];
      O.forEach((fn, k) => { const [x0, y0, x1, y1] = P[k]; o += at(x0, y0, x1, y1, fn(g)); });
      if (g.G < 4) o += lab(g, 182, 74, '고리 띠');
      if (g.G < 4) for (let i = 0; i < 6; i++) { const x = 171 + (i % 3) * 10, y = i < 3 ? 80 : 200; o += g.P(rect(x, y, 5.5, 110, 2), i % 2 ? 'red' : 'tree2', .9); }
      return o;
    }],
  ]
};
S.s12b = {
  mon: '12월', title: '산타에게 보내는 편지 세트', sub: '겨울과 크리스마스 · 봉투, 편지지, 꾸미기 스티커 세 장이에요', band: 'lpink', badge: 'red',
  deco: g => g.star(185, 25, 7, 'gold', .6),
  pages: [
    ['편지봉투', g => {
      let o = lab(g, 105, 62, '1. 날개를 차례로 접고, 아래 날개에 풀칠해 봉투를 만들어요');
      o += envelope(g, 40, 120, 130, 84, { c: 'red', c2: 'tree', face: 'white', top: 52, bot: 44, stampC: 'sky', stamp: (x, y) => snowflake(g, x, y, 7), deco: (x, y, w, h) => holly(g, x + 16, y + 14, .9) });
      if (g.G > 1) o += g.P(circ(105, 82, 9), 'white', .7) + g.star(105, 82.5, 6, 'gold', .55);
      if (g.G < 4) o += lab(g, 105, 259, '2. 봉투를 붙이는 스티커');
      if (g.G < 4) o += [[57, x => holly(g, x, 277, .55)], [89, x => g.star(x, 276.5, 6, 'gold', .55)], [121, x => snowflake(g, x, 276, 6)], [153, x => g.heart(x, 276.5, .95, 'red', .55)]].map(([x, fn]) => g.sc(x, 276, 1.25, g.P(circ(x, 276, 9), 'white', .7) + fn(x))).join('');
      return o;
    }],
    ['편지지', g => letter(g, 24, 58, 162, g.G >= 4 ? 182 : 224, { c: 'mint', to: '산타 할아버지께', lines: 10, deco: (x, y, w, h) => santa(g, x + w - 30, y + 36, .7) + holly(g, x + 26, y + h - 17, .9) + snowflake(g, x + 100, y + h - 16, 6) + snowflake(g, x + 60, y + h - 15, 3.6) })],
    ['꾸미기 스티커', g => {
      let o = lab(g, 105, 64, '편지지와 봉투를 꾸밀 조각이에요');
      const items = [
        (x, y) => santa(g, x, y + 2, .9), (x, y) => snowman(g, x, y, .9), (x, y) => gift(g, x, y + 4, 1.1), (x, y) => g.star(x, y, 14, 'gold') + g.face(x, y + 1, .9),
        (x, y) => holly(g, x, y, 1.3), (x, y) => g.P(circ(x, y, 15), 'white') + snowflake(g, x, y, 12), (x, y) => g.P(`M${x} ${y - 16}L${x + 14} ${y + 10}H${x - 14}Z`, 'tree') + g.P(rect(x - 3, y + 10, 6, 6, 2), 'brown', .6) + g.face(x, y + 2, .6), (x, y) => bubble(g, x, y - 4, 46, 16, '메리 크리스마스', 'lemon').replace('font-size="5"', 'font-size="4.2"'),
        (x, y) => g.P(`M${x - 10} ${y - 12}H${x + 6}V${y + 4}Q${x + 14} ${y + 4} ${x + 14} ${y + 12}H${x - 10}Z`, 'red') + g.P(rect(x - 12, y - 16, 20, 6, 3), 'white', .6), (x, y) => g.P(circ(x, y, 12), 'blue') + g.P(rect(x - 4, y - 16, 8, 5, 2), 'gold', .6) + g.face(x, y, .6), (x, y) => bubble(g, x, y - 4, 36, 16, '고마워요', 'pink'), (x, y) => g.P(`M${x} ${y - 14}A14 14 0 1 0 ${x + 10} ${y + 10}A11 11 0 1 1 ${x} ${y - 14}Z`, 'yellow') + g.face(x - 9, y + 3, .45, { cheek: false }),
      ];
      o += grid(g, items, 43, 96, 62, 58, 3, 1.2);
      return o;
    }],
  ]
};

/* ───── 1·2월 · 세뱃돈 봉투와 덕담 카드 (2장) ───── */
const kite = (g, x, y, s = 1, c = 'blue') => g.P(rpoly([[x, y - 16 * s], [x + 14 * s, y], [x, y + 16 * s], [x - 14 * s, y]], 2.5 * s), c) + g.L(`M${x} ${f(y - 12.5 * s)}V${f(y + 12.5 * s)}M${f(x - 10.5 * s)} ${y}H${f(x + 10.5 * s)}`, .5) + g.P(circ(x, y, 3.2 * s), 'white', .5) + g.face(x, y - 8 * s, .55 * s, { cheek: false });
const saekdong = (g, x, y, w, h) => { const cs = ['red', 'gold', 'tree', 'blue', 'pink', 'purple']; let o = ''; const n = 6, bw = w / n; for (let i = 0; i < n; i++) o += `<rect x="${f(x + i * bw)}" y="${f(y)}" width="${f(bw)}" height="${f(h)}" fill="${g.fill(cs[i])}"/>`; return o + `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="none" stroke="${INK}" stroke-width=".6"/>` + Array.from({ length: n - 1 }, (_, i) => g.L(`M${f(x + (i + 1) * bw)} ${y}V${y + h}`, .4)).join(''); };
S.s1 = {
  mon: '1·2월', title: '세뱃돈 봉투와 덕담 카드', sub: '설날과 진급 · 색동 봉투에 세뱃돈과 덕담을 담아요', band: 'lpink', badge: 'red',
  deco: g => kite(g, 185, 25, .45),
  pages: [
    ['세뱃돈 봉투 2개', g => {
      let o = lab(g, 105, 62, '날개를 접어 붙이고, 위 날개는 끼워서 닫아요');
      // 3학년: 봉투를 크게(덕담 카드 66×116이 들어가요) (2026-12-20)
      const env2 = (x, c, c2, ch) => {
        const y = 102, w = 74, h = 128;
        let r = flap(g, [[x + w, y], [x, y], [x + 8, y - 32], [x + w - 8, y - 32]], c);
        r += flap(g, [[x, y + h], [x + w, y + h], [x + w - 8, y + h + 32], [x + 8, y + h + 32]], 'glue');
        r += flap(g, [[x, y], [x, y + h], [x - 10, y + h - 8], [x - 10, y + 8]], c2);
        r += flap(g, [[x + w, y + h], [x + w, y], [x + w + 10, y + 8], [x + w + 10, y + h - 8]], c2);
        r += `<path d="M${x} ${y}H${x + w}V${y + h}H${x}Z" fill="${g.fill(c)}"/>`;
        r += saekdong(g, x + 6, y + 8, w - 12, 14);
        r += g.P(circ(x + w / 2, y + 58, 18), 'gold') + g.T(x + w / 2, y + 66, ch, 20);
        r += g.face(x + w / 2, y + 86, 1);
        r += g.T(x + w / 2, y + 104, '받는 사람', 4, { font: 'NanumGothic', weight: 700 }) + g.line(x + 10, y + 117, x + w - 10, .4, INK);
        r += g.fold(`M${x} ${y}H${x + w}V${y + h}H${x}Z`);
        return r;
      };
      o += env2(18, 'pink', 'lpink', '복') + env2(118, 'sky', 'lav', '설');
      o += lab(g, 105, 276, '봉투를 닫는 매듭 스티커');
      for (let i = 0; i < 4; i++) { const x = 57 + i * 32; o += g.P(circ(x, 291, 10), ['red', 'gold', 'tree', 'blue'][i], .8) + g.P(rpoly([[x, 284], [x + 6, 291], [x, 298], [x - 6, 291]], 1.2), 'white', .55); }
      return o;
    }],
    ['덕담 카드와 설날 조각', g => {
      // 3학년: 덕담 카드는 봉투(74×128)에 들어가는 66×116 크기로 (2026-12-20)
      let o = lab(g, 105, 64, '1. 덕담 카드 2장 (봉투에 함께 넣어요)');
      for (let i = 0; i < 2; i++) {
        const x = 30 + i * 84, y = 68;
        o += g.P(rect(x, y, 66, 116, 6), i ? 'lav' : 'lemon') + saekdong(g, x + 6, y + 6, 54, 8);
        o += g.T(x + 33, y + 28, i ? '새해 다짐' : '새해 덕담', 6) + g.ys(y + 32, y + 100, 4).map(yy => g.line(x + 7, yy, x + 59, .4)).join('') + g.T(x + 58, y + 110, '___ 드림', 3.8, { anchor: 'end', font: 'NanumGothic', weight: 700 });
      }
      o += lab(g, 105, 200, '2. 설날 조각');
      const items = [
        (x, y) => kite(g, x, y - 2, 1.1, 'blue'), (x, y) => kite(g, x, y - 2, 1.1, 'pink'),
        (x, y) => g.P(`M${x - 14} ${y - 4}H${x + 14}Q${x + 12} ${y + 14} ${x} ${y + 14}Q${x - 12} ${y + 14} ${x - 14} ${y - 4}Z`, 'white') + g.P(ell(x, y - 4, 14, 3.6), 'cream', .6) + g.P(ell(x - 5, y - 4, 3, 1.6), 'white', .4) + g.P(ell(x + 4, y - 4.5, 3, 1.6), 'white', .4) + g.face(x, y + 5, .7),
        (x, y) => g.P(`M${x - 13} ${y - 6}Q${x} ${y - 14} ${x + 13} ${y - 6}L${x + 9} ${y + 12}H${x - 9}Z`, 'tan') + g.L(`M${x - 10} ${y}H${x + 10}M${x - 9} ${y + 6}H${x + 9}`, .5) + g.P(rect(x - 2, y - 22, 4, 14, 2), 'brown', .6) + g.T(x, y + 4.5, '복', 5),
        (x, y) => [-8.4, -2.8, 2.8, 8.4].map(dx => g.P(rect(x + dx - 3, y - 14, 6, 28, 3), 'tan', .7)).join('') + [-8.4, -2.8, 2.8, 8.4].map(dx => g.dot(x + dx, y, 1)).join(''),
        (x, y) => g.P(circ(x, y, 13), 'gold') + g.P(rect(x - 4, y - 4, 8, 8, 1), 'white', .6) + g.L(`M${x - 9} ${y - 9}`, .1),
        (x, y) => tag(g, x, y, 37, 18, '한 학년 UP!', 'mint').replace('font-size="5"', 'font-size="4.6"'), (x, y) => bubble(g, x, y - 4, 34, 16, '새해 복!', 'pink'),
      ];
      o += grid(g, items, 34, 228, 47, 52, 4, 1.15);
      return o;
    }],
  ]
};
const PADV = {
  's3:0': g => g.adv({ boxes: [[[14, 250, 182, 34], (x, y) => heartSeal(g, x, y, 'red'), (x, y) => flower(g, x, y, 10, 'pink')]], door: [52, 128, 48, 14, '창문'], mats: [[130, 100, '실']] }),
  's3:1': g => g.adv({ boxes: [[[14, 244, 182, 40], (x, y) => flower(g, x, y, 12, 'pink'), (x, y) => butterfly(g, x, y, 1.2)]], pop: [105, 149, 26, 8, 'h'], door: [36, 96, 30, 14, '비밀'], mats: [[160, 84, '리본']] }),
  's4:0': g => g.adv({ boxes: [[[14, 194, 182, 90], (x, y) => g.P(leafD(x, y + 14, 30, 9, -90), 'leaf'), (x, y) => flower(g, x, y, 13, 'pink')]], mats: [[50, 100, '모루'], [160, 100, '모루']] }),
  's5:1': g => (g.G >= 6 ? g.door(124, 74, 26, 14, '열어요') + g.mat(190, 126, '리본') : ''),
  's6:0': g => (g.G >= 6 ? g.mat(105, 150, '비즈') + g.mat(105, 270, '비즈') : ''),
  's7:0': g => g.adv({ pop: [105, 134, 24, 10, 'v'], door: [168, 166, 20, 12, '사진'] }),
  's9:0': g => (g.G >= 5 ? g.mat(28, 146, '할핀') + g.mat(116, 146, '할핀') : '') + (g.G >= 6 ? g.door(48, 172, 22, 14, '주머니') + g.mat(72, 76, '털실') : ''),
  's10:0': g => g.adv({ door: [112, 140, 22, 14, '토끼집'], mats: [[84, 100, '반짝']] }),
  's11:0': g => g.adv({ door: [90, 232, 30, 16, '김치'], mats: [[105, 82, '털실']] }),
  's12a:0': g => g.adv({ boxes: [[[14, 254, 182, 30], (x, y) => g.P(circ(x, y, 12), 'red') + g.P(rect(x - 3, y - 15, 6, 4, 1), 'gold', .5), (x, y) => g.star(x, y, 12, 'gold')]], mats: [[66, 132, '반짝'], [125, 132, '반짝'], [184, 132, '반짝']] }),
  's12b:0': g => g.adv({ boxes: [[[14, 250, 182, 34], (x, y) => g.P(circ(x, y, 9), 'white', .7) + holly(g, x, y + 1, .6), (x, y) => snowflake(g, x, y, 10)]], door: [52, 128, 48, 14, '창문'], mats: [[130, 100, '실']] }),
  's12b:1': g => g.adv({ boxes: [[[14, 244, 182, 40], (x, y) => santa(g, x, y + 2, .6), (x, y) => holly(g, x, y, 1.1)]], pop: [105, 149, 26, 8, 'h'], door: [36, 96, 30, 14, '비밀'], mats: [[60, 84, '리본']] }),
  's1:0': g => (g.G >= 6 ? g.door(47, 125, 20, 9, '열어요') + g.door(143, 125, 20, 9, '열어요') + g.mat(57, 108, '매듭') + g.mat(153, 108, '매듭') : ''),
  's1:1': g => (g.G >= 6 ? g.door(30, 150, 24, 12, '비밀') : ''),
};
Object.defineProperty(S, '_padv', { value: PADV, enumerable: false });
Object.defineProperty(S, '_h', { value: { envelope, letter, flap, heartSeal, butterfly, bubble, tag, sun, tulip, cloud, rainbow, hole }, enumerable: false });
module.exports = S;
