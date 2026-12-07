/* 바둑 개념 영상 만들기
   node render.js ep1 출력.mp4 [글꼴폴더]          — 1초 30장으로 찍어 ffmpeg로 mp4(1920×1080, H.264, 무음)
   node render.js ep1 --shots 폴더 [글꼴폴더] 3 12 — 정한 초의 장면만 PNG로(확인용)
   글꼴: Pretendard(OFL) otf 폴더. 없으면 기본 글꼴로 찍힘. npm pack pretendard 의 dist/public/static */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const HERE = __dirname, FPS = 30;
const [ep, out, ...rest] = process.argv.slice(2);
const shots = out === '--shots';
const shotDir = shots ? rest.shift() : null;
const fontDir = rest[0] && !/^[\d.]+$/.test(rest[0]) ? rest.shift() : null;
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await pg.goto('file://' + path.join(HERE, 'player.html'));
  if (fontDir) {
    const css = [['Regular', 400], ['SemiBold', 600], ['Bold', 700], ['ExtraBold', 800]].map(([n, w]) =>
      `@font-face{font-family:'PT';font-weight:${w};src:url('file://${path.join(fontDir, 'Pretendard-' + n + '.otf')}')}`).join('');
    await pg.addStyleTag({ content: css });
  }
  await pg.addScriptTag({ path: path.join(HERE, ep + '.js') });
  const total = await pg.evaluate(() => window.load(window.EP));
  await pg.evaluate(() => { window.render(0); return document.fonts.ready; });
  await pg.evaluate(() => Promise.all([400, 600, 700, 800].map(w => document.fonts.load(w + ' 40px PT', '가'))));
  if (shots) {
    fs.mkdirSync(shotDir, { recursive: true });
    for (const s of rest) { await pg.evaluate(t => window.render(t), +s); await pg.screenshot({ path: path.join(shotDir, ep + '_' + s + 's.png') }); }
    console.log('장면', rest.length, '장 · 전체', total, '초');
  } else {
    const tmp = fs.mkdtempSync('/tmp/bdv-');
    const N = Math.round(total * FPS);
    for (let f = 0; f < N; f++) {
      await pg.evaluate(t => window.render(t), f / FPS);
      await pg.screenshot({ path: path.join(tmp, String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
      if (f % 300 === 0) console.log(f, '/', N);
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'),
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'slow', '-movflags', '+faststart', out]);
    fs.rmSync(tmp, { recursive: true });
    console.log('만듦', out, total + '초', N + '장');
  }
  await b.close();
})();
