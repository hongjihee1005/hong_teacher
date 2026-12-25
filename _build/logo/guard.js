/* 화면에서 로고를 숨기거나 지우면 다시 놓음(막지는 않음). 막대가 원래 안 보이는 때(크게 보기·접힘)는 건드리지 않음 */
(function(){var D=document,css=D.getElementById('hj-lgcss'),ct=css&&css.textContent,B='.hs-bar,.hs-ebar,header.top,header#bar,.hj-cvtop,.topbar,.hj-navbar';
function set(e,o){for(var k in o)e.style.setProperty(k,o[k],'important')}
function look(){if(!css||matchMedia('print').matches)return;
 if(!css.isConnected||css.textContent!==ct){css.remove();css=D.createElement('style');css.id='hj-lgcss';css.textContent=ct;D.head.appendChild(css)}
 [].forEach.call(D.querySelectorAll('img.hj-lg,img.hj-lgt'),function(f){if(f.getAttribute('src')!==HJB.s)f.setAttribute('src',HJB.s);
  var p=f.parentElement;if(!p||!p.offsetWidth)return;var c=getComputedStyle(f);
  if(c.display==='none'||c.visibility==='hidden'&&getComputedStyle(p).visibility!=='hidden'||+c.opacity<.6||f.offsetWidth<14||c.clipPath!=='none'||c.filter!=='none')set(f,{display:'inline-block',visibility:'visible',opacity:'1',width:'26px',height:'26px','clip-path':'none',filter:'none',transform:'none'})});
 /* 지워졌으면 막대를 살짝 건드려 logo.js가 다시 놓게 함 */
 [].forEach.call(D.querySelectorAll(B),function(p){if(p.offsetWidth&&p.querySelector('a.hj-nh,a.hj-homemini')&&!p.querySelector('img.hj-lg'))dispatchEvent(new Event('resize'))})}
setInterval(look,1500)})();
