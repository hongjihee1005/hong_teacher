(function(){var B=document.getElementById('tb'),$=function(s){return [].slice.call(B.querySelectorAll(s))},A=$('.g a[data-a]'),td=B.querySelector('.td');
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
/* 단계를 고르면 동그라미(그 단계에서 푼 문제)와 여는 문제(아직 안 푼 첫 문제)가 바뀜. 오늘의 한 문제는 날짜로 고름 */
function lv(l,keep){var r={},d=new Date(),day=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);try{r=JSON.parse(get('hj-creative-v1'))||{}}catch(e){}
$('.lv button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.l===l))});
A.forEach(function(a){var m=r['think-'+a.dataset.a]||{},f=0;a.querySelectorAll('u').forEach(function(u,i){var ok=!!m[l+'-'+(i+1)];u.classList.toggle('on',ok);if(!ok&&!f)f=i+1});a.setAttribute('href',a.dataset.a+'.html#'+l+'-'+(f||1));a.setAttribute('aria-label',a.querySelector('b').textContent+', '+a.querySelectorAll('u.on').length+'개 풀었음')});
var n=(day*11)%35,t=A[n%7];td.setAttribute('href',t.dataset.a+'.html#'+l+'-'+(Math.floor(n/7)+1));td.querySelector('small').textContent=t.querySelector('b').textContent;
if(keep)try{localStorage.setItem('hj-think-lv',l)}catch(e){}}
function first(){var l=get('hj-think-lv'),g=+get('hj-grade');return /^(easy|normal|hard)$/.test(l)?l:g>4?'hard':g>3?'normal':'easy'}
$('.lv button').forEach(function(b){b.addEventListener('click',function(){lv(b.dataset.l,1)})});lv(first());addEventListener('pageshow',function(e){if(e.persisted)lv(first())})})();
