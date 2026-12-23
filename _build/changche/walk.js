/* 학생용 인터랙티브를 끝까지 눌러 보는 점검
   저장소 루트에서 python3 -m http.server 8765 를 켜 두고:  node walk.js g1-0-0,g1-0-1 [폭] [높이] [찍을 폴더] */
const { chromium } = require('playwright');

const overflow = () => {
  const D = document.documentElement, out = [];
  if (D.scrollWidth > innerWidth + 1) out.push('가로 넘침 ' + (D.scrollWidth - innerWidth));
  document.querySelectorAll('main button,main .cd,main .bx,main .sl div,main .pn,main .fb,main h2').forEach(e => {
    if (e.offsetParent && e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'hidden') out.push('글 넘침 ' + (e.textContent || '').slice(0, 30));
  });
  return out;
};

const play = async ([l, k]) => {
  const P = CCPLAY.lessons[l].play, one = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const W = t => new Promise(r => setTimeout(r, t));
  if (k === 'find') {
    for (const s of [...P.find.spots, ...P.find.spots]) { /* 겹친 그림은 위의 것이 먼저 눌리므로 두 번 */
      const g = one(`.find .it[data-i="${s[0]}"]`);
      if (!g) return '항목 없음 ' + s[0];
      g.scrollIntoView({ block: 'center' });
      const r = g.getBoundingClientRect(); let ok = 0, pt;
      for (let y = 1; y < 12; y++) for (let x = 1; x < 12; x++) {
        const X = r.left + r.width * x / 12, Y = r.top + r.height * y / 12;
        if (document.elementsFromPoint(X, Y).some(e => e.closest && e.closest('.it') === g)) { ok++; pt = [X, Y]; }
      }
      if (ok < 12) return `찾기 ${s[0]}(${s[1]}) 누를 곳이 좁음 ${ok}/121`;
      g.querySelector('*').dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: pt[0], clientY: pt[1] }));
      await W(5);
    }
    if (!one('.fb.o')) return '찾기가 끝나지 않음';
  }
  if (k === 'story') for (const s of P.story) {
    const od = s.ch.map((c, i) => [c[1], i]).sort((a, b) => a[0] - b[0]);
    for (const c of od) { const b = one(`.ch [data-c="${c[1]}"]`); if (!b) return '보기 없음'; b.click(); await W(5); }
    const n = one('#n'); if (n) n.click(); await W(5);
  }
  if (k === 'sort') for (const [i, c] of P.sort.cards.entries()) {
    const e = one(`.cd[data-i="${i}"]`), r = e.getBoundingClientRect(), o = { bubbles: true, button: 0, clientX: r.left + 5, clientY: r.top + 5 };
    e.dispatchEvent(new PointerEvent('pointerdown', o)); window.dispatchEvent(new PointerEvent('pointerup', o));
    if (!e.classList.contains('sel')) return '카드가 안 골라짐';
    one(`.bx[data-b="${c[1]}"]`).click(); await W(3);
  }
  if (k === 'order') for (let i = 0; i < P.order.steps.length; i++) { one(`#a [data-i="${i}"]`).click(); await W(3); }
  if (k === 'ox') for (let i = 0; i < P.ox.length; i++) {
    const q = one('.oxq div').childNodes[0].textContent.trim(), a = P.ox.find(x => x[0].trim() === q);
    if (!a) return 'OX 문제를 못 찾음';
    one(`.oxb [data-a="${a[1]}"]`).click(); await W(3); one('#n').click(); await W(3);
  }
  if (k === 'pledge') all('.pl button').forEach(b => b.click());
  if (k === 'sim') {
    const s = P.sim;
    if (s.k === 'aed' || s.k === 'ext' || s.k === 'cross') {
      for (let i = 0; i < 8; i++) { const b = one(`.ch [data-i="${i}"]`); if (!b) break; b.click(); await W(3); }
      if (s.k === 'ext') {
        await W(400); const q = one('#p');
        for (const x of [110, 240, 370]) for (let j = 0; j < 7; j++) {
          const r = q.getBoundingClientRect();
          q.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.left + x / 480 * r.width, clientY: r.top + .8 * r.height })); await W(95);
        }
      }
    }
    if (s.k === 'call') {
      for (const c of String(s.no)) one(`.kp [data-n="${c}"]`).click();
      one('.kp [data-n="전화"]').click(); await W(10);
      for (let i = 0; i < s.say.length; i++) { one(`.ch [data-i="${i}"]`).click(); await W(3); }
    }
    if (s.k === 'bag') for (const a of s.in) {
      const e = all('.dk .cd').find(c => c.querySelector('span').textContent === a[1] && !c.disabled);
      if (!e) return '물건 없음 ' + a[1]; e.click(); await W(3);
    }
    if (s.k === 'evac') {
      one('.tg [data-l="1"]').click(); const m = {}; let me, ex;
      all('.mz button').forEach(b => { const a = b.getAttribute('aria-label'), q = b.dataset.y + ',' + b.dataset.x; m[q] = a; if (a === '나') me = q; if (a === '비상구') ex = q; });
      const Q = [[me]], v = { [me]: 1 }; let t;
      while (Q.length) { t = Q.shift(); const e = t[t.length - 1]; if (e === ex) break; const [y, x] = e.split(',').map(Number);
        for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const z = (y + d[0]) + ',' + (x + d[1]); if (m[z] && !v[z] && m[z] !== '벽' && m[z] !== '승강기') { v[z] = 1; Q.push([...t, z]); } } t = null; }
      if (!t) return '나가는 길 없음';
      for (const z of t.slice(1)) { const [y, x] = z.split(','); one(`.mz [data-y="${y}"][data-x="${x}"]`).click(); await W(3); }
    }
    return 'sim:' + s.k;
  }
  return '';
};

(async () => {
  const [, , ids, w, h, shot] = process.argv; const b = await chromium.launch(); let bad = 0;
  for (const id of ids.split(',')) {
    const cx = await b.newContext({ viewport: { width: +w || 1366, height: +h || 768 }, reducedMotion: 'reduce' }); const p = await cx.newPage(); let at = '';
    const say = m => { bad++; console.log(id, m); };
    p.on('pageerror', e => say(at + ' 오류 ' + e.message));
    p.on('response', r => { if (r.status() >= 400 && /8765/.test(r.url()) && !/favicon/.test(r.url())) say(at + ' 없는 파일 ' + r.url()); });
    await p.goto(`http://localhost:8765/project/changche/play/${id}.html`);
    const L = await p.evaluate(() => CCPLAY.lessons.map(l => ['vid', 'find', 'story', l.play.sort ? 'sort' : 'order', ...(l.play.sim ? ['sim'] : []), 'ox', 'pledge']));
    for (let l = 0; l < L.length; l++) for (let i = 0; i < L[l].length; i++) {
      const k = L[l][i]; at = `${l + 1}차시 ${k}`;
      await p.evaluate(x => { location.hash = x; }, `#${l + 1}-${i + 1}`); await p.waitForTimeout(50);
      const chk = async t => { for (const x of await p.evaluate(overflow)) say(`${at} ${t}: ${x}`); };
      await chk('처음'); if (shot) await p.screenshot({ path: `${shot}/${id}-${l + 1}-${i + 1}${k}.png` });
      if (k === 'vid') continue;
      const r = await p.evaluate(play, [l, k]).catch(e => '눌러 보기 실패 ' + e.message.slice(0, 120));
      if (r && r.startsWith('sim:')) {
        const s = r.slice(4);
        if (s === 'cpr') for (let j = 0; j < 30; j++) { await p.dispatchEvent('#b', 'pointerdown'); await p.waitForTimeout(15); }
        if (s === 'wash') { const q = await (await p.$('#p')).boundingBox(); await p.mouse.move(q.x + 20, q.y + 80); await p.mouse.down();
          for (let j = 0; j < 400; j++) { await p.mouse.move(q.x + (j % 2 ? q.width - 30 : 30), q.y + q.height / 2); if (j % 40 === 39 && await p.$('.fb.o')) break; } await p.mouse.up(); }
        if (s === 'hold') { const e = await p.$('main .btn'), sec = await p.evaluate(l => CCPLAY.lessons[l].play.sim.sec, l); await e.scrollIntoViewIfNeeded(); const q = await e.boundingBox();
          await p.mouse.move(q.x + 20, q.y + 20); await p.mouse.down(); await p.waitForTimeout(sec * 1000 + 700); await p.mouse.up(); }
        if (s === 'plan') await p.evaluate(() => { const e = document.querySelector('#s4'); e.value = 30; e.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#ok').click(); });
        if (s === 'cross') for (let j = 0; j < 80 && !await p.$('.fb.o .never') && !await p.evaluate(([id, l]) => ((JSON.parse(localStorage.getItem('hj-ccplay-v1') || '{}')[id + '-' + (l + 1)] || { d: {} }).d.sim), [id, l]); j++) {
          await p.evaluate(j => { const b = [...document.querySelectorAll('main button:not([disabled]):not(.rd)')].filter(x => x.offsetParent); if (b.length) b[j % b.length].click(); }, j); await p.waitForTimeout(120); }
        await p.waitForTimeout(50);
      } else if (r) say(`${at}: ${r}`);
      await chk('끝'); if (shot) await p.screenshot({ path: `${shot}/${id}-${l + 1}-${i + 1}${k}-z.png` });
      const d = await p.evaluate(([id, l, k]) => ((JSON.parse(localStorage.getItem('hj-ccplay-v1') || '{}')[id + '-' + (l + 1)] || { d: {} }).d[k]), [id, l, k]);
      if (!d) say(`${at}: 끝나지 않음`);
    }
    await cx.close();
  }
  console.log(ids, bad ? `문제 ${bad}` : '문제 없음'); await b.close();
})();
