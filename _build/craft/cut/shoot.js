/* 달마다 만들기 — 진짜 도안에서 작품 하나를 오려 낸 그림 (1) 도안 쪽을 색깔로 크게 찍기
   node _build/craft/cut/shoot.js <폴더>   (8765 서버가 켜져 있어야 함) → python3 _build/craft/cut/pack.py <폴더> */
const {chromium}=require('playwright'),out=process.argv[2];
// 작품: [달, 학년, 쪽]
const W=require('./pick.json');
(async()=>{const b=await chromium.launch();const M={};for(const k in W)(M[W[k][0]]=M[W[k][0]]||[]).push(k);
await Promise.all(Object.keys(M).map(async m=>{const p=await b.newPage({viewport:{width:1260,height:1782}});await p.route(x=>!/localhost/.test(x.href),r=>r.abort());await p.goto('http://localhost:8765/craft/'+m+'.html');
for(const k of M[m]){await p.evaluate(([k,g,i])=>{const C=window.CR;C.mode='color';C.lines=0;const d=C.designs.find(x=>x.id===k),o=d.L[g]();document.body.innerHTML='<div id="ZZ" style="position:fixed;inset:0;background:#fff;z-index:99999">'+(i<0?o.done:o.pages[i])+'</div><style>#ZZ svg{width:1260px!important;height:auto!important;display:block}</style>';document.querySelectorAll('#ZZ g[transform]').forEach(e=>{const c=e.children;if(c.length===3&&c[0].getAttribute('cy')==='-1.6'&&c[1].getAttribute('cy')==='1.6')e.remove()})},[k,W[k][1],W[k][2]]);await p.waitForTimeout(250);await p.screenshot({path:out+'/'+k+'.png'})}}));await b.close()})()
