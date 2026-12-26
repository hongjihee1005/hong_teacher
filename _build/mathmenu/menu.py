#!/usr/bin/env python3
"""수학게임 메뉴(project/math/index.html) — 2026-12-26 재디자인 '보드게임 판'.

    python3 _build/mathmenu/menu.py && python3 _build/theme/apply_theme.py project/math/index.html

방 서른둘이 판 둘레의 칸이고 가운데가 카드 놓는 곳: 칸을 누르면 그 방 카드(그림·쓰임·안의 메뉴)가 펼쳐지고, 학년을 고르면 맞지 않는 칸이 흐려짐(눌리기는 함).
고른 학년은 첫 화면과 같은 hj-grade, 연 카드는 주소 끝 #방이름(뒤로 가면 닫히고, 방에서 돌아오면 그대로 열려 있음). 주사위는 학년에 맞는 방 하나를 뽑아 말이 걸어감.
그림 art3d/img(objs.js → shoot.js → pack.py), 교구실·일일수학·차근차근은 common/img의 것.
원래 카드 묶음은 화면에서만 숨김(펼침 메뉴·찾기·따로 사이트 export.py·개인 자료방이 읽음 — 지우지 말 것). 방을 더하면 원래 카드와 GROUPS 둘 다에 넣고 칸 수(32)에 맞게 COLS·ROWS도 볼 것.
<!--mb--> 사이는 직접 고치지 말 것."""
import base64, io, pathlib, posixpath, re, sys
HERE = pathlib.Path(__file__).resolve().parent; ROOT = HERE.parents[1]; OUT = ROOT / 'project/math/index.html'
sys.path.insert(0, str(ROOT / '_build/theme')); import apply_theme as AT
# (묶음 이름, 칸 색, [(폴더, 한 줄)]) — 왼쪽 위에서 시계 방향으로 놓임
GROUPS = [
 ('수업 화면', '#D9443B', [('mathtools', '화면에 띄워 함께 만져 보는 교구'), ('steps', '그림과 목소리로 천천히 배우기'), ('classgraph', '우리 반 설문을 그래프로'), ('quizshow', '모둠끼리 점수를 겨루는 퀴즈')]),
 ('혼자 연습', '#E58A1F', [('daily', '날마다 계산 열 문제'), ('mathgame', '단원을 고르고 게임으로 연습'), ('estimate', '재지 않고 어림해 별 모으기'), ('lifemath', '장보기, 용돈, 요리, 시간')]),
 ('함께 겨루기', '#7B55C7', [('escape', '단서를 모아 수학 자물쇠 풀기'), ('mathplay', '인쇄해서 모둠과 하는 놀이'), ('mathboard', '컴퓨터나 친구와 한 판'), ('board', '오목, 바둑, 사목, 오셀로, 장기')]),
 ('생각하고 탐구', '#1F8A63', [('creative', '답을 찾을 때까지 생각하는 퍼즐'), ('thinking', '생각 열쇠를 하나씩 얻는 문제'), ('magic', '해 보고 비밀 밝혀내기'), ('mathart', '대칭과 각도로 그리는 그림'), ('coding', '거북이에게 명령해 도형 그리기')]),
 ('3D 모험', '#2B72C4', [('ocean', '문제를 풀어 바다 친구 데려오기'), ('race', '정답이 적힌 문으로 달리기'), ('mine', '깊이 내려갈수록 비싼 보물'), ('shop', '주인이 되어 셈하고 거슬러 주기'), ('cannon', '각도와 거리를 재어 쏘기'), ('builder', '위, 앞, 옆 모양대로 쌓기'), ('tower', '빈칸에 맞는 수 블록 쌓기'), ('robot', '명령 블록으로 상자 나르기'), ('switch', '알맞은 역으로 열차 보내기'), ('gear', '톱니바퀴를 맞물려 돌리기'), ('cake', '칼을 그어 똑같이 나누기'), ('fold', '전개도를 접어 상자 만들기'), ('capsule', '뽑은 기록으로 속 알아맞히기')]),
 ('읽을거리', '#B0517F', [('mathpeople', '수학자 열세 명의 삶과 발견'), ('mathdict', '그림으로 찾아보는 수학 낱말')])]
SHOW = {'나만의 바다': '나만의 바다', '마을 가게 놀이': '가게 놀이', '연산 자동차 경주': '자동차 경주', '수 블록 탑 쌓기': '블록 탑 쌓기', '똑같이 케이크 가게': '케이크 가게', '뽑기 기계 연구소': '뽑기 연구소', '차근차근 시리즈': '차근차근', '그림 수학 사전': '수학 사전'}   # 칸에 적는 짧은 이름(카드에는 온 이름)
IMG = {'graph': 'classgraph', 'quiz': 'quizshow', 'people': 'mathpeople'}; IMG = {v: k for k, v in IMG.items()}
OLD = {'mathtools': 'tools', 'daily': 'daily', 'steps': 'steps'}
FONT = ROOT / '_build/play3d/fonts/su-h.woff2'

def uri(k):
    f = ROOT / f'common/img/{OLD[k]}.webp' if k in OLD else HERE / f'art3d/img/{IMG.get(k, k)}.webp'
    return 'data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode()
def font(text):
    from fontTools import subset
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern']; o.head_modified = False; f = subset.load_font(str(FONT), o); f.recalcTimestamp = False
    s = subset.Subsetter(o); s.populate(text=''.join(sorted(set(text)))); s.subset(f); b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return base64.b64encode(b.getvalue()).decode()

def ring(c, r):
    """칸 차례 → (가로, 세로): 왼쪽 위에서 시계 방향"""
    return [(x, 1) for x in range(1, c + 1)] + [(c, y) for y in range(2, r + 1)] + [(x, r) for x in range(c - 1, 0, -1)] + [(1, y) for y in range(r - 1, 1, -1)]
WIDE, TALL = ring(11, 7), ring(7, 11)

def heads(R, c, r, G):
    """묶음 이름을 적을 칸: 판의 한 변에서 같은 묶음이 이어지는 곳의 맨 왼쪽(위아래 변)·맨 위(옆 변)"""
    out = set(); at = {p: g for p, g in zip(R, G)}
    for y in (1, r): out |= {(x, y) for x in range(1, c + 1) if x == 1 or at[x - 1, y] != at[x, y]}
    for x in (1, c): out |= {(x, y) for y in range(2, r) if y == 2 or at[x, y - 1] != at[x, y]}
    return {p for p in out if not (p[1] == r and p[0] == c and at[p] == at[c, r - 1])}

def cards(s):
    """원래 카드: 폴더 → (주소, 이름, 학년 글, 쓰임 글)"""
    d = {}
    for m in re.finditer(r'<a class="card room[^"]*"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', s, re.S):
        nm = AT.clean(re.search(r'class="nm">(.*?)</span>', m[2], re.S)[1]); mt = re.search(r'class="hj-mt">(.*?)</span>', m[2])[1]
        a = [x.strip() for x in mt.split(' · ')]; d[m[1].split('/')[-2]] = (m[1], re.sub(r' 3D$', '', nm), a[0], ', '.join(a[1:]).replace('·', ', '))
    return d
def span(t):
    m = re.search(r'(\d)(?:~(\d))?학년', t); return (int(m[1]), int(m[2] or m[1])) if m else (1, 6)
def subs(k, href):
    """카드 안 메뉴: [(제목, [(주소, 이름)])]"""
    f = (OUT.parent / href).resolve(); base = href[:-len('index.html')]; norm = lambda h: posixpath.normpath(base + h)
    if k == 'escape':
        out = []
        for g, blk in re.findall(r'<h2 class="sec-h">(\d학년|역사 방탈출)</h2>(.*?)(?=<h2|<footer)', f.read_text(encoding='utf-8'), re.S):
            L = [(norm(m[1]), re.sub(r' 탈출$', '', AT.clean(re.search(r'class="nm">(.*?)</span>', m[2], re.S)[1]))) for m in re.finditer(r'<a class="card room[^"]*"[^>]*href="([^"]+)"[^>]*>(.*?)</a>', blk, re.S)]
            out.append((g.replace('역사 방탈출', '역사'), L))
        assert len(out) == 7, out
        return out
    L = [(norm(c['href']), re.sub(r'^\d+학년 일일수학$', lambda m: m[0][:3], c['label']).replace(' · ', ' ').replace('·', ', ').replace('차근차근 ', '')) for c in AT.children(f) if not c['wait']]
    if k == 'quizshow':
        o = {}
        for h, n in L: g, _, t = n.partition('학년 '); o.setdefault(g + '학년' if t else '직접', []).append((h, t or '우리 반 퀴즈 만들기'))
        return list(o.items())
    return [('', L)] if L else []

CSS = '''
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb){max-width:none!important;width:auto!important;padding:14px clamp(10px,1.6vw,28px) 26px!important}
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb)>*:not(#mb):not(footer):not(.hj-hero){display:none!important}
html:not(#z1):not(#z2):not(#z3) body main:has(>#mb)>.hj-hero{position:absolute!important;width:1px!important;height:1px!important;min-height:0!important;padding:0!important;margin:0!important;overflow:hidden!important;clip-path:inset(50%)}
&{--in:#1D6B58;--cr:#FFF9EA;--ik:#2A2A33;--h:clamp(86px,calc((100dvh - 164px)/7),140px);position:relative;box-sizing:border-box;max-width:1720px;margin:0 auto;display:grid;grid-template-columns:repeat(11,minmax(0,1fr));grid-auto-rows:var(--h);gap:5px;padding:13px;border-radius:22px;background:#164F42;box-shadow:0 1px 0 #2E8A72 inset,0 10px 0 -1px #0D382E,0 26px 30px -14px rgba(10,30,25,.55);color:var(--ik)}
& *{box-sizing:border-box}
& .q{grid-column:var(--a);grid-row:var(--b);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-width:0;border-radius:9px;background:var(--cr);color:var(--ik);text-decoration:none;overflow:hidden;padding:0 3px 7px;transition:transform .14s,opacity .2s,box-shadow .14s}
& .q i{position:absolute;inset:0 0 auto;height:20px;background:var(--c);font-style:normal;font-size:13.5px;line-height:20px;font-weight:700;color:#fff;text-align:center;letter-spacing:-.01em;white-space:nowrap}
& .q i span{display:none}& .q i .w{display:inline}
& .q img{flex:1 1 0;min-height:0;width:100%;margin-top:23px;object-fit:contain;object-position:50% 100%;transition:transform .18s}
& .q b{display:block;max-width:100%;margin-top:3px;font-size:clamp(14px,1.12vw,18px);line-height:1.2;font-weight:700;letter-spacing:-.045em;white-space:nowrap;text-align:center}
& .q:hover{transform:translateY(-4px);box-shadow:0 9px 12px -4px rgba(0,0,0,.45);z-index:2}
& .q:hover img{transform:scale(1.07)}
& .q.on{box-shadow:0 0 0 4px #FFD24A;z-index:3}
& .q.no{opacity:.3}& .q.no:hover{opacity:1}
& :is(a,button):focus-visible{outline:3px solid #FFD24A;outline-offset:2px}
& .mid{grid-column:2/11;grid-row:2/7;position:relative;border-radius:12px;background:var(--in) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='220' fill='none' stroke='%23fff' stroke-opacity='.055' stroke-width='11' stroke-linecap='round'%3E%3Cpath d='M42 32v44M20 54h44M180 40l31 31M211 40l-31 31M96 150h46M236 160h48'/%3E%3Cg fill='%23fff' fill-opacity='.055' stroke='none'%3E%3Ccircle cx='260' cy='141' r='7'/%3E%3Ccircle cx='260' cy='179' r='7'/%3E%3C/g%3E%3C/svg%3E") 50% 50%;color:#fff;overflow:hidden;display:grid}
& .home{display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:center;align-items:end;gap:clamp(12px,3.4vh,34px) 24px;padding:0 clamp(24px,4.4vw,76px)}
& .home p{margin:0;font:400 clamp(64px,10.4vw,186px)/1 mbF,sans-serif;letter-spacing:-.045em;color:#FFE9B8;white-space:nowrap}
& .dice{display:grid;justify-items:center;gap:2px;padding:8px 14px 10px;border:0;border-radius:14px;background:none;color:#fff;font-family:inherit;font-weight:700;font-size:clamp(17px,1.4vw,22px)!important;line-height:1.3;cursor:pointer;transition:background .15s}
& .dice span{font-size:inherit!important;font-weight:700}& .dice img{width:clamp(130px,16.5vw,290px);height:auto;transition:transform .25s}
& .dice:hover{background:rgba(255,255,255,.1)}& .dice:hover img{transform:rotate(-7deg) translateY(-4px)}& .dice.roll img{animation:mbR .5s linear infinite}
@keyframes mbR{25%{transform:rotate(-16deg) translateY(-14px)}75%{transform:rotate(15deg) translateY(-6px)}}
& .gr{grid-column:1/-1;display:grid;grid-template-columns:repeat(7,1fr);border-radius:12px;background:#145143}
& .gr button{min-height:clamp(46px,6.4vh,60px);border:0;border-radius:12px;background:none;color:#DDEFE7;font-family:inherit;font-weight:700;font-size:clamp(17px,1.4vw,21px);cursor:pointer;white-space:nowrap}
& .gr button:hover{color:#fff;background:rgba(255,255,255,.08)}
& .gr button[aria-pressed=true]{background:#FFD24A;color:#33260A}
&.open .mid{place-items:center;padding:18px}
& .d{display:none;position:relative;min-height:0;max-width:min(860px,100%);max-height:100%;border-radius:18px;background:var(--cr);color:var(--ik);grid-template-columns:clamp(150px,13vw,220px) minmax(0,auto);align-items:center;padding:clamp(20px,3.4vh,34px) clamp(22px,2.4vw,40px);gap:clamp(18px,2.2vw,36px);overflow:auto}
&.open .home{display:none}& .d.on{display:grid;animation:mbC .24s ease-out}
@keyframes mbC{from{transform:translateY(16px) rotate(-.6deg);opacity:.2}}
& .d .pic{display:grid;place-items:center}
& .d .pic img{width:100%;height:auto;max-height:100%;object-fit:contain}
& .d .tx{padding:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:clamp(8px,1.5vh,14px);min-width:0}
& .d h2{margin:0;padding:0 52px 0 0;font:400 clamp(34px,3.5vw,56px)/1.15 mbF,sans-serif!important;letter-spacing:-.04em!important;color:var(--c2);display:block}
& .d h2::before,& .d h2::after{content:none}
& .d p{margin:0;font-size:clamp(17px,1.35vw,21px);line-height:1.5;color:var(--ik)}& .d p.m{font-weight:700;color:var(--c2)}
& .go{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 30px;border-radius:12px;background:var(--c2);color:#fff;font-size:clamp(18px,1.35vw,21px);font-weight:700;text-decoration:none;margin-top:4px}
& .go:hover{filter:brightness(1.12)}
& .li{display:flex;flex-wrap:wrap;gap:0 clamp(14px,1.4vw,24px);width:100%;border-top:1px solid #DCD2BB;padding-top:6px}
& .li a{display:inline-flex;align-items:center;min-height:44px;padding:0 2px;color:var(--ik);font-size:clamp(16px,1.2vw,18.5px);font-weight:600;text-decoration:none;white-space:nowrap;border-bottom:2px solid transparent}
& .li a:hover{color:var(--c2);border-color:var(--c2)}& .li a.me{color:var(--c2);font-weight:800;border-color:var(--c2)}
& .li.many{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:0 12px}& .li.many a{min-height:36px;font-size:clamp(15.5px,1.1vw,17px)}
& .co{display:grid;grid-template-columns:repeat(var(--n),auto);gap:0 clamp(10px,1.3vw,24px);width:100%;justify-content:space-between;border-top:1px solid #DCD2BB;padding-top:8px}
& .co div{display:grid;align-content:start}& .co u{text-decoration:none;font-weight:800;font-size:16px;color:var(--c2);line-height:1.7}
& .co a{display:flex;align-items:center;min-height:32px;color:var(--ik);font-size:clamp(14.5px,1.02vw,16.5px);letter-spacing:-.03em;font-weight:600;text-decoration:none;white-space:nowrap}& #d-escape .tx{gap:7px;padding-top:14px;padding-bottom:14px}& .co a:hover{color:var(--c2);text-decoration:underline;text-underline-offset:4px}
& .co div.me{background:color-mix(in srgb,var(--c) 15%,var(--cr));border-radius:8px;box-shadow:0 0 0 7px color-mix(in srgb,var(--c) 15%,var(--cr))}
& #d-escape,& #d-creative{max-width:100%;grid-template-columns:minmax(0,1fr)}& #d-escape .pic,& #d-creative .pic{display:none}& #d-creative .li.many{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));width:min(880px,68vw)}
& .x{position:absolute;top:12px;right:12px;z-index:2;width:46px;height:46px;border:0;border-radius:50%;background:none;color:var(--ik);cursor:pointer;display:none;place-items:center}&.open .x{display:grid;color:#fff}& .x:hover{background:rgba(255,255,255,.14)}
& .pawn{position:absolute;left:0;top:0;width:58px;height:auto;pointer-events:none;z-index:5;transform:translate(-200px,0);opacity:0;filter:drop-shadow(0 6px 4px rgba(0,0,0,.3))}
@media (max-width:1179px) and (min-width:700px){& #d-creative .li.many{width:auto;min-width:46vw}& .q i .w{display:none}& .q i .t{display:inline}&{grid-template-columns:repeat(7,minmax(0,1fr));--h:clamp(84px,calc((100dvh - 150px)/11),118px)}& .q{grid-column:var(--e);grid-row:var(--f)}& .mid{grid-column:2/7;grid-row:2/11}& .q b{font-size:14.5px}
 & .home{grid-template-columns:minmax(0,1fr);justify-items:center;padding:0 24px}& .home p{font-size:clamp(76px,13vw,120px)}& .gr{grid-template-columns:repeat(3,1fr);width:100%}& .gr button:first-child{grid-column:1/-1}
 & .d,& #d-escape,& #d-quizshow{grid-template-columns:minmax(0,1fr);align-content:start}& .d .pic{min-height:0;height:230px}& .d .pic img{height:210px;width:auto}& .d .tx{padding:20px 24px}& .co{grid-template-columns:repeat(4,auto);gap:12px 14px}& #d-escape .pic,& #d-quizshow .pic{height:120px}& #d-escape .pic img,& #d-quizshow .pic img{height:108px}}
@media (max-width:699px){&.open .x{color:var(--ik)}& #d-creative .li.many{width:auto}&{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));--h:112px;padding:9px;gap:5px;border-radius:16px}& .q i .w{display:none}& .q i .s{display:inline}& .q{grid-column:auto;grid-row:auto}& .q b{font-size:14.5px}& .q i{font-size:13px}
 & .mid{grid-column:1/-1;grid-row:span 2;order:-1;position:static}& #d-escape,& #d-quizshow{grid-template-columns:minmax(0,1fr)}& .home{grid-template-columns:minmax(0,1fr) auto;padding:0 14px;gap:14px 4px}& .home p{font-size:clamp(42px,13vw,72px)}& .dice{padding:4px;font-size:15px!important;white-space:nowrap}& .dice span{font-size:inherit!important;font-weight:700}& .dice img{width:104px}
 & .gr{grid-template-columns:repeat(4,1fr)}& .gr button{font-size:16px;min-height:44px}
 &.open .home{display:grid}& .d.on{position:fixed;left:0;right:0;bottom:0;top:auto;z-index:90;max-height:82dvh;border-radius:18px 18px 0 0;grid-template-columns:minmax(0,1fr);align-content:start;box-shadow:0 0 0 100vmax rgba(8,24,20,.6);padding-bottom:12px}
 & .d .pic{min-height:0;height:128px}& .d .pic img{height:116px;width:auto}& .d .tx{padding:16px 20px;justify-content:flex-start}& .d h2{font-size:32px}& .co{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 14px}& .co a{min-height:40px;font-size:15.5px;white-space:normal;word-break:keep-all;line-height:1.25}& .li.many a{min-height:42px}
 &.open .x{position:fixed;z-index:91;top:auto;bottom:calc(var(--sh,60dvh) - 54px);right:8px}& .pawn{width:44px}}
@media (prefers-reduced-motion:reduce){& *{animation:none!important;transition:none!important}}
'''
JS = '''
(function(){var B=document.getElementById('mb'),$=function(s){return Array.prototype.slice.call(B.querySelectorAll(s))},Q=$('.q'),pw=B.querySelector('.pawn'),x=B.querySelector('.x'),g=0,now=null,at=-1,busy=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(e){return !g||(+e.dataset.a<=g&&g<=+e.dataset.z)}
function grade(n,save){g=n;$('.gr button').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.g===n))});Q.forEach(function(q){q.classList.toggle('no',!fit(q))});$('[data-gr]').forEach(function(a){a.classList.toggle('me',+a.dataset.gr===n)});
if(save)try{n?localStorage.setItem('hj-grade',n):localStorage.removeItem('hj-grade')}catch(e){}}
function show(k){now=k;B.classList.toggle('open',!!k);$('.d').forEach(function(d){d.classList.toggle('on',d.id==='d-'+k)});Q.forEach(function(q){q.classList.toggle('on',q.dataset.k===k);q.setAttribute('aria-expanded',String(q.dataset.k===k))});
if(k){var d=document.getElementById('d-'+k);d.scrollTop=0;B.style.setProperty('--sh',d.offsetHeight+'px')}}
function go(k,push){show(k);var u=location.pathname+location.search+(k?'#'+k:'');if(push)history.pushState({mb:k},'',u);else history.replaceState({mb:k},'',u)}
function from(){var k=decodeURIComponent(location.hash.slice(1));show(document.getElementById('d-'+k)?k:null)}
B.addEventListener('click',function(e){var q=e.target.closest('.q'),b=e.target.closest('.gr button');
if(q){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button||q.dataset.go&&!busy)return;e.preventDefault();if(busy)return;now===q.dataset.k?close():(go(q.dataset.k,!now),pw.style.opacity=0)}else if(b)grade(+b.dataset.g,1);else if(e.target.closest('.x'))close();else if(e.target.closest('.dice'))roll();else if(now&&innerWidth<700&&!e.target.closest('.d'))close()});
function close(){var k=now;go(null);var q=Q.filter(function(q){return q.dataset.k===k})[0];if(q)q.focus({preventScroll:true})}
addEventListener('keydown',function(e){if(e.key==='Escape'&&now)close()});addEventListener('popstate',from);addEventListener('hashchange',from);
function put(i,ms){var q=Q[i],w=pw.offsetWidth,h=pw.offsetHeight,X=q.offsetLeft+q.offsetWidth/2-w/2,Y=q.offsetTop+q.offsetHeight*.62-h;pw.style.transition='opacity .2s';var a=pw.style.transform||'none';pw.style.opacity=1;pw.style.transform='translate('+X+'px,'+Y+'px)';
if(ms&&pw.animate&&a!=='none'){var o=a.match(/-?[\\d.]+/g).map(Number);pw.animate([{transform:a},{transform:'translate('+(o[0]+X)/2+'px,'+(Math.min(o[1],Y)-34)+'px)'},{transform:pw.style.transform}],{duration:ms,easing:'ease-in-out'})}}
function roll(){if(busy)return;var L=Q.map(function(q,i){return i}).filter(function(i){return fit(Q[i])&&i!==at}),t=L[Math.floor(Math.random()*L.length)];if(calm){at=t;go(Q[t].dataset.k,1);return}
busy=1;var d=B.querySelector('.dice'),n=Q.length,s=at<0?(t-7+n)%n:at,c=(t-s+n)%n;if(c>12){s=(t-9+n)%n;c=9}d.classList.add('roll');
setTimeout(function(){d.classList.remove('roll');pw.style.transform='';put(s);var i=0;(function step(){if(i++<c){put((s+i)%n,170);setTimeout(step,185)}else setTimeout(function(){busy=0;at=t;go(Q[t].dataset.k,1)},280)})()},620)}
var v=0;try{v=+localStorage.getItem('hj-grade')||0}catch(e){}grade(v>=1&&v<=6?v:0);from()})();
'''
X = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>'
def dark(c):   # 글자·단추에 쓰는 진한 칸 색
    return '#%02X%02X%02X' % tuple(int(int(c[i:i + 2], 16) * .72) for i in (1, 3, 5))

def main():
    s = o = OUT.read_text(encoding='utf-8'); s = re.sub(r'<!--mb-->.*?<!--/mb-->\n?', '', s, flags=re.S); s = re.sub(r'<!--mg-tabs-->.*?<!--/mg-tabs-->\n?', '', s, flags=re.S)
    C = cards(s); K = [k for _, _, L in GROUPS for k, _ in L]
    miss = set(C) ^ set(K)
    if miss: sys.exit(f'수학게임 메뉴: 원래 카드와 GROUPS가 다름 {sorted(miss)}')
    if not len(K) == len(WIDE) == len(TALL): sys.exit(f'칸 수가 다름: 방 {len(K)}, 판 {len(WIDE)}·{len(TALL)}')
    G = [n for n, _, L in GROUPS for _ in L]; hw, ht = heads(WIDE, 11, 7, G), heads(TALL, 7, 11, G); cells = det = ''; i = 0; names = '수학게임'
    SB = {k: subs(k, C[k][0]) for k in K}   # 안에 고를 것이 없는 방(3D 게임)은 칸을 누르면 바로 들어감(2026-12-26 선생님: 카드가 번잡함)
    for gn, col, L in GROUPS:
        for j, (k, line) in enumerate(L):
            href, nm, gr, how = C[k]; names += nm; a, z = span(gr); (x1, y1), (x2, y2) = WIDE[i], TALL[i]; i += 1; im = uri(k); lab = ''.join(f'<span class="{c}">{gn}</span>' for c, on in (('w', (x1, y1) in hw), ('t', (x2, y2) in ht), ('s', j == 0)) if on)
            cells += (f'<a class="q" href="{href}" data-k="{k}"{'' if SB[k] else ' data-go="1"'} data-a="{a}" data-z="{z}" style="--c:{col};--a:{x1};--b:{y1};--e:{x2};--f:{y2}"><i>{lab}</i><img src="{im}" width="340" height="270" alt=""><b>{SHOW.get(nm, nm)}</b></a>\n')
            S = SB[k]
            def link(h, t):
                m = re.fullmatch(r'(\d)학년', t); return f'<a href="{h}"' + (f' data-gr="{m[1]}"' if m else '') + f'>{t}</a>'
            if len(S) > 1: li = f'<div class="co" style="--n:{len(S)}">' + ''.join('<div' + (f' data-gr="{t[0]}"' if re.fullmatch(r'\d학년', t) else '') + f'><u>{t}</u>' + ''.join(link(*q) for q in L2) + '</div>' for t, L2 in S) + '</div>'
            elif S: li = f'<div class="li{" many" if len(S[0][1]) > 14 else ""}">' + ''.join(link(*q) for q in S[0][1]) + '</div>'
            else: li = ''
            gr2 = gr if '학년' in gr else '1~6학년'
            det += f'<div class="d" id="d-{k}" style="--c:{col};--c2:{dark(col)}"><div class="pic"><img data-of="{k}" width="340" height="270" alt=""></div><div class="tx"><h2>{nm}</h2><p class="m">{gr2}, {how}</p><a class="go" href="{href}">{"시작하기" if not S else "방 열기"}</a>{li}</div></div>\n'
    img = lambda n: 'data:image/webp;base64,' + base64.b64encode((HERE / f'art3d/img/{n}.webp').read_bytes()).decode()
    P = 'html:not(#z1):not(#z2):not(#z3) body main>#mb'; css = re.sub(r'&(?=[ .{:#])', P, CSS)
    gb = ''.join(f'<button type="button" data-g="{n}" aria-pressed="false">{n}학년</button>' if n else '<button type="button" data-g="0" aria-pressed="true">모든 학년</button>' for n in range(7))
    blk = (f'<!--mb--><style>@font-face{{font-family:mbF;src:url(data:font/woff2;base64,{font(names)}) format("woff2");font-display:block}}{css}</style>\n<div id="mb">\n{cells}'
           f'<div class="mid"><div class="home"><p aria-hidden="true">수학게임</p><button class="dice" type="button"><img src="{img("dice")}" width="340" height="270" alt=""><span>주사위로 고르기</span></button><div class="gr" role="group" aria-label="학년 고르기">{gb}</div></div>\n{det}'
           f'<button class="x" type="button" aria-label="카드 닫기">{X}</button></div>\n<img class="pawn" src="{img("pawn")}" width="340" height="270" alt=""></div>\n'
           f"<script>document.querySelectorAll('#mb .pic img').forEach(function(m){{m.src=document.querySelector('#mb .q[data-k=\"'+m.dataset.of+'\"] img').src}});{JS}</script><!--/mb-->\n")
    m = re.search(r'<!--/hj-hero-->\n?', s); at = m.end() if m else re.search(r'<h2 class="sec-h"', s).start()
    s = s[:at] + blk + s[at:]
    if s != o: OUT.write_text(s, encoding='utf-8')
    print('수학게임 메뉴', len(K), '방', len(blk) // 1024, 'KB')
if __name__ == '__main__': main()
