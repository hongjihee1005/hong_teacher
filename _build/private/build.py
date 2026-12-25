"""업무 › 개인 업무방(work/private/index.html) — 비밀번호 하나로 여는 선생님 혼자 쓰는 방. (2026-12-22 선생님 요청)
안에 교육과정 길잡이·창체 자료 만들기 같은 개인 업무 링크를 모은다. 넣고 싶은 것은 아래 ROOMS에 한 줄 더하고 다시 빌드.
비밀번호 글자는 저장소에 적지 않는다 — SHA-256('hj-private:'+비밀번호) 값만 H에 둔다.
잊으면: 새 비밀번호로 H를 바꾸고 이 스크립트와 _build/curriculum·_build/changche_work의 build.py를 다시 돌린다(예전 '기억하기'는 저절로 풀림).
열림 표시: 이 탭은 sessionStorage, '이 기기에서 기억하기'면 localStorage — 둘 다 키 hj-private에 H를 적음.
내용을 암호화하지 않는 '잠긴 문'이다(정적 사이트라 소스를 보면 링크 주소가 보임). 링크가 알려져도 괜찮은 것만 넣을 것.
공통 덮개를 입히지 않는다(apply_content_theme.py의 target()이 work/private/을 뺌). 사용: python3 _build/private/build.py"""
import html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'private' / 'index.html'
H = '5da72089ee5216356067c64fd9354a49b90486ee915861f1074c5dc48c007853'
KEY = 'hj-private'
# (아이콘, 이름, 설명, 주소(이 쪽 기준), 새 창?)
ROOMS = [
    ('🧭', '교육과정 길잡이', '교육과정 담당 업무 · 설치·배포 안내', '../curriculum/index.html', False),
    ('📗', '창체 자료 만들기', '창체 자료 만들기·검토·올리기', '../changche/index.html', False),
    # 비공개 아티팩트(만든 사람만 열림) — 점수·기록은 저장소에 넣지 않고 링크만 (2026-12-22 선생님 요청)
    ('📊', '내 승진점수 계산', '내 기록으로 보는 승진점수 · 나만 열 수 있는 링크', 'https://claude.ai/artifact/6fdBGvMmETG9j3NM5K7c9F', True),
    ('🧮', '초등 승진점수 계산기', '경력·가산점을 직접 넣어 계산', 'https://claude.ai/artifact/6yq8TmTGXYn3oRTYxzBnE3', True),
    # 사이트 관리 — 교사 메뉴 비밀번호를 잊었을 때(2026-12-24 선생님 요청). 열면 '교사 메뉴 켜기' 창이 저절로 뜨고 '비밀번호 찾기 (만든 사람 전용)' 단추가 보임
    ('🔑', '교사 메뉴 비밀번호 찾기', '사이트 교사 메뉴 비밀번호를 내 메일함으로 받기 · 만든 사람 전용', '../../index.html#pwfind', False),
]

# 다른 쪽(교육과정 길잡이 등) 머리에 넣는 문 — 열림 표시가 없으면 개인 업무방으로 보냄
def guard(back='../private/index.html'):
    return ("<script>(function(){try{var H='" + H + "',k='" + KEY + "';"
            "if(sessionStorage.getItem(k)===H||localStorage.getItem(k)===H)return}catch(e){}"
            "document.documentElement.style.display='none';location.replace('" + back + "')})()</script>")

src = (ROOT / '_build/lock/lock_curriculum.py').read_text(encoding='utf-8')
def grab(name):
    i = src.index(name + " = '''") + len(name) + 6
    return src[i:src.index("'''", i)]
CSS, UNIFY = grab('CSS'), grab('UNIFY')
q = lambda s: html.escape(s, quote=True)

NEW = ' target="_blank" rel="noopener"'
cards = ''.join(
    f'<a class="go{" sub" if i else ""}" href="{q(u)}"{NEW if nw else ""}>'
    f'<b>{ic} {q(nm)}</b><small>{q(ds)}</small></a>' for i, (ic, nm, ds, u, nw) in enumerate(ROOMS))

PAGE = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
<title>개인 업무방 · 업무</title>
<style>{CSS}
.go{{display:flex;flex-direction:column;gap:4px;padding:20px 22px;border-radius:18px;background:var(--acc);color:#fff;text-decoration:none;margin-top:14px}}
.go b{{font-size:1.15em}}.go small{{opacity:.9;font-size:.8em}}
.go.sub{{background:var(--bg);color:var(--ink);border:3px solid var(--line)}}
.pv-f{{display:flex;flex-direction:column;gap:14px;margin-top:18px}}
.pv-f input[type=password]{{flex:none;width:100%;box-sizing:border-box;height:52px;font:inherit;font-size:1.05em;padding:0 16px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);letter-spacing:.25em}}
.pv-f input[type=password]:focus{{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)}}
.pv-f input[type=password]::placeholder{{letter-spacing:normal;opacity:.6}}
.pv-row{{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}}
.pv-f label{{display:inline-flex;gap:8px;align-items:center;font-size:.9em;cursor:pointer}}
.pv-f label input[type=checkbox]{{flex:none;width:18px;height:18px;margin:0;padding:0;accent-color:var(--acc)}}
.pv-f button.pv-go{{flex:none;height:50px;font:inherit;font-weight:700;padding:0 18px;border-radius:12px;border:0;background:var(--acc);color:#fff;cursor:pointer}}
.pv-f button.pv-hint{{flex:none;font:inherit;font-size:.85em!important;font-weight:500;background:none;border:0;border-radius:0;padding:2px 0;color:var(--ink);opacity:.7;text-decoration:underline;text-underline-offset:3px;cursor:pointer}}
.pv-f button.pv-hint:hover{{opacity:1}}
.pv-hintt{{margin:0;padding:10px 14px;border-radius:10px;background:var(--bg);border:1px solid var(--line);font-size:.92em}}
.pv-out{{font:inherit;font-size:.85em!important;background:none;color:var(--ink);border:0;padding:4px 0;margin-top:22px;opacity:.7;text-decoration:underline;text-underline-offset:3px;cursor:pointer}}
main .back{{border-radius:10px!important}}
.pv-err{{color:#C0392B;min-height:1.3em;margin:0;font-size:.9em}}
.pv-err:empty{{display:none}}
[hidden]{{display:none!important}}
</style>{UNIFY}</head><body><main>
<a class="back" href="../index.html">← 업무</a>
<div class="box">
<h1>🔐 개인 업무방</h1>
<section id="pvLock">
<p class="soft">선생님 혼자 쓰는 업무 메뉴를 모아 둔 곳이에요. 비밀번호를 넣어 주세요.</p>
<form class="pv-f" id="pvF" autocomplete="off">
<input type="password" id="pvP" inputmode="numeric" aria-label="비밀번호" placeholder="비밀번호" autofocus>
<div class="pv-row"><label><input type="checkbox" id="pvR"> 이 기기에서 기억하기</label>
<button type="button" class="pv-hint" id="pvH" aria-expanded="false">비밀번호 힌트</button></div>
<button type="submit" class="pv-go">열기</button>
<p class="pv-hintt" id="pvHT" hidden>힌트: 생일</p>
<p class="pv-err" id="pvE" role="alert"></p>
</form>
</section>
<section id="pvRoom" hidden>
<p class="soft">누르면 열려요. 넣고 싶은 업무가 생기면 Claude에게 '개인 업무방에 ○○ 넣어 줘'라고 하세요.</p>
{cards}
<button class="pv-out" type="button" id="pvO">닫고 잠그기</button>
</section>
</div>
<footer><p>만든 사람: 초등교사 홍지희</p></footer>
</main>
<script>(function(){{
var H='{H}',K='{KEY}',$=function(i){{return document.getElementById(i)}};
function ok(){{try{{return sessionStorage.getItem(K)===H||localStorage.getItem(K)===H}}catch(e){{return false}}}}
function show(o){{$('pvLock').hidden=o;$('pvRoom').hidden=!o;if(!o)setTimeout(function(){{$('pvP').focus()}},0)}}
async function sha(s){{var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(function(x){{return x.toString(16).padStart(2,'0')}}).join('')}}
$('pvF').addEventListener('submit',async function(e){{e.preventDefault();var h=await sha('hj-private:'+$('pvP').value.trim());
 if(h!==H){{$('pvE').textContent='비밀번호가 맞지 않아요.';$('pvP').select();return}}
 try{{sessionStorage.setItem(K,H);if($('pvR').checked)localStorage.setItem(K,H)}}catch(e){{}}$('pvP').value='';$('pvE').textContent='';show(true)}});
$('pvH').addEventListener('click',function(){{var t=$('pvHT'),o=t.hidden;t.hidden=!o;this.setAttribute('aria-expanded',o?'true':'false')}});
$('pvO').addEventListener('click',function(){{try{{sessionStorage.removeItem(K);localStorage.removeItem(K)}}catch(e){{}}show(false)}});
try{{localStorage.removeItem('hj-owner')}}catch(e){{}}
show(ok());
}})()</script>
</body></html>
'''
if __name__ == '__main__':
    OUT.write_text(PAGE, encoding='utf-8')
    print('만듦:', OUT.relative_to(ROOT))
