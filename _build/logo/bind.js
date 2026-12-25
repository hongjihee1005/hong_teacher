/* 초등교사 홍지희 — 이 쪽의 내용은 아래 로고와 한 묶음입니다. 로고를 지우거나 바꾸면 내용이 나오지 않습니다. (_build/logo/bind.py) */
var HJB=(function(){var D=document,S='{S}',no=0,h=7,i;for(i=0;i<S.length;i++)h=(h*31+S.charCodeAt(i))>>>0;
function dec(e,u){var b=atob(e),n=b.length,o=new Uint8Array(n),x=h||1,L=S.length||1,i;
 for(i=0;i<n;i++){x^=x<<13;x^=x>>>17;x^=x<<5;o[i]=b.charCodeAt(i)^((x^S.charCodeAt(i%L))&255)}
 var t=new TextDecoder().decode(o);if(t.slice(0,3)!=='HJ1'){stop();return null}
 return t.slice(3).replace(/\x01(\d+)\x01/g,function(m,k){return u[k]}).replace(/\x02/g,function(){return S})}
function stop(){if(no)return;no=1;D.write('<div style="max-width:560px;margin:18vh auto;padding:0 24px;text-align:center;font:18px/1.7 Pretendard,\'Malgun Gothic\',sans-serif;word-break:keep-all"><b style="font-size:24px">초등교사 홍지희의 수업 자료입니다</b><br>로고가 빠져 있어 내용을 열 수 없어요.<br><a href="https://hongjihee1005.github.io/hong_teacher/">원래 자료실에서 열기</a></div>')}
return{s:S,w:function(e,u){if(!no){var t=dec(e,u);if(t!==null)D.write(t)}},r:function(e,u){if(no)return;var t=dec(e,u);if(t===null)return;var s=D.createElement('script');s.text=t;(D.currentScript||D.body.lastChild).after(s)}}})();
