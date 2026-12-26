// 끝까지 써 보는 점검: node walk.js [찍을 폴더]
const {chromium}=require('playwright'),path=require('path'),assert=require('assert');require('./check.js');const D=process.argv[2];
const P=['op','r1','d1','r2','d2','end'].map(k=>({k})),C=o=>CHECK(P,o).map(x=>x.k+':'+x.t);
assert.deepEqual(C({op:'화분을 놓으면 좋겠습니다.',r1:'왜냐하면 교실이 밝아지기 때문입니다.',d1:'정말 그럴까요?'}).length,1); // 끝맺는 말 하나
assert.deepEqual(C({op:'화분을 놓으면 좋겠습니다.',r1:'왜냐하면 교실이 밝아지기 때문입니다.',end:'함께 키웁시다.'}),[]);
assert.equal(C({op:'좋겠습니다'}).length,1);assert.equal(C({op:'좋다.나는 좋다.'}).length,1);assert.equal(C({r1:'왜냐하면 밝습니다.'}).length,1);
assert.equal(C({op:'3.5 m면 좋겠습니다.'}).length,0);assert.equal(C({op:'또 해요.',r1:'또 가요.',r2:'또 봐요.'}).length,1);
let r=CELLS('나는 꽃이 좋습니다. 또 12명이 가나다라.',10);assert.equal(r[0][0],'');assert(r.every(x=>x.length<=10&&!/^[.,!?]/.test(x[0]||'')));assert(r.flat().includes('12'));
(async()=>{const b=await chromium.launch(),url='file://'+path.resolve(__dirname,'../../project/writing/index.html');
await Promise.all([[1280,720],[1920,1080],[390,844]].map(async([w,h])=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage(),bad=[];p.on('pageerror',e=>bad.push(e.message));p.setDefaultTimeout(5000);
const shot=async n=>{await p.waitForTimeout(120);const o=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('main button,main h2,main p,.bar button')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,12))]);if(o[0]>0||o[1].length)bad.push(n+' 넘침 '+o);if(D)await p.screenshot({path:`${D}/${w}-${n}.png`,fullPage:true})};
const has=async t=>{if(!(await p.textContent('#toast')).includes(t))bad.push('알림 없음: '+t)};
try{await p.goto(url);await shot('0home');await p.click('[data-t=room]');await p.click('[data-a=n0]');await has('누가');await p.click('[data-rd="1"]');await shot('0read');await p.click('[data-a=n0]');
await p.click('[data-a=n1]');await has('의견');await p.fill('#op','책 읽는 자리 만들기');await p.click('[data-pk="0"]');await has('먼저');for(const [i,t] of ['앉아서 읽을 곳이 없다','조용한 걸 좋아하는 친구','아침 시간과 쉬는 시간','책을 더 자주 읽는다'].entries())await p.fill('#id'+i,t);await p.click('[data-a=n1]');await has('두 가지');await p.click('[data-pk="0"]');await p.click('[data-pk="3"]');await p.click('[data-pk="1"]');await has('두 가지예요');await shot('1');await p.click('[data-a=n1]');
const T=['교실 뒤에 책 읽는 자리를 만들','지금은 편하게 앉아 책을 읽을 곳이 없습니다.','쉬는 시간에 책을 펴면 친구들이 지나다니며 자꾸 부딪혀요.','책 읽는 자리가 있으면 책을 더 자주 읽게 됩니다','도서관에 푹신한 자리가 생겼을 때 나도 날마다 갔습니다.','우리 반에도 책 읽는 자리를 만들면 좋겠습니다.'];
for(let i=0;i<6;i++){await p.fill('#ta',T[i]);if(i==0){await p.click('[data-in="나는 "]');await p.click('.ch button:nth-of-type(3)');await p.click('summary');await shot('2a');if(!(await p.inputValue('#ta')).startsWith('나는 교실 뒤에'))bad.push('넣는 말')}if(i==1){await p.click('[data-in="왜냐하면 "]')}if(i==4)await shot('2b');await p.click('[data-a=nx]')}
await shot('3a');let n=await p.locator('.hit li').count();if(n!=3)bad.push('살펴볼 곳 '+n);for(const [k,t] of [['r1','왜냐하면 지금은 편하게 앉아 책을 읽을 곳이 없기 때문입니다.'],['d1','쉬는 시간에 책을 펴면 친구들이 지나다니며 자꾸 부딪힙니다.'],['r2','또 책 읽는 자리가 있으면 책을 더 자주 읽게 됩니다.']]){await p.click(`.sheet [data-k=${k}]`);await p.fill('#ta',t);if(k=='d1')await shot('3b');await p.click('[data-a=ok]')}
if(await p.locator('.hit li').count())bad.push('고친 뒤에도 남음 '+await p.textContent('.hit'));await p.click('[data-old="1"]');if(!(await p.textContent('.sheet')).includes('부딪혀요'))bad.push('처음 쓴 글');await p.click('[data-old="0"]');for(let i=0;i<4;i++)await p.check(`[data-ck="${i}"]`);await shot('3c');await p.click('[data-a=n3]');
await p.fill('#ti','책 읽는 자리를 만들어 주세요');await p.fill('#nm','김하늘');await shot('4a');await p.evaluate(()=>window.print=()=>{});
for(const t of [0,1]){await p.click(`[data-pt="${t}"]`);if(t)await shot('4b');await p.click('[data-a=print]');await p.waitForTimeout(80);await p.emulateMedia({media:'print'});const f=await p.pdf({preferCSSPageSize:true,path:D&&w==1280?`${D}/p${t}.pdf`:undefined}),k=(f.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;if(k!=1)bad.push('인쇄 '+t+' '+k+'쪽');await p.emulateMedia({media:'screen'})}
await p.reload();await shot('5home');await p.click('[data-w="0"]');if(!(await p.textContent('#vw')).includes('김하늘'))bad.push('이어 하기');
// 가장 긴 글
await p.evaluate(()=>{const k='hj-writing-v1',d=JSON.parse(localStorage[k]);for(const x in d.w[0].d)d.w[0].d[x]='가나다라 마바사아 '.repeat(13).slice(0,119)+'.';localStorage[k]=JSON.stringify(d)});await p.reload();await p.click('[data-w="0"]');await p.evaluate(()=>window.print=()=>{});await p.click('[data-pt="0"]');await p.click('[data-a=print]');await p.waitForTimeout(80);await p.emulateMedia({media:'print'});const f=await p.pdf({preferCSSPageSize:true}),k=(f.toString('latin1').match(/\/Type\s*\/Page\b/g)||[]).length;if(k>2)bad.push('긴 글 '+k+'쪽');console.log(w,'긴 글',k,'쪽')
}catch(e){bad.push(e.message.split('\n').slice(0,3).join(' '))}
console.log(w,bad.length?bad.join(' | '):'이상 없음');await c.close()}));await b.close()})();
