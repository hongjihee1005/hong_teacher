/* 폰에 넣는 앱: 홈 화면에 넣기, 인터넷 없이 쓰기, 새 판 알림 */
{const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1,INA=/KAKAOTALK|NAVER\(|Instagram|FBA[NV]|Line\//i.test(UA),inApp=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
let pr=null,ready=0;
const sheet=()=>{if($('inst'))return;const d=document.createElement('div');d.id='inst';d.setAttribute('role','dialog');d.setAttribute('aria-label','홈 화면에 넣기');
 const ol=a=>'<ol>'+a.map(t=>'<li><span>'+t+'</span></li>').join('')+'</ol>';
 d.innerHTML='<img src="icon/i192.png" alt=""><h2>교실 밖<br>선생님 지킴이</h2><h3>'+(INA?'다른 브라우저로 열어 주세요':'홈 화면에 넣으면 앱처럼 열려요')+'</h3>'+(INA?ol(['아래 ‘주소 복사’를 누르세요.',IOS?'사파리를 열고 주소를 붙여 넣으세요.':'크롬을 열고 주소를 붙여 넣으세요.']):pr?'<p>한 번 넣으면 운동장처럼 인터넷이 안 되는 곳에서도 열려요.</p>':IOS?ol(['사파리의 공유 단추(네모에서 위로 나온 화살표)를 누르세요.','‘홈 화면에 추가’를 누르세요.','홈 화면에 생긴 호루라기를 눌러 여세요. 우리 반은 거기서 정하세요.']):ol(['브라우저의 메뉴 단추(점 세 개)를 누르세요.','‘홈 화면에 추가’나 ‘앱 설치’를 누르세요.']))+(INA?'<button class="b" data-a="copy">주소 복사</button>':pr?'<button class="b" data-a="in">홈 화면에 넣기</button>':'')+'<button class="l" data-a="x">'+(INA||pr?'나중에 하기':'알겠어요')+'</button>';
 d.onclick=async e=>{const a=e.target.dataset.a;if(!a)return;if(a=='copy'){try{await navigator.clipboard.writeText(location.href.split('#')[0]);msg('주소를 복사했어요.')}catch(x){msg('복사하지 못했어요. 메뉴에서 다른 브라우저로 열기를 눌러 주세요.')}return}d.remove();try{localStorage.setItem(KEY+'-i','1')}catch(x){}if(a=='in'&&pr){const q=pr;pr=null;q.prompt();await q.userChoice.catch(()=>{});info()}};document.body.append(d)};
const info=()=>{$('appi').innerHTML=(inApp()?'':'<button type="button" id="ain">홈 화면에 넣기</button>')+`<p>${ready?'인터넷이 없어도 쓸 수 있어요.':'serviceWorker'in navigator?'인터넷 없이 쓸 수 있게 받고 있어요.':'이 브라우저에서는 인터넷이 있어야 해요.'}</p><p>반 번호와 녹음은 이 폰에만 저장돼요. 앱을 지우면 함께 지워져요.</p><p>만든 사람: 초등교사 홍지희</p>`;const b=$('ain');if(b)b.onclick=sheet};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pr=e;const o=$('inst');if(o&&!INA){o.remove();sheet()}});
addEventListener('appinstalled',()=>{pr=null;const o=$('inst');if(o)o.remove();info();msg('홈 화면에 넣었어요.')});
let old=0;try{old=localStorage.getItem(KEY+'-i')}catch(e){}if(!inApp()&&!old&&matchMedia('(pointer:coarse)').matches)setTimeout(()=>{if(!inApp()&&!S.end)sheet()},700);
info();
if('serviceWorker'in navigator){let sw0=0;const sw=navigator.serviceWorker,ask=w=>msg('새로 고친 앱이 있어요.',[['바꾸기',()=>{sw0=1;w.postMessage('go')}]]);
 sw.addEventListener('controllerchange',()=>{if(sw0)location.reload()});
 sw.register('sw.js',{updateViaCache:'none'}).then(r=>{if(r.waiting&&r.active)ask(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing,n=!r.active;if(w)w.addEventListener('statechange',()=>{if(w.state=='installed'&&!n)ask(w)})});addEventListener('online',()=>r.update().catch(()=>{}));document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine)r.update().catch(()=>{})})}).catch(()=>{});
 sw.ready.then(()=>{ready=1;info();if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})})}}
