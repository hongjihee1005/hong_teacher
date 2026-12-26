(function(){
 var $=function(q){return [].slice.call(document.querySelectorAll(q))},g=0,k='all',cs=$('.d3-c');
 cs.forEach(function(c){c._h=c.getAttribute('href')});
 function read(){var m=/^#(?:g([1-6])|all)(?:-([a-z]+))?$/.exec(location.hash);g=m&&m[1]?+m[1]:0;k=m&&m[2]&&document.querySelector('.d3-s[data-k="'+m[2]+'"]')?m[2]:'all'}
 function draw(){
  var mk=document.getElementById('d3M').checked,tm=document.getElementById('d3T').checked,n=0;
  $('.d3-s').forEach(function(s){var c=0;
   [].forEach.call(s.querySelectorAll('.d3-c'),function(a){var d=a.dataset,ok=(!g||(+d.a<=g&&g<=+d.z))&&(!mk||d.t.indexOf('m')>=0)&&(!tm||d.t.indexOf('t')>=0);
    a.hidden=!ok;if(ok)c++;a.setAttribute('href',a._h+(g&&d.h?'#g'+g:''))});
   s.hidden=!c||(k!=='all'&&s.dataset.k!==k);s.querySelector('i').textContent=c;if(!s.hidden)n+=c});
  $('.d3-r button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g?+b.dataset.g===g:b.dataset.k===k)});
  document.getElementById('d3N').textContent=n+'가지';document.getElementById('d3E').hidden=n>0}
 $('.d3-r button').forEach(function(b){b.addEventListener('click',function(){if(b.dataset.g)g=+b.dataset.g;else k=b.dataset.k;
  // 뒤로 왔을 때 고른 것이 그대로 남게 주소에 적음
  history.replaceState(null,'',g||k!=='all'?'#'+(g?'g'+g:'all')+(k!=='all'?'-'+k:''):location.pathname+location.search);draw()})});
 $('.d3-x input').forEach(function(i){i.addEventListener('change',draw)});
 addEventListener('hashchange',function(){read();draw()});addEventListener('pageshow',draw);read();draw();
})();
