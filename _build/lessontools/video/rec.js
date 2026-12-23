// node rec.js <이름> <출력폴더> — 도구 쪽을 실제로 눌러 가며 CDP 화면 녹화(프레임 + 소리 시각)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const NAME = process.argv[2], OUT = process.argv[3];
const DIR = path.join(OUT, NAME); fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR + '/f', { recursive: true });
const URL0 = 'http://localhost:8765/lesson-tools/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const frames = [], sounds = [];
let page, cx = 640, cy = 400;
const snd = k => sounds.push({ t: Date.now() / 1000, k });
async function mv(x, y, ms = 600) {
  const n = Math.max(2, Math.round(ms / 16)), x0 = cx, y0 = cy;
  for (let i = 1; i <= n; i++) { const e = i / n, k = e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2; await page.mouse.move(x0 + (x - x0) * k, y0 + (y - y0) * k); await sleep(ms / n); }
  cx = x; cy = y;
}
async function box(sel, frame) { const l = frame ? page.frameLocator(frame).locator(sel) : page.locator(sel); await l.first().waitFor({ state: 'visible', timeout: 8000 }); return l.first().boundingBox(); }
async function click(sel, o = {}) {
  let x, y;
  if (typeof sel === 'string') { const b = await box(sel, o.frame); x = b.x + b.width * (o.fx ?? .5); y = b.y + b.height * (o.fy ?? .5); } else [x, y] = sel;
  await mv(x, y, o.ms ?? 650); await sleep(o.pre ?? 250);
  snd('click'); await page.mouse.down(); await sleep(70); await page.mouse.up(); await sleep(o.post ?? 400);
}
async function drag(x1, y1, x2, y2, ms = 900) {
  await mv(x1, y1, 600); await sleep(200); await page.mouse.down(); snd('click');
  const n = Math.round(ms / 16);
  for (let i = 1; i <= n; i++) { const e = i / n, k = 1 - Math.pow(1 - e, 3); await page.mouse.move(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k); await sleep(ms / n); }
  cx = x2; cy = y2; await sleep(150); await page.mouse.up(); await sleep(300);
}
const ev = (f, ...a) => page.evaluate(f, ...a);
const cap = t => ev(t => window.__cap(t), t);
const key = t => ev(t => window.__key(t), t);
const title = h => ev(h => window.__title(h), h);
const desk = k => ev(k => window.__desk(k), k);
async function snip(x, y, w, h, toClip = true) {
  await key('<span>Win</span><i>+</i><span>Shift</span><i>+</i><span>S</span>'); snd('pop'); await sleep(1300); await key('');
  await ev(() => window.__snipStart()); await sleep(500);
  await mv(x, y, 700); await sleep(200); await page.mouse.down(); snd('click');
  const n = 50; for (let i = 1; i <= n; i++) { const e = i / n, k = 1 - Math.pow(1 - e, 3); const X = x + w * k, Y = y + h * k; await page.mouse.move(X, Y); await ev(a => window.__snipBox(...a), [x, y, w * k, h * k]); await sleep(17); }
  cx = x + w; cy = y + h; await sleep(200); await page.mouse.up(); snd('shutter');
  await ev(a => window.__snipEnd(...a), [x, y, w, h, toClip]); await sleep(1400);
}
function titleHtml(tag, t1, t2, steps) {
  return `<div class="t0">${tag}</div><div class="t1">${t1}</div><div class="t2">${t2}</div>` + (steps ? '<ol>' + steps.map((s, i) => `<li><b>${i + 1}</b>${s}</li>`).join('') + '</ol>' : '');
}

const LN = JSON.parse(fs.readFileSync(path.join(__dirname, "lines.json"), 'utf8'))[NAME];
const MAN = JSON.parse(fs.readFileSync(path.join(OUT, 'vo', 'man.json'), 'utf8'));
let sayEnd = 0;
async function say(k) {
  const cap0 = LN[k][0]; if (cap0) await cap(cap0);
  sounds.push({ t: Date.now() / 1000, k: 'vo', f: path.join(OUT, 'vo', NAME + '_' + k + '.wav') });
  sayEnd = Date.now() + MAN[NAME + '_' + k] * 1000 + 300;
}
async function hold(min = 0) { await sleep(Math.max(sayEnd - Date.now(), min)); }
const AI = '<div class="t2" style="font-size:16px;margin-top:6px">이 영상의 목소리는 AI 음성(Supertonic)이에요</div>';
const S = {};
/* ---------------- 화면 캡처 ---------------- */
S.capture = async () => {
  await title(titleHtml('교실 도구', '화면 캡처', '어느 화면이든 끌어서 찍고, 찍은 그림에 바로 글자를 적어요', ['Win+Shift+S로 찍기', '이 창으로 돌아오기', '글자·화살표 적고 복사'])); snd('chime');
  await sleep(500); await say('t0'); await hold(3200); await title(''); await sleep(400);
  await say('on'); await sleep(700); await click('#lsClipOn'); await hold(600);
  await say('go'); await sleep(400); await desk('slide'); await hold(1200);
  await snip(160, 150, 920, 450);
  await say('back'); await sleep(300);
  await desk(''); await page.mouse.move(cx, cy); await ev(() => window.dispatchEvent(new Event('focus'))); snd('pop');
  await page.locator('#lsEd').waitFor({ state: 'visible', timeout: 6000 }); await hold(800);
  await say('text'); await sleep(300);
  await click('[data-tool="text"]'); await sleep(200);
  const eb = await box('#lsEc');
  await click([eb.x + eb.width * .06, eb.y + eb.height * .86]); await sleep(150);
  await page.keyboard.type('철로 만든 물체만 붙어요!', { delay: 95 }); await sleep(300); await page.keyboard.press('Enter'); await hold(500);
  await say('mark'); await sleep(200);
  await click('[data-tool="arrow"]');
  await drag(eb.x + eb.width * .55, eb.y + eb.height * .18, eb.x + eb.width * .32, eb.y + eb.height * .38, 800); await sleep(300);
  await click('[data-tool="hl"]').catch(() => {});
  await drag(eb.x + eb.width * .52, eb.y + eb.height * .365, eb.x + eb.width * .95, eb.y + eb.height * .365, 700); await sleep(200);
  await drag(eb.x + eb.width * .52, eb.y + eb.height * .597, eb.x + eb.width * .95, eb.y + eb.height * .597, 700); await hold(500);
  await say('copy'); await sleep(1500);
  await click('#lsECopy'); await hold(1000);
  await say('save'); await sleep(300);
  const sb = await box('#lsESave'); await mv(sb.x + sb.width / 2, sb.y + sb.height / 2, 700); await hold(1000);
  await cap(''); await sleep(300);
  await title(titleHtml('정리', '화면 캡처', 'Win+Shift+S로 찍고 돌아오면 바로 열려요<br>Win+Shift+S가 안 되면 ‘다른 방법’의 브라우저로 골라 찍기·그림 붙여 넣기') + AI); snd('chime');
  await sleep(400); await say('t1'); await hold(1800);
};
/* ---------------- 부분 확대 ---------------- */
S.zoom = async () => {
  await title(titleHtml('교실 도구', '부분 확대', '화면에서 보여 주고 싶은 부분을 끌어서 고르면 크게 띄워요', ['화면 끌어서 고르기', '크게 볼 부분 고르기', '크게 띄운 창 쓰기'])); snd('chime');
  await sleep(500); await say('t0'); await hold(3000); await title(''); await sleep(400);
  await say('pane'); await sleep(800);
  await click('.ls-tile[data-pane=share]'); await hold(500);
  await say('go'); await sleep(1000);
  await click('#lsGo'); await page.locator('#lsSel').waitFor({ state: 'visible', timeout: 8000 }); snd('shutter'); await hold(500);
  await say('drag'); await sleep(300);
  const sb = await box('#lsCv'); const k = sb.width / 1280;
  await desk('slide'); await ev(() => document.querySelector('.dm-desk').classList.add('off'));
  await drag(sb.x + 640 * k, sb.y + 230 * k, sb.x + 1065 * k, sb.y + 545 * k, 1100);
  await ev(() => window.__desk('slide')); snd('pop'); await hold(300);
  await say('big'); await hold(800);
  const f = '.dm-pip iframe';
  await say('zi'); await sleep(800);
  await click('.zi', { frame: f }); await sleep(400); await click('.zi', { frame: f }); await hold(400);
  await say('pan'); await sleep(300);
  const pb = await box('.wrap', f);
  await drag(pb.x + pb.width * .5, pb.y + pb.height * .5, pb.x + pb.width * .62, pb.y + pb.height * .35, 900); await hold(500);
  await say('close'); await sleep(900);
  await click('.pct', { frame: f }); await sleep(900);
  await click('.cl', { frame: f }); await hold(300);
  await desk(''); await sleep(600); await cap(''); await sleep(200);
  await title(titleHtml('정리', '부분 확대', 'Win+Shift+S로 찍고 돌아와도 크게 보여요<br>‘📌 맨 위에 크게 띄우기’를 누르면 떠 있는 창이 돼요 (크롬·엣지)') + AI); snd('chime');
  await sleep(400); await say('t1'); await hold(1800);
};
/* ---------------- 화면 띄워 두기 ---------------- */
S.pin = async () => {
  await title(titleHtml('교실 도구', '화면 띄워 두기', '고른 화면을 그림으로 만들어, 다른 프로그램 위에 늘 떠 있게 해요', ['Win+Shift+S로 찍기', '‘📌 맨 위에 띄우기’', '다른 프로그램에서도 보기'])); snd('chime');
  await sleep(500); await say('t0'); await hold(3000); await title(''); await sleep(400);
  await say('on'); await sleep(700); await click('#lsClipOn'); await hold(500);
  await say('go'); await sleep(400); await desk('slide'); await hold(800);
  await snip(150, 140, 590, 66);
  await desk(''); await page.mouse.move(cx, cy); await ev(() => window.dispatchEvent(new Event('focus'))); snd('pop');
  await page.locator('#lsReady').waitFor({ state: 'visible', timeout: 6000 }); await sleep(600);
  await say('ready'); await sleep(2200);
  await click('#lsRPin'); await sleep(200); await hold(200);
  await desk('doc'); snd('pop'); await sleep(500);
  await say('top'); await hold(1500);
  const f = '.dm-pip iframe';
  await say('bar'); await sleep(500);
  await click('.zi', { frame: f }); await sleep(600); await click('.zo', { frame: f }); await hold(500);
  await say('close'); await sleep(2000);
  await click('.cl', { frame: f }); await hold(400);
  await desk(''); await sleep(500); await cap(''); await sleep(200);
  await title(titleHtml('정리', '화면 띄워 두기', '한 번에 하나만 띄울 수 있어요 · 새로 띄우면 앞의 것은 닫혀요<br>늘 맨 위에 떠 있는 창은 크롬·엣지(116 이상)에서 돼요') + AI); snd('chime');
  await sleep(400); await say('t1'); await hold(1800);
};
/* ---------------- 포스트잇 보드 ---------------- */
S.postit = async () => {
  await title(titleHtml('교실 도구', '포스트잇 보드', '찍은 그림과 글을 포스트잇으로 모아, 늘 맨 위에 떠 있는 작은 창에 붙여 둬요', ['Win+Shift+S로 찍기', '돌아와서 Ctrl+V', '맨 위 창에 모으기'])); snd('chime');
  await sleep(500); await say('t0'); await hold(3000); await title(''); await sleep(400);
  await say('go'); await sleep(300); await desk('slide'); await hold(600);
  await snip(150, 140, 590, 66, false);
  await desk(''); await sleep(400);
  await say('paste'); await sleep(600);
  await key('<span>Ctrl</span><i>+</i><span>V</span>'); await sleep(900); await key(''); await ev(() => window.__pasteSnip()); snd('pop'); await hold(300);
  await desk('slide'); await sleep(200);
  await say('top'); await hold(1200);
  await say('more'); await sleep(300);
  await snip(270, 216, 140, 290, false); await sleep(200);
  const fr = '.dm-pip iframe';
  const pb0 = await box('.pb-area', fr); await click([pb0.x + pb0.width * .85, pb0.y + pb0.height * .85]);
  await key('<span>Ctrl</span><i>+</i><span>V</span>'); await sleep(800); await key(''); await ev(() => window.__pasteSnip()); snd('pop'); await hold(800);
  await say('text'); await sleep(300);
  await click('[data-act=text]', { frame: fr }); await sleep(400);
  await click('.pb-note:last-child .pb-memo', { frame: fr }); await sleep(200);
  await page.keyboard.type('결과 발표하기', { delay: 110 }); await hold(500);
  await say('move'); await sleep(300);
  const nb = await box('.pb-note:last-child .pb-head', fr);
  await drag(nb.x + 20, nb.y + nb.height / 2, nb.x + 20 + 150, nb.y + nb.height / 2 + 120, 900); await sleep(400);
  await click('.pb-note:last-child [data-a=color]', { frame: fr }); await sleep(300);
  await click('.pb-note:last-child .pb-sw[title="분홍"]', { frame: fr }); await hold(600);
  await say('max'); await sleep(500);
  await click('[data-act=max]', { frame: fr }); await sleep(1600);
  await click('[data-act=max]', { frame: fr }); await hold(800);
  await cap(''); await sleep(300);
  await title(titleHtml('정리', '포스트잇 보드', '‘켜기’를 해 두면 Ctrl+V 없이 이 쪽을 한 번 누르기만 해도 붙어요<br>붙인 포스트잇은 저장되지 않아요 (쪽을 닫으면 사라져요)') + AI); snd('chime');
  await sleep(400); await say('t1'); await hold(1800);
};

(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, screen: NAME === 'postit' ? { width: 1920, height: 1080 } : { width: 1280, height: 720 }, acceptDownloads: true });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:8765' });
  await ctx.addInitScript({ path: path.join(__dirname, 'stub.js') });
  page = await ctx.newPage();
  page.on('pageerror', e => console.log('pageerror', e.message));
  page.on('dialog', d => d.accept());
  await page.goto(URL0 + NAME + '.html'); await page.evaluate(() => { localStorage.clear(); });
  await page.reload(); await page.waitForTimeout(1500);
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(cx, cy);
  const cdp = await ctx.newCDPSession(page);
  cdp.on('Page.screencastFrame', async f => {
    frames.push({ t: f.metadata.timestamp, d: f.data });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  await page.evaluate(h => window.__title(h), '');
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1280, maxHeight: 720, everyNthFrame: 1 });
  await sleep(300);
  const t0 = Date.now() / 1000;
  try { await S[NAME](); } catch (e) { console.log('ERR', e.message.split('\n')[0]); await page.screenshot({ path: DIR + '/err.png' }); console.log(await page.evaluate(() => ({ pip: !!document.querySelector('.dm-pip'), ifr: document.querySelectorAll('iframe').length, msg: (document.querySelector('#lsMsg')||{}).textContent, st: (document.querySelector('.pb-msg')||{}).textContent }))); }
  await sleep(300);
  await cdp.send('Page.stopScreencast');
  const tend = Date.now() / 1000;
  frames.forEach((f, i) => fs.writeFileSync(`${DIR}/f/${String(i).padStart(5, '0')}.jpg`, Buffer.from(f.d, 'base64')));
  fs.writeFileSync(`${DIR}/meta.json`, JSON.stringify({ t0, tend, frames: frames.map(f => f.t), sounds }));
  console.log(NAME, frames.length, 'frames', (tend - t0).toFixed(1), 's');
  await b.close();
})();
