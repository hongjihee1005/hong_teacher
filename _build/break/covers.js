/* 쉬는 시간 그림 찍기: 판 놀이 시작 화면의 판, 메뉴의 방 그림(_build/break/cover/*.webp).
   저장소 루트에서 python3 -m http.server 8765 뒤에  node _build/break/covers.js [이름…]  — 만든 PNG를 covers.py가 webp로 줄임 */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const OUT = process.env.OUT || path.join(__dirname, 'cover'), want = process.argv.slice(2), B = 'http://localhost:8765/break/';
const OM = [[7, 7], [8, 8], [7, 8], [7, 6], [6, 7], [8, 7], [5, 7], [4, 7], [6, 6], [5, 5], [6, 8], [6, 9], [8, 6], [9, 5], [5, 9]];
const GO = [[2, 6], [6, 2], [6, 6], [2, 2], [4, 6], [4, 2], [2, 4], [6, 4], [5, 4], [5, 3], [3, 3], [3, 2], [4, 4], [4, 3], [7, 4], [7, 3], [1, 3], [7, 5], [1, 2]];
async function two(p) { await p.click('[data-m=two]'); await p.locator('input[name=bdT][value="0"]').check({ force: true }); await p.click('.bd-go2'); await p.waitForTimeout(700) }
const G = {
  async omok(p) { await two(p); for (const [x, y] of OM) await at(p, 30 + 40 * x, 30 + 40 * y) },
  async baduk(p) { await two(p); for (const [x, y] of GO) await at(p, 30 + 40 * x, 30 + 40 * y) },
  async connect4(p) { await two(p); for (const c of [3, 3, 2, 4, 3, 2, 4, 1, 4, 4, 5, 2, 1, 5, 0]) await at(p, 14 + 76 * c + 38, 200) },
  async othello(p) { await two(p); for (let i = 0; i < 22; i++) { const q = await p.evaluate(i => { const L = [...document.querySelectorAll('.ot-can')]; const c = L[(i * 7 + 3) % L.length]; return [+c.getAttribute('cx'), +c.getAttribute('cy')] }, i); await at(p, ...q) } },
  async janggi(p) { await two(p) },
};
async function at(p, x, y) { const r = await p.evaluate(([x, y]) => { const s = document.querySelector('.bd-svg'), b = s.getBoundingClientRect(), v = s.getAttribute('viewBox').split(' '); return [b.left + x * b.width / v[2], b.top + y * b.height / v[3]] }, [x, y]); await p.mouse.click(...r); await p.waitForTimeout(90) }
/* 메뉴 그림: 방마다 한 장(room-*), 학년마다 한 장(<방>-g*) — 실제 자료의 생성기로 그림 */
const fsr = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), uri = n => 'data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, 'cover', n + '.webp')).toString('base64');
const PZ = JSON.parse(fsr('sudoku/puzzles.json')), MZ = require('../maze/maze.js'), SD = require('../spot/spot.js');
const { execSync } = require('child_process'), CS = JSON.parse(execSync('python3 -B -c "import sys,json;sys.path.insert(0,sys.argv[1]);import specs;print(json.dumps({g:specs.grade(g) for g in range(1,7)}))" ' + path.join(__dirname, '../coloring')));
const CD = new Function(fsr('coloring/designs.js').replace(/if \(typeof module.*$/m, '') + ';return CD')();
const PAL = { 1: ['#F2A541', '#E4572E', '#5FA55A', '#4AA9CF'], 2: ['#4AA9CF', '#F6D24A', '#E06C9C', '#5FA55A'], 3: ['#E4572E', '#F2A541', '#F6D24A', '#2F9C93', '#3C7DC4'], 4: ['#8562C2', '#4AA9CF', '#B2DFDB', '#F48FB1', '#FFF176'], 5: ['#F2A541', '#E4572E', '#C2185B', '#FFE0B2', '#8E24AA'], 6: ['#2F9C93', '#9CCC65', '#F6D24A', '#3C7DC4', '#E1F5FE', '#E4572E'] };
function color(g, k) { const L = CS[g].map(s => ({ s, e: CD.make(s).els.filter(e => !e.line) })).sort((a, b) => a.e.length - b.e.length), x = L[k], P = PAL[g], fl = {}; const key = {}; let n = 0; x.e.forEach((e, i) => { const q = e.d.replace(/-?[\d.]+/g, '').length + '|' + e.d.length; if (!(q in key)) key[q] = n++; fl[i] = P[key[q] % P.length] }); return CD.svg(x.s, fl, 1.6).html }
function sud(g, k, mine) { const d = PZ[g], n = d.n, c = 100 / n; let h = '', a = '', b = ''; const p = d.p[k], s = d.s[k]; for (let i = 0; i < n * n; i++) { const t = p[i] !== '0' ? p[i] : (i * 7 + 3) % 5 < mine ? s[i] : ''; if (t) h += `<text x="${(i % n + .5) * c}" y="${(Math.floor(i / n) + .5) * c + c * .23}" font-size="${c * .62}" text-anchor="middle" font-weight="700" fill="${p[i] !== '0' ? '#17213A' : '#1D56C9'}">${t}</text>` } for (let i = 0; i <= n; i++) { const z = i * c; if (i % d.bw) a += `M${z} 0V100`; else b += `M${z} 0V100`; if (i % d.bh) a += `M0 ${z}H100`; else b += `M0 ${z}H100` } return `<svg viewBox="-1.5 -1.5 103 103" style="background:#fff"><path d="${a}" stroke="#AEB8C8" stroke-width=".6"/><path d="${b}" stroke="#17213A" stroke-width="1.8"/>${h}</svg>` }
function maze(g, k, on) { const m = MZ.make(MZ.specs(g)[k]); return MZ.svg(m, { sol: on }).replace('fill="#fff"', 'fill="#FBF7EA"').replace(/#F2A93B/g, '#F07818').replace('opacity=".55"', 'opacity=".95"') }
const spot = (g, k, s) => SD.svg(SD.make(SD.specs(g)[k]), s).replace(/href="art\/([^"]+)"/g, (_, f) => 'href="data:image/webp;base64,' + fs.readFileSync(path.join(__dirname, '../../break/spot/art', f)).toString('base64') + '"');
const pencils = ['#E53935', '#FB8C00', '#FDD835', '#43A047', '#1E88E5', '#8E24AA', '#D81B60'].map(c => `<i style="width:34px;height:210px;display:block"><b style="display:block;height:46px;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(${c} 38%,#EBCB9E 38.5%)"></b><b style="display:block;height:164px;background:linear-gradient(90deg,rgba(255,255,255,.28) 0 30%,transparent 30% 68%,rgba(0,0,0,.16) 68%),${c}"></b></i>`).join('');
const TOPO = (fsr('maze/page.css').match(/--topo:(url\(.*?"\))/s) || [])[1];
const at2 = (x, y, w, r, h, ex = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;transform:rotate(${r}deg);${ex}">${h}</div>`, SHD = 'filter:drop-shadow(0 16px 16px rgba(0,0,0,.35));';
function rooms(ori) {
  return {
    'room-sudoku': ['#E4E9F0', at2(330, 40, 330, 7, sud(5, 3, 0), SHD) + at2(96, 60, 350, -6, sud(3, 6, 3), SHD) + at2(560, 250, 22, 38, '<i style="display:block;height:44px;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(#17213A 26%,#EBCB9E 26.5%)"></i><i style="display:block;height:260px;background:linear-gradient(90deg,#FFD769 34%,#F2B620 34% 68%,#D59A0C 68%)"></i>', SHD)],
    'room-coloring': ['#DCDCDF', at2(70, 42, 400, -4, '<div style="background:#fff;padding:14px">' + color(4, 44) + '</div>', SHD) + at2(478, 226, 260, 0, `<div style="display:flex;gap:3px">${pencils}</div>`)],
    'room-maze': [`#123B35 ${TOPO}`, at2(-60, 90, 330, -8, '<div style="border-radius:16px;overflow:hidden;opacity:.55">' + maze(2, 121) + '</div>') + at2(210, 34, 390, 4, '<div style="border-radius:18px;overflow:hidden">' + maze(4, 4, 1) + '</div>', SHD)],
    'room-spot': ['#F9CF4A', at2(330, 110, 370, 5, '<div style="background:#fff;padding:12px">' + spot(3, 36, 1) + '</div>', SHD) + at2(34, 50, 370, -5, '<div style="background:#fff;padding:12px">' + spot(3, 36, 0) + '</div>', SHD)],
    'room-board': ['radial-gradient(circle at 50% 40%,#5A4333,#2C1F17)', `<img src="${uri('board-omok')}" style="position:absolute;left:150px;top:-28px;width:440px;border-radius:12px;transform:perspective(1300px) rotateX(42deg) rotateZ(-16deg);box-shadow:-12px 20px 0 -3px #9C7133,-36px 60px 60px -10px rgba(0,0,0,.65)">`],
    'room-origami': ['#F3D9DC', ori.map((o, i) => at2([10, 190, 450][i], [120, -20, 190][i], [290, 390, 270][i], [-6, 4, 5][i], o, 'filter:drop-shadow(0 16px 12px rgba(90,30,50,.3));')).join('')],
  };
}
function grades(og) {
  const o = {}, W = (w, h, r = 0) => at2(200 - w / 2, 20, w, r, h, 'filter:drop-shadow(0 9px 9px rgba(0,0,0,.28));');
  for (let g = 1; g <= 6; g++) {
    o['sudoku-g' + g] = ['#E4E9F0', W(258, sud(g, 12, 1))]; o['coloring-g' + g] = ['#DCDCDF', W(258, '<div style="background:#fff;padding:9px">' + color(g, [0, 24, 47, 52, 40, 50, 58][g]) + '</div>')];
    o['maze-g' + g] = [`#123B35 ${TOPO}`, W(258, '<div style="border-radius:12px;overflow:hidden">' + maze(g, [0, 106, 136, 122, 208, 214, 226][g]) + '</div>')]; o['spot-g' + g] = ['#F9CF4A', at2(27, 18, 346, 0, '<div style="background:#fff;padding:8px">' + spot(g, [0, 21, 23, 33, 37, 47, 34][g], 0) + '</div>', 'filter:drop-shadow(0 9px 9px rgba(0,0,0,.28));')];
    o['origami-g' + g] = ['#F3D9DC', og[g].map((s, i) => at2([-14, 92, 226][i], [92, 0, 100][i], [200, 220, 186][i], [-5, 3, 6][i], s, 'filter:drop-shadow(0 9px 7px rgba(90,30,50,.28));')).join('')];
  }
  return o;
}
const OG = { 1: ['펭귄', '우리 집', '여우 얼굴'], 2: ['왕관', '튤립', '병아리'], 3: ['종이배', '종이비행기', '셔츠'], 4: ['백조', '하트', '물풍선'], 5: ['나비', '점프 개구리', '연꽃'], 6: ['소노베 큐브', '종이학', '이어진 두 마리 학'] };
async function menu(b) {
  const p = await b.newPage({ viewport: { width: 720, height: 450 } }), ori = [];
  for (const [g, n] of [[2, '튤립'], [6, '종이학'], [3, '종이배']]) { await p.goto(B + `origami/g${g}.html`); await p.waitForSelector('.og-card'); ori.push(await p.evaluate(n => { const c = [...document.querySelectorAll('.og-card')].find(e => e.textContent.includes(n)); return c ? c.querySelector('.og-th svg').outerHTML : '' }, n)) }
  const og = {}; for (const [g, L] of Object.entries(OG)) { await p.goto(B + `origami/g${g}.html`); await p.waitForSelector('.og-card'); og[g] = await p.evaluate(L => L.map(n => { const c = [...document.querySelectorAll('.og-card')].find(e => e.textContent.includes(n)); return c ? c.querySelector('.og-th svg') : '' }).map(v => { if (!v) return ''; v = v.cloneNode(true); v.querySelectorAll('.og-badge').forEach(t => t.remove()); v.querySelectorAll('text').forEach(t => { const r = t.previousElementSibling; if (r && r.tagName === 'rect') r.remove(); t.remove() }); return v.outerHTML }), L); if (og[g].some(s => !s)) console.log('못 찾음', g, L, og[g].map(s => s.length)) }
  await p.close(); const q = await b.newPage();
  console.log('종이접기 그림', ori.map(o => o.length).join(' '));
  const draw = async (k, [bg, h], w, H) => { await q.setViewportSize({ width: w, height: H }); await q.setContent(`<style>${fsr('origami/svg.css')}*{box-sizing:border-box}body{margin:0;width:${w}px;height:${H}px;overflow:hidden;position:relative;background:${bg};font-family:sans-serif}svg{display:block;width:100%;height:auto}</style>${h}`); await q.screenshot({ path: path.join(OUT, k + '.png') }) };
  const R = rooms(ori), Gd = grades(og); for (const k in R) await draw(k, R[k], 720, 450); for (const k in Gd) await draw(k, Gd[k], 400, 300);
}
(async () => {
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  if (!want.length || want.includes('menu')) await menu(b);
  await Promise.all(Object.keys(G).filter(k => !want.length || want.includes(k)).map(async k => {
    const p = await b.newPage({ viewport: { width: 1200, height: 800 } }); p.on('pageerror', e => console.log(k, 'ERR', e.message));
    await p.goto(B + `board/${k}.html`); await G[k](p); await p.mouse.move(1190, 790); await p.waitForTimeout(2500);
    console.log(k, await p.evaluate(() => !!document.querySelector('.b3-on')));
    await p.addStyleTag({ content: '.bd-lastm,.c4-last,.ot-last,.ot-can,.bd-ghost{display:none!important}.bd-bwrap{filter:none!important}' });
    await p.locator('.bd-bwrap').screenshot({ path: path.join(OUT, `board-${k}.png`), omitBackground: true });
    await p.close();
  }));
  await b.close();
})();
