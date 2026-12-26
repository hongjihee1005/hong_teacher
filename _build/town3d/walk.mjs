/* 끝까지 눌러 보기: (저장소 루트에서 python3 -m http.server 8765) node --experimental-default-type=module _build/town3d/walk.mjs <학년> <listen|speak|write|self> [찍을 폴더] — 음성 인식은 가짜 */
import { createRequire } from 'module';
import { orderOf, bare, words } from './match.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const [g, m, dir] = process.argv.slice(2), self = m === 'self', md = self ? 'speak' : m, W = +(process.env.W || 1366), E = [], O = new Set();
const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
const p = await b.newPage({ viewport: { width: W, height: W < 600 ? 844 : 768 }, reducedMotion: 'reduce' });
p.on('pageerror', e => E.push(e.message));
if (!process.env.DRAW) await p.addInitScript(() => { for (const C of [WebGL2RenderingContext, WebGLRenderingContext]) for (const f of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) if (C.prototype[f]) C.prototype[f] = () => {} });   // 흐름만 볼 때는 3D를 그리지 않음(빠르게), DRAW=1이면 그림
await p.addInitScript(() => {
  window.webkitSpeechRecognition = window.SpeechRecognition = class {
    start() {
      setTimeout(() => {
        const S = window.SAY;
        if (S === 'ERR') { this.onerror({ error: 'network' }); return this.onend() }
        if (!S) { this.onerror({ error: 'no-speech' }); return this.onend() }
        this.onresult({ results: [Object.assign([{ transcript: S }], { isFinal: true })] }); this.onend()
      }, 60)
    }
    stop() {} abort() {}
  }
});
await p.goto(`http://127.0.0.1:8765/project/town/index.html#g${g}-${md}`);
await p.waitForFunction(() => window.TW && TW.mode() === 'home', null, { timeout: 40000 });
let k = 0, made = 0;
const shot = async n => { if (dir) await p.screenshot({ path: `${dir}/${g}-${m}-${W}-${String(++k).padStart(2, '0')}-${n}.png` }) };
const a = (x, i) => p.evaluate(q => { const b = document.querySelector(q); if (!b) throw Error('단추 없음 ' + q); b.click() }, `#shPanel [data-a="${x}"]${i == null ? '' : `[data-i="${i}"]`}:not([disabled])`);
const st = () => p.evaluate(() => {
  const q = TW.Q1(), n = document.querySelector('#shPanel'), K = q && q.mk;
  return { m: TW.mode(), busy: TW.busy(), q: q && { s: q.s, b: q.b, r: q.r, o: q.o, a: q.a }, K: K && { st: K.st, t: K.t, ok: K.ok, C: K.C, W: K.W, G: K.G }, has: [...n.querySelectorAll('[data-a]')].map(x => x.dataset.a), over: n.scrollWidth > n.clientWidth + 1, sc: n.scrollHeight - n.clientHeight }
});
const say = async t => { await p.evaluate(t => { window.SAY = t }, t); await a('mic'); await p.waitForTimeout(110) };
await shot('home'); await a('d', +(process.env.DAY || 0));
if (md === 'speak') { await p.waitForTimeout(150); await shot('mic'); await a(self ? 's' : 'c') }
const T0 = Date.now();
async function speak(s) {
  const K = s.K;
  if (self) { if (made === 1) await shot('self'); await a('mic'); await p.waitForTimeout(350); await a('mic'); await p.waitForSelector('[data-a=my]', { timeout: 5000 }); if (made < 3) await shot('self-rec'); await a('my'); await a('ex'); return a('go') }
  if (made === 1) { await shot('order'); await say(''); await shot('silent'); await say(orderOf(s.q.o.find(x => x !== s.q.b))); await shot('wrong-tray') }
  if (made === 2) { for (let i = 0; i < 3; i++) await say('banana ' + K.t.split(' ').pop()); await shot('three'); return a('sk') }
  if (made === 4) { await say(K.t.split(' ').slice(0, 1).join(' ')); await shot('part') }
  await say(K.t.toLowerCase()); if (made < 4) await shot('ok'); await a('go')
}
async function write(K) {
  const nth = made < 3;
  if (K.C) {
    const put = async L => { const c = K.C.slice(); for (const w of L) { const i = c.indexOf(w); c[i] = null; await a('c', i) } };
    if (nth) await shot('cards');
    if (made === 1) { await put(K.W.slice().reverse()); await a('ck'); await shot('no'); for (let i = 0; i < K.W.length; i++) await a('u', 0) }
    await put(K.W); await a('ck')
  } else if (K.G) {
    if (nth) await shot('gaps');
    if (made === 1) { for (const x of await p.$$('#shPanel input')) await x.fill('zz'); await a('ck'); await shot('no') }
    const I = await p.$$('#shPanel input'); for (let i = 0; i < I.length; i++) await I[i].fill(bare(words(K.t)[K.G[i]]).slice(1));
    await I[I.length - 1].press('Enter')
  } else {
    if (nth) await shot('type');
    if (made === 1) { await p.fill('#shPanel input', K.t.replace(/\w+/, 'Ten')); await a('ck'); await shot('no'); await a('ck'); await shot('no2') }
    await p.fill('#shPanel input', made % 2 ? K.t.toLowerCase() : K.t); await p.press('#shPanel input', 'Enter')
  }
  await p.waitForTimeout(60); if (made < 4) await shot('ok')
}
try {
  for (;;) {
    const s = await st();
    if (Date.now() - T0 > 55000) { E.push('멈춤 ' + JSON.stringify(s)); break }
    if (s.over) O.add(s.m + ' 가로'); if (s.sc > 2 && !['end', 'home'].includes(s.m)) O.add(`${s.m} 세로 ${s.sc}`);
    if (s.m === 'end') break;
    await p.waitForTimeout(80); if (s.busy) continue;
    if (s.m === 'ask' && s.has.includes('go')) await a('go');
    else if (s.m === 'walk') { await p.evaluate(x => TW.goShop(x), s.q.s); await p.waitForTimeout(200) }
    else if (s.m === 'bring' && s.has.includes('nx')) { if (!O.alt) { O.alt = 1; await a('alt'); await p.waitForTimeout(80); await shot('alt'); const z = await st(); if (z.sc > 2) O.add('이렇게도 세로 ' + z.sc); await a('v', 1); await a('bk') } await a('nx') }
    else if (md === 'listen') { if (s.m === 'pick') await a('p', s.q.o.indexOf(s.q.b)); if (s.m === 'talk' && s.has.includes('p')) await a('p', s.q.a.indexOf(s.q.r)) }
    else if (['pick', 'talk'].includes(s.m) && s.K && s.has.includes('ex')) { if (s.K.ok) await a('go'); else { made++; await (md === 'speak' ? speak(s) : write(s.K)) } }
  }
} catch (e) { E.push(e.message.slice(0, 400)); await shot('fail') }
await shot('end');
const D = await p.evaluate(() => TW.db), miss = await p.evaluate(() => [...new Set(window.V3MISS || [])]), R = md === 'listen' ? D : D[md];
console.log(g, m, W, Math.round((Date.now() - T0) / 1000) + '초', '만든 말', made, '별', JSON.stringify(R.done), '다시', Object.keys(R.bad).length, '소리 없음', miss.length, '넘침', [...O], '오류', E);
await b.close(); process.exit(E.length || miss.length ? 1 : 0)
