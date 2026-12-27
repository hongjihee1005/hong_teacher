// 두뇌 놀이 모음의 퍼즐·판 놀이 표지: 쉬는 시간 메뉴의 카드 그림을 480×300으로 찍음 (저장소 루트에서 python3 -m http.server 8765 뒤에)
//   node break_covers.js <저장 폴더>  → webp로 바꿔 cover/에 넣음
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), out = process.argv[2];
  await Promise.all(['sudoku', 'maze', 'spot', 'coloring', 'board'].map(async d => {
    const p = await b.newPage({ viewport: { width: 480, height: 300 } }); await p.goto(`http://localhost:8765/break/${d}/index.html`);
    const L = await p.evaluate(() => [...document.querySelectorAll('#bk a.c')].map(a => ({ n: a.getAttribute('href').slice(0, -5), bg: getComputedStyle(a.querySelector('.im')).backgroundColor, src: a.querySelector('img').src })));
    for (const c of L) {
      const css = d === 'board' ? 'height:270px;border-radius:3%;transform:perspective(900px) rotateX(40deg) rotateZ(-14deg);box-shadow:-9px 14px 0 -3px rgba(0,0,0,.45),-24px 40px 40px -8px rgba(0,0,0,.6)' : 'width:400px;height:300px';
      await p.setContent(`<body style="margin:0;height:300px;display:grid;place-items:center;overflow:hidden;background:${c.bg}"><img src="${c.src}" style="display:block;${css}">`); await p.waitForTimeout(120);
      await p.screenshot({ path: `${out}/${d}-${c.n}.png` });
    } await p.close() })); await b.close() })();
