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

const S = {};
/* ---------------- 화면 캡처 ---------------- */
S.capture = async () => {
  await title(titleHtml('교실 도구', '화면 캡처', '어느 화면이든 끌어서 찍고, 찍은 그림에 바로 글자를 적어요', ['Win+Shift+S로 찍기', '이 창으로 돌아오기', '글자·화살표 적고 복사'])); snd('chime');
  await sleep(3600); await title(''); await sleep(500);
  await cap('처음 한 번만 <em>‘켜기’</em>를 누르고, 브라우저가 물으면 ‘허용’을 눌러요'); await sleep(900);
  await click('#lsClipOn'); await sleep(1500);
  await cap('수업 화면으로 가서 <em>Win+Shift+S</em>를 누르고, 찍을 부분을 끌어요'); await sleep(600);
  await desk('slide'); await sleep(1600);
  await snip(160, 150, 920, 450);
  await cap('이 창으로 돌아오면 찍은 그림이 <em>저절로</em> 열려요'); await sleep(500);
  await desk(''); await page.mouse.move(cx, cy); await ev(() => window.dispatchEvent(new Event('focus'))); snd('pop');
  await page.locator('#lsEd').waitFor({ state: 'visible', timeout: 6000 }); await sleep(2200);
  await cap('<em>글자</em>를 고르고, 쓸 곳을 눌러 적어요'); await sleep(500);
  await click('[data-tool="text"]'); await sleep(300);
  const eb = await box('#lsEc');
  await click([eb.x + eb.width * .06, eb.y + eb.height * .86]); await sleep(200);
  await page.keyboard.type('철로 만든 물체만 붙어요!', { delay: 110 }); await sleep(400); await page.keyboard.press('Enter'); await sleep(900);
  await cap('<em>화살표·펜·형광펜·네모</em>로 표시해요'); await sleep(400);
  await click('[data-tool="arrow"]');
  await drag(eb.x + eb.width * .55, eb.y + eb.height * .18, eb.x + eb.width * .32, eb.y + eb.height * .38, 800); await sleep(500);
  await click('[data-tool="hl"]').catch(() => {});
  await drag(eb.x + eb.width * .52, eb.y + eb.height * .365, eb.x + eb.width * .95, eb.y + eb.height * .365, 700); await sleep(300);
  await drag(eb.x + eb.width * .52, eb.y + eb.height * .597, eb.x + eb.width * .95, eb.y + eb.height * .597, 700); await sleep(800);
  await cap('<em>‘그림 복사’</em>를 누르면 한글·PPT·패들렛에 Ctrl+V로 붙여요'); await sleep(500);
  await click('#lsECopy'); await sleep(2200);
  await cap('<em>‘그림 저장’</em>은 그림 파일(PNG)로 내려받아요'); await sleep(400);
  await mv(...(await (async () => { const b = await box('#lsESave'); return [b.x + b.width / 2, b.y + b.height / 2]; })()), 700); await sleep(2400);
  await cap(''); await sleep(300);
  await title(titleHtml('정리', '화면 캡처', 'Win+Shift+S로 찍고 돌아오면 바로 열려요<br>Win+Shift+S가 안 되면 ‘다른 방법’의 브라우저로 골라 찍기·그림 붙여 넣기'));  snd('chime'); await sleep(4200);
};
/* ---------------- 부분 확대 ---------------- */
S.zoom = async () => {
  await title(titleHtml('교실 도구', '부분 확대', '화면에서 보여 주고 싶은 부분을 끌어서 고르면 크게 띄워요', ['화면 끌어서 고르기', '크게 볼 부분 고르기', '크게 띄운 창 쓰기'])); snd('chime');
  await sleep(3600); await title(''); await sleep(500);
  await cap('‘다른 방법’에서 <em>브라우저로 골라 찍기</em>를 펼쳐요'); await sleep(500);
  await page.mouse.wheel(0, 300); await sleep(700);
  await click('.ls-tile[data-pane]'); await sleep(600);
  await cap('<em>‘화면 끌어서 고르기’</em>를 누르고, 처음 한 번은 보여 줄 화면을 골라요'); await sleep(700);
  await click('#lsGo'); await page.locator('#lsSel').waitFor({ state: 'visible', timeout: 8000 }); snd('shutter'); await sleep(900);
  await cap('크게 볼 부분을 <em>끌어서 네모로</em> 골라요'); await sleep(600);
  const sb = await box('#lsCv'); const k = sb.width / 1280;
  await desk('slide'); await ev(() => document.querySelector('.dm-desk').classList.add('off'));
  await drag(sb.x + 640 * k, sb.y + 230 * k, sb.x + 1065 * k, sb.y + 545 * k, 1100);
  await ev(() => window.__desk('slide'));
  snd('pop'); await sleep(900);
  await cap('고른 부분이 <em>맨 위에 크게</em> 떠요 · 다른 프로그램을 열어도 늘 맨 위예요'); await sleep(3000);
  const f = '.dm-pip iframe';
  await cap('창 위에 마우스를 올리면 <em>＋·－·저장·닫기</em>가 나와요'); await sleep(300);
  await click('.zi', { frame: f }); await sleep(500); await click('.zi', { frame: f }); await sleep(900);
  await cap('크게 키운 뒤에는 <em>끌어서</em> 보고 싶은 곳으로 옮겨요'); await sleep(300);
  const pb = await box('.wrap', f);
  await drag(pb.x + pb.width * .5, pb.y + pb.height * .5, pb.x + pb.width * .62, pb.y + pb.height * .35, 900); await sleep(1200);
  await cap('<em>배율 글자</em>를 누르면 처음 크기로, <em>✕</em>로 닫아요'); await sleep(300);
  await click('.pct', { frame: f }); await sleep(1100);
  await click('.cl', { frame: f }); await sleep(600);
  await desk(''); await sleep(800);
  await cap(''); await sleep(200);
  await title(titleHtml('정리', '부분 확대', 'Win+Shift+S로 찍고 돌아와도 크게 보여요<br>‘📌 맨 위에 크게 띄우기’를 누르면 떠 있는 창이 돼요 (크롬·엣지)')); snd('chime'); await sleep(4200);
};
/* ---------------- 화면 띄워 두기 ---------------- */
S.pin = async () => {
  await title(titleHtml('교실 도구', '화면 띄워 두기', '고른 화면을 그림으로 만들어, 다른 프로그램 위에 늘 떠 있게 해요', ['Win+Shift+S로 찍기', '‘📌 맨 위에 띄우기’', '다른 프로그램에서도 보기'])); snd('chime');
  await sleep(3600); await title(''); await sleep(500);
  await cap('처음 한 번만 <em>‘켜기’</em>를 누르고 ‘허용’을 눌러요'); await sleep(800);
  await click('#lsClipOn'); await sleep(1300);
  await cap('수업 슬라이드에서 <em>Win+Shift+S</em>로 띄워 둘 부분(학습 문제)을 찍어요'); await sleep(500);
  await desk('slide'); await sleep(1500);
  await snip(150, 140, 590, 66);
  await desk(''); await page.mouse.move(cx, cy); await ev(() => window.dispatchEvent(new Event('focus'))); snd('pop');
  await page.locator('#lsReady').waitFor({ state: 'visible', timeout: 6000 }); await sleep(900);
  await cap('돌아오면 <em>‘방금 찍은 그림’</em>이 보여요 · <em>‘📌 맨 위에 띄우기’</em>를 눌러요'); await sleep(1600);
  await click('#lsRPin'); await sleep(200);
  await desk('doc'); snd('pop'); await sleep(600);
  await cap('학습지(다른 프로그램)를 열어도 <em>학습 문제가 늘 맨 위에</em> 떠 있어요'); await sleep(3400);
  const f = '.dm-pip iframe';
  await cap('마우스를 올리면 <em>＋·－(확대)·저장·닫기</em> 단추가 나와요'); await sleep(300);
  await click('.zi', { frame: f }); await sleep(700); await click('.zo', { frame: f }); await sleep(900);
  await cap('창 가장자리를 끌어 크기를 바꾸고, 다 쓰면 <em>✕</em>로 닫아요'); await sleep(1800);
  await click('.cl', { frame: f }); await sleep(700);
  await desk(''); await sleep(600); await cap(''); await sleep(200);
  await title(titleHtml('정리', '화면 띄워 두기', '한 번에 하나만 띄울 수 있어요 · 새로 띄우면 앞의 것은 닫혀요<br>늘 맨 위에 떠 있는 창은 크롬·엣지(116 이상)에서 돼요')); snd('chime'); await sleep(4200);
};
/* ---------------- 포스트잇 보드 ---------------- */
S.postit = async () => {
  await title(titleHtml('교실 도구', '포스트잇 보드', '찍은 그림과 글을 포스트잇으로 모아, 늘 맨 위에 떠 있는 작은 창에 붙여 둬요', ['Win+Shift+S로 찍기', '돌아와서 Ctrl+V', '맨 위 창에 모으기'])); snd('chime');
  await sleep(3600); await title(''); await sleep(500);
  await page.mouse.wheel(0, 300); await sleep(900);
  await cap('수업 화면에서 <em>Win+Shift+S</em>로 찍고…'); await sleep(400);
  await desk('slide'); await sleep(1300);
  await snip(150, 140, 590, 66, false);
  await desk(''); await sleep(500);
  await cap('이 쪽으로 돌아와 <em>Ctrl+V</em>를 누르면…'); await sleep(900);
  await key('<span>Ctrl</span><i>+</i><span>V</span>'); await sleep(900); await key(''); await ev(() => window.__pasteSnip()); snd('pop'); await sleep(600);
  await desk('slide'); await sleep(300);
  await cap('포스트잇이 붙은 <em>작은 창이 맨 위에</em> 떠요 · 다른 프로그램을 써도 늘 보여요'); await sleep(3200);
  await cap('또 찍어서 <em>떠 있는 창을 누르고 Ctrl+V</em> → 한 장 더 붙어요'); await sleep(600);
  await snip(270, 216, 140, 290, false); await sleep(300);
  const fr = '.dm-pip iframe';
  const pb0 = await box('.pb-area', fr); await click([pb0.x + pb0.width * .85, pb0.y + pb0.height * .85]);
  await key('<span>Ctrl</span><i>+</i><span>V</span>'); await sleep(800); await key(''); await ev(() => window.__pasteSnip()); snd('pop'); await sleep(1800);
  await cap('<em>＋ 글</em>로 글 포스트잇도 붙여요'); await sleep(300);
  await click('[data-act=text]', { frame: fr }); await sleep(500);
  await click('.pb-note:last-child .pb-memo', { frame: fr }); await sleep(200);
  await page.keyboard.type('결과 발표하기', { delay: 120 }); await sleep(900);
  await cap('포스트잇은 <em>위쪽 띠를 끌어</em> 옮기고, 동그라미를 눌러 <em>색</em>을 바꿔요'); await sleep(400);
  const nb = await box('.pb-note:last-child .pb-head', fr);
  await drag(nb.x + 20, nb.y + nb.height / 2, nb.x + 20 + 150, nb.y + nb.height / 2 + 120, 900); await sleep(500);
  await click('.pb-note:last-child [data-a=color]', { frame: fr }); await sleep(300);
  await click('.pb-note:last-child .pb-sw[title="분홍"]', { frame: fr }); await sleep(1000);
  await cap('<em>□ 최대화</em>로 크게 보고, 한 번 더 누르면 원래 크기로 돌아와요'); await sleep(300);
  await click('[data-act=max]', { frame: fr }); await sleep(1600);
  await click('[data-act=max]', { frame: fr }); await sleep(1200);
  await cap(''); await sleep(300);
  await title(titleHtml('정리', '포스트잇 보드', '‘켜기’를 해 두면 Ctrl+V 없이 이 쪽을 한 번 누르기만 해도 붙어요<br>붙인 포스트잇은 저장되지 않아요 (쪽을 닫으면 사라져요)')); snd('chime'); await sleep(4200);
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
