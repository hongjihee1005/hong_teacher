// 여섯 사건을 틀린 답까지 섞어 끝까지 눌러 봄: node walk.js [찍을 폴더]
const {chromium}=require('playwright'),path=require('path');const D=process.argv[2];
(async()=>{const b=await chromium.launch(),url='file://'+path.resolve(__dirname,'../../project/detective/index.html');
const one=async(w,h,k)=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage(),id='c'+(k+1);let bad=[];p.on('pageerror',e=>bad.push(e.message));p.setDefaultTimeout(4000);
const shot=async n=>{await p.waitForTimeout(60);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)bad.push('넘침 '+n+' '+o);
 if(await p.evaluate(()=>[...document.querySelectorAll('.note button,.fb,.bar button,.st-t *')].some(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+2&&!e.matches('.sr'))))bad.push('잘림 '+n);
 if(D)await p.screenshot({path:`${D}/${w}-${id}-${n}.png`,fullPage:true})};
const on=async()=>{const g=p.locator('#note .go');if(!await p.evaluate(()=>{const r=document.querySelector('#note .go').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+2}))bad.push('단추가 화면 밖');await g.click()};
try{await p.goto(url);if(k==0)await shot('home');await p.click(`[data-case="${k}"]`);await shot('cover');await p.fill('#g0','내 예상');await p.click('#bStart');
const C=await p.evaluate(k=>window.CASES[k],k);const S=async(a,s)=>{const e=p.locator(`.s[data-p="${a}"][data-s="${s}"]`);await e.scrollIntoViewIfNeeded();const r=await e.evaluate(e=>{let r=e.getClientRects()[0],y=r.top+r.height/2;if(y<8||y>innerHeight-170){scrollBy(0,y-innerHeight/2);r=e.getClientRects()[0]}return[r.left+12,r.top+r.height/2]});await p.mouse.click(...r)};
for(let i=0;i<C.steps.length;i++){const s=C.steps[i];
 if(s.type=='key')for(let q=0;q<C.paras.length;q++){const wr=C.paras[q].s.map((_,j)=>j).filter(j=>j!=C.paras[q].k);if(q<2)await S(q,wr[0]);if(q==1){await S(q,wr[1]);await S(q,wr[0])}else await S(q,C.paras[q].k);if(q==1)await shot(i+'a');await on()}
 if(s.type=='order'){await p.click('[data-card="4"]');await p.click('[data-card="2"]');await shot(i+'a');for(let q=0;q<5;q++)await p.click(`[data-card="${q}"]`)}
 if(s.type=='sort')for(let q=0;q<s.items.length;q++){if(q==0)await shot(i+'a');await p.click(`[data-fo="${q==1?1-s.items[q].a:s.items[q].a}"]`);if(q==1)await shot(i+'b');await on()}
 if(s.type=='inf')for(let q=0;q<s.items.length;q++){const x=s.items[q];if(q==0){await p.click(`[data-in="${(x.a+1)%3}"]`);await p.click(`[data-in="${x.a}"]`);const no=C.paras.flatMap((P,a)=>P.s.map((_,j)=>[a,j])).filter(v=>!x.ev.some(e=>e+''==v+''));await S(...no[0]);await S(...no[1]);await shot(i+'a');await S(...no[2])}else{await p.click(`[data-in="${x.a}"]`);await S(...x.ev[x.ev.length-1])}await on()}
 if(s.type=='pick'){const wr=s.opts.findIndex(o=>!o.ok);await p.click(`[data-ti="${wr}"]`);await shot(i+'a');await p.click(`[data-ti="${s.opts.findIndex(o=>o.ok)}"]`);await p.waitForTimeout(1600)}
 await shot(i+'z');await p.click('#note [data-a=step]')}
const long='단서를 찾으며 글을 다시 읽었다. '.repeat(10);await p.fill('[data-f="0"]',long.slice(0,200));await p.fill('[data-f="1"]',long.slice(0,200));if(C.op)await p.check('[name=op] >> nth=0');await shot('r');
await p.evaluate(()=>window.print=()=>{});await p.click('[data-a=print]');await p.waitForTimeout(100);await p.emulateMedia({media:'print'});const f=await p.pdf({preferCSSPageSize:true,path:D&&w==1280?`${D}/${id}.pdf`:undefined});const n=(f.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;if(n!=1)bad.push('인쇄 '+n+'쪽');
await p.emulateMedia({media:'screen'});await p.reload();if(!(await p.inputValue('[data-f="0"]')))bad.push('이어 하기 안 됨');await p.click('[data-a=home]');if(!(await p.locator('.wall .fin').count()))bad.push('해결 표시 없음')}catch(e){bad.push(e.message.split('\n').slice(0,3).join(' '))}
console.log(w,id,bad.length?bad.join(' | '):'이상 없음');await c.close()};
const J=[];for(const v of [[1280,720],[1920,1080],[390,844]])for(let k=0;k<6;k++)J.push([...v,k]);await Promise.all([0,1,2,3,4,5,6,7].map(async()=>{while(J.length)await one(...J.shift())}));await b.close()})();
