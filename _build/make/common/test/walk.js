/* 만들기 공방 점검: 고르기부터 작품 카드·인쇄까지 스스로 눌러 보며 오류·넘침·겹침·잘림·쪽 수를 잰다.
   node walk.js <저장소 기준 html> <그림 폴더(절대 경로)> <고를 것 id | all> [너비 높이] [모드,모드]
   모드: dark 어두운 화면 · flat 평면 그림 · nolib three.js 막힘 · anim 만들기·고치기의 움직임을 다섯 장면(처음~끝)씩 · print 인쇄 PDF · as=<파일> 그 파일 내용으로 바꿔 열기(앞뒤 견주기)
   저장소 루트에서 python3 -m http.server 8123 이 켜져 있어야 함 */
const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');
const [,,html,out,want,W='1366',H='768',mode='']=process.argv,md=mode.split(',').filter(Boolean),has=k=>md.includes(k),as=(md.find(x=>/^as=/.test(x))||'').slice(3);
fs.mkdirSync(out,{recursive:true});let bad=0;const say=(...a)=>{bad++;console.log('  !',...a)};
const CHECK=()=>{const R=[],q=s=>[...document.querySelectorAll(s)],v=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none'},box=e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();return r.width?r:e.getBoundingClientRect()},nm=e=>(e.textContent||'').trim().slice(0,22);
 if(document.documentElement.scrollWidth>innerWidth+1)R.push('가로 넘침 '+document.documentElement.scrollWidth+'>'+innerWidth);
 const hit=(a,b,m)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>m&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>m;
 const work=q('#ggWork').some(v);
 if(work){const sc=document.querySelector('#ggScene').getBoundingClientRect(),dk=document.querySelector('#ggDock').getBoundingClientRect(),wide=innerWidth>820;
  const T=q('.gg-tags .gg-lb').filter(v),hd=q('#ggK,#ggH,#ggN .gg-note').filter(v),tl=q('.gg-tb,.gg-turn').filter(v);
  T.forEach((a,i)=>{const r=a.getBoundingClientRect();if(r.left<sc.left-1||r.right>sc.right+1||r.top<sc.top-1||r.bottom>sc.bottom+1)R.push('이름표가 장면 밖: '+nm(a));if(wide&&hit(r,dk,1))R.push('이름표가 받침에 가림: '+nm(a));hd.concat(tl).forEach(h=>{if(wide&&hit(r,box(h),1))R.push('이름표가 제목·단추와 겹침: '+nm(a)+' / '+nm(h))});T.slice(i+1).forEach(b=>{if(hit(r,b.getBoundingClientRect(),1))R.push('이름표끼리 겹침: '+nm(a)+' / '+nm(b))})});
  hd.forEach(h=>tl.forEach(t=>{if(hit(box(h),t.getBoundingClientRect(),1))R.push('제목과 단추 겹침: '+nm(h))}));
  if(wide&&(dk.bottom>innerHeight+1||dk.top<sc.top+200))R.push('받침이 화면 밖이거나 너무 큼 '+Math.round(dk.height));
  if(wide){const h=document.querySelector('#ggHead').getBoundingClientRect();if(dk.top-h.bottom<innerHeight*.36)R.push('장면 자리가 좁음 '+Math.round(dk.top-h.bottom))}
  const f=document.querySelector('#ggFlat svg');if(f&&v(f)){const S=[...f.querySelectorAll('text')];S.forEach((a,i)=>{const r=a.getBoundingClientRect(),z=f.getBoundingClientRect();if(r.left<z.left-2||r.right>z.right+2||r.bottom>z.bottom+2||r.top<z.top-2)R.push('평면 그림 글자가 밖: '+nm(a));S.slice(i+1).forEach(b=>{if(hit(r,b.getBoundingClientRect(),2))R.push('평면 그림 글자 겹침: '+nm(a)+' / '+nm(b))})})}}
 q('.gg button,.gg .gg-ck,.gg label,.gg p,.gg h1,.gg h2,.gg-say').filter(v).forEach(e=>{if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')R.push('글자 잘림: '+nm(e)+' '+e.scrollWidth+'>'+e.clientWidth);const r=e.getBoundingClientRect();if(!e.closest('.gg-tags,.gg-tabs')&&(r.right>innerWidth+1||r.left<-1))R.push('화면 밖: '+nm(e))});
 /* 외톨이 낱말: 마지막 줄에 두 글자 이하 */
 q('.gg h1,.gg .gg-say p,.gg .gg-say b,.gg .gg-note span,.gg .gg-msg span').filter(v).forEach(e=>{const w=document.createTreeWalker(e,4);let y=null,last='',rows=1,n;while(n=w.nextNode())for(let i=0;i<n.data.length;i++){const g=document.createRange();g.setStart(n,i);g.setEnd(n,i+1);const r=g.getClientRects()[0];if(!r||!r.width)continue;if(y!=null&&r.top>y+r.height*.6){rows++;last=''}y=r.top;last+=n.data[i]}if(rows>1&&last.trim().length<=3)R.push('외톨이 낱말: '+nm(e)+' … '+last)});
 if([...document.querySelectorAll('.gg')].some(e=>/undefined|NaN|\[object/.test(e.textContent)))R.push('undefined/NaN 글자');
 return [...new Set(R)]};
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const open=async()=>{const c=await b.newContext({viewport:{width:+W,height:+H},reducedMotion:has('anim')?'no-preference':'reduce',colorScheme:has('dark')?'dark':'light'}),p=await c.newPage();
  p.on('pageerror',e=>say('JS 오류',e.message));p.on('console',m=>{if(/error|warn/.test(m.type())&&!/net::ERR|Failed to load|GPU stall|GL Driver|three\.min\.js/.test(m.text()))say('콘솔',m.text().slice(0,200))});
  await p.route('**/*',r=>{const u=r.request().url();if(has('nolib')&&/three\.min/.test(u))return r.abort();if(/^https?:\/\/(?!localhost)/.test(u))return r.abort();if(as&&u.split('?')[0].endsWith(html))return r.fulfill({body:fs.readFileSync(as),contentType:'text/html; charset=utf-8'});r.continue()});
  await p.addInitScript(()=>{window.print=()=>{window.__pr=(window.__pr||0)+1}});await p.goto('http://localhost:8123/'+html+'?test');
  if(has('nolib'))await p.waitForTimeout(600);else await p.waitForFunction(()=>document.querySelector('.gg-3on'),null,{timeout:20000}).catch(()=>say('입체가 안 뜸'));if(!has('nolib'))await p.waitForFunction(()=>document.querySelector('.gg-lbb'),null,{timeout:20000}).catch(()=>say('이름표가 안 뜸'));return p};
 let p=await open();const ids=want==='all'?await p.evaluate(()=>[...document.querySelectorAll('.gg-lbb')].map((e,i)=>i)):[/^\d+$/.test(want)?+want:want];
 for(const id of ids){if(p.isClosed())p=await open();let n=0;const log=[];
  const shot=async t=>{await p.waitForTimeout(has('anim')?120:260);(await p.evaluate(CHECK)).forEach(x=>say(id,t,x));await p.screenshot({path:out+'/'+id+'_'+String(n).padStart(2,'0')+'_'+t+'.png'});log.push(t+'\t'+await p.evaluate(()=>{const g=document.querySelector('.gg').cloneNode(true);g.querySelectorAll('img,.gg-tags,canvas').forEach(e=>e.remove());return g.innerHTML}));n++};
  if(has('flat')){if(await p.locator('#ggFlatB:visible').count())await p.click('#ggFlatB')}
  await shot('pick');
  if(typeof id==='number')await p.locator('#ggScene:not(.gg-3on) #ggFlat g[data-a],.gg-3on .gg-lbb').nth(id).evaluate(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));else{const l=p.locator('g[data-v="'+id+'"]');if(await l.count())await l.first().evaluate(e=>e.dispatchEvent(new MouseEvent('click',{bubbles:true})));else await p.evaluate(v=>window.__gg?window.__gg.pick(v):0,id)}
  await shot('picked');
  for(let g=0;g<60;g++){const st=await p.evaluate(()=>({card:!document.querySelector('#ggCard').hidden,tab:(document.querySelector('.gg-tabs [aria-current]')||{}).textContent,no:!!document.querySelector('#ggF .gg-pri:disabled')}));
   if(st.card){await shot('card');break}
   if(n>2)await shot(st.tab.replace(/[^0-9]/g,'')+'a');
   if(has('anim')&&await p.evaluate(()=>!!(window.__gg&&window.__gg.w&&window.__gg.w.ST.ms)))for(const k of [0,.25,.5,.75,1]){await p.evaluate(k=>window.__gg.w.seek(k),k);await p.screenshot({path:out+'/'+id+'_'+String(n).padStart(2,'0')+'_p'+k*100+'.png'});(await p.evaluate(CHECK)).forEach(x=>say(id,st.tab,'p'+k,x))}
   /* 채우기: 고르기 단추를 하나씩 눌러 보고(맞을 때까지), 글 칸을 씀 */
   const chg=await p.evaluate(()=>{let c=0;document.querySelectorAll('#ggB input[type=text],#ggB textarea').forEach(e=>{if(!e.value){e.value='시험으로 적은 글이에요 여러 낱말';e.dispatchEvent(new Event('input',{bubbles:true}));c++}});const a=document.querySelector('#ggB [data-a=all],#ggF [data-a=all]');if(a){a.click();c++}return c});
   const m=await p.evaluate(()=>document.querySelectorAll('#ggB .gg-seg').length);let seen=0;
   for(let i=0;i<m;i++){const k=await p.evaluate(i=>document.querySelectorAll('#ggB .gg-seg')[i].querySelectorAll('button').length,i);const tryall=m===1;
    for(let j=k-1;j>=0;j--){await p.evaluate(([i,j])=>{const s=document.querySelectorAll('#ggB .gg-seg')[i];if(s)s.querySelectorAll('button')[j].click()},[i,j]);if(tryall){seen++;await shot(st.tab.replace(/[^0-9]/g,'')+'b'+j)}else if(i===m-1&&j===0)await shot(st.tab.replace(/[^0-9]/g,'')+'b')}
    if(tryall)for(let j=0;j<k&&await p.evaluate(()=>!!document.querySelector('#ggF .gg-pri:disabled'));j++)await p.evaluate(j=>document.querySelectorAll('#ggB .gg-seg button')[j].click(),j)}
   if(chg&&!m)await shot(st.tab.replace(/[^0-9]/g,'')+'c');
   if(await p.evaluate(()=>!!document.querySelector('#ggF .gg-pri:disabled'))){say(id,st.tab,'이어서가 안 켜짐');break}
   await p.evaluate(()=>document.querySelector('#ggF .gg-pri').click())}
  fs.writeFileSync(out+'/'+id+'.txt',log.join('\n'));
  if(has('print')){const N=await p.evaluate(()=>document.querySelectorAll('#ggPrint .gg-pi').length);for(const full of [0,1]){if(full)await p.evaluate(()=>document.querySelectorAll('.gg-cfs input,.gg-cfs textarea').forEach(e=>{e.value=('물이 어떻게 되었는지 본 그대로 길게 적은 글이에요 '.repeat(6)).slice(0,e.maxLength>0?e.maxLength:140);e.dispatchEvent(new Event('input',{bubbles:true}))}));
    for(let i=0;i<N;i++){await p.evaluate(i=>{window.__pr=0;document.querySelectorAll('#ggPrint .gg-pi')[i].click();const d=document.querySelector('.gg-dlg:not([hidden]) .gg-pri');if(d)d.click()},i);await p.waitForFunction(()=>window.__pr,null,{timeout:6000}).catch(()=>say('인쇄가 안 불림',i));await p.emulateMedia({media:'print'});
     const ov=await p.evaluate(()=>{const B=document.querySelector('#ggPr'),r=B.getBoundingClientRect(),o=[];if(B.scrollHeight>B.clientHeight+1)o.push('쪽 넘침 '+B.scrollHeight+'>'+B.clientHeight);B.querySelectorAll('p,h1,h2,u,small,li,text').forEach(e=>{const q=e.getBoundingClientRect();if(q.right>r.right+2||q.bottom>r.bottom+2)o.push('인쇄 밖: '+e.textContent.slice(0,20));if(e.scrollWidth>e.clientWidth+3&&e.tagName!=='text'&&getComputedStyle(e).display!=='inline')o.push('인쇄 잘림: '+e.textContent.slice(0,20))});B.querySelectorAll('li:not(.pr-memo) .pr-pic').forEach(e=>{if(e.clientHeight<70)o.push('인쇄 그림이 작음 '+e.clientHeight)});return o});ov.forEach(x=>say(id,'인쇄',i,x));
     const f=out+'/'+id+'_print'+i+(full?'f':'');await p.pdf({path:f+'.pdf',preferCSSPageSize:true,printBackground:true});const pg=+(cp.execSync('pdfinfo '+f+'.pdf').toString().match(/Pages:\s+(\d+)/)||[])[1];if(pg!==1)say(id,'인쇄',i,'쪽 수',pg);cp.execSync('pdftoppm -r 60 -png -singlefile '+f+'.pdf '+f);await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.dispatchEvent(new Event('afterprint')))}}}
  await p.context().close()}
 await b.close();console.log((bad?'알림 '+bad+'개':'이상 없음')+' · '+html+' '+want+' '+W+'x'+H+' '+mode)})();
