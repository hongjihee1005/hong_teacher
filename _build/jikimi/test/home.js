/* 첫 화면(앱 이름 → 지금 어디예요?) 점검: node home.js <앱 폴더> */
const {chromium}=require('playwright');const {spawn}=require('child_process');const D=process.argv[2];
(async()=>{const P=8700+Math.floor(Math.random()*90),sv=spawn('python3',['-m','http.server',P,'-d',D],{stdio:'ignore'});await new Promise(r=>setTimeout(r,900));const b=await chromium.launch();let bad=0;const er=[],ok=(n,v)=>{if(!v)bad++;console.log(v?'됨':'안 됨',n)};
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>er.push(e.message));const U='http://localhost:'+P+'/',K=await(async()=>{await p.goto(U);return p.evaluate(()=>{const k=document.documentElement.innerHTML.match(/KEY='([^']+)'/)[1];localStorage.setItem(k+'-i','1');return k})})();
const home=()=>p.locator('#plist').isVisible(),set=f=>p.evaluate(([k,f])=>{const s=JSON.parse(localStorage.getItem(k)||'{}');eval(f);Storage.prototype.setItem=()=>{};Storage.prototype.__p=1;sessionStorage.x;const i=document.createElement('iframe');document.body.append(i);i.contentWindow.localStorage.setItem(k,JSON.stringify(s))},[K,f]);
ok('처음 열면 첫 화면',await home());await p.click('#inst .l').catch(()=>{});
await set('s.hm=0');await p.reload();await p.waitForTimeout(500);ok('오래 뒤 열면 첫 화면',await home());ok('앱 이름',(await p.locator('#plist h2').innerText()).replace(/\s+/g,' ').trim()=='교실 밖 선생님 지킴이');
const n=await p.locator('#plist div button').count();let g=0;for(let i=0;i<n;i++){const q=p.locator('#plist div button').nth(i),t=await q.getAttribute('aria-label');await q.click();if(!await home()&&await p.locator('.hero h2').innerText()==t)g++;else console.log(t);await p.click('#pop')}ok('장소 '+n+'곳 모두 바로 열림',g==n&&n>10);
await p.click('#plist p button');ok('바로 줄 서기',!await home()&&await p.locator('#line').isVisible());await p.waitForTimeout(150);
await p.click('nav [data-s=say]');ok('말하기 한 번 더 → 첫 화면',await home());await p.click('#cog');ok('첫 화면에서 설정',await p.locator('#rng').isVisible());await p.click('#no');ok('설정 닫으면 첫 화면',await home());
await p.click('nav [data-s=wh]');await p.waitForTimeout(150);ok('아래 호루라기',await p.locator('#blow').isVisible()&&!await home());
await p.reload();await p.waitForTimeout(500);ok('금방 다시 열면 보던 화면',await p.locator('#blow').isVisible()&&!await home());
await set('s.hm=0;s.end=Date.now()+6e5;s.tot=10;s.s="meet"');await p.reload();await p.waitForTimeout(500);ok('시간 재는 중이면 남은 시간',await p.locator('#meet.timing').isVisible()&&!await home());
ok('오류 없음 '+er.join('|'),!er.length);await b.close();sv.kill();process.exit(bad?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
