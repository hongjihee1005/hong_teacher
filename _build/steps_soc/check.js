// 장면을 끝까지 펼쳐 모아 찍고 오류·넘침·겹친 글자를 봄: node check.js <폴더> <찍을 폴더> <차시…> (8765 서버) → <차시>.jpg 한 장에 모음. 차시를 나눠 여러 개 함께 돌리면 빠름
const {chromium}=require('playwright');(async()=>{const[,,d,o,...K]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:960,height:540}}),E=[];p.on('pageerror',e=>E.push(e.message));
 await p.goto('http://localhost:8765/'+d+'/index.html');await p.addStyleTag({content:'*{transition:none!important;animation:none!important}'});await p.waitForTimeout(900);
 const q=await b.newPage({viewport:{width:1920,height:1350}});
 for(const k of K){const n=await p.evaluate(k=>{__md.go(k,0);return __md.n()},k),I=[];
  for(let i=0;i<n;i++){const w=await p.evaluate(([k,i])=>{__md.go(k,i);__md.reveal();const B=document.getElementById('board').getBoundingClientRect(),T=[...document.querySelectorAll('#board svg.bd text')].filter(t=>!t.closest('.pop')&&!t.matches('.off')).map(t=>[t.textContent,t.getBoundingClientRect()]),o=[];
    T.forEach(([t,r])=>{if(r.left<B.left-1||r.right>B.right+1||r.top<B.top-6||r.bottom>B.bottom+6)o.push('넘침 '+t);if(r.height*.72<10)o.push('작음 '+t)});
    for(let a=0;a<T.length;a++)for(let c=a+1;c<T.length;c++){const x=T[a][1],y=T[c][1],w=Math.min(x.right,y.right)-Math.max(x.left,y.left),h=Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top);if(w>5&&T[c][0][0]!==' '&&T[a][0]!=='?'&&!/ $/.test(T[a][0])&&h>Math.min(x.height,y.height)*.5)o.push('겹침 '+T[a][0]+'|'+T[c][0])}
    return [...new Set(o)]},[k,i]);if(w.length)console.log(k,i,w.slice(0,5).join(' / '));I.push((await p.screenshot({type:'jpeg',quality:80})).toString('base64'))}
  await q.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(4,480px)">'+I.map((x,i)=>`<div style="position:relative;height:270px"><img width=480 src="data:image/jpeg;base64,${x}"><b style="position:absolute;right:4px;top:2px;color:red">${i}</b></div>`).join(''));await q.waitForTimeout(150);await q.screenshot({path:`${o}/${k}.jpg`,type:'jpeg',quality:82})}
 console.log(K.join(' '),'오류',E);await b.close()})();
