"""업무 › 창체 자료 만들기(work/changche/index.html) — 비밀번호 없이 아티팩트로 바로 가는 쪽. (2026-12-22 선생님 요청)
예전 비밀번호 잠금 판(_build/lock/lock_changche.py)을 대신한다. '창체 자료실' 아티팩트는 claude.ai에서 '만든 사람만'
볼 수 있고, 그 안의 '만들기' 탭도 만든 사람에게만 보인다. 사용: python3 _build/changche_work/build.py
공통 덮개를 입히지 않는다(apply_content_theme.py의 target()이 work/changche/을 뺌).
개인 업무방 안(2026-12-22): 개인 업무방 비밀번호로 연 탭·기기에서만 열리고, 아니면 개인 업무방(비밀번호 칸)으로 넘어감."""
import html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'work' / 'changche' / 'index.html'
MAKER = 'https://claude.ai/artifact/3Y5qeKjsKip3TkCZqZzf4m'   # 창체 자료실(만들기 탭은 만든 사람만)

src = (ROOT / '_build/lock/lock_changche.py').read_text(encoding='utf-8')
def grab(name):
    i = src.index(name + " = '''") + len(name) + 6
    return src[i:src.index("'''", i)]
CSS, UNIFY = grab('CSS'), grab('UNIFY')
import sys; sys.path.insert(0, str(ROOT / '_build/private'))
from build import guard  # 개인 업무방 문(_build/private/build.py)
GUARD = guard()
q = lambda s: html.escape(s, quote=True)

PAGE = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex">
{GUARD}
<title>창체 자료 만들기 · 업무</title>
<style>{CSS}
.go{{display:flex;flex-direction:column;gap:4px;padding:20px 22px;border-radius:18px;background:var(--acc);color:#fff;text-decoration:none;margin-top:14px}}
.go b{{font-size:1.15em}}.go small{{opacity:.9;font-size:.8em}}
.go.sub{{background:var(--bg);color:var(--ink);border:3px solid var(--line)}}
</style>{UNIFY}</head><body><main>
<a class="back" href="../private/index.html">← 개인 업무방</a>
<div class="box">
<h1>📗 창체 자료 만들기</h1>
<p class="soft">창체(범교과) 자료를 만들고, 초안을 검토해 자료실에 올리는 편집 화면입니다. 누르면 새 창으로 열려요.</p>
<a class="go" href="{q(MAKER)}" target="_blank" rel="noopener"><b>창체 자료실 (편집) 열기</b><small>claude.ai 계정으로 로그인한 상태에서 열려요 · 만든 사람만 볼 수 있어요</small></a>
<a class="go sub" href="../../project/changche/index.html" target="_blank" rel="noopener"><b>공개 창체 자료실 보기</b><small>다른 선생님들이 로그인 없이 보는 곳</small></a>
</div>
<footer><p>만든 사람: 초등교사 홍지희</p></footer>
</main></body></html>
'''
OUT.write_text(PAGE, encoding='utf-8')
print('만듦:', OUT.relative_to(ROOT))
