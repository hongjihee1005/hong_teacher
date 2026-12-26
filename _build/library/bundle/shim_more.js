/* games3d/shim.js 뒤에 붙음 : 확인 창(confirm)과 스크립트로 하는 파일 저장이 아티팩트에서 막혀 있어 화면 안 창으로 바꿈 */
(function(){var last=null,yes=false;
document.addEventListener('click',function(e){if(e.isTrusted)last=e.target},true);
window.alert=function(m){box(String(m))};
window.confirm=function(m){if(yes)return true;var t=last;box(String(m),function(){if(!t||!t.isConnected)return;yes=true;try{t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}finally{yes=false}});return false};
function box(m,ok){var d=document.createElement('dialog');d.style.cssText='border:0;border-radius:14px;padding:22px 24px;max-width:min(420px,90vw);background:#fff;color:#1B2536;font:600 17px/1.6 sans-serif;word-break:keep-all';
 var p=document.createElement('p');p.textContent=m;p.style.cssText='margin:0 0 16px;white-space:pre-line';d.appendChild(p);
 var r=document.createElement('div');r.style.cssText='display:flex;gap:10px;justify-content:flex-end';d.appendChild(r);
 function b(t,c,f){var x=document.createElement('button');x.type='button';x.textContent=t;x.style.cssText='min-height:44px;padding:0 20px;border:0;border-radius:9px;font:inherit;cursor:pointer;'+c;x.onclick=function(e){e.stopPropagation();d.close();d.remove();f&&f()};r.appendChild(x)}
 if(ok)b('아니요','background:#E8EDF3;color:#1B2536');b(ok?'예':'확인','background:#1B2536;color:#fff',ok);
 d.addEventListener('close',function(){d.remove()});(document.fullscreenElement||document.body).appendChild(d);d.showModal()}
var K=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download'))return box("여기에서는 파일 저장이 안 돼요. 위쪽 '사이트에서 열기'에서 저장해 주세요.");return K.call(this)}})();
