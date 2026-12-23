// 실험관 입체 장면 찍기: node shots.js <grade3/science/explore/force.html> <실험 id|home> <출력 폴더> [폭 높이] [모드: lit,dark,flat,nolib] [단계 id만,쉼표]
// 단계마다 처음 모습 → 할 일 단추를 차례로 눌러 중간·끝 모습을 찍음. 오류·잘림·겹침도 알림. 저장소 루트에서 python3 -m http.server 8123 을 켜 둘 것
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const [,,file,exp,out,w='1366',h='768',mode='',only='']=process.argv;fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:{width:+w,height:+h},colorScheme:/dark/.test(mode)?'dark':'light'});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',exp,e.message.slice(0,300)));p.on('console',m=>{if(/error|warning/.test(m.type())&&!/GL Driver|ReadPixels|Failed to load|CERT|GPU stall|deprecated with r150/.test(m.text()))console.log('LOG',exp,m.text().slice(0,300))});
if(/nolib/.test(mode))await p.route('**/three.min.js',r=>r.abort());
await p.route('**/'+file.split('/').pop()+'*',async r=>{const t=fs.readFileSync(file,'utf8').replace(/const (LAB3|S3)=/,'window.__E=s=>eval(s);const $1=');r.fulfill({body:t,contentType:'text/html; charset=utf-8'})});
await p.goto('http://localhost:8123/'+file);
const E=(f,a)=>p.evaluate(([f,a])=>__E('('+f+')')(a),[f.toString(),a]);const EW=(f,t)=>p.waitForFunction(f=>__E('('+f+')')(),f.toString(),{timeout:t});
await E(m=>{DB.ui.open=true;if(/lit/.test(m))DB.ui.lit=true;if(/flat/.test(m))DB.ui.flat=true;save()},mode);
const shot=async n=>{await p.screenshot({path:out+'/'+exp+'_'+n+'.png'})};
const chk=async t=>{const o=await p.evaluate(()=>{const R=x=>x.getBoundingClientRect(),c=document.querySelector('#lbCard'),f=document.querySelector('#lbFoot'),bad=[];if(document.documentElement.scrollWidth>innerWidth)bad.push('가로넘침');if(c&&f&&innerWidth>820&&document.querySelector('#lbScene')){const fr=R(f),bt=R(f.querySelector('button')).top;c.querySelectorAll('button,p,input,b,span').forEach(x=>{const r=R(x);if(r.width&&r.right>fr.left+1&&r.bottom>bt&&getComputedStyle(x).visibility!=='hidden')bad.push('이전단추와 겹침:'+x.textContent.slice(0,12));if(x.tagName==='BUTTON'&&x.scrollWidth>x.clientWidth+2)bad.push('잘림:'+x.textContent.slice(0,12))});if(R(c).bottom>innerHeight+1)bad.push('받침이 화면 밖');const n=document.querySelector('.lb-notes'),free=R(c).top-Math.max(R(document.querySelector('#lbHead')).bottom,n?R(n).bottom:0);if(free<200)bad.push('장면 높이 '+Math.round(free))}
 if(document.querySelector('.lb-3on')){const T=[...document.querySelectorAll('.lb-v3tags span')].filter(x=>!x.hidden).map(x=>[x.textContent,R(x)]);T.forEach((a,i)=>T.slice(i+1).forEach(b=>{const x=Math.min(a[1].right,b[1].right)-Math.max(a[1].left,b[1].left),y=Math.min(a[1].bottom,b[1].bottom)-Math.max(a[1].top,b[1].top);if(x>4&&y>4)bad.push('이름표 겹침:'+a[0]+'/'+b[0])}))}
 return[...new Set(bad)].slice(0,5)});if(o.length)console.log(exp,t,o.join(' | '))};
if(exp==='home'){await p.waitForFunction(()=>[...document.querySelectorAll('.lb-exc-art')].every(x=>x.querySelector('image')),null,{timeout:45000}).catch(()=>console.log('home 그림이 다 안 바뀜'));await p.waitForTimeout(400);await shot('0');await b.close();return}
await p.evaluate(e=>{const x=document.querySelector('[data-pick="'+e+'"]');x.click()},exp);
const steps=await E(()=>V().steps.map((s,i)=>[i,stepOf(i).id,stepOf(i).k]));
for(const [i,id,k] of steps){if(only&&only.split(',').indexOf(id)<0)continue;
 await E(i=>{const x=document.querySelector('[data-go="'+i+'"]');if(x)x.click();else go(i)},i);await p.waitForTimeout(250);
 if(k==='intro'||k==='sheet'){
  if(k==='sheet'){await E(()=>{const r=R();V().rows.forEach(q=>{const x=ROWS[q];try{r.rec[q]=x.t==='sel'?{ok:1,f:(x.f||[]).map(f=>f.ok||0)}:x.t==='order'?{ok:1,o:x.ans||x.items}:Object.assign({ok:1,v:x.v!=null?(typeof x.v==='function'?x.v(r):x.v):x.show},r.rec[q]||{},{ok:1})}catch(e){}});try{save();render()}catch(e){console.log('error sheet '+e.message)}})}
  await p.waitForFunction(()=>{const L=[...document.querySelectorAll('.lb-ipic,.lb-sh-pic')];return L.every(x=>x.querySelector('image'))},null,{timeout:25000}).catch(()=>console.log(exp,id,'작은 그림이 다 안 바뀜'));await p.waitForTimeout(300);await shot(String(i).padStart(2,'0')+id);
  if(k==='sheet'){await p.emulateMedia({media:'print'});const f=out+'/'+exp+'.pdf';await p.pdf({path:f,preferCSSPageSize:true,printBackground:true});const n=(fs.readFileSync(f,'latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;if(n!==1)console.log(exp,'인쇄 쪽 수',n);await p.emulateMedia({media:'screen'})}continue}
 await p.waitForTimeout(900);await chk(id);await shot(String(i).padStart(2,'0')+id+'_0');
 if(k==='plan'||k==='pred'||k==='concl')continue;
 for(let n=1;n<=9;n++){const did=await E(n=>{const L=[...document.querySelectorAll('#lbCard [data-act=doit],#lbCard [data-x],#lbCard [data-opt],#lbCard [data-act=pick]')].filter(x=>!x.disabled&&!x.classList.contains('lb-act3')&&!x._t);window._seenAct=window._seenAct||{};const nm=x=>curStep().id+'|'+(x.dataset.x||x.dataset.i||x.dataset.act)+(x.dataset.opt||'')+(x.dataset.act==='doit'?x.textContent.trim():'');const x=L.find(q=>!window._seenAct[nm(q)]);if(!x)return '';window._seenAct[nm(x)]=1;x.click();return x.textContent.trim().slice(0,30)},n);
  if(!did)break;await p.waitForTimeout(650);await shot(String(i).padStart(2,'0')+id+'_'+n+'a');await EW(()=>!UI.fx,9000).catch(()=>{});await p.waitForTimeout(500);await chk(id+n);await shot(String(i).padStart(2,'0')+id+'_'+n+'b')}}
await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)});
