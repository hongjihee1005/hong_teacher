/* 그래프 공방의 그림(2026-12-28): 창체·교과 책의 그림 소품(_build/changche/art, _build/subjbook)을 한 장씩 찍어 pic2/에 둠.
     node _build/classgraph/pic2.js <폴더> && python3 -B _build/classgraph/pic2.py <폴더>     # 그림을 바꿀 때만. 이름과 묶음은 lab.js의 PICS */
const { chromium } = require('playwright'), fs = require('fs'), R = __dirname + '/../', D = process.argv[2];
const L = 'banana lemon carrot icecream milk bread candy choco egg noodle ricecake dumpling dog cat rabbit elephant tiger frog butterfly bee fish duck whale crab dino deer piggy sparrow ball jumprope skate gamepad kite ride tent medal slide swing doll sled book pencil scissors bag shoes umbrella tshirt clock calendar tv phone computer cam letter globe key car bus truck bike train plane rocket house school building hospitalb sun snowflake snowman lightning wind flower tree maple cactus mushroom earth water coin money sticker music'.split(' ');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 400, height: 400 } }); await p.setContent('<body style="margin:0;background:transparent"></body>');
  for (const f of ['changche/art/core.js', 'changche/art/bg.js', 'changche/art/props.js', 'changche/art/props2.js', 'subjbook/props3.js', 'subjbook/props4.js', 'subjbook/props5.js', 'changche/art/look.js']) await p.addScriptTag({ content: fs.readFileSync(R + f, 'utf8') });
  for (const n of L) {
    const ok = await p.evaluate(n => { const q = CCART.PROP[n]; if (!q) return 0; let s = q.f(''); try { s = CCART.tint(s) } catch (e) { } document.body.innerHTML = '<svg width="400" height="400" viewBox="-100 -150 200 200"><g>' + s + '</g></svg>'; const v = document.querySelector('svg'); v.querySelectorAll('[class^=an-]').forEach(e => e.style.animation = 'none'); const x = v.firstChild.getBBox(), m = Math.max(x.width, x.height) + 6; v.setAttribute('viewBox', [x.x + x.width / 2 - m / 2, x.y + x.height / 2 - m / 2, m, m].join(' ')); return 1 }, n);
    if (!ok) { console.log('없는 그림', n); process.exitCode = 1; continue } await p.screenshot({ path: `${D}/${n}.png`, omitBackground: true });
  } await b.close(); console.log(L.length + '장');
})();
