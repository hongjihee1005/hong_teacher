// NODE_PATH=$(npm root -g) node chk3.js — 세 수준 활동지 178단원을 모두 그려 글이 쪽 밖으로 나가거나 서로 겹치는지, 인쇄 쪽수를 봄(저장소 루트에서 8765 서버)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let n=0,bad=0;const t0=Date.now();
await Promise.all([1,2,3,4,5,6].map(async g=>{const p=await b.newPage({viewport:{width:1200,height:800}});p.on('pageerror',e=>{bad++;console.log('오류',g,e.message)});await p.goto(`http://localhost:8765/common/subjbook/index.html#${g}`);await p.waitForFunction(()=>window.BKTEST&&BKTEST.D);await p.evaluate(()=>document.fonts.ready);
const r=await p.evaluate(async()=>{const T=BKTEST,o=[];let n=0;T.P.bw=0;const e=document.createElement('div');e.style.cssText='position:absolute;left:0;top:0;opacity:.01';document.body.append(e);
for(const u of T.D)for(const k of ['w','c','s']){T.set(u.id,k);const{w,h}=T.KD[k],G=await T.ready(()=>T.pages().map(T.inner));G.forEach((s,i)=>{n++;e.innerHTML=T.svg(s,w,h,`width="${w*4}" height="${h*4}"`);const v=e.firstChild,m=v.getBoundingClientRect(),q=x=>x/4,L=[...v.querySelectorAll(':scope > text')].map(t=>{const r=t.getBoundingClientRect(),z=+t.getAttribute('font-size');return{t:t.textContent,l:q(r.left-m.left),r:q(r.right-m.left),y:+t.getAttribute('y'),z,f:t.getAttribute('fill')}});
const pd=k==='s'?14:4;for(const a of L){if(a.l<pd-1.5||a.r>w-pd+1.5||a.y>h-3||a.y-a.z<0)o.push(`${u.id} ${k} ${i} 밖: ${a.t} ${a.l.toFixed(1)}~${a.r.toFixed(1)} y${a.y}`);for(const c of L)if(a!==c&&a.y<=c.y&&c.y-c.z*.75<a.y+a.z*.12&&a.l<c.r-.3&&c.l<a.r-.3)o.push(`${u.id} ${k} ${i} 겹침: ${a.t} × ${c.t}`)}})
 if(k!=='s'&&T.tpages().length!==1)o.push(u.id+' 선생님용')}
return[n,o]});n+=r[0];bad+=r[1].length;r[1].slice(0,25).forEach(x=>console.log(x))}));
/* 선생님용이 한 장인지 */
const p=await b.newPage();await p.goto('http://localhost:8765/common/subjbook/index.html#3');await p.waitForFunction(()=>window.BKTEST&&BKTEST.D);
console.log('쪽',n,'문제',bad,((Date.now()-t0)/1000).toFixed(0)+'초');await b.close()})()
