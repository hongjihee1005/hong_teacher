(function(){var B=document.getElementById('cb'),$=function(s){return [].slice.call(B.querySelectorAll(s))},A=$('.g a'),go=B.querySelector('.go'),NM=/*NAMES*/,LV={easy:'쉬움',normal:'보통',hard:'도전'};
A.forEach(function(a){a.h0=a.getAttribute('href')});
/* 학년을 고르면 맞지 않는 게임은 흐려지고(눌리기는 함), 맞는 단계로 바로 열림 */
function grade(g,save){$('.gr button').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.g===g))});
A.forEach(function(a){var hit='';if(g)['easy','normal','hard'].forEach(function(l){var r=a.dataset[l].split('-');if(!hit&&+r[0]<=g&&g<=+r[1])hit=l});a.classList.toggle('no',!!g&&!hit);a.setAttribute('href',a.h0+(hit?'#'+hit+'-1':''))});
if(save)try{g?localStorage.setItem('hj-grade',g):localStorage.removeItem('hj-grade')}catch(e){}}
$('.gr button').forEach(function(b){b.addEventListener('click',function(){grade(+b.dataset.g,1)})});
function last(){try{var r=JSON.parse(localStorage.getItem('hj-creative-v1-recent'));if(r&&NM[r.g]&&LV[r.lv]){go.href=r.g+'.html#'+r.lv+'-'+r.no;go.textContent='이어서 하기: '+NM[r.g];go.hidden=false}}catch(e){}}
var v=0;try{v=+localStorage.getItem('hj-grade')||0}catch(e){}grade(v>=1&&v<=6?v:0);last();addEventListener('pageshow',function(e){if(e.persisted)last()})})();
