// 월별 행사 도안 예시 — 그림체 A(귀여운 캐릭터) 공통 도구. 단위 mm, A4 210×297
const f = n => Math.round(n * 100) / 100;
function rpoly(pts, r) {
  const n = pts.length; let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
    const ri = Array.isArray(r) ? r[i] : r;
    const da = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1, db = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
    const k1 = Math.min(ri, da / 2) / da, k2 = Math.min(ri, db / 2) / db;
    const s = [p[0] + (a[0] - p[0]) * k1, p[1] + (a[1] - p[1]) * k1], e = [p[0] + (b[0] - p[0]) * k2, p[1] + (b[1] - p[1]) * k2];
    d += (i ? 'L' : 'M') + f(s[0]) + ' ' + f(s[1]) + 'Q' + f(p[0]) + ' ' + f(p[1]) + ' ' + f(e[0]) + ' ' + f(e[1]);
  }
  return d + 'Z';
}
const starPts = (cx, cy, R, r, n = 5, a0 = -Math.PI / 2) => Array.from({ length: n * 2 }, (_, i) => { const a = a0 + i * Math.PI / n, q = i % 2 ? r : R; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; });
const circ = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
const ell = (cx, cy, rx, ry) => `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`;
const rect = (x, y, w, h, r = 0) => rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const INK = '#3B302C', SUB = '#6B5E57';
const PAL = {
  tree: '#7CC68A', tree2: '#5DB476', red: '#F2877B', gold: '#FFD36E', blue: '#8DCAF0', pink: '#F7B5C6', snow: '#FFFFFF',
  brown: '#C48A5C', cream: '#FFF4DE', orange: '#FFA562', purple: '#B9A2E6', sky: '#D4EEFC', mint: '#BFE8D0', yellow: '#FFE89A',
  leaf: '#A8D86E', clay: '#E9A47A', clay2: '#D98B60', lpink: '#FDE1E8', melon: '#F7837E', rind: '#6CC17F', tan: '#E8BE8A',
  peach: '#FFC9A8', navy: '#7FA6D9', lav: '#E3D9F7', lemon: '#FFF3C4', white: '#FFFFFF', gray: '#E9E4E0'
};
const LW = 0.85;

function mk(bw, G = 3) {
  const LWg = G <= 2 ? 1.05 : LW;
  const fill = k => k == null ? 'none' : bw ? (k === 'ink' ? INK : '#fff') : (PAL[k] || k);
  const g = { bw, fill, G };
  // 도안 그림 위 안내 글씨는 빼요(조각 이름만 남겨요)
  g.note = t => {
    const KW = /칼|선생님|풀|붙이|붙여|접|잘라|오려|구멍|가위집|할핀|끼워|끼우|밀어|당겨|열어|자리|곳|바닥|옆면|앞면|뒷면|옆벽|날개|덮개|들추|겹|세워|세움|세우|말아|길|입구|감는|나와|올라와|걸려|담아|써요|그려|꾸며|하게|해요|칸|대어|넣어|조금|밖으로|안쪽|큰 것부터|위에|아래|뒤에/;
    t = String(t == null ? '' : t);
    if (!KW.test(t)) return t;
    const m = /^([^(:]+?)\s*[(:]/.exec(t);
    if (m && !KW.test(m[1])) return m[1].trim();
    return '';
  };
  g.P = (d, c, w) => `<path d="${d}" fill="${fill(c)}"${w === 0 ? '' : ` stroke="${INK}" stroke-width="${w || LWg}"`} stroke-linejoin="round" stroke-linecap="round"/>`;
  g.L = (d, w, c) => `<path d="${d}" fill="none" stroke="${c && !bw ? fill(c) : INK}" stroke-width="${w || LWg}" stroke-linecap="round" stroke-linejoin="round"/>`;
  g.dot = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c ? fill(c) : INK}"/>`;
  g.fold = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width=".45" stroke-dasharray="2.2 1.6" stroke-linecap="round"/>`;
  g.glue = (d, tx, ty, rot = 0) => `<path d="${d}" fill="url(#hatch)" stroke="${INK}" stroke-width=".6" stroke-linejoin="round"/>` + '';
  g.T = (x, y, s, size, o = {}) => {
    const font = o.font || 'Jua', anchor = o.anchor || 'middle';
    const fl = o.fill == null ? INK : o.fill === 'none' ? 'none' : PAL[o.fill] ? (bw ? (o.bwFill || '#fff') : PAL[o.fill]) : o.fill;
    const st = o.stroke ? ` stroke="${o.stroke === true ? INK : o.stroke}" stroke-width="${o.sw || .7}" stroke-linejoin="round" paint-order="${o.po || 'stroke'}"` : '';
    const tr = o.rot ? ` transform="rotate(${o.rot} ${f(x)} ${f(y)})"` : '';
    return `<text x="${f(x)}" y="${f(y)}" font-family="${font}" font-size="${size}" font-weight="${o.weight || 400}" text-anchor="${anchor}" fill="${fl}"${st}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${tr}>${esc(s)}</text>`;
  };
  // 얼굴: 점 눈, 볼터치(컬러만), 웃는 입
  g.face = (x, y, s = 1, o = {}) => {
    let r = g.dot(x - 2.4 * s, y, .78 * s) + g.dot(x + 2.4 * s, y, .78 * s);
    if (!bw && o.cheek !== false) r += `<ellipse cx="${f(x - 4.1 * s)}" cy="${f(y + 1.5 * s)}" rx="${f(1.25 * s)}" ry="${f(.75 * s)}" fill="#FF9F9F" opacity=".85"/><ellipse cx="${f(x + 4.1 * s)}" cy="${f(y + 1.5 * s)}" rx="${f(1.25 * s)}" ry="${f(.75 * s)}" fill="#FF9F9F" opacity=".85"/>`;
    r += g.L(`M${f(x - 1.15 * s)} ${f(y + 1 * s)}Q${f(x)} ${f(y + 2.4 * s)} ${f(x + 1.15 * s)} ${f(y + 1 * s)}`, .55 * s);
    return r;
  };
  // 가위 표시
  g.scis = (x, y, rot = 0, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})"><circle cx="-2.6" cy="-1.6" r="1.25" fill="#fff" stroke="${INK}" stroke-width=".45"/><circle cx="-2.6" cy="1.6" r="1.25" fill="#fff" stroke="${INK}" stroke-width=".45"/><path d="M-1.6 -1L3.6 1.6M-1.6 1L3.6 -1.6" stroke="${INK}" stroke-width=".55" stroke-linecap="round"/></g>`;
  g.line = (x1, y, x2, w = .35, c = '#B9AFA8') => `<path d="M${f(x1)} ${f(y)}H${f(x2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  g.heart = (x, y, s, c, w) => g.P(`M${f(x)} ${f(y + 4 * s)}C${f(x - 7 * s)} ${f(y - 1 * s)} ${f(x - 4 * s)} ${f(y - 6.5 * s)} ${f(x)} ${f(y - 3 * s)}C${f(x + 4 * s)} ${f(y - 6.5 * s)} ${f(x + 7 * s)} ${f(y - 1 * s)} ${f(x)} ${f(y + 4 * s)}Z`, c, w);
  g.star = (x, y, R, c, w) => g.P(rpoly(starPts(x, y, R, R * .5), R * .16), c, w);
  g.sparkle = (x, y, r, c) => g.P(`M${f(x)} ${f(y - r)}Q${f(x + r * .18)} ${f(y - r * .18)} ${f(x + r)} ${f(y)}Q${f(x + r * .18)} ${f(y + r * .18)} ${f(x)} ${f(y + r)}Q${f(x - r * .18)} ${f(y + r * .18)} ${f(x - r)} ${f(y)}Q${f(x - r * .18)} ${f(y - r * .18)} ${f(x)} ${f(y - r)}Z`, c || 'gold', .5);
  // 학년 단계 도구
  // 1~2학년 오리는 선: 네모 대신 그림 모양을 둥글게 따라가는 굵은 선(버리는 종이를 줄여요) 2026-12-20
  const cutl = c => `<g filter="url(#cutl)">${c}</g>`;
  g.cutl = cutl;
  g.pc = (k, b, c) => { if (G === 1 && k >= 3) return ''; if (G === 2 && k >= 6) return ''; return G <= 2 ? cutl(c) : c; };
  g.stk = (k, b, c) => G >= 4 ? '' : g.pc(k, b, c);
  const tiny = (x, y, t, a = 'middle') => { t = g.note(t); return t ? g.T(x, y, t, 3.3, { font: 'NanumGothic', weight: 800, fill: SUB, anchor: a }) : ''; };
  const sc = (x, y, s, c) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s}) translate(${f(-x)} ${f(-y)})">${c}</g>`;
  g.sc = sc;
  // 6학년: 칼집 창문(세 변 칼집, 한 변 접기)
  g.door = (x, y, w, h, t = '열어요') => `<path d="M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` + g.fold(`M${f(x)} ${f(y)}V${f(y + h)}`) + (t && t !== '열어요' ? g.T(x + w / 2, y + h / 2 + 1.4, t, 3.6, { font: 'NanumGothic', weight: 800 }) : '');
  // 5학년: 접는 선 위 튀어나오는 칸 (dir 'h' 가로 접는 선, 'v' 세로 접는 선)
  g.pop = (cx, cy, w, d, dir = 'h') => {
    if (dir === 'h') return `<path d="M${f(cx - w / 2)} ${f(cy - d)}V${f(cy + d)}M${f(cx + w / 2)} ${f(cy - d)}V${f(cy + d)}" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` + g.fold(`M${f(cx - w / 2)} ${f(cy - d)}H${f(cx + w / 2)}M${f(cx - w / 2)} ${f(cy + d)}H${f(cx + w / 2)}`) + tiny(cx, cy + d + 4, '튀어나오는 칸');
    return `<path d="M${f(cx - d)} ${f(cy - w / 2)}H${f(cx + d)}M${f(cx - d)} ${f(cy + w / 2)}H${f(cx + d)}" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>` + g.fold(`M${f(cx - d)} ${f(cy - w / 2)}V${f(cy + w / 2)}M${f(cx + d)} ${f(cy - w / 2)}V${f(cy + w / 2)}`) + tiny(cx, cy + w / 2 + 4, '튀어나오는 칸');
  };
  // 6학년: 다른 재료 붙이는 자리
  // 재료 표시(리본·단추 등 점선 동그라미와 글씨)는 도안에 넣지 않아요(만드는 방법에 적어요) 2026-12-20
  g.mat = () => '';
  // 4~6학년 본 쪽 조각 모듈 (box 안에 그림, motif(x,y)는 약 30mm 크기 조각)
  g.adv = (a = {}) => {
    let o = '';
    if (G >= 4 && a.boxes) a.boxes.forEach(([b, m1, m2]) => o += g.module(b, m1, m2));
    if (G >= 5 && a.pop) o += g.pop(...a.pop);
    if (G >= 6 && a.door) o += g.door(...a.door);
    if (G >= 6 && a.mats) a.mats.forEach(m => o += g.mat(...m));
    return o;
  };
  g.module = (b, motif, motif2) => {
    const [bx, by, bw, bh] = b;
    if (bh > 120 && bw > 120) return g.module([bx, by, bw, bh / 2 - 2], motif, motif2) + g.module([bx, by + bh / 2 + 2, bw, bh / 2 - 2], motif2 || motif, motif);
    const wide = bw >= bh;
    let o = tiny(bx + bw / 2, by + 3, bw < 70 ? (G === 4 ? '겹쳐 붙이기' : G === 5 ? '세우기' : '움직이기') : G === 4 ? '겹쳐 붙이기: 큰 조각 위에 작은 조각을 겹쳐요' : G === 5 ? '세우기: 아래 날개를 접어 세워 붙여요' : '움직이기: 띠를 칼집에 끼워 밀고 당겨요');
    const cy = by + 6 + (bh - 6) / 2;
    if (G === 4) {
      const ss = [1.05, .8, .58], n = 3;
      const sl = Math.min(1, (wide ? bh - 8 : bw - 4) / 32);
      ss.forEach((s0, i) => { const s = s0 * sl; const x = wide ? bx + bw * (i + .5) / (motif2 ? 6 : 3) : bx + bw / 2, y = wide ? cy : by + 6 + (bh - 6) * (i + .5) / (motif2 ? 6 : 3); o += sc(x, y, s, motif(x, y)); });
      if (motif2) ss.forEach((s0, i) => { const s = s0 * sl; const x = wide ? bx + bw * (i + 3.5) / 6 : bx + bw / 2, y = wide ? cy : by + 6 + (bh - 6) * (i + 3.5) / 6; o += sc(x, y, s, motif2(x, y)); });
      return o;
    }
    const stand = (x, y, s, m) => { const tw = 26 * s, th = 7 * s; return sc(x, y - 4 * s, s * .85, m(x, y - 4 * s)) + g.P(rect(x - tw / 2, y + 12 * s, tw, th, 1.5), 'white', .6) + g.glue(rect(x - tw / 2, y + 12 * s + th, tw, th * .9, 1.5)) + g.fold(`M${f(x - tw / 2)} ${f(y + 12 * s)}H${f(x + tw / 2)}M${f(x - tw / 2)} ${f(y + 12 * s + th)}H${f(x + tw / 2)}`); };
    const slider = (x, y, s, m, len) => g.P(rect(x, y - 3.5, len, 7, 2), 'white', .6) + tiny(x + len / 2 + 6, y + 1, '밀고 당기는 띠', 'middle') + sc(x, y, s * .7, m(x, y));
    const sl = Math.min(1, (wide ? bh - 10 : bw - 4) / 40);
    if (G === 5) {
      const k = wide ? 3 : 3;
      for (let i = 0; i < k; i++) { const x = wide ? bx + bw * (i + .5) / k : bx + bw / 2, y = wide ? cy - 2 : by + 6 + (bh - 6) * (i + .5) / k - 2; o += stand(x, y, sl, i === 1 && motif2 ? motif2 : motif); }
      return o;
    }
    // 6학년
    if (bw < 100 && bw >= bh * .8) { const yy = by + 8 + (bh - 8) * .5; return o + stand(bx + 12, yy - 6, sl * .75, motif) + slider(bx + 26, yy, sl * .75, motif2 || motif, bw - 28); }
    if (wide) {
      o += stand(bx + bw * .16, cy - 2, sl, motif);
      const len = Math.min(110, bw * .62);
      o += slider(bx + bw * .34, cy - (bh > 40 ? 8 : 0), sl, motif2 || motif, len);
      if (bh > 40) o += slider(bx + bw * .34, cy + 12, sl, motif, len);
    } else {
      o += stand(bx + bw / 2, by + 6 + (bh - 6) * .2, sl, motif);
      o += `<g transform="rotate(90 ${f(bx + bw / 2)} ${f(by + 6 + (bh - 6) * .45)})">` + slider(bx + bw / 2 - 10, by + 6 + (bh - 6) * .45, sl, motif2 || motif, Math.min(80, bh * .4)) + '</g>';
    }
    return o;
  };
  g.easy = (b, c) => G <= 2 ? cutl(c) : c;
  g.N = n => Math.max(1, Math.round(n * [0.5, 0.75, 1, 1, 1.25, 1.35][G - 1]));
  g.ys = (top, bot, n) => { const m = g.N(n), st = (bot - top) / m; return Array.from({ length: m }, (_, i) => top + st * (i + 1)); };
  return g;
}

// 쪽 틀: 얇은 머리 띠(제목·학년), 아래 안내. 학년·반·이름 칸은 오려서 버리는 곳이라 뺐어요 2026-12-20
const DEFS = `<defs><pattern id="hatch" width="2.2" height="2.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.2" height="2.2" fill="#fff"/><path d="M0 0V2.2" stroke="#A9A19B" stroke-width=".45"/></pattern>`
  + `<filter id="cutl" filterUnits="userSpaceOnUse" x="-10" y="-10" width="230" height="320" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/><feComponentTransfer in="b" result="a"><feFuncA type="linear" slope="25" intercept="-2.625"/></feComponentTransfer><feGaussianBlur in="a" stdDeviation="0.5" result="b2"/><feComponentTransfer in="b2" result="o"><feFuncA type="linear" slope="60" intercept="-1"/></feComponentTransfer><feFlood flood-color="${INK}"/><feComposite in2="o" operator="in" result="oi"/><feFlood flood-color="#fff"/><feComposite in2="a" operator="in" result="iw"/><feMerge><feMergeNode in="oi"/><feMergeNode in="iw"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const BODY_BOX = [8, 22, 194, 262]; // 도안이 들어가는 칸 (x, y, 너비, 높이)
function page(g, m, body, opt = {}) {
  const mon = m.mon, tw = String(m.title).length;
  const head = g.P(rect(8, 5.5, 194, 13, 6.5), g.bw ? 'white' : m.band, .6)
    + g.P(circ(16, 12, 5), m.badge, .6)
    + g.T(16, mon.length > 2 ? 13.3 : 13.6, mon, mon.length > 2 ? 3.4 : 4.4, { fill: g.bw ? INK : '#fff', stroke: g.bw ? null : INK, sw: .5 })
    + g.T(24, 14, m.title, 6, { anchor: 'start' })
    + (opt.pill ? g.T(198, 13.6, opt.pill, 3.6, { anchor: 'end', font: 'NanumGothic', weight: 800, fill: SUB }) : '');
  const tr = opt.fit ? `<g transform="${opt.fit}">${body}</g>` : body;
  const foot = g.scis(14, 289.4, 0, .8) + g.T(19, 290.6, '굵은 선을 따라 오려요', 3.3, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB })
    + g.fold('M60 289.4H68') + g.T(70, 290.6, '점선은 접어요', 3.3, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB })
    + `<rect x="94" y="287.6" width="6" height="3.6" fill="url(#hatch)" stroke="${INK}" stroke-width=".4"/>` + g.T(102, 290.6, '풀칠해요', 3.3, { anchor: 'start', font: 'NanumGothic', weight: 700, fill: SUB })
    + g.T(198, 290.6, '초등교사 홍지희 · 계절·행사 만들기 예시', 3.1, { anchor: 'end', font: 'NanumGothic', weight: 700, fill: '#A79C95' });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">${DEFS}<rect width="210" height="297" fill="#fff"/>${head}${tr}${foot}</svg>`;
}
module.exports = { f, rpoly, starPts, circ, ell, rect, PAL, INK, SUB, LW, mk, page, DEFS, BODY_BOX };
