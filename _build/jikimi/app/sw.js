/* 모든 파일을 받아 두어 인터넷 없이 엶. 파일마다 내용 표시(h)가 달라진 것만 다시 받음. build.py가 F를 채움 */
const C='jikimi-app',F={FILES},U=p=>new URL(p+'?h='+F[p],registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const L=Object.keys(F);for(let i=0;i<L.length;i+=6)await Promise.all(L.slice(i,i+6).map(async p=>{if(await c.match(U(p)))return;const r=await fetch(U(p),{cache:'reload'});if(!r.ok)throw Error(p);await c.put(U(p),r)}))})));
self.addEventListener('activate',e=>e.waitUntil(caches.open(C).then(async c=>{const K=new Set(Object.keys(F).map(U));for(const q of await c.keys())if(!K.has(q.url))await c.delete(q);await clients.claim()})));
self.addEventListener('message',e=>{if(e.data=='go')skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(registration.scope))return;let p=decodeURI(q.url.slice(registration.scope.length).split(/[?#]/)[0]);if(q.mode=='navigate'&&(!p||p=='index.html'))p='index.html';if(!F[p])return;e.respondWith(caches.open(C).then(c=>c.match(U(p))).then(r=>r||fetch(q)))});
