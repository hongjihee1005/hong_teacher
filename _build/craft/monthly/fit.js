// 도안 그림을 쪽 가득 맞추는 크기·위치 계산 (2026-12-20)
// 그림 범위는 resvg로 재고, 결과는 fits.json에 남겨 같은 그림이면 다시 재지 않아요.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { DEFS, BODY_BOX } = require('./lib');
const CACHE = path.join(__dirname, 'fits.json');
let cache = null, dirty = false, Resvg = null;
function load() { if (cache) return; try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch (e) { cache = {}; } }
function save() { if (dirty) { const o = {}; Object.keys(cache).sort().forEach(k => o[k] = cache[k]); fs.writeFileSync(CACHE, JSON.stringify(o, null, 0).replace(/,"/g, ',\n"')); dirty = false; } }
process.on('exit', save);
const FONT_DIR = process.env.CRAFT_FONTS || '/home/claude/fonts';
function bbox(body) {
  if (!Resvg) Resvg = require('@resvg/resvg-js').Resvg;
  const fonts = ['Jua-Regular.ttf', 'NanumGothic-Regular.ttf', 'NanumGothic-Bold.ttf', 'NanumGothic-ExtraBold.ttf'].map(x => path.join(FONT_DIR, x)).filter(fs.existsSync);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">${DEFS.replace(/<filter[\s\S]*<\/filter>/, '')}${body.replace(/ filter="url\(#cutl\)"/g, '')}</svg>`;
  const r = new Resvg(svg, { font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'NanumGothic' } });
  const b = r.getBBox(); return b ? [b.x, b.y, b.width, b.height] : null;
}
function fit(body, G, maxS = 1.45) {
  load();
  const key = crypto.createHash('md5').update(body).digest('hex').slice(0, 16);
  let b = cache[key];
  if (!b) { b = bbox(body); if (!b) return ''; b = b.map(v => Math.round(v * 100) / 100); cache[key] = b; dirty = true; }
  const pad = G <= 2 ? 3.2 : 1.2;
  const [x, y, w, h] = [b[0] - pad, b[1] - pad, b[2] + 2 * pad, b[3] + 2 * pad];
  const [BX, BY, BW, BH] = BODY_BOX;
  const s = Math.min(BW / w, BH / h, maxS);
  const tx = BX + (BW - w * s) / 2 - x * s, ty = BY + (BH - h * s) / 2 - y * s;
  const r = v => Math.round(v * 1000) / 1000;
  return `matrix(${r(s)} 0 0 ${r(s)} ${r(tx)} ${r(ty)})`;
}
module.exports = { fit, save };
