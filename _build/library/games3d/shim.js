/* 아티팩트 안에서 : 목록 단추는 게임 창을 닫고, 다른 쪽 링크는 사이트로, 인쇄와 파일 저장은 막혀 있다고 알림 */
(function(){var S='https://hongjihee1005.github.io/hong_teacher/',P='@PATH@',t;
function say(m){t&&t.remove();t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:99999;background:#1B2536;color:#fff;font:600 16px/1.5 sans-serif;padding:12px 18px;border-radius:10px;max-width:88vw;word-break:keep-all';document.body.appendChild(t);setTimeout(function(){t&&t.remove()},4200)}
window.print=function(){say("여기에서는 인쇄가 안 돼요. 위쪽 '사이트에서 열기'를 눌러 인쇄해 주세요.")};
/* 3D 모형의 무늬는 blob: 주소를 fetch로 읽는데 아티팩트에서 막힐 수 있어, 만든 blob을 그대로 돌려줌 */
var B={},C=URL.createObjectURL,R=URL.revokeObjectURL,F=window.fetch;URL.createObjectURL=function(b){var u=C.call(URL,b);B[u]=b;return u};URL.revokeObjectURL=function(u){delete B[u];R.call(URL,u)};
window.fetch=function(q,o){var u=typeof q==='string'?q:q&&q.url;return u&&B[u]?Promise.resolve(new Response(B[u])):F.call(window,q,o)};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
 if(a.hasAttribute('download')){e.preventDefault();e.stopPropagation();return say("여기에서는 파일 저장이 안 돼요. 위쪽 '사이트에서 열기'에서 저장해 주세요.")}
 var gm=h.match(/guide3d\/index\.html(?:#(\w+))?/),pm=/guide3d/.test(P)&&h.match(/^\.\.\/(\w+)\/index\.html/);if((gm||pm)&&parent!==window){e.preventDefault();e.stopPropagation();parent.postMessage(gm?'g3-guide:'+(gm[1]||''):'g3-open:'+pm[1],'*');return}
 if(/^(#|https?:|mailto:|blob:|data:)/.test(h))return;
 if(/(^|\/)index\.html([?#]|$)/.test(h)&&parent!==window){e.preventDefault();e.stopPropagation();parent.postMessage('g3-close','*');return}
 a.href=new URL(h,S+P).href;a.target='_blank';a.rel='noopener'},true)})();
