/*hj-gs*/(function(){
  var K='hj-math-gs', PK='hj-math-gs-pin';
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return '';}}
  function norm(v){
    v=String(v||'').trim(); if(!v) return '';
    if(/^AKfy[\w-]{20,}$/.test(v)) return 'https://script.google.com/macros/s/'+v+'/exec';
    var m=v.match(/^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+\/|macros\/)s\/[\w-]{20,}\/(?:exec|dev)/);
    return m ? m[0].replace(/\/dev$/,'/exec') : null;
  }
  function short(u){var m=u.match(/^https:\/\/script\.google\.com\/macros\/s\/([\w-]+)\/exec$/);return m?m[1]:u;}
  // 학생용 주소(?gs=…)로 열면 이 기기에 저장
  try{
    var q=new URLSearchParams(location.search), g=q.get('gs');
    if(g!==null){var n=norm(g); if(n) ls(K,n); q.delete('gs');
      var s=q.toString(); history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);}
  }catch(e){}
  function url(){var u=ls(K); return norm(u)||'';}
  function apply(){try{ if(typeof CONFIG!=='undefined') CONFIG.endpoint=url(); }catch(e){} }
  apply();
  function link(){var u=url(); if(!u) return ''; return location.origin+location.pathname+'?gs='+encodeURIComponent(short(u));}
  function E(t,a,h){var e=document.createElement(t); if(a) for(var k in a) e.setAttribute(k,a[k]); if(h!=null) e.innerHTML=h; return e;}
  function copy(t,btn){var done=function(){var o=btn.textContent;btn.textContent='복사했어요';setTimeout(function(){btn.textContent=o;},1500);};
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(done,function(){prompt('아래 글을 복사하세요',t);}); else prompt('아래 글을 복사하세요',t);}
  var CODE=/*@CODE@*/'';
  function panel(main){
    var box=E('details',{'class':'hj-gs'}); var u=url();
    if(!u) box.open=true;
    box.innerHTML='<summary><b>구글 시트 연결</b> <span class="hj-gs-st"></span></summary><div class="hj-gs-in"></div>';
    var st=box.querySelector('.hj-gs-st'), inn=box.querySelector('.hj-gs-in');
    function draw(){
      u=url(); st.textContent=u?'연결됨':'연결 안 됨'; st.className='hj-gs-st'+(u?' on':'');
      var ip=main.querySelector('p.inst'); if(ip) ip.textContent=u?'구글 시트에 모인 반 전체 기록을 봅니다.':'지금은 구글 시트와 연결되지 않은 상태예요(이 기기 기록만 보여요).';
      inn.innerHTML='';
      if(u){
        inn.append(E('p',null,'학생들이 아래 <b>학생용 주소</b>로 한 번 열면, 그 기기의 기록이 선생님 구글 시트로 갑니다. 3~6학년 다른 수학 앱에서도 같은 시트로 보냅니다.'));
        var r=E('div',{'class':'hj-gs-row'}); var i=E('input',{readonly:'',value:link(),'aria-label':'학생용 주소'});
        var b1=E('button',{type:'button'},'주소 복사'); b1.onclick=function(){copy(link(),b1);};
        var base=location.pathname.split('/grade')[0];
        var b2=E('a',{href:base+'/qr/index.html?u='+encodeURIComponent(link()),target:'_blank',rel:'noopener'},'QR 코드');
        r.append(i,b1,b2); inn.append(r);
        var r2=E('div',{'class':'hj-gs-row'}); var b3=E('button',{type:'button'},'연결 확인'); var msg=E('span',{'class':'hj-gs-msg'});
        b3.onclick=function(){msg.textContent='확인하는 중…';fetch(u).then(function(x){return x.json();}).then(function(j){msg.textContent=j&&j.ok?'잘 연결되어 있어요.':'답이 이상해요. 새 코드로 다시 배포해 주세요.';}).catch(function(){msg.textContent='연결하지 못했어요. 주소와 액세스 권한(모든 사용자)을 확인해 주세요.';});};
        var b4=E('button',{type:'button','class':'hj-gs-lt'},'이 기기에서 연결 끊기'); b4.onclick=function(){if(confirm('이 기기에서 구글 시트 연결을 끊을까요? (시트의 기록은 그대로예요)')){ls(K,null);apply();draw();}};
        r2.append(b3,msg,b4); inn.append(r2);
      } else {
        inn.append(E('p',null,'연결하지 않으면 기록은 이 기기에만 남습니다. 반 전체 기록을 구글 시트에 모으려면 처음 한 번 아래 차례대로 하세요. <b>앱을 내려받을 필요는 없습니다.</b>'));
        var ol=E('ol');
        var l1=E('li',null,'기록을 볼 때 쓸 <b>비밀번호</b>를 정하고 코드를 복사합니다. ');
        var pin=E('input',{type:'password',placeholder:'비밀번호(숫자)',inputmode:'numeric','aria-label':'비밀번호',style:'width:9em'}); pin.value=ls(PK);
        var bc=E('button',{type:'button'},'코드 복사');
        bc.onclick=function(){var p=pin.value.trim(); if(!p){alert('비밀번호를 먼저 정해 주세요.');pin.focus();return;} ls(PK,p);
          copy(CODE.replace("const TEACHER_PIN = '1234';","const TEACHER_PIN = '"+p.replace(/[\\']/g,'')+"';"),bc);};
        l1.append(pin,bc); ol.append(l1);
        ol.append(E('li',null,'새 구글 시트를 만들고 <b>[확장 프로그램] → [Apps Script]</b>를 엽니다. 원래 있던 글을 모두 지우고 복사한 코드를 붙여 넣은 뒤 저장합니다.'));
        ol.append(E('li',null,'<b>[배포] → [새 배포] → 웹 앱</b>, 실행: <b>나</b>, 액세스 권한: <b>모든 사용자</b> → 배포. 처음 한 번은 허락을 누릅니다.'));
        var l4=E('li',null,'나온 <b>웹 앱 주소</b>(…/exec)를 붙여 넣고 연결합니다. ');
        var iu=E('input',{placeholder:'https://script.google.com/macros/s/…/exec','aria-label':'웹 앱 주소',style:'width:min(100%,26em)'});
        var bs=E('button',{type:'button'},'연결'); var m4=E('span',{'class':'hj-gs-msg'});
        bs.onclick=function(){var n=norm(iu.value); if(!n){m4.textContent='웹 앱 주소(script.google.com/…/exec)가 아니에요.';return;} ls(K,n); apply(); draw();};
        l4.append(iu,bs,m4); ol.append(l4);
        inn.append(ol);
      }
    }
    draw();
    var h2=main.querySelector('h2'); (h2&&h2.nextSibling)?main.insertBefore(box,h2.nextSibling.nextSibling||null):main.prepend(box);
  }
  function watch(){
    var app=document.getElementById('app')||document.body;
    new MutationObserver(function(){var m=app.querySelector('main.teacher'); if(m&&!m.querySelector('.hj-gs')){apply();panel(m);}}).observe(app,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',watch); else watch();
})();
