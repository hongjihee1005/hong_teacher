"""업무 › 개인 방(work/private/index.html) — 비밀번호 하나로 여는 선생님 혼자 쓰는 방. (2026-12-22 선생님 요청)
2026-12-26: 비밀번호가 같던 개인 업무방과 개인 자료방을 한 방의 두 탭으로 합침(#lib = 자료 탭). 한 번 더 누르던 교육과정 길잡이·창체 자료 만들기 쪽은 없애고 바로 열리게.
넣고 싶은 업무는 아래 ROOMS에, 자료(아티팩트)는 _build/library/build.py에 한 줄 더하고 다시 빌드.
비밀번호 글자는 저장소에 적지 않는다 — SHA-256('hj-private:'+비밀번호) 값만 H에 둔다. 잊으면 새 비밀번호로 H를 바꾸고 다시 빌드(예전 '기억하기'는 저절로 풀림).
열림 표시: 이 탭은 sessionStorage, '이 기기에서 기억하기'면 localStorage — 둘 다 키 hj-private에 H를 적음.
내용을 암호화하지 않는 '잠긴 문'이다(정적 사이트라 소스를 보면 링크 주소가 보임). 링크가 알려져도 괜찮은 것만 넣을 것.
사용: python3 _build/private/build.py"""
import base64, html, importlib.util, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / '_build/work')); import shell
def mod(p): sp = importlib.util.spec_from_file_location('lib', p); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
LIB = mod(ROOT / '_build/library/build.py')
H = '5da72089ee5216356067c64fd9354a49b90486ee915861f1074c5dc48c007853'
KEY = 'hj-private'
# (이름, 설명, [(이름, 주소)]) 첫째는 줄을 누르면 열리는 것, 나머지는 옆의 작은 링크 — 비공개 아티팩트는 만든 사람만 열림. 점수·기록은 저장소에 넣지 않고 링크만(2026-12-22 선생님 요청)
ROOMS = [
    ('교육과정 길잡이', '교육과정 담당 업무', [('열기', 'https://claude.ai/artifact/2B7YspixuVmBeeJja98bJo'), ('설치, 배포 안내', 'https://claude.ai/artifact/Vztjsy29eoqm4YLoepk1bQ')]),
    ('창체 자료 만들기', '만들기, 검토, 올리기', [('편집실 열기', 'https://claude.ai/artifact/3Y5qeKjsKip3TkCZqZzf4m'), ('공개 자료실', '../../project/changche/index.html')]),
    ('내 승진점수', '내 기록으로 계산', [('열기', 'https://claude.ai/artifact/6fdBGvMmETG9j3NM5K7c9F')]),
    ('초등 승진점수 계산기', '경력과 가산점을 직접 넣어 계산', [('열기', 'https://claude.ai/artifact/6yq8TmTGXYn3oRTYxzBnE3')]),
    # 2026-12-31 선생님 요청: 메일을 새로 보내지 않고, 선생님 구글 로그인으로만 보이는 곳을 엶(예전에 받은 메일 검색 · 스크립트 속성 PW)
    ('교사 메뉴 (메인 선생님 컴퓨터) 비밀번호 찾기', '프로젝트 설정, 스크립트 속성의 PW', [('찾기', 'https://script.google.com/home'), ('예전 메일 검색', 'https://mail.google.com/mail/?authuser=hongjihee1005@gmail.com#search/subject%3A%22%EA%B5%90%EC%82%AC%20%EB%A9%94%EB%89%B4%20%EB%B9%84%EB%B0%80%EB%B2%88%ED%98%B8%22')]),
]
q = lambda s: html.escape(s, quote=True)
nw = lambda u: ' target="_blank" rel="noopener"'
work = ''.join(f'<li><a class="m" href="{q(L[0][1])}"{nw(L[0][1])}><b>{q(n)}</b><small>{q(d)}</small></a>' + ''.join(f'<a class="s" href="{q(u)}"{nw(u)} aria-label="{q(n)} {q(t)}">{q(t)}</a>' for t, u in L[1:]) + '</li>' for n, d, L in ROOMS)
pic = lambda c: 'data:image/webp;base64,' + base64.b64encode((ROOT / '_build/library/cover' / (c + '.webp')).read_bytes()).decode()
card = lambda L: ''.join(f'<li><a href="{q(u)}"{"" if u[0] == "#" else nw(u)}><img src="{pic(c)}" alt="" width="480" height="270"><b>{q(n)}</b><small>{q(d)}</small></a></li>' for c, _, n, d, u in L)
top = card(LIB.TOP)
room = ''.join(f'<div class="pv-r" id="r-{k}" hidden><p><a href="#lib">자료</a></p><h2>{q(t)}</h2><ul class="pv-t">{card(L)}</ul></div>' for k, (t, L) in LIB.ROOM.items())
rest = ''.join(f'<section><h2>{q(g)}</h2><ul>' + ''.join(f'<li><a href="{q(u)}"{nw(u)}><b>{q(n)}</b><small>{q(d)}</small></a></li>' for _, n, d, u in L) + '</ul></section>' for g, L in LIB.GROUPS)

CSS = '''
.pv-hd{display:flex;align-items:center;gap:12px;margin-bottom:20px}.pv-hd .lt-in{flex:0 1 340px}.pv-hd button{margin-left:auto;white-space:nowrap;flex:none}
.pv-hd button,.pv-hint{font:inherit;font-size:15.5px;font-weight:600;color:var(--soft);background:none;border:0;border-radius:8px;min-height:44px;padding:0 10px;cursor:pointer}.pv-hd button:hover,.pv-hint:hover{color:var(--ink);background:color-mix(in srgb,var(--ink) 6%,transparent)}
/* 잠긴 문 */
#pvLock{max-width:420px;margin:clamp(20px,12vh,120px) auto 0}
#pvLock .i{display:grid;place-items:center;width:56px;height:56px;border-radius:14px;background:var(--w-tint);color:var(--acc);margin-bottom:18px}
#pvLock .i svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#pvLock h1+p{color:var(--soft);margin:6px 0 24px}
.pv-f{display:grid;gap:12px}.pv-f .lt-in{width:100%;min-height:54px;font-size:20px;letter-spacing:.2em}.pv-f .lt-in::placeholder{letter-spacing:0;font-size:17px}.pv-f .lt-btn{min-height:54px;font-size:18px}
.pv-row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.pv-row label{display:flex;gap:9px;align-items:center;min-height:44px;cursor:pointer}.pv-row input{width:19px;height:19px;margin:0;accent-color:var(--acc)}
.pv-f p{margin:0}.pv-err{color:var(--bad);font-weight:600}.pv-err:empty{display:none}
/* 업무 탭: 이름과 바로 여는 단추 */
.pv-w{list-style:none;margin:0;padding:0;max-width:820px}.pv-w li{display:flex;align-items:stretch;border-bottom:1px solid var(--line)}.pv-w a{color:inherit;text-decoration:none;border-radius:10px}
.pv-w li{position:relative;padding-right:34px}.pv-w .m{flex:1;padding:17px 0}.pv-w b{display:block}.pv-w li::after{content:"";position:absolute;right:10px;top:50%;width:9px;height:9px;margin-top:-5px;border:solid var(--soft);border-width:2px 2px 0 0;transform:rotate(45deg);transition:transform .15s;pointer-events:none}.pv-w .m::after{content:"";position:absolute;right:0;top:0;bottom:0;width:34px}
.pv-w b{font-size:20px;font-weight:700;letter-spacing:-.02em}.pv-w small{color:var(--soft);font-size:15.5px}.pv-w .m:hover b{text-decoration:underline;text-underline-offset:5px}.pv-w li:has(.m:hover)::after{border-color:var(--acc);transform:translateX(4px) rotate(45deg)}
.pv-w .s{display:flex;align-items:center;padding:0 14px;font-weight:650;color:var(--acc)}.pv-w .s:hover{background:color-mix(in srgb,var(--ink) 6%,transparent)}
/* 교사 메뉴 비밀번호 바꾸기(2026-12-31 선생님 요청): 이 화면에서 코드만 만듦, 아무 데도 보내지 않음 */
.pv-c{max-width:820px;margin-top:22px}.pv-c summary{min-height:44px;padding:8px 0;font-size:18px;font-weight:700;cursor:pointer}.pv-c form{display:grid;gap:12px;max-width:460px;padding-bottom:30px}.pv-c p{margin:0}.pv-k{display:flex;flex-wrap:wrap;gap:4px 22px}.pv-k label{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}.pv-k input{width:19px;height:19px;margin:0;accent-color:var(--acc)}.pv-c .lt-in{width:100%;box-sizing:border-box}.pv-c textarea{font-size:15px;line-height:1.5;resize:none;word-break:break-all;min-height:112px;margin-bottom:12px}.pv-c ol{margin:6px 0 14px;padding-left:1.3em}.pv-c a{color:var(--acc)}
/* 자료 탭: 표지 책꽂이와 목록 */
.pv-t{list-style:none;margin:0 0 40px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:26px 20px}
.pv-t a,.pv-g a{color:inherit;text-decoration:none;display:block}
.pv-t img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:var(--w-r);margin-bottom:11px;transition:transform .18s}
.pv-t b{display:block;font-size:18px;font-weight:700;letter-spacing:-.02em}.pv-t small{display:block;color:var(--soft);font-size:15px;line-height:1.5;margin-top:2px}
.pv-t a:hover img{transform:translateY(-3px)}.pv-t a:hover b,.pv-g a:hover b{text-decoration:underline;text-underline-offset:4px}
.pv-g{columns:2;column-gap:44px}.pv-g section{break-inside:avoid;margin-bottom:34px}.pv-g h2{margin:0;padding-bottom:9px;border-bottom:2px solid var(--ink);font-size:18px}
.pv-g ul{list-style:none;margin:0;padding:0}.pv-g a{display:grid;grid-template-columns:minmax(8.6em,auto) 1fr;gap:0 14px;align-items:center;min-height:50px;padding:6px 2px;border-bottom:1px solid var(--line)}
.pv-g b{font-weight:650}.pv-g small{color:var(--soft);font-size:15px;line-height:1.45;text-align:right}
/* 방 안의 방(차근차근 시리즈): 찾기를 쓰면 모두 함께 보임 */
#pLib.sub:not(.find)>:is(#pvAll,.pv-g){display:none}#pLib.find .pv-r{display:block!important}#pLib.find .pv-r>:is(p,h2){display:none}
.pv-r p{margin:0 0 4px}.pv-r p a{display:inline-flex;align-items:center;min-height:44px;color:var(--soft);font-size:16px;font-weight:600;text-decoration:none}.pv-r p a::before{content:"";width:8px;height:8px;margin:0 9px 0 2px;border:solid currentColor;border-width:0 0 2px 2px;transform:rotate(45deg)}.pv-r p a:hover{color:var(--ink)}.pv-r h2{margin:0 0 20px;font-size:28px;letter-spacing:-.03em}
@media(min-width:1000px){.pv-t{grid-template-columns:repeat(5,minmax(0,1fr));gap:26px 18px}}
@media(min-width:700px){#pLib:not(.find) .pv-r .pv-t{grid-template-columns:repeat(3,minmax(0,1fr))}.pv-r .pv-t b{font-size:21px}}
@media(max-width:820px){.pv-g{columns:1}}
@media(max-width:560px){.pv-t{grid-template-columns:1fr 1fr;gap:20px 12px}.pv-t small{font-size:14px}.pv-g a{grid-template-columns:1fr;padding:9px 2px}.pv-g small{text-align:left}}
@media(prefers-reduced-motion:reduce){.pv-t img{transition:none}}
'''
JS = '''(function(){
var H='%s',K='%s',$=function(i){return document.getElementById(i)},T={work:$('tWork'),lib:$('tLib')},P={work:$('pWork'),lib:$('pLib')};
function ok(){try{return sessionStorage.getItem(K)===H||localStorage.getItem(K)===H}catch(e){return false}}
function show(o){$('pvLock').hidden=o;$('pvRoom').hidden=!o;$('pvT').hidden=!o;if(!o)setTimeout(function(){$('pvP').focus()},0)}
function tab(k){for(var x in T){T[x].setAttribute('aria-selected',x===k);T[x].tabIndex=x===k?0:-1;P[x].hidden=x!==k}$('pvQ').hidden=k!=='lib'}
function byHash(){var h=location.hash.slice(1),r=h&&$('r-'+h);tab(h==='lib'||r?'lib':'work');P.lib.classList.toggle('sub',!!r);P.lib.querySelectorAll('.pv-r').forEach(function(x){x.hidden=x!==r});if($('pvQ').value){$('pvQ').value='';$('pvQ').dispatchEvent(new Event('input'))}}
async function sha(s){var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')}
$('pvF').addEventListener('submit',async function(e){e.preventDefault();var h=await sha('hj-private:'+$('pvP').value.trim());
 if(h!==H){$('pvE').textContent='비밀번호가 맞지 않아요.';$('pvP').select();return}
 try{sessionStorage.setItem(K,H);if($('pvR').checked)localStorage.setItem(K,H)}catch(e){}$('pvP').value='';$('pvE').textContent='';show(true)});
$('pvH').addEventListener('click',function(){var t=$('pvHT'),o=t.hidden;t.hidden=!o;this.setAttribute('aria-expanded',o)});
$('pvO').addEventListener('click',function(){try{sessionStorage.removeItem(K);localStorage.removeItem(K)}catch(e){}show(false)});
Object.keys(T).forEach(function(k,i,a){T[k].onclick=function(){history.replaceState(null,'',k==='lib'?'#lib':location.pathname);byHash()};T[k].onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=T[a[1-i]];n.click();n.focus()}}});
$('pvQ').addEventListener('input',function(){P.lib.classList.toggle('find',!!this.value.trim());var w=this.value.toLowerCase().split(/\\s+/).filter(Boolean),n=0;P.lib.querySelectorAll('li').forEach(function(l){var s=l.closest('section'),t=(l.textContent+(s?s.querySelector('h2').textContent:'')).toLowerCase();l.hidden=!w.every(function(x){return t.indexOf(x)>=0});if(!l.hidden)n++});
 P.lib.querySelectorAll('section').forEach(function(s){s.hidden=!s.querySelector('li:not([hidden])')});$('pvN').hidden=n>0});
$('pcF').addEventListener('submit',async function(e){e.preventDefault();var a=$('pcA').value.trim(),m=a.length<8?'여덟 글자 이상으로 넣어 주세요.':a!==$('pcB').value.trim()?'두 번 넣은 비밀번호가 서로 달라요.':'';$('pcE').textContent=m;$('pcR').hidden=true;if(m)return;
 var t=$('pcF').elements.pcK.value==='teacher';$('pcG').hidden=!t;$('pcT').value='hong_teacher 사이트의 '+(t?'교사 메뉴 비밀번호 코드(theme.js의 TH)':'개인 방 비밀번호 코드(_build/private/build.py의 H)')+'를 이걸로 바꿔 줘: '+await sha((t?'hj-teacher:':'hj-private:')+a);$('pcC').textContent='복사하기';$('pcR').hidden=false});
$('pcF').addEventListener('change',function(e){if(e.target.name==='pcK')$('pcR').hidden=true});
$('pcC').addEventListener('click',async function(){try{await navigator.clipboard.writeText($('pcT').value);this.textContent='복사했어요'}catch(e){$('pcT').select();this.textContent='글을 길게 눌러 복사해 주세요'}});
window.addEventListener('hashchange',byHash);byHash();show(ok());
})()''' % (H, KEY)
PAGE = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex"><meta name="hj-notheme" content="1">
<title>개인 방 · 업무</title>
<style>{shell.base()}{CSS}</style></head><body><main>
<section id="pvLock"><span class="i">{shell.ic('lock')}</span><h1>개인 방</h1><p>업무와 자료를 모아 둔 곳이에요.</p>
<form class="pv-f" id="pvF" autocomplete="off"><input class="lt-in" type="password" id="pvP" aria-label="비밀번호" placeholder="비밀번호">
<p class="pv-err" id="pvE" role="alert"></p><button type="submit" class="lt-btn go">열기</button>
<div class="pv-row"><label><input type="checkbox" id="pvR">이 기기에서 기억하기</label><button type="button" class="pv-hint" id="pvH" aria-expanded="false">비밀번호 힌트</button></div>
<p id="pvHT" hidden>힌트: 생일</p></form></section>
<div id="pvRoom" hidden><!--slot--><div role="tablist" id="pvT" aria-label="개인 방"><button type="button" role="tab" id="tWork" aria-controls="pWork">업무</button><button type="button" role="tab" id="tLib" aria-controls="pLib">자료</button></div><!--/slot-->
<div class="pv-hd"><input class="lt-in" id="pvQ" type="search" placeholder="자료 찾기" aria-label="자료 찾기"><button type="button" id="pvO">닫고 잠그기</button></div>
<section id="pWork" role="tabpanel" aria-labelledby="tWork"><ul class="pv-w">{work}</ul>
<details class="pv-c"><summary>비밀번호 바꾸기</summary><form id="pcF" autocomplete="off">
<div class="pv-k" role="radiogroup" aria-label="바꿀 비밀번호"><label><input type="radio" name="pcK" value="private" checked>개인방 (홍지희 자료 모음 방)</label><label><input type="radio" name="pcK" value="teacher">교사 메뉴 (메인 선생님 컴퓨터)</label></div>
<p>새 비밀번호는 이 화면 밖으로 나가지 않아요. 여덟 글자 이상으로, 생일이나 전화번호는 피해 주세요.</p>
<input class="lt-in" type="password" id="pcA" autocomplete="new-password" aria-label="새 비밀번호" placeholder="새 비밀번호"><input class="lt-in" type="password" id="pcB" autocomplete="new-password" aria-label="새 비밀번호 한 번 더" placeholder="한 번 더">
<p class="pv-err" id="pcE" role="alert"></p><button type="submit" class="lt-btn go">바꿀 코드 만들기</button>
<div id="pcR" hidden><ol><li>아래 글을 복사해 Claude에게 보내기(비밀번호가 아니라 코드예요)</li><li id="pcG"><a href="https://script.google.com/home" target="_blank" rel="noopener">구글 설정</a>의 스크립트 속성 PW 값도 새 비밀번호로 고치기</li></ol>
<textarea class="lt-in" id="pcT" readonly rows="4" aria-label="Claude에게 보낼 글"></textarea><button type="button" class="lt-btn" id="pcC">복사하기</button></div></form></details></section>
<section id="pLib" role="tabpanel" aria-labelledby="tLib"><div id="pvAll"><ul class="pv-t">{top}</ul></div>{room}<div class="pv-g">{rest}</div><p id="pvN" class="lt-msg" hidden>찾는 자료가 없어요.</p></section></div>
</main><script>{JS}</script></body></html>
'''
if __name__ == '__main__':
    print('개인 방', '다시 만듦' if shell.write('work/private/index.html', shell.wrap(PAGE, 'private')) else '바뀐 것 없음')
