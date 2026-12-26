// 첫 화면을 카카오톡·밴드 등에 공유할 때 나오는 그림: 8765 서버를 켜고 node _build/home/og.js → img/home/og.png → og.jpg
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(900);
  await p.evaluate(() => { document.querySelector('.hj-top').remove(); document.querySelector('.hm-pk').remove(); document.documentElement.style.overflow = 'hidden';
    const h = document.querySelector('.hm'); h.style.cssText = '--h:630px;position:fixed;inset:0;z-index:99;grid-template-columns:660px 540px'; const s = h.querySelector('.hm-sc'); s.style.cssText += ';height:630px';
    h.querySelector('.hm-pan').innerHTML = '<div style="margin:auto 0;padding-left:8px;font-family:var(--ff);color:#2A2F45;line-height:1.22"><img src="' + document.querySelector('.hj-fb img,.hjfoot img,link[rel=icon]')?.src + '" hidden><p style="margin:0;font-size:60px;white-space:nowrap">초등교사 홍지희</p><p style="margin:0;font-size:60px;color:#1B2434">수업 자료실</p><p style="margin:26px 0 0;font:600 25px/1.6 Pretendard,\'Noto Sans KR\',sans-serif;color:#3C4556">1~6학년 국어, 수학, 사회, 과학<br>실험관과 3D 체험, 교실 도구까지</p></div>'; });
  await p.waitForTimeout(400); await p.screenshot({ path: 'img/home/og.png' }); await b.close(); })();
