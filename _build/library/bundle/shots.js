// 표지 찍기 : node shots.js <만든 폴더> <저장 폴더> [이름…]  (다른 서버가 없는 것처럼 github.io는 막고 찍음 — 묶음 안 파일만으로 열리는지도 봄)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [dir, out, ...only] = process.argv.slice(2), T = { html: 'text/html;charset=utf-8', js: 'text/javascript', webp: 'image/webp', mp4: 'video/mp4', jpg: 'image/jpeg' };
// 표지로 쓸 자리 : 실험관은 실험 카드 그림 하나, 공방은 실험대, 퍼즐·사고력은 무대, 나머지는 활동 판 가운데. 빈 판은 조금 해 본 뒤 찍음
const drawOn = async (p, sel) => { const b = await p.locator(sel).first().boundingBox(), X = u => b.x + b.width * u, Y = v => b.y + b.height * v;
  for (const L of [[[.5, .42], [.56, .3], [.64, .2], [.6, .36], [.5, .42]], [[.52, .4], [.68, .34], [.74, .44], [.58, .46]], [[.5, .3], [.53, .16], [.58, .08]]]) { await p.mouse.move(X(L[0][0]), Y(L[0][1])); await p.mouse.down(); for (const [u, v] of L.slice(1)) await p.mouse.move(X(u), Y(v), { steps: 8 }); await p.mouse.up() } };
const cover = async (p, g, f) => {
  let c = { x: 140, y: 225, width: 1000, height: 625 };
  if (/^explore\d-(?!germ$)/.test(g.i)) { const r = await p.evaluate(() => { let m = null; for (const e of document.querySelectorAll('svg, img, canvas')) { const r = e.getBoundingClientRect(); if (r.width > 200 && r.width < 900 && r.height > 90 && r.top > 60 && r.bottom < 860 && (!m || r.width * r.height > m.width * m.height + 9)) m = { x: r.x, y: r.y, width: r.width, height: r.height } } return m }); if (r) { const w = Math.min(r.width, r.height * 1.6), h = w / 1.6; c = { x: r.x + (r.width - w) / 2, y: r.y + (r.height - h) / 2, width: w, height: h } } else console.log(g.i, '그림 못 찾음') }
  else if (g.i[0] === 'e' && g.i.startsWith('explore')) c = { x: 40, y: 60, width: 1040, height: 650 };
  else if (g.i.startsWith('make')) c = { x: 20, y: 110, width: 990, height: 619 };
  else if (/^(estimate|lifemath)-/.test(g.i)) c = { x: 340, y: 285, width: 600, height: 375 };
  else if (/^magic-/.test(g.i)) c = { x: 370, y: 232, width: 540, height: 338 };
  else if (g.i.startsWith('thinking')) c = { x: 120, y: 280, width: 720, height: 450 };
  else if (/^(creative|thinking)-/.test(g.i)) c = { x: 34, y: 150, width: 1050, height: 640 };
  else if (g.i === 'mathtools-pattern') { const n = await p.locator('.pb-pal button, .pb-bar button, [data-p]').count(); for (let i = 0; i < Math.min(n, 6); i++) await p.locator('.pb-pal button, .pb-bar button, [data-p]').nth(i).click().catch(() => {}); await p.waitForTimeout(1500) }
  else if (/^mathart-(mandala|mirror|tile)$/.test(g.i)) { const s = await p.evaluate(() => { let m, a = 0; for (const e of document.querySelectorAll('main canvas, main svg')) { const r = e.getBoundingClientRect(); if (r.width * r.height > a) { a = r.width * r.height; m = e } } if (g_tile()) m = [...document.querySelectorAll('main canvas, main svg')].find(e => e.getBoundingClientRect().width > 100); m.id = 'cvT'; m.scrollIntoView({ block: 'start' }); scrollBy(0, -70); return 1; function g_tile() { return /tile/.test(location.pathname) } }); await drawOn(p, '#cvT'); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { let m, a = 0; for (const e of document.querySelectorAll('main canvas, main svg')) { const r = e.getBoundingClientRect(); if (r.width * r.height > a) { a = r.width * r.height; m = e } } m.scrollIntoView({ block: 'start' }); scrollBy(0, -70); const q = m.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height } }); const w = Math.min(r.w, 1240), h = Math.min(w / 1.6, 780); c = { x: r.x, y: r.y + Math.max(0, (Math.min(r.h, 780) - h) / 2), width: h * 1.6, height: h } }
  else if (g.i === 'coding-free') { await p.getByRole('button', { name: /꽃/ }).first().click().catch(() => {}); await p.getByRole('button', { name: /실행/ }).first().click().catch(() => {}); await p.waitForTimeout(6000); c = { x: 780, y: 300, width: 460, height: 288 } }
  await p.screenshot({ path: f, clip: c }) };
(async () => {
  const sv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'text/plain' }); r.end(b) }) }).listen(0);
  const base = 'http://127.0.0.1:' + sv.address().port + '/', G = JSON.parse(fs.readFileSync(dir + '/index.html', 'utf8').match(/const G=(\[.*?\]),SITE/s)[1]).filter(g => !only.length || only.includes(g.i));
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let bad = 0; fs.mkdirSync(out, { recursive: true });
  const one = async g => {
    const p = await b.newPage({ viewport: { width: 1280, height: 860 } }), er = []; p.on('pageerror', e => er.push(e.message));
    p.on('response', r => { if (r.url().startsWith(base) && r.status() > 399) er.push('404 ' + r.url()) }); await p.route(/hongjihee1005\.github\.io/, r => { er.push('밖 ' + r.request().url()); r.abort() });
    try { await p.goto(base + g.p, { waitUntil: 'load', timeout: 45000 }); await p.waitForTimeout(g.i[0] === 'e' && g.i[1] === 'x' || g.i.startsWith('make') ? 6000 : 2500); await cover(p, g, `${out}/${g.i}.png`) } catch (e) { er.push(e.message.slice(0, 200)) }
    if (er.length) { bad++; console.log(g.i, er.slice(0, 3)) } await p.close() };
  const Q = [...G]; await Promise.all([1, 2, 3, 4].map(async () => { while (Q.length) await one(Q.shift()) })); console.log(G.length, '쪽, 문제', bad); await b.close(); sv.close() })();
