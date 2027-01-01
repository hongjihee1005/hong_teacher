// 지도에 놓는 건물 그림: 창체·사회 그림 틀(grade4/social/_build/art.js)에서 물건 하나만 떼어 sprites.json으로 (8765 서버 없어도 됨)
//   node _build/steps_soc/sprites.js      새 건물은 N에 이름을 더함
const {execFileSync}=require('child_process'),fs=require('fs'),{chromium}=require('playwright');
const N='school hospitalb police estation emuseum hstation apart house cityhall tree slide car sun raincloud dokdo gull globe saltpan fishboat ship cship mudflat plane oldbook lighthouse satellite'.split(' ');
const o=JSON.parse(execFileSync('node',[__dirname+'/../../grade4/social/_build/art.js'],{input:JSON.stringify({p:Object.fromEntries(N.map(n=>[n,`plain; ${n}@240`]))})}));
(async()=>{const b=await chromium.launch(),p=await b.newPage(),R={};
 for(const n of N){const s=o[n];let g=s.slice(s.indexOf('<g class="pop">'),s.lastIndexOf('</g></svg>'));const ids=[...new Set([...g.matchAll(/url\(#([^)]+)\)/g)].map(m=>m[1]))];
  let d=ids.map(i=>(s.match(new RegExp(`<(linear|radial)Gradient id="${i}".*?</\\1Gradient>`))||[''])[0]).join('');let t=(d?`<defs>${d}</defs>`:'')+g;ids.forEach((i,j)=>{t=t.split(i+'"').join(`${n}${j}"`).split(i+')').join(`${n}${j})`)});
  await p.setContent(`<svg id="q" viewBox="-240 -240 480 480" width="960">${t}</svg>`);const x=await p.evaluate(()=>{const b=document.querySelector('.pop').getBBox();return[b.x,b.y,b.width,b.height].map(v=>+v.toFixed(1))});R[n]={b:x,s:t}}
 await b.close();fs.writeFileSync(__dirname+'/sprites.json',JSON.stringify(R));console.log(Object.entries(R).map(([k,v])=>k+' '+v.b).join('\n'))})();
