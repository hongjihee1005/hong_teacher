/* 귀여운 판 트리 팝업 카드(m12_cute.js)를 미리 그려 사이트용 자료 ../m12_cute_svg.js 로 저장 (2026-12-19)
   사이트 쪽에서는 그림 도구(paper·Clipper2·opentype 등)를 싣지 않고 이 자료만 씀.
   다시 만들기: npm i paper 가 된 곳에서  NODE_PATH=<node_modules 폴더> node _build/craft/sample/render_cute.js
   그다음 python3 _build/craft/build.py && python3 _build/theme/apply_content_theme.py craft/m12.html */
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.resolve(__dirname, '..') + '/', L = path.resolve(__dirname, '../../../common/lib') + '/';
const paper = require('paper/dist/paper-core.js');
const ctx = { Math, String, Object, Array, Number, JSON, console, paper, Float32Array, Uint8Array, Uint16Array, Int32Array, BigInt, Uint32Array, Int16Array, Int8Array, Float64Array, DataView, ArrayBuffer, atob, TextDecoder, Map, Set, Symbol, Error, TypeError, RangeError, parseInt, parseFloat, isNaN, Date, RegExp, Promise, Reflect, Proxy, WeakMap };
ctx.window = ctx; vm.createContext(ctx);
const run = (f, tail) => vm.runInContext(fs.readFileSync(f, 'utf8') + (tail || ''), ctx, { filename: f });
run(L + 'rough.js', ';window.rough=rough');
run(L + 'perfect-freehand.min.js', ';window.perfectFreehand=perfectFreehand');
run(L + 'simplex-noise.min.js', ';window.SimplexNoise=SimplexNoise');
run(L + 'clipper2.min.js', ';window.Clipper2=Clipper2');
run(L + 'chroma.min.js'); run(L + 'opentype.min.js');
for (const f of ['hjxmas_font.js', 'hjxmas_dongle.js', 'hjxmas_bhs.js']) run(__dirname + '/' + f);
for (const f of ['lib.js', 'sample/m12_sample.js', 'sample/m12_cute.js']) run(R + f);
// 그림 자료(d="…")를 작게: 직선만으로 된 길은 거의 한 줄에 놓인 점을 빼고(Douglas–Peucker, 0.05), 수는 0.1 단위로
function dp(pts, eps) {
  if (pts.length < 4) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let mx = 0, mi = -1; const [x1, y1] = pts[a], [x2, y2] = pts[b], dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy || 1e-9;
    for (let i = a + 1; i < b; i++) { const [x, y] = pts[i]; let t = ((x - x1) * dx + (y - y1) * dy) / L2; t = Math.max(0, Math.min(1, t)); const ex = x1 + t * dx - x, ey = y1 + t * dy - y, d = ex * ex + ey * ey; if (d > mx) { mx = d; mi = i; } }
    if (mi > 0 && mx > eps * eps) { keep[mi] = 1; st.push([a, mi], [mi, b]); } }
  return pts.filter((_, i) => keep[i]);
}
const r1 = n => String(Math.round(n * 10) / 10);
const slim = s => s.replace(/ d="([^"]*)"/g, (m, d) => {
  if (/^[MLZ0-9.\s\-]+$/.test(d)) return ' d="' + d.split('M').filter(x => x.trim()).map(sp => { const z = /Z\s*$/.test(sp), nums = sp.replace(/[LZ]/g, ' ').trim().split(/\s+/).map(Number), pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
    return 'M' + dp(pts, .12).map(p => r1(p[0]) + ' ' + r1(p[1])).join('L') + (z ? 'Z' : ''); }).join('') + '"';
  return ' d="' + d.replace(/-?\d+\.\d+/g, r1) + '"'; });
const N = ctx.CR.sampleCute, out = {};
for (const st of ['arch', 'snow']) {
  N.style = st; out[st] = { done: slim(N.done()) };
  for (const mode of ['bw', 'color']) { ctx.CR.mode = mode; const o = out[st][mode] = {};
    for (const [g, ks] of Object.entries({ 1: ['g1'], 2: ['g2a', 'g2b'], 3: ['g3a', 'g3b'], 4: ['g4a', 'g4b'], 5: ['g5a', 'g5b'], 6: ['g6a', 'g6b'] })) o[g] = ks.map(k => slim(N[k]())); }
}
const js = '/* 자동으로 만든 파일 — 직접 고치지 마세요. 원본 sample/m12_cute.js, 만들기 sample/render_cute.js */\nwindow.CR_CUTE=' + JSON.stringify(out) + ';\n';
fs.writeFileSync(R + 'm12_cute_svg.js', js); console.log('m12_cute_svg.js', js.length);
