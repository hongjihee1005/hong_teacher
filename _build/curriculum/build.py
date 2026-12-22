"""업무 › 교육과정 길잡이(work/curriculum/index.html) — 비밀번호 없이 아티팩트로 바로 가는 쪽. (2026-12-22 선생님 요청)
예전 비밀번호 잠금 판(_build/lock/lock_curriculum.py)을 대신한다. 두 아티팩트는 claude.ai에서 '만든 사람만' 볼 수 있어
다른 사람이 링크를 눌러도 열리지 않는다. 사용: python3 _build/curriculum/build.py
공통 덮개를 입히지 않는다(apply_content_theme.py의 target()이 work/curriculum/을 뺌).
만든 사람 기기에서만(2026-12-22): 주소 끝 #owner-on으로 한 번 연 기기(localStorage hj-owner)에서만 열리고, 다른 기기에서는 업무 쪽으로 넘어감. #owner-off로 끔."""
import html, importlib.util
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'curriculum' / 'index.html'
GUIDE = 'https://claude.ai/artifact/2B7YspixuVmBeeJja98bJo'    # 교육과정 길잡이
DEPLOY = 'https://claude.ai/artifact/Vztjsy29eoqm4YLoepk1bQ'   # 구글 앱스 스크립트 설치·배포 안내

# 모양(CSS·UNIFY)은 예전 잠금 판에서 그대로 빌려 씀 — 그 파일의 앞부분(암호화 전)만 읽음
src = (ROOT / '_build/lock/lock_curriculum.py').read_text(encoding='utf-8')
def grab(name):
    i = src.index(name + " = '''") + len(name) + 6
    return src[i:src.index("'''", i)]
CSS, UNIFY = grab('CSS'), grab('UNIFY')
q = lambda s: html.escape(s, quote=True)

PAGE = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
<script>(function(){{try{{var h=location.hash;if(h==='#owner-on'){{localStorage.setItem('hj-owner','1');history.replaceState(null,'',location.pathname)}}else if(h==='#owner-off')localStorage.removeItem('hj-owner');if(localStorage.getItem('hj-owner')==='1')return}}catch(e){{}}document.documentElement.style.display='none';location.replace('../index.html')}})()</script>
<title>교육과정 길잡이 · 업무</title>
<style>{CSS}
.go{{display:flex;flex-direction:column;gap:4px;padding:20px 22px;border-radius:18px;background:var(--acc);color:#fff;text-decoration:none;margin-top:14px}}
.go b{{font-size:1.15em}}.go small{{opacity:.9;font-size:.8em}}
.go.sub{{background:var(--bg);color:var(--ink);border:3px solid var(--line)}}
</style>{UNIFY}</head><body><main>
<a class="back" href="../index.html">← 업무</a>
<div class="box">
<h1>🧭 교육과정 길잡이</h1>
<p class="soft">교육과정 담당 업무용 프로그램입니다. 누르면 새 창으로 열려요.</p>
<a class="go" href="{q(GUIDE)}" target="_blank" rel="noopener"><b>교육과정 길잡이 열기</b><small>claude.ai 계정으로 로그인한 상태에서 열려요</small></a>
<a class="go sub" href="{q(DEPLOY)}" target="_blank" rel="noopener"><b>설치·배포 안내 보기</b><small>구글 Apps Script 버전 배포 방법</small></a>
</div>
<footer><p>만든 사람: 초등교사 홍지희</p></footer>
</main></body></html>
'''
OUT.write_text(PAGE, encoding='utf-8')
print('만듦:', OUT.relative_to(ROOT))
