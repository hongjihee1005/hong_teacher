const { chromium } = require('playwright');
const D = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const errs = [];
  async function solve(pg, lv, no, shot) {
    await pg.goto('http://localhost:8765/project/creative/net.html#' + lv + '-' + no); await pg.waitForTimeout(300);
    await pg.evaluate(() => { try { localStorage.clear() } catch (e) {} });
    await pg.reload(); await pg.waitForTimeout(300);
    const p = await pg.evaluate(([lv, no]) => window.CR.data[lv][no - 1], [lv, no]);
    if (shot) await pg.screenshot({ path: D + '/' + shot + '-q.png', fullPage: true });
    const H = '#crHost ';
    if (p.t === 'pick') await pg.click(H + `.nt-opt[data-o="${p.a}"]`);
    else if (p.t === 'opp') await pg.click(H + `.nt-face[data-f="${p.a}"]`, { force: true });
    else if (p.t === 'edge') await pg.click(H + `.nt-edge[data-e="${p.a.join()}"] .nt-hit`, { force: true });
    else if (p.t === 'miss') await pg.click(H + `.nt-cand[data-c="${p.a}"] rect`, { force: true });
    else if (p.t === 'len') { await pg.fill(H + '.nt-in', '' + p.a); await pg.press(H + '.nt-in', 'Enter') }
    else if (p.t === 'vert') { for (const q of p.a) await pg.click(H + `.nt-pt[data-p="${Math.round(q[0]*1000)+','+Math.round(q[1]*1000)}"] .nt-pth`, { force: true }); await pg.click(H + '[data-a="vchk"]') }
    else if (p.t === 'dice') { for (let i = 0; i < 6; i++) if (!p.v[i]) { await pg.click(H + `.nt-face[data-f="${i}"]`, { force: true }); await pg.click(H + `.nt-num[data-n="${p.a[i]}"]`) } }
    await pg.waitForTimeout(2600);
    const done = await pg.isVisible('#crDone');
    if (!done) console.log('NOT SOLVED', lv, no, p.t, await pg.textContent('#crMsg'));
    if (shot) await pg.screenshot({ path: D + '/' + shot + '-done.png', fullPage: true });
    return done;
  }
  for (const [W, H, tag, cs] of [[1280, 800, 'w', 'light'], [390, 844, 'm', 'light'], [1920, 1080, 'x', 'light'], [1280, 800, 'd', 'dark']]) {
    const pg = await b.newPage({ viewport: { width: W, height: H }, colorScheme: cs });
    pg.on('pageerror', e => errs.push(tag + ' ' + e.message));
    pg.on('dialog', d => d.accept());
    if (tag === 'w') {
      // JS 접기 계산이 자료 답과 같은지
      await pg.goto('http://localhost:8765/project/creative/net.html');
      let ok = 0, n = 0;
      for (const lv of ['easy', 'normal', 'hard']) for (let no = 1; no <= 20; no++) { n++; if (await solve(pg, lv, no, null)) ok++ }
      console.log('solved', ok, '/', n);
    } else {
      for (const [lv, no] of [['easy', 1], ['easy', 2], ['normal', 1], ['normal', 2], ['normal', 3], ['hard', 2], ['hard', 20]]) await solve(pg, lv, no, tag + '-' + lv + no);
    }
    const ov = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (ov > 0) console.log('OVERFLOW', tag, ov);
    // 힌트·정답·처음부터
    await pg.goto('http://localhost:8765/project/creative/net.html#hard-1'); await pg.waitForTimeout(300);
    for (const lv of ['easy-3', 'normal-2', 'normal-1', 'hard-2', 'hard-4', 'hard-3']) {
      await pg.goto('http://localhost:8765/project/creative/net.html#' + lv); await pg.reload(); await pg.waitForTimeout(300);
      await pg.click('#crHint'); await pg.click('#crHint'); const m = await pg.textContent('#crMsg');
      if (tag === 'w') await pg.screenshot({ path: D + '/hint-' + lv + '.png', fullPage: true });
      await pg.click('#crReset'); await pg.click('#crAns'); await pg.waitForTimeout(2500);
      if (!await pg.isVisible('#crDone')) console.log('reveal fail', lv);
      if (tag === 'w') await pg.screenshot({ path: D + '/ans-' + lv + '.png', fullPage: true });
      if (tag === 'w') console.log(lv, m);
    }
    await pg.close();
  }
  console.log('errors', errs);
  await b.close();
})();
