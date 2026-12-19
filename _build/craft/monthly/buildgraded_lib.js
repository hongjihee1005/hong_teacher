// 학년 단계 도안 공통 (buildgraded.js·gen_site.js가 씀)
const { f, mk, page, rect, circ, rpoly, starPts, INK, SUB } = require('./lib');
const M = require('./months'), S = require('./sets');
require('./gx3'); require('./gx45'); require('./gx67'); require('./gx911'); require('./gx121');
const ACT = ['', '색칠하고 네모 선을 따라 오려요', '큰 조각을 네모 선 따라 오려 붙여요', '모양 선을 따라 오려 붙여요', '내가 그린 조각을 더해 꾸며요', '용수철과 받침으로 입체를 더해요', '열리는 창문과 여러 재료를 더해요'];
const lab = (g, x, y, s, size = 3.6) => g.T(x, y, s, size, { font: 'NanumGothic', weight: 700, fill: SUB });

// 4~6학년 더하기 조각 쪽
function extra(g, st) {
  const G = g.G, c1 = st.band, c2 = st.badge;
  let o = lab(g, 105, 62, G === 4 ? '빈 조각에 직접 그려 작품에 더해 붙여요' : G === 5 ? '용수철을 조각 뒤에 붙이면 톡 튀어나와요. 받침을 붙이면 세울 수 있어요' : '창문을 작품 위에 붙이고 칼집을 내면 문이 열려요');
  const blanks = [
    (x, y) => g.P(circ(x, y, 15), 'white'),
    (x, y) => g.P(rpoly(starPts(x, y + 1, 17, 8), 2.5), 'white'),
    (x, y) => g.heart(x, y + 2, 2.6, 'white'),
    (x, y) => g.P(`M${x - 16} ${y + 8}a6 6 0 0 1 3 -11a9 9 0 0 1 16 -3a7 7 0 0 1 11 10a3 3 0 0 1 2 4Z`, 'white'),
    (x, y) => g.P(rect(x - 17, y - 11, 34, 22, 9), 'white') + g.P(`M${x - 5} ${y + 10.6}L${x - 8} ${y + 17}L${x + 2} ${y + 10.6}Z`, 'white', 0) + g.L(`M${x - 5} ${y + 11}L${x - 8} ${y + 17}L${x + 2} ${y + 11}`),
    (x, y) => g.P(rect(x - 16, y - 12, 32, 24, 4), 'white'),
    (x, y) => { let s = ''; for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / 5; s += g.P(circ(x + 9 * Math.cos(a), y + 9 * Math.sin(a), 7), 'white'); } return s + g.P(circ(x, y, 6), 'white'); },
    (x, y) => g.P(`M${x} ${y - 16}Q${x + 15} ${y} ${x} ${y + 16}Q${x - 15} ${y} ${x} ${y - 16}Z`, 'white'),
  ];
  const nb = G === 4 ? 8 : 4;
  const by = 76;
  o += lab(g, 105, by, '빈 조각 (직접 그려 색칠해요)', 3.4);
  for (let i = 0; i < nb; i++) { const x = 30 + (i % 4) * 50, y = by + 24 + Math.floor(i / 4) * 46; o += blanks[i](x, y); }
  let y0 = by + 24 + Math.ceil(nb / 4) * 46 - 8;
  if (G === 4) {
    o += lab(g, 105, y0 + 8, '이름 카드와 설명 카드', 3.4);
    o += g.P(rect(18, y0 + 16, 80, 44, 6), c1) + g.T(58, y0 + 30, '만든 사람', 5.4) + g.line(28, y0 + 48, 88, .4, INK);
    o += g.P(rect(110, y0 + 16, 82, 74, 6), 'white') + g.T(151, y0 + 30, '내 작품 설명', 5.4) + [44, 56, 68, 80].map(d => g.line(118, y0 + d, 184, .35)).join('');
    o += g.P(rect(18, y0 + 66, 80, 24, 6), c2) + g.T(58, y0 + 81, `${st.mon} 작품`, 5.4, { fill: 'white', stroke: true, sw: .8, bwFill: '#fff' });
    return o;
  }
  // 용수철 띠
  const spring = (x, y, n = 6, w = 70) => { let r = g.P(rect(x, y, w, 10, 1.5), c1); const st = w / n; for (let k = 1; k < n; k++) r += g.fold(`M${f(x + k * st)} ${y}V${y + 10}`); return r + g.glue(rect(x, y, st, 10, 1.5)) + g.glue(rect(x + w - st, y, st, 10, 1.5)); };
  const ns = G === 5 ? 4 : 2;
  o += lab(g, 105, y0 + 8, '용수철 띠 (점선을 번갈아 앞뒤로 접어요)', 3.4);
  for (let i = 0; i < ns; i++) o += spring(18 + (i % 2) * 92, y0 + 16 + Math.floor(i / 2) * 18, 6, 82);
  let y1 = y0 + 16 + Math.ceil(ns / 2) * 18 + 6;
  // 세움 받침
  const stand = (x, y) => g.P(rpoly([[x, y], [x + 40, y], [x + 40, y + 34], [x, y + 34]], 3), c2) + g.fold(`M${x} ${y + 12}H${x + 40}M${x} ${y + 23}H${x + 40}`) + g.glue(rect(x, y + 23, 40, 11, 2), x + 20, y + 28.5) + g.T(x + 20, y + 8, '세움 받침', 3.4, { font: 'NanumGothic', weight: 800, fill: g.bw ? INK : '#fff' });
  o += lab(g, 105, y1 + 4, '세움 받침 (세모 기둥으로 접어 작품 뒤에 붙여요)', 3.4);
  const nst = G === 5 ? 3 : 2;
  for (let i = 0; i < nst; i++) o += stand(22 + i * 58, y1 + 10);
  let y2 = y1 + 52;
  if (G === 6) {
    o += lab(g, 105, y2 + 4, '열리는 창문 (굵은 가운데 선은 선생님이 칼로 내요)', 3.4);
    const win = (x, y, c) => g.P(rect(x, y, 52, 44, 4), c) + g.P(rect(x + 5, y + 5, 42, 34, 2), 'white', .6) + g.L(`M${x + 26} ${y + 5}V${y + 39}M${x + 5} ${y + 5}H${x + 47}M${x + 5} ${y + 39}H${x + 47}`, 1.4) + g.fold(`M${x + 5} ${y + 5}V${y + 39}M${x + 47} ${y + 5}V${y + 39}`) + g.P(circ(x + 22, y + 22, 1.4), c2, .4) + g.P(circ(x + 30, y + 22, 1.4), c2, .4);
    o += win(18, y2 + 10, c1) + win(78, y2 + 10, c2);
    o += g.P(rect(140, y2 + 10, 52, 44, 5), 'white') + g.T(166, y2 + 22, '여러 재료', 4.4) + lab(g, 166, y2 + 32, '털실·단추·색종이', 3.2) + lab(g, 166, y2 + 39, '모루·리본으로', 3.2) + lab(g, 166, y2 + 46, '꾸며 보아요', 3.2);
  }
  return o;
}

function pagesOf(key, d) {
  if (d.pages) return d.pages.map(([n, fn], i) => ({ name: n, fn: g => fn(g) + ((S._padv[`${key}:${i}`] || (() => ''))(g)) }));
  return [{ name: '', fn: g => d.body(g) + (d.adv ? d.adv(g) : '') }];
}

function pagesFor(key, d, G) { if (d.gx && d.gx[G]) return d.gx[G].pages.map(([n, fn]) => ({ name: n, fn })); return pagesOf(key, d).concat(G >= 4 ? [{ name: '더하기 조각', fn: g => extra(g, d) }] : []); }
function renderPage(g, d, G, p, i, N) {
  const bw = g.bw;
  const m = Object.assign({}, d, { sub: `${d.sub.split(' · ')[0]} · ${G}학년: ${(d.gx && d.gx[G] && d.gx[G].act) || ACT[G]}` });
  const pillT = `${G}학년` + (N > 1 ? ` · ${i + 1}/${N}쪽${p.name ? ' ' + p.name : ''}` : '');
  const pw = Math.min(90, 14 + pillT.length * 3.1);
  const pill = g.P(rect(12, 43.5, pw, 9, 4.5), bw ? 'white' : d.badge, .6) + g.T(12 + pw / 2, 49.6, pillT, 3.8, { font: 'NanumGothic', weight: 800, fill: bw ? INK : '#fff' });
  return page(g, m, pill + p.fn(g));
}
module.exports = { pagesFor, renderPage, ACT };
