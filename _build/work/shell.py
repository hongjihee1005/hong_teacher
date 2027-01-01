#!/usr/bin/env python3
"""업무 쪽 공통 틀 — 두 번째 판(2026-12-26 선생님 '수정하는 수준이 아니라 재디자인, 재구조화').

짜임: 업무 첫 화면(work/index.html)이 곧 메뉴 — 왼쪽 오늘 할 일, 오른쪽 도구 그림판(판마다 하는 일이 다르고 그 자리에서 시작).
도구 쪽은 위 막대 하나: 업무로 · 도구 이름 · 그 도구의 단계나 탭(<!--slot-->) · 다른 도구(그림판을 펼침). 도구마다 색이 다름(art.py의 C).
왼쪽에 단추를 늘어놓는 목록은 선생님이 마음에 들어 하지 않아 없앰 — 되돌리지 말 것.

    python3 _build/work/shell.py      # 빌드 없이 HTML이 원본인 쪽(반편성·예산)에 틀을 다시 넣고, 옛 주소 안내 쪽을 만듦
    from shell import wrap            # 빌드가 있는 쪽은 wrap(html, 'disease')
도구를 더하면: TOOLS·home()·art.py에, 그리고 _build/theme/apply_theme.py의 WORK와 index.html 업무 판에.
"""
import pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE)); import art
I = dict(back='<path d="M15 5l-7 7 7 7"/>', down='<path d="M6 9l6 6 6-6"/>', go='<path d="M5 12h14M13 6l6 6-6 6"/>', lock='<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')
ic = lambda n: f'<svg class="w-i" viewBox="0 0 24 24" aria-hidden="true">{I[n]}</svg>'
# (열쇠, 이름, 주소(work/ 기준), 선생님 모드에서만 보임?)
TOOLS = [('today', '오늘의 업무', 'index.html', 0), ('assign', '반편성 도우미', 'class-assign/index.html', 0), ('budget', '예산요구서 근거 찾기', 'budget/index.html', 0),
         ('disease', '감염병 코드 판별기', 'disease-code/index.html', 0), ('training', '연수 이력 계산기', 'training/index.html', 0), ('todo', 'T할일모아', 'todo/index.html', 0), ('private', '개인 방', 'private/index.html', 1)]
NAME = {k: n for k, n, *_ in TOOLS}
OLD = {'work/menu/index.html': ('../index.html', '업무'), 'work/library/index.html': ('../private/index.html#lib', '개인 자료방'),
       'work/curriculum/index.html': ('../private/index.html', '개인 업무방'), 'work/changche/index.html': ('../private/index.html', '개인 업무방')}
HIDE = 'try{if(localStorage.getItem("hj-teacher")!=="1")document.querySelectorAll(".w-t").forEach(function(e){e.hidden=true})}catch(e){}'

def bar(key, slot):
    tiles = ''.join(f'<a href="../{u}" class="w-g{" w-t" if t else ""}" style="--t:{art.C[k][1]}">{art.svg(k)}<b>{n}</b></a>' for k, n, u, t in TOOLS if k != key)
    return (f'<!--w-bar--><header class="w-bar"><a class="w-up" href="../index.html">{ic("back")}<span>업무</span></a><strong>{NAME[key]}</strong>'
            f'<div class="w-slot"><!--slot-->{slot}<!--/slot--></div>'
            f'<details class="w-sw"><summary>다른 도구{ic("down")}</summary><nav aria-label="다른 도구">{tiles}</nav></details></header>'
            '<script>(function(){var d=document.querySelector(".w-sw");' + HIDE +
            'document.addEventListener("click",function(e){if(!d.contains(e.target))d.open=false});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&d.open){d.open=false;d.firstChild.focus()}})})()</script><!--/w-bar-->')
FOOT = '<!--w-foot--><footer class="w-foot"><p>만든 사람: 초등교사 홍지희</p></footer><!--/w-foot-->'

def home():
    """업무 첫 화면의 도구 그림판 — 판마다 그 자리에서 할 수 있는 일이 다름"""
    tile = lambda k, cls, inner: f'<article class="w-tile {cls}" style="--t:{art.C[k][1]};--d:{art.C[k][0]};--td:{art.C[k][4]};--dd:{art.C[k][3]}">{inner}</article>'
    url = {k: u for k, _, u, _ in TOOLS}
    a = lambda k, t: f'<h3><a href="{url[k]}">{t}</a></h3>'
    return ('<!--w-home--><section class="w-board" aria-label="업무 도구">'
      + tile('assign', 'w-big', f'<div>{a("assign", "반편성 도우미")}<p>명단을 넣으면 반을 고르게 나누고 명렬표까지</p><span class="w-go">명단 넣기 {ic("go")}</span></div>{art.svg("assign")}')
      + tile('disease', 'ask', f'{a("disease", "감염병 코드 판별기")}<form action="disease-code/index.html"><label for="wQ">질병코드나 병명</label><div><input id="wQ" name="q" autocomplete="off" placeholder="B01.9, 수족구병"><button type="submit" aria-label="판별하기">{ic("go")}</button></div></form><p>법정감염병 등급과 신고 기한</p>')
      + tile('training', 'ring', f'{a("training", "연수 이력 계산기")}<div class="w-ring" id="wRing"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40"/><circle class="v" cx="50" cy="50" r="40" pathLength="100" stroke-dasharray="0 100"/></svg><b></b></div><p id="wTr">목표에 맞춰 더 받을 연수</p>')
      + tile('budget', 'pic', f'<div>{a("budget", "예산요구서 근거 찾기")}<p>작년 요구서에 2027 지침 근거</p></div>{art.svg("budget")}')
      + tile('private', 'pic dark w-t', f'<div>{a("private", "개인 방")}<p><a href="private/index.html">업무</a><a href="private/index.html#lib">자료</a></p></div>{art.svg("private")}')
      + tile('todo', 'w-big', f'<div>{a("todo", "T할일모아")}<p>캘린더와 여러 시트의 할 일을 모아 보는 앱</p><span class="w-go">처음 사용 안내 {ic("go")}</span></div>{art.svg("todo")}')
      + '</section><script>(function(){' + HIDE + '''
var f=function(n){return Math.round(n*10)/10},r=document.getElementById("wRing"),t=document.getElementById("wTr"),D;
try{D=JSON.parse(localStorage.getItem("hj-training-v1"))}catch(e){}
var L=D&&D.list||[],h=L.reduce(function(a,x){return a+(parseFloat(x.hours)||0)},0),S=null;try{S=JSON.parse(localStorage.getItem("hj-training-sum"))}catch(e){}
var g=S&&D&&D.goals&&D.goals[S.id]&&S.n?S:null;
if(g){r.querySelector(".v").setAttribute("stroke-dasharray",g.ok/g.n*100+" 100");r.querySelector("b").textContent=g.ok+"/"+g.n;t.textContent=g.name+(g.ok<g.n?", 조건 "+(g.n-g.ok)+"개 남음":", 조건 모두 채움")}
else if(L.length){r.querySelector(".v").setAttribute("stroke-dasharray","100 100");r.querySelector("b").textContent=L.length+"개";t.textContent="받은 연수 "+f(h)+"시간. 목표를 만들면 남은 연수가 보여요"}
else r.querySelector("b").textContent="시작";
})()</script><!--/w-home-->''')

FONT = '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">'
def head(key):
    d, b, pale, dd, db = art.C[key]
    v = f'--w-acc:{d};--w-tint:{b};--w-bg:{pale};'; k = f'--w-acc:{dd};--w-tint:{db};'
    return (f'<!--w-css-->{FONT}<style id="w-css">{(HERE / "shell.css").read_text(encoding="utf-8")}:root{{{v}}}@media (prefers-color-scheme:dark){{:root:not([data-theme="light"]){{{k}--w-bg:#15171B}}}}:root[data-theme="dark"]{{{k}--w-bg:#15171B}}</style><!--/w-css-->')
def wrap(s, key):
    """html에 틀을 넣음(이미 있으면 새것으로 — 여러 번 해도 같음). 쪽의 <!--slot-->…<!--/slot-->은 위 막대 가운데로 옮김"""
    m = re.search(r'<!--slot-->(.*?)<!--/slot-->', s, re.S); slot = m[1] if m else ''
    if m and '<!--w-bar-->' not in s: s = s[:m.start()] + s[m.end():]
    s = re.sub(r'<!--w-(css|rail|bar|foot)-->.*?<!--/w-\1-->', '', s, flags=re.S)
    i = s.index('<style'); s = s[:i] + head(key) + s[i:]
    m = re.search(r'<body([^>]*)>', s); a = m[1]
    if 'w-body' not in a: a = a.replace('class="', 'class="w-body ') if 'class="' in a else a + ' class="w-body"'
    s = s[:m.start()] + f'<body{a}>' + bar(key, slot) + s[m.end():]
    j = s.rindex('</main>') + 7
    return s[:j] + FOOT + s[j:]
def base(): return (HERE / 'base.css').read_text(encoding='utf-8')
def write(rel, s):
    """로고 조각까지 넣어 저장. 바뀐 것이 없으면 그대로"""
    p = ROOT / rel; p.parent.mkdir(parents=True, exist_ok=True)
    bare = lambda t: re.sub(r'<!--hj-(logo|keep|crn)-->.*?<!--/hj-\1-->', '', t, flags=re.S)
    if p.exists() and bare(p.read_text(encoding='utf-8')) == bare(s): return False
    p.write_text(s, encoding='utf-8')
    sys.path.insert(0, str(ROOT / '_build/logo')); import logo; logo.apply(p); return True
def moved(rel, to, n):
    return write(rel, f'<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url={to}"><title>{n}</title><script>location.replace("{to}")</script></head><body><p><a href="{to}">{n}, 새 자리로 열기</a></p></body></html>\n')

if __name__ == '__main__':
    n = 0
    for rel, key in (('work/class-assign/index.html', 'assign'), ('work/budget/index.html', 'budget')):
        n += write(rel, wrap((ROOT / rel).read_text(encoding='utf-8'), key))
    for rel, (to, nm) in OLD.items(): n += moved(rel, to, nm)
    print(f'업무 공통 틀 {n}쪽 바뀜')
