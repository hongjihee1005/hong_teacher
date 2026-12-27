(function(){
 var D=document.getElementById('d3'),q=function(s){return D.querySelector(s)},qa=function(s){return [].slice.call(D.querySelectorAll(s))},A=qa('.gm a'),g=0,k='';
 var NM={},CO={};qa('.six button').forEach(function(b){NM[b.dataset.k]=b.querySelector('b').textContent;CO[b.dataset.k]=getComputedStyle(b).getPropertyValue('--k')});
 NM.make='내 마음대로 만들기';NM.team='친구와 함께';NM.all='모두 보기';CO.make='#E4EFD9';CO.team='#F6E3D3';CO.all='#EEF3F1';
 A.forEach(function(a){a._h=a.getAttribute('href')});
 function ok(a){return !g||(+a.dataset.a<=g&&g<=+a.dataset.z)}
 function inn(a,k){return k==='all'||a.dataset.k===k||(k==='make'&&a.dataset.t.indexOf('m')>=0)||(k==='team'&&a.dataset.t.indexOf('t')>=0&&a.dataset.k!=='escape')}
 // 예전 주소(#g3, #g3-math, #all-lang)도 그대로 받음
 function read(){var m=/^#(?:g([1-6])|all)(?:-([a-z]+))?$/.exec(location.hash);g=m&&m[1]?+m[1]:0;k=m&&m[2]&&NM[m[2]]?m[2]:''}
 function url(G,K){return G||K?'#'+(G?'g'+G:'all')+(K?'-'+K:''):location.pathname+location.search}
 function draw(){
  D.dataset.v=k?'hall':'home';D.style.setProperty('--c',k?CO[k]:'#EEF3F1');
  qa('.gd button').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.g===g))});
  qa('.six button').forEach(function(b){var L=A.filter(function(a){return a.dataset.k===b.dataset.k&&ok(a)}),n=L.length;b.hidden=!n;b.querySelector('s').textContent=n+(b.dataset.k==='escape'?'방':'가지');
   L.sort(function(x,y){return (+x.dataset.o||99)-(+y.dataset.o||99)});b.querySelector('.pc').innerHTML=L.slice(0,b.dataset.k==='escape'?1:3).map(function(a){return '<img alt="" src="'+a.querySelector('img').getAttribute('src')+'">'}).join('')});
  A.forEach(function(a){a.hidden=!(k&&ok(a)&&inn(a,k));a.setAttribute('href',a._h+(g&&a.dataset.h?'#g'+g:''))});
  if(k){q('.hn').textContent=NM[k];q('.ot').innerHTML=qa('.six button').filter(function(b){return b.dataset.k!==k&&!b.hidden}).map(function(b){return '<button type="button" data-k="'+b.dataset.k+'">'+NM[b.dataset.k]+'</button>'}).join('')}
  q('.gm').dataset.few=A.filter(function(a){return !a.hidden}).length<7?1:0;
  q('.no').hidden=!k||A.some(function(a){return !a.hidden})}
 D.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.g!=null){g=+b.dataset.g;history.replaceState(null,'',url(g,k));draw()}
  else if(b.dataset.k!=null){k=b.dataset.k;history.pushState(null,'',url(g,k));draw();scrollTo(0,0)}});
 function back(){read();draw()}addEventListener('popstate',back);addEventListener('hashchange',back);addEventListener('pageshow',draw);back();
})();
